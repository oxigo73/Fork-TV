(function(){
'use strict';
var installed=window.FORK_TV_APPS;
var busy=false, timer;
function notice(message){
 var el=document.getElementById('native-notice');
 if(!el){el=document.createElement('div');el.id='native-notice';el.setAttribute('role','status');el.setAttribute('aria-live','polite');document.body.appendChild(el);}
 el.textContent=message;el.hidden=false;clearTimeout(timer);timer=setTimeout(function(){el.hidden=true;},6000);
}
function record(action,result){try{localStorage.setItem('apsodia-native-last-action',JSON.stringify({action:action,result:result,at:Date.now()}));}catch(e){}}
function fail(action,error){busy=false;record(action,'error: '+(error.message||error.name||error));notice('Ouverture impossible. Réessayez depuis l’accueil.');}
function launch(name){
 if(busy)return;var id=installed[name];if(!id){notice('Cette application n’est pas installée.');return;}
 busy=true;notice('Ouverture de '+name+'…');
 try{tizen.application.launch(id,function(){busy=false;record(name,'launched');if(name==='AirPlay')tizen.application.getCurrentApplication().hide();},function(e){fail(name,e);});}catch(e){fail(name,e);}
 setTimeout(function(){busy=false;},5000);
}
var webHome = 'https://www.apsodia.com';
function openWeb(url) {
 if (busy) return;
 if (!window.tizen) {
  window.open(url, '_blank', 'noopener,noreferrer');
  return;
 }
 busy = true;
 notice('Ouverture du navigateur…');
 try {
  var control = new tizen.ApplicationControl('http://tizen.org/appcontrol/operation/view', url);
  tizen.application.launchAppControl(control, installed.Internet, function () {
   busy = false;
   record('Internet', 'launched');
  }, function (error) {
   fail('Internet', error);
  });
 } catch (error) {
  fail('Internet', error);
 }
 setTimeout(function () { busy = false; }, 5000);
}
document.addEventListener('submit', function (event) {
 var form = event.target;
 if (!form.hasAttribute('data-web-search')) return;
 event.preventDefault();
 var query = form.elements.query.value.trim();
 openWeb(query ? 'https://www.google.com/search?q=' + encodeURIComponent(query) : webHome);
});
function source(port){
 if(busy)return;busy=true;
 var type=port.indexOf('HDMI')===0?'HDMI':'TV', number=type==='HDMI'?parseInt(port.replace(/\D/g,''),10):0;
 function error(e){fail(port,e);}
 try{tizen.systeminfo.getPropertyValue('VIDEOSOURCE',function(sources){
   var list=(sources.connected||[]).concat(sources.disconnected||[]);
   var selected=list.filter(function(s){return s.type===type&&(type==='TV'||s.number===number);})[0];
   if(!selected){busy=false;notice('Cette entrée n’est pas disponible sur la télé.');record(port,'unavailable');return;}
   tizen.tvwindow.setSource(selected,function(){busy=false;record(port,'selected');tizen.application.getCurrentApplication().hide();},error,'MAIN');
 },error);}catch(e){error(e);}
}
document.addEventListener('click',function(e){
 var b=e.target.closest('button');if(!b)return;var a=b.dataset.action;
 if(a==='web-home'){openWeb(webHome);return;}
 if(a==='app'||a==='console'||a==='source'){
  e.preventDefault();e.stopImmediatePropagation();
  if(a==='app')launch(b.dataset.name);else source(a==='console'?'HDMI 1':b.dataset.source);
 }
},true);
document.addEventListener('visibilitychange',function(){if(!document.hidden){busy=false;var el=document.getElementById('native-notice');if(el)el.hidden=true;}});
})();

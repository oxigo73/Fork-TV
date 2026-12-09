/* Spatial feedback follows focus, so a remote and a keyboard get the same depth cues. */
(function(){
 var root=document.getElementById('apsodia-tv');
 var colors={Netflix:'#e96452',YouTube:'#fa8358','Disney+':'#7b96d2',ARTE:'#e79661',AirPlay:'#8aada9'};
 function stage(el){
  if(!el)return;
  var box=root.getBoundingClientRect(),r=el.getBoundingClientRect();
  var x=(r.left+r.width/2-box.left)/box.width;
  var y=(r.top+r.height/2-box.top)/box.height;
  root.style.setProperty('--scene-x',((x-.5)*-14).toFixed(1)+'px');
  root.style.setProperty('--scene-y',((y-.5)*-8).toFixed(1)+'px');
  root.style.setProperty('--focus-x',(x*100).toFixed(1)+'%');
  root.style.setProperty('--scene-light',colors[el.dataset.name]||'#fd6f4d');
 }
 root.addEventListener('focusin',function(e){stage(e.target.closest('[data-tv-focus]'));});
 stage(root.querySelector('.at-focused'));
})();

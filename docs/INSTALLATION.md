# Installation sur une télé Samsung

## Préparer l’application

1. Installer Python 3.10+ et exécuter `python3 scripts/build.py` depuis la racine du dépôt.
2. Vérifier les identifiants des applications dans `app/assets/apps.js` pour votre modèle. Vetro permet de consulter l’inventaire réel ; ne pas supposer que tous les identifiants seront identiques.
3. Créer votre propre profil de certificat Samsung avec les outils de développement Samsung. Ajouter le DUID de votre télé au certificat de distribution.
4. Activer le mode développeur de la télé et installer le paquet signé à l’aide de votre outil Tizen habituel ou d’Apps2Samsung. Le fichier produit par le script est non signé.

L’identité du widget dans les sources est `ApsodTV001.Home`. Un installateur peut réécrire l’identifiant du paquet lors de la signature : utilisez ensuite **l’identifiant réellement installé**, visible dans l’inventaire de Vetro.

## Utiliser Vetro comme intermédiaire pour Home

Vetro doit déjà être installé et fonctionnel sur un modèle compatible. Son installation et son accès privilégié sont documentés dans [son dépôt officiel](https://github.com/andrearicci93/vetro).

1. Ouvrir le tableau de bord Vetro à l’adresse indiquée sur la télé.
2. Désactiver le launcher Vetro si celui-ci est actif.
3. Choisir **Custom launcher**, puis sélectionner l’application Apsodia TV installée par ce projet.
4. Tester avec le bouton **Home de la télécommande physique**. La commande Home envoyée par certaines télécommandes réseau peut suivre un autre chemin Samsung.
5. Si souhaité, activer **Start at boot** pour cette application dans l’inventaire Vetro. Vérifier ensuite par un démarrage complet sans ouvrir l’application manuellement. Ce comportement n’est pas encore validé par le projet sur toutes les configurations.

Si votre installation utilise le relais SDB de Vetro, ouvrez-le uniquement le temps de l’installation et refermez-le après.

Pour revenir en arrière : désactiver le Custom launcher et le démarrage automatique de l’application dans Vetro, puis réactiver le launcher Vetro ou revenir à l’accueil Samsung.

## Utiliser AirPlay

1. Choisir le raccourci AirPlay dans Fork-TV. L’accueil passe en arrière-plan pour laisser apparaître le code d’association.
2. Sur l’appareil Apple, ouvrir Recopie de l’écran et sélectionner le nom réseau de la télé.
3. Saisir sur l’appareil Apple le code affiché par la télé. Si la demande a expiré, annuler puis sélectionner à nouveau la télé.
4. Le bouton Home physique permet de retrouver l’accueil.

Le réglage de demande de code reste géré par Samsung. Fork-TV ne désactive pas l’authentification AirPlay. Consultez également [l’aide Samsung AirPlay](https://www.samsung.com/uk/support/tv-audio-video/streaming-through-airplay/).

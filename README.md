# Fork-TV

Un accueil pour téléviseurs Samsung Tizen, conçu pour la télécommande et inspiré de la direction artistique d’**Apsodia** : fond sombre, accent corail, halos et profondeur au focus.

Le projet s’installe comme une application Tizen. Vetro peut ensuite l’associer au bouton Home. Le firmware Samsung reste en place.

## Ce qui fonctionne

- Navigation avec les flèches, OK et Retour.
- Raccourcis vers les applications installées : Netflix, YouTube, Disney+, ARTE, Spotify, France.tv, Prime Video, Apple TV, CANAL+, Molotov, TF1+, M6+ et Vetro.
- Raccourci AirPlay et sélection native des entrées HDMI 1, HDMI 2 et Antenne.
- Mode ambiance, mouvements réglables et préférences enregistrées localement.
- Ressources embarquées : aucun serveur sur l’ordinateur n’est nécessaire après installation.

**État : prototype fonctionnel 0.2.1, vérifié sur un téléviseur Samsung sous Tizen 10.** Les identifiants d’applications et les fonctions disponibles peuvent varier selon le modèle et la région.

## Construire

Prérequis : Python 3.10+ ; Node.js 18+ pour les tests. Aucune dépendance à installer.

```sh
python3 scripts/build.py
node tests/native.test.cjs
```

La construction produit `dist/Fork-TV.wgt`, **non signé**. Chaque utilisateur doit le signer avec son propre certificat Samsung avant l’installation. Aucun certificat ni identifiant personnel n’est fourni.

## Installer et choisir le launcher

Voir [les instructions d’installation](docs/INSTALLATION.md).

## Personnaliser

| Fichier | Usage |
| --- | --- |
| `app/index.html` | Interface, styles et navigation spatiale |
| `app/assets/apps.js` | Identifiants des applications du téléviseur |
| `app/assets/native.js` | Lancement natif, changement de source et gestion des erreurs |
| `app/config.xml` | Identité, version et privilèges Tizen |
| `scripts/build.py` | Construction reproductible du paquet non signé |
| `tests/native.test.cjs` | Tests du routage et du retrait de l’accueil pour AirPlay |

Le catalogue liste des raccourcis prédéfinis ; il n’installe pas les services de streaming. Adaptez `apps.js` aux applications présentes sur votre téléviseur. Les tests simulent les API Tizen ; ils ne remplacent pas une validation à la télécommande.

## AirPlay

Fork-TV utilise le récepteur AirPlay Samsung existant ; il n’ajoute pas AirPlay aux modèles incompatibles. Le raccourci met l’accueil en retrait pour laisser apparaître l’écran d’association. Le Mac ou l’iPhone et la télé doivent être sur le même réseau.

Le code d’association a été confirmé à l’écran après retrait de l’accueil. La recopie complète reste à valider. Le retour par Home est observé dans le journal Vetro ; le démarrage automatique après un nouveau démarrage complet reste à tester.

## Périmètre

Ce dépôt contient l’accueil et son intégration native. Il ne contient pas Vetro, ses mécanismes d’accès root, les outils de signature, les journaux du téléviseur ou les réglages privés. Les publicités et la collecte de données ne sont pas modifiées par cet accueil ; ces réglages se gèrent séparément dans Vetro.

## Crédits

- Direction artistique : Apsodia.
- [Vetro](https://github.com/andrearicci93/vetro), utilisé séparément pour l’intégration au bouton Home.
- Icônes Lucide 0.468.0 — [licence ISC](licenses/lucide-ISC.txt).
- Police Manrope — [SIL Open Font License 1.1](licenses/Manrope-OFL.txt).

Les marques des applications et services appartiennent à leurs titulaires respectifs.

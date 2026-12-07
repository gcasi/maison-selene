# Site vitrine – Hôtel de Toulouse (Besançon) · Groupe Alysson

Site statique HTML/CSS/JS, sans dépendance ni étape de build. Prévu pour GitHub Pages.

## Structure

```
index.html                    Accueil
404.html                      Page d'erreur (chemins absolus : à servir depuis la racine du domaine)
chambres/                     Chambres et comparatif des catégories
spa-bien-etre/                Projet bien-être (non ouvert)
restaurant-petit-dejeuner/    Petit-déjeuner et terrasse
seminaires-reunions/          Séminaires
receptions-mariages/          Réceptions
tourisme-besancon/            Idées de visite
acces-parking/                Accès et parking
galerie-photos/               Galerie
contact/                      Contact et formulaire
mentions-legales/             Mentions légales et RGPD
assets/styles.css             Feuille de style unique
assets/script.js              Menu mobile et sous-menus
images/                       Photos (provisoires, voir ci-dessous)
robots.txt, sitemap.xml       Référencement
```

Aperçu local : ouvrir `index.html` dans un navigateur, ou lancer `python -m http.server` à la racine puis aller sur http://localhost:8000 (nécessaire pour tester la page 404).

## Reste à faire avant mise en ligne

1. **Coordonnées réelles** : remplacer toutes les mentions `[À COMPLÉTER]` (adresse, téléphone, e-mail, code postal dans le JSON-LD de l'accueil, informations légales, tableau des chambres : surface, couchage, vue, capacité, prix).
   Pour les retrouver : rechercher `À COMPLÉTER` dans le dossier.
2. **Nom de domaine** : remplacer `https://example.com` (balises canonical, Open Graph, JSON-LD, `robots.txt`, `sitemap.xml`).
3. **Photos** : les fichiers de `images/` sont des visuels provisoires générés (« Photo provisoire — à remplacer »). Les remplacer par les vraies photos de l'hôtel en gardant **les mêmes noms de fichiers**, au format WebP, idéalement 1200 × 800 px.
4. **Formulaire de contact** : dans `contact/index.html`, remplacer `your-form-id` par l'identifiant Formspree de l'hôtel (ou l'URL d'un autre service de formulaire).
5. **Hébergeur** : si le site n'est pas publié sur GitHub Pages, mettre à jour la rubrique « Hébergement » des mentions légales.

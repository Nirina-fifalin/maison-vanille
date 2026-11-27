# Maison Vanille — plan de design

## Sujet
Pâtisserie et viennoiserie à Antananarivo. Signature : la vanille Bourbon de la région SAVA
(nord-est de Madagascar), qui parfume toute la carte. Public : habitants et bureaux du
quartier, familles qui commandent un gâteau d'anniversaire. Rôle du site : donner envie de
passer, montrer la carte et les heures de fournée, faciliter les commandes.

## Couleurs (la fleur et la gousse de vanille, pas le crème + terracotta habituel)
- Fleur    #EEF0C8  fond : jaune-vert pâle de la fleur d'orchidée vanille
- Lait     #FBFBF2  surfaces secondaires
- Gousse   #3A2418  texte et wordmark : brun de la gousse séchée
- Feuille  #4E6B3A  liens, focus, détails : vert de la liane
- Caramel  #B8742A  un seul usage fort : le tracé de la gousse dans le hero et les heures

## Typographie
- Gloock (serif très contrastée) : wordmark et titres, utilisée grande, en bas de casse,
  serrée ; le wordmark EST l'image du hero.
- Hanken Grotesk : texte courant, 17 px, interlignage 1,6, lignes < 70 caractères.
- Pas d'italique d'accent, pas de capitales espacées, pas d'étiquettes au-dessus des titres.

## Mise en page
Alignée à gauche, colonne de texte étroite, grands blancs.

    Maison Vanille              Carte  Commandes  Nous trouver
    ─────────────────────────────────────────────────────────
    maison                      (la gousse se dessine une fois,
    vanille                      en caramel, derrière le mot)
    Pâtisserie et viennoiserie à Ankorondrano…
    [Voir la carte]  [Commander un gâteau]

    Les fournées du jour       6 h 30 ─ 10 h ─ 15 h 30   (vraie séquence horaire)
    La carte                   liste façon ardoise : nom ......... prix
    Nous trouver               adresse, horaires, téléphone

## Principes
- Une seule audace : le wordmark géant et la gousse tracée au chargement. Rien d'autre ne bouge.
- La carte se lit comme une ardoise de boutique (nom, points, prix), pas comme des cartes produit.
- La frise horaire est la seule numérotation : c'est une vraie séquence.
- Mouvement réduit respecté ; focus clavier visible en vert feuille.

## Revue du plan
- Fond crème + accent terracotta → remplacé par le jaune-vert de la fleur de vanille et le
  brun de la gousse : la palette vient du produit, pas d'un modèle.
- Grille de cartes produit arrondies → remplacée par une ardoise en liste (prix alignés).
- Animations d'apparition à chaque section → une seule animation, la gousse du hero.

## Défauts SEO volontaires (version 1), à corriger ensuite
1. Pas de meta description sur /carte, /commandes et /nous-trouver.
2. Images de la carte sans texte alternatif.
3. Pas de données structurées (Bakery / LocalBusiness).
4. Page /commandes au contenu très mince.
5. Pas de liens vers les réseaux sociaux, pas de balises Open Graph.
6. Jus de fruits frais et assiette composée absents du site (vendus pourtant).

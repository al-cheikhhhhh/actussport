Tu es un expert UI/UX et développeur web. Conçois la page complète "TOP INFOS" 
du site "SÉNÉGAL SPORT 360", en respectant exactement le design system déjà 
établi (glassmorphisme, couleurs #432373 / #39FF14 / #000 / blanc). 

Cette page s'ouvre quand l'utilisateur clique sur "Top Infos" dans la navbar.
Elle est la page d'actualités principale du site — inspirée de L'Équipe.fr, 
BBC Sport, et ESPN dans leur organisation de l'information, mais avec notre 
identité visuelle unique.

═══════════════════════════════════════════════
CONCEPT ÉDITORIAL — PHILOSOPHIE DE LA PAGE
═══════════════════════════════════════════════
La page Top Infos doit fonctionner comme une vraie salle de rédaction visuelle :
- L'information la plus importante est visible IMMÉDIATEMENT sans scroller
- Les articles sont classés par pertinence ET par fraîcheur
- Chaque article affiche clairement sa SOURCE OFFICIELLE + un lien direct vers 
  l'article original (target="_blank" rel="noopener")
- L'utilisateur ne lit qu'un résumé de 2-3 lignes sur notre site. Pour aller 
  plus loin, il clique "Lire l'article complet ↗" qui ouvre la source
- L'œil de l'utilisateur est guidé: Grande image → Titre fort → Résumé → 
  Source → Bouton de lecture

═══════════════════════════════════════════════
RÉCUPÉRATION D'INFORMATIONS LIVE VIA API
═══════════════════════════════════════════════
Utilise l'API Anthropic avec web_search pour récupérer de vraies actualités:

async function fetchTopInfos(categorie = 'tous') {
  const queries = {
    'tous': 'actualités sport football lutte athlétisme Sénégal Dakar 2026 2026',
    'football': 'football africain CAN sénégal actualités résultats 2026',
    'lutte': 'lutte sénégalaise lamb arène nationale résultats 2026',
    'athletisme': 'athlétisme africain championnats résultats records 2026',
    'jo2026': 'Dakar 2026 Youth Olympic Games actualités JO Sénégal 2026',
    'international': 'sport international actualités monde 2026',
    'live': 'événements sportifs en direct live aujourd hui 2026'
  };

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      tools: [{ type: "web_search_20250305", name: "web_search" }],
      system: `Tu es le journaliste en chef de Sénégal Sport 360. 
               Recherche les dernières actualités sportives officielles et fiables.
               Réponds UNIQUEMENT en JSON valide, sans texte avant ni après, 
               sans balises markdown. Format exact:
               {
                 "articles": [
                   {
                     "id": "unique-string",
                     "titre": "Titre accrocheur en français maximum 90 caractères",
                     "resume": "Résumé factuel en 2-3 phrases maximum. Clair, précis, informatif.",
                     "categorie": "football|lutte|athletisme|jo2026|international",
                     "source_nom": "Nom du site source (ex: L'Équipe, olympics.com)",
                     "source_url": "https://url-complete-de-larticle-source.com",
                     "date_relative": "Il y a Xh | Il y a X jours | Aujourd'hui",
                     "temps_lecture": "X min de lecture",
                     "importance": "une|secondary|tertiary",
                     "tags": ["tag1", "tag2"]
                   }
                 ],
                 "tendances": [
                   {"rang": 1, "sujet": "sujet tendance", "categorie": "...", "vues": "12k"}
                 ]
               }
               Génère 8 à 12 articles. Sources prioritaires: olympics.com, 
               fifa.com, worldathletics.org, bbc.com/sport, lequipe.fr, 
               rfi.fr/sport, seneweb.com, 24heures.sn. 
               Importance "une" = 1 seul article (le plus important du moment).
               Importance "secondary" = 3 articles. Reste = "tertiary".`,
      messages: [{
        role: "user",
        content: `Recherche et retourne les dernières actualités sportives pour 
                  la catégorie: "${categorie}". 
                  Focus: football africain, lutte sénégalaise, athlétisme 
                  africain, JO Dakar 2026 (31 oct-13 nov 2026, mascotte Ayo, 
                  25 sports, 2700 athlètes, ambassadeurs Omar Sy & Khaby Lame).
                  Date d'aujourd'hui pour contexte: ${new Date().toLocaleDateString('fr-FR')}.
                  Réponds en JSON pur uniquement.`
      }]
    })
  });
  
  const data = await response.json();
  const textBlock = data.content.find(b => b.type === 'text');
  if (!textBlock) return getFallbackData(categorie);
  try {
    const clean = textBlock.text.replace(/```json|```/g, '').trim();
    return JSON.parse(clean);
  } catch(e) {
    return getFallbackData(categorie);
  }
}

Fonction de fallback avec 8 articles placeholder crédibles en cas d'erreur API.
Affiche un skeleton loader glassmorphique animé (shimmer purple clair) pendant 
le chargement. Durée skeleton: au minimum 1 seconde, maximum jusqu'à réponse.

═══════════════════════════════════════════════
STRUCTURE DE LA PAGE — DE HAUT EN BAS
═══════════════════════════════════════════════

──────────────────────────────────────────
ZONE 1 — BARRE DE NAVIGATION (héritée)
──────────────────────────────────────────
Même navbar que le reste du site.
"Top Infos" dans la nav est souligné neon green (état actif).
Sous la navbar, une fine ligne dégradée purple→neon green→purple (1px).

──────────────────────────────────────────
ZONE 2 — TICKER BREAKING NEWS
──────────────────────────────────────────
Bande horizontale pleine largeur. Hauteur: 38px.
Background: #0F0F0F. 
Gauche: badge rouge pulsant "● EN DIRECT" (Inter 11px bold, animation pulse 
2s infinite).
Ligne verticale séparatrice rgba(255,255,255,0.2).
Droite: texte défilant JS (vitesse animation: 40s linear infinite, 
marquee CSS ou JS scroll).
Contenu ticker: titres des 5 articles les plus récents, séparés par " · ".
Mis à jour depuis fetchTopInfos() au chargement.

──────────────────────────────────────────
ZONE 3 — BARRE DE CONTRÔLE (sticky top:68px)
──────────────────────────────────────────
Position: sticky sous la navbar. Z-index: 900.
Background: rgba(10,10,10,0.95) + backdrop-filter: blur(12px).
Border-bottom: 1px solid rgba(255,255,255,0.08).
Padding: 12px max(2rem, 5vw).
Intérieur sur 2 lignes:

Ligne A — Filtres de catégorie (pills horizontaux, scroll horizontal mobile):
  [ Tous ] [ ⚽ Football ] [ 🤼 Lutte ] [ 🏃 Athlétisme ] [ 🏅 JO Dakar 2026 ] 
  [ 🌍 International ] [ 🔴 Live ]
  
  Style pill ACTIF: background #39FF14, color #000, font-weight 700, 
                     border-radius 50px, padding 6px 16px.
  Style pill INACTIF: background rgba(255,255,255,0.07), 
                       border 1px solid rgba(255,255,255,0.15), 
                       color rgba(255,255,255,0.75), border-radius 50px.
  Hover inactif: border-color rgba(57,255,20,0.4), color white.
  Au clic: appel fetchTopInfos(categorie), skeleton loader, 
            mise à jour du grid.

Ligne B — Outils (right-aligned, flex):
  - Input recherche: glassmorphique, 220px, placeholder "🔍 Rechercher...", 
    filtre les articles en JS temps réel sur titre+resume+tags.
  - Select "Trier par": Date récente | Pertinence | Catégorie. 
    Re-trie le tableau articles JS.
  - Texte résultat: "12 articles trouvés" Inter 12px muted, mis à jour 
    dynamiquement.

──────────────────────────────────────────
ZONE 4 — ARTICLE À LA UNE (hero éditorial)
──────────────────────────────────────────
Section id="une". Margin: 2rem max(2rem,5vw).
Sélectionné automatiquement depuis articles[importance === "une"].

Layout desktop: grid 60% / 40%. Border-radius 20px, overflow hidden.

COLONNE GAUCHE (60%) — Grande image éditoriale:
  - div avec background gradient sombre (placeholder image, ou image si URL dispo)
  - Overlay: linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.3) 60%, 
    transparent 100%)
  - min-height: 380px
  - Content positionné absolute bottom: 0, left: 0, padding: 2rem
  
  Éléments dans l'overlay du bas (de bas en haut):
    → Ligne source: logo source (favicon 16px) + nom source + "· date_relative" 
      + "· temps_lecture" — tout en Inter 12px rgba(255,255,255,0.55)
    → Bouton: "Lire l'article complet sur [source_nom] ↗" 
      — background transparent, border 1px solid rgba(57,255,20,0.6), 
      color #39FF14, border-radius 50px, padding 8px 20px, font-size 13px,
      hover: background rgba(57,255,20,0.12), box-shadow 0 0 20px 
      rgba(57,255,20,0.2). Ouvre source_url en target="_blank".
    → Titre: Bebas Neue 40px (desktop) / 28px (mobile), color white, 
      line-height 1.2, max 2 lignes (overflow ellipsis).
    → Badge catégorie: pill coloré selon sport (voir codes couleur bas).
    → Ligne haute: étiquette "À LA UNE" Bebas Neue 11px letter-spacing 0.25em 
      color rgba(255,255,255,0.5) + ligne neon green 40px.

COLONNE DROITE (40%) — 3 articles secondaires empilés:
  background: rgba(255,255,255,0.04)
  border-left: 1px solid rgba(255,255,255,0.08)
  padding: 0
  
  Header: "ARTICLES RÉCENTS" Inter 10px uppercase letter-spacing 0.15em 
           color rgba(255,255,255,0.4), padding 16px 20px, 
           border-bottom 1px solid rgba(255,255,255,0.08).
  
  3 articles secondary empilés (articles[importance === "secondary"]):
  Chaque article secondary row:
    display: flex; gap: 14px; padding: 16px 20px; 
    border-bottom: 1px solid rgba(255,255,255,0.06);
    cursor: pointer;
    hover: background rgba(255,255,255,0.04);
    transition: all 0.2s;
    
    Gauche: thumbnail 72px × 56px, border-radius 8px, 
             background gradient selon catégorie, object-fit cover.
    Droite (flex col, gap 4px):
      - Badge catégorie (petit, 9px)
      - Titre Inter 500 13px white, 2 lignes max, line-height 1.35
      - Ligne: favicon 12px + source_nom 10px muted + "· date_relative" 
        + lien "↗" neon green cliquable (ouvre source_url)
      
  Au bas des 3 articles: bouton "Voir toutes les actualités ↓" 
    — scroll vers Zone 5 (ancre).

──────────────────────────────────────────
ZONE 5 — GRILLE PRINCIPALE DES ARTICLES
──────────────────────────────────────────
Section id="toutes-actus". 
Header de section: ligne décorative.
  Gauche: "TOUTES LES ACTUALITÉS" Bebas Neue 18px neon green.
  Centre: ligne 1px rgba(255,255,255,0.15) (flex: 1).
  Droite: compteur "X articles" Inter 12px muted.

Layout: grid 2 colonnes desktop (principale + sidebar), 1 colonne mobile.
Ratio: 70% articles | 30% sidebar.

COLONNE PRINCIPALE (70%) — Grille des articles "tertiary":
  Layout CSS: display grid, grid-template-columns: repeat(auto-fill, minmax(280px,1fr))
  Gap: 20px.

  Chaque ARTICLE CARD:
    background: rgba(255,255,255,0.05)
    border: 1px solid rgba(255,255,255,0.09)
    border-radius: 16px
    overflow: hidden
    transition: all 0.3s cubic-bezier(0.4,0,0.2,1)
    cursor: pointer
    
    HOVER STATE:
      transform: translateY(-4px)
      border-color: rgba(57,255,20,0.25)
      box-shadow: 0 12px 40px rgba(0,0,0,0.4)
      border-top: 2px solid #39FF14 (glisse depuis le haut — animation CSS)
    
    STRUCTURE INTERNE (de haut en bas):
    
    1. IMAGE ZONE (height: 180px, position relative):
       - Background gradient selon catégorie + placeholder pattern
       - Position absolute top-left: badge catégorie coloré
       - Position absolute top-right: "temps_lecture" pill 
         (background rgba(0,0,0,0.6), color white, Inter 11px)
       - Position absolute bottom-right: bouton share (icône partage SVG 18px, 
         glassmorphique, montre menu au clic: WhatsApp, Facebook, Copier lien)
    
    2. CONTENT ZONE (padding: 18px):
       - Tags: flex wrap, max 2 tags, pills très petits (9px, bg rgba catégorie)
       - Titre: Inter 600 15px white, line-height 1.4, 3 lignes max, 
         margin: 8px 0
       - Résumé: Inter 400 13px rgba(255,255,255,0.62), line-height 1.6, 
         3 lignes max avec overflow ellipsis. 
         (Texte de 2-3 phrases résumant l'article)
    
    3. FOOTER ZONE (padding: 12px 18px, border-top: 1px solid rgba(255,255,255,0.06)):
       display: flex; justify-content: space-between; align-items: center;
       
       Gauche: SOURCE ROW
         - Favicon 16px (img avec fallback initiale colorée si 404)
         - source_nom Inter 12px rgba(255,255,255,0.5)
         - Séparateur "·"
         - date_relative Inter 12px rgba(255,255,255,0.35)
       
       Droite: BOUTON "Lire ↗"
         - background: transparent
         - border: 1px solid rgba(57,255,20,0.35)
         - color: #39FF14
         - border-radius: 50px
         - padding: 5px 14px
         - font-size: 12px
         - font-weight: 600
         - hover: background rgba(57,255,20,0.1), 
                  box-shadow 0 0 12px rgba(57,255,20,0.15)
         - onclick: window.open(source_url, '_blank', 'noopener,noreferrer')
         - aria-label: "Lire l'article complet sur " + source_nom

  DISPOSITION SPÉCIALE (L'Équipe-inspired):
    Parmi les articles "tertiary", le premier est affiché en format 
    "horizontal large" (grid-column: span 2 sur desktop): 
      display: flex (image 45% | content 55%)
      Image: 100% height (200px), border-radius 16px 0 0 16px
      Cet article a aussi un résumé plus long (4 lignes).

  BOUTON "CHARGER PLUS":
    Apparaît sous la grille. Au clic: fetchTopInfos() avec offset, 
    ajoute les nouveaux articles à la grille avec animation fade-in-up.
    Style: full-width, background rgba(67,35,115,0.3), 
           border 1px solid #432373, border-radius 12px, 
           color #39FF14, Bebas Neue 16px, padding 14px.
    Pendant le chargement: spinner SVG neon green centré.

COLONNE SIDEBAR (30%) — sticky top: 140px (sous navbar + filterbar):

  BLOC 1 — "TENDANCES" 
    Header: "EN TENDANCE" Bebas Neue 14px + ligne neon green.
    background: rgba(255,255,255,0.04), border-radius 16px, 
    border 1px solid rgba(255,255,255,0.08), padding 20px.
    
    5 items tendance (depuis data.tendances[]):
      Chaque item: display flex, gap 12px, padding 12px 0, 
                   border-bottom 1px solid rgba(255,255,255,0.06).
      - Numéro rang: Bebas Neue 32px, color #432373, 
        min-width 28px, line-height 1.
      - Contenu:
          Sujet: Inter 500 13px white, 2 lignes max.
          Catégorie + vues: Inter 11px rgba(255,255,255,0.4).
      - Hover: border-left 2px solid #39FF14, padding-left 8px, 
               transition 0.2s.

  BLOC 2 — "SOURCES OFFICIELLES"
    Header: "NOS SOURCES" Bebas Neue 14px.
    Liste de liens vers les sources utilisées:
      olympics.com, fifa.com, worldathletics.org, lequipe.fr, 
      bbc.com/sport, rfi.fr/sport, seneweb.com, 24heures.sn
    Chaque lien: flex, favicon 16px, nom 13px, flèche "↗" neon green right.
    hover: color neon green, text-decoration none.
    onclick: window.open(url, '_blank')

  BLOC 3 — "NEWSLETTER"
    Card glassmorphique compacte.
    Titre: "Ne manquez rien" Bebas Neue 18px.
    Sous-titre: Inter 13px muted.
    Input email + bouton submit neon green (pleine largeur).
    Validation regex email en JS.

──────────────────────────────────────────
ZONE 6 — PAGINATION (bas de page)
──────────────────────────────────────────
Centré. Numéros de pages + précédent/suivant.
Page active: background #39FF14, color black, border-radius 8px.
Pages inactives: glassmorphiques.

═══════════════════════════════════════════════
CODES COULEUR DES BADGES PAR CATÉGORIE
═══════════════════════════════════════════════
Football   → background rgba(57,255,20,0.15)   | color #39FF14  | emoji ⚽
Lutte      → background rgba(255,165,0,0.15)   | color #FFA500  | emoji 🤼
Athlétisme → background rgba(30,144,255,0.15)  | color #1E90FF  | emoji 🏃
JO 2026    → background rgba(255,215,0,0.15)   | color #FFD700  | emoji 🏅
International → background rgba(255,100,100,0.15) | color #FF6464 | emoji 🌍
Live       → background rgba(255,51,51,0.2)    | color #FF3333  | emoji 🔴

Gradient image placeholder par catégorie:
Football   → linear-gradient(135deg, #1a3a1a, #432373)
Lutte      → linear-gradient(135deg, #3a2a00, #432373)
Athlétisme → linear-gradient(135deg, #00163a, #432373)
JO 2026    → linear-gradient(135deg, #2a2000, #432373)
International → linear-gradient(135deg, #3a0000, #432373)

═══════════════════════════════════════════════
ANIMATIONS & MICRO-INTERACTIONS
═══════════════════════════════════════════════
1. FADE IN UP — Toutes les cartes:
   @keyframes fadeInUp {
     from { opacity: 0; transform: translateY(24px); }
     to   { opacity: 1; transform: translateY(0); }
   }
   Chaque card: animation fadeInUp 0.5s ease forwards;
   Délai échelonné: card:nth-child(n) → animation-delay: n*0.08s (max 0.5s)
   
2. SKELETON LOADER — Pendant fetchTopInfos():
   Remplace le contenu par des blocs animés:
   @keyframes shimmer {
     0%   { background-position: -600px 0; }
     100% { background-position: 600px 0; }
   }
   background: linear-gradient(90deg, 
     rgba(67,35,115,0.3) 25%, 
     rgba(90,48,144,0.5) 50%, 
     rgba(67,35,115,0.3) 75%);
   background-size: 1200px 100%;
   animation: shimmer 1.5s infinite;
   border-radius: 8px;
   
3. HOVER CARD — Déjà décrit (translateY -4px + border neon).

4. PILL FILTER SWITCH — Au clic d'un filtre:
   - Ancien contenu: opacity 0, scale 0.98, transition 0.2s
   - Skeleton apparaît
   - Nouveau contenu: fade in sur 0.3s

5. TICKER SCROLL — JS setInterval toutes les 5s:
   Si pause: ticker s'arrête au hover (CSS animation-play-state: paused).

6. SHARE BUTTON — Au clic:
   Mini popover (3 boutons: WhatsApp | Facebook | Copier lien).
   Transform scale de 0 à 1, transform-origin bottom-right, 0.15s.
   "Copier lien" → clipboard.writeText(source_url) → feedback "Copié !"

═══════════════════════════════════════════════
COMPORTEMENT MOBILE (< 768px)
═══════════════════════════════════════════════
- Navbar: logo + hamburger uniquement. Nav links → overlay slide-down.
- Ticker: toujours visible, hauteur 38px.
- Filter bar: scroll horizontal (overflow-x: auto, no scrollbar visible, 
  -webkit-overflow-scrolling: touch). Pills ne wrappent pas.
- Zone À LA UNE: stack vertical (image dessus pleine largeur 250px, 
  articles secondaires dessous en scroll vertical).
- Grille articles: 1 colonne. Article "large" redevient normal (pas span 2).
- Sidebar: se déplace SOUS la grille principale (pas de sticky).
- Bouton "Lire ↗": texte devient juste "↗" sur très petit écran.
- Touch: swipe horizontal sur le filter bar, tap anywhere sur la card = 
  expand résumé si trop long.

═══════════════════════════════════════════════
ACCESSIBILITÉ & SEO
═══════════════════════════════════════════════
- <main role="main"> wrapping tout le contenu
- <h1> caché screen-reader: "Top Infos — Actualités sportives Sénégal Sport 360"
- Chaque card article: <article> sémantique
- Liens "Lire ↗": aria-label complet (pas juste "↗")
- Filter pills: role="tab" + aria-selected + aria-controls
- Skeleton loader: aria-live="polite" + aria-busy="true" pendant chargement
- Images: alt dynamique depuis titre article
- Liens externes: rel="noopener noreferrer" systématiquement
- Contraste: tous les textes WCAG AA (vérifier Inter 12px muted rgba 0.35)
- Focus ring: outline 2px solid #39FF14, offset 2px sur tous les éléments 
  interactifs

═══════════════════════════════════════════════
DONNÉES FALLBACK (si API indisponible)
═══════════════════════════════════════════════
Retourner un objet JSON statique avec 8 articles couvrant:
1. (une) Dakar 2026 programme des épreuves — olympics.com
2. (secondary) Football : Lions du Sénégal — bbc.com/sport/africa
3. (secondary) Lutte : Résultats Arène Nationale — seneweb.com
4. (secondary) Athlétisme : Records africains avril 2026 — worldathletics.org
5-8. (tertiary) Mix des 4 catégories — sources variées
Tendances: 5 sujets hardcodés crédibles.
Afficher un badge discret "Mode hors-ligne — données récentes" si fallback actif.

═══════════════════════════════════════════════
DIFFÉRENCIATEURS VS AUTRES SITES
═══════════════════════════════════════════════
✓ Le résumé est sur NOTRE site, l'article complet sur la SOURCE — 
  transparence totale, aucun contenu volé, lien direct visible
✓ Les sources officielles sont affichées fièrement (pas cachées)  
✓ Le design glassmorphique africain (motifs subtils) est unique
✓ La lutte sénégalaise est traitée avec autant d'importance que le football
✓ Le compteur JO 2026 est présent en haut de chaque page
✓ L'info est fraîche (API live) pas statique
✓ Interface bilingue possible (FR / Wolof sur tags)

Génère le code HTML/CSS/JS complet en un seul fichier, fonctionnel, 
propre et bien commenté en sections. Utilise les fonts Google: 
Bebas Neue (display), Inter (body), importées en @import au début du <style>.
export interface Article {
  id: string;
  titre: string;
  resume: string;
  categorie: 'football' | 'lutte' | 'athletisme' | 'jo2026' | 'international' | 'live';
  source_nom: string;
  source_url: string;
  date_relative: string;
  temps_lecture: string;
  importance: 'une' | 'secondary' | 'tertiary';
  tags: string[];
  imageUrl?: string;
}

export interface Tendance {
  rang: number;
  sujet: string;
  categorie: string;
  vues: string;
}

export interface NewsData {
  articles: Article[];
  tendances: Tendance[];
}

export function getFallbackData(categorie: string = 'tous'): NewsData {
  const allArticles: Article[] = [
    {
      id: 'une-dakar-2026',
      titre: 'Dakar 2026 dévoile le programme complet des épreuves et les nouvelles infrastructures',
      resume: 'Le Comité olympique sénégalais a présenté aujourd\'hui le calendrier officiel des 25 disciplines sportives qui se dérouleront du 31 octobre au 13 novembre 2026. Plus de 2700 athlètes de 200 nations sont attendus dans les nouvelles installations olympiques de Diamniadio.',
      categorie: 'jo2026',
      source_nom: 'Olympics.com',
      source_url: 'https://olympics.com/fr/news/dakar-2026-youth-olympic-games',
      date_relative: 'Il y a 2h',
      temps_lecture: '5 min',
      importance: 'une',
      tags: ['JO 2026', 'Infrastructure', 'Programme'],
      imageUrl: 'https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff?w=1200&q=80'
    },
    {
      id: 'sec-football-lions',
      titre: 'Lions du Sénégal : qualification historique pour les demi-finales olympiques',
      resume: 'L\'équipe nationale sénégalaise de football U23 s\'impose 3-1 face au Nigeria et se qualifie pour les demi-finales du tournoi de qualification olympique.',
      categorie: 'football',
      source_nom: 'BBC Sport Africa',
      source_url: 'https://bbc.com/sport/africa',
      date_relative: 'Il y a 4h',
      temps_lecture: '3 min',
      importance: 'secondary',
      tags: ['Football', 'Sénégal', 'Qualification'],
      imageUrl: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800&q=80'
    },
    {
      id: 'sec-lutte-arene',
      titre: 'Lutte sénégalaise : Balla Gaye 2 domine Eumeu Sène lors du combat du siècle',
      resume: 'Devant 60,000 spectateurs à l\'Arène Nationale, Balla Gaye 2 remporte une victoire écrasante en moins de 5 minutes contre son rival Eumeu Sène.',
      categorie: 'lutte',
      source_nom: 'Seneweb.com',
      source_url: 'https://seneweb.com/sport',
      date_relative: 'Il y a 5h',
      temps_lecture: '4 min',
      importance: 'secondary',
      tags: ['Lutte', 'Lamb', 'Arène Nationale'],
      imageUrl: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?w=800&q=80'
    },
    {
      id: 'sec-athletisme-record',
      titre: 'Record d\'Afrique du 100m féminin battu par la Kényane Faith Kipyegon',
      resume: 'Lors des championnats africains d\'athlétisme, Faith Kipyegon établit un nouveau record continental en 10.76 secondes, sous les yeux de milliers de spectateurs à Nairobi.',
      categorie: 'athletisme',
      source_nom: 'World Athletics',
      source_url: 'https://worldathletics.org',
      date_relative: 'Il y a 6h',
      temps_lecture: '3 min',
      importance: 'secondary',
      tags: ['Athlétisme', 'Record', 'Kenya'],
      imageUrl: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=800&q=80'
    },
    {
      id: 'ter-natation-complexe',
      titre: 'Inauguration du centre aquatique olympique de Dakar avec 8 bassins de compétition',
      resume: 'Le nouveau complexe de natation international ouvre ses portes avec des installations de niveau mondial, incluant un bassin olympique de 50m et des gradins pour 5,000 spectateurs.',
      categorie: 'jo2026',
      source_nom: '24heures.sn',
      source_url: 'https://24heures.sn',
      date_relative: 'Il y a 8h',
      temps_lecture: '4 min',
      importance: 'tertiary',
      tags: ['Natation', 'Infrastructure', 'JO 2026'],
      imageUrl: 'https://images.unsplash.com/photo-1519315901367-f34ff9154487?w=800&q=80'
    },
    {
      id: 'ter-basket-afrique',
      titre: 'Basketball : Le Cameroun remporte le championnat d\'Afrique U23 devant l\'Égypte',
      resume: 'Dans une finale palpitante, les Lions Indomptables s\'imposent 87-82 face aux Pharaons lors de la finale du championnat continental disputée à Yaoundé.',
      categorie: 'international',
      source_nom: 'L\'Équipe',
      source_url: 'https://lequipe.fr/Basketball',
      date_relative: 'Il y a 10h',
      temps_lecture: '3 min',
      importance: 'tertiary',
      tags: ['Basketball', 'Afrique', 'Championnat'],
      imageUrl: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&q=80'
    },
    {
      id: 'ter-judo-medailles',
      titre: 'Judo : trois médailles d\'or pour l\'Afrique de l\'Ouest aux mondiaux juniors',
      resume: 'Performance exceptionnelle des judokas sénégalais, maliens et ivoiriens qui raflent l\'or dans trois catégories de poids différentes lors des championnats du monde juniors.',
      categorie: 'international',
      source_nom: 'RFI Sport',
      source_url: 'https://rfi.fr/sport',
      date_relative: 'Il y a 12h',
      temps_lecture: '2 min',
      importance: 'tertiary',
      tags: ['Judo', 'Médailles', 'Mondial'],
      imageUrl: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?w=800&q=80'
    },
    {
      id: 'ter-football-can',
      titre: 'CAN 2027 : Le Sénégal annonce sa candidature pour accueillir la compétition',
      resume: 'La Fédération sénégalaise de football a officiellement déposé son dossier de candidature pour organiser la Coupe d\'Afrique des Nations 2027 après le succès des JO.',
      categorie: 'football',
      source_nom: 'BBC Sport',
      source_url: 'https://bbc.com/sport',
      date_relative: 'Il y a 14h',
      temps_lecture: '4 min',
      importance: 'tertiary',
      tags: ['Football', 'CAN', 'Candidature'],
      imageUrl: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=800&q=80'
    },
    {
      id: 'ter-athletisme-marathon',
      titre: 'Marathon de Dakar 2026 : plus de 10,000 coureurs attendus en octobre',
      resume: 'L\'épreuve du marathon olympique attirera des coureurs professionnels et amateurs du monde entier sur un parcours inédit traversant les sites emblématiques de Dakar.',
      categorie: 'athletisme',
      source_nom: 'World Athletics',
      source_url: 'https://worldathletics.org',
      date_relative: 'Il y a 1 jour',
      temps_lecture: '3 min',
      importance: 'tertiary',
      tags: ['Marathon', 'Dakar', 'JO 2026'],
      imageUrl: 'https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?w=800&q=80'
    },
    {
      id: 'ter-volley-tournoi',
      titre: 'Volleyball : L\'équipe féminine du Sénégal se qualifie pour le tournoi olympique',
      resume: 'Victoire décisive 3-0 face au Kenya lors du tournoi de qualification africaine. Les Lionnes rejoignent les 12 équipes qualifiées pour Dakar 2026.',
      categorie: 'international',
      source_nom: 'Olympics.com',
      source_url: 'https://olympics.com',
      date_relative: 'Il y a 1 jour',
      temps_lecture: '2 min',
      importance: 'tertiary',
      tags: ['Volleyball', 'Qualification', 'Féminin'],
      imageUrl: 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=800&q=80'
    },
    {
      id: 'ter-ceremonie-ouverture',
      titre: 'Cérémonie d\'ouverture JO 2026 : fusion spectaculaire de tradition et modernité',
      resume: 'Un spectacle de 3 heures mêlant danse sabar, percussions djembé et performances high-tech avec Omar Sy et Khaby Lame comme ambassadeurs officiels.',
      categorie: 'jo2026',
      source_nom: 'Olympics.com',
      source_url: 'https://olympics.com',
      date_relative: 'Il y a 2 jours',
      temps_lecture: '6 min',
      importance: 'tertiary',
      tags: ['Cérémonie', 'Culture', 'JO 2026'],
      imageUrl: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&q=80'
    },
    {
      id: 'ter-lutte-formation',
      titre: 'Lutte : Ouverture d\'un centre de formation olympique à Thiès',
      resume: 'Le nouveau centre d\'entraînement accueillera les meilleurs lutteurs sénégalais en préparation des Jeux Olympiques avec des équipements de pointe.',
      categorie: 'lutte',
      source_nom: 'Seneweb.com',
      source_url: 'https://seneweb.com',
      date_relative: 'Il y a 2 jours',
      temps_lecture: '3 min',
      importance: 'tertiary',
      tags: ['Lutte', 'Formation', 'Infrastructure'],
      imageUrl: 'https://images.unsplash.com/photo-1517344800994-1e9b6e41e9f1?w=800&q=80'
    }
  ];

  let filteredArticles = allArticles;
  if (categorie !== 'tous') {
    filteredArticles = allArticles.filter(a => a.categorie === categorie);
  }

  return {
    articles: filteredArticles,
    tendances: [
      {
        rang: 1,
        sujet: 'Dakar 2026 - Programme complet dévoilé',
        categorie: 'jo2026',
        vues: '45k'
      },
      {
        rang: 2,
        sujet: 'Balla Gaye 2 vs Eumeu Sène - Combat historique',
        categorie: 'lutte',
        vues: '38k'
      },
      {
        rang: 3,
        sujet: 'Lions du Sénégal en demi-finale',
        categorie: 'football',
        vues: '32k'
      },
      {
        rang: 4,
        sujet: 'Record africain du 100m féminin battu',
        categorie: 'athletisme',
        vues: '28k'
      },
      {
        rang: 5,
        sujet: 'Village olympique - Visite virtuelle',
        categorie: 'jo2026',
        vues: '24k'
      }
    ]
  };
}

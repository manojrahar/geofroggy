export interface CountryHighlightStory {
  title: string;
  topic: "Traditions" | "Cuisine" | "Heritage";
  summary: string;
  author: string;
}

export interface CountryEntry {
  slug: string;
  code: string;
  name: string;
  region: "Africa" | "Asia" | "Europe" | "Americas" | "Oceania";
  capital: string;
  currency: string;
  description: string;
  cardDescription: string;
  overview: string;
  posts_count: number;
  languages: string[];
  population: number;
  climate: "Tropical" | "Desert" | "Temperate" | "Mediterranean" | "Polar" | "Mountain";
  image: string;
  photo: { caption: string; author: string; source: string; license: string; licenseUrl?: string };
  culturalBreakdown: { label: string; pct: number; topic: CountryHighlightStory["topic"] }[];
  quickFacts: { title: string; detail: string }[];
  featuredStories: CountryHighlightStory[];
}

export const countriesData: CountryEntry[] = [
  {
    slug: "india",
    code: "IN",
    name: "India",
    region: "Asia",
    capital: "New Delhi",
    currency: "Indian Rupee (INR)",
    cardDescription: "Diwali lamps light the doorways of Indian homes.",
    description:
      "Subcontinent of ancient philosophical roots, dazzling festivals like Diwali, and vibrant cultural diversity.",
    overview:
      "From mountain monasteries in Ladakh to backwater craft guilds in Kerala, India carries thousands of living languages, textile looms, seasonal harvests, and neighborhood festivals passed down through families.",
    posts_count: 52,
    languages: ["Hindi", "English", "Bengali"],
    population: 1417000000,
    climate: "Tropical",
    image: "/website-images/atlas/india.jpg",
    photo: {
      caption: "A rangoli surrounded by oil lamps for Diwali in India",
      author: "Subharnab Majumdar",
      source: "https://commons.wikimedia.org/wiki/File:The_Rangoli_of_Lights.jpg",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    },
    culturalBreakdown: [
      { label: "Festivals & Rituals", pct: 92, topic: "Traditions" },
      { label: "Regional Cuisine", pct: 88, topic: "Cuisine" },
      { label: "Handloom & Craft", pct: 84, topic: "Heritage" },
      { label: "Music & Folk Arts", pct: 79, topic: "Traditions" },
    ],
    quickFacts: [
      {
        title: "22 Scheduled Languages",
        detail: "Hundreds of local dialects shape poetry, street signage, and oral storytelling across every state.",
      },
      {
        title: "Seasonal Festival Calendar",
        detail: "Celebrations like Diwali, Pongal, Onam, and Holi turn neighborhoods into shared community tables.",
      },
      {
        title: "Regional Craft Hubs",
        detail: "Block printing in Jaipur, silk weaving in Varanasi, and pottery traditions remain deeply community-led.",
      },
    ],
    featuredStories: [
      {
        title: "Clay Lamps Along the Ghats",
        topic: "Traditions",
        summary: "How neighborhood potters prepare weeks ahead for autumn lantern nights and family courtyard gatherings.",
        author: "Anaya Patel",
      },
      {
        title: "Spices of a Monsoon Morning",
        topic: "Cuisine",
        summary: "Inside coastal tea stalls where cardamom, roasted chickpeas, and monsoon rain bring neighbors together.",
        author: "Rohan Mehta",
      },
      {
        title: "Stepwells & Desert Rainwater",
        topic: "Heritage",
        summary: "Rediscovering centuries-old stone stepwells in Rajasthan built for shade, gatherings, and water conservation.",
        author: "Kavya Nair",
      },
    ],
  },
  {
    slug: "american-samoa",
    code: "AS",
    name: "American Samoa",
    region: "Oceania",
    capital: "Pago Pago",
    currency: "US Dollar (USD)",
    cardDescription: "Village life follows the traditions of Fa‘a Samoa.",
    description:
      "Polynesian archipelago shaped by Fa'a Samoa, coastal village life, sacred reef stewardship, and oral traditions.",
    overview:
      "Across Tutuila and the Manu'a islands, everyday life centers on Fa'a Samoa—the Samoan Way—where extended family networks, woven siapo barkcloth, open-air fale gatherings, and ocean navigation preserve centuries of Polynesian memory.",
    posts_count: 11,
    languages: ["Samoan", "English"],
    population: 44000,
    climate: "Tropical",
    image: "/website-images/atlas/american-samoa.jpg",
    photo: {
      caption: "Pago Pago Harbor and the green mountains of Tutuila, American Samoa",
      author: "Iseulaolemoana",
      source: "https://commons.wikimedia.org/wiki/File:Pagopago_amerika_s%C4%81moa.jpg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    },
    culturalBreakdown: [
      { label: "Oral History & Song", pct: 90, topic: "Traditions" },
      { label: "Ocean & Island Ecology", pct: 86, topic: "Traditions" },
      { label: "Tatau & Siapo Crafts", pct: 82, topic: "Heritage" },
      { label: "Community Feasts", pct: 78, topic: "Cuisine" },
    ],
    quickFacts: [
      {
        title: "Fa'a Samoa",
        detail: "Respect for elders, shared village hospitality, and stewardship of ancestral land guide daily life.",
      },
      {
        title: "Siapo Craftwork",
        detail: "Mulberry bark is beaten, patterned with natural dyes, and worn during ceremonial village milestones.",
      },
      {
        title: "Umu Earth Ovens",
        detail: "Volcanic stones roast taro, breadfruit, and fresh fish wrapped in banana leaves for Sunday gatherings.",
      },
    ],
    featuredStories: [
      {
        title: "Voices Inside the Fale",
        topic: "Traditions",
        summary: "Village elders gather at dusk to pass down genealogy chants and island navigation memories.",
        author: "Leilani Tuvalu",
      },
      {
        title: "Sunday Umu by Pago Pago Harbor",
        topic: "Cuisine",
        summary: "Smoke from coconut husks and warm taro leaves mark the weekly gathering of three generations.",
        author: "Tui Manu'a",
      },
      {
        title: "Hand-Printed Siapo Cloth",
        topic: "Heritage",
        summary: "Tracing geometric sea and frond motifs stamped carefully onto hand-beaten paper mulberry bark.",
        author: "Malia Fono",
      },
    ],
  },
  {
    slug: "nigeria",
    code: "NG",
    name: "Nigeria",
    region: "Africa",
    capital: "Abuja",
    currency: "Nigerian Naira (NGN)",
    cardDescription: "Kano’s dye pits keep a tradition of indigo alive.",
    description:
      "Vibrant home to Nollywood, Afrobeat rhythms, Kano dye pits, and over 250 diverse ethnic traditions.",
    overview:
      "From ancient indigo dye pits in Kano to thriving contemporary music and storytelling studios in Lagos, Nigeria's energy flows through deep literary roots, fabric dyeing, and community markets.",
    posts_count: 24,
    languages: ["English", "Yoruba", "Hausa", "Igbo"],
    population: 218541000,
    climate: "Tropical",
    image: "/website-images/atlas/nigeria.jpg",
    photo: {
      caption: "A dyer working at the Kofar Mata dye pits in Kano, Nigeria",
      author: "Shots by abdul",
      source: "https://commons.wikimedia.org/wiki/File:Kofar_mata_dye_pit_2.jpg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    },
    culturalBreakdown: [
      { label: "Music & Afrobeat", pct: 94, topic: "Traditions" },
      { label: "Textile & Dye Craft", pct: 85, topic: "Heritage" },
      { label: "Literary & Film", pct: 89, topic: "Traditions" },
      { label: "Street Food Culture", pct: 83, topic: "Cuisine" },
    ],
    quickFacts: [
      {
        title: "Kano Kofar Mata Dye Pits",
        detail: "Operating for centuries, artisans ferment natural indigo leaves inside deep clay-lined stone wells.",
      },
      {
        title: "Over 500 Languages",
        detail: "Proverbs in Yoruba, Igbo, and Hausa carry humor, history, and everyday wisdom.",
      },
      {
        title: "Vibrant Creative Scene",
        detail: "Independent storytellers, fashion designers, and photographers bridge local heritage and global youth culture.",
      },
    ],
    featuredStories: [
      {
        title: "The Indigo Hands of Kano",
        topic: "Heritage",
        summary: "Inside historic open-air dye pits where cotton cloth emerges deep midnight blue.",
        author: "Amina Diallo",
      },
      {
        title: "Smoky Jollof & Market Rhythms",
        topic: "Cuisine",
        summary: "Why open-fire pots and friendly regional debates turn weekend cooking into community theater.",
        author: "Chidi Okafor",
      },
      {
        title: "Talking Drums at Dusk",
        topic: "Traditions",
        summary: "Listening to Yoruba hourglass percussion imitate spoken tone across celebratory courtyards.",
        author: "Tunde Adeyemi",
      },
    ],
  },
  {
    slug: "japan",
    code: "JP",
    name: "Japan",
    region: "Asia",
    capital: "Tokyo",
    currency: "Japanese Yen (JPY)",
    cardDescription: "Tea ceremonies bring attention to each gesture.",
    description:
      "Harmonious balance of ancient Shinto shrines, Zen gardens, tea ceremonies, and futuristic innovation.",
    overview:
      "Across four seasons—cherry blossoms, summer lanterns, maple autumns, and cedar winters—Japan celebrates mindful craft, quiet wooden joinery, neighborhood matsuri parades, and regional home cooking.",
    posts_count: 38,
    languages: ["Japanese"],
    population: 125120000,
    climate: "Temperate",
    image: "/website-images/atlas/japan.jpg",
    photo: {
      caption: "Kinkaku-ji, the Golden Pavilion, reflected in its pond in Kyoto, Japan",
      author: "Ray in Manila",
      source: "https://commons.wikimedia.org/wiki/File:Kinkakuji_%28Golden_Pavilion%29%2C_Kyoto%2C_Japan_-_34036736784.jpg",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    },
    culturalBreakdown: [
      { label: "Craft & Joinery", pct: 91, topic: "Heritage" },
      { label: "Seasonal Festivals", pct: 87, topic: "Traditions" },
      { label: "Culinary Craft", pct: 93, topic: "Cuisine" },
      { label: "Architecture & Shrines", pct: 85, topic: "Heritage" },
    ],
    quickFacts: [
      {
        title: "Wooden Temple Joinery",
        detail: "Traditional carpenters lock cypress beams cleanly without metal nails so structures breathe for centuries.",
      },
      {
        title: "Matsuri Neighborhood Floats",
        detail: "Local towns preserve carved festival floats accompanied by flute and taiko drum ensembles.",
      },
      {
        title: "Regional Washoku",
        detail: "From Hokkaido kelp broths to Kyoto pickled vegetables, flavors reflect hyper-local seasons.",
      },
    ],
    featuredStories: [
      {
        title: "Cedar Joinery in Kyoto",
        topic: "Heritage",
        summary: "Apprentices measure wooden joints by hand to restore century-old neighborhood machiya homes.",
        author: "Kenji Sato",
      },
      {
        title: "Morning Dashi & Alley Markets",
        topic: "Cuisine",
        summary: "Following steamed cedar aroma down narrow lanes before the morning train rush.",
        author: "Hana Watanabe",
      },
      {
        title: "Lantern Paths of Obon",
        topic: "Traditions",
        summary: "Families gather under warm paper lanterns to dance and honor remembered ancestors.",
        author: "Daichi Mori",
      },
    ],
  },
  {
    slug: "brazil",
    code: "BR",
    name: "Brazil",
    region: "Americas",
    capital: "Brasilia",
    currency: "Brazilian Real (BRL)",
    cardDescription: "Samba fills the streets during Rio’s Carnival.",
    description:
      "Land of samba, Amazonian biodiversity, world-famous Rio Carnival, and rich regional culinary heritage.",
    overview:
      "Shaped by Indigenous roots, African rhythms, and Atlantic coastal towns, Brazil blends lively street percussion circles, Amazonian river life, and open-air weekend markets.",
    posts_count: 31,
    languages: ["Portuguese"],
    population: 214300000,
    climate: "Tropical",
    image: "/website-images/atlas/brazil.jpg",
    photo: {
      caption: "Portela’s samba school parade at Rio Carnival, Brazil",
      author: "Fernando Frazão/Agência Brasil",
      source: "https://commons.wikimedia.org/wiki/File:Desfile_Portela_2014_%28906185%29.jpg",
      license: "CC BY 3.0 br",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0/br/deed.en",
    },
    culturalBreakdown: [
      { label: "Rhythm & Carnival", pct: 95, topic: "Traditions" },
      { label: "Amazon Heritage", pct: 84, topic: "Heritage" },
      { label: "Community Sports", pct: 88, topic: "Traditions" },
      { label: "Afro-Brazilian Cuisine", pct: 86, topic: "Cuisine" },
    ],
    quickFacts: [
      {
        title: "Roda de Samba Gatherings",
        detail: "Informal circular table sessions invite everyone nearby to clap, sing, and improvise rhythms.",
      },
      {
        title: "Bahian Market Flavors",
        detail: "Coastal Salvador showcases palm-oil stews, coconut, and vibrant street traditions.",
      },
      {
        title: "River Communities",
        detail: "Floating wooden boat libraries and markets connect towns across the Amazon basin.",
      },
    ],
    featuredStories: [
      {
        title: "Sunday Circle Under the Mango Tree",
        topic: "Traditions",
        summary: "Neighbors bring guitars, tambourines, and homemade snacks to keep samba alive on quiet streets.",
        author: "Mateo Silva",
      },
      {
        title: "Cassava Flour Along the River",
        topic: "Cuisine",
        summary: "Toasting golden farinha in copper pans across generations of northern Brazilian cooks.",
        author: "Camila Souza",
      },
      {
        title: "Painted Boats of Parintins",
        topic: "Heritage",
        summary: "Folk artists transform river barges into floating folkloric murals each summer.",
        author: "Rafael Costa",
      },
    ],
  },
  {
    slug: "italy",
    code: "IT",
    name: "Italy",
    region: "Europe",
    capital: "Rome",
    currency: "Euro (EUR)",
    cardDescription: "Rome’s ruins stand beside busy modern streets.",
    description:
      "Cradle of Renaissance art, timeless Roman ruins, coastal culinary traditions, and passionate local heritage.",
    overview:
      "Every hillside town and Mediterranean harbor in Italy moves to the rhythm of local piazzas, family harvests, hand-rolled regional pasta shapes, and historic stone craft.",
    posts_count: 27,
    languages: ["Italian"],
    population: 58850000,
    climate: "Mediterranean",
    image: "/website-images/atlas/italy.jpg",
    photo: {
      caption: "Gondolas and boats on the Grand Canal near Rialto in Venice, Italy",
      author: "Abxbay",
      source: "https://commons.wikimedia.org/wiki/File:Rialto_vista_dietra-camerlenghi.JPG",
      license: "Public domain",
    },
    culturalBreakdown: [
      { label: "Regional Gastronomy", pct: 94, topic: "Cuisine" },
      { label: "Piazza Life", pct: 89, topic: "Traditions" },
      { label: "Historic Art & Craft", pct: 91, topic: "Heritage" },
      { label: "Local Harvests", pct: 82, topic: "Cuisine" },
    ],
    quickFacts: [
      {
        title: "Village Piazza Passeggiata",
        detail: "Evening walks through town squares bring neighbors of every age outdoors to catch up.",
      },
      {
        title: "300+ Regional Pastas",
        detail: "Shapes changed valley by valley depending on grain varieties and family kitchen tools.",
      },
      {
        title: "Ceramic & Mosaic Towns",
        detail: "Workshops in Sicily, Umbria, and Amalfi preserve centuries-old kiln glazing patterns.",
      },
    ],
    featuredStories: [
      {
        title: "Nonnas of Bari Old Town",
        topic: "Cuisine",
        summary: "Wooden boards line sunlit alleys where families shape orecchiette pasta by thumb before noon.",
        author: "Luca Romano",
      },
      {
        title: "Evenings in the Stone Square",
        topic: "Traditions",
        summary: "Watching generations cross paths beneath warm balcony lanterns after dinner.",
        author: "Sofia Conti",
      },
      {
        title: "Hand-Glazed Coastal Tiles",
        topic: "Heritage",
        summary: "Lemon groves and cobalt sea blues painted onto terracotta across Amalfi workshops.",
        author: "Marco Rossi",
      },
    ],
  },
  {
    slug: "kenya",
    code: "KE",
    name: "Kenya",
    region: "Africa",
    capital: "Nairobi",
    currency: "Kenyan Shilling (KES)",
    cardDescription: "Maasai beadwork tells stories through colour.",
    description:
      "Majestic Great Rift Valley, Swahili coastal poetry, Maasai beadwork, and world-class athletic heritage.",
    overview:
      "From carved wooden dhow sails drifting past Lamu Island to high-altitude running trails in the Rift Valley, Kenya weaves storytelling through beadwork patterns, coastal Swahili verse, and community stewardship.",
    posts_count: 19,
    languages: ["Swahili", "English"],
    population: 54030000,
    climate: "Tropical",
    image: "/website-images/atlas/kenya.jpg",
    photo: {
      caption: "A carved Swahili door in a coral-stone wall in Lamu, Kenya",
      author: "Elena.laps",
      source: "https://commons.wikimedia.org/wiki/File:Swahili_door_and_traditional_coral_walls_in_Lamu%2C_Kenya.jpg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    },
    culturalBreakdown: [
      { label: "Swahili Coastal Heritage", pct: 87, topic: "Heritage" },
      { label: "Beadwork & Ornament", pct: 90, topic: "Heritage" },
      { label: "Highland Athletics", pct: 85, topic: "Traditions" },
      { label: "Community Markets", pct: 81, topic: "Cuisine" },
    ],
    quickFacts: [
      {
        title: "Beadwork Meanings",
        detail: "Bead colors and spacing traditionally share life milestones, pride, and community identity.",
      },
      {
        title: "Carved Doors of Lamu",
        detail: "Hand-carved mangrove wood doors line quiet coral-stone alleyways along Kenya's coast.",
      },
      {
        title: "Harambee Spirit",
        detail: "Swahili for 'all pull together', capturing neighborhood cooperation on shared goals.",
      },
    ],
    featuredStories: [
      {
        title: "Wooden Dhows at Low Tide",
        topic: "Heritage",
        summary: "Carpenters on Lamu Island repair traditional lateen sails using hand-forged tools.",
        author: "Amina Hassan",
      },
      {
        title: "Sunrise Runs in Iten",
        topic: "Traditions",
        summary: "Red-clay trails filled with early morning runners sharing bread and tea afterward.",
        author: "Samuel Kiprop",
      },
      {
        title: "Cardamom Mandazi & Coastal Chai",
        topic: "Cuisine",
        summary: "Golden fried coconut dough paired with spiced tea along warm coastal evenings.",
        author: "Wanjiku Mwangi",
      },
    ],
  },
  {
    slug: "mexico",
    code: "MX",
    name: "Mexico",
    region: "Americas",
    capital: "Mexico City",
    currency: "Mexican Peso (MXN)",
    cardDescription: "Families honour loved ones on Día de los Muertos.",
    description:
      "Color-drenched Dia de los Muertos, ancient Mayan pyramids, artisanal textiles, and UNESCO gastronomy.",
    overview:
      "Across mountain weaving valleys, vibrant marigold altars, and centuries-old corn milpas, Mexico expresses memory through vibrant natural dyes, neighborhood fiestas, and shared kitchen craft.",
    posts_count: 29,
    languages: ["Spanish", "Nahuatl"],
    population: 128500000,
    climate: "Tropical",
    image: "/website-images/atlas/mexico.jpg",
    photo: {
      caption: "A family Day of the Dead altar decorated with marigolds in Oaxaca, Mexico",
      author: "Thayne Tuason",
      source: "https://commons.wikimedia.org/wiki/File:Oaxaca_Mexico-_personal_family_shrine_for_Day_of_the_Dead.jpg",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0",
    },
    culturalBreakdown: [
      { label: "Festivals & Ofrendas", pct: 95, topic: "Traditions" },
      { label: "Culinary Heritage", pct: 92, topic: "Cuisine" },
      { label: "Indigenous Looms", pct: 88, topic: "Heritage" },
      { label: "Murals & Folk Art", pct: 86, topic: "Heritage" },
    ],
    quickFacts: [
      {
        title: "Teotitlan Wool Dyes",
        detail: "Weavers create vivid reds and purples using cochineal insects and wild mountain herbs.",
      },
      {
        title: "Heirloom Corn Varieties",
        detail: "Over 60 native corn varieties bring deep color and flavor to village tortillas.",
      },
      {
        title: "Marigold Memory Trails",
        detail: "Families arrange cempasuchil petals and cut paper banners each autumn to honor loved ones.",
      },
    ],
    featuredStories: [
      {
        title: "Weavers of Oaxaca's Foothills",
        topic: "Heritage",
        summary: "Pedal looms and natural pomegranate dyes keep ancestral Zapotec geometry thriving.",
        author: "Diego Rojas",
      },
      {
        title: "Stone-Ground Cacao in the Market",
        topic: "Cuisine",
        summary: "Warm cinnamon and roasted cacao beans ground into morning drinking chocolate.",
        author: "Lucia Morales",
      },
      {
        title: "Paper Banners for Autumn Nights",
        topic: "Traditions",
        summary: "Carving delicate papel picado sheets to frame hometown plaza celebrations.",
        author: "Mateo Cruz",
      },
    ],
  },
  {
    slug: "finland",
    code: "FI",
    name: "Finland",
    region: "Europe",
    capital: "Helsinki",
    currency: "Euro (EUR)",
    cardDescription: "Saunas are part of everyday life in Finland.",
    description:
      "Lapland aurora borealis, sauna culture, serene thousand lakes, and innovative sustainable Nordic living.",
    overview:
      "Guided by 'Everyman's Right'—free open access to forests and berry trails—and deep respect for quiet lakes, Finnish daily life balances warm wood-fired sauna evenings with winter Arctic resilience.",
    posts_count: 14,
    languages: ["Finnish", "Swedish"],
    population: 5541000,
    climate: "Polar",
    image: "/website-images/atlas/finland.jpg",
    photo: {
      caption: "The sea fortress of Suomenlinna off Helsinki, Finland",
      author: "Michal Pise, Michal.Pise",
      source: "https://commons.wikimedia.org/wiki/File:Suomenlinna_%28cropped%29.jpg",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    },
    culturalBreakdown: [
      { label: "Sauna & Lake Rituals", pct: 93, topic: "Traditions" },
      { label: "Arctic & Sami Stories", pct: 84, topic: "Heritage" },
      { label: "Nordic Design & Craft", pct: 86, topic: "Heritage" },
      { label: "Foraging & Rye Baking", pct: 80, topic: "Cuisine" },
    ],
    quickFacts: [
      {
        title: "Everyman's Right (Jokamiehenoikeus)",
        detail: "Everyone can freely walk, ski, and forage wild bilberries and mushrooms across open woods.",
      },
      {
        title: "Wood-Fired Sauna",
        detail: "More than three million saunas bring families and neighbors together year-round.",
      },
      {
        title: "Winter Lantern Paths",
        detail: "During polar twilight months, snow lanterns brighten front porches across northern villages.",
      },
    ],
    featuredStories: [
      {
        title: "Birch Smoke Over Still Lakes",
        topic: "Traditions",
        summary: "Stepping from birch-heated sauna steam straight into cool twilight lake water.",
        author: "Elena Rostova",
      },
      {
        title: "Sourdough Rye & Cloudberry Jam",
        topic: "Cuisine",
        summary: "Baking hearty dark rye rings handed down in family stone ovens.",
        author: "Mikko Virtanen",
      },
      {
        title: "Sami Winter Craftsmanship",
        topic: "Heritage",
        summary: "Carving reindeer antler tools and singing joik melodies under northern skies.",
        author: "Aino Korhonen",
      },
    ],
  },
  {
    slug: "morocco",
    code: "MA",
    name: "Morocco",
    region: "Africa",
    capital: "Rabat",
    currency: "Moroccan Dirham (MAD)",
    cardDescription: "Zellige tiles form patterns in Morocco’s medinas.",
    description:
      "Intricate mosaic zellige tilework, bustling historic medinas, aromatic tagines, and Atlas mountain valleys.",
    overview:
      "Where cedar mountain passes open onto ochre kasbahs and mosaic courtyards, Morocco celebrates mint-tea hospitality, hand-chiselled zellige tilework, and centuries-old artisan guilds.",
    posts_count: 22,
    languages: ["Arabic", "Berber", "French"],
    population: 37460000,
    climate: "Mediterranean",
    image: "/website-images/atlas/morocco.jpg",
    photo: {
      caption: "The tiled Bab Bou Jeloud gate in Fez, Morocco",
      author: "Bjørn Christian Tørrissen",
      source: "https://commons.wikimedia.org/wiki/File:Fes_Bab_Bou_Jeloud_2011.jpg",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    },
    culturalBreakdown: [
      { label: "Zellige & Architecture", pct: 91, topic: "Heritage" },
      { label: "Culinary & Mint Tea", pct: 90, topic: "Cuisine" },
      { label: "Amazigh Mountain Rugs", pct: 85, topic: "Heritage" },
      { label: "Storyteller Squares", pct: 82, topic: "Traditions" },
    ],
    quickFacts: [
      {
        title: "Hospitality in Mint Tea",
        detail: "Poured from high overhead for a foamy crown, sweet green tea with fresh mint greets every guest.",
      },
      {
        title: "Fez Craft Guilds",
        detail: "Geometric tile masters assemble thousands of hand-cut glazed pieces completely face down from memory.",
      },
      {
        title: "Friday Couscous Gatherings",
        detail: "Families share tall terracotta dishes topped with seven slow-simmered seasonal vegetables.",
      },
    ],
    featuredStories: [
      {
        title: "Chisels & Glaze in Fez",
        topic: "Heritage",
        summary: "Inside tiled courtyard workshops turning baked grey clay into star geometry.",
        author: "Youssef Benali",
      },
      {
        title: "Slow Clay Tagines on Embers",
        topic: "Cuisine",
        summary: "Preserved lemons, saffron, and mountain olives simmering inside conical earthen lids.",
        author: "Salma Idrissi",
      },
      {
        title: "Songs of the High Atlas",
        topic: "Traditions",
        summary: "Frame drums echo across terraced walnut orchards after autumn harvests.",
        author: "Tariq Amrani",
      },
    ],
  },
  {
    slug: "ethiopia",
    code: "ET",
    name: "Ethiopia",
    region: "Africa",
    capital: "Addis Ababa",
    currency: "Ethiopian Birr (ETB)",
    cardDescription: "Timkat brings worshippers to the water.",
    description:
      "Birthplace of coffee, rock-hewn churches of Lalibela, vibrant Timkat celebrations, and ancient script.",
    overview:
      "With its own thirteen-month calendar, ancient Ge'ez script, rock-carved sanctuaries, and unhurried green-bean coffee ceremonies, Ethiopia protects one of Africa's oldest continuous literary heritages.",
    posts_count: 16,
    languages: ["Amharic", "Oromo"],
    population: 123400000,
    climate: "Mountain",
    image: "/website-images/atlas/ethiopia.jpg",
    photo: {
      caption: "Priests in white robes and colorful sashes during Timkat in Ethiopia",
      author: "Jean Rebiffé",
      source: "https://commons.wikimedia.org/wiki/File:Timkat_priests.jpg",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0",
    },
    culturalBreakdown: [
      { label: "Coffee Ceremonies", pct: 94, topic: "Traditions" },
      { label: "Ancient Ge'ez Heritage", pct: 88, topic: "Heritage" },
      { label: "Timkat & Music", pct: 87, topic: "Cuisine" },
      { label: "Shared Injera Tables", pct: 89, topic: "Traditions" },
    ],
    quickFacts: [
      {
        title: "Three Rounds of Buna",
        detail: "Neighbors gather for abol, tona, and baraka—three roasted coffee pours symbolizing fellowship.",
      },
      {
        title: "Hand-Woven Shemma Shawls",
        detail: "Bright geometric tibeb borders finish airy white cotton garments for festivals.",
      },
      {
        title: "Unique Calendar & Script",
        detail: "Twelve 30-day months plus one short 5–6 day sunny season define civic life.",
      },
    ],
    featuredStories: [
      {
        title: "Green Beans Over Charcoal",
        topic: "Traditions",
        summary: "Fresh grass, frankincense smoke, and unhurried conversation over three cups of freshly roasted coffee.",
        author: "Selamawit Bekele",
      },
      {
        title: "Fermenting Teff on Clay Griddles",
        topic: "Cuisine",
        summary: "Sharing spiced lentil stews atop spongy injera flatbread from one central platter.",
        author: "Dawit Tesfaye",
      },
      {
        title: "Embroidered Border Looms",
        topic: "Heritage",
        summary: "Dorze weavers craft intricate diamond patterns along highland mist roads.",
        author: "Hanna Girma",
      },
    ],
  },
  {
    slug: "australia",
    code: "AU",
    name: "Australia",
    region: "Oceania",
    capital: "Canberra",
    currency: "Australian Dollar (AUD)",
    cardDescription: "First Nations songlines connect stories to land.",
    description:
      "65,000 years of Indigenous First Nations songlines, red desert outback, and the Great Barrier Reef.",
    overview:
      "From ancient ochre painting galleries across Arnhem Land to coastal surf lifeguards and cosmopolitan food laneways, Australia carries both the world's oldest living cultures and dynamic modern harbor cities.",
    posts_count: 18,
    languages: ["English"],
    population: 26000000,
    climate: "Temperate",
    image: "/website-images/atlas/australia.jpg",
    photo: {
      caption: "Sydney Opera House and Harbour Bridge at dusk, Australia",
      author: "Benh LIEU SONG ( Flickr )",
      source: "https://commons.wikimedia.org/wiki/File:Sydney_Opera_House_and_Harbour_Bridge_Dusk_%282%29_2019-06-21.jpg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    },
    culturalBreakdown: [
      { label: "First Nations Songlines", pct: 91, topic: "Heritage" },
      { label: "Coastal & Reef Care", pct: 87, topic: "Traditions" },
      { label: "Outdoor Lifestyle", pct: 84, topic: "Traditions" },
      { label: "Multicultural Food", pct: 86, topic: "Cuisine" },
    ],
    quickFacts: [
      {
        title: "Living Songlines",
        detail: "First Nations elders pass down ecological maps of rivers, seasons, and landmarks through song and paint.",
      },
      {
        title: "Marine Reef Guardians",
        detail: "Indigenous sea rangers and marine biologists monitor coral reefs along northern coastlines.",
      },
      {
        title: "Neighborhood Coffee Roasters",
        detail: "Early-morning cafe tables anchor seaside and city neighborhood culture.",
      },
    ],
    featuredStories: [
      {
        title: "Walking Country at Sunrise",
        topic: "Heritage",
        summary: "Learning seasonal plant calendars and natural ochre stories from community elders.",
        author: "Kylie Narran",
      },
      {
        title: "Laneway Roasters of Melbourne",
        topic: "Cuisine",
        summary: "Small-batch bakeries, lemon myrtle pastries, and lively morning chatter.",
        author: "Liam Gallagher",
      },
      {
        title: "Coral Caretakers North of Cairns",
        topic: "Traditions",
        summary: "Traditional sea-country stewardship protecting turtle nesting beaches.",
        author: "Maya Reid",
      },
    ],
  },
  {
    slug: "peru",
    code: "PE",
    name: "Peru",
    region: "Americas",
    capital: "Lima",
    currency: "Peruvian Sol (PEN)",
    cardDescription: "Andean weavers pass patterns down through families.",
    description:
      "Ancient Incan citadel of Machu Picchu, vibrant Andean weaving, ceviche gastronomy, and Amazon rainforest.",
    overview:
      "Ascending from Pacific fishing harbors through terraced Andean potato farms to cloud forests, Peru preserves pre-Columbian dry-stone engineering, backstrap weaving traditions, and celebrated coastal flavors.",
    posts_count: 21,
    languages: ["Spanish", "Quechua", "Aymara"],
    population: 34000000,
    climate: "Mountain",
    image: "/website-images/atlas/peru.jpg",
    photo: {
      caption: "Machu Picchu and the surrounding Andes in Peru",
      author: "Draceane",
      source: "https://commons.wikimedia.org/wiki/File:Machu_Picchu%2C_2023_%28012%29.jpg",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    },
    culturalBreakdown: [
      { label: "Andean Weaving", pct: 91, topic: "Heritage" },
      { label: "Incan Stone & Terraces", pct: 90, topic: "Heritage" },
      { label: "Biodiverse Cuisine", pct: 93, topic: "Cuisine" },
      { label: "Highland Festivals", pct: 84, topic: "Traditions" },
    ],
    quickFacts: [
      {
        title: "3,000+ Native Potatoes",
        detail: "Andean farming cooperatives guard colorful heirloom tubers cultivated across steep mountain tiers.",
      },
      {
        title: "Living Backstrap Looms",
        detail: "Each braided band Pattern records home village mountains, rivers, and family emblems.",
      },
      {
        title: "Pacific to Amazon Cuisine",
        detail: "Lime-cured coastal fish meets wild jungle fruits and highland roasted corn.",
      },
    ],
    featuredStories: [
      {
        title: "Colors of Chinchero Looms",
        topic: "Heritage",
        summary: "Washing alpaca wool with wild roots and spinning threads beside terraced valley clouds.",
        author: "Elena Quispe",
      },
      {
        title: "Noon Ceviche by the Pier",
        topic: "Cuisine",
        summary: "Crisp tiger's milk lime marinade, sweet potato, and giant highland corn kernels.",
        author: "Carlos Mendoza",
      },
      {
        title: "Terraces Carved Into Cloud Peaks",
        topic: "Traditions",
        summary: "How community irrigation channels still nourish ancestral highland harvests.",
        author: "Valeria Paredes",
      },
    ],
  },
];

export function getCountryBySlug(slug: string): CountryEntry | undefined {
  return countriesData.find((c) => c.slug.toLowerCase() === slug.toLowerCase());
}

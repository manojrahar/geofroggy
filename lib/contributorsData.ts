export interface Contributor {
  id: string;
  name: string;
  country: string;
  countrySlug: string;
  region: "Africa" | "Asia" | "Europe" | "Americas";
  focus: string;
  bio: string;
  avatar: string;
  storiesCount: number;
}

export const contributorsData: Contributor[] = [
  {
    id: "1",
    name: "Adam Watts",
    country: "USA",
    countrySlug: "nigeria",
    region: "Americas",
    focus: "Colors of Kano",
    bio: "Documentary photographer and cultural archivist focusing on West African craft traditions.",
    avatar: "/website-images/contributor1.png",
    storiesCount: 18,
  },
  {
    id: "2",
    name: "Luca Romano",
    country: "Italy",
    countrySlug: "italy",
    region: "Europe",
    focus: "Mediterranean Roots",
    bio: "Culinary anthropologist exploring ancestral recipes and seasonal food traditions across coastal Italy.",
    avatar: "/website-images/contributor2.png",
    storiesCount: 24,
  },
  {
    id: "3",
    name: "Anaya Patel",
    country: "India",
    countrySlug: "india",
    region: "Asia",
    focus: "Diwali Jaipur",
    bio: "Cultural journalist capturing living folk traditions, craft communities, and regional festival rituals.",
    avatar: "/website-images/contributor3.png",
    storiesCount: 31,
  },
  {
    id: "4",
    name: "Diego Rojas",
    country: "Mexico",
    countrySlug: "mexico",
    region: "Americas",
    focus: "Oaxaca Weavers",
    bio: "Writer and educator documenting indigenous Zapotec and Mixtec textile collectives in southern Mexico.",
    avatar: "/website-images/contributor4.png",
    storiesCount: 15,
  },
  {
    id: "5",
    name: "Zanele Khoza",
    country: "South Africa",
    countrySlug: "kenya",
    region: "Africa",
    focus: "Oral Heritage",
    bio: "Community archivist and regional ambassador curating oral history recordings across southern Africa.",
    avatar: "/website-images/faces1.png",
    storiesCount: 12,
  },
  {
    id: "6",
    name: "Kenji Sato",
    country: "Japan",
    countrySlug: "japan",
    region: "Asia",
    focus: "Kyoto Timber Craft",
    bio: "Preserving timber joinery and neighborhood temple festival chronologies through detailed photo essays.",
    avatar: "/website-images/faces2.png",
    storiesCount: 22,
  },
  {
    id: "7",
    name: "Elena Rostova",
    country: "Finland",
    countrySlug: "finland",
    region: "Europe",
    focus: "Nordic Winter Lore",
    bio: "Folklore researcher chronicling Arctic resilience, wooden sauna traditions, and winter gatherings.",
    avatar: "/website-images/faces3.png",
    storiesCount: 14,
  },
  {
    id: "8",
    name: "Amina Diallo",
    country: "Nigeria",
    countrySlug: "nigeria",
    region: "Africa",
    focus: "Kano Dyeing",
    bio: "Documentary storyteller recording centuries-old indigo dye pit craftsmanship in northern Nigeria.",
    avatar: "/website-images/faces4.png",
    storiesCount: 27,
  },
];

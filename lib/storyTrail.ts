import type { CountryEntry } from "./countriesData";

export const trail = [
  {
    slug: "ethiopia",
    id: "timkat",
    name: "Timkat",
    title: "The night the procession stays by the water",
    introduction: "On the eve of Ethiopian Epiphany, a priest carries a sacred object from his parish church to the water. The journey home begins the next morning.",
    terms: "Ethiopian Epiphany Ketera tabot Timkete-Bahir",
    source: "https://ich.unesco.org/en/RL/timkat-epiphany-in-ethiopia-01491",
    credit: "UNESCO, Ethiopian Epiphany",
  },
  {
    slug: "india",
    id: "diwali",
    name: "Diwali",
    title: "A welcome drawn at the door",
    introduction: "Before the first lamp is lit, someone draws a rangoli at the doorway. A guest steps around the pattern to enter the home.",
    terms: "Deepavali festival of lights rangoli diya diyas oil lamps",
    source: "https://www.incredibleindia.gov.in/en/festivals-and-events/maharashtra/diwali",
    credit: "Incredible India, Diwali in Maharashtra",
  },
  {
    slug: "mexico",
    id: "dia-de-los-muertos",
    name: "Día de los Muertos",
    title: "A place at the table for someone missed",
    introduction: "A family sets a place for someone they miss. The objects on an ofrenda tell a story about the person they remember.",
    terms: "Day of the Dead ofrenda altar marigolds cempasúchil Oaxaca",
    source: "https://ich.unesco.org/en/lists?RL=00054",
    credit: "UNESCO, Indigenous festivity dedicated to the dead",
  },
];

export type TrailStop = (typeof trail)[number];
export const trailHref = (stop: TrailStop) => `/explore/${stop.slug}#${stop.id}`;

function normalize(text: string) {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim().replace(/\s+/g, " ");
}

export function searchCountry(country: CountryEntry, query: string) {
  const q = normalize(query);
  const matches = (text: string) => normalize(text).includes(q);
  if (!q || matches(country.name)) return { href: `/explore/${country.slug}` };
  const feature = trail.find(stop => stop.slug === country.slug &&
    matches([stop.name, stop.title, stop.terms, stop.introduction].join(" ")));
  if (feature) return { href: trailHref(feature), story: true, label: feature.name };
  const note = country.featuredStories.find(story =>
    matches([story.title, story.topic, story.author, story.summary].join(" ")));
  if (note) return {
    href: `/explore/${country.slug}?story=${encodeURIComponent(note.title)}#country-stories`,
    story: true,
    label: note.title,
  };
  const fact = country.quickFacts.find(item => matches(item.title + " " + item.detail));
  const metric = country.culturalBreakdown.find(item => matches(item.label));
  if (fact || metric || matches(country.photo.caption) || matches(country.overview) ||
      matches(country.cardDescription) || matches(country.description) || country.languages.some(matches)) {
    const section = fact ? "#country-facts" : metric ? "#culture-profile" : "";
    return { href: `/explore/${country.slug}${section}`, label: fact?.title ?? metric?.label };
  }
  return null;
}

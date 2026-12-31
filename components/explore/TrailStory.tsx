import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { trail, trailHref } from "@/lib/storyTrail";
import { countriesData, type CountryEntry } from "@/lib/countriesData";
import { StoryActions } from "../StoryActions";

export function PhotoCredit({ country }: { country: CountryEntry }) {
  const { caption, author, source, license, licenseUrl } = country.photo;
  return (
    <figcaption className="mt-3 text-sm leading-6 text-[#495a60]">
      {caption}. <a href={source} className="underline underline-offset-2">{author} · Wikimedia Commons</a>
      {" · "}
      {licenseUrl ? <a className="underline underline-offset-2" href={licenseUrl}>{license}</a> : license}
      {" · Cropped and resized."}
    </figcaption>
  );
}

export function FeaturedStory({ country, href }: { country?: CountryEntry; href?: string }) {
  const stop = href ? trail.find(item => trailHref(item) === href) : trail[0];
  const place = country ?? countriesData.find(item => item.slug === trail[0].slug)!;
  const note = place.featuredStories.find(item =>
    href === `/explore/${place.slug}?story=${encodeURIComponent(item.title)}#country-stories`);
  if (!stop && !note) return null;

  return (
    <article className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-12 py-8 grid md:grid-cols-2 gap-5 lg:gap-12 items-center">
      <figure className="order-2 md:order-1">
        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
          <Image src={place.image} alt={place.photo.caption} fill className="object-cover" />
        </div>
        <PhotoCredit country={place} />
      </figure>
      <div className="order-1 md:order-2">
        <p className="font-display text-primary font-semibold text-sm">
          {place.name} · {stop ? `${stop.name} · ${trail.indexOf(stop) + 1} of ${trail.length}` : note?.topic}
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold mt-3 leading-tight">{stop?.title ?? note?.title}</h2>
        <p className="font-prose text-base leading-7 mt-4 text-[#4b4b4b]">
          {stop ? stop.introduction : note?.summary}
        </p>
        <Link href={href ?? trailHref(trail[0])} className="btn-theme mt-5">Read the story →</Link>
        {stop && (
          <nav aria-label="Story trail" className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-primary">
            {trail.map((item, index) => (
              <span key={item.id} className="inline-flex items-center gap-2">
                {index > 0 && <span aria-hidden="true" className="text-[#62833e]">→</span>}
                <Link href={trailHref(item)} className="py-1 underline underline-offset-4 hover:text-[#416d13]">
                  {item.name}
                </Link>
              </span>
            ))}
          </nav>
        )}
      </div>
    </article>
  );
}

function Timkat() {
  return <>
        <p>For one night each January, the centre of a parish moves to the water. A pool, a river or a reservoir becomes the place where worshippers gather to remember the baptism of Jesus by John the Baptist in the Jordan.</p>
        <p>The journey begins on the eve of Timkat, Ethiopia’s celebration of Epiphany. The eve has its own name, Ketera. It refers to holding back water so it can be blessed. The place where the congregation gathers is called Timkete-Bahir.</p>
        <p>At the heart of the procession is the <em>tabot</em>, a sacred representation of the Ark of the Covenant. Each parish has its own. A priest carries it from the church, accompanied by members of the congregation. For anyone following the procession, the route is a familiar one seen from a new perspective. Streets that lead to the church now carry people away from it.</p>
        <h3 className="font-display font-semibold text-2xl text-primary">Before sunrise</h3>
        <p>The tabot stays by the water overnight. People keep vigil, praying and singing. The morning rites begin while it is still dark. Then the blessing reaches the people themselves as water is sprinkled over the congregation.</p>
        <p>In Jean Rebiffé’s photograph, the priests stand close together. Their white garments make the stripes of green, yellow and red stand out. Look at the line of staffs reaching down to the ground. The picture holds a moment of stillness in a celebration that takes people across town and back.</p>
        <h3 className="font-display font-semibold text-2xl text-primary">The road home</h3>
        <p>By midmorning, each tabot begins the return journey to its own church. Songs accompany the procession. The gathering by the water starts to separate into the different parishes that came together the evening before.</p>
        <p>That return is part of what makes the journey memorable. A place that held a crowd through the night becomes a pool or a stretch of river again. The worshippers take the songs back into their neighbourhoods.</p>
  </>;
}

function Diwali() {
  return <>
    <p>Before the first lamp is lit, there is work to do at the doorway. The floor has been swept. Someone bends down to draw a pattern where a visitor will have to look down to see it. This is a <em>rangoli</em>, a design made on the ground to welcome people into a home.</p>
    <p>In the photograph, the pattern is built around a red square. A curling shape fills its centre, and small pools of light mark the corners. The design occupies the same space as a pair of feet. To come inside, a guest has to notice it and step around it.</p>
    <h3 className="font-display font-semibold text-2xl text-primary">The work of welcome</h3>
    <p>In Maharashtra, preparations for Diwali can include cleaning the house, hanging flowers and making sweets. Some families put a garland called a <em>toran</em> over the entrance. The rangoli below and the garland above make a frame for the person arriving.</p>
    <p>Small oil lamps, or <em>diyas</em>, bring another kind of attention to that threshold. A flame catches the edge of a pattern that was clear in daylight. As the evening deepens, the lamps are visible from farther away than the colours they illuminate.</p>
    <h3 className="font-display font-semibold text-2xl text-primary">Many ways to celebrate</h3>
    <p>Diwali takes different forms across India. One story associated with the festival tells of the return of Rama, Sita and Lakshmana to Ayodhya after years away. Lamps guide them home. Other celebrations centre on different religious traditions and local customs.</p>
    <p>Look again at the small lights around the rangoli. Each one marks a spot where somebody chose to set a lamp. Together they turn an ordinary stretch of floor into a welcome.</p>
  </>;
}

function DayOfTheDead() {
  return <>
    <p>In a photograph of a family altar in Oaxaca, orange marigolds spill over a bright cloth. Fruit sits among the flowers. The arrangement invites a closer look at a question that only this family can answer. Who is coming home?</p>
    <p>In many Indigenous communities in Mexico, Día de los Muertos is a time to welcome deceased relatives back for a short visit. The celebrations fall around the end of October and the beginning of November. A household might prepare an <em>ofrenda</em>, an offering for the people it remembers.</p>
    <h3 className="font-display font-semibold text-2xl text-primary">A favourite dish</h3>
    <p>There is a particular kind of knowledge in choosing what to cook. A recipe can tell you how to make a dish. It takes a memory of someone at the table to know which dish they would have asked for.</p>
    <p>Families bring those favourite foods to the altar or the grave, alongside flowers and cut paper. In some communities, petals and candles mark a route between the cemetery and the house. The preparations give the returning visitor a way home.</p>
    <h3 className="font-display font-semibold text-2xl text-primary">What the altar holds</h3>
    <p>The festival draws on Indigenous traditions and Catholic observances. The details vary from one community to another. The altar in Oaxaca belongs to one family, with its own choices of colour, food and flowers.</p>
    <p>Across this trail, a procession has carried a sacred object back to church, a lamp has lit a doorway, and a family has laid out food for someone absent. Each gathering asks something of the people preparing it. Here, that work begins with remembering what another person loved.</p>
  </>;
}

const stories = { timkat: Timkat, diwali: Diwali, "dia-de-los-muertos": DayOfTheDead };

export function TrailStory({ country }: { country: CountryEntry }) {
  const index = trail.findIndex(stop => stop.slug === country.slug);
  const stop = trail[index];
  const next = trail[index + 1];
  const article = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!stop || !article.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      try { localStorage.setItem("geofroggy.lastTrailStory", stop.id); } catch {}
    }, { rootMargin: "-20% 0px -40% 0px" });
    observer.observe(article.current);
    return () => observer.disconnect();
  }, [stop]);

  if (!stop) return null;
  const Story = stories[stop.id as keyof typeof stories];
  return (
    <article ref={article} id={stop.id} className="scroll-mt-24 max-w-3xl mx-auto px-6 sm:px-10 py-12">
      <nav aria-label="Celebration trail" className="flex flex-wrap gap-3 text-sm text-primary mb-6">
        {trail.map(item => (
          <Link key={item.id} href={trailHref(item)} aria-current={item.id === stop.id ? "step" : undefined}
            className={item.id === stop.id ? "font-semibold border-b-2 border-[#8ac63c]" : "underline underline-offset-4"}>
            {item.name}
          </Link>
        ))}
      </nav>
      <p className="font-semibold text-primary">{country.name} · {stop.name} · {index + 1} of {trail.length}</p>
      <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight mt-3">{stop.title}</h2>
      <p className="mt-3 text-sm text-[#53636b]">GeoFroggy editorial feature</p>
      <figure className="my-7">
        <Image src={country.image} alt={country.photo.caption} width={1440} height={1080} className="rounded-2xl" />
        <PhotoCredit country={country} />
      </figure>
      <div className="font-prose text-[18px] leading-8 space-y-5 text-[#343e45]">
        <Story />
      </div>
      <p className="mt-6 text-sm text-[#53636b]">
        Source and further reading · <a className="text-primary underline" href={stop.source}>{stop.credit}</a>
      </p>
      <StoryActions title={stop.title} place={country.name} href={trailHref(stop)} />
      <Link className="block mt-6 text-primary font-semibold underline" href={next ? trailHref(next) : "/explore"}>
        {next ? `Next story · ${next.name} →` : "Explore more traditions →"}
      </Link>
    </article>
  );
}

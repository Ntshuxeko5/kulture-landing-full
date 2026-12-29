import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, MoveRight } from "lucide-react";

const pillars = [
  { n: "01", title: "Built with intent", copy: "A closer look at the machines and people moving car culture forward." },
  { n: "02", title: "Meet in person", copy: "Curated gatherings for good builds, good music, and the community around them." },
  { n: "03", title: "Wear the culture", copy: "Considered everyday pieces made for the scene and beyond it." },
];

export default function Home() {
  return <div className="site-shell">
    <section className="hero-home">
      <div className="hero-image" />
      <div className="hero-shade" />
      <div className="hero-copy">
        <p className="eyebrow light">Independent car culture · South Africa</p>
        <h1>Made for<br/><em>the culture.</em></h1>
        <div className="hero-bottom"><p>Cars, community, and considered clothing.<br/>A place for people who care about the details.</p><Link className="round-link" href="/events" aria-label="Explore events"><ArrowDownRight size={23}/></Link></div>
      </div>
      <div className="hero-index">KTR / 001 <span>25°44&apos; S — 28°11&apos; E</span></div>
    </section>

    <section className="intro-section section-pad">
      <div className="section-kicker"><span>01 — The point of view</span><span>Since day one, for the long run.</span></div>
      <div className="intro-grid"><h2>More than<br/>the <em>machines.</em></h2><div><p className="lead">Kultur brings together the people, builds, and ideas that make a scene feel like home.</p><p className="muted">From late-night conversations to the next big meet, we make room for the things that bring us together. No shortcuts. No noise. Just good taste and a shared point of view.</p><Link href="/about" className="text-link">Get to know Kultur <MoveRight size={17}/></Link></div></div>
    </section>

    <section className="feature-split"><div className="feature-photo"><span className="photo-caption">A study in stance / 001</span></div><div className="feature-copy"><p className="eyebrow">The Kultur standard</p><h2>Form follows<br/><em>feeling.</em></h2><p>We believe the best builds say something about the person behind the wheel. Thoughtful choices. A little patience. A lot of personality.</p><Link href="/journal" className="text-link">Read the journal <MoveRight size={17}/></Link></div></section>

    <section className="section-pad pillars"><div className="section-kicker"><span>02 — What brings us together</span><span>Three ways in</span></div><div className="pillar-grid">{pillars.map((item)=><article className="pillar" key={item.n}><span className="pillar-n">{item.n}</span><h3>{item.title}</h3><p>{item.copy}</p><ArrowUpRight size={19}/></article>)}</div></section>

    <section className="cta-band"><p className="eyebrow light">Find your people</p><h2>See you<br/><em>out there.</em></h2><div><p>Next up: a proper get-together.<br/>Keep an eye on the calendar.</p><Link href="/events" className="button-light">Explore events <MoveRight size={17}/></Link></div></section>
  </div>;
}

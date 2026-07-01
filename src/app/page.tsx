'use client';

import { Meta, Schema } from "@once-ui-system/core";
import { home, about, person, baseURL } from "@/resources";
import { BirdAnimation, JourneySection, ScrollCue } from "@/components/journey";

export default function Home() {
  const chapterGradients = [
    {
      id: 'ch1',
      number: 'Dawn · first light',
      title: 'Journey Within',
      description: 'Before the road offers anything to look at, it asks something of you first — to sit with the quiet, to notice which thoughts follow you out of the house and which ones you finally set down at the door. The furthest journeys begin as a stillness, long before the first step is taken.',
      gradient: 'linear-gradient(180deg, #F6D9C6 0%, #F2B880 55%, #E8895E 100%)',
      textColor: '#16233A',
      align: 'left' as const,
    },
    {
      id: 'ch2',
      number: 'Golden hour · looking back',
      title: 'From the Memory Lane',
      description: 'Every mile forward drags a little of the past along with it — a doorway you once knew, a voice that still answers when you\'re not really calling. Travel doesn\'t erase memory; it holds it up to a warmer light, until even the ordinary years start to glow like this sky.',
      gradient: 'linear-gradient(180deg, #F2B880 0%, #E8895E 55%, #C9678A 100%)',
      textColor: '#2A1420',
      align: 'right' as const,
    },
    {
      id: 'ch3',
      number: 'Twilight · other senses',
      title: 'Beyond Visuals',
      description: 'Some places are felt more than seen — the weight of air before rain, a language spoken too fast to translate, the particular silence of a town after its lights go out. What the eyes can\'t hold, the rest of you remembers anyway.',
      gradient: 'linear-gradient(180deg, #C9678A 0%, #6C5B9E 55%, #3B3775 100%)',
      textColor: '#F3EEFB',
      align: 'left' as const,
    },
    {
      id: 'ch4',
      number: 'Night · what waits ahead',
      title: 'Reflections of Unknown',
      description: 'The horizon never actually arrives — it simply keeps its distance, patient and unbothered, asking only that you keep walking toward it. Somewhere past the last visible star is a place with no name yet. That\'s usually where the best journeys are headed.',
      gradient: 'linear-gradient(180deg, #3B3775 0%, #1B2A52 55%, #0B1435 100%)',
      textColor: '#EDEFFA',
      align: 'right' as const,
    },
  ];

  return (
    <>
      <BirdAnimation count={8} />

      {/* Hero Section */}
      <section className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden px-[6vw] py-12"
        style={{
          background: 'radial-gradient(ellipse at 50% 115%, #F0A868 0%, rgba(240,168,104,0) 45%), linear-gradient(180deg, #1B4B7A 0%, #5FA3D0 55%, #D9EDF7 100%)',
        }}>
        <div className="relative z-30 text-center max-w-3xl">
          <span className="block italic text-sm uppercase tracking-widest text-white/90 mb-6">
            a wandering
          </span>
          <h1 className="text-6xl md:text-8xl font-semibold italic leading-tight text-white mb-8" style={{ textShadow: '0 4px 40px rgba(22,35,58,0.25)' }}>
            Journey Beyond<br />Horizon
          </h1>
          <p className="text-lg max-w-2xl mx-auto text-slate-700 leading-relaxed mb-8">
            Where the sky keeps no borders, and every bird flying toward it knows the way home before it knows where home is.
          </p>
          <nav className="flex flex-wrap justify-center gap-6 mb-12">
            <a href="#ch1" className="text-xs uppercase tracking-widest text-slate-800 hover:text-orange-600 transition border-r border-slate-400 pr-6">
              Journey Within
            </a>
            <a href="#ch2" className="text-xs uppercase tracking-widest text-slate-800 hover:text-orange-600 transition border-r border-slate-400 pr-6">
              From the Memory Lane
            </a>
            <a href="#ch3" className="text-xs uppercase tracking-widest text-slate-800 hover:text-orange-600 transition border-r border-slate-400 pr-6">
              Beyond Visuals
            </a>
            <a href="#ch4" className="text-xs uppercase tracking-widest text-slate-800 hover:text-orange-600 transition">
              Reflections of Unknown
            </a>
          </nav>
        </div>

        <ScrollCue />
      </section>

      {/* Journey Chapters */}
      {chapterGradients.map((chapter) => (
        <JourneySection
          key={chapter.id}
          id={chapter.id}
          number={chapter.number}
          title={chapter.title}
          subtitle=""
          description={chapter.description}
          gradient={chapter.gradient}
          textColor={chapter.textColor}
          align={chapter.align}
        />
      ))}

      {/* Footer */}
      <footer className="relative w-full bg-blue-950 text-white/60 text-center py-12 text-sm uppercase tracking-widest">
        <p><em>Journey Beyond Horizon</em> — some distances are only ever crossed in the imagining.</p>
      </footer>
    </>
  );
}

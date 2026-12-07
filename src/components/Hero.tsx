import { ArrowDown } from 'lucide-react';
import { projects } from '../data/projects';
import { useI18n } from '../i18n';
import CountUp from './CountUp';
import CvDownload from './CvDownload';
import HeroShowcase from './HeroShowcase';
import SocialLinks from './SocialLinks';

export default function Hero() {
  const { t, lang } = useI18n();
  const profile = t.profile;
  const names = [...projects.map((p) => p.name), ...projects.map((p) => p.name)];

  return (
    <section id="inicio" className="relative overflow-hidden pt-28 md:pt-32">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div className="aurora aurora-a -left-40 -top-20 h-[640px] w-[640px]" />
        <div className="aurora aurora-b -right-40 top-10 h-[700px] w-[700px]" />
        <div className="aurora aurora-c bottom-[-10%] left-1/4 h-[560px] w-[560px]" />
      </div>
      <div className="hero-bg pointer-events-none absolute inset-0" aria-hidden />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-mint/25 bg-mint/[0.06] px-3 py-1.5 text-xs font-medium text-mint">
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-mint" />
            {t.hero.badge}
          </span>

          <p className="mt-7 text-sm font-semibold uppercase tracking-[0.24em] text-copper">
            {profile.role} · {profile.title}
          </p>
          <h1 className="mt-3 font-display text-[17vw] font-bold leading-[0.86] tracking-tight text-paper sm:text-7xl md:text-8xl">
            Pablo
            <br />
            <span className="text-gradient">Barrera</span>
          </h1>

          <p className="mt-7 text-2xl leading-snug text-paper/80 md:text-3xl">
            {t.hero.lead}{' '}
            <span key={lang} className="verb-cycle font-serif italic text-mint">
              {t.hero.verbs.map((verb) => (
                <span key={verb}>{verb}.</span>
              ))}
            </span>
          </p>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-paper/60">{profile.summary}</p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <CvDownload variant="hero" />
            <a href="#trabajo" className="btn-ghost gap-2">
              {t.hero.seeProjects} <ArrowDown size={16} />
            </a>
            <SocialLinks />
          </div>

          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-paper/10 pt-7">
            {profile.stats.map((s) => (
              <div key={s.value}>
                <dd className="font-display text-4xl font-bold text-paper">
                  <CountUp value={s.value} />
                </dd>
                <dt className="mt-1 text-xs leading-tight text-paper/45">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>

        <div className="hidden md:block">
          <HeroShowcase />
        </div>
      </div>

      <div className="relative mx-auto mt-16 max-w-6xl px-5 md:px-8">
        <dl className="grid gap-px overflow-hidden rounded-2xl border border-paper/10 bg-paper/10 sm:grid-cols-2 lg:grid-cols-4">
          {profile.facts.map((f) => (
            <div key={f.label} className="bg-ink px-5 py-4">
              <dt className="text-[11px] uppercase tracking-[0.2em] text-paper/40">{f.label}</dt>
              <dd className="mt-1 text-sm font-medium text-paper/85">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="relative mt-16 border-y border-paper/10 bg-paper/[0.02] py-5">
        <div className="overflow-hidden">
          <div className="marquee-track gap-12 px-6">
            {names.map((name, i) => (
              <span key={`${name}-${i}`} className="whitespace-nowrap font-display text-lg font-semibold tracking-tight text-paper/30">
                {name}
                <span className="ml-12 text-copper/50">✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

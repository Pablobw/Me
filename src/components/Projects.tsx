import { ArrowUpRight } from 'lucide-react';
import { featuredProjects, moreProjects, type Project } from '../data/projects';
import { useI18n } from '../i18n';
import { ProjectScreen } from './ProjectScreens';
import SectionHeading from './SectionHeading';
import StackBreakdown from './StackBreakdown';

function StatusBadge({ project }: { project: Project }) {
  const { t } = useI18n();
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium ${
        project.live ? 'border-mint/30 bg-mint/[0.08] text-mint' : 'border-paper/10 text-paper/50'
      }`}
    >
      {project.live && <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-mint" />}
      {t.projects.items[project.id].status}
    </span>
  );
}

function Screen({ project }: { project: Project }) {
  return (
    <div className="screen-stage tilt" style={{ ['--glow' as string]: `${project.color}40` }}>
      <div className="tilt-inner spot rounded-2xl">
        <ProjectScreen project={project} />
      </div>
    </div>
  );
}

function FeaturedProject({ project, index }: { project: Project; index: number }) {
  const { t } = useI18n();
  const copy = t.projects.items[project.id];
  return (
    <article
      id={project.id}
      className="anim-scope grid gap-10 lg:grid-cols-12"
      style={{ ['--accent' as string]: project.color }}
    >
      <div data-reveal className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-display text-6xl font-bold text-outline">{String(index + 1).padStart(2, '0')}</span>
          <div className="flex flex-col gap-1.5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em]" style={{ color: project.color }}>
              {copy.kicker} · {project.year}
            </span>
            <StatusBadge project={project} />
          </div>
        </div>

        <h3 className="mt-5 font-display text-4xl font-bold tracking-tight text-paper md:text-5xl">{project.name}</h3>
        <p className="mt-3 text-xl leading-snug text-paper/80">{copy.what}</p>

        <div className="mt-6 rounded-2xl border border-paper/10 bg-paper/[0.03] p-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-paper/40">{t.projects.problem}</p>
          <p className="mt-1.5 text-sm leading-relaxed text-paper/65">{copy.problem}</p>
        </div>

        <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.2em]" style={{ color: project.color }}>
          {t.projects.how}
        </p>
        <ol className="step-cycle mt-3 space-y-2">
          {copy.steps.map((step, i) => (
            <li key={step} className="step flex items-start gap-3 rounded-xl px-3 py-2.5">
              <span className="step-num grid h-7 w-7 shrink-0 place-items-center rounded-full border text-xs font-bold">
                {i + 1}
              </span>
              <span className="pt-1 text-sm leading-snug">{step}</span>
            </li>
          ))}
        </ol>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {project.href && (
            <a
              href={project.href}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-1.5 rounded-full bg-paper px-4 py-2 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
            >
              {t.projects.live}
              <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          )}
          <span className="text-xs text-paper/45">{copy.role}</span>
        </div>
      </div>

      <div data-reveal className="min-w-0 lg:col-span-7">
        <Screen project={project} />
        <StackBreakdown stack={project.stack} color={project.color} />
      </div>
    </article>
  );
}

function SmallProject({ project, index, total, wide }: { project: Project; index: number; total: number; wide: boolean }) {
  const { t } = useI18n();
  const copy = t.projects.items[project.id];
  return (
    <article
      id={project.id}
      data-reveal
      className={`anim-scope spot group flex min-w-0 flex-col overflow-hidden rounded-[28px] border border-paper/10 bg-[#100f0e] transition-colors hover:border-paper/20 ${
        wide ? 'lg:col-span-2' : ''
      }`}
    >
      <div
        className="relative flex flex-1 items-center justify-center px-5 pb-8 pt-12 sm:px-8"
        style={{
          background: `radial-gradient(80% 70% at 50% 0%, ${project.color}26, transparent 70%), linear-gradient(180deg, ${project.color}0d, transparent)`,
        }}
      >
        <span className="absolute left-5 top-4 font-mono text-[11px] text-paper/35 sm:left-8">
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
        <div className={`w-full ${wide ? 'max-w-[640px]' : ''}`}>
          <Screen project={project} />
        </div>
      </div>

      <div className="flex items-start justify-between gap-4 border-t border-paper/10 p-5 sm:p-7">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em]" style={{ color: project.color }}>
              {copy.kicker} · {project.year}
            </p>
            <StatusBadge project={project} />
          </div>
          <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-paper">{project.name}</h3>
          <p className="mt-1 text-paper/70">{copy.what}</p>
          <p className="mt-2 text-xs text-paper/40">
            {copy.steps.join(' → ')}
          </p>
          <StackBreakdown stack={project.stack} color={project.color} compact />
        </div>
        {project.href && (
          <a
            href={project.href}
            target="_blank"
            rel="noreferrer"
            aria-label={`${t.projects.open} ${project.name}`}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-paper/15 text-paper/70 transition-colors hover:border-mint/60 hover:text-mint"
          >
            <ArrowUpRight size={16} />
          </a>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  const { t } = useI18n();
  return (
    <section id="trabajo" className="relative scroll-mt-0 py-16 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          index="02"
          label={t.projects.label}
          title={t.projects.title}
          lead={t.projects.lead}
        />
        <div className="mt-12 flex flex-col gap-16 md:mt-20 md:gap-36">
          {featuredProjects.map((project, index) => (
            <FeaturedProject key={project.id} project={project} index={index} />
          ))}
        </div>

        <div className="mt-16 md:mt-40">
          <SectionHeading index="03" label={t.projects.moreLabel} title={t.projects.moreTitle} />
          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {moreProjects.map((project, index) => (
              <SmallProject
                key={project.id}
                project={project}
                index={index}
                total={moreProjects.length}
                wide={moreProjects.length % 2 === 1 && index === moreProjects.length - 1}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { Download, FlaskConical, GraduationCap, MapPin, MessagesSquare, Scale } from 'lucide-react';
import { profile } from '../data/profile';
import { useI18n } from '../i18n';
import SectionHeading from './SectionHeading';

const competencyIcons = {
  ethics: Scale,
  research: FlaskConical,
  region: MapPin,
  communication: MessagesSquare,
};

export default function Experience() {
  const { t } = useI18n();
  const edu = t.education;

  return (
    <section id="experiencia" className="relative scroll-mt-0 py-16 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          index="01"
          label={t.experience.label}
          title={t.experience.title}
          lead={t.experience.lead}
        />

        <ol className="mt-16 space-y-6">
          {t.experience.jobs.map((job) => (
            <li
              key={job.company}
              data-reveal
              className="spot grid gap-6 rounded-3xl border border-paper/10 bg-paper/[0.02] p-6 md:grid-cols-[240px_1fr] md:p-8"
            >
              <div>
                <h3 className="font-display text-2xl font-bold text-paper">{job.company}</h3>
                <p className="mt-1 text-sm text-paper/45">{job.place}</p>
                <p className="mt-3 text-sm leading-relaxed text-paper/55">{job.summary}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {job.tags.map((tag) => (
                    <span key={tag} className="chip chip-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="relative space-y-8 border-l border-paper/10 pl-6">
                {job.roles.map((role, i) => (
                  <div key={role.title} className="relative">
                    <span
                      className={`absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-ink ${
                        i === 0 ? 'bg-mint' : 'bg-paper/30'
                      }`}
                    />
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-display text-lg font-semibold text-paper">{role.title}</h4>
                      <span className="font-mono text-xs text-paper/45">{role.period}</span>
                    </div>
                    <ul className="mt-3 space-y-2">
                      {role.highlights.map((h) => (
                        <li key={h} className="flex gap-3 text-sm leading-relaxed text-paper/65">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-copper" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </li>
          ))}

          <li data-reveal className="spot rounded-3xl border border-paper/10 bg-paper/[0.02] p-6 md:p-8">
            <div className="flex flex-wrap items-center gap-4">
              <span className="grid h-11 w-11 place-items-center rounded-xl border border-paper/10 text-copper">
                <GraduationCap size={20} />
              </span>
              <div className="flex-1">
                <h3 className="font-display text-lg font-semibold text-paper">{edu.degree}</h3>
                <p className="text-sm text-paper/50">{edu.school}</p>
              </div>
              <a
                href={profile.links.malla}
                download
                className="inline-flex items-center gap-2 rounded-full border border-paper/15 px-4 py-2 text-sm text-paper/75 transition-colors hover:border-copper/60 hover:text-copper"
              >
                <Download size={15} /> {edu.curriculum}
              </a>
            </div>

            <p className="mt-7 text-[11px] font-semibold uppercase tracking-[0.2em] text-paper/40">
              {edu.competenciesLabel}
            </p>
            <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {edu.competencies.map((c) => {
                const Icon = competencyIcons[c.id as keyof typeof competencyIcons];
                return (
                  <li key={c.id} className="rounded-2xl border border-paper/10 bg-paper/[0.02] p-4">
                    <Icon size={18} className="text-copper" />
                    <p className="mt-3 font-display text-sm font-semibold text-paper">{c.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-paper/55">{c.desc}</p>
                  </li>
                );
              })}
            </ul>
          </li>
        </ol>
      </div>
    </section>
  );
}

import { Bot, Database, Monitor, Plug, Server, Users, type LucideIcon } from 'lucide-react';
import { stacks, type StackGroup } from '../data/projects';
import { useI18n } from '../i18n';
import SectionHeading from './SectionHeading';

const look: Record<StackGroup['id'], { icon: LucideIcon; color: string }> = {
  front: { icon: Monitor, color: '#4C8DFF' },
  back: { icon: Server, color: '#3DDC97' },
  data: { icon: Database, color: '#F4C95D' },
  integrations: { icon: Plug, color: '#FF6B4A' },
  ai: { icon: Bot, color: '#A78BFA' },
  team: { icon: Users, color: '#e0a36a' },
};

export default function Technologies() {
  const { t } = useI18n();
  const label = (item: string) => (item in t.stack.tech ? t.stack.tech[item as keyof typeof t.stack.tech] : item);
  const daily = stacks.flatMap((s) => s.core);

  return (
    <section id="stack" className="relative scroll-mt-0 py-16 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          index="04"
          label={t.stack.label}
          title={t.stack.title}
          lead={t.stack.lead}
        />

        <div data-reveal className="mt-12 flex flex-wrap items-center gap-2 rounded-2xl border border-paper/10 bg-paper/[0.02] p-4">
          <span className="mr-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-paper/40">{t.stack.daily}</span>
          {daily.map((item) => (
            <span key={item} className="rounded-full border border-mint/30 bg-mint/[0.07] px-3 py-1 text-sm font-medium text-mint">
              {item}
            </span>
          ))}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stacks.map((stack) => {
            const { icon: Icon, color } = look[stack.id];
            return (
              <article
                key={stack.id}
                data-reveal
                className="spot flex flex-col rounded-3xl border border-paper/10 bg-paper/[0.02] p-6 transition-colors hover:border-paper/20"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="grid h-11 w-11 place-items-center rounded-xl"
                    style={{ background: `${color}1f`, color }}
                  >
                    <Icon size={20} />
                  </span>
                  <h3 className="font-display text-xl font-semibold text-paper">{t.stack.groups[stack.id].category}</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-paper/55">{t.stack.groups[stack.id].desc}</p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {stack.core.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border px-3 py-1 text-sm font-medium"
                      style={{ borderColor: `${color}55`, background: `${color}14`, color }}
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-paper/30">{t.stack.also}</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {stack.also.map((item) => (
                      <span key={item} className="chip chip-sm">
                        {label(item)}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

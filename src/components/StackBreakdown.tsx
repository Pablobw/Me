import { Bot, Database, Monitor, Plug, Server, Smartphone, type LucideIcon } from 'lucide-react';
import { useI18n } from '../i18n';
import type { Dict } from '../i18n/es';

type LayerId = 'web' | 'mobile' | 'server' | 'db' | 'ai' | 'payments' | 'other';
type Layer = { id: LayerId; icon: LucideIcon; techs: string[] };

const layers: Layer[] = [
  { id: 'web', icon: Monitor, techs: ['React', 'Next.js', 'Vite', 'Tailwind'] },
  { id: 'mobile', icon: Smartphone, techs: ['Flutter', 'React Native', 'Expo'] },
  { id: 'server', icon: Server, techs: ['Go', 'NestJS', 'Express', 'Python', 'FastAPI'] },
  { id: 'db', icon: Database, techs: ['PostgreSQL', 'MongoDB', 'Redis'] },
  { id: 'ai', icon: Bot, techs: ['OpenAI'] },
  { id: 'payments', icon: Plug, techs: ['Twilio', 'Webpay', 'Khipu'] },
];

function techLabel(tech: string, t: Dict) {
  if (tech === 'Twilio') return 'WhatsApp (Twilio)';
  if (tech === 'Redis') return t.stack.layers.redis;
  return tech;
}

function group(stack: string[]) {
  const used = layers
    .map((layer) => ({ ...layer, techs: layer.techs.filter((t) => stack.includes(t)) }))
    .filter((layer) => layer.techs.length > 0);
  const known = new Set(layers.flatMap((l) => l.techs));
  const rest = stack.filter((t) => !known.has(t));
  if (rest.length) used.push({ id: 'other', icon: Plug, techs: rest });
  return used;
}

export default function StackBreakdown({ stack, color, compact = false }: { stack: string[]; color: string; compact?: boolean }) {
  const { t } = useI18n();
  const groups = group(stack);

  if (compact) {
    return (
      <dl className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs">
        {groups.map(({ id, icon: Icon, techs }) => (
          <div key={id} className="flex items-center gap-1.5">
            <Icon size={13} style={{ color }} />
            <dt className="text-paper/40">{t.stack.layers[id]}:</dt>
            <dd className="font-medium text-paper/80">{techs.map((tech) => techLabel(tech, t)).join(', ')}</dd>
          </div>
        ))}
      </dl>
    );
  }

  return (
    <div className="mt-6">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-paper/40">{t.stack.layers.builtWith}</p>
      <dl className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {groups.map(({ id, icon: Icon, techs }) => (
          <div key={id} className="rounded-xl border border-paper/10 bg-paper/[0.03] px-3 py-2.5">
            <dt className="flex items-center gap-1.5 text-[11px] text-paper/45">
              <Icon size={13} style={{ color }} />
              {t.stack.layers[id]}
            </dt>
            <dd className="mt-1 text-sm font-semibold text-paper">{techs.map((tech) => techLabel(tech, t)).join(' · ')}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

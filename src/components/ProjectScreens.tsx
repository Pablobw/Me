import type { ReactNode } from 'react';
import {
  Bell,
  Calendar,
  Check,
  ChefHat,
  FileText,
  Home,
  LayoutGrid,
  MousePointer2,
  Plus,
  Search,
  Sparkles,
  Users,
} from 'lucide-react';
import type { Project } from '../data/projects';
import { useI18n } from '../i18n';
import BrowserFrame, { LaptopFrame, PhoneFrame, TabletFrame } from './BrowserFrame';

function Cursor({ className }: { className: string }) {
  return (
    <span className={`sim-cursor pointer-events-none absolute z-20 ${className}`} aria-hidden>
      <MousePointer2 size={18} className="fill-black text-white drop-shadow" />
    </span>
  );
}

function Toast({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`absolute z-10 flex items-center gap-2 rounded-xl bg-[#111] px-3 py-2 text-[11px] font-medium text-white shadow-xl ${className}`}
    >
      <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-500">
        <Check size={12} strokeWidth={3} />
      </span>
      {children}
    </div>
  );
}

function GeldFlusScreen() {
  const s = useI18n().t.screens.geldflus;
  return (
    <div className="grid items-center gap-5 sm:grid-cols-[210px_minmax(0,1fr)]">
      <PhoneFrame className="max-w-[210px]">
        <div className="absolute inset-0 flex flex-col">
          <div className="flex items-center gap-2 border-b border-black/10 bg-[#f7f5f2] px-3 py-2">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-[#0f6e6b] text-[10px] font-bold text-white">GF</span>
            <div>
              <p className="text-[11px] font-semibold leading-none">GeldFlus</p>
              <p className="text-[9px] text-emerald-700">{s.online}</p>
            </div>
          </div>
          <div className="relative flex-1 px-3 py-3">
            <p className="text-center text-[9px] text-black/35">{s.today}</p>
            <div className="sim-msg mt-2 max-w-[94%] rounded-2xl rounded-tl-sm bg-white p-2.5 text-[11px] leading-snug shadow-sm">
              {s.msgBefore} <b>$186.000</b> {s.msgAfter}
              <div className="relative mt-2 rounded-lg bg-[#0f6e6b] py-1.5 text-center text-[10px] font-semibold text-white">
                {s.payNow}
                <span className="sim-tap rounded-lg" />
                <Cursor className="cursor-gf right-3 top-2" />
              </div>
            </div>
          </div>

          <div className="gf-portal absolute inset-0 flex flex-col bg-white px-3 pt-3">
            <p className="text-[9px] font-semibold text-[#0f6e6b]">geldflus.com/pagar</p>
            <p className="mt-2 text-[10px] text-black/45">Almacén Los Aromos</p>
            <p className="font-display text-2xl font-semibold tabular-nums">$186.000</p>
            <p className="text-[10px] text-black/45">{s.due}</p>
            <div className="mt-4 space-y-2">
              <div className="rounded-xl border border-black/10 py-2.5 text-center text-[11px] font-semibold">💳 Webpay</div>
              <div className="relative overflow-hidden rounded-xl bg-[#6c1fd4] py-2.5 text-center text-[11px] font-semibold text-white">
                🏦 {s.payKhipu}
                <span className="sim-tap-c" />
              </div>
            </div>
            <p className="mt-3 text-center text-[9px] text-black/35">{s.noAccount}</p>

            <div className="from-c absolute inset-0 grid place-items-center bg-white">
              <div className="text-center">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#0f6e6b] text-white">
                  <Check size={28} strokeWidth={3} />
                </span>
                <p className="mt-3 font-display text-lg font-semibold">{s.received}</p>
                <p className="text-[11px] text-black/50">$186.000 · Khipu</p>
              </div>
            </div>
          </div>
        </div>
      </PhoneFrame>

      <LaptopFrame url="app.geldflus.com/cobros">
        <div className="rounded-lg bg-white p-2.5 text-[11px]">
          <div className="flex items-center justify-between">
            <p className="font-display text-sm font-semibold">{s.dashTitle}</p>
            <span className="flex items-center gap-1 text-[10px] text-black/40">
              <Bell size={11} /> {s.reminders}
            </span>
          </div>
          <div className="mt-2 grid grid-cols-3 gap-1.5">
            {[
              [s.kpis[0], '$4.2M', 'text-emerald-700'],
              [s.kpis[1], '$1.1M', 'text-amber-700'],
              [s.kpis[2], '81%', 'text-[#0f6e6b]'],
            ].map(([l, v, c]) => (
              <div key={l} className="rounded-lg bg-[#f4f1ea] px-2 py-1.5">
                <p className="text-[9px] text-black/45">{l}</p>
                <p className={`font-display text-sm font-semibold ${c}`}>{v}</p>
              </div>
            ))}
          </div>
          <div className="mt-2 overflow-hidden rounded-lg border border-black/5">
            <div className="row-flash flex items-center justify-between px-2.5 py-1.5">
              <span className="font-medium">Almacén Los Aromos</span>
              <span className="flex items-center gap-2">
                <span className="tabular-nums">$186.000</span>
                <span className="relative h-[18px] w-[62px]">
                  <span className="until-c absolute inset-0 rounded-full bg-amber-100 text-center text-[9px] font-semibold leading-[18px] text-amber-800">
                    {s.dueToday}
                  </span>
                  <span className="from-c absolute inset-0 rounded-full bg-emerald-100 text-center text-[9px] font-semibold leading-[18px] text-emerald-700">
                    {s.paid}
                  </span>
                </span>
              </span>
            </div>
            {[
              ['Clínica Andes', '$240.000', s.overdue, 'bg-red-100 text-red-700'],
              ['Taller Norte', '$90.000', s.tomorrow, 'bg-amber-100 text-amber-800'],
              ['Ferretería Sur', '$64.000', s.paid, 'bg-emerald-100 text-emerald-700'],
            ].map(([n, a, t, c]) => (
              <div key={n} className="flex items-center justify-between border-t border-black/[0.05] px-2.5 py-1.5">
                <span className="font-medium">{n}</span>
                <span className="flex items-center gap-2">
                  <span className="tabular-nums">{a}</span>
                  <span className={`w-[62px] rounded-full py-0.5 text-center text-[9px] font-semibold ${c}`}>{t}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </LaptopFrame>
    </div>
  );
}

function FaroScreen() {
  const s = useI18n().t.screens.faro;
  return (
    <TabletFrame>
      <div className="flex">
        <nav className="hidden w-11 shrink-0 flex-col items-center gap-3 bg-[#1f1a14] py-3 text-white/40 sm:flex">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#F4C95D] text-[10px] font-bold text-black">F</span>
          <Home size={15} className="text-white" />
          <LayoutGrid size={15} />
          <Users size={15} />
          <Calendar size={15} />
        </nav>
        <div className="min-w-0 flex-1 bg-[#fbf8f2] p-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-[10px] font-semibold text-[#b45309]">{s.branch}</p>
              <p className="font-display text-lg font-semibold">{s.greeting}</p>
            </div>
            <div className="flex gap-1">
              {s.sources.map((src, i) => (
                <span
                  key={src}
                  className="src-chip rounded-full bg-emerald-50 px-2 py-0.5 text-[9px] font-semibold text-emerald-700"
                  style={{ animationDelay: `${i * 0.35}s` }}
                >
                  ✓ {src}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2">
            {[
              [s.kpis[0][0], '$2.4M', s.kpis[0][1], 'text-emerald-600'],
              [s.kpis[1][0], '28%', s.kpis[1][1], 'text-red-600'],
              [s.kpis[2][0], '31%', s.kpis[2][1], 'text-black/40'],
            ].map(([l, v, d, c]) => (
              <div key={l} className="rounded-xl bg-white p-2 shadow-sm">
                <p className="text-[9px] text-black/45">{l}</p>
                <p className="text-lg font-semibold">{v}</p>
                <p className={`text-[9px] font-semibold ${c}`}>{d}</p>
              </div>
            ))}
          </div>

          <div className="from-b mt-3 rounded-xl border border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50 p-3">
            <p className="flex items-center gap-1.5 text-[10px] font-semibold text-amber-800">
              <Sparkles size={12} /> {s.aiTitle}
            </p>
            <p className="type-in mt-1.5 text-[12px] leading-snug text-[#7c2d12]">
              {s.aiText}
            </p>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2 text-[11px]">
            <div className="rounded-lg bg-white px-2.5 py-2 shadow-sm">
              <p className="text-black/50">{s.task}</p>
              <p className="relative h-4">
                <span className="until-c absolute font-semibold text-amber-700">{s.unassigned}</span>
                <span className="from-c absolute font-semibold text-emerald-700">{s.assigned}</span>
              </p>
            </div>
            <div className="rounded-lg bg-white px-2.5 py-2 shadow-sm">
              <p className="text-black/50">{s.cashUp}</p>
              <p className="font-semibold text-emerald-700">{s.done}</p>
            </div>
          </div>
        </div>
      </div>
    </TabletFrame>
  );
}

function CooklyScreen() {
  const s = useI18n().t.screens.cookly;
  const pantry = s.items;
  const recipes = [
    { n: s.recipes[0][0], s: s.recipes[0][1], ok: true, icon: '🍝', hl: true },
    { n: s.recipes[1][0], s: s.recipes[1][1], ok: true, icon: '🍳', hl: false },
    { n: s.recipes[2][0], s: s.recipes[2][1], ok: true, icon: '🍅', hl: false },
    { n: s.recipes[3][0], s: s.recipes[3][1], ok: false, icon: '🍚', hl: false },
  ];
  return (
    <div className="grid grid-cols-2 items-start gap-3 sm:gap-5">
      <PhoneFrame bg="bg-[#fff7ed]" className="max-w-[210px]">
        <div className="px-3 pt-1">
          <p className="font-display text-base font-bold text-[#ea580c]">{s.pantry}</p>
          <div className="mt-2 flex items-center gap-1.5 rounded-lg bg-white px-2 py-1.5 text-[10px] text-black/35">
            <Search size={11} /> {s.search}
          </div>
          <ul className="mt-2 space-y-1.5">
            {pantry.map((p, i) => (
              <li
                key={p}
                className="pantry-item flex items-center justify-between rounded-lg bg-white px-2 py-1.5 text-[11px] shadow-sm"
                style={{ animationDelay: `${i * 0.2}s` }}
              >
                {p}
                <Check size={11} className="text-emerald-600" />
              </li>
            ))}
          </ul>
          <div className="mt-3 flex items-center justify-center gap-1 rounded-full bg-[#ea580c] py-2 text-[10px] font-semibold text-white">
            <Plus size={12} /> {s.add}
          </div>
        </div>
      </PhoneFrame>

      <PhoneFrame bg="bg-white" className="max-w-[210px] sm:mt-10">
        <div className="relative h-full px-3 pt-1">
          <p className="flex items-center gap-1.5 font-display text-base font-bold">
            <ChefHat size={16} className="text-[#ea580c]" /> {s.today}
          </p>
          <p className="text-[10px] text-black/40">{s.todaySub}</p>
          <div className="mt-2 space-y-1.5">
            {recipes.map((r) => (
              <div
                key={r.n}
                className={`flex items-center gap-2 rounded-xl border p-1.5 ${r.hl ? 'recipe-hl border-orange-300' : 'border-black/5'}`}
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-orange-100 to-yellow-100 text-lg">
                  {r.icon}
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-medium leading-tight">{r.n}</p>
                  <p className={`text-[9px] font-medium ${r.ok ? 'text-emerald-700' : 'text-orange-600'}`}>{r.s}</p>
                </div>
              </div>
            ))}
          </div>
          <Toast className="from-c inset-x-2 top-[230px] text-[10px]">{s.toast}</Toast>
        </div>
      </PhoneFrame>
    </div>
  );
}

function ConsultaScreen() {
  const s = useI18n().t.screens.consulta;
  const rows = [
    ['M. Soto', 'Fonasa', '$28.000', true],
    ['A. Rivas', 'Colmena', '$42.000', false],
    ['P. Díaz', 'Banmédica', '$35.000', true],
    ['L. Vega', 'Consalud', '$31.000', false],
  ] as const;
  return (
    <LaptopFrame url="consultacheck.app">
      <div className="relative overflow-hidden rounded-lg bg-white p-3">
        <div className="flex items-center gap-2 rounded-lg border border-dashed border-blue-300 bg-blue-50/60 px-3 py-2">
          <FileText size={18} className="text-blue-600" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[11px] font-medium">liquidacion_colmena_dic.pdf</p>
            <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-blue-100">
              <div className="upload-bar h-full rounded-full bg-blue-600" />
            </div>
          </div>
          <span className="from-b text-[10px] font-semibold text-blue-700">{s.rowsRead}</span>
        </div>

        <div className="relative mt-3 overflow-hidden rounded-lg border border-black/10 text-[11px]">
          <div className="grid grid-cols-[1.2fr_1fr_0.9fr_1fr] bg-[#f8fafc] px-2.5 py-1.5 text-[10px] text-black/40">
            {s.cols.map((col) => (
              <span key={col}>{col}</span>
            ))}
          </div>
          {rows.map(([p, c, a, paid]) => (
            <div key={p} className="grid grid-cols-[1.2fr_1fr_0.9fr_1fr] items-center border-t border-black/5 px-2.5 py-2">
              <span className="font-medium">{p}</span>
              <span className="text-black/45">{c}</span>
              <span className="tabular-nums">{a}</span>
              <span className="relative h-[18px]">
                <span className="until-c absolute inset-y-0 left-0 w-14 rounded-full bg-black/[0.05]" />
                <span
                  className={`from-c absolute left-0 rounded-full px-2 py-0.5 text-[9px] font-semibold ${
                    paid ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                  }`}
                >
                  {paid ? s.paid : s.unpaid}
                </span>
              </span>
            </div>
          ))}
          <div className="scan-bar pointer-events-none absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-transparent via-blue-400/25 to-transparent" />
        </div>

        <div className="from-c mt-3 flex items-center justify-between rounded-lg bg-red-50 px-3 py-2 text-[11px]">
          <span className="font-semibold text-red-700">{s.unpaidCount}</span>
          <span className="font-display text-sm font-semibold text-red-700">{s.toClaim}</span>
        </div>
      </div>
    </LaptopFrame>
  );
}

function BorderioScreen() {
  const s = useI18n().t.screens.borderio;
  const hours = [17, 18, 19, 20, 21, 22];
  return (
    <PhoneFrame bg="bg-white" className="max-w-[230px]">
      <div className="relative h-full px-3 pt-1">
        <p className="font-display text-base font-bold">{s.title}</p>
        <div className="mt-2 grid grid-cols-4 gap-1 text-center text-[10px]">
          {[
            [s.days[0], '5'],
            [s.days[1], '6'],
            [s.days[2], '7'],
            [s.days[3], '8'],
          ].map(([d, n], i) => (
            <div key={d} className={`rounded-lg py-1 ${i === 1 ? 'bg-black text-white' : 'bg-black/[0.04] text-black/60'}`}>
              <p>{d}</p>
              <p className="font-semibold">{n}</p>
            </div>
          ))}
        </div>
        {[
          { name: s.courts[0], price: '$18.000', taken: [0, 2, 5], pick: -1, tone: 'bg-emerald-50', slot: 'bg-emerald-100 text-emerald-800' },
          { name: s.courts[1], price: '$32.000', taken: [0, 3], pick: 1, tone: 'bg-sky-50', slot: 'bg-sky-100 text-sky-800' },
        ].map((court) => (
          <div key={court.name} className="mt-2.5 overflow-hidden rounded-xl border border-black/[0.08]">
            <div className={`flex items-center justify-between px-2.5 py-1.5 ${court.tone}`}>
              <p className="text-[11px] font-semibold">{court.name}</p>
              <p className="text-[10px] font-semibold">{court.price}</p>
            </div>
            <div className="grid grid-cols-3 gap-1 p-1.5">
              {hours.map((h, i) => {
                const taken = court.taken.includes(i);
                const pick = court.pick === i;
                return (
                  <div
                    key={h}
                    className={`rounded-md py-1.5 text-center text-[10px] font-semibold ${
                      taken ? 'bg-black/5 text-black/30 line-through' : pick ? 'slot-pick' : court.slot
                    }`}
                  >
                    {h}:00
                  </div>
                );
              })}
            </div>
          </div>
        ))}
        <div className="mt-3 rounded-full bg-black py-2 text-center text-[10px] font-semibold text-white">{s.cta}</div>
        <Toast className="from-c inset-x-2 bottom-1 text-[10px]">{s.toast}</Toast>
      </div>
    </PhoneFrame>
  );
}

function SobrecargaScreen() {
  const s = useI18n().t.screens.sobrecarga;
  return (
    <BrowserFrame url="sobrecarga.cl" light={false} padded={false}>
      <div className="relative min-h-[260px] overflow-hidden bg-black p-5">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgba(255,61,138,0.22)_1px,transparent_1px)] bg-[length:22px_22px] opacity-60" />
        <div className="blob-a absolute left-[15%] top-2 h-28 w-28 rounded-full bg-pink-500/35 blur-2xl" />
        <div className="blob-b absolute bottom-2 right-[15%] h-32 w-32 rounded-full bg-cyan-400/25 blur-2xl" />
        <div className="relative flex items-center justify-between text-[10px] text-white/50">
          <span className="font-semibold text-white">SC</span>
          <span className="flex gap-3">
            {s.nav.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </span>
        </div>
        <p className="relative mt-5 text-center font-display text-xs tracking-[0.3em]">
          <span className="text-[#FF3D8A]">ROCK</span>
          <span className="text-white/50"> / </span>
          <span className="text-cyan-400">FUNK</span>
          <span className="mt-1 block text-white/70">{s.from}</span>
        </p>
        <p className="glitch relative mt-4 text-center font-display text-4xl font-bold tracking-tight text-white">SOBRECARGA</p>
        <div className="relative mt-4 flex justify-center">
          <span className="rounded-full bg-[#FF3D8A] px-4 py-1.5 text-[11px] font-semibold text-black">{s.next}</span>
        </div>
        <div className="relative mt-5 flex items-end justify-center gap-1">
          {Array.from({ length: 24 }).map((_, i) => (
            <span
              key={i}
              className="eq-bar w-1.5 rounded-full bg-gradient-to-t from-[#FF3D8A] to-cyan-400"
              style={{ animationDelay: `${(i % 6) * 0.12}s`, height: `${10 + ((i * 7) % 22)}px` }}
            />
          ))}
        </div>
      </div>
    </BrowserFrame>
  );
}

function FamSplitScreen() {
  const s = useI18n().t.screens.famsplit;
  return (
    <TabletFrame portrait>
      <div className="bg-[#faf8ff] p-4">
        <p className="text-[10px] font-semibold text-violet-600">FamSplit</p>
        <p className="font-display text-lg font-semibold">{s.title}</p>
        <div className="mt-2 flex items-end justify-between rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-600 p-3 text-white">
          <div>
            <p className="text-[10px] text-white/70">{s.monthly}</p>
            <p className="font-display text-2xl font-semibold">$420.000</p>
          </div>
          <span className="rounded-md bg-white/20 px-2 py-0.5 text-[10px] font-semibold">{s.export}</span>
        </div>
        <p className="mt-3 text-[10px] text-black/45">{s.rule}</p>
        <div className="mt-2 space-y-2.5">
          {[
            ['Ana', 40, s.balances[0], 'text-emerald-700'],
            ['Luis', 35, s.balances[1], 'text-black/50'],
            ['Sol', 15, s.balances[2], 'text-black/50'],
            ['Max', 10, s.balances[3], 'text-black/50'],
          ].map(([n, w, bal, c], i) => (
            <div key={n} className="text-[11px]">
              <div className="mb-1 flex justify-between">
                <span className="font-medium">
                  {n} <span className="text-black/35">· {w}%</span>
                </span>
                <span className={`font-medium ${c}`}>{bal}</span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-violet-100">
                <div
                  className="grow-x h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500"
                  style={{ width: `${w}%`, animationDelay: `${Number(i) * 0.15}s` }}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-xl border border-black/5 bg-white p-2.5 text-[11px]">
          <p className="text-black/45">{s.last}</p>
          <p className="flex justify-between font-medium">
            <span>{s.grocery}</span>
            <span>$86.400</span>
          </p>
        </div>
      </div>
    </TabletFrame>
  );
}

function MensClosetScreen() {
  const s = useI18n().t.screens.menscloset;
  const shots = [
    { name: s.products[0], price: '$28.000', src: '/menscloset/chaqueta-denim.jpg' },
    { name: s.products[1], price: '$22.000', src: '/menscloset/camisa-oxford.jpg' },
    { name: s.products[2], price: '$18.000', src: '/menscloset/pantalon-chino.jpg' },
    { name: s.products[3], price: '$12.000', src: '/menscloset/polera-basica.jpg' },
  ];
  return (
    <div className="grid grid-cols-2 items-start gap-3 sm:gap-5">
      <PhoneFrame dark className="min-w-0 max-w-[210px]">
        <div className="px-3 pt-1">
          <div>
            <p className="font-display text-sm font-bold leading-none text-[#D4AF37]">MensCloset</p>
            <p className="mt-1 text-[9px] text-white/40">{s.count}</p>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-1.5">
            {shots.map((shot, i) => (
              <div key={shot.name} className="relative overflow-hidden rounded-xl bg-white/5">
                <img src={shot.src} alt="" draggable={false} className="pointer-events-none h-24 w-full object-cover" />
                {i === 0 && <span className="heart-pop absolute right-1.5 top-1.5 text-sm">❤️</span>}
                <div className="p-1.5">
                  <p className="text-[9px] leading-tight text-white/85">{shot.name}</p>
                  <p className="text-[9px] font-semibold text-[#D4AF37]">{shot.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </PhoneFrame>

      <PhoneFrame dark className="min-w-0 max-w-[210px] sm:mt-10">
        <div className="px-3 pt-1">
          <p className="font-display text-xs font-bold leading-tight">{s.sell}</p>
          <div className="relative mt-2 h-28 overflow-hidden rounded-xl">
            <img
              src={shots[0].src}
              alt=""
              draggable={false}
              className="pointer-events-none h-full w-full object-cover"
            />
            <span className="absolute inset-x-0 bottom-0 bg-black/55 py-1 text-center text-[10px] font-medium text-[#D4AF37]">
              {s.photo}
            </span>
          </div>
          <div className="mt-2 space-y-1.5 text-[10px]">
            {[
              [s.fields[0], shots[0].name],
              [s.fields[1], 'M'],
              [s.fields[2], shots[0].price],
            ].map(([l, v]) => (
              <div key={l} className="min-w-0 rounded-lg bg-white/[0.06] px-2 py-1.5">
                <p className="text-[8px] uppercase tracking-wide text-white/40">{l}</p>
                <p className="mt-0.5 break-words font-medium leading-tight">{v}</p>
              </div>
            ))}
          </div>
          <div className="mt-3 rounded-full bg-[#D4AF37] py-2 text-center text-[10px] font-semibold text-black">{s.publish}</div>
        </div>
      </PhoneFrame>
    </div>
  );
}

function BetSafeScreen() {
  const s = useI18n().t.screens.betsafe;
  return (
    <LaptopFrame url="betsafe.local" light={false}>
      <div className="space-y-2">
        {[
          { m: s.matches[0][0], pick: s.matches[0][1], edge: '+6.1%', h: 38, d: 28, a: 34 },
          { m: s.matches[1][0], pick: s.matches[1][1], edge: '+4.4%', h: 52, d: 26, a: 22 },
        ].map((row) => (
          <div key={row.m} className="rounded-xl bg-white/5 p-3">
            <div className="flex items-center justify-between text-[12px]">
              <p className="font-semibold">{row.m}</p>
              <span className="rounded-full bg-[#F5C518]/15 px-2 py-0.5 text-[10px] font-semibold text-[#F5C518]">
                {s.edge} {row.edge}
              </span>
            </div>
            <div className="mt-2.5 flex h-2 overflow-hidden rounded-full bg-white/5">
              <span className="grow-x bg-emerald-500" style={{ width: `${row.h}%` }} />
              <span className="grow-x bg-white/30" style={{ width: `${row.d}%`, animationDelay: '0.15s' }} />
              <span className="grow-x bg-sky-500" style={{ width: `${row.a}%`, animationDelay: '0.3s' }} />
            </div>
            <div className="mt-1 flex justify-between text-[10px] text-white/45">
              <span>{s.home} {row.h}%</span>
              <span>{s.draw} {row.d}%</span>
              <span>{s.away} {row.a}%</span>
            </div>
            <p className="mt-1.5 text-[11px] text-white/70">{s.suggestion}: {row.pick}</p>
          </div>
        ))}
      </div>
    </LaptopFrame>
  );
}

export function ProjectScreen({ project }: { project: Project }) {
  switch (project.id) {
    case 'geldflus':
      return <GeldFlusScreen />;
    case 'faro':
      return <FaroScreen />;
    case 'cookly':
      return <CooklyScreen />;
    case 'consultacheck':
      return <ConsultaScreen />;
    case 'borderio':
      return <BorderioScreen />;
    case 'sobrecarga':
      return <SobrecargaScreen />;
    case 'famsplit':
      return <FamSplitScreen />;
    case 'menscloset':
      return <MensClosetScreen />;
    case 'betsafe':
      return <BetSafeScreen />;
    default:
      return <BrowserFrame url={project.name}>{project.name}</BrowserFrame>;
  }
}

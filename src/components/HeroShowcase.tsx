import { useI18n } from '../i18n';

export default function HeroShowcase() {
  const { t } = useI18n();
  const s = t.screens.hero;
  const consulta = t.screens.consulta;
  return (
    <div className="relative mx-auto h-[460px] w-full max-w-[520px]" aria-hidden>
      <div className="absolute -inset-10 bg-[radial-gradient(closest-side,rgba(142,224,208,0.12),transparent)]" />

      <div className="float-a absolute left-0 top-6 w-[86%] overflow-hidden rounded-2xl border border-black/10 bg-[#f4f1ea] text-[#1c1814] shadow-[0_30px_80px_rgba(0,0,0,0.55)]">
        <div className="flex items-center gap-1.5 border-b border-black/[0.06] bg-white px-3 py-1.5">
          <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
          <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
          <span className="h-2 w-2 rounded-full bg-[#28c840]" />
          <span className="ml-2 rounded-md bg-black/[0.04] px-2 py-0.5 text-[10px] text-black/40">app.geldflus.com</span>
        </div>
        <div className="p-3">
          <p className="text-[10px] font-semibold text-[#0f6e6b]">{s.date}</p>
          <p className="font-display text-base font-semibold">{s.title}</p>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {[
              [s.kpis[0], '$4.2M'],
              [s.kpis[1], '81%'],
              [s.kpis[2], '18'],
            ].map(([l, v]) => (
              <div key={l} className="rounded-lg bg-white p-2 shadow-sm">
                <p className="text-[9px] text-black/40">{l}</p>
                <p className="text-sm font-semibold tabular-nums">{v}</p>
              </div>
            ))}
          </div>
          <div className="mt-2 flex h-20 items-end gap-1.5 rounded-lg bg-white p-2">
            {[30, 44, 52, 61, 74, 96].map((h, i) => (
              <div
                key={h}
                className="grow-bar flex-1 rounded-sm bg-[#0f6e6b]"
                style={{ height: `${h}%`, animationDelay: `${i * 80}ms`, opacity: i === 5 ? 1 : 0.55 }}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="float-b absolute right-0 top-[168px] w-[210px] rounded-2xl border border-black/10 bg-white p-3 text-[#1c1814] shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
        <div className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-[#25D366] text-[11px] font-bold text-white">✓</span>
          <div>
            <p className="text-[11px] font-semibold">{s.received}</p>
            <p className="text-[10px] text-black/45">Almacén Los Aromos · Khipu</p>
          </div>
        </div>
        <p className="mt-2 font-display text-2xl font-semibold tabular-nums">$186.000</p>
      </div>

      <div className="float-c absolute bottom-6 left-6 w-[230px] rounded-2xl border border-black/10 bg-white p-3 text-[#1c1814] shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
        <p className="text-[10px] font-semibold text-blue-600">{s.reconciliation}</p>
        <div className="mt-2 space-y-1.5 text-[11px]">
          {[
            ['M. Soto', consulta.paid, 'bg-emerald-100 text-emerald-700'],
            ['A. Rivas', consulta.unpaid, 'bg-red-100 text-red-700'],
            ['P. Díaz', consulta.paid, 'bg-emerald-100 text-emerald-700'],
          ].map(([n, s, c]) => (
            <div key={n} className="flex items-center justify-between">
              <span>{n}</span>
              <span className={`rounded-full px-2 py-0.5 text-[9px] font-semibold ${c}`}>{s}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="float-b absolute bottom-16 right-4 rounded-2xl border border-black/10 bg-white px-3 py-2 text-[#1c1814] shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
        <p className="text-[10px] font-semibold text-[#ea580c]">{s.cookly}</p>
        <p className="text-[12px] font-medium">🍝 {t.screens.cookly.recipes[0][0]} · 4/4</p>
      </div>
    </div>
  );
}

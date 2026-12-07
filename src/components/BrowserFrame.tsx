import type { ReactNode } from 'react';

export default function BrowserFrame({
  url,
  light = true,
  padded = true,
  children,
}: {
  url: string;
  light?: boolean;
  padded?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border shadow-[0_20px_50px_rgba(0,0,0,0.32)] ${
        light ? 'border-black/10 bg-[#f4f1ea] text-[#1c1814]' : 'border-white/10 bg-[#0e0d0c] text-[#f3ece3]'
      }`}
    >
      <UrlBar url={url} light={light} />
      <div className={padded ? 'p-2.5' : ''}>{children}</div>
    </div>
  );
}

function UrlBar({ url, light }: { url: string; light: boolean }) {
  return (
    <div
      className={`flex items-center gap-2 border-b px-3 py-1.5 ${
        light ? 'border-black/[0.06] bg-white' : 'border-white/10 bg-[#161514]'
      }`}
    >
      <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
      <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
      <span className="h-2 w-2 rounded-full bg-[#28c840]" />
      <span
        className={`ml-2 flex-1 truncate rounded-md px-2 py-0.5 text-[10px] ${
          light ? 'bg-black/[0.04] text-black/40' : 'bg-white/5 text-white/40'
        }`}
      >
        {url}
      </span>
    </div>
  );
}

function StatusBar({ dark }: { dark: boolean }) {
  return (
    <div className={`flex items-center justify-between px-5 pb-1 pt-2 text-[10px] font-semibold ${dark ? 'text-white' : 'text-black'}`}>
      <span>9:41</span>
      <span className="h-[18px] w-16 rounded-full bg-black" />
      <span className="flex items-center gap-1">
        <span className="flex items-end gap-[1.5px]">
          {[4, 6, 8, 10].map((h) => (
            <span key={h} className={`w-[2.5px] rounded-sm ${dark ? 'bg-white' : 'bg-black'}`} style={{ height: h }} />
          ))}
        </span>
        <span className={`h-[9px] w-[18px] rounded-[3px] border p-[1px] ${dark ? 'border-white/60' : 'border-black/50'}`}>
          <span className={`block h-full w-3/4 rounded-[1px] ${dark ? 'bg-white' : 'bg-black'}`} />
        </span>
      </span>
    </div>
  );
}

export function PhoneFrame({
  children,
  dark = false,
  bg,
  className = 'max-w-[230px]',
}: {
  children: ReactNode;
  dark?: boolean;
  bg?: string;
  className?: string;
}) {
  return (
    <div
      className={`device mx-auto w-full overflow-hidden rounded-[34px] border border-white/10 bg-[#1c1c1e] p-[7px] shadow-[0_24px_60px_rgba(0,0,0,0.45)] ${className}`}
    >
      <div
        className={`relative flex min-h-[420px] flex-col overflow-hidden rounded-[28px] ${
          bg ?? (dark ? 'bg-[#0a0a0a] text-white' : 'bg-[#efe7de] text-[#1c1814]')
        } ${dark ? 'text-white' : 'text-[#1c1814]'}`}
      >
        <StatusBar dark={dark} />
        <div className="relative flex-1">{children}</div>
        <span className={`mx-auto mb-1.5 mt-1 h-1 w-24 rounded-full ${dark ? 'bg-white/60' : 'bg-black/70'}`} />
      </div>
    </div>
  );
}

export function TabletFrame({
  children,
  portrait = false,
  className = '',
}: {
  children: ReactNode;
  portrait?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`device relative mx-auto w-full rounded-[30px] bg-gradient-to-b from-[#4a4a4e] via-[#2c2c2e] to-[#3a3a3d] p-[2px] shadow-[0_24px_60px_rgba(0,0,0,0.45)] ${
        portrait ? 'max-w-[360px]' : ''
      } ${className}`}
    >
      <div className="relative rounded-[28px] bg-[#111113] p-3 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.05)]">
        <span
          className={`absolute h-[5px] w-[5px] rounded-full bg-[#2a2a2e] ring-1 ring-white/10 ${
            portrait ? 'left-1/2 top-[3.5px] -translate-x-1/2' : 'left-[3.5px] top-1/2 -translate-y-1/2'
          }`}
        />
        <div className="relative overflow-hidden rounded-[16px] bg-[#111113] text-[#1c1814] [transform:translateZ(0)]">
          {children}
        </div>
      </div>
    </div>
  );
}

export function LaptopFrame({ url, light = true, children }: { url: string; light?: boolean; children: ReactNode }) {
  return (
    <div className="device mx-auto w-full">
      <div className="mx-[4%] rounded-t-[18px] border border-b-0 border-white/10 bg-[#1c1c1e] p-2 pb-2.5 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
        <div className="mx-auto mb-1.5 h-1 w-1 rounded-full bg-white/25" />
        <div
          className={`overflow-hidden rounded-md ${light ? 'bg-[#f4f1ea] text-[#1c1814]' : 'bg-[#0e0d0c] text-[#f3ece3]'}`}
        >
          <UrlBar url={url} light={light} />
          <div className="p-2.5">{children}</div>
        </div>
      </div>
      <div className="relative h-3.5 rounded-b-[14px] bg-gradient-to-b from-[#d6d3ce] to-[#8f8b85] shadow-[0_14px_30px_rgba(0,0,0,0.5)]">
        <span className="absolute left-1/2 top-0 h-1.5 w-20 -translate-x-1/2 rounded-b-md bg-[#a9a59f]" />
      </div>
    </div>
  );
}

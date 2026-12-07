const hair = '#2d1f18';
const beard = '#4a3529';
const skin = '#f0c6a6';
const skinShade = '#dcaa89';

export default function Avatar({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <span className={`avatar relative grid shrink-0 place-items-center overflow-hidden rounded-xl bg-gradient-to-b from-[#bfe9dc] to-[#8ee0d0] ${className}`}>
      <svg viewBox="0 0 64 64" className="h-full w-full" role="img" aria-label="Pablo Barrera">
        <path d="M6 64c1.5-8.5 10-13 21-14h10c11 1 19.5 5.5 21 14Z" fill="#ece6d3" />
        <path d="M26.5 50.2q5.5 5.6 11 0" fill="none" stroke="#d3cab2" strokeWidth="1.4" strokeLinecap="round" />
        <rect x="27.5" y="44" width="9" height="7" rx="2" fill={skinShade} />

        <g className="avatar-head">
          <ellipse cx="16.4" cy="33" rx="2.6" ry="3.6" fill={skinShade} />
          <ellipse cx="47.6" cy="33" rx="2.6" ry="3.6" fill={skinShade} />
          <path d="M16.5 28c0-13 31-13 31 0v6c0 10.5-7 17-15.5 17S16.5 44.5 16.5 34Z" fill={skin} />

          <g fill={beard}>
            <path
              d="M16.8 31.5C17.4 43.8 24 51.8 32 51.8s14.6-8 15.2-20.3c-1 7.5-3.6 12.6-7.6 14.6-2 1-3.6.4-4.6-.4-1.4-.8-4.6-.8-6 0-1 .8-2.6 1.4-4.6.4-4-2-6.6-7.1-7.6-14.6Z"
            />
            <path d="M29.4 45.6c1.2-1 4-1 5.2 0l-.6 1.8h-4Z" />
            <path d="M26.8 40.6c2-2 8.4-2 10.4 0-2.6-.4-7.8-.4-10.4 0Z" />
          </g>
          <g fill="none" stroke={beard} strokeWidth="1.5" strokeLinecap="round">
            <path d="M27.3 40.6q-.5 2.9 1.2 5" />
            <path d="M36.7 40.6q.5 2.9-1.2 5" />
          </g>

          <g className="avatar-mouth">
            <path d="M29 42.1q3 1.9 6 0-3-.9-6 0Z" fill="#c98676" />
          </g>

          <path d="M32.2 31.5q-1.8 4.6.6 5.2" fill="none" stroke="#cf9576" strokeWidth="1.1" strokeLinecap="round" />

          <g className="avatar-eyes">
            <ellipse cx="25.6" cy="30.6" rx="1.7" ry="2" fill={hair} />
            <ellipse cx="38.4" cy="30.6" rx="1.7" ry="2" fill={hair} />
            <circle cx="26.2" cy="29.9" r="0.55" fill="#fff" />
            <circle cx="39" cy="29.9" r="0.55" fill="#fff" />
          </g>
          <g className="avatar-brows" fill="none" stroke={hair} strokeWidth="2.2" strokeLinecap="round">
            <path d="M21.6 27.1q3.6-1.7 7.5-.5" />
            <path d="M34.9 26.6q3.9-1.2 7.5.5" />
          </g>

          <path
            d="M16.6 30.5C15.4 19 22.5 11.5 32.5 11.5S49 18 47.4 30.5c-.6-3-1.4-5-2.4-6.3-.8-2.4-3-3.6-5.5-3.4-4.5-1.6-11-1-15 .8-3.5 0-5.5 2.8-6.3 5.4-.8 1-1.2 2.2-1.6 3.5Z"
            fill={hair}
          />
        </g>
      </svg>
    </span>
  );
}

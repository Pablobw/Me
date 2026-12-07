import { Github, Linkedin } from 'lucide-react';
import { profile } from '../data/profile';

export default function SocialLinks({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const box = size === 'sm' ? 'h-9 w-9' : 'h-11 w-11';
  const items = [
    { href: profile.links.linkedin, label: 'LinkedIn', Icon: Linkedin },
    { href: profile.links.github, label: 'GitHub', Icon: Github },
  ];
  return (
    <div className="flex items-center gap-2">
      {items.map(({ href, label, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={label}
          title={label}
          className={`grid ${box} place-items-center rounded-full border border-paper/15 text-paper/70 transition-colors hover:border-mint/60 hover:text-mint`}
        >
          <Icon size={size === 'sm' ? 16 : 18} />
        </a>
      ))}
    </div>
  );
}

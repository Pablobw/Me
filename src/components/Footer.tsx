import { profile } from '../data/profile';
import { useI18n } from '../i18n';
import SocialLinks from './SocialLinks';

export default function Footer() {
  const { t } = useI18n();
  return (
    <footer className="relative border-t border-paper/10 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-5 px-5 text-sm text-paper/40 md:flex-row md:items-center md:px-8">
        <a href="#inicio" className="flex items-center gap-3 font-display text-paper/80">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-paper text-xs font-bold text-ink">PB</span>
          {profile.name}
        </a>
        <p>
          {t.profile.role} · {t.profile.title} · {t.profile.location}
        </p>
        <SocialLinks size="sm" />
      </div>
    </footer>
  );
}

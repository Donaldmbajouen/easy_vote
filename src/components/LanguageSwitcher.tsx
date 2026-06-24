'use client';

import { cn } from '@/lib/utils';
import { useI18n } from '@/i18n/context';

interface LanguageSwitcherProps {
  className?: string;
}

export function LanguageSwitcher({ className }: LanguageSwitcherProps) {
  const { locale, setLocale, t } = useI18n();

  return (
    <div
      className={cn(
        'inline-flex rounded-lg border border-border overflow-hidden text-xs font-semibold bg-card',
        className,
      )}
      role="group"
      aria-label={t('common.language')}
    >
      {(['fr', 'en'] as const).map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLocale(code)}
          className={cn(
            'px-2.5 py-1.5 uppercase transition-colors',
            locale === code
              ? 'bg-primary text-primary-foreground'
              : 'text-muted-foreground hover:bg-muted',
          )}
        >
          {code}
        </button>
      ))}
    </div>
  );
}

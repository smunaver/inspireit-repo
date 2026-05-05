import React from 'react';

import Icon from '@/components/ui/AppIcon';

const footerLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Industries', href: '#industries' },
  { label: 'Process', href: '#process' },
  { label: 'Privacy', href: '#' },
  { label: 'Terms', href: '#' },
];

const socialLinks = [
  { label: 'Twitter', icon: 'GlobeAltIcon', href: '#' },
  { label: 'LinkedIn', icon: 'BriefcaseIcon', href: '#' },
  { label: 'GitHub', icon: 'CodeBracketIcon', href: '#' },
];

export default function Footer() {
  return (
    <footer className="border-t border-foreground/5 py-10 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="flex items-center justify-center w-7 h-7 rounded-md bg-primary/10 border border-primary/20">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#E8FF47"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </div>
          <span className="text-sm font-700 text-foreground/60">
            SimpleLinks <span className="text-primary">AI</span>
          </span>
        </div>

        {/* Links */}
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2" aria-label="Footer navigation">
          {footerLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-500 text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Social + Copyright */}
        <div className="flex items-center gap-4">
          {socialLinks.map((s) => (
            <a
              key={s.label}
              href={s.href}
              aria-label={s.label}
              className="w-8 h-8 rounded-full border border-foreground/10 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 transition-colors"
            >
              <Icon name={s.icon as 'GlobeAltIcon'} size={14} />
            </a>
          ))}
          <span className="text-xs text-muted-foreground ml-2 hidden sm:block">
            © 2026 SimpleLinks AI
          </span>
        </div>
      </div>
      <p className="text-center text-xs text-muted-foreground mt-4 sm:hidden">
        © 2026 SimpleLinks AI
      </p>
    </footer>
  );
}
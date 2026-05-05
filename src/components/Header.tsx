'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Industries', href: '#industries' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <>
      <header
        className={`fixed top-6 left-0 right-0 z-50 px-4 sm:px-6 transition-all duration-500 ${
          scrolled ? 'top-3' : 'top-6'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group" aria-label="SimpleLinks AI Home">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 group-hover:bg-primary/20 transition-colors">
              <svg
                width="18"
                height="18"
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
            <span className="text-5xl font-bold tracking-tight text-foreground">
              SimpleLinks <span className="text-primary">AI</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center pill-nav gap-7" aria-label="Main navigation">
            {navLinks?.map((link) => (
              <a
                key={link?.label}
                href={link?.href}
                className="text-[11px] font-700 uppercase tracking-widest text-foreground/60 hover:text-foreground transition-colors"
              >
                {link?.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <a
            href="#contact"
            className="hidden md:flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-full text-[11px] font-800 uppercase tracking-widest hover:bg-primary/90 transition-all hover:scale-105 active:scale-95"
          >
            Free Audit
          </a>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-full border border-foreground/10 bg-foreground/5 backdrop-blur-sm text-foreground"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            <Icon name={menuOpen ? 'XMarkIcon' : 'Bars3Icon'} size={20} />
          </button>
        </div>
      </header>
      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-background/95 backdrop-blur-xl flex flex-col pt-24 px-6 pb-10">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navLinks?.map((link, i) => (
              <a
                key={link?.label}
                href={link?.href}
                onClick={handleNavClick}
                className="text-3xl font-800 tracking-tight text-foreground/70 hover:text-primary py-3 border-b border-foreground/5 transition-colors"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                {link?.label}
              </a>
            ))}
          </nav>
          <div className="mt-auto">
            <a
              href="#contact"
              onClick={handleNavClick}
              className="flex items-center justify-center w-full bg-primary text-primary-foreground py-4 rounded-2xl text-sm font-700 uppercase tracking-widest hover:bg-primary/90 transition-all"
            >
              Book Free Audit
            </a>
          </div>
        </div>
      )}
    </>
  );
}
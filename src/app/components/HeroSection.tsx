'use client';

import React, { useState, useEffect, useCallback } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const cyclingWords = ['Managed IT.', 'Cloud Infrastructure.', 'Cybersecurity.', 'AI Readiness.'];

export default function HeroSection() {
  const [currentWord, setCurrentWord] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [charIndex, setCharIndex] = useState(0);

  const tick = useCallback(() => {
    const full = cyclingWords?.[currentWord];
    if (!isDeleting) {
      if (charIndex < full?.length) {
        setDisplayed(full?.slice(0, charIndex + 1));
        setCharIndex((c) => c + 1);
      } else {
        setTimeout(() => setIsDeleting(true), 1800);
      }
    } else {
      if (charIndex > 0) {
        setDisplayed(full?.slice(0, charIndex - 1));
        setCharIndex((c) => c - 1);
      } else {
        setIsDeleting(false);
        setCurrentWord((w) => (w + 1) % cyclingWords?.length);
      }
    }
  }, [charIndex, currentWord, isDeleting]);

  useEffect(() => {
    const speed = isDeleting ? 60 : 90;
    const timer = setTimeout(tick, speed);
    return () => clearTimeout(timer);
  }, [tick, isDeleting]);

  return (
    <section className="relative min-h-screen flex items-end pb-20 sm:pb-28 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <AppImage
          src="https://img.rocket.new/generatedImages/rocket_gen_img_151a1155e-1772142294976.png"
          alt="Server room with blue lighting showing network infrastructure, dark moody environment with rows of servers"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-transparent" />
      </div>

      {/* Atmospheric glow */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #E8FF47 0%, transparent 70%)' }}
      />

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full relative z-10">
        <div className="max-w-5xl space-y-8 sm:space-y-10">
          {/* Eyebrow */}
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="section-label text-foreground/50">
              Your Technology Solutions House
            </span>
          </div>

          {/* Headline */}
          <h1 className="hero-title text-foreground uppercase">
            Protect What<br />
            Your Business<br />
            <span className="text-foreground/35">Runs On.</span>
          </h1>

          {/* Subheadline with typewriter */}
          <div className="flex items-center gap-3">
            <span className="text-lg sm:text-2xl font-600 text-primary/80">
              {displayed}
              <span className="cursor-blink text-primary">|</span>
            </span>
          </div>

          {/* Sub */}
          <p className="text-base sm:text-xl text-foreground/60 max-w-xl leading-relaxed font-light">
            One partner. One environment. Everything handled. We design, manage, and protect the technology your business runs on — at a{' '}
            <span className="text-primary font-600">predictable flat rate</span>{' '}
            with zero surprise invoices.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <a
              href="#contact"
              className="flex items-center gap-3 bg-primary text-primary-foreground px-7 py-4 rounded-full text-sm font-700 uppercase tracking-wider hover:bg-primary/90 hover:scale-105 transition-all active:scale-95 shadow-lg shadow-primary/20"
            >
              Free Technology Assessment
              <Icon name="ArrowRightIcon" size={16} />
            </a>
            <a
              href="#services"
              className="flex items-center gap-3 bg-foreground/5 backdrop-blur-sm border border-foreground/10 text-foreground px-7 py-4 rounded-full text-sm font-600 uppercase tracking-wider hover:bg-foreground/10 transition-all"
            >
              See How It Works
              <Icon name="ArrowDownIcon" size={16} />
            </a>
          </div>

          {/* Social proof strip */}
          <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-foreground/5">
            {[
              { val: '40%+', label: 'avg IT spend reduction' },
              { val: '24/7', label: 'proactive monitoring' },
              { val: '$0', label: 'surprise invoices' },
            ]?.map((stat) => (
              <div key={stat?.label} className="flex items-baseline gap-2">
                <span className="text-xl font-800 text-primary">{stat?.val}</span>
                <span className="text-xs text-foreground/40 uppercase tracking-wider">{stat?.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
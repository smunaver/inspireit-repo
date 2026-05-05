'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

export default function FloatingChat() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Chat bubble */}
      {open && (
        <div className="fixed bottom-24 right-4 sm:right-6 z-50 w-[min(340px,calc(100vw-2rem))] rounded-2xl overflow-hidden shadow-2xl border border-foreground/10 bg-card">
          {/* Header */}
          <div className="bg-primary px-5 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-primary-foreground/10 flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0A0F1E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-700 text-primary-foreground">SimpleLinks AI</p>
                <p className="text-[10px] text-primary-foreground/60">Typically replies in minutes</p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="text-primary-foreground/60 hover:text-primary-foreground transition-colors"
              aria-label="Close chat"
            >
              <Icon name="XMarkIcon" size={18} />
            </button>
          </div>

          {/* Body */}
          <div className="p-5 space-y-4">
            <div className="bg-muted rounded-2xl rounded-tl-sm p-4">
              <p className="text-sm text-foreground/80 leading-relaxed">
                👋 Hi there! I&apos;m here to help you explore how SimpleLinks AI can cut your IT costs and improve your security posture.
              </p>
            </div>
            <div className="bg-muted rounded-2xl rounded-tl-sm p-4">
              <p className="text-sm text-foreground/80 leading-relaxed">
                Want to book a <strong className="text-primary">free 30-minute audit</strong>? No commitment required.
              </p>
            </div>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-2 w-full bg-primary text-primary-foreground py-3 rounded-xl text-sm font-700 hover:bg-primary/90 transition-colors"
            >
              Book Free Audit
              <Icon name="ArrowRightIcon" size={14} />
            </a>
          </div>
        </div>
      )}

      {/* Toggle button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-4 sm:right-6 z-50 w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-xl shadow-primary/25 flex items-center justify-center hover:scale-110 transition-transform active:scale-95"
        aria-label="Toggle chat"
      >
        <Icon name={open ? 'XMarkIcon' : 'ChatBubbleLeftRightIcon'} size={22} />
      </button>
    </>
  );
}
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const LogoMark = ({ className = 'w-7 h-7' }) => (
  <svg className={className} viewBox="0 0 28 28" fill="none" aria-hidden="true">
    <rect x="3" y="4" width="22" height="20" rx="3" stroke="currentColor" strokeWidth="2" />
    <path d="M14 4V24" stroke="currentColor" strokeWidth="1.75" />
    <path
      d="M7 10H11M7 14H11M17 10H21M17 14H20"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
  </svg>
);

function HomePage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSignup = (e) => {
    e.preventDefault();
    if (!email || !agreed) return;
    setSubmitted(true);
    setEmail('');
    setAgreed(false);
    setTimeout(() => navigate('/notes'), 900);
  };

  return (
    <div className="min-h-[100dvh] flex flex-col bg-light-background text-light-on-background font-body antialiased selection:bg-highlight-green selection:text-on-highlight-green">
      {/* Top Navigation */}
      <header className="w-full max-w-6xl mx-auto px-gutter-lg py-gutter-lg flex items-center justify-between gap-gutter-md">
        <Link
          to="/"
          className="inline-flex items-center gap-gutter-sm text-light-on-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-border"
        >
          <LogoMark className="w-7 h-7 text-ink-border" />
          <span className="font-display text-title-md tracking-tight">ScribeFlow</span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-gutter-xl">
          <a
            href="#features"
            className="font-label text-label-lg text-light-on-surface-variant hover:text-light-on-background transition-colors duration-state-change ease-state-change"
          >
            Products
          </a>
          <a
            href="#community"
            className="font-label text-label-lg text-light-on-surface-variant hover:text-light-on-background transition-colors duration-state-change ease-state-change"
          >
            Testimonial
          </a>
          <a
            href="#about"
            className="font-label text-label-lg text-light-on-surface-variant hover:text-light-on-background transition-colors duration-state-change ease-state-change"
          >
            About Us
          </a>
          <a
            href="#cta"
            className="font-label text-label-lg text-light-on-surface-variant hover:text-light-on-background transition-colors duration-state-change ease-state-change"
          >
            Resources
          </a>
        </nav>

        <Link
          to="/notes"
          className="inline-flex items-center justify-center rounded-full border border-ink-border bg-light-surface text-light-on-surface px-gutter-lg py-gutter-sm font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-border whitespace-nowrap"
        >
          Download Now
        </Link>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="w-full max-w-6xl mx-auto px-gutter-lg pt-gutter-xl pb-section-lg flex flex-col items-center text-center">
          <h1 className="font-display text-display-hero-mobile md:text-display-hero text-light-on-background max-w-2xl text-balance mb-gutter-xl">
            Digitalize{' '}
            <span className="relative inline-block bg-highlight-green text-on-highlight-green px-gutter-md py-gutter-xs mx-gutter-xs">
              <span
                aria-hidden="true"
                className="absolute -left-0.5 -top-1.5 bottom-0 w-0.5 bg-light-primary"
              />
              <span
                aria-hidden="true"
                className="absolute -left-1.5 -top-2.5 w-2.5 h-2.5 rounded-full bg-light-primary"
              />
              <span
                aria-hidden="true"
                className="absolute -right-0.5 top-0 -bottom-1.5 w-0.5 bg-light-primary"
              />
              <span
                aria-hidden="true"
                className="absolute -right-1.5 -bottom-2.5 w-2.5 h-2.5 rounded-full bg-light-primary"
              />
              handwritten
            </span>{' '}
            notes in seconds.
          </h1>

          {/* Quick-flow pill */}
          <div className="w-full max-w-2xl rounded-full border border-light-outline-variant bg-light-surface-container-lowest p-gutter-xs pl-gutter-lg shadow-[0_8px_24px_rgba(24,29,21,0.06)] flex flex-wrap md:flex-nowrap items-center justify-between gap-gutter-sm mb-section">
            <div className="flex flex-wrap items-center gap-gutter-md text-light-on-surface-variant">
              <span className="inline-flex items-center gap-gutter-xs font-body text-body-md">
                <span className="material-symbols-outlined text-title-md text-light-on-surface" aria-hidden="true">
                  description
                </span>
                <span>Connect Notion</span>
              </span>
              <span className="hidden sm:inline-block h-4 w-px bg-light-outline-variant" aria-hidden="true" />
              <span className="inline-flex items-center gap-gutter-xs font-body text-body-md">
                <span className="material-symbols-outlined text-title-md text-light-on-surface" aria-hidden="true">
                  photo_camera
                </span>
                <span>Upload Notes</span>
              </span>
              <span className="hidden sm:inline-block h-4 w-px bg-light-outline-variant" aria-hidden="true" />
              <span className="inline-flex items-center gap-gutter-xs font-body text-body-md">
                <span className="material-symbols-outlined text-title-md text-light-on-surface" aria-hidden="true">
                  auto_fix_high
                </span>
                <span>Transcribe and Save</span>
              </span>
            </div>

            <Link
              to="/create"
              className="inline-flex items-center justify-center rounded-full bg-light-primary text-light-on-primary px-gutter-lg py-gutter-sm font-label text-label-lg transition-colors duration-state-change ease-state-change hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-border whitespace-nowrap"
            >
              Get Started
            </Link>
          </div>

          {/* Tilted feature cards */}
          <div className="relative w-full max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
              <article className="flex flex-col justify-between rounded-xl border-2 border-ink-border bg-light-surface-container-low p-gutter-lg shadow-[0_6px_0_#1E241B] md:-rotate-3 transition-transform duration-card-lift ease-card-lift hover:rotate-0 hover:-translate-y-1">
                <header className="text-center mb-gutter-md">
                  <p className="font-label text-label-sm uppercase text-light-on-surface-variant mb-gutter-xs">
                    YOU ONLY NEED ONE APP
                  </p>
                  <h2 className="font-title text-headline-card text-light-on-surface text-balance">
                    Access anywhere, any device
                  </h2>
                </header>
                <div className="flex items-center justify-center pt-gutter-sm">
                  <img
                    src="/landing/card-1.jpg"
                    alt="Sketchy illustration of a person working with floating digital note cards"
                    className="w-44 h-44 object-contain mix-blend-multiply brightness-110 contrast-125"
                  />
                </div>
              </article>

              <article className="flex flex-col justify-between rounded-xl border-2 border-ink-border bg-light-surface-container-low p-gutter-lg shadow-[0_6px_0_#1E241B] md:translate-y-4 z-10 transition-transform duration-card-lift ease-card-lift hover:-translate-y-1">
                <header className="text-center mb-gutter-md">
                  <p className="font-label text-label-sm uppercase text-light-on-surface-variant mb-gutter-xs">
                    YOU ONLY NEED ONE APP
                  </p>
                  <h2 className="font-title text-headline-card text-light-on-surface text-balance">
                    Quick snap-and-save process
                  </h2>
                </header>
                <div className="flex items-center justify-center pt-gutter-sm">
                  <img
                    src="/landing/card-2.jpg"
                    alt="Sketchy illustration of a person climbing stairs carrying a large pencil"
                    className="w-44 h-44 object-contain mix-blend-multiply brightness-110 contrast-125"
                  />
                </div>
              </article>

              <article className="flex flex-col justify-between rounded-xl border-2 border-ink-border bg-light-surface-container-low p-gutter-lg shadow-[0_6px_0_#1E241B] md:rotate-3 transition-transform duration-card-lift ease-card-lift hover:rotate-0 hover:-translate-y-1">
                <header className="text-center mb-gutter-md">
                  <p className="font-label text-label-sm uppercase text-light-on-surface-variant mb-gutter-xs">
                    YOU ONLY NEED ONE APP
                  </p>
                  <h2 className="font-title text-headline-card text-light-on-surface text-balance">
                    Secure digital backup always
                  </h2>
                </header>
                <div className="flex items-center justify-center pt-gutter-sm">
                  <img
                    src="/landing/card-3.jpg"
                    alt="Sketchy illustration of two people celebrating with a high-five"
                    className="w-44 h-44 object-contain mix-blend-multiply brightness-110 contrast-125"
                  />
                </div>
              </article>
            </div>

            <svg
              className="hidden md:block absolute -bottom-10 right-2 w-10 h-10 text-light-on-surface-variant"
              viewBox="0 0 40 40"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M6 26C14 26 24 14 20 10C16 6 11 16 19 20C27 24 33 16 36 12"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="w-full bg-light-surface py-section-lg border-t border-light-outline-variant">
          <div className="max-w-5xl mx-auto px-gutter-lg">
            <div className="text-center max-w-xl mx-auto mb-section">
              <h2 className="font-headline text-headline-editorial-mobile md:text-headline-editorial text-light-on-surface text-balance">
                Powerful <em className="italic">features</em> for your everyday{' '}
                <em className="italic">notes.</em>
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-xl">
              <article className="flex flex-col items-start">
                <div className="w-28 h-28 mb-gutter-md flex items-center justify-start">
                  <img
                    src="/landing/feature-icon-1.png"
                    alt="Paper airplane launching from a notebook"
                    className="w-24 h-24 object-contain mix-blend-multiply brightness-110 contrast-125"
                  />
                </div>
                <h3 className="font-title text-title-md text-light-on-surface mb-gutter-xs">
                  Instant Notion Sync
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Send transcribed pages straight into your Notion databases and Markdown folders in
                  one tap.
                </p>
              </article>

              <article className="flex flex-col items-start">
                <div className="w-28 h-28 mb-gutter-md flex items-center justify-start">
                  <img
                    src="/landing/feature-smart.jpg"
                    alt="Person reading an open notebook"
                    className="w-24 h-24 object-contain mix-blend-multiply brightness-110 contrast-125"
                  />
                </div>
                <h3 className="font-title text-title-md text-light-on-surface mb-gutter-xs">
                  Smart Tagging
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Auto-detect dates, headings, and action items so every physical notebook stays
                  neatly indexed.
                </p>
              </article>

              <article className="flex flex-col items-start">
                <div className="w-28 h-28 mb-gutter-md flex items-center justify-start">
                  <img
                    src="/landing/feature-icon-2.png"
                    alt="Person inspecting handwritten notes with a magnifying glass"
                    className="w-24 h-24 object-contain mix-blend-multiply brightness-110 contrast-125"
                  />
                </div>
                <h3 className="font-title text-title-md text-light-on-surface mb-gutter-xs">
                  Handwriting OCR
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Accurate recognition turns cursive, margin sketches, and meeting notes into
                  editable text.
                </p>
              </article>

              <article className="flex flex-col items-start">
                <div className="w-28 h-28 mb-gutter-md flex items-center justify-start">
                  <img
                    src="/landing/feature-vault.jpg"
                    alt="Person holding a lightbulb over an open sketchbook"
                    className="w-24 h-24 object-contain mix-blend-multiply brightness-110 contrast-125"
                  />
                </div>
                <h3 className="font-title text-title-md text-light-on-surface mb-gutter-xs">
                  Permanent Vault
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Keep an encrypted, zero-loss digital archive of every journal and sketch across
                  all devices.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Sage community banner */}
        <section id="community" className="w-full bg-light-surface py-section">
          <div className="max-w-5xl mx-auto px-gutter-lg">
            <div className="bg-sage-banner text-on-sage-banner rounded-md px-gutter-xl py-gutter-xl md:px-12 md:py-10 grid grid-cols-1 md:grid-cols-12 items-center gap-gutter-xl">
              <div className="md:col-span-5 flex flex-col gap-gutter-md">
                <h2 className="font-headline text-headline-editorial-mobile md:text-headline-editorial text-on-sage-banner text-balance">
                  Be the <em className="italic whitespace-nowrap">first-in</em> on effortless digital
                  note-taking
                </h2>
                <p className="font-body text-body-md text-on-sage-banner text-pretty">
                  We&apos;re a growing community of writers, students, and designers who love
                  thinking on paper without losing a single idea.
                </p>
              </div>
              <div className="md:col-span-7 flex items-center justify-center">
                <img
                  src="/landing/banner.jpg"
                  alt="Sketchy illustration of a woman writing in a notebook surrounded by creative tools"
                  className="w-full max-w-md h-auto object-contain mix-blend-multiply"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section id="cta" className="relative w-full bg-light-surface py-section-lg overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-20"
          >
            <div className="w-full max-w-5xl grid grid-cols-4 gap-gutter-lg px-gutter-lg">
              {[
                ['w-16', 'w-3/4'],
                ['w-20', 'w-2/3'],
                ['w-14', 'w-4/5'],
                ['w-24', 'w-1/2'],
              ].map(([top, bottom], i) => (
                <div
                  key={i}
                  className="h-32 rounded-sm border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm"
                >
                  <div className={`h-2 ${top} bg-light-outline-variant rounded-full`} />
                  <div className="h-2 w-full bg-light-outline-variant rounded-full" />
                  <div className={`h-2 ${bottom} bg-light-outline-variant rounded-full`} />
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10 max-w-xl mx-auto px-gutter-lg text-center flex flex-col items-center">
            <h2 className="font-headline text-headline-editorial-mobile md:text-headline-editorial text-light-on-surface mb-gutter-sm text-balance">
              Capture your next big idea
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant mb-gutter-lg text-pretty">
              ScribeFlow already synced <span className="tabular-nums">142,800+</span> notebook
              pages - don&apos;t miss out!
            </p>

            <form
              onSubmit={handleSignup}
              className="w-full max-w-md flex flex-col items-center gap-gutter-sm"
            >
              <div className="w-full flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-sm">
                <label htmlFor="cta-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="cta-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 rounded-sm border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-ink-border focus:ring-0"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-sm bg-light-primary text-light-on-primary px-gutter-lg py-gutter-sm font-label text-label-lg transition-colors duration-state-change ease-state-change hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-border whitespace-nowrap"
                >
                  Get Started
                </button>
              </div>
              <label className="inline-flex items-center gap-gutter-xs text-light-on-surface-variant font-body text-body-md cursor-pointer">
                <input
                  type="checkbox"
                  required
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="rounded-sm border-light-outline-variant text-light-primary focus:ring-ink-border"
                />
                <span>
                  By subscribing you agree to ScribeFlow{' '}
                  <a href="#privacy" className="underline text-light-on-surface">
                    Privacy Policy
                  </a>
                </span>
              </label>
            </form>

            {submitted && (
              <p className="mt-gutter-md font-label text-label-lg text-light-primary">
                You&apos;re in! Taking you to your notes...
              </p>
            )}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer id="about" className="w-full bg-light-surface border-t border-light-outline-variant py-gutter-lg">
        <div className="max-w-5xl mx-auto px-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-md text-light-on-surface-variant">
            <div className="inline-flex items-center gap-gutter-xs text-light-on-surface">
              <svg className="w-5 h-5 text-light-primary" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                <rect x="3" y="4" width="22" height="20" rx="3" stroke="currentColor" strokeWidth="2" />
                <path d="M14 4V24" stroke="currentColor" strokeWidth="1.75" />
              </svg>
              <span className="font-body text-body-md font-medium">ScribeFlow © 2026</span>
            </div>
            <a
              id="privacy"
              href="#privacy"
              className="font-body text-body-md hover:text-light-on-surface transition-colors duration-state-change ease-state-change"
            >
              Privacy
            </a>
          </div>

          <div className="flex items-center gap-gutter-lg text-light-on-surface-variant">
            <a
              href="mailto:hello@scribeflow.app"
              className="font-body text-body-md hover:text-light-on-surface transition-colors duration-state-change ease-state-change"
            >
              Say hello@scribeflow.app
            </a>
            <div className="flex items-center gap-gutter-md">
              <a
                href="https://github.com/abdullahrajpot"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ScribeFlow on GitHub"
                className="hover:text-light-on-surface transition-colors duration-state-change ease-state-change"
              >
                <span className="material-symbols-outlined text-title-md">share</span>
              </a>
              <Link
                to="/notes"
                aria-label="Open notes"
                className="hover:text-light-on-surface transition-colors duration-state-change ease-state-change"
              >
                <span className="material-symbols-outlined text-title-md">photo_camera</span>
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default HomePage;

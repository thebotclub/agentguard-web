'use client';
import Link from 'next/link';
import { BrandMark } from './brand-mark';
import { ThemeToggle } from './theme-toggle';

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container site-header-inner">
        <Link href="/" className="brand" aria-label="AgentGuard by The Bot Club, home">
          <BrandMark />
          <span>AgentGuard <span className="brand-by">by The Bot Club</span></span>
        </Link>
        <nav className="nav" aria-label="Primary">
          <div className="nav-links">
            <Link href="/openclaw">OpenClaw</Link>
            <Link href="/trust">Trust</Link>
            <Link href="/proof">Proof</Link>
            <Link href="/playground">Policy evaluator</Link>
            <Link href="/compliance">Assurance status</Link>
            <Link href="/pricing">Availability</Link>
            <Link href="/self-hosted">Deployment status</Link>
            <Link href="/docs/">Docs</Link>
            <Link href="/docs/#source">Source</Link>
          </div>
          <div className="nav-actions">
            <ThemeToggle />
            <Link
              className="btn btn-secondary btn-sm"
              href="/playground"
            >
              Evaluate policy
            </Link>
            <a
              className="btn btn-primary btn-sm"
              href="mailto:support@thebot.club?subject=AgentGuard%20review"
            >
              Email us
            </a>
          </div>
        </nav>
      </div>
      <style jsx>{`
        @media (max-width: 480px) {
          :global(.site-header .brand > span) {
            display: none;
          }

          :global(.site-header .nav .nav-actions) {
            margin-left: 0;
          }
        }
      `}</style>
    </header>
  );
}

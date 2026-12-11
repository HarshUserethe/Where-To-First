import type { ReactNode } from 'react';
import Link from 'next/link';
import '@/features/auth/components/Auth.css';

export default function AuthLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <main className="auth-page">
      <div className="auth-panel">
        <section className="auth-brand" aria-label="Where To First">
          <Link className="auth-brand-mark" href="/">
            Where To First
          </Link>
          <div>
            <p className="auth-brand-eyebrow">Explore with confidence</p>
            <h2>Find the places that matter, in the order that makes sense.</h2>
            <p>
              Sign in to keep your location list, manage places, and get back to the
              dashboard quickly.
            </p>
          </div>
          <ul className="auth-brand-points">
            <li>Distances from your current location</li>
            <li>Opening hours at a glance</li>
            <li>One shared place list to manage</li>
          </ul>
        </section>
        <section className="auth-card">{children}</section>
      </div>
    </main>
  );
}

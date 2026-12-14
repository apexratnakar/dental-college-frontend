import { useEffect, useState } from 'react';
import { GraduationCap, Globe, Mail, MapPin, Phone } from 'lucide-react';

interface AuthLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
}

interface OrgBranding {
  org_name: string;
  tagline?: string | null;
  logo_data?: string | null;
  address?: string | null;
  phone_no?: string | null;
  email?: string | null;
  website?: string | null;
}

/**
 * Auth pages are drawn as an open book: the left page carries the
 * institution's branding and contact details, the right page the form.
 * On small screens the two pages stack.
 */
export function AuthLayout({ children, title, subtitle }: AuthLayoutProps) {
  const [branding, setBranding] = useState<OrgBranding | null>(null);

  useEffect(() => {
    const base = import.meta.env.VITE_API_URL ?? 'http://localhost:8000/api/v1';
    fetch(`${base}/settings/organization`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => { if (data) setBranding(data); })
      .catch(() => {});
  }, []);

  const orgName = branding?.org_name ?? 'College Management';
  const logoData = branding?.logo_data;
  const tagline = branding?.tagline || 'Academic Excellence Platform';
  const website = branding?.website?.replace(/^https?:\/\//, '').replace(/\/$/, '');

  const contacts = [
    { icon: MapPin, value: branding?.address, href: undefined },
    { icon: Phone, value: branding?.phone_no, href: branding?.phone_no ? `tel:${branding.phone_no.replace(/\s/g, '')}` : undefined },
    { icon: Mail, value: branding?.email, href: branding?.email ? `mailto:${branding.email}` : undefined },
    { icon: Globe, value: website, href: branding?.website ?? undefined },
  ].filter((c) => c.value);

  return (
    <div className="relative flex min-h-dvh items-center justify-center overflow-x-hidden bg-linear-to-br from-primary-950 via-primary-900 to-primary-700 p-4">
      {/* soft ambient glow behind the book */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-400/20 blur-3xl" />

      <div className="relative w-full max-w-4xl">
        {/* stacked page edges under the book */}
        <div className="absolute inset-x-3 -bottom-2 top-2 rounded-2xl bg-slate-200 shadow-xl" />
        <div className="absolute inset-x-1.5 -bottom-1 top-1 rounded-2xl bg-slate-100" />

        <div className="relative grid overflow-hidden rounded-2xl shadow-2xl md:min-h-[460px] md:grid-cols-2">
          {/* ── Left page: branding ─────────────────────────────────────── */}
          <section className="relative flex flex-col bg-linear-to-br from-primary-800 via-primary-700 to-primary-900 px-6 py-7 text-white sm:px-10 md:py-9">
            {/* decorative corner rules, like a printed frontispiece */}
            <div className="pointer-events-none absolute inset-3 rounded-xl border border-white/10 sm:inset-4" />
            {/* spine shading */}
            <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-10 bg-linear-to-l from-black/30 to-transparent md:block" />

            <div className="relative flex flex-1 flex-col items-center justify-center text-center">
              {logoData ? (
                <img
                  src={logoData}
                  alt={orgName}
                  className="h-20 w-20 rounded-full bg-white object-contain p-2.5 shadow-lg ring-4 ring-white/20"
                />
              ) : (
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-lg ring-4 ring-white/20">
                  <GraduationCap className="h-10 w-10 text-primary-600" />
                </div>
              )}

              <h1 className="mt-4 font-serif text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                {orgName}
              </h1>
              <p className="mt-1.5 font-serif text-sm italic text-primary-100">{tagline}</p>

              {/* ornament divider */}
              <div className="my-4 flex items-center gap-3 text-primary-200/70">
                <span className="h-px w-12 bg-current" />
                <span className="text-xs">&#10022;</span>
                <span className="h-px w-12 bg-current" />
              </div>

              {contacts.length > 0 && (
                <ul className="w-full max-w-xs space-y-2 text-left text-xs text-primary-50">
                  {contacts.map(({ icon: Icon, value, href }) => (
                    <li key={value} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10">
                        <Icon className="h-3 w-3" />
                      </span>
                      {href ? (
                        <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="pt-1 leading-snug hover:text-white hover:underline">
                          {value}
                        </a>
                      ) : (
                        <span className="pt-1 leading-snug">{value}</span>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <p className="relative mt-5 text-center text-[11px] text-primary-200/80">
              &copy; {new Date().getFullYear()} {orgName}
            </p>
          </section>

          {/* ── Right page: form ───────────────────────────────────────── */}
          <section className="relative flex items-center bg-[#fdfcf8] px-6 py-7 sm:px-10 md:py-9">
            {/* spine shading */}
            <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-10 bg-linear-to-r from-slate-900/10 to-transparent md:block" />

            <div className="relative mx-auto w-full max-w-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-600">Portal access</p>
              <h2 className="mt-1.5 font-serif text-2xl font-bold text-slate-900">{title}</h2>
              {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
              <div className="mt-6">{children}</div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

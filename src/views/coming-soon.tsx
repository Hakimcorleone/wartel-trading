import Link from "next/link";
import { Mail, MapPin } from "lucide-react";

import { Logo } from "@/components/logo";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import type { Locale } from "@/i18n";
import { addressLines, regNoFull, site, whatsappLink } from "@/lib/site";

const copy = {
  ms: {
    badge: "Sedang dikemas kini",
    title: "Laman web baharu akan datang",
    body: "Kami sedang menyediakan wajah baharu untuk Wartel Trading. Sementara itu, hubungi kami terus melalui WhatsApp atau e-mel.",
    reg: "No. Pendaftaran SSM",
    whatsapp: "WhatsApp",
    email: "E-mel",
    address: "Alamat",
    other: "English",
    otherHref: "/en/",
    otherLang: "en-MY",
    waMessage: "Hai Wartel Trading, saya ingin bertanya.",
  },
  en: {
    badge: "Under maintenance",
    title: "New website coming soon",
    body: "We are preparing a fresh new look for Wartel Trading. In the meantime, reach us directly on WhatsApp or by email.",
    reg: "SSM Registration No.",
    whatsapp: "WhatsApp",
    email: "Email",
    address: "Address",
    other: "Bahasa Melayu",
    otherHref: "/",
    otherLang: "ms-MY",
    waMessage: "Hi Wartel Trading, I would like to ask about your services.",
  },
} as const;

export function ComingSoonView({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const year = new Date().getFullYear();

  const channels = [
    {
      Icon: WhatsAppIcon,
      label: t.whatsapp,
      lines: [site.phoneDisplay],
      href: whatsappLink(t.waMessage),
      external: true,
    },
    {
      Icon: Mail,
      label: t.email,
      lines: [site.email],
      href: `mailto:${site.email}`,
      external: false,
    },
    {
      Icon: MapPin,
      label: t.address,
      lines: addressLines,
      href: site.mapsUrl,
      external: true,
    },
  ];

  return (
    <div className="relative flex min-h-svh flex-col overflow-hidden bg-navy-950 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 size-[42rem] -translate-x-1/2 rounded-full bg-navy-700/40 blur-3xl"
      />

      <header className="relative mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-6">
        <Logo inverted />
        <Link
          href={t.otherHref}
          hrefLang={t.otherLang}
          className="rounded-full border border-white/20 px-4 py-1.5 text-sm font-medium text-white/80 transition hover:border-white/50 hover:text-white"
        >
          {t.other}
        </Link>
      </header>

      <main id="main" className="relative mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-6 py-12 text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-white/80 uppercase">
          <span className="size-2 animate-pulse rounded-full bg-[oklch(0.78_0.11_245)]" />
          {t.badge}
        </span>
        <h1 className="mt-6 max-w-2xl text-4xl font-extrabold tracking-tight sm:text-6xl">{t.title}</h1>
        <p className="mt-5 max-w-xl text-base text-white/70 sm:text-lg">{t.body}</p>

        <div className="mt-12 grid w-full max-w-3xl gap-4 text-left sm:grid-cols-3">
          {channels.map(({ Icon, label, lines, href, external }) => (
            <a
              key={label}
              href={href}
              {...(external && { target: "_blank", rel: "noopener noreferrer" })}
              className="group flex gap-3 rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/10"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/10">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <span className="flex min-w-0 flex-col">
                <span className="text-xs font-semibold tracking-wide text-white/60 uppercase">{label}</span>
                {lines.map((line) => (
                  <span key={line} className="text-sm break-words text-white">
                    {line}
                  </span>
                ))}
              </span>
            </a>
          ))}
        </div>
      </main>

      <footer className="relative border-t border-white/10 px-6 py-6 text-center text-sm text-white/60">
        <p className="font-semibold text-white/80">{site.legalName}</p>
        <p>
          {t.reg}: {regNoFull}
        </p>
        <p className="mt-1">© {year} {site.name}</p>
      </footer>
    </div>
  );
}

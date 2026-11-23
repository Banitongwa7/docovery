"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { contact, links } from "@/lib/site";
import { gsap, useGSAP, EASE, prefersReducedMotion } from "@/lib/gsap";
import SplitHeading from "@/components/motion/SplitHeading";
import SocialLinks from "@/components/ui/SocialLinks";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

type Channel = {
  icon: typeof Mail | typeof WhatsAppIcon;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
  /** Spans both columns on wider screens. */
  wide?: boolean;
};

const channels: Channel[] = [
  { icon: Mail, label: "Email", value: contact.email, href: `mailto:${contact.email}` },
  {
    icon: Phone,
    label: "Téléphone",
    value: contact.phone.label,
    href: `tel:${contact.phone.value}`,
  },
  { icon: MapPin, label: "Bureau · sur rendez-vous", value: contact.office.city },
  { icon: Clock, label: "Horaires", value: contact.hours.weekdays },
  {
    icon: WhatsAppIcon,
    label: "WhatsApp",
    value: contact.whatsapp.label,
    href: links.whatsapp,
    external: true,
    wide: true,
  },
];

/**
 * Left half of the V2 contact page: a tall photo panel carrying the title,
 * the contact channels as frosted tiles, and the booking link.
 */
export default function ContactPanel() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        gsap.set("[data-anim]", { opacity: 1, y: 0 });
        return;
      }
      gsap
        .timeline({ defaults: { ease: EASE } })
        .fromTo("[data-cp-lede]", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.8 }, 0.9)
        .fromTo(
          "[data-cp-tile]",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.08 },
          1,
        )
        .fromTo("[data-cp-cta]", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.7 }, 1.3);
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      data-tone="dark"
      className="hero-open relative flex min-h-[38rem] flex-col justify-end overflow-hidden rounded-panel bg-[#12201f] text-white lg:min-h-[40rem]"
    >
      <div data-cp-image className="absolute inset-0">
        <Image
          src="/media/v2/spirale-sarcelle.jpg"
          alt=""
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="hero-zoom object-cover object-[center_30%]"
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[rgb(7_18_17/0.9)] via-[rgb(7_18_17/0.45)] to-[rgb(7_18_17/0.15)]"
      />

      {/* In the flow (not absolute) so the panel grows instead of clipping the title when the tiles stack on phones. */}
      <div className="relative px-6 pt-28 pb-6 sm:px-10 sm:pb-10">
        <SplitHeading
          as="h1"
          delay={0.6}
          className="display text-[2.125rem] leading-[1.14] text-white sm:text-[3rem]"
        >
          Donnons vie à votre projet.
        </SplitHeading>
        <p
          data-anim
          data-cp-lede
          className="mt-3.5 max-w-[29rem] text-base leading-relaxed text-white/88"
        >
          Une personne de l&apos;équipe technique vous répond sous 24h ouvrées.
        </p>

        <ul className="mt-6 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          {channels.map((channel) => {
            const body = (
              <span className="flex items-center gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white/14 text-mint">
                  <channel.icon aria-hidden="true" className="size-4" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs text-white/75">
                    {channel.label}
                  </span>
                  <span className="mt-0.5 block truncate text-[0.9375rem] font-medium">
                    {channel.value}
                  </span>
                </span>
              </span>
            );
            return (
              <li
                key={channel.label}
                data-anim
                data-cp-tile
                className={
                  channel.wide ? "sm:col-span-2 lg:col-span-1 xl:col-span-2" : undefined
                }
              >
                {channel.href ? (
                  <a
                    href={channel.href}
                    {...(channel.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="block rounded-[0.875rem] bg-white/12 px-4 py-3.5 backdrop-blur-md transition-colors duration-300 hover:bg-white/20"
                  >
                    {body}
                  </a>
                ) : (
                  <div className="rounded-[0.875rem] bg-white/12 px-4 py-3.5 backdrop-blur-md">
                    {body}
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        <div
          data-anim
          data-cp-cta
          className="mt-5 flex flex-wrap items-center gap-3"
        >
          <a
            href={links.meeting}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex h-[3.125rem] items-center gap-2.5 rounded-full bg-white pr-2 pl-[1.375rem] text-[0.9375rem] font-semibold text-accent transition-colors hover:bg-mint"
          >
            Réserver un appel de 30 min
            <span className="grid size-[2.125rem] place-items-center rounded-full bg-accent text-white transition-transform duration-500 group-hover:rotate-45">
              <ArrowUpRight className="size-3.5" />
            </span>
          </a>
          <SocialLinks tone="dark" />
        </div>
      </div>
    </div>
  );
}

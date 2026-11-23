"use client";

import { motion, useReducedMotion } from "framer-motion";
import { links } from "@/lib/site";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

/**
 * Floating "chat on WhatsApp" button, on every page.
 *
 * Bottom-right on all screens. On phones it sits level with the
 * "Démarrer un projet" bar, which stops short of it (see MobileProjectBar);
 * on desktop the scroll-to-top button stacks above it.
 *
 * WhatsApp's darker teal (#128C7E) is used rather than the bright #25D366 so
 * the white glyph keeps a 4:1 contrast and the button sits in the site palette.
 */
export default function WhatsAppButton() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.a
      href={links.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Écrire à Docovery sur WhatsApp (nouvel onglet)"
      initial={reduceMotion ? false : { opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.8, type: "spring", stiffness: 360, damping: 24 }}
      className="group fixed right-3 bottom-[calc(0.625rem+max(0.5rem,env(safe-area-inset-bottom)))] z-30 grid size-14 place-items-center rounded-full bg-[#128C7E] text-white shadow-[0_12px_28px_-10px_rgba(7,18,17,0.55)] ring-1 ring-white/15 transition-colors duration-300 hover:bg-[#075E54] md:right-8 md:bottom-8"
    >
      <WhatsAppIcon className="size-7 transition-transform duration-300 group-hover:scale-110" />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-full mr-3 hidden -translate-y-1/2 translate-x-2 rounded-full bg-ink px-4 py-2 text-sm font-medium whitespace-nowrap text-white opacity-0 shadow-lg transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 md:block"
      >
        Écrivez-nous sur WhatsApp
      </span>
    </motion.a>
  );
}

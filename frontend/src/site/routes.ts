// Site tables read by the kit's router (src/lib/deframer/route*.tsx).

/**
 * The site's pages by path. `pathLocalized`: the page's path in locales where it differs (by locale code);
 * `includedLocales`: the only locales the page exists in; `contentLocales`: locales showing another's content;
 * `collectionId`: the CMS collection whose slugs
 * a detail page's path holds; `elements`: section node ids that links in CMS content use -> anchor names.
 */
export const routes: Record<
  string,
  {
    pathLocalized?: Record<string, string>;
    includedLocales?: string[];
    contentLocales?: Record<string, string>;
    collectionId?: string;
    elements?: Record<string, string>;
  }
> = {
  "/": {},
  "/about": {},
  "/services": {},
  "/our-work": {},
  "/technology-partners": {},
  "/become-a-partner": {},
  "/contact": {},
  "/privacy": {},
  "/terms": {},
  "/services/network-infrastructure": {},
  "/services/cloud-collaboration": {},
  "/services/cybersecurity": {},
  "/services/it-service-management": {},
  "/services/managed-it-services": {},
  "/services/identity-access": {},
  "/services/monitoring-observability": {},
  "/services/data-protection": {},
  "/services/it-consulting": {},
  "/careers": {},
  "/reviews": {},
  "/customer": {},
  "/news": {},
  "/admin": {},
};

/** The captured site's origin: only its exported page Links relocate to this project. */
export const publishedOrigin = "https://top-trip-833983.framer.app";

/** Page ids that CMS content or code components still link with -> route paths. */
export const pageIds: Record<string, string> = {
  augiA20Il: "/",
  Ro2E1RCvo: "/about",
  XjUsqbIWQ: "/services",
  lDJTQLQZx: "/our-work",
  in9lYiFkN: "/technology-partners",
  Ab_54LZp7: "/become-a-partner",
  HSPj3QP68: "/contact",
  RCymYvc53: "/privacy",
  AAwtCH0Qk: "/terms",
  iQidYd3Hd: "/services/network-infrastructure",
  bpQdB7SA7: "/services/cloud-collaboration",
  Hrrf00KAi: "/services/cybersecurity",
  KLTQPqclg: "/services/it-service-management",
  ajNf3mToi: "/services/managed-it-services",
  JXTJu585e: "/services/identity-access",
  i0WOsPqYh: "/services/monitoring-observability",
  RZiVfYmxx: "/services/data-protection",
  vYZRTuTu2: "/services/it-consulting",
  rwo3rnZAq: "/careers",
  tvWRtxZjU: "/reviews",
  igxnZyK5_: "/customer",
  BlL5P2ITe: "/news",
  xvj1WX_B8: "/admin",
};

/** The site's locales (site settings → Localization): the default first, without a URL prefix; `fallback`: the locale (by code) missing translations come from. */
export const locales = [
  {
    code: "en-US",
    id: "default",
    name: "English",
    slug: "",
    textDirection: "ltr",
  },
];

/** "user": honour prefers-reduced-motion (site setting); "never": always animate. */
export const reducedMotion = "user";

/** Page transitions (PageEffectsProvider): site-wide default and per-route overrides (from path -> to path). */
export const pageEffects = {
  global: {
    enter: {
      mask: {
        angle: 90,
        type: "wipe",
        width: "100%",
      },
      opacity: 1,
      rotate: 0,
      rotate3d: false,
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      transition: {
        damping: 30,
        delay: 0,
        duration: 0.45,
        ease: [0.25, 0.1, 0.25, 1],
        mass: 1,
        stiffness: 400,
        type: "tween",
      },
      x: "0%",
      y: "0%",
    },
  },
  routes: {},
};

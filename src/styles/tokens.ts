// Design tokens (colour styles) from the published site, light and dark.
// Each colour style is named after its name in the design where the site publishes it,
// else after its light value (--token-0b263c: #0b263c).
// Components find colour styles by the --token- prefix, so it stays.
// Rendered by <SiteStyles siteCSS={designTokens} /> in src/app/layout.tsx.

export const designTokens: string[] = [
  `body{
  --token-0b263c:#0b263c;
  --token-1265c8:#1265c8;
  --token-139aa7:#139aa7;
  --token-526779:#526779;
  --token-f2f7fb:#f2f7fb;
  --token-dce6ef:#dce6ef;
  --token-ffffff:#fff
}`,
];

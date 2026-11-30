/**
 * The investment options described on the public guide pages (`/invest` and `/invest/{slug}`)
 * and on the landing page. Shariah options follow the F26 product types, alternatives the
 * F25 asset types. The text lives under `invest.options.<slug>` in both message files.
 */
export type InvestGroup = "shariah" | "alternative";

export type InvestSlug =
  | "government-sukuk"
  | "corporate-sukuk"
  | "mudaraba-savings"
  | "mudaraba-term"
  | "mudaraba-dps"
  | "hajj-savings"
  | "cash-waqf"
  | "perpetual-bond"
  | "shariah-shares"
  | "gold"
  | "property"
  | "business"
  | "agriculture"
  | "private-loan"
  | "startup"
  | "collectibles";

export interface InvestOption {
  slug: InvestSlug;
  group: InvestGroup;
  /** The My money page where a signed-in person records this kind of holding. */
  track: string;
  /** A public tool page about this option, where one exists. */
  explore?: string;
}

export const INVEST_GROUPS: readonly InvestGroup[] = ["shariah", "alternative"];

export const INVEST_OPTIONS: readonly InvestOption[] = [
  { slug: "government-sukuk", group: "shariah", track: "/personal/sukuk" },
  { slug: "corporate-sukuk", group: "shariah", track: "/personal/sukuk" },
  { slug: "mudaraba-savings", group: "shariah", track: "/personal/sukuk" },
  { slug: "mudaraba-term", group: "shariah", track: "/personal/sukuk" },
  { slug: "mudaraba-dps", group: "shariah", track: "/personal/sukuk" },
  { slug: "hajj-savings", group: "shariah", track: "/personal/goals" },
  { slug: "cash-waqf", group: "shariah", track: "/personal/goals" },
  { slug: "perpetual-bond", group: "shariah", track: "/personal/portfolio" },
  { slug: "shariah-shares", group: "shariah", track: "/personal/portfolio", explore: "/shariah" },
  { slug: "gold", group: "alternative", track: "/personal/assets" },
  { slug: "property", group: "alternative", track: "/personal/assets" },
  { slug: "business", group: "alternative", track: "/personal/assets" },
  { slug: "agriculture", group: "alternative", track: "/personal/assets" },
  { slug: "private-loan", group: "alternative", track: "/personal/assets" },
  { slug: "startup", group: "alternative", track: "/personal/assets" },
  { slug: "collectibles", group: "alternative", track: "/personal/assets" },
];

export function investOption(slug: string): InvestOption | undefined {
  return INVEST_OPTIONS.find((option) => option.slug === slug);
}

export function optionsIn(group: InvestGroup): InvestOption[] {
  return INVEST_OPTIONS.filter((option) => option.group === group);
}

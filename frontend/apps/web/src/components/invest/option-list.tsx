import {
  BadgeCheck,
  Briefcase,
  Building2,
  CalendarClock,
  Gem,
  HandCoins,
  HandHeart,
  House,
  Infinity as InfinityIcon,
  Landmark,
  type LucideIcon,
  Palette,
  PiggyBank,
  Plane,
  Repeat,
  Rocket,
  Sprout,
} from "lucide-react";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import type { InvestOption, InvestSlug } from "@/lib/invest";
import { cn } from "@/lib/utils";

export const OPTION_ICONS: Record<InvestSlug, LucideIcon> = {
  "government-sukuk": Landmark,
  "corporate-sukuk": Building2,
  "mudaraba-savings": PiggyBank,
  "mudaraba-term": CalendarClock,
  "mudaraba-dps": Repeat,
  "hajj-savings": Plane,
  "cash-waqf": HandHeart,
  "perpetual-bond": InfinityIcon,
  "shariah-shares": BadgeCheck,
  gold: Gem,
  property: House,
  business: Briefcase,
  agriculture: Sprout,
  "private-loan": HandCoins,
  startup: Rocket,
  collectibles: Palette,
};

export function OptionIcon({ slug, className }: { slug: InvestSlug; className?: string }) {
  const Icon = OPTION_ICONS[slug];
  return (
    <span className={cn("flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary", className)}>
      <Icon className="size-5" aria-hidden="true" />
    </span>
  );
}

/** A list of options, each a link to its guide page with an icon, name and (unless `compact`) one line. */
export function OptionList({
  options,
  current,
  compact = false,
}: {
  options: InvestOption[];
  current?: InvestSlug;
  compact?: boolean;
}) {
  const t = useTranslations("invest.options");
  return (
    <ul className="flex flex-col gap-1">
      {options.map(({ slug }) => (
        <li key={slug}>
          <Link
            href={`/invest/${slug}`}
            aria-current={slug === current ? "page" : undefined}
            className="group flex items-center gap-3 rounded-xl p-3 transition-colors hover:bg-accent/60 focus-visible:outline-2 focus-visible:outline-primary aria-[current=page]:bg-primary/5"
          >
            <OptionIcon slug={slug} className={cn(compact && "size-8 rounded-lg")} />
            <span className="flex flex-col gap-0.5">
              <span className="font-medium text-mono group-hover:text-primary">{t(`${slug}.title`)}</span>
              {!compact && <span className="text-sm text-secondary-foreground">{t(`${slug}.summary`)}</span>}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

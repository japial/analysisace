import type { Locale } from "@analysisace/i18n";
import { ArrowRight, Check, Info } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { ReactNode } from "react";

import { OptionIcon, OptionList } from "@/components/invest/option-list";
import { MarketShell } from "@/components/market/shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardHeading } from "@/components/ui/card";
import { Link } from "@/i18n/navigation";
import { investOption, optionsIn } from "@/lib/invest";
import { getCurrentUser } from "@/lib/session";

interface Props {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const option = investOption(slug);
  if (!option) return {};
  const t = await getTranslations({ locale: locale as Locale, namespace: "invest.options" });
  return { title: t(`${option.slug}.title`), description: t(`${option.slug}.summary`) };
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-2">
      <h2 className="text-base font-semibold text-mono">{title}</h2>
      {children}
    </section>
  );
}

function Note({ children }: { children: ReactNode }) {
  return (
    <p className="flex gap-2 text-xs text-muted-foreground">
      <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
      {children}
    </p>
  );
}

/** One investment option (F25, F26): what it is, how the return works, what to check, Zakat. */
export default async function InvestOptionPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale as Locale);
  const option = investOption(slug);
  if (!option) notFound();

  const t = await getTranslations("invest");
  const user = await getCurrentUser();
  const key = `options.${option.slug}` as const;
  const groupTitle = t(`groups.${option.group}.title`);

  return (
    <MarketShell
      title={t(`${key}.title`)}
      description={t(`${key}.summary`)}
      trail={[
        { label: t("metaTitle"), href: "/invest" },
        { label: groupTitle, href: `/invest#${option.group}` },
      ]}
    >
      <div className="grid items-start gap-5 lg:grid-cols-[1fr_340px] lg:gap-7.5">
        <Card>
          <CardContent className="flex flex-col gap-7 p-5 sm:p-7">
            <OptionIcon slug={option.slug} className="size-12" />

            <Section title={t("labels.about")}>
              <p className="text-secondary-foreground">{t(`${key}.about`)}</p>
            </Section>

            <Section title={t("labels.how")}>
              <p className="text-secondary-foreground">{t(`${key}.how`)}</p>
            </Section>

            <Section title={t("labels.shariah")}>
              <p className="text-secondary-foreground">{t(`${key}.shariah`)}</p>
              <Note>{t("shariahNote")}</Note>
            </Section>

            <Section title={t("labels.checks")}>
              <ul className="flex flex-col gap-2">
                {(["a", "b", "c"] as const).map((item) => (
                  <li key={item} className="flex gap-2 text-secondary-foreground">
                    <Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
                    {t(`${key}.checks.${item}`)}
                  </li>
                ))}
              </ul>
            </Section>

            <Section title={t("labels.zakat")}>
              <p className="text-secondary-foreground">{t(`${key}.zakat`)}</p>
              <Note>{t("zakatNote")}</Note>
            </Section>

            <section className="flex flex-col gap-3 rounded-xl border border-dashed border-primary/40 bg-primary/5 p-5">
              <h2 className="text-base font-semibold text-mono">{t("labels.track")}</h2>
              <p className="text-sm text-secondary-foreground">{t(`${key}.track`)}</p>
              <div className="flex flex-wrap gap-2.5">
                <Button asChild>
                  <Link href={user ? option.track : "/signup"}>
                    {user ? t("ctaTrack") : t("ctaSignUp")}
                    <ArrowRight className="rtl:rotate-180" />
                  </Link>
                </Button>
                {option.explore && (
                  <Button variant="outline" asChild>
                    <Link href={option.explore}>{t("exploreShares")}</Link>
                  </Button>
                )}
              </div>
            </section>
          </CardContent>
        </Card>

        <Card className="lg:sticky lg:top-[calc(var(--header-height)+1.25rem)]">
          <CardHeader className="py-4">
            <CardHeading>
              <h2 className="text-base leading-none font-semibold tracking-tight text-mono">{groupTitle}</h2>
            </CardHeading>
          </CardHeader>
          <CardContent className="p-2">
            <nav aria-label={groupTitle}>
              <OptionList options={optionsIn(option.group)} current={option.slug} compact />
            </nav>
            <Link href="/invest" className="mt-1 flex items-center gap-1.5 p-3 text-sm font-medium text-primary hover:underline">
              {t("back")}
              <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </CardContent>
        </Card>
      </div>
    </MarketShell>
  );
}

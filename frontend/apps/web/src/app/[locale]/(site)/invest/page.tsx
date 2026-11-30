import type { Locale } from "@analysisace/i18n";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { OptionList } from "@/components/invest/option-list";
import { MarketShell } from "@/components/market/shell";
import { Card, CardContent, CardDescription, CardHeader, CardHeading } from "@/components/ui/card";
import { INVEST_GROUPS, optionsIn } from "@/lib/invest";

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: locale as Locale, namespace: "invest" });
  return { title: t("metaTitle"), description: t("intro") };
}

/** Public guide to the Shariah (F26) and alternative (F25) investment options. Descriptions only. */
export default async function InvestPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations("invest");

  return (
    <MarketShell title={t("title")} description={t("intro")}>
      <div className="grid gap-5 lg:grid-cols-2 lg:gap-7.5">
        {INVEST_GROUPS.map((group) => (
          <Card key={group} id={group} className="scroll-mt-24">
            <CardHeader className="py-4">
              <CardHeading>
                <h2 className="text-base leading-none font-semibold tracking-tight text-mono">
                  {t(`groups.${group}.title`)}
                </h2>
                <CardDescription>{t(`groups.${group}.lead`)}</CardDescription>
              </CardHeading>
            </CardHeader>
            <CardContent className="p-2">
              <OptionList options={optionsIn(group)} />
            </CardContent>
          </Card>
        ))}
      </div>
    </MarketShell>
  );
}

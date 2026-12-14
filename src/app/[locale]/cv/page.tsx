import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CvPage } from "@/components/cv-page";
import { isLocale } from "@/content/portfolio";
import { cvMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return cvMetadata(isLocale(locale) ? locale : "en");
}

export default async function CvRoute({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <CvPage locale={locale} />;
}

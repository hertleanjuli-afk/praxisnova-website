import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { INDUSTRIES, findIndustry } from '@/config/industries';
import IndustryStub from './IndustryStub';

export function generateStaticParams() {
  return INDUSTRIES.map((industry) => ({ slug: industry.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const industry = findIndustry(params.slug);
  if (!industry) return {};
  return {
    title: `Branchen-Seite ${params.slug}, folgt, PraxisNova AI`,
    description: 'Ausfuehrliche Branchen-Seite wird derzeit dokumentiert. Fuer konkrete Gespraeche: Potenzial-Check, 10 Minuten, kostenlos.',
    robots: { index: false, follow: true },
  };
}

export default function IndustryStubPage({ params }: { params: { slug: string } }) {
  const industry = findIndustry(params.slug);
  if (!industry) notFound();
  return <IndustryStub i18nKey={industry.i18nKey} slug={industry.slug} />;
}

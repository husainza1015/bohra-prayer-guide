import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { nights, getNightBySlug } from "@/data/nights";
import { Header } from "@/components/header";
import { StepNavigator } from "@/components/step-navigator";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return nights.map((night) => ({ slug: night.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const night = getNightBySlug(slug);
  if (!night) return {};

  return {
    title: `${night.title} — ${night.subtitle}`,
    description: `Step-by-step guide for ${night.title} (${night.subtitle}) — ${night.steps.length} steps with audio guidance.`,
    openGraph: {
      title: `${night.title} — ${night.subtitle}`,
      description: `Step-by-step guide for ${night.title} with audio duas and namaaz guidance.`,
    },
  };
}

export default async function NightPage({ params }: PageProps) {
  const { slug } = await params;
  const night = getNightBySlug(slug);

  if (!night) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: `${night.title} — ${night.subtitle}`,
    description: `Step-by-step guide for ${night.title} aamals`,
    step: night.steps.map((step, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: step.title,
      text: step.instruction,
    })),
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header title={night.title} subtitle={night.subtitle} />
      <StepNavigator steps={night.steps} nightSlug={night.slug} />
    </div>
  );
}

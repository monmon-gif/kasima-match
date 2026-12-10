import { notFound } from 'next/navigation';
import { CompetitionRankings, cupCompetitions } from '../CompetitionRankings';

type PageProps = { params: Promise<{ competition: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return cupCompetitions.map(({ slug }) => ({ competition: slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { competition } = await params;
  const cup = cupCompetitions.find(({ slug }) => slug === competition);
  if (!cup) notFound();

  return { title: `${cup.label}の選手ランキング` };
}

export default async function CupRankingsPage({ params }: PageProps) {
  const { competition } = await params;
  const cup = cupCompetitions.find(({ slug }) => slug === competition);
  if (!cup) notFound();

  return <CompetitionRankings competition={cup} />;
}

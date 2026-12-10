import { CompetitionRankings, leagueCompetition } from './CompetitionRankings';

export const metadata = { title: '選手ランキング' };

export default function RankingsPage() {
  return <CompetitionRankings competition={leagueCompetition} />;
}

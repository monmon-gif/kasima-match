import Link from 'next/link';
import { RankingTable } from '@/components/RankingTable';
import { routePaths } from '@/constants/routes';
import { getJ1LeagueMatches, getMatchesBySeason } from '@/services/matchService';
import { getActivePlayers } from '@/services/playerService';
import { calculatePlayerStats } from '@/utils/calculatePlayerStats';
import styles from './competitionRankings.module.css';

export const cupCompetitions = [
  { slug: 'acl', label: 'ACL', name: 'AFCチャンピオンズリーグElite' },
  { slug: 'emperor-cup', label: '天皇杯', name: '天皇杯' },
  { slug: 'levain-cup', label: 'ルヴァンカップ', name: 'ルヴァンカップ' },
] as const;

export const leagueCompetition = { slug: 'league', label: 'リーグ戦', name: '明治安田J1リーグ' } as const;
const competitions = [leagueCompetition, ...cupCompetitions];
const season = 2026;

export function CompetitionRankings({
  competition: selected,
}: {
  competition: (typeof competitions)[number];
}) {
  const matches = selected.slug === 'league'
    ? getJ1LeagueMatches(season)
    : getMatchesBySeason(season).filter((match) => match.competition.includes(selected.name));
  const finishedMatches = matches.filter((match) => match.status === 'FINISHED');
  const rows = getActivePlayers().map((player) => ({
    player,
    stats: calculatePlayerStats(finishedMatches, player.playerId),
  }));

  return (
    <>
      <div className="page-head">
        <p className="eyebrow">PLAYER RANKING</p>
        <h1>選手ランキング</h1>
        <p>{selected.name}の個人成績（終了済み {finishedMatches.length} 試合）</p>
      </div>
      <nav className={styles.competitions} aria-label="大会別の個人成績">
        {competitions.map(({ slug, label }) => (
          <Link
            key={slug}
            href={slug === 'league' ? routePaths.rankings : `${routePaths.rankings}/${slug}`}
            aria-current={slug === selected.slug ? 'page' : undefined}
          >
            {label}
          </Link>
        ))}
      </nav>
      {finishedMatches.length > 0 ? (
        <RankingTable rows={rows} />
      ) : (
        <p className="empty">この大会の終了済み試合はまだ登録されていません。</p>
      )}
    </>
  );
}

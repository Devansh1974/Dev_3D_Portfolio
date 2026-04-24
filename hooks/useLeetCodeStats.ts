'use client';
import useSWR from 'swr';

interface LeetCodeStats {
  username: string;
  totalSolved: number;
  totalQuestions: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  acceptanceRate: number;
  ranking: number;
  contributionPoints: number;
  reputation: number;
  loading: boolean;
  error: boolean;
}

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export function useLeetCodeStats(username: string): LeetCodeStats {
  const { data, error } = useSWR(
    `/api/leetcode?username=${username}`,
    fetcher,
    { revalidateOnFocus: false, revalidateOnReconnect: false }
  );

  const loading = !data && !error;

  return {
    username,
    totalSolved: data?.totalSolved || 0,
    totalQuestions: data?.totalQuestions || 3000,
    easySolved: data?.easySolved || 0,
    mediumSolved: data?.mediumSolved || 0,
    hardSolved: data?.hardSolved || 0,
    acceptanceRate: data?.acceptanceRate || 0,
    ranking: data?.ranking || 0,
    contributionPoints: data?.contributionPoints || 0,
    reputation: data?.reputation || 0,
    loading,
    error: !!error,
  };
}

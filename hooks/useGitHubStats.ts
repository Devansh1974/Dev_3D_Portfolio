'use client';
import useSWR from 'swr';

interface GitHubUser {
  login: string;
  avatar_url: string;
  name: string;
  bio: string;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
}

interface GitHubRepo {
  id: number;
  name: string;
  description: string;
  language: string;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  topics: string[];
}

interface GitHubStats {
  user: GitHubUser | null;
  repos: GitHubRepo[];
  totalStars: number;
  totalForks: number;
  languages: Record<string, number>;
  loading: boolean;
  error: boolean;
}

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export function useGitHubStats(username: string): GitHubStats {
  const { data: user, error: userError } = useSWR<GitHubUser>(
    `/api/github?type=user&username=${username}`,
    fetcher,
    { revalidateOnFocus: false, revalidateOnReconnect: false }
  );

  const { data: repos, error: reposError } = useSWR<GitHubRepo[]>(
    `/api/github?type=repos&username=${username}`,
    fetcher,
    { revalidateOnFocus: false, revalidateOnReconnect: false }
  );

  const loading = !user && !userError;
  const error = !!(userError || reposError);

  const totalStars = repos?.reduce((sum, r) => sum + r.stargazers_count, 0) || 0;
  const totalForks = repos?.reduce((sum, r) => sum + r.forks_count, 0) || 0;

  // Count language frequencies
  const languages: Record<string, number> = {};
  repos?.forEach((repo) => {
    if (repo.language) {
      languages[repo.language] = (languages[repo.language] || 0) + 1;
    }
  });

  return {
    user: user || null,
    repos: (repos || []).sort((a, b) => b.stargazers_count - a.stargazers_count).slice(0, 6),
    totalStars,
    totalForks,
    languages,
    loading,
    error,
  };
}

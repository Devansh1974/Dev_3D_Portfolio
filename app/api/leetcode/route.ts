import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const username = searchParams.get('username') || 'devansh1974';

  try {
    const res = await fetch(`https://leetcode-stats-api.herokuapp.com/${username}`, {
      next: { revalidate: 3600 },
    });

    if (!res.ok) throw new Error('LeetCode API error');
    const data = await res.json();

    return NextResponse.json({
      totalSolved: data.totalSolved || 0,
      totalQuestions: data.totalQuestions || 3000,
      easySolved: data.easySolved || 0,
      mediumSolved: data.mediumSolved || 0,
      hardSolved: data.hardSolved || 0,
      acceptanceRate: data.acceptanceRate || 0,
      ranking: data.ranking || 0,
      contributionPoints: data.contributionPoints || 0,
      reputation: data.reputation || 0,
    });
  } catch (error) {
    console.error('LeetCode API error:', error);
    // Return mock data as fallback
    return NextResponse.json({
      totalSolved: 250,
      totalQuestions: 3000,
      easySolved: 120,
      mediumSolved: 110,
      hardSolved: 20,
      acceptanceRate: 62.5,
      ranking: 150000,
      contributionPoints: 500,
      reputation: 0,
    });
  }
}

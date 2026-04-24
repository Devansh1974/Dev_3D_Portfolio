import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const type = searchParams.get('type');
  const username = searchParams.get('username') || 'Devansh1974';

  try {
    if (type === 'user') {
      const res = await fetch(`https://api.github.com/users/${username}`, {
        headers: {
          Accept: 'application/vnd.github.v3+json',
          ...(process.env.GITHUB_TOKEN && {
            Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
          }),
        },
        next: { revalidate: 3600 },
      });
      if (!res.ok) throw new Error('GitHub API error');
      const data = await res.json();
      return NextResponse.json(data);
    }

    if (type === 'repos') {
      const res = await fetch(
        `https://api.github.com/users/${username}/repos?per_page=100&sort=updated`,
        {
          headers: {
            Accept: 'application/vnd.github.v3+json',
            ...(process.env.GITHUB_TOKEN && {
              Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
            }),
          },
          next: { revalidate: 3600 },
        }
      );
      if (!res.ok) throw new Error('GitHub repos API error');
      const data = await res.json();
      return NextResponse.json(data);
    }

    return NextResponse.json({ error: 'Invalid type parameter' }, { status: 400 });
  } catch (error) {
    console.error('GitHub API error:', error);
    return NextResponse.json(
      {
        login: username,
        name: 'Devansh Singh',
        avatar_url: '',
        bio: 'Full Stack Developer',
        public_repos: 20,
        followers: 50,
        following: 30,
        html_url: `https://github.com/${username}`,
      },
      { status: 200 }
    );
  }
}

import { NextResponse } from "next/server";

function getGithubToken() {
  const value = process.env.GITHUB_TOKEN?.trim();
  if (!value) return undefined;

  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    return value.slice(1, -1).trim();
  }

  return value;
}

export async function GET() {
  const query = `
    query {
      user(login: "prodot-com") {
        contributionsCollection {
          contributionCalendar {
            weeks {
              contributionDays {
                date
                contributionCount
              }
            }
          }
        }
      }
    }
  `;

  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${getGithubToken()}`,
      "Content-Type": "application/json",
      "User-Agent": "probalghoshdev",
    },
    body: JSON.stringify({ query }),
  });

  const json = await res.json();

  if (!json.data) {
    return NextResponse.json(
      { error: "Failed to fetch GitHub data", details: json },
      { status: 500 }
    );
  }

  const days =
    json.data.user.contributionsCollection.contributionCalendar.weeks.flatMap(
      (week: any) =>
        week.contributionDays.map((d: any) => ({
          date: d.date,
          count: d.contributionCount,
        }))
    );

  return NextResponse.json(days);
}

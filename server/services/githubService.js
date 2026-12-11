
const GITHUB_GRAPHQL_URL = "https://api.github.com/graphql";

const getGitHubContributions = async () => {
  const username = process.env.GITHUB_USERNAME;
  const token = process.env.GITHUB_TOKEN;

  if (!username || !token) {
    throw new Error("GitHub credentials are missing in server/.env");
  }

  const query = `
    query ($username: String!) {
      user(login: $username) {
        contributionsCollection {
          totalCommitContributions
          totalIssueContributions
          totalPullRequestContributions
          totalPullRequestReviewContributions

          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
                contributionLevel
                color
                weekday
              }
            }
          }
        }
      }
    }
  `;

  const response = await fetch(GITHUB_GRAPHQL_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query,
      variables: { username },
    }),
  });

  const result = await response.json();

  if (!response.ok || result.errors) {
    throw new Error(
      result.errors?.[0]?.message || "GitHub API request failed"
    );
  }

  if (!result.data?.user) {
    throw new Error("GitHub user not found");
  }

  const contributions = result.data.user.contributionsCollection;

  return {
    username,

    totalContributions:
      contributions.contributionCalendar.totalContributions,

    stats: {
      commits: contributions.totalCommitContributions,
      pullRequests: contributions.totalPullRequestContributions,
      issues: contributions.totalIssueContributions,
      codeReviews: contributions.totalPullRequestReviewContributions,
    },

    weeks: contributions.contributionCalendar.weeks,
  };
};

module.exports = getGitHubContributions;
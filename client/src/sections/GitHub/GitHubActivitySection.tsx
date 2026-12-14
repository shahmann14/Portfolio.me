
// import { useCallback, useEffect, useState } from "react";
// import { motion, useReducedMotion } from "motion/react";
// import { Github } from "lucide-brands";
// import { ExternalLink, RefreshCw } from "lucide-react";

// interface ContributionDay {
//     date: string;
//     contributionCount: number;
//     contributionLevel: string;
//     color: string;
//     weekday: number;
// }

// interface ContributionWeek {
//     contributionDays: ContributionDay[];
// }

// interface GitHubData {
//     username: string;
//     totalContributions: number;
//     weeks: ContributionWeek[];
// }

// interface GitHubApiResponse {
//     success: boolean;
//     data?: GitHubData;
//     message?: string;
// }

// const API_URL = import.meta.env.VITE_API_URL;

// const weekdays = ["", "Mon", "", "Wed", "", "Fri", ""];

// export default function GitHubActivitySection() {
//     const shouldReduceMotion = useReducedMotion();

//     const [data, setData] = useState<GitHubData | null>(null);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState("");


//     const fetchContributions = useCallback(async () => {
//         try {
//             setLoading(true);
//             setError("");

//             const response = await fetch(
//                 `${API_URL}/api/github/contributions`,
//                 {
//                     method: "GET",
//                     cache: "no-store",
//                 }
//             );

//             const result: GitHubApiResponse = await response.json();

//             if (!response.ok || !result.success || !result.data) {
//                 throw new Error(
//                     result.message || "Unable to load GitHub activity."
//                 );
//             }

//             setData(result.data);
//         } catch (err) {
//             setError(
//                 err instanceof Error
//                     ? err.message
//                     : "Something went wrong."
//             );
//         } finally {
//             setLoading(false);
//         }
//     }, []);

//     useEffect(() => {
//         fetchContributions();

//         const interval = window.setInterval(() => {
//             fetchContributions();
//         }, 5 * 60 * 1000);

//         return () => window.clearInterval(interval);
//     }, [fetchContributions]);

//     return (
//         <section
//             id="github"
//             className="glass-background scroll-mt-24 border-t px-6 py-24"
//         >
//             <div className="mx-auto max-w-7xl">

//                 {/* Section Heading */}
//                 <motion.div
//                     initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     viewport={{ once: true }}
//                     transition={{ duration: 0.6 }}
//                     className="mb-14"
//                 >
//                     <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-blue-500">
//                         Open Source
//                     </p>

//                     <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
//                         GitHub Activity<span className="text-blue-500">.</span>
//                     </h2>

//                     <p className="mt-4 max-w-2xl leading-7 text-(--muted-foreground)">
//                         My coding journey, open-source contributions, and
//                         development activity throughout the year.
//                     </p>
//                 </motion.div>

//                 {/* Dashboard */}
//                 <div className="glass-panel rounded-2xl p-5 sm:p-8">

//                     {/* Dashboard Header */}
//                     <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
//                         <div className="flex items-center gap-3">
//                             <div className="rounded-xl bg-blue-500/10 p-3 text-blue-500">
//                                 <Github size={26} />
//                             </div>

//                             <div>
//                                 <h3 className="text-xl font-bold">
//                                     Contribution Graph
//                                 </h3>

//                                 <p className="text-sm text-(--muted-foreground)">
//                                     @{data?.username || "shahmann14"}
//                                 </p>
//                             </div>
//                         </div>

//                         <a
//                             href="https://github.com/shahmann14"
//                             target="_blank"
//                             rel="noopener noreferrer"
//                             className="inline-flex items-center gap-2 rounded-full border border-(--glass-border) px-4 py-2 text-sm font-medium transition-colors hover:bg-blue-500/10 hover:text-blue-500"
//                         >
//                             View GitHub
//                             <ExternalLink size={15} />
//                         </a>
//                     </div>

//                     {/* Loading */}
//                     {loading && !data ? (
//                         <div className="flex min-h-40 items-center justify-center gap-3 text-(--muted-foreground)">
//                             <RefreshCw className="animate-spin" size={20} />
//                             Loading contributions...
//                         </div>
//                     ) : error && !data ? (
//                         <div className="flex min-h-40 flex-col items-center justify-center gap-4 text-center">
//                             <p className="text-sm text-red-500">{error}</p>


//                             <button
//                                 type="button"
//                                 onClick={() => fetchContributions()}
//                                 disabled={loading}
//                                 className="inline-flex items-center gap-2 rounded-full border border-(--glass-border) px-4 py-2 text-sm font-medium transition-all hover:bg-blue-500/10 hover:text-blue-500 cursor-pointer disabled:opacity-50"
//                             >
//                                 <RefreshCw
//                                     size={15}
//                                     className={loading ? "animate-spin" : ""}
//                                 />

//                                 {loading ? "Refreshing..." : "Refresh"}
//                             </button>
//                         </div>
//                     ) : data ? (
//                         <>
//                             {/* Contribution Count */}
//                             <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
//                                 <div>
//                                     <p className="text-3xl font-bold tabular-nums">
//                                         {data.totalContributions.toLocaleString()}
//                                     </p>

//                                     <p className="mt-1 text-sm text-(--muted-foreground)">
//                                         Contributions in the last year
//                                     </p>
//                                 </div>

//                                 <button
//                                     onClick={fetchContributions}
//                                     disabled={loading}
//                                     className="inline-flex items-center gap-2 rounded-full border border-(--glass-border) px-4 py-2 text-sm font-medium transition-all hover:bg-blue-500/10 hover:text-blue-500 cursor-pointer disabled:opacity-50"
//                                 >
//                                     <RefreshCw
//                                         size={15}
//                                         className={loading ? "animate-spin" : ""}
//                                     />
//                                     Refresh
//                                 </button>
//                             </div>


//                             {/* Contribution Calendar */}
//                             <div className="overflow-x-auto pb-4">
//                                 <div className="w-max">
//                                     <div className="flex gap-2">

//                                         {/* Weekday Labels */}
//                                         <div
//                                             style={{
//                                                 display: "grid",
//                                                 gridTemplateRows: "16px repeat(7, 11px)",
//                                                 rowGap: "3px",
//                                                 width: "28px",
//                                                 flexShrink: 0,
//                                             }}
//                                         >
//                                             <span />

//                                             {weekdays.map((day, index) => (
//                                                 <span
//                                                     key={index}
//                                                     className="flex items-center text-[10px] text-(--muted-foreground)"
//                                                 >
//                                                     {day}
//                                                 </span>
//                                             ))}
//                                         </div>

//                                         {/* Contribution Weeks */}
//                                         <div className="flex gap-[3px]">
//                                             {data.weeks.map((week, weekIndex) => {
//                                                 const monthStart = week.contributionDays.find(
//                                                     (day) => day.date.endsWith("-01")
//                                                 );

//                                                 const monthLabel = monthStart
//                                                     ? new Date(
//                                                         `${monthStart.date}T00:00:00`
//                                                     ).toLocaleString("en-US", {
//                                                         month: "short",
//                                                     })
//                                                     : "";

//                                                 return (
//                                                     <div
//                                                         key={weekIndex}
//                                                         style={{
//                                                             display: "grid",
//                                                             gridTemplateColumns: "11px",
//                                                             gridTemplateRows: "16px repeat(7, 11px)",
//                                                             rowGap: "3px",
//                                                             flexShrink: 0,
//                                                         }}
//                                                     >
//                                                         {/* Month Header */}
//                                                         <span className="whitespace-nowrap text-[10px] text-(--muted-foreground)">
//                                                             {monthLabel}
//                                                         </span>

//                                                         {/* Daily Contribution Boxes */}
//                                                         {week.contributionDays.map((day) => (
//                                                             <div
//                                                                 key={day.date}
//                                                                 title={`${day.contributionCount} contributions on ${day.date}`}
//                                                                 aria-label={`${day.contributionCount} contributions on ${day.date}`}
//                                                                 style={{
//                                                                     gridColumn: "1",
//                                                                     gridRow: day.weekday + 2,
//                                                                     width: "11px",
//                                                                     height: "11px",
//                                                                     backgroundColor:
//                                                                         day.contributionCount > 0
//                                                                             ? day.color
//                                                                             : "var(--glass-border)",
//                                                                 }}
//                                                                 className="rounded-[3px] border border-black/5 transition-transform duration-150 hover:scale-125"
//                                                             />
//                                                         ))}
//                                                     </div>
//                                                 );
//                                             })}
//                                         </div>
//                                     </div>
//                                 </div>
//                             </div>

//                             {/* Contribution Legend */}
//                             <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-xs text-(--muted-foreground)">
//                                 <span>Each square represents one day.</span>

//                                 <div className="flex items-center gap-2">
//                                     <span>Less</span>

//                                     {[
//                                         "var(--glass-border)",
//                                         "#9be9a8",
//                                         "#40c463",
//                                         "#30a14e",
//                                         "#216e39",
//                                     ].map((color, index) => (
//                                         <span
//                                             key={index}
//                                             className="h: 11px w: 11px rounded-[3px]"
//                                             style={{ backgroundColor: color }}
//                                         />
//                                     ))}

//                                     <span>More</span>
//                                 </div>
//                             </div>

//                             {/* Footer */}
//                             <p className="mt-6 border-t border-(--glass-border) pt-5 text-xs text-(--muted-foreground)">
//                                 Contribution data is fetched from GitHub and refreshed
//                                 automatically every 5 minutes while this page is open.
//                             </p>
//                         </>
//                     ) : null}
//                 </div>
//             </div>
//         </section>
//     );
// }


import { useCallback, useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Github } from "lucide-brands";
import {
    ExternalLink,
    RefreshCw,
    GitCommitHorizontal,
    GitPullRequest,
    CircleDot,
    MessageSquare,
} from "lucide-react";

interface ContributionDay {
    date: string;
    contributionCount: number;
    contributionLevel: string;
    color: string;
    weekday: number;
}

interface ContributionWeek {
    contributionDays: ContributionDay[];
}

interface GitHubData {
    username: string;
    totalContributions: number;
    stats: {
        commits: number;
        pullRequests: number;
        issues: number;
        codeReviews: number;
    };
    weeks: ContributionWeek[];
}

interface GitHubApiResponse {
    success: boolean;
    data?: GitHubData;
    message?: string;
}

const API_URL = import.meta.env.VITE_API_URL;

const weekdays = ["", "Mon", "", "Wed", "", "Fri", ""];

export default function GitHubActivitySection() {
    const shouldReduceMotion = useReducedMotion();

    const [data, setData] = useState<GitHubData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchContributions = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const response = await fetch(
                `${API_URL}/api/github/contributions`,
                {
                    method: "GET",
                    cache: "no-store",
                }
            );

            const result: GitHubApiResponse = await response.json();

            if (!response.ok || !result.success || !result.data) {
                throw new Error(
                    result.message || "Unable to load GitHub activity."
                );
            }

            setData(result.data);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Something went wrong."
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchContributions();

        const interval = window.setInterval(() => {
            fetchContributions();
        }, 5 * 60 * 1000);

        return () => window.clearInterval(interval);
    }, [fetchContributions]);

    const statCards = data
        ? [
            {
                title: "Commits",
                value: data.stats.commits,
                icon: GitCommitHorizontal,
                color: "text-blue-500",
                background: "bg-blue-500/10",
            },
            {
                title: "Pull Requests",
                value: data.stats.pullRequests,
                icon: GitPullRequest,
                color: "text-purple-500",
                background: "bg-purple-500/10",
            },
            {
                title: "Issues",
                value: data.stats.issues,
                icon: CircleDot,
                color: "text-green-500",
                background: "bg-green-500/10",
            },
            {
                title: "Code Reviews",
                value: data.stats.codeReviews,
                icon: MessageSquare,
                color: "text-orange-500",
                background: "bg-orange-500/10",
            },
        ]
        : [];

    return (
        <section
            id="github"
            className="glass-background scroll-mt-24 border-t px-6 py-24"
        >
            <div className="mx-auto max-w-7xl">

                {/* Section Heading */}
                <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-14"
                >
                    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-blue-500">
                        Open Source
                    </p>

                    <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
                        GitHub Activity<span className="text-blue-500">.</span>
                    </h2>

                    <p className="mt-4 max-w-2xl leading-7 text-(--muted-foreground)">
                        My coding journey, open-source contributions, and
                        development activity throughout the year.
                    </p>
                </motion.div>

                {/* Dashboard */}
                <div className="glass-panel rounded-2xl p-5 sm:p-8">

                    {/* Dashboard Header */}
                    <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                            <div className="rounded-xl bg-blue-500/10 p-3 text-blue-500">
                                <Github size={26} />
                            </div>

                            <div>
                                <h3 className="text-xl font-bold">
                                    Contribution Graph
                                </h3>

                                <p className="text-sm text-(--muted-foreground)">
                                    @{data?.username || "shahmann14"}
                                </p>
                            </div>
                        </div>

                        <a
                            href="https://github.com/shahmann14"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-(--glass-border) px-4 py-2 text-sm font-medium transition-colors hover:bg-blue-500/10 hover:text-blue-500"
                        >
                            View GitHub
                            <ExternalLink size={15} />
                        </a>
                    </div>

                    {/* Loading */}
                    {loading && !data ? (
                        <div className="flex min-h-40 items-center justify-center gap-3 text-(--muted-foreground)">
                            <RefreshCw className="animate-spin" size={20} />
                            Loading contributions...
                        </div>
                    ) : error && !data ? (
                        <div className="flex min-h-40 flex-col items-center justify-center gap-4 text-center">
                            <p className="text-sm text-red-500">{error}</p>

                            <button
                                type="button"
                                onClick={() => fetchContributions()}
                                disabled={loading}
                                className="inline-flex items-center gap-2 rounded-full border border-(--glass-border) px-4 py-2 text-sm font-medium transition-all hover:bg-blue-500/10 hover:text-blue-500 cursor-pointer disabled:opacity-50"
                            >
                                <RefreshCw
                                    size={15}
                                    className={loading ? "animate-spin" : ""}
                                />
                                {loading ? "Refreshing..." : "Refresh"}
                            </button>
                        </div>
                    ) : data ? (
                        <>
                            {/* Contribution Count and Refresh */}
                            <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
                                <div>
                                    <p className="text-3xl font-bold tabular-nums">
                                        {data.totalContributions.toLocaleString()}
                                    </p>

                                    <p className="mt-1 text-sm text-(--muted-foreground)">
                                        Contributions in the last year
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => fetchContributions()}
                                    disabled={loading}
                                    className="inline-flex items-center gap-2 rounded-full border border-(--glass-border) px-4 py-2 text-sm font-medium transition-all hover:bg-blue-500/10 hover:text-blue-500 cursor-pointer disabled:opacity-50"
                                >
                                    <RefreshCw
                                        size={15}
                                        className={loading ? "animate-spin" : ""}
                                    />
                                    {loading ? "Refreshing..." : "Refresh"}
                                </button>
                            </div>

                            {/* GitHub Statistics */}
                            <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                                {statCards.map((stat, index) => {
                                    const Icon = stat.icon;

                                    return (
                                        <motion.div
                                            key={stat.title}
                                            initial={
                                                shouldReduceMotion
                                                    ? false
                                                    : { opacity: 0, y: 20 }
                                            }
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{
                                                duration: 0.4,
                                                delay: index * 0.1,
                                            }}
                                            className="glass-panel rounded-xl border border-(--glass-border) p-5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40"
                                        >
                                            <div className="mb-4 flex items-center justify-between">
                                                <div className={`rounded-xl p-3 ${stat.background} ${stat.color}`}>
                                                    <Icon size={22} />
                                                </div>
                                            </div>

                                            <p className="text-3xl font-bold tabular-nums">
                                                {stat.value.toLocaleString()}
                                            </p>

                                            <p className="mt-1 text-sm text-(--muted-foreground)">
                                                {stat.title}
                                            </p>
                                        </motion.div>
                                    );
                                })}
                            </div>

                            {/* Contribution Calendar */}
                            <div className="overflow-x-auto pb-4">
                                <div className="w-max">
                                    <div className="flex gap-2">

                                        {/* Weekday Labels */}
                                        <div
                                            style={{
                                                display: "grid",
                                                gridTemplateRows: "16px repeat(7, 11px)",
                                                rowGap: "3px",
                                                width: "28px",
                                                flexShrink: 0,
                                            }}
                                        >
                                            <span />

                                            {weekdays.map((day, index) => (
                                                <span
                                                    key={index}
                                                    className="flex items-center text-[10px] text-(--muted-foreground)"
                                                >
                                                    {day}
                                                </span>
                                            ))}
                                        </div>

                                        {/* Contribution Weeks */}
                                        <div className="flex gap-[3px]">
                                            {data.weeks.map((week, weekIndex) => {
                                                const monthStart = week.contributionDays.find(
                                                    (day) => day.date.endsWith("-01")
                                                );

                                                const monthLabel = monthStart
                                                    ? new Date(
                                                        `${monthStart.date}T00:00:00`
                                                    ).toLocaleString("en-US", {
                                                        month: "short",
                                                    })
                                                    : "";

                                                return (
                                                    <div
                                                        key={weekIndex}
                                                        style={{
                                                            display: "grid",
                                                            gridTemplateColumns: "11px",
                                                            gridTemplateRows: "16px repeat(7, 11px)",
                                                            rowGap: "3px",
                                                            flexShrink: 0,
                                                        }}
                                                    >
                                                        {/* Month Header */}
                                                        <span className="whitespace-nowrap text-[10px] text-(--muted-foreground)">
                                                            {monthLabel}
                                                        </span>

                                                        {/* Daily Contribution Boxes */}
                                                        {week.contributionDays.map((day) => (
                                                            <div
                                                                key={day.date}
                                                                title={`${day.contributionCount} contributions on ${day.date}`}
                                                                aria-label={`${day.contributionCount} contributions on ${day.date}`}
                                                                style={{
                                                                    gridColumn: "1",
                                                                    gridRow: day.weekday + 2,
                                                                    width: "11px",
                                                                    height: "11px",
                                                                    backgroundColor:
                                                                        day.contributionCount > 0
                                                                            ? day.color
                                                                            : "var(--glass-border)",
                                                                }}
                                                                className="rounded-[3px] border border-black/5 transition-transform duration-150 hover:scale-125"
                                                            />
                                                        ))}
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Contribution Legend */}
                            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-xs text-(--muted-foreground)">
                                <span>Each square represents one day.</span>

                                <div className="flex items-center gap-2">
                                    <span>Less</span>

                                    {[
                                        "var(--glass-border)",
                                        "#9be9a8",
                                        "#40c463",
                                        "#30a14e",
                                        "#216e39",
                                    ].map((color, index) => (
                                        <span
                                            key={index}
                                            className="h-[11px] w-[11px] rounded-[3px]"
                                            style={{ backgroundColor: color }}
                                        />
                                    ))}

                                    <span>More</span>
                                </div>
                            </div>

                            {/* Footer */}
                            <p className="mt-6 border-t border-(--glass-border) pt-5 text-xs text-(--muted-foreground)">
                                Contribution data is fetched from GitHub and refreshed
                                automatically every 5 minutes while this page is open.
                            </p>
                        </>
                    ) : null}
                </div>
            </div>
        </section>
    );
}
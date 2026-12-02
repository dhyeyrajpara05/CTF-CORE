import { Link } from "react-router-dom";
import { AgentNotice } from "../components/AgentNotice";
import { BigTimer, Footer } from "../components/chrome";
import { SiteHeader } from "../components/SiteHeader";
import { CountUp } from "../components/ui";
import { scoreboard, visibleChallenges, clockName } from "../data/scoring";
import { useDB, useNow, useUser } from "../data/store";

export default function Landing() {
  const db = useDB();
  const user = useUser();
  const now = useNow(5000);
  const rows = scoreboard(db, { until: db.settings.freezeAt ? new Date(db.settings.freezeAt) : undefined }).slice(0, 3);
  const live = visibleChallenges(db, now).length;

  return (
    <div className="flex min-h-screen flex-col">
      <AgentNotice />
      <section className="relative overflow-hidden bg-deep text-white">
        <SiteHeader dark />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-5 pb-20 pt-14 sm:px-8 md:grid-cols-[1.15fr_.85fr] md:pt-20">
          <div>
            <h1 className="max-w-xl text-[40px] font-bold leading-[1.08] sm:text-[54px]">
              {db.settings.tagline}
            </h1>
            <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-aqua/90">
              {db.settings.eventName} is a {db.settings.durationMinutes ? clockName(db.settings.durationMinutes).replace(" clock", "") : "team"} capture-the-flag competition. Customize this landing page for your event theme.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {user ? (
                <Link to={user.role === "admin" ? "/admin" : "/play"} className="btn btn-brass">{user.role === "admin" ? "Open admin dashboard" : "Go to challenges"}</Link>
              ) : (
                <Link to="/login" className="btn btn-brass">Log in</Link>
              )}
              <Link to="/scoreboard" className="btn btn-ghost-light">Scoreboard</Link>
              <Link to="/live" className="btn btn-ghost-light">Live display</Link>
            </div>
            <div className="mt-10"><BigTimer /></div>
          </div>

          <div className="self-end">
            <div className="rounded-3xl border border-white/15 bg-white/[.06] p-5">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="font-display text-[15px] font-semibold text-white">Top teams</h2>
                <span className="text-[12px] text-aqua/80">{live} challenge{live === 1 ? "" : "s"} live</span>
              </div>
              {db.settings.scoreboardVisible && rows.some((r) => r.score > 0) ? (
                <ol className="space-y-2">
                  {rows.map((r, i) => (
                    <li key={r.teamId} className="flex items-center gap-3 rounded-2xl bg-deep/60 px-4 py-3">
                      <span className={`grid h-8 w-8 place-items-center rounded-full font-display text-sm font-bold ${i === 0 ? "bg-brass text-deep" : "bg-white/10 text-aqua"}`}>{r.rank}</span>
                      <span className="flex-1 truncate font-medium">{r.teamName}</span>
                      <CountUp value={r.score} className="font-display font-semibold text-brass" />
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="text-[14px] text-aqua/80">Standings appear once the first flag lands.</p>
              )}
              <Link to="/scoreboard" className="mt-3 inline-block text-[13px] font-semibold text-aqua underline-offset-4 hover:underline">Full scoreboard</Link>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto w-full max-w-6xl flex-1 px-5 sm:px-8">
        <section className="grid gap-10 py-16 md:grid-cols-[.8fr_1.2fr]">
          <h2 className="text-[28px] font-bold leading-tight">How it works</h2>
          <ol className="grid gap-8 sm:grid-cols-3">
            {[
              ["Log in as yourself", "Each team member has their own login. Every flag you capture counts toward your team's total."],
              ["Solve challenges", "Organisers release challenges in waves or individually, with optional hints and attempt limits."],
              ["Beat the clock", "Highest score wins. Ties are broken by who reached the score earlier (millisecond precision)."],
            ].map(([t, d], i) => (
              <li key={t}>
                <span className="font-display text-[40px] font-bold leading-none text-kelp-300">{i + 1}</span>
                <h3 className="mt-3 text-[17px] font-semibold">{t}</h3>
                <p className="mt-2 text-[15px] text-deep/75">{d}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="grid gap-10 border-t border-fin-200/70 py-16 md:grid-cols-[.8fr_1.2fr]">
          <h2 className="text-[28px] font-bold leading-tight">Challenge categories</h2>
          <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {db.types.map((t) => (
              <li key={t.id} className="border-l-4 pl-4" style={{ borderColor: t.colour }}>
                <h3 className="font-sans text-[17px] font-semibold">{t.name}</h3>
                <p className="text-[15px] text-deep/70">{t.description}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
}

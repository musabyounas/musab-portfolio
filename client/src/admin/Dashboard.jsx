import { useEffect, useState } from 'react';
import { PageTitle } from './ui';
import { useAuth } from './AuthContext';

const Stat = ({ label, value, tone }) => (
  <div className="panel p-5">
    <p className="font-mono text-xs uppercase tracking-wider text-muted">{label}</p>
    <p className={`mt-2 font-display text-4xl font-bold ${tone || 'gradient-text'}`}>{value}</p>
  </div>
);

/** Fill days with no visits so the chart's x-axis is continuous (last 30 days, UTC like the server). */
function last30(daily) {
  const map = new Map(daily.map((d) => [d.date, d.views]));
  return Array.from({ length: 30 }, (_, i) => {
    const date = new Date(Date.now() - (29 - i) * 864e5).toISOString().slice(0, 10);
    return { date, views: map.get(date) || 0 };
  });
}

export default function Dashboard() {
  const { call } = useAuth();
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => { call('/analytics/summary').then(setData).catch((e) => setError(e.message)); }, [call]);

  if (error) return <p role="alert" className="text-hot">{error}</p>;
  if (!data) return <p className="font-mono text-sm text-muted" role="status">loading…</p>;

  const days = last30(data.viewsLast30Days);
  const max = Math.max(1, ...days.map((d) => d.views));
  const total30 = days.reduce((s, d) => s + d.views, 0);

  return (
    <>
      <PageTitle title="Dashboard" />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="Total views" value={data.totalViews} />
        <Stat label="Resume downloads" value={data.resumeDownloads} />
        <Stat label="Unread messages" value={data.unreadMessages} tone={data.unreadMessages ? 'text-hot' : 'text-ink'} />
        <Stat label="All messages" value={data.totalMessages} tone="text-ink" />
      </div>

      <section className="panel mt-6 p-5" aria-labelledby="views-h">
        <div className="flex items-baseline justify-between">
          <h2 id="views-h" className="font-display text-lg font-bold">Views, last 30 days</h2>
          <p className="font-mono text-xs text-muted">{total30} total · one count per browser session</p>
        </div>
        <div role="img" aria-label={`Bar chart of daily visits for the last 30 days. ${total30} visits in total, peak ${max} in one day.`} className="mt-4 flex h-40 items-end gap-1">
          {days.map((d) => (
            <div key={d.date} title={`${d.date}: ${d.views}`} className="flex-1 rounded-t bg-gradient-to-t from-a1 to-a2" style={{ height: `${Math.max(d.views ? 6 : 2, (d.views / max) * 100)}%`, opacity: d.views ? 1 : 0.25 }} />
          ))}
        </div>
        <div className="mt-2 flex justify-between font-mono text-[10px] text-muted"><span>{days[0].date}</span><span>{days[29].date}</span></div>
      </section>

      <section className="panel mt-6 p-5" aria-labelledby="top-h">
        <h2 id="top-h" className="font-display text-lg font-bold">Most viewed projects</h2>
        {data.topProjects.length === 0 ? (
          <p className="mt-3 text-sm text-muted">No project has been opened yet.</p>
        ) : (
          <ol className="mt-3 space-y-2">
            {data.topProjects.map((p, i) => (
              <li key={p._id} className="flex items-center justify-between gap-3 text-sm">
                <span className="truncate"><span className="mr-3 font-mono text-a1">{i + 1}</span>{p.title}</span>
                <span className="font-mono text-muted">{p.views} views</span>
              </li>
            ))}
          </ol>
        )}
      </section>
    </>
  );
}

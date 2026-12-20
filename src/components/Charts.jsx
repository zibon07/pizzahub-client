export const COLORS = {
    pending: "#f4b942",
    approved: "#3f6b3a",
    accepted: "#3f6b3a",
    rejected: "#c8321f",
    cancelled: "#9a8f87",
    inactive: "#9a8f87",
    customer: "#f4b942",
    vendor: "#3f6b3a",
    admin: "#a89684",
};

// { pending: 2, accepted: 1 } -> [{ label: "pending", value: 2, color: ... }, ...]
export const toChartData = (counts) =>
    Object.entries(counts).map(([label, value]) => ({ label, value, color: COLORS[label] ?? "#a89684" }));

export function BarChartCard({ title, data }) {
    const max = Math.max(...data.map((d) => d.value), 1);
    const empty = data.every((d) => d.value === 0);

    return (
        <section className="rounded-2xl border border-crust/10 bg-white p-5">
            <h2 className="font-display text-lg font-extrabold">{title}</h2>
            {empty ? (
                <p className="mt-4 text-sm text-crust/60">No data yet.</p>
            ) : (
                <ul className="mt-4 space-y-3">
                    {data.map((d) => (
                        <li key={d.label}>
                            <div className="mb-1 flex justify-between text-sm font-semibold">
                                <span className="capitalize">{d.label}</span>
                                <span>{d.value}</span>
                            </div>
                            <div className="h-3 overflow-hidden rounded-full bg-crust/10">
                                <div
                                    className="h-full rounded-full transition-all duration-700"
                                    style={{ width: `${(d.value / max) * 100}%`, backgroundColor: d.color }}
                                />
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}

export function DonutChartCard({ title, data }) {
    const total = data.reduce((s, d) => s + d.value, 0);

    // each slice: its share of the circle, and where it starts, as percentages
    const slices = data
        .filter((d) => d.value > 0)
        .map((d, i, list) => {
            const before = list.slice(0, i).reduce((s, x) => s + x.value, 0);
            return { ...d, pct: (d.value / total) * 100, start: (before / total) * 100 };
        });

    return (
        <section className="rounded-2xl border border-crust/10 bg-white p-5">
            <h2 className="font-display text-lg font-extrabold">{title}</h2>
            {total === 0 ? (
                <p className="mt-4 text-sm text-crust/60">No data yet.</p>
            ) : (
                <div className="mt-4 flex flex-col items-center gap-6 sm:flex-row">
                    <svg viewBox="0 0 42 42" className="h-40 w-40 shrink-0 text-crust" role="img" aria-label={title}>
                        <circle cx="21" cy="21" r="15.915" fill="none" stroke="currentColor" strokeOpacity="0.1" strokeWidth="6" />
                        {slices.map((s) => (
                            <circle
                                key={s.label}
                                cx="21"
                                cy="21"
                                r="15.915"
                                fill="none"
                                stroke={s.color}
                                strokeWidth="6"
                                strokeDasharray={`${s.pct} ${100 - s.pct}`}
                                strokeDashoffset={25 - s.start}
                            />
                        ))}
                        <text x="21" y="21" textAnchor="middle" dominantBaseline="central" fontSize="8" fontWeight="800" fill="currentColor">
                            {total}
                        </text>
                    </svg>

                    <ul className="space-y-2 text-sm">
                        {data.map((d) => (
                            <li key={d.label} className="flex items-center gap-2">
                                <span className="h-3 w-3 rounded-full" style={{ backgroundColor: d.color }} />
                                <span className="capitalize">{d.label}</span>
                                <span className="font-bold">{d.value}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </section>
    );
}
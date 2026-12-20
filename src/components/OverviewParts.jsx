const tones = {
    tomato: "bg-tomato/10 text-tomato",
    basil: "bg-basil/10 text-basil",
    cheese: "bg-cheese/30 text-crust",
    crust: "bg-crust/10 text-crust",
};

export function StatCard({ label, value, hint, tone = "crust" }) {
    return (
        <div className="rounded-2xl border border-crust/10 bg-white p-4 sm:p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-crust/60">{label}</p>
            <p className="mt-2 font-display text-3xl font-extrabold text-crust">{value}</p>
            {hint && <span className={`mt-3 inline-block rounded-full px-2 py-0.5 text-xs font-bold ${tones[tone]}`}>{hint}</span>}
        </div>
    );
}

export function OverviewSkeleton() {
    return (
        <div className="mt-6 space-y-4">
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} className="h-28 animate-pulse rounded-2xl bg-crust/10" />
                ))}
            </div>
            <div className="h-64 animate-pulse rounded-2xl bg-crust/10" />
        </div>
    );
}

export function OverviewError({ message }) {
    return <p className="mt-6 rounded-2xl border border-crust/10 bg-white p-8 text-center text-crust/70">{message}</p>;
}
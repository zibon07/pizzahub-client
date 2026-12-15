import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const reasons = [
    { icon: "🏪", title: "Truly local", text: "Every menu comes from a pizzeria in your own neighborhood." },
    { icon: "🔥", title: "Hot on arrival", text: "Short distances mean your pizza arrives the way it left the oven." },
    { icon: "✅", title: "Vetted menus", text: "Every item is reviewed by our team before it goes public." },
    { icon: "🧾", title: "Simple ordering", text: "Pick a date, add your address and you're done." },
];

export default function WhyChoose() {
    return (
        <section className="bg-cheese/20 py-16">
            <div className="mx-auto max-w-6xl px-4">
                <SectionHeading eyebrow="Why PizzaHub" title="Why Choose PizzaHub?" />
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {reasons.map((r, i) => (
                        <Reveal key={r.title} delay={i * 0.1}>
                            <div className="h-full rounded-2xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-tomato/10 text-2xl">{r.icon}</div>
                                <h3 className="mt-4 text-lg font-bold text-crust">{r.title}</h3>
                                <p className="mt-2 text-sm text-crust/70">{r.text}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
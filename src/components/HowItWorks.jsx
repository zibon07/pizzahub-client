import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const steps = [
    { title: "Pick your pizza", text: "Browse local menus and choose what you're craving." },
    { title: "Place your order", text: "Choose a delivery date, add your address and send it." },
    { title: "Enjoy it hot", text: "The pizzeria accepts, bakes and brings it to your door." },
];

export default function HowItWorks() {
    return (
        <section className="mx-auto max-w-6xl px-4 py-16">
            <SectionHeading eyebrow="Simple as 1-2-3" title="How PizzaHub Works" />
            <div className="relative grid gap-10 md:grid-cols-3">
                <div className="absolute left-[16%] right-[16%] top-8 hidden border-t-2 border-dashed border-tomato/40 md:block" />
                {steps.map((s, i) => (
                    <Reveal key={s.title} delay={i * 0.15}>
                        <div className="relative text-center">
                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-tomato font-display text-2xl font-extrabold text-cream shadow-lg ring-8 ring-cream">
                                {i + 1}
                            </div>
                            <h3 className="mt-5 text-lg font-bold text-crust">{s.title}</h3>
                            <p className="mx-auto mt-2 max-w-xs text-sm text-crust/70">{s.text}</p>
                        </div>
                    </Reveal>
                ))}
            </div>
        </section>
    );
}
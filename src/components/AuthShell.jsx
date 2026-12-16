import PizzaIllustration from "./PizzaIllustration";

export default function AuthShell({ title, subtitle, children }) {
    return (
        <div className="px-4 py-12">
            <section className="mx-auto grid max-w-4xl overflow-hidden rounded-3xl bg-white shadow-xl md:grid-cols-2">
                <div className="hidden flex-col items-center justify-center gap-6 bg-tomato p-10 text-center text-cream md:flex">
                    <PizzaIllustration className="h-44 w-44" />
                    <p className="font-display text-2xl font-extrabold">Your next slice is a few taps away.</p>
                </div>
                <div className="p-8 sm:p-10">
                    <h1 className="font-display text-3xl font-extrabold text-crust">{title}</h1>
                    <p className="mt-1 text-sm text-crust/70">{subtitle}</p>
                    <div className="mt-6">{children}</div>
                </div>
            </section>
        </div>
    );
}
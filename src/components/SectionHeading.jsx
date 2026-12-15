export default function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="mb-10 text-center">
      {eyebrow && <p className="text-sm font-bold uppercase tracking-widest text-tomato">{eyebrow}</p>}
      <h2 className="mt-2 font-display text-3xl font-extrabold text-crust sm:text-4xl">{title}</h2>
      {subtitle && <p className="mx-auto mt-3 max-w-xl text-crust/70">{subtitle}</p>}
    </div>
  );
}
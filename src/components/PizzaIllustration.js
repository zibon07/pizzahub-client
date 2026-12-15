export default function PizzaIllustration({ className = "" }) {
  const pepperoni = [[100,52],[142,78],[142,122],[100,148],[58,122],[58,78],[100,100]];
  const cheese = [[78,70],[126,66],[150,100],[122,138],[76,132],[56,98]];
  const basil = [[84,88],[118,112],[96,126],[124,84]];

  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Pizza">
      <circle cx="100" cy="100" r="96" fill="#d9913b" />
      <circle cx="100" cy="100" r="96" fill="none" stroke="#b86b25" strokeWidth="3" />
      <circle cx="100" cy="100" r="82" fill="#c8321f" />
      <circle cx="100" cy="100" r="76" fill="#f4b942" />
      {cheese.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="13" fill="#ffd36e" opacity="0.8" />
      ))}
      {pepperoni.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="12" fill="#a8231a" />
          <circle cx={x - 3} cy={y - 3} r="1.5" fill="#7d1810" />
          <circle cx={x + 3} cy={y + 2} r="1.5" fill="#7d1810" />
        </g>
      ))}
      {basil.map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx="6" ry="3.5" fill="#3f6b3a" transform={`rotate(${i * 50} ${x} ${y})`} />
      ))}
      <g stroke="#b86b25" strokeWidth="1.5" opacity="0.6">
        <line x1="100" y1="24" x2="100" y2="176" />
        <line x1="24" y1="100" x2="176" y2="100" />
        <line x1="46" y1="46" x2="154" y2="154" />
        <line x1="154" y1="46" x2="46" y2="154" />
      </g>
    </svg>
  );
}
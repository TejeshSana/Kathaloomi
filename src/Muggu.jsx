// The muggu (kolam) that draws itself around the logo: one unbroken looping line, twice.
const LOOPS = 12;

function loopLine(turn) {
  const points = [];
  for (let i = 0; i <= 720; i++) {
    const a = (i / 720) * Math.PI * 2;
    const x = 196 * Math.cos(a) + 36 * Math.cos((1 - LOOPS) * a + turn);
    const y = 196 * Math.sin(a) + 36 * Math.sin((1 - LOOPS) * a + turn);
    points.push(`${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return `M${points.join("L")}Z`;
}

const lines = [loopLine(0), loopLine(Math.PI)];
const dots = Array.from({ length: LOOPS * 2 }, (_, i) => {
  const a = (i / (LOOPS * 2)) * Math.PI * 2;
  return [217 * Math.cos(a), 217 * Math.sin(a)];
});

export default function Muggu() {
  return (
    <svg className="muggu" viewBox="-240 -240 480 480" aria-hidden="true">
      {lines.map((d) => (
        <path key={d} d={d} pathLength="1" />
      ))}
      {dots.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3.4" />
      ))}
    </svg>
  );
}

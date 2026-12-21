/** The word LaTeX, set the way the logo is. */
export const LatexMark = () => (
  <span className="font-serif text-lg leading-none tracking-tight" aria-label="LaTeX">
    <span aria-hidden="true">
      L
      <span className="inline-block text-[0.72em] -ml-[0.2em] -mr-[0.04em] -translate-y-[0.28em] uppercase">a</span>
      T
      <span className="inline-block -ml-[0.06em] -mr-[0.03em] translate-y-[0.18em]">E</span>
      X
    </span>
  </span>
);

/** Small neural network: three layers of connected nodes. */
export const NeuralNetworkIcon = ({ className }: { className?: string }) => {
  const layers = [
    [7, 17],
    [4, 12, 20],
    [7, 17],
  ];
  const xs = [4, 12, 20];
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" className={className} aria-hidden="true">
      {layers.slice(0, -1).map((layer, i) =>
        layer.map((y1) =>
          layers[i + 1].map((y2) => (
            <line key={`${i}-${y1}-${y2}`} x1={xs[i]} y1={y1} x2={xs[i + 1]} y2={y2} strokeWidth={0.7} />
          )),
        ),
      )}
      {layers.map((layer, i) =>
        layer.map((y) => <circle key={`${i}-${y}`} cx={xs[i]} cy={y} r={1.8} fill="currentColor" stroke="none" />),
      )}
    </svg>
  );
};

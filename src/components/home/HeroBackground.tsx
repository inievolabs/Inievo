const RING_RADII = [88, 128, 168, 208, 248, 288, 328, 368];

export function HeroBackground() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden bg-inievo-hero-canvas"
      aria-hidden
    >
      <div className="hero-mesh absolute inset-0" />
      <div className="hero-mesh-glow hero-mesh-glow-a absolute rounded-full" />
      <div className="hero-mesh-glow hero-mesh-glow-b absolute rounded-full" />

      <div className="hero-rings-anchor absolute">
        <svg
          className="hero-rings-svg h-full w-full"
          viewBox="0 0 720 720"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid meet"
        >
          <circle
            cx="360"
            cy="360"
            r="10"
            fill="rgba(160, 166, 174, 0.12)"
            stroke="rgba(150, 156, 164, 0.35)"
            strokeWidth="1"
          />
          <line
            x1="360"
            y1="318"
            x2="360"
            y2="402"
            stroke="rgba(150, 156, 164, 0.2)"
            strokeWidth="1"
          />
          <line
            x1="318"
            y1="360"
            x2="402"
            y2="360"
            stroke="rgba(150, 156, 164, 0.2)"
            strokeWidth="1"
          />

          {RING_RADII.map((radius, index) => (
            <circle
              key={radius}
              cx="360"
              cy="360"
              r={radius}
              stroke={
                index % 3 === 0
                  ? "rgba(140, 146, 154, 0.42)"
                  : "rgba(176, 181, 188, 0.55)"
              }
              strokeWidth="0.75"
            />
          ))}
        </svg>

        <div className="hero-signal-ring absolute inset-0 rounded-full" />
        <div className="hero-orbit">
          <span className="hero-orbit-dot" />
        </div>
      </div>

      <div className="hero-readability absolute inset-0" />
    </div>
  );
}

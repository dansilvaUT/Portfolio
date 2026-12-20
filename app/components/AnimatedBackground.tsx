import type { JSX } from "react";

const AnimatedBackground = (): JSX.Element => {
  return (
    <div
      aria-hidden="true"
      className="site-background pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="background-glow glow-blue" />

      <div className="background-glow glow-purple" />

      <div className="background-grid absolute inset-0" />

      <div className="background-overlay absolute inset-0" />
    </div>
  );
};

export default AnimatedBackground;

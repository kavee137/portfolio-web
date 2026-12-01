export function GrainOverlay({ opacity = 'opacity-[0.045]' }: { opacity?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`bg-grain pointer-events-none absolute inset-0 mix-blend-overlay ${opacity}`}
    />
  );
}

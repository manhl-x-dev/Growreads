// Adsterra ad slot. Renders the configured ad snippet only when ADS_ENABLED=true.
// The snippet is injected as raw HTML (Adsterra provides <script> tags).
export function AdSlot({ className }: { className?: string }) {
  const enabled = process.env.ADS_ENABLED === "true";
  const code = process.env.ADSTERRA_CODE;

  if (!enabled || !code) return null;

  return (
    <div
      className={className}
      aria-label="Advertisement"
      dangerouslySetInnerHTML={{ __html: code }}
    />
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  layout = "full",
}: {
  eyebrow: string;
  title: string;
  text?: string;
  layout?: "full" | "split";
}) {
  return (
    <div className="section-heading" data-layout={layout}>
      <p className="section-eyebrow">{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
      {text ? <p className="section-copy">{text}</p> : null}
    </div>
  );
}

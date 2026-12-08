import { BriefcaseBusiness, GraduationCap, Microscope } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { timeline } from "@/data/portfolio";
import type { TimelineItem } from "@/types";

const tracks = [
  { id: "academic", title: "Research & Academic Track", icon: Microscope },
  { id: "industry", title: "Industry & Engineering Track", icon: BriefcaseBusiness },
  { id: "education", title: "Education", icon: GraduationCap },
] as const;

function JourneyCard({ item }: { item: TimelineItem }) {
  return (
    <article className="timeline-card" id={item.id} tabIndex={item.id ? -1 : undefined}>
      <p className="timeline-period">{item.period}</p>
      <h4>{item.title}</h4>
      <p className="timeline-org">{item.org}</p>
      {item.location && <p className="timeline-location">{item.location}</p>}
      <p className="timeline-summary">{item.summary}</p>
      {item.tags && <ul className="tag-row">{item.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>}
    </article>
  );
}

export function Journey() {
  return (
    <div className="journey-tracks">
      {tracks.map(({ id, title, icon: Icon }) => (
        <section key={id} className={`journey-track journey-track-${id}`} aria-labelledby={`track-${id}`}>
          <h3 id={`track-${id}`}><span className="card-icon"><Icon size={20} aria-hidden="true" /></span>{title}</h3>
          <Reveal className="timeline-entries" group>
            <ol className="timeline-list">
              {timeline.filter((item) => item.track === id).map((item) => (
                <li key={item.title}><JourneyCard item={item} /></li>
              ))}
            </ol>
          </Reveal>
        </section>
      ))}
    </div>
  );
}

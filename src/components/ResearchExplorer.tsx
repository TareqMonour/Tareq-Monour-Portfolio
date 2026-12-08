"use client";

import { useMemo, useRef, useState } from "react";
import { ArrowUpRight, BookOpen, Download, Search, X } from "lucide-react";
import { researchStatusConfig, researchTypeLabels } from "@/data/portfolio";
import type { ResearchWork } from "@/types";

function ResearchActions({ work }: { work: ResearchWork }) {
  const pdf = work.pdfUrl?.trim();
  const bibtex = work.bibtex?.trim();
  const links = [
    { label: "DOI", href: work.doiUrl },
    { label: "View Paper", href: work.paperUrl },
    { label: "PDF", href: pdf, download: pdf?.startsWith("/") && !pdf.startsWith("//") },
    { label: "arXiv", href: work.arxivUrl },
    { label: "Code", href: work.githubUrl },
    { label: "Open research tool", href: work.liveUrl },
    {
      label: "BibTeX",
      href: bibtex ? `data:application/x-bibtex;charset=utf-8,${encodeURIComponent(bibtex)}` : undefined,
      download: `${work.slug ?? work.id}.bib`,
    },
  ].flatMap(({ href, ...link }) => {
    const url = href?.trim();
    return url ? [{ ...link, href: url }] : [];
  });

  if (!links.length) return null;

  return (
    <div className="research-actions">
      {links.map(({ label, href, download }) => (
        <a key={label} className="card-link" href={href} download={download} target={download ? undefined : "_blank"} rel={download ? undefined : "noreferrer"}>
          {label} {download ? <Download size={15} aria-hidden="true" /> : <ArrowUpRight size={15} aria-hidden="true" />}
        </a>
      ))}
    </div>
  );
}

export function ResearchExplorer({ works }: { works: readonly ResearchWork[] }) {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const searchInput = useRef<HTMLInputElement>(null);

  const { categories, indexed } = useMemo(() => ({
    categories: ["All", ...new Set([
      ...works.map((work) => work.category),
      ...works.flatMap((work) => work.secondaryCategories ?? []),
    ])],
    indexed: works.map((item, index) => ({
      item,
      number: String(index + 1).padStart(2, "0"),
      searchText: [
        item.title, item.shortTitle, item.description, item.year, item.dateLabel, item.category,
        item.venue, item.organization, researchStatusConfig[item.status].label, researchTypeLabels[item.type],
        ...item.tags, ...(item.secondaryCategories ?? []), ...(item.authors ?? []),
      ].join(" ").toLowerCase(),
    })),
  }), [works]);

  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const filtered = indexed.filter(({ item, searchText }) => {
    const matchesCategory = category === "All" || item.category === category || item.secondaryCategories?.includes(category) || item.tags.includes(category);
    return matchesCategory && terms.every((term) => searchText.includes(term));
  });

  function clearSearch() {
    setQuery("");
    searchInput.current?.focus();
  }

  return (
    <div>
      <div className="research-toolbar">
        <div className="filter-tabs" role="group" aria-label="Research filters">
          {categories.map((item) => (
            <button key={item} onClick={() => setCategory(item)} aria-pressed={category === item}>
              {item}
            </button>
          ))}
        </div>
        <div className="research-search">
          <Search size={18} aria-hidden="true" />
          <input ref={searchInput} type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search manuscripts…" aria-label="Search manuscripts" />
          {query && <button type="button" aria-label="Clear search" onClick={clearSearch}><X size={16} aria-hidden="true" /></button>}
        </div>
      </div>

      <p className="research-count" role="status">{filtered.length} {filtered.length === 1 ? "work" : "works"}</p>
      <div className="research-grid" key={filtered.map(({ item }) => item.id).join(",")}>
        {filtered.map(({ item, number }) => {
          const status = researchStatusConfig[item.status];
          const venue = [...new Set([item.venue, item.organization].filter(Boolean))].join(" · ");
          return (
            <article className="research-card" id={`research-${item.slug ?? item.id}`} key={item.id} data-featured={item.featured ? "" : undefined}>
              <div className="research-card-meta">
                <span className="research-index" aria-hidden="true">{number}</span>
                <div className="research-card-labels">
                  <span className="mini-tag">{item.category}</span>
                  <span>{item.dateLabel ?? item.year} · {researchTypeLabels[item.type]}</span>
                  <span className="status-tag" data-tone={status.tone}>{status.label}</span>
                </div>
              </div>
              <div className="research-card-body">
                <h3>{item.title}</h3>
                {item.authors?.length ? <p className="research-authors">{item.authors.join(", ")}</p> : null}
                {venue && <p className="research-venue"><BookOpen size={15} aria-hidden="true" /> {venue}</p>}
                <p className="research-summary">{item.description}</p>
              </div>
              {item.tags.length > 0 && <ul className="tag-row">{item.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>}
              <ResearchActions work={item} />
            </article>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="empty-state">
          <p>No manuscripts match your search.</p>
          <button type="button" className="button button-ghost" onClick={() => { setCategory("All"); clearSearch(); }}>Reset filters</button>
        </div>
      )}
    </div>
  );
}

"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { ComponentType } from "react";
import { ArrowRight, ArrowUpRight, Download, Mail, Search, X } from "lucide-react";
import { professionalLinks } from "@/components/ProfileLinks";
import { cvDownloads, navItems, profile } from "@/data/portfolio";

type Action = {
  label: string;
  hint: string;
  href: string;
  external?: boolean;
  download?: boolean;
  icon?: ComponentType<{ size?: number; "aria-hidden"?: boolean }>;
};

const actions: Action[] = [
  ...navItems.map((item) => ({ label: item.commandLabel ?? item.label, hint: "Navigate", href: item.href })),
  ...Object.values(cvDownloads).map((cv) => ({ ...cv, hint: "Download PDF", download: true, icon: Download })),
  ...professionalLinks.filter((link) => link.external).map((link) => ({ ...link, hint: "Professional profile" })),
  ...Object.values(profile.emails).map(({ label, address, href }) => ({ label, href, hint: address, icon: Mail })),
];

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const selectedLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    inputRef.current?.focus();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus({ preventScroll: true });
    };
  }, [open]);

  useEffect(() => {
    if (!open) {
      setQuery("");
      setSelected(0);
    }
  }, [open]);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return q ? actions.filter((item) => `${item.label} ${item.hint}`.toLowerCase().includes(q)) : actions;
  }, [query]);

  useEffect(() => {
    if (open) selectedLink.current?.scrollIntoView({ block: "nearest", behavior: "instant" });
  }, [open, selected]);

  if (!open) return null;

  return (
    <dialog
      ref={dialogRef}
      className="command-dialog"
      aria-label="Command palette"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <div className="command-content">
        <div className="command-search">
          <Search size={20} aria-hidden="true" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => { setQuery(event.target.value); setSelected(0); }}
            aria-label="Search commands"
            aria-describedby="command-help"
            placeholder="Search sections, CVs, or links..."
            onKeyDown={(event) => {
              if (event.key === "ArrowDown") {
                event.preventDefault();
                setSelected((value) => Math.min(value + 1, Math.max(0, filtered.length - 1)));
              }
              if (event.key === "ArrowUp") {
                event.preventDefault();
                setSelected((value) => Math.max(0, value - 1));
              }
              if (event.key === "Enter") {
                event.preventDefault();
                selectedLink.current?.click();
              }
            }}
          />
          <button aria-label="Close command palette" onClick={onClose}><X size={18} /></button>
        </div>
        <span className="sr-only" role="status">{filtered[selected]?.label ?? "No matching actions"}</span>
        <div className="command-results">
          {filtered.map((action, index) => {
            const Icon = action.icon;
            return (
              <a
                key={`${action.label}-${action.href}`}
                ref={index === selected ? selectedLink : undefined}
                href={action.href}
                download={action.download}
                target={action.external ? "_blank" : undefined}
                rel={action.external ? (action.label === "ORCID" ? "me noreferrer" : "noreferrer") : undefined}
                onClick={onClose}
                onMouseEnter={() => setSelected(index)}
                className={`command-item ${index === selected ? "selected" : ""}`}
              >
                <span className="command-icon">{Icon ? <Icon size={17} aria-hidden={true} /> : <ArrowRight size={17} aria-hidden="true" />}</span>
                <span className="min-w-0 flex-1">
                  <strong>{action.label}</strong>
                  <small>{action.hint}</small>
                </span>
                {action.external ? <ArrowUpRight size={15} aria-hidden="true" /> : null}
              </a>
            );
          })}
          {filtered.length === 0 ? <div className="command-empty">No matching action.</div> : null}
        </div>
        <div className="command-footer" id="command-help"><span>↑↓ Browse</span><span>Enter opens</span><span>Esc closes</span></div>
      </div>
    </dialog>
  );
}

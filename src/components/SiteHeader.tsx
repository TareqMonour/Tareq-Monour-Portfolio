"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp, Command, Menu, Moon, Palette, Sun, X } from "lucide-react";
import { navItems } from "@/data/portfolio";
import { CommandPalette } from "@/components/CommandPalette";
import { Brand } from "@/components/Brand";

const accents = [
  { id: "teal", label: "Bio Teal", color: "#2dd4bf" },
  { id: "blue", label: "Research Blue", color: "#60a5fa" },
  { id: "amber", label: "Signal Amber", color: "#f5b942" },
];

export function SiteHeader() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [accent, setAccent] = useState("teal");
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [shortcut, setShortcut] = useState("Ctrl K");
  const headerInner = useRef<HTMLDivElement>(null);
  const desktopNav = useRef<HTMLElement>(null);
  const paletteButton = useRef<HTMLButtonElement>(null);
  const mobileButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    try {
      const storedTheme = window.localStorage.getItem("tm-theme");
      const storedAccent = window.localStorage.getItem("tm-accent");
      if (storedTheme === "dark" || storedTheme === "light") setTheme(storedTheme);
      if (storedAccent && accents.some((item) => item.id === storedAccent)) setAccent(storedAccent);
    } catch {
      // The controls still work when browser storage is unavailable.
    }
    if (/Mac|iPhone|iPad/.test(window.navigator.userAgent)) setShortcut("⌘ K");
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    document.documentElement.dataset.accent = accent;
  }, [accent]);

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen((value) => !value);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  useEffect(() => {
    if (!paletteOpen && !mobileOpen) return;
    const closeMenus = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || commandOpen) return;
      (paletteOpen ? paletteButton : mobileButton).current?.focus();
      setPaletteOpen(false);
      setMobileOpen(false);
    };
    window.addEventListener("keydown", closeMenus);
    return () => window.removeEventListener("keydown", closeMenus);
  }, [commandOpen, mobileOpen, paletteOpen]);

  useEffect(() => {
    const sections = navItems.flatMap(({ href }) => {
      const section = document.getElementById(href.slice(1));
      return section ? [section] : [];
    });
    const footerTopLink = document.querySelector(".footer-top-link");
    let frame = 0;
    const update = () => {
      frame = 0;
      const scrollTop = window.scrollY;
      const offset = (headerInner.current?.offsetHeight ?? 75) + 26;
      const footerLinkVisible = footerTopLink && footerTopLink.getBoundingClientRect().bottom <= window.innerHeight;
      setShowScrollTop(scrollTop > window.innerHeight * 1.15 && !footerLinkVisible);
      let current = "home";
      for (const section of sections) {
        if (section.getBoundingClientRect().top > offset) break;
        current = section.id;
      }
      const last = sections.at(-1);
      if (scrollTop > 0 && window.innerHeight + scrollTop >= document.documentElement.scrollHeight - 2 && last) current = last.id;
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  useEffect(() => {
    const nav = desktopNav.current;
    if (!nav) return;
    let activeTrack = true;
    const updateIndicator = () => {
      if (!activeTrack) return;
      const link = nav.querySelector<HTMLAnchorElement>("[aria-current]");
      const visible = Boolean(link?.offsetWidth);
      nav.toggleAttribute("data-active", visible);
      if (link && visible) {
        nav.style.setProperty("--indicator-x", `${link.offsetLeft}px`);
        nav.style.setProperty("--indicator-width", `${link.offsetWidth}px`);
      }
    };
    updateIndicator();
    document.fonts?.ready.then(updateIndicator).catch(() => {});
    window.addEventListener("resize", updateIndicator);
    return () => {
      activeTrack = false;
      window.removeEventListener("resize", updateIndicator);
    };
  }, [active]);

  return (
    <>
      <header className="site-header">
        <div className="site-shell header-inner" ref={headerInner}>
          <Brand />

          <nav ref={desktopNav} className="desktop-nav" aria-label="Primary navigation">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} aria-current={active === item.href.slice(1) ? "location" : undefined}>{item.label}</a>
            ))}
            <span className="nav-indicator" aria-hidden="true" />
          </nav>

          <div className="header-actions">
            <div className="palette-wrap">
              <button ref={paletteButton} className="icon-button" aria-label="Choose accent color" aria-expanded={paletteOpen} onClick={() => setPaletteOpen((value) => !value)}>
                <Palette size={18} />
              </button>
              {paletteOpen ? (
                <div className="accent-popover">
                  <p>Accent palette</p>
                  {accents.map((item) => (
                    <button key={item.id} aria-pressed={accent === item.id} onClick={() => {
                      setAccent(item.id);
                      savePreference("tm-accent", item.id);
                      setPaletteOpen(false);
                      paletteButton.current?.focus();
                    }}>
                      <span style={{ backgroundColor: item.color }} /> {item.label}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
            <button className="icon-button" aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`} onClick={() => {
              const nextTheme = theme === "dark" ? "light" : "dark";
              setTheme(nextTheme);
              savePreference("tm-theme", nextTheme);
            }}>
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button className="command-button" onClick={() => setCommandOpen(true)} aria-keyshortcuts="Control+K Meta+K" aria-haspopup="dialog">
              <Command size={17} aria-hidden="true" /><span className="sr-only">Open command palette </span><kbd>{shortcut}</kbd>
            </button>
            <button ref={mobileButton} className="mobile-menu-button" aria-label="Toggle menu" aria-expanded={mobileOpen} onClick={() => setMobileOpen((value) => !value)}>
              {mobileOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>

        {mobileOpen ? (
          <nav className="mobile-nav site-shell" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} aria-current={active === item.href.slice(1) ? "location" : undefined} onClick={() => setMobileOpen(false)}>{item.label}</a>
            ))}
          </nav>
        ) : null}
      </header>

      <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} />
      <a
        className="scroll-top"
        href="#main-content"
        aria-label="Back to top"
        title="Back to top"
        data-visible={showScrollTop ? "" : undefined}
        tabIndex={showScrollTop ? undefined : -1}
        aria-hidden={!showScrollTop || undefined}
      >
        <ArrowUp size={18} aria-hidden="true" />
      </a>
    </>
  );
}

function savePreference(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // The preference still applies to the current page.
  }
}

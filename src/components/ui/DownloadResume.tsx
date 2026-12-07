"use client";

/**
 * Split "Download PDF" button used in the /resume header.
 * - Primary segment force-downloads the CURRENT résumé (/resume.pdf).
 * - Chevron segment opens a small menu to pick the current résumé or the
 *   older v1 version (/portfolio-v1.pdf).
 * - The same menu holds a "For AI review" group: copy a ready prompt that points
 *   an AI at the plain-text résumé, or open that text (/resume.md).
 * Fully theme-token driven so it re-skins across light/dark. Keyboard-
 * accessible: arrow keys / Home / End move between items, Escape closes and
 * returns focus to the chevron, outside click or Tab closes.
 */

import { useEffect, useId, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";

interface ResumeOption {
  label: string;
  sub: string;
  href: string;
  icon: "file-text" | "history";
  download: string;
}

const OPTIONS: ResumeOption[] = [
  {
    label: "Current résumé",
    sub: "Latest — myFirst Tech, current stack",
    href: "/resume.pdf",
    icon: "file-text",
    download: "Najmu-Syathir-Resume.pdf",
  },
  {
    label: "v1 (older version)",
    sub: "Previous résumé, kept for reference",
    href: "/portfolio-v1.pdf",
    icon: "history",
    download: "Najmu-Syathir-Resume-v1.pdf",
  },
];

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall through to the legacy path */
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

interface DownloadResumeProps {
  /** Absolute URL of the plain-text résumé (passed from the server page so the
   *  client bundle does not pull in the résumé data). */
  mdUrl: string;
}

export function DownloadResume({ mdUrl }: DownloadResumeProps) {
  const [open, setOpen] = useState(false);
  const [copy, setCopy] = useState<"idle" | "copied" | "failed">("idle");
  const wrapRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstItemRef = useRef<HTMLAnchorElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const menuId = useId();
  const groupLabelId = useId();
  const prompt = `Please read ${mdUrl} and review this candidate's résumé.`;

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  // The menu stays open after copying so the check + "Copied" is visible in
  // place; the aria-live region (outside the menu) announces it.
  async function onCopy() {
    const ok = await copyText(prompt);
    setCopy(ok ? "copied" : "failed");
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopy("idle"), 2000);
  }

  function closeAndRefocus() {
    setOpen(false);
    toggleRef.current?.focus();
  }

  function onMenuKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    const items = Array.from(
      menuRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? [],
    );
    if (!items.length) return;
    const idx = items.indexOf(document.activeElement as HTMLElement);
    let next = -1;
    if (e.key === "ArrowDown") next = idx < 0 ? 0 : (idx + 1) % items.length;
    else if (e.key === "ArrowUp") next = idx <= 0 ? items.length - 1 : idx - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = items.length - 1;
    else if (e.key === "Tab") setOpen(false);
    if (next >= 0) {
      e.preventDefault();
      items[next].focus();
    }
  }

  // Close on outside click + Escape.
  useEffect(() => {
    if (!open) return;
    function onPointerDown(e: MouseEvent) {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") closeAndRefocus();
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  // Move focus into the menu when it opens.
  useEffect(() => {
    if (open) firstItemRef.current?.focus();
  }, [open]);

  return (
    <div ref={wrapRef} className="dl-resume" style={{ position: "relative" }}>
      <div className="dl-resume-split">
        {/* Primary action: force-download the current résumé */}
        <a
          href="/resume.pdf"
          download="Najmu-Syathir-Resume.pdf"
          className="dl-resume-main"
        >
          <Icon name="download" size={16} /> Download PDF
        </a>
        {/* Chevron: open the version menu */}
        <button
          ref={toggleRef}
          type="button"
          className="dl-resume-toggle"
          aria-haspopup="menu"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label="More résumé options"
          onClick={() => setOpen((v) => !v)}
        >
          <Icon
            name="chevron-down"
            size={16}
            style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform 180ms ease" }}
          />
        </button>
      </div>

      {open && (
        <div
          ref={menuRef}
          id={menuId}
          role="menu"
          aria-label="Résumé options"
          className="dl-resume-menu"
          onKeyDown={onMenuKeyDown}
        >
          {OPTIONS.map((opt, i) => (
            <a
              key={opt.href}
              ref={i === 0 ? firstItemRef : undefined}
              href={opt.href}
              download={opt.download}
              role="menuitem"
              className="dl-resume-item"
              onClick={() => setOpen(false)}
            >
              <span className="dl-resume-item-icon" aria-hidden="true">
                <Icon name={opt.icon} size={17} />
              </span>
              <span style={{ display: "flex", flexDirection: "column", gap: "0.1rem", minWidth: 0 }}>
                <span className="dl-resume-item-label">{opt.label}</span>
                <span className="dl-resume-item-sub">{opt.sub}</span>
              </span>
            </a>
          ))}

          <div role="separator" className="dl-resume-divider" />
          <div role="group" aria-labelledby={groupLabelId}>
            <p id={groupLabelId} className="dl-resume-group-label">For AI review</p>
            <button
              type="button"
              role="menuitem"
              className="dl-resume-item"
              onClick={onCopy}
              title={prompt}
              data-testid="give-to-ai"
            >
              <span className="dl-resume-item-icon" aria-hidden="true">
                <Icon name={copy === "copied" ? "check" : "copy"} size={17} />
              </span>
              <span style={{ display: "flex", flexDirection: "column", gap: "0.1rem", minWidth: 0 }}>
                <span className="dl-resume-item-label">
                  {copy === "copied" ? "Copied" : "Copy prompt for an AI"}
                </span>
                <span className="dl-resume-item-sub">
                  {copy === "copied"
                    ? "Paste it into any AI chat"
                    : copy === "failed"
                      ? "Could not copy, use the text version"
                      : "Points the AI at the text résumé"}
                </span>
              </span>
            </button>
            <a
              href="/resume.md"
              target="_blank"
              rel="noopener"
              role="menuitem"
              className="dl-resume-item"
              onClick={() => setOpen(false)}
            >
              <span className="dl-resume-item-icon" aria-hidden="true">
                <Icon name="file-text" size={17} />
              </span>
              <span style={{ display: "flex", flexDirection: "column", gap: "0.1rem", minWidth: 0 }}>
                <span className="dl-resume-item-label">Open text version (.md)</span>
                <span className="dl-resume-item-sub">Plain text, opens in a new tab</span>
              </span>
            </a>
          </div>
        </div>
      )}

      <p aria-live="polite" role="status" className="dl-resume-sr">
        {copy === "copied"
          ? "Prompt copied. Paste it into any AI chat."
          : copy === "failed"
            ? `Could not copy. The text version is at ${mdUrl}`
            : ""}
      </p>

      <style>{`
        .dl-resume-split {
          display: inline-flex;
          align-items: stretch;
          border-radius: var(--radius-full);
          overflow: hidden;
          box-shadow: 0 12px 26px -14px color-mix(in srgb, var(--c-accent) 80%, transparent);
        }
        .dl-resume-main,
        .dl-resume-toggle {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          background: var(--c-accent);
          color: var(--c-accent-ink);
          font-size: var(--text-sm);
          font-weight: 600;
          line-height: 1;
          border: none;
          cursor: pointer;
          transition: background 180ms ease;
        }
        .dl-resume-main {
          padding: 0.85rem 1.1rem 0.85rem 1.4rem;
          text-decoration: none;
        }
        .dl-resume-toggle {
          padding: 0 0.85rem;
          border-left: 1px solid color-mix(in srgb, var(--c-accent-ink) 30%, var(--c-accent));
        }
        .dl-resume-main:hover,
        .dl-resume-toggle:hover,
        .dl-resume-toggle[aria-expanded="true"] {
          background: color-mix(in srgb, var(--c-accent) 88%, #000);
        }
        .dl-resume-main:active { transform: translateY(1px); }
        .dl-resume-main:focus-visible,
        .dl-resume-toggle:focus-visible {
          outline: 2px solid var(--c-focus-ring);
          outline-offset: 2px;
        }

        .dl-resume-menu {
          position: absolute;
          top: calc(100% + 0.5rem);
          left: 0;
          z-index: 60;
          min-width: 300px;
          padding: 0.4rem;
          display: flex;
          flex-direction: column;
          gap: 0.15rem;
          background: var(--c-surface);
          border: 1px solid var(--c-line);
          border-radius: var(--radius);
          box-shadow: 0 24px 50px -20px rgb(var(--c-shadow) / 0.5);
          animation: dl-resume-in 140ms ease;
        }
        @keyframes dl-resume-in {
          from { opacity: 0; transform: translateY(-4px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .dl-resume-divider {
          height: 1px;
          margin: 0.3rem 0.4rem;
          background: var(--c-line-soft);
        }
        .dl-resume-group-label {
          margin: 0.35rem 0.7rem 0.25rem;
          font-family: var(--font-mono);
          font-size: var(--text-xs);
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--c-muted);
        }
        .dl-resume-sr {
          position: absolute;
          width: 1px;
          height: 1px;
          margin: -1px;
          padding: 0;
          overflow: hidden;
          clip: rect(0 0 0 0);
          white-space: nowrap;
          border: 0;
        }
        .dl-resume-item {
          display: flex;
          width: 100%;
          min-height: 44px;
          background: none;
          border: none;
          font: inherit;
          text-align: left;
          cursor: pointer;
          align-items: center;
          gap: 0.7rem;
          padding: 0.6rem 0.7rem;
          border-radius: var(--radius-sm);
          text-decoration: none;
          color: var(--c-ink);
          transition: background 140ms ease, color 140ms ease;
        }
        .dl-resume-item:hover,
        .dl-resume-item:focus-visible {
          background: var(--c-surface-2);
          outline: none;
        }
        .dl-resume-item-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          flex-shrink: 0;
          border-radius: var(--radius-sm);
          background: color-mix(in srgb, var(--c-accent) 12%, transparent);
          color: var(--c-accent);
        }
        .dl-resume-item-label {
          font-size: var(--text-sm);
          font-weight: 600;
          color: var(--c-ink);
        }
        .dl-resume-item-sub {
          font-size: var(--text-xs);
          color: var(--c-muted);
        }
      `}</style>
    </div>
  );
}

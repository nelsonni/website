import { useEffect, useRef, useState } from "react";
import { contacts } from "@/data/profile";
import { documentLinks, scrollToSection, sectionLinks } from "./navigation";

/** Three-line menu icon that turns into an X when `open`. */
function MenuIcon({ open }: { open: boolean }) {
  const bar =
    "absolute left-0 right-0 h-px bg-current transition-all duration-200";
  return (
    <span className="relative block w-3.5 h-2.5" aria-hidden>
      <span className={`${bar} ${open ? "top-1/2 rotate-45" : "top-0"}`} />
      <span
        className={`${bar} top-1/2 ${open ? "opacity-0" : "opacity-100"}`}
      />
      <span className={`${bar} ${open ? "top-1/2 -rotate-45" : "top-full"}`} />
    </span>
  );
}

/**
 * Phone navigation (below the md breakpoint): a slim top bar with the name
 * and a menu button that pairs a menu icon with the profile photo. The button
 * slides a tray in from the left holding the section links, contact links and
 * CV / Résumé. Tablets and desktops use the Sidebar instead.
 */
export function MobileNav() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    if (open) {
      // Keep the page behind the tray still, and move focus into the tray.
      document.body.style.overflow = "hidden";
      closeRef.current?.focus();
    } else {
      document.body.style.overflow = "";
      if (wasOpen.current) buttonRef.current?.focus({ preventScroll: true });
    }
    wasOpen.current = open;
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    // Close if the window grows to the sidebar layout while the tray is open.
    const wide = window.matchMedia("(min-width: 48rem)");
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Top bar */}
      <header className="md:hidden sticky top-0 z-30 bg-paper/95 backdrop-blur border-b border-rule">
        <div className="flex items-center justify-between gap-4 px-5 sm:px-6 h-14">
          <div className="flex flex-col leading-tight min-w-0">
            <span className="font-serif text-[1.05rem] font-semibold tracking-tight truncate">
              Nicholas Nelson
            </span>
            <span className="font-mono text-[0.6rem] text-accent tracking-[0.06em] uppercase truncate">
              PhD · Software Engineering
            </span>
          </div>
          <button
            ref={buttonRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="shrink-0 flex items-center gap-2.5 pl-3 pr-1 py-1 rounded-full border border-rule bg-white text-ink-muted hover:border-accent hover:text-accent transition-colors duration-150"
          >
            <MenuIcon open={false} />
            <img
              src="/assets/avatar-b.jpeg"
              alt=""
              className="w-8 h-8 rounded-full object-cover border-2 border-paper-subtle outline outline-1 outline-rule"
            />
          </button>
        </div>
      </header>

      {/* Backdrop */}
      <div
        className={`md:hidden fixed inset-0 z-40 bg-ink/30 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0 pointer-events-none"}`}
        onClick={() => setOpen(false)}
        aria-hidden
      />

      {/* Tray */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!open}
        className={`md:hidden fixed inset-y-0 left-0 z-50 w-[85%] max-w-[340px] bg-paper border-r border-rule shadow-xl overflow-y-auto overscroll-contain transition-transform duration-300 ease-out ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="min-h-full flex flex-col gap-8 px-6 pt-4 pb-8">
          <div className="flex items-center justify-between h-10">
            <span className="flex items-center gap-3 font-mono text-2xs tracking-[0.14em] uppercase text-ink-faint">
              <span className="w-5 h-px bg-accent shrink-0" aria-hidden />
              Menu
            </span>
            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="-mr-2 p-2 text-ink-muted hover:text-accent transition-colors duration-150"
            >
              <MenuIcon open />
            </button>
          </div>

          {/* Section links: the main thing in the tray */}
          <nav aria-label="Page sections">
            <ul className="flex flex-col">
              {sectionLinks.map(({ id, label }, i) => (
                <li key={id} className="border-b border-rule last:border-b-0">
                  <a
                    href={`#${id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      setOpen(false);
                      scrollToSection(id);
                    }}
                    className="group flex items-baseline gap-4 py-3 text-ink hover:text-accent transition-colors duration-150"
                  >
                    <span className="font-mono text-2xs text-accent tracking-[0.06em] w-5">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-serif text-[1.6rem] leading-tight tracking-tight">
                      {label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact links */}
          <ul className="flex flex-col gap-2" aria-label="Contact links">
            {contacts.map(({ id, label, href, Icon, external }) => (
              <li key={id} className="flex items-center gap-2.5 min-w-0">
                <Icon className="w-4 h-4 text-ink-faint shrink-0" aria-hidden />
                <a
                  href={href}
                  className="font-mono text-[0.79rem] text-ink-muted truncate hover:text-accent transition-colors duration-150"
                  {...(external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          {/* CV / Résumé */}
          <div className="flex gap-2">
            {documentLinks.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="inline-block px-3 py-1 border border-rule rounded-xs font-mono text-2xs text-ink-muted tracking-[0.04em] bg-white hover:border-accent hover:text-accent hover:bg-accent-light transition-all duration-150"
                target="_blank"
                rel="noopener noreferrer"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

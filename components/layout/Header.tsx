"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/lib/profile";
import { navLinks } from "@/lib/site";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { Magnetic } from "@/components/motion/Magnetic";
import { startScroll, stopScroll } from "@/lib/animation/scroll";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the mobile menu is open: lock page scroll, move focus into the menu,
  // keep Tab inside it (menu links + the close button), and close on Escape.
  useEffect(() => {
    if (!open) return;
    menuRef.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== "Tab") return;
      const items = [toggleRef.current, ...Array.from(menuRef.current?.querySelectorAll<HTMLElement>("a") ?? [])].filter(
        (el): el is HTMLElement => el !== null,
      );
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.documentElement.style.overflow = "hidden";
    stopScroll();
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      startScroll();
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
    <header
      className={`sticky top-0 z-50 h-[var(--header-h)] border-b transition-[background-color,border-color] duration-300 ${
        scrolled || open
          ? "border-line bg-bg/85 backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="wrap flex h-full items-center justify-between gap-6">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="whitespace-nowrap font-display text-[1.45rem] leading-none tracking-[-0.01em] text-heading"
        >
          {profile.name}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className="ui-type relative rounded-full px-4 py-2 text-text transition-colors hover:text-heading aria-[current=page]:text-heading"
            >
              {link.label}
              <span
                aria-hidden="true"
                className={`absolute inset-x-4 bottom-1 h-px origin-left bg-accent transition-transform duration-300 ease-[var(--ease-out)] ${
                  isActive(link.href) ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          {/* Outer span owns the responsive display: Magnetic's own inline-block would override "hidden" */}
          <span className="hidden sm:inline-block">
            <Magnetic strength={0.25}>
              <Link
                href="/contact"
                className="ui-type inline-flex h-10 items-center whitespace-nowrap rounded-full bg-accent-fill px-5 text-on-accent shadow-[0_0_22px_-10px_var(--glow)] transition-[background-color,box-shadow] duration-300 hover:bg-accent-fill-hover hover:shadow-[0_0_24px_-6px_var(--glow)]"
              >
                Hire me
              </Link>
            </Magnetic>
          </span>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="edge grid size-10 place-items-center rounded-full text-heading md:hidden"
          >
            <span aria-hidden="true" className="relative block h-3 w-4">
              <span
                className={`absolute left-0 h-px w-4 bg-current transition-transform duration-300 ${
                  open ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 h-px w-4 bg-current transition-transform duration-300 ${
                  open ? "top-1.5 -rotate-45" : "top-3"
                }`}
              />
            </span>
          </button>
        </div>
      </div>
    </header>

      {/* Sibling of <header>, not a child: the header's backdrop-filter would
          otherwise become the containing block for this fixed panel. */}
      <nav
        ref={menuRef}
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-[var(--header-h)] z-40 overflow-y-auto bg-bg md:hidden"
      >
        <ul className="wrap flex flex-col pt-6">
          {[...navLinks, { href: "/contact", label: "Contact" }].map((link) => (
            <li key={link.href} className="border-b border-line">
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(link.href) ? "page" : undefined}
                className="block py-4 font-display text-5xl tracking-[-0.01em] text-heading aria-[current=page]:text-accent"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <p className="wrap label mt-8 leading-loose text-muted">
          {profile.email}
          <br />
          {profile.location}
        </p>
      </nav>
    </>
  );
}

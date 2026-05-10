"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { contacts, navItems } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("#hero");

  useEffect(() => {
    const sectionIds = ["hero", ...navItems.map((item) => item.href.replace("#", ""))];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) {
          setActive(`#${visible.target.id}`);
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0.08, 0.2, 0.4] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/40 bg-white/72 backdrop-blur-2xl">
      <div className="container-premium flex h-20 items-center justify-between gap-6">
        <a href="#hero" onClick={closeMenu} className="group flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-graphite font-display text-sm font-black text-white shadow-lg transition-colors group-hover:bg-accent">
            РК
          </span>
          <span>
            <span className="block font-display text-base font-black leading-tight text-graphite">
              РК-Плюс 174
            </span>
            <span className="block text-xs font-bold uppercase tracking-[0.16em] text-steel">
              industrial build
            </span>
          </span>
        </a>

        <nav aria-label="Основная навигация" className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setActive(item.href)}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-bold text-steel transition-all hover:bg-slate-100 hover:text-accent",
                active === item.href && "bg-accent-soft text-accent"
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a href={contacts.phoneHref} className="text-sm font-extrabold text-graphite">
            {contacts.phone}
          </a>
          <Button asChild size="sm">
            <a href="#contact">Обсудить проект</a>
          </Button>
        </div>

        <button
          type="button"
          aria-label={open ? "Закрыть меню" : "Открыть меню"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white text-graphite shadow-sm lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24 }}
            className="border-t border-slate-200 bg-white lg:hidden"
          >
            <div className="container-premium grid gap-2 py-5">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    setActive(item.href);
                    closeMenu();
                  }}
                  className="rounded-2xl px-4 py-3 text-base font-bold text-graphite hover:bg-slate-100"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={contacts.phoneHref}
                onClick={closeMenu}
                className="mt-2 flex items-center gap-3 rounded-2xl bg-slate-100 px-4 py-4 font-extrabold text-graphite"
              >
                <Phone className="h-5 w-5 text-accent" />
                {contacts.phone}
              </a>
              <Button asChild size="lg" className="mt-2 w-full">
                <a href="#contact" onClick={closeMenu}>
                  Оставить заявку
                </a>
              </Button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

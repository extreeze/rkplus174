import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { contacts, navItems } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-graphite text-white">
      <div className="container-premium py-14">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr_0.7fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-white font-display text-sm font-black text-graphite">
                РК
              </span>
              <div>
                <p className="font-display text-xl font-black">РК-Плюс 174</p>
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-white/55">
                  premium industrial construction
                </p>
              </div>
            </div>
            <p className="mt-6 max-w-xl text-base leading-8 text-white/68">
              Монтаж и ремонт кровли, демонтаж зданий, промышленные работы и строительные услуги
              под ключ для объектов, где важны сроки, контроль и надежность.
            </p>
          </div>

          <nav aria-label="Навигация в футере" className="grid gap-3 sm:grid-cols-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-bold text-white/72 transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="space-y-4">
            <a href={contacts.phoneHref} className="block font-display text-2xl font-black">
              {contacts.phone}
            </a>
            <a href={`mailto:${contacts.email}`} className="block text-sm text-white/68">
              {contacts.email}
            </a>
            <p className="text-sm text-white/68">{contacts.address}</p>
            <Button asChild variant="secondary" size="md" className="mt-3 bg-white text-graphite">
              <a href="#contact">
                Получить смету
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 РК-Плюс 174. Все права защищены.</p>
          <p>Договор, гарантия, прозрачная смета.</p>
        </div>
      </div>
    </footer>
  );
}

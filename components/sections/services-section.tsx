import { ArrowUpRight } from "lucide-react";
import { Icon } from "@/components/ui/icon";
import { Reveal } from "@/components/ui/reveal";
import { services } from "@/lib/constants";

export function ServicesSection() {
  return (
    <section id="services" className="section-padding relative bg-white">
      <div className="container-premium relative">
        <div className="mx-0 max-w-3xl text-left">
          <Reveal y={14}>
            <p className="eyebrow">Услуги</p>
          </Reveal>
          <Reveal delay={0.08} y={18}>
            <h2 className="mt-4 font-display text-4xl font-black leading-[1.04] tracking-[0] text-graphite md:text-5xl">
              Комплекс строительных работ с одним ответственным подрядчиком
            </h2>
          </Reveal>
          <Reveal delay={0.16} y={18}>
            <p className="mt-5 text-base leading-8 text-steel md:text-lg">
              Закрываем критичные задачи на объекте: кровля, ремонт, демонтаж, монтаж и
              промышленные работы с понятной сметой и контролем качества.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={0.22 + index * 0.07} y={32}>
              <article className="group relative h-full overflow-hidden rounded-[1.6rem] border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-[0_28px_70px_rgba(17,24,39,0.12)]">
                <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-accent/8 blur-3xl transition-opacity group-hover:opacity-100 md:opacity-0" />
                <div className="relative flex items-start justify-between gap-6">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-accent-soft text-accent transition-transform duration-300 group-hover:scale-105">
                    <Icon name={service.icon} className="h-6 w-6" />
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-slate-300 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent" />
                </div>
                <p className="mt-8 text-xs font-extrabold uppercase tracking-[0.16em] text-accent">
                  {service.metric}
                </p>
                <h3 className="mt-3 font-display text-2xl font-black leading-tight text-graphite">
                  {service.title}
                </h3>
                <p className="mt-4 text-base leading-8 text-steel">{service.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

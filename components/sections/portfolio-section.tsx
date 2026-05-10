import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { portfolio } from "@/lib/constants";

export function PortfolioSection() {
  return (
    <section id="portfolio" className="section-padding bg-white">
      <div className="container-premium">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Портфолио"
              title="Объекты, где важны техническая дисциплина и результат"
              description="Показываем формат задач, которые решает команда: от ремонта кровли до монтажа и подготовки площадки."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-sm text-sm font-bold leading-7 text-steel">
              В фокусе не витрина, а измеримый итог: устраненные риски, готовые конструкции и
              подготовленные площадки.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {portfolio.map((project, index) => (
            <Reveal key={project.title} delay={index * 0.06}>
              <article className="group relative min-h-[520px] overflow-hidden rounded-[1.8rem] bg-graphite shadow-[0_30px_90px_rgba(17,24,39,0.14)]">
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="industrial-image object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/42 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <div className="mb-6 flex items-center">
                    <span className="rounded-full border border-white/18 bg-white/12 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.14em] backdrop-blur">
                      {project.type}
                    </span>
                  </div>
                  <h3 className="font-display text-3xl font-black leading-tight">{project.title}</h3>
                  <div className="mt-6 rounded-2xl border border-white/12 bg-white/10 p-4 backdrop-blur">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/55">
                      Результат
                    </p>
                    <p className="mt-2 text-sm font-bold leading-6 text-white/82">
                      {project.result}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

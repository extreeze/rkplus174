import Image from "next/image";
import { Icon } from "@/components/ui/icon";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { trustPoints } from "@/lib/constants";

export function TrustSection() {
  return (
    <section className="section-padding">
      <div className="container-premium grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-white bg-white p-3 shadow-[0_30px_90px_rgba(17,24,39,0.12)]">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.55rem]">
              <Image
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=82"
                alt="Современное промышленное здание как результат строительных работ"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="industrial-image object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-graphite/44 to-transparent" />
              <div className="absolute bottom-6 left-6 rounded-[1.25rem] border border-white/18 bg-white/14 p-5 text-white backdrop-blur-md">
                <p className="font-display text-3xl font-black">Прозрачность</p>
                <p className="mt-2 text-sm font-bold text-white/72">договор · смета · контроль</p>
              </div>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <SectionHeading
              eyebrow="Доверие"
              title="Премиальный сервис начинается с управляемости"
              description="Заказчик должен понимать, что происходит на объекте, сколько это стоит и какой результат он получает на выходе."
            />
          </Reveal>
          <div className="mt-8 grid gap-4">
            {trustPoints.map((point, index) => (
              <Reveal key={point.title} delay={index * 0.05}>
                <article className="flex gap-5 rounded-[1.45rem] border border-slate-200 bg-white/78 p-5 shadow-sm backdrop-blur">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-accent-soft text-accent">
                    <Icon name={point.icon} className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-black text-graphite">{point.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-steel">{point.description}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

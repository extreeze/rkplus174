import { Icon } from "@/components/ui/icon";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { advantages } from "@/lib/constants";

export function AdvantagesSection() {
  return (
    <section id="advantages" className="section-padding">
      <div className="container-premium">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <Reveal>
            <div className="sticky top-28">
              <SectionHeading
                eyebrow="Преимущества"
                title="Системный подход вместо стихийной стройки"
                description="На сложном объекте важны не обещания, а управляемый процесс: смета, сроки, безопасность, контроль узлов и понятная приемка."
              />
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {advantages.map((advantage, index) => (
              <Reveal key={advantage.title} delay={index * 0.045}>
                <article className="min-h-64 rounded-[1.45rem] border border-slate-200 bg-white/76 p-6 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl">
                  <div className="flex items-center justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-graphite text-white">
                      <Icon name={advantage.icon} className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs font-bold text-slate-400">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-7 font-display text-xl font-black text-graphite">
                    {advantage.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-steel">{advantage.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

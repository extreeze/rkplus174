import { Quote } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { reviews } from "@/lib/constants";

export function ReviewsSection() {
  return (
    <section className="section-padding bg-white">
      <div className="container-premium">
        <Reveal>
          <SectionHeading
            eyebrow="Отзывы"
            title="Спокойная работа на объекте видна в деталях"
            description="Отзывы сформулированы как реальные сценарии: быстрый осмотр, понятная смета, дисциплина на площадке и аккуратная сдача."
            align="center"
          />
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {reviews.map((review, index) => (
            <Reveal key={review.author} delay={index * 0.06}>
              <article className="h-full rounded-[1.55rem] border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-7 shadow-sm">
                <Quote className="h-8 w-8 text-accent" />
                <p className="mt-7 text-base leading-8 text-steel">«{review.text}»</p>
                <div className="mt-8 border-t border-slate-200 pt-5">
                  <p className="font-display text-lg font-black text-graphite">{review.author}</p>
                  <p className="mt-1 text-sm font-bold text-steel">{review.role}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

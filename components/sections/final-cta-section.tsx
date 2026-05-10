import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { contacts } from "@/lib/constants";

export function FinalCtaSection() {
  return (
    <section id="contact" className="relative overflow-hidden bg-white py-20 md:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(11,61,145,0.18),transparent_35rem)]" />
      <div className="container-premium relative">
        <Reveal>
          <div className="overflow-hidden rounded-[2rem] bg-graphite p-7 text-white shadow-[0_30px_100px_rgba(17,24,39,0.2)] md:p-12 lg:p-16">
            <div className="grid gap-10 lg:grid-cols-[1fr_0.7fr] lg:items-end">
              <div>
                <p className="eyebrow text-blue-200">Финальный шаг</p>
                <h2 className="mt-5 max-w-4xl font-display text-4xl font-black leading-[1.02] tracking-[0] md:text-6xl">
                  Нужна кровля, демонтаж или строительные работы под ключ?
                </h2>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
                  Опишите объект, сроки и задачу. Мы быстро разберем вводные, подскажем оптимальный
                  маршрут и подготовим следующий шаг для сметы.
                </p>
              </div>

              <div className="rounded-[1.5rem] border border-white/12 bg-white/[0.07] p-5 backdrop-blur">
                <a href={contacts.phoneHref} className="flex items-center gap-4">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-graphite">
                    <Phone className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-white/56">Позвонить</span>
                    <span className="block font-display text-2xl font-black">{contacts.phone}</span>
                  </span>
                </a>
                <div className="mt-6 grid gap-3">
                  <Button
                    asChild
                    variant="secondary"
                    size="lg"
                    className="w-full bg-white text-graphite hover:bg-blue-50"
                  >
                    <a href={contacts.telegram} target="_blank" rel="noreferrer">
                      <MessageCircle className="h-5 w-5" />
                      Telegram
                    </a>
                  </Button>
                  <Button asChild size="lg" className="w-full">
                    <a href={contacts.whatsapp} target="_blank" rel="noreferrer">
                      Получить смету
                      <ArrowRight className="h-5 w-5" />
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

import { ArrowRight, CheckCircle2, MessageCircle, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroVideo } from "@/components/ui/HeroVideo";
import { contacts } from "@/lib/constants";

const heroVideoSrc = "/videos/hero-roof.mp4";
const heroPosterSrc = "/images/hero-roof-poster.webp";

const trustItems = [
  "Работаем с промышленными объектами",
  "Выезд на объект",
  "Расчёт сметы"
] as const;

export function Hero() {
  return (
    <section id="hero" className="relative isolate overflow-hidden bg-graphite text-white">
      <HeroVideo videoSrc={heroVideoSrc} posterSrc={heroPosterSrc} />

      <div className="container-premium relative z-10 flex min-h-[100svh] items-center pb-12 pt-24 md:pb-16 md:pt-28">
        <div className="max-w-5xl py-4">
          <p
            className="hero-reveal inline-flex max-w-full items-center gap-2 rounded-lg border border-white/18 bg-white/10 px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0] text-white/88 shadow-[0_18px_60px_rgba(0,0,0,0.2)]"
          >
            <ShieldCheck className="h-4 w-4 text-blue-100" />
            Кровля · ремонт · монтаж · демонтаж
          </p>

          <h1
            className="hero-reveal mt-6 max-w-5xl break-words font-display text-3xl font-black leading-[1.02] tracking-[0] text-white drop-shadow-[0_18px_42px_rgba(0,0,0,0.34)] [animation-delay:80ms] sm:text-5xl sm:leading-[0.98] md:text-6xl xl:text-7xl"
          >
            Надёжные кровельные и строительные работы для промышленных объектов
          </h1>

          <p
            className="hero-reveal mt-5 max-w-3xl text-lg leading-8 text-white/78 [animation-delay:150ms] md:text-xl md:leading-9"
          >
            РК-Плюс 174 выполняет кровельные, ремонтные, монтажные и демонтажные работы с
            акцентом на сроки, безопасность и инженерное качество.
          </p>

          <div
            className="hero-reveal mt-7 flex flex-col gap-3 [animation-delay:230ms] sm:flex-row sm:items-center"
          >
            <Button asChild size="lg" className="w-full sm:w-auto">
              {/* TODO: add VK/MAX contact links. */}
              <a href={contacts.telegram} target="_blank" rel="noreferrer">
                <MessageCircle className="h-5 w-5" />
                Обсудить проект
              </a>
            </Button>
            <Button
              asChild
              variant="secondary"
              size="lg"
              className="w-full border-white/24 bg-white/12 !text-white shadow-[0_18px_60px_rgba(0,0,0,0.18)] backdrop-blur-none hover:border-white/40 hover:bg-white/18 sm:w-auto"
            >
              <a href="#services">
                Посмотреть услуги
                <ArrowRight className="h-5 w-5" />
              </a>
            </Button>
          </div>

          <div
            className="hero-reveal mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-bold leading-6 text-white/76 [animation-delay:300ms]"
          >
            {trustItems.map((item) => (
              <span key={item} className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-blue-100" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

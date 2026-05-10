import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from "@/components/ui/accordion";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { faq } from "@/lib/constants";

export function FaqSection() {
  return (
    <section id="faq" className="section-padding">
      <div className="container-premium grid gap-10 lg:grid-cols-[0.86fr_1.14fr]">
        <Reveal>
          <SectionHeading
            eyebrow="FAQ"
            title="Коротко о ключевых вопросах перед стартом"
            description="Собрали то, что обычно важно заказчику до выезда на объект и подготовки сметы."
          />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-[1.7rem] border border-slate-200 bg-white/84 px-6 shadow-sm backdrop-blur md:px-8">
            <Accordion type="single" collapsible defaultValue="item-0">
              {faq.map((item, index) => (
                <AccordionItem key={item.question} value={`item-${index}`}>
                  <AccordionTrigger>{item.question}</AccordionTrigger>
                  <AccordionContent>{item.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

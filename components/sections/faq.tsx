import { Reveal } from "@/components/animations/reveal";
import { SectionHeading } from "@/components/sections/section-heading";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { faqs } from "@/lib/data";

export function FAQSection() {
  return (
    <section className="section-padding bg-ivory">
      <div className="site-container">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions sophisticated investors ask before allocating capital."
        />
        <Reveal className="mx-auto mt-12 max-w-4xl rounded-[8px] border border-navy/8 bg-white px-6 shadow-luxury sm:px-8">
          <Accordion type="single" collapsible defaultValue="item-0">
            {faqs.map((faq, index) => (
              <AccordionItem value={`item-${index}`} key={faq.question}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}

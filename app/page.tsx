import { AboutSection } from "@/components/sections/about";
import { BlogSection } from "@/components/sections/blog";
import { ContactSection } from "@/components/sections/contact";
import { FAQSection } from "@/components/sections/faq";
import { FeaturedProperties } from "@/components/sections/featured-properties";
import { HeroSection } from "@/components/sections/hero";
import { InvestmentCategories } from "@/components/sections/investment-categories";
import { InvestmentProcess } from "@/components/sections/investment-process";
import { LeadershipSection } from "@/components/sections/leadership";
import { LogoMarquee } from "@/components/sections/logo-marquee";
import { StatisticsSection } from "@/components/sections/statistics";
import { TestimonialsSection } from "@/components/sections/testimonials";
import { WhyChooseUs } from "@/components/sections/why-choose-us";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <LogoMarquee />
      <AboutSection />
      <FeaturedProperties />
      <InvestmentCategories />
      <WhyChooseUs />
      <StatisticsSection />
      <InvestmentProcess />
      <TestimonialsSection />
      <LeadershipSection />
      <BlogSection />
      <FAQSection />
      <ContactSection />
    </main>
  );
}

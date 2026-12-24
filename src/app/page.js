import Hero from "@/components/Hero";
import FeaturedItems from "@/components/FeaturedItems";
import Categories from "@/components/Categories";
import HowItWorks from "@/components/HowItWorks";
import WhyChoose from "@/components/WhyChoose";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedItems />
      <Categories />
      <HowItWorks />
      <WhyChoose />
    </>
  );
}
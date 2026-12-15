import Categories from "@/components/Categories";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import WhyChoose from "@/components/WhyChoose";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <Hero></Hero>
      <Categories />
      <WhyChoose />
      <HowItWorks></HowItWorks>
    </div>
  );
}

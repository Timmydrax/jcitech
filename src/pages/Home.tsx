import { Seo } from "@/components/Seo";
import { Hero } from "@/components/home/Hero";
import { CtaBand, FeaturedServices, Intro, WhyUs } from "@/components/home/Sections";

export default function Home() {
  return (
    <>
      <Seo />
      <Hero />
      <Intro />
      <FeaturedServices />
      <WhyUs />
      <CtaBand />
    </>
  );
}

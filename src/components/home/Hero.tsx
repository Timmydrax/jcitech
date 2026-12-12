import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/Reveal";
import { HeroDiagram } from "./HeroDiagram";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section className="border-b border-line bg-surface">
      <div className="container-page grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.15fr_1fr]">
        <Reveal>
          <h1 className="text-4xl font-semibold leading-[1.05] sm:text-5xl lg:text-6xl">
            Technology that scales with your organisation.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed">{site.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg"><Link to="/contact">Start a conversation <ArrowRight /></Link></Button>
            <Button asChild size="lg" variant="outline"><Link to="/services">See what we do</Link></Button>
          </div>
        </Reveal>
        <div className="flex justify-center lg:justify-end"><HeroDiagram /></div>
      </div>
    </section>
  );
}

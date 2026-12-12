import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";

export function PageHeading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <section className="border-b border-line bg-surface">
      <div className="container-page py-14 md:py-20">
        <Reveal>
          <h1 className="max-w-3xl text-4xl font-semibold sm:text-5xl">{title}</h1>
          {children && <p className="mt-5 max-w-2xl text-lg leading-relaxed">{children}</p>}
        </Reveal>
      </div>
    </section>
  );
}

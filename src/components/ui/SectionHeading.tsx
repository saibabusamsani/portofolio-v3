import { Reveal } from "./Reveal";

export function SectionHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <Reveal className="mb-12 text-center">
      <h2 className="text-4xl font-bold md:text-5xl">{title}</h2>
      <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-linear-to-r from-brand-a to-brand-b" />
      {subtitle && <p className="mx-auto mt-5 max-w-2xl text-muted">{subtitle}</p>}
    </Reveal>
  );
}

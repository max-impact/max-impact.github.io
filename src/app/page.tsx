import { Card } from "@/components/Card";
import { CompanySearchForm } from "@/components/CompanySearchForm";

export default function Home() {
  return (
    <main className="flex flex-1 items-center justify-center px-6 py-16">
      <Card floating className="max-w-xl">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          <span className="italic text-accent">Max</span> your impact
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-secondary">
          Find out if your employer matches donations, matches volunteer hours,
          or gives you paid time off to volunteer.
        </p>
        <CompanySearchForm />
      </Card>
    </main>
  );
}

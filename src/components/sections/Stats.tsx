import { stats } from "@/lib/site";

export function Stats() {
  return (
    <section className="border-b border-line bg-cream" aria-label="Datos del estudio">
      <div className="wrap grid gap-6 py-9 md:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.value}>
            <strong className="block font-display text-[1.7rem] text-forest-800">{stat.value}</strong>
            <span className="text-muted">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

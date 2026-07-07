import { Dumbbell, Flame, HeartPulse, Activity, Smile } from "lucide-react";

export function GoalSelector() {
  return (
    <section id="objetivos" className="bg-white px-6 py-14 text-black">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-10 text-center text-4xl font-black uppercase italic">
          Elige tu objetivo
        </h2>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {[
            { title: "Ganar músculo", icon: Dumbbell },
            { title: "Perder grasa", icon: Flame },
            { title: "Mejorar salud", icon: HeartPulse },
            { title: "Rendimiento", icon: Activity },
            { title: "Reducir estrés", icon: Smile },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-xl border border-neutral-300 bg-white p-6 text-center transition hover:-translate-y-1 hover:border-orange-600 hover:shadow-xl"
              >
                <Icon className="mx-auto h-12 w-12 text-orange-600" />
                <h3 className="mt-5 text-lg font-black uppercase">
                  {item.title}
                </h3>
                <div className="mx-auto mt-4 h-1 w-10 bg-orange-600" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
import {
    ClipboardList,
    CalendarDays,
    TrendingUp,
  } from "lucide-react";
  
  export function HowItWorks() {
    return (
      <section className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 flex items-center justify-center gap-4">
            <span className="h-[3px] w-10 bg-orange-500" />
            <h2 className="text-center text-4xl font-black uppercase italic tracking-tight text-black">
              Cómo funciona
            </h2>
            <span className="h-[3px] w-10 bg-orange-500" />
          </div>
  
          <div className="grid grid-cols-1 divide-y md:grid-cols-3 md:divide-x md:divide-y-0">
            {/* Paso 1 */}
  
            <div className="flex items-center gap-6 py-6 md:px-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-500 text-2xl font-black text-white">
                1
              </div>
  
              <div className="flex h-28 w-28 items-center justify-center rounded-full bg-neutral-100">
                <ClipboardList
                  size={54}
                  strokeWidth={2.2}
                  className="text-black"
                />
              </div>
  
              <div>
                <h3 className="text-3xl font-black text-black">
                  Elige tu objetivo
                </h3>
  
                <p className="mt-2 text-lg leading-7 text-neutral-600">
                  Cuéntanos qué quieres lograr y te guiamos.
                </p>
              </div>
            </div>
  
            {/* Paso 2 */}
  
            <div className="flex items-center gap-6 py-6 md:px-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-500 text-2xl font-black text-white">
                2
              </div>
  
              <div className="flex h-28 w-28 items-center justify-center rounded-full bg-neutral-100">
                <CalendarDays
                  size={54}
                  strokeWidth={2.2}
                  className="text-black"
                />
              </div>
  
              <div>
                <h3 className="text-3xl font-black text-black">
                  Sigue tu plan
                </h3>
  
                <p className="mt-2 text-lg leading-7 text-neutral-600">
                  Entrenamientos diseñados para ti, paso a paso.
                </p>
              </div>
            </div>
  
            {/* Paso 3 */}
  
            <div className="flex items-center gap-6 py-6 md:px-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-500 text-2xl font-black text-white">
                3
              </div>
  
              <div className="flex h-28 w-28 items-center justify-center rounded-full bg-neutral-100">
                <TrendingUp
                  size={54}
                  strokeWidth={2.2}
                  className="text-black"
                />
              </div>
  
              <div>
                <h3 className="text-3xl font-black text-black">
                  Ve tus resultados
                </h3>
  
                <p className="mt-2 text-lg leading-7 text-neutral-600">
                  Monitorea tu progreso y supera tus límites.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }
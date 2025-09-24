import { Users, DatabaseZap, Clock } from "lucide-react";

export function ProblemSection() {
  return (
    <section className="w-full bg-white py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
            Fragmented Information When It Matters Most
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            The critical gap between on-the-ground reality and official
            response.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 text-center md:grid-cols-3">
          <div className="flex flex-col items-center">
            <Users className="h-10 w-10 text-red-500" />
            <h3 className="mt-4 text-xl font-bold">Disconnected Communities</h3>
            <p className="mt-2 text-slate-600">
              Critical information is often scattered, and reporting is
              difficult during a crisis.
            </p>
          </div>
          <div className="flex flex-col items-center">
            <DatabaseZap className="h-10 w-10 text-red-500" />
            <h3 className="mt-4 text-xl font-bold">
              Data Overload for Authorities
            </h3>
            <p className="mt-2 text-slate-600">
              Sifting through unreliable data and social media noise delays
              life-saving decisions.
            </p>
          </div>
          <div className="flex flex-col items-center">
            <Clock className="h-10 w-10 text-red-500" />
            <h3 className="mt-4 text-xl font-bold">Delayed Response Times</h3>
            <p className="mt-2 text-slate-600">
              Manual analysis of unvetted reports leads to a slow and
              inefficient emergency response.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

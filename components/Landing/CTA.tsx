import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section className="w-full bg-blue-600 text-white">
      <div className="container mx-auto grid gap-12 px-4 py-20 md:grid-cols-2 md:py-28">
        {/* For Citizens */}
        <div className="text-center md:text-left">
          <h2 className="text-3xl font-bold">Become a Coastal Guardian</h2>
          <p className="mt-4 text-blue-200">
            Join the network of active citizen sensors protecting your
            coastline. Download the app today.
          </p>
          <div className="mt-6 flex justify-center gap-4 md:justify-start">
            {/* Replace with actual store buttons */}
            <button className="rounded-md bg-white px-6 py-3 font-semibold text-blue-600 hover:bg-slate-100">
              App Store
            </button>
            <button className="rounded-md bg-white px-6 py-3 font-semibold text-blue-600 hover:bg-slate-100">
              Google Play
            </button>
          </div>
        </div>

        {/* For Agencies */}
        <div className="text-center md:text-left">
          <h2 className="text-3xl font-bold">Equip Your Team for the Future</h2>
          <p className="mt-4 text-blue-200">
            See how our intelligence platform can revolutionize your operational
            efficiency and response time.
          </p>
          <div className="mt-6 flex justify-center md:justify-start">
            <Link
              href="/dashboard"
              className="inline-flex items-center justify-center rounded-md bg-white px-8 py-3 font-medium text-blue-600 shadow-lg transition-colors hover:bg-slate-100"
            >
              Request a Personalized Demo
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

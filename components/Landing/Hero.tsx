import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "../ui/button";
import { useState } from "react";
import { Dashboard } from "../Dashboard/Dashboard";

export function Hero() {
  const [showdashborad, setShowDashboard] = useState(false);
  const handleClick = () => {
    // setShowDashboard(true)
    //
    window.location.href = "/dashboard";
  };

  return (
    <section className="w-full bg-slate-900 text-white">
      <div className="container mx-auto flex flex-col items-center px-4 py-20 text-center md:py-32">
        <h1 className="text-4xl font-extrabold tracking-tight md:text-6xl lg:text-7xl">
          From Coastal Chaos to Actionable Intelligence
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-slate-300 md:text-xl">
          Our AI-powered platform transforms citizen reports into verified,
          real-time hazard insights for faster, smarter response.
        </p>
        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row">
          <Button
            onClick={handleClick}
            className="inline-flex items-center justify-center rounded-md bg-blue-600 px-8 py-3 font-medium text-white shadow-lg transition-colors hover:bg-blue-700"
          >
            Go to Dashboard
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Link
            href="#features"
            className="inline-flex items-center justify-center rounded-md border border-slate-600 px-8 py-3 font-medium text-slate-300 transition-colors hover:bg-slate-800"
          >
            Learn More
          </Link>
        </div>
      </div>
    </section>
  );
}

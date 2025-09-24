import { Sun, Waves, Mic, Languages, CheckCircle } from "lucide-react";
import Image from "next/image";
function PhoneFrame({ src, alt }: { src: string; alt?: string }) {
  return (
    <div className="relative mx-auto w-[250px] md:w-[280px] lg:w-[320px] rounded-[2.5rem] border-4 border-black bg-black p-2 shadow-2xl">
      {/* Screen */}
      <div className="overflow-hidden rounded-[2rem] bg-white">
        <Image
          src={src}
          alt={alt || "App preview"}
          width={300}
          height={600}
          className="h-auto w-full object-cover"
        />
      </div>

      {/* Camera notch */}
      <div className="absolute top-2 left-1/2 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-black" />
    </div>
  );
}
export function FeaturesForCitizen() {
  return (
    <section className="w-full bg-slate-50 py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
            The Daily Coastal Companion
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            More than an alert. Your daily link to the sea.
          </p>
        </div>

        {/* Feature 1: Daily Utility */}
        <div className="mt-16 grid items-center gap-12 md:grid-cols-2">
          <div>
            <span className="mb-4 inline-block rounded-full bg-blue-100 px-4 py-1 font-semibold text-blue-700">
              Daily Utility
            </span>
            <h3 className="text-2xl font-bold md:text-3xl">
              Stay Informed, Every Day
            </h3>
            <p className="mt-4 text-slate-600">
              We solved the biggest problem with disaster apps: no one uses
              them. Our app provides daily value with tide timings, sea state
              for fishermen, and beach safety status, ensuring it's a trusted
              companion on your phone *before* an emergency.
            </p>
          </div>

          <div className="flex items-center justify-center">
            <PhoneFrame src="https://res.cloudinary.com/dd3wlco6o/image/upload/v1758702874/WhatsApp_Image_2025-09-24_at_12.56.03_e925d79c_t5alco.jpg" />
          </div>
        </div>

        {/* Feature 2: Zero-Barrier Reporting */}
        <div className="mt-20 grid items-center gap-12 md:grid-cols-2">
          <div className="order-1 md:order-2">
            <span className="mb-4 inline-block rounded-full bg-blue-100 px-4 py-1 font-semibold text-blue-700">
              Zero-Barrier Reporting
            </span>
            <h3 className="text-2xl font-bold md:text-3xl">
              Report a Hazard in Seconds
            </h3>
            <p className="mt-4 text-slate-600">
              Our reporting system is designed for everyone, removing language
              and literacy barriers.
            </p>
            <ul className="mt-6 space-y-4">
              <li className="flex items-start">
                <CheckCircle className="mr-3 h-6 w-6 flex-shrink-0 text-green-500" />
                <span>
                  <span className="font-semibold">Simple Icons:</span> Tap
                  large, clear icons to report hazards instantly.
                </span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="mr-3 h-6 w-6 flex-shrink-0 text-green-500" />
                <span>
                  <span className="font-semibold">Voice Powered:</span> Simply
                  speak your report in your local language—Tamil, Bengali, and
                  more.
                </span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="mr-3 h-6 w-6 flex-shrink-0 text-green-500" />
                <span>
                  <span className="font-semibold">Fully Multilingual:</span>{" "}
                  Accessible to fishermen, coastal villagers, and tourists.
                </span>
              </li>
            </ul>
          </div>
          <div className="flex items-center justify-center order-2 md:order-1">
            <PhoneFrame src="https://res.cloudinary.com/dd3wlco6o/image/upload/v1758702874/WhatsApp_Image_2025-09-24_at_12.56.03_e925d79c_t5alco.jpg" />
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { Sun, Waves, Mic, Languages, CheckCircle } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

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
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const feature1TextRef = useRef<HTMLDivElement>(null);
  const feature1PhoneRef = useRef<HTMLDivElement>(null);
  const feature2TextRef = useRef<HTMLDivElement>(null);
  const feature2PhoneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const feature1Text = feature1TextRef.current;
    const feature1Phone = feature1PhoneRef.current;
    const feature2Text = feature2TextRef.current;
    const feature2Phone = feature2PhoneRef.current;

    if (
      !section ||
      !title ||
      !feature1Text ||
      !feature1Phone ||
      !feature2Text ||
      !feature2Phone
    )
      return;

    // Set initial states - elements start off-screen
    gsap.set(title, { opacity: 0, y: 50 });
    gsap.set(feature1Text, { opacity: 0, x: -100 });
    gsap.set(feature1Phone, { opacity: 0, x: 100 });
    gsap.set(feature2Text, { opacity: 0, x: 100 });
    gsap.set(feature2Phone, { opacity: 0, x: -100 });

    // Title animation
    ScrollTrigger.create({
      trigger: title,
      start: "top 80%",
      onEnter: () => {
        gsap.to(title, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
        });
      },
      onLeaveBack: () => {
        gsap.to(title, {
          opacity: 0,
          y: 50,
          duration: 0.5,
          ease: "power2.in",
        });
      },
    });

    // Feature 1 animations
    ScrollTrigger.create({
      trigger: feature1Text,
      start: "top 80%",
      onEnter: () => {
        gsap.to(feature1Text, {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: "power2.out",
        });
      },
      onLeaveBack: () => {
        gsap.to(feature1Text, {
          opacity: 0,
          x: -100,
          duration: 0.5,
          ease: "power2.in",
        });
      },
    });

    ScrollTrigger.create({
      trigger: feature1Phone,
      start: "top 80%",
      onEnter: () => {
        gsap.to(feature1Phone, {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: "power2.out",
          delay: 0.2,
        });
      },
      onLeaveBack: () => {
        gsap.to(feature1Phone, {
          opacity: 0,
          x: 100,
          duration: 0.5,
          ease: "power2.in",
        });
      },
    });

    // Feature 2 animations
    ScrollTrigger.create({
      trigger: feature2Text,
      start: "top 80%",
      onEnter: () => {
        gsap.to(feature2Text, {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: "power2.out",
        });
      },
      onLeaveBack: () => {
        gsap.to(feature2Text, {
          opacity: 0,
          x: 100,
          duration: 0.5,
          ease: "power2.in",
        });
      },
    });

    ScrollTrigger.create({
      trigger: feature2Phone,
      start: "top 80%",
      onEnter: () => {
        gsap.to(feature2Phone, {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: "power2.out",
          delay: 0.2,
        });
      },
      onLeaveBack: () => {
        gsap.to(feature2Phone, {
          opacity: 0,
          x: -100,
          duration: 0.5,
          ease: "power2.in",
        });
      },
    });

    // Cleanup function
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} className="w-full bg-slate-50 py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div ref={titleRef} className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
            The Daily Coastal Companion
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            More than an alert. Your daily link to the sea.
          </p>
        </div>

        {/* Feature 1: Daily Utility */}
        <div className="mt-16 grid items-center gap-12 md:grid-cols-2">
          <div ref={feature1TextRef}>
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

          <div
            ref={feature1PhoneRef}
            className="flex items-center justify-center"
          >
            <PhoneFrame src="https://res.cloudinary.com/dd3wlco6o/image/upload/v1758866097/WhatsApp_Image_2025-09-26_at_00.21.58_d0fe0b3e_vrbai8.jpg" />
          </div>
        </div>

        {/* Feature 2: Zero-Barrier Reporting */}
        <div className="mt-20 grid items-center gap-12 md:grid-cols-2">
          <div ref={feature2TextRef} className="order-1 md:order-2">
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
          <div
            ref={feature2PhoneRef}
            className="flex items-center justify-center order-2 md:order-1"
          >
            <PhoneFrame src="https://res.cloudinary.com/dd3wlco6o/image/upload/v1758702874/WhatsApp_Image_2025-09-24_at_12.56.03_e925d79c_t5alco.jpg" />
          </div>
        </div>
      </div>
    </section>
  );
}

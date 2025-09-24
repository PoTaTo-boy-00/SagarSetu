"use client";

import React from "react";
import { WobbleCard } from "../ui/wobble-card";
import { Satellite, Siren } from "lucide-react";

export function WobbleCardDemo() {
  return (
    <div className="mt-16">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 max-w-7xl mx-auto w-full">
        <WobbleCard
          containerClassName="col-span-1 lg:col-span-2 h-full bg-pink-800 min-h-[500px] lg:min-h-[300px]"
          className=""
        >
          <div className="max-w-xs">
            <h2 className="text-left text-balance text-base md:text-xl lg:text-3xl font-semibold tracking-[-0.015em] text-white">
              Dynamic Hotspot Visualization
            </h2>
            <p className="mt-4 text-left  text-base/6 text-neutral-200">
              Go beyond scattered pins. Our GeoAI reveals evolving hotspots in
              real-time for an at-a-glance understanding.
            </p>
          </div>
          <img
            src="https://res.cloudinary.com/dd3wlco6o/image/upload/v1758700104/Screenshot_2025-09-24_131803_eivymc.png"
            width={500}
            height={500}
            alt="hotspot image"
            className="absolute -right-4 lg:-right-[5%]  filter -bottom-10 object-contain rounded-2xl"
          />
        </WobbleCard>
        <WobbleCard containerClassName="col-span-1 min-h-[300px]">
          <h2 className="max-w-80  text-left text-balance text-base md:text-xl lg:text-3xl font-semibold tracking-[-0.015em] text-white">
            <Siren className="h-8 w-8 " /> Automated Alerts via LLM
          </h2>
          <p className="mt-4 max-w-[26rem] text-left  text-base/6 text-neutral-200">
            Leverage Large Language Models to generate clear, actionable alerts
            from complex data patterns.
          </p>
        </WobbleCard>
        <WobbleCard containerClassName="col-span-1 lg:col-span-3 bg-blue-900 min-h-[500px] lg:min-h-[600px] xl:min-h-[300px]">
          <div className="max-w-sm">
            <h2 className="max-w-sm md:max-w-lg  text-left text-balance text-base md:text-xl lg:text-3xl font-semibold tracking-[-0.015em] text-white">
              Analytics Dashboard
            </h2>
            <p className="mt-4 max-w-[26rem] text-left  text-base/6 text-neutral-200">
              Comprehensive analytics dashboard to track report trends, user
              engagement, sentiment and response effectiveness over time.
            </p>
          </div>
          <img
            src="https://res.cloudinary.com/dd3wlco6o/image/upload/v1758700391/Screenshot_2025-09-24_132255_lgfgk2.png"
            width={600}
            height={500}
            alt="linear demo image"
            className="absolute -right-10 md:-right-[10%] lg:-right-[0%] -bottom-0 object-contain rounded-2xl"
          />
        </WobbleCard>
        <WobbleCard containerClassName="col-span-1 min-h-[300px]">
          <h2 className="max-w-80  text-left text-balance text-base md:text-xl lg:text-3xl font-semibold tracking-[-0.015em] text-white">
            <Satellite className="h-8 w-8 " /> Satellite Integration
          </h2>
          <p className="mt-4 max-w-[26rem] text-left  text-base/6 text-neutral-200">
            Seamlessly integrate satellite data for comprehensive coastal
            analysis and predictive modeling.
          </p>
        </WobbleCard>
        <WobbleCard
          containerClassName="col-span-1 lg:col-span-2 h-full bg-pink-800 min-h-[500px] lg:min-h-[300px]"
          className=""
        >
          <div className="max-w-xs">
            <h2 className="text-left text-balance text-base md:text-xl lg:text-3xl font-semibold tracking-[-0.015em] text-white">
              Data Export Capability
            </h2>
            <p className="mt-4 text-left  text-base/6 text-neutral-200">
              Easily export raw and processed data for offline analysis and
              reporting.
            </p>
          </div>
          <img
            src="https://res.cloudinary.com/dd3wlco6o/image/upload/v1758700993/Screenshot_2025-09-24_133256_xbsgsl.png"
            width={520}
            height={500}
            alt="hotspot image"
            className="absolute -right-4 lg:-right-[5%]  filter -bottom-5 object-contain rounded-2xl"
          />
        </WobbleCard>
        <WobbleCard containerClassName="col-span-1 lg:col-span-3 bg-blue-900 min-h-[500px] lg:min-h-[600px] xl:min-h-[300px]">
          <div className="max-w-sm">
            <h2 className="max-w-sm md:max-w-lg  text-left text-balance text-base md:text-xl lg:text-3xl font-semibold tracking-[-0.015em] text-white">
              AI Chatbot for Insights
            </h2>
            <p className="mt-4 max-w-[26rem] text-left  text-base/6 text-neutral-200">
              Ask questions in plain language and get immediate answers from
              your data without complex dashboards.
            </p>
          </div>
          <img
            src="https://res.cloudinary.com/dd3wlco6o/image/upload/v1758701398/Screenshot_2025-09-24_133940_xbxoot.png"
            width={600}
            height={500}
            alt="linear demo image"
            className="absolute -right-10 md:-right-[10%] lg:-right-[0%] -bottom-0 object-contain rounded-2xl"
          />
        </WobbleCard>
      </div>
    </div>
  );
}

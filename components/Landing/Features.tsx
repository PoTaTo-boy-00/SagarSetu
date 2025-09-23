import {
  Map,
  Bot,
  LayoutDashboard,
  Siren,
  Download,
  Waves,
  Satellite,
  AlertTriangle,
} from "lucide-react";
import { BentoGrid, BentoGridItem } from "../ui/bento-grid";

const features = [
  {
    icon: <Map className="h-8 w-8 text-blue-600" />,
    title: "Dynamic Hotspot Visualization",
    description:
      "Go beyond scattered pins. Our GeoAI reveals evolving hotspots in real-time for an at-a-glance understanding.",
    imageQuery: "coastal map with dynamic hotspots and data visualization",
  },
  {
    icon: <LayoutDashboard className="h-8 w-8 text-blue-600" />,
    title: "Analytics Dashboard", // Fixed typo from "Dashborad" to "Dashboard"
    description:
      "Comprehensive analytics dashboard to track report trends, user engagement, sentiment and response effectiveness over time.",
    imageQuery: "modern analytics dashboard with charts and coastal data",
  },
  {
    icon: <Bot className="h-8 w-8 text-blue-600" />,
    title: "AI Chatbot for Insights",
    description:
      "Ask questions in plain language and get immediate answers from your data without complex dashboards.",
    imageQuery: "AI chatbot interface with coastal intelligence data",
  },
  {
    icon: <Siren className="h-8 w-8 text-blue-600" />,
    title: "Automated Alerts via LLM",
    description:
      "Leverage Large Language Models to generate clear, actionable alerts from complex data patterns.",
    imageQuery: "alert notification system with coastal monitoring data",
  },
  {
    icon: <Download className="h-8 w-8 text-blue-600" />,
    title: "Data Export Capability",
    description:
      "Easily export raw and processed data for offline analysis and reporting.",
    imageQuery: "data export interface with coastal intelligence reports",
  },
  // {
  //   icon: <Waves className="h-8 w-8 text-blue-600" />,
  //   title: "Real-time Coastal Monitoring",
  //   description:
  //     "Monitor coastal conditions in real-time with advanced sensors and satellite imagery integration.",
  //   imageQuery: "real-time coastal monitoring with waves and sensors",
  // },
  {
    icon: <Satellite className="h-8 w-8 text-blue-600" />,
    title: "Satellite Integration",
    description:
      "Seamlessly integrate satellite data for comprehensive coastal analysis and predictive modeling.",
    imageQuery: "satellite imagery of coastal areas with data overlays",
  },
  // {
  //   icon: <AlertTriangle className="h-8 w-8 text-blue-600" />,
  //   title: "Risk Assessment Engine",
  //   description:
  //     "Advanced risk assessment algorithms to predict and prevent coastal hazards before they occur.",
  //   imageQuery: "risk assessment visualization with coastal hazard mapping",
  // },
];

export function Features() {
  return (
    <section
      id="features"
      className="w-full bg-gradient-to-b from-slate-50 to-white py-20 md:py-28"
    >
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl text-balance">
            An All-In-One Coastal Intelligence Platform
          </h2>
          <p className="mt-4 text-lg text-slate-600 text-pretty">
            From data collection to decision-making, our platform provides the
            tools you need to protect your coastlines.
          </p>
        </div>

        <div className="mt-16">
          <BentoGrid className="lg:grid-cols-3 xl:grid-cols-4">
            {features.map((feature, i) => (
              <BentoGridItem
                key={i}
                icon={feature.icon}
                title={feature.title}
                // header-{<Skeleton className="h-8 w-8 text-blue-600" />}
                description={feature.description}
                className={cn(
                  i === 0 && "lg:col-span-2", // First item spans 2 columns
                  // i === 3 && "lg:col-span-2" // Fourth item spans 2 columns
                  i === 4 && "lg:col-span-2" // Seventh item spans 2 columns
                )}
              />
            ))}
          </BentoGrid>
        </div>
      </div>
    </section>
  );
}

import { cn } from "@/lib/utils";
import { Skeleton } from "../ui/skeleton";

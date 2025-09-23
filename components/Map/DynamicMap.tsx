// components/DynamicMap.tsx
import dynamic from "next/dynamic";

const MapComponent = dynamic(() => import("./Maps"), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-full bg-gray-100">
      <div className="text-lg">Loading map...</div>
    </div>
  ),
});

export function DynamicMap(props: any) {
  return <MapComponent {...props} />;
}

'use client';

interface SocialMediaHeatmapProps {
  isVisible: boolean;
}

const heatmapData = [
  { lat: 13.0827, lng: 80.2707, intensity: 0.9, mentions: 156 },
  { lat: 15.2993, lng: 74.1240, intensity: 0.7, mentions: 89 },
  { lat: 9.9312, lng: 76.2673, intensity: 0.6, mentions: 67 },
  { lat: 17.6868, lng: 83.2185, intensity: 0.8, mentions: 123 },
  { lat: 11.9416, lng: 79.8083, intensity: 0.5, mentions: 45 },
  { lat: 12.9716, lng: 77.5946, intensity: 0.4, mentions: 34 },
];

export function SocialMediaHeatmap({ isVisible }: SocialMediaHeatmapProps) {
  if (!isVisible) return null;

  return (
    <>
      {heatmapData.map((point, index) => {
        const mapX = (point.lng - 68) * 8 + 200;
        const mapY = (20 - point.lat) * 15 + 100;
        const size = 20 + (point.intensity * 30);
        
        return (
          <div key={index}>
            {/* Heatmap blob */}
            <div
              className="absolute rounded-full pointer-events-none"
              style={{
                left: `${mapX - size/2}px`,
                top: `${mapY - size/2}px`,
                width: `${size}px`,
                height: `${size}px`,
                background: `radial-gradient(circle, rgba(147, 51, 234, ${point.intensity * 0.6}) 0%, rgba(147, 51, 234, 0) 70%)`,
              }}
            />
            
            {/* Mention count indicator */}
            <div
              className="absolute bg-purple-600 text-white text-xs px-2 py-1 rounded-full font-medium"
              style={{
                left: `${mapX - 15}px`,
                top: `${mapY - 10}px`,
              }}
            >
              {point.mentions}
            </div>
          </div>
        );
      })}
      
      {/* Legend */}
      <div className="absolute bottom-20 left-4 bg-white p-3 rounded-lg shadow-lg">
        <h4 className="font-semibold text-sm mb-2">Social Media Activity</h4>
        <div className="space-y-1 text-xs">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-purple-600 opacity-60"></div>
            <span>High Activity (100+ mentions)</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-purple-600 opacity-40"></div>
            <span>Medium Activity (50-100 mentions)</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-purple-600 opacity-20"></div>
            <span>Low Activity (&lt;50 mentions)</span>
          </div>
        </div>
      </div>
    </>
  );
}
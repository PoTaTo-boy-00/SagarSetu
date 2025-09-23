import { useEffect, useRef, useState } from "react";

export function useMapInstance() {
  const [isInitialized, setIsInitialized] = useState(false);
  const mapInstanceRef = useRef<any>(null);

  useEffect(() => {
    return () => {
      // Cleanup on unmount
      if (mapInstanceRef.current) {
        try {
          mapInstanceRef.current.remove();
        } catch (error) {
          console.warn("Error cleaning up map:", error);
        }
        mapInstanceRef.current = null;
      }
      setIsInitialized(false);
    };
  }, []);

  return { isInitialized, setIsInitialized, mapInstanceRef };
}

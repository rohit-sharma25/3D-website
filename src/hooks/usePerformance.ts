import { useState, useEffect } from 'react';

export function usePerformance() {
  const [isLowQuality, setIsLowQuality] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkPerformance = () => {
      // Basic mobile detection via innerWidth
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);

      // HardwareConcurrency is a rough proxy for device power. 
      // Devices with <= 4 logical cores often struggle with heavy 3D.
      const hardwareConcurrency = navigator.hardwareConcurrency || 4;
      const lowPower = hardwareConcurrency <= 4;
      
      setIsLowQuality(mobile || lowPower);
    };

    checkPerformance();
    window.addEventListener('resize', checkPerformance);
    return () => window.removeEventListener('resize', checkPerformance);
  }, []);

  return { isLowQuality, isMobile };
}

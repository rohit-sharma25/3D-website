import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const FRAME_COUNT = 240;

const currentFrame = (index: number) => 
  `/frames/ezgif-frame-${index.toString().padStart(3, '0')}.jpg`;

export function CanvasScrubber() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);

  useEffect(() => {
    // Preload images
    const images: HTMLImageElement[] = [];
    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();
      img.src = currentFrame(i);
      images.push(img);
    }
    imagesRef.current = images;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    // Handle canvas resize
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      render(imagesRef.current[0] || new Image());
    };
    window.addEventListener('resize', resize);
    resize();

    // Render function
    function render(img: HTMLImageElement) {
      if (!canvas || !context || !img || !img.complete || img.naturalWidth === 0) return;
      
      const hRatio = canvas.width / img.width;
      const vRatio = canvas.height / img.height;
      const ratio = Math.max(hRatio, vRatio);
      const centerShift_x = (canvas.width - img.width * ratio) / 2;
      const centerShift_y = (canvas.height - img.height * ratio) / 2;
      
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.drawImage(img, 0, 0, img.width, img.height,
        centerShift_x, centerShift_y, img.width * ratio, img.height * ratio);
    }

    // Load first frame ASAP
    imagesRef.current[0].onload = () => render(imagesRef.current[0]);

    const playhead = { frame: 0 };
    
    // Create scroll trigger
    const trigger = ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top top",
      end: "+=3000",
      scrub: 0.5,
      pin: true,
      animation: gsap.to(playhead, {
        frame: FRAME_COUNT - 1,
        snap: "frame",
        ease: "none",
        onUpdate: () => render(imagesRef.current[playhead.frame])
      })
    });

    return () => {
      window.removeEventListener('resize', resize);
      trigger.kill();
    };
  }, []);

  // Parallax effect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      gsap.to(canvas, {
        x: x,
        y: y,
        duration: 1,
        ease: "power2.out"
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div ref={containerRef} className="h-screen w-full relative bg-background overflow-hidden">
      <canvas 
        ref={canvasRef} 
        className="w-full h-full object-cover scale-105"
      />
      <div className="absolute inset-0 bg-background/30 mix-blend-multiply" />
    </div>
  );
}

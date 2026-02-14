"use client";

import { useScroll, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const TIMELINE_1_COUNT = 300;
const TIMELINE_2_COUNT = 170;
const TOTAL_FRAMES = TIMELINE_1_COUNT + TIMELINE_2_COUNT;

interface ScrollCanvasProps {
  onProgress?: (progress: number) => void;
  onLoaded?: () => void;
}

export default function ScrollCanvas({ onProgress, onLoaded }: ScrollCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const { scrollYProgress } = useScroll();

  // Smooth scroll progress
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Preload images
  useEffect(() => {
    let loadedCount = 0;
    const imgArray: HTMLImageElement[] = [];

    // Helper to format frame number (3 digits)
    const formatFrame = (num: number) => num.toString().padStart(3, "0");

    const preloadImages = async () => {
      const promises: Promise<void>[] = [];

      // Timeline 1
      for (let i = 1; i <= TIMELINE_1_COUNT; i++) {
        const img = new Image();
        img.src = `/sequence/timeline1/ezgif-frame-${formatFrame(i)}.jpg`;
        imgArray.push(img);
        promises.push(
          new Promise((resolve) => {
            img.onload = () => {
              loadedCount++;
              if (onProgress) onProgress(Math.round((loadedCount / TOTAL_FRAMES) * 100));
              resolve();
            };
            img.onerror = () => {
              console.error(`Failed to load image: ${img.src}`);
              loadedCount++;
              if (onProgress) onProgress(Math.round((loadedCount / TOTAL_FRAMES) * 100));
              resolve();
            };
          })
        );
      }

      // Timeline 2
      for (let i = 1; i <= TIMELINE_2_COUNT; i++) {
        const img = new Image();
        img.src = `/sequence/timeline2/ezgif-frame-${formatFrame(i)}.jpg`;
        imgArray.push(img);
        promises.push(
          new Promise((resolve) => {
            img.onload = () => {
              loadedCount++;
              if (onProgress) onProgress(Math.round((loadedCount / TOTAL_FRAMES) * 100));
              resolve();
            };
            img.onerror = () => {
              console.error(`Failed to load image: ${img.src}`);
              loadedCount++;
              if (onProgress) onProgress(Math.round((loadedCount / TOTAL_FRAMES) * 100));
              resolve();
            };
          })
        );
      }

      await Promise.all(promises);
      setImages(imgArray);
      setIsLoaded(true);
      if (onLoaded) onLoaded();
    };

    preloadImages();
  }, []); // Empty dependency array ensures this runs once

  // Render loop
  useEffect(() => {
    if (!isLoaded || !canvasRef.current || images.length === 0) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas dimensions to window size (for high DPI)
    const updateSize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.scale(dpr, dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;

      // Re-render current frame on resize
      // We need to approximate the frame index since smoothProgress might be stale or 0 initially
      const currentProgress = smoothProgress.get();
      const frameIndex = Math.min(
        TOTAL_FRAMES - 1,
        Math.floor(currentProgress * TOTAL_FRAMES)
      );
      renderFrame(frameIndex);
    };

    // Initial draw function
    const renderFrame = (index: number) => {
      const img = images[index];
      if (!img) return;

      const targetWidth = window.innerWidth;
      const targetHeight = window.innerHeight;
      const imgRatio = img.width / img.height;
      const targetRatio = targetWidth / targetHeight;

      let drawWidth, drawHeight;

      if (imgRatio > targetRatio) {
        drawWidth = targetWidth;
        drawHeight = targetWidth / imgRatio;
      } else {
        drawHeight = targetHeight;
        drawWidth = targetHeight * imgRatio;
      }

      const x = (targetWidth - drawWidth) / 2;
      const y = (targetHeight - drawHeight) / 2;

      ctx.clearRect(0, 0, targetWidth, targetHeight);
      ctx.fillStyle = "#050505";
      ctx.fillRect(0, 0, targetWidth, targetHeight);
      ctx.drawImage(img, x, y, drawWidth, drawHeight);
    };

    updateSize();
    window.addEventListener("resize", updateSize);

    // Subscribe to spring changes
    const unsubscribe = smoothProgress.on("change", (latest) => {
      const frameIndex = Math.min(
        TOTAL_FRAMES - 1,
        Math.floor(latest * TOTAL_FRAMES)
      );
      requestAnimationFrame(() => renderFrame(frameIndex));
    });

    // Initial render
    renderFrame(0);

    return () => {
      window.removeEventListener("resize", updateSize);
      unsubscribe();
    };
  }, [isLoaded, images, smoothProgress]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute top-0 left-0 w-full h-full object-cover z-0 pointer-events-none"
    />
  );
}

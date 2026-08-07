"use client";

import React, { useEffect, useState, useRef } from "react";

export default function CustomCursor() {
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [isClicked, setIsClicked] = useState(false);

  // For the trailing dot (outer ring)
  const trailingPos = useRef({ x: -100, y: -100 });
  const requestRef = useRef<number>(0);
  const outerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });

      // Check if hovering over clickable elements
      const target = e.target as HTMLElement;
      // We check if the element has pointer cursor, or is a link/button
      const isPointer = window.getComputedStyle(target).cursor === "pointer" ||
        target.tagName.toLowerCase() === "a" ||
        target.tagName.toLowerCase() === "button" ||
        target.closest("a") ||
        target.closest("button");

      setIsHovering(!!isPointer);
    };

    const handleMouseDown = () => setIsClicked(true);
    const handleMouseUp = () => setIsClicked(false);

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    // Initial position setup to avoid flying cursor from 0,0
    trailingPos.current = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  // Animation loop for the trailing effect
  useEffect(() => {
    const animate = () => {
      // Lerp (linear interpolation) for smooth trailing
      trailingPos.current.x += (mousePos.x - trailingPos.current.x) * 0.15;
      trailingPos.current.y += (mousePos.y - trailingPos.current.y) * 0.15;

      if (outerRef.current) {
        // Apply the transform via CSS style direct manipulation for high performance
        outerRef.current.style.transform = `translate3d(${trailingPos.current.x}px, ${trailingPos.current.y}px, 0) scale(${isClicked ? 1.5 : (isHovering ? 1.2 : 1)})`;
      }

      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [mousePos, isHovering, isClicked]);

  // Don't render on SSR
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => setIsMounted(true), []);
  if (!isMounted) return null;

  return (
    <>
      <style dangerouslySetInnerHTML={{
        __html: `
        * { cursor: none !important; }
      `}} />

      {/* Outer trailing ring */}
      <div
        ref={outerRef}
        className="fixed top-0 left-0 pointer-events-none z-[99999] rounded-full border-[2px] transition-colors duration-300 ease-out flex items-center justify-center"
        style={{
          width: '36px',
          height: '36px',
          marginLeft: '-18px',
          marginTop: '-18px',
          borderColor: isClicked ? '#0E54B1' : '#FFA500',
          backgroundColor: isClicked ? 'rgba(14, 84, 177, 0.2)' : 'transparent',
          transition: 'background-color 0.3s, border-color 0.3s',
          willChange: 'transform'
        }}
      />

      {/* Inner precise dot */}
      <div
        className="fixed top-0 left-0 pointer-events-none z-[100000] rounded-full transition-transform duration-150 ease-out"
        style={{
          width: '8px',
          height: '8px',
          marginLeft: '-4px',
          marginTop: '-4px',
          backgroundColor: '#FFA500',
          transform: `translate3d(${mousePos.x}px, ${mousePos.y}px, 0) scale(${isHovering ? 0 : 1})`,
          willChange: 'transform'
        }}
      />
    </>
  );
}

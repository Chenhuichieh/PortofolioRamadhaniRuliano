"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter, usePathname } from "next/navigation";

const navItems = ["Home", "Contact", "Game", "Software", "Art"];

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [isExpanded, setIsExpanded] = useState(true);
  const [activeTab, setActiveTab] = useState("Home");
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 });
  const navRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleNavigation = (item: string) => {
    setActiveTab(item);
    if (item === "Home") {
      if (pathname === "/") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        router.push("/");
      }
    }
    else if (item === "Contact") {
      window.scrollTo({
        top: document.documentElement.scrollHeight,
        behavior: "smooth"
      });
    }
    else if (item === "Game") router.push("/projects/games");
    else if (item === "Software") router.push("/projects/software");
    else if (item === "Art") router.push("/projects/art");
  };

  // Handle scroll to collapse/expand and pathname changes
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsExpanded(false);
      } else {
        if (pathname === '/') {
          setIsExpanded(true);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    
    // Initial check when pathname changes
    if (pathname !== '/') {
      setIsExpanded(false);
    } else {
      handleScroll();
    }
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  // Calculate indicator position when active tab or expanded state changes
  useEffect(() => {
    if (!isExpanded) return;

    // Small delay to allow CSS transition of container width to settle
    const calculatePosition = () => {
      const activeIndex = navItems.indexOf(activeTab);
      const activeElement = navRefs.current[activeIndex];
      const containerElement = containerRef.current;
      
      if (activeElement && containerElement) {
        setIndicatorStyle({
          left: activeElement.offsetLeft,
          width: activeElement.offsetWidth,
        });
      }
    };

    // Small delay to allow CSS transition of container width to settle
    const timeoutId = setTimeout(calculatePosition, 50);

    // Also recalculate when fonts are ready
    if (document.fonts) {
      document.fonts.ready.then(calculatePosition);
    }

    return () => clearTimeout(timeoutId);
  }, [activeTab, isExpanded]);

  return (
    // Anchor to top right, no centering, apply zoom to match page scaling
    <div 
      className="fixed top-[20px] md:top-[35px] right-[20px] md:right-[50px] z-[999] flex justify-end"
      style={{ zoom: "min(1, calc(100vw / 1440px))" }}
    >
      <div 
        className={`bg-white border-[3px] border-[#0E54B1] flex items-center shadow-lg transition-all duration-300 ease-in-out overflow-hidden origin-right ${
          isExpanded ? "w-[350px] md:w-[531px] h-[62px] pl-4 pr-1" : "w-[62px] h-[62px] justify-center"
        }`}
        style={{ fontFamily: "'Poppins', sans-serif" }}
      >
        <div 
          ref={containerRef}
          className={`flex-1 relative flex items-center justify-around transition-opacity duration-300 h-full ${
            isExpanded ? "opacity-100" : "opacity-0 hidden"
          }`}
        >
          {/* Animated Background Indicator */}
          <div 
            className="absolute top-[45%] h-[40%] bg-[#9FBFF2] z-0 transition-all duration-300 ease-out pointer-events-none"
            style={{
              left: indicatorStyle.width > 0 ? indicatorStyle.left - 6 : 0,
              width: indicatorStyle.width > 0 ? indicatorStyle.width + 12 : 0,
            }}
          />

          {navItems.map((item, index) => (
            <button
              key={item}
              ref={(el) => {
                navRefs.current[index] = el;
              }}
              onClick={() => handleNavigation(item)}
              className={`relative z-10 px-2 py-1 font-bold text-[19px] transition-colors duration-200 hover:text-white ${
                activeTab === item ? "text-[#FFA500]" : "text-[#0E54B1]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <button 
          onClick={() => setIsExpanded(!isExpanded)}
          className={`text-[#0E54B1] hover:text-[#FFA500] transition-colors flex-shrink-0 flex items-center justify-center ${
            isExpanded ? "ml-2 w-[48px] h-[48px]" : "w-full h-full"
          }`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </div>
  );
}

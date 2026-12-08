/* Plum blossom icon
   Source: https://www.svgrepo.com/svg/544968/plum-blossom/
   License: SVG Repo License — https://www.svgrepo.com/page/licensing/ */
   import { useEffect, useRef, useState } from "react";

   // ชี้สิ่งเหล่านี้แล้วดอกไม้จะหมุน
   const CLICKABLE = "a, button, [role='button'], [role='menuitem'], [role='option'], label, select";
   // ชี้ช่องพิมพ์ข้อความแล้วซ่อนดอกไม้ ให้เห็นเคอร์เซอร์ขีดตั้งปกติ
   const TEXT_FIELD = "input, textarea";
   
   export default function FlowerCursor() {
     const cursorRef = useRef(null);
     const [isVisible, setIsVisible] = useState(false);
     const [isSpinning, setIsSpinning] = useState(false);
   
     // ใช้เฉพาะเครื่องที่มีเมาส์ (มือถือ/แท็บเล็ตไม่มีเคอร์เซอร์)
     const hasMouse = window.matchMedia("(pointer: fine)").matches;
   
     useEffect(() => {
       if (!hasMouse) return;
   
       function handleMove(e) {
         // ย้ายดอกไม้ไปตามเมาส์
         cursorRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
         setIsVisible(!e.target.closest(TEXT_FIELD));
         setIsSpinning(Boolean(e.target.closest(CLICKABLE)));
       }
       function handleLeave() {
         setIsVisible(false); // เมาส์ออกนอกหน้าต่าง
       }
   
       window.addEventListener("mousemove", handleMove);
       document.documentElement.addEventListener("mouseleave", handleLeave);
       return () => {
         window.removeEventListener("mousemove", handleMove);
         document.documentElement.removeEventListener("mouseleave", handleLeave);
       };
     }, [hasMouse]);
   
     if (!hasMouse) return null;
   
     return (
       <div
         ref={cursorRef}
         aria-hidden="true"
         className="pointer-events-none fixed top-0 left-0 z-[9999] transition-opacity duration-150"
         style={{ opacity: isVisible ? 1 : 0 }}
       >
         <svg
           viewBox="0 0 1024 1024"
           width="40"
           height="40"
           className={`-translate-x-1/2 -translate-y-1/2 transition-[scale] duration-200 ${
             isSpinning ? "scale-125 motion-safe:animate-spin motion-safe:[animation-duration:1.6s]" : ""
           }`}
         >
           <path
             // colors come from the theme in index.css (no hex here)
             className="fill-primary stroke-card"
             strokeWidth="36"
             d="M860.2 458.03c0-81.24-65.86-147.1-147.1-147.1-17.89 0-35.03 3.2-50.89 9.04 0.06-1.79 0.11-3.58 0.11-5.38 0-81.24-65.86-147.1-147.1-147.1s-147.1 65.86-147.1 147.1c0 1.67 0.04 3.34 0.09 5-15.56-5.6-32.33-8.66-49.82-8.66-81.24 0-147.1 65.86-147.1 147.1 0 66.72 44.43 123.06 105.32 141.07-19.42 24.93-30.98 56.27-30.98 90.31 0 81.24 65.86 147.1 147.1 147.1 51.11 0 96.13-26.07 122.49-65.64 26.36 39.57 71.38 65.64 122.49 65.64 81.24 0 147.1-65.86 147.1-147.1 0-33.93-11.49-65.17-30.79-90.05 61.33-17.73 106.17-74.28 106.17-141.32zM515.5 615c-52.19 0-94.5-42.31-94.5-94.5s42.31-94.5 94.5-94.5 94.5 42.31 94.5 94.5-42.31 94.5-94.5 94.5z"
           />
         </svg>
       </div>
     );
   }
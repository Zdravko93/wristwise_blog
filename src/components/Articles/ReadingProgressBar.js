// "use client";

// import { useEffect, useState } from "react";

// export default function ReadingProgressBar() {
//   const [progress, setProgress] = useState(0);

//   useEffect(() => {
//     const updateScroll = () => {
//       const scrollTop = window.scrollY;
//       const docHeight =
//         document.documentElement.scrollHeight -
//         document.documentElement.clientHeight;

//       const scrolled = (scrollTop / docHeight) * 100;
//       setProgress(scrolled);
//     };

//     window.addEventListener("scroll", updateScroll);
//     return () => window.removeEventListener("scroll", updateScroll);
//   }, []);

//   return (
//     <div className="fixed top-0 left-0 w-full h-1 bg-gray-200 z-50">
//       <div
//         className="h-full bg-black transition-all"
//         style={{ width: `${progress}%` }}
//       />
//     </div>
//   );
// }

"use client";

import { useEffect, useState } from "react";

export default function ReadingProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let ticking = false;

    const updateScroll = () => {
      if (ticking) return;

      ticking = true;

      requestAnimationFrame(() => {
        const scrollTop = window.scrollY;

        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;

        const percentage = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

        setProgress(Math.min(100, Math.max(0, percentage)));

        ticking = false;
      });
    };

    updateScroll();

    window.addEventListener("scroll", updateScroll, {
      passive: true,
    });

    window.addEventListener("resize", updateScroll);

    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  return (
    <div
      className="fixed top-0 left-0 w-full h-[3px] bg-zinc-900/90 z-50"
      role="progressbar"
      aria-label="Article reading progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress)}
    >
      <div
        className="h-full origin-left bg-gradient-to-r from-orange-500 via-orange-400 to-amber-300 shadow-[0_0_8px_rgba(251,146,60,0.55)]"
        style={{
          transform: `scaleX(${progress / 100})`,
        }}
      />
    </div>
  );
}

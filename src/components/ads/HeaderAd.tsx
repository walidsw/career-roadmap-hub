"use client";

import { useEffect, useState } from "react";

export default function HeaderAd() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    // In a real app, you would push to standard AdSense array here
    // e.g., (window.adsbygoogle = window.adsbygoogle || []).push({});
  }, []);

  // Strict min-height to prevent Layout Shift (CLS)
  return (
    <div className="w-full flex justify-center items-center my-6 min-h-[90px] bg-gray-50 dark:bg-gray-900/50 rounded-lg border border-gray-100 dark:border-gray-800 overflow-hidden">
      {!isMounted ? (
        <span className="text-xs text-gray-400">Advertisement Loading...</span>
      ) : (
        <div className="flex flex-col items-center justify-center w-full h-[90px]">
           {/* Replace this div with literal <ins> tag from Google AdSense */}
           <span className="text-xs text-gray-400 mb-1 leading-none">Advertisement</span>
           <div className="w-[728px] max-w-full h-[90px] flex items-center justify-center text-sm text-gray-400">
             [ 728 x 90 Leaderboard Ad ]
           </div>
        </div>
      )}
    </div>
  );
}

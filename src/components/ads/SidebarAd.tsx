"use client";

import { useEffect, useState } from "react";

export default function SidebarAd() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <div className="w-full flex justify-center items-center my-4 min-h-[600px] bg-gray-50 dark:bg-gray-900/50 rounded-lg border border-gray-100 dark:border-gray-800 overflow-hidden sticky top-24">
      {!isMounted ? (
        <span className="text-xs text-gray-400">Advertisement Loading...</span>
      ) : (
        <div className="flex flex-col items-center justify-center w-full h-full">
           <span className="text-xs text-gray-400 mb-2 leading-none">Advertisement</span>
           <div className="w-[300px] h-[600px] flex items-center justify-center text-sm text-gray-400">
             [ 300 x 600 Half Page Ad ]
           </div>
        </div>
      )}
    </div>
  );
}

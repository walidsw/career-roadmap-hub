"use client";

import { useEffect, useState } from "react";

export default function FooterAd() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <div className="w-full flex justify-center items-center min-h-[90px] bg-gray-50 dark:bg-gray-900/50 border-t border-b border-gray-200 dark:border-gray-800 overflow-hidden">
      {!isMounted ? (
        <span className="text-xs text-gray-400">Advertisement Loading...</span>
      ) : (
        <div className="flex flex-col items-center justify-center w-full h-[90px] py-2">
           <span className="text-xs text-gray-400 mb-1 leading-none">Advertisement</span>
           <div className="w-[728px] max-w-full h-[90px] flex items-center justify-center text-sm text-gray-400">
             [ 728 x 90 Horizontal Ad ]
           </div>
        </div>
      )}
    </div>
  );
}

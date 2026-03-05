"use client";

import { useEffect, useState } from "react";

export default function InContentAd() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <div className="w-full flex justify-center items-center my-8 min-h-[250px] bg-gray-50 dark:bg-gray-900/50 rounded-lg border border-gray-100 dark:border-gray-800 overflow-hidden">
      {!isMounted ? (
        <span className="text-xs text-gray-400">Advertisement Loading...</span>
      ) : (
        <div className="flex flex-col items-center justify-center w-full h-full p-4">
           <span className="text-xs text-gray-400 mb-2 leading-none">Advertisement</span>
           <div className="w-full max-w-[728px] h-[250px] flex items-center justify-center text-sm text-gray-400">
             [ Responsive In-Article Ad ]
           </div>
        </div>
      )}
    </div>
  );
}

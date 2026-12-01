"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { recoverOnChunkError } from "@/lib/chunkRecovery";

export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    recoverOnChunkError(error);
  }, [error]);

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-6 py-20 text-center bg-white">
      <h2 className="font-display text-[28px] font-semibold text-[#175883] mb-3">
        Refreshing page assets…
      </h2>
      <p className="font-prose text-[15px] text-[#4B4B4B] max-w-md mb-6">
        A new update was deployed or an asset failed to load. Click below to reload cleanly.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="btn-theme cursor-pointer"
        >
          Reload Page
        </button>
        <button
          type="button"
          onClick={() => reset()}
          className="px-6 py-2.5 rounded-full border-2 border-[#175883]/30 font-display font-semibold text-[15px] text-[#175883] hover:border-[#8AC63C] cursor-pointer"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="px-6 py-2.5 font-display font-medium text-[15px] text-[#4B4B4B] hover:text-[#175883]"
        >
          Back Home
        </Link>
      </div>
    </div>
  );
}

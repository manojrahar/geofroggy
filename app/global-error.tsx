"use client";

import React, { useEffect } from "react";
import { recoverOnChunkError } from "@/lib/chunkRecovery";

export default function GlobalError({
  error,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    recoverOnChunkError(error);
  }, [error]);

  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col items-center justify-center bg-white px-6 text-center text-[#383838]">
        <h2 className="text-2xl font-semibold text-[#175883] mb-3">
          GeoFroggy updated
        </h2>
        <p className="text-sm text-[#4B4B4B] mb-6 max-w-md">
          Please reload to load the latest stylesheets and page assets.
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="rounded-full bg-[#6FA523] px-7 py-2.5 font-semibold text-white cursor-pointer"
        >
          Reload Page
        </button>
      </body>
    </html>
  );
}

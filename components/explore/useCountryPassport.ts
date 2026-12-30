import { useCallback, useEffect, useState } from "react";

type Passport = Record<string, "viewed" | "stamped">;
const key = "geofroggy.countryPassport";

function readPassport(): Passport {
  try {
    const saved = JSON.parse(localStorage.getItem(key) || "{}");
    return saved && typeof saved === "object" ? saved : {};
  } catch {
    return {};
  }
}

export function useCountryPassport(visitedSlug?: string) {
  const [passport, setPassport] = useState<Passport>({});
  const record = useCallback((slug: string, status: Passport[string]) => {
    const current = readPassport();
    if (current[slug] === "stamped" || current[slug] === status) return;
    const next = { ...current, [slug]: status };
    setPassport(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      // Keep the current page's stamp when browser storage is unavailable.
    }
  }, []);

  useEffect(() => {
    const refresh = () => setPassport(readPassport());
    refresh();
    if (visitedSlug) record(visitedSlug, "viewed");
    window.addEventListener("storage", refresh);
    window.addEventListener("pageshow", refresh);
    return () => {
      window.removeEventListener("storage", refresh);
      window.removeEventListener("pageshow", refresh);
    };
  }, [visitedSlug, record]);

  return { passport, stamp: (slug: string) => record(slug, "stamped") };
}

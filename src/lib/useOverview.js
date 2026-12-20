"use client";

import { useEffect, useState } from "react";
import { getOverview } from "@/lib/api";

export function useOverview(path, params = {}) {
  const key = new URLSearchParams(params).toString(); // a plain string, so the effect's dependency is stable
  const [state, setState] = useState({ data: null, loading: true, error: "" });

  useEffect(() => {
    const controller = new AbortController();

    getOverview(path, Object.fromEntries(new URLSearchParams(key)), { signal: controller.signal })
      .then((data) => setState({ data, loading: false, error: "" }))
      .catch((err) => {
        if (err.name !== "AbortError") setState({ data: null, loading: false, error: "Couldn't load the overview." });
      });

    return () => controller.abort();
  }, [path, key]);

  return state;
}
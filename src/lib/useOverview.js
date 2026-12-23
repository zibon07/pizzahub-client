"use client";

import { useEffect, useState } from "react";
import { getAuthedOverview } from "@/lib/authed-api";

export function useOverview(path) {
  const [state, setState] = useState({ data: null, loading: true, error: "" });

  useEffect(() => {
    const controller = new AbortController();

    getAuthedOverview(path, { signal: controller.signal })
      .then((data) => setState({ data, loading: false, error: "" }))
      .catch((err) => {
        if (err.name !== "AbortError") setState({ data: null, loading: false, error: "Couldn't load the overview." });
      });

    return () => controller.abort();
  }, [path]);

  return state;
}
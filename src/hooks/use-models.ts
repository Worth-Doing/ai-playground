"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchModels } from "@/lib/api/client";
import { useModelsStore } from "@/lib/stores/models-store";
import { useEffect } from "react";

export function useModels() {
  const { setModels, setLoading, setError } = useModelsStore();

  const query = useQuery({
    queryKey: ["models"],
    queryFn: fetchModels,
  });

  useEffect(() => {
    setLoading(query.isLoading);
    if (query.data) setModels(query.data);
    if (query.error) setError((query.error as Error).message);
  }, [query.data, query.isLoading, query.error, setModels, setLoading, setError]);

  return query;
}

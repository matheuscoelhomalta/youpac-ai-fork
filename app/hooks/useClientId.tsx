import { useEffect, useState } from "react";

export function useClientId() {
  const [clientId, setClientId] = useState<string | null>(null);

  useEffect(() => {
    try {
      let id = localStorage.getItem("anonClientId");
      if (!id) {
        // Prefer crypto.randomUUID if available
        const newId = (typeof crypto !== "undefined" && (crypto as any).randomUUID)
          ? (crypto as any).randomUUID()
          : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
        id = `anon_${newId}`;
        localStorage.setItem("anonClientId", id);
      }
      setClientId(id);
    } catch {
      // Fallback in environments without localStorage
      setClientId("anon_fallback");
    }
  }, []);

  return clientId;
}


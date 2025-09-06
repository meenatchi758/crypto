import { useEffect, useState } from "react";

export default function useFetch(url, refreshInterval = 10000) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let intervalId;

    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await fetch(url);
        if (!res.ok) throw new Error("Failed to fetch");
        const json = await res.json();
        setData(json);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData(); // Initial fetch
    intervalId = setInterval(fetchData, refreshInterval); // Auto-refresh

    return () => clearInterval(intervalId); // Cleanup
  }, [url, refreshInterval]);

  return { data, loading, error };
}

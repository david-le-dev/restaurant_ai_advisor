"use client";

import { useEffect, useState } from "react";
import HistoryCard from "@/components/HistoryCard";
import LoadingSpinner from "@/components/LoadingSpinner";
import EmptyState from "@/components/EmptyState";
import { getHistory } from "@/services/historyService";

export default function HistoryPage() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHistory = async () => {
      setLoading(true);
      setError("");
      try {
        const data = await getHistory();
        setHistory(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err.message || "Failed to fetch history.");
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  return (
    <section className="container-page">
      <h1 className="mb-4 text-2xl font-bold">Recommendation History</h1>
      {error ? (
        <div className="mb-4 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      ) : null}
      {loading ? (
        <LoadingSpinner text="Loading recommendation history..." />
      ) : history.length === 0 ? (
        <EmptyState
          title="No history yet"
          description="Run at least one recommendation from the chat page."
          actionLabel="Go to Chat"
          actionHref="/chat"
        />
      ) : (
        <div className="space-y-4">
          {history.map((item, index) => (
            <HistoryCard key={item.id || item.created_at || index} record={item} index={index} />
          ))}
        </div>
      )}
    </section>
  );
}

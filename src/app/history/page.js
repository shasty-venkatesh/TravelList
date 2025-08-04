"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function HistoryPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [checklists, setChecklists] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (status === "loading") return;
    
    if (!session?.user) {
      router.push("/");
      return;
    }

    loadChecklistHistory();
  }, [session, status, router]);

  const loadChecklistHistory = async () => {
    try {
      setIsLoading(true);
      const response = await fetch(
        `/api/checklist/history?username=${encodeURIComponent(session.user.username)}&email=${encodeURIComponent(session.user.email)}`
      );
      const data = await response.json();
      
      if (data.success) {
        setChecklists(data.data || []);
      } else {
        setError(data.error || "Failed to load history");
      }
    } catch (error) {
      console.error('Error loading checklist history:', error);
      setError("Failed to load checklist history");
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getTotalItems = (checklistData) => {
    return Object.values(checklistData).reduce((total, items) => total + items.length, 0);
  };

  const getCategoryCounts = (checklistData) => {
    const counts = {};
    Object.entries(checklistData).forEach(([category, items]) => {
      if (items.length > 0) {
        counts[category] = items.length;
      }
    });
    return counts;
  };

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center">
        <div className="text-xl text-stone-600">Loading...</div>
      </div>
    );
  }

  if (!session?.user) {
    return null; // Will redirect to home
  }

  return (
    <div className="min-h-screen bg-stone-50">
      <div className="max-w-6xl mx-auto p-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-stone-800 mb-2">Travel Checklist History</h1>
          <p className="text-stone-600">Welcome back, {session.user.name || session.user.username}!</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
            {error}
          </div>
        )}

        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-xl text-stone-600">Loading your checklist history...</div>
          </div>
        ) : checklists.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📋</div>
            <h2 className="text-2xl font-semibold text-stone-700 mb-2">No Checklists Found</h2>
            <p className="text-stone-600 mb-6">You haven't saved any travel checklists yet.</p>
            <button
              onClick={() => router.push("/")}
              className="bg-amber-300 hover:bg-amber-400 px-6 py-3 text-lg font-semibold text-stone-800 rounded-lg transition-colors"
            >
              Create Your First Checklist
            </button>
          </div>
        ) : (
          <div className="grid gap-6">
            {checklists.map((checklist, index) => (
              <div
                key={checklist._id || index}
                className="bg-white rounded-lg shadow-md p-6 border border-stone-200"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-stone-800">
                      Checklist #{checklists.length - index}
                    </h3>
                    <p className="text-stone-600 text-sm">
                      Created: {formatDate(checklist.createdAt)}
                    </p>
                    {checklist.updatedAt !== checklist.createdAt && (
                      <p className="text-stone-600 text-sm">
                        Updated: {formatDate(checklist.updatedAt)}
                      </p>
                    )}
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-amber-600">
                      {getTotalItems(checklist.checklistData)}
                    </div>
                    <div className="text-sm text-stone-600">Total Items</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-4">
                  {Object.entries(getCategoryCounts(checklist.checklistData)).map(([category, count]) => (
                    <div key={category} className="text-center p-3 bg-stone-50 rounded-lg">
                      <div className="text-lg font-semibold text-stone-800">{count}</div>
                      <div className="text-xs text-stone-600 capitalize">{category}</div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-stone-200 pt-4">
                  <details className="group">
                    <summary className="cursor-pointer text-amber-600 hover:text-amber-700 font-medium">
                      View Details
                    </summary>
                    <div className="mt-4 space-y-4">
                      {Object.entries(checklist.checklistData).map(([category, items]) => {
                        if (items.length === 0) return null;
                        return (
                          <div key={category} className="bg-stone-50 p-4 rounded-lg">
                            <h4 className="font-semibold text-stone-800 capitalize mb-2">{category}</h4>
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                              {items.map((item, itemIndex) => (
                                <div key={itemIndex} className="flex items-center gap-2 text-sm">
                                  <span className="text-green-500">✓</span>
                                  <span className="text-stone-700">{item}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </details>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-8 text-center">
          <button
            onClick={() => router.push("/")}
            className="bg-amber-300 hover:bg-amber-400 px-6 py-3 text-lg font-semibold text-stone-800 rounded-lg transition-colors"
          >
            Create New Checklist
          </button>
        </div>
      </div>
    </div>
  );
} 
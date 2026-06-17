export interface Confession {
  id: string;
  senderName?: string;
  anonymous: boolean;
  recipientName: string;
  recipientBio?: string;
  message?: string;
  revealMode: boolean;
  createdAt: string;
}

// Client-side: save to localStorage + POST to API
export async function saveConfession(confession: Confession): Promise<void> {
  // Save locally for fast retrieval
  if (typeof window !== "undefined") {
    const stored = getLocalStore();
    stored[confession.id] = confession;
    localStorage.setItem("whisperto_confessions", JSON.stringify(stored));
  }

  // Also POST to server-side API (which saves to file on server)
  try {
    await fetch("/api/confessions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(confession),
    });
  } catch (e) {
    // Silently fail — localStorage fallback is sufficient
    console.warn("API save failed, using localStorage fallback", e);
  }
}

// Client-side: get from localStorage first, then fallback to API
export async function getConfession(id: string): Promise<Confession | null> {
  // Try localStorage first (fast path)
  if (typeof window !== "undefined") {
    const stored = getLocalStore();
    if (stored[id]) return stored[id];
  }

  // Fallback: fetch from API
  try {
    const res = await fetch(`/api/confessions/${id}`);
    if (res.ok) {
      const data = await res.json();
      // Cache locally
      if (typeof window !== "undefined" && data) {
        const stored = getLocalStore();
        stored[id] = data;
        localStorage.setItem("whisperto_confessions", JSON.stringify(stored));
      }
      return data;
    }
  } catch (e) {
    console.warn("API fetch failed", e);
  }
  return null;
}

function getLocalStore(): Record<string, Confession> {
  try {
    const raw = localStorage.getItem("whisperto_confessions");
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

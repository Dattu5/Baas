// ─────────────────────────────────────────────────────────────────────────────
// API Configuration — Change base URLs here to point to your backend services
// ─────────────────────────────────────────────────────────────────────────────

const API_CONFIG = {
  USER_SERVICE: "http://localhost:3000/api",
  NOTES_SERVICE: "http://localhost:3000/api",
  NOTIFICATION_SERVICE: "http://localhost:3000/api",
};

// ─── Helper ──────────────────────────────────────────────────────────────────
async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const data = await response.json();
  if (!response.ok) {
    const errorMsg = Array.isArray(data.error)
      ? data.error.join(", ")
      : data.error || "Something went wrong";
    throw new Error(errorMsg);
  }
  return data;
}

// ─── User Service ─────────────────────────────────────────────────────────────
export const userApi = {
  createUser: (payload) =>
    request(`${API_CONFIG.USER_SERVICE}/users`, {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  getAllUsers: () => request(`${API_CONFIG.USER_SERVICE}/users`),
};

// ─── Notes Service ────────────────────────────────────────────────────────────
export const notesApi = {
  createNote: (payload) =>
    request(`${API_CONFIG.NOTES_SERVICE}/notes`, {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  getAllNotes: () => request(`${API_CONFIG.NOTES_SERVICE}/notes`),
};

// ─── Notification Service ─────────────────────────────────────────────────────
export const notificationApi = {
  triggerNotification: (payload) =>
    request(`${API_CONFIG.NOTIFICATION_SERVICE}/notifications/notify`, {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  getAllNotifications: () =>
    request(`${API_CONFIG.NOTIFICATION_SERVICE}/notifications`),
};

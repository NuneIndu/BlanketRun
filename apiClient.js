// apiClient.js — Single Source of Truth for Blanket Run API Contract
const API_BASE = "http://localhost:8080/api";

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
  });

  let data = null;
  try {
    data = await res.json();
  } catch {
    data = null;
  }

  if (!res.ok) {
    const err = new Error(data?.message || `Request failed (${res.status})`);
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}

const api = {
  // Donations
  getDonations: () => request("/donations"),
  addDonation: (payload) =>
    request("/donations", { method: "POST", body: JSON.stringify(payload) }),

  // Shelter Requests
  getRequests: () => request("/requests"),
  createRequest: (payload) =>
    request("/requests", { method: "POST", body: JSON.stringify(payload) }),
  updateRequest: (id, payload) =>
    request(`/requests/${id}`, { method: "PUT", body: JSON.stringify(payload) }),

  // Pickups
  getPickups: () => request("/pickups"),
  claimPickup: (id, volunteerId) =>
    request(`/pickups/${id}/claim`, {
      method: "POST",
      body: JSON.stringify({ volunteerId }),
    }),
  updatePickupStatus: (id, status) =>
    request(`/pickups/${id}/status`, {
      method: "PUT",
      body: JSON.stringify({ status }),
    }),
};
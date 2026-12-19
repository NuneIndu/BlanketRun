
const API_BASE = "http://localhost:8080/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    },
    ...options
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.message || `Request failed: ${response.status}`);
  }

  return data;
}

const api = {
  getDonations: () => request("/donations"),

  addDonation: (payload) =>
    request("/donations", {
      method: "POST",
      body: JSON.stringify(payload)
    }),

  getRequests: () => request("/requests"),

  createRequest: (payload) =>
    request("/requests", {
      method: "POST",
      body: JSON.stringify(payload)
    }),

  updateRequest: (id, payload) =>
    request(`/requests/${id}`, {
      method: "PUT",
      body: JSON.stringify(payload)
    }),

  getPickups: () => request("/pickups"),

  generatePickups: () =>
    request("/matches/generate", {
      method: "POST"
    }),

  claimPickup: (pickup, volunteerName) =>
    request("/pickups", {
      method: "POST",
      body: JSON.stringify({
        id: pickup.id,
        donationId: pickup.donationId,
        shelterName: pickup.shelterName,
        volunteerName: volunteerName,
        quantity: pickup.quantity
      })
    }),

  updatePickupStatus: (id, status) =>
    request(
      `/pickups/${id}/status?status=${encodeURIComponent(status)}`,
      { method: "PUT" }
    )
};

// Persist only volunteerId globally in localStorage
const volunteerSelect = document.getElementById("volunteerSelect");
volunteerSelect.value = localStorage.getItem("blanketRunVolunteerId") || "Volunteer-A";
volunteerSelect.addEventListener("change", () => {
  localStorage.setItem("blanketRunVolunteerId", volunteerSelect.value);
  renderPickups();
});

// Local UI mirror (always overwritten by backend GET via syncAll)
let state = { donations: [], requests: [], pickups: [] };

const MOCK_FALLBACK = {
  donations: [
    { donationId: "DON-101", collectionPoint: "Benz Circle Hub", itemType: "BLANKET", quantity: 30, availableQuantity: 20, location: "Vijayawada", status: "AVAILABLE" }
  ],
  requests: [
    { requestId: "REQ-201", shelterName: "Hope Night Shelter", itemType: "BLANKET", requestedQuantity: 20, reservedQuantity: 10, deliveredQuantity: 0, location: "Vijayawada", status: "PARTIALLY_CLAIMED" }
  ],
  pickups: [
    { pickupId: "PKP-301", donationId: "DON-101", requestId: "REQ-201", volunteerId: null, quantity: 10, status: "AVAILABLE", claimedAt: null }
  ]
};

function showAlert(type, text) {
  const box = document.getElementById("alertBox");
  box.className = `alert alert-${type} alert-dismissible fade show`;
  document.getElementById("alertText").textContent = text;
}
function hideAlert() {
  document.getElementById("alertBox").classList.add("d-none");
}

function setLoading(btn, isLoading, label) {
  if (!btn) return;
  btn.disabled = isLoading;
  btn.textContent = isLoading ? "Processing..." : label;
}

function showTab(tab) {
  ["donations", "requests", "pickups"].forEach((t) => {
    document.getElementById(`tab-${t}`).classList.toggle("d-none", t !== tab);
  });
  hideAlert();
}

// Always re-fetch truth from backend
async function syncAll() {
  const badge = document.getElementById("connectionBadge");
  try {
    const [donations, requests, pickups] = await Promise.all([
      api.getDonations(),
      api.getRequests(),
      api.getPickups(),
    ]);
    state = { donations, requests, pickups };
    badge.className = "badge bg-success";
    badge.textContent = "Backend Connected";
  } catch {
    if (state.donations.length === 0) state = structuredClone(MOCK_FALLBACK);
    badge.className = "badge bg-warning text-dark";
    badge.textContent = "Preview Mode (Offline)";
  }
  renderDonations();
  renderRequests();
  renderPickups();
}

function renderDonations() {
  document.getElementById("donationsTable").innerHTML = state.donations.map((d) => `
    <tr>
      <td><code>${d.donationId}</code></td>
      <td>${d.collectionPoint}</td>
      <td>${d.itemType}</td>
      <td>${d.quantity}</td>
      <td class="fw-bold">${d.availableQuantity}</td>
      <td>${d.location || "Vijayawada"}</td>
      <td><span class="badge ${d.availableQuantity > 0 ? "bg-success" : "bg-secondary"}">${d.status}</span></td>
    </tr>
  `).join("");
}

function renderRequests() {
  document.getElementById("requestsList").innerHTML = state.requests.map((r) => {
    const committed = r.reservedQuantity + r.deliveredQuantity;
    const remaining = Math.max(0, r.requestedQuantity - committed);
    const conflict = r.requestedQuantity < committed;
    return `
      <div class="col-md-6">
        <div class="card h-100 ${conflict ? "border-danger border-2" : "shadow-sm"}">
          <div class="card-body">
            <div class="d-flex justify-content-between">
              <h5>${r.shelterName}</h5>
              <span class="badge ${conflict ? "bg-danger" : "bg-info text-dark"}">
                ${conflict ? "CONFLICT FLAGGED" : r.itemType}
              </span>
            </div>
            <p class="mb-1">
              Requested: <strong>${r.requestedQuantity}</strong> |
              Claimed/In-Transit: <strong>${r.reservedQuantity}</strong> |
              Delivered: <strong>${r.deliveredQuantity}</strong>
            </p>
            <p class="fw-bold text-primary">Remaining Need: ${remaining}</p>
            <div class="input-group input-group-sm">
              <input id="edit-${r.requestId}" type="number" min="0" class="form-control" value="${r.requestedQuantity}" />
              <button id="btn-edit-${r.requestId}" class="btn btn-outline-dark" onclick="handleUpdateRequest('${r.requestId}')">Update Need</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function renderPickups() {
  const activeVolunteer = volunteerSelect.value;
  document.getElementById("pickupsList").innerHTML = state.pickups.map((p) => `
    <div class="col-md-6">
      <div class="card shadow-sm h-100">
        <div class="card-body">
          <div class="d-flex justify-content-between mb-2">
            <h5>Pickup ${p.pickupId}</h5>
            <span class="badge ${p.status === "AVAILABLE" ? "bg-success" : p.status === "DELIVERED" ? "bg-secondary" : "bg-primary"}">${p.status}</span>
          </div>
          <p class="mb-1">Donation: <code>${p.donationId}</code> → Request: <code>${p.requestId}</code></p>
          <p class="mb-1">Quantity: <strong>${p.quantity}</strong></p>
          <p class="mb-3">Claimed By: <strong>${p.volunteerId || "Unclaimed"}</strong></p>
          ${p.status === "AVAILABLE"
            ? `<button id="claim-${p.pickupId}" class="btn btn-primary w-100" onclick="handleClaim('${p.pickupId}')">Claim as ${activeVolunteer}</button>`
            : `<div class="d-flex gap-2">
                <button class="btn btn-sm btn-outline-primary" ${p.status !== "CLAIMED" ? "disabled" : ""} onclick="handleStatus('${p.pickupId}', 'IN_TRANSIT')">Mark In Transit</button>
                <button class="btn btn-sm btn-outline-success" ${p.status === "DELIVERED" ? "disabled" : ""} onclick="handleStatus('${p.pickupId}', 'DELIVERED')">Mark Delivered</button>
              </div>`
          }
        </div>
      </div>
    </div>
  `).join("");
}

async function handleClaim(pickupId) {
  const btn = document.getElementById(`claim-${pickupId}`);
  const volunteerId = volunteerSelect.value;
  setLoading(btn, true, `Claim as ${volunteerId}`);
  try {
    await api.claimPickup(pickupId, volunteerId);
    showAlert("success", `Pickup ${pickupId} claimed by ${volunteerId}.`);
    await syncAll();
  } catch (err) {
    if (err.status === 409) {
      showAlert("danger", err.message || "Sorry, this pickup has already been claimed by another volunteer.");
      await syncAll();
    } else {
      showAlert("warning", `Backend unavailable (${err.message}). Updating locally for preview.`);
      const p = state.pickups.find((x) => x.pickupId === pickupId);
      if (p && p.status === "AVAILABLE") { p.status = "CLAIMED"; p.volunteerId = volunteerId; }
      renderPickups();
    }
  } finally {
    setLoading(btn, false, `Claim as ${volunteerId}`);
  }
}

async function handleUpdateRequest(requestId) {
  const btn = document.getElementById(`btn-edit-${requestId}`);
  const newQty = Number(document.getElementById(`edit-${requestId}`).value);
  setLoading(btn, true, "Update Need");
  try {
    await api.updateRequest(requestId, { requestedQuantity: newQty });
    showAlert("success", "Shelter requirement updated and synced.");
    await syncAll();
  } catch (err) {
    const r = state.requests.find((x) => x.requestId === requestId);
    const committed = r.reservedQuantity + r.deliveredQuantity;
    r.requestedQuantity = newQty;
    showAlert(
      newQty < committed ? "danger" : "warning",
      newQty < committed
        ? `Conflict Flagged: New need (${newQty}) is below ${committed} already claimed/delivered items.`
        : `Updated locally (${err.message}).`
    );
    renderRequests();
  } finally {
    setLoading(btn, false, "Update Need");
  }
}

async function handleStatus(pickupId, status) {
  try {
    await api.updatePickupStatus(pickupId, status);
    showAlert("success", `Pickup ${pickupId} updated to ${status}.`);
    await syncAll();
  } catch {
    const p = state.pickups.find((x) => x.pickupId === pickupId);
    if (p) p.status = status;
    renderPickups();
    showAlert("warning", `Status set to ${status} in preview mode.`);
  }
}

document.getElementById("donationForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const btn = document.getElementById("dSubmitBtn");
  const payload = {
    collectionPoint: document.getElementById("dPoint").value.trim(),
    itemType: document.getElementById("dType").value,
    quantity: Number(document.getElementById("dQty").value),
    location: "Vijayawada",
  };
  setLoading(btn, true, "Add Donation");
  try {
    await api.addDonation(payload);
    showAlert("success", "Donation saved and synced with backend.");
    await syncAll();
  } catch {
    state.donations.unshift({ donationId: `DON-${Math.floor(100 + Math.random() * 900)}`, ...payload, availableQuantity: payload.quantity, status: "AVAILABLE" });
    renderDonations();
    showAlert("warning", "Donation added in preview mode (backend offline).");
  } finally {
    setLoading(btn, false, "Add Donation");
    e.target.reset();
  }
});

document.getElementById("requestForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const btn = document.getElementById("rSubmitBtn");
  const payload = {
    shelterName: document.getElementById("rShelter").value.trim(),
    itemType: document.getElementById("rType").value,
    requestedQuantity: Number(document.getElementById("rQty").value),
    location: "Vijayawada",
  };
  setLoading(btn, true, "Submit Request");
  try {
    await api.createRequest(payload);
    showAlert("success", "Shelter request created and synced.");
    await syncAll();
  } catch {
    state.requests.unshift({ requestId: `REQ-${Math.floor(200 + Math.random() * 800)}`, ...payload, reservedQuantity: 0, deliveredQuantity: 0, status: "OPEN" });
    renderRequests();
    showAlert("warning", "Request added in preview mode (backend offline).");
  } finally {
    setLoading(btn, false, "Submit Request");
    e.target.reset();
  }
});

syncAll();
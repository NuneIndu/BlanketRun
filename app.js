
let state = {
  donations: [],
  requests: [],
  pickups: []
};

let lastMatchFingerprint = null;
let isSyncing = false;

const volunteerSelect = document.getElementById("volunteerSelect");

// Volunteer selection
volunteerSelect.value =
  localStorage.getItem("blanketRunVolunteer") || "Volunteer-A";

volunteerSelect.addEventListener("change", () => {
  localStorage.setItem(
    "blanketRunVolunteer",
    volunteerSelect.value
  );
  renderPickups();
});

// Alert messages
function showAlert(type, message) {
  const box = document.getElementById("alertBox");

  box.className = `alert alert-${type}`;
  document.getElementById("alertText").textContent = message;
}

function hideAlert() {
  document.getElementById("alertBox").classList.add("d-none");
}

// Button loading
function setLoading(button, loading, originalText) {
  if (!button) return;

  button.disabled = loading;
  button.textContent = loading
    ? "Processing..."
    : originalText;
}

// Tab navigation
function showTab(tab) {
  ["donations", "requests", "pickups"].forEach(name => {
    document
      .getElementById(`tab-${name}`)
      .classList.toggle("d-none", name !== tab);
  });

  hideAlert();
}

// Load all backend data
async function syncAll() {
  if (isSyncing) return;

  isSyncing = true;

  const badge = document.getElementById("connectionBadge");

  try {
    const [donations, requests] = await Promise.all([
      api.getDonations(),
      api.getRequests()
    ]);

    // Detect newly added or updated records
    const fingerprint = JSON.stringify({
      donations,
      requests
    });

    if (fingerprint !== lastMatchFingerprint) {
      await api.generatePickups();
      lastMatchFingerprint = fingerprint;
    }

    const pickups = await api.getPickups();

    state = {
      donations,
      requests,
      pickups
    };

    badge.className = "badge bg-success";
    badge.textContent = "Backend Connected";

    renderDonations();
    renderRequests();
    renderPickups();

  } catch (error) {
    badge.className = "badge bg-danger";
    badge.textContent = "Backend Connection Failed";

    showAlert("danger", error.message);

  } finally {
    isSyncing = false;
  }
}

// Display donations
function renderDonations() {
  const table = document.getElementById("donationsTable");

  table.innerHTML = state.donations.map(d => `
        <tr>
            <td><code>${d.id}</code></td>
            <td>${d.donorName}</td>
            <td>${d.itemType}</td>
            <td>${d.quantity}</td>
            <td>${d.location}</td>
        </tr>
    `).join("");

  if (!state.donations.length) {
    table.innerHTML = `
            <tr>
                <td colspan="5" class="text-center">
                    No donations available
                </td>
            </tr>
        `;
  }
}

// Display shelter requests
function renderRequests() {
  const container = document.getElementById("requestsList");

  container.innerHTML = state.requests.map(r => `
        <div class="col-md-6">
            <div class="card shadow-sm h-100">
                <div class="card-body">

                    <div class="d-flex justify-content-between">
                        <h5>${r.shelterName}</h5>
                        <span class="badge bg-info text-dark">
                            ${r.itemType}
                        </span>
                    </div>

                    <p>Requested Quantity:
                        <strong>${r.quantity}</strong>
                    </p>

                    <p>Location: ${r.location}</p>

                    <div class="input-group">
                        <input
                            id="edit-${r.id}"
                            type="number"
                            min="1"
                            class="form-control"
                            value="${r.quantity}"
                        >

                        <button
                            id="btn-${r.id}"
                            class="btn btn-outline-dark"
                            onclick="handleUpdateRequest('${r.id}')"
                        >
                            Update Need
                        </button>
                    </div>

                </div>
            </div>
        </div>
    `).join("");

  if (!state.requests.length) {
    container.innerHTML =
      "<p>No shelter requests available.</p>";
  }
}

// Display active pickups only
function renderPickups() {
  const container = document.getElementById("pickupsList");
  const volunteer = volunteerSelect.value;

  // Remove delivered pickups from display
  const activePickups = state.pickups.filter(
    p => p.status !== "DELIVERED"
  );

  container.innerHTML = activePickups.map(p => `
        <div class="col-md-6">
            <div class="card shadow-sm h-100">
                <div class="card-body">

                    <div class="d-flex justify-content-between mb-3">
                        <h5>Pickup ${p.id}</h5>

                        <span class="badge ${p.status === "AVAILABLE"
      ? "bg-success"
      : "bg-primary"
    }">
                            ${p.status}
                        </span>
                    </div>

                    <p>Donation:
                        <code>${p.donationId}</code>
                    </p>

                    <p>Shelter:
                        <strong>${p.shelterName}</strong>
                    </p>

                    <p>Quantity:
                        <strong>${p.quantity}</strong>
                    </p>

                    <p>Claimed By:
                        <strong>${p.volunteerName || "Unclaimed"}</strong>
                    </p>

                    ${p.status === "AVAILABLE"
      ? `
                            <button
                                id="claim-${p.id}"
                                class="btn btn-primary w-100"
                                onclick="handleClaim('${p.id}')"
                            >
                                Claim as ${volunteer}
                            </button>
                        `
      : p.status === "CLAIMED"
        ? `
                            <button
                                class="btn btn-outline-primary"
                                onclick="handleStatus('${p.id}', 'IN_TRANSIT')"
                            >
                                Mark In Transit
                            </button>
                        `
        : p.status === "IN_TRANSIT"
          ? `
                            <button
                                class="btn btn-outline-success"
                                onclick="handleStatus('${p.id}', 'DELIVERED')"
                            >
                                Mark Delivered
                            </button>
                        `
          : ""
    }

                </div>
            </div>
        </div>
    `).join("");

  if (!activePickups.length) {
    container.innerHTML =
      "<p>No active pickups available.</p>";
  }
}

// Claim pickup
async function handleClaim(pickupId) {
  const pickup = state.pickups.find(
    p => p.id === pickupId
  );

  const volunteer = volunteerSelect.value;

  if (!pickup) return;

  const button = document.getElementById(
    `claim-${pickupId}`
  );

  setLoading(button, true, `Claim as ${volunteer}`);

  try {
    await api.claimPickup(pickup, volunteer);

    showAlert("success", "Pickup claimed successfully.");

    await syncAll();

  } catch (error) {
    showAlert("danger", error.message);
    await syncAll();
  }
}

// Update pickup status
async function handleStatus(pickupId, status) {
  try {
    await api.updatePickupStatus(pickupId, status);

    showAlert(
      "success",
      `Pickup status updated to ${status}.`
    );

    await syncAll();

  } catch (error) {
    showAlert("danger", error.message);
  }
}

// Update shelter request
async function handleUpdateRequest(id) {
  const request = state.requests.find(
    r => r.id === id
  );

  const button = document.getElementById(`btn-${id}`);

  const quantity = Number(
    document.getElementById(`edit-${id}`).value
  );

  if (!request || quantity < 1) {
    showAlert("danger", "Enter a valid quantity.");
    return;
  }

  setLoading(button, true, "Update Need");

  try {
    await api.updateRequest(id, {
      ...request,
      quantity
    });

    lastMatchFingerprint = null;

    showAlert("success", "Shelter request updated.");

    await syncAll();

  } catch (error) {
    showAlert("danger", error.message);

  } finally {
    setLoading(button, false, "Update Need");
  }
}

// Add donation
document
  .getElementById("donationForm")
  .addEventListener("submit", async function (event) {

    event.preventDefault();

    const button = document.getElementById("dSubmitBtn");

    const payload = {
      donorName: document.getElementById("dPoint").value.trim(),
      itemType: document.getElementById("dType").value,
      quantity: Number(document.getElementById("dQty").value),
      location: "Vijayawada"
    };

    setLoading(button, true, "Add Donation");

    try {
      await api.addDonation(payload);

      lastMatchFingerprint = null;

      this.reset();

      showAlert("success", "Donation added successfully.");

      await syncAll();

    } catch (error) {
      showAlert("danger", error.message);

    } finally {
      setLoading(button, false, "Add Donation");
    }
  });

// Add shelter request
document
  .getElementById("requestForm")
  .addEventListener("submit", async function (event) {

    event.preventDefault();

    const button = document.getElementById("rSubmitBtn");

    const payload = {
      shelterName: document.getElementById("rShelter").value.trim(),
      itemType: document.getElementById("rType").value,
      quantity: Number(document.getElementById("rQty").value),
      location: "Vijayawada"
    };

    setLoading(button, true, "Submit Request");

    try {
      await api.createRequest(payload);

      lastMatchFingerprint = null;

      this.reset();

      showAlert("success", "Shelter request added successfully.");

      await syncAll();

    } catch (error) {
      showAlert("danger", error.message);

    } finally {
      setLoading(button, false, "Submit Request");
    }
  });

// Initial loading
syncAll();

// Automatic refresh every 5 seconds
setInterval(() => {
  syncAll();
}, 5000);

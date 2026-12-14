// Clean Hackathon Demo Data (Pre-loaded if localStorage is empty)
const defaultItems = [
  {
    id: 101,
    type: "Found",
    name: "Apple AirPods Pro Case",
    category: "Electronics",
    location: "Central Library",
    description: "White charging case with a small blue silicone cover found on 2nd floor reading table.",
    status: "Pending",
    claims: [],
    date: "2 hours ago"
  },
  {
    id: 102,
    type: "Lost",
    name: "Dell 65W USB-C Charger",
    category: "Electronics",
    location: "Computer Lab 3",
    description: "Black laptop adapter with a yellow tape mark near the plug.",
    status: "Pending",
    claims: [],
    date: "4 hours ago"
  },
  {
    id: 103,
    type: "Found",
    name: "Student ID Card - CSE Dept",
    category: "Documents",
    location: "Main Cafeteria",
    description: "B.Tech 2nd year ID card found near the billing counter.",
    status: "Returned",
    claims: [{ claimant: "Rahul Verma", proof: "Roll No ends with 408" }],
    date: "Yesterday"
  },
  {
    id: 104,
    type: "Lost",
    name: "Casio Scientific Calculator",
    category: "Electronics",
    location: "Lecture Hall B",
    description: "fx-991EX Classwiz calculator with initials 'A.S.' scratched on the back.",
    status: "Pending",
    claims: [],
    date: "Yesterday"
  }
];

let items = JSON.parse(localStorage.getItem("campusFindItems")) || defaultItems;

// DOM Elements
const itemForm = document.getElementById("itemForm");
const itemList = document.getElementById("itemList");
const searchInput = document.getElementById("searchInput");
const typeFilter = document.getElementById("typeFilter");

// Save to LocalStorage & Refresh UI
function saveAndRender() {
  localStorage.setItem("campusFindItems", JSON.stringify(items));
  updateDashboard();
  renderItems();
  renderAdminItems();
}

// Update Main Dashboard & Admin Stats
function updateDashboard() {
  const total = items.length;
  const returned = items.filter(item => item.status === "Returned").length;
  const found = items.filter(item => item.type === "Found").length;
  const lost = items.filter(item => item.type === "Lost").length;
  const pending = items.filter(item => item.status === "Pending").length;
  const totalClaims = items.reduce((sum, item) => sum + item.claims.length, 0);

  document.getElementById("totalCount").textContent = total;
  document.getElementById("returnedCount").textContent = returned;
  document.getElementById("foundCount").textContent = found;
  document.getElementById("lostCount").textContent = lost;
  document.getElementById("claimCount").textContent = totalClaims;

  // Admin Panel Stats
  const adminTotal = document.getElementById("adminTotal");
  if (adminTotal) {
    adminTotal.textContent = total;
    document.getElementById("adminReturned").textContent = returned;
    document.getElementById("adminPending").textContent = pending;
  }
}

// Smart Auto-Match Logic (USP for Hackathon)
function findSmartMatches(newItem) {
  const oppositeType = newItem.type === "Lost" ? "Found" : "Lost";
  const keywords = newItem.name.toLowerCase().split(" ").filter(w => w.length > 2);

  return items.filter(existing => {
    if (existing.type !== oppositeType || existing.status === "Returned") return false;
    const sameCategory = existing.category === newItem.category;
    const sameLocation = existing.location.toLowerCase().includes(newItem.location.toLowerCase()) ||
                         newItem.location.toLowerCase().includes(existing.location.toLowerCase());
    const nameMatch = keywords.some(word => existing.name.toLowerCase().includes(word));

    return (sameCategory && sameLocation) || nameMatch;
  });
}

// Handle Form Submission
itemForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const submitBtn = itemForm.querySelector("button[type='submit']");
  submitBtn.disabled = true; // Prevent accidental double clicks

  const newItem = {
    id: Date.now(),
    type: document.getElementById("type").value,
    name: document.getElementById("name").value.trim(),
    category: document.getElementById("category").value,
    location: document.getElementById("location").value.trim(),
    description: document.getElementById("description").value.trim(),
    status: "Pending",
    claims: [],
    date: "Just now"
  };

  // Check for Smart Matches before adding
  const matches = findSmartMatches(newItem);

  items.unshift(newItem);
  saveAndRender();
  itemForm.reset();

  setTimeout(() => {
    submitBtn.disabled = false;
  }, 800);

  if (matches.length > 0) {
    alert(
      `🎉 SMART MATCH ALERT!\n\nWe found ${matches.length} potential match(es) already reported on campus:\n` +
      `• ${matches[0].name} ($<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>CampusFind | Smart Lost & Found</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>

  <header>
    <h1>🎒 CampusFind</h1>
    <p>Smart Campus Lost & Found Management System</p>
  </header>

  <nav>
    <a href="#home">Home</a>
    <a href="#report">Report Item</a>
    <a href="#items">Browse Items</a>
  </nav>

  <main>
    <section id="home" class="hero">
      <h2>Lost Something on Campus?</h2>
      <p>Let's help you find it!</p>
      <a class="main-button" href="#report">Report an Item</a>
    </section>

    <section id="dashboard">
  <h2>CampusFind Dashboard</h2>

  <div class="dashboard-cards">
    <div class="stat-card">
      <h3>Total Reports</h3>
      <p id="totalCount">0</p>
    </div>

    <div class="stat-card">
      <h3>Returned Items</h3>
      <p id="returnedCount">0</p>
    </div>

    <div class="stat-card">
      <h3>Found Items</h3>
      <p id="foundCount">0</p>
    </div>

    <div class="stat-card">
      <h3>Lost Items</h3>
      <p id="lostCount">0</p>
    </div>

  <div class="stat-card">
      <h3>Claim Requests</h3>
      <p id="claimCount">0</p>
    </div>

</section>

    <section id="report">
      <h2>Report a Lost or Found Item</h2>

      <form id="itemForm">
        <label for="type">Report Type</label>
        <select id="type" required>
          <option value="Lost">Lost Item</option>
          <option value="Found">Found Item</option>
        </select>

        <label for="name">Item Name</label>
        <input id="name" type="text"
          placeholder="Example: Mobile Phone" required>

        <label for="category">Category</label>
        <select id="category" required>
          <option value="">Select category</option>
          <option>Electronics</option>
          <option>Books</option>
          <option>Accessories</option>
          <option>Documents</option>
          <option>Other</option>
        </select>

        <label for="location">Campus Location</label>
        <input id="location" type="text"
          placeholder="Example: Library" required>

        <label for="description">Description</label>
        <textarea id="description"
          placeholder="Describe the item..." required></textarea>

        <button type="submit">Submit Report</button>
      </form>
    </section>

    <section id="items">
      <h2>Recently Reported Items</h2>
      <input
       type="text"
        id="searchInput"
         placeholder="Search by item, category, or location...">
         <select id="typeFilter">
          <option value="All">All Items</option>
          <option value="Lost">Lost Items</option>
          <option value="Found">Found Items</option>
        </select>
      <div id="itemList">
        <p>No reports yet. Add your first item!</p>
      </div>
    </section>
  </main>
<!-- ADMIN PANEL -->
<section id="adminPanel" class="admin-panel" style="display:none;">
    <h2>Admin Panel</h2>
    <p>Manage CampusFind activities.</p>

    <div class="admin-stats">
        <div class="stat-card">
            <h3>Total Reports</h3>
            <p id="adminTotal">0</p>
        </div>

        <div class="stat-card">
            <h3>Returned Items</h3>
            <p id="adminReturned">0</p>
        </div>

        <div class="stat-card">
            <h3>Pending Items</h3>
            <p id="adminPending">0</p>
        </div>
    </div>

    <h3>All Reported Items</h3>
    <div id="adminItems"></div>

    <button onclick="toggleAdmin()">Admin Panel</button>
</section>
  <footer>
    <p>© 2026 CampusFind | Smart Campus Project</p>
  </footer>
  <script src="script.js"></script>
  <script>
function toggleAdmin() {
    const panel = document.getElementById("adminPanel");

    if (panel.style.display === "none") {
        panel.style.display = "block";
    } else {
        panel.style.display = "none";
    }
}
</script>
</body>
</html>{matches[0].type} near ${matches[0].location})\n\nCheck the list below to claim or verify!`
    );
  } else {
    alert("✅ Report submitted successfully!");
  }
});

// Render Public Items List
function renderItems() {
  const query = searchInput.value.toLowerCase().trim();
  const filterType = typeFilter.value;

  const filtered = items.filter(item => {
    const matchesSearch =
      item.name.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query) ||
      item.location.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query);

    const matchesType = filterType === "All" || item.type === filterType;
    return matchesSearch && matchesType;
  });

  if (filtered.length === 0) {
    itemList.innerHTML = `<p>No matching items found. Try a different search or filter.</p>`;
    return;
  }

  itemList.innerHTML = filtered
    .map(item => {
      const isReturned = item.status === "Returned";
      const badgeColor = isReturned
        ? "#16a34a"
        : item.type === "Lost"
        ? "#dc2626"
        : "#2563eb";

      return `
        <div class="item-card" style="border: 1px solid #e2e8f0; border-radius: 10px; padding: 16px; margin-bottom: 14px; background: #fff; box-shadow: 0 2px 6px rgba(0,0,0,0.04);">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
            <span style="background: ${badgeColor}; color: white; padding: 3px 10px; border-radius: 12px; font-size: 12px; font-weight: bold;">
              ${isReturned ? "✓ Returned" : item.type}
            </span>
            <span style="font-size: 12px; color: #64748b;">🕒 ${item.date}</span>
          </div>

          <h3 style="margin: 4px 0 8px 0; color: #0f172a;">${item.name}</h3>
          <p style="margin: 4px 0; font-size: 14px;"><strong>Category:</strong> ${item.category}</p>
          <p style="margin: 4px 0; font-size: 14px;"><strong>Location:</strong> 📍 ${item.location}</p>
          <p style="margin: 4px 0 12px 0; font-size: 14px; color: #334155;"><strong>Description:</strong> ${item.description}</p>

          ${
            item.claims.length > 0 && !isReturned
              ? `<p style="font-size: 13px; color: #d97706; font-weight: bold;">⚠️ ${item.claims.length} Claim Request(s) Under Verification</p>`
              : ""
          }

          <div style="display: flex; gap: 10px; margin-top: 10px;">
            ${
              !isReturned
                ? `<button onclick="requestClaim(${item.id})" style="background: #0284c7; color: white; border: none; padding: 8px 14px; border-radius: 6px; cursor: pointer;">Request Claim</button>
                   <button onclick="markReturned(${item.id})" style="background: #16a34a; color: white; border: none; padding: 8px 14px; border-radius: 6px; cursor: pointer;">Mark as Returned</button>`
                : `<span style="color: #16a34a; font-weight: bold; font-size: 14px;">✅ Case Closed & Returned to Owner</span>`
            }
          </div>
        </div>
      `;
    })
    .join("");
}

// Anti-Fraud Claim Verification Modal (Prompt-based for quick demo)
function requestClaim(id) {
  const item = items.find(i => i.id === id);
  if (!item) return;

  const claimant = prompt(`Claiming: "${item.name}"\n\nEnter your Name & College Roll No:`);
  if (!claimant || !claimant.trim()) return;

  const proof = prompt(
    `Anti-Fraud Ownership Check:\nDescribe a unique mark, wallpaper, or exact detail inside "${item.name}" to prove ownership:`
  );
  if (!proof || !proof.trim()) {
    alert("❌ Claim cancelled. Ownership proof is required.");
    return;
  }

  item.claims.push({
    claimant: claimant.trim(),
    proof: proof.trim()
  });

  saveAndRender();
  alert("✅ Claim request submitted! Admin/Finder can now verify your proof in the Admin Panel.");
}

// Mark Item as Returned
function markReturned(id) {
  const item = items.find(i => i.id === id);
  if (!item) return;

  if (confirm(`Confirm that "${item.name}" has been safely returned to its owner?`)) {
    item.status = "Returned";
    saveAndRender();
  }
}

// Delete Item (Admin Only)
function deleteItem(id) {
  if (confirm("Are you sure you want to delete this report from CampusFind?")) {
    items = items.filter(i => i.id !== id);
    saveAndRender();
  }
}

// Render Admin Panel Items
function renderAdminItems() {
  const adminContainer = document.getElementById("adminItems");
  if (!adminContainer) return;

  adminContainer.innerHTML = items
    .map(
      item => `
      <div style="border: 1px solid #cbd5e1; padding: 12px; margin-bottom: 10px; border-radius: 8px; background: #f8fafc;">
        <strong>${item.name}</strong> (${item.type}) — <em>Status: ${item.status}</em>
        <br><small>📍 ${item.location} | Category: ${item.category}</small>
        ${
          item.claims.length > 0
            ? `<div style="margin-top: 6px; padding: 8px; background: #fef3c7; border-radius: 6px; font-size: 13px;">
                <strong>Claim Verification Proofs:</strong>
                ${item.claims.map(c => `<div>• <b>${c.claimant}:</b> "${c.proof}"</div>`).join("")}
               </div>`
            : ""
        }
        <div style="margin-top: 8px;">
          ${
            item.status !== "Returned"
              ? `<button onclick="markReturned(${item.id})" style="margin-right: 8px; background: #16a34a; color: white; border: none; padding: 5px 10px; border-radius: 4px; cursor: pointer;">Approve & Mark Returned</button>`
              : ""
          }
          <button onclick="deleteItem(${item.id})" style="background: #dc2626; color: white; border: none; padding: 5px 10px; border-radius: 4px; cursor: pointer;">Delete Report</button>
        </div>
      </div>
    `
    )
    .join("");
}

// Search & Filter Event Listeners
searchInput.addEventListener("input", renderItems);
typeFilter.addEventListener("change", renderItems);

// Initial Load
saveAndRender();
// CampusFind browser-only demo.
// Accounts and reports are stored in localStorage.
// Do not use real passwords or sensitive information.

let currentUser = JSON.parse(
  sessionStorage.getItem("campusCurrentUser") || "null"
);

const get = id => document.getElementById(id);

function readData(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || "[]");
  } catch {
    return [];
  }
}

function saveData(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function notify(message) {
  const toast = get("toast");
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(window.toastTimer);

  window.toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3500);
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function showPage(page) {
  if (["report", "dashboard"].includes(page) && !currentUser) {
    notify("Please login first 💜");
    page = "login";
  }

  document.querySelectorAll(".page").forEach(section => {
    section.classList.remove("active");
  });

  get(page).classList.add("active");
  window.scrollTo(0, 0);

  if (page === "explore") renderItems();
  if (page === "dashboard") renderDashboard();
}

function openReport(type) {
  if (!currentUser) {
    notify("Please login to report an item 💖");
    showPage("login");
    return;
  }

  get("itemType").value = type;
  showPage("report");
}

function updateUserUI() {
  get("guestButtons").hidden = Boolean(currentUser);
  get("userButtons").hidden = !currentUser;

  if (currentUser) {
    get("welcomeUser").textContent = "🌸 " + currentUser.name;
    get("dashboardName").textContent =
      "Hello, " + currentUser.name + "! 💖";
  }
}

// REGISTER
get("registerForm").addEventListener("submit", event => {
  event.preventDefault();

  const name = get("regName").value.trim();
  const email = get("regEmail").value.trim().toLowerCase();
  const password = get("regPassword").value;

  if (!name || !email || password.length < 8) {
    notify("Please enter valid details.");
    return;
  }

  const users = readData("campusUsers");

  if (users.some(user => user.email === email)) {
    notify("Email already registered! Please login 💜");
    return;
  }

  const user = {
    id: crypto.randomUUID(),
    name,
    email,
    password
  };

  users.push(user);

  try {
    saveData("campusUsers", users);
  } catch {
    notify("Unable to save account in this browser.");
    return;
  }

  // Demo-only authentication.
  currentUser = {
    id: user.id,
    name: user.name,
    email: user.email
  };

  sessionStorage.setItem(
    "campusCurrentUser",
    JSON.stringify(currentUser)
  );

  get("registerForm").reset();
  updateUserUI();
  notify("Registration successful! 🎉");
  showPage("dashboard");
});

// LOGIN
get("loginForm").addEventListener("submit", event => {
  event.preventDefault();

  const email = get("loginEmail").value.trim().toLowerCase();
  const password = get("loginPassword").value;

  const users = readData("campusUsers");

  const user = users.find(
    account => account.email === email &&
               account.password === password
  );

  if (!user) {
    notify("Incorrect email or password!");
    return;
  }

  currentUser = {
    id: user.id,
    name: user.name,
    email: user.email
  };

  sessionStorage.setItem(
    "campusCurrentUser",
    JSON.stringify(currentUser)
  );

  get("loginForm").reset();
  updateUserUI();
  notify("Welcome back! 💖");
  showPage("dashboard");
});

// LOGOUT
function logout() {
  currentUser = null;
  sessionStorage.removeItem("campusCurrentUser");

  updateUserUI();
  notify("Logged out successfully 🌸");
  showPage("home");
}

// REPORT ITEM
get("reportForm").addEventListener("submit", async event => {
  event.preventDefault();

  if (!currentUser) {
    showPage("login");
    return;
  }

  const photoFile = get("itemPhoto").files[0];
  let photo = "";

  if (photoFile) {
    if (!photoFile.type.startsWith("image/")) {
      notify("Please choose an image.");
      return;
    }

    if (photoFile.size > 1024 * 1024) {
      notify("Please choose an image smaller than 1 MB.");
      return;
    }

    photo = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(photoFile);
    });
  }

  const item = {
    id: crypto.randomUUID(),
    userId: currentUser.id,
    reporter: currentUser.name,
    type: get("itemType").value,
    name: get("itemName").value.trim(),
    category: get("itemCategory").value,
    location: get("itemLocation").value.trim(),
    description: get("itemDescription").value.trim(),
    photo,
    status: "Open",
    date: new Date().toLocaleString()
  };

  if (!item.name || !item.location || !item.description ||
      !item.category) {
    notify("Please fill all required fields.");
    return;
  }

  const items = readData("campusItems");
  items.unshift(item);

  try {
    saveData("campusItems", items);
  } catch {
    notify("Storage is full. Try a smaller photo.");
    return;
  }

  get("reportForm").reset();
  notify("Your report was submitted! 🌸");
  showPage("explore");
});

// CREATE ITEM CARD
function itemCard(item, mine = false) {
  const image = item.photo
    ? `<img class="item-image" src="${escapeHTML(item.photo)}"
         alt="Item photo">`
    : `<div class="placeholder">🎒</div>`;

  const returned = item.status === "Returned";

  return `
    <div class="card">
      ${image}

      <span class="tag ${returned ? "returned" :
        item.type === "Lost" ? "lost" : "found"}">
        ${returned ? "✅ Returned" : escapeHTML(item.type)}
      </span>

      <h3>${escapeHTML(item.name)}</h3>

      <p>🗂️ ${escapeHTML(item.category)}</p>
      <p>📍 ${escapeHTML(item.location)}</p>
      <p>💬 ${escapeHTML(item.description)}</p>
      <p>👤 ${escapeHTML(item.reporter)}</p>
      <p>🕒 ${escapeHTML(item.date)}</p>

      ${mine && !returned ? `
        <button class="btn purple return-button"
                data-id="${escapeHTML(item.id)}">
          ✅ Mark as Returned
        </button>
      ` : ""}
    </div>
  `;
}

// EXPLORE ITEMS
function renderItems() {
  const items = readData("campusItems");
  const search = get("searchInput").value.toLowerCase().trim();
  const filter = get("filterType").value;

  const filtered = items.filter(item => {
    const matchesType = filter === "All" || item.type === filter;

    const searchable = [
      item.name,
      item.location,
      item.category,
      item.description
    ].join(" ").toLowerCase();

    return matchesType && searchable.includes(search);
  });

  get("itemsContainer").innerHTML = filtered.length
    ? filtered.map(item => itemCard(item)).join("")
    : `<div class="empty">🌸 No items found yet!</div>`;
}

// DASHBOARD
function renderDashboard() {
  if (!currentUser) return;

  const items = readData("campusItems");

  const myItems = items.filter(
    item => item.userId === currentUser.id
  );

  get("myReports").innerHTML = myItems.length
    ? myItems.map(item => itemCard(item, true)).join("")
    : `<div class="empty">🎒 You haven't reported any items yet!</div>`;
}

// MARK RETURNED
function markReturned(id) {
  const items = readData("campusItems");

  const item = items.find(
    entry => entry.id === id &&
             currentUser &&
             entry.userId === currentUser.id
  );

  if (!item) {
    notify("You can only update your own reports.");
    return;
  }

  item.status = "Returned";

  try {
    saveData("campusItems", items);
    notify("Item marked as returned! 🎉");
    renderDashboard();
  } catch {
    notify("Could not save the update.");
  }
}

get("myReports").addEventListener("click", event => {
  const button = event.target.closest(".return-button");

  if (button) {
    markReturned(button.dataset.id);
  }
});

get("searchInput").addEventListener("input", renderItems);
get("filterType").addEventListener("change", renderItems);

updateUserUI();

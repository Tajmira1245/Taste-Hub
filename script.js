// ==========================================
// 1. MENU_ITEMS DATA (All 18 Local Images)
// ==========================================
const menuItems = [
    { id: 1, name: "চিকেন বিরিয়ানি (Chicken Biryani)", category: "Rice & Biryani", price: 140, image: "images/biryani.jpg" },
    { id: 2, name: "মিনি চিকেন বার্গার (Mini Chicken Burger)", category: "Snacks", price: 90, image: "images/burger.jpg" },
    { id: 3, name: "ক্রিস্পি চিকেন ফ্রাই (Crispy Chicken Fry)", category: "Snacks", price: 100, image: "images/chicken-fry.jpg" },
    { id: 4, name: "চিকেন চাউমিন / নুডলস (Chicken Noodles)", category: "Snacks", price: 80, image: "images/noodles.jpg" },
    { id: 5, name: "ক্রিমি চিকেন পাস্তা (Creamy Chicken Pasta)", category: "Snacks", price: 120, image: "images/pasta.jpg" },
    { id: 6, name: "চিজ চিকেন পিজ্জা (Cheese Chicken Pizza)", category: "Snacks", price: 150, image: "images/pizza.jpg" },
    { id: 7, name: "ক্লাব স্যান্ডউইচ (Club Sandwich)", category: "Snacks", price: 70, image: "images/sandwich.jpg" },
    { id: 8, name: "ডিম ভুনা খিচুড়ি (Egg Bhuna Khichuri)", category: "Rice & Biryani", price: 70, image: "images/khichuri.jpg" },
    { id: 9, name: "ভাত, ডাল ও আলু ভর্তা (Plain Rice Platter)", category: "Rice & Biryani", price: 50, image: "images/rice-platter.jpg" },
    { id: 10, name: "স্পেশাল কোল্ড কফি (Iced Cold Coffee)", category: "Drinks", price: 80, image: "images/cold-coffee.jpg" },
    { id: 11, name: "মোরগ পোলাও হাফ (Morog Polao Half)", category: "Rice & Biryani", price: 130, image: "images/morog-polao.jpg" },
    { id: 12, name: "পুরান ঢাকার বিফ তেহারি (Beef Tehari Half)", category: "Rice & Biryani", price: 150, image: "images/beef-tehari.jpg" },
    { id: 13, name: "সিঙ্গারা ও সমুচা কম্বো (Singara & Samucha)", category: "Snacks", price: 40, image: "images/singara.jpg" },
    { id: 14, name: "স্পাইসি টক-ঝাল ফুচকা (Spicy Fuchka Plate)", category: "Snacks", price: 50, image: "images/fujka.jpg" },
    { id: 15, name: "ডিম-মসলা চটপটি (Special Chotpoti)", category: "Snacks", price: 50, image: "images/chotpoti.jpg" },
    { id: 16, name: "স্পেশাল মসলা দুধ চা (Masala Milk Tea)", category: "Drinks", price: 20, image: "images/tea.jpg" },
    { id: 17, name: "স্পেশাল বাংলা মিষ্টি প্ল্যাটার (Bengali Mishti Platter)", category: "Desserts", price: 80, image: "images/mishti.jpg" },
    { id: 18, name: "চকোলেট পেস্ট্রি কেক (Chocolate Pastry Cake)", category: "Desserts", price: 90, image: "images/cake.jpg" }
];

let selectedCategory = "All";
let cart = [];
let isRegistered = false;
let currentUser = { name: "", phone: "", address: "" };

const useBackendApi =
    window.location.protocol.startsWith("http") &&
    !window.location.hostname.includes("github.io");

let orders = JSON.parse(localStorage.getItem("tasteHubOrdersFinal")) || [
    { id: 101, customer: "Rahim Ahmed (Uttara)", items: "ডিম ভুনা খিচুড়ি (x2)", qty: 2, bill: 140, payment: "bKash", status: "Delivered" },
    { id: 102, customer: "Sadia Islam (Dhanmondi)", items: "চিকেন বিরিয়ানি (x1), স্পেশাল বাংলা মিষ্টি প্ল্যাটার (x1)", qty: 2, bill: 220, payment: "Cash on Delivery", status: "Preparing" }
];

function saveOrdersLocal() {
    localStorage.setItem("tasteHubOrdersFinal", JSON.stringify(orders));
}

function requireRegistration() {
    if (isRegistered) return true;
    alert("⚠️ অর্ডার কনফার্ম করার আগে অনুগ্রহ করে Customer Registration সম্পন্ন করুন!");
    const homeBtn = document.querySelectorAll(".nav-btn")[0];
    showPage("home", homeBtn);
    const regCard = document.getElementById("registrationCard");
    if (regCard) regCard.scrollIntoView({ behavior: "smooth", block: "center" });
    document.getElementById("username").focus();
    return false;
}

// ==========================================
// 2. PAGE NAVIGATION
// ==========================================
function showPage(pageId, btnElement) {
    document.querySelectorAll(".page-section").forEach(sec => sec.classList.remove("active"));
    document.querySelectorAll(".nav-btn").forEach(btn => btn.classList.remove("active"));

    document.getElementById(pageId).classList.add("active");
    if (btnElement) btnElement.classList.add("active");

    if (pageId === "dashboard") {
        loadOrders();
    }
}

// ==========================================
// 3. USER REGISTRATION
// ==========================================
document.getElementById("regForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const name = document.getElementById("username").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const address = document.getElementById("address").value.trim();
    const password = document.getElementById("password").value;
    const regMsg = document.getElementById("regMessage");

    if (password.length < 6) {
        regMsg.style.color = "red";
        regMsg.textContent = "❌ Password must be at least 6 characters!";
        return;
    }

    isRegistered = true;
    currentUser = { name, phone, address };

    document.getElementById("userStatusText").innerHTML =
        `✅ Registered: <strong>${name}</strong> (📍 ${address})`;
    document.getElementById("userStatusText").style.color = "#2e7d32";
    document.getElementById("customerInput").value = `${name} (${address})`;
    document.getElementById("activeUserBanner").innerHTML =
        `Logged in as: <strong>${name}</strong> (📍 ${address})`;

    regMsg.style.color = "green";
    regMsg.textContent = `✅ Welcome, ${name}! এখন আপনি Order Confirm করতে পারবেন।`;
    this.reset();
});

// ==========================================
// 4. SMART MENU RENDER (PUBLIC — EVERYONE CAN SEE ALL 18 IMAGES)
// ==========================================
function renderMenu() {
    const menuGrid = document.getElementById("menuGrid");
    const searchText = document.getElementById("searchInput").value.toLowerCase();
    menuGrid.innerHTML = "";

    const filteredItems = menuItems.filter(item => {
        const matchesCat = selectedCategory === "All" || item.category === selectedCategory;
        const matchesSearch = item.name.toLowerCase().includes(searchText);
        return matchesCat && matchesSearch;
    });

    if (filteredItems.length === 0) {
        menuGrid.innerHTML = '<p class="empty-msg">No matching food items found.</p>';
        return;
    }

    filteredItems.forEach(item => {
        const card = document.createElement("div");
        card.className = "food-card";
        card.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="food-image">
            <div class="food-body">
                <div>
                    <span class="food-cat">${item.category}</span>
                    <div class="food-title">${item.name}</div>
                </div>
                <div class="food-bottom">
                    <span class="food-price">৳${item.price}</span>
                    <button class="add-cart-btn" onclick="addToCart(${item.id})">+ Add to Cart</button>
                </div>
            </div>
        `;
        menuGrid.appendChild(card);
    });
}

function setCategory(category, btn) {
    selectedCategory = category;
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderMenu();
}

function filterMenu() {
    renderMenu();
}

// ==========================================
// 5. SHOPPING CART & CHECKOUT (WITH REGISTRATION CHECK)
// ==========================================
function addToCart(itemId) {
    const food = menuItems.find(m => m.id === itemId);
    const existing = cart.find(c => c.id === itemId);

    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...food, qty: 1 });
    }
    renderCart();
}

function updateCartQty(itemId, change) {
    const item = cart.find(c => c.id === itemId);
    if (!item) return;

    item.qty += change;
    if (item.qty <= 0) {
        cart = cart.filter(c => c.id !== itemId);
    }
    renderCart();
}

function renderCart() {
    const container = document.getElementById("cartItemsContainer");
    const totalEl = document.getElementById("cartTotalBill");
    const countEl = document.getElementById("cartCount");

    container.innerHTML = "";
    let totalBill = 0;
    let totalItems = 0;

    if (cart.length === 0) {
        container.innerHTML = '<p class="empty-msg">Your cart is empty. Select food from the menu below!</p>';
        totalEl.textContent = "৳0";
        countEl.textContent = "0";
        return;
    }

    cart.forEach(item => {
        const subTotal = item.price * item.qty;
        totalBill += subTotal;
        totalItems += item.qty;
        const shortName = item.name.split("(")[0].trim();

        const div = document.createElement("div");
        div.className = "cart-item";
        div.innerHTML = `
            <span>🍽️ ${shortName} (৳${item.price})</span>
            <div class="qty-controls">
                <button onclick="updateCartQty(${item.id}, -1)">-</button>
                <strong>${item.qty}</strong>
                <button onclick="updateCartQty(${item.id}, 1)">+</button>
                <strong style="margin-left:8px;">৳${subTotal}</strong>
            </div>
        `;
        container.appendChild(div);
    });

    totalEl.textContent = `৳${totalBill}`;
    countEl.textContent = totalItems;
}

async function createOrderRecord(orderPayload) {
    if (useBackendApi) {
        try {
            const res = await fetch("/api/orders", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    customer: orderPayload.customer,
                    food: orderPayload.items,
                    qty: orderPayload.qty,
                    price: orderPayload.bill,
                    payment: orderPayload.payment,
                    status: orderPayload.status
                })
            });
            if (res.ok) {
                await loadOrders();
                return;
            }
        } catch {}
    }
    orders.unshift({ id: Date.now(), ...orderPayload });
    saveOrdersLocal();
    renderDashboard();
}

async function placeCartOrder() {
    if (!requireRegistration()) return;

    if (cart.length === 0) {
        alert("⚠️ Please add at least one food item to your cart first!");
        return;
    }

    const paymentMethod = document.getElementById("paymentMethod").value;
    const itemSummary = cart.map(c => `${c.name.split("(")[0].trim()} (x${c.qty})`).join(", ");
    const totalQty = cart.reduce((sum, c) => sum + c.qty, 0);
    const totalBill = cart.reduce((sum, c) => sum + (c.price * c.qty), 0);

    await createOrderRecord({
        customer: `${currentUser.name} (${currentUser.address})`,
        items: itemSummary,
        qty: totalQty,
        bill: totalBill,
        payment: paymentMethod,
        status: "Pending"
    });

    cart = [];
    renderCart();

    alert(`🎉 Order Placed Successfully by ${currentUser.name} via ${paymentMethod}! Total Bill: ৳${totalBill}`);
    const navBtns = document.querySelectorAll(".nav-btn");
    showPage("dashboard", navBtns[2]);
}

// ==========================================
// 6. DASHBOARD: ORDERS CRUD + ALL 18 MENU ITEMS TABLE
// ==========================================
async function loadOrders() {
    if (useBackendApi) {
        try {
            const res = await fetch("/api/orders");
            if (res.ok) {
                const data = await res.json();
                orders = (data.orders || []).map(o => ({
                    id: o.id,
                    customer: o.customer,
                    items: o.food || o.items,
                    qty: o.qty,
                    bill: o.price ?? o.bill,
                    payment: o.payment || "Cash on Delivery",
                    status: o.status
                }));
            }
        } catch {}
    }
    renderDashboard();
}

function renderDashboard() {
    const orderBody = document.getElementById("orderTableBody");
    const menuBody = document.getElementById("menuTableBody");
    orderBody.innerHTML = "";

    let totalRevenue = 0;
    orders.forEach(order => {
        totalRevenue += Number(order.bill) || 0;
        const statusClass = (order.status || "Pending").split(" ")[0];
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${order.customer}</td>
            <td><strong>${order.items}</strong></td>
            <td>${order.qty}</td>
            <td>৳${order.bill}</td>
            <td>${order.payment || "Cash on Delivery"}</td>
            <td><span class="status-pill status-${statusClass}">${order.status}</span></td>
            <td>
                <button class="edit-btn" onclick="editOrder(${order.id})">Edit</button>
                <button class="del-btn" onclick="deleteOrder(${order.id})">Delete</button>
            </td>
        `;
        orderBody.appendChild(row);
    });

    document.getElementById("totalRevenue").textContent = `৳${totalRevenue}`;
    document.getElementById("navOrderCount").textContent = `Orders: ${orders.length}`;

    // Render All 18 Food Items with Thumbnails
    menuBody.innerHTML = "";
    menuItems.forEach(item => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>#${item.id}</td>
            <td>
                <img src="${item.image}" alt="${item.name}" class="table-food-img">
                <strong>${item.name}</strong>
            </td>
            <td>${item.category}</td>
            <td>৳${item.price}</td>
            <td><span class="status-pill status-Delivered">Available</span></td>
            <td><button class="add-cart-btn" onclick="quickOrder(${item.id})">Quick Order</button></td>
        `;
        menuBody.appendChild(tr);
    });
    document.getElementById("totalMenuCount").textContent = menuItems.length;
}

async function quickOrder(itemId) {
    if (!requireRegistration()) return;
    const item = menuItems.find(m => m.id === itemId);
    if (!item) return;

    await createOrderRecord({
        customer: `${currentUser.name} (${currentUser.address})`,
        items: `${item.name.split("(")[0].trim()} (x1)`,
        qty: 1,
        bill: item.price,
        payment: document.getElementById("paymentMethod").value || "Cash on Delivery",
        status: "Pending"
    });
    alert(`✅ Quick Order placed for ${item.name}!`);
}

document.getElementById("orderForm").addEventListener("submit", async function(e) {
    e.preventDefault();
    const editId = document.getElementById("editOrderId").value;

    if (!editId && !requireRegistration()) return;

    const payload = {
        customer: document.getElementById("customerInput").value.trim(),
        items: document.getElementById("foodInput").value.trim(),
        qty: parseInt(document.getElementById("qtyInput").value, 10),
        bill: parseInt(document.getElementById("priceInput").value, 10),
        payment: document.getElementById("payInput").value,
        status: document.getElementById("statusInput").value
    };

    if (editId) {
        if (useBackendApi) {
            try {
                await fetch(`/api/orders/${editId}`, {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        customer: payload.customer,
                        food: payload.items,
                        qty: payload.qty,
                        price: payload.bill,
                        payment: payload.payment,
                        status: payload.status
                    })
                });
                await loadOrders();
            } catch {}
        } else {
            orders = orders.map(o => (o.id == editId ? { ...o, ...payload } : o));
            saveOrdersLocal();
            renderDashboard();
        }
        document.getElementById("editOrderId").value = "";
        document.getElementById("submitOrderBtn").textContent = "Add Order";
    } else {
        await createOrderRecord(payload);
    }

    this.reset();
    document.getElementById("qtyInput").value = 1;
    if (isRegistered) {
        document.getElementById("customerInput").value = `${currentUser.name} (${currentUser.address})`;
    }
});

function editOrder(id) {
    const order = orders.find(o => o.id == id);
    if (!order) return;

    document.getElementById("editOrderId").value = order.id;
    document.getElementById("customerInput").value = order.customer;
    document.getElementById("foodInput").value = order.items;
    document.getElementById("qtyInput").value = order.qty;
    document.getElementById("priceInput").value = order.bill;
    document.getElementById("payInput").value = order.payment || "Cash on Delivery";
    document.getElementById("statusInput").value = order.status;
    document.getElementById("submitOrderBtn").textContent = "Update Order";
}

async function deleteOrder(id) {
    if (!confirm("Are you sure you want to delete this order?")) return;
    if (useBackendApi) {
        try {
            await fetch(`/api/orders/${id}`, { method: "DELETE" });
            await loadOrders();
            return;
        } catch {}
    }
    orders = orders.filter(o => o.id != id);
    saveOrdersLocal();
    renderDashboard();
}

// Initial Render on Page Load (All 18 Images Visible Immediately)
renderMenu();
renderCart();
loadOrders();

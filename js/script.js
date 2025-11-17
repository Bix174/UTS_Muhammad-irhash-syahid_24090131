const loginForm = document.getElementById("loginForm");

// ICON EDIT (gray)
const iconEdit = `
<svg width="20" height="20" viewBox="0 0 24 24" fill="none"
stroke="#6e6e6e" stroke-width="2" stroke-linecap="round" 
stroke-linejoin="round">
  <path d="M12 20h9"/>
  <path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
</svg>`;

// ICON DELETE (gray)
const iconDelete = `
<svg width="20" height="20" viewBox="0 0 24 24" fill="none"
stroke="#6e6e6e" stroke-width="2" stroke-linecap="round" 
stroke-linejoin="round">
  <polyline points="3 6 5 6 21 6"/>
  <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
  <path d="M10 11v6"/>
  <path d="M14 11v6"/>
  <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
</svg>`;

if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();
        const errorMsg = document.getElementById("errorMsg");

        errorMsg.textContent = "";

        if (email === "") {
            errorMsg.textContent = "email tidak boleh kosong";
            return;
        }

        if (password === "") {
            errorMsg.textContent = "password tidak boleh kosong";
            return;
        }

        const nimKamu = "24090131";

        if (password !== nimKamu) {
            errorMsg.textContent = "password salah";
            return;
        }

        // SUCCESS
        window.location.href = "dashboard.html";
    });
}

// ===== DATA UNTUK DASHBOARD =====
const produkData = [
    { nama: "Produk A", harga: 100000, stok: 10 },
    { nama: "Produk B", harga: 200000, stok: 5 },
    { nama: "Produk C", harga: 150000, stok: 2 }
];
// CARD TOTAL PRODUK → KLIK PINDAH KE PRODUCTS
const cardProduk = document.getElementById("card-total-produk");

if (cardProduk) {
    cardProduk.style.cursor = "pointer";
    cardProduk.addEventListener("click", function () {
        window.location.href = "products.html";
    });
}

// Render summary ke dashboard
function loadDashboard() {
    const totalProduk = produkData.length;
    const totalPenjualan = 12; // contoh dummy
    const totalRevenue = 3000000; // dummy

    if (document.getElementById("total-produk")) {
        document.getElementById("total-produk").textContent = totalProduk;
        document.getElementById("total-penjualan").textContent = totalPenjualan;
        document.getElementById("total-revenue").textContent = "Rp " + totalRevenue.toLocaleString();
    }
}

loadDashboard();
const summary = {
    totalProducts: 120,
    totalSales: 85,
    totalRevenue: 12500000
};


if (document.getElementById("total-produk")) {

    // Isi nilai dari object summary ke card
    document.getElementById("total-produk").textContent =
        summary.totalProducts;

    document.getElementById("total-sales").textContent =
        summary.totalSales;

    document.getElementById("total-revenue").textContent =
        "Rp " + summary.totalRevenue.toLocaleString("id-ID");
}

/* ==========================
    DATA PRODUK (PDF)
=============================*/
const products = [
    { id: 1, name: "Kopi Gayo", price: 25000, stock: 50 },
    { id: 2, name: "Teh Hitam", price: 18000, stock: 30 },
    { id: 3, name: "Coklat Aceh", price: 30000, stock: 20 }
];

/* ==========================
    HALAMAN PRODUCTS
=============================*/
const productBody = document.getElementById("product-body");

if (productBody) {

    // Generate data ke tabel
    products.forEach((p, index) => {

        const tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${index + 1}</td>
            <td>${p.name}</td>
            <td>Rp ${p.price.toLocaleString("id-ID")}</td>
            <td>${p.stock}</td>

            <td>
                <span class="action-btn action-edit" onclick="editProduct('${p.name}')">
                    ${iconEdit}
                </span>

                <span class="action-btn action-delete" onclick="deleteProduct(this)">
                    ${iconDelete}
                </span>
            </td>
        `;

        productBody.appendChild(tr);
    });
}

function editProduct(name) {
    alert("Edit produk: " + name);
}

function deleteProduct(element) {
    if (confirm("Yakin hapus produk ini?")) {
        element.parentElement.parentElement.remove();
    }
}

if (productBody) {
    renderProducts();
}
function renderProducts() {
    productBody.innerHTML = "";

    products.forEach((p, index) => {
        const tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${index + 1}</td>
            <td>${p.name}</td>
            <td>Rp ${p.price.toLocaleString("id-ID")}</td>
            <td>${p.stock}</td>
            <td>
                <span class="action-btn action-edit" onclick="editProduct('${p.name}')">${iconEdit}</span>
                <span class="action-btn action-delete" onclick="deleteProduct(this)">${iconDelete}</span>
            </td>
        `;

        productBody.appendChild(tr);
    });
}

/* ==========================
    ADD PRODUCT
=============================*/
function openAddForm() {
    document.getElementById("addForm").style.display = "block";
}

function closeAddForm() {
    document.getElementById("addForm").style.display = "none";
}

function saveProduct() {
    const name = document.getElementById("newName").value.trim();
    const price = parseInt(document.getElementById("newPrice").value);
    const stock = parseInt(document.getElementById("newStock").value);

    if (name === "" || isNaN(price) || isNaN(stock)) {
        alert("Semua field harus diisi!");
        return;
    }

    // Tambah ke array products
    products.push({
        id: products.length + 1,
        name: name,
        price: price,
        stock: stock
    });

    // Reset form
    document.getElementById("newName").value = "";
    document.getElementById("newPrice").value = "";
    document.getElementById("newStock").value = "";

    closeAddForm();

    // Render ulang tabel
    renderProducts();
}

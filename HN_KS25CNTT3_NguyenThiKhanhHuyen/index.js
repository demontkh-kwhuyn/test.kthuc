let products = JSON.parse(localStorage.getItem("products")) || [
    { id: 1, name: "Iphone 13", price: 8000000, stock: 100 },
    { id: 2, name: "Iphone 17", price: 48000000, stock: 150 },
    { id: 3, name: "Tai nghe", price: 450000, stock: 36 },
    { id: 4, name: "Laptop LOQ", price: 34000000, stock: 9 }
];

let deleteId = null;
const tbody = document.getElementById('tbody');
const totalBadge = document.getElementById('totalBadge');
const emptyState = document.getElementById('emptyState');
const btnSubmit = document.getElementById('btnSubmit');
const formTitle = document.getElementById('formTitle');
const editIdInput = document.getElementById('editId');
const overlay = document.getElementById('overlay');

const renderProducts = () => {
    tbody.innerHTML = "";

    if (products.length === 0) {
        emptyState.style.display = "block";
        totalBadge.innerText = "0 sản phẩm";
        return;
    }

    emptyState.style.display = "none";
    totalBadge.innerText = `${products.length} sản phẩm`;

    products.forEach((p, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${index + 1}</td>
            <td class="td-name">${p.name}</td>
            <td class="td-price">${Number(p.price).toLocaleString()} ₫</td>
            <td class="center" style="font-weight: 700">${p.stock}</td>
            <td>
                <div class="td-actions">
                    <button class="btn btn-sm btn-edit" onclick="editProduct(${p.id})">✏ Sửa</button>
                    <button class="btn btn-sm btn-del" onclick="openDeleteModal(${p.id})">✕ Xóa</button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
};

const submitForm = () => {
    const id = editIdInput.value;
    const name = document.getElementById('iName').value.trim();
    const price = document.getElementById('iPrice').value;
    const stock = document.getElementById('iStock').value;

    if (!name) 
        return alert("Vui lòng nhập tên sản phẩm.");
 
    const isDuplicate = products.some(p => p.name.toLowerCase() === name.toLowerCase() && p.id != id);
    if (isDuplicate) 
        return alert("Tên sản phẩm đã tồn tại.");

    if (Number(price) <= 0) 
        return alert("Giá phải lớn hơn 0.");
    if (stock === "" || Number(stock) < 0) 
        return alert("Tồn kho không hợp lệ.");

    if (id) {
    
        const index = products.findIndex(p => p.id == id);
        products[index] = { ...products[index], name, price: Number(price), stock: Number(stock) };
        alert("Cập nhật thành công!");
    } else {
       
        products.push({ id: Date.now(), name, price: Number(price), stock: Number(stock) });
        alert("Thêm sản phẩm thành công!");
    }

    saveAndRender();
    resetForm();
};


const editProduct = (id) => {
    const p = products.find(p => p.id === id);
    if (!p) 
        return;

    editIdInput.value = p.id;
    document.getElementById('iName').value = p.name;
    document.getElementById('iPrice').value = p.price;
    document.getElementById('iStock').value = p.stock;

    formTitle.innerText = "Chỉnh sửa sản phẩm";
    btnSubmit.innerText = "Lưu thay đổi";
};


const resetForm = () => {
    editIdInput.value = "";
    document.getElementById('iName').value = "";
    document.getElementById('iPrice').value = "";
    document.getElementById('iStock').value = "";
    formTitle.innerText = "Thêm sản phẩm mới";
    btnSubmit.innerText = "Thêm sản phẩm";
};
window.handleDelete = (id) => {
    products = products.filter(s => s.id !== id);
    renderProducts(products);
};   
const saveAndRender = () => {
    localStorage.setItem("products", JSON.stringify(products));
    renderProducts();
};
renderProducts();


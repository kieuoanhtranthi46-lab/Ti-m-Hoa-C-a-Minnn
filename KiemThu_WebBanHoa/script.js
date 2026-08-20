// ==========================================
// 1. DỮ LIỆU SẢN PHẨM CỦA BẠN
// ==========================================
// Đảm bảo tên file ảnh trong thuộc tính 'image' khớp chính xác với tên file trong thư mục 'images'
let products = [
    { id: 'P01', name: 'Hoa Hồng Đỏ Tình Yêu', price: 250000, image: 'images/hoa1.jpg' },
    { id: 'P02', name: 'Hoa Hướng Dương Rực Rỡ', price: 150000, image: 'images/hoa2.jpg' },
    { id: 'P03', name: 'Bó Tulip Hà Lan', price: 450000, image: 'images/hoa3.jpg' },
    { id: 'P04', name: 'Cúc Tana Dễ Thương', price: 120000, image: 'images/hoa4.jpg' },
    { id: 'P05', name: 'Baby Trắng Tinh Khôi', price: 300000, image: 'images/hoa5.jpg' },
    { id: 'P06', name: 'Lan Hồ Điệp Vàng', price: 800000, image: 'images/hoa6.jpg' },
    { id: 'P07', name: 'Hoa Ly Kép', price: 220000, image: 'images/hoa7.jpg' },
    { id: 'P08', name: 'Hoa Cẩm Chướng', price: 180000, image: 'images/hoa8.jpg' },
    { id: 'P09', name: 'Hoa Cẩm Tú Cầu', price: 350000, image: 'images/hoa9.jpg' },
    { id: 'P10', name: 'Hoa Sen Đá', price: 90000, image: 'images/hoa10.jpg' }
    // BẠN HÃY COPY & DÁN XUỐNG DƯỚI ĐỂ THÊM ĐỦ 30 SẢN PHẨM NHÉ!
    // Nhớ đổi id (P11, P12...), đổi giá và tên file ảnh (hoa11.jpg...)
];

// Hàm in sản phẩm ra màn hình web
function renderProducts() {
    const productList = document.getElementById('product-list');
    document.getElementById('product-count').innerText = products.length;
    productList.innerHTML = ''; 

    products.forEach(product => {
        productList.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p class="price">${product.price.toLocaleString('vi-VN')} đ</p>
                <button class="btn-add" onclick="addToCart('${product.id}')">Thêm vào giỏ</button>
            </div>
        `;
    });
}

// ==========================================
// 2. CHỨC NĂNG UPLOAD ẢNH (ADMIN THÊM HOA)
// ==========================================
function uploadNewProduct() {
    const nameInput = document.getElementById('new-name').value;
    const priceInput = document.getElementById('new-price').value;
    const imageInput = document.getElementById('new-image').files[0]; 

    // Kiểm tra tính hợp lệ (Validate)
    if (!nameInput || !priceInput || !imageInput) {
        alert("Lỗi: Bạn phải nhập đủ Tên, Giá và chọn Hình ảnh!");
        return;
    }
    if (priceInput <= 0) {
        alert("Lỗi: Giá tiền không hợp lệ (Phải lớn hơn 0)!");
        return;
    }

    // Chuyển file ảnh thành URL để hiển thị
    const imageUrl = URL.createObjectURL(imageInput);

    const newProduct = {
        id: `P${products.length + 1}`,
        name: nameInput,
        price: parseInt(priceInput),
        image: imageUrl 
    };

    products.push(newProduct);
    renderProducts();

    // Xóa form sau khi tải xong
    document.getElementById('new-name').value = '';
    document.getElementById('new-price').value = '';
    document.getElementById('new-image').value = '';
    alert("✅ Tải sản phẩm mới lên thành công!");
}

// ==========================================
// 3. LOGIC GIỎ HÀNG & THANH TOÁN
// ==========================================
let cart = [];

// Thêm hoa vào giỏ
function addToCart(id) {
    const product = products.find(p => p.id === id);
    let item = cart.find(i => i.id === id);
    if (item) {
        item.qty++;
    } else {
        cart.push({ id: product.id, name: product.name, price: product.price, qty: 1 });
    }
    renderCart();
}

// Tăng giảm số lượng
function updateQty(id, change) {
    let item = cart.find(i => i.id === id);
    if (item) {
        item.qty += change;
        if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
    }
    renderCart();
}

// In giỏ hàng ra màn hình
function renderCart() {
    const cartItems = document.getElementById('cart-items');
    const totalPrice = document.getElementById('total-price');
    cartItems.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        total += item.price * item.qty;
        cartItems.innerHTML += `
            <li class="cart-item">
                <span>${item.name}</span>
                <div>
                    <button class="qty-btn" onclick="updateQty('${item.id}', -1)">-</button>
                    <span>${item.qty}</span>
                    <button class="qty-btn" onclick="updateQty('${item.id}', 1)">+</button>
                </div>
                <span>${(item.price * item.qty).toLocaleString('vi-VN')} đ</span>
            </li>
        `;
    });
    totalPrice.innerText = total.toLocaleString('vi-VN');
}

// Xử lý nút Đặt Hàng
function processOrder(event) {
    event.preventDefault(); // Ngăn load lại trang
    
    if (cart.length === 0) {
        alert("Lỗi: Giỏ hàng đang trống, hãy chọn mua hoa trước!");
        return;
    }

    let total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    
    // Đổ dữ liệu vào Hóa Đơn
    document.getElementById('inv-code').innerText = "HD" + Math.floor(Math.random() * 99999);
    document.getElementById('inv-name').innerText = document.getElementById('customer-name').value;
    document.getElementById('inv-phone').innerText = document.getElementById('customer-phone').value;
    document.getElementById('inv-address').innerText = document.getElementById('customer-address').value;
    
    let itemsHtml = cart.map(item => `<p>${item.name} (x${item.qty}) : ${(item.price * item.qty).toLocaleString('vi-VN')} đ</p>`).join('');
    document.getElementById('inv-items').innerHTML = itemsHtml;
    
    document.getElementById('inv-total').innerText = total.toLocaleString('vi-VN');
    
    // Hiển thị Modal Hóa đơn
    document.getElementById('invoice-modal').classList.remove('hidden');
}

// Đóng Hóa đơn
function closeInvoice() {
    document.getElementById('invoice-modal').classList.add('hidden');
    cart = []; 
    renderCart(); 
    document.getElementById('order-form').reset();
}

// Khởi chạy khi mở web
window.onload = renderProducts;
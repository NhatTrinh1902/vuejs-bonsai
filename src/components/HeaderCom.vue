<template>
  <header class="hero">
    <!-- Dòng trên: logo - tìm kiếm - icon giỏ hàng và đăng nhập -->
    <div class="navbar-top">
      <div class="logo" @click="goToHome">BONSAI ÔNG TRẺ</div>

      <!-- Tìm kiếm sản phẩm -->
      <div class="header-search">
        <input 
          v-model="searchQuery"
          @focus="showSearchDropdown = true"
          @input="onInput"
          @blur="onSearchBlur"
          placeholder="Tìm kiếm sản phẩm..." 
          type="text" 
        />
        <button class="search-btn" @click="onSearchClick">Tìm kiếm</button>
        
        <!-- Dropdown tìm kiếm -->
        <div v-if="showSearchDropdown" class="search-dropdown">
          <template v-if="filteredProducts.length">
            <div 
              v-for="sp in filteredProducts" 
              :key="sp.id"
              class="search-item"
              @mousedown="gotoProduct(sp.id)"
            >
              <span>{{ sp.tensp || sp.name || sp.title }}</span>
            </div>
          </template>
          <template v-else-if="searchQuery.trim()">
            <div class="search-item not-found">Không có sản phẩm nào cả</div>
          </template>
        </div>
      </div>

      <!-- Phần hiển thị trạng thái đăng nhập -->
      <div class="auth-section">
        <!-- Khi CHƯA đăng nhập -->
        <div v-if="!isLoggedIn" class="auth-buttons">
          <button class="btn-login" @click="showLogin = true">Đăng nhập</button>
          <button class="btn-register" @click="showRegister = true">Đăng ký</button>
        </div>
        
     <!-- Khi ĐÃ đăng nhập -->
<div v-else class="user-info">
  <div 
    class="user-dropdown-wrapper"
    @mouseenter="showUserDropdown = true"
    @mouseleave="onUserDropdownLeave"
  >
    <div class="user-dropdown-trigger">
      <div class="user-avatar">
        <i>👤</i>
      </div>
      <span class="user-name">{{ currentUser?.fullname || 'Người dùng' }}</span>
    </div>
    <div 
      v-if="showUserDropdown" 
      class="user-dropdown-menu"
      @mouseenter="showUserDropdown = true"
      @mouseleave="onUserDropdownLeave"
    >
              <div class="dropdown-item" @click="goToProfile">
                <i>📋</i> Thông tin cá nhân
              </div>
              <div class="dropdown-item" @click="goToOrders">
                <i>📦</i> Đơn hàng của tôi
              </div>
              <div class="dropdown-divider"></div>
              <div class="dropdown-item logout" @click="handleLogout">
                <i>🚪</i> Đăng xuất
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Giỏ hàng -->
      <div class="cart-icon" @click="showCart = true">
        <span class="cart-quantity">{{ carItems.length }}</span>
        <i>🛒</i>
      </div>
    </div>

    <!-- Dòng dưới: menu -->
    <div class="navbar-bottom">
      <nav>
        <router-link to="/" class="nav-link">TRANG CHỦ</router-link>
        
        <!-- Dropdown SẢN PHẨM -->
        <div
          class="dropdown-wrapper"
          @mouseenter="showDropdown = true"
          @mouseleave="showDropdown = false"
        >
          <router-link to="/sanpham" class="nav-link dropdown-btn">SẢN PHẨM</router-link>
          <div v-if="showDropdown" class="dropdown">
            <router-link
              v-for="cat in categories"
              :key="cat.id"
              :to="{ path: '/sanpham', query: { category: cat.id } }"
              class="dropdown-item"
              @click="showDropdown = false; goToCategory(cat.id)"
            >
              {{ cat.tendm }}
            </router-link>
          </div>
        </div>

        <router-link 
          to="/news" 
          class="nav-link"
          @click="goToNews"
        >
          TIN TỨC
        </router-link>
        
        <router-link 
          to="/contact" 
          class="nav-link"
          @click="goToContact"
        >
          LIÊN HỆ
        </router-link>
        
        <router-link to="/about" class="nav-link" @click="goToAbout">VỀ CỬA HÀNG</router-link>
      </nav>
    </div>

    <!-- Banner - Chỉ hiển thị ở trang chủ -->
    <div v-if="$route.path === '/'" class="banner">
      <img :src="require('@/assets/image/banner8.jpg')" alt="Bonsai Ông Trẻ" />
      <div class="banner-overlay">
        <div class="banner-content-left">
          <h1 class="banner-title">Không gian xanh – Sống an nhiên</h1>
          <p class="banner-subtitle">Những tuyệt tác bonsai thuần túy từ Ông Trẻ</p>
          <button class="banner-cta" @click="goToProducts">Khám phá ngay</button>
        </div>
      </div>
    </div>
  </header>

  <!-- Modal giỏ hàng -->
  <CartModel 
    :show="showCart" 
    :carItems="carItems" 
    @close="showCart = false" 
    @update:carItems="updateCartItems" 
  />

  <!-- Modal đăng nhập -->
  <LoginModel 
    :show="showLogin" 
    @close="showLogin = false" 
    @switchToRegister="switchToRegister"
    v-if="showLogin"
  />

  <!-- Modal đăng ký -->
  <RegisterModel 
    :show="showRegister" 
    @close="showRegister = false" 
    @switchToLogin="switchToLogin"
    v-if="showRegister"
  />
</template>

<script setup>
import { ref, computed, onMounted, onBeforeMount } from "vue";
import { useRouter } from "vue-router";
import CartModel from "./CardModal.vue";
import LoginModel from "./LoginModal.vue";
import RegisterModel from "./RegisterModal.vue";
import { useCartStore } from "@/store/cart";
import { userAuthStore } from '@/store/auth'; // Import auth store

const router = useRouter();
const showCart = ref(false);
const showDropdown = ref(false);
const showUserDropdown = ref(false); // Thêm state cho dropdown user
const categories = ref([]);
const cartStore = useCartStore();
const authStore = userAuthStore(); // Khởi tạo auth store

// Khôi phục session khi component được mount
onBeforeMount(() => {
  authStore.restoreSession();
});

// Computed properties để theo dõi trạng thái đăng nhập
const isLoggedIn = computed(() => authStore.isLoggedIn);
const currentUser = computed(() => authStore.currentUser);

// Sửa tên biến từ carItems thành carItems cho nhất quán với code mẫu
const carItems = computed(() => cartStore.cart ?? []);

// Biến cho chức năng tìm kiếm
const showSearchDropdown = ref(false);
const searchQuery = ref("");
const products = ref([]);

// Biến cho đăng nhập/đăng ký
const showLogin = ref(false);
const showRegister = ref(false);

// Hàm đăng xuất
const handleLogout = () => {
  authStore.logout();
  showUserDropdown.value = false;
  // Có thể thêm thông báo đăng xuất thành công
  alert("Đăng xuất thành công!");
};

// Hàm chuyển trang
const goToHome = () => {
  router.push('/').catch(err => console.error('Navigation error to home:', err));
};

const goToProducts = () => {
  router.push('/sanpham').catch(err => console.error('Navigation error to products:', err));
};

const goToCategory = (categoryId) => {
  router.push({ 
    path: '/sanpham', 
    query: { category: categoryId } 
  }).catch(err => {
    console.error('Navigation error to category:', err);
  });
};

const goToNews = () => {
  router.push('/news').catch(err => {
    console.error('Navigation error to news:', err);
    alert('Trang tin tức đang được phát triển');
  });
};

const goToContact = () => {
  router.push('/contact').catch(err => {
    console.error('Navigation error to contact:', err);
    alert('Trang liên hệ đang được phát triển');
  });
};

const goToAbout = () => {
  router.push('/about').catch(err => {
    console.error('Navigation error to about:', err);
    alert('Trang giới thiệu đang được phát triển');
  });
};

const goToProfile = () => {
  showUserDropdown.value = false;
  alert('Trang thông tin cá nhân đang được phát triển');
  // router.push('/profile').catch(err => console.error('Navigation error to profile:', err));
};

const goToOrders = () => {
  showUserDropdown.value = false;
  alert('Trang đơn hàng đang được phát triển');
  // router.push('/orders').catch(err => console.error('Navigation error to orders:', err));
};

// Hàm tìm kiếm sản phẩm
const filteredProducts = computed(() => {
  const query = searchQuery.value.trim().toLowerCase();
  
  if (!query || products.value.length === 0) {
    return [];
  }
  
  const results = products.value.filter((sp) => {
    const productName = sp.tensp || sp.name || sp.title || sp.ten || '';
    return productName.toLowerCase().includes(query);
  });
  
  return results.slice(0, 10);
});

async function gotoProduct(id) {
  console.log('Navigating to product ID:', id);
  
  const productExists = products.value.some(p => p.id == id);
  
  if (productExists && router) {
    showSearchDropdown.value = false;
    searchQuery.value = "";
    
    try {
      // SỬA Ở ĐÂY: Đổi từ /sanpham/${id} thành /san-pham/${id}
      await router.push(`/san-pham/${id}`);
      console.log('Navigation successful to product:', id);
    } catch (err) {
      console.error('Navigation error:', err);
      
      if (err.name !== 'NavigationDuplicated') {
        try {
          await router.push(`/sanpham/${id}`);
          console.log('Alternative route successful');
        } catch (err2) {
          console.error('Alternative route also failed:', err2);
          alert('Không thể tìm thấy trang sản phẩm. Vui lòng thử lại!');
        }
      }
    }
  } else {
    console.error('Product not found with ID:', id);
    alert('Sản phẩm không tồn tại hoặc đã bị xóa');
  }
}

function onSearchBlur() {
  setTimeout(() => {
    showSearchDropdown.value = false;
  }, 200);
}

function onInput() {
  const hasQuery = !!searchQuery.value.trim();
  showSearchDropdown.value = hasQuery && products.value.length > 0;
}

function onSearchClick() {
  if (filteredProducts.value.length > 0) {
    const firstProduct = filteredProducts.value[0];
    gotoProduct(firstProduct.id);
  } else if (searchQuery.value.trim() && router) {
    router.push({ 
      path: '/sanpham', 
      query: { search: searchQuery.value } 
    }).catch(err => {
      console.error('Navigation to search page failed:', err);
    });
    showSearchDropdown.value = false;
  }
}

const updateCartItems = (newItems) => {
  cartStore.cart = newItems;
};

function switchToRegister() {
  showLogin.value = false;
  showRegister.value = true;
}

function switchToLogin() {
  showLogin.value = true;
  showRegister.value = false;
}

// Lấy danh sách categories và products
onMounted(async () => {
  console.log('Header mounted - Router available:', !!router);
  
  // Debug: Kiểm tra trạng thái đăng nhập
  console.log('Auth state on mount:', {
    isLoggedIn: authStore.isLoggedIn,
    currentUser: authStore.currentUser
  });
  
  try {
    // Lấy categories
    const categoriesRes = await fetch("http://localhost:3000/categories");
    if (categoriesRes.ok) {
      categories.value = await categoriesRes.json();
      console.log('Categories loaded:', categories.value.length);
    }
  } catch (err) {
    console.error("Lỗi tải categories:", err);
  }
  
  try {
    // Lấy products để tìm kiếm
    const productsRes = await fetch("http://localhost:3000/products");
    if (productsRes.ok) {
      const data = await productsRes.json();
      
      if (Array.isArray(data)) {
        products.value = data;
      } else if (data && Array.isArray(data.data)) {
        products.value = data.data;
      } else if (data && data.products) {
        products.value = data.products;
      } else {
        console.error('Unexpected products data structure:', data);
        products.value = [];
      }
      console.log('Products loaded:', products.value.length);
    } else {
      console.error('Failed to fetch products:', productsRes.status);
      createSampleProducts();
    }
  } catch (err) {
    console.error("Lỗi tải products:", err);
    createSampleProducts();
  }
});

function createSampleProducts() {
  products.value = [
    { id: 1, tensp: "Bonsai Tùng La Hán", price: 1500000 },
    { id: 2, tensp: "Bonsai Mai Chiếu Thủy", price: 1200000 },
    { id: 3, tensp: "Bonsai Sanh", price: 800000 },
    { id: 4, tensp: "Bonsai Si", price: 950000 },
    { id: 5, tensp: "Bonsai Đa", price: 750000 },
  ];
  console.log('Using sample data for testing');
}
</script>

<style scoped>
.hero {
  display: flex;
  flex-direction: column;
}

/* Dòng trên - MÀU NÂU ĐẤT GIỐNG ẢNH */
.navbar-top {
  background: #8B4513;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 15px 50px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  position: relative;
}

.logo {
  font-size: 28px;
  color: #F5F5DC;
  font-weight: bold;
  letter-spacing: 1px;
  flex-shrink: 0;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
  cursor: pointer;
  transition: all 0.3s ease;
}

.logo:hover {
  color: #FFD700;
  transform: scale(1.05);
}

/* Ô tìm kiếm */
.header-search {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  margin: 0 30px;
}

.header-search input {
  flex: 1;
  max-width: 500px;
  padding: 12px 18px;
  border-radius: 20px;
  border: 2px solid #D2B48C;
  font-size: 1.08rem;
  outline: none;
  margin-right: 10px;
  background: #FFF8DC;
  color: #8B4513;
  box-shadow: 0 2px 8px rgba(139, 69, 19, 0.1);
  transition: all 0.22s;
}

.header-search input:focus {
  border: 2px solid #A0522D;
  background: #FFF;
  box-shadow: 0 4px 16px rgba(139, 69, 19, 0.2);
  transform: translateY(-1px);
}

.header-search input::placeholder {
  color: #CD853F;
  opacity: 0.8;
}

.search-btn {
  background: #A0522D;
  color: #FFF8DC;
  border: none;
  border-radius: 16px;
  padding: 10px 18px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
}

.search-btn:hover {
  background: #8B4513;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}

.search-btn:active {
  transform: translateY(0);
}

/* Dropdown tìm kiếm */
.search-dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  width: 100%;
  max-width: 500px;
  background: #FFF;
  border: 1.5px solid #A0522D;
  border-radius: 12px;
  box-shadow: 0 4px 24px rgba(139, 69, 19, 0.2);
  z-index: 1000;
  max-height: 300px;
  overflow-y: auto;
  margin-top: 8px;
  animation: fadeIn 0.2s ease;
}

.search-item {
  padding: 12px 18px;
  cursor: pointer;
  font-size: 1.04rem;
  color: #8B4513;
  transition: all 0.18s;
  border-bottom: 1px solid #f0f0f0;
  display: flex;
  align-items: center;
}

.search-item:hover {
  background: #FFF8DC;
  padding-left: 22px;
  font-weight: 500;
}

.search-item:last-child {
  border-bottom: none;
}

.search-item.not-found {
  color: #CD853F;
  font-style: italic;
  cursor: default;
  padding: 15px 18px;
  text-align: center;
}

.search-item.not-found:hover {
  background: transparent;
  padding-left: 18px;
  font-weight: normal;
}

/* Phần đăng nhập/đăng ký và thông tin user */
.auth-section {
  display: flex;
  align-items: center;
  margin-right: 20px;
}

.auth-buttons {
  display: flex;
  gap: 10px;
  align-items: center;
}

.btn-login,
.btn-register {
  padding: 10px 24px;
  border: none;
  border-radius: 25px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  letter-spacing: 0.5px;
  white-space: nowrap;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
}

.btn-login {
  background: transparent;
  color: #F5F5DC;
  border: 2px solid #F5F5DC;
}

.btn-login:hover {
  background: #F5F5DC;
  color: #8B4513;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(245, 245, 220, 0.3);
}

.btn-login:active {
  transform: translateY(0);
}

.btn-register {
  background: #D2691E;
  color: #FFF8DC;
  border: 2px solid #D2691E;
}

.btn-register:hover {
  background: #A0522D;
  border-color: #A0522D;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(210, 105, 30, 0.3);
}

.btn-register:active {
  transform: translateY(0);
}

/* Thông tin user khi đã đăng nhập */
.user-info {
  display: flex;
  align-items: center;
}

.user-dropdown {
  position: relative;
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  padding: 8px 15px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;
}

.user-dropdown:hover {
  background: rgba(255, 255, 255, 0.2);
}

.user-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #D2691E;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  color: white;
}

.user-name {
  color: #F5F5DC;
  font-weight: 600;
  font-size: 0.95rem;
  max-width: 150px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.user-dropdown-menu {
  position: absolute;
  top: 100%;
  right: 0;
  background: white;
  min-width: 200px;
  border-radius: 8px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  z-index: 1001;
  margin-top: 10px;
  overflow: hidden;
  animation: fadeIn 0.2s ease;
}

.dropdown-item {
  padding: 12px 15px;
  color: #8B4513;  /* Màu nâu đỏ giống theme */
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  transition: all 0.2s ease;
  border-bottom: 1px solid #f0f0f0;
  font-weight: 600; /* Đậm hơn */
}

.dropdown-item:hover {
  background: #f8f8f8;
  padding-left: 20px;
}

.dropdown-item i {
  font-size: 16px;
  width: 20px;
  text-align: center;
}
/* THAY THẾ phần .user-dropdown cũ bằng đoạn sau */

.user-dropdown-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  cursor: pointer;
  padding: 8px 15px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;
}

.user-dropdown-wrapper:hover {
  background: rgba(255, 255, 255, 0.2);
}

.user-dropdown-trigger {
  display: flex;
  align-items: center;
  gap: 10px;
}

.user-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #D2691E;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  color: white;
}

.user-name {
  color: #000000;
  font-weight: 600;
  font-size: 0.95rem;
  max-width: 150px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.user-dropdown-menu {
  position: absolute;
  top: 100%;
  right: 0;
  background: rgb(0, 0, 0);
  min-width: 200px;
  border-radius: 8px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  z-index: 1001;
  margin-top: 10px;
  overflow: hidden;
  animation: fadeIn 0.2s ease;
}
.dropdown-divider {
  height: 1px;
  background: #e0e0e0;
  margin: 5px 0;
}

.dropdown-item.logout {
  color: #f44336;
  font-weight: 600;
}

.dropdown-item.logout:hover {
  background: #ffebee;
}

/* Giỏ hàng */
.cart-icon {
  position: relative;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  color: #F5F5DC;
  font-size: 22px;
  min-width: 50px;
  transition: all 0.3s ease;
}

.cart-icon:hover {
  color: #FFD700;
  transform: scale(1.1);
}

.cart-quantity {
  background: #FF6347;
  color: #FFF;
  border-radius: 50%;
  padding: 4px 10px;
  font-size: 0.9rem;
  font-weight: bold;
  min-width: 22px;
  height: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
  transition: all 0.3s ease;
}

.cart-icon:hover .cart-quantity {
  background: #FF4500;
  transform: scale(1.1);
}

/* Dòng dưới - MÀU NÂU ĐẬM HƠN */
.navbar-bottom {
  background: #654321;
  text-align: center;
  padding: 12px 0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
  position: relative;
  z-index: 99;
}

.navbar-bottom nav {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 25px;
  position: relative;
}

.nav-link {
  color: #F5F5DC;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
  padding: 8px 16px;
  position: relative;
  border-radius: 4px;
  cursor: pointer;
}

.nav-link:hover {
  color: #8B4513;
  background: #F5F5DC;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

/* Active link style */
.nav-link.router-link-active {
  color: #8B4513;
  background: #F5F5DC;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
}

/* Dropdown menu sản phẩm */
.dropdown-wrapper {
  position: relative;
  display: inline-block;
}

.dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  background: #654321;
  min-width: 180px;
  border-radius: 0 0 8px 8px;
  overflow: hidden;
  z-index: 100;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  animation: fadeIn 0.25s ease;
  border: 1px solid #8B4513;
}

.dropdown-item {
  display: block;
  padding: 12px 16px;
  color: #F5F5DC;
  text-decoration: none;
  font-weight: 500;
  transition: all 0.25s ease;
  border-bottom: 1px solid #8B4513;
  cursor: pointer;
}

.dropdown-item:hover {
  background: #8B4513;
  color: #FFF;
  padding-left: 20px;
}

.dropdown-item:last-child {
  border-bottom: none;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* BANNER - TEXT Ở GÓC TRÊN BÊN TRÁI */
.banner {
  position: relative;
  width: 100%;
  height: 85vh;
  min-height: 600px;
  max-height: 900px;
  overflow: hidden;
  animation: dropDownSmooth 1.2s ease forwards;
  opacity: 0;
}

.banner img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  display: block;
}

/* Overlay text - CANH TRÁI TRÊN */
.banner-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    to bottom,
    rgba(0, 0, 0, 0.4) 0%,
    rgba(0, 0, 0, 0.1) 100%
  );
  display: flex;
  align-items: flex-start;
  padding-top: 80px;
  padding-left: 60px;
}

.banner-content-left {
  text-align: left;
  color: white;
  max-width: 600px;
  animation: slideInLeft 1s ease 0.5s forwards;
  opacity: 0;
  transform: translateX(-20px);
}

@keyframes slideInLeft {
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.banner-title {
  font-size: 3.5rem;
  font-weight: bold;
  margin-bottom: 1.5rem;
  text-shadow: 2px 2px 8px rgba(0, 0, 0, 0.7);
  line-height: 1.2;
}

.banner-subtitle {
  font-size: 1.5rem;
  margin-bottom: 2.5rem;
  text-shadow: 1px 1px 4px rgba(0, 0, 0, 0.5);
  line-height: 1.4;
}

.banner-cta {
  background: #8B4513;
  color: white;
  border: none;
  padding: 15px 40px;
  font-size: 1.2rem;
  font-weight: 600;
  border-radius: 30px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
  position: relative;
  overflow: hidden;
}

.banner-cta:hover {
  background: #654321;
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.4);
}

.banner-cta:active {
  transform: translateY(-1px);
}

.banner-cta::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 5px;
  height: 5px;
  background: rgba(255, 255, 255, 0.5);
  opacity: 0;
  border-radius: 100%;
  transform: scale(1, 1) translate(-50%);
  transform-origin: 50% 50%;
}

.banner-cta:focus:not(:active)::after {
  animation: ripple 1s ease-out;
}

@keyframes ripple {
  0% {
    transform: scale(0, 0);
    opacity: 0.5;
  }
  100% {
    transform: scale(20, 20);
    opacity: 0;
  }
}

@keyframes dropDownSmooth {
  from {
    transform: translateY(-50px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

/* Responsive cho mobile */
@media (max-width: 1024px) {
  .navbar-top {
    flex-wrap: wrap;
    gap: 15px;
  }
  
  .header-search {
    order: 3;
    margin: 10px 0 0 0;
    width: 100%;
  }
  
  .search-dropdown {
    max-width: 100%;
  }
  
  .auth-section {
    order: 2;
  }
  
  .cart-icon {
    order: 1;
  }
}

@media (max-width: 768px) {
  .banner {
    height: 60vh;
    min-height: 400px;
  }
  
  .banner-overlay {
    padding-top: 60px;
    padding-left: 30px;
    padding-right: 30px;
  }
  
  .banner-title {
    font-size: 2.5rem;
  }
  
  .banner-subtitle {
    font-size: 1.2rem;
  }
  
  .navbar-top {
    padding: 15px 20px;
  }
  
  .user-name {
    max-width: 100px;
  }
  
  .navbar-bottom nav {
    gap: 15px;
    flex-wrap: wrap;
  }
  
  .nav-link {
    padding: 6px 12px;
    font-size: 0.9rem;
  }
  
  .btn-login,
  .btn-register {
    padding: 8px 16px;
    font-size: 0.9rem;
  }
}

@media (max-width: 480px) {
  .banner {
    height: 50vh;
    min-height: 300px;
  }
  
  .banner-overlay {
    padding-top: 40px;
    padding-left: 20px;
    padding-right: 20px;
  }
  
  .banner-title {
    font-size: 2rem;
  }
  
  .banner-subtitle {
    font-size: 1rem;
    margin-bottom: 1.5rem;
  }
  
  .banner-cta {
    padding: 12px 30px;
    font-size: 1rem;
  }
  
  .navbar-top {
    flex-direction: column;
    align-items: stretch;
    gap: 10px;
  }
  
  .logo {
    text-align: center;
    margin-bottom: 10px;
  }
  
  .auth-section {
    justify-content: center;
    order: 2;
    margin-right: 0;
    margin-top: 10px;
  }
  
  .cart-icon {
    position: absolute;
    top: 15px;
    right: 20px;
    order: 1;
  }
  
  .navbar-bottom nav {
    gap: 8px;
  }
  
  .nav-link {
    padding: 5px 10px;
    font-size: 0.8rem;
  }
  
  .user-dropdown {
    padding: 6px 10px;
  }
  
  .user-name {
    font-size: 0.85rem;
    max-width: 80px;
  }
}

/* Header nền xanh */
header.hero,
.navbar-top,
.navbar {
    background-color: #1f3a37 !important;
}

/* Logo màu vàng */
.logo {
    color: #FFD700 !important;
    font-weight: 700;
}

/* Nếu menu chữ trắng rõ hơn */
.navbar a,
.navbar-top a,
.navbar-top button {
    color: #ffffff !important;
}

</style>
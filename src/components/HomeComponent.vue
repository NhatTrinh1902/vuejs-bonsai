<template>
  <section class="products-section">
    <div class="section-header">
      <h2 class="section-title">Bộ Sưu Tập Bonsai</h2>
      <p class="section-subtitle">Tuyệt tác bonsai thuần túy - Sống an nhiên</p>
    </div>

    <!-- Thông tin phân trang -->
    <div class="pagination-info" v-if="totalPages > 1">
      <div class="pagination-stats">
        <div class="stats-left">
          <span class="stats-text">
            <i class="icon-leaf"></i>
            Hiển thị {{ startIndex + 1 }}-{{ endIndex }} của {{ store.products.length }} bonsai
          </span>
          <span class="page-indicator">
            Trang {{ page }}/{{ totalPages }}
          </span>
        </div>
        <div class="items-per-page">
          <label for="perPage">
            <i class="icon-tree"></i>
            Số lượng/trang:
          </label>
          <select id="perPage" v-model="perPage" class="per-page-select">
            <option value="4">4</option>
            <option value="8">8</option>
            <option value="12">12</option>
            <option value="16">16</option>
          </select>
        </div>
      </div>
    </div>

    <!-- Danh sách sản phẩm -->
    <div class="product-grid">
      <Products 
        v-for="p in pageProduct" 
        :key="p.id" 
        :product="p"
        class="product-item"
      />
    </div>

    <!-- Phân trang với phong cách bonsai -->
    <div class="pagination-container" v-if="totalPages > 1">
      <div class="pagination-wrapper">
        <!-- Nút đầu trang -->
        <button 
          class="pagination-btn first-page" 
          :disabled="page === 1" 
          @click="gotoPage(1)"
          title="Trang đầu"
        >
          <svg class="pagination-icon" viewBox="0 0 24 24">
            <path d="M18.41 7.41L17 6l-6 6 6 6 1.41-1.41L13.83 12zM6 6h2v12H6z" fill="currentColor"/>
          </svg>
          <span class="btn-label">Đầu</span>
        </button>

        <!-- Nút trang trước -->
        <button 
          class="pagination-btn prev-page" 
          :disabled="page === 1" 
          @click="gotoPage(page - 1)"
          title="Trang trước"
        >
          <svg class="pagination-icon" viewBox="0 0 24 24">
            <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" fill="currentColor"/>
          </svg>
          <span class="btn-label">Trước</span>
        </button>

        <!-- Nhánh cây trang trí bên trái -->
        <div class="branch-decoration left-branch">
          <div class="branch"></div>
          <div class="leaf"></div>
          <div class="leaf"></div>
        </div>

        <!-- Danh sách trang với hiệu ứng bonsai -->
        <div class="page-numbers">
          <template v-for="p in visiblePages" :key="p">
            <button 
              v-if="typeof p === 'number'"
              class="page-number-btn" 
              :class="{ 
                'active': page === p,
                'trunk-page': p === Math.ceil(totalPages/2)
              }"
              @click="gotoPage(p)"
            >
              <span class="page-number">{{ p }}</span>
              <div class="leaf-decoration" v-if="page === p">
                <div class="mini-leaf"></div>
                <div class="mini-leaf"></div>
              </div>
            </button>
            <div v-else class="page-ellipsis">
              <div class="ellipsis-dots">
                <span class="dot"></span>
                <span class="dot"></span>
                <span class="dot"></span>
              </div>
            </div>
          </template>
        </div>

        <!-- Nhánh cây trang trí bên phải -->
        <div class="branch-decoration right-branch">
          <div class="branch"></div>
          <div class="leaf"></div>
          <div class="leaf"></div>
        </div>

        <!-- Nút trang sau -->
        <button 
          class="pagination-btn next-page" 
          :disabled="page === totalPages" 
          @click="gotoPage(page + 1)"
          title="Trang sau"
        >
          <span class="btn-label">Sau</span>
          <svg class="pagination-icon" viewBox="0 0 24 24">
            <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" fill="currentColor"/>
          </svg>
        </button>

        <!-- Nút cuối trang -->
        <button 
          class="pagination-btn last-page" 
          :disabled="page === totalPages" 
          @click="gotoPage(totalPages)"
          title="Trang cuối"
        >
          <span class="btn-label">Cuối</span>
          <svg class="pagination-icon" viewBox="0 0 24 24">
            <path d="M5.59 7.41L7 6l6 6-6 6-1.41-1.41L10.17 12zM16 6h2v12h-2z" fill="currentColor"/>
          </svg>
        </button>
      </div>

      <!-- Nhảy đến trang cụ thể với phong cách thiền -->
      <div class="page-jump meditation-jump">
        <div class="zen-circle"></div>
        <span class="jump-text">
          <i class="icon-stone"></i>
          Đến trang:
        </span>
        <div class="jump-input-container">
          <input 
            type="number" 
            v-model="jumpPage" 
            min="1" 
            :max="totalPages" 
            class="jump-input"
            @keyup.enter="jumpToPage"
            placeholder="Số trang"
          />
          <div class="input-decoration">
            <div class="moss-dot"></div>
            <div class="moss-dot"></div>
          </div>
        </div>
        <button class="jump-btn" @click="jumpToPage">
          <span class="btn-text">Đi</span>
          <div class="btn-wave"></div>
        </button>
      </div>
    </div>

    <!-- Hiển thị khi không có sản phẩm với theme bonsai -->
    <div v-if="store.products.length === 0" class="no-products zen-garden">
      <div class="zen-stones">
        <div class="stone"></div>
        <div class="stone"></div>
        <div class="stone"></div>
      </div>
      <div class="bonsai-empty">
        <div class="empty-pot">
          <div class="pot"></div>
          <div class="soil"></div>
        </div>
        <h3>Chưa có bonsai nào</h3>
        <p>Thiên nhiên đang nghỉ ngơi...</p>
      </div>
      <div class="sakura-petals">
        <div class="petal"></div>
        <div class="petal"></div>
        <div class="petal"></div>
        <div class="petal"></div>
        <div class="petal"></div>
      </div>
    </div>
  </section>
</template>

<script setup>
import Products from '@/components/ProductList.vue'
import { userProductStore } from '../store/ProductAPI'
import { computed, onMounted, ref, watch } from 'vue'

const store = userProductStore();
const page = ref(1);
const perPage = ref(8);
const jumpPage = ref(1);

// Theo dõi thay đổi perPage
watch(perPage, () => {
  page.value = 1;
});

// Tính toán các chỉ số
const totalPages = computed(() => Math.ceil(store.products.length / perPage.value));
const startIndex = computed(() => (page.value - 1) * perPage.value);
const endIndex = computed(() => Math.min(startIndex.value + perPage.value, store.products.length));

const pageProduct = computed(() => {
  const start = startIndex.value;
  return store.products.slice(start, start + perPage.value);
});

// Tính toán các trang hiển thị
const visiblePages = computed(() => {
  const pages = [];
  const maxVisible = 5;
  
  if (totalPages.value <= maxVisible) {
    for (let i = 1; i <= totalPages.value; i++) {
      pages.push(i);
    }
  } else {
    if (page.value <= 3) {
      pages.push(1, 2, 3, 4, '...', totalPages.value);
    } else if (page.value >= totalPages.value - 2) {
      pages.push(1, '...', totalPages.value - 3, totalPages.value - 2, totalPages.value - 1, totalPages.value);
    } else {
      pages.push(1, '...', page.value - 1, page.value, page.value + 1, '...', totalPages.value);
    }
  }
  
  return pages;
});

// Chuyển trang
function gotoPage(p) {
  if (p >= 1 && p <= totalPages.value) {
    page.value = p;
    jumpPage.value = p;
    scrollToTop();
    playNatureSound();
  }
}

// Nhảy đến trang
function jumpToPage() {
  const p = parseInt(jumpPage.value);
  if (!isNaN(p) && p >= 1 && p <= totalPages.value) {
    gotoPage(p);
  }
}

// Cuộn lên đầu
function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

// Hiệu ứng âm thanh nhẹ
function playNatureSound() {
  // Có thể thêm âm thanh lá xào xạc nhẹ
  console.log('Nature sound effect - optional to add');
}

// Phím tắt
function handleKeydown(e) {
  if (e.key === 'ArrowLeft' && page.value > 1) {
    gotoPage(page.value - 1);
  } else if (e.key === 'ArrowRight' && page.value < totalPages.value) {
    gotoPage(page.value + 1);
  }
}

onMounted(() => {
  store.fetProduct();
  window.addEventListener('keydown', handleKeydown);
});

import { onUnmounted } from 'vue';
onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown);
});
</script>

<style scoped>
/* Biến màu theo theme bonsai */
:root {
  --color-earth: #8B4513;
  --color-moss: #2E8B57;
  --color-stone: #708090;
  --color-bark: #654321;
  --color-leaf-light: #90EE90;
  --color-leaf-dark: #228B22;
  --color-zen: #F5F5DC;
  --color-sand: #E6D3A7;
  --color-water: #87CEEB;
}

.products-section {
  background: linear-gradient(135deg, var(--color-zen) 0%, var(--color-sand) 100%);
  padding: 60px 20px;
  min-height: 100vh;
  position: relative;
  overflow: hidden;
}

/* Hiệu ứng nền thiền */
.products-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: 
    radial-gradient(circle at 20% 80%, rgba(46, 139, 87, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 80% 20%, rgba(139, 69, 19, 0.1) 0%, transparent 50%);
  pointer-events: none;
}

.section-header {
  text-align: center;
  margin-bottom: 50px;
  position: relative;
  z-index: 1;
}

.section-title {
  font-size: 2.8rem;
  color: var(--color-bark);
  margin-bottom: 15px;
  font-weight: 700;
  font-family: 'Georgia', serif;
  text-shadow: 1px 1px 2px rgba(0,0,0,0.1);
  letter-spacing: 1px;
}

.section-subtitle {
  font-size: 1.2rem;
  color: var(--color-moss);
  max-width: 600px;
  margin: 0 auto;
  font-style: italic;
  position: relative;
  padding-bottom: 20px;
}

.section-subtitle::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100px;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--color-moss), transparent);
}

.pagination-info {
  background: rgba(245, 245, 220, 0.9);
  border-radius: 12px;
  padding: 20px 25px;
  margin-bottom: 40px;
  border: 1px solid rgba(139, 69, 19, 0.2);
  box-shadow: 0 4px 15px rgba(0,0,0,0.05);
  position: relative;
  z-index: 1;
}

.pagination-stats {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
}

.stats-left {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.stats-text {
  font-size: 1rem;
  color: var(--color-bark);
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 8px;
}

.icon-leaf, .icon-tree, .icon-stone {
  font-style: normal;
  display: inline-block;
  width: 20px;
  height: 20px;
  background: currentColor;
  mask-size: contain;
  mask-repeat: no-repeat;
}

.icon-leaf {
  mask-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 24 24'%3E%3Cpath d='M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z'/%3E%3C/svg%3E");
  color: var(--color-moss);
}

.icon-tree {
  mask-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 24 24'%3E%3Cpath d='M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z'/%3E%3C/svg%3E");
  color: var(--color-earth);
}

.page-indicator {
  font-size: 0.9rem;
  color: var(--color-stone);
  padding: 4px 12px;
  background: rgba(112, 128, 144, 0.1);
  border-radius: 20px;
  border-left: 3px solid var(--color-moss);
}

.items-per-page {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 15px;
  background: rgba(255, 255, 255, 0.7);
  border-radius: 8px;
  border: 1px solid rgba(139, 69, 19, 0.3);
}

.items-per-page label {
  color: var(--color-bark);
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  gap: 6px;
}

.per-page-select {
  padding: 8px 12px;
  border: 1px solid var(--color-earth);
  border-radius: 6px;
  background: white;
  color: var(--color-bark);
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s ease;
  min-width: 60px;
}

.per-page-select:focus {
  outline: none;
  border-color: var(--color-moss);
  box-shadow: 0 0 0 2px rgba(46, 139, 87, 0.2);
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 30px;
  margin-bottom: 60px;
  position: relative;
  z-index: 1;
}

.product-item {
  transition: all 0.4s ease;
}

.product-item:hover {
  transform: translateY(-5px) scale(1.02);
}

.pagination-container {
  background: rgba(245, 245, 220, 0.95);
  border-radius: 16px;
  padding: 30px;
  border: 1px solid rgba(139, 69, 19, 0.3);
  box-shadow: 0 8px 25px rgba(0,0,0,0.08);
  position: relative;
  overflow: hidden;
  z-index: 1;
}

/* Hiệu ứng nước trong chậu */
.pagination-container::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, 
    transparent, 
    var(--color-water), 
    var(--color-moss), 
    var(--color-water), 
    transparent);
  animation: waterFlow 3s infinite linear;
}

@keyframes waterFlow {
  0% { background-position: -200px 0; }
  100% { background-position: 200px 0; }
}

.pagination-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
  margin-bottom: 30px;
  flex-wrap: wrap;
  position: relative;
}

/* Nhánh cây trang trí */
.branch-decoration {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 0;
}

.left-branch {
  left: -20px;
}

.right-branch {
  right: -20px;
}

.branch {
  width: 40px;
  height: 3px;
  background: var(--color-bark);
  position: relative;
}

.branch::before {
  content: '';
  position: absolute;
  width: 20px;
  height: 3px;
  background: var(--color-bark);
  transform: rotate(30deg);
  top: -8px;
  left: 10px;
}

.branch::after {
  content: '';
  position: absolute;
  width: 15px;
  height: 3px;
  background: var(--color-bark);
  transform: rotate(-20deg);
  top: 8px;
  left: 25px;
}

.leaf {
  position: absolute;
  width: 8px;
  height: 8px;
  background: var(--color-leaf-dark);
  border-radius: 50% 0;
}

.left-branch .leaf:nth-child(2) {
  top: -12px;
  left: 15px;
  transform: rotate(45deg);
}

.left-branch .leaf:nth-child(3) {
  top: 5px;
  left: 30px;
  transform: rotate(-30deg);
}

/* Nút phân trang */
.pagination-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 20px;
  border: 2px solid var(--color-earth);
  border-radius: 25px;
  background: white;
  color: var(--color-bark);
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 0.95rem;
  font-weight: 500;
  position: relative;
  overflow: hidden;
  z-index: 1;
}

.pagination-btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(46, 139, 87, 0.1), transparent);
  transition: left 0.6s;
}

.pagination-btn:hover:not(:disabled)::before {
  left: 100%;
}

.pagination-btn:hover:not(:disabled) {
  border-color: var(--color-moss);
  color: var(--color-moss);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(46, 139, 87, 0.2);
}

.pagination-btn:disabled {
  background: #f0f0f0;
  border-color: #ddd;
  color: #aaa;
  cursor: not-allowed;
}

.pagination-icon {
  width: 18px;
  height: 18px;
}

.btn-label {
  font-size: 0.9rem;
}

/* Danh sách trang */
.page-numbers {
  display: flex;
  gap: 8px;
  margin: 0 15px;
  position: relative;
  z-index: 1;
}

.page-number-btn {
  position: relative;
  width: 48px;
  height: 48px;
  border: 2px solid var(--color-earth);
  border-radius: 50%;
  background: white;
  color: var(--color-bark);
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.4s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.page-number-btn:hover {
  border-color: var(--color-moss);
  color: var(--color-moss);
  transform: translateY(-3px) scale(1.05);
}

.page-number-btn.active {
  background: linear-gradient(135deg, var(--color-moss), var(--color-leaf-dark));
  color: white;
  border-color: var(--color-moss);
  box-shadow: 0 6px 20px rgba(46, 139, 87, 0.3);
  transform: translateY(-3px);
}

.page-number-btn.trunk-page {
  border-width: 3px;
  border-color: var(--color-bark);
}

/* Lá trang trí trên nút active */
.leaf-decoration {
  position: absolute;
  top: -5px;
  right: -5px;
  display: flex;
  gap: 2px;
}

.mini-leaf {
  width: 6px;
  height: 6px;
  background: var(--color-leaf-light);
  border-radius: 50% 0;
  transform: rotate(45deg);
}

.mini-leaf:nth-child(2) {
  transform: rotate(-45deg);
}

/* Ellipsis với hiệu ứng thiền */
.page-ellipsis {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
}

.ellipsis-dots {
  display: flex;
  gap: 4px;
}

.dot {
  width: 6px;
  height: 6px;
  background: var(--color-stone);
  border-radius: 50%;
  opacity: 0.6;
  animation: dotPulse 1.5s infinite;
}

.dot:nth-child(2) {
  animation-delay: 0.2s;
}

.dot:nth-child(3) {
  animation-delay: 0.4s;
}

@keyframes dotPulse {
  0%, 100% { opacity: 0.3; transform: scale(0.8); }
  50% { opacity: 1; transform: scale(1.2); }
}

/* Phần nhảy trang thiền định */
.meditation-jump {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  flex-wrap: wrap;
  padding-top: 25px;
  border-top: 1px solid rgba(139, 69, 19, 0.2);
  position: relative;
}

.zen-circle {
  position: absolute;
  width: 40px;
  height: 40px;
  border: 2px solid var(--color-stone);
  border-radius: 50%;
  opacity: 0.3;
  animation: zenRotate 20s infinite linear;
}

@keyframes zenRotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.jump-text {
  color: var(--color-bark);
  font-size: 1rem;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 8px;
}

.jump-input-container {
  position: relative;
}

.jump-input {
  width: 100px;
  padding: 12px 15px 12px 40px;
  border: 2px solid var(--color-earth);
  border-radius: 25px;
  font-size: 1rem;
  text-align: center;
  background: white;
  color: var(--color-bark);
  transition: all 0.3s ease;
}

.jump-input:focus {
  outline: none;
  border-color: var(--color-moss);
  box-shadow: 0 0 0 3px rgba(46, 139, 87, 0.1);
}

.input-decoration {
  position: absolute;
  top: 8px;
  left: 15px;
  display: flex;
  gap: 3px;
}

.moss-dot {
  width: 4px;
  height: 4px;
  background: var(--color-moss);
  border-radius: 50%;
}

.jump-btn {
  position: relative;
  padding: 12px 30px;
  background: linear-gradient(135deg, var(--color-earth), var(--color-bark));
  color: white;
  border: none;
  border-radius: 25px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  overflow: hidden;
  transition: all 0.3s ease;
}

.jump-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(139, 69, 19, 0.3);
}

.btn-wave {
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
  transition: left 0.6s;
}

.jump-btn:hover .btn-wave {
  left: 100%;
}

/* Trạng thái không có sản phẩm */
.zen-garden {
  text-align: center;
  padding: 60px 20px;
  background: rgba(245, 245, 220, 0.8);
  border-radius: 20px;
  border: 2px dashed var(--color-earth);
  position: relative;
  overflow: hidden;
}

.zen-stones {
  position: absolute;
  bottom: 20px;
  left: 20px;
  display: flex;
  gap: 15px;
}

.stone {
  width: 40px;
  height: 20px;
  background: var(--color-stone);
  border-radius: 50% 50% 0 0;
  opacity: 0.7;
}

.stone:nth-child(2) {
  transform: scale(0.8);
  margin-left: 10px;
}

.stone:nth-child(3) {
  transform: scale(1.2);
}

.bonsai-empty {
  position: relative;
  z-index: 1;
}

.empty-pot {
  position: relative;
  width: 80px;
  height: 40px;
  margin: 0 auto 30px;
}

.pot {
  width: 100%;
  height: 100%;
  background: var(--color-earth);
  border-radius: 10px 10px 0 0;
  position: relative;
  overflow: hidden;
}

.pot::before {
  content: '';
  position: absolute;
  top: 5px;
  left: 5px;
  right: 5px;
  height: 2px;
  background: rgba(255,255,255,0.3);
  border-radius: 2px;
}

.soil {
  position: absolute;
  top: -10px;
  left: 10px;
  right: 10px;
  height: 15px;
  background: var(--color-bark);
  border-radius: 50% 50% 0 0;
}

.zen-garden h3 {
  font-size: 1.8rem;
  color: var(--color-bark);
  margin-bottom: 10px;
  font-weight: 600;
}

.zen-garden p {
  color: var(--color-stone);
  font-size: 1.1rem;
  font-style: italic;
}

.sakura-petals {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
}

.petal {
  position: absolute;
  width: 15px;
  height: 15px;
  background: linear-gradient(135deg, #FFB7C5, #FF69B4);
  border-radius: 50% 50% 0 50%;
  opacity: 0.7;
  animation: petalFall 10s infinite linear;
}

.petal:nth-child(1) {
  top: -20px;
  left: 10%;
  animation-delay: 0s;
}
.petal:nth-child(2) {
  top: -20px;
  left: 30%;
  animation-delay: 1s;
}
.petal:nth-child(3) {
  top: -20px;
  left: 50%;
  animation-delay: 2s;
}
.petal:nth-child(4) {
  top: -20px;
  left: 70%;
  animation-delay: 3s;
}
.petal:nth-child(5) {
  top: -20px;
  left: 90%;
  animation-delay: 4s;
}

@keyframes petalFall {
  0% {
    transform: translateY(0) rotate(0deg);
    opacity: 0;
  }
  10% {
    opacity: 0.7;
  }
  90% {
    opacity: 0.7;
  }
  100% {
    transform: translateY(100vh) rotate(360deg);
    opacity: 0;
  }
}

/* Responsive */
@media (max-width: 768px) {
  .products-section {
    padding: 40px 15px;
  }
  
  .section-title {
    font-size: 2.2rem;
  }
  
  .pagination-stats {
    flex-direction: column;
    align-items: stretch;
    gap: 15px;
  }
  
  .stats-left {
    align-items: center;
    text-align: center;
  }
  
  .items-per-page {
    justify-content: center;
  }
  
  .product-grid {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 20px;
  }
  
  .pagination-wrapper {
    gap: 8px;
  }
  
  .pagination-btn {
    padding: 8px 15px;
    font-size: 0.9rem;
  }
  
  .page-number-btn {
    width: 42px;
    height: 42px;
    font-size: 0.9rem;
  }
  
  .branch-decoration {
    display: none;
  }
  
  .meditation-jump {
    flex-direction: column;
    gap: 15px;
  }
}

@media (max-width: 480px) {
  .product-grid {
    grid-template-columns: 1fr;
  }
  
  .page-numbers {
    margin: 0 5px;
  }
  
  .page-number-btn {
    width: 38px;
    height: 38px;
  }
  
  .pagination-btn .btn-label {
    display: none;
  }
  
  .pagination-btn {
    padding: 10px;
  }
}

/* Hiệu ứng chuyển trang */
.page-number-btn::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0;
  height: 0;
  background: radial-gradient(circle, var(--color-leaf-light), transparent);
  transform: translate(-50%, -50%);
  transition: width 0.6s, height 0.6s;
  border-radius: 50%;
}

.page-number-btn:active::after {
  width: 100px;
  height: 100px;
}
</style>
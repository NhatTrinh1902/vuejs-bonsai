<template>
  <div class="sanpham-page">
    <h1 class="page-title">Tất cả sản phẩm</h1>

    <div class="product-list">
      <div
        v-for="sp in filteredProducts"
        :key="sp.id"
        class="product-card"
        @click="goToDetail(sp.id)"
      >
        <img :src="require(`@/assets/image/${sp.hinh}`)" :alt="sp.tensp" />
        <h3>{{ sp.tensp }}</h3>
        <p>{{ sp.gia.toLocaleString() }}₫</p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      products: [],
      filteredProducts: [],
    };
  },
  watch: {
    // Theo dõi query param mỗi khi thay đổi (khi click NIKE / ADIDAS)
    "$route.query.category": {
      immediate: true,
      handler() {
        this.loadProducts();
      },
    },
  },
  methods: {
    loadProducts() {
      fetch("http://localhost:3000/products")
        .then((res) => res.json())
        .then((data) => {
          this.products = data;

          const categoryId = this.$route.query.category
            ? Number(this.$route.query.category)
            : null;

          // Nếu có category → lọc sản phẩm theo category_id
          if (categoryId) {
            this.filteredProducts = this.products.filter(
              (sp) => sp.category_id === categoryId
            );
          } else {
            // Không chọn hãng → hiện tất cả sản phẩm
            this.filteredProducts = this.products;
          }
        })
        .catch((err) => console.error("Lỗi tải sản phẩm:", err));
    },

    goToDetail(id) {
      this.$router.push({ name: "ProductDetail", params: { id } });
    },
  },
};
</script>

<style scoped>
.sanpham-page {
  padding: 30px;
}

.page-title {
  text-align: center;
  color: #333;
  margin-bottom: 20px;
}

.product-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 25px;
}

.product-card {
  background: #fff;
  border: 1px solid #ddd;
  border-radius: 12px;
  padding: 15px;
  text-align: center;
  cursor: pointer;
  transition: 0.25s;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
}

.product-card img {
  width: 100%;
  height: 180px;
  object-fit: contain;
  margin-bottom: 10px;
}

.product-card h3 {
  font-size: 1.05rem;
  margin: 6px 0;
}

.product-card p {
  color: #b30404;
  font-weight: bold;
}
</style>

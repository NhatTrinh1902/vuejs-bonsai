<template>
  <div class="product-detail" v-if="store.productdetail && store.productdetail.hinh">
    <div class="detail-content">
      <div class="image-box">
        <img v-if="store.productdetail && store.productdetail.hinh"
          :src="require(`@/assets/image/${store.productdetail.hinh}`)"
          alt=""
        />
      </div>
      <div class="info-box">
        <h1 class="product-title">{{store.productdetail.tensp}}</h1>
        <p class="price">Tổng giá: {{store.productdetail.gia.toLocaleString()}} đ</p>
        <div class="size-select">
          <label>Chọn size:</label>
          <div class="size-btn-group">
            <button v-for="s in store.sizes"
              :key="s.id"
              :class="['size-btn',{active:Number(selectedSize)===Number(s.id)}]"
              @click="selectedSize=s.id"
              type="button"
            >
            {{s.tensize}} 
            </button>
          </div>
        </div>
        <button class="add-cart-btn" @click="addToCart" >
          Thêm vào giỏ hàng
        </button>
      </div>
    </div>
  </div>
  <div v-else>
    <p>Không tìm thấy sản phẩm.</p>
  </div>
</template>

<script setup>
import {ref, onMounted } from "vue";
import { useRoute } from "vue-router";
import { userProductStore } from "@/store/ProductAPI";
import {useCartStore} from "@/store/cart"

const router=useRoute();
const store=userProductStore();
const cartStore=useCartStore();
const selectedSize = ref(null);
// thêm sản phẩm vào giỏ hàng
function addToCart()
{
  if(!store.productdetail) return;
  let sizeId=selectedSize.value;
  let sizeObj=store.sizes.find((s)=>Number(s.id)===Number(sizeId))

  if(!sizeObj&&store.sizes.length>0)
  {
    sizeObj=store.sizes.reduce(
      (min,s)=>(Number(s.id))<Number(min.id)?s:min),store.sizes[0];
  }
    sizeId=sizeObj.id
    selectedSize.value=sizeId
   
  const base=store.productdetail.gia
  //lấy giá size mình chọn
  const sizeprice=sizeObj?sizeObj.price:0;
  // tính tổng hết giá đã chọn
  const price =base+sizeprice;
  // tạo ra đối tượng đưa vào giỏ hàng
  // thường ai sẽ quản lý thêm, xóa, sửa dữ liệu, chính là store
  cartStore.addItemCart({
    id:store.productdetail.id,
    name:store.productdetail.tensp,
    image:store.productdetail.hinh,
    size: 
    {
      idsize:sizeObj.id,
      namesize:sizeObj.tensize,
      price:sizeObj.price,
    },
    topping: [], // bỏ topping vì giày không dùng
    price:price
  });
  alert("Đã thêm vào giỏ hàng");

}
onMounted(async () => {
  const id = Number(router.params.id);
  
  await Promise.all([
    store.fetchProductDetail(id),
    store.fetProductSizes(),
  ]);
});
</script>

<style scoped>
.product-detail {
  width: 100%;
  max-width: 900px;
  margin: 40px auto;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.1);
  padding: 40px 32px;
}
.detail-content {
  display: flex;
  gap: 40px;
  align-items: flex-start;
}
.image-box {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
}
.image-box img {
  width: 320px;
  height: 320px;
  object-fit: cover;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}
.info-box {
  flex: 2;
  text-align: left;
}
.product-title {
  font-size: 2.2rem;
  color: #0c2b44;
  margin-bottom: 18px;
}
.price {
  font-size: 1.3rem;
  color: #b30404;
  margin-bottom: 18px;
}
.size-select,
.topping-select {
  margin-bottom: 22px;
}
.size-btn-group {
  display: flex;
  gap: 12px;
  margin-top: 8px;
}
.size-btn {
  padding: 8px 18px;
  border: 1px solid #b30404;
  background: #fff;
  color: #b30404;
  border-radius: 20px;
  cursor: pointer;
  font-size: 1rem;
  transition: background 0.2s, color 0.2s;
}
.size-btn.active,
.size-btn:hover {
  background: #b30404;
  color: #fff;
}
.topping-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 24px;
  margin-top: 8px;
}
.topping-item {
  font-size: 1rem;
  color: #333;
  display: flex;
  align-items: center;
  gap: 6px;
}
.add-cart-btn {
  margin-top: 28px;
  padding: 12px 32px;
  background: #0c2b44;
  color: #fff;
  border: none;
  border-radius: 24px;
  font-size: 1.1rem;
  cursor: pointer;
  transition: background 0.2s;
}
.add-cart-btn:hover {
  background: #b30404;
}
</style>
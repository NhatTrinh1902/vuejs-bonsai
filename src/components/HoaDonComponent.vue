<template>
  <div class="hoadon-modal">
    <div class="hoadon-content">
      <h2>Hóa Đơn Thanh Toán</h2>
      <form class="customer-info" @submit.prevent >
        <label>Họ tên khách hàng:
          <input v-model="customer.name" type="text" required />
        </label>
        <label>Số điện thoại:
          <input   type="email" required />
        </label>
        <label>Email:
          <input required />
        </label>
        <label>Địa chỉ:
          <input  required />
        </label>
      </form>
      <h3>Danh sách sản phẩm</h3>
      <table class="cart-table">
        <thead>
          <tr>
            <th>Tên sản phẩm</th>
            <th>Số lượng</th>
            <th>Size</th>
            <th>Thành tiền</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in props.cartItems" :key="item.id">
            <td>{{ item.name }}</td>
            <td>{{ item.quantity }}</td>
            <td>{{ item.size.namesize }}</td>
            <td>{{ item.price.toLocaleString() }} đ</td>
            <td>{{ (item.price * item.quantity).toLocaleString() }} đ</td>
          </tr>
        </tbody>

      </table>
      <div class="total">
        Tổng tiền: <b>{{ totalPrice.toLocaleString() }} đ</b>
      </div>


      <div class="payment-method">
        <label>
          <input type="radio" value="cash" v-model="paymentMethod"/> Tiền mặt
        </label>
        <label>
          <input type="radio" value="bank" v-model="paymentMethod"/> Ngân hàng
        </label>
      </div>
      <div v-if="paymentMethod==='bank' && qrImage" class="qr-section">
        <div class="qr-title">Quét mã QR để thanh toán</div>
        <img :src="qrImage" alt="QR ngân hàng" class="qr-image" />
        <div class="qr-note">Vui lòng chuyển khoản đúng số tiền và ghi rõ nội dung!</div>
      </div>
      <div class="hoadon-actions">
        <button class="close-btn" @click="onHoaDonClose" >Đóng</button>
        <button class="pay-btn" @click="onpay" :disabled="!paymentMethod">Xác nhận thanh toán</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import {computed, defineProps, defineEmits, ref} from 'vue'
import {useHoaDonStore} from '../store/hoadon'
//khai báo biến thanh toán
const paymentMethod=ref('')
const hoadonStore=useHoaDonStore()
const props=defineProps({
  cartItems:{
    type:Array,
    required:true
  }
});
// vì khi thanh toán là cần lưu đối tượng là khách hàng nên khai báo biến ban đầu
// dạng object {}
const customer=ref({name:'',email:'',phone:'',address:''})
// tính tổng tiền trong giỏ hàng
const totalPrice = computed(()=>{
  return props.cartItems.reduce((total,item)=>{
    return total+(item.price*item.quantity)
  },0)
})
// lấy mã QR đã được sinh ra bên trong hoadon store
const qrImage=computed(()=>hoadonStore.qrImage(paymentMethod.value,customer.value,totalPrice.value)); 
const emit=defineEmits(['close'])
function onHoaDonClose(){
  emit('close')
}
// thêm thông tin vào trong database
async function onpay(){
  if(!paymentMethod.value)
  {
    alert('Vui lòng chọn phương thức thanh toán')
    return
  }
  // xử lý thanh toán ở đây
  // add thông tin vào bảng user
  hoadonStore.addUer(customer.value)
}
</script>

<style scoped>
.hoadon-modal {
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(2px);
}

.hoadon-content {
  background: #fff;
  width: 520px;
  max-height: 90vh;
  overflow-y: auto;
  border-radius: 14px;
  padding: 28px 30px;
  box-shadow: 0 12px 40px rgba(0,0,0,0.25);
  animation: fadeUp 0.25s ease-out;
}

@keyframes fadeUp {
  from { transform: translateY(10px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

h2 {
  text-align: center;
  margin-bottom: 18px;
  color: #2e7d32;
}

.customer-info label {
  display: block;
  margin-bottom: 12px;
  font-weight: 600;
  color: #333;
}

.customer-info input {
  width: 100%;
  padding: 8px 12px;
  border-radius: 8px;
  border: 1px solid #bdbdbd;
  margin-top: 6px;
  transition: 0.2s ease;
}

.customer-info input:focus {
  outline: none;
  border-color: #4caf50;
  box-shadow: 0 0 5px rgba(76, 175, 80, 0.4);
}

.cart-table {
  width: 100%;
  border-collapse: collapse;
  margin: 15px 0;
  font-size: 0.95rem;
}

.cart-table th {
  background: #f5f5f5;
  font-weight: 700;
}

.cart-table th,
.cart-table td {
  border: 1px solid #e0e0e0;
  padding: 8px 10px;
  text-align: center;
}

.total {
  text-align: right;
  font-size: 1.15rem;
  margin: 15px 0;
  font-weight: bold;
  color: #333;
}

.payment-method {
  margin: 20px 0;
  display: flex;
  gap: 30px;
  font-weight: 600;
}

.payment-method label {
  cursor: pointer;
}

.qr-section {
  text-align: center;
  margin-bottom: 20px;
}

.qr-title {
  font-weight: 600;
  margin-bottom: 8px;
}

.qr-image {
  width: 200px;
  height: 200px;
  border: 2px solid #eee;
  border-radius: 6px;
  object-fit: contain;
  margin-bottom: 6px;
}

.qr-note {
  font-size: 0.95rem;
  color: #388e3c;
  margin-bottom: 10px;
}

.hoadon-actions {
  display: flex;
  justify-content: flex-end;
  gap: 15px;
  margin-top: 20px;
}

.close-btn,
.pay-btn {
  padding: 10px 22px;
  border-radius: 8px;
  border: none;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: 0.25s ease;
}

.close-btn {
  background: #e0e0e0;
  color: #333;
}

.close-btn:hover {
  background: #c7c7c7;
}

.pay-btn {
  background: #4caf50;
  color: #fff;
}

.pay-btn:hover {
  background: #2e7d32;
}

.pay-btn:disabled {
  background: #9ccc9c;
  cursor: not-allowed;
}
</style>

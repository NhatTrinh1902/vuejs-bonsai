<template>
  <div v-if="show" class="modal-overlay" @click="closeModal">
    <div class="modal-content" @click.stop>
      <button class="close-btn" @click="closeModal">&times;</button>
      
      <div class="modal-header">
        <h2>Đăng nhập</h2>
        <p>Chào mừng bạn trở lại!</p>
      </div>

      <!-- Thông báo thành công -->
      <div v-if="successMessage" class="alert alert-success">
        {{ successMessage }}
      </div>

      <!-- Thông báo lỗi -->
      <div v-if="errorMessage" class="alert alert-error">
        {{ errorMessage }}
      </div>

      <form @submit.prevent="handleLogin" class="login-form">
        <div class="form-group">
          <label for="email">Email hoặc Số điện thoại</label>
          <div class="input-wrapper">
            <i class="icon-user">👤</i>
            <input
              type="text"
              id="email"
              v-model="formData.email"
              placeholder="Nhập email hoặc số điện thoại"
              required
            />
          </div>
        </div>

        <div class="form-group">
          <label for="password">Mật khẩu</label>
          <div class="input-wrapper">
            <i class="icon-lock">🔒</i>
            <input
              :type="showPassword ? 'text' : 'password'"
              id="password"
              v-model="formData.password"
              placeholder="Nhập mật khẩu"
              required
            />
            <button
              type="button"
              class="toggle-password"
              @click="showPassword = !showPassword"
            >
              {{ showPassword ? 'A' : 'B' }}
            </button>
          </div>
        </div>

        <div class="form-options">
          <label class="remember-me">
            <input type="checkbox" v-model="formData.remember" />
            <span>Ghi nhớ đăng nhập</span>
          </label>
          <a href="#" class="forgot-password">Quên mật khẩu?</a>
        </div>

        <button type="submit" class="btn-submit" :disabled="isSubmitting">
          {{ isSubmitting ? 'Đang đăng nhập...' : 'Đăng nhập' }}
        </button>

        <div class="divider">
          <span>Hoặc đăng nhập với</span>
        </div>

        <div class="social-login">
          <button type="button" class="btn-social btn-google">
            <i>G</i> Google
          </button>
          <button type="button" class="btn-social btn-facebook">
            <i>f</i> Facebook
          </button>
        </div>

        <p class="register-link">
          Chưa có tài khoản? 
          <a href="#" @click.prevent="switchToRegister">Đăng ký ngay</a>
        </p>
      </form>
    </div>
  </div>
</template>

<script setup>
import {defineProps,defineEmits,ref} from 'vue'
import {userAuthStore} from '@/store/auth'
defineProps({
  show:{
    type:Boolean,
    default:false
  }
})
const showPassword = ref(false);
const isSubmitting = ref(false);
const successMessage = ref('');
const errorMessage = ref('');
const authStore=userAuthStore();
// tạo đối tượng đăng nhập
const formData=ref({
  email:'',
  password:'',
  remember:false
})
const emit=defineEmits(['close','switchToRegister'])

const closeModal=()=>{
  emit('close')
  // reset form
  formData.value={
     email:'',
    password:'',
    remember:false
  }
}
// phương thức đăng nhập
const handleLogin=async()=>{
  //reset message
  successMessage.value='';
  errorMessage.value='';
  // kiểm tra xem người dùng có nhập hay không
  if(!formData.value.email||!formData.value.password){
    errorMessage.value="Vui lòng nhập đầy đủ thông tin";
    return;
  }
  isSubmitting.value=true;
  // tiến hành đăng nhập
  try {
    const result= await authStore.login({
      email:formData.value.email,
      password:formData.value.password
    });
    if(result)
    {
      successMessage.value=`Đăng nhập thành công, xin chào ${result.data.fullname}`;
      // chờ 2s sau đóng lại login
      setTimeout(()=>{
        closeModal();
      },2000)
    }
    else
    {
      errorMessage.value='Đăng nhập thất bại'
    }
  } catch (error) {
    console.error='Có lỗi xảy ra. Vui lòng thử lại'
  }finally{
    isSubmitting.value=false
  }

}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(5px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.modal-content {
  background: #fff;
  border-radius: 20px;
  padding: 40px;
  max-width: 450px;
  width: 90%;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  animation: slideUp 0.3s ease;
}

@keyframes slideUp {
  from {
    transform: translateY(50px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.close-btn {
  position: absolute;
  top: 15px;
  right: 15px;
  background: transparent;
  border: none;
  font-size: 32px;
  cursor: pointer;
  color: #999;
  transition: color 0.3s, transform 0.3s;
  line-height: 1;
  padding: 0;
  width: 32px;
  height: 32px;
}

.close-btn:hover {
  color: #333;
  transform: rotate(90deg);
}

.modal-header {
  text-align: center;
  margin-bottom: 30px;
}

.modal-header h2 {
  font-size: 28px;
  color: #0c2b44;
  margin-bottom: 8px;
  font-weight: 700;
}

.modal-header p {
  color: #666;
  font-size: 15px;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-group label {
  color: #333;
  font-weight: 600;
  font-size: 14px;
}

.input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.input-wrapper input {
  width: 100%;
  padding: 14px 45px;
  border: 2px solid #e0e0e0;
  border-radius: 12px;
  font-size: 15px;
  transition: all 0.3s;
  outline: none;
}

.input-wrapper input:focus {
  border-color: #d39e63;
  box-shadow: 0 0 0 3px rgba(211, 158, 99, 0.1);
}

.input-wrapper i {
  position: absolute;
  left: 15px;
  font-size: 18px;
  opacity: 0.6;
}

.toggle-password {
  position: absolute;
  right: 15px;
  background: transparent;
  border: none;
  cursor: pointer;
  font-size: 18px;
  padding: 0;
}

.form-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
}

.remember-me {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  color: #666;
}

.remember-me input[type="checkbox"] {
  width: 18px;
  height: 18px;
  cursor: pointer;
}

.forgot-password {
  color: #d39e63;
  text-decoration: none;
  font-weight: 600;
  transition: color 0.3s;
}

.forgot-password:hover {
  color: #c48a4f;
  text-decoration: underline;
}

.btn-submit {
  background: linear-gradient(135deg, #d39e63 0%, #c48a4f 100%);
  color: #fff;
  border: none;
  padding: 15px;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s;
  text-transform: uppercase;
  letter-spacing: 1px;
  box-shadow: 0 4px 15px rgba(211, 158, 99, 0.3);
}

.btn-submit:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(211, 158, 99, 0.4);
}

.btn-submit:active {
  transform: translateY(0);
}

.btn-submit:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

.divider {
  position: relative;
  text-align: center;
  margin: 20px 0;
}

.divider::before,
.divider::after {
  content: '';
  position: absolute;
  top: 50%;
  width: 40%;
  height: 1px;
  background: #e0e0e0;
}

.divider::before {
  left: 0;
}

.divider::after {
  right: 0;
}

.divider span {
  background: #fff;
  padding: 0 15px;
  color: #999;
  font-size: 14px;
}

.social-login {
  display: flex;
  gap: 15px;
}

.btn-social {
  flex: 1;
  padding: 12px;
  border: 2px solid #e0e0e0;
  border-radius: 12px;
  background: #fff;
  cursor: pointer;
  font-size: 15px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.3s;
}

.btn-social i {
  font-weight: bold;
  font-size: 18px;
}

.btn-google:hover {
  background: #f5f5f5;
  border-color: #db4437;
  color: #db4437;
}

.btn-facebook:hover {
  background: #f5f5f5;
  border-color: #1877f2;
  color: #1877f2;
}

.register-link {
  text-align: center;
  color: #666;
  font-size: 14px;
  margin-top: 10px;
}

.register-link a {
  color: #d39e63;
  text-decoration: none;
  font-weight: 600;
  transition: color 0.3s;
}

.register-link a:hover {
  color: #c48a4f;
  text-decoration: underline;
}

/* Alert Messages */
.alert {
  padding: 14px 18px;
  border-radius: 12px;
  margin-bottom: 20px;
  font-size: 15px;
  font-weight: 500;
  animation: slideDown 0.3s ease;
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.alert-success {
  background: linear-gradient(135deg, #4caf50 0%, #45a049 100%);
  color: #fff;
  border: 2px solid #4caf50;
  box-shadow: 0 4px 12px rgba(76, 175, 80, 0.3);
}

.alert-error {
  background: linear-gradient(135deg, #f44336 0%, #d32f2f 100%);
  color: #fff;
  border: 2px solid #f44336;
  box-shadow: 0 4px 12px rgba(244, 67, 54, 0.3);
}
</style>

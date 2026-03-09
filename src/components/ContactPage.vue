<template>
  <div class="bonsai-connect">
    <!-- Header Banner -->
    <div class="page-banner">
      <div class="banner-overlay">
        <div class="banner-content">
          <h1 class="page-title">Kết Nối Bonsai</h1>
          <p class="page-subtitle">Chúng tôi luôn lắng nghe và sẵn sàng hỗ trợ bạn</p>
        </div>
      </div>
    </div>

    <!-- Contact Sections -->
    <div class="contact-container">
      <!-- Contact Info Cards -->
      <div class="contact-cards">
        <div class="contact-card" @click="handleCardClick('address')">
          <div class="card-icon">
            <i class="fas fa-map-marker-alt"></i>
          </div>
          <h3>Địa chỉ</h3>
          <p>123 Đường Cây Xanh, Quận 1</p>
          <p>Thành phố Hồ Chí Minh</p>
        </div>

        <div class="contact-card" @click="handleCardClick('phone')">
          <div class="card-icon">
            <i class="fas fa-phone"></i>
          </div>
          <h3>Điện thoại</h3>
          <p>+84 123 456 789</p>
          <p>+84 987 654 321</p>
        </div>

        <div class="contact-card" @click="handleCardClick('email')">
          <div class="card-icon">
            <i class="fas fa-envelope"></i>
          </div>
          <h3>Email</h3>
          <p>bonsaiongtre@gmail.com</p>
          <p>support@bonsaiongtree.com</p>
        </div>

        <div class="contact-card" @click="handleCardClick('hours')">
          <div class="card-icon">
            <i class="fas fa-clock"></i>
          </div>
          <h3>Giờ làm việc</h3>
          <p>Thứ 2 - Thứ 7: 8:00 - 18:00</p>
          <p>Chủ nhật: 8:00 - 12:00</p>
        </div>
      </div>

      <!-- Contact Form & Map -->
      <div class="contact-main">
        <!-- Contact Form -->
        <div class="contact-form-section">
          <h2>Gửi tin nhắn cho chúng tôi</h2>
          <p>Hãy để lại thông tin, chúng tôi sẽ phản hồi trong thời gian sớm nhất</p>
          
          <form class="contact-form" @submit.prevent="submitForm">
            <div class="form-row">
              <div class="form-group">
                <label for="name">Họ và tên *</label>
                <input type="text" id="name" v-model="form.name" required />
                <span class="error-message" v-if="errors.name">{{ errors.name }}</span>
              </div>
              <div class="form-group">
                <label for="email">Email *</label>
                <input type="email" id="email" v-model="form.email" required />
                <span class="error-message" v-if="errors.email">{{ errors.email }}</span>
              </div>
            </div>
            
            <div class="form-group">
              <label for="phone">Số điện thoại</label>
              <input type="tel" id="phone" v-model="form.phone" />
              <span class="error-message" v-if="errors.phone">{{ errors.phone }}</span>
            </div>
            
            <div class="form-group">
              <label for="subject">Chủ đề *</label>
              <select id="subject" v-model="form.subject" required>
                <option value="">Chọn chủ đề</option>
                <option value="support">Hỗ trợ kỹ thuật</option>
                <option value="purchase">Tư vấn mua hàng</option>
                <option value="warranty">Bảo hành</option>
                <option value="other">Khác</option>
              </select>
              <span class="error-message" v-if="errors.subject">{{ errors.subject }}</span>
            </div>
            
            <div class="form-group">
              <label for="message">Nội dung *</label>
              <textarea id="message" v-model="form.message" rows="5" required></textarea>
              <div class="char-counter">{{ form.message.length }}/500</div>
              <span class="error-message" v-if="errors.message">{{ errors.message }}</span>
            </div>
            
            <button type="submit" class="submit-btn" :disabled="isSubmitting">
              <i class="fas fa-paper-plane"></i>
              {{ isSubmitting ? 'Đang gửi...' : 'Gửi tin nhắn' }}
            </button>
          </form>
        </div>

        <!-- Map Section -->
        <div class="map-section">
          <h2>Đến thăm chúng tôi</h2>
          <div class="map-placeholder" @click="showLocationDetail">
            <div class="map-content">
              <i class="fas fa-map-marked-alt"></i>
              <h3>Bonsai Ông Trẻ</h3>
              <p>123 Đường Cây Xanh, Quận 1</p>
              <p>TP. Hồ Chí Minh</p>
              <button class="direction-btn">
                <i class="fas fa-directions"></i>
                Chỉ đường
              </button>
            </div>
          </div>
          
          <!-- FAQ Section -->
          <div class="faq-section">
            <h3>Câu hỏi thường gặp</h3>
            <div class="faq-list">
              <div v-for="faq in faqs" :key="faq.id" class="faq-item">
                <div class="faq-question" @click="toggleFaq(faq.id)">
                  <span>{{ faq.question }}</span>
                  <i class="fas fa-chevron-down" :class="{ rotated: faq.open }"></i>
                </div>
                <div class="faq-answer" :class="{ open: faq.open }">
                  <p>{{ faq.answer }}</p>
                  <div class="faq-actions" v-if="faq.actions">
                    <button v-for="action in faq.actions" :key="action.text" 
                            class="action-btn" 
                            @click.stop="handleFaqAction(action)">
                      <i :class="action.icon"></i>
                      {{ action.text }}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Success Modal -->
    <div v-if="showSuccessModal" class="modal-overlay" @click="closeModal">
      <div class="modal-content success-modal" @click.stop>
        <button class="modal-close" @click="closeModal">
          <i class="fas fa-times"></i>
        </button>
        <div class="modal-icon">
          <i class="fas fa-check-circle"></i>
        </div>
        <h2>Gửi thành công!</h2>
        <p>Cảm ơn bạn đã liên hệ với chúng tôi. Chúng tôi sẽ phản hồi trong thời gian sớm nhất.</p>
        <div class="modal-actions">
          <button class="btn-primary" @click="closeModal">Đóng</button>
          <button class="btn-secondary" @click="submitAnother">Gửi tin nhắn khác</button>
        </div>
      </div>
    </div>

    <!-- Location Detail Modal -->
    <div v-if="showLocationModal" class="modal-overlay" @click="closeModal">
      <div class="modal-content location-modal" @click.stop>
        <button class="modal-close" @click="closeModal">
          <i class="fas fa-times"></i>
        </button>
        <div class="modal-header">
          <h2>Bonsai Ông Trẻ</h2>
          <p class="location-address">
            <i class="fas fa-map-marker-alt"></i>
            123 Đường Cây Xanh, Quận 1, TP. Hồ Chí Minh
          </p>
        </div>
        <div class="modal-body">
          <div class="location-details">
            <div class="detail-item">
              <h3><i class="fas fa-clock"></i> Giờ mở cửa</h3>
              <p>Thứ 2 - Thứ 7: 8:00 - 18:00</p>
              <p>Chủ nhật: 8:00 - 12:00</p>
            </div>
            <div class="detail-item">
              <h3><i class="fas fa-phone"></i> Liên hệ</h3>
              <p>+84 123 456 789</p>
              <p>+84 987 654 321</p>
            </div>
            <div class="detail-item">
              <h3><i class="fas fa-info-circle"></i> Dịch vụ</h3>
              <p>Bán cây bonsai các loại</p>
              <p>Tư vấn chăm sóc miễn phí</p>
              <p>Dịch vụ uốn tỉa chuyên nghiệp</p>
            </div>
          </div>
          <div class="location-map">
            <div class="map-preview">
              <i class="fas fa-map"></i>
              <p>Bản đồ sẽ được hiển thị tại đây</p>
              <button class="btn-primary" @click="openGoogleMaps">
                <i class="fas fa-external-link-alt"></i>
                Mở Google Maps
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Contact Detail Modal -->
    <div v-if="showContactModal" class="modal-overlay" @click="closeModal">
      <div class="modal-content contact-modal" @click.stop>
        <button class="modal-close" @click="closeModal">
          <i class="fas fa-times"></i>
        </button>
        <div class="modal-header">
          <h2>{{ contactModal.title }}</h2>
        </div>
        <div class="modal-body">
          <div class="contact-details">
            <div v-for="detail in contactModal.details" :key="detail" class="contact-detail">
              <p>{{ detail }}</p>
              <button class="copy-btn" @click="copyToClipboard(detail)">
                <i class="fas fa-copy"></i>
                Sao chép
              </button>
            </div>
          </div>
          <div class="contact-actions">
            <button v-if="contactModal.type === 'phone'" class="action-btn primary" @click="makeCall">
              <i class="fas fa-phone"></i>
              Gọi ngay
            </button>
            <button v-if="contactModal.type === 'email'" class="action-btn primary" @click="sendEmail">
              <i class="fas fa-envelope"></i>
              Gửi email
            </button>
            <button class="action-btn secondary" @click="closeModal">
              Đóng
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'BonsaiConnect',
  data() {
    return {
      form: {
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      },
      errors: {},
      isSubmitting: false,
      showSuccessModal: false,
      showLocationModal: false,
      showContactModal: false,
      contactModal: {
        title: '',
        type: '',
        details: []
      },
      faqs: [
        {
          id: 1,
          question: "Làm thế nào để chăm sóc bonsai mới mua?",
          answer: "Bonsai mới mua cần được để ở nơi có ánh sáng nhẹ, tưới nước đều đặn và tránh thay đổi môi trường đột ngột trong 2 tuần đầu.",
          open: false,
          actions: [
            {
              text: "Xem hướng dẫn chi tiết",
              icon: "fas fa-book",
              action: "viewGuide"
            }
          ]
        },
        {
          id: 2,
          question: "Chính sách bảo hành như thế nào?",
          answer: "Chúng tôi bảo hành 30 ngày cho cây khỏe mạnh. Trong trường hợp cây có vấn đề, vui lòng liên hệ ngay với chúng tôi.",
          open: false,
          actions: [
            {
              text: "Liên hệ hỗ trợ",
              icon: "fas fa-headset",
              action: "contactSupport"
            }
          ]
        },
        {
          id: 3,
          question: "Có vận chuyển toàn quốc không?",
          answer: "Có, chúng tôi vận chuyển toàn quốc với chi phí hợp lý. Thời gian vận chuyển từ 2-5 ngày tùy khu vực.",
          open: false,
          actions: [
            {
              text: "Xem bảng giá vận chuyển",
              icon: "fas fa-truck",
              action: "viewShipping"
            }
          ]
        },
        {
          id: 4,
          question: "Có tư vấn chăm sóc miễn phí không?",
          answer: "Có, chúng tôi cung cấp dịch vụ tư vấn chăm sóc miễn phí trọn đời cho tất cả khách hàng.",
          open: false,
          actions: [
            {
              text: "Đặt lịch tư vấn",
              icon: "fas fa-calendar-check",
              action: "scheduleConsultation"
            }
          ]
        }
      ]
    }
  },
  methods: {
    validateForm() {
      this.errors = {};
      
      if (!this.form.name.trim()) {
        this.errors.name = "Vui lòng nhập họ và tên";
      }
      
      if (!this.form.email.trim()) {
        this.errors.email = "Vui lòng nhập email";
      } else if (!this.isValidEmail(this.form.email)) {
        this.errors.email = "Email không hợp lệ";
      }
      
      if (this.form.phone && !this.isValidPhone(this.form.phone)) {
        this.errors.phone = "Số điện thoại không hợp lệ";
      }
      
      if (!this.form.subject) {
        this.errors.subject = "Vui lòng chọn chủ đề";
      }
      
      if (!this.form.message.trim()) {
        this.errors.message = "Vui lòng nhập nội dung tin nhắn";
      } else if (this.form.message.length > 500) {
        this.errors.message = "Nội dung không được vượt quá 500 ký tự";
      }
      
      return Object.keys(this.errors).length === 0;
    },
    
    isValidEmail(email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(email);
    },
    
    isValidPhone(phone) {
      const phoneRegex = /(03|05|07|08|09|01[2|6|8|9])+([0-9]{8})\b/;
      return phoneRegex.test(phone.replace(/\s/g, ''));
    },
    
    async submitForm() {
      if (!this.validateForm()) return;
      
      this.isSubmitting = true;
      
      // Giả lập gửi form
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      this.isSubmitting = false;
      this.showSuccessModal = true;
    },
    
    resetForm() {
      this.form = {
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      };
      this.errors = {};
    },
    
    toggleFaq(id) {
      this.faqs = this.faqs.map(faq => ({
        ...faq,
        open: faq.id === id ? !faq.open : false
      }));
    },
    
    handleFaqAction(action) {
      switch (action.action) {
        case 'viewGuide':
          alert('Mở hướng dẫn chăm sóc chi tiết...');
          break;
        case 'contactSupport':
          this.showContactModal = true;
          this.contactModal = {
            title: 'Liên hệ hỗ trợ',
            type: 'phone',
            details: ['+84 123 456 789', '+84 987 654 321']
          };
          break;
        case 'viewShipping':
          alert('Mở bảng giá vận chuyển...');
          break;
        case 'scheduleConsultation':
          alert('Mở form đặt lịch tư vấn...');
          break;
      }
    },
    
    handleCardClick(type) {
      switch (type) {
        case 'address':
          this.showLocationModal = true;
          break;
        case 'phone':
          this.showContactModal = true;
          this.contactModal = {
            title: 'Số điện thoại liên hệ',
            type: 'phone',
            details: ['+84 123 456 789', '+84 987 654 321']
          };
          break;
        case 'email':
          this.showContactModal = true;
          this.contactModal = {
            title: 'Địa chỉ email',
            type: 'email',
            details: ['bonsaiongtre@gmail.com', 'support@bonsaiongtree.com']
          };
          break;
        case 'hours':
          this.showContactModal = true;
          this.contactModal = {
            title: 'Giờ làm việc',
            type: 'info',
            details: ['Thứ 2 - Thứ 7: 8:00 - 18:00', 'Chủ nhật: 8:00 - 12:00']
          };
          break;
      }
    },
    
    showLocationDetail() {
      this.showLocationModal = true;
    },
    
    closeModal() {
      this.showSuccessModal = false;
      this.showLocationModal = false;
      this.showContactModal = false;
    },
    
    submitAnother() {
      this.closeModal();
      this.resetForm();
    },
    
    async copyToClipboard(text) {
      try {
        await navigator.clipboard.writeText(text);
        alert('Đã sao chép vào clipboard: ' + text);
      } catch (err) {
        console.error('Failed to copy: ', err);
      }
    },
    
    makeCall() {
      const phoneNumber = this.contactModal.details[0];
      window.open(`tel:${phoneNumber}`);
    },
    
    sendEmail() {
      const email = this.contactModal.details[0];
      window.open(`mailto:${email}`);
    },
    
    openGoogleMaps() {
      const address = encodeURIComponent('123 Đường Cây Xanh, Quận 1, TP. Hồ Chí Minh');
      window.open(`https://www.google.com/maps/search/?api=1&query=${address}`, '_blank');
    }
  }
}
</script>

<style scoped>
.bonsai-connect {
  min-height: 100vh;
  background: linear-gradient(135deg, #f8fdf8 0%, #f0f8f0 100%);
}

/* Page Banner - Đổi màu đồng bộ với theme xanh lá */
.page-banner {
  height: 350px;
  background: linear-gradient(135deg, #0c4044 0%, #2d6b4f 100%);
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  color: white;
}

.banner-content {
  z-index: 2;
  position: relative;
}

.page-title {
  font-size: 3rem;
  font-weight: bold;
  margin-bottom: 1rem;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
}

.page-subtitle {
  font-size: 1.2rem;
  opacity: 0.9;
}

/* Contact Container */
.contact-container {
  max-width: 1200px;
  margin: -60px auto 0;
  padding: 0 20px 80px;
  position: relative;
}

/* Contact Cards - Đổi màu chủ đạo thành xanh lá */
.contact-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
  margin-bottom: 60px;
}

.contact-card {
  background: white;
  padding: 40px 30px;
  border-radius: 15px;
  text-align: center;
  box-shadow: 0 10px 30px rgba(12, 64, 68, 0.1);
  transition: all 0.3s ease;
  border: 2px solid transparent;
  cursor: pointer;
  border: 1px solid #e8f5e8;
}

.contact-card:hover {
  transform: translateY(-10px);
  border-color: #8bc34a;
  box-shadow: 0 20px 40px rgba(139, 195, 74, 0.15);
}

.card-icon {
  width: 70px;
  height: 70px;
  background: linear-gradient(135deg, #8bc34a 0%, #689f38 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
  color: white;
  font-size: 1.5rem;
  box-shadow: 0 4px 15px rgba(139, 195, 74, 0.3);
}

.contact-card h3 {
  color: #0c4044;
  margin-bottom: 15px;
  font-size: 1.3rem;
  font-weight: 600;
}

.contact-card p {
  color: #666;
  line-height: 1.6;
  margin: 5px 0;
}

/* Contact Main */
.contact-main {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 50px;
  align-items: start;
}

/* Contact Form */
.contact-form-section {
  background: white;
  padding: 40px;
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(12, 64, 68, 0.1);
  border: 1px solid #e8f5e8;
}

.contact-form-section h2 {
  color: #0c4044;
  margin-bottom: 10px;
  font-size: 2rem;
  font-weight: 600;
}

.contact-form-section > p {
  color: #666;
  margin-bottom: 30px;
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
  position: relative;
}

.form-group label {
  color: #0c4044;
  margin-bottom: 8px;
  font-weight: 600;
}

.form-group input,
.form-group select,
.form-group textarea {
  padding: 12px 15px;
  border: 2px solid #e9ecef;
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.3s ease;
  background: #f8f9fa;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #8bc34a;
  background: white;
  box-shadow: 0 0 0 3px rgba(139, 195, 74, 0.1);
}

.error-message {
  color: #e74c3c;
  font-size: 0.8rem;
  margin-top: 5px;
}

.char-counter {
  position: absolute;
  bottom: 8px;
  right: 15px;
  font-size: 0.8rem;
  color: #666;
}

.submit-btn {
  background: linear-gradient(135deg, #0c4044 0%, #2d6b4f 100%);
  color: white;
  border: none;
  padding: 15px 30px;
  border-radius: 8px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-top: 10px;
  box-shadow: 0 4px 15px rgba(12, 64, 68, 0.3);
}

.submit-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(12, 64, 68, 0.4);
}

.submit-btn:disabled {
  background: #cccccc;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

/* Map Section */
.map-section h2 {
  color: #0c4044;
  margin-bottom: 20px;
  font-size: 1.8rem;
  font-weight: 600;
}

.map-placeholder {
  background: linear-gradient(135deg, #0c4044 0%, #2d6b4f 100%);
  border-radius: 15px;
  height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  margin-bottom: 40px;
  position: relative;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 10px 30px rgba(12, 64, 68, 0.2);
}

.map-placeholder:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 40px rgba(12, 64, 68, 0.3);
}

.map-content {
  text-align: center;
  z-index: 2;
  position: relative;
}

.map-content i {
  font-size: 3rem;
  margin-bottom: 15px;
  opacity: 0.9;
}

.map-content h3 {
  font-size: 1.5rem;
  margin-bottom: 10px;
  font-weight: 600;
}

.map-content p {
  margin: 5px 0;
  opacity: 0.9;
}

.direction-btn {
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border: 2px solid rgba(255, 255, 255, 0.3);
  padding: 10px 20px;
  border-radius: 25px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 15px;
  display: flex;
  align-items: center;
  gap: 8px;
  backdrop-filter: blur(10px);
}

.direction-btn:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: translateY(-2px);
}

/* FAQ Section */
.faq-section {
  background: white;
  padding: 30px;
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(12, 64, 68, 0.1);
  border: 1px solid #e8f5e8;
}

.faq-section h3 {
  color: #0c4044;
  margin-bottom: 20px;
  font-size: 1.5rem;
  font-weight: 600;
}

.faq-item {
  border: 1px solid #e8f5e8;
  border-radius: 8px;
  margin-bottom: 15px;
  overflow: hidden;
  transition: all 0.3s ease;
}

.faq-item:hover {
  border-color: #8bc34a;
}

.faq-question {
  padding: 20px;
  background: #f8fdf8;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 600;
  color: #0c4044;
  transition: background 0.3s ease;
}

.faq-question:hover {
  background: #f0f8f0;
}

.faq-question i {
  transition: transform 0.3s ease;
  color: #8bc34a;
}

.faq-question i.rotated {
  transform: rotate(180deg);
}

.faq-answer {
  padding: 0 20px;
  max-height: 0;
  overflow: hidden;
  transition: all 0.3s ease;
  background: white;
}

.faq-answer.open {
  padding: 20px;
  max-height: 500px;
}

.faq-answer p {
  color: #666;
  line-height: 1.6;
  margin: 0 0 15px 0;
}

.faq-actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.action-btn {
  background: linear-gradient(135deg, #8bc34a 0%, #689f38 100%);
  color: white;
  border: none;
  padding: 8px 15px;
  border-radius: 5px;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 5px;
  box-shadow: 0 2px 10px rgba(139, 195, 74, 0.3);
}

.action-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(139, 195, 74, 0.4);
}

/* Modal Styles */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
}

.modal-content {
  background: white;
  border-radius: 15px;
  max-width: 600px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  border: 1px solid #e8f5e8;
}

.modal-close {
  position: absolute;
  top: 15px;
  right: 15px;
  background: rgba(12, 64, 68, 0.1);
  border: none;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 10;
  transition: all 0.3s ease;
  color: #0c4044;
}

.modal-close:hover {
  background: rgba(12, 64, 68, 0.2);
  transform: rotate(90deg);
}

/* Success Modal */
.success-modal {
  text-align: center;
  padding: 40px;
}

.modal-icon {
  font-size: 4rem;
  color: #8bc34a;
  margin-bottom: 20px;
}

.success-modal h2 {
  color: #0c4044;
  margin-bottom: 15px;
  font-weight: 600;
}

.success-modal p {
  color: #666;
  margin-bottom: 30px;
  line-height: 1.6;
}

.modal-actions {
  display: flex;
  gap: 15px;
  justify-content: center;
}

.btn-primary {
  background: linear-gradient(135deg, #0c4044 0%, #2d6b4f 100%);
  color: white;
  border: none;
  padding: 12px 25px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(12, 64, 68, 0.3);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(12, 64, 68, 0.4);
}

.btn-secondary {
  background: #f8fdf8;
  color: #0c4044;
  border: 2px solid #e8f5e8;
  padding: 12px 25px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-secondary:hover {
  background: #f0f8f0;
  transform: translateY(-2px);
  border-color: #8bc34a;
}

/* Location Modal */
.location-modal {
  max-width: 800px;
}

.modal-header {
  padding: 30px 30px 20px;
  border-bottom: 1px solid #e8f5e8;
}

.modal-header h2 {
  color: #0c4044;
  margin-bottom: 10px;
  font-weight: 600;
}

.location-address {
  color: #666;
  display: flex;
  align-items: center;
  gap: 10px;
}

.modal-body {
  padding: 20px 30px 30px;
}

.location-details {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
}

.detail-item h3 {
  color: #0c4044;
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 600;
}

.detail-item p {
  color: #666;
  margin: 5px 0;
}

.location-map {
  background: #f8fdf8;
  border-radius: 10px;
  padding: 30px;
  text-align: center;
  border: 1px solid #e8f5e8;
}

.map-preview i {
  font-size: 3rem;
  color: #8bc34a;
  margin-bottom: 15px;
}

.map-preview p {
  color: #666;
  margin-bottom: 20px;
}

/* Contact Modal */
.contact-modal {
  max-width: 500px;
}

.contact-details {
  margin-bottom: 30px;
}

.contact-detail {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 0;
  border-bottom: 1px solid #e8f5e8;
}

.contact-detail:last-child {
  border-bottom: none;
}

.contact-detail p {
  color: #0c4044;
  font-weight: 500;
  margin: 0;
}

.copy-btn {
  background: #f8fdf8;
  color: #666;
  border: 1px solid #e8f5e8;
  padding: 5px 10px;
  border-radius: 5px;
  font-size: 0.8rem;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 5px;
}

.copy-btn:hover {
  background: #f0f8f0;
  color: #0c4044;
}

.contact-actions {
  display: flex;
  gap: 15px;
  justify-content: center;
}

.contact-actions .action-btn.primary {
  background: linear-gradient(135deg, #0c4044 0%, #2d6b4f 100%);
  color: white;
  padding: 12px 20px;
  box-shadow: 0 4px 15px rgba(12, 64, 68, 0.3);
}

.contact-actions .action-btn.secondary {
  background: #f8fdf8;
  color: #0c4044;
  border: 2px solid #e8f5e8;
  padding: 12px 20px;
}

.contact-actions .action-btn.secondary:hover {
  border-color: #8bc34a;
}

/* Responsive */
@media (max-width: 968px) {
  .contact-main {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  
  .form-row {
    grid-template-columns: 1fr;
  }
  
  .location-details {
    grid-template-columns: 1fr;
  }
  
  .modal-actions,
  .contact-actions {
    flex-direction: column;
  }
}

@media (max-width: 768px) {
  .page-title {
    font-size: 2.5rem;
  }
  
  .contact-cards {
    grid-template-columns: 1fr;
  }
  
  .contact-form-section,
  .faq-section {
    padding: 30px 20px;
  }
  
  .map-placeholder {
    height: 250px;
  }
  
  .modal-content {
    max-height: 95vh;
  }
}

@media (max-width: 480px) {
  .page-banner {
    height: 300px;
  }
  
  .page-title {
    font-size: 2rem;
  }
  
  .contact-container {
    margin-top: -40px;
    padding-bottom: 40px;
  }
  
  .contact-card {
    padding: 30px 20px;
  }
  
  .faq-actions {
    flex-direction: column;
  }
  
  .action-btn {
    width: 100%;
    justify-content: center;
  }
}
</style>
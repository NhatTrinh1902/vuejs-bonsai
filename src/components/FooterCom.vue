<template>
  <!-- Footer -->
  <footer class="footer">
    <div class="container">
      <div class="footer-section">
        <h3>VỀ BONSAI GARDEN</h3>
        <p>Chuyên cung cấp các loại cây bonsai chất lượng cao, mang vẻ đẹp thiên nhiên thu nhỏ vào không gian sống của bạn.</p>
        <div class="contact-info">
          <p><i class="fas fa-map-marker-alt"></i> 123 Đường Nghệ Thuật, Quận 1, TP.HCM</p>
          <p><i class="fas fa-phone"></i> (028) 1234 5678</p>
          <p><i class="fas fa-envelope"></i> info@bonsaigarden.com</p>
          <p><i class="fas fa-clock"></i> Mở cửa: 8:00 - 18:00 (T2 - CN)</p>
        </div>
      </div>
      
      <div class="footer-section">
        <h3>DANH MỤC SẢN PHẨM</h3>
        <a href="#"><i class="fas fa-tree"></i> Cây Bonsai Mini Cao Cấp</a>
        <a href="#"><i class="fas fa-pagelines"></i> Chậu Kiểng & Phụ Kiện</a>
        <a href="#"><i class="fas fa-flask"></i> Dinh Dưỡng & Chăm Sóc</a>
      </div>
      
      <div class="footer-section">
        <h3>HỖ TRỢ KHÁCH HÀNG</h3>
        <a href="#"><i class="fas fa-shopping-cart"></i> Hướng Dẫn Mua Hàng</a>
        <a href="#"><i class="fas fa-shield-alt"></i> Chính Sách Bảo Hành</a>
        <a href="#"><i class="fas fa-exchange-alt"></i> Chính Sách Đổi Trả</a>
        <a href="#"><i class="fas fa-credit-card"></i> Phương Thức Thanh Toán</a>
        <a href="#"><i class="fas fa-truck"></i> Vận Chuyển & Giao Nhận</a>
      </div>
      
      <div class="footer-section">
        <h3>THEO DÕI CHÚNG TÔI</h3>
        <p>Đăng ký nhận tin để cập nhật những mẫu cây mới nhất và khuyến mãi đặc biệt</p>
        <div class="newsletter">
          <input type="email" placeholder="Nhập email của bạn">
          <button class="subscribe-btn">ĐĂNG KÝ</button>
        </div>
        <div class="social-links">
          <a href="#" class="social-link facebook">
            <i class="fab fa-facebook-f"></i>
          </a>
          <a href="#" class="social-link instagram">
            <i class="fab fa-instagram"></i>
          </a>
          <a href="#" class="social-link youtube">
            <i class="fab fa-youtube"></i>
          </a>
          <a href="#" class="social-link tiktok">
            <i class="fab fa-tiktok"></i>
          </a>
          <a href="#" class="social-link pinterest">
            <i class="fab fa-pinterest"></i>
          </a>
        </div>
      </div>
    </div>
    
    <div class="footer-bottom">
      <div class="container">
        <div class="footer-bottom-content">
          <div class="payment-methods">
            <span>Chấp nhận thanh toán:</span>
            <i class="fab fa-cc-visa"></i>
            <i class="fab fa-cc-mastercard"></i>
            <i class="fab fa-cc-paypal"></i>
            <i class="fab fa-cc-apple-pay"></i>
            <i class="fas fa-money-bill-wave"></i>
          </div>
          <div class="certification">
            <i class="fas fa-award"></i>
            <span>Đối tác chính thức của Hiệp hội Bonsai Việt Nam</span>
          </div>
          <p>&copy; 2024 Bonsai Garden. Tất cả các quyền được bảo lưu.</p>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: linear-gradient(135deg, #0c4044 0%, #2d6b4f 100%);
  color: white;
  margin-top: auto;
}

.footer .container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 40px;
  padding: 60px 20px;
}

.footer-section h3 {
  margin-bottom: 20px;
  font-size: 18px;
  color: #8bc34a;
  border-bottom: 2px solid #8bc34a;
  padding-bottom: 10px;
  font-weight: 600;
}

.footer-section a {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #e0e0e0;
  text-decoration: none;
  margin-bottom: 12px;
  transition: all 0.3s ease;
  padding: 5px 0;
}

.footer-section a:hover {
  color: #8bc34a;
  transform: translateX(8px);
}

.footer-section a i {
  width: 20px;
  text-align: center;
  color: #8bc34a;
}

.footer-section p {
  color: #e0e0e0;
  line-height: 1.6;
  margin-bottom: 15px;
}

.contact-info p {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
  font-size: 14px;
}

.contact-info i {
  color: #8bc34a;
  width: 20px;
  text-align: center;
}

.newsletter {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin: 20px 0;
}

.newsletter input {
  padding: 12px 15px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.1);
  color: white;
  font-size: 14px;
  transition: all 0.3s ease;
}

.newsletter input:focus {
  outline: none;
  border-color: #8bc34a;
  background: rgba(255, 255, 255, 0.15);
}

.newsletter input::placeholder {
  color: #bdbdbd;
}

.subscribe-btn {
  background: linear-gradient(135deg, #8bc34a 0%, #689f38 100%);
  color: white;
  border: none;
  padding: 12px 20px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s ease;
  text-transform: uppercase;
  font-size: 14px;
}

.subscribe-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(139, 195, 74, 0.3);
}

.social-links {
  display: flex;
  gap: 12px;
  margin-top: 25px;
}

.social-link {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 45px;
  height: 45px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  transition: all 0.3s ease;
  text-decoration: none;
}

.social-link:hover {
  transform: translateY(-3px) scale(1.1);
}

.social-link.facebook:hover { background: #3b5998; }
.social-link.instagram:hover { background: #e4405f; }
.social-link.youtube:hover { background: #cd201f; }
.social-link.tiktok:hover { background: #000000; }
.social-link.pinterest:hover { background: #bd081c; }

.social-link i {
  color: white;
  font-size: 18px;
}

.footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding: 25px 0;
  background: rgba(0, 0, 0, 0.2);
}

.footer-bottom-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  text-align: center;
}

.payment-methods {
  display: flex;
  align-items: center;
  gap: 15px;
  flex-wrap: wrap;
  justify-content: center;
}

.payment-methods span {
  color: #e0e0e0;
  font-size: 14px;
}

.payment-methods i {
  font-size: 28px;
  color: #e0e0e0;
  transition: color 0.3s ease;
}

.payment-methods i:hover {
  color: #8bc34a;
}

.certification {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #8bc34a;
  font-weight: 500;
  font-size: 14px;
}

.certification i {
  font-size: 18px;
}

.footer-bottom p {
  color: #bdbdbd;
  font-size: 14px;
  margin: 0;
}

/* Responsive Design */
@media (max-width: 768px) {
  .footer .container {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 30px;
    padding: 40px 20px;
  }
  
  .footer-section a {
    justify-content: center;
  }
  
  .contact-info p {
    justify-content: center;
  }
  
  .newsletter {
    max-width: 300px;
    margin: 20px auto;
  }
  
  .footer-bottom-content {
    gap: 15px;
  }
  
  .payment-methods {
    gap: 10px;
  }
  
  .payment-methods i {
    font-size: 24px;
  }
}

@media (max-width: 480px) {
  .footer-section h3 {
    font-size: 16px;
  }
  
  .footer-section a {
    font-size: 14px;
  }
  
  .contact-info p {
    font-size: 13px;
  }
  
  .social-links {
    gap: 8px;
  }
  
  .social-link {
    width: 40px;
    height: 40px;
  }
}
</style>
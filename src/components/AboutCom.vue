<template>
  <div class="about-page">
    <!-- Header Banner -->
    <div class="page-banner">
      <div class="banner-overlay">
        <div class="banner-content">
          <h1 class="page-title">Về Chúng Tôi</h1>
          <p class="page-subtitle">Hành trình đam mê và sáng tạo với bonsai</p>
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <div class="about-container">
      <!-- Founder Section -->
      <div class="founder-section">
        <div class="founder-card">
          <div class="founder-image" @click="openImageModal">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrB-OrIiJkZW8R76__mPeEm6Rx5JnODuFAWQ&s" alt="Trịnh Minh Nhật" />
            <div class="image-overlay">
              <h3>Founder & CEO</h3>
              <button class="view-more-btn">
                <i class="fas fa-expand"></i>
                Xem ảnh
              </button>
            </div>
          </div>
          
          <div class="founder-info">
            <div class="founder-badge">NGƯỜI SÁNG LẬP</div>
            <h2 class="founder-name">Trịnh Minh Nhật</h2>
            <p class="founder-title">Sinh viên - Nhà sáng tạo bonsai</p>
            
            <div class="personal-info">
              <div class="info-item" @click="copyToClipboard('23662009')">
                <i class="fas fa-id-card"></i>
                <div>
                  <span class="label">MSSV</span>
                  <span class="value">23662009</span>
                </div>
                <i class="fas fa-copy copy-icon"></i>
              </div>
              <div class="info-item" @click="showSchoolDetail">
                <i class="fas fa-graduation-cap"></i>
                <div>
                  <span class="label">Trường</span>
                  <span class="value">Cao Đẳng Kinh Tế TPHCM</span>
                </div>
                <i class="fas fa-info-circle info-icon"></i>
              </div>
            </div>

            <div class="bio-section">
              <h3>Câu chuyện của tôi</h3>
              <p class="bio-text">
                Xin chào mọi người, mình là Trịnh Minh Nhật, hiện đang là sinh viên tại trường Cao Đẳng Kinh Tế TPHCM. 
                Mình yêu thích công nghệ, đặc biệt là phát triển web và ứng dụng. Mục tiêu của mình là trở thành một lập trình viên front-end, 
                có thể xây dựng các sản phẩm sáng tạo, hữu ích và thân thiện với người dùng.
              </p>
            </div>

            <div class="social-links">
              <h4>Kết nối với tôi</h4>
              <div class="social-buttons">
                <button class="social-btn facebook" @click="openSocial('facebook')">
                  <i class="fab fa-facebook-f"></i>
                </button>
                <button class="social-btn github" @click="openSocial('github')">
                  <i class="fab fa-github"></i>
                </button>
                <button class="social-btn linkedin" @click="openSocial('linkedin')">
                  <i class="fab fa-linkedin-in"></i>
                </button>
                <button class="social-btn email" @click="sendEmail">
                  <i class="fas fa-envelope"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Skills & Expertise -->
      <div class="skills-section">
        <div class="section-header">
          <h2>Kỹ Năng & Chuyên Môn</h2>
          <p>Những lĩnh vực tôi đam mê và theo đuổi</p>
        </div>
        
        <div class="skills-grid">
          <div class="skill-card" @click="showSkillDetail('frontend')">
            <div class="skill-icon">
              <i class="fas fa-code"></i>
            </div>
            <h3>Lập trình Front-end</h3>
            <p>Vue.js, React, JavaScript, TypeScript</p>
            <div class="skill-tags">
              <span class="tag">Vue.js</span>
              <span class="tag">React</span>
              <span class="tag">JavaScript</span>
            </div>
            <div class="skill-progress">
              <div class="progress-bar">
                <div class="progress-fill" style="width: 85%"></div>
              </div>
              <span class="progress-text">85%</span>
            </div>
          </div>
          
          <div class="skill-card" @click="showSkillDetail('design')">
            <div class="skill-icon">
              <i class="fas fa-palette"></i>
            </div>
            <h3>Thiết kế UI/UX</h3>
            <p>Giao diện người dùng & Trải nghiệm người dùng</p>
            <div class="skill-tags">
              <span class="tag">Figma</span>
              <span class="tag">Adobe XD</span>
              <span class="tag">Prototyping</span>
            </div>
            <div class="skill-progress">
              <div class="progress-bar">
                <div class="progress-fill" style="width: 78%"></div>
              </div>
              <span class="progress-text">78%</span>
            </div>
          </div>
          
          <div class="skill-card" @click="showSkillDetail('bonsai')">
            <div class="skill-icon">
              <i class="fas fa-leaf"></i>
            </div>
            <h3>Nghệ thuật Bonsai</h3>
            <p>Chăm sóc và tạo hình cây cảnh nghệ thuật</p>
            <div class="skill-tags">
              <span class="tag">Chăm sóc</span>
              <span class="tag">Tạo hình</span>
              <span class="tag">Nghệ thuật</span>
            </div>
            <div class="skill-progress">
              <div class="progress-bar">
                <div class="progress-fill" style="width: 92%"></div>
              </div>
              <span class="progress-text">92%</span>
            </div>
          </div>
          
          <div class="skill-card" @click="showSkillDetail('innovation')">
            <div class="skill-icon">
              <i class="fas fa-lightbulb"></i>
            </div>
            <h3>Sáng tạo & Đổi mới</h3>
            <p>Luôn học hỏi và ứng dụng công nghệ mới</p>
            <div class="skill-tags">
              <span class="tag">Innovation</span>
              <span class="tag">Learning</span>
              <span class="tag">Creativity</span>
            </div>
            <div class="skill-progress">
              <div class="progress-bar">
                <div class="progress-fill" style="width: 88%"></div>
              </div>
              <span class="progress-text">88%</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Personal Interests -->
      <div class="interests-section">
        <div class="section-header">
          <h2>Sở Thích Cá Nhân</h2>
          <p>Những điều làm cuộc sống thêm thú vị</p>
        </div>
        
        <div class="interests-list">
          <div class="interest-item" @click="showInterestDetail('coding')">
            <div class="interest-icon">
              <i class="fas fa-laptop-code"></i>
            </div>
            <div class="interest-content">
              <h4>Lập trình & Công nghệ</h4>
              <p>Khám phá các framework mới và xây dựng sản phẩm sáng tạo</p>
              <div class="interest-tags">
                <span class="mini-tag">Vue.js</span>
                <span class="mini-tag">React</span>
                <span class="mini-tag">JavaScript</span>
              </div>
            </div>
            <i class="fas fa-chevron-right arrow-icon"></i>
          </div>
          
          <div class="interest-item" @click="showInterestDetail('music')">
            <div class="interest-icon">
              <i class="fas fa-music"></i>
            </div>
            <div class="interest-content">
              <h4>Âm nhạc Chill</h4>
              <p>Thưởng thức những bản nhạc nhẹ nhàng khi làm việc và thư giãn</p>
              <div class="interest-tags">
                <span class="mini-tag">Lofi</span>
                <span class="mini-tag">Jazz</span>
                <span class="mini-tag">Acoustic</span>
              </div>
            </div>
            <i class="fas fa-chevron-right arrow-icon"></i>
          </div>
          
          <div class="interest-item" @click="showInterestDetail('coffee')">
            <div class="interest-icon">
              <i class="fas fa-coffee"></i>
            </div>
            <div class="interest-content">
              <h4>Cà phê nghệ thuật</h4>
              <p>Thưởng thức cà phê và tìm cảm hứng sáng tạo</p>
              <div class="interest-tags">
                <span class="mini-tag">Espresso</span>
                <span class="mini-tag">Latte Art</span>
                <span class="mini-tag">Specialty</span>
              </div>
            </div>
            <i class="fas fa-chevron-right arrow-icon"></i>
          </div>
          
          <div class="interest-item" @click="showInterestDetail('reading')">
            <div class="interest-icon">
              <i class="fas fa-book-reader"></i>
            </div>
            <div class="interest-content">
              <h4>Đọc sách & Học tập</h4>
              <p>Không ngừng học hỏi kiến thức mới mỗi ngày</p>
              <div class="interest-tags">
                <span class="mini-tag">Tech</span>
                <span class="mini-tag">Design</span>
                <span class="mini-tag">Business</span>
              </div>
            </div>
            <i class="fas fa-chevron-right arrow-icon"></i>
          </div>
        </div>
      </div>

      <!-- Mission Statement -->
      <div class="mission-section">
        <div class="mission-card">
          <div class="mission-icon">
            <i class="fas fa-bullseye"></i>
          </div>
          <div class="mission-content">
            <h2>Tầm Nhìn & Sứ Mệnh</h2>
            <p class="mission-text">
              "Tôi tin rằng sự kết hợp giữa công nghệ và nghệ thuật có thể tạo ra những sản phẩm tuyệt vời. 
              Với Bonsai Ông Trẻ, tôi mong muốn mang đến không chỉ những tác phẩm bonsai đẹp mắt mà còn là 
              trải nghiệm mua sắm trực tuyến tốt nhất cho khách hàng."
            </p>
            <div class="signature">
              <strong>Trịnh Minh Nhật</strong>
              <span>Founder Bonsai Ông Trẻ</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Timeline Section -->
      <div class="timeline-section">
        <div class="section-header">
          <h2>Hành Trình Phát Triển</h2>
          <p>Những cột mốc quan trọng trong hành trình của tôi</p>
        </div>
        <div class="timeline">
          <div class="timeline-item" v-for="item in timeline" :key="item.id" @click="showTimelineDetail(item)">
            <div class="timeline-marker">
              <i :class="item.icon"></i>
            </div>
            <div class="timeline-content">
              <h3>{{ item.title }}</h3>
              <span class="timeline-date">{{ item.date }}</span>
              <p>{{ item.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Image Modal -->
    <div v-if="showImageModal" class="modal-overlay" @click="closeModal">
      <div class="modal-content image-modal" @click.stop>
        <button class="modal-close" @click="closeModal">
          <i class="fas fa-times"></i>
        </button>
        <div class="modal-image">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrB-OrIiJkZW8R76__mPeEm6Rx5JnODuFAWQ&s" alt="Trịnh Minh Nhật" />
        </div>
        <div class="image-caption">
          <h3>Trịnh Minh Nhật</h3>
          <p>Founder & CEO - Bonsai Ông Trẻ</p>
        </div>
      </div>
    </div>

    <!-- Skill Detail Modal -->
    <div v-if="selectedSkill" class="modal-overlay" @click="closeModal">
      <div class="modal-content skill-modal" @click.stop>
        <button class="modal-close" @click="closeModal">
          <i class="fas fa-times"></i>
        </button>
        <div class="modal-header">
          <div class="skill-modal-icon">
            <i :class="selectedSkill.icon"></i>
          </div>
          <h2>{{ selectedSkill.title }}</h2>
        </div>
        <div class="modal-body">
          <div class="skill-details">
            <div class="skill-info">
              <h3>Mô tả</h3>
              <p>{{ selectedSkill.fullDescription }}</p>
            </div>
            <div class="skill-technologies">
              <h3>Công nghệ & Kỹ năng</h3>
              <div class="tech-tags">
                <span v-for="tech in selectedSkill.technologies" :key="tech" class="tech-tag">
                  {{ tech }}
                </span>
              </div>
            </div>
            <div class="skill-projects">
              <h3>Dự án tiêu biểu</h3>
              <div class="projects-list">
                <div v-for="project in selectedSkill.projects" :key="project.name" class="project-item">
                  <h4>{{ project.name }}</h4>
                  <p>{{ project.description }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- School Detail Modal -->
    <div v-if="showSchoolModal" class="modal-overlay" @click="closeModal">
      <div class="modal-content school-modal" @click.stop>
        <button class="modal-close" @click="closeModal">
          <i class="fas fa-times"></i>
        </button>
        <div class="modal-header">
          <h2>Cao Đẳng Kinh Tế TPHCM</h2>
          <p class="school-subtitle">Nơi nuôi dưỡng đam mê công nghệ</p>
        </div>
        <div class="modal-body">
          <div class="school-info">
            <div class="info-grid">
              <div class="info-item">
                <i class="fas fa-map-marker-alt"></i>
                <div>
                  <strong>Địa chỉ</strong>
                  <p>33 Vĩnh Viễn, Phường 2, Quận 10, TP.HCM</p>
                </div>
              </div>
              <div class="info-item">
                <i class="fas fa-user-graduate"></i>
                <div>
                  <strong>Chuyên ngành</strong>
                  <p>Công nghệ Thông tin</p>
                </div>
              </div>
              <div class="info-item">
                <i class="fas fa-calendar-alt"></i>
                <div>
                  <strong>Thời gian học</strong>
                  <p>2023 - 2026</p>
                </div>
              </div>
              <div class="info-item">
                <i class="fas fa-trophy"></i>
                <div>
                  <strong>Thành tích</strong>
                  <p>SV5T - Sinh viên 5 tốt</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "AboutPage",
  data() {
    return {
      name: "Trịnh Minh Nhật",
      studentId: "23662009",
      school: "Cao Đẳng Kinh Tế TPHCM",
      showImageModal: false,
      showSchoolModal: false,
      selectedSkill: null,
      selectedInterest: null,
      skills: {
        frontend: {
          title: "Lập trình Front-end",
          icon: "fas fa-code",
          fullDescription: "Với niềm đam mê mãnh liệt với lập trình front-end, tôi đã dành nhiều thời gian để nghiên cứu và phát triển kỹ năng trong các framework hiện đại như Vue.js và React. Tôi thích tạo ra những giao diện người dùng mượt mà, responsive và thân thiện với người dùng.",
          technologies: ["Vue.js", "React", "JavaScript", "TypeScript", "HTML5", "CSS3", "SASS", "Bootstrap", "Tailwind CSS"],
          projects: [
            {
              name: "Bonsai Ông Trẻ Website",
              description: "Website bán cây bonsai với giao diện hiện đại và trải nghiệm người dùng tối ưu"
            },
            {
              name: "Portfolio Personal",
              description: "Trang portfolio cá nhân thể hiện kỹ năng và dự án đã thực hiện"
            }
          ]
        },
        design: {
          title: "Thiết kế UI/UX",
          icon: "fas fa-palette",
          fullDescription: "Tôi tin rằng thiết kế tốt không chỉ đẹp mắt mà còn phải giải quyết được vấn đề của người dùng. Tôi luôn tìm hiểu sâu về nhu cầu người dùng để tạo ra những thiết kế intuitive và enjoyable.",
          technologies: ["Figma", "Adobe XD", "Prototyping", "User Research", "Wireframing", "Design System"],
          projects: [
            {
              name: "Bonsai App Design",
              description: "Thiết kế ứng dụng mobile cho cửa hàng bonsai với focus trên trải nghiệm người dùng"
            }
          ]
        },
        bonsai: {
          title: "Nghệ thuật Bonsai",
          icon: "fas fa-leaf",
          fullDescription: "Bonsai không chỉ là thú chơi cây cảnh mà còn là một môn nghệ thuật đòi hỏi sự kiên nhẫn, sáng tạo và hiểu biết sâu sắc về thiên nhiên. Tôi đã dành nhiều năm để nghiên cứu và thực hành nghệ thuật bonsai truyền thống.",
          technologies: ["Chăm sóc cây", "Tạo hình nghệ thuật", "Chiết cành", "Uốn cây", "Bón phân", "Phòng trừ sâu bệnh"],
          projects: [
            {
              name: "Vườn bonsai mini",
              description: "Xây dựng và chăm sóc vườn bonsai mini với hơn 20 loại cây khác nhau"
            }
          ]
        },
        innovation: {
          title: "Sáng tạo & Đổi mới",
          icon: "fas fa-lightbulb",
          fullDescription: "Tôi luôn tìm kiếm cơ hội để học hỏi và áp dụng những công nghệ mới vào các dự án thực tế. Sự đổi mới giúp tôi không ngừng phát triển và tạo ra những giá trị mới.",
          technologies: ["Problem Solving", "Creative Thinking", "Continuous Learning", "Adaptability", "Innovation Mindset"],
          projects: [
            {
              name: "Learning Journey",
              description: "Hành trình không ngừng học hỏi và cập nhật kiến thức công nghệ mới"
            }
          ]
        }
      },
      timeline: [
        {
          id: 1,
          title: "Bắt đầu học lập trình",
          date: "2021",
          description: "Bắt đầu hành trình với HTML, CSS và JavaScript cơ bản",
          icon: "fas fa-code"
        },
        {
          id: 2,
          title: "Nhập học Cao Đẳng Kinh Tế TPHCM",
          date: "2023",
          description: "Theo học chuyên ngành Công nghệ Thông tin",
          icon: "fas fa-graduation-cap"
        },
        {
          id: 3,
          title: "Khám phá Vue.js & React",
          date: "2024",
          description: "Tập trung phát triển kỹ năng front-end với các framework hiện đại",
          icon: "fab fa-vuejs"
        },
        {
          id: 4,
          title: "Thành lập Bonsai Ông Trẻ",
          date: "2024",
          description: "Kết hợp đam mê công nghệ và nghệ thuật bonsai",
          icon: "fas fa-leaf"
        }
      ]
    };
  },
  methods: {
    openImageModal() {
      this.showImageModal = true;
      document.body.style.overflow = 'hidden';
    },
    
    showSchoolDetail() {
      this.showSchoolModal = true;
      document.body.style.overflow = 'hidden';
    },
    
    showSkillDetail(skillKey) {
      this.selectedSkill = this.skills[skillKey];
      document.body.style.overflow = 'hidden';
    },
    
    showInterestDetail(interest) {
      console.log('Showing interest:', interest);
    },
    
    showTimelineDetail(item) {
      console.log('Timeline item:', item);
    },
    
    closeModal() {
      this.showImageModal = false;
      this.showSchoolModal = false;
      this.selectedSkill = null;
      document.body.style.overflow = 'auto';
    },
    
    async copyToClipboard(text) {
      try {
        await navigator.clipboard.writeText(text);
        alert('Đã sao chép MSSV: ' + text);
      } catch (err) {
        console.error('Failed to copy: ', err);
      }
    },
    
    openSocial(platform) {
      const urls = {
        facebook: 'https://facebook.com',
        github: 'https://github.com',
        linkedin: 'https://linkedin.com'
      };
      window.open(urls[platform], '_blank');
    },
    
    sendEmail() {
      window.open('mailto:bonsaiongtre@gmail.com');
    }
  }
};
</script>

<style scoped>
.about-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #f8fdf8 0%, #f0f8f0 100%);
}

/* Page Banner */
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

/* Main Container */
.about-container {
  max-width: 1200px;
  margin: -60px auto 0;
  padding: 0 20px 80px;
  position: relative;
}

/* Founder Section */
.founder-section {
  margin-bottom: 80px;
}

.founder-card {
  background: white;
  border-radius: 20px;
  box-shadow: 0 15px 40px rgba(12, 64, 68, 0.1);
  overflow: hidden;
  display: grid;
  grid-template-columns: 350px 1fr;
  margin-bottom: 40px;
  border: 1px solid #e8f5e8;
}

.founder-image {
  position: relative;
  overflow: hidden;
  cursor: pointer;
}

.founder-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.founder-card:hover .founder-image img {
  transform: scale(1.05);
}

.image-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(transparent, rgba(12, 64, 68, 0.8));
  color: white;
  padding: 30px 20px 20px;
  text-align: center;
}

.image-overlay h3 {
  margin: 0 0 10px 0;
  font-size: 1.1rem;
  opacity: 0.9;
}

.view-more-btn {
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.3);
  padding: 8px 15px;
  border-radius: 20px;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 5px;
  margin: 0 auto;
}

.view-more-btn:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: translateY(-2px);
}

.founder-info {
  padding: 40px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.founder-badge {
  background: linear-gradient(135deg, #8bc34a 0%, #689f38 100%);
  color: white;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  display: inline-block;
  margin-bottom: 15px;
  box-shadow: 0 4px 15px rgba(139, 195, 74, 0.3);
}

.founder-name {
  font-size: 2.2rem;
  color: #0c4044;
  margin-bottom: 5px;
  font-weight: bold;
}

.founder-title {
  color: #8bc34a;
  font-size: 1.1rem;
  margin-bottom: 25px;
  font-weight: 500;
}

.personal-info {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 30px;
}

.info-item {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 15px;
  background: #f8fdf8;
  border-radius: 10px;
  border-left: 4px solid #8bc34a;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
}

.info-item:hover {
  background: #f0f8f0;
  transform: translateX(5px);
}

.info-item i:first-child {
  color: #8bc34a;
  font-size: 1.2rem;
  width: 20px;
  text-align: center;
}

.copy-icon, .info-icon {
  color: #666;
  font-size: 1rem;
  margin-left: auto;
  transition: color 0.3s ease;
}

.info-item:hover .copy-icon,
.info-item:hover .info-icon {
  color: #8bc34a;
}

.info-item div {
  display: flex;
  flex-direction: column;
  flex: 1;
}

.label {
  font-size: 0.8rem;
  color: #666;
  margin-bottom: 2px;
}

.value {
  font-size: 0.95rem;
  font-weight: 600;
  color: #0c4044;
}

.bio-section h3 {
  color: #0c4044;
  margin-bottom: 15px;
  font-size: 1.3rem;
  font-weight: 600;
}

.bio-text {
  color: #555;
  line-height: 1.7;
  font-size: 1rem;
}

.social-links {
  margin-top: 30px;
}

.social-links h4 {
  color: #0c4044;
  margin-bottom: 15px;
  font-size: 1.1rem;
}

.social-buttons {
  display: flex;
  gap: 10px;
}

.social-btn {
  width: 45px;
  height: 45px;
  border: none;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  color: white;
}

.social-btn.facebook { background: #3b5998; }
.social-btn.github { background: #333; }
.social-btn.linkedin { background: #0077b5; }
.social-btn.email { background: #8bc34a; }

.social-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 5px 15px rgba(0,0,0,0.2);
}

/* Section Header */
.section-header {
  text-align: center;
  margin-bottom: 50px;
}

.section-header h2 {
  font-size: 2.5rem;
  color: #0c4044;
  margin-bottom: 10px;
  position: relative;
  display: inline-block;
  font-weight: 600;
}

.section-header h2::after {
  content: '';
  position: absolute;
  bottom: -10px;
  left: 50%;
  transform: translateX(-50%);
  width: 80px;
  height: 3px;
  background: linear-gradient(135deg, #8bc34a 0%, #689f38 100%);
  border-radius: 2px;
}

.section-header p {
  color: #666;
  font-size: 1.1rem;
  margin-top: 20px;
}

/* Skills Section */
.skills-section {
  margin-bottom: 80px;
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 30px;
}

.skill-card {
  background: white;
  padding: 40px 30px;
  border-radius: 15px;
  text-align: center;
  box-shadow: 0 10px 30px rgba(12, 64, 68, 0.08);
  transition: all 0.3s ease;
  border: 1px solid #e8f5e8;
  cursor: pointer;
  position: relative;
  overflow: hidden;
}

.skill-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(139, 195, 74, 0.1), transparent);
  transition: left 0.5s ease;
}

.skill-card:hover::before {
  left: 100%;
}

.skill-card:hover {
  transform: translateY(-10px);
  border-color: #8bc34a;
  box-shadow: 0 20px 40px rgba(139, 195, 74, 0.15);
}

.skill-icon {
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #8bc34a 0%, #689f38 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
  color: white;
  font-size: 2rem;
  box-shadow: 0 4px 15px rgba(139, 195, 74, 0.3);
}

.skill-card h3 {
  color: #0c4044;
  margin-bottom: 15px;
  font-size: 1.3rem;
  font-weight: 600;
}

.skill-card p {
  color: #666;
  margin-bottom: 20px;
  line-height: 1.5;
}

.skill-tags {
  display: flex;
  justify-content: center;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 20px;
}

.tag {
  background: #E8F5E8;
  color: #689f38;
  padding: 4px 12px;
  border-radius: 15px;
  font-size: 0.8rem;
  font-weight: 500;
}

.skill-progress {
  display: flex;
  align-items: center;
  gap: 15px;
}

.progress-bar {
  flex: 1;
  height: 6px;
  background: #e8f5e8;
  border-radius: 3px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(135deg, #8bc34a 0%, #689f38 100%);
  border-radius: 3px;
  transition: width 1s ease-in-out;
}

.progress-text {
  font-size: 0.9rem;
  font-weight: 600;
  color: #689f38;
  min-width: 35px;
}

/* Interests Section */
.interests-section {
  margin-bottom: 80px;
}

.interests-list {
  display: grid;
  gap: 20px;
}

.interest-item {
  background: white;
  padding: 25px 30px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 20px;
  box-shadow: 0 5px 20px rgba(12, 64, 68, 0.08);
  transition: all 0.3s ease;
  border-left: 4px solid transparent;
  cursor: pointer;
  border: 1px solid #e8f5e8;
}

.interest-item:hover {
  transform: translateX(10px);
  border-left-color: #8bc34a;
  box-shadow: 0 10px 30px rgba(139, 195, 74, 0.15);
}

.interest-icon {
  width: 60px;
  height: 60px;
  background: #E8F5E8;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #8bc34a;
  font-size: 1.5rem;
  flex-shrink: 0;
  transition: all 0.3s ease;
}

.interest-item:hover .interest-icon {
  background: linear-gradient(135deg, #8bc34a 0%, #689f38 100%);
  color: white;
  transform: scale(1.1);
}

.interest-content {
  flex: 1;
}

.interest-content h4 {
  color: #0c4044;
  margin-bottom: 8px;
  font-size: 1.2rem;
  font-weight: 600;
}

.interest-content p {
  color: #666;
  margin: 0 0 10px 0;
  line-height: 1.5;
}

.interest-tags {
  display: flex;
  gap: 5px;
  flex-wrap: wrap;
}

.mini-tag {
  background: #f8fdf8;
  color: #689f38;
  padding: 2px 8px;
  border-radius: 10px;
  font-size: 0.7rem;
  font-weight: 500;
  border: 1px solid #e8f5e8;
}

.arrow-icon {
  color: #8bc34a;
  font-size: 1rem;
  transition: transform 0.3s ease;
}

.interest-item:hover .arrow-icon {
  transform: translateX(5px);
}

/* Mission Section */
.mission-section {
  margin-bottom: 80px;
}

.mission-card {
  background: linear-gradient(135deg, #0c4044 0%, #2d6b4f 100%);
  color: white;
  padding: 50px 40px;
  border-radius: 20px;
  text-align: center;
  position: relative;
  overflow: hidden;
  box-shadow: 0 20px 40px rgba(12, 64, 68, 0.3);
}

.mission-card::before {
  content: '';
  position: absolute;
  top: -50%;
  right: -50%;
  width: 100%;
  height: 200%;
  background: rgba(255,255,255,0.1);
  transform: rotate(45deg);
}

.mission-icon {
  font-size: 3rem;
  margin-bottom: 20px;
  opacity: 0.9;
  position: relative;
  z-index: 2;
}

.mission-content {
  position: relative;
  z-index: 2;
}

.mission-content h2 {
  font-size: 2.2rem;
  margin-bottom: 20px;
  font-weight: bold;
}

.mission-text {
  font-size: 1.2rem;
  line-height: 1.7;
  margin-bottom: 30px;
  opacity: 0.95;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
  font-style: italic;
}

.signature {
  border-top: 1px solid rgba(255,255,255,0.3);
  padding-top: 20px;
  display: inline-block;
}

.signature strong {
  display: block;
  font-size: 1.1rem;
  margin-bottom: 5px;
}

.signature span {
  font-size: 0.9rem;
  opacity: 0.8;
}

/* Timeline Section */
.timeline-section {
  margin-bottom: 40px;
}

.timeline {
  position: relative;
  max-width: 800px;
  margin: 0 auto;
}

.timeline::before {
  content: '';
  position: absolute;
  left: 30px;
  top: 0;
  bottom: 0;
  width: 2px;
  background: linear-gradient(to bottom, #8bc34a, #689f38);
}

.timeline-item {
  display: flex;
  margin-bottom: 40px;
  position: relative;
  cursor: pointer;
  transition: all 0.3s ease;
}

.timeline-item:hover {
  transform: translateX(10px);
}

.timeline-marker {
  width: 60px;
  height: 60px;
  background: white;
  border: 3px solid #8bc34a;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #8bc34a;
  font-size: 1.2rem;
  margin-right: 30px;
  flex-shrink: 0;
  position: relative;
  z-index: 2;
  box-shadow: 0 4px 15px rgba(139, 195, 74, 0.3);
}

.timeline-item:hover .timeline-marker {
  background: linear-gradient(135deg, #8bc34a 0%, #689f38 100%);
  color: white;
  transform: scale(1.1);
}

.timeline-content {
  background: white;
  padding: 25px;
  border-radius: 12px;
  flex: 1;
  box-shadow: 0 5px 20px rgba(12, 64, 68, 0.08);
  border: 1px solid #e8f5e8;
  transition: all 0.3s ease;
}

.timeline-item:hover .timeline-content {
  box-shadow: 0 10px 30px rgba(139, 195, 74, 0.15);
  border-color: #8bc34a;
}

.timeline-content h3 {
  color: #0c4044;
  margin-bottom: 8px;
  font-size: 1.2rem;
  font-weight: 600;
}

.timeline-date {
  color: #8bc34a;
  font-size: 0.9rem;
  font-weight: 500;
  margin-bottom: 10px;
  display: block;
}

.timeline-content p {
  color: #666;
  margin: 0;
  line-height: 1.5;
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

/* Image Modal */
.image-modal {
  max-width: 500px;
  text-align: center;
}

.modal-image {
  padding: 30px;
}

.modal-image img {
  width: 100%;
  max-width: 300px;
  height: auto;
  border-radius: 50%;
  border: 5px solid #e8f5e8;
}

.image-caption {
  padding: 0 30px 30px;
  border-top: 1px solid #e8f5e8;
}

.image-caption h3 {
  color: #0c4044;
  margin-bottom: 5px;
  font-size: 1.5rem;
}

.image-caption p {
  color: #666;
  margin: 0;
}

/* Skill Modal */
.skill-modal {
  max-width: 700px;
}

.modal-header {
  padding: 30px 30px 20px;
  text-align: center;
  border-bottom: 1px solid #e8f5e8;
}

.skill-modal-icon {
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #8bc34a 0%, #689f38 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 15px;
  color: white;
  font-size: 2rem;
  box-shadow: 0 4px 15px rgba(139, 195, 74, 0.3);
}

.modal-header h2 {
  color: #0c4044;
  margin: 0;
  font-weight: 600;
}

.modal-body {
  padding: 20px 30px 30px;
}

.skill-details h3 {
  color: #0c4044;
  margin-bottom: 15px;
  font-size: 1.2rem;
  font-weight: 600;
}

.skill-details p {
  color: #666;
  line-height: 1.6;
  margin-bottom: 25px;
}

.tech-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 25px;
}

.tech-tag {
  background: #E8F5E8;
  color: #689f38;
  padding: 8px 15px;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 500;
  border: 1px solid #d4edda;
}

.projects-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.project-item {
  background: #f8fdf8;
  padding: 15px;
  border-radius: 8px;
  border-left: 4px solid #8bc34a;
}

.project-item h4 {
  color: #0c4044;
  margin-bottom: 5px;
  font-size: 1rem;
}

.project-item p {
  color: #666;
  margin: 0;
  font-size: 0.9rem;
}

/* School Modal */
.school-modal {
  max-width: 600px;
}

.school-modal .modal-header {
  text-align: center;
  padding: 30px 30px 20px;
}

.school-modal .modal-header h2 {
  color: #0c4044;
  margin-bottom: 10px;
  font-weight: 600;
}

.school-subtitle {
  color: #666;
  margin: 0;
}

.info-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
}

.info-item {
  display: flex;
  align-items: flex-start;
  gap: 15px;
  padding: 15px;
  background: #f8fdf8;
  border-radius: 8px;
  border-left: 4px solid #8bc34a;
}

.info-item i {
  color: #8bc34a;
  font-size: 1.2rem;
  margin-top: 2px;
  flex-shrink: 0;
}

.info-item div {
  flex: 1;
}

.info-item strong {
  color: #0c4044;
  display: block;
  margin-bottom: 5px;
  font-size: 0.9rem;
}

.info-item p {
  color: #666;
  margin: 0;
  font-size: 0.9rem;
}

/* Responsive */
@media (max-width: 968px) {
  .founder-card {
    grid-template-columns: 1fr;
  }
  
  .founder-image {
    height: 400px;
  }
  
  .personal-info {
    grid-template-columns: 1fr;
  }
  
  .timeline::before {
    left: 25px;
  }
  
  .timeline-marker {
    width: 50px;
    height: 50px;
    margin-right: 20px;
  }
}

@media (max-width: 768px) {
  .page-title {
    font-size: 2.5rem;
  }
  
  .founder-info {
    padding: 30px 25px;
  }
  
  .founder-name {
    font-size: 1.8rem;
  }
  
  .skills-grid {
    grid-template-columns: 1fr;
  }
  
  .interest-item {
    flex-direction: column;
    text-align: center;
    gap: 15px;
  }
  
  .mission-card {
    padding: 40px 25px;
  }
  
  .mission-content h2 {
    font-size: 1.8rem;
  }
  
  .mission-text {
    font-size: 1.1rem;
  }
  
  .timeline-content {
    padding: 20px;
  }
}

@media (max-width: 480px) {
  .page-title {
    font-size: 2rem;
  }
  
  .about-container {
    padding: 0 15px 60px;
  }
  
  .founder-info {
    padding: 25px 20px;
  }
  
  .section-header h2 {
    font-size: 2rem;
  }
  
  .social-buttons {
    justify-content: center;
  }
  
  .timeline::before {
    left: 20px;
  }
  
  .timeline-marker {
    width: 40px;
    height: 40px;
    margin-right: 15px;
    font-size: 1rem;
  }
}
</style>
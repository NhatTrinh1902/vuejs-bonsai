<template>
  <div class="green-chronicles">
    <!-- Header Banner -->
    <div class="page-banner">
      <div class="banner-overlay">
        <div class="banner-content">
          <h1 class="page-title">Nhật Ký Xanh</h1>
          <p class="page-subtitle">Khám phá thế giới bonsai qua những câu chuyện đặc biệt</p>
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <div class="chronicles-container">
      <!-- Featured Article -->
      <div class="featured-article">
        <div class="featured-image">
          <div class="image-placeholder">
            <i class="fas fa-seedling"></i>
            <span>Ảnh bài viết nổi bật</span>
          </div>
        </div>
        <div class="featured-content">
          <span class="featured-badge">NỔI BẬT</span>
          <h2 class="featured-title">Nghệ thuật uốn cây bonsai: Từ cơ bản đến nâng cao</h2>
          <p class="featured-excerpt">Khám phá những kỹ thuật uốn cây bonsai truyền thống và hiện đại, giúp tạo ra những tác phẩm nghệ thuật độc đáo...</p>
          <div class="article-meta">
            <span class="date">15 Tháng 1, 2024</span>
            <span class="read-time">5 phút đọc</span>
          </div>
          <button class="read-more-btn" @click="showArticleDetail(featuredArticle)">Đọc tiếp</button>
        </div>
      </div>

      <!-- News Grid -->
      <div class="news-section">
        <h2 class="section-title">Bài viết mới nhất</h2>
        <div class="news-grid">
          <div v-for="article in articles" :key="article.id" class="news-card" @click="showArticleDetail(article)">
            <div class="card-image">
              <div class="image-placeholder small">
                <i class="fas fa-leaf"></i>
              </div>
              <span class="category-tag">{{ article.category }}</span>
            </div>
            <div class="card-content">
              <h3 class="card-title">{{ article.title }}</h3>
              <p class="card-excerpt">{{ article.excerpt }}</p>
              <div class="card-meta">
                <span class="date">{{ article.date }}</span>
                <span class="comments">{{ article.comments }} bình luận</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Categories Sidebar -->
      <div class="categories-sidebar">
        <h3>Chuyên mục</h3>
        <div class="category-list">
          <div v-for="category in categories" :key="category.id" class="category-item" @click="showCategoryDetail(category)">
            <span class="category-name">{{ category.name }}</span>
            <span class="post-count">({{ category.count }})</span>
          </div>
        </div>

        <div class="newsletter-box">
          <h3>Đăng ký nhận tin</h3>
          <p>Nhận thông tin mới nhất về bonsai</p>
          <div class="newsletter-form">
            <input type="email" placeholder="Email của bạn" v-model="email" />
            <button @click="subscribeNewsletter">Đăng ký</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Article Detail Modal -->
    <div v-if="selectedArticle" class="modal-overlay" @click="closeModal">
      <div class="modal-content" @click.stop>
        <button class="modal-close" @click="closeModal">
          <i class="fas fa-times"></i>
        </button>
        <div class="modal-header">
          <span class="category-tag">{{ selectedArticle.category }}</span>
          <h2 class="modal-title">{{ selectedArticle.title }}</h2>
          <div class="article-meta">
            <span class="date">{{ selectedArticle.date }}</span>
            <span class="comments">{{ selectedArticle.comments }} bình luận</span>
            <span class="read-time">5 phút đọc</span>
          </div>
        </div>
        <div class="modal-body">
          <div class="article-image">
            <div class="image-placeholder">
              <i class="fas fa-seedling"></i>
            </div>
          </div>
          <div class="article-content">
            <p>{{ selectedArticle.fullContent }}</p>
            <div class="article-tags">
              <span class="tag" v-for="tag in selectedArticle.tags" :key="tag">{{ tag }}</span>
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <button class="share-btn">
            <i class="fas fa-share-alt"></i> Chia sẻ
          </button>
          <button class="save-btn">
            <i class="fas fa-bookmark"></i> Lưu bài viết
          </button>
        </div>
      </div>
    </div>

    <!-- Category Detail Modal -->
    <div v-if="selectedCategory" class="modal-overlay" @click="closeModal">
      <div class="modal-content category-modal" @click.stop>
        <button class="modal-close" @click="closeModal">
          <i class="fas fa-times"></i>
        </button>
        <div class="modal-header">
          <h2 class="modal-title">{{ selectedCategory.name }}</h2>
          <p class="category-description">{{ selectedCategory.description }}</p>
          <div class="category-stats">
            <span class="stat">{{ selectedCategory.count }} bài viết</span>
            <span class="stat">Cập nhật: {{ selectedCategory.lastUpdate }}</span>
          </div>
        </div>
        <div class="modal-body">
          <div class="category-articles">
            <h3>Bài viết trong chuyên mục</h3>
            <div class="article-list">
              <div v-for="article in getCategoryArticles(selectedCategory.id)" 
                   :key="article.id" 
                   class="category-article-item"
                   @click="showArticleDetail(article)">
                <div class="article-thumbnail">
                  <div class="image-placeholder small">
                    <i class="fas fa-leaf"></i>
                  </div>
                </div>
                <div class="article-info">
                  <h4>{{ article.title }}</h4>
                  <div class="article-meta">
                    <span class="date">{{ article.date }}</span>
                    <span class="comments">{{ article.comments }} bình luận</span>
                  </div>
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
  name: 'NewsPage',
  data() {
    return {
      email: '',
      selectedArticle: null,
      selectedCategory: null,
      featuredArticle: {
        id: 0,
        title: "Nghệ thuật uốn cây bonsai: Từ cơ bản đến nâng cao",
        excerpt: "Khám phá những kỹ thuật uốn cây bonsai truyền thống và hiện đại, giúp tạo ra những tác phẩm nghệ thuật độc đáo...",
        category: "Nghệ thuật",
        date: "15 Tháng 1, 2024",
        comments: 24,
        fullContent: "Bonsai là một nghệ thuật cổ xưa của Nhật Bản, kết hợp giữa kỹ thuật trồng cây và thẩm mỹ. Nghệ thuật uốn cây bonsai không chỉ đơn thuần là tạo hình cho cây mà còn là quá trình thể hiện sự kiên nhẫn, sáng tạo và tình yêu thiên nhiên. Trong bài viết này, chúng ta sẽ khám phá những kỹ thuật uốn cây từ cơ bản đến nâng cao, giúp bạn tạo ra những tác phẩm nghệ thuật độc đáo cho riêng mình. Từ việc lựa chọn dây uốn phù hợp, thời điểm uốn cây tốt nhất, đến các kỹ thuật uốn phức tạp như uốn xoắn, uốn lượn sóng... tất cả sẽ được hướng dẫn chi tiết qua từng bước.",
        tags: ["bonsai", "nghệ thuật", "uốn cây", "kỹ thuật"]
      },
      articles: [
        {
          id: 1,
          title: "Cách chăm sóc bonsai mùa đông",
          excerpt: "Hướng dẫn chi tiết cách bảo vệ cây bonsai trong thời tiết lạnh...",
          category: "Chăm sóc",
          date: "10 Tháng 1, 2024",
          comments: 12,
          fullContent: "Mùa đông là thời điểm khó khăn đối với cây bonsai, đặc biệt là những loại cây nhiệt đới. Trong bài viết này, chúng tôi sẽ hướng dẫn bạn cách bảo vệ cây bonsai khỏi tác động của thời tiết lạnh, từ việc điều chỉnh lượng nước tưới, bón phân, đến việc che chắn và di chuyển cây đến vị trí thích hợp. Bạn sẽ học được cách nhận biết các dấu hiệu cây bị stress do lạnh và cách xử lý kịp thời để bảo vệ sức khỏe của cây.",
          tags: ["chăm sóc", "mùa đông", "bảo vệ cây", "thời tiết lạnh"]
        },
        {
          id: 2,
          title: "Top 5 loại bonsai dễ trồng cho người mới",
          excerpt: "Khám phá những loại cây bonsai phù hợp cho người mới bắt đầu...",
          category: "Hướng dẫn",
          date: "8 Tháng 1, 2024",
          comments: 8,
          fullContent: "Nếu bạn mới bắt đầu với thú chơi bonsai, việc lựa chọn loại cây phù hợp là rất quan trọng. Trong bài viết này, chúng tôi sẽ giới thiệu 5 loại bonsai dễ trồng, dễ chăm sóc, phù hợp cho người mới bắt đầu. Từ cây si, cây mai chiếu thủy, đến cây kim ngân, mỗi loại đều có những đặc điểm riêng phù hợp với điều kiện chăm sóc khác nhau. Chúng tôi sẽ hướng dẫn chi tiết cách chăm sóc từng loại cây, giúp bạn có khởi đầu thuận lợi với thú chơi thú vị này.",
          tags: ["người mới", "dễ trồng", "giống cây", "hướng dẫn"]
        },
        {
          id: 3,
          title: "Triển lãm bonsai quốc tế 2024",
          excerpt: "Cập nhật thông tin mới nhất về triển lãm bonsai sắp tới...",
          category: "Sự kiện",
          date: "5 Tháng 1, 2024",
          comments: 15,
          fullContent: "Triển lãm bonsai quốc tế 2024 sẽ diễn ra vào tháng 3 tới đây tại Hà Nội. Đây là sự kiện quy tụ những nghệ nhân bonsai hàng đầu từ khắp nơi trên thế giới, với hơn 500 tác phẩm bonsai độc đáo được trưng bày. Trong bài viết này, chúng tôi sẽ cung cấp thông tin chi tiết về thời gian, địa điểm, các hoạt động chính của triển lãm, cũng như giới thiệu một số tác phẩm nổi bật sẽ được trưng bày. Đừng bỏ lỡ cơ hội chiêm ngưỡng những kiệt tác bonsai và gặp gỡ các nghệ nhân nổi tiếng.",
          tags: ["triển lãm", "sự kiện", "quốc tế", "nghệ nhân"]
        },
        {
          id: 4,
          title: "Ý nghĩa phong thủy của bonsai",
          excerpt: "Tìm hiểu về ý nghĩa phong thủy và cách bố trí bonsai trong nhà...",
          category: "Phong thủy",
          date: "3 Tháng 1, 2024",
          comments: 20,
          fullContent: "Bonsai không chỉ là một thú chơi nghệ thuật mà còn mang nhiều ý nghĩa phong thủy sâu sắc. Trong bài viết này, chúng ta sẽ cùng tìm hiểu về ý nghĩa phong thủy của các loại bonsai khác nhau và cách bố trí chúng trong nhà để mang lại may mắn, tài lộc và sức khỏe. Từ việc lựa chọn loại cây phù hợp với mệnh của gia chủ, đến vị trí đặt cây trong nhà theo nguyên tắc phong thủy, tất cả sẽ được giải thích chi tiết. Bạn cũng sẽ học được cách chăm sóc bonsai để duy trì năng lượng tích cực cho ngôi nhà của mình.",
          tags: ["phong thủy", "ý nghĩa", "bố trí", "năng lượng"]
        }
      ],
      categories: [
        { 
          id: 1, 
          name: "Chăm sóc", 
          count: 15,
          description: "Tất cả các bài viết hướng dẫn chăm sóc, bảo dưỡng cây bonsai",
          lastUpdate: "10 Tháng 1, 2024"
        },
        { 
          id: 2, 
          name: "Hướng dẫn", 
          count: 8,
          description: "Hướng dẫn từ cơ bản đến nâng cao về nghệ thuật bonsai",
          lastUpdate: "8 Tháng 1, 2024"
        },
        { 
          id: 3, 
          name: "Sự kiện", 
          count: 5,
          description: "Cập nhật các sự kiện, triển lãm về bonsai",
          lastUpdate: "5 Tháng 1, 2024"
        },
        { 
          id: 4, 
          name: "Phong thủy", 
          count: 7,
          description: "Khám phá ý nghĩa phong thủy của bonsai",
          lastUpdate: "3 Tháng 1, 2024"
        },
        { 
          id: 5, 
          name: "Nghệ thuật", 
          count: 12,
          description: "Nghệ thuật tạo hình và thẩm mỹ trong bonsai",
          lastUpdate: "15 Tháng 1, 2024"
        }
      ]
    }
  },
  methods: {
    showArticleDetail(article) {
      this.selectedArticle = article;
      document.body.style.overflow = 'hidden';
    },
    showCategoryDetail(category) {
      this.selectedCategory = category;
      document.body.style.overflow = 'hidden';
    },
    closeModal() {
      this.selectedArticle = null;
      this.selectedCategory = null;
      document.body.style.overflow = 'auto';
    },
    subscribeNewsletter() {
      if (this.email) {
        alert(`Cảm ơn bạn đã đăng ký nhận tin với email: ${this.email}`);
        this.email = '';
      } else {
        alert('Vui lòng nhập địa chỉ email');
      }
    },
    getCategoryArticles(categoryId) {
      return this.articles.filter(article => {
        const categoryMap = {
          "Chăm sóc": 1,
          "Hướng dẫn": 2,
          "Sự kiện": 3,
          "Phong thủy": 4,
          "Nghệ thuật": 5
        };
        return categoryMap[article.category] === categoryId;
      });
    }
  }
}
</script>

<style scoped>
.green-chronicles {
  min-height: 100vh;
  background: linear-gradient(135deg, #f8fdf8 0%, #f0f8f0 100%);
}

/* Page Banner */
.page-banner {
  height: 400px;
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
  font-size: 3.5rem;
  font-weight: bold;
  margin-bottom: 1rem;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
}

.page-subtitle {
  font-size: 1.3rem;
  opacity: 0.9;
}

/* Image Placeholder */
.image-placeholder {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #8bc34a 0%, #689f38 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.2rem;
}

.image-placeholder i {
  font-size: 3rem;
  margin-bottom: 10px;
  opacity: 0.8;
}

.image-placeholder.small {
  height: 200px;
  font-size: 1rem;
}

.image-placeholder.small i {
  font-size: 2rem;
  margin-bottom: 5px;
}

/* Main Container */
.chronicles-container {
  max-width: 1200px;
  margin: -80px auto 0;
  padding: 0 20px 80px;
  position: relative;
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 40px;
}

/* Featured Article */
.featured-article {
  background: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(12, 64, 68, 0.1);
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: 1fr 1fr;
  margin-bottom: 40px;
  border: 1px solid #e8f5e8;
  cursor: pointer;
  transition: all 0.3s ease;
}

.featured-article:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 40px rgba(12, 64, 68, 0.15);
}

.featured-image {
  position: relative;
  overflow: hidden;
  min-height: 300px;
}

.featured-content {
  padding: 40px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.featured-badge {
  background: linear-gradient(135deg, #8bc34a 0%, #689f38 100%);
  color: white;
  padding: 8px 20px;
  border-radius: 25px;
  font-size: 0.8rem;
  font-weight: bold;
  margin-bottom: 15px;
  display: inline-block;
  box-shadow: 0 4px 15px rgba(139, 195, 74, 0.3);
}

.featured-title {
  font-size: 2rem;
  color: #0c4044;
  margin-bottom: 15px;
  line-height: 1.3;
  font-weight: 600;
}

.featured-excerpt {
  color: #666;
  line-height: 1.6;
  margin-bottom: 20px;
  font-size: 1.1rem;
}

.article-meta {
  display: flex;
  gap: 20px;
  margin-bottom: 25px;
  color: #888;
  font-size: 0.9rem;
}

.read-more-btn {
  background: linear-gradient(135deg, #0c4044 0%, #2d6b4f 100%);
  color: white;
  border: none;
  padding: 12px 30px;
  border-radius: 25px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  align-self: flex-start;
  box-shadow: 0 4px 15px rgba(12, 64, 68, 0.3);
}

.read-more-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(12, 64, 68, 0.4);
}

/* News Section */
.news-section {
  grid-column: 1;
}

.section-title {
  font-size: 2rem;
  color: #0c4044;
  margin-bottom: 30px;
  position: relative;
  padding-bottom: 10px;
  font-weight: 600;
}

.section-title::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 60px;
  height: 3px;
  background: linear-gradient(135deg, #8bc34a 0%, #689f38 100%);
}

.news-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
}

.news-card {
  background: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 5px 15px rgba(12, 64, 68, 0.08);
  transition: all 0.3s ease;
  border: 1px solid #f0f8f0;
  cursor: pointer;
}

.news-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 30px rgba(12, 64, 68, 0.15);
}

.card-image {
  position: relative;
  height: 200px;
  overflow: hidden;
}

.category-tag {
  position: absolute;
  top: 15px;
  left: 15px;
  background: linear-gradient(135deg, #8bc34a 0%, #689f38 100%);
  color: white;
  padding: 6px 15px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  box-shadow: 0 2px 10px rgba(139, 195, 74, 0.3);
}

.card-content {
  padding: 25px;
}

.card-title {
  font-size: 1.2rem;
  color: #0c4044;
  margin-bottom: 10px;
  line-height: 1.4;
  font-weight: 600;
}

.card-excerpt {
  color: #666;
  font-size: 0.9rem;
  line-height: 1.5;
  margin-bottom: 15px;
}

.card-meta {
  display: flex;
  justify-content: space-between;
  color: #888;
  font-size: 0.8rem;
}

/* Categories Sidebar */
.categories-sidebar {
  grid-column: 2;
}

.categories-sidebar h3 {
  color: #0c4044;
  margin-bottom: 20px;
  font-size: 1.3rem;
  font-weight: 600;
}

.category-list {
  background: white;
  border-radius: 15px;
  padding: 25px;
  margin-bottom: 30px;
  box-shadow: 0 5px 15px rgba(12, 64, 68, 0.08);
  border: 1px solid #f0f8f0;
}

.category-item {
  display: flex;
  justify-content: space-between;
  padding: 12px 0;
  border-bottom: 1px solid #f0f8f0;
  cursor: pointer;
  transition: all 0.3s ease;
}

.category-item:hover {
  color: #8bc34a;
  transform: translateX(5px);
}

.category-item:last-child {
  border-bottom: none;
}

.post-count {
  color: #888;
  font-size: 0.9rem;
}

.newsletter-box {
  background: linear-gradient(135deg, #0c4044 0%, #2d6b4f 100%);
  color: white;
  padding: 30px;
  border-radius: 15px;
  text-align: center;
  box-shadow: 0 10px 30px rgba(12, 64, 68, 0.3);
}

.newsletter-box h3 {
  color: white;
  margin-bottom: 10px;
  font-weight: 600;
}

.newsletter-box p {
  opacity: 0.9;
  margin-bottom: 20px;
}

.newsletter-form {
  display: flex;
  gap: 10px;
}

.newsletter-form input {
  flex: 1;
  padding: 12px 15px;
  border: none;
  border-radius: 25px;
  outline: none;
  background: rgba(255, 255, 255, 0.9);
}

.newsletter-form button {
  background: #8bc34a;
  color: white;
  border: none;
  padding: 12px 20px;
  border-radius: 25px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.newsletter-form button:hover {
  background: #689f38;
  transform: translateY(-2px);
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
  max-width: 800px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

.modal-close {
  position: absolute;
  top: 15px;
  right: 15px;
  background: rgba(0, 0, 0, 0.1);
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
}

.modal-close:hover {
  background: rgba(0, 0, 0, 0.2);
  transform: rotate(90deg);
}

.modal-header {
  padding: 30px 30px 20px;
  border-bottom: 1px solid #f0f8f0;
}

.modal-title {
  font-size: 1.8rem;
  color: #0c4044;
  margin: 15px 0 10px;
  line-height: 1.4;
}

.category-description {
  color: #666;
  margin-bottom: 15px;
  line-height: 1.5;
}

.category-stats {
  display: flex;
  gap: 20px;
  color: #888;
  font-size: 0.9rem;
}

.modal-body {
  padding: 20px 30px;
}

.article-image {
  margin-bottom: 20px;
  border-radius: 10px;
  overflow: hidden;
}

.article-content {
  line-height: 1.7;
  color: #444;
  margin-bottom: 20px;
}

.article-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 20px;
}

.tag {
  background: #f0f8f0;
  color: #2d6b4f;
  padding: 5px 12px;
  border-radius: 20px;
  font-size: 0.8rem;
}

.modal-footer {
  padding: 20px 30px;
  border-top: 1px solid #f0f8f0;
  display: flex;
  gap: 15px;
}

.share-btn, .save-btn {
  background: white;
  border: 1px solid #e8f5e8;
  padding: 10px 20px;
  border-radius: 25px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;
}

.share-btn:hover, .save-btn:hover {
  background: #f8fdf8;
  transform: translateY(-2px);
}

/* Category Modal */
.category-modal .modal-body {
  padding: 0;
}

.category-articles {
  padding: 20px 30px;
}

.category-articles h3 {
  color: #0c4044;
  margin-bottom: 20px;
  font-size: 1.3rem;
}

.article-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.category-article-item {
  display: flex;
  gap: 15px;
  padding: 15px;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 1px solid transparent;
}

.category-article-item:hover {
  background: #f8fdf8;
  border-color: #e8f5e8;
  transform: translateX(5px);
}

.article-thumbnail {
  flex-shrink: 0;
  width: 80px;
  height: 80px;
  border-radius: 8px;
  overflow: hidden;
}

.article-info h4 {
  color: #0c4044;
  margin-bottom: 8px;
  font-size: 1rem;
  line-height: 1.4;
}

/* Responsive */
@media (max-width: 968px) {
  .chronicles-container {
    grid-template-columns: 1fr;
  }
  
  .featured-article {
    grid-template-columns: 1fr;
  }
  
  .categories-sidebar {
    grid-column: 1;
  }
}

@media (max-width: 768px) {
  .page-title {
    font-size: 2.5rem;
  }
  
  .featured-title {
    font-size: 1.5rem;
  }
  
  .news-grid {
    grid-template-columns: 1fr;
  }
  
  .newsletter-form {
    flex-direction: column;
  }
  
  .featured-content {
    padding: 25px;
  }
  
  .modal-content {
    max-height: 95vh;
  }
  
  .modal-header, .modal-body, .modal-footer {
    padding: 20px;
  }
  
  .modal-title {
    font-size: 1.5rem;
  }
  
  .category-article-item {
    flex-direction: column;
  }
  
  .article-thumbnail {
    width: 100%;
    height: 120px;
  }
}

@media (max-width: 480px) {
  .page-banner {
    height: 300px;
  }
  
  .page-title {
    font-size: 2rem;
  }
  
  .page-subtitle {
    font-size: 1rem;
  }
  
  .chronicles-container {
    margin-top: -60px;
    padding-bottom: 40px;
  }
  
  .modal-overlay {
    padding: 10px;
  }
  
  .modal-footer {
    flex-direction: column;
  }
}
</style>
import { createWebHistory, createRouter } from "vue-router";
import Home from "@/components/HomeComponent.vue";
import About from "@/components/AboutCom.vue";
import ProductDetail from "@/components/ProductDetail.vue";
import Sanpham from "@/components/SanphamCom.vue";

// THỬ IMPORT VỚI .vue Ở CUỐI
import NewsPage from "@/components/NewsPage.vue";
import ContactPage from "@/components/ContactPage.vue";

// HOẶC THỬ IMPORT TƯƠNG ĐỐI
// import NewsPage from "./components/NewsPage.vue";
// import ContactPage from "./components/ContactPage.vue";

const routes = [
    {
        path: "/",
        name: "Home",
        component: Home,
    },
    {
        path: "/about",
        name: "About",
        component: About,
    },
    {
        path: "/sanpham",
        name: "Sanpham",
        component: Sanpham,
    },
    {
        path: "/san-pham/:id",
        name: "ProductDetail",
        component: ProductDetail,
    },
    // THÊM 2 TRANG MỚI - ĐẢM BẢO ĐÚNG TÊN
    {
        path: "/news",
        name: "News",
        component: NewsPage,
    },
    {
        path: "/contact", 
        name: "Contact",
        component: ContactPage,
    },
];

const router = createRouter({
    history: createWebHistory(),
    routes,
})

export default router;
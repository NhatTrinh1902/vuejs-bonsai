// để quản lý state trong vue thì dùng pinia
import {defineStore} from "pinia";
// để làm việc dữ liệu bất đồng bộ thường là API thì dùng axios
import axios from "axios";
import {APIURL} from "@/constraint";
// tạo ra 1 đối tuowjgn để lấy dữ liệu từ API về
export const userProductStore=defineStore('product',{
    state:()=>({
        products:[],
        productdetail:null,
        error:null,
        sizes:[],
    }),
    actions:{
        // lấy bảng product từ API về dùng gì để lấy?axios, async cùng với await
        // thiết lập phương thức lấy product
        /**
         * aysync tenpt(){
         * try{
         *  const bien=await axios.get('đường dẫn')//('http://localhost:3000/products')
         * // có dữ liệu đưa vào biến thì gán biến đó lại cho bến nào cần gấn
         *  this.tenbien=bien
         * }catch(error)
         * }
         */
        async fetProduct(){
            try {
                const response=await axios.get(`${APIURL}/products`)
                this.products=response.data;
                this.error=null;
            } catch (error) {
                this.error=error;
                console.error("Error fetching products:", error);
            }
        },
        async fetchProductDetail(id){
            try {
                const response=await axios.get(`${APIURL}/products/${id}`);
                this.productdetail=response.data;
                this.error=null;
            } catch (error) {
                this.error = error;
                console.error("Error fetching products:", error);
            }
        },
        async fetProductSizes(){
            try {
                const response=await axios.get(`${APIURL}/sizes`)
                this.sizes=response.data;
                this.error=null;

            } catch(error){
                this.error = error;
                console.error("Error fetching sizes:",error);
            }
        },
    }
})
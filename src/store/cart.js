import { APIURL } from "@/constraint";
import axios from "axios";
import { defineStore } from "pinia";
// tạo đối tượng chứa trạng thái của cart(thêm, xóa, sửa,)
export const useCartStore=defineStore("cart",{
    state:()=>({
        cart:[]
    }),
    // thực hiện phương thức thêm đối tượng vào trong giỏ hàng
    actions:{
        addItemCart(product)
        {
            // kiểm tra sản phẩm đó có tồn tai trong giỏ hàng hay chưa
            // kiểm tra cùng hàng, cùng size và cùng topping
            const idx=this.cart.findIndex(item=>item.id===product.id && item.size.idsize===product.size.idsize);// có trả ra vị trí của món đó
            if(idx===-1)
            {
                // ko có trong giỏ hàng thì thêm mới vào trong giỏ hàng
                this.cart.push({...product,quantity:1})
            }
            else
            {
                this.cart[idx].quantity++;
            }
            // lưu cart vào json server sau khi thêm sản phẩm
            axios.post(`${APIURL}/cart`,this.cart)
            .then(()=>{
                console.log("Thêm giỏ hàng thành công");
            })
            .catch((error)=>{
                console.log(`Lỗi khi thêm vào giỏ hàng ${error}`);
            })
        }
    }
})
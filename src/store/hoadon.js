import { defineStore } from "pinia";
import axios from "axios";
import { APIURL } from "@/constraint";
// quản lý kho dữ liệu hóa đơn, quản lý việc thêm, xóa, sửa
export const useHoaDonStore=defineStore("hoadon",
{
    state:()=>({
    // khai báo tài khoản ngân hàng
    bankAccount:'086683979799',
    // tên ngân hàng
    bankName:'MBBank',
    // tên chủ ngân hàng
    accountHolder:'TRINH MINH NHAT',
    // Khi thêm thì thêm vào bảng khách hàng trước, có mã mới thêm vào bảng hóa đơn
    // có hoa đơn mới thêm vào bảng cthoadon
    users:[],
    hoadons:[],
    chitietHoadons:[],
    }),
    // để sinh được ra mã QR thì dùng vietqr.io
    // https://img.vietqr.io/image/VCB-015000531996-CHAU TRAN TRUC LY-100X100.PNG
    getters:{
        qrImage:(state)=>(paymentMethod,customer,total)=>{
            if(paymentMethod!=='bank' || !total|| total<=0) return '';
            // ngược lại là thanh toán bằng ngân hàng
            const content=`Thanh toan-${customer.email||'guest'}-${total}`;
            return `https://img.vietqr.io/image/${state.bankName}-${state.bankAccount}-compact2.png?amount=${total}&addInfo=${encodeURIComponent(content)}&accountName=${encodeURIComponent(state.accountHolder)}`;
        }
    },
    actions:
    {
      
        async addUer(user)
        {
            // trước khi thêm kiểm tra email có tồn tại hay không
            const exitemail=await axios.get(`${APIURL}/users?email=${user.email}`);
            if(exitemail.data.length===0)
            {
                await axios.post(`${APIURL}/users`,user)
                // console.log("thành công")
            }
        },
        // lấy id từ user mà mình mới thêm vào
        async getUserId(user)
        {
            const res=await axios.get(`${APIURL}/users?email=${user.email}`);
            if(res.data.length>0)
            {
                return res.data[0].id
            }
            return null
        },
        // thêm hóa đơn
        async addHoaDon(userid,total,trangthai){
            const today=new Date();// 28/11/2025 T: 0:0:0..., là kiểu ngày tháng năm, giờ phút
            // đổi ra chuỗi và tiến hành cắt chuỗi, dùng hàm split(bắt đầu cắt)
            const ngayhd=today.toISOString().split('T')[0]+'T00:00:00';
            // const ngayhd=today;
            // tiến hành thêm vào hóa đơn, mỗi hóa đơn là object
            const hoadon={
                userid,
                total,
                trangthai,
                ngayhd
            }
            // thêm vào
            await axios.post(`${APIURL}/orders`,hoadon);
        },
        // lấy id của hoa don và thêm vào bảng chi tiết hóa đơn
        async getHoaDonID(userid)
        {
            const res=await axios.get(`${APIURL}/orders?userid=${userid}&_sort=id&_order=desc`);
            if(res.data.length>0)
            {
                return res.data[0].id;
            }
        },
        // thêm vào chi tiết hóa đơn
        async addChiTietHoaDon(hoadonid,items){
            await Promise.all(items.map(i=>{
                // tạo đối tượng đưa vào order_detail
                const data={
                    order_id:hoadonid,
                    product_id:i.id,
                    size_id:i.size.idsize,
                    soluongmua:i.quantity,
                    price:i.price
                };
                return axios.post(`${APIURL}/order_details`,data)

            }))
        }
    }
}
)
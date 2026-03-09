import { defineStore } from "pinia";
import axios from "axios";
import bcrypt from 'bcryptjs'
import { APIURL } from "@/constraint";

export const userAuthStore = defineStore('auth', {
    state: () => ({
        users: [],
        currentUser: null,
        loading: false,
        isLoggedIn: false, // Sửa từ isLoggeIn -> isLoggedIn
        error: null
    }),
    
    actions: {
        async checkEmailExits(email) {
            try {
                const { data } = await axios.get(`${APIURL}/users`, { params: { email } });
                return data.length > 0;
            } catch (error) {
                console.error('Kiểm tra lại email', error)
                return false;
            }
        },
        
        async register(userData) {
            this.loading = true;
            try {
                const salt = await bcrypt.genSalt(10);
                const hashedPassword = await bcrypt.hash(userData.password, salt);
                
                const { data } = await axios.post(`${APIURL}/users`, {
                    fullname: userData.fullname,
                    password: hashedPassword,
                    phone: userData.phone,
                    email: userData.email,
                    createAt: new Date().toString()
                });
                
                this.users.push(data);
                return { success: true, data }
            } catch (error) {
                this.error = error.response?.data?.message || 'Đăng ký thất bại';
                console.error('Register error', error)
                return { success: false, error: this.error }
            } finally {
                this.loading = false
            }
        },
        
        async login(credentials) { // Đổi tên tham số từ createAt sang credentials
            this.loading = true;
            this.error = null;
            try {
                const { data: users } = await axios.get(`${APIURL}/users`);
                const user = users.find(u => u.email === credentials.email);
                
                if (!user) {
                    this.error = "Email không tồn tại";
                    return { success: false, error: this.error }
                }
                
                const isPasswordValid = await bcrypt.compare(credentials.password, user.password);
                
                if (isPasswordValid) {
                    this.currentUser = user;
                    this.isLoggedIn = true;
                    
                    // Lưu thông tin user vào localStorage (KHÔNG lưu mật khẩu)
                    const userToSave = { 
                        id: user.id,
                        fullname: user.fullname,
                        email: user.email,
                        phone: user.phone,
                        createAt: user.createAt
                    };
                    
                    localStorage.setItem('currentUser', JSON.stringify(userToSave));
                    localStorage.setItem('isLoggedIn', 'true');
                    
                    return { success: true, data: user }
                } else {
                    this.error = 'Mật khẩu hoặc email không đúng';
                    return { success: false, error: this.error }
                }
            } catch (error) {
                this.error = error.response?.data?.message || 'Đăng nhập thất bại';
                console.error('Login error', error)
                return { success: false, error: this.error }
            } finally {
                this.loading = false;
            }
        },
        
        restoreSession() {
            const savedUser = localStorage.getItem('currentUser');
            const isLoggedIn = localStorage.getItem('isLoggedIn');
            
            if (savedUser && isLoggedIn === 'true') {
                this.currentUser = JSON.parse(savedUser);
                this.isLoggedIn = true;
            }
        },
        
        // Thêm phương thức logout
        logout() {
            this.currentUser = null;
            this.isLoggedIn = false;
            localStorage.removeItem('currentUser');
            localStorage.removeItem('isLoggedIn');
        }
    }
})
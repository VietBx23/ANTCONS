# Firebase Studio

This is a NextJS starter in Firebase Studio.

## Hướng dẫn đẩy mã nguồn lên kho chứa GitHub

Để lưu trữ và chia sẻ mã nguồn của bạn lên kho chứa GitHub: `https://github.com/VietBx23/ANTCONS.git`, bạn hãy làm theo các bước sau từ terminal hoặc command prompt trong thư mục dự án của mình.

---

### **Khắc phục lỗi xác thực (Authentication Failed)**

Nếu bạn gặp lỗi `fatal: Authentication failed` hoặc `Permission denied (publickey)`, điều đó có nghĩa là môi trường này chưa có thông tin đăng nhập GitHub của bạn. Giải pháp tốt nhất và an toàn nhất là sử dụng khóa SSH.

#### **Bước 1: Tạo khóa SSH mới (Bắt buộc)**

1.  Mở terminal và chạy lệnh sau, **thay `"your_email@example.com"` bằng email GitHub của bạn**:
    ```bash
    ssh-keygen -t ed25519 -C "your_email@example.com"
    ```
2.  Khi được hỏi "Enter a file in which to save the key", hãy nhấn **Enter** để chấp nhận vị trí mặc định.
3.  Khi được hỏi "Enter passphrase", bạn có thể nhấn **Enter** hai lần để bỏ qua (không đặt mật khẩu cho khóa). Thao tác này sẽ tạo ra một cặp khóa mới trong môi trường làm việc này.

#### **Bước 2: Thêm khóa SSH vào tài khoản GitHub**

1.  Sao chép nội dung khóa SSH công khai của bạn bằng lệnh sau. Lệnh này sẽ in khóa ra terminal để bạn sao chép:
    ```bash
    cat ~/.ssh/id_ed25519.pub
    ```
2.  Truy cập vào trang cài đặt SSH trên GitHub bằng đường link sau: [https://github.com/settings/keys](https://github.com/settings/keys)
3.  Nhấn vào nút **"New SSH key"**.
4.  Đặt một **Title** bất kỳ (ví dụ: "Firebase Studio").
5.  Dán toàn bộ nội dung bạn đã sao chép từ terminal (bắt đầu bằng `ssh-ed25519...`) vào ô **"Key"**.
6.  Nhấn **"Add SSH key"**.

#### **Bước 3: Cấu hình kho chứa để sử dụng SSH**

Quay lại terminal và chạy lệnh sau để thay đổi URL của kho chứa trên dự án của bạn từ HTTPS sang SSH:

```bash
git remote set-url origin git@github.com:VietBx23/ANTCONS.git
```

---

### **Quy trình đẩy mã nguồn (Sau khi đã cài đặt SSH)**

Bây giờ bạn đã sẵn sàng để đẩy mã nguồn lên mà không gặp lỗi xác thực.

1.  **Thêm tất cả các thay đổi vào khu vực chờ (staging area):**
    ```bash
    git add .
    ```

2.  **Ghi lại các thay đổi (commit) với một thông điệp mô tả:**
    ```bash
    git commit -m "Ghi chú cho lần cập nhật của bạn"
    ```
    *(Hãy thay `"Ghi chú cho lần cập nhật của bạn"` bằng một mô tả thực tế, ví dụ: "Hoàn thiện giao diện trang chủ").*

3.  **Đẩy các thay đổi lên GitHub:**
    ```bash
    git push -u origin main
    ```

Bây giờ mã nguồn của bạn đã được lưu trữ an toàn trên GitHub!

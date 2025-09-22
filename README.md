# Firebase Studio

This is a NextJS starter in Firebase Studio.

To get started, take a look at src/app/page.tsx.

## Hướng dẫn đẩy mã nguồn lên kho chứa GitHub

Để lưu trữ và chia sẻ mã nguồn của bạn lên kho chứa GitHub: `https://github.com/VietBx23/ANTCONS.git`, bạn hãy làm theo các bước sau từ terminal hoặc command prompt trong thư mục dự án của mình.

*(Lưu ý: Bạn chỉ cần thực hiện Bước 1 và Bước 2 một lần duy nhất cho dự án này.)*

---

### **Bước 1: Khởi tạo Git (Nếu chưa làm)**

Nếu đây là lần đầu tiên bạn sử dụng Git cho dự án này, hãy chạy lệnh sau:

```bash
git init
```

### **Bước 2: Liên kết với kho chứa GitHub**

Kết nối dự án của bạn với kho chứa từ xa trên GitHub.

```bash
git remote add origin https://github.com/VietBx23/ANTCONS.git
```

*Mẹo: Nếu bạn gặp lỗi "fatal: remote origin already exists", bạn có thể chạy lệnh `git remote set-url origin https://github.com/VietBx23/ANTCONS.git` để cập nhật lại đường dẫn.*

### **Bước 3: Thêm và Ghi lại các thay đổi**

Mỗi khi bạn muốn lưu một phiên bản mới của mã nguồn, hãy thực hiện hai lệnh sau:

1.  **Thêm tất cả các thay đổi vào khu vực chờ (staging area):**

    ```bash
    git add .
    ```

2.  **Ghi lại các thay đổi (commit) với một thông điệp mô tả:**

    ```bash
    git commit -m "Ghi chú cho lần cập nhật của bạn"
    ```
    *(Hãy thay `"Ghi chú cho lần cập nhật của bạn"` bằng một mô tả thực tế, ví dụ: "Hoàn thiện giao diện trang chủ").*

### **Bước 4: Đẩy các thay đổi lên GitHub**

Cuối cùng, đẩy các thay đổi đã commit của bạn lên kho chứa trên GitHub.

```bash
git push -u origin main
```

*(Lưu ý: `main` là tên nhánh chính. Lần sau, bạn chỉ cần dùng lệnh `git push` là đủ.)*

---

Bây giờ mã nguồn của bạn đã được lưu trữ an toàn trên GitHub!

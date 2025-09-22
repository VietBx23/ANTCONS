# Firebase Studio

This is a NextJS starter in Firebase Studio.

To get started, take a look at src/app/page.tsx.

## Hướng dẫn đẩy mã nguồn lên Git

Để lưu trữ và chia sẻ mã nguồn của bạn bằng Git, bạn có thể làm theo các bước sau từ terminal hoặc command prompt trong thư mục dự án của mình.

1.  **Thêm tất cả các thay đổi vào khu vực chờ (staging area):**
    Lệnh này sẽ chuẩn bị tất cả các file bạn đã sửa đổi để đưa vào phiên bản mới.

    ```bash
    git add .
    ```

2.  **Ghi lại các thay đổi (commit):**
    Lệnh này sẽ tạo một "điểm lưu" (snapshot) cho các thay đổi của bạn với một thông điệp mô tả. Hãy thay `"Ghi chú cho lần cập nhật của bạn"` bằng một mô tả thực tế, ví dụ: `"Hoàn thiện giao diện trang chủ"`.

    ```bash
    git commit -m "Ghi chú cho lần cập nhật của bạn"
    ```

3.  **Đẩy các thay đổi lên kho chứa từ xa (remote repository):**
    Lệnh này sẽ gửi tất cả các commit của bạn lên một dịch vụ lưu trữ Git như GitHub, GitLab, hoặc Bitbucket. Giả sử nhánh chính của bạn tên là `main`.

    ```bash
    git push origin main
    ```

Chỉ với ba lệnh đơn giản này, bạn đã có thể cập nhật và lưu trữ mã nguồn của mình một cách an toàn.
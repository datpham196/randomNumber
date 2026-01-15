# Hướng dẫn đẩy dự án lên GitHub Pages

## Bước 1: Tạo repository trên GitHub

1. Đăng nhập vào [GitHub](https://github.com)
2. Click vào dấu **+** ở góc trên bên phải, chọn **New repository**
3. Đặt tên repository (ví dụ: `random-number` hoặc `quay-so-trung-thuong`)
4. Chọn **Public** (GitHub Pages chỉ hoạt động với Public repository miễn phí)
5. **KHÔNG** tích vào "Initialize this repository with a README" (vì bạn đã có code sẵn)
6. Click **Create repository**

## Bước 2: Khởi tạo Git trong thư mục dự án

Mở Terminal/PowerShell trong thư mục dự án và chạy các lệnh sau:

```bash
# Khởi tạo git repository
git init

# Thêm tất cả các file vào staging
git add .

# Commit lần đầu
git commit -m "Initial commit: Random number generator"

# Thêm remote repository (thay YOUR_USERNAME và YOUR_REPO_NAME)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Đổi tên branch chính thành main (nếu cần)
git branch -M main

# Push code lên GitHub
git push -u origin main
```

**Lưu ý:** 
- Thay `YOUR_USERNAME` bằng tên GitHub của bạn
- Thay `YOUR_REPO_NAME` bằng tên repository bạn vừa tạo
- Nếu GitHub yêu cầu đăng nhập, bạn có thể cần dùng Personal Access Token thay vì password

## Bước 3: Bật GitHub Pages

1. Vào repository trên GitHub
2. Click vào tab **Settings** (ở menu trên cùng)
3. Scroll xuống phần **Pages** (ở sidebar bên trái)
4. Ở phần **Source**, chọn branch **main** và folder **/ (root)**
5. Click **Save**
6. Đợi vài phút, GitHub sẽ tạo URL cho bạn

## Bước 4: Truy cập trang web

Sau khi GitHub Pages được bật, bạn có thể truy cập trang web tại:
```
https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/
```

Ví dụ: `https://binhnh.github.io/random-number/`

## Cập nhật code sau này

Khi bạn thay đổi code và muốn cập nhật lên GitHub Pages:

```bash
# Xem các file đã thay đổi
git status

# Thêm các file đã thay đổi
git add .

# Commit với message mô tả
git commit -m "Mô tả thay đổi của bạn"

# Push lên GitHub
git push
```

GitHub Pages sẽ tự động cập nhật sau vài phút.

## Lưu ý

- GitHub Pages miễn phí chỉ hỗ trợ repository Public
- URL sẽ có dạng: `username.github.io/repository-name`
- Nếu muốn custom domain, bạn có thể cấu hình trong Settings > Pages

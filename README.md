# Hướng dẫn publish lên GitHub Pages (Jekyll)

Site này gồm **3 file Markdown** — GitHub Pages sẽ tự chạy **Jekyll (SSG)** để gen ra HTML.

```
_config.yml     ← cấu hình + menu
index.md        ← Kiến trúc phần mềm (trang chủ)
toi.md          ← Trang tên tôi
ban-toi.md      ← Trang tên bạn tôi
```

## Bước 1 — Sửa tên
- Trong `toi.md`: thay `TÊN CỦA TÔI` bằng tên bạn.
- Trong `ban-toi.md`: thay `TÊN BẠN TÔI` bằng tên bạn của bạn.

## Bước 2 — Tạo repo trên GitHub
Tạo repo tên đúng chuẩn: **`<username>.github.io`**
(ví dụ username là `ple` → repo `ple.github.io`).

## Bước 3 — Đẩy code lên
Mở terminal trong thư mục này (`github-io-site`) rồi chạy:

```bash
git init
git add .
git commit -m "GitHub Pages: 3 file Markdown"
git branch -M main
git remote add origin https://github.com/<username>/<username>.github.io.git
git push -u origin main
```

## Bước 4 — Bật Pages (thường tự bật với repo *.github.io)
Vào **Settings → Pages**, chọn Branch = `main`, folder `/ (root)`, Save.

## Bước 5 — Truy cập
Sau ~1 phút mở: **`https://<username>.github.io`**
Menu sẽ có: Kiến trúc phần mềm (trang chủ), tên tôi, tên bạn tôi.

## (Tuỳ chọn) Chạy thử trên máy
```bash
gem install bundler jekyll
jekyll serve
# mở http://localhost:4000
```

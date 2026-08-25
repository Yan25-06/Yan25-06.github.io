# Hướng dẫn publish lên GitHub Pages (Jekyll)

Site minh hoạ **đủ 3 chữ của JAMstack**. GitHub Pages tự chạy **Jekyll (SSG)** để gen ra HTML.

```
_config.yml       ← cấu hình + menu + github_repo (M)
index.md          ← Kiến trúc phần mềm (trang chủ)   (M)
toi.md            ← Trang tên tôi                    (M)
ban-toi.md        ← Trang tên bạn tôi                (M)
assets/js/jam.js  ← JS chạy ở trình duyệt, gọi GitHub REST API  (J + A)
```

| Chữ | Cài bằng gì | Ở đâu |
|---|---|---|
| **M**arkup | Jekyll build `.md` → HTML tĩnh | 3 file `.md` + `_config.yml` |
| **J**avaScript | `fetch` + `setInterval` chạy trên trình duyệt | `assets/js/jam.js` |
| **A**PIs | GitHub REST API `api.github.com` | gọi trong `assets/js/jam.js` |

## Bước 1 — Khai tên repo
Sửa **một dòng** trong `_config.yml`:

```yaml
github_repo: <username>/<username>.github.io
```

`assets/js/jam.js` đọc giá trị này qua Liquid (`{{ site.github_repo }}`) lúc build — **không hard-code
tên repo trong JavaScript**.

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

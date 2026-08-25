---
layout: page
title: Kiến trúc phần mềm
permalink: /
---

# Kiến trúc phần mềm: JAMstack & Static Site Generation

> Hệ thống phức tạp cỡ nào, cuối cùng để **nhanh nhất** vẫn quay về cái **cơ bản: static**.

## 1. Vì sao quay về static?

Một web server (Nginx / Apache) chỉ cần: nhận **request path** → **tìm file** → **trả về**. Không xử lý gì thêm nên đây là **tốc độ nhanh nhất**.

Facebook phục vụ ~1 tỷ người, nên họ phải tối ưu tới mức này thì mới nhanh được. Trang static còn có thể **cache** lại theo từng **khu vực (region)** — request tới là trả bản cache ngay, càng nhanh hơn.

## 2. Nhưng hệ thống lại là Dynamic

Người dùng vẫn **đăng post mới**, **upload ảnh mới**… Dữ liệu đó được **ghi (write)** vào Database hoặc file. Khi hiển thị thì hệ thống **đọc (read)** ra.

Vậy làm sao vừa dynamic (có data thay đổi) vừa nhanh như static?

## 3. Thêm 1 component: Static Site Generator (SSG)

**SSG = Static Site Generator** — *sinh site tĩnh*, chạy **lúc build**, **không phải** Server-Side
Rendering (SSR) vốn sinh HTML **lúc có request**. Nhiệm vụ của SSG:

1. **Đọc dữ liệu** (ví dụ các file Markdown).
2. **Generate ra file HTML** khớp với UI.
3. Dùng **template có sẵn header/footer**, mình **chỉ viết phần content** thay đổi.

```
[ Data (.md) ] --> [ SSG đọc + gen ] --> [ HTML tĩnh ] --> [ Web server trả về ]
                         |
                   [ template: header + footer ]
```

Khi user request tới trang nào, server chỉ trả **HTML đã gen sẵn** — **không đọc database lúc đó nữa** → cực nhanh.

## 4. Đây chính là JAMstack

**JAM = JavaScript + API + Markup.**

- **M — Markup**: HTML **đã được build sẵn** lúc deploy, nằm im trên đĩa. Đây là phần Jekyll lo.
- **J — JavaScript**: chạy **trên trình duyệt của người dùng**, làm mọi phần **động** sau khi HTML tĩnh đã tải xong. ⚠ Chữ J **không phải** ngôn ngữ dùng để viết ra SSG — Jekyll viết bằng **Ruby** mà vẫn là JAMstack.
- **A — APIs**: mọi việc nặng (đọc dữ liệu, xác thực, thanh toán) do **service bên ngoài** đảm nhận, gọi qua HTTP. Ở bài này là **GitHub REST API**.

Vì HTML là file tĩnh nên nó được **đẩy ra CDN** và **cache theo từng region** — người dùng nhận file
từ điểm gần mình nhất. Đó là chỗ JAMstack ăn tiền về tốc độ.

Áp dụng khi cần **tốc độ cực cao**.

## 5. GitHub Pages = SSG có sẵn (Jekyll)

**GitHub Pages** cung cấp sẵn một SSG chính là **Jekyll** (viết bằng Ruby):

- Jekyll **đọc file `.md`** → **gen ra HTML** ngay trên server của GitHub.
- Truy cập `https://<username>.github.io` → nhận HTML **đã gen sẵn** → **rất nhanh**.

👉 **Chính trang web này** là ví dụ: nó được tạo từ **3 file Markdown** (`index.md`, `toi.md`, `ban-toi.md`), Jekyll tự bọc header/footer/menu và sinh ra HTML tĩnh.

## 6. Chứng minh đủ 3 chữ J–A–M ngay trên trang này

Mọi thứ bạn đọc từ đầu tới đây là **M** — HTML do Jekyll build sẵn. Bảng dưới đây thì **không**:
nó rỗng trong file HTML tải về, và chỉ được điền sau khi **JavaScript (J)** chạy trên trình duyệt
và gọi **GitHub REST API (A)**.

<table>
  <tr><td><strong>Repo (từ API)</strong></td><td id="jam-repo">đang tải…</td></tr>
  <tr><td><strong>Số commit (từ API)</strong></td><td id="jam-commits">đang tải…</td></tr>
  <tr><td><strong>Lần đẩy code gần nhất (từ API)</strong></td><td id="jam-updated">đang tải…</td></tr>
  <tr><td><strong>Độ trễ gọi API</strong></td><td id="jam-latency">đang đo…</td></tr>
  <tr><td><strong>Đồng hồ (JS thuần, không API)</strong></td><td id="jam-clock">--:--:--</td></tr>
</table>

<script src="{{ '/assets/js/jam.js' | relative_url }}"></script>

**Cách tự kiểm chứng:** bấm `Ctrl+U` (View Source) — trong HTML gốc các ô trên chỉ là chữ
*"đang tải…"*. Con số thật chỉ xuất hiện trong tab **Elements** của DevTools, tức là **do JS ghi vào
lúc chạy**, không phải do server sinh ra.

| Chữ | Cài bằng gì trong bài này | File |
|---|---|---|
| **M**arkup | Jekyll (Ruby) build `.md` → HTML tĩnh | `index.md`, `toi.md`, `ban-toi.md`, `_config.yml` |
| **J**avaScript | `fetch` + `setInterval` chạy ở trình duyệt | `assets/js/jam.js` |
| **A**PIs | GitHub REST API `api.github.com` | gọi trong `assets/js/jam.js` |

## Thành viên

- [Trang của tôi](/toi/)
- [Trang của bạn tôi](/ban-toi/)

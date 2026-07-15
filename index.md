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

## 3. Thêm 1 component: Server-Side Generator (SSG)

Nhiệm vụ của SSG:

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

- **SSG viết bằng JavaScript**: có thể call tới **API**, gom **content + template** rồi gen ra HTML. Điểm đặc biệt của JS: một file JS + template có thể **chạy ngay trên trình duyệt**.
- Một ngôn ngữ nổi tiếng khác cho SSG là **Ruby**.

Áp dụng khi cần **tốc độ cực cao**.

## 5. GitHub Pages = SSG có sẵn (Jekyll)

**GitHub Pages** cung cấp sẵn một SSG chính là **Jekyll** (viết bằng Ruby):

- Jekyll **đọc file `.md`** → **gen ra HTML** ngay trên server của GitHub.
- Truy cập `https://<username>.github.io` → nhận HTML **đã gen sẵn** → **rất nhanh**.

👉 **Chính trang web này** là ví dụ: nó được tạo từ **3 file Markdown** (`index.md`, `toi.md`, `ban-toi.md`), Jekyll tự bọc header/footer/menu và sinh ra HTML tĩnh.

## Thành viên

- [Trang của tôi](/toi/)
- [Trang của bạn tôi](/ban-toi/)

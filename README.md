# React App

React + Vite, cấu hình sẵn React Router DOM.

## Chạy dự án

```bash
npm install
npm run dev
```

Các lệnh khác: `npm run build`, `npm run preview`, `npm run lint`.

## Cấu trúc

```
src/
├── components/   # Component dùng chung (Navbar)
├── layouts/      # Layout bọc các trang (MainLayout)
├── pages/        # Home, About, NotFound, ErrorPage
├── router/       # Khai báo route
└── main.jsx
```

## Thêm trang mới

1. Tạo component trong `src/pages/`.
2. Thêm route vào `children` trong `src/router/index.jsx`.
3. Thêm link vào `src/components/Navbar.jsx` nếu cần.

## Deploy

Router dùng `createBrowserRouter`, nên hosting tĩnh cần trả về `index.html` cho mọi đường dẫn.

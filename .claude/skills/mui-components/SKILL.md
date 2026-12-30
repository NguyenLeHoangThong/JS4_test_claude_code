---
name: mui-components
description: Dùng mỗi khi thêm hoặc sửa giao diện frontend trong repo JS4_test_claude_code (trang, layout, component, form, menu, CSS), để tìm component MUI phù hợp trước khi viết code.
---

# Tìm component MUI trước khi sửa frontend

Mọi thay đổi giao diện trong repo này đều phải tra Material UI (MUI) trước. Chỉ tự viết component khi MUI không có cái phù hợp.

Không cần tra khi thay đổi không đụng tới giao diện: sửa chữ, logic, gọi API, cấu hình, khai báo route.

## Quy trình

### 1. Kiểm tra MUI đã cài chưa

Xem `dependencies` trong `package.json`. Nếu chưa có `@mui/material`:

```bash
npm install @mui/material @emotion/react @emotion/styled
```

Chỉ cài `@mui/icons-material` khi cần icon. Không tự nâng cấp major version của MUI đang dùng.

### 2. Tìm component phù hợp

Chia phần cần làm thành từng mảnh giao diện (thanh menu, form, danh sách, thông báo...), rồi tìm component cho từng mảnh. Tra theo thứ tự:

1. **Tài liệu trong package**, đúng với phiên bản đang cài:
   - Danh sách: `node_modules/@mui/material/docs/material-ui/all-components.md`
   - Từng component: `node_modules/@mui/material/docs/material-ui/react-<ten>.md`
2. **Trang web**, khi package không có tài liệu: https://mui.com/material-ui/llms.txt

Phải đọc tài liệu của component định dùng trước khi viết code. Không viết props theo trí nhớ, vì API thay đổi giữa các major version.

Gợi ý điểm bắt đầu:

| Cần làm | Xem trước |
|---|---|
| Thanh menu, điều hướng | App Bar, Tabs, Drawer, Breadcrumbs |
| Bố cục, khoảng cách | Container, Stack, Grid, Box |
| Tiêu đề, đoạn văn | Typography |
| Form | Text Field, Select, Autocomplete, Checkbox, Radio, Switch |
| Danh sách, dữ liệu | List, Table, Card, Pagination |
| Thông báo, trạng thái | Alert, Snackbar, Dialog, Skeleton, Progress |

### 3. Chọn

Ưu tiên theo thứ tự:

1. Dùng thẳng component MUI với props có sẵn.
2. Ghép nhiều component MUI.
3. Tùy biến bằng `sx` (một chỗ) hoặc theme (lặp lại nhiều chỗ).
4. Tự viết, khi ba cách trên không đáp ứng được. Nói rõ đã xem component nào và vì sao không hợp.

### 4. Viết code

- Import từng component: `import Button from '@mui/material/Button'`.
- Repo dùng JavaScript (`.jsx`). Ví dụ trong tài liệu MUI thường là TypeScript, cần bỏ phần type.
- Chuyển trang nội bộ phải qua React Router, không dùng `href` vì sẽ tải lại cả trang:

  ```jsx
  import Button from '@mui/material/Button'
  import { Link as RouterLink } from 'react-router-dom'

  <Button component={RouterLink} to="/about">Giới thiệu</Button>
  ```

- Đặt file đúng chỗ: `src/pages`, `src/layouts`, `src/components`, route trong `src/router/index.jsx`.
- Chỉ đổi sang MUI phần đang sửa. Không viết lại các trang khác nếu người dùng chưa yêu cầu.
- Xóa class trong `src/index.css` khi không còn nơi nào dùng.

### 5. Kiểm tra

```bash
npm run lint
npm run build
```

Mở trang vừa sửa để xem giao diện hiển thị đúng và console không có lỗi.

### 6. Báo lại

Nêu ngắn gọn: component MUI đã dùng kèm link tài liệu (`https://mui.com/material-ui/react-<ten>/`), và phần nào phải tự viết cùng lý do.

# Thiết kế CSDL (Supabase) - Hệ thống Quản lý Thư viện

## ERD (Mermaid)
```mermaid
erDiagram
    USERS {
        uuid id PK
        text email "unique"
        text password_hash
        text full_name
        text phone
        text address
        timestamptz joined_at
        text status "active|disabled"
        timestamptz created_at
        timestamptz updated_at
    }

    ROLES {
        serial id PK
        text code "reader|librarian|admin"
        text name
        timestamptz created_at
    }

    USER_ROLES {
        uuid id PK
        uuid user_id FK
        int4 role_id FK
        timestamptz created_at
    }

    CATEGORIES {
        uuid id PK
        text name "unique"
        timestamptz created_at
        timestamptz updated_at
    }

    BOOKS {
        uuid id PK
        text title
        text author
        int4 published_year
        text isbn
        uuid category_id FK
        text description
        int4 total_copies
        int4 available_copies
        int4 borrowed_copies
        timestamptz created_at
        timestamptz updated_at
    }

    LOANS {
        uuid id PK
        uuid user_id FK "reader"
        uuid book_id FK
        text status "pending|borrowed|overdue|returned|rejected"
        int4 borrow_days
        timestamptz requested_at
        timestamptz confirmed_at
        uuid confirmed_by FK "librarian"
        timestamptz borrowed_at
        timestamptz due_at
        timestamptz returned_at
        text rejection_reason
    }

    RETURN_REQUESTS {
        uuid id PK
        uuid loan_id FK
        text status "pending|completed|cancelled"
        text book_condition "normal|damaged|lost"
        text note
        timestamptz requested_at
        timestamptz processed_at
        uuid processed_by FK "librarian"
    }

    PENALTY_LEVELS {
        serial id PK
        text name
        numeric amount
        text description
        timestamptz created_at
    }

    FINES {
        uuid id PK
        uuid loan_id FK
        uuid user_id FK "reader"
        int4 penalty_level_id FK
        numeric amount
        text status "unpaid|awaiting_confirmation|paid|rejected"
        text reason
        text rejection_reason
        timestamptz created_at
        timestamptz confirmed_at
        uuid confirmed_by FK "librarian"
        timestamptz paid_at
    }

    USERS ||--o{ USER_ROLES : "1-n"
    ROLES ||--o{ USER_ROLES : "1-n"
    CATEGORIES ||--o{ BOOKS : "1-n"
    BOOKS ||--o{ LOANS : "1-n"
    USERS ||--o{ LOANS : "reader"
    USERS ||--o{ LOANS : "librarian (confirmed_by)"
    LOANS ||--o{ RETURN_REQUESTS : "1-n (1 pending)"
    USERS ||--o{ RETURN_REQUESTS : "librarian (processed_by)"
    PENALTY_LEVELS ||--o{ FINES : "1-n"
    LOANS ||--o{ FINES : "1-n"
    USERS ||--o{ FINES : "reader"
    USERS ||--o{ FINES : "librarian (confirmed_by)"
```

## Ghi chú thiết kế
- **Đăng nhập tự triển khai:** Không dùng Supabase Auth provider. Lưu `password_hash` (hash bcrypt) trong bảng `users`. Ứng dụng phải hash mật khẩu trước khi lưu/cập nhật.
- **Quyền:** Bảng `roles` + `user_roles` (nhiều vai trò/1 user). Seed 3 role: `reader`, `librarian`, `admin`.
- **Sách:** Quản lý tổng số bản (`total_copies`), số bản còn (`available_copies`), đang mượn (`borrowed_copies`). Ứng dụng cập nhật các số này khi xác nhận mượn/trả.
- **Mượn sách:** Bảng `loans` trạng thái: `pending` (độc giả tạo), `borrowed` (nhân viên xác nhận), `rejected`, `overdue` (tính từ `due_at`), `returned`.
- **Yêu cầu trả:** `return_requests` bảo đảm mỗi loan chỉ có 1 yêu cầu `pending` (index duy nhất theo trạng thái). Nhân viên xử lý và chọn tình trạng sách `normal|damaged|lost`.
- **Phạt:** `penalty_levels` cấu hình bởi admin. `fines` liên kết loan + user. Trạng thái: `unpaid`, `awaiting_confirmation` (độc giả đã chuyển khoản), `paid`, `rejected` (nhân viên từ chối, có lý do).
- **Ràng buộc & chỉ mục chính:** email unique, isbn unique nullable, tên thể loại unique, partial unique return_request pending, indexes cho tìm kiếm sách (title/author) và lọc theo trạng thái.

## Khuyến nghị lưu ý triển khai ứng dụng
- Hash mật khẩu: `crypt($password, gen_salt('bf'))` khi tạo/cập nhật.
- Khi xác nhận mượn: giảm `available_copies`, tăng `borrowed_copies`.
- Khi xác nhận trả (normal/damaged/lost): tăng/giảm tồn kho phù hợp; tạo fines nếu `damaged` hoặc `lost`; thêm fine trả muộn nếu `returned_at > due_at`.
- Tất cả thao tác thay đổi tồn kho nên nằm trong giao dịch để tránh lệch số lượng.


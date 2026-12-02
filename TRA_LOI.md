# PRE-TEST E1 — REACT NATIVE (E1-A)

- Mã sinh viên: CDCNTT18A13
- Mã lớp: CD-CNTT18A
- Ngày thực hiện: 2026-12-02
- Môi trường: Expo Snack
- Hình thức: Open-book / No-AI; 45 phút; 100 điểm
- Giáo trình tham khảo: https://hoctructuyencntt.github.io/ltdd.html#bai-0
- Cam kết không dùng AI: Chưa xác nhận

## PHẦN 1 — PHÂN TÍCH YÊU CẦU (20 ĐIỂM)

### 1.1. Đầu vào và kết quả hiển thị

- Dữ liệu đầu vào là nội dung người dùng viết vào ô nhập liệu
- Kết quả giao diện cần hiển thị : nút lưu , nút xóa , và vùng hiển thị sau khi lưu nội dung

### 1.2. Các state và vai trò

inputText: Lưu nội dung người dùng đang nhập trong ô nhập liệu.
savedText: Lưu nội dung đã được xác nhận bằng nút Lưu để hiển thị kết quả.

### 1.3. Luồng nhập / Lưu / Xóa

Khi nhập: Giao diện nhận văn bản người dùng nhập.
Khi nhấn Lưu: Người dùng nhập văn bản rồi nhấn lưu sau đó sẽ hiển thị kết quả mà người dùng nhập.
Khi nhấn Xóa: Khi nhấn xóa văn bản của người dùng sẽ mất và cập nhật lại trạng thái ban đầu

### 1.4. Đầu vào không hợp lệ và cách xử lý

Tình huống không hợp lệ: Người dùng nhập nội dung rỗng hoặc chỉ chứa khoảng trắng.
Cách xử lý: Kiểm tra dữ liệu đầu vào có rỗng hay không. Nếu rỗng thì không lưu và giữ nguyên kết quả cũ.

## PHẦN 2 — LẬP TRÌNH (35 ĐIỂM)

- Mã nguồn React Native: xem `App.js` cùng repository
- Link Expo Snack (nếu có): https://snack.expo.dev/@phamhoanghai/baiktra

### Ghi chú triển khai

-Môi trường sử dụng: Expo Snack.
-Đã kiểm tra chức năng nhập, lưu và xóa nội dung.
-Ứng dụng chạy ổn định, chưa có chức năng nào chưa hoàn thành.

## PHẦN 3 — PHÁT HIỆN VÀ SỬA LỖI (25 ĐIỂM)

### 3.1. Dòng / biểu thức lỗi

Dòng có lỗi là: onPress={increase()}

### 3.2. Nguyên nhân và hiện tượng có thể xảy ra

Khi chạy hàm tăng được gọi luôn nên số đếm tự tăng mà không cần bấm nút. Do viết sai cách gọi hàm ở phần onPress

### 3.3. Cách sửa

<Button title="Tăng" onPress={increase} />

## PHẦN 4 — KIỂM THỬ (20 ĐIỂM)

### T1 — Dữ liệu hợp lệ

**Dữ liệu/trạng thái ban đầu:**

Ô nhập nội dung trống

**Hành động:**

chào Hoàng Hải , nhấn nút lưu

**Kết quả mong đợi:**

Kết quả hiển thị , chào Hoàng Hải

**Kết quả quan sát:**

đã kiểm chứng

**Kết luận:** Đạt — đã kiểm chứng

### T2 — Chuỗi rỗng

**Dữ liệu/trạng thái ban đầu:**

Đã lưu nội dung , chào Hoàng Hải

**Hành động:**

Xóa nội dung trong ô đã nhập

**Kết quả mong đợi:**

Kết quả , vẫn giữ nguyên chào Hoàng Hải

**Kết quả quan sát:**

Đã kiểm chứng

**Kết luận:** Đạt — đã kiểm chứng

### T3 — Chỉ có khoảng trắng

**Dữ liệu/trạng thái ban đầu:**

Đã lưu nội dung , chào Hoàng Hải

**Hành động:**

nhấp thêm vài dấu cách

**Kết quả mong đợi:**

kết quả , vẫn giữ nguyên chào Hoàng Hải

**Kết quả quan sát:**

đã kiểm chứng

**Kết luận:** Đạt — đã kiểm chứng

### T4 — Xóa

**Dữ liệu/trạng thái ban đầu:**

Đã lưu nội dung chào Hoàng Hải

**Hành động:**

Nhấn nút xóa

**Kết quả mong đợi:**

ô nhập nội dung trống , hiển thị Chưa lưu nội dung

**Kết quả quan sát:**

đã kiểm chứng

**Kết luận:** Đạt — đã kiểm chứng

## THÔNG TIN NỘP BÀI

- GitHub repository: https://github.com/haiphamhoang69-hash/react-native-pretest
- Commit khi hết giờ: [Chưa trả lời]
- Đã đưa App.js: Có
- Đã đưa TRA_LOI.md: Có
- Đã bổ sung README.md: Có

> Lưu ý: ghi rõ "Chưa kiểm chứng" nếu chưa thực hiện ca kiểm thử thực tế.

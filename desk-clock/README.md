# AVP Desk Clock

Ứng dụng dashboard toàn màn hình cho Samsung Galaxy J7 Pro / Android 8.

## Bảo vệ truy cập
- Dùng Supabase Auth của website Learn Excel With Me.
- Sau khi đăng nhập, ứng dụng đọc `public.profiles.is_admin` theo `auth.uid()`.
- Không có quyền Admin thì dashboard không hiển thị.
- Không lưu mật khẩu trong ứng dụng.

## Các màn hình hiện có
1. Đồng hồ GMT+7, thời tiết và dự báo theo giờ.
2. Website Analytics (đọc bảng analytics_events).
3. Khung thư viện ảnh (đang chờ nối album Storage).
4. Tiện ích bấm giờ, hẹn giờ, ghi chú.
5. Trạng thái thiết bị và toàn màn hình.

## Ghi chú triển khai
Trang được đặt riêng tại `/desk-clock/`, không sửa luồng trang chủ hay Admin hiện tại. Bảng analytics_events phải cho tài khoản Admin quyền SELECT bằng RLS. Không có dữ liệu thì ứng dụng báo lỗi thay vì tạo số liệu giả.

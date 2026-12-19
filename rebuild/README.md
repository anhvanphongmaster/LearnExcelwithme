# LearnExcelwithme — Frontend Rebuild

## Mục tiêu
Xây dựng lại toàn bộ giao diện LearnExcelwithme trên nhánh riêng, đồng thời giữ nguyên Supabase, dữ liệu, authentication, Edge Functions và các luồng nghiệp vụ hiện có cho đến khi từng tích hợp được xác minh.

## Trạng thái
- Nhánh triển khai: `rebuild/frontend-v1`
- Thư mục mới: `rebuild/`
- Giai đoạn hiện tại: dựng App Shell và chuẩn hóa ranh giới Frontend/Backend.
- Bản dựng hiện tại là prototype giao diện; chưa kết nối dữ liệu thật và không thay thế website chính thức.

## Quy tắc bảo toàn
1. Không xóa hoặc ghi đè file cũ trong giai đoạn rebuild.
2. Không chạy SQL migration, thay đổi schema, RLS, Auth hoặc Storage chỉ để phục vụ giao diện.
3. Không sao chép nghiệp vụ cũ sang bản mới khi chưa xác định được API, RPC, bảng và quyền cần thiết.
4. Không hiển thị số liệu giả hoặc trạng thái chức năng giả.
5. Chỉ chuyển một phân hệ sang trạng thái hoàn thành khi đã kiểm thử luồng đọc/ghi và quyền truy cập.
6. Chỉ dọn mã nguồn cũ sau khi phát hành, đối chiếu đường dẫn, xác nhận không còn phụ thuộc và có bản sao lưu có thể phục hồi.

## Cấu trúc file hiện tại
- `index.html`: HTML entry point.
- `app.css`: design tokens, layout, component styles và responsive rules.
- `app.js`: route registry, navigation và render các trang.
- `README.md`: trạng thái, ranh giới kiến trúc và quy tắc phát triển.

## Kiến trúc mục tiêu
- Một App Shell dùng chung cho tất cả khu vực.
- Một Design System thống nhất.
- Module nghiệp vụ tách theo miền: Learning, Practice, Library, Tools, Arena, Account và Admin.
- Một lớp services làm cổng duy nhất tới Supabase.
- Một lớp auth/permissions dùng chung.
- Không để module giao diện tự ý gọi database hoặc tự định nghĩa quyền riêng.

## Điều kiện trước khi tích hợp Backend
Cần lập bảng ánh xạ cho mỗi luồng:
- Route và hành động người dùng.
- Bảng/RPC/Edge Function đang được sử dụng.
- Payload đầu vào và cấu trúc đầu ra.
- Quyền anon/authenticated/admin.
- RLS và hành vi khi chưa đăng nhập.
- Trạng thái loading, empty, error và success.
- Kiểm thử hồi quy với tài khoản và dữ liệu hiện có.

## Ghi chú kiểm kê ban đầu
- Repository main: 430 file, 14 thư mục tại thời điểm kiểm kê.
- Supabase public schema: 62 bảng; tất cả bảng được báo cáo đều bật RLS.
- Supabase Edge Functions: 5 function đang ACTIVE.
- Các con số trên là snapshot kiểm kê, không phải xác nhận mọi bảng hoặc function đều còn được Frontend sử dụng.

## Definition of Done
Một module chỉ được nghiệm thu khi:
- Giao diện desktop/mobile đạt tiêu chuẩn.
- Tất cả hành động hiển thị đều có hành vi thật hoặc được đánh dấu rõ là chưa triển khai.
- Tích hợp đúng API/RPC và không vi phạm RLS.
- Không làm mất hoặc ghi sai dữ liệu.
- Có kiểm thử luồng thành công, lỗi, rỗng, hết phiên và quyền không hợp lệ.
- Có ghi nhận file, commit và kết quả xác minh.

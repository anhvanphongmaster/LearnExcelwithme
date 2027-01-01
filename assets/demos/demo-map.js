/* Central registry mapping Excel lessons, formulas, and shortcuts to real Engine v2 Excel MP4 demo clips. */
(() => {
  "use strict";

  const CLIPS = {
    // Chapter 01 (11 clips)
    c1l01: {
      src: "assets/demos/c1l01.mp4",
      caption: "Thao tác Excel thật: làm quen giao diện, xem Name Box, Formula Bar và đổi tên Sheet."
    },
    c1l02: {
      src: "assets/demos/c1l02.mp4",
      caption: "Thao tác Excel thật: tạo & tách 3 sheet Data, Master, Report trong Workbook."
    },
    c1l03: {
      src: "assets/demos/c1l03.mp4",
      caption: "Thao tác Excel thật: đọc đúng địa chỉ ô (C5) và chọn vùng dữ liệu (A1:C10)."
    },
    c1l04: {
      src: "assets/demos/c1l04.mp4",
      caption: "Thao tác Excel thật: chọn vùng bằng chuột và phân biệt con trỏ chọn / kéo Fill Handle."
    },
    c1l05: {
      src: "assets/demos/c1l05.mp4",
      caption: "Thao tác Excel thật: nhập dữ liệu, sửa nội dung bằng F2, xác nhận Enter và hủy bằng Esc."
    },
    c1l07: {
      src: "assets/demos/c1l07.mp4",
      caption: "Thao tác Excel thật: định dạng số tiền, ngày và tỷ lệ phần trăm chuẩn (Ctrl+Shift+%)."
    },
    c1l08: {
      src: "assets/demos/c1l08.mp4",
      caption: "Thao tác Excel thật: chỉnh độ rộng cột tự động tránh lỗi ###, căn lề rõ ràng."
    },
    c1l09: {
      src: "assets/demos/c1l09.mp4",
      caption: "Thao tác Excel thật: kéo Fill Handle (AutoFill) tạo nhanh STT và dãy dữ liệu."
    },
    c1l10: {
      src: "assets/demos/c1l10.mp4",
      caption: "Thao tác Excel thật: lưu file chuẩn .xlsx (Ctrl+S) và đặt tên rõ ràng dễ tìm."
    },
    c1l11: {
      src: "assets/demos/c1l11.mp4",
      caption: "Thao tác Excel thật: xem Print Preview (Ctrl+P) và chỉnh trang in vừa 1 chiều ngang."
    },
    c1l12: {
      src: "assets/demos/c1l12.mp4",
      caption: "Thao tác Excel thật: hoàn thiện bảng đơn hàng mẫu Chương 1 sạch và sẵn sàng in."
    },

    // Chapter 02 (12 clips)
    c2l01: {
      src: "assets/demos/c2l01.mp4",
      caption: "Thao tác Excel thật: dùng Name Box, Ctrl+↓ và Ctrl+Home để di chuyển nhanh trong bảng."
    },
    c2l02: {
      src: "assets/demos/c2l02.mp4",
      caption: "Thao tác Excel thật: chọn vùng siêu tốc bằng Shift+→, Ctrl+Shift+→ và Ctrl+Shift+↓."
    },
    c2l03: {
      src: "assets/demos/c2l03.mp4",
      caption: "Thao tác Excel thật: Copy (Ctrl+C), Cut (Ctrl+X) và Paste (Ctrl+V) đúng vị trí."
    },
    c2l04: {
      src: "assets/demos/c2l04.mp4",
      caption: "Thao tác Excel thật: Paste Values (Ctrl+Alt+V → V) để giữ nguyên số, bỏ công thức."
    },
    c2l05: {
      src: "assets/demos/c2l05.mp4",
      caption: "Thao tác Excel thật: hoàn tác Ctrl+Z và làm lại Ctrl+Y khi lỡ xóa hoặc sửa nhầm."
    },
    c2l06: {
      src: "assets/demos/c2l06.mp4",
      caption: "Thao tác Excel thật: Tìm & Thay thế hàng loạt bằng Ctrl+H (Replace All)."
    },
    c2l07: {
      src: "assets/demos/c2l07.mp4",
      caption: "Thao tác Excel thật: chèn dòng mới (Ctrl+Shift++) và xóa dòng (Ctrl+-) đúng cách."
    },
    c2l08: {
      src: "assets/demos/c2l08.mp4",
      caption: "Thao tác Excel thật: kéo Fill Handle điền STT, tháng và ngày tăng dần tự động."
    },
    c2l09: {
      src: "assets/demos/c2l09.mp4",
      caption: "Thao tác Excel thật: bật Freeze Panes cố định dòng tiêu đề khi cuộn xuống sâu."
    },
    c2l10: {
      src: "assets/demos/c2l10.mp4",
      caption: "Thao tác Excel thật: bật lọc nhanh (Ctrl+Shift+L) và sắp xếp doanh thu giảm dần."
    },
    c2l11: {
      src: "assets/demos/c2l11.mp4",
      caption: "Thao tác Excel thật: chọn cả bảng (Ctrl+A) và thao tác phím tắt làm việc nhanh."
    },
    c2l12: {
      src: "assets/demos/c2l12.mp4",
      caption: "Thao tác Excel thật: bỏ lọc và tính tổng nhanh bằng Alt+= cho bài tổng hợp Chương 2."
    },

    // Chapter 03 (12 clips)
    c3l01: {
      src: "assets/demos/c3l01.mp4",
      caption: "Thao tác Excel thật: gõ công thức cơ bản =B2*C2 rồi kéo Fill Handle xuống cả cột."
    },
    c3l02: {
      src: "assets/demos/c3l02.mp4",
      caption: "Thao tác Excel thật: so sánh thứ tự phép tính có ngoặc =(A2+B2)*C2 và không ngoặc."
    },
    c3l03: {
      src: "assets/demos/c3l03.mp4",
      caption: "Thao tác Excel thật: tham chiếu tương đối tự đổi dòng khi kéo công thức xuống dưới."
    },
    c3l04: {
      src: "assets/demos/c3l04.mp4",
      caption: "Thao tác Excel thật: nhấn F4 khóa tham chiếu tuyệt đối $F$1 rồi kéo Fill Handle tính VAT."
    },
    c3l05: {
      src: "assets/demos/c3l05.mp4",
      caption: "Thao tác Excel thật: tham chiếu hỗn hợp =$A2*B$1 hoàn thiện nhanh cả bảng tính."
    },
    c3l06: {
      src: "assets/demos/c3l06.mp4",
      caption: "Thao tác Excel thật: điền nhanh công thức bằng Ctrl+D và kiểm tra bằng Ctrl+`."
    },
    c3l07: {
      src: "assets/demos/c3l07.mp4",
      caption: "Thao tác Excel thật: nối chuỗi bằng toán tử & để ghép Họ tên và tạo mã nhân viên."
    },
    c3l08: {
      src: "assets/demos/c3l08.mp4",
      caption: "Thao tác Excel thật: làm tròn số với ROUND, ROUNDUP và ROUNDDOWN."
    },
    c3l09: {
      src: "assets/demos/c3l09.mp4",
      caption: "Thao tác Excel thật: trừ 2 ngày tính số ngày và cộng 7 ngày ra hạn xử lý."
    },
    c3l10: {
      src: "assets/demos/c3l10.mp4",
      caption: "Thao tác Excel thật: dùng hàm IF cơ bản tự phân loại Đạt / Chưa đạt."
    },
    c3l11: {
      src: "assets/demos/c3l11.mp4",
      caption: "Thao tác Excel thật: bọc công thức trong IFERROR để xử lý sạch lỗi #DIV/0!."
    },
    c3l12: {
      src: "assets/demos/c3l12.mp4",
      caption: "Thao tác Excel thật: bài tổng hợp Chương 3 kết hợp VAT cố định và hàm IF phân loại."
    },

    // Chapter 04 (12 clips)
    c4l01: {
      src: "assets/demos/c4l01.mp4",
      caption: "Thao tác Excel thật: gõ =SUM và =AVERAGE tính tổng và trung bình doanh số."
    },
    c4l02: {
      src: "assets/demos/c4l02.mp4",
      caption: "Thao tác Excel thật: tìm giá trị nhỏ nhất (MIN), lớn nhất (MAX) và đếm số (COUNT)."
    },
    c4l03: {
      src: "assets/demos/c4l03.mp4",
      caption: "Thao tác Excel thật: đếm ô đã nhập (COUNTA) và phát hiện ô trống (COUNTBLANK)."
    },
    c4l04: {
      src: "assets/demos/c4l04.mp4",
      caption: "Thao tác Excel thật: dùng hàm IF phân loại Không lỗi / Có lỗi và kéo Fill Handle."
    },
    c4l05: {
      src: "assets/demos/c4l05.mp4",
      caption: "Thao tác Excel thật: kết hợp AND / OR trong IF để kiểm tra nhiều điều kiện cùng lúc."
    },
    c4l06: {
      src: "assets/demos/c4l06.mp4",
      caption: "Thao tác Excel thật: tính tổng doanh thu theo cửa hàng bằng SUMIF."
    },
    c4l07: {
      src: "assets/demos/c4l07.mp4",
      caption: "Thao tác Excel thật: đếm số đơn Đạt / Lỗi tự động bằng COUNTIF."
    },
    c4l08: {
      src: "assets/demos/c4l08.mp4",
      caption: "Thao tác Excel thật: tổng hợp và đếm đa điều kiện với SUMIFS và COUNTIFS."
    },
    c4l09: {
      src: "assets/demos/c4l09.mp4",
      caption: "Thao tác Excel thật: bọc công thức trong IFERROR để thay lỗi #DIV/0! bằng chữ dễ hiểu."
    },
    c4l10: {
      src: "assets/demos/c4l10.mp4",
      caption: "Thao tác Excel thật: tách mã nhân viên bằng LEFT, MID, RIGHT và đếm độ dài LEN."
    },
    c4l11: {
      src: "assets/demos/c4l11.mp4",
      caption: "Thao tác Excel thật: làm sạch chữ thừa với TRIM và chuẩn hóa hoa/thường bằng PROPER, UPPER."
    },
    c4l12: {
      src: "assets/demos/c4l12.mp4",
      caption: "Thao tác Excel thật: tổng hợp Chương 4 kết hợp Thành tiền, IF đánh giá và SUMIF."
    },

    // Chapter 05 (10 clips)
    c5l01: {
      src: "assets/demos/c5l01.mp4",
      caption: "Thao tác Excel thật: làm quen các nhóm lệnh chính trên tab Home, Insert, Formulas, Data."
    },
    c5l02: {
      src: "assets/demos/c5l02.mp4",
      caption: "Thao tác Excel thật: Copy (Ctrl+C), Paste (Ctrl+V) và Paste Values (Ctrl+Alt+V)."
    },
    c5l03: {
      src: "assets/demos/c5l03.mp4",
      caption: "Thao tác Excel thật: in đậm tiêu đề (Ctrl+B), tô nền và kẻ viền bảng rõ ràng."
    },
    c5l04: {
      src: "assets/demos/c5l04.mp4",
      caption: "Thao tác Excel thật: Merge tiêu đề báo cáo, căn trái chữ và căn phải số."
    },
    c5l05: {
      src: "assets/demos/c5l05.mp4",
      caption: "Thao tác Excel thật: định dạng số tiền (#,##0), phần trăm (Ctrl+Shift+%) và ngày dd/mm/yyyy."
    },
    c5l06: {
      src: "assets/demos/c5l06.mp4",
      caption: "Thao tác Excel thật: Conditional Formatting tô đỏ lỗi > 5% và thêm thanh Data Bars KPI."
    },
    c5l07: {
      src: "assets/demos/c5l07.mp4",
      caption: "Thao tác Excel thật: chèn dòng (Ctrl+Shift++), xóa dòng thừa (Ctrl+-) và AutoFit cột."
    },
    c5l08: {
      src: "assets/demos/c5l08.mp4",
      caption: "Thao tác Excel thật: tính tổng nhanh AutoSum (Alt+=) và xóa sạch định dạng bằng Clear All."
    },
    c5l09: {
      src: "assets/demos/c5l09.mp4",
      caption: "Thao tác Excel thật: lọc bỏ dòng trùng lặp nhanh bằng Data → Remove Duplicates."
    },
    c5l10: {
      src: "assets/demos/c5l10.mp4",
      caption: "Thao tác Excel thật: chuẩn hóa toàn bộ bảng báo cáo bằng các công cụ trên Ribbon."
    },

    // Chapter 06 (12 clips)
    c6l01: {
      src: "assets/demos/c6l01.mp4",
      caption: "Thao tác Excel thật: nhấn Ctrl+T chuyển vùng dữ liệu thành Excel Table thông minh."
    },
    c6l02: {
      src: "assets/demos/c6l02.mp4",
      caption: "Thao tác Excel thật: đặt tên Table chuẩn (tblDoanhThu) và bật dòng Total Row."
    },
    c6l03: {
      src: "assets/demos/c6l03.mp4",
      caption: "Thao tác Excel thật: viết Structured Reference =[@SL]*[@[Đơn giá]] tự điền cả cột."
    },
    c6l04: {
      src: "assets/demos/c6l04.mp4",
      caption: "Thao tác Excel thật: sắp xếp giảm dần và lọc dữ liệu theo Khu vực trong Table."
    },
    c6l05: {
      src: "assets/demos/c6l05.mp4",
      caption: "Thao tác Excel thật: tạo danh sách chọn thả xuống (Data Validation List) tránh gõ sai."
    },
    c6l06: {
      src: "assets/demos/c6l06.mp4",
      caption: "Thao tác Excel thật: thiết lập danh sách chọn phụ thuộc theo Nhóm sản phẩm."
    },
    c6l07: {
      src: "assets/demos/c6l07.mp4",
      caption: "Thao tác Excel thật: phát hiện dòng trùng lặp và làm sạch bằng Remove Duplicates."
    },
    c6l08: {
      src: "assets/demos/c6l08.mp4",
      caption: "Thao tác Excel thật: tách chuỗi gộp thành nhiều cột bằng Data → Text to Columns."
    },
    c6l09: {
      src: "assets/demos/c6l09.mp4",
      caption: "Thao tác Excel thật: gõ 1 dòng mẫu rồi nhấn Ctrl+E (Flash Fill) tự tách cả cột."
    },
    c6l10: {
      src: "assets/demos/c6l10.mp4",
      caption: "Thao tác Excel thật: dùng Conditional Formatting tô đỏ lỗi > 5% và thêm Data Bars."
    },
    c6l11: {
      src: "assets/demos/c6l11.mp4",
      caption: "Thao tác Excel thật: mở khóa ô nhập liệu rồi Protect Sheet bảo vệ công thức."
    },
    c6l12: {
      src: "assets/demos/c6l12.mp4",
      caption: "Thao tác Excel thật: kiểm soát dữ liệu đầu vào hoàn chỉnh (bỏ trùng, Table, Dropdown, Total)."
    },

    // Chapter 07 (11 clips)
    c7l01: {
      src: "assets/demos/c7l01.mp4",
      caption: "Thao tác Excel thật: tạo PivotTable từ bảng dữ liệu gốc và đặt ngay cạnh để đối chiếu."
    },
    c7l02: {
      src: "assets/demos/c7l02.mp4",
      caption: "Thao tác Excel thật: sắp xếp đủ 4 vùng Filters (Năm), Rows, Columns và Values."
    },
    c7l03: {
      src: "assets/demos/c7l03.mp4",
      caption: "Thao tác Excel thật: đổi phép tính từ Sum sang Average và định dạng số #,##0."
    },
    c7l04: {
      src: "assets/demos/c7l04.mp4",
      caption: "Thao tác Excel thật: gom nhóm (Group) dữ liệu doanh thu theo từng tháng."
    },
    c7l05: {
      src: "assets/demos/c7l05.mp4",
      caption: "Thao tác Excel thật: lọc Label Filters giữ riêng các thị trường trọng điểm HN & HCM."
    },
    c7l06: {
      src: "assets/demos/c7l06.mp4",
      caption: "Thao tác Excel thật: chèn Slicer Khu vực và bấm lọc tương tác chỉ 1 cú click."
    },
    c7l07: {
      src: "assets/demos/c7l07.mp4",
      caption: "Thao tác Excel thật: tạo PivotChart tự động cập nhật theo PivotTable."
    },
    c7l08: {
      src: "assets/demos/c7l08.mp4",
      caption: "Thao tác Excel thật: nối 1 Slicer (Report Connections) điều khiển đồng thời 2 PivotTable."
    },
    c7l09: {
      src: "assets/demos/c7l09.mp4",
      caption: "Thao tác Excel thật: sửa số nguồn và nhấn Alt+F5 (Refresh) cập nhật PivotTable ngay."
    },
    c7l10: {
      src: "assets/demos/c7l10.mp4",
      caption: "Thao tác Excel thật: thêm cột Tỷ trọng % (% of Column Total) cho báo cáo tổng hợp."
    },
    c7l11: {
      src: "assets/demos/c7l11.mp4",
      caption: "Thao tác Excel thật: báo cáo doanh số 2 chiều theo cửa hàng kèm Slicer lọc nhóm SP."
    },

    // Chapter 08 (10 clips)
    c8l01: {
      src: "assets/demos/c8l01.mp4",
      caption: "Thao tác Excel thật: chọn đúng loại biểu đồ — Cột (so sánh), Đường (xu hướng), Tròn (tỷ trọng)."
    },
    c8l02: {
      src: "assets/demos/c8l02.mp4",
      caption: "Thao tác Excel thật: quét vùng số liệu rồi nhấn Alt+F1 tạo biểu đồ cột so sánh."
    },
    c8l03: {
      src: "assets/demos/c8l03.mp4",
      caption: "Thao tác Excel thật: bật Data Labels, đổi tiêu đề rõ ràng và phối màu nhấn đồng nhất."
    },
    c8l04: {
      src: "assets/demos/c8l04.mp4",
      caption: "Thao tác Excel thật: sắp xếp bảng nguồn giảm dần để biểu đồ tự xếp hạng từ cao xuống thấp."
    },
    c8l05: {
      src: "assets/demos/c8l05.mp4",
      caption: "Thao tác Excel thật: vẽ biểu đồ kết hợp Combo (Cột + Đường trục phụ Secondary Axis)."
    },
    c8l06: {
      src: "assets/demos/c8l06.mp4",
      caption: "Thao tác Excel thật: tắt lưới và tạo 3 thẻ KPI Cards tự cập nhật bằng công thức SUM."
    },
    c8l07: {
      src: "assets/demos/c8l07.mp4",
      caption: "Thao tác Excel thật: thiết kế bố cục Dashboard 3 tầng gọn đẹp (Tiêu đề → KPI → Biểu đồ)."
    },
    c8l08: {
      src: "assets/demos/c8l08.mp4",
      caption: "Thao tác Excel thật: nối PivotTable + PivotChart + Slicer lọc động bằng 1 cú click."
    },
    c8l09: {
      src: "assets/demos/c8l09.mp4",
      caption: "Thao tác Excel thật: kiểm tra tính dễ đọc — đủ đơn vị, nhãn rõ, không rối màu."
    },
    c8l10: {
      src: "assets/demos/c8l10.mp4",
      caption: "Thao tác Excel thật: ráp hoàn chỉnh Dashboard điều hành kinh doanh cuối Chương 8."
    },

    // Chapter 09 (12 clips - Real Power Query Editor)
    c9l01: {
      src: "assets/demos/c9l01.mp4",
      caption: "Power Query thật: chọn Data → From Table/Range mở Power Query Editor và Close & Load về Excel."
    },
    c9l02: {
      src: "assets/demos/c9l02.mp4",
      caption: "Power Query thật: Data → From Text/CSV chọn file UTF-8, kiểm tra preview và mở Editor."
    },
    c9l03: {
      src: "assets/demos/c9l03.mp4",
      caption: "Power Query thật: tham quan 4 vùng giao diện, thanh công thức M và tua lại Applied Steps."
    },
    c9l04: {
      src: "assets/demos/c9l04.mp4",
      caption: "Power Query thật: giữ mã Text, đổi SoLuong sang Whole Number và Replace Errors về 0."
    },
    c9l05: {
      src: "assets/demos/c9l05.mp4",
      caption: "Power Query thật: Remove Top Rows, Use First Row as Headers, Remove Blank Rows và Remove Columns."
    },
    c9l06: {
      src: "assets/demos/c9l06.mp4",
      caption: "Power Query thật: Replace Values (HN → Hà Nội), Split Column by Delimiter và Merge Columns."
    },
    c9l07: {
      src: "assets/demos/c9l07.mp4",
      caption: "Power Query thật: Append Queries as New nối dọc 2 bảng tháng thành Append1 (6 dòng)."
    },
    c9l08: {
      src: "assets/demos/c9l08.mp4",
      caption: "Power Query thật: Merge Queries as New (Left Outer) và Expand cột TenSP, DonGia."
    },
    c9l09: {
      src: "assets/demos/c9l09.mp4",
      caption: "Power Query thật: Group By theo KhuVuc đếm số đơn (Count Rows) thành bảng tổng hợp gọn."
    },
    c9l10: {
      src: "assets/demos/c9l10.mp4",
      caption: "Power Query thật: Unpivot Other Columns xoay bảng ngang 3 tháng thành 9 dòng dọc chuẩn."
    },
    c9l11: {
      src: "assets/demos/c9l11.mp4",
      caption: "Power Query thật: Close & Load ra Query Table và nhấn Refresh All (Alt+F5) cập nhật dòng DH05."
    },
    c9l12: {
      src: "assets/demos/c9l12.mp4",
      caption: "Power Query thật: Get Data → From Folder gộp tự động nhiều file CSV và Refresh All (Alt+F5)."
    },

    // Chapter 10 (11 clips - Data Analysis)
    c10l01: {
      src: "assets/demos/c10l01.mp4",
      caption: "Thao tác Excel thật: khảo sát dữ liệu bằng COUNTA, COUNTBLANK, MIN và MAX."
    },
    c10l02: {
      src: "assets/demos/c10l02.mp4",
      caption: "Thao tác Excel thật: thống kê mô tả với AVERAGE, MEDIAN, STDEV.S và PERCENTILE.INC."
    },
    c10l03: {
      src: "assets/demos/c10l03.mp4",
      caption: "Thao tác Excel thật: phân tích doanh thu theo phân khúc khách hàng kèm tỷ trọng %."
    },
    c10l04: {
      src: "assets/demos/c10l04.mp4",
      caption: "Thao tác Excel thật: so sánh Thực tế vs Mục tiêu bằng % chênh lệch và Data Bars."
    },
    c10l05: {
      src: "assets/demos/c10l05.mp4",
      caption: "Thao tác Excel thật: phân tích xu hướng thời gian (% MoM) kèm biểu đồ Đường."
    },
    c10l06: {
      src: "assets/demos/c10l06.mp4",
      caption: "Thao tác Excel thật: phân tích tỷ trọng cơ cấu bằng =B2/$B$5 và biểu đồ Tròn."
    },
    c10l07: {
      src: "assets/demos/c10l07.mp4",
      caption: "Thao tác Excel thật: phân tích Pareto 80/20 (Cột số lỗi + Đường % lũy kế trục phụ)."
    },
    c10l08: {
      src: "assets/demos/c10l08.mp4",
      caption: "Thao tác Excel thật: tính chênh lệch tuyệt đối (=C2-B2) và % biến động giữa 2 kỳ."
    },
    c10l09: {
      src: "assets/demos/c10l09.mp4",
      caption: "Thao tác Excel thật: phát hiện ngoại lệ bất thường bằng độ lệch chuẩn STDEV.S."
    },
    c10l10: {
      src: "assets/demos/c10l10.mp4",
      caption: "Thao tác Excel thật: trình bày Key Insight ngắn gọn ngay cạnh biểu đồ trực quan."
    },
    c10l11: {
      src: "assets/demos/c10l11.mp4",
      caption: "Thao tác Excel thật: tổng hợp phân tích hiệu quả kinh doanh với KPI Cards động."
    },

    // Chapter 11 (11 clips - Macro & VBA)
    c11l01: {
      src: "assets/demos/c11l01.mp4",
      caption: "Thao tác Excel thật: ghi & chạy Macro an toàn (Alt+F8) tự định dạng bảng và tính tổng."
    },
    c11l02: {
      src: "assets/demos/c11l02.mp4",
      caption: "Thao tác Excel thật: mở VBA Editor (Alt+F11), tạo Module và chạy Sub đầu tiên."
    },
    c11l03: {
      src: "assets/demos/c11l03.mp4",
      caption: "Thao tác Excel thật: khai báo biến Dim (Long, Double) và xuất kết quả ra ô Excel."
    },
    c11l04: {
      src: "assets/demos/c11l04.mp4",
      caption: "Thao tác Excel thật: rẽ nhánh điều kiện If...Then...Else phân loại kết quả tự động."
    },
    c11l05: {
      src: "assets/demos/c11l05.mp4",
      caption: "Thao tác Excel thật: dùng vòng lặp For i = 2 To 5 xử lý hàng loạt từng dòng."
    },
    c11l06: {
      src: "assets/demos/c11l06.mp4",
      caption: "Thao tác Excel thật: tham chiếu đúng cấp Workbook → Worksheet → Range trong VBA."
    },
    c11l07: {
      src: "assets/demos/c11l07.mp4",
      caption: "Thao tác Excel thật: chạy Macro tự định dạng tiêu đề, kẻ viền và số tiền #,##0."
    },
    c11l08: {
      src: "assets/demos/c11l08.mp4",
      caption: "Thao tác Excel thật: tạo nút bấm ▶ CHẠY BÁO CÁO (Assign Macro) dùng 1 click."
    },
    c11l09: {
      src: "assets/demos/c11l09.mp4",
      caption: "Thao tác Excel thật: kiểm soát lỗi an toàn bằng On Error GoTo & MsgBox."
    },
    c11l10: {
      src: "assets/demos/c11l10.mp4",
      caption: "Thao tác Excel thật: lưu file chứa Macro đúng định dạng .xlsm (Ctrl+S)."
    },
    c11l11: {
      src: "assets/demos/c11l11.mp4",
      caption: "Thao tác Excel thật: tự động hóa báo cáo định kỳ — 1 click format, SUM & cảnh báo đỏ."
    },

    // Chapter 12 (10 clips - Complete Reporting Project)
    c12l01: {
      src: "assets/demos/c12l01.mp4",
      caption: "Thao tác Excel thật: xác định bảng KPI mục tiêu, công thức & người phụ trách."
    },
    c12l02: {
      src: "assets/demos/c12l02.mp4",
      caption: "Thao tác Excel thật: kiểm tra chất lượng dữ liệu nguồn (ô trống, tổng dòng, trùng mã)."
    },
    c12l03: {
      src: "assets/demos/c12l03.mp4",
      caption: "Thao tác Excel thật: chuẩn hóa dữ liệu đầu vào bằng PROPER(TRIM(...)) và Ctrl+T."
    },
    c12l04: {
      src: "assets/demos/c12l04.mp4",
      caption: "Thao tác Excel thật: thiết kế cấu trúc 3 lớp rõ ràng (01_Data, 02_Master, 03_Report)."
    },
    c12l05: {
      src: "assets/demos/c12l05.mp4",
      caption: "Thao tác Excel thật: xây bảng tính chỉ tiêu an toàn bằng IFERROR(XLOOKUP(...),0)."
    },
    c12l06: {
      src: "assets/demos/c12l06.mp4",
      caption: "Thao tác Excel thật: tổng hợp bằng PivotTable gắn liền PivotChart trực quan."
    },
    c12l07: {
      src: "assets/demos/c12l07.mp4",
      caption: "Thao tác Excel thật: thiết lập dòng kiểm soát đối soát tự động (KHỚP ✓ / LỆCH !)."
    },
    c12l08: {
      src: "assets/demos/c12l08.mp4",
      caption: "Thao tác Excel thật: chuẩn hóa quy trình cập nhật định kỳ chỉ 1 phím Alt+F5."
    },
    c12l09: {
      src: "assets/demos/c12l09.mp4",
      caption: "Thao tác Excel thật: đóng gói bàn giao (Protect Sheet & Print Preview Ctrl+P)."
    },
    c12l10: {
      src: "assets/demos/c12l10.mp4",
      caption: "Thao tác Excel thật: hoàn tất Dự án báo cáo quản trị doanh nghiệp 12 chương."
    },

    // Flagship Engine v2 clips (8 remade)
    xlookupVlookup: {
      src: "assets/demos/f-xlookup-vlookup.mp4",
      caption: "Thao tác Excel thật: tra cứu mã NV bằng XLOOKUP, IFERROR+VLOOKUP và bắt gọn mã không tồn tại."
    },
    indexMatch: {
      src: "assets/demos/f-index-match.mp4",
      caption: "Thao tác Excel thật: tra cứu ngược sang cột bên trái bằng bộ đôi INDEX + MATCH."
    },
    filterUnique: {
      src: "assets/demos/f-filter-unique.mp4",
      caption: "Thao tác Excel thật: tách danh sách không trùng bằng UNIQUE và lọc động bằng FILTER."
    },
    tableFilter: {
      src: "assets/demos/sc-table-filter.mp4",
      caption: "Thao tác Excel thật: biến bảng thành Excel Table (Ctrl+T) và lọc nhanh theo Khu vực (Ctrl+Shift+L)."
    },
    autosumFill: {
      src: "assets/demos/sc-autosum-fill.mp4",
      caption: "Thao tác Excel thật: sao chép công thức bằng Ctrl+D và tự tính tổng bằng Alt+=."
    },

    // Đợt 4D-1: Remaining Formulas (18 clips)
    fMathBasic: {
      src: "assets/demos/f-math-basic.mp4",
      caption: "Thao tác Excel thật: dùng PRODUCT, ABS, INT và MOD để xử lý phép toán cơ bản."
    },
    fSubtotalAgg: {
      src: "assets/demos/f-subtotal-agg.mp4",
      caption: "Thao tác Excel thật: dùng SUBTOTAL & AGGREGATE bỏ qua dòng ẩn/lỗi khi lọc dữ liệu."
    },
    fIfsLogic: {
      src: "assets/demos/f-ifs-logic.mp4",
      caption: "Thao tác Excel thật: kiểm tra nhiều ngưỡng với IFS, đảo logic NOT và XOR."
    },
    fIsCheck: {
      src: "assets/demos/f-is-check.mp4",
      caption: "Thao tác Excel thật: kiểm tra kiểu dữ liệu từng ô bằng ISBLANK, ISNUMBER, ISTEXT."
    },
    fCondAdv: {
      src: "assets/demos/f-cond-adv.mp4",
      caption: "Thao tác Excel thật: thống kê có điều kiện nâng cao với AVERAGEIF(S), MAXIFS, MINIFS."
    },
    fHlookupChoose: {
      src: "assets/demos/f-hlookup-choose.mp4",
      caption: "Thao tác Excel thật: tra cứu ngang bằng HLOOKUP và chọn nhãn bằng CHOOSE."
    },
    fSortTakeDrop: {
      src: "assets/demos/f-sort-take-drop.mp4",
      caption: "Thao tác Excel thật: sắp xếp động bằng SORTBY và cắt dòng bằng TAKE / DROP."
    },
    fStackChoose: {
      src: "assets/demos/f-stack-choose.mp4",
      caption: "Thao tác Excel thật: ghép mảng VSTACK/HSTACK và chọn cột/dòng bằng CHOOSECOLS/CHOOSEROWS."
    },
    fTextConv: {
      src: "assets/demos/f-text-conv.mp4",
      caption: "Thao tác Excel thật: định dạng số thành chữ (TEXT), ép số (VALUE/NUMBERVALUE) và CLEAN."
    },
    fTextFindSub: {
      src: "assets/demos/f-text-find-sub.mp4",
      caption: "Thao tác Excel thật: dò vị trí (FIND/SEARCH) và thay thế chuỗi (SUBSTITUTE/REPLACE)."
    },
    fTextJoinSplit: {
      src: "assets/demos/f-text-join-split.mp4",
      caption: "Thao tác Excel thật: nối danh sách TEXTJOIN/CONCAT và tách chuỗi TEXTBEFORE/TEXTAFTER/TEXTSPLIT."
    },
    fDateTodayParts: {
      src: "assets/demos/f-date-today-parts.mp4",
      caption: "Thao tác Excel thật: lấy ngày hiện tại (TODAY/NOW), tạo ngày DATE và tách YEAR/MONTH/DAY."
    },
    fDateWorkEomonth: {
      src: "assets/demos/f-date-work-eomonth.mp4",
      caption: "Thao tác Excel thật: tính cuối tháng EOMONTH, cộng tháng EDATE, WORKDAY/NETWORKDAYS, WEEKNUM."
    },
    fDateDiff: {
      src: "assets/demos/f-date-diff.mp4",
      caption: "Thao tác Excel thật: tính số ngày bằng DAYS và chênh lệch tháng/năm tròn bằng DATEDIF."
    },
    fStatsRank: {
      src: "assets/demos/f-stats-rank.mp4",
      caption: "Thao tác Excel thật: xếp hạng RANK.EQ, lớn/nhỏ thứ k (LARGE/SMALL), MODE.SNGL, STDEV.P."
    },
    fSumproductMath: {
      src: "assets/demos/f-sumproduct-math.mp4",
      caption: "Thao tác Excel thật: nhân cộng mảng SUMPRODUCT, POWER, SQRT, QUOTIENT, SIGN, RAND/RANDBETWEEN."
    },
    fSeqLetLambda: {
      src: "assets/demos/f-seq-let-lambda.mp4",
      caption: "Thao tác Excel thật: tạo dãy động SEQUENCE/RANDARRAY, đặt biến LET và hàm tùy chỉnh LAMBDA."
    },
    fMapScanReduce: {
      src: "assets/demos/f-map-scan-reduce.mp4",
      caption: "Thao tác Excel thật: biến đổi mảng động bằng MAP, BYROW, BYCOL, SCAN và REDUCE."
    },

    // Đợt 4D-2: Remaining Shortcuts (8 clips)
    scFindGoto: {
      src: "assets/demos/sc-find-goto.mp4",
      caption: "Thao tác Excel thật: tìm nhanh (Ctrl+F), nhảy tới ô (Ctrl+G) và chèn liên kết (Ctrl+K)."
    },
    scEditEnterDate: {
      src: "assets/demos/sc-edit-enter-date.mp4",
      caption: "Thao tác Excel thật: chèn ngày/giờ (Ctrl+; / Ctrl+Shift+;), xuống dòng Alt+Enter và Ctrl+Enter."
    },
    scFontFormat1: {
      src: "assets/demos/sc-font-format-1.mp4",
      caption: "Thao tác Excel thật: in nghiêng (Ctrl+I), gạch chân (Ctrl+U) và mở Format Cells (Ctrl+1)."
    },
    scRowColHide: {
      src: "assets/demos/sc-row-col-hide.mp4",
      caption: "Thao tác Excel thật: chọn nhanh dòng/cột (Shift/Ctrl+Space) và ẩn/hiện (Ctrl+9/0)."
    },
    scNumfmtPack: {
      src: "assets/demos/sc-numfmt-pack.mp4",
      caption: "Thao tác Excel thật: đổi nhanh định dạng số bằng Ctrl+Shift+ (! / $ / # / ~)."
    },
    scSheetNavWin: {
      src: "assets/demos/sc-sheet-nav-win.mp4",
      caption: "Thao tác Excel thật: chuyển Sheet (Ctrl+PgUp/PgDn), quản lý file (Ctrl+N/O/W) & cửa sổ."
    },
    scCalcF9Fx: {
      src: "assets/demos/sc-calc-f9-fx.mp4",
      caption: "Thao tác Excel thật: mở hộp hàm (Shift+F3), mở rộng thanh công thức và tính lại (F9)."
    },
    scFillRightSelect: {
      src: "assets/demos/sc-fill-right-select.mp4",
      caption: "Thao tác Excel thật: Fill Right (Ctrl+R), chọn bảng (Ctrl+Shift+*), Alt+↓ và tạo biểu đồ F11."
    }
  };

  Object.values(CLIPS).forEach((c) => {
    if (c && c.src && !c.src.includes("?")) c.src += "?v=20270101-nowarn";
  });

  window.AVP_DEMO_CLIPS = {
    lessons: {
      C1L01: CLIPS.c1l01,
      C1L02: CLIPS.c1l02,
      C1L03: CLIPS.c1l03,
      C1L04: CLIPS.c1l04,
      C1L05: CLIPS.c1l05,
      C1L07: CLIPS.c1l07,
      C1L08: CLIPS.c1l08,
      C1L09: CLIPS.c1l09,
      C1L10: CLIPS.c1l10,
      C1L11: CLIPS.c1l11,
      C1L12: CLIPS.c1l12,
      C2L01: CLIPS.c2l01,
      C2L02: CLIPS.c2l02,
      C2L03: CLIPS.c2l03,
      C2L04: CLIPS.c2l04,
      C2L05: CLIPS.c2l05,
      C2L06: CLIPS.c2l06,
      C2L07: CLIPS.c2l07,
      C2L08: CLIPS.c2l08,
      C2L09: CLIPS.c2l09,
      C2L10: CLIPS.c2l10,
      C2L11: CLIPS.c2l11,
      C2L12: CLIPS.c2l12,
      C3L01: CLIPS.c3l01,
      C3L02: CLIPS.c3l02,
      C3L03: CLIPS.c3l03,
      C3L04: CLIPS.c3l04,
      C3L05: CLIPS.c3l05,
      C3L06: CLIPS.c3l06,
      C3L07: CLIPS.c3l07,
      C3L08: CLIPS.c3l08,
      C3L09: CLIPS.c3l09,
      C3L10: CLIPS.c3l10,
      C3L11: CLIPS.c3l11,
      C3L12: CLIPS.c3l12,
      C4L01: CLIPS.c4l01,
      C4L02: CLIPS.c4l02,
      C4L03: CLIPS.c4l03,
      C4L04: CLIPS.c4l04,
      C4L05: CLIPS.c4l05,
      C4L06: CLIPS.c4l06,
      C4L07: CLIPS.c4l07,
      C4L08: CLIPS.c4l08,
      C4L09: CLIPS.c4l09,
      C4L10: CLIPS.c4l10,
      C4L11: CLIPS.c4l11,
      C4L12: CLIPS.c4l12,
      C5L01: CLIPS.c5l01,
      C5L02: CLIPS.c5l02,
      C5L03: CLIPS.c5l03,
      C5L04: CLIPS.c5l04,
      C5L05: CLIPS.c5l05,
      C5L06: CLIPS.c5l06,
      C5L07: CLIPS.c5l07,
      C5L08: CLIPS.c5l08,
      C5L09: CLIPS.c5l09,
      C5L10: CLIPS.c5l10,
      C6L01: CLIPS.c6l01,
      C6L02: CLIPS.c6l02,
      C6L03: CLIPS.c6l03,
      C6L04: CLIPS.c6l04,
      C6L05: CLIPS.c6l05,
      C6L06: CLIPS.c6l06,
      C6L07: CLIPS.c6l07,
      C6L08: CLIPS.c6l08,
      C6L09: CLIPS.c6l09,
      C6L10: CLIPS.c6l10,
      C6L11: CLIPS.c6l11,
      C6L12: CLIPS.c6l12,
      C7L01: CLIPS.c7l01,
      C7L02: CLIPS.c7l02,
      C7L03: CLIPS.c7l03,
      C7L04: CLIPS.c7l04,
      C7L05: CLIPS.c7l05,
      C7L06: CLIPS.c7l06,
      C7L07: CLIPS.c7l07,
      C7L08: CLIPS.c7l08,
      C7L09: CLIPS.c7l09,
      C7L10: CLIPS.c7l10,
      C7L11: CLIPS.c7l11,
      C8L01: CLIPS.c8l01,
      C8L02: CLIPS.c8l02,
      C8L03: CLIPS.c8l03,
      C8L04: CLIPS.c8l04,
      C8L05: CLIPS.c8l05,
      C8L06: CLIPS.c8l06,
      C8L07: CLIPS.c8l07,
      C8L08: CLIPS.c8l08,
      C8L09: CLIPS.c8l09,
      C8L10: CLIPS.c8l10,
      C9L01: CLIPS.c9l01,
      C9L02: CLIPS.c9l02,
      C9L03: CLIPS.c9l03,
      C9L04: CLIPS.c9l04,
      C9L05: CLIPS.c9l05,
      C9L06: CLIPS.c9l06,
      C9L07: CLIPS.c9l07,
      C9L08: CLIPS.c9l08,
      C9L09: CLIPS.c9l09,
      C9L10: CLIPS.c9l10,
      C9L11: CLIPS.c9l11,
      C9L12: CLIPS.c9l12,
      C10L01: CLIPS.c10l01,
      C10L02: CLIPS.c10l02,
      C10L03: CLIPS.c10l03,
      C10L04: CLIPS.c10l04,
      C10L05: CLIPS.c10l05,
      C10L06: CLIPS.c10l06,
      C10L07: CLIPS.c10l07,
      C10L08: CLIPS.c10l08,
      C10L09: CLIPS.c10l09,
      C10L10: CLIPS.c10l10,
      C10L11: CLIPS.c10l11,
      C11L01: CLIPS.c11l01,
      C11L02: CLIPS.c11l02,
      C11L03: CLIPS.c11l03,
      C11L04: CLIPS.c11l04,
      C11L05: CLIPS.c11l05,
      C11L06: CLIPS.c11l06,
      C11L07: CLIPS.c11l07,
      C11L08: CLIPS.c11l08,
      C11L09: CLIPS.c11l09,
      C11L10: CLIPS.c11l10,
      C11L11: CLIPS.c11l11,
      C12L01: CLIPS.c12l01,
      C12L02: CLIPS.c12l02,
      C12L03: CLIPS.c12l03,
      C12L04: CLIPS.c12l04,
      C12L05: CLIPS.c12l05,
      C12L06: CLIPS.c12l06,
      C12L07: CLIPS.c12l07,
      C12L08: CLIPS.c12l08,
      C12L09: CLIPS.c12l09,
      C12L10: CLIPS.c12l10
    },
    formulas: {
      SUM: CLIPS.c4l01,
      AVERAGE: CLIPS.c4l01,
      MIN: CLIPS.c4l02,
      MAX: CLIPS.c4l02,
      COUNT: CLIPS.c4l02,
      COUNTA: CLIPS.c4l03,
      COUNTBLANK: CLIPS.c4l03,
      IF: CLIPS.c4l04,
      AND: CLIPS.c4l05,
      OR: CLIPS.c4l05,
      ROUND: CLIPS.c3l08,
      ROUNDUP: CLIPS.c3l08,
      ROUNDDOWN: CLIPS.c3l08,
      SUMIF: CLIPS.c4l06,
      COUNTIF: CLIPS.c4l07,
      SUMIFS: CLIPS.c4l08,
      COUNTIFS: CLIPS.c4l08,
      XLOOKUP: CLIPS.xlookupVlookup,
      VLOOKUP: CLIPS.xlookupVlookup,
      IFERROR: CLIPS.c4l09,
      IFNA: CLIPS.c4l09,
      INDEX: CLIPS.indexMatch,
      MATCH: CLIPS.indexMatch,
      XMATCH: CLIPS.indexMatch,
      FILTER: CLIPS.filterUnique,
      UNIQUE: CLIPS.filterUnique,
      SORT: CLIPS.filterUnique,
      TRIM: CLIPS.c4l11,
      UPPER: CLIPS.c4l11,
      LOWER: CLIPS.c4l11,
      PROPER: CLIPS.c4l11,
      LEFT: CLIPS.c4l10,
      MID: CLIPS.c4l10,
      RIGHT: CLIPS.c4l10,
      LEN: CLIPS.c4l10,
      MEDIAN: CLIPS.c10l02,
      "STDEV.S": CLIPS.c10l02,
      "PERCENTILE.INC": CLIPS.c10l02,
      PRODUCT: CLIPS.fMathBasic,
      ABS: CLIPS.fMathBasic,
      INT: CLIPS.fMathBasic,
      MOD: CLIPS.fMathBasic,
      SUBTOTAL: CLIPS.fSubtotalAgg,
      AGGREGATE: CLIPS.fSubtotalAgg,
      IFS: CLIPS.fIfsLogic,
      NOT: CLIPS.fIfsLogic,
      XOR: CLIPS.fIfsLogic,
      ISBLANK: CLIPS.fIsCheck,
      ISNUMBER: CLIPS.fIsCheck,
      ISTEXT: CLIPS.fIsCheck,
      AVERAGEIF: CLIPS.fCondAdv,
      AVERAGEIFS: CLIPS.fCondAdv,
      MAXIFS: CLIPS.fCondAdv,
      MINIFS: CLIPS.fCondAdv,
      HLOOKUP: CLIPS.fHlookupChoose,
      CHOOSE: CLIPS.fHlookupChoose,
      SORTBY: CLIPS.fSortTakeDrop,
      TAKE: CLIPS.fSortTakeDrop,
      DROP: CLIPS.fSortTakeDrop,
      VSTACK: CLIPS.fStackChoose,
      HSTACK: CLIPS.fStackChoose,
      CHOOSECOLS: CLIPS.fStackChoose,
      CHOOSEROWS: CLIPS.fStackChoose,
      TEXT: CLIPS.fTextConv,
      VALUE: CLIPS.fTextConv,
      NUMBERVALUE: CLIPS.fTextConv,
      CLEAN: CLIPS.fTextConv,
      FIND: CLIPS.fTextFindSub,
      SEARCH: CLIPS.fTextFindSub,
      SUBSTITUTE: CLIPS.fTextFindSub,
      REPLACE: CLIPS.fTextFindSub,
      TEXTJOIN: CLIPS.fTextJoinSplit,
      CONCAT: CLIPS.fTextJoinSplit,
      TEXTSPLIT: CLIPS.fTextJoinSplit,
      TEXTBEFORE: CLIPS.fTextJoinSplit,
      TEXTAFTER: CLIPS.fTextJoinSplit,
      TODAY: CLIPS.fDateTodayParts,
      NOW: CLIPS.fDateTodayParts,
      DATE: CLIPS.fDateTodayParts,
      DATEVALUE: CLIPS.fDateTodayParts,
      YEAR: CLIPS.fDateTodayParts,
      MONTH: CLIPS.fDateTodayParts,
      DAY: CLIPS.fDateTodayParts,
      EOMONTH: CLIPS.fDateWorkEomonth,
      EDATE: CLIPS.fDateWorkEomonth,
      NETWORKDAYS: CLIPS.fDateWorkEomonth,
      WORKDAY: CLIPS.fDateWorkEomonth,
      WEEKDAY: CLIPS.fDateWorkEomonth,
      WEEKNUM: CLIPS.fDateWorkEomonth,
      DAYS: CLIPS.fDateDiff,
      DATEDIF: CLIPS.fDateDiff,
      LARGE: CLIPS.fStatsRank,
      SMALL: CLIPS.fStatsRank,
      "MODE.SNGL": CLIPS.fStatsRank,
      "RANK.EQ": CLIPS.fStatsRank,
      "STDEV.P": CLIPS.fStatsRank,
      SUMPRODUCT: CLIPS.fSumproductMath,
      QUOTIENT: CLIPS.fSumproductMath,
      POWER: CLIPS.fSumproductMath,
      SQRT: CLIPS.fSumproductMath,
      SIGN: CLIPS.fSumproductMath,
      RAND: CLIPS.fSumproductMath,
      RANDBETWEEN: CLIPS.fSumproductMath,
      SEQUENCE: CLIPS.fSeqLetLambda,
      RANDARRAY: CLIPS.fSeqLetLambda,
      LET: CLIPS.fSeqLetLambda,
      LAMBDA: CLIPS.fSeqLetLambda,
      MAP: CLIPS.fMapScanReduce,
      BYROW: CLIPS.fMapScanReduce,
      BYCOL: CLIPS.fMapScanReduce,
      REDUCE: CLIPS.fMapScanReduce,
      SCAN: CLIPS.fMapScanReduce,
      "IF + AND": CLIPS.c4l05,
      "IF + OR": CLIPS.c4l05,
      "IF + COUNTIFS": CLIPS.c4l08,
      "IF + SUMIFS": CLIPS.c4l08,
      "IFERROR + XLOOKUP": CLIPS.xlookupVlookup,
      "INDEX + MATCH + IFERROR": CLIPS.indexMatch,
      "IF + LEFT": CLIPS.c4l10,
      "IF + SEARCH": CLIPS.fTextFindSub,
      "ROUND + SUMIFS": CLIPS.c3l08,
      "LET + IF": CLIPS.fSeqLetLambda,
      "FILTER + SORT": CLIPS.filterUnique,
      "IF + XLOOKUP": CLIPS.xlookupVlookup
    },
    shortcuts: {
      "Ctrl+T": CLIPS.tableFilter,
      "Ctrl+Shift+L": CLIPS.c2l10,
      "Ctrl+Home": CLIPS.c2l01,
      "Ctrl+End": CLIPS.c2l01,
      "Ctrl+Arrow": CLIPS.c2l01,
      "Shift+Arrow": CLIPS.c2l02,
      "Ctrl+Shift+Arrow": CLIPS.c2l02,
      "Ctrl+C": CLIPS.c2l03,
      "Ctrl+X": CLIPS.c2l03,
      "Ctrl+V": CLIPS.c2l03,
      "Ctrl+Z": CLIPS.c2l05,
      "Ctrl+Y": CLIPS.c2l05,
      "Ctrl+H": CLIPS.c2l06,
      "Ctrl+A": CLIPS.c2l11,
      "Ctrl+Shift++": CLIPS.c2l07,
      "Ctrl+-": CLIPS.c2l07,
      "Alt+=": CLIPS.autosumFill,
      "Ctrl+D": CLIPS.autosumFill,
      "F2": CLIPS.c1l05,
      "F4": CLIPS.c3l04,
      "Ctrl+S": CLIPS.c1l10,
      "Ctrl+P": CLIPS.c1l11,
      "Ctrl+`": CLIPS.c3l06,
      "Ctrl+B": CLIPS.c5l03,
      "Ctrl+E": CLIPS.c6l09,
      "Alt+F5": CLIPS.c7l09,
      "Alt+F1": CLIPS.c8l02,
      "Alt+F8": CLIPS.c11l01,
      "Alt+F11": CLIPS.c11l02,
      "Shift+F11": CLIPS.c12l04,
      "Ctrl+Shift+%": CLIPS.c1l07,
      "Ctrl+F": CLIPS.scFindGoto,
      "Ctrl+G": CLIPS.scFindGoto,
      "Ctrl+K": CLIPS.scFindGoto,
      "Alt+Enter": CLIPS.scEditEnterDate,
      "Ctrl+;": CLIPS.scEditEnterDate,
      "Ctrl+Shift+;": CLIPS.scEditEnterDate,
      "Ctrl+Enter": CLIPS.scEditEnterDate,
      "Delete": CLIPS.scEditEnterDate,
      "Ctrl+I": CLIPS.scFontFormat1,
      "Ctrl+U": CLIPS.scFontFormat1,
      "Ctrl+1": CLIPS.scFontFormat1,
      "Shift+Space": CLIPS.scRowColHide,
      "Ctrl+Space": CLIPS.scRowColHide,
      "Ctrl+9": CLIPS.scRowColHide,
      "Ctrl+0": CLIPS.scRowColHide,
      "Ctrl+Shift+9": CLIPS.scRowColHide,
      "Ctrl+Shift+0": CLIPS.scRowColHide,
      "Ctrl+Shift+$": CLIPS.scNumfmtPack,
      "Ctrl+Shift+#": CLIPS.scNumfmtPack,
      "Ctrl+Shift+!": CLIPS.scNumfmtPack,
      "Ctrl+Shift+~": CLIPS.scNumfmtPack,
      "Ctrl+PageUp": CLIPS.scSheetNavWin,
      "Ctrl+PageDown": CLIPS.scSheetNavWin,
      "Ctrl+N": CLIPS.scSheetNavWin,
      "Ctrl+O": CLIPS.scSheetNavWin,
      "Ctrl+W": CLIPS.scSheetNavWin,
      "Ctrl+Tab": CLIPS.scSheetNavWin,
      "Ctrl+F6": CLIPS.scSheetNavWin,
      "Shift+F3": CLIPS.scCalcF9Fx,
      "F9": CLIPS.scCalcF9Fx,
      "Shift+F9": CLIPS.scCalcF9Fx,
      "Ctrl+Alt+F9": CLIPS.scCalcF9Fx,
      "Ctrl+Shift+U": CLIPS.scCalcF9Fx,
      "Ctrl+R": CLIPS.scFillRightSelect,
      "Ctrl+Shift+End": CLIPS.scFillRightSelect,
      "Ctrl+Shift+*": CLIPS.scFillRightSelect,
      "Ctrl+Shift+O": CLIPS.scFillRightSelect,
      "Alt+Down": CLIPS.scFillRightSelect,
      "F11": CLIPS.scFillRightSelect
    }
  };
})();

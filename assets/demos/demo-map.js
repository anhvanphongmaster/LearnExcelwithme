/* Central registry mapping Excel lessons, formulas, and shortcuts to real Excel MP4 demo clips. */
(() => {
  "use strict";

  const CLIPS = {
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
    autofill: {
      src: "assets/demos/c1-autofill.mp4",
      caption: "Excel thật: kéo AutoFill tạo nhanh STT (1, 2 → 10), ngày làm việc và thứ trong tuần."
    },
    percent: {
      src: "assets/demos/c1-percent-format.mp4",
      caption: "Excel thật: gõ sai 8.5 (thành 850%) vs gõ đúng 0.085 (thành 8.5%) rồi tính tỷ trọng."
    },
    absRef: {
      src: "assets/demos/c3-abs-ref.mp4",
      caption: "Excel thật: thiếu dấu $ khi kéo công thức VAT làm sai dòng dưới vs khóa $E$1 bằng phím F4."
    },
    sumIf: {
      src: "assets/demos/c4-sum-if.mp4",
      caption: "Excel thật: tính tổng SUM, trung bình AVERAGE và phân loại Đạt / Chưa đạt bằng IF."
    },
    sumifCountif: {
      src: "assets/demos/f-sumif-countif.mp4",
      caption: "Excel thật: tổng hợp & đếm có điều kiện với SUMIF, COUNTIF, SUMIFS và COUNTIFS."
    },
    xlookupVlookup: {
      src: "assets/demos/f-xlookup-vlookup.mp4",
      caption: "Excel thật: tra cứu mã nhân viên bằng XLOOKUP, VLOOKUP và bắt lỗi bằng IFERROR."
    },
    indexMatch: {
      src: "assets/demos/f-index-match.mp4",
      caption: "Excel thật: tra cứu ngược sang cột bên trái bằng bộ đôi INDEX + MATCH."
    },
    filterUnique: {
      src: "assets/demos/f-filter-unique.mp4",
      caption: "Excel thật: tách danh sách duy nhất bằng UNIQUE và lọc động theo điều kiện bằng FILTER."
    },
    textClean: {
      src: "assets/demos/f-text-clean.mp4",
      caption: "Excel thật: làm sạch & tách chuỗi bằng TRIM, UPPER, LEFT, MID, RIGHT và LEN."
    },
    tableFilter: {
      src: "assets/demos/sc-table-filter.mp4",
      caption: "Excel thật: biến vùng dữ liệu thành Table (Ctrl+T) và lọc nhanh theo khu vực (Ctrl+Shift+L)."
    },
    autosumFill: {
      src: "assets/demos/sc-autosum-fill.mp4",
      caption: "Excel thật: điền công thức hàng loạt bằng Ctrl+D và tính tổng tự động bằng Alt+=."
    },
    showFormulas: {
      src: "assets/demos/sc-show-formulas.mp4",
      caption: "Excel thật: nhấn Ctrl+` để hiện/ẩn toàn bộ công thức đang nằm dưới ô."
    },
    condFormat: {
      src: "assets/demos/c5-cond-format.mp4",
      caption: "Excel thật: Conditional Formatting tự tô đỏ tỷ lệ lỗi > 5% và thêm thanh Data Bars."
    },
    chart: {
      src: "assets/demos/c8-chart.mp4",
      caption: "Excel thật: tạo biểu đồ cột so sánh Doanh thu vs Mục tiêu (Alt+F1) kèm nhãn số liệu."
    },
    pivotTable: {
      src: "assets/demos/c7-pivottable.mp4",
      caption: "Excel thật: tạo PivotTable tổng hợp doanh thu theo Khu vực và Sản phẩm trong vài giây."
    }
  };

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
      C4L01: CLIPS.sumIf,
      C4L04: CLIPS.sumIf,
      C4L06: CLIPS.sumifCountif,
      C4L07: CLIPS.sumifCountif,
      C4L08: CLIPS.sumifCountif,
      C4L09: CLIPS.xlookupVlookup,
      C4L10: CLIPS.textClean,
      C4L11: CLIPS.textClean,
      C5L06: CLIPS.condFormat,
      C5L08: CLIPS.autosumFill,
      C6L01: CLIPS.tableFilter,
      C6L04: CLIPS.tableFilter,
      C6L10: CLIPS.condFormat,
      C7L01: CLIPS.pivotTable,
      C7L02: CLIPS.pivotTable,
      C7L03: CLIPS.pivotTable,
      C7L10: CLIPS.pivotTable,
      C8L01: CLIPS.chart,
      C8L02: CLIPS.chart,
      C8L03: CLIPS.chart
    },
    formulas: {
      SUM: CLIPS.sumIf,
      AVERAGE: CLIPS.sumIf,
      IF: CLIPS.c3l10,
      ROUND: CLIPS.c3l08,
      ROUNDUP: CLIPS.c3l08,
      ROUNDDOWN: CLIPS.c3l08,
      SUMIF: CLIPS.sumifCountif,
      COUNTIF: CLIPS.sumifCountif,
      SUMIFS: CLIPS.sumifCountif,
      COUNTIFS: CLIPS.sumifCountif,
      XLOOKUP: CLIPS.xlookupVlookup,
      VLOOKUP: CLIPS.xlookupVlookup,
      IFERROR: CLIPS.c3l11,
      IFNA: CLIPS.xlookupVlookup,
      INDEX: CLIPS.indexMatch,
      MATCH: CLIPS.indexMatch,
      XMATCH: CLIPS.indexMatch,
      FILTER: CLIPS.filterUnique,
      UNIQUE: CLIPS.filterUnique,
      SORT: CLIPS.filterUnique,
      TRIM: CLIPS.textClean,
      UPPER: CLIPS.textClean,
      LOWER: CLIPS.textClean,
      LEFT: CLIPS.textClean,
      MID: CLIPS.textClean,
      RIGHT: CLIPS.textClean,
      LEN: CLIPS.textClean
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
      "Alt+=": CLIPS.c2l12,
      "Ctrl+D": CLIPS.c3l06,
      "F2": CLIPS.c1l05,
      "F4": CLIPS.c3l04,
      "Ctrl+S": CLIPS.c1l10,
      "Ctrl+P": CLIPS.c1l11,
      "Ctrl+`": CLIPS.c3l06,
      "Alt+F1": CLIPS.chart,
      "Ctrl+Shift+%": CLIPS.c1l07
    }
  };
})();

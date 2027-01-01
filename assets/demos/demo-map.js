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
    c3l04: {
      src: "assets/demos/c3l04.mp4",
      caption: "Thao tác Excel thật: nhấn F4 khóa tham chiếu tuyệt đối $E$1 rồi kéo Fill Handle tính VAT."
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
      C2L08: CLIPS.autosumFill,
      C2L10: CLIPS.tableFilter,
      C3L04: CLIPS.c3l04,
      C3L06: CLIPS.showFormulas,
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
      IF: CLIPS.sumIf,
      SUMIF: CLIPS.sumifCountif,
      COUNTIF: CLIPS.sumifCountif,
      SUMIFS: CLIPS.sumifCountif,
      COUNTIFS: CLIPS.sumifCountif,
      XLOOKUP: CLIPS.xlookupVlookup,
      VLOOKUP: CLIPS.xlookupVlookup,
      IFERROR: CLIPS.xlookupVlookup,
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
      "Ctrl+Shift+L": CLIPS.tableFilter,
      "Alt+=": CLIPS.autosumFill,
      "Ctrl+D": CLIPS.autosumFill,
      "F2": CLIPS.c1l05,
      "F4": CLIPS.c3l04,
      "Ctrl+S": CLIPS.c1l10,
      "Ctrl+P": CLIPS.c1l11,
      "Ctrl+`": CLIPS.showFormulas,
      "Alt+F1": CLIPS.chart,
      "Ctrl+Shift+%": CLIPS.c1l07
    }
  };
})();

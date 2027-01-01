/* Central registry mapping Excel lessons, formulas, and shortcuts to real Excel MP4 demo clips. */
(() => {
  "use strict";

  const CLIPS = {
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
      C1L07: CLIPS.percent,
      C1L09: CLIPS.autofill,
      C2L08: CLIPS.autosumFill,
      C2L10: CLIPS.tableFilter,
      C3L04: CLIPS.absRef,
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
      "F4": CLIPS.absRef,
      "Ctrl+`": CLIPS.showFormulas,
      "Alt+F1": CLIPS.chart,
      "Ctrl+Shift+%": CLIPS.percent
    }
  };
})();

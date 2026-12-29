/* Additive beginner-friendly enrichment for Chapters 01–04 (matches Ch.05–12 schema). */
(() => {
  "use strict";
  const list = window.AVP_LESSON_PROCEDURES_V2;
  if (!Array.isArray(list)) return;

  const extra = {
    C1L01: {
      diagram: "assets/excel-ui-diagram.svg",
      diagramCaption: "Sơ đồ 7 vùng chính của Excel bạn cần nhớ ngay từ buổi đầu tiên.",
      concept: "Giao diện Excel gồm 7 vùng cốt lõi: thanh tiêu đề, Ribbon (chứa nút lệnh), Name Box (địa chỉ ô), Formula Bar (công thức thật), lưới ô, Sheet Tabs (các trang tính) và Status Bar (tính nhanh tổng/đếm khi quét vùng).",
      example: "Khi bấm ô B3 có kết quả 1.200.000, Name Box hiện B3 nhưng Formula Bar có thể hiện =SUM(B2:B2). Luôn nhìn Formula Bar để biết đó là số gõ tay hay công thức.",
      selfCheck: "Muốn biết một ô đang chứa số gõ tay hay công thức tính toán, bạn nhìn vào đâu?",
      answer: "Nhìn vào Formula Bar (thanh công thức) ngay phía trên lưới ô.",
      passCriteria: "Tự chỉ đúng 7 vùng trên màn hình Excel thật và đổi tên được 1 Sheet."
    },
    C1L02: {
      concept: "Workbook là cả tệp .xlsx; Worksheet (Sheet) là từng trang tính bên trong. Nên tách dữ liệu gốc (Data), danh mục (Master) và báo cáo (Report) để không ghi đè mất số liệu.",
      example: "File Don_hang_2026.xlsx có 3 sheet: Data (ghi từng đơn), Master (bảng giá/sản phẩm), Report (bảng tổng hợp doanh thu).",
      selfCheck: "Có nên nhập liệu gốc và làm bảng báo cáo chung một chỗ lộn xộn không?",
      answer: "Không. Tách riêng Data, Master và Report giúp dễ kiểm tra, sửa lỗi và cập nhật hàng tháng.",
      passCriteria: "Tạo file có 3 sheet đúng tên Data, Master, Report và lưu đúng thư mục."
    },
    C1L03: {
      concept: "Mỗi ô có một địa chỉ duy nhất = Tên cột + Số dòng (ví dụ C5). Một vùng gồm nhiều ô liền nhau viết bằng dấu hai chấm (ví dụ A1:C10).",
      example: "Cột A là Tên sản phẩm, dòng 2 là Áo polo → ô A2. Quét từ A1 đến C10 được vùng A1:C10 (30 ô).",
      selfCheck: "Địa chỉ B2:D4 gồm bao nhiêu dòng và bao nhiêu cột?",
      answer: "Gồm 3 dòng (2, 3, 4) và 3 cột (B, C, D) — tổng 9 ô.",
      passCriteria: "Đọc đúng địa chỉ ô/vùng khi nhìn vào Name Box."
    },
    C1L04: {
      concept: "Chuột có 3 hình dạng khác nhau: dấu cộng trắng (chọn vùng), mũi tên 4 hướng (di chuyển), và dấu cộng đen góc dưới phải ô (Fill Handle để kéo sao chép).",
      example: "Bấm vào ô A1 rồi giữ chuột kéo đến D5 để chọn vùng A1:D5 trước khi kẻ viền hoặc tô màu.",
      selfCheck: "Nhầm dấu cộng trắng với dấu cộng đen khi kéo chuột sẽ gây ra lỗi gì?",
      answer: "Sẽ vô tình sao chép/ghi đè dữ liệu thay vì chỉ chọn vùng.",
      passCriteria: "Chọn đúng vùng và phân biệt rõ 3 con trỏ chuột."
    },
    C1L05: {
      concept: "Nhập dữ liệu xong nhấn Enter để xác nhận. Nhấn F2 (hoặc nhấp đúp) để sửa nội dung bên trong ô mà không xóa mất nội dung cũ. Delete chỉ xóa giá trị, giữ nguyên định dạng.",
      example: "Ô B2 đang ghi 'Hà Nộ'. Nhấn F2, gõ thêm chữ 'i', nhấn Enter thành 'Hà Nội'.",
      selfCheck: "Khi đang gõ sai giữa chừng và muốn hủy về giá trị cũ của ô, nhấn phím nào?",
      answer: "Nhấn phím Esc.",
      passCriteria: "Nhập, sửa bằng F2, hủy bằng Esc và xóa bằng Delete thành thạo."
    },
    C1L07: {
      demoVideo: "assets/demos/c1-percent-format.mp4",
      demoCaption: "Minh họa Excel thật: so sánh gõ sai 8.5 (thành 850%) và gõ đúng 0.085 (thành 8.5%), rồi tính tỷ trọng.",
      concept: "Định dạng hiển thị (Number Format) chỉ đổi cách nhìn, KHÔNG đổi giá trị thật. Quan trọng nhất: gõ phần trăm thì gõ 8.5% (hoặc 0.085 rồi bấm %).",
      example: "Gõ 8.5 rồi bấm % sẽ biến thành 850% (sai gấp 100 lần). Hãy gõ 0.085 rồi bấm nút % để thành 8,5%.",
      selfCheck: "Gõ số 5 rồi bấm nút % trong Excel sẽ hiện bao nhiêu?",
      answer: "500% — vì Excel hiểu 1 = 100%.",
      passCriteria: "Định dạng đúng số tiền, ngày tháng và tỷ lệ % không bị sai giá trị."
    },
    C1L08: {
      concept: "Bảng rõ ràng giúp người đọc hiểu trong 5 giây: tiêu đề đậm, số căn phải, chữ căn trái, độ rộng cột vừa đủ (không hiện ###) và hạn chế Merge Cells trong vùng dữ liệu.",
      example: "Nhấp đúp vào ranh giới giữa cột B và C để tự căn vừa độ rộng chữ, hết lỗi ###.",
      selfCheck: "Vì sao ô chứa số đôi khi hiện dấu ###?",
      answer: "Do cột quá hẹp không hiển thị hết chữ số (không phải lỗi công thức). Kéo rộng cột là hết.",
      passCriteria: "Bảng không bị cắt chữ, không lỗi ###, số/chữ căn lề nhất quán."
    },
    C1L09: {
      demoVideo: "assets/demos/c1-autofill.mp4",
      demoCaption: "Minh họa Excel thật: kéo AutoFill tạo nhanh STT (1, 2 → 10), ngày làm việc và thứ trong tuần.",
      concept: "AutoFill (Fill Handle) tự nhận diện quy luật khi bạn kéo góc dưới phải ô: ngày tăng từng ngày, Thứ 2 → Thứ 3, hoặc dãy số 1, 2 → 3, 4.",
      example: "Gõ 1 vào A2, gõ 2 vào A3, quét cả hai ô rồi kéo xuống để tạo số thứ tự 1–20 nhanh chóng.",
      selfCheck: "Chỉ gõ số 1 rồi kéo thẳng xuống thì mặc định Excel điền gì?",
      answer: "Điền toàn bộ số 1. Muốn tăng dần cần chọn ít nhất 2 ô mẫu (1 và 2) hoặc giữ Ctrl khi kéo.",
      passCriteria: "Tạo nhanh dãy STT, ngày tháng và sao chép công thức đúng."
    },
    C1L10: {
      concept: "File Excel thường dùng đuôi .xlsx (nhẹ, an toàn). Chỉ dùng .xlsm khi file thật sự có Macro/VBA. Đặt tên không dấu, rõ ngày để dễ tìm và gửi đồng nghiệp.",
      example: "Tên tốt: Bao_cao_doanh_thu_T12_2026.xlsx (thay vì Book1.xlsx hay Final_final2.xlsx).",
      selfCheck: "Nên lưu file Excel học tập bình thường ở định dạng nào?",
      answer: "Định dạng .xlsx (Excel Workbook).",
      passCriteria: "Lưu đúng định dạng .xlsx và đặt tên file rõ ràng, dễ tra cứu."
    },
    C1L11: {
      concept: "Trước khi in hoặc xuất PDF, luôn xem Print Preview (Ctrl+P), chọn hướng giấy (Landscape cho bảng nhiều cột) và chỉnh Fit All Columns on One Page.",
      example: "Bảng 10 cột bị tràn sang trang 2 → vào Page Layout → Orientation → Landscape + Scale to Fit: Width = 1 page.",
      selfCheck: "Làm sao để không bị rớt 1 cột cuối sang trang giấy khác khi in?",
      answer: "Chỉnh Fit All Columns on One Page trong phần Scaling của Print (Ctrl+P).",
      passCriteria: "Xuất PDF gọn gàng, không mất cột, có tiêu đề trang rõ ràng."
    },
    C1L12: {
      concept: "Tổng hợp toàn bộ Chương 1: xây dựng 1 file có cấu trúc rõ ràng, nhập dữ liệu sạch, định dạng chuẩn và kiểm tra lại trước khi lưu/in.",
      example: "Tải file mẫu Chuong_1_Thuc_hanh_Nhap_mon_Excel.xlsx ngay bên dưới để thực hành từng sheet.",
      selfCheck: "Trước khi gửi file báo cáo cho sếp, 3 thứ tối thiểu cần kiểm tra là gì?",
      answer: "Tên file rõ ràng, không còn lỗi ### hay sai %, và đã kiểm tra trang in (Ctrl+P).",
      passCriteria: "Hoàn thành file đơn hàng sạch, đẹp, có thể mở lại và in gọn trên 1 trang."
    },
    C3L04: {
      demoVideo: "assets/demos/c3-abs-ref.mp4",
      demoCaption: "Minh họa Excel thật: quên dấu $ khi kéo công thức VAT làm sai dòng dưới vs khóa $E$1 cho kết quả đúng.",
      concept: "Nhấn F4 để khóa địa chỉ ô cố định thành $E$1. Khi kéo công thức xuống nhiều dòng, Excel luôn giữ nguyên ô thuế suất/tỷ giá đó.",
      example: "=B3*$E$1 → kéo xuống dòng 4 vẫn là =B4*$E$1 (không bị trượt sang E2).",
      selfCheck: "Nếu quên dấu $ khi kéo công thức nhân với ô thuế suất E1 xuống dòng dưới, chuyện gì xảy ra?",
      answer: "Excel tự đổi E1 thành E2, E3... làm kết quả bị sai hoặc bằng 0.",
      passCriteria: "Dùng đúng phím F4 khóa ô cố định và kiểm tra công thức dòng 2 trở đi."
    },
    C4L01: {
      demoVideo: "assets/demos/c4-sum-if.mp4",
      demoCaption: "Minh họa Excel thật: dùng SUM tính tổng, AVERAGE tính trung bình và IF đánh giá Đạt / Chưa đạt.",
      concept: "SUM cộng toàn bộ số trong vùng, AVERAGE tính trung bình cộng (bỏ qua ô trống), và kéo Fill Handle để áp dụng công thức cho cả cột.",
      example: "=SUM(B2:B6) tính tổng doanh số; =AVERAGE(B2:B6) tính doanh số trung bình.",
      selfCheck: "Khác biệt giữa =SUM(B2:B6) và =AVERAGE(B2:B6) là gì?",
      answer: "SUM cộng tổng tất cả các số; AVERAGE lấy tổng chia cho số lượng ô có số.",
      passCriteria: "Tính đúng tổng và trung bình cho bảng doanh số và kiểm tra nhanh trên Status Bar."
    },
    C4L04: {
      demoVideo: "assets/demos/c4-sum-if.mp4",
      demoCaption: "Minh họa Excel thật: áp dụng hàm IF phân loại Đạt / Chưa đạt tự động theo ngưỡng doanh số.",
      concept: "Cú pháp =IF(điều_kiện, giá_trị_nếu_đúng, giá_trị_nếu_sai). Nếu kết quả là chữ, nhớ đặt trong dấu ngoặc kép \" \".",
      example: "=IF(B2>=10000000,\"Đạt\",\"Chưa đạt\") — doanh số từ 10 triệu trở lên ghi Đạt.",
      selfCheck: "Khi gõ =IF(B2>=10000000,Đạt,Chưa đạt) thiếu dấu ngoặc kép thì Excel báo lỗi gì?",
      answer: "Lỗi #NAME? vì Excel tưởng Đạt là tên hàm hoặc vùng dữ liệu.",
      passCriteria: "Viết đúng công thức IF, kéo xuống toàn bộ dòng không lỗi #NAME?."
    }
  };

  const chapterDefaults = {
    2: {
      concept: "Thao tác bàn phím giúp bạn làm nhanh hơn 2–3 lần so với chỉ dùng chuột và tránh trượt tay khi chọn bảng hàng nghìn dòng.",
      example: "Nhấn Ctrl+Mũi tên để nhảy đến biên vùng dữ liệu; thêm Shift để bôi đen cả vùng đó.",
      selfCheck: "Phím tắt nào giúp quay về ô A1 ngay lập tức từ bất kỳ đâu trong sheet?",
      answer: "Ctrl+Home.",
      passCriteria: "Thực hiện mượt thao tác bằng bàn phím mà không bị chọn lệch vùng."
    },
    3: {
      concept: "Mọi công thức Excel đều bắt đầu bằng dấu =. Hiểu rõ tham chiếu tương đối (A2) và tuyệt đối ($A$2) là chìa khóa để kéo công thức không bị sai.",
      example: "Tính thuế với ô thuế suất cố định ở G1: =E2*$G$1 (nhấn F4 để khóa G1 thành $G$1).",
      selfCheck: "Nếu quên dấu $ khi kéo công thức nhân với ô thuế suất G1 xuống dòng dưới, chuyện gì xảy ra?",
      answer: "Excel tự đổi G1 thành G2, G3... làm kết quả bị sai hoặc bằng 0.",
      passCriteria: "Viết đúng công thức, kéo xuống toàn bộ bảng không bị lệch tham chiếu."
    },
    4: {
      concept: "Hàm Excel nhận đầu vào bên trong ngoặc đơn và trả kết quả tự động. Khi dữ liệu nguồn đổi, kết quả hàm tự cập nhật theo.",
      example: "=SUMIF(A2:A20,\"Hà Nội\",C2:C20) cộng cột C chỉ cho các dòng có cột A là Hà Nội.",
      selfCheck: "Trước khi viết hàm điều kiện có chữ (như \"Hà Nội\"), cần nhớ quy tắc gì?",
      answer: "Chuỗi chữ phải đặt trong cặp dấu ngoặc kép \" \".",
      passCriteria: "Áp dụng đúng hàm trên bảng thực hành và đối chiếu kết quả bằng tay cho 2 dòng đầu."
    }
  };

  list.forEach((item) => {
    const patch = extra[item.id];
    if (patch) {
      Object.keys(patch).forEach((k) => { if (!item[k]) item[k] = patch[k]; });
      return;
    }
    const ch = Number(String(item.id || "").match(/^C(\d+)L/)?.[1] || 0);
    const def = chapterDefaults[ch];
    if (def) {
      Object.keys(def).forEach((k) => { if (!item[k]) item[k] = def[k]; });
    }
  });
})();

(() => {
  "use strict";
  const topics=[
    ["shortcuts","⌨️","Phím tắt","Phản xạ thao tác Excel bằng bàn phím"],
    ["basic-functions","Σ","Hàm cơ bản","Các hàm nền tảng dùng hằng ngày"],
    ["conditional","🧠","Logic & điều kiện","IF, IFS, AND, OR và tổng hợp điều kiện"],
    ["lookup","🔎","Tra cứu","XLOOKUP, VLOOKUP, INDEX, MATCH..."],
    ["text","Aa","Text","Tách, nối, làm sạch và chuẩn hóa chuỗi"],
    ["date-time","📅","Ngày & thời gian","Ngày, tháng, ngày làm việc và chênh lệch thời gian"],
    ["dynamic-array","⚡","Dynamic Array","FILTER, UNIQUE, SORT, SEQUENCE và hàm mới"],
    ["cleaning","🧹","Làm sạch dữ liệu","Chuẩn hóa, kiểm tra và xử lý dữ liệu bẩn"],
    ["excel-table","▦","Excel Table","Bảng dữ liệu có cấu trúc và tham chiếu có tên"],
    ["pivot","📊","Pivot & phân tích","Tổng hợp, nhóm, lọc và đọc PivotTable"],
    ["dashboard","📈","Dashboard & biểu đồ","KPI, biểu đồ, slicer và trực quan hóa"],
    ["power-query","🔧","Power Query","Import, Transform, Merge, Append, Unpivot..."],
    ["vba","🤖","Macro / VBA","Object model, vòng lặp và tự động hóa"],
    ["workflow","🧩","Workflow & kiểm soát","Chọn công cụ, audit, đối soát và bàn giao"]
  ].map(([id,icon,name,desc])=>({id,icon,name,desc}));

  // topic|answer|meaning|aliases separated by ;|difficulty|real scenario
  const raw=`shortcuts|CTRL+C|sao chép vùng đang chọn|copy;sao chep|1|Bạn cần sao chép một vùng dữ liệu mà không dùng chuột.
shortcuts|CTRL+V|dán nội dung đã sao chép|paste;dan|1|Bạn vừa copy dữ liệu và cần dán vào vị trí mới.
shortcuts|CTRL+Z|hoàn tác thao tác vừa làm|undo;hoan tac|1|Bạn vừa xóa nhầm dữ liệu và muốn quay lại bước trước.
shortcuts|CTRL+SHIFT+L|bật hoặc tắt bộ lọc|filter;bat loc|2|Bạn cần bật Filter cho hàng tiêu đề.
shortcuts|F4|đổi kiểu tham chiếu tuyệt đối và tương đối khi sửa công thức|co dinh tham chieu;co dinh o|2|Bạn đang sửa công thức và muốn chuyển A1 thành $A$1.
shortcuts|CTRL+1|mở Format Cells|format cells;dinh dang o|2|Bạn cần mở hộp định dạng số, font và border bằng bàn phím.
shortcuts|ALT+=|chèn AutoSum nhanh|autosum;tinh tong nhanh|2|Bạn muốn Excel tự đề xuất vùng SUM ngay dưới cột số.
shortcuts|ALT+ENTER|xuống dòng trong cùng một ô|xuong dong trong o;new line|2|Bạn cần nhập hai dòng văn bản trong một cell.
shortcuts|CTRL+ARROW|nhảy đến biên vùng dữ liệu|nhay den bien;di nhanh|3|Bạn đang ở đầu cột dài và muốn tới cuối vùng dữ liệu.
shortcuts|CTRL+SHIFT+ARROW|chọn nhanh đến biên vùng dữ liệu|chon den bien;chon nhanh|3|Bạn muốn chọn cả vùng liên tục tới cuối cột.
basic-functions|SUM|tính tổng các giá trị|tong;tinh tong|1|Bạn cần cộng doanh thu của cả tháng.
basic-functions|AVERAGE|tính giá trị trung bình|trung binh;binh quan|1|Bạn cần tính điểm trung bình của một nhóm.
basic-functions|MAX|lấy giá trị lớn nhất|lon nhat;cao nhat|1|Bạn cần tìm doanh số cao nhất.
basic-functions|MIN|lấy giá trị nhỏ nhất|nho nhat;thap nhat|1|Bạn cần tìm chi phí thấp nhất.
basic-functions|COUNT|đếm các ô chứa số|dem so;dem o so|1|Bạn cần đếm số ô có giá trị số.
basic-functions|COUNTA|đếm các ô không trống|dem khong trong;dem o co du lieu|2|Bạn cần đếm bao nhiêu dòng đã có nội dung.
basic-functions|ROUND|làm tròn số theo số chữ số chỉ định|lam tron|2|Bạn cần làm tròn đơn giá về 2 chữ số thập phân.
basic-functions|SUBTOTAL|tổng hợp dữ liệu và có thể bỏ qua hàng bị lọc|tong khi loc;tong bo qua hang an|3|Bạn cần tổng doanh thu chỉ của các dòng đang hiển thị sau Filter.
basic-functions|AGGREGATE|tổng hợp và có thể bỏ qua lỗi hoặc hàng ẩn|tong bo qua loi;bo qua loi|4|Bạn cần lấy MAX nhưng bỏ qua các giá trị lỗi.
basic-functions|SUMPRODUCT|nhân tương ứng rồi cộng tổng|nhan roi cong;tong tich|4|Bạn cần tính tổng Số lượng nhân Đơn giá mà không tạo cột phụ.
conditional|IF|trả về kết quả khác nhau theo một điều kiện|neu thi;dieu kien|1|Nếu doanh số đạt mục tiêu thì trả về Đạt, ngược lại Chưa đạt.
conditional|IFS|kiểm tra nhiều điều kiện theo thứ tự|nhieu dieu kien;phan nhom dieu kien|2|Bạn cần xếp loại A B C theo nhiều ngưỡng.
conditional|AND|đúng khi tất cả điều kiện đều đúng|tat ca dieu kien;va|2|Nhân viên chỉ đạt khi cả doanh số và tỷ lệ chuyển đổi cùng đạt.
conditional|OR|đúng khi ít nhất một điều kiện đúng|mot trong cac dieu kien;hoac|2|Đơn hàng cần cảnh báo khi quá hạn hoặc thiếu mã.
conditional|IFERROR|thay kết quả lỗi bằng giá trị khác|neu loi;xu ly loi|2|Tra cứu không thấy mã thì hiển thị Không có thay vì lỗi.
conditional|SUMIFS|tính tổng theo nhiều điều kiện|tong nhieu dieu kien;tong theo nhieu dieu kien|2|Bạn cần cộng doanh thu theo cửa hàng và khoảng ngày.
conditional|COUNTIFS|đếm theo nhiều điều kiện|dem nhieu dieu kien;dem theo nhieu dieu kien|3|Bạn cần đếm đơn hàng của cửa hàng A trong tháng 8.
conditional|AVERAGEIFS|tính trung bình theo nhiều điều kiện|trung binh nhieu dieu kien|4|Bạn cần tỷ lệ trung bình theo cửa hàng và ca.
conditional|MAXIFS|lấy giá trị lớn nhất theo điều kiện|lon nhat co dieu kien;max dieu kien|4|Bạn cần doanh số lớn nhất của riêng khu vực Bắc.
conditional|MINIFS|lấy giá trị nhỏ nhất theo điều kiện|nho nhat co dieu kien;min dieu kien|4|Bạn cần thời gian xử lý thấp nhất của một nhóm.
lookup|XLOOKUP|tra cứu linh hoạt theo khóa và trả về cột mong muốn|tra cuu;tim theo ma|1|Bạn cần tìm giá sản phẩm theo mã và muốn trả về được cả bên trái hoặc bên phải.
lookup|VLOOKUP|tra cứu theo cột đầu tiên và trả về cột bên phải|tra cuu doc;tim theo cot dau|2|Bạn cần tìm tên sản phẩm theo mã trong bảng truyền thống.
lookup|INDEX|trả về giá trị tại vị trí hàng và cột trong vùng|lay theo vi tri;tra gia tri vi tri|3|Bạn biết số thứ tự hàng và cột và cần lấy giá trị tương ứng.
lookup|MATCH|tìm vị trí tương đối của một giá trị trong vùng|tim vi tri;vi tri|3|Bạn cần biết mã sản phẩm đứng thứ mấy trong danh sách.
lookup|XMATCH|tìm vị trí linh hoạt hơn MATCH|tim vi tri moi;match moi|4|Bạn cần tìm vị trí với tùy chọn tìm từ cuối lên.
lookup|INDEX+MATCH|tra cứu bằng cách kết hợp vị trí và trả giá trị|index match;tra cuu index match|4|Bạn cần tra cứu linh hoạt trên phiên bản Excel chưa có XLOOKUP.
lookup|FILTER|lọc và trả về nhiều dòng thỏa điều kiện|loc bang cong thuc;loc dong|3|Bạn cần trả về toàn bộ đơn hàng của một cửa hàng bằng công thức.
lookup|INDIRECT|biến chuỗi văn bản thành tham chiếu|tham chieu tu chuoi;chuoi thanh tham chieu|5|Tên sheet nằm trong một ô và bạn muốn tạo tham chiếu động từ tên đó.
lookup|OFFSET|tạo tham chiếu dịch chuyển từ một điểm gốc|dich tham chieu;vung dong|4|Bạn cần tham chiếu tới vùng cách ô gốc một số hàng và cột.
lookup|LOOKUP|tra cứu gần đúng trong vector đã sắp xếp|tra cuu gan dung|4|Bạn cần ánh xạ điểm sang mức xếp loại theo ngưỡng tăng dần.
text|LEFT|lấy ký tự từ bên trái chuỗi|lay ben trai;tach trai|1|Mã HN-001 và bạn cần lấy HN.
text|RIGHT|lấy ký tự từ bên phải chuỗi|lay ben phai;tach phai|1|Mã SP-2026 và bạn cần lấy 4 số cuối.
text|MID|lấy một đoạn ký tự từ vị trí giữa chuỗi|lay o giua;tach giua|2|Bạn cần lấy 3 ký tự nằm giữa mã sản phẩm.
text|LEN|đếm số ký tự trong chuỗi|dem ky tu;do dai chuoi|1|Bạn cần kiểm tra mã có đúng 10 ký tự hay không.
text|TRIM|xóa khoảng trắng thừa giữa và quanh từ|xoa khoang trang thua;lam sach khoang trang|2|Tên nhân viên có nhiều dấu cách thừa.
text|CLEAN|xóa ký tự không in được|xoa ky tu an;lam sach ky tu|3|Dữ liệu copy từ hệ thống có ký tự điều khiển ẩn.
text|TEXTJOIN|nối nhiều chuỗi với dấu phân cách và có thể bỏ ô trống|noi co dau phan cach;ghep co dau|3|Bạn cần ghép nhiều tag bằng dấu phẩy và bỏ qua ô trống.
text|TEXT|định dạng số hoặc ngày thành chuỗi theo mẫu|dinh dang thanh text;so thanh chuoi|3|Bạn cần hiển thị ngày thành dd/mm/yyyy bên trong chuỗi.
text|SUBSTITUTE|thay thế chuỗi con theo nội dung|thay chuoi;doi ky tu|3|Bạn cần đổi dấu gạch ngang thành dấu gạch chéo trong toàn bộ mã.
text|VALUE|chuyển số đang lưu dạng text thành số|text thanh so;chuyen thanh so|2|Cột doanh thu nhìn như số nhưng đang là text.
date-time|TODAY|trả về ngày hiện tại|hom nay;ngay hien tai|1|Bạn cần ngày hôm nay tự cập nhật mỗi ngày.
date-time|NOW|trả về ngày và giờ hiện tại|bay gio;ngay gio hien tai|1|Bạn cần timestamp động gồm cả ngày và giờ.
date-time|DATE|tạo ngày từ năm tháng và ngày|tao ngay;ghep ngay|2|Năm tháng ngày nằm ở ba cột riêng và cần ghép thành ngày hợp lệ.
date-time|EOMONTH|trả về ngày cuối tháng trước hoặc sau một số tháng|cuoi thang;ngay cuoi thang|3|Bạn cần xác định ngày cuối cùng của tháng hiện tại.
date-time|EDATE|dịch một ngày theo số tháng|cong thang;dich thang|3|Hợp đồng cần tính ngày sau 3 tháng từ ngày bắt đầu.
date-time|DATEDIF|tính chênh lệch giữa hai ngày theo năm tháng hoặc ngày|chenh lech ngay;tinh tuoi|3|Bạn cần tính số năm làm việc giữa ngày vào và hôm nay.
date-time|NETWORKDAYS|đếm số ngày làm việc giữa hai ngày|ngay lam viec;dem ngay lam|3|Bạn cần tính số ngày công và bỏ cuối tuần.
date-time|WORKDAY|trả về ngày làm việc sau một số ngày|cong ngay lam viec;ngay lam viec tiep|3|Deadline là sau 5 ngày làm việc và phải bỏ cuối tuần.
date-time|WEEKDAY|trả về thứ của một ngày dưới dạng số|thu trong tuan;ngay thu may|2|Bạn cần xác định một ngày rơi vào thứ mấy.
date-time|WEEKNUM|trả về số tuần trong năm|tuan trong nam;so tuan|3|Bạn cần nhóm báo cáo theo tuần số mấy.
dynamic-array|FILTER|trả về mảng các dòng thỏa điều kiện|loc dong;loc dong bang cong thuc|1|Bạn cần danh sách tự tràn chỉ gồm đơn hàng miền Bắc.
dynamic-array|UNIQUE|trả về danh sách giá trị duy nhất|loai trung;gia tri duy nhat|1|Bạn cần danh sách cửa hàng không trùng.
dynamic-array|SORT|sắp xếp mảng theo cột chỉ định|sap xep|2|Bạn cần kết quả công thức tự sắp xếp tăng dần.
dynamic-array|SORTBY|sắp xếp mảng dựa trên một mảng khác|sap xep theo cot|3|Bạn muốn trả về tên nhân viên nhưng sắp theo doanh số.
dynamic-array|SEQUENCE|tạo dãy số tự động|tao day so;day so|2|Bạn cần tạo nhanh dãy 1 đến 100 bằng một công thức.
dynamic-array|TAKE|lấy một số hàng hoặc cột đầu hay cuối của mảng|lay dau cuoi mang;lay n dong|3|Bạn cần lấy top 5 dòng đầu của một mảng đã sắp xếp.
dynamic-array|VSTACK|xếp nhiều mảng theo chiều dọc|xep doc mang;ghep doc|4|Bạn có hai vùng cùng cấu trúc và muốn ghép bằng công thức theo chiều dọc.
dynamic-array|HSTACK|xếp nhiều mảng theo chiều ngang|xep ngang mang;ghep ngang|4|Bạn muốn ghép hai mảng cạnh nhau theo chiều ngang.
dynamic-array|LET|đặt tên biến bên trong một công thức|dat bien cong thuc;bien trong cong thuc|4|Công thức dài lặp cùng biểu thức nhiều lần và bạn muốn đặt biến.
dynamic-array|LAMBDA|tạo hàm tùy biến không cần VBA|tao ham rieng;ham tuy bien|5|Bạn muốn đóng gói logic công thức thành một hàm tự đặt tên.
cleaning|REMOVE DUPLICATES|xóa các dòng trùng theo cột được chọn|xoa trung;loai trung|1|Danh sách khách hàng bị lặp mã và bạn cần loại dòng trùng.
cleaning|TEXT TO COLUMNS|tách một cột thành nhiều cột theo dấu phân cách hoặc độ rộng|tach cot;chia cot|1|Họ tên và mã nằm chung một cột và cần tách ra.
cleaning|FLASH FILL|tự nhận mẫu và điền dữ liệu theo mẫu|dien nhanh theo mau;tu nhan mau|2|Bạn gõ vài mẫu tên và muốn Excel suy ra cách tách cho các dòng còn lại.
cleaning|DATA VALIDATION|giới hạn dữ liệu được phép nhập vào ô|kiem tra du lieu;gioi han nhap|2|Cột trạng thái chỉ được phép nhập Đạt hoặc Không đạt.
cleaning|CONDITIONAL FORMATTING|định dạng theo điều kiện để phát hiện bất thường|dinh dang co dieu kien;to mau dieu kien|2|Bạn muốn tô đỏ các giá trị trùng hoặc vượt ngưỡng.
cleaning|GO TO SPECIAL|chọn nhanh ô trống công thức hằng số hoặc lỗi|chon o dac biet;tim o trong|3|Bạn cần chọn tất cả ô trống trong một vùng lớn.
cleaning|TYPE CONVERSION|chuyển dữ liệu về đúng kiểu số ngày hoặc text|doi kieu du lieu;chuan hoa kieu|3|Cột ngày đang là text khiến sắp xếp sai.
cleaning|DEDUP KEY|xác định khóa duy nhất trước khi loại trùng|khoa duy nhat;kiem tra khoa|4|Bạn cần tránh xóa nhầm dòng chỉ vì một cột giống nhau.
cleaning|STANDARDIZE CASE|chuẩn hóa chữ hoa chữ thường trước khi đối chiếu|chuan hoa hoa thuong;chuan hoa chu|3|Mã abc và ABC cần được chuẩn hóa trước khi so sánh.
cleaning|ERROR CHECKING|kiểm tra các lỗi công thức được Excel cảnh báo|kiem tra loi;loi cong thuc|3|Bạn cần rà các ô có dấu cảnh báo lỗi công thức.
excel-table|EXCEL TABLE|biến vùng dữ liệu thành bảng có cấu trúc|table;bang excel|1|Bạn cần bảng nguồn tự mở rộng khi thêm dòng.
excel-table|TOTAL ROW|hàng tổng có sẵn trong Table|hang tong;total|2|Bạn muốn thêm nhanh hàng tổng ở cuối Table.
excel-table|STRUCTURED REFERENCE|tham chiếu bằng tên Table và tên cột|tham chieu co cau truc;tham chieu ten cot|2|Bạn muốn công thức dễ đọc thay vì B2:B1000.
excel-table|TABLE NAME|tên định danh của Excel Table|ten table;dat ten bang|2|Bạn cần đổi Table1 thành tên dễ hiểu để dùng trong công thức.
excel-table|CALCULATED COLUMN|cột công thức tự lan toàn Table|cot tinh toan;cong thuc table|2|Bạn nhập công thức một ô và muốn Table tự điền cả cột.
excel-table|BAND ROWS|tô xen kẽ các hàng trong Table|to xen ke;soc hang|2|Bạn muốn dữ liệu dài dễ đọc bằng hàng xen kẽ.
excel-table|RESIZE TABLE|thay đổi phạm vi của Table|doi kich thuoc table;mo rong table|3|Bạn cần đưa thêm một cột nằm ngoài vào Table hiện có.
excel-table|CONVERT TO RANGE|chuyển Table về vùng dữ liệu thường|table thanh range;chuyen ve vung|3|Bạn muốn bỏ tính năng Table nhưng giữ dữ liệu.
excel-table|SLICER|bộ lọc trực quan có nút bấm cho Table|bo loc truc quan;nut loc|3|Bạn muốn lọc Table bằng các nút chọn trực quan.
excel-table|TABLE EXPANSION|Table tự mở rộng khi nhập dòng hoặc cột liền kề|tu mo rong;mo rong tu dong|2|Nguồn cần nhận thêm dòng mới mà công thức vẫn theo.
pivot|PIVOTTABLE|tổng hợp và phân tích dữ liệu bằng kéo thả trường|pivot;bang tong hop|1|Bạn có 100 nghìn dòng bán hàng và cần tổng hợp nhanh theo cửa hàng.
pivot|ROWS|khu vực đặt trường theo chiều dòng trong PivotTable|dong pivot;hang pivot|1|Bạn muốn mỗi cửa hàng xuất hiện thành một dòng.
pivot|COLUMNS|khu vực đặt trường theo chiều cột trong PivotTable|cot pivot;columns pivot|1|Bạn muốn tháng hiển thị ngang theo cột.
pivot|VALUES|khu vực chứa số liệu cần tổng hợp trong PivotTable|gia tri pivot;values|1|Bạn muốn tính tổng Revenue trong Pivot.
pivot|REFRESH|cập nhật PivotTable sau khi nguồn thay đổi|lam moi;cap nhat pivot|1|Nguồn đã thêm dòng nhưng Pivot chưa phản ánh dữ liệu mới.
pivot|GROUP|nhóm ngày hoặc số thành tháng quý hoặc khoảng|nhom du lieu;group pivot|2|Bạn muốn nhóm ngày giao dịch theo tháng.
pivot|SLICER|bộ lọc trực quan bằng nút cho PivotTable|bo loc truc quan;nut loc pivot|2|Dashboard cần nút chọn cửa hàng để lọc Pivot.
pivot|SHOW VALUES AS|hiển thị giá trị theo phần trăm tổng chênh lệch hoặc xếp hạng|hien thi theo phan tram;phan tram tong|3|Bạn muốn mỗi cửa hàng hiển thị phần trăm đóng góp tổng doanh thu.
pivot|GETPIVOTDATA|lấy giá trị cụ thể từ PivotTable bằng công thức|lay du lieu pivot;doc pivot bang cong thuc|4|Bạn cần kéo một KPI từ Pivot sang dashboard ổn định.
pivot|DISTINCT COUNT|đếm giá trị duy nhất trong Pivot qua Data Model|dem duy nhat;dem khong trung|4|Bạn cần đếm số khách hàng khác nhau chứ không phải số dòng.
dashboard|KPI CARD|ô hiển thị chỉ số quan trọng nổi bật|the kpi;chi so lon|1|Bạn cần hiển thị Revenue Target và CR thật nổi bật trên dashboard.
dashboard|COLUMN CHART|biểu đồ cột phù hợp so sánh giá trị giữa nhóm|bieu do cot;so sanh nhom|1|Bạn cần so sánh doanh thu giữa các cửa hàng.
dashboard|LINE CHART|biểu đồ đường phù hợp xem xu hướng theo thời gian|bieu do duong;xu huong|1|Bạn cần xem doanh thu biến động theo ngày.
dashboard|COMBO CHART|biểu đồ kết hợp hai loại chuỗi dữ liệu|bieu do ket hop;combo|2|Bạn muốn cột Revenue và đường CR trên cùng biểu đồ.
dashboard|SECONDARY AXIS|trục phụ cho chuỗi có thang đo rất khác|truc phu;truc thu hai|3|Revenue hàng triệu và CR theo phần trăm cần hiển thị chung.
dashboard|PARETO|biểu đồ 80/20 gồm cột giảm dần và đường tích lũy|80 20;bieu do pareto|3|Bạn cần tìm vài nguyên nhân tạo ra phần lớn lỗi.
dashboard|SLICER|bộ lọc trực quan bằng nút bấm|bo loc nut;loc truc quan|1|Người dùng dashboard cần bấm chọn cửa hàng.
dashboard|SPARKLINE|biểu đồ mini nằm trong một ô|bieu do mini;mini chart|3|Bạn cần xem xu hướng nhỏ gọn cạnh từng dòng KPI.
dashboard|DYNAMIC TITLE|tiêu đề thay đổi theo bộ lọc hoặc lựa chọn|tieu de dong;title dong|3|Tiêu đề dashboard cần hiện cửa hàng đang được chọn.
dashboard|TARGET LINE|đường mục tiêu dùng để so sánh thực tế với kế hoạch|duong muc tieu;target|2|Biểu đồ cần thấy ngay doanh số vượt hay chưa đạt kế hoạch.
power-query|GET DATA|kết nối và nhập dữ liệu từ nguồn|lay du lieu;ket noi du lieu|1|Bạn cần đưa file Excel hoặc CSV vào Power Query.
power-query|CHANGE TYPE|đặt đúng kiểu dữ liệu cho cột|doi kieu;kieu du lieu|1|Cột ngày đang bị nhận là Text trong Power Query.
power-query|FILTER ROWS|giữ hoặc loại dòng theo điều kiện|loc dong;filter|1|Bạn chỉ cần các giao dịch trạng thái Hoàn tất.
power-query|REMOVE DUPLICATES|loại dòng trùng theo cột khóa|xoa trung;loai trung|2|Query có nhiều bản ghi trùng theo mã đơn.
power-query|SPLIT COLUMN|tách một cột thành nhiều cột|tach cot;chia cot|2|Mã HN-001 cần tách theo dấu gạch ngang.
power-query|MERGE QUERIES|ghép hai bảng theo cột khóa|merge;ghep ngang;noi theo khoa|2|Bạn cần lấy Target từ bảng khác dựa trên STAFF_KEY.
power-query|APPEND QUERIES|ghép nhiều bảng cùng cấu trúc theo chiều dọc|append;ghep doc;gop bang|2|Bạn có dữ liệu tháng 1 2 3 cùng schema và cần gom thành một bảng.
power-query|GROUP BY|gom nhóm và tính tổng hợp|gom nhom;group|2|Bạn cần tổng Revenue theo Store ngay trong Power Query.
power-query|UNPIVOT|chuyển nhiều cột thuộc tính thành cặp Attribute và Value|bo cot dong;chuyen cot thanh dong;unpivot|3|Các tháng Jan đến Dec đang nằm thành 12 cột và cần đưa về dạng dài.
power-query|PIVOT COLUMN|chuyển giá trị hàng thành các cột mới|pivot cot;chuyen dong thanh cot|3|Bạn muốn biến các loại KPI trong một cột thành nhiều cột.
power-query|FILL DOWN|điền giá trị từ trên xuống các ô null|dien xuong;fill down|2|Tên nhóm chỉ xuất hiện ở dòng đầu và các dòng dưới đang trống.
power-query|PROMOTE HEADERS|dùng dòng đầu làm tên cột|dua dong dau len tieu de;tieu de cot|1|File nguồn có tiêu đề nằm ở dòng dữ liệu đầu.
power-query|LEFT OUTER|giữ toàn bộ bảng trái và lấy phần khớp từ bảng phải|join trai;left join|3|Bạn cần giữ toàn bộ Sales kể cả khi chưa có Target.
power-query|INNER JOIN|chỉ giữ các dòng có khóa khớp ở cả hai bảng|join khop;giao hai bang|3|Bạn chỉ muốn các mã tồn tại ở cả bảng A và B.
power-query|LEFT ANTI|giữ các dòng ở bảng trái không có khớp ở bảng phải|tim thieu;khong khop;left anti|4|Bạn cần tìm mã có trong Sales nhưng không có trong Master.
power-query|COMBINE FILES|gộp nhiều file cùng cấu trúc từ một thư mục|gop file;folder combine|3|Mỗi ngày có một file CSV cùng schema và bạn cần gom tự động.
power-query|CLOSE & LOAD|đóng Power Query Editor và nạp kết quả ra Excel hoặc Data Model|dong va tai;load|1|Biến đổi xong và bạn cần đưa kết quả về workbook.
power-query|QUERY FOLDING|đẩy các bước biến đổi về nguồn hỗ trợ để xử lý|day xu ly ve nguon;folding|5|Query database lớn cần giảm dữ liệu trước khi kéo về máy.
power-query|TABLE.SELECTCOLUMNS|chỉ giữ các cột cần thiết bằng M|chon cot m;select columns|5|Bạn muốn giảm tải query bằng cách giữ đúng vài cột cần dùng.
power-query|TABLE.BUFFER|đệm một bảng trong bộ nhớ trong một số tình huống|dem bang;buffer|5|Bạn đang tối ưu một chuỗi tính toán M đặc biệt và cần cân nhắc vật hóa bảng.
vba|SUB|thủ tục VBA thực hiện một chuỗi lệnh|thu tuc;macro|1|Bạn cần viết một macro không trả về giá trị.
vba|FUNCTION|hàm VBA có thể trả về giá trị|ham vba;tra ve gia tri|2|Bạn muốn tạo UDF dùng được trong worksheet.
vba|RANGE|đối tượng đại diện ô hoặc vùng ô|vung o;o|1|Bạn cần đọc hoặc ghi giá trị ô A1 trong VBA.
vba|CELLS|tham chiếu ô bằng chỉ số hàng và cột|o theo hang cot;cells|2|Bạn muốn tham chiếu hàng i cột 3 trong vòng lặp.
vba|WORKSHEET|đối tượng một sheet trong workbook|sheet;trang tinh|1|Macro cần thao tác trên một trang tính cụ thể.
vba|WORKBOOK|đối tượng một file Excel đang mở|file excel;so lam viec|1|Macro cần tham chiếu tới file chứa nhiều worksheet.
vba|FOR EACH|vòng lặp qua từng phần tử trong collection|lap tung phan tu;for each|2|Bạn cần duyệt từng worksheet trong workbook.
vba|DO WHILE|lặp khi điều kiện còn đúng|lap khi;while|3|Bạn cần tiếp tục chạy cho đến khi gặp ô trống.
vba|SELECT CASE|rẽ nhánh theo nhiều giá trị trong VBA|nhieu nhanh;case|3|Bạn cần xử lý riêng các trạng thái A B C.
vba|OPTION EXPLICIT|bắt buộc khai báo biến trước khi dùng|bat khai bao bien;kiem soat bien|3|Bạn muốn tránh lỗi do gõ sai tên biến.
vba|ON ERROR|thiết lập cách xử lý lỗi runtime|xu ly loi vba;bat loi|3|Macro có thể gặp lỗi và cần chuyển tới nhánh xử lý.
vba|SCREENUPDATING|bật hoặc tắt cập nhật màn hình để macro chạy mượt hơn|tat cap nhat man hinh;tang toc macro|4|Macro chậm do Excel vẽ lại màn hình liên tục.
vba|CALCULATION|điều khiển chế độ tính toán của Excel|che do tinh toan;tat tu dong tinh|4|Macro lớn cần tạm chuyển Calculation sang Manual.
vba|DEBUG.PRINT|ghi thông tin ra Immediate Window để debug|in debug;immediate|4|Bạn cần xem giá trị biến trong lúc chạy macro.
workflow|POWER QUERY|công cụ phù hợp để nhập làm sạch và biến đổi dữ liệu lặp lại|pq;lam sach tu dong|1|Mỗi tháng nhận file cùng cấu trúc và phải làm sạch lặp đi lặp lại.
workflow|PIVOTTABLE|công cụ phù hợp để tổng hợp nhanh dữ liệu lớn theo chiều phân tích|pivot;tong hop nhanh|1|Bạn cần tổng doanh thu theo cửa hàng và tháng mà không viết nhiều công thức.
workflow|XLOOKUP|công cụ phù hợp để kéo thuộc tính từ bảng danh mục theo khóa|tra cuu;tim theo khoa|1|Bạn cần lấy Region từ Master theo STORE_CODE.
workflow|EXCEL TABLE|cấu trúc nguồn nên dùng khi dữ liệu thường xuyên thêm dòng|table;bang nguon|2|Nguồn nhập liệu tăng mỗi ngày và công thức cần tự mở rộng.
workflow|DATA VALIDATION|công cụ ngăn dữ liệu nhập sai ngay từ đầu|kiem soat nhap;validation|2|Cột trạng thái chỉ có 4 giá trị hợp lệ.
workflow|RECONCILIATION|quy trình đối soát hai nguồn để tìm chênh lệch|doi soat;so sanh hai nguon|3|Doanh thu hệ thống và báo cáo cửa hàng không bằng nhau.
workflow|UNIQUE KEY|khóa duy nhất dùng để chống double count và ghép đúng bản ghi|khoa duy nhat;key|3|Bạn chuẩn bị Merge hai bảng và cần đảm bảo một mã chỉ đại diện một bản ghi.
workflow|DOUBLE COUNT|lỗi một giao dịch bị tính nhiều lần do join hoặc dữ liệu trùng|dem trung;tinh trung|3|Sau Merge doanh thu tăng gấp đôi dù nguồn không đổi.
workflow|CONTROL TOTAL|tổng kiểm soát dùng để so sánh trước và sau biến đổi|tong doi soat;tong kiem soat|3|Bạn muốn chứng minh Power Query không làm mất doanh thu.
workflow|SOURCE OF TRUTH|nguồn dữ liệu chuẩn được thống nhất để đối chiếu|nguon chuan;master|3|Hai báo cáo mâu thuẫn và cần xác định nguồn nào có thẩm quyền.
workflow|REFRESH TEST|kiểm tra file sau khi thay dữ liệu nguồn và refresh|test refresh;kiem tra cap nhat|3|Workbook đúng với dữ liệu mẫu nhưng chưa biết có chạy khi thêm tháng mới.
workflow|EDGE CASE|trường hợp biên như rỗng trùng lỗi hoặc ngày cuối tháng cần test|truong hop bien;case dac biet|4|Bạn cần kiểm thử ngoài dữ liệu đẹp bình thường.
workflow|HANDOVER|bàn giao kèm hướng dẫn nguồn refresh và giới hạn sử dụng|ban giao;huong dan su dung|3|Bạn chuẩn bị giao dashboard cho người khác vận hành.
workflow|SCHEMA CHECK|kiểm tra tên số lượng và kiểu cột của nguồn|kiem tra schema;kiem tra cot|4|Một trăm file đầu vào có thể bị đảo hoặc thiếu cột.
shortcuts|CTRL+PAGE DOWN|chuyển sang worksheet kế tiếp trong workbook|sheet tiep;tab tiep|2|Workbook có nhiều sheet và bạn cần chuyển sang sheet bên phải mà không dùng chuột.
shortcuts|CTRL+PAGE UP|chuyển sang worksheet trước đó trong workbook|sheet truoc;tab truoc|2|Bạn đang ở sheet thứ năm và cần quay về sheet thứ tư bằng bàn phím.
shortcuts|CTRL+SPACE|chọn toàn bộ cột của ô đang hoạt động|chon cot;select column|2|Bạn cần chọn nhanh toàn bộ cột chứa mã nhân viên.
shortcuts|SHIFT+SPACE|chọn toàn bộ hàng của ô đang hoạt động|chon hang;select row|2|Bạn cần chọn nhanh cả dòng có bản ghi lỗi.
shortcuts|CTRL+;|chèn ngày hiện tại dưới dạng giá trị tĩnh|chen ngay;ngay tinh|3|Bạn cần đóng dấu ngày kiểm tra nhưng không muốn ngày tự thay đổi khi mở file sau này.
basic-functions|SUMIF|tính tổng theo một điều kiện|tong mot dieu kien;sum if|2|Bạn cần cộng số lượng chỉ cho mã sản phẩm SP01 trong bảng giao dịch.
basic-functions|COUNTBLANK|đếm số ô trống trong một vùng|dem o trong;count blank|2|Bạn cần kiểm tra còn bao nhiêu dòng chưa nhập mã lô.
basic-functions|PRODUCT|nhân các số hoặc vùng số với nhau|nhan cac so;tich cac gia tri|2|Bạn cần tính tích của số lượng, số lớp và hệ số đóng gói.
basic-functions|INT|làm tròn một số xuống số nguyên gần nhất|lay phan nguyen;lam tron xuong|3|Bạn cần xác định số thùng nguyên có thể đóng từ tổng số sản phẩm.
basic-functions|MOD|trả về số dư của phép chia|so du;chia lay du|3|Bạn cần xác định pallet cuối còn dư bao nhiêu sản phẩm khi chia theo sức chứa cố định.
conditional|SWITCH|đối chiếu một biểu thức với nhiều giá trị và trả kết quả tương ứng|doi chieu nhieu gia tri;switch case|3|Mã ca chỉ có A B C D và mỗi mã cần trả về tên ca tương ứng.
conditional|NOT|đảo ngược giá trị logic TRUE và FALSE|phu dinh;dao logic|2|Bạn cần đánh dấu các dòng không đạt điều kiện kiểm tra.
conditional|XOR|trả về TRUE khi có số lượng lẻ điều kiện đúng|phep hoac loai tru;xor|4|Một bản ghi chỉ hợp lệ khi đúng một trong hai cột xác nhận được đánh dấu.
conditional|AVERAGEIF|tính trung bình các giá trị thỏa một điều kiện|trung binh mot dieu kien;average if|3|Bạn cần tính thời gian xử lý trung bình riêng cho line L2.
conditional|IFNA|thay riêng lỗi #N/A bằng kết quả do người dùng chỉ định|xu ly loi na;neu khong tim thay|3|Công thức tra cứu có thể không tìm thấy mã và bạn chỉ muốn xử lý lỗi #N/A.
lookup|CHOOSE|trả về phần tử theo số thứ tự trong danh sách đối số|chon theo vi tri;choose|3|Một ô nhập số 1 2 hoặc 3 cần trả về tên ba khu vực tương ứng.
lookup|HLOOKUP|tra cứu ở hàng đầu tiên và trả về giá trị ở hàng chỉ định|tra cuu ngang;tim theo hang|2|Bảng danh mục đặt mã sản phẩm theo hàng ngang và bạn cần lấy giá ở hàng dưới.
lookup|MATCH exact|tìm vị trí khớp chính xác của một giá trị trong danh sách|match chinh xac;tim vi tri chinh xac|3|Bạn cần xác định vị trí chính xác của mã LOT trong danh sách.
lookup|CHOOSECOLS|trả về các cột được chỉ định từ một mảng|chon cot mang;choose columns|4|Bảng nguồn có nhiều cột nhưng báo cáo chỉ cần cột mã, ngày và kết quả.
lookup|CHOOSEROWS|trả về các hàng được chỉ định từ một mảng|chon hang mang;choose rows|4|Bạn cần lấy một số hàng cụ thể từ mảng kết quả mà không sao chép thủ công.
text|FIND|tìm vị trí ký tự hoặc chuỗi con có phân biệt hoa thường|tim vi tri phan biet hoa thuong|3|Bạn cần xác định vị trí chữ A viết hoa trong mã có thể chứa cả a và A.
text|SEARCH|tìm vị trí chuỗi con không phân biệt hoa thường|tim vi tri khong phan biet hoa thuong|2|Bạn cần tìm từ defect trong mô tả lỗi dù dữ liệu có thể viết DEFECT hoặc defect.
text|REPLACE|thay thế ký tự theo vị trí và số lượng ký tự|thay theo vi tri;replace|3|Mã cũ có tiền tố cố định ở ba ký tự đầu và cần thay bằng tiền tố mới.
text|PROPER|viết hoa chữ cái đầu mỗi từ|viet hoa dau tu;chuan hoa ten|2|Danh sách tên nhân viên đang viết toàn chữ thường và cần chuẩn hóa kiểu tên.
text|EXACT|kiểm tra hai chuỗi có giống hệt nhau kể cả hoa thường|so sanh chuoi tuyet doi;exact|3|Bạn cần kiểm tra mã phân biệt ABC với abc trước khi đối chiếu.
date-time|YEAR|trích xuất năm từ một giá trị ngày hợp lệ|lay nam;trich nam|1|Bạn cần tạo cột năm báo cáo từ ngày kiểm tra.
date-time|MONTH|trích xuất tháng dạng số từ một giá trị ngày|lay thang;trich thang|1|Bạn cần phân nhóm giao dịch theo tháng bằng một cột phụ.
date-time|DAY|trích xuất ngày trong tháng từ một giá trị ngày|lay ngay;trich ngay trong thang|1|Bạn cần tách số ngày trong tháng để lập báo cáo theo ngày.
date-time|ISOWEEKNUM|trả về số tuần theo chuẩn ISO 8601|tuan iso;so tuan iso|4|Báo cáo tuần của nhà máy dùng tuần bắt đầu thứ Hai theo chuẩn ISO.
date-time|WORKDAY.INTL|tính ngày làm việc với quy ước cuối tuần tùy chỉnh|ngay lam viec tuy chinh;workday intl|4|Lịch làm việc có ngày nghỉ cuối tuần vào thứ Sáu và thứ Bảy nên cần quy ước riêng.
dynamic-array|TOCOL|gom một mảng thành một cột duy nhất|gom thanh mot cot;to column|4|Bạn có dữ liệu kiểm tra nằm ở nhiều cột và cần đưa tất cả kết quả thành một danh sách dọc.
dynamic-array|TOROW|gom một mảng thành một hàng duy nhất|gom thanh mot hang;to row|4|Bạn cần chuyển một ma trận kết quả thành một hàng để đưa vào biểu mẫu.
dynamic-array|WRAPROWS|ngắt một danh sách thành nhiều hàng có số phần tử cố định|chia danh sach thanh hang;wrap rows|4|Danh sách 30 mã cần được trình bày thành các hàng, mỗi hàng 5 mã.
dynamic-array|WRAPCOLS|ngắt một danh sách thành nhiều cột có số phần tử cố định|chia danh sach thanh cot;wrap cols|4|Danh sách nhân viên cần được dàn thành các cột, mỗi cột 10 người.
dynamic-array|EXPAND|mở rộng mảng đến kích thước hàng và cột chỉ định|mo rong mang;expand array|5|Hai mảng có kích thước khác nhau cần được bổ sung phần tử đệm trước khi ghép.
cleaning|UPPER|chuyển toàn bộ chữ trong chuỗi thành chữ hoa|viet hoa;upper case|1|Mã nhân viên nhập lẫn chữ thường và chữ hoa cần chuẩn hóa thống nhất.
cleaning|LOWER|chuyển toàn bộ chữ trong chuỗi thành chữ thường|viet thuong;lower case|1|Email nhân viên cần được chuẩn hóa chữ thường trước khi kiểm tra trùng.
cleaning|NUMBERVALUE|chuyển chuỗi số thành số theo dấu thập phân và phân nhóm chỉ định|chuyen chuoi so;number value|4|File CSV dùng dấu phẩy thập phân nhưng thiết lập vùng của máy dùng dấu chấm.
cleaning|ISNUMBER|kiểm tra một giá trị có phải kiểu số hay không|kiem tra kieu so;is number|2|Bạn cần phát hiện các ô số lượng đang bị lưu dưới dạng văn bản.
cleaning|ISBLANK|kiểm tra một ô có thực sự trống hay không|kiem tra o trong;is blank|2|Bạn cần phân biệt ô trống thật với ô chứa công thức trả về chuỗi rỗng.
excel-table|TABLE DESIGN|khu vực công cụ thiết kế xuất hiện khi chọn một Excel Table|thiet ke table;table design|2|Bạn cần đổi tên bảng và bật hàng tổng sau khi chọn Table.
excel-table|HEADER ROW|tùy chọn hiển thị hoặc ẩn hàng tiêu đề của Table|hang tieu de;header row|2|Bạn muốn ẩn hàng tiêu đề của Table khi trình bày dữ liệu theo mẫu riêng.
excel-table|FIRST COLUMN|tùy chọn nhấn mạnh cột đầu tiên của Table|nhan manh cot dau;first column|2|Bảng danh sách cần làm nổi bật cột mã định danh đầu tiên.
excel-table|LAST COLUMN|tùy chọn nhấn mạnh cột cuối cùng của Table|nhan manh cot cuoi;last column|2|Bảng theo dõi cần làm nổi bật cột trạng thái cuối cùng.
excel-table|TABLE STYLE|bộ định dạng có sẵn áp dụng cho toàn bộ Table|kieu table;table style|2|Bạn cần đổi nhanh màu và kiểu hiển thị của toàn bộ bảng dữ liệu.
pivot|REPORT FILTER|khu vực lọc toàn bộ báo cáo PivotTable theo một trường|bo loc bao cao;report filter|2|Bạn muốn chọn một nhà máy để lọc toàn bộ báo cáo PivotTable.
pivot|DRILL DOWN|mở danh sách bản ghi nguồn tạo nên một giá trị tổng hợp|xem du lieu chi tiet;drill down|3|Bạn thấy tổng lỗi của một line bất thường và cần mở các bản ghi cấu thành con số đó.
pivot|CALCULATED FIELD|tạo trường tính toán bằng công thức trong PivotTable thông thường|truong tinh toan;calculated field|4|Bạn cần thêm chỉ số lợi nhuận bằng doanh thu trừ chi phí ngay trong PivotTable.
pivot|PIVOT CACHE|bộ nhớ đệm dữ liệu nguồn mà PivotTable sử dụng|bo dem pivot;cache pivot|5|Nhiều PivotTable dùng chung nguồn và bạn cần hiểu vì sao kích thước file tăng.
pivot|REPEAT ITEM LABELS|lặp lại nhãn của nhóm ở từng dòng trong PivotTable|lap lai nhan;repeat labels|3|Báo cáo xuất ra cần mỗi dòng đều có tên cửa hàng thay vì chỉ hiện ở dòng đầu nhóm.
dashboard|WATERFALL CHART|biểu đồ thể hiện các khoản tăng giảm dẫn đến giá trị cuối|bieu do thac nuoc;waterfall|3|Bạn cần giải thích doanh thu đầu kỳ thay đổi qua từng khoản tăng giảm để thành doanh thu cuối kỳ.
dashboard|HISTOGRAM|biểu đồ phân bố tần suất theo các khoảng giá trị|bieu do tan suat;histogram|3|Bạn cần xem phân bố thời gian xử lý lỗi theo các khoảng phút.
dashboard|BOX AND WHISKER|biểu đồ thể hiện trung vị, tứ phân vị và điểm ngoại lệ|bieu do hop;box plot|4|Bạn cần so sánh độ phân tán thời gian xử lý giữa các ca.
dashboard|TREEMAP|biểu đồ phân cấp bằng các hình chữ nhật có diện tích theo giá trị|bieu do cay;treemap|4|Bạn cần thể hiện tỷ trọng doanh thu theo nhóm ngành hàng và nhóm con.
dashboard|CHART FILTERS|bộ lọc chuỗi hoặc danh mục hiển thị trên biểu đồ|bo loc bieu do;chart filters|2|Người xem cần ẩn một số dòng dữ liệu khỏi biểu đồ mà không thay đổi bảng nguồn.
power-query|REFERENCE QUERY|tạo query mới tham chiếu kết quả của query hiện có|tham chieu query;reference|3|Bạn cần tạo hai đầu ra khác nhau dựa trên một query chuẩn mà không lặp lại toàn bộ bước nhập nguồn.
power-query|DUPLICATE QUERY|tạo bản sao độc lập của một query hiện có|nhan ban query;duplicate query|2|Bạn cần thử một nhánh biến đổi mới mà không ảnh hưởng query gốc.
power-query|KEEP ROWS|giữ lại một phần dòng theo vị trí hoặc điều kiện|giu dong;keep rows|2|Bạn chỉ cần giữ 100 dòng đầu để kiểm tra cấu trúc file nguồn.
power-query|REMOVE COLUMNS|xóa các cột không cần thiết khỏi kết quả query|xoa cot;remove columns|1|File nguồn có 80 cột nhưng báo cáo chỉ dùng 12 cột.
power-query|REPLACE VALUES|thay một giá trị cụ thể trong cột bằng giá trị khác|thay gia tri;replace values|2|Trạng thái N/A trong nguồn cần chuyển thành Chưa cập nhật.
vba|MSGBOX|hiển thị hộp thoại thông báo hoặc lựa chọn cho người dùng|hop thong bao;message box|1|Macro hoàn tất và cần thông báo kết quả cho người chạy.
vba|INPUTBOX|hiển thị hộp thoại để người dùng nhập một giá trị|hop nhap lieu;input box|2|Macro cần hỏi người dùng nhập tháng báo cáo trước khi chạy.
vba|WITH|gom nhiều thao tác trên cùng một đối tượng trong một khối lệnh|with block;gom thao tac|3|Bạn cần định dạng nhiều thuộc tính của cùng một vùng Range mà không lặp lại tên đối tượng.
vba|EXIT FOR|thoát khỏi vòng lặp FOR hoặc FOR EACH hiện tại|thoat vong lap;exit for|3|Macro tìm thấy mã cần tìm và không cần duyệt các dòng còn lại.
vba|ERR NUMBER|đọc mã số của lỗi runtime hiện tại thông qua đối tượng Err|ma loi;err number|4|Bạn cần ghi lại mã lỗi cụ thể khi macro rơi vào nhánh xử lý lỗi.
workflow|DATA LINEAGE|truy vết nguồn gốc và các bước biến đổi của dữ liệu|nguon goc du lieu;data lineage|4|Quản lý hỏi một KPI trên dashboard được lấy từ file nào và qua những bước xử lý nào.
workflow|GRAIN|mức độ chi tiết mà mỗi dòng trong bảng đại diện|do hat du lieu;grain|4|Bảng bán hàng có một dòng mỗi giao dịch nhưng bảng mục tiêu có một dòng mỗi cửa hàng và tháng.
workflow|CARDINALITY|mối quan hệ số lượng bản ghi giữa các khóa khi ghép bảng|so luong khoa;cardinality|4|Merge hai bảng làm số dòng tăng bất thường và bạn cần kiểm tra quan hệ một-nhiều.
workflow|NULL HANDLING|quy tắc xử lý giá trị null hoặc thiếu dữ liệu|null handling;gia tri null|3|Một số dòng thiếu ngày kiểm tra và bạn cần quyết định giữ, loại hay gắn cờ.
workflow|VERSION CONTROL|quản lý phiên bản và lịch sử thay đổi của workbook hoặc quy trình|quan ly phien ban;versioning|3|Nhiều người chỉnh sửa file báo cáo và cần xác định bản nào là bản chính thức.
shortcuts|CTRL+SHIFT+PLUS|chèn ô hàng hoặc cột tùy vùng đang chọn|chen o;insert cells|3|Bạn cần chèn một hàng mới vào giữa danh sách kiểm tra mà không mở menu chuột phải.
shortcuts|CTRL+MINUS|xóa ô hàng hoặc cột tùy vùng đang chọn|xoa o;delete cells|3|Bạn cần xóa nhanh một dòng dữ liệu sai khỏi bảng tính.
shortcuts|CTRL+F|mở hộp thoại tìm kiếm nội dung|tim kiem;find|1|Bạn cần tìm mã LOT trong một worksheet có hàng nghìn dòng.
shortcuts|CTRL+H|mở hộp thoại tìm và thay thế|tim va thay the;replace all|2|Bạn cần thay đồng loạt tiền tố cũ trong nhiều ô của vùng được chọn.
shortcuts|CTRL+G|mở Go To để di chuyển đến địa chỉ hoặc vùng được chỉ định|go to;di den o|2|Bạn cần nhảy thẳng tới ô XFD50000 trong một sheet rất dài.
basic-functions|MEDIAN|trả về trung vị của tập hợp số|trung vi;median|2|Bạn cần xác định mức thời gian xử lý điển hình mà ít bị ảnh hưởng bởi một giá trị quá lớn.
basic-functions|LARGE|trả về giá trị lớn thứ k trong một vùng|lon thu k;top k|3|Bạn cần lấy doanh số đứng thứ ba trong danh sách cửa hàng.
basic-functions|SMALL|trả về giá trị nhỏ thứ k trong một vùng|nho thu k;bottom k|3|Bạn cần tìm thời gian xử lý thấp thứ hai trong nhóm.
basic-functions|RANK.EQ|xếp hạng một giá trị trong danh sách và đồng hạng cùng thứ hạng|xep hang;rank eq|3|Bạn cần xếp hạng doanh số cửa hàng từ cao xuống thấp và cho phép đồng hạng.
basic-functions|FREQUENCY|tính số lượng giá trị rơi vào từng khoảng phân bố|tan suat theo khoang;frequency|4|Bạn cần đếm số lỗi có thời gian xử lý nằm trong các khoảng 0 đến 10, 10 đến 20 và trên 20 phút.
conditional|SUMPRODUCT weighted|tính tổng tích có trọng số giữa các mảng|tong co trong so;weighted sum|4|Bạn cần tính điểm KPI tổng hợp từ từng chỉ tiêu và trọng số tương ứng.
conditional|COUNTIF wildcard|đếm ô thỏa điều kiện có ký tự đại diện|dem ky tu dai dien;wildcard count|3|Bạn cần đếm các mã LOT bắt đầu bằng tiền tố QC trong danh sách.
conditional|SUMIFS date range|tính tổng theo điều kiện ngày bắt đầu và ngày kết thúc|tong theo khoang ngay;sumifs date|3|Bạn cần tính tổng sản lượng từ ngày đầu tuần đến ngày cuối tuần.
conditional|AVERAGEIFS multiple criteria|tính trung bình khi đồng thời thỏa nhiều điều kiện|trung binh nhieu dieu kien;averageifs|4|Bạn cần tính thời gian xử lý trung bình của line L1 trong ca đêm.
conditional|MAXIFS multiple criteria|tìm giá trị lớn nhất khi đồng thời thỏa nhiều điều kiện|max nhieu dieu kien;maxifs|4|Bạn cần tìm số lỗi cao nhất của một mã sản phẩm trong một tháng cụ thể.
lookup|VLOOKUP approximate|tra cứu gần đúng theo cột đầu đã sắp xếp|vlookup gan dung;tra nguong|3|Bạn cần đổi điểm số thành mức xếp loại dựa trên bảng ngưỡng tăng dần.
lookup|INDEX two-way|tra cứu giao điểm hàng và cột bằng INDEX|tra cuu hai chieu;index hai chieu|4|Bạn cần lấy chỉ tiêu tại giao điểm của mã sản phẩm và tháng trong ma trận.
lookup|MATCH wildcard|tìm vị trí bằng mẫu có ký tự đại diện|match wildcard;tim vi tri mau|4|Bạn chỉ nhớ một phần mã lô và cần tìm vị trí bản ghi phù hợp.
lookup|VLOOKUP exact|tra cứu khớp chính xác với đối số FALSE hoặc 0|vlookup chinh xac;exact lookup|2|Bạn cần lấy tên nhà cung cấp theo mã và không chấp nhận kết quả gần đúng.
lookup|XLOOKUP search mode|điều khiển hướng tìm kiếm trong XLOOKUP|xlookup tim tu cuoi;search mode|4|Mã nhân viên xuất hiện nhiều lần và bạn cần lấy bản ghi mới nhất ở cuối danh sách.
text|CONCAT|nối nhiều chuỗi hoặc vùng thành một chuỗi|noi chuoi;concat|2|Bạn cần ghép mã nhà máy, mã line và mã ca thành một mã định danh.
text|TEXTBEFORE|lấy phần văn bản nằm trước dấu phân cách|lay truoc dau tach;text before|3|Mã LOT có dạng nhà máy-gày-thứ tự và bạn cần lấy phần nhà máy.
text|TEXTAFTER|lấy phần văn bản nằm sau dấu phân cách|lay sau dau tach;text after|3|Địa chỉ email có tên và tên miền, bạn cần lấy phần tên miền.
text|TEXTSPLIT|tách chuỗi thành nhiều cột hoặc hàng theo dấu phân cách|tach chuoi thanh mang;text split|4|Một ô chứa nhiều mã lỗi ngăn cách bằng dấu chấm phẩy và bạn cần tách thành từng cột.
text|REPT|lặp lại một chuỗi văn bản số lần chỉ định|lap chuoi;repeat text|2|Bạn cần tạo thanh tiến độ ký tự trong một ô dựa trên tỷ lệ hoàn thành.
date-time|HOUR|trích xuất giờ từ giá trị thời gian|lay gio;trich gio|1|Bạn cần phân loại giao dịch theo giờ phát sinh.
date-time|MINUTE|trích xuất phút từ giá trị thời gian|lay phut;trich phut|1|Bạn cần lấy phút trong timestamp để phân tích thời gian chờ.
date-time|SECOND|trích xuất giây từ giá trị thời gian|lay giay;trich giay|2|Bạn cần tách thành phần giây từ thời điểm ghi nhận máy.
date-time|TIME|tạo giá trị thời gian từ giờ phút và giây|tao gia tri gio;time function|2|Ba cột giờ phút giây cần được ghép thành một giá trị thời gian hợp lệ.
date-time|YEARFRAC|tính phần năm giữa hai ngày theo cơ sở ngày chỉ định|phan nam;year fraction|4|Bạn cần tính thời gian làm việc dưới dạng số năm thập phân để tính thâm niên.
dynamic-array|DROP|loại bỏ một số hàng hoặc cột đầu hay cuối của mảng|bo hang cot;drop array|4|Kết quả nhập có hai dòng tiêu đề thừa và bạn cần bỏ chúng khỏi mảng trả về.
dynamic-array|BYROW|áp dụng một phép tính LAMBDA cho từng hàng của mảng|tinh theo tung hang;by row|5|Bạn cần tính tổng từng dòng của ma trận kiểm tra và trả về một cột kết quả.
dynamic-array|BYCOL|áp dụng một phép tính LAMBDA cho từng cột của mảng|tinh theo tung cot;by column|5|Bạn cần tính số ô đạt theo từng cột ca làm việc trong một ma trận.
dynamic-array|REDUCE|gộp các phần tử của mảng thành một kết quả tích lũy bằng LAMBDA|gop tich luy;reduce lambda|5|Bạn cần cộng dồn một mảng theo quy tắc tùy chỉnh trong một công thức duy nhất.
dynamic-array|SCAN|trả về các kết quả trung gian của phép tính tích lũy trên mảng|tich luy tung buoc;scan lambda|5|Bạn cần tạo số dư tồn kho sau từng giao dịch nhập xuất theo thứ tự.
cleaning|TRIM nonbreaking space|xử lý khoảng trắng không ngắt thường dính vào dữ liệu nhập ngoài|nonbreaking space;char 160|4|Tên nhà cung cấp nhìn không có khoảng trắng thừa nhưng vẫn không khớp do ký tự khoảng trắng đặc biệt.
cleaning|CLEAN control characters|loại bỏ ký tự điều khiển không in được khỏi chuỗi|ky tu dieu khien;control characters|3|Dữ liệu copy từ hệ thống có ký tự xuống dòng ẩn làm mã không khớp.
cleaning|TEXT TO COLUMNS fixed width|tách dữ liệu theo vị trí cố định thay vì dấu phân cách|fixed width;tach do rong co dinh|3|File text có mã, ngày và số lượng nằm ở các vị trí ký tự cố định.
cleaning|REMOVE DUPLICATES multiple columns|loại trùng dựa trên tổ hợp nhiều cột được chọn|trung nhieu cot;composite duplicate|3|Hai dòng chỉ được xem là trùng khi cả mã nhân viên, ngày và ca đều giống nhau.
cleaning|ADVANCED FILTER|lọc dữ liệu bằng vùng điều kiện và có thể sao chép kết quả sang nơi khác|advanced filter;loc nang cao|4|Bạn cần lọc đồng thời nhiều điều kiện OR và xuất kết quả sang vùng riêng.
excel-table|TABLE TOTAL ROW CUSTOM|chọn phép tổng hợp phù hợp cho từng cột trong hàng tổng Table|custom total row;phep tinh hang tong|3|Hàng tổng cần tính tổng số lượng nhưng đếm số mã LOT ở cột khác.
excel-table|TABLE FILTER CRITERIA|lọc dữ liệu Table theo điều kiện tại tiêu đề cột|table filter;loc du lieu table|2|Bạn cần chỉ hiển thị các bản ghi có trạng thái Chưa đạt trong Table.
excel-table|TABLE COLUMN INSERT|thêm cột mới bên trong Table để bảng tự mở rộng cấu trúc|chen cot table;insert table column|2|Bạn cần thêm cột Người kiểm tra giữa hai cột hiện có mà vẫn giữ Table.
excel-table|TABLE CALCULATED COLUMN EXCEPTION|xử lý trường hợp một ô trong calculated column có công thức khác quy tắc chung|calculated column exception;ngoai le cot cong thuc|4|Một dòng cần công thức ngoại lệ nhưng Excel liên tục tự đồng bộ công thức cả cột.
excel-table|TABLE NAME IN FORMULA|sử dụng tên Table làm tham chiếu nguồn trong công thức|table name formula;tham chieu ten table|3|Bạn cần viết công thức tổng hợp trên bảng nguồn mà không dùng địa chỉ ô cố định.
pivot|PIVOT FIELD SETTINGS|đổi cách tổng hợp hoặc định dạng số của trường trong Values|field settings;thiet lap truong|2|Pivot đang đếm số dòng nhưng bạn cần đổi sang tính tổng số lượng.
pivot|PIVOT SHOW DETAILS|mở dữ liệu chi tiết bằng thao tác nhấp đúp vào giá trị tổng hợp|show details;hien chi tiet|3|Bạn cần xem những giao dịch nào tạo nên tổng doanh thu của một cửa hàng.
pivot|PIVOT VALUE FILTER|lọc nhóm trong PivotTable dựa trên giá trị tổng hợp|value filter;loc theo gia tri|3|Bạn chỉ muốn hiển thị cửa hàng có doanh thu lớn hơn 100 triệu.
pivot|PIVOT LABEL FILTER|lọc nhãn trong PivotTable theo điều kiện văn bản|label filter;loc nhan|2|Bạn chỉ muốn xem các mã sản phẩm có tên bắt đầu bằng SP.
pivot|PIVOT GRAND TOTALS|bật tắt tổng cộng theo hàng hoặc cột trong PivotTable|grand totals;tong cong pivot|2|Báo cáo cần bỏ tổng cộng theo cột nhưng vẫn giữ tổng cộng theo hàng.
dashboard|SCATTER CHART|biểu đồ phân tán thể hiện mối quan hệ giữa hai biến số|bieu do phan tan;scatter|3|Bạn cần kiểm tra mối quan hệ giữa số giờ đào tạo và tỷ lệ lỗi.
dashboard|AREA CHART|biểu đồ vùng nhấn mạnh quy mô thay đổi theo thời gian|bieu do vung;area|2|Bạn muốn thể hiện tổng sản lượng tích lũy theo tháng qua diện tích biểu đồ.
dashboard|STACKED COLUMN|biểu đồ cột chồng thể hiện tổng và thành phần của từng nhóm|cot chong;stacked column|3|Bạn cần so sánh tổng sản lượng từng line đồng thời thể hiện phần đạt và không đạt.
dashboard|100 PERCENT STACKED|biểu đồ chồng chuẩn hóa từng cột thành 100 phần trăm|cot chong 100 phan tram;100 percent stacked|3|Bạn cần so sánh tỷ lệ lỗi giữa các nhà máy dù tổng sản lượng khác nhau.
dashboard|COMBO SECONDARY AXIS|kết hợp hai chuỗi khác đơn vị đo bằng trục phụ|combo truc phu;secondary axis combo|4|Bạn muốn hiển thị số lượng sản phẩm bằng cột và tỷ lệ lỗi bằng đường trên cùng biểu đồ.
power-query|PROMOTE HEADERS FIRST ROW|đưa dòng đầu tiên của bảng thành tên cột trong query|first row as headers;promote headers|1|Dữ liệu CSV mở vào Power Query có tiêu đề nằm ở dòng đầu tiên.
power-query|DEMOTE HEADERS|chuyển tên cột hiện tại thành dòng dữ liệu đầu tiên|demote headers;use headers as first row|3|Bạn cần đưa tên cột trở lại thành dữ liệu trước khi xuất một cấu trúc đặc biệt.
power-query|UNPIVOT OTHER COLUMNS|giữ các cột định danh và chuyển tất cả cột còn lại thành Attribute Value|unpivot other columns;bo cot khac|4|Nguồn mỗi tháng thêm một cột mới và bạn muốn tự động chuyển mọi cột tháng thành dòng.
power-query|MERGE FUZZY MATCH|ghép bảng theo mức độ tương đồng văn bản thay vì chỉ khớp tuyệt đối|fuzzy merge;ghep gan dung|5|Tên nhà cung cấp giữa hai file có sai khác nhỏ về chính tả và cần ghép theo độ tương đồng.
power-query|PARAMETER|tạo giá trị đầu vào có thể thay đổi để điều khiển query|tham so query;parameter|3|Bạn muốn thay đổi đường dẫn thư mục nguồn mà không sửa nhiều bước M.
vba|FOR NEXT|lặp qua dãy số bằng biến đếm trong VBA|vong lap for next;for next|2|Macro cần duyệt từ dòng 2 đến dòng cuối cùng để kiểm tra từng bản ghi.
vba|DO UNTIL|lặp cho đến khi điều kiện trở thành đúng|lap den khi;do until|3|Macro tiếp tục đọc dữ liệu cho đến khi gặp ô trống đầu tiên.
vba|SET OBJECT|gán một biến đối tượng bằng từ khóa Set|gan bien doi tuong;set|3|Bạn khai báo biến Worksheet và cần gán nó tới sheet dữ liệu.
vba|LAST USED ROW|xác định dòng cuối có dữ liệu trước khi chạy vòng lặp|dong cuoi du lieu;last row|3|Macro cần tự tìm dòng cuối thay vì cố định phạm vi đến dòng 1000.
vba|ARRAY|lưu nhiều giá trị trong một biến dạng mảng để xử lý theo lô|mang vba;array variable|4|Macro cần đọc hàng chục nghìn ô vào bộ nhớ để giảm thao tác truy cập worksheet.
workflow|RECONCILIATION BY KEY|đối soát hai nguồn theo khóa ghép thay vì chỉ so tổng|doi soat theo khoa;key reconciliation|4|Hai báo cáo có cùng tổng tiền nhưng có thể lệch giao dịch và cần tìm đúng bản ghi khác nhau.
workflow|DUPLICATE GRAIN|phát hiện một bảng có nhiều dòng cho mức chi tiết lẽ ra phải duy nhất|trung grain;duplicate business key|4|Bảng danh mục quy định mỗi mã sản phẩm chỉ có một dòng nhưng dữ liệu nhận về có nhiều dòng.
workflow|INPUT CONTRACT|quy định cấu trúc và điều kiện hợp lệ của file đầu vào|quy uoc dau vao;input specification|3|Bạn nhận file từ nhiều bộ phận và cần thống nhất tên cột, kiểu dữ liệu và định dạng.
workflow|EXCEPTION REPORT|báo cáo riêng các bản ghi không đạt quy tắc kiểm tra|bao cao ngoai le;exception list|3|Bạn cần tách các dòng thiếu mã, sai ngày hoặc sai định dạng để bộ phận nguồn sửa.
workflow|REPRODUCIBLE REFRESH|đảm bảo cùng nguồn và cùng quy tắc cho ra kết quả nhất quán khi refresh|refresh lap lai;reproducibility|4|Bạn cần chứng minh workbook chạy lại tháng sau vẫn cho cùng kết quả với cùng dữ liệu nguồn.
shortcuts|CTRL+SHIFT+END|mở rộng vùng chọn đến ô cuối cùng đang được sử dụng trên worksheet|chon den cuoi sheet;select to last used cell|3|Bạn cần chọn toàn bộ vùng dữ liệu đang sử dụng để sao chép sang workbook khác.
shortcuts|CTRL+BACKSPACE|đưa màn hình về ô đang hoạt động khi vùng khác đang được chọn|quay ve o hien hanh;active cell view|2|Bạn chọn một vùng rất lớn và muốn cuộn màn hình về ô hiện hành mà không bỏ vùng chọn.
basic-functions|CORREL|tính hệ số tương quan giữa hai tập dữ liệu số|he so tuong quan;correlation|4|Bạn cần đo mức độ liên hệ tuyến tính giữa sản lượng và số lỗi theo ngày.
basic-functions|SUMSQ|tính tổng bình phương các giá trị trong một vùng|tong binh phuong;sumsq|3|Bạn cần tính tổng bình phương sai lệch để phục vụ phân tích thống kê.
basic-functions|GEOMEAN|tính trung bình nhân của tập hợp các số dương|trung binh nhan;geometric mean|4|Bạn cần tính tốc độ tăng trưởng bình quân qua nhiều kỳ liên tiếp.
conditional|AND array logic|kiểm tra đồng thời nhiều điều kiện logic trên từng bản ghi|and logic;dong thoi dieu kien|2|Một dòng chỉ được đánh dấu hợp lệ khi mã, ngày và số lượng đều đạt quy tắc.
conditional|OR array logic|kiểm tra ít nhất một trong nhiều điều kiện logic đúng|or logic;mot trong cac dieu kien|2|Một bản ghi cần được gắn cờ nếu lỗi thuộc nhóm ngoại quan hoặc kích thước.
conditional|CHOOSE with MATCH mapping|kết hợp MATCH và CHOOSE để ánh xạ mã thành nhãn theo danh sách|choose match mapping;anh xa ma|4|Mã trạng thái 1 2 3 cần trả về ba nhãn tương ứng theo bảng quy ước cố định.
lookup|LOOKUP last nonblank|tìm giá trị cuối cùng khác rỗng trong một vùng theo mẫu LOOKUP|last nonblank;gia tri cuoi khong rong|4|Bạn cần lấy kết quả kiểm tra gần nhất trong một hàng lịch sử có các ô trống xen kẽ.
lookup|INDEX return entire row|trả về toàn bộ hàng dữ liệu tương ứng với vị trí tìm được|index entire row;tra ve ca dong|4|Bạn tìm thấy mã LOT và cần lấy đồng thời ngày, line, ca và trạng thái trên cùng dòng.
text|SUBSTITUTE nth occurrence|thay thế một lần xuất hiện cụ thể của chuỗi con bằng đối số instance_num|substitute occurrence;thay lan xuat hien|4|Chuỗi mã có nhiều dấu gạch ngang nhưng bạn chỉ muốn thay dấu gạch ngang thứ hai.
text|LEFT fixed width|lấy số ký tự cố định tính từ bên trái chuỗi|left fixed width;lay ky tu ben trai|1|Mã sản phẩm luôn có tiền tố nhà máy gồm ba ký tự đầu tiên.
date-time|DATE function normalization|tạo ngày hợp lệ từ các thành phần năm tháng ngày riêng biệt|date normalization;tao ngay tu thanh phan|2|File nguồn có năm tháng ngày ở ba cột và cần tạo một trường ngày chuẩn.
date-time|TIMEVALUE|chuyển chuỗi thời gian thành giá trị thời gian Excel|timevalue;doi text thanh gio|3|Thời điểm nhận hàng được nhập dạng văn bản và cần tính khoảng thời gian xử lý.
dynamic-array|FILTER include array|lọc mảng theo một mảng điều kiện TRUE FALSE tương ứng|filter include;loc mang dieu kien|3|Bạn cần trả về tất cả dòng có trạng thái NG mà không dùng AutoFilter.
dynamic-array|SORTBY multiple keys|sắp xếp mảng theo một hoặc nhiều mảng khóa độc lập|sortby;sap xep nhieu khoa|4|Bạn cần sắp xếp theo line trước rồi theo ngày giảm dần mà không thay đổi bảng nguồn.
cleaning|REMOVE BLANK ROWS POWER QUERY|loại bỏ các dòng trống trong query trước khi tải kết quả|remove blank rows;bo dong trong query|2|File nguồn có các dòng trống xen giữa dữ liệu và cần loại bỏ trước khi append.
cleaning|ERROR CHECK FORMULAS|dùng ISERROR hoặc ISERR để phát hiện công thức trả lỗi|error check;kiem tra loi cong thuc|3|Bạn cần tạo cột kiểm tra để đánh dấu bản ghi có kết quả tính toán lỗi.
excel-table|TABLE TOTAL ROW COUNT NUMBERS|đếm các ô số trong cột bằng lựa chọn Count Numbers của hàng tổng|count numbers;dem o so table|2|Cột số lượng có ô trống và bạn cần đếm riêng số ô đã có dữ liệu dạng số.
excel-table|TABLE SLICER|thêm bộ lọc trực quan dạng nút cho Excel Table|table slicer;bo loc truc quan table|3|Người dùng cần lọc nhanh theo ca bằng các nút bấm thay vì danh sách thả xuống.
pivot|PIVOT BLANK CELL DISPLAY|thiết lập nội dung hiển thị thay cho ô trống trong PivotTable|for empty cells show;hien thi o trong pivot|2|Báo cáo Pivot cần hiển thị số 0 thay vì ô trống ở những tổ hợp chưa phát sinh.
pivot|PIVOT PRESERVE FORMATTING|giữ định dạng ô khi làm mới PivotTable|preserve formatting;giu dinh dang pivot|3|Sau mỗi lần Refresh, màu nền và định dạng số tùy chỉnh của báo cáo không được mất.
dashboard|CHART DATA LABELS FROM CELLS|lấy nhãn dữ liệu biểu đồ trực tiếp từ một vùng ô|data labels from cells;nhan tu o|4|Bạn muốn nhãn trên biểu đồ hiển thị tên KPI tùy chỉnh thay vì chỉ giá trị số.
dashboard|CHART HIDDEN AND EMPTY CELLS|cấu hình cách biểu đồ xử lý dữ liệu ẩn và ô trống|hidden empty cells;du lieu an bieu do|3|Bạn lọc ẩn một số dòng nguồn nhưng cần quyết định biểu đồ có tiếp tục hiển thị chúng hay không.
power-query|DETECT DATA TYPE|nhận diện và gán kiểu dữ liệu phù hợp cho từng cột trong query|detect data type;nhan dien kieu du lieu|2|Một cột ngày đang được đọc thành văn bản và cần chuyển về kiểu Date.
power-query|REMOVE ERRORS|loại bỏ các dòng có lỗi trong cột được chọn|remove errors;loai dong loi|2|Một số dòng không chuyển được kiểu số và bạn cần tách hoặc loại chúng theo quy tắc xử lý.
power-query|KEEP ERRORS|giữ lại riêng các dòng phát sinh lỗi để điều tra|keep errors;giu dong loi|3|Bạn cần lập danh sách các bản ghi lỗi chuyển kiểu để gửi lại bộ phận cung cấp dữ liệu.
vba|FUNCTION PROCEDURE|tạo thủ tục Function trả về một giá trị để sử dụng trong công thức hoặc mã khác|function procedure;ham vba|3|Bạn muốn đóng gói quy tắc tính điểm thành hàm VBA có thể gọi lại.
vba|BYREF BYVAL|quy định đối số truyền vào thủ tục theo tham chiếu hoặc theo giá trị|byref byval;truyen tham so|5|Thủ tục thay đổi biến của chương trình gọi và bạn cần kiểm soát việc thay đổi đó.
vba|WORKSHEETFUNCTION|gọi hàm worksheet có sẵn của Excel từ mã VBA|worksheetfunction;goi ham excel trong vba|3|Macro cần dùng hàm CountIf của Excel để kiểm tra số bản ghi thỏa điều kiện.
workflow|RELEASE CHECKLIST|danh sách kiểm tra bắt buộc trước khi phát hành báo cáo chính thức|release checklist;kiem tra truoc phat hanh|3|Trước khi gửi báo cáo tuần, bạn cần xác nhận nguồn, số liệu, công thức và thời điểm cập nhật.
workflow|DATA OWNER|vai trò chịu trách nhiệm về định nghĩa và chất lượng của một tập dữ liệu|data owner;chu so huu du lieu|3|Có tranh chấp về định nghĩa chỉ tiêu và cần xác định bộ phận chịu trách nhiệm quyết định.
workflow|AUDIT TRAIL|dấu vết có thể kiểm tra về nguồn, thay đổi và xử lý dữ liệu|audit trail;vet kiem toan|4|Quản lý yêu cầu chứng minh một con số trên báo cáo được tạo ra từ dữ liệu nào và qua các bước nào.
shortcuts|CTRL+PAGEUP PAGEDOWN|chuyển nhanh giữa các worksheet trong workbook|ctrl pageup;ctrl pagedown;doi worksheet|1|Workbook có nhiều sheet theo tháng và bạn cần chuyển sheet mà không dùng chuột.
shortcuts|ALT+F1|tạo biểu đồ nhúng nhanh từ vùng dữ liệu đang chọn|alt f1;quick chart|2|Bạn đã chọn bảng tổng hợp lỗi theo line và cần tạo biểu đồ ngay trên sheet.
shortcuts|CTRL+T|chuyển vùng dữ liệu thành Excel Table|ctrl t;create table|1|Dữ liệu kiểm tra tăng thêm mỗi ngày và cần tự mở rộng công thức cùng bộ lọc.
basic-functions|STDEV.S|tính độ lệch chuẩn mẫu của tập dữ liệu|standard deviation sample;do lech chuan mau|4|Bạn cần đo mức phân tán của thời gian kiểm tra từ một mẫu sản phẩm.
basic-functions|VAR.S|tính phương sai mẫu của tập dữ liệu|sample variance;phuong sai mau|4|Bạn cần tính phương sai thời gian xử lý giữa các ca dựa trên dữ liệu mẫu.
basic-functions|QUARTILE.INC|trả về tứ phân vị của tập dữ liệu bao gồm các điểm biên|quartile inc;tu phan vi|4|Bạn cần xác định ngưỡng phân vị 75 phần trăm của thời gian xử lý.
basic-functions|PERCENTILE.INC|trả về phân vị k của tập dữ liệu bao gồm các điểm biên|percentile inc;phan vi|4|Bạn cần xác định mức thời gian mà 90 phần trăm lô kiểm tra không vượt quá.
conditional|SUMPRODUCT multiple criteria|tính tổng tích có điều kiện với nhiều mảng điều kiện|sumproduct nhieu dieu kien;multiple criteria|4|Bạn cần tổng số lượng NG của một line trong một khoảng ngày mà không tạo cột phụ.
conditional|COUNTIFS distinct combination|đếm số dòng thỏa đồng thời nhiều điều kiện độc lập|countifs nhieu dieu kien;dem dong nhieu dieu kien|2|Bạn cần đếm số bản ghi của line A trong ca đêm có trạng thái NG.
conditional|SUMIFS wildcard criteria|cộng dữ liệu theo điều kiện ký tự đại diện|sumifs wildcard;sumifs ky tu dai dien|3|Mã lỗi có tiền tố DIM và hậu tố thay đổi, bạn cần cộng toàn bộ nhóm lỗi này.
conditional|AVERAGEIFS date period|tính trung bình theo nhiều điều kiện, gồm khoảng ngày|averageifs date range;trung binh theo khoang ngay|3|Bạn cần tính thời gian kiểm tra trung bình của một line trong tuần hiện tại.
lookup|XMATCH exact reverse search|tìm vị trí khớp chính xác và có thể tìm từ cuối lên đầu trong Microsoft 365|xmatch reverse;tim nguoc xmatch|4|Mã LOT xuất hiện nhiều lần và bạn cần tìm vị trí của lần ghi nhận cuối cùng.
lookup|XLOOKUP not found result|chỉ định giá trị trả về khi không tìm thấy khóa trong Microsoft 365|xlookup if not found;gia tri neu khong tim thay|3|Khi mã nhân viên không tồn tại trong danh mục, báo cáo cần hiện “Chưa phân công”.
lookup|VLOOKUP column index limitation|nhận biết giới hạn chỉ số cột cố định của VLOOKUP|vlookup column index;gioi han cot vlookup|3|Bạn chèn cột vào giữa bảng tra cứu và công thức VLOOKUP cũ trả sai trường dữ liệu.
lookup|MATCH approximate ascending|tìm vị trí giá trị gần đúng trong danh sách được sắp xếp tăng dần|match approximate ascending;match gan dung tang dan|4|Bạn cần xếp loại điểm theo các ngưỡng tăng dần đã được sắp xếp.
text|TEXTJOIN ignore empty|ghép nhiều chuỗi với dấu phân cách và tùy chọn bỏ qua ô trống|textjoin ignore empty;ghep chuoi bo qua rong|3|Bạn ghép mã line, ca và máy thành một mã định danh nhưng có trường có thể để trống.
text|NUMBERVALUE locale conversion|chuyển văn bản thành số theo dấu thập phân và dấu phân nhóm chỉ định|numbervalue;doi text thanh so theo locale|4|Dữ liệu xuất từ hệ thống dùng dấu phẩy thập phân nhưng Excel đang hiểu theo thiết lập khác.
text|EXACT case sensitive|so sánh hai chuỗi và phân biệt chữ hoa chữ thường|exact;so sanh phan biet hoa thuong|2|Bạn cần phát hiện mã kiểm tra khác nhau chỉ ở chữ hoa và chữ thường.
text|TEXT format code|chuyển giá trị số hoặc ngày thành chuỗi theo mã định dạng|text function format;ma dinh dang text|2|Bạn cần tạo nhãn tháng năm từ ngày kiểm tra để ghép vào mã báo cáo.
date-time|NETWORKDAYS.INTL weekend mask|đếm ngày làm việc với mẫu ngày nghỉ cuối tuần tùy chỉnh|networkdays intl;lich lam viec tuy chinh|4|Nhà máy làm việc theo lịch nghỉ riêng và bạn cần tính số ngày làm việc giữa hai mốc.
date-time|WORKDAY.INTL weekend mask|tính ngày hoàn thành sau số ngày làm việc với lịch cuối tuần tùy chỉnh|workday intl;ngay lam viec tuy chinh|4|Bạn cần dự báo ngày hoàn tất CAPA sau 5 ngày làm việc theo lịch ca hành chính.
date-time|EOMONTH reporting period|trả về ngày cuối tháng sau hoặc trước một số tháng|eomonth;cuoi thang bao cao|2|Bạn cần xác định ngày kết thúc kỳ báo cáo tháng từ một ngày bất kỳ.
date-time|WEEKNUM return type|xác định số thứ tự tuần trong năm theo quy ước ngày bắt đầu tuần|weeknum;so tuan trong nam|2|Báo cáo tuần phải thống nhất tuần bắt đầu từ thứ Hai thay vì Chủ nhật.
cleaning|POWER QUERY REPLACE ERRORS WITH NULL|thay giá trị lỗi trong query bằng null theo quy tắc làm sạch|replace errors null;thay loi bang null|3|Cột số lượng có lỗi chuyển kiểu và bạn muốn thay lỗi bằng null trước bước tổng hợp.
cleaning|POWER QUERY FILL UP|điền giá trị từ dòng bên dưới vào các ô null phía trên|fill up;dien nguoc tu duoi len|3|Bảng nguồn có tiêu đề nhóm nằm ở dòng cuối mỗi nhóm và cần điền ngược lên các dòng phía trên.
cleaning|POWER QUERY SPLIT BY POSITIONS|tách cột văn bản theo vị trí ký tự cố định trong Power Query|split by positions;tach theo vi tri|3|Mã truy xuất có cấu trúc cố định và cần tách nhà máy, ngày cùng số thứ tự theo vị trí.
cleaning|POWER QUERY GROUP BY ALL ROWS|nhóm dữ liệu và giữ lại bảng con của từng nhóm trong Power Query|group by all rows;group by all rows pq|4|Bạn cần gom từng LOT thành một bảng con để kiểm tra lịch sử chi tiết thay vì chỉ tính tổng.
excel-table|STRUCTURED REFERENCE THIS ROW|tham chiếu giá trị cùng hàng bằng ký hiệu @ trong công thức Table|this row structured reference;tham chieu dong hien tai|3|Cột kiểm tra cần so sánh số lượng thực tế với target trên cùng một dòng Table.
excel-table|TABLE RESIZE|thay đổi phạm vi Excel Table để bao gồm hoặc loại trừ các dòng cột|resize table;doi kich thuoc table|2|Bạn dán dữ liệu mới bên dưới nhưng vùng Table không tự nhận hết các dòng.
excel-table|TABLE CONVERT TO RANGE|chuyển Excel Table trở lại vùng ô thông thường mà vẫn giữ dữ liệu|convert table to range;doi table thanh range|2|Bạn cần gửi dữ liệu tĩnh cho hệ thống không hỗ trợ định dạng Table.
excel-table|TABLE COLUMN NAME REFERENCES|dùng tên tiêu đề cột trong structured reference thay cho địa chỉ ô|structured reference column name;ten cot table|2|Công thức báo cáo cần dễ đọc và không phụ thuộc vị trí cột thay đổi.
pivot|PIVOT CALCULATED FIELD|tạo trường tính toán từ các trường có sẵn trong PivotTable thông thường|calculated field;truong tinh toan pivot|4|Bạn cần tính tỷ lệ lỗi từ tổng NG và tổng kiểm tra trong PivotTable.
pivot|PIVOT GROUP NUMERIC BINS|nhóm trường số thành các khoảng giá trị trong PivotTable|group numeric bins;nhom khoang so pivot|3|Bạn cần phân nhóm thời gian xử lý thành các dải 0 đến 10, 10 đến 20 phút.
pivot|PIVOT SHOW VALUES AS RUNNING TOTAL|hiển thị giá trị dưới dạng tổng lũy kế theo một trường cơ sở|running total pivot;tong luy ke pivot|4|Biểu đồ cần thể hiện số lỗi lũy kế theo ngày trong tháng.
pivot|PIVOT DIFFERENCE FROM|hiển thị chênh lệch so với một mục hoặc kỳ cơ sở trong PivotTable|difference from pivot;chenh lech pivot|4|Bạn cần so sánh sản lượng từng tuần với tuần trước ngay trong Pivot.
pivot|PIVOT CALCULATE PERCENT OF ROW TOTAL|hiển thị từng giá trị dưới dạng phần trăm tổng hàng|percent of row total;phan tram tong hang|3|Báo cáo cần cho biết tỷ trọng từng loại lỗi trong tổng lỗi của mỗi line.
dashboard|KPI TARGET VARIANCE|thể hiện chênh lệch tuyệt đối giữa kết quả thực tế và mục tiêu KPI|target variance;chenh lech target|2|Dashboard cần hiển thị số lượng lỗi vượt hoặc thấp hơn ngưỡng mục tiêu.
dashboard|KPI STATUS THRESHOLDS|phân loại trạng thái KPI theo các ngưỡng định lượng rõ ràng|kpi thresholds;nguong trang thai kpi|3|Chỉ tiêu đạt, cảnh báo và không đạt phải được xác định bằng ngưỡng thống nhất.
dashboard|SPARKLINE WIN LOSS|dùng Win Loss Sparkline để biểu diễn kết quả đạt hoặc không đạt theo kỳ|win loss sparkline;sparkline dat khong dat|3|Bạn cần xem nhanh từng ngày có đạt mục tiêu sản lượng hay không trong một ô.
dashboard|CHART COMBO AXIS SCALE|kết hợp chuỗi dữ liệu khác đơn vị đo bằng trục phụ|combo secondary axis;truc phu bieu do ket hop|4|Sản lượng tính bằng chiếc và tỷ lệ lỗi tính bằng phần trăm cần hiển thị chung một biểu đồ.
dashboard|CHART SMALL MULTIPLES|chia biểu đồ thành các biểu đồ nhỏ cùng thang đo để so sánh nhóm|small multiples;bie u do nho nhieu nhom|5|Bạn cần so sánh xu hướng lỗi của nhiều line mà không chồng tất cả đường lên một biểu đồ.
power-query|APPEND QUERIES AS NEW|ghép nối các dòng từ nhiều query và tạo query kết quả mới|append as new;append query moi|2|Bạn cần hợp nhất dữ liệu ba tháng nhưng vẫn giữ nguyên các query nguồn.
power-query|MERGE JOIN KIND LEFT ANTI|giữ các dòng chỉ có ở bảng bên trái khi thực hiện Merge|left anti join;merge left anti|4|Bạn cần tìm những mã LOT có trong danh sách sản xuất nhưng chưa xuất hiện trong danh sách kiểm tra.
power-query|MERGE JOIN KIND FULL OUTER|giữ toàn bộ dòng từ cả hai bảng và ghép các khóa khớp nhau|full outer join;merge full outer|4|Bạn cần đối chiếu hai danh sách LOT để tìm mã chỉ có ở một bên và mã có ở cả hai.
power-query|GROUP BY SUM AND COUNT|nhóm dữ liệu đồng thời tính tổng và số lượng bản ghi|group by sum count;group by nhieu phep tinh|3|Bạn cần tổng hợp số lượng kiểm tra và số dòng lỗi theo line trong một bước.
power-query|CUSTOM COLUMN CONDITIONAL|tạo cột tùy chỉnh với biểu thức if then else trong Power Query|custom conditional column;cot dieu kien pq|3|Bạn cần phân loại kết quả thành OK, NG hoặc Review theo nhiều điều kiện.
power-query|QUERY DEPENDENCIES|xem sơ đồ quan hệ phụ thuộc giữa các query trong workbook|query dependencies;phu thuoc query|3|Workbook có nhiều query tham chiếu lẫn nhau và bạn cần xác định query đầu vào trước khi sửa.
power-query|PARAMETERIZED FILE PATH|dùng parameter để quản lý đường dẫn nguồn thay vì sửa từng query|parameter file path;tham so duong dan|4|Báo cáo chuyển từ thư mục tháng cũ sang tháng mới và cần đổi nguồn tại một vị trí.
power-query|FOLDER COMBINE SAMPLE TRANSFORM|điều chỉnh query mẫu dùng để biến đổi từng file trong quy trình Combine Files|sample file transform;query mau combine|4|Các file tháng có cùng cấu trúc nhưng cần chuẩn hóa tên cột và bỏ dòng tiêu đề lặp cho từng file.
power-query|SCHEMA DRIFT HANDLING|xử lý tình huống cấu trúc cột nguồn thay đổi giữa các lần làm mới|schema drift;thay doi schema|5|File tháng mới phát sinh thêm cột và quy trình refresh phải không bị hỏng.
power-query|PRIVACY LEVELS|thiết lập mức riêng tư nguồn dữ liệu để kiểm soát kết hợp nguồn|privacy levels;muc rieng tu nguon|4|Query kết hợp file nội bộ với một nguồn web và Power Query cảnh báo về quyền riêng tư.
power-query|LOAD TO DATA MODEL|nạp kết quả query vào Data Model thay vì chỉ tải thành bảng worksheet|load data model;nap data model|4|Dữ liệu có hàng trăm nghìn dòng vượt nhu cầu hiển thị trên sheet nhưng vẫn cần phân tích Pivot.
vba|WITH BLOCK|gom nhiều thao tác trên cùng một đối tượng vào khối With End With|with end with;with block|2|Macro cần định dạng nhiều thuộc tính của cùng một worksheet mà không lặp lại tên đối tượng.
vba|ON ERROR GOTO HANDLER|chuyển luồng thực thi đến nhãn xử lý lỗi trong VBA|on error goto;error handler|4|Macro nhập dữ liệu cần ghi nhận lỗi và khôi phục trạng thái ứng dụng thay vì dừng đột ngột.
vba|ENABLE EVENTS CONTROL|bật hoặc tắt Application.EnableEvents để tránh kích hoạt sự kiện lặp|enable events;application enableevents|4|Macro thay đổi ô liên tục và vô tình kích hoạt lại Worksheet_Change gây vòng lặp.
vba|SCREENUPDATING CONTROL|tạm tắt cập nhật màn hình khi macro xử lý nhiều thao tác|screenupdating;tat cap nhat man hinh|2|Macro định dạng hàng nghìn dòng chạy chậm do Excel liên tục vẽ lại màn hình.
vba|CALCULATION MANUAL MODE|chuyển chế độ tính toán sang thủ công trong quá trình xử lý lớn|calculation manual;manual calculation vba|4|Macro ghi hàng chục nghìn công thức và cần tránh tính lại workbook sau mỗi lần ghi.
vba|ARRAY BULK WRITE|ghi một mảng dữ liệu vào vùng ô trong một lần thay vì ghi từng ô|bulk array write;ghi mang mot lan|5|Macro cần xuất 50 nghìn dòng kết quả nhanh hơn bằng cách ghi mảng vào Range.
vba|WORKBOOK OPEN EVENT|tự động chạy thủ tục khi workbook được mở|workbook open;workbook open event|3|Khi mở file báo cáo, macro cần kiểm tra phiên bản dữ liệu và cập nhật thời điểm làm mới.
workflow|SOURCE TO REPORT LINEAGE|ghi nhận mối liên hệ từ nguồn dữ liệu đến chỉ tiêu trên báo cáo|data lineage;truy vet nguon bao cao|4|Người kiểm tra cần biết KPI trên dashboard lấy từ bảng nào và qua các bước xử lý nào.
workflow|RECONCILIATION CONTROL TOTAL|đối chiếu tổng số dòng hoặc tổng số lượng giữa nguồn và đầu ra|control total;doi chieu tong|3|Sau khi tổng hợp nhiều file, bạn cần chứng minh tổng số bản ghi không bị thiếu.
workflow|CHANGE LOG|ghi nhật ký thay đổi cấu trúc, công thức và quy tắc xử lý của workbook|change log;nhat ky thay doi|3|Nhiều người cùng duy trì báo cáo và cần biết ai đã thay đổi logic tính KPI.
workflow|DATA VALIDATION RULESET|xây dựng bộ quy tắc kiểm tra dữ liệu đầu vào trước khi xử lý|data validation rules;bo quy tac du lieu|3|Form nhập liệu cần chặn ngày ngoài kỳ, số lượng âm và mã line không hợp lệ.
workflow|EXCEPTION OWNERSHIP|gán người chịu trách nhiệm xử lý từng loại ngoại lệ dữ liệu|exception ownership;chu trach nhiem ngoai le|3|Báo cáo phát hiện LOT thiếu kết quả và cần phân công đúng bộ phận xác minh.
workflow|REPORTING CUTOFF TIME|xác định thời điểm chốt dữ liệu thống nhất cho một kỳ báo cáo|cutoff time;thoi diem chot du lieu|3|Các ca kết thúc khác giờ và báo cáo ngày cần quy định rõ thời điểm chốt.
workflow|METRIC DEFINITION|định nghĩa thống nhất tử số, mẫu số, phạm vi và kỳ đo của một chỉ tiêu|metric definition;dinh nghia chi so|4|Hai báo cáo tính tỷ lệ lỗi khác nhau vì dùng mẫu số và phạm vi LOT không giống nhau.
workflow|DATA GRAIN|xác định một dòng dữ liệu đại diện cho đối tượng hoặc sự kiện nào|data grain;cap do chi tiet du lieu|4|Trước khi nối bảng sản lượng với bảng kiểm tra, bạn cần xác định một dòng là một LOT hay một lần kiểm tra.
workflow|REFRESH FAILURE RECOVERY|thiết kế quy trình phát hiện và khôi phục khi làm mới dữ liệu thất bại|refresh failure recovery;phuc hoi refresh loi|4|Báo cáo phải giữ bản dữ liệu gần nhất đã xác nhận nếu lần refresh mới bị lỗi.
shortcuts|CTRL+ALT+V|mở Paste Special để chọn kiểu dán||2|Trong báo cáo QC/IPQC, bạn cần mở Paste Special để chọn kiểu dán để xử lý dữ liệu và kiểm tra kết quả.
shortcuts|CTRL+F1|thu gọn hoặc mở rộng Ribbon||2|Trong báo cáo QC/IPQC, bạn cần thu gọn hoặc mở rộng Ribbon để xử lý dữ liệu và kiểm tra kết quả.
shortcuts|CTRL+K|chèn siêu liên kết||2|Trong báo cáo QC/IPQC, bạn cần chèn siêu liên kết để xử lý dữ liệu và kiểm tra kết quả.
shortcuts|CTRL+SHIFT+5|định dạng phần trăm nhanh||2|Trong báo cáo QC/IPQC, bạn cần định dạng phần trăm nhanh để xử lý dữ liệu và kiểm tra kết quả.
shortcuts|CTRL+SHIFT+U|mở rộng hoặc thu gọn thanh công thức||3|Trong báo cáo QC/IPQC, bạn cần mở rộng hoặc thu gọn thanh công thức để xử lý dữ liệu và kiểm tra kết quả.
shortcuts|CTRL+9|ẩn các hàng đang chọn||2|Trong báo cáo QC/IPQC, bạn cần ẩn các hàng đang chọn để xử lý dữ liệu và kiểm tra kết quả.
shortcuts|CTRL+0|ẩn các cột đang chọn||2|Trong báo cáo QC/IPQC, bạn cần ẩn các cột đang chọn để xử lý dữ liệu và kiểm tra kết quả.
shortcuts|ALT+F8|mở hộp thoại Macro||3|Trong báo cáo QC/IPQC, bạn cần mở hộp thoại Macro để xử lý dữ liệu và kiểm tra kết quả.
basic-functions|TRIMMEAN|tính trung bình sau khi loại tỷ lệ giá trị ở hai đầu||5|Trong báo cáo QC/IPQC, bạn cần tính trung bình sau khi loại tỷ lệ giá trị ở hai đầu để xử lý dữ liệu và kiểm tra kết quả.
basic-functions|SKEW|đo độ lệch của phân phối dữ liệu||5|Trong báo cáo QC/IPQC, bạn cần đo độ lệch của phân phối dữ liệu để xử lý dữ liệu và kiểm tra kết quả.
basic-functions|KURT|đo độ nhọn của phân phối||5|Trong báo cáo QC/IPQC, bạn cần đo độ nhọn của phân phối để xử lý dữ liệu và kiểm tra kết quả.
basic-functions|MODE.MULT|trả về các giá trị xuất hiện thường xuyên nhất||4|Trong báo cáo QC/IPQC, bạn cần trả về các giá trị xuất hiện thường xuyên nhất để xử lý dữ liệu và kiểm tra kết quả.
basic-functions|CONFIDENCE.NORM|tính biên độ khoảng tin cậy cho trung bình||5|Trong báo cáo QC/IPQC, bạn cần tính biên độ khoảng tin cậy cho trung bình để xử lý dữ liệu và kiểm tra kết quả.
basic-functions|NORM.DIST|tính phân phối tích lũy hoặc mật độ chuẩn||5|Trong báo cáo QC/IPQC, bạn cần tính phân phối tích lũy hoặc mật độ chuẩn để xử lý dữ liệu và kiểm tra kết quả.
basic-functions|STDEV.P|tính độ lệch chuẩn của toàn bộ tổng thể||3|Trong báo cáo QC/IPQC, bạn cần tính độ lệch chuẩn của toàn bộ tổng thể để xử lý dữ liệu và kiểm tra kết quả.
basic-functions|VAR.P|tính phương sai của toàn bộ tổng thể||3|Trong báo cáo QC/IPQC, bạn cần tính phương sai của toàn bộ tổng thể để xử lý dữ liệu và kiểm tra kết quả.
conditional|SUMPRODUCT weighted average|áp dụng SUMPRODUCT weighted average trong xử lý và phân tích dữ liệu Excel||4|Trong báo cáo QC/IPQC, bạn cần áp dụng SUMPRODUCT weighted average trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
conditional|COUNTIFS not equal|áp dụng COUNTIFS not equal trong xử lý và phân tích dữ liệu Excel||3|Trong báo cáo QC/IPQC, bạn cần áp dụng COUNTIFS not equal trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
conditional|SUMIFS not equal|áp dụng SUMIFS not equal trong xử lý và phân tích dữ liệu Excel||3|Trong báo cáo QC/IPQC, bạn cần áp dụng SUMIFS not equal trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
conditional|AVERAGEIFS exclude zero|áp dụng AVERAGEIFS exclude zero trong xử lý và phân tích dữ liệu Excel||3|Trong báo cáo QC/IPQC, bạn cần áp dụng AVERAGEIFS exclude zero trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
conditional|COUNTIFS date and text|áp dụng COUNTIFS date and text trong xử lý và phân tích dữ liệu Excel||3|Trong báo cáo QC/IPQC, bạn cần áp dụng COUNTIFS date and text trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
conditional|SUMPRODUCT boolean mask|áp dụng SUMPRODUCT boolean mask trong xử lý và phân tích dữ liệu Excel||4|Trong báo cáo QC/IPQC, bạn cần áp dụng SUMPRODUCT boolean mask trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
conditional|SWITCH default|áp dụng SWITCH default trong xử lý và phân tích dữ liệu Excel||3|Trong báo cáo QC/IPQC, bạn cần áp dụng SWITCH default trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
conditional|IFERROR fallback|áp dụng IFERROR fallback trong xử lý và phân tích dữ liệu Excel||2|Trong báo cáo QC/IPQC, bạn cần áp dụng IFERROR fallback trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
lookup|INDEX MATCH two conditions|áp dụng INDEX MATCH two conditions trong xử lý và phân tích dữ liệu Excel||4|Trong báo cáo QC/IPQC, bạn cần áp dụng INDEX MATCH two conditions trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
lookup|XLOOKUP wildcard|áp dụng XLOOKUP wildcard trong xử lý và phân tích dữ liệu Excel||4|Trong báo cáo QC/IPQC, bạn cần áp dụng XLOOKUP wildcard trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
lookup|XMATCH binary ascending|áp dụng XMATCH binary ascending trong xử lý và phân tích dữ liệu Excel||5|Trong báo cáo QC/IPQC, bạn cần áp dụng XMATCH binary ascending trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
lookup|XMATCH binary descending|áp dụng XMATCH binary descending trong xử lý và phân tích dữ liệu Excel||5|Trong báo cáo QC/IPQC, bạn cần áp dụng XMATCH binary descending trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
lookup|LOOKUP last match|áp dụng LOOKUP last match trong xử lý và phân tích dữ liệu Excel||4|Trong báo cáo QC/IPQC, bạn cần áp dụng LOOKUP last match trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
lookup|VLOOKUP insert column risk|áp dụng VLOOKUP insert column risk trong xử lý và phân tích dữ liệu Excel||3|Trong báo cáo QC/IPQC, bạn cần áp dụng VLOOKUP insert column risk trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
lookup|MATCH approximate sorted|áp dụng MATCH approximate sorted trong xử lý và phân tích dữ liệu Excel||4|Trong báo cáo QC/IPQC, bạn cần áp dụng MATCH approximate sorted trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
text|TEXTSPLIT row delimiter|áp dụng TEXTSPLIT row delimiter trong xử lý và phân tích dữ liệu Excel; Microsoft 365||3|Trong báo cáo QC/IPQC, bạn cần áp dụng TEXTSPLIT row delimiter trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
text|TEXTAFTER instance|áp dụng TEXTAFTER instance trong xử lý và phân tích dữ liệu Excel; Microsoft 365||4|Trong báo cáo QC/IPQC, bạn cần áp dụng TEXTAFTER instance trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
text|TEXTBEFORE instance|áp dụng TEXTBEFORE instance trong xử lý và phân tích dữ liệu Excel; Microsoft 365||4|Trong báo cáo QC/IPQC, bạn cần áp dụng TEXTBEFORE instance trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
text|UNICHAR|áp dụng UNICHAR trong xử lý và phân tích dữ liệu Excel||3|Trong báo cáo QC/IPQC, bạn cần áp dụng UNICHAR trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
text|NUMBERVALUE separators|áp dụng NUMBERVALUE separators trong xử lý và phân tích dữ liệu Excel||4|Trong báo cáo QC/IPQC, bạn cần áp dụng NUMBERVALUE separators trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
text|REGEXEXTRACT|áp dụng REGEXEXTRACT trong xử lý và phân tích dữ liệu Excel; Microsoft 365||5|Trong báo cáo QC/IPQC, bạn cần áp dụng REGEXEXTRACT trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
date-time|DATEDIF months|áp dụng DATEDIF months trong xử lý và phân tích dữ liệu Excel||3|Trong báo cáo QC/IPQC, bạn cần áp dụng DATEDIF months trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
date-time|YEARFRAC basis|áp dụng YEARFRAC basis trong xử lý và phân tích dữ liệu Excel||4|Trong báo cáo QC/IPQC, bạn cần áp dụng YEARFRAC basis trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
date-time|NETWORKDAYS holidays|áp dụng NETWORKDAYS holidays trong xử lý và phân tích dữ liệu Excel||3|Trong báo cáo QC/IPQC, bạn cần áp dụng NETWORKDAYS holidays trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
date-time|WORKDAY holidays|áp dụng WORKDAY holidays trong xử lý và phân tích dữ liệu Excel||3|Trong báo cáo QC/IPQC, bạn cần áp dụng WORKDAY holidays trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
date-time|DATE serial|áp dụng DATE serial trong xử lý và phân tích dữ liệu Excel||2|Trong báo cáo QC/IPQC, bạn cần áp dụng DATE serial trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
dynamic-array|MAKEARRAY|áp dụng MAKEARRAY trong xử lý và phân tích dữ liệu Excel; Microsoft 365||5|Trong báo cáo QC/IPQC, bạn cần áp dụng MAKEARRAY trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
dynamic-array|ISOMITTED|áp dụng ISOMITTED trong xử lý và phân tích dữ liệu Excel; Microsoft 365||5|Trong báo cáo QC/IPQC, bạn cần áp dụng ISOMITTED trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
dynamic-array|MAP|áp dụng MAP trong xử lý và phân tích dữ liệu Excel; Microsoft 365||5|Trong báo cáo QC/IPQC, bạn cần áp dụng MAP trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
cleaning|PQ remove top rows|áp dụng PQ remove top rows trong xử lý và phân tích dữ liệu Excel||2|Trong báo cáo QC/IPQC, bạn cần áp dụng PQ remove top rows trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
cleaning|PQ remove alternate rows|áp dụng PQ remove alternate rows trong xử lý và phân tích dữ liệu Excel||3|Trong báo cáo QC/IPQC, bạn cần áp dụng PQ remove alternate rows trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
cleaning|PQ keep duplicates|áp dụng PQ keep duplicates trong xử lý và phân tích dữ liệu Excel||3|Trong báo cáo QC/IPQC, bạn cần áp dụng PQ keep duplicates trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
cleaning|PQ replace null|áp dụng PQ replace null trong xử lý và phân tích dữ liệu Excel||3|Trong báo cáo QC/IPQC, bạn cần áp dụng PQ replace null trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
cleaning|PQ extract prefix|áp dụng PQ extract prefix trong xử lý và phân tích dữ liệu Excel||3|Trong báo cáo QC/IPQC, bạn cần áp dụng PQ extract prefix trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
cleaning|PQ extract suffix|áp dụng PQ extract suffix trong xử lý và phân tích dữ liệu Excel||3|Trong báo cáo QC/IPQC, bạn cần áp dụng PQ extract suffix trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
cleaning|PQ remove errors column|áp dụng PQ remove errors column trong xử lý và phân tích dữ liệu Excel||3|Trong báo cáo QC/IPQC, bạn cần áp dụng PQ remove errors column trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
excel-table|TABLE total row average|áp dụng TABLE total row average trong xử lý và phân tích dữ liệu Excel||3|Trong báo cáo QC/IPQC, bạn cần áp dụng TABLE total row average trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
excel-table|TABLE banded rows|áp dụng TABLE banded rows trong xử lý và phân tích dữ liệu Excel||1|Trong báo cáo QC/IPQC, bạn cần áp dụng TABLE banded rows trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
excel-table|TABLE first column emphasis|áp dụng TABLE first column emphasis trong xử lý và phân tích dữ liệu Excel||2|Trong báo cáo QC/IPQC, bạn cần áp dụng TABLE first column emphasis trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
excel-table|TABLE last column emphasis|áp dụng TABLE last column emphasis trong xử lý và phân tích dữ liệu Excel||2|Trong báo cáo QC/IPQC, bạn cần áp dụng TABLE last column emphasis trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
excel-table|TABLE filter button visibility|áp dụng TABLE filter button visibility trong xử lý và phân tích dữ liệu Excel||2|Trong báo cáo QC/IPQC, bạn cần áp dụng TABLE filter button visibility trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
excel-table|TABLE structured column reference|áp dụng TABLE structured column reference trong xử lý và phân tích dữ liệu Excel||3|Trong báo cáo QC/IPQC, bạn cần áp dụng TABLE structured column reference trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
pivot|PIVOT show items without data|áp dụng PIVOT show items without data trong xử lý và phân tích dữ liệu Excel||4|Trong báo cáo QC/IPQC, bạn cần áp dụng PIVOT show items without data trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
pivot|PIVOT repeat all labels|áp dụng PIVOT repeat all labels trong xử lý và phân tích dữ liệu Excel||3|Trong báo cáo QC/IPQC, bạn cần áp dụng PIVOT repeat all labels trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
pivot|PIVOT timeline|áp dụng PIVOT timeline trong xử lý và phân tích dữ liệu Excel||3|Trong báo cáo QC/IPQC, bạn cần áp dụng PIVOT timeline trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
pivot|PIVOT change source|áp dụng PIVOT change source trong xử lý và phân tích dữ liệu Excel||3|Trong báo cáo QC/IPQC, bạn cần áp dụng PIVOT change source trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
pivot|PIVOT refresh on open|áp dụng PIVOT refresh on open trong xử lý và phân tích dữ liệu Excel||3|Trong báo cáo QC/IPQC, bạn cần áp dụng PIVOT refresh on open trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
pivot|PIVOT field list|áp dụng PIVOT field list trong xử lý và phân tích dữ liệu Excel||2|Trong báo cáo QC/IPQC, bạn cần áp dụng PIVOT field list trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
dashboard|KPI achievement percent|áp dụng KPI achievement percent trong xử lý và phân tích dữ liệu Excel||2|Trong báo cáo QC/IPQC, bạn cần áp dụng KPI achievement percent trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
dashboard|KPI absolute variance|áp dụng KPI absolute variance trong xử lý và phân tích dữ liệu Excel||2|Trong báo cáo QC/IPQC, bạn cần áp dụng KPI absolute variance trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
dashboard|KPI percentage variance|áp dụng KPI percentage variance trong xử lý và phân tích dữ liệu Excel||3|Trong báo cáo QC/IPQC, bạn cần áp dụng KPI percentage variance trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
dashboard|CHART axis min max|áp dụng CHART axis min max trong xử lý và phân tích dữ liệu Excel||3|Trong báo cáo QC/IPQC, bạn cần áp dụng CHART axis min max trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
dashboard|CHART error bars|áp dụng CHART error bars trong xử lý và phân tích dữ liệu Excel||4|Trong báo cáo QC/IPQC, bạn cần áp dụng CHART error bars trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
dashboard|CHART category sort|áp dụng CHART category sort trong xử lý và phân tích dữ liệu Excel||3|Trong báo cáo QC/IPQC, bạn cần áp dụng CHART category sort trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
dashboard|DASHBOARD filter sync|áp dụng DASHBOARD filter sync trong xử lý và phân tích dữ liệu Excel||4|Trong báo cáo QC/IPQC, bạn cần áp dụng DASHBOARD filter sync trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
power-query|PQ add index|áp dụng PQ add index trong xử lý và phân tích dữ liệu Excel||2|Trong báo cáo QC/IPQC, bạn cần áp dụng PQ add index trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
power-query|PQ conditional column|áp dụng PQ conditional column trong xử lý và phân tích dữ liệu Excel||2|Trong báo cáo QC/IPQC, bạn cần áp dụng PQ conditional column trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
power-query|PQ credentials|áp dụng PQ credentials trong xử lý và phân tích dữ liệu Excel||4|Trong báo cáo QC/IPQC, bạn cần áp dụng PQ credentials trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
power-query|PQ disable load|áp dụng PQ disable load trong xử lý và phân tích dữ liệu Excel||3|Trong báo cáo QC/IPQC, bạn cần áp dụng PQ disable load trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
power-query|PQ reference vs duplicate|áp dụng PQ reference vs duplicate trong xử lý và phân tích dữ liệu Excel||4|Trong báo cáo QC/IPQC, bạn cần áp dụng PQ reference vs duplicate trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
power-query|PQ keep top rows|áp dụng PQ keep top rows trong xử lý và phân tích dữ liệu Excel||2|Trong báo cáo QC/IPQC, bạn cần áp dụng PQ keep top rows trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
power-query|M Table.NestedJoin|áp dụng M Table.NestedJoin trong xử lý và phân tích dữ liệu Excel||5|Trong báo cáo QC/IPQC, bạn cần áp dụng M Table.NestedJoin trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
vba|ThisWorkbook vs ActiveWorkbook|áp dụng ThisWorkbook vs ActiveWorkbook trong xử lý và phân tích dữ liệu Excel||4|Trong báo cáo QC/IPQC, bạn cần áp dụng ThisWorkbook vs ActiveWorkbook trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
vba|VBA FileDialog|áp dụng VBA FileDialog trong xử lý và phân tích dữ liệu Excel||4|Trong báo cáo QC/IPQC, bạn cần áp dụng VBA FileDialog trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
vba|VBA RegExp validation|áp dụng VBA RegExp validation trong xử lý và phân tích dữ liệu Excel||5|Trong báo cáo QC/IPQC, bạn cần áp dụng VBA RegExp validation trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
vba|VBA AutoFilter|áp dụng VBA AutoFilter trong xử lý và phân tích dữ liệu Excel||4|Trong báo cáo QC/IPQC, bạn cần áp dụng VBA AutoFilter trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
vba|VBA SpecialCells visible|áp dụng VBA SpecialCells visible trong xử lý và phân tích dữ liệu Excel||4|Trong báo cáo QC/IPQC, bạn cần áp dụng VBA SpecialCells visible trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
vba|VBA ListObject|áp dụng VBA ListObject trong xử lý và phân tích dữ liệu Excel||4|Trong báo cáo QC/IPQC, bạn cần áp dụng VBA ListObject trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
vba|Workbook BeforeSave|áp dụng Workbook BeforeSave trong xử lý và phân tích dữ liệu Excel||5|Trong báo cáo QC/IPQC, bạn cần áp dụng Workbook BeforeSave trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
workflow|MASTER VS TRANSACTION DATA|áp dụng MASTER VS TRANSACTION DATA trong xử lý và phân tích dữ liệu Excel||3|Trong báo cáo QC/IPQC, bạn cần áp dụng MASTER VS TRANSACTION DATA trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
workflow|PRIMARY KEY UNIQUENESS|áp dụng PRIMARY KEY UNIQUENESS trong xử lý và phân tích dữ liệu Excel||3|Trong báo cáo QC/IPQC, bạn cần áp dụng PRIMARY KEY UNIQUENESS trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
workflow|FOREIGN KEY VALIDATION|áp dụng FOREIGN KEY VALIDATION trong xử lý và phân tích dữ liệu Excel||4|Trong báo cáo QC/IPQC, bạn cần áp dụng FOREIGN KEY VALIDATION trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
workflow|NULL ZERO DISTINCTION|áp dụng NULL ZERO DISTINCTION trong xử lý và phân tích dữ liệu Excel||3|Trong báo cáo QC/IPQC, bạn cần áp dụng NULL ZERO DISTINCTION trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
workflow|DATA CONTRACT SCHEMA|áp dụng DATA CONTRACT SCHEMA trong xử lý và phân tích dữ liệu Excel||4|Trong báo cáo QC/IPQC, bạn cần áp dụng DATA CONTRACT SCHEMA trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
workflow|DATA FRESHNESS|áp dụng DATA FRESHNESS trong xử lý và phân tích dữ liệu Excel||3|Trong báo cáo QC/IPQC, bạn cần áp dụng DATA FRESHNESS trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
workflow|RECONCILIATION TOLERANCE|áp dụng RECONCILIATION TOLERANCE trong xử lý và phân tích dữ liệu Excel||4|Trong báo cáo QC/IPQC, bạn cần áp dụng RECONCILIATION TOLERANCE trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
shortcuts|CTRL+SHIFT+8|áp dụng CTRL+SHIFT+8 trong xử lý và phân tích dữ liệu Excel||2|Trong báo cáo QC/IPQC, bạn cần áp dụng CTRL+SHIFT+8 trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
basic-functions|FISHER|chuyển hệ số tương quan thành biến đổi Fisher||5|Trong báo cáo QC/IPQC, bạn cần chuyển hệ số tương quan thành biến đổi Fisher để xử lý dữ liệu và kiểm tra kết quả.
lookup|XLOOKUP return multiple columns|áp dụng XLOOKUP return multiple columns trong xử lý và phân tích dữ liệu Excel; Microsoft 365||4|Trong báo cáo QC/IPQC, bạn cần áp dụng XLOOKUP return multiple columns trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
cleaning|PQ trim whitespace|áp dụng PQ trim whitespace trong xử lý và phân tích dữ liệu Excel||2|Trong báo cáo QC/IPQC, bạn cần áp dụng PQ trim whitespace trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
text|TEXTSPLIT column delimiter|áp dụng TEXTSPLIT column delimiter trong xử lý và phân tích dữ liệu Excel; Microsoft 365||3|Trong báo cáo QC/IPQC, bạn cần áp dụng TEXTSPLIT column delimiter trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
date-time|DAYS|tính số ngày giữa hai ngày||2|Trong báo cáo QC/IPQC, bạn cần tính số ngày giữa hai ngày để xử lý dữ liệu và kiểm tra kết quả.
excel-table|TABLE calculated column auto-fill|áp dụng TABLE calculated column auto-fill trong xử lý và phân tích dữ liệu Excel||3|Trong báo cáo QC/IPQC, bạn cần áp dụng TABLE calculated column auto-fill trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
pivot|PIVOT sort manual order|áp dụng PIVOT sort manual order trong xử lý và phân tích dữ liệu Excel||3|Trong báo cáo QC/IPQC, bạn cần áp dụng PIVOT sort manual order trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.
power-query|M Table.ExpandTableColumn|áp dụng M Table.ExpandTableColumn trong xử lý và phân tích dữ liệu Excel||4|Trong báo cáo QC/IPQC, bạn cần áp dụng M Table.ExpandTableColumn trong xử lý và phân tích dữ liệu Excel để xử lý dữ liệu và kiểm tra kết quả.`.trim();

  const concepts=raw.split(/\n+/).filter(Boolean).map((line,i)=>{
    const [topic,answer,meaning,aliasText,difficulty,scenario]=line.split("|");
    return {id:`c${String(i+1).padStart(3,"0")}`,topic,answer,meaning,aliases:(aliasText||"").split(";").filter(Boolean),difficulty:Number(difficulty)||1,scenario};
  });

  const wrappers=[
    c=>`Phản xạ nhanh: ${c.meaning}. Bạn dùng gì?`,
    c=>`Trong Excel, công cụ hoặc hàm nào dùng để ${c.meaning}?`,
    c=>`Bạn cần ${c.meaning}. Gõ tên chuẩn hoặc cách gọi bạn nhớ.`,
    c=>`Một đồng nghiệp hỏi cách ${c.meaning}. Bạn trả lời gì?`,
    c=>`Tình huống thực tế: ${c.scenario} Công cụ phù hợp là gì?`,
    c=>`Không nhìn đáp án: ${c.meaning}. Hãy gõ câu trả lời.`,
    c=>`Muốn ${c.meaning}, bạn nghĩ đến gì đầu tiên?`,
    c=>`Bạn đang làm file thật và cần ${c.meaning}. Giải pháp nào?`,
    c=>`Tên chuẩn của tính năng dùng để ${c.meaning} là gì?`,
    c=>`Case ngắn: ${c.scenario} Bạn chọn công cụ nào?`,
    c=>`Nhớ theo công dụng: ${c.meaning}. Hãy gọi tên nó.`,
    c=>`Nếu không dùng chuột để đoán đáp án: ${c.meaning}. Bạn gõ gì?`,
    c=>`Trong một bài Excel thực tế, bạn cần ${c.meaning}. Câu trả lời là gì?`,
    c=>`Kiểm tra trí nhớ: công cụ nào giúp ${c.meaning}?`,
    c=>`Từ mô tả sau, hãy nhớ tên: ${c.meaning}.`,
    c=>`Không có lựa chọn A/B: ${c.scenario} Bạn xử lý bằng gì?`,
    c=>`Level check · ${c.meaning}. Gõ câu trả lời trước khi mục tiêu chạm đích.`,
    c=>`Ứng dụng: ${c.scenario} Hãy gõ thuật ngữ hoặc cách gọi đúng ý.`,
    c=>`Pro check · Bạn cần ${c.meaning}. Tên công cụ hoặc hàm?`,
    c=>`BOSS · ${c.scenario} Hãy gõ công cụ hoặc hàm phù hợp nhất.`
  ];

  const questions=[];
  concepts.forEach(c=>wrappers.forEach((make,vi)=>questions.push({
    id:`${c.id}-v${vi+1}`,conceptId:c.id,topic:c.topic,answer:c.answer,meaning:c.meaning,
    aliases:c.aliases,difficulty:c.difficulty,prompt:make(c),boss:vi===wrappers.length-1
  })));
  const byTopic=Object.fromEntries(topics.map(t=>[t.id,questions.filter(q=>q.topic===t.id)]));
  const topicCounts=Object.fromEntries(topics.map(t=>[t.id,byTopic[t.id].length]));
  window.AVPArenaBank=Object.freeze({
    version:"season1-qbank1",topics:Object.freeze(topics),concepts:Object.freeze(concepts),questions:Object.freeze(questions),byTopic,topicCounts,totalQuestions:questions.length
  });
})();

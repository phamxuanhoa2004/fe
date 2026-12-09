# Báo cáo kiểm toán hiện trạng

Ngày kiểm toán: 2026-12-09

## Phạm vi và phương pháp

Đã kiểm tra cây thư mục workspace, toàn bộ 9 trang HTML, CSS, JavaScript,
JSON, cấu hình npm, các thành phần dùng chung, script build/dev và các tham
chiếu giữa chúng. Thống kê dòng được đo trên các file nguồn hiện có; số dòng
inline được đếm riêng trong nội dung các thẻ `<style>` và `<script>`.

Workspace thực tế không có `public/assets/scripts/`; tài nguyên hiện nằm trong
`public/assets/css/` và `public/assets/js/`. `dist/` là đầu ra build bị
`.gitignore` loại trừ; các mục con hiện mang thuộc tính reparse-point và khớp
nội dung trang nguồn. Vì `scripts/build.js` xóa `dist/` trước khi build, không
được chạy build trực tiếp trên đầu ra hiện tại khi chưa xác minh an toàn. Git
chỉ nhận diện được thư mục workspace như một thư mục chưa theo dõi bên dưới
`C:\Users\it202`, do đó không thể dùng diff Git để phân biệt thay đổi có sẵn
trong workspace.

## Kiểm kê file nguồn

### Trang chương

| File | Dòng | Dung lượng | CSS inline (dòng) | JS inline (dòng) | Trách nhiệm quan sát được |
|---|---:|---:|---:|---:|---|
| `pages/chuong_1.html` | 8,683 | 419,507 B | 700 | 2,695 | Nội dung Chương 1, bài thực hành, quiz và furigana |
| `pages/chuong_2.html` | 5,935 | 442,753 B | 748 | 5,134 | Nội dung Chương 2, nội dung dựng bằng `renderApp`, quiz và mô phỏng |
| `pages/chuong_3.html` | 375 | 15,054 B | 0 | 0 | Khung Chương 3; nội dung các mục được đăng ký từ các script chương |
| `pages/chuong_4.html` | 3,361 | 236,507 B | 812 | 2,597 | Nội dung Chương 4, helper dựng nội dung, quiz và tương tác |
| `pages/chuong_5.html` | 8,843 | 461,157 B | 667 | 340 | Nội dung Chương 5, công cụ PERT, ngôn ngữ và quiz |
| `pages/chuong_6.html` | 7,192 | 454,496 B | 885 | 527 | Nội dung Chương 6, quiz, sắp xếp và ghép cặp |
| `pages/chuong_7.html` | 9,765 | 520,481 B | 976 | 571 | Nội dung Chương 7, quiz, tiến độ và phân loại yêu cầu |
| `pages/chuong_8.html` | 8,613 | 580,385 B | 919 | 446 | Nội dung Chương 8 và quiz |
| `pages/chuong_9.html` | 4,017 | 321,860 B | 724 | 3,248 | Nội dung Chương 9, mô phỏng, TOC và quiz |

Tổng cộng 56,784 dòng HTML chương; khoảng 6,431 dòng CSS và 15,558 dòng
JavaScript đang nằm trong HTML. Số dòng inline là số đo theo nội dung thẻ,
không bao gồm dòng mở/đóng thẻ.

### Hạ tầng, thành phần và tài nguyên

| File | Dòng | Trách nhiệm / quan hệ |
|---|---:|---|
| `.gitignore` | 1 | Bỏ qua `dist/` |
| `index.html` | 15 | Trang vào, liên kết Chương 1 |
| `package.json` | 11 | Lệnh `dev`, `build`, `preview`; không khai báo dependency |
| `package-lock.json` | 12 | Lockfile, không có package bên thứ ba |
| `README.md` | 25 | Hướng dẫn chạy/build và mô tả cấu trúc |
| `scripts/build.js` | 20 | Xóa rồi sao chép `index.html`, `pages/`, `src/`, `public/assets/` vào `dist/` |
| `scripts/dev-server.js` | 79 | Máy chủ HTTP Node không dependency; ánh xạ `/assets/` vào `public/assets/` khi chạy dev |
| `src/main.js` | 3 | Đăng ký các component dùng chung qua import |
| `src/components/chapter-navigation.js` | 94 | Web Component điều hướng 9 chương và menu TOC |
| `src/components/chapter-site-controls.js` | 53 | Web Component điều khiển ngôn ngữ/furigana |
| `src/components/chapter-3-section-navigation.js` | 46 | Điều hướng các mục và trạng thái hash của Chương 3 |
| `src/styles/chapter-navigation.css` | 326 | Giao diện điều hướng/điều khiển dùng chung và responsive |
| `public/assets/css/chapter-3.css` | 644 | CSS riêng Chương 3 |
| `public/assets/js/chapter-3-core.js` | 1,884 | Parser ruby, render nội dung/quiz và API đăng ký module Chương 3 |
| `public/assets/js/chapter-3-database.js` | 2,992 | Nội dung mục cơ sở dữ liệu, đăng ký qua `window.registerChapterModule` |
| `public/assets/js/chapter-3-network.js` | 1,809 | Nội dung mục mạng, đăng ký qua `window.registerChapterModule` |
| `public/assets/js/chapter-3-security.js` | 1,218 | Nội dung mục bảo mật, đăng ký qua `window.registerChapterModule` |

`dist/` hiện có bản sao/đầu ra của index, 9 trang, 6 file trong `src/` và 5
tài nguyên Chương 3; không phải nguồn chuẩn và không đưa vào kiểm kê LOC nguồn.

## Cấu trúc và phụ thuộc hiện tại

- Mỗi trang chương tham chiếu `/src/main.js` dưới dạng ES module và
  `/src/styles/chapter-navigation.css`.
- Chương 3 tham chiếu thêm `chapter-3.css` và bốn script classic theo thứ tự:
  `chapter-3-core.js` trước, rồi `database`, `network`, `security`. Các module
  sau gọi API toàn cục `window.registerChapterModule` do core cung cấp; thứ tự
  này là dependency runtime bắt buộc.
- Các chương 1, 2, 4–9 có mỗi trang một thẻ `<style>` inline; Chương 1 có hai
  thẻ `<script>` classic inline, các chương 2, 4–9 có một thẻ. Chương 3 không
  có CSS/JS inline.
- Một số script chạy giữa nội dung trang và dựng DOM; không được chuyển vị trí
  hay đổi sang `type="module"` nếu chưa đánh giá lại thời điểm thực thi.
- HTML dùng inline event handler. Tên handler được xác định trong mã trang
  hoặc, ở Chương 3, trong script classic. Vì vậy các hàm toàn cục và thứ tự
  đăng ký là một phần API hiện tại.
- `scripts/build.js` sao chép nguyên trang và `src/` đồng thời đổi gốc
  `public/assets/` thành `dist/assets/`; dev server ánh xạ cùng URL asset.
- Không phát hiện dependency bên thứ ba, mạng lưới `fetch()`/dynamic import hay
  tải script CDN trong mã nguồn. Các URL `http://` tìm thấy là nội dung học/SVG,
  không phải lệnh tải tài nguyên.

## Trùng lặp, CSS/JS chết và file có thể dư

- Điều hướng chương, điều khiển ngôn ngữ/furigana, điều hướng mục Chương 3 và
  style điều hướng đã được tách thành component/shared stylesheet.
- Các chương có những mẫu chức năng tương tự (chế độ ngôn ngữ, furigana, quiz,
  chấm điểm), nhưng tham số, dữ liệu và DOM khác nhau. Chưa có bằng chứng đủ để
  gộp chúng mà không đổi hành vi; giữ nguyên theo từng chương.
- Chưa xác minh được selector CSS, hàm, biến hoặc file nào chắc chắn không
  được dùng. Nội dung được dựng từ template/string và các class/ID phát sinh
  lúc chạy khiến dò tĩnh không đủ để kết luận. Không xóa file nào.
- Quét mã không thấy `TODO`, `FIXME`, `debugger` hoặc `console.log/debug` trong
  trang/tài nguyên; các `console.log` trong script build/dev là thông báo URL
  và kết quả vận hành.
- Một phép đếm ID tĩnh ban đầu bắt gặp `${id}` lặp bên trong template của
  Chương 9; kiểm tra DOM đã render không phát hiện ID trùng, nên không xem đây
  là lỗi hay lý do sửa nội dung.

## Kiểm thử baseline

- `npm.cmd run dev`: máy chủ khởi động và phản hồi trên `127.0.0.1:5173`.
- HTTP GET: index, cả 9 trang, CSS dùng chung, CSS Chương 3 và bốn JS Chương 3
  đều trả `200` với Content-Type phù hợp.
- Trình duyệt đã mở tuần tự cả 9 trang: mỗi trang có điều hướng 9 chương và
  điều khiển site; không ghi nhận console error hoặc page error.
- Chương 3 dựng nội dung trong 5 container (`content-3-1` đến `content-3-5`)
  với số node con lần lượt là 8, 5, 42, 17, 11.
- Ở viewport 390 px, cả 9 trang không tràn ngang; handler inline đều có hàm
  tương ứng và DOM render không có ID trùng.
- Chưa chạy `npm run build`: lệnh hiện tại xóa `dist/`, trong khi đầu ra đang
  có reparse-point. Build sẽ được kiểm tra trên bản sao tạm để không phá đầu ra
  có sẵn.

## Audit bổ sung: tích hợp đề thi FE

- Xác nhận stack là HTML tĩnh + JavaScript ES modules/Web Components, không
  framework; các trang `pages/chuong_1.html`–`chuong_9.html` cùng nạp
  `src/main.js` và `src/styles/chapter-navigation.css`.
- `src/components/global-navigation.js` đã có Learning/Practice và các mục
  Thi thử/Kết quả disabled. Chưa có route, dữ liệu, chấm điểm hay lưu trạng
  thái đề thi.
- Dev server phục vụ file tĩnh; build chưa sao chép `exam/` hoặc `data/`.
  Build xóa `dist/` trước khi tạo đầu ra, nên không chạy trực tiếp trên
  workspace vì `dist/` hiện có reparse-point.
- Trang IPA kết hợp SG và FE; phải lọc chính xác tên file chứa
  `fe_kamoku_a`/`fe_kamoku_b`, không dựa chỉ vào trang liệt kê chung.
- IPA xác nhận sử dụng đề công bố cho giáo dục không cần xin phép/phí nhưng vẫn
  giữ bản quyền, yêu cầu ghi xuất xứ chi tiết và ghi rõ phần chỉnh sửa/dịch:
  <https://www.ipa.go.jp/shiken/faq.html#seido>.
- 2025 FE chỉ công bố 20/60 câu 科目A và 6/20 câu 科目B; không được coi bộ
  này là đề thi đủ câu. Trang năm cung cấp riêng PDF câu hỏi và đáp án cho từng
  科目:
  <https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/2025r07.html>.
- Đã tải và kiểm tra PDF gốc vào `data/exams/source/2025/`; xác nhận PDF đề có
  12 trang 科目A/20 trang 科目B, PDF key lần lượt có 20/6 đáp án. Trích xuất
  văn bản có thể không giữ layout/hình; PDF gốc phải tiếp tục là nguồn hiển thị
  và mọi kết quả trích xuất cần cờ duyệt.

## Kết luận audit

Rủi ro bảo trì chính là 22 nghìn dòng CSS/JavaScript inline trong 8 trang,
không phải thiếu framework hay dependency. Bước refactor có rủi ro thấp là
chuyển nguyên nội dung style/script sang file theo chương, thay đúng vị trí
thẻ inline bằng liên kết ngoài, giữ script classic, thứ tự và URL trang. Chỉ
sau khi kiểm thử có thể cân nhắc tách sâu logic/dữ liệu hoặc gom các chức năng
giống nhau. Không có file nào được đề xuất xóa trong audit này.

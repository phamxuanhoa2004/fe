# Tiến độ refactoring

Cập nhật: 2026-12-09

## Hoàn tất

- [x] Kiểm kê cây thư mục và đo LOC/dung lượng file nguồn.
- [x] Rà đường dẫn import, script/style, handler inline và dependency dựng nội
  dung Chương 3.
- [x] Ghi baseline HTTP/trình duyệt cho cả 9 chương ở viewport 390 px.
- [x] Tạo `REFACTOR_AUDIT.md`.
- [x] Tạo `NEW_ARCHITECTURE.md` trước khi di chuyển tài nguyên.

## Hoàn tất đợt refactor an toàn

- [x] Chuyển 8 khối `<style>` và 9 khối script classic từ Chương 1, 2, 4–9
  sang file riêng trong `public/assets/css/` và `public/assets/js/`.
- [x] Thay thẻ inline tại đúng vị trí; giữ nguyên body, thứ tự script, global
  handler và không đổi markup/nội dung học.
- [x] `node --check` thành công cho toàn bộ 13 file JS trong `public/assets/js/`.
- [x] Kiểm tra mọi trang không còn CSS/JS inline và các URL asset cục bộ đều
  trỏ tới file tồn tại.
- [x] Kiểm tra browser cả 9 trang sau refactor: không có page/console error;
  độ dài văn bản render khớp baseline từng trang; điều hướng/controls hiện diện.
- [x] Kiểm tra responsive ở viewport 390 px, không tràn ngang; xác nhận
  Chương 3 vẫn render đủ 5 container nội dung.
- [x] Thử bật/tắt ngôn ngữ và furigana trên bản build; các trạng thái hoạt động
  và khôi phục đúng.
- [x] `npm.cmd run build` thành công trên bản sao tạm; preview trả `200` cho
  cả 9 trang và các asset mới. Bản sao tạm đã được dọn.
- [x] Ghi báo cáo cuối tại `REFACTOR_REPORT.md`.

## Phạm vi bảo toàn

Không đổi nội dung bài học, thuật toán, DOM/API hiện hữu, thứ tự script, tên
hàm global được gọi từ HTML, component dùng chung hoặc dependency. Không xóa
file trong đợt tách này vì chưa có file nào được chứng minh chắc chắn là không
được dùng.

## Rủi ro / giới hạn

- `scripts/build.js` xóa `dist/` trước khi build; đầu ra hiện tại có
  reparse-point nên build chỉ được thực hiện trên bản sao riêng.
- Workspace được Git nhận diện là thư mục chưa theo dõi dưới repo cha
  `C:\Users\it202`; do đó kiểm chứng thay đổi cần dựa thêm vào hash/nội dung,
  không chỉ dựa vào `git diff`.
- Chưa tách sâu script thành các module nghiệp vụ nhỏ hơn hoặc gộp quiz/
  furigana giữa chương: cấu trúc dữ liệu và DOM khác nhau, chưa có test suite
  riêng để chứng minh tương đương. Chưa xóa file hay selector/function nào vì
  audit tĩnh không đủ chứng minh chúng không được gọi ở runtime.

## Đợt thiết kế điều hướng (2026-12-09)

- [x] Kiểm tra header, component điều hướng, controls và search hiện hữu.
- [x] Kiểm tra TOC/anchor sau khi nội dung cả 9 chương được dựng; các liên kết
  TOC tìm thấy đều có fragment target hợp lệ.
- [x] Ghi nhận search riêng ở Chương 2, 8, 9 và thiếu shared bilingual index.
- [x] Tạo `NAVIGATION_ARCHITECTURE.md` trước khi sửa component điều hướng.
- [x] Người dùng chọn search toàn bộ 9 chương; index lấy nguyên văn DOM đã
  render trong iframe cùng origin, không tạo thuật ngữ/dịch nghĩa mới.
- [x] Implement global navigation, chapter-selector drawer, contents dialog /
  bottom sheet, settings panel và mobile bottom navigation dùng Web Components.
- [x] Tách chapter selector khỏi chapter contents; tái sử dụng link/ID TOC hợp
  lệ và giữ nguyên URL các chương.
- [x] Implement search lazy index trên DOM render của 9 chương; kết quả giữ
  nguyên nhãn/văn bản nguồn và link đến fragment gốc.
- [x] Giữ local filter Chương 2/8/9 bằng checkbox opt-in; không tự làm ẩn nội
  dung khi người học dùng search liên chương.
- [x] Kiểm tra smoke test cả 9 trang: selector 9 chương, contents, Practice,
  settings, progress indicator; không có page error hoặc horizontal overflow
  tại 390px.
- [x] Kiểm tra viewport 320, 360, 375, 390, 430, 768, 1024 và 1440px; không có
  tràn ngang, thao tác chính đạt touch target tối thiểu 44px.
- [x] Thử bàn phím Escape, chọn chương, chọn section, ngôn ngữ, Furigana, local
  search, search tiếng Nhật/Việt/kana và ẩn bottom nav ở trạng thái exam active.
- [x] `node --check` cho `src/components/`, `src/main.js` và toàn bộ
  `public/assets/js/`.
- [x] `npm.cmd run build` thành công trên bản sao tạm; có đủ 9 trang và 9
  component module. Workspace `dist/` không bị ghi/xóa.

Nút Mock Exams/Results cần ở trạng thái không khả dụng cho tới khi module thật
tồn tại; không thêm chức năng giả.

### Tệp điều hướng đã thay đổi

- Tạo `src/components/navigation-data.js`,
  `src/components/global-navigation.js`,
  `src/components/bilingual-search.js`,
  `src/components/chapter-contents-navigation.js` và
  `src/components/navigation-shell.js`.
- Sửa `src/components/chapter-navigation.js`,
  `src/components/chapter-site-controls.js`, `src/main.js` và
  `src/styles/chapter-navigation.css`.
- Đợt sửa phản hồi UI chuyển TOC Chương 3 vào sidebar trái, gỡ nhãn cạnh
  hamburger, đưa contents control ra khỏi header sticky và chỉ hiện ở mobile /
  tablet khi sidebar bị ẩn; global navigation dùng nhãn tiếng Việt.
- Cập nhật `NAVIGATION_ARCHITECTURE.md` và báo cáo khi hoàn tất.
- Không sửa nội dung học, section ID, JS quiz từng chương hoặc dependency;
  markup Chương 3 chỉ được đổi vị trí component TOC hiện có.

## Sửa phản hồi giao diện điều hướng (2026-12-09)

- [x] Ẩn nút TOC dư trên header desktop; đưa mobile contents navigation ra
  `body` để `position: fixed` bám viewport, và dùng bottom sheet cả ở tablet
  khi sidebar legacy bị ẩn.
- [x] Chuyển nhãn global/bottom navigation sang tiếng Việt; Học tập điều hướng
  tới phần đầu chương mà không tải lại trang.
- [x] Giữ hamburger chỉ còn icon có accessible label, touch target tối thiểu
  44×44px; drawer vẫn liệt kê đủ 9 chương.
- [x] Chuyển component TOC hiện có của Chương 3 vào sidebar trái trên desktop;
  giữ nguyên các liên kết và section ID.
- [x] Chương 2 không có `<ruby>/<rt>` hoặc handler Furigana. Settings hiện có
  toggle CSS dùng chung và giải thích rõ không có readings để thay đổi; không
  tự thêm nội dung Furigana.
- [x] Browser smoke test đủ 9 trang ở 390, 768 và 1440px: không tràn ngang,
  tiếng Việt đúng, contents hiện đúng theo breakpoint, không có `pageerror`.
- [x] Chương 2 và 3 kiểm tra tại 320, 360, 375, 390, 430, 768, 1024 và
  1440px; không tràn ngang. Đã thao tác Furigana bật/tắt, Chapter 3 sheet
  điều hướng/đóng đúng và drawer chọn chương 2 điều hướng/đóng đúng.
- [x] Căn vị trí contents control để không đè nút lên đầu trang sẵn có của
  Chương 2; browser xác nhận không giao nhau tại 320, 390, 768 và 1024px.
- [x] `node --check` thành công cho 23 file JavaScript; build thành công trên
  bản sao tạm với đủ 9 trang và 9 component module.

## Thu gọn header theo phản hồi (2026-12-09)

- [x] Bỏ dòng mô tả tên chương khỏi header; chuyển nhãn `第N章` vào trong nút
  hamburger và giữ accessible label cho chapter selector.
- [x] Xóa nút mũi tên lên đầu trang khỏi Chương 2; xác minh đây là instance
  duy nhất trong 9 chương.
- [x] Browser kiểm tra cả 9 chương ở mobile 390px và desktop 1440px: nút
  hamburger hiển thị đúng `第1章`–`第9章`, dòng mô tả và nút mũi tên đã bỏ,
  không tràn ngang.

### Furigana Chương 2

Người dùng đã duyệt thêm readings cho toàn bộ tiếng Nhật trong Chương 2 và
chọn Kuromoji cùng dictionary cục bộ. Đã thêm `kuromoji@0.1.2`, module nạp
lười tokenizer, chuyển katakana readings sang hiragana và thêm ruby cho các
token có kanji cùng reading. Toggle mặc định tắt; panel thông báo lần đầu sẽ
tải khoảng 18 MB dictionary cục bộ. Text tiếng Việt, ruby có sẵn, script và
style bị loại khỏi quá trình annotation; nhãn SVG dùng `tspan` riêng để hiển
thị Furigana mà không thay đổi nội dung diagram. Token được Kuromoji đánh dấu
là tên riêng được bỏ qua để tránh gán reading sai. Dev server chỉ phục vụ
bundle và dictionary cần thiết; build sao chép chúng cùng license sang `dist`.

- [x] `node --check` thành công cho module Furigana, controls và scripts
  build/dev; Kuromoji trả readings đúng cho `主記憶装置`, `演算装置`,
  `命令`, `構成`.
- [x] Browser Chương 2 tạo 8,991 `<ruby>` và 84 Furigana SVG `<tspan>`; không
  annotation `.v`, không còn reading `あきら` sai cho `章`. Tắt ẩn cả `rt` và
  SVG readings; thêm nội dung động được annotation; đổi Nhật/song ngữ giữ
  trạng thái.
- [x] 13 phản hồi tài nguyên Kuromoji đều HTTP 200; không có browser page
  errors. Không tràn ngang tại 320, 360, 375, 390, 430, 768, 1024 và 1440 px.
- [x] Build trên bản sao tạm thành công; output có 12 file dictionary, bundle
  tokenizer và license Apache-2.0. Workspace `dist/` không bị tác động.

## Bố cục header và mục lục Chương 3 (2026-12-09)

- [x] Căn search ở giữa vùng giữa chapter selector và settings; desktop dùng
  trigger tối đa 560px. Browser đo ở 1440px xác nhận vị trí 438–998px, nằm
  giữa hai control ngoài cùng và đúng thứ tự menu → search → settings.
- [x] Gỡ badge `Bài tập · 0/25` khỏi navigation dùng chung, không thay đổi
  scoring/quiz bên trong các chương.
- [x] Chương 3 có 26 mục con thật lấy từ heading hiện hữu (32 liên kết tổng);
  mọi liên kết có target. Đã thao tác anchor `#sec-3-3-4`; active section được
  cập nhật.
- [x] Mobile contents sheet Chương 3 hiện 32 mục; chọn `#sec-3-5-6` điều hướng
  tới đúng fragment, đóng sheet và không gây tràn ngang.
- [x] Furigana Chương 2 ghim URL vào phiên bản Kuromoji `0.1.2`, cache một
  năm dạng immutable. Browser trước đó xác nhận 13 tài nguyên vendor được
  tái sử dụng từ cache sau reload (`transferSize: 0`).
- [x] `node --check` thành công cho 26 file JS. Build trong bản sao tạm xác
  nhận đủ 9 chương, tokenizer phiên bản hóa, 12 dictionary và license
  Apache-2.0; không tác động `dist/` của workspace.
- [x] Smoke test 9 chương ở desktop 1440px và mobile 390px: đúng thứ tự
  header, không còn badge, không tràn ngang hoặc `pageerror`. Chapter 3 đã
  được kiểm tra bổ sung tại 320/360/375/390/430/768/1024/1440px.

## Thu gọn navigation, search tại chỗ và mặc định Furigana (2026-12-09)

- [x] Thu gọn bốn mục Học tập/Luyện tập/Thi thử/Kết quả trên desktop còn 34px,
  đánh dấu mục đang chọn bằng gạch đỏ; bottom navigation giữ touch target 44px.
- [x] Thay nút mở search dialog bằng input trực tiếp trên header. Tìm kiếm chỉ
  xét chương đang mở; tô sáng trong DOM hiện tại. Enter tới kết quả tiếp theo,
  Shift+Enter quay lại (có vòng lặp), Escape xóa truy vấn/highlight. Chuẩn hóa
  dấu tiếng Việt, Hiragana/Katakana gồm half-width, và ký tự full-width; không
  tạo popup hoặc index 9 chương.
- [x] Search kiểm tra tiếng Nhật (kanji và reading được chia trong ruby) và
  tiếng Việt có/không dấu; kana Hiragana, Katakana và half-width cho cùng kết
  quả. Enter/Shift+Enter xác nhận điều hướng vòng; Escape xóa highlight; không
  có popup. Clearing highlights giữ nguyên 8.991 ruby của Chương 2.
- [x] Chương 2 tự bật Furigana khi tải trang; người học vẫn bật/tắt thủ công
  trong Cài đặt. Browser xác nhận 8.991 ruby và toggle off/on hoạt động.
- [x] Ẩn `.progress-wrap` bài tập khỏi header; điểm quiz không bị thay đổi và
  cột search không còn bị ép về 0px do progress control.
- [x] Browser kiểm tra 72 kết hợp 9 chương và 8 viewport (320, 360, 375, 390,
  430, 768, 1024, 1440px): không tràn ngang, đúng thứ tự controls, nav mobile
  cao ít nhất 44px, desktop nav gọn, không `pageerror`.
- [x] `node --check` thành công cho 26 file JavaScript; build trong bản sao
  tạm thành công với đủ 9 trang, 12 dictionary Kuromoji, tokenizer và license.

## Thu gọn navigation khi cuộn (2026-12-09)

- [x] Desktop/tablet cuộn quá 72px sẽ ẩn hàng bốn mục chính, giữ sticky
  hamburger/search/settings; về đầu trang sẽ hiện hàng chính trở lại.
- [x] Không thu gọn khi focus đang ở mục điều hướng, giữ truy cập bàn phím.
- [x] Browser xác nhận header giảm 96px → 58px và ba control còn lại đều 44px;
  khi về đầu trang chiều cao/hàng navigation được khôi phục.
- Chuyển chương chọn prefetch an toàn thay vì chuyển sang SPA: khi mở drawer,
  trình duyệt nhận prefetch mức ưu tiên thấp cho tám chương khác; bỏ qua trên
  Data Saver/2G. Browser xác nhận đúng 8 URL cùng origin và drawer vẫn hoạt động.

## Khắc phục header chớp giao diện cũ (2026-12-09)

- Nguyên nhân: `main.js` được tải ở cuối tài liệu, sau nội dung và script đồng
  bộ của chương; module graph tải Chapter 3 TOC không cần thiết trên cả 9 trang,
  sau đó mới bắt đầu nạp navigation.
- Chuyển entry module lên `<head>` để tải sớm; static imports khởi chạy core
  navigation song song, Chapter 3 TOC chỉ được import ở Chương 3.
- CSS giữ header ẩn cho tới khi layout mới mount, nhưng vẫn giữ không gian để
  tránh flash markup cũ và không làm nội dung nhảy lên trong lúc chờ.
- Browser kiểm tra đủ 9 chương: selector/search/settings xuất hiện đúng thứ tự,
  header khởi tạo, không có lỗi JavaScript; chuyển bằng drawer từ Chương 9 sang
  Chương 2 thành công và TOC Chương 3 vẫn có 32 liên kết.

## Hoàn thiện TOC Chương 4 và trạng thái mục đang đọc (2026-12-09)

- Chương 4 dựng nội dung trong `DOMContentLoaded`; trì hoãn mount navigation
  đến sau event này để TOC 9 mục và Practice lấy được anchor thật.
- Ẩn sidebar TOC cũ trên mobile; floating contents sheet giữ nguyên và có đủ
  nội dung cho Chương 4/5.
- Theo dõi section qua `IntersectionObserver`; tô sáng mục hiện hành bằng
  `aria-current="location"` trong sheet và TOC desktop khi người học cuộn.
- Browser xác nhận Chương 4 có 9 mục, Chương 5 có 18; sidebar mobile ẩn,
  trigger còn hiển thị và không tràn ngang ở 390px. Chương 1 cập nhật active
  TOC khi cuộn; chọn `#sec-4-6` trong sheet cập nhật hash, cuộn tới section,
  tô sáng đúng mục và đóng sheet. Chương 3 vẫn có 32 liên kết. Không có lỗi
  JavaScript.

## Thí điểm module đề thi FE từ IPA (2026-12-09)

- Audit xác nhận site HTML tĩnh + JavaScript/Web Components, không framework;
  đã thêm thiết kế riêng trong `EXAM_ARCHITECTURE.md` trước phần UI.
- Trang IPA 2025 chỉ công bố 20/60 câu 科目A và 6/20 câu 科目B. Đã tải đúng
  bốn PDF FE (đề/đáp án A/B), loại SG bằng mẫu tên file FE, lưu nguồn/URL/hash
  và ghi nguồn theo yêu cầu IPA.
- `scripts/import_ipa_exams.py --year 2025` tạo JSON với câu, đáp án chính
  thức, trang PDF, citation và trạng thái review. Kiểm tra xác nhận 20/20 và
  6/6 câu/key; key arrays khớp PDF đáp án. PDF gốc được giữ làm nguồn hiển thị
  cho hình, bảng, code; trích xuất text/choice vẫn cần đối chiếu thủ công.
- Thêm route `/exam/index.html`: chọn năm/科目, mở PDF gốc hoặc làm bài, chọn
  đáp án, đánh dấu xem lại, chuyển câu, nộp bài/chấm điểm; hỗ trợ responsive
  và ẩn bottom navigation trên mobile khi đang làm.
- Browser smoke test: 科目A chấm đúng 2/20 sau khi chọn đúng hai câu; 科目B
  tải 6 câu và chấm đúng 6/6 sau khi trả lời đủ câu; review flag giữ trạng thái,
  bottom navigation hiện lại sau khi nộp. Liên kết Thi thử từ Chương 4 mở đúng
  route và Học tập vẫn là mục đang hoạt động. Mở PDF và answer PDF trả 200 với
  `application/pdf`; các viewport 320–1440 không có tràn ngang. Không ghi nhận
  lỗi JavaScript.
- Còn chờ duyệt: bản dịch Việt chưa được tạo, lời giải không có trong PDF IPA,
  mapping chương/chủ đề để `null` thay vì gán suy đoán. Chỉ mở rộng năm khác
  sau khi hoàn tất các nội dung này và kiểm duyệt extraction.

## Gỡ module Thi thử theo yêu cầu (2026-12-09)

- Đã gỡ liên kết Thi thử và trạng thái active tương ứng khỏi global navigation;
  giữ Học tập, Luyện tập và Kết quả (chưa khả dụng).
- Gỡ route, giao diện, importer, metadata và bốn PDF FE khỏi source/build;
  xóa CSS ẩn bottom navigation theo exam-state vì không còn nơi sử dụng.
- Cập nhật README và tài liệu kiến trúc điều hướng; báo cáo dưới đây lưu lịch
  sử đợt thí điểm, không còn xem đây là tính năng đang triển khai.

## Tăng tốc tiếp tục học và vào bài tập (2026-12-09)

- Lưu chương/mục hiện hành vào `learning-last-location-v1`; Học tập trên header
  và bottom nav mở lại vị trí đọc gần nhất, kể cả khi đang ở chương khác.
- Cập nhật liên kết Học tập khi người học cuộn/đổi mục trong phiên, và giữ
  fallback tới đầu chương khi chưa có lịch sử.
- Luyện tập tiếp tục đi thẳng tới bài tập có thật đầu tiên của chương; trạng
  thái active nhận diện cả anchor `sec-*` của bài tập lẫn ID quiz/exercise.
- Kiểm tra browser: từ Chương 1, Học tập mở Chương 4 `#sec-4-3`; Luyện tập
  chuyển tới `#sec-4-9` và được đánh dấu active. Không có lỗi JS hoặc tràn
  ngang tại viewport mobile 390px.

## Tối ưu mã nguồn và khả năng dùng trên điện thoại (2026-12-09)

- Xác minh `src/components/link-navigation.js` không có import/call site nào;
  đã xóa file factory không dùng. Xóa thêm CSS comment cũ, giữ các scripts
  chương vì từng file đều được trang tương ứng nạp hoặc được import động.
- Mobile: rút gọn nút Cài đặt thành gear icon ở header nhưng thêm accessible
  label rõ ràng; search được nới rộng ở viewport 320px, các nút chạm đều 44px.
- Dev server mặc định vẫn chỉ bind loopback. Thêm `--host 0.0.0.0` opt-in,
  in URL LAN để mở trên điện thoại cùng Wi-Fi; README cảnh báo chỉ dùng mạng
  riêng tin cậy và tắt server khi xong.
- Browser kiểm tra 9 chương ở 320px và 390px: 18/18 không overflow, đủ search,
  hamburger, TOC và 3 mục bottom nav; không có page error. Chương 4 thử drawer
  (9 chương), mục lục (9 mục), settings, search và Escape.
- Ở 320px, search input rộng 119px (trước đó 79px), gear/menu cao 44px.
  Dev server LAN trả HTTP 200 qua địa chỉ IPv4 nội bộ. Build production và
  `node --check` các module thay đổi thành công.

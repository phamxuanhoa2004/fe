# Kiến trúc tái thiết kế điều hướng

Ngày audit/thiết kế: 2026-12-09. Tài liệu này được lập trước khi sửa code điều
hướng.

## Hiện trạng đã xác minh

- Cả 9 trang dùng `<chapter-navigation>`; component hiện render đủ 9 liên kết
  chương thường trực trên header.
- `chapter-navigation.js` tự thêm một nút menu vào `.brand`, rồi dùng cùng một
  trạng thái mở để điều khiển sidebar/TOC hoặc tabs Chương 3. Hai cấp điều
  hướng chương và nội dung vì vậy đang bị ghép chung.
- Chương 3 có `chapter-3-section-navigation`; Chương 9 có cả `.nav-tabs` cấp
  mục và TOC chi tiết; các chương còn lại có sidebar/panel TOC được dựng trong
  HTML hoặc script chương.
- Kiểm tra DOM runtime xác nhận các liên kết TOC hiện có ở cả 9 chương trỏ
  tới ID hợp lệ. Không cần đổi ID hoặc tạo nội dung TOC mới.
- Bộ lọc tìm kiếm riêng hiện có ở Chương 2 (`.spread/.ref-box`), Chương 8
  (highlight các block) và Chương 9 (`.textbook-block`). Chưa có component
  tìm kiếm chung hoặc index song ngữ có cấu trúc.
- Dữ liệu Nhật/Việt nằm trong HTML/DOM, thuộc tính song ngữ và template/script
  riêng chương; Chương 3 còn dùng `data-ruby`/`data-jp`/`data-vi`. Không có
  corpus term/translation dùng chung.
- Mỗi trang có control ngôn ngữ/furigana và score/progress riêng. Component
  `chapter-site-controls` hiện ẩn control cũ và tạo Song ngữ/Nhật/Furigana,
  nhưng không cung cấp nút Việt-only; code mới phải kích hoạt handler cũ thay
  vì tự thay thuật toán hiển thị hoặc scoring.
- Chương 2, 8, 9 có input tìm kiếm riêng; cần tái sử dụng node/listener hiện
  có hoặc đồng bộ input mới với chúng để không làm mất hành vi lọc/highlight.
- Không có route hoặc logic thật cho kỳ thi thử/kết quả. Không được tạo URL,
  score hoặc dữ liệu giả cho hai mục này.

## Phân tách ba cấp điều hướng

### 1. Điều hướng toàn cục

Component dùng chung `global-navigation` render Học tập, Luyện tập và Kết quả.
Học tập mở lại chương/mục được đọc gần nhất từ localStorage; nếu chưa có lịch
sử, nó trỏ tới đầu nội dung chương hiện tại. Luyện tập liên kết tới bài tập có
thật nếu tìm thấy anchor. Kết quả là disabled đến khi có module thật; không
giả làm route hoạt động.

Thanh điều hướng toàn cục mobile là một phần riêng, có safe-area và target
touch tối thiểu 44px.

### 2. Điều hướng chương

`chapter-navigation` chỉ chịu trách nhiệm mở chapter selector/drawer. Drawer
liệt kê 9 trang hiện hữu, đánh dấu chương hiện tại, lưu tiến độ đọc cục bộ và
đóng sau khi người dùng điều hướng thành công. Tên/ngữ nghĩa chương lấy từ
danh sách chapter hiện có và title trang; không thêm URL mới.

Desktop dùng selector gọn, không render cả chín nút trực tiếp trên header.
Selector giữ biểu tượng hamburger cùng nhãn chương hiện tại `第N章` bên
trong nút; dòng thương hiệu/mô tả dài được bỏ khỏi header. Mobile dùng drawer
trượt từ trái với Escape, focus/keyboard, backdrop, khóa cuộn nền và đóng khi
chọn chương.

### 3. Điều hướng nội dung chương

`chapter-contents-navigation` là component độc lập, được gắn trực tiếp dưới
`body` để vị trí fixed không bị header sticky/backdrop-filter làm lệch. Trên
màn hình rộng, không thêm nút TOC cạnh navigation; trang dùng sidebar TOC
hiện hữu. Điều hướng nội dung Chương 3 được đặt vào sidebar trái dùng chung.
Khi sidebar chương bị ẩn ở kích thước đến 1080px, nút TOC nổi ở góc dưới/phải
mở bottom sheet riêng (trên mobile sheet chừa chỗ cho bottom navigation).
Component lấy liên kết từ TOC hiện có của trang theo thứ tự ưu tiên:

1. TOC chi tiết/sidebar/panel của chương.
2. Component section navigation Chương 3.
3. `.nav-tabs` nếu không có TOC chi tiết tương đương (tránh lặp mục ở Chương 9).

Mỗi link được kiểm tra với ID trong DOM trước khi render. Chọn link điều hướng
đến fragment hiện hữu rồi đóng sheet. Danh sách dài cuộn bên trong sheet;
sheet/buton tôn trọng `safe-area-inset`, đặt cao hơn bottom navigation và
không thay đổi ID nội dung.

## Settings, score và tiến độ

- Gom setting vào một panel đóng/mở; không giữ một hàng ngôn ngữ cố định trên
  mobile. Các nút chung gọi/click control hiện hữu trong `.topbar .controls`
  để bảo toàn logic từng chương (bao gồm Việt-only và furigana).
- Nếu trang không có Furigana handler, dùng class CSS dùng chung để bật/tắt
  `<rt>` khi markup có sẵn. Ngoại lệ đã được người dùng duyệt: Chương 2 sinh
  readings cho tiếng Nhật bằng Kuromoji và dictionary cục bộ; tải tokenizer/
  dictionary lười khi người học bật lần đầu, xử lý trong trình duyệt và không
  gửi nội dung ra ngoài. Furigana trong SVG dùng các `<tspan>` định vị riêng;
  token Kuromoji phân loại là tên riêng bị bỏ qua để tránh gán reading sai.
- Score indicator chỉ đọc các score/progress element hiện có; không tự chấm
  lại hoặc giả lập kết quả.
- Tiến độ đọc dùng danh sách TOC hợp lệ và lưu các section đã ghé trong
  `localStorage`; trạng thái là tiến độ đọc, không diễn giải thành điểm quiz.
  Hoàn thành chỉ khi toàn bộ section trong TOC đã được ghi nhận.
- Không thay đổi score/answer state của bài tập hiện có.

## Tìm kiếm song ngữ trong chương hiện tại

Header có ô nhập trực tiếp, không mở popup. Mỗi trang chỉ tìm trong DOM nội
dung của chương đang đọc (`#app`, `main` hoặc `body` nếu trang không có root
riêng); không tải iframe hay index của các chương khác. Tìm kiếm chuẩn hóa
chữ hoa/thường, dấu tiếng Việt, ký tự tương đương full-width và Hiragana/
Katakana (gồm kana half-width), rồi so khớp một phần trong văn bản hiện có.

Kết quả được tô sáng ngay tại chỗ bằng `<mark>` hoặc SVG `<tspan>`. Nhập từ
khóa cập nhật phần tô sáng; Enter chuyển tới kết quả tiếp theo, Shift+Enter
quay lại kết quả trước (có vòng lặp), Escape xóa truy vấn và phần tô sáng.
Thông báo vị trí kết quả được công bố qua live region. Không thêm popup,
snippet, bản dịch, alias hoặc nội dung thuật ngữ.
Wrapper tìm kiếm được loại khỏi Furigana observer để không làm thay đổi ruby
hoặc readings khi người học đổi từ khóa.

## Kế hoạch kiểm thử

Giữ nguyên 9 URL và toàn bộ anchor. Kiểm tra drawer, bottom sheet, keyboard,
focus, safe-area, target size, score mirror, language/furigana, search result
và liên kết fragment ở các viewport 320, 360, 375, 390, 430, 768, 1024 và
1440px. Chạy smoke test cả 9 trang.

## Trạng thái sau triển khai

- `global-navigation` hiển thị Học tập, Luyện tập và Kết quả trên
  desktop bằng hàng điều hướng compact; mobile dùng bottom navigation riêng.
  Desktop dùng link cao 34px; trạng thái đang chọn là gạch đỏ nhỏ. Luyện tập
  trỏ tới anchor bài tập hiện có, kể cả quiz Chương 3 nằm trong section.
- `chapter-navigation` render selector/drawer độc lập với 9 chương, tìm theo
  tên Việt/Nhật, đánh dấu chương hiện tại và hiển thị tiến độ đọc cục bộ.
  Tiến độ chỉ được tính từ section TOC đã ghé, không thay đổi điểm quiz.
- `chapter-contents-navigation` dùng TOC runtime đã kiểm tra, mở bottom sheet
  cuộn độc lập trên mobile/tablet nơi sidebar bị ẩn; không hiện nút dư trên
  header desktop. Sidebar Chương 3 dùng lại component section navigation và
  giữ nguyên các ID gốc.
- Settings dùng panel gọn và gọi lại handler ngôn ngữ/Furigana cũ để giữ logic
  riêng từng chương. Chương 2 mặc định bật Furigana, nạp tokenizer/dictionary
  Kuromoji cục bộ, tạo `<ruby>/<rt>` trong HTML và `<tspan>` trong SVG cho các
  từ kanji có reading, rồi dùng class CSS chung để ẩn/hiện. Tên riêng không
  được annotation nếu dictionary có thể chọn nhầm cách đọc. Ô tìm kiếm header
  tìm và tô sáng trực tiếp trong chương hiện tại; không dùng popup hoặc index
  liên chương.
- Các thay đổi không sửa nội dung học, API quiz, fragment ID, cấu trúc dữ liệu
  bài tập hoặc dependency. Không xóa file.

### Xác minh đã chạy

- Browser smoke test đủ 9 trang: mỗi trang có selector 9 chương, contents
  hợp lệ, search/settings, score indicator và Practice anchor; không có
  `pageerror`, tràn ngang ở viewport 390px.
- Responsive browser check tại 320, 360, 375, 390, 430, 768, 1024 và 1440px:
  không có horizontal overflow; target thao tác chính đạt ít nhất 44×44px.
  Bottom nav chỉ hiển thị ở mobile; contents sheet hiện ở mobile/tablet khi
  sidebar bị ẩn và được ẩn trên desktop rộng.
- Đã thao tác drawer mở/đóng bằng Escape và điều hướng sang Chương 2; TOC
  bottom sheet điều hướng đúng fragment; thử chế độ ngôn ngữ/Furigana và
  tìm kiếm song ngữ theo chương.
- `node --check` thành công cho toàn bộ JS trong `src/components/`,
  `src/main.js` và `public/assets/js/`.
- `npm.cmd run build` thành công trên bản sao tạm; kiểm tra có đủ 9 trang và
  module component trong `dist`. Không build trực tiếp lên `dist/` workspace
  do reparse-point đã ghi nhận trong audit.

## Cập nhật tinh chỉnh header và mục lục (2026-12-09)

- Header dùng thứ tự chapter selector bên trái, ô search ở giữa và settings
  bên phải. Ô tìm kiếm tối đa 560px và được căn giữa vùng giữa hai control
  ngoài cùng.
- Gỡ exercise-score badge khỏi header chung; không thay đổi chấm điểm hoặc
  control bài tập bên trong nội dung chương.
- Sidebar Chương 3 hiển thị 26 liên kết tới các chủ đề `.sub-h3` hiện có
  (32 liên kết tính cả các section/cover). Các tiêu đề thiếu ID nhận fragment
  ổn định; nội dung tiêu đề và nội dung học được giữ nguyên.
- Asset Furigana Chương 2 dùng đường dẫn có phiên bản
  `/assets/vendor/kuromoji/0.1.2/`. Dev server đặt `Cache-Control:
  public, max-age=31536000, immutable` cho tokenizer và dictionary; sau khi
  tải đủ, trình duyệt tái sử dụng cache qua lần tải trang tiếp theo. Xóa cache
  hoặc đổi phiên bản sẽ yêu cầu tải lại.

### Xác minh bổ sung

- Ở desktop 1440px, search rộng 560px và được căn giữa giữa selector/settings;
  thứ tự ba control đúng, exercise-score badge không còn.
- Chương 3: TOC có 32 liên kết và tất cả target tồn tại; chọn `#sec-3-3-4`
  cập nhật trạng thái active. Mobile sheet có 32 mục, chọn `#sec-3-5-6` đổi
  fragment và đóng sheet.
- Browser smoke test đủ 9 chương: không tràn ngang tại 390px mobile hoặc
  1440px desktop, không có page error. Chương 3 được kiểm tra thêm tại
  320/360/375/390/430/768/1024/1440px.
- `node --check` thành công cho 26 file JavaScript. Build thành công trong
  bản sao tạm: 9 trang, tokenizer có phiên bản, 12 file dictionary và license
  Apache-2.0. Workspace `dist/` không bị tác động.

## Cập nhật tìm kiếm và điều hướng gọn (2026-12-09)

- Ba mục Học tập/Luyện tập/Kết quả dùng hàng desktop cao 34px với
  trạng thái active bằng gạch đỏ; bottom navigation mobile cao tối thiểu 44px.
- Ô tìm kiếm trực tiếp trong header chỉ quét DOM chương hiện tại; highlight
  được chèn tại chỗ; Enter/Shift+Enter chuyển qua lại các kết quả có vòng lặp,
  Escape xóa từ khóa và gỡ highlight. Chuẩn hóa dấu tiếng Việt, Kana Nhật
  (Hiragana/Katakana và half-width) và dạng full-width. Không tạo popup, index
  chín chương, hoặc dịch/thuật ngữ mới.
- Mở chapter drawer sẽ thêm `rel="prefetch"` ưu tiên thấp cho tám tài liệu còn
  lại, không tải chương hiện tại; tắt prefetch trên Data Saver/2G. Việc điều
  hướng vẫn tải tài liệu chương thông thường, không chuyển thành SPA.
- Navigation từng chớp header cũ vì `main.js` được gọi sau nội dung chương và
  các script đồng bộ; module graph lại tải Chapter 3 TOC vô điều kiện rồi mới
  nạp phần navigation. Entry module nay đặt trong `<head>`, core modules dùng
  static imports song song, Chapter 3 TOC chỉ import ở Chương 3. Header được
  giữ `visibility: hidden` cho tới khi layout mới mount, vẫn giữ chỗ trong trang.
- `mountNavigation()` chạy sau `DOMContentLoaded` để chờ những chương dựng
  nội dung trong event này (đặc biệt Chương 4); khi đó chapter contents và
  Practice đều đọc đúng anchor. Trên mobile, các sidebar TOC cũ ẩn đi và sheet
  floating là điểm truy cập nội dung; active section được đồng bộ theo cuộn
  với `aria-current="location"` trên sheet và TOC desktop.
- Chương 2 bật Furigana mặc định khi vào trang; lần đầu tải tokenizer/dictionary,
  những lần sau trình duyệt tái dùng cache có phiên bản.
- Tiến độ bài tập dạng `.progress-wrap` được ẩn khỏi header để không chiếm chỗ
  tìm kiếm; dữ liệu và logic scoring bên trong chương không đổi.
- Browser xác nhận search tìm được cả bề mặt kanji, readings nằm trong ruby,
  tiếng Việt có/không dấu; highlight không làm thay đổi số ruby sau khi xóa.
  Search không hiện dialog và không trả kết quả chỉ có ở chương khác.
- Browser kiểm tra 9 chương tại 320, 360, 375, 390, 430, 768, 1024 và 1440px
  (72 kết hợp trang/viewport): không tràn ngang, đúng thứ tự header, đủ 3 mục
  navigation và không có page error.
- `node --check` thành công cho 26 file JavaScript; build bản sao tạm có đủ
  9 trang, tokenizer có phiên bản, 12 dictionary và license Apache-2.0.

## Thu gọn thanh điều hướng khi cuộn (2026-12-09)

- Khi cuộn xuống quá 72px trên desktop/tablet, hàng Học tập/Luyện tập/Kết quả
  thu gọn; hamburger, ô tìm kiếm và Cài đặt vẫn sticky ở đầu trang.
- Khi trở về đầu trang, hàng điều hướng hiện lại. Nếu focus đang ở một mục
  trong hàng đó, không tự ẩn để tránh làm mất focus bàn phím.
- Browser đo header từ 96px còn 58px khi cuộn; cả ba control còn lại vẫn cao
  44px. Trở về đầu trang khôi phục hàng điều hướng.

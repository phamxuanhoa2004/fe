# Báo cáo kết quả refactoring

Ngày hoàn tất: 2026-12-09

## Tóm tắt

Đã hoàn thành đợt refactor an toàn đầu tiên: tách CSS và JavaScript inline
khỏi Chương 1, 2, 4–9 sang tài nguyên theo chương, đồng thời giữ nguyên nội
dung, vị trí tải, thứ tự script classic và API global. Chương 3 vốn đã dùng
tài nguyên ngoài nên không cần di chuyển.

Đây là modularization theo ranh giới trang/tài nguyên, chưa phải tái cấu trúc
sâu thuật toán hoặc nội dung trong từng script. Không có file bị xóa vì chưa
xác minh được file hoặc đoạn code nào chắc chắn không được dùng.

## Cấu trúc cũ và mới

**Trước:** 9 trang HTML; Chương 1, 2, 4–9 chứa tổng cộng khoảng 6,431 dòng CSS
và 15,558 dòng JavaScript inline. Chương 3 đã có CSS/JS trong
`public/assets/`. Navigation và site controls đã được chia sẻ qua Web
Components trong `src/components/`.

**Sau:** các trang vẫn nằm tại `pages/`, dùng component/shared style hiện có;
CSS/JS riêng chương nằm trong `public/assets/`:

```text
public/assets/
  css/
    chapter-1.css ... chapter-9.css
  js/
    chapter-1-interactions.js
    chapter-1-furigana.js
    chapter-2.js
    chapter-3-core.js
    chapter-3-database.js
    chapter-3-network.js
    chapter-3-security.js
    chapter-4.js ... chapter-9.js
src/
  components/                  # không thay đổi
  styles/                      # không thay đổi
pages/
  chuong_1.html ... chuong_9.html
```

Tất cả script mới vẫn là script classic; các thẻ link/script thay thế giữ đúng
vị trí tại trang. Nội dung từng block được ghi ra asset và xác minh hash ngay
sau khi ghi. Hai script Chương 1 tiếp tục là hai file và chạy theo thứ tự cũ.

## File được tạo

- Tài liệu: `REFACTOR_AUDIT.md`, `NEW_ARCHITECTURE.md`,
  `REFACTOR_PROGRESS.md`, `REFACTOR_REPORT.md`.
- CSS: `public/assets/css/chapter-1.css`,
  `public/assets/css/chapter-2.css`,
  `public/assets/css/chapter-4.css` đến `public/assets/css/chapter-9.css`.
- JavaScript: `public/assets/js/chapter-1-interactions.js`,
  `public/assets/js/chapter-1-furigana.js`,
  `public/assets/js/chapter-2.js`,
  `public/assets/js/chapter-4.js` đến `public/assets/js/chapter-9.js`.

Tổng cộng 21 file mới (4 tài liệu, 8 CSS, 9 JS).

## File được chỉnh sửa

- `pages/chuong_1.html`
- `pages/chuong_2.html`
- `pages/chuong_4.html`
- `pages/chuong_5.html`
- `pages/chuong_6.html`
- `pages/chuong_7.html`
- `pages/chuong_8.html`
- `pages/chuong_9.html`
- `REFACTOR_PROGRESS.md` được cập nhật theo kết quả thực tế.

`pages/chuong_3.html`, component dùng chung, script build/dev và tài nguyên
Chương 3 không bị sửa. Không có file nào bị xóa. `dist/` tại workspace không
bị ghi hoặc xóa.

## Module và trùng lặp

- Tách trách nhiệm trình bày/hành vi khỏi HTML; giảm lượng HTML nguồn tương
  ứng mà không thay đổi các node nội dung được render.
- Giữ nguyên component điều hướng, điều khiển ngôn ngữ/furigana và stylesheet
  dùng chung hiện có; không nhân bản chúng vào từng chương.
- Không gộp các hàm quiz/ngôn ngữ/furigana có tên hoặc mục đích tương tự: các
  chương dùng cấu trúc dữ liệu/DOM riêng và chưa có test suite chứng minh phép
  gộp tương đương.
- Không xóa CSS, JS, hàm, biến hoặc thư viện. Audit không chứng minh được
  thành phần nào dư thừa; không có dependency bên thứ ba trong package.

## Kiểm thử và xác minh

| Kiểm tra | Kết quả |
|---|---|
| `node --check` cho toàn bộ 13 JS trong `public/assets/js/` | Thành công |
| Trang chương còn thẻ `<style>` hoặc script inline | Không còn |
| Tham chiếu asset cục bộ từ cả 9 HTML | Tồn tại đầy đủ |
| HTTP trên dev server cho index, 9 trang và asset Chương 3 | `200` |
| Browser sau thay đổi: 9 trang, điều hướng 9 chương/controls | Thành công |
| Browser page error/console error sau thay đổi | Không có |
| Độ dài văn bản render so với baseline từng trang | Khớp cả 9 trang |
| Responsive ở viewport 390 px | Không tràn ngang trên cả 9 trang |
| ID trùng và handler inline thiếu hàm sau render | Không phát hiện |
| Nội dung động Chương 3 | 5 container hoạt động; số node con 8, 5, 42, 17, 11 |
| Tương tác controls Chương 5 | Chuyển Japanese/song ngữ và ẩn/hiện furigana hoạt động, trạng thái khôi phục đúng |
| `npm.cmd run build` | Thành công trên bản sao tạm |
| Preview của bản build: 9 trang và tài nguyên mới | `200`; bản sao tạm đã dọn |

`package.json` không có script test/lint; không tuyên bố đã chạy test suite
không tồn tại.

## Vấn đề còn lại và bước tiếp theo

- Một số JS riêng chương vẫn lớn (ví dụ Chương 2 khoảng 5 nghìn dòng, Chương 4
  và 9 khoảng 2.5–3.2 nghìn dòng). Tách tiếp thành logic và dữ liệu cần một
  đợt riêng theo từng chương, kèm test tương tác; không thực hiện hàng loạt vì
  có thể làm đổi API global hoặc nội dung dựng động.
- Chưa có cơ sở an toàn để loại bỏ CSS selector/hàm/file; static search không
  đủ nhận diện class/ID sinh từ template hay sự kiện chạy lúc runtime.
- `scripts/build.js` xóa `dist/` trước khi build; do `dist/` workspace hiện có
  reparse-point, tiếp tục chỉ chạy build trên đầu ra đã xác minh hoặc bản sao.
- Workspace đang là thư mục chưa theo dõi dưới repo cha `C:\Users\it202`; Git
  không cung cấp diff riêng đáng tin cậy cho các file trong project này.

## Đợt thiết kế và triển khai điều hướng (2026-12-09)

### Thay đổi

- Tạo `src/components/navigation-data.js` để lấy chapter, TOC, Practice anchor
  và records tìm kiếm từ DOM hiện có.
- Tạo `src/components/global-navigation.js`,
  `src/components/chapter-contents-navigation.js`,
  `src/components/bilingual-search.js` và
  `src/components/navigation-shell.js`.
- Sửa `src/components/chapter-navigation.js` thành selector/drawer riêng cho
  9 chương; drawer có tìm kiếm tên Việt/Nhật, trạng thái chương hiện tại và
  tiến độ đọc lưu cục bộ.
- Sửa `src/components/chapter-site-controls.js` để gom ngôn ngữ/Furigana vào
  settings panel, gọi lại handler từng trang và cung cấp cả Việt-only.
- Sửa `src/main.js` để gắn shared navigation và bỏ qua navigation/search trong
  iframe indexer.
- Sửa `src/styles/chapter-navigation.css` cho desktop global/content navigation,
  mobile header, bottom navigation, drawer, search dialog, settings và bottom
  sheet; gồm safe-area, z-index, focus và reduced-motion.
- Cập nhật `NAVIGATION_ARCHITECTURE.md` và `REFACTOR_PROGRESS.md`.

### Cấu trúc và bảo toàn

Global navigation, chapter selector và chapter contents là ba component riêng.
Desktop có global navigation ngang và selector chương; TOC hiện có ở sidebar
trái, không còn nút contents dư trên header. Mobile có chapter drawer riêng,
contents bottom sheet riêng và global bottom navigation. Tablet có contents
sheet khi sidebar hiện hữu bị ẩn. Luyện tập dùng anchor bài tập có sẵn; Thi
thử/Kết quả disabled vì chưa có module thật. Tìm kiếm index lazy từ nội dung
DOM render của cả 9 chương, giữ nguyên nhãn, văn bản song ngữ, ruby/readings
và fragment ID. Local filters cũ Chương 2/8/9 vẫn có thể bật riêng bằng
checkbox. Không thêm dependency, không sửa nội dung học/quiz hoặc section
ID; HTML Chương 3 chỉ chuyển component TOC hiện có vào sidebar. Không xóa file.

Chương 2 không có Furigana handler gốc hoặc dữ liệu `<ruby>/<rt>`. Panel dùng
toggle CSS chung và thông báo rõ rằng nội dung hiện tại không có readings để
thay đổi; không thêm Furigana giả.

### Kiểm thử điều hướng

| Kiểm tra | Kết quả |
|---|---|
| Browser smoke test toàn bộ 9 chương | 9/9 có selector 9 chương, TOC hợp lệ, Practice anchor, search/settings và progress indicator |
| Page errors trong browser smoke test | 0 |
| Viewport 320, 360, 375, 390, 430, 768, 1024, 1440 px | Không có tràn ngang; controls chính đạt tối thiểu 44×44 px |
| Drawer chapter và điều hướng sang Chương 2 | Đóng sau khi chọn; URL hiện hữu tải đúng |
| Contents sheet/dialog và fragment links | Mở/đóng bằng Escape; chọn mục điều hướng tới fragment hợp lệ |
| Mobile bottom nav trong exam state | Ẩn khi `body[data-exam-state="active"]` |
| Search Nhật/Việt/kana và partial | Đã thử `離散数学`, `りさんすうがく`, `プロセッサ`, `toan roi rac`, `知的財産権`; kết quả có bilingual context và link chapter/section gốc |
| Ngôn ngữ/Furigana và local search | Handler gốc được kích hoạt; Chương 2 toggle CSS đổi trạng thái nhưng không có readings để ẩn/hiện; local filter bật/tắt được |
| `node --check` | Thành công cho `src/components/*.js`, `src/main.js` và toàn bộ `public/assets/js/*.js` |
| Build | `npm.cmd run build` thành công trên bản sao tạm; kiểm tra có đủ 9 trang và 9 component module; workspace `dist/` không bị ghi |

### Giới hạn còn lại

- Index lần đầu tải tuần tự DOM render của 9 chương trong các iframe cùng origin;
  phần tìm kiếm có thông báo tiến độ và báo lỗi nếu không thể index đầy đủ. Đây
  là chi phí khởi tạo một lần cho mỗi lần tải trang, chưa có chỉ mục build-time.
- Mock Exams và Results chưa hoạt động vì dự án chưa có module/route/dữ liệu
  thật; không triển khai placeholder giả.

## Sửa giao diện theo phản hồi người dùng (2026-12-09)

- Đã bỏ chữ cạnh icon hamburger nhưng giữ nhãn accessible; drawer vẫn mở và
  chọn Chương 2 trong 9 liên kết, sau đó đóng đúng.
- Đã chuyển bottom/global navigation thành Học tập, Luyện tập, Thi thử, Kết
  quả. Học tập đi tới anchor đầu chương không reload tài liệu.
- Contents navigation được gắn ngoài header sticky. Nút không hiện trên desktop
  rộng; mobile/tablet dùng floating button/bottom sheet. Chapter 3 giữ TOC ở
  sidebar trái trên desktop, dùng sheet khi sidebar responsive ẩn.
- Chương 2 Furigana toggle đổi trạng thái và style class; runtime xác nhận
  không có `rt`, vì vậy nội dung không thay đổi cho tới khi dữ liệu readings
  được bổ sung.
- Contents control được đặt cao hơn nút lên đầu trang có sẵn của Chương 2;
  browser kiểm tra không giao nhau tại 320, 390, 768 và 1024px.
- Browser smoke test 9/9 chương tại 390, 768, 1440px: không horizontal
  overflow hoặc `pageerror`; Chương 2/3 được kiểm tra thêm tại 320, 360, 375,
  430 và 1024px. Đã kiểm tra drawer, tablet/mobile contents, Chapter 3 sidebar,
  sheet navigation, và toggle Furigana.
- Syntax check 23 file JS đạt; build thành công trên bản sao tạm với đủ 9 trang
  và 9 component module. Không chạy build trực tiếp trên `dist/` workspace.

## Thu gọn header và bỏ nút lên đầu trang (2026-12-09)

- Bỏ dòng mô tả tên chương khỏi header của cả 9 chương; chuyển `第1章`–`第9章`
  vào trong nút hamburger, vẫn giữ accessible name cho nút.
- Xóa nút mũi tên lên đầu trang khỏi Chương 2. Kiểm tra toàn workspace chỉ có
  một instance của nút này.
- Browser kiểm tra 9 trang ở 390px và 1440px: nhãn chương trong hamburger
  chính xác, title line và nút top-scroll không còn, không tràn ngang.
- Lúc lập báo cáo điều hướng, Furigana Chương 2 còn chờ xác nhận phạm vi;
  phần triển khai được duyệt và hoàn tất sau đó được ghi riêng bên dưới.

## Thêm Furigana cho Chương 2 (được duyệt sau báo cáo điều hướng)

- Người dùng duyệt áp dụng cho toàn bộ tiếng Nhật trong Chương 2 và chọn
  Kuromoji với dictionary cục bộ; nội dung không được gửi tới dịch vụ ngoài.
- Tạo `src/components/chapter-2-furigana.js`: nạp tokenizer lần đầu người học
  bật Furigana, chuyển katakana reading sang hiragana, thêm `<ruby>/<rt>` cho
  token kanji có reading, bỏ qua phần tiếng Việt và vùng SVG/script/style,
  đồng thời theo dõi nội dung DOM được thêm sau.
- Sửa `src/components/chapter-site-controls.js` để toggle bất đồng bộ, báo
  trạng thái tải/lỗi, mặc định tắt trước khi phát sinh tải dictionary; lần
  đầu cần tải khoảng 18 MB dữ liệu từ điển cục bộ.
- Cập nhật `scripts/dev-server.js` để chỉ ánh xạ bundle và các file dictionary
  Kuromoji được phép; cập nhật `scripts/build.js` để đóng gói bundle,
  dictionary và giấy phép Apache-2.0.
- Thêm cách trình bày ruby trong stylesheet riêng Chương 2; không sửa văn bản
  gốc hoặc nội dung tiếng Việt.
- Kiểm tra `node --check` cho module Furigana, controls và build/dev scripts:
  thành công. Smoke test Kuromoji xác nhận readings cho `主記憶装置`,
  `演算装置`, `命令` và `構成`.
- Browser Chương 2 tạo 8.991 ruby HTML và 84 Furigana SVG; không annotation
  tiếng Việt, không còn trường hợp `章` bị gán nhầm reading `あきら`. Toggle
  tắt ẩn cả `<rt>` và SVG readings; thêm text động được annotation; chuyển
  Nhật/song ngữ giữ nguyên trạng thái. Tất cả 13 phản hồi vendor trả HTTP 200,
  không có `pageerror`.
- Kiểm tra viewport 320, 360, 375, 390, 430, 768, 1024 và 1440 px không tràn
  ngang.
- Build thành công trên bản sao an toàn; `dist` có 12 file dictionary, bundle
  Kuromoji và license Apache-2.0. Không ghi/xóa workspace `dist/`.

## Cập nhật cuối: header, TOC Chương 3 và cache Furigana

- Căn bilingual-search vào giữa header, giữa chapter selector và settings;
  thứ tự desktop/mobile vẫn là menu → search → settings. Ở 1440px, trigger
  search rộng 560px, nằm tại x=438–998px và căn giữa vùng giữa hai control.
- Gỡ badge bài tập `0/25` khỏi header mà không đổi scoring hoặc bài tập thật.
- Chương 3 dùng 26 liên kết mục con lấy từ tiêu đề có sẵn, ngoài section/
  cover links (32 liên kết tổng). Các heading được thêm fragment ID còn thiếu;
  văn bản và nội dung học được giữ nguyên. Chọn subsection cập nhật active
  state; contents sheet mobile điều hướng đúng fragment rồi tự đóng.
- Furigana Chương 2 dùng URL theo phiên bản `0.1.2` và header cache immutable
  một năm. Browser đã xác nhận 13 tài nguyên tokenizer/dictionary được dùng
  lại từ cache sau reload (`transferSize: 0`); xóa cache hoặc nâng phiên bản
  sẽ tải lại.

### Kiểm chứng bổ sung

| Kiểm tra | Kết quả |
|---|---|
| Chapter selector/search/settings trên desktop 1440px | Đúng thứ tự; search căn giữa; không còn badge |
| TOC Chương 3 | 32 liên kết; target hợp lệ; subsection active state hoạt động |
| Contents sheet Chương 3 trên mobile | 32 mục; chọn `#sec-3-5-6` điều hướng và đóng sheet |
| Browser smoke test cả 9 chương | Desktop 1440px và mobile 390px không tràn ngang hoặc page error |
| Responsive Chương 3 | 320, 360, 375, 390, 430, 768, 1024, 1440px không tràn ngang |
| JavaScript syntax | `node --check` thành công cho 26 file |
| Build an toàn | Thành công trong bản sao tạm: đủ 9 trang, 12 dictionary, tokenizer có phiên bản và license; workspace `dist/` không bị ghi |

## Cập nhật mới nhất: navigation gọn và tìm kiếm tại chỗ

- Bốn mục Học tập/Luyện tập/Thi thử/Kết quả được thu gọn: desktop cao 34px,
  trạng thái active là gạch đỏ; bottom navigation mobile giữ target 44px.
- Input tìm kiếm nằm trực tiếp trên header. Nó chỉ tìm trong DOM chương hiện
  tại, tô sáng kết quả ngay trong nội dung; Enter/Shift+Enter chuyển qua lại
  các kết quả có vòng lặp, Escape xóa truy vấn và highlight. Chuẩn hóa dấu
  tiếng Việt, Hiragana/Katakana gồm half-width, và ký tự full-width. Không còn
  dialog, iframe hoặc chỉ mục tìm kiếm liên chương; không tạo dữ liệu thuật
  ngữ/dịch nghĩa.
- Search đã kiểm tra từ khóa Nhật qua mặt chữ kanji và readings nằm trong
  `<ruby>`, cùng từ khóa tiếng Việt có/không dấu. Hiragana, Katakana và
  half-width cho cùng số kết quả; Enter/Shift+Enter chuyển tới vị trí kết quả
  mong muốn, Escape xóa highlight. Search không làm biến đổi nội dung bài.
- Chương 2 bật Furigana mặc định khi mở trang; toggle trong Cài đặt vẫn tắt/
  bật được. Browser xác nhận 8.991 ruby, mặc định bật và không có page error.
  Dictionary cục bộ được cache theo URL phiên bản đã cấu hình.
- Ẩn `.progress-wrap` bài tập khỏi header để dành không gian cho input search;
  logic scoring vẫn giữ nguyên.
- Browser kiểm tra 9 chương tại 320, 360, 375, 390, 430, 768, 1024 và 1440px
  (72 trường hợp): không tràn ngang, header đúng thứ tự, không page error.
- `node --check` đạt cho 26 file JavaScript. Build trong bản sao an toàn xác
  nhận đủ 9 trang, 12 dictionary, tokenizer có phiên bản và license Apache;
  workspace `dist/` không bị ghi.
- Khi cuộn desktop/tablet quá 72px, hàng global navigation thu gọn, còn
  hamburger/search/settings sticky; header đo từ 96px còn 58px và các controls
  giữ touch target 44px. Trở về đầu trang khôi phục hàng điều hướng; focus
  bàn phím đang ở nav sẽ không bị ẩn.
- Mở chapter drawer prefetch tám trang cùng origin ở ưu tiên thấp (bỏ qua
  chương đang đọc và kết nối Data Saver/2G); browser xác nhận đủ tám URL và
  drawer hoạt động. Chuyển chương vẫn dùng điều hướng tài liệu bình thường.
- Khắc phục header chớp giao diện cũ: đưa module entry lên `<head>`, tải core
  navigation modules song song và chỉ import Chapter 3 TOC tại trang 3. Header
  ẩn trước khi mount nhưng giữ chỗ trong layout. Browser xác nhận navigation
  hoàn tất trên 9/9 chương, chuyển drawer Chương 9 → 2 thành công, TOC Chương 3
  vẫn có 32 liên kết và không có `pageerror`.
- Sửa TOC Chương 4: trang render nội dung sau `DOMContentLoaded`, nên navigation
  nay mount sau event để tìm được 9 section và Practice target. Ẩn sidebar TOC
  trùng lặp trên mobile; contents sheet vẫn có 9 mục (Chương 4) và 18 mục
  (Chương 5), không tràn ngang tại 390px.
- `IntersectionObserver` đồng bộ trạng thái mục đang đọc vào sheet và TOC
  desktop; browser xác nhận mục Chương 1/4 đổi active theo vị trí cuộn và có
  kiểu tô sáng. Chọn `#sec-4-6` từ sheet đưa đúng mục tới viewport, cập nhật
  trạng thái active và đóng sheet. Không có lỗi JavaScript.

## Tích hợp đề thi FE IPA — thí điểm 2025

- Đã audit kiến trúc hiện tại và tạo `EXAM_ARCHITECTURE.md`; giữ site HTML tĩnh,
  không framework mới. `README.md` hướng dẫn đường dẫn module và cách chạy
  importer.
- Thêm `scripts/import_ipa_exams.py` và `requirements-exam-import.txt` để lấy
  trang archive/năm chính thức, chỉ chọn tên PDF FE 科目A/B, tải bốn PDF đề/đáp
  án năm 2025, trích xuất text/answer key và phát sinh JSON. Bản gốc có URL,
  SHA-256, attribution và page refs.
- Dữ liệu 2025 xác minh được 20 câu 科目A (trong bài thật 60 câu) và 6 câu
  科目B (trong bài thật 20 câu); số câu và toàn bộ đáp án trùng bộ câu hỏi công
  bố. Đây là tập câu công khai, không phải đề thi đầy đủ.
- Thêm giao diện `/exam/index.html`, dùng PDF gốc để giữ nội dung hình/bảng/mã
  giả; có selector, PDF view, answer selection, review flag, question map,
  next/previous, submit và scoring. Global nav có liên kết Thi thử; build/dev
  server phục vụ route, JSON và PDF.
- Đã kiểm tra cú pháp JS/Python, dữ liệu JSON và key arrays; browser test chấm
  科目A 2/20 và 科目B 6/6, đánh dấu câu xem lại, mở PDF, language toggle hiển thị
  rõ trạng thái dịch chờ duyệt; liên kết Thi thử từ Chương 4 hoạt động và mục
  Học tập vẫn active. Không tràn ngang trên các viewport 320, 360, 375, 390,
  430, 768, 1024, 1440 px.
- Chưa hoàn tất nội dung cần biên tập: bản dịch Việt đang null, IPA không cung
  cấp lời giải, topic mapping chưa được xác minh. Các trường này được đánh dấu
  chờ duyệt, không tạo lời giải hoặc ánh xạ giả. Chưa mở rộng sang năm khác.

## Gỡ module Thi thử theo yêu cầu (2026-12-09)

- Người dùng yêu cầu loại bỏ phần Thi thử. Đã gỡ mục navigation và active-state,
  route `/exam/`, UI/CSS/JS, importer và dữ liệu/PDF đề FE khỏi dự án.
- Build không còn sao chép route hoặc data đề thi. Học tập, Luyện tập và Kết quả
  vẫn giữ nguyên; không thay đổi nội dung học hoặc điều hướng chương.

## Tăng tốc tiếp tục học và vào bài tập (2026-12-09)

- Nút Học tập giờ lưu và khôi phục chương/mục đọc gần nhất trên cùng thiết bị;
  liên kết cập nhật theo mục đang đọc, kể cả khi chuyển sang chương khác.
- Nút Luyện tập đi thẳng tới bài tập hiện có của chương và trạng thái active
  được đồng bộ với anchor bài tập.
- Browser test xác nhận resume tới Chương 4 `#sec-4-3`, Practice tới
  `#sec-4-9`, không có page error và không tràn ngang ở 390px.

## Tối ưu mã nguồn và mobile (2026-12-09)

- Xóa `src/components/link-navigation.js` sau khi xác minh không còn tham
  chiếu trong HTML, module hoặc runtime; gỡ các CSS comment không hoạt động.
  Không xóa scripts chương vì chúng có script tag/import động hợp lệ.
- Trên mobile, nút Cài đặt chỉ hiện icon gear nhưng có accessible label; vùng
  tìm kiếm tại 320px tăng từ 79px lên 119px. Menu, search, settings, TOC và
  bottom nav được thử thao tác thực tế.
- Dev server có host LAN dạng opt-in để điện thoại cùng Wi-Fi truy cập, mặc
  định vẫn chỉ nghe trên localhost. README ghi rõ cách chạy và giới hạn an toàn.
- Smoke test 9 chương ở 320px/390px: 18/18 không tràn ngang, các control hiện
  diện, không có page error. Chương 4 xác nhận drawer, TOC, settings, search
  và nút Escape; LAN URL nội bộ trả HTTP 200. Build tạm và syntax checks đạt.

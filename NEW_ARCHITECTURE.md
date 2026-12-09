# Kiến trúc đích và kế hoạch di chuyển

## Mục tiêu

Giữ website đa trang HTML tĩnh và Node.js không dependency; tách nội dung trang,
trình bày và hành vi theo trách nhiệm mà không đổi URL, nội dung học, API toàn
cục đang được gọi từ HTML hoặc thứ tự khởi tạo. Đây là kiến trúc chuyển tiếp:
đầu tiên tách tài nguyên nguyên trạng, sau đó mới đánh giá refactor logic có
kiểm thử riêng.

## Cấu trúc mục tiêu

```text
index.html
pages/
  chuong_1.html ... chuong_9.html     # nội dung/khung HTML và điểm mount
public/assets/
  css/
    chapter-1.css ... chapter-9.css  # style riêng chương; chương 3 đã có
  js/
    chapter-1*.js ... chapter-9.js   # script classic riêng chương
    chapter-3-*.js                  # các module nội dung hiện có
src/
  components/                       # điều hướng và điều khiển dùng chung
  styles/                           # style dùng chung cho site
  main.js                           # đăng ký component dùng chung
scripts/
  build.js
  dev-server.js
dist/                               # đầu ra build, không sửa tay/không phải nguồn
```

`chapter-1*.js` cho phép giữ riêng hai script block hiện tại theo đúng thứ tự
thực thi; không gộp các block cho đến khi xác minh không có phụ thuộc vào ranh
giới script. Các chương còn lại có một script classic riêng. Mỗi trang giữ
stylesheet riêng tại vị trí hiện tại để bảo toàn thứ tự cascade với stylesheet
dùng chung.

## Phân định trách nhiệm

- `pages/`: nội dung học, ngữ nghĩa HTML, mount point và wiring tối thiểu của
  đúng chương. Không tái sinh hay viết lại nội dung.
- `public/assets/css/chapter-N.css`: quy tắc riêng chương. Không chuyển sang
  CSS module hoặc framework.
- `public/assets/js/chapter-N.js`: hành vi/dữ liệu riêng chương. Trong bước
  tách đầu tiên, giữ nguyên code và global function cần cho inline handler.
- `src/components/`: điều hướng chương, menu mục, điều khiển site và factory
  liên kết dùng chung; tiếp tục dùng Web Components hiện có.
- `src/styles/chapter-navigation.css`: style site dùng chung, gồm breakpoint
  và trạng thái menu/điều khiển.
- `public/assets/js/chapter-3-core.js`: runtime chia sẻ của các nội dung Chương
  3. Các file `chapter-3-database/network/security.js` tiếp tục đăng ký nội
  dung qua API hiện hữu và phải được tải sau core.
- `scripts/`: build/dev server giữ nguyên vai trò, không thêm dependency.
- `dist/`: chỉ là sản phẩm build. Không dùng làm nguồn chỉnh sửa.

## Quy tắc phụ thuộc và tương thích

1. Giữ nguyên URL `/pages/chuong_N.html`, đường dẫn `/src/...` và `/assets/...`;
   dev server/build hiện đã ánh xạ các đường dẫn này.
2. Thay inline style bằng `<link>` tại cùng vị trí trong `<head>`, giữ nguyên
   nội dung và thứ tự cascade.
3. Thay script inline bằng `<script src>` classic tại cùng vị trí trong HTML.
   Không thêm `type="module"`, `async` hoặc `defer`; giữ nguyên thứ tự block
   Chương 1 và thời điểm chạy của script dựng DOM.
4. Không chuyển handler sang event delegation và không đổi tên hàm global
   trong bước tách; HTML hiện gọi trực tiếp các hàm đó.
5. Không gộp logic quiz/furigana giữa các chương chỉ dựa trên tên hàm giống
   nhau. Trước tiên cần chứng minh API và mô hình DOM/dữ liệu tương thích.
6. Không xóa tài nguyên khi chưa rà cả tham chiếu HTML tĩnh, `import`, URL
   động, template được render và hành vi runtime.

## Các giai đoạn di chuyển

1. **Audit và baseline:** kiểm kê file/LOC/phụ thuộc; ghi nhận kiểm thử trang và
   asset trước khi sửa.
2. **Định nghĩa kiến trúc:** thống nhất cấu trúc trên trước khi di chuyển.
3. **Tách trình bày:** đưa style inline của chương 1, 2, 4–9 vào CSS theo
   chương; giữ selector, breakpoint và thứ tự.
4. **Tách hành vi:** đưa từng script inline sang JS classic theo chương, thay
   tại đúng vị trí và giữ nguyên code, global handler, thứ tự.
5. **Kiểm chứng:** xác nhận asset route/import, cú pháp, render/console, điều
   hướng, responsive; chạy build trên bản sao tạm vì `dist/` hiện có reparse
   point và build script xóa thư mục đầu ra.
6. **Cleanup có bằng chứng:** chỉ xóa CSS/JS/file sau khi kiểm tra toàn bộ đồ
   thị tham chiếu tĩnh và runtime. Bước này không tự động nằm trong lần tách.

## Phạm vi refactor đầu tiên

Lần đầu chỉ thực hiện bước tách CSS/JS nguyên trạng cho Chương 1, 2, 4–9.
Chương 3 đã tách sẵn. Không thay nội dung học, markup nội dung, thuật toán,
component, API hay phụ thuộc. Việc phân rã sâu hơn các script hàng nghìn dòng
sẽ cần thực hiện từng chương với kiểm thử chức năng cụ thể thay vì thay đổi
hàng loạt không có đường lui.

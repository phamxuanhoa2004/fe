// ============== 3-3 DATABASE - PART 1 (pp. 176-180: 3-3-1) ==============
      window.registerChapterModule("content-3-3", [
        // ---- PAGE 176 (EVEN) ----
        buildPage(
          176,
          "even",
          renderSanko([
            {
              title: "データベース{管理|かんり}システム",
              titleVi: "Hệ quản trị cơ sở dữ liệu (DBMS)",
              jp: "→「3-3-1 4 データベース{管理|かんり}システム」",
              vi: "→ Xem mục 「3-3-1 4 Hệ quản trị cơ sở dữ liệu」",
            },
          ]),
          `
    <div class="section-banner">
      <div class="section-num-box">3-3</div>
      <div class="section-title-box">
        <h2>データベース</h2>
        <div class="vi-text" style="border:none;padding:0;font-weight:700;">Cơ sở dữ liệu (Database)</div>
      </div>
    </div>

    <div class="sub-h3">3-3-1 データベース${parseRuby("{方式|ほうしき}")} <span class="vi-text" style="border:none;font-size:0.82em;">(Phương thức cơ sở dữ liệu)</span></div>
    ${renderBilingual(
      "{従来|じゅうらい}、{業務|ぎょうむ}に{使|つか}われるデータは、プログラム({処理|しょり})ごとにファイルで{保存|ほぞん}していました。この{方式|ほうしき}では、データの{形式|けいしき}に{合|あ}わせてプログラムを{作成|さくせい}するため、データ{形式|けいしき}の{変更|へんこう}にプログラムが{柔軟|じゅうなん}に{対応|たいおう}できない{問題点|もんだいてん}があり、その{問題点|もんだいてん}を{解決|かいけつ}するためにデータベースが{考|かんが}えられました。",
      "Trước đây, dữ liệu dùng trong nghiệp vụ được lưu bằng tệp riêng cho từng chương trình (xử lý). Với cách này, chương trình phải viết theo định dạng dữ liệu nên nảy sinh nhược điểm là không thể linh hoạt thích ứng khi định dạng dữ liệu thay đổi. Để giải quyết vấn đề đó, cơ sở dữ liệu (Database) đã được nghĩ ra.",
    )}

    <div class="h4-num"><span class="circle-num">1</span><span>データベース <span class="vi-text" style="border:none;font-weight:600;">(Cơ sở dữ liệu)</span></span></div>
    ${renderBilingual(
      "「データベース」とは、{様々|さまざま}なデータ({情報|じょうほう})を、ある{目的|もくてき}を{持|も}った{単位|たんい}にまとめ、ひとつの{場所|ばしょ}に{集中|しゅうちゅう}して{格納|かくのう}したものです。{例|たと}えば、{商品情報|しょうひんじょうほう}や{顧客情報|こきゃくじょうほう}といった{単位|たんい}でまとめ、データベースで{集中|しゅうちゅう}して{管理|かんり}するときに{使|つか}われます。データベースは、データベース{管理|かんり}システムによって{集中管理|しゅうちゅうかんり}されます。{複数|ふくすう}の{利用者|りようしゃ}が{同時|どうじ}に{利用|りよう}したり、データの{損失|そんしつ}を{防|ふせ}いだりすることができ、{業務|ぎょうむ}の{効率化|こうりつか}を{図|はか}ることができます。",
      "“Cơ sở dữ liệu (Database)” là tập hợp nhiều loại dữ liệu (thông tin) theo những đơn vị có mục đích nhất định và lưu trữ tập trung tại một nơi. Ví dụ gộp theo đơn vị thông tin sản phẩm, thông tin khách hàng để quản lý tập trung. Cơ sở dữ liệu được quản lý tập trung bởi Hệ quản trị CSDL (DBMS), cho phép nhiều người dùng đồng thời, phòng chống mất dữ liệu và nâng cao hiệu quả nghiệp vụ.",
    )}

    <div class="h5-paren">(1) データベースの${parseRuby("{特徴|とくちょう}")} <span class="vi-text" style="display:inline;border:none;">(Đặc điểm của cơ sở dữ liệu)</span></div>
    ${renderBilingual(
      "データベースの{特徴|とくちょう}には、{次|つぎ}のようなものがあります。これらの{特徴|とくちょう}は、データベース{管理|かんり}システムの{機能|きのう}によって{実現|じつげん}されます。",
      "Các đặc điểm của cơ sở dữ liệu như sau, và được hiện thực hóa nhờ các chức năng của DBMS:",
    )}
    ${renderTable(
      ["{特徴|とくちょう}", "{説明|せつめい}"],
      ["Đặc điểm", "Giải thích"],
      [
        [
          {
            jp: "データの{集中管理|しゅうちゅうかんり}",
            vi: "Quản lý tập trung dữ liệu",
          },
          {
            jp: "データの{重複|ちょうふく}を{取|と}り{除|のぞ}いて{管理|かんり}するので、{矛盾|むじゅん}なくデータ{間|かん}の{関係|かんけい}を{保|たも}ってデータを{集中管理|しゅうちゅうかんり}できる。",
            vi: "Loại bỏ sự trùng lặp dữ liệu để quản lý tập trung mà vẫn giữ đúng mối quan hệ giữa các dữ liệu không mâu thuẫn.",
          },
        ],
        [
          {
            jp: "データの{同時利用|どうじりよう}",
            vi: "Sử dụng đồng thời dữ liệu",
          },
          {
            jp: "データに{対|たい}して、{同時|どうじ}に{操作|そうさ}({検索|けんさく}や{更新|こうしん}など)ができる。{例|たと}えば、{同|おな}じデータを{同時|どうじ}に{更新|こうしん}しても、{矛盾|むじゅん}が{起|お}こらない。これは、{同時実行制御|どうじじっこうせいぎょ}({排他制御|はいたせいぎょ})などの{機能|きのう}によって{実現|じつげん}される。",
            vi: "Có thể thao tác (tìm kiếm, cập nhật...) đồng thời. Dù nhiều người cùng cập nhật một dữ liệu cũng không xảy ra mâu thuẫn nhờ cơ chế kiểm soát thực thi đồng thời (điều khiển loại trừ lẫn nhau).",
          },
        ],
        [
          { jp: "データの{保全|ほぜん}", vi: "Bảo toàn dữ liệu" },
          {
            jp: "バックアップやリカバリ、{障害復旧|しょうがいふっきゅう}など、データを{保全|ほぜん}することが{容易|ようい}にできる。これは、バックアップ{機能|きのう}やログ{運用|うんよう}などの{機能|きのう}によって{実現|じつげん}される。",
            vi: "Dễ dàng bảo toàn dữ liệu như sao lưu (backup), khôi phục (recovery) khi sự cố nhờ chức năng backup và ghi nhật ký (log).",
          },
        ],
        [
          { jp: "データの{機密保護|きみつほご}", vi: "Bảo mật dữ liệu" },
          {
            jp: "{利用者|りようしゃ}IDとパスワードなどを{利用|りよう}して、データに{対|たい}してアクセス{権|けん}を{設定|せってい}できる。{利用者|りようしゃ}は、データベース{管理者|かんりしゃ}から{設定|せってい}されたアクセス{権|けん}の{範囲|はんい}でデータを{操作|そうさ}する。",
            vi: "Thiết lập quyền truy cập bằng ID người dùng và mật khẩu; người dùng chỉ thao tác trong phạm vi quyền được quản trị viên cấp.",
          },
        ],
        [
          {
            jp: "データとプログラムの{独立|どくりつ}",
            vi: "Tính độc lập giữa dữ liệu và chương trình",
          },
          {
            jp: "データはプログラムと{切|き}り{離|はな}し、{独立|どくりつ}して{管理|かんり}する。これによって、データ{形式|けいしき}が{変更|へんこう}されても、プログラムの{修正|しゅうせい}が{発生|はっせい}しないか、{発生|はっせい}しても{局所化|きょくしょか}できる。",
            vi: "Tách rời dữ liệu khỏi chương trình để quản lý độc lập. Nhờ đó khi định dạng dữ liệu thay đổi, chương trình không phải sửa hoặc chỉ sửa ở phạm vi rất hẹp.",
          },
        ],
      ],
    )}
    `,
        ),

        // ---- PAGE 177 (ODD) ----
        buildPage(
          177,
          "odd",
          renderSanko([
            {
              title: "RDB",
              titleVi: "CSDL quan hệ",
              jp: "「Relational DataBase」の{略|りゃく}。",
              vi: "Viết tắt của Relational DataBase.",
            },
            {
              title: "{関係|かんけい}モデル",
              titleVi: "Mô hình quan hệ",
              jp: "{関係|かんけい}データベース{自体|じたい}の{構造|こうぞう}を{表現|ひょうげん}するときに{使|つか}われる{言葉|ことば}のこと。",
              vi: "Thuật ngữ dùng để biểu thị cấu trúc của bản thân CSDL quan hệ.",
            },
            {
              title: "HDB",
              titleVi: "CSDL phân cấp",
              jp: "「Hierarchical DataBase」の{略|りゃく}。",
              vi: "Viết tắt của Hierarchical DataBase.",
            },
            {
              title: "{階層|かいそう}モデル",
              titleVi: "Mô hình phân cấp",
              jp: "{階層型|かいそうがた}データベース{自体|じたい}の{構造|こうぞう}を{表現|ひょうげん}するときに{使|つか}われる{言葉|ことば}のこと。",
              vi: "Thuật ngữ dùng để biểu thị cấu trúc của CSDL phân cấp.",
            },
            {
              title: "{構造型|こうぞうがた}データベース",
              titleVi: "CSDL có cấu trúc",
              jp: "データ{同士|どうし}に{階層|かいそう}やつながりを{持|も}たせることでデータを{管理|かんり}するデータベースのこと。{階層型|かいそうがた}データベースや{網型|あみがた}データベースは、{構造型|こうぞうがた}データベースに{含|ふく}まれる。",
              vi: "CSDL quản lý dữ liệu bằng cách tạo phân cấp hoặc liên kết giữa các dữ liệu (gồm CSDL phân cấp và CSDL mạng).",
            },
            {
              title: "NDB",
              titleVi: "CSDL mạng",
              jp: "「Network DataBase」の{略|りゃく}。",
              vi: "Viết tắt của Network DataBase.",
            },
            {
              title: "{網|あみ}モデル",
              titleVi: "Mô hình mạng",
              jp: "{網型|あみがた}データベース{自体|じたい}の{構造|こうぞう}を{表現|ひょうげん}するときに{使|つか}われる{言葉|ことば}のこと。「ネットワークモデル」ともいう。",
              vi: "Thuật ngữ dùng biểu thị cấu trúc của CSDL mạng (còn gọi là Network Model).",
            },
          ]),
          `
    <div class="h5-paren">(2) データベースの${parseRuby("{種類|しゅるい}")} <span class="vi-text" style="display:inline;border:none;">(Các loại cơ sở dữ liệu)</span></div>
    ${renderBilingual(
      "データベースには、データを{管理|かんり}する{構造|こうぞう}の{違|ちが}いなどによって、{様々|さまざま}な{種類|しゅるい}があります。{代表的|だいひょうてき}なデータベースには、{次|つぎ}のような{種類|しゅるい}があります。",
      "Tùy vào sự khác biệt về cấu trúc quản lý dữ liệu, có nhiều loại CSDL khác nhau. Các loại tiêu biểu gồm:",
    )}

    <div class="h5-paren">● ${parseRuby("{関係|かんけい}データベース")} <span class="vi-text" style="display:inline;border:none;">(Cơ sở dữ liệu quan hệ - RDB)</span></div>
    ${renderBilingual(
      "「{関係|かんけい}データベース」とは、データを{表形式|ひょうけいしき}で{管理|かんり}するデータベースのことです。{複数|ふくすう}の{表同士|ひょうどうし}が{項目|こうもく}の{値|あたい}で{関連付|かんれんづ}けられて{構成|こうせい}されます。「リレーショナルデータベース」、「RDB」ともいいます。",
      "“Cơ sở dữ liệu quan hệ” là CSDL quản lý dữ liệu dưới dạng bảng (table). Nhiều bảng được liên kết với nhau qua giá trị của các cột (mục). Còn gọi là Relational Database hay RDB.",
    )}
    <div class="diagram-card">
      <div class="diagram-title">${parseRuby("{関係|かんけい}データベースの{例|れい}")} / Minh họa CSDL quan hệ (p.177)</div>
      <div style="display:flex;gap:16px;justify-content:center;flex-wrap:wrap;font-size:0.84rem;">
        <table class="tb-table" style="width:auto;margin:0;">
          <thead><tr><th>学籍番号</th><th>授業名</th></tr></thead>
          <tbody>
            <tr><td>2025010</td><td>数学1</td></tr>
            <tr><td>2025021</td><td>英語</td></tr>
            <tr><td>2025021</td><td>数学1</td></tr>
            <tr><td>2025021</td><td>フランス語</td></tr>
          </tbody>
        </table>
        <table class="tb-table" style="width:auto;margin:0;">
          <thead><tr><th>授業名</th><th>教室</th></tr></thead>
          <tbody>
            <tr><td>数学1</td><td>A103</td></tr>
            <tr><td>英語</td><td>B211</td></tr>
            <tr><td>フランス語</td><td>B211</td></tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="h5-paren">● ${parseRuby("{階層型|かいそうがた}データベース")} <span class="vi-text" style="display:inline;border:none;">(Cơ sở dữ liệu phân cấp - HDB)</span></div>
    ${renderBilingual(
      "「{階層型|かいそうがた}データベース」とは、データを{階層構造|かいそうこうぞう}で{管理|かんり}するデータベースのことです。{データ間|でーたかん}は1{対多|たいた}の{親子関係|おやこかんけい}で{構成|こうせい}されます。「HDB」ともいいます。",
      "“CSDL phân cấp” là CSDL quản lý dữ liệu theo cấu trúc cây phân cấp. Quan hệ giữa các dữ liệu là quan hệ cha-con 1-nhiều (1:N). Còn gọi là HDB.",
    )}
    <div class="diagram-card">
      <svg viewBox="0 0 540 135" style="max-width:100%;height:auto;">
        <rect x="65" y="10" width="80" height="26" fill="#fecaca" stroke="#dc2626"/><text x="105" y="27" text-anchor="middle" font-size="11" font-weight="bold">A103</text>
        <rect x="335" y="10" width="80" height="26" fill="#fecaca" stroke="#dc2626"/><text x="375" y="27" text-anchor="middle" font-size="11" font-weight="bold">B211</text>
        <line x1="105" y1="36" x2="105" y2="55" stroke="#475569"/>
        <path d="M375 36 V45 H310 V55 M375 45 H440 V55" stroke="#475569" fill="none"/>
        <rect x="65" y="55" width="80" height="26" fill="#fff" stroke="#64748b"/><text x="105" y="72" text-anchor="middle" font-size="11">数学1</text>
        <rect x="270" y="55" width="80" height="26" fill="#fff" stroke="#64748b"/><text x="310" y="72" text-anchor="middle" font-size="11">英語</text>
        <rect x="400" y="55" width="80" height="26" fill="#fff" stroke="#64748b"/><text x="440" y="72" text-anchor="middle" font-size="11">フランス語</text>
        <path d="M105 81 V91 H55 V102 M105 91 H155 V102" stroke="#475569" fill="none"/>
        <line x1="310" y1="81" x2="310" y2="102" stroke="#475569"/>
        <line x1="440" y1="81" x2="440" y2="102" stroke="#475569"/>
        <rect x="15" y="102" width="80" height="24" fill="#f8fafc" stroke="#94a3b8"/><text x="55" y="118" text-anchor="middle" font-size="10">2025010</text>
        <rect x="115" y="102" width="80" height="24" fill="#f8fafc" stroke="#94a3b8"/><text x="155" y="118" text-anchor="middle" font-size="10">2025021</text>
        <rect x="270" y="102" width="80" height="24" fill="#f8fafc" stroke="#94a3b8"/><text x="310" y="118" text-anchor="middle" font-size="10">2025021</text>
        <rect x="400" y="102" width="80" height="24" fill="#f8fafc" stroke="#94a3b8"/><text x="440" y="118" text-anchor="middle" font-size="10">2025021</text>
      </svg>
    </div>

    <div class="h5-paren">● ${parseRuby("{網型|あみがた}データベース")} <span class="vi-text" style="display:inline;border:none;">(Cơ sở dữ liệu mạng - NDB)</span></div>
    ${renderBilingual(
      "「{網型|あみがた}データベース」とは、データ{同士|どうし}が{網|あみ}の{目|め}のようにつながった{状態|じょうたい}で{管理|かんり}するデータベースのことです。データ{間|かん}は{多対多|たたいた}の{親子関係|おやこかんけい}で{構成|こうせい}されます。「ネットワーク{型|がた}データベース」、「NDB」ともいいます。",
      "“CSDL mạng” là CSDL quản lý dữ liệu ở trạng thái liên kết chằng chịt như mắt lưới. Quan hệ giữa các dữ liệu là quan hệ cha-con nhiều-nhiều (M:N). Còn gọi là Network Database hay NDB.",
    )}
    <div class="diagram-card">
      <svg viewBox="0 0 540 135" style="max-width:100%;height:auto;">
        <rect x="65" y="10" width="80" height="26" fill="#fecaca" stroke="#dc2626"/><text x="105" y="27" text-anchor="middle" font-size="11" font-weight="bold">A103</text>
        <rect x="335" y="10" width="80" height="26" fill="#fecaca" stroke="#dc2626"/><text x="375" y="27" text-anchor="middle" font-size="11" font-weight="bold">B211</text>
        <line x1="105" y1="36" x2="105" y2="55" stroke="#475569"/>
        <path d="M375 36 V45 H310 V55 M375 45 H440 V55" stroke="#475569" fill="none"/>
        <rect x="65" y="55" width="80" height="26" fill="#fff" stroke="#64748b"/><text x="105" y="72" text-anchor="middle" font-size="11">数学1</text>
        <rect x="270" y="55" width="80" height="26" fill="#fff" stroke="#64748b"/><text x="310" y="72" text-anchor="middle" font-size="11">英語</text>
        <rect x="400" y="55" width="80" height="26" fill="#fff" stroke="#64748b"/><text x="440" y="72" text-anchor="middle" font-size="11">フランス語</text>
        <line x1="95" y1="81" x2="65" y2="102" stroke="#475569"/>
        <line x1="125" y1="81" x2="355" y2="102" stroke="#dc2626"/>
        <line x1="310" y1="81" x2="365" y2="102" stroke="#dc2626"/>
        <line x1="440" y1="81" x2="385" y2="102" stroke="#dc2626"/>
        <rect x="25" y="102" width="80" height="24" fill="#f8fafc" stroke="#94a3b8"/><text x="65" y="118" text-anchor="middle" font-size="10">2025010</text>
        <rect x="330" y="102" width="80" height="24" fill="#fee2e2" stroke="#dc2626"/><text x="370" y="118" text-anchor="middle" font-size="10" font-weight="bold">2025021</text>
      </svg>
    </div>
    `,
        ),

        // ---- PAGE 178 (EVEN) ----
        buildPage(
          178,
          "even",
          renderSanko([
            {
              title: "オブジェクト{指向|しこう}",
              titleVi: "Hướng đối tượng",
              jp: "→「4-3-4 3 オブジェクト{指向設計|しこうせっけい}」",
              vi: "→ Xem mục 「4-3-4 3 Thiết kế hướng đối tượng」",
            },
            {
              title: "XML",
              titleVi: "Ngôn ngữ XML",
              jp: "→「1-2-5 (2) XML」",
              vi: "→ Xem mục 「1-2-5 (2) XML」",
            },
            {
              title: "データベースの{概念設計|がいねんせっけい}",
              titleVi: "Thiết kế khái niệm CSDL",
              jp: "→「3-3-2 1 データベースの{概念設計|がいねんせっけい}」",
              vi: "→ Xem mục 「3-3-2 1 Thiết kế khái niệm CSDL」",
            },
            {
              title: "データベースの{論理設計|ろんりせっけい}",
              titleVi: "Thiết kế logic CSDL",
              jp: "→「3-3-2 2 データベースの{論理設計|ろんりせっけい}」",
              vi: "→ Xem mục 「3-3-2 2 Thiết kế logic CSDL」",
            },
            {
              title: "データベースの{物理設計|ぶつりせっけい}",
              titleVi: "Thiết kế vật lý CSDL",
              jp: "→「3-3-2 3 データベースの{物理設計|ぶつりせっけい}」",
              vi: "→ Xem mục 「3-3-2 3 Thiết kế vật lý CSDL」",
            },
            {
              title: "ANSI",
              titleVi: "Viện tiêu chuẩn quốc gia Hoa Kỳ (ANSI)",
              jp: "→「9-2-5 2 (3) その他」",
              vi: "→ Xem mục 「9-2-5 2 (3) Khác」",
            },
          ]),
          `
    <div class="h5-paren">● その{他|た}のデータベース <span class="vi-text" style="display:inline;border:none;">(Các loại CSDL khác)</span></div>
    ${renderBilingual("その{他|た}のデータベースには、{次|つぎ}のようなものがあります。", "Các loại CSDL khác gồm có:")}
    ${renderTable(
      ["{名称|めいしょう}", "{説明|せつめい}"],
      ["Tên", "Giải thích"],
      [
        [
          {
            jp: "オブジェクト{指向|しこう}データベース",
            vi: "CSDL hướng đối tượng (OODB)",
          },
          {
            jp: "オブジェクト{指向|しこう}の{考|かんが}え{方|かた}でデータ(オブジェクト)を{管理|かんり}するデータベース。「OODB」ともいう。OODBは、「Object Oriented DataBase」の{略|りゃく}。",
            vi: "CSDL quản lý dữ liệu (đối tượng) theo tư duy hướng đối tượng. Viết tắt là OODB.",
          },
        ],
        [
          { jp: "XMLデータベース", vi: "CSDL XML" },
          {
            jp: "XML{形式|けいしき}のデータを{管理|かんり}するデータベース。XML{形式|けいしき}のタグの{情報|じょうほう}を{認識|にんしき}して{管理|かんり}できる。",
            vi: "CSDL quản lý dữ liệu định dạng XML, có thể nhận diện và quản lý thông tin các thẻ (tag) XML.",
          },
        ],
      ],
    )}

    <div class="h4-num"><span class="circle-num">2</span><span>データベースの${parseRuby("{構造|こうぞう}")} <span class="vi-text" style="border:none;font-weight:600;">(Cấu trúc cơ sở dữ liệu)</span></span></div>
    ${renderBilingual("データベースの{構造|こうぞう}を{設計|せっけい}する{考|かんが}え{方|かた}には、「データモデル」や「3{層|そう}スキーマ」があります。", "Trong tư duy thiết kế cấu trúc CSDL có “Mô hình dữ liệu (Data Model)” và “Lược đồ 3 tầng (3-Schema)”.")}

    <div class="h5-paren">(1) データモデル <span class="vi-text" style="display:inline;border:none;">(Mô hình dữ liệu)</span></div>
    ${renderBilingual(
      "データベースは、データベースの{概念設計|がいねんせっけい}、{論理設計|ろんりせっけい}、{物理設計|ぶつりせっけい}を{行|おこな}うことで{構築|こうちく}されていきます。「データモデル」とは、データベースの{各設計|かくせっけい}を{完了|かんりょう}した{段階|だんかい}で{作成|さくせい}されるデータの{構造|こうぞう}を{表現|ひょうげん}したものです。データモデルには、{次|つぎ}のようなものがあります。",
      "CSDL được xây dựng qua 3 bước: thiết kế khái niệm, thiết kế logic và thiết kế vật lý. “Mô hình dữ liệu” là bản biểu diễn cấu trúc dữ liệu được tạo ra sau khi hoàn thành mỗi giai đoạn thiết kế đó:",
    )}
    ${renderTable(
      ["{名称|めいしょう}", "{説明|せつめい}"],
      ["Tên mô hình", "Giải thích"],
      [
        [
          {
            jp: "{概念|がいねん}データモデル",
            vi: "Mô hình dữ liệu khái niệm",
          },
          {
            jp: "データベースの{概念設計|がいねんせっけい}を{完了|かんりょう}した{段階|だんかい}で、{作成|さくせい}されるデータモデル。{業務|ぎょうむ}で{必要|ひつよう}となるデータについて、どのようなデータが{存在|そんざい}し、それがどのような{関係|かんけい}にあるかを{定義|ていぎ}する。",
            vi: "Tạo ở giai đoạn hoàn thành thiết kế khái niệm. Định nghĩa những dữ liệu nào tồn tại trong nghiệp vụ và mối quan hệ giữa chúng.",
          },
        ],
        [
          { jp: "{論理|ろんり}データモデル", vi: "Mô hình dữ liệu logic" },
          {
            jp: "データベースの{論理設計|ろんりせっけい}を{完了|かんりょう}した{段階|だんかい}で、{作成|さくせい}されるデータモデル。「{外部|がいぶ}モデル」ともいう。{概念|がいねん}データモデルに{対|たい}して、{表間|ひょうかん}の{関係|かんけい}として{主|しゅ}キーや{外部|がいぶ}キーの{関係|かんけい}など、さらに{詳細|しょうさい}に{定義|ていぎ}する。",
            vi: "Tạo ở giai đoạn hoàn thành thiết kế logic (còn gọi là Mô hình ngoài). Định nghĩa chi tiết hơn như khóa chính, khóa ngoại giữa các bảng.",
          },
        ],
        [
          { jp: "{物理|ぶつり}データモデル", vi: "Mô hình dữ liệu vật lý" },
          {
            jp: "データベースの{物理設計|ぶつりせっけい}を{完了|かんりょう}した{段階|だんかい}で、{作成|さくせい}されるデータモデル。「{内部|ないぶ}モデル」ともいう。データの{容量|ようりょう}、{利用者|りようしゃ}の{使用頻度|しようひんど}などを{考慮|こうりょ}して、{表|ひょう}の{配置|はいち}などデータベース{管理|かんり}システムに{依存|いぞん}したデータの{物理的|ぶつりてき}な{構造|こうぞう}を{定義|ていぎ}する。",
            vi: "Tạo ở giai đoạn hoàn thành thiết kế vật lý (còn gọi là Mô hình trong). Cân nhắc dung lượng, tần suất sử dụng để định nghĩa cấu trúc lưu trữ vật lý phụ thuộc vào DBMS.",
          },
        ],
      ],
    )}

    <div class="h5-paren">(2) 3${parseRuby("{層|そう}")}スキーマ <span class="vi-text" style="display:inline;border:none;">(Kiến trúc lược đồ 3 tầng)</span></div>
    ${renderBilingual(
      "データベースでは、「スキーマ」と{呼|よ}ばれるデータベースの{枠組|わくぐ}みを{作成|さくせい}し、データベース{内|ない}の{役割|やくわり}を3つの{枠組|わくぐ}みに{区別|くべつ}することでデータの{独立性|どくりつせい}を{高|たか}めています。この3つの{枠組|わくぐ}みを「3{層|そう}スキーマ」といい、「{概念|がいねん}スキーマ」、「{外部|がいぶ}スキーマ」、「{内部|ないぶ}スキーマ」から{構成|こうせい}されています。3{層|そう}スキーマは、ANSIによって{標準化|ひょうじゅんか}されています。",
      "Trong CSDL, người ta tạo khung gọi là “Schema (lược đồ)” và chia vai trò bên trong thành 3 tầng để tăng tính độc lập của dữ liệu: Lược đồ khái niệm, Lược đồ ngoài và Lược đồ trong (do ANSI chuẩn hóa).",
    )}
    `,
        ),

        // ---- PAGE 179 (ODD) ----
        buildPage(
          179,
          "odd",
          renderSanko([
            {
              title:
                "{関係|かんけい}データベースとの{対応関係|たいおうかんけい}",
              titleVi: "Tương ứng với CSDL quan hệ",
              jp: "{関係|かんけい}データベースの{概念|がいねん}スキーマは、{表|ひょう}の{定義|ていぎ}に{相当|そうとう}する。{関係|かんけい}データベースの{外部|がいぶ}スキーマは、{表|ひょう}への{問合|といあわ}せ{結果|けっか}やビューの{定義|ていぎ}に{相当|そうとう}する。",
              vi: "Lược đồ khái niệm tương ứng với định nghĩa bảng (table); lược đồ ngoài tương ứng với kết quả truy vấn hoặc định nghĩa View.",
            },
            {
              title: "ビュー",
              titleVi: "Khung nhìn (View)",
              jp: "{表|ひょう}の{一部|いちぶ}または{複数|ふくすう}の{表|ひょう}を{組|く}み{合|あ}わせて{作成|さくせい}した{仮想的|かそうてき}な{表|ひょう}のこと。{直接的|ちょくせつてき}に{表|ひょう}からデータを{取|と}り{出|だ}すのではなく、{仮想表|かそうひょう}であるビューを{通|とお}して{間接的|かんせつてき}にデータを{取|と}り{出|だ}すようにできる。",
              vi: "Bảng ảo tạo từ một phần của bảng hoặc kết hợp nhiều bảng, giúp lấy dữ liệu gián tiếp qua View thay vì trực tiếp từ bảng gốc.",
            },
            {
              title: "CODASYL (コダシル)",
              titleVi: "Ủy ban CODASYL",
              jp: "{情報|じょうほう}システムに{用|もち}いる{標準言語|ひょうじゅんげんご}を{策定|さくてい}するために1959{年|ねん}に{米国|べいこく}で{設立|せつりつ}された{委員会|いいんかい}のこと。COBOL{言語|げんご}の{言語仕様|げんごしよう}を{策定|さくてい}し、{現在|げんざい}でも{言語仕様|げんごしよう}の{追加|ついか}や{保守|ほしゅ}をしている。「Conference On DAta SYstems Language」の{略|りゃく}。",
              vi: "Ủy ban thành lập tại Mỹ năm 1959 để chuẩn hóa ngôn ngữ hệ thống thông tin (xây dựng chuẩn ngôn ngữ COBOL).",
            },
            {
              title: "{実現値|じつげんち}",
              titleVi: "Giá trị hiện thực (Instance)",
              jp: "{表|ひょう}に{格納|かくのう}される{実際|じっさい}のデータの{こと。",
              vi: "Dữ liệu thực tế được lưu trữ trong bảng.",
            },
            {
              title: "{定義域|ていぎいき}",
              titleVi: "Miền giá trị (Domain)",
              jp: "{項目|こうもく}のテンプレート(ひな{型|がた})のことで、{項目名|こうもくめい}、{項目|こうもく}のデータ{型|かた}やサイズなどの{項目|こうもく}の{情報|じょうほう}が{定義|ていぎ}されている。「ドメイン」ともいう。{各表|かくひょう}で{同|おな}じような{項目|こうもく}を{定義|ていぎ}する{場合|ばあい}は、{直接的|ちょくせつてき}に{項目|こうもく}の{情報|じょうほう}を{指定|してい}するのではなく、{定義|ていぎ}した{定義域|ていぎいき}を{指定|してい}することで、{各表|かくひょう}の{定義|ていぎ}の{統一化|とういつか}を{図|はか}ることができる。",
              vi: "Khuôn mẫu cho cột (tên, kiểu dữ liệu, kích thước...), giúp thống nhất định nghĩa giữa các bảng. Còn gọi là Domain.",
            },
          ]),
          `
    ${renderTable(
      ["{名称|めいしょう}", "{説明|せつめい}"],
      ["Tên lược đồ", "Giải thích"],
      [
        [
          {
            jp: "{概念|がいねん}スキーマ",
            vi: "Lược đồ khái niệm (Conceptual Schema)",
          },
          {
            jp: "システム{化|か}の{対象|たいしょう}となるデータのデータ{項目|こうもく}やデータ{構造|こうぞう}などを{定義|ていぎ}したスキーマ。",
            vi: "Lược đồ định nghĩa các mục dữ liệu và cấu trúc dữ liệu của hệ thống.",
          },
        ],
        [
          {
            jp: "{外部|がいぶ}スキーマ",
            vi: "Lược đồ ngoài (External Schema)",
          },
          {
            jp: "{利用者|りようしゃ}またはプログラム{側|がわ}から{見|み}て、{概念|がいねん}スキーマから{必要|ひつよう}とする{部分|ぶぶん}だけを{取|と}り{出|だ}したスキーマ。",
            vi: "Lược đồ trích xuất riêng phần dữ liệu cần thiết từ lược đồ khái niệm theo góc nhìn người dùng/chương trình.",
          },
        ],
        [
          {
            jp: "{内部|ないぶ}スキーマ",
            vi: "Lược đồ trong (Internal Schema)",
          },
          {
            jp: "データベースに{実際|じっさい}にデータを{格納|かくのう}するための、{物理的|ぶつりてき}な{構造|こうぞう}を{定義|ていぎ}したスキーマ。",
            vi: "Lược đồ định nghĩa cấu trúc vật lý để lưu trữ dữ liệu thực tế vào CSDL.",
          },
        ],
      ],
    )}

    ${renderBilingual("3{層|そう}スキーマはCODASYLでも{定義|ていぎ}されています。CODASYLでは、ANSIの3{層|そう}スキーマを{次|つぎ}のように{定義|ていぎ}しています。", "Lược đồ 3 tầng cũng được CODASYL định nghĩa tương ứng như sau:")}
    <div class="diagram-card">
      <svg viewBox="0 0 560 120" style="max-width:100%;height:auto;">
        <text x="130" y="18" text-anchor="middle" font-size="12" font-weight="bold">ANSIの3層スキーマ</text>
        <text x="430" y="18" text-anchor="middle" font-size="12" font-weight="bold">CODASYLの3層スキーマ</text>
        <rect x="40" y="26" width="180" height="24" fill="#fff" stroke="#64748b"/><text x="130" y="42" text-anchor="middle" font-size="11">外部スキーマ</text>
        <rect x="340" y="26" width="180" height="24" fill="#fff" stroke="#64748b"/><text x="430" y="42" text-anchor="middle" font-size="11">副スキーマ (サブスキーマ)</text>
        <text x="280" y="42" text-anchor="middle" font-size="11" fill="#dc2626">← 対応 →</text>
        <rect x="40" y="56" width="180" height="24" fill="#fff" stroke="#64748b"/><text x="130" y="72" text-anchor="middle" font-size="11">概念スキーマ</text>
        <rect x="340" y="56" width="180" height="24" fill="#fff" stroke="#64748b"/><text x="430" y="72" text-anchor="middle" font-size="11">スキーマ</text>
        <text x="280" y="72" text-anchor="middle" font-size="11" fill="#dc2626">← 対応 →</text>
        <rect x="40" y="86" width="180" height="24" fill="#fff" stroke="#64748b"/><text x="130" y="102" text-anchor="middle" font-size="11">内部スキーマ</text>
        <rect x="340" y="86" width="180" height="24" fill="#fff" stroke="#64748b"/><text x="430" y="102" text-anchor="middle" font-size="11">記憶スキーマ</text>
        <text x="280" y="102" text-anchor="middle" font-size="11" fill="#dc2626">← 対応 →</text>
      </svg>
    </div>

    <div class="h4-num"><span class="circle-num">3</span><span>${parseRuby("{関係|かんけい}データモデルの{概念|がいねん}")} <span class="vi-text" style="border:none;font-weight:600;">(Khái niệm mô hình dữ liệu quan hệ)</span></span></div>
    ${renderBilingual(
      "{関係|かんけい}データモデルは、データを{表形式|ひょうけいしき}で{表現|ひょうげん}します。{表|ひょう}(テーブル)には、{表名|ひょうめい}が{付|つ}けられ、いくつかの「{列|れつ}」と「{行|ぎょう}」から{構成|こうせい}されます。{列|れつ}は、「{項目|こうもく}」、「フィールド」、「{属性|ぞくせい}(アトリビュート)」ともいいます。{表|ひょう}の{実現値|じつげんち}として1{件分|けんぶん}のデータを{行|ぎょう}として{管理|かんり}し、{行|ぎょう}は、「レコード」、「{組|くみ}(タプル)」ともいいます。{関係|かんけい}はリレーションを{意味|いみ}し、{関係|かんけい}データベースでは、{複数|ふくすう}の{表|ひょう}を{項目|こうもく}によって{関連付|かんれんづ}けて{管理|かんり}します。この{関連付|かんれんづ}けのことを、「リレーションシップ」といいます。{関係|かんけい}データモデルの{表|ひょう}の{構成|こうせい}は、{次|つぎ}のとおりです。",
      "Mô hình dữ liệu quan hệ biểu diễn dữ liệu dạng bảng (Table). Bảng có tên bảng, gồm các “Cột (列)” — còn gọi là Mục (項目), Field, Thuộc tính (Attribute) — và các “Hàng (行)” — mỗi hàng là 1 bản ghi, còn gọi là Record hay Bộ (Tuple). Sự liên kết giữa nhiều bảng qua cột gọi là “Mối quan hệ (Relationship)”.",
    )}
    <div class="diagram-card">
      <div class="diagram-title">${parseRuby("{表|ひょう}の{構成|こうせい}とリレーションシップ")} / Cấu trúc bảng &amp; Mối quan hệ (p.179)</div>
      <div style="font-size:0.82rem;text-align:left;overflow-x:auto;">
        <strong>表「顧客」 (Bảng Khách hàng)</strong> — Cột (項目): 顧客番号, 顧客名, 住所, 電話番号 | Hàng (レコード):
        <table class="tb-table" style="margin:4px 0 10px;">
          <thead><tr><th>顧客番号</th><th>顧客名</th><th>住所</th><th>電話番号</th></tr></thead>
          <tbody>
            <tr><td>1001</td><td>株式会社冨田貿易</td><td>東京都港区芝浦1-X-XX</td><td>03-3256-XXXX</td></tr>
            <tr><td>1003</td><td>宇宙商事株式会社</td><td>東京都足立区神明22-XX</td><td>03-5126-XXXX</td></tr>
            <tr><td>1006</td><td>有限会社吉野物産</td><td>大阪府大阪市中央区城見23-XX</td><td>06-6112-XXXX</td></tr>
          </tbody>
        </table>
        <div style="color:#dc2626;font-weight:700;margin-bottom:6px;">⬇ 表「顧客」と表「受注」を、項目「顧客番号」で関連付ける (リレーションシップ)</div>
        <strong>表「受注」 (Bảng Đơn đặt hàng)</strong>
        <table class="tb-table" style="width:auto;margin:4px 0 0;">
          <thead><tr><th>受注番号</th><th>受注年月日</th><th>顧客番号</th><th>受注合計</th></tr></thead>
          <tbody>
            <tr><td>00001</td><td>2025/04/01</td><td>1001</td><td>640,000</td></tr>
            <tr><td>00002</td><td>2025/04/02</td><td>1006</td><td>518,000</td></tr>
            <tr><td>00003</td><td>2025/04/02</td><td>1003</td><td>600,000</td></tr>
            <tr><td>00004</td><td>2025/04/05</td><td>1001</td><td>3,000</td></tr>
          </tbody>
        </table>
      </div>
    </div>
    `,
        ),

        // ---- PAGE 180 (EVEN) ----
        buildPage(
          180,
          "even",
          renderSanko([
            {
              title: "DBMS",
              titleVi: "Hệ quản trị CSDL",
              jp: "「DataBase Management System」の{略|りゃく}。",
              vi: "Viết tắt của DataBase Management System.",
            },
            {
              title: "RDBMS",
              titleVi: "Hệ quản trị CSDL quan hệ",
              jp: "{関係|かんけい}データベース(RDB)を{管理|かんり}したり{利用|りよう}したりするソフトウェアのこと。「Relational DataBase Management System」の{略|りゃく}。{日本語|にほんご}では「{関係|かんけい}データベース{管理|かんり}システム」の{意味|いみ}。",
              vi: "Phần mềm quản lý và sử dụng CSDL quan hệ (RDB).",
            },
            {
              title:
                "{関係|かんけい}データベースとの{対応関係|たいおうかんけい}",
              titleVi: "Ngôn ngữ thao tác RDB",
              jp: "{関係|かんけい}データベースでデータベース{定義|ていぎ}やデータ{操作|そうさ}を{行|おこな}う{場合|ばあい}、SQLを{利用|りよう}する。",
              vi: "Khi định nghĩa CSDL hay thao tác dữ liệu trên RDB, người ta sử dụng SQL.",
            },
            {
              title: "NoSQL",
              titleVi: "CSDL phi quan hệ (NoSQL)",
              jp: "{関係|かんけい}データベースではSQLを{使用|しよう}してデータベース{定義|ていぎ}やデータ{操作|そうさ}を{行|おこな}うが、SQLを{使用|しよう}しないデータベース{管理|かんり}システム(DBMS)のことを「NoSQL」という。または、{関係|かんけい}データベース{管理|かんり}システム(RDBMS){以外|いがい}のデータベース{管理|かんり}システムを{総称|そうしょう}して「NoSQL」という。ビッグデータの{基盤技術|きばんぎじゅつ}として{利用|りよう}されている。「Not only SQL」の{略|りゃく}。{例|たと}えば、ビッグデータにおいて、{大量|たいりょう}・{多様|たよう}なデータを{高速|こうそく}に{処理|しょり}するために、1つのキーに1つのデータを{対応付|たいおうづ}けた「キーバリューストア」というデータ{構造|こうぞう}がある。このデータ{構造|こうぞう}で{管理|かんり}する「キーバリュー{型|がた}データベース{管理|かんり}システム」は、SQLを{使用|しよう}しないデータベース{管理|かんり}システムであり、NoSQLに{該当|がいとう}する。",
              vi: "Gọi chung các DBMS ngoài RDBMS (không dùng SQL, VD: Key-Value Store) — nền tảng xử lý Big Data tốc độ cao. Viết tắt của Not only SQL.",
            },
            {
              title: "SQL",
              titleVi: "Ngôn ngữ SQL",
              jp: "→「3-3-7 データベース{言語|げんご}(SQL)」",
              vi: "→ Xem mục 「3-3-7 Ngôn ngữ cơ sở dữ liệu (SQL)」",
            },
            {
              title: "ビッグデータ",
              titleVi: "Dữ liệu lớn (Big Data)",
              jp: "→「7-1-5 2 (2) データの{分析|ぶんせき}・{活用|かつよう}」",
              vi: "→ Xem mục 「7-1-5 2 (2) Phân tích & tận dụng dữ liệu」",
            },
          ]),
          `
    <div class="h4-num"><span class="circle-num">4</span><span>データベース${parseRuby("{管理|かんり}")}システム <span class="vi-text" style="border:none;font-weight:600;">(Hệ quản trị cơ sở dữ liệu - DBMS)</span></span></div>
    ${renderBilingual(
      "「データベース{管理|かんり}システム」とは、データベースを{利用|りよう}できるようにするために、データベースを{管理|かんり}するソフトウェアのことです。「DBMS」ともいいます。データを{構造的|こうぞうてき}に{蓄積|ちくせき}して{一貫性|いっかんせい}を{保|たも}ち、{効率的|こうりつてき}なデータ{操作|そうさ}や{障害回復|しょうがいかいふく}などの{機能|きのう}を{備|そな}えています。データベース{管理|かんり}システムの{代表的|だいひょうてき}な{機能|きのう}には、{次|つぎ}のようなものがあります。",
      "“Hệ quản trị CSDL (DBMS)” là phần mềm quản lý CSDL để người dùng sử dụng được, giúp tích lũy dữ liệu có cấu trúc, giữ tính nhất quán, thao tác hiệu quả và khôi phục sự cố. Các chức năng tiêu biểu gồm:",
    )}
    ${renderTable(
      ["{機能|きのう}", "{説明|せつめい}"],
      ["Chức năng", "Giải thích"],
      [
        [
          { jp: "データベース{定義|ていぎ}", vi: "Định nghĩa CSDL" },
          {
            jp: "スキーマや{表|ひょう}、ビューなど、データベースの{構造|こうぞう}を{定義|ていぎ}するための{操作|そうさ}を{統一|とういつ}する。",
            vi: "Thống nhất thao tác định nghĩa cấu trúc CSDL như schema, bảng, view.",
          },
        ],
        [
          { jp: "データ{操作|そうさ}", vi: "Thao tác dữ liệu" },
          {
            jp: "データベースに{対|たい}するデータの{操作|そうさ}({検索|けんさく}、{挿入|そうにゅう}、{更新|こうしん}、{削除|さくじょ})を{統一|とういつ}する。",
            vi: "Thống nhất các thao tác với dữ liệu (tìm kiếm, chèn, cập nhật, xóa).",
          },
        ],
        [
          {
            jp: "{同時実行制御|どうじじっこうせいぎょ}({排他制御|はいたせいぎょ})",
            vi: "Kiểm soát thực thi đồng thời",
          },
          {
            jp: "{複数|ふくすう}の{利用者|りようしゃ}が{同時|どうじ}にデータベースを{操作|そうさ}しても、データの{矛盾|むじゅん}が{発生|はっせい}しないようにデータの{整合性|せいごうせい}を{維持|いじ}する。",
            vi: "Duy trì tính toàn vẹn dữ liệu để không phát sinh mâu thuẫn khi nhiều người dùng thao tác đồng thời.",
          },
        ],
        [
          {
            jp: "アクセス{管理|かんり}(データ{機密保護|きみつほご})",
            vi: "Quản lý truy cập (Bảo mật)",
          },
          {
            jp: "{利用者|りようしゃ}のデータベース{利用権限|りようけんげん}を{設定|せってい}し、{権限|けんげん}のない{利用者|りようしゃ}がデータにアクセスできないようにする。",
            vi: "Thiết lập quyền sử dụng cho người dùng, ngăn người không có quyền truy cập.",
          },
        ],
        [
          {
            jp: "{障害回復|しょうがいかいふく}(リカバリ{処理|しょり})",
            vi: "Khôi phục sự cố (Recovery)",
          },
          {
            jp: "ハードウェアやソフトウェアに{障害|しょうがい}が{発生|はっせい}した{場合|ばあい}でも、{障害発生直前|しょうがいはっせいちょくぜん}またはバックアップを{取得|しゅとく}した{時点|じてん}の{状態|じょうたい}にデータベースを{回復|かいふく}する。",
            vi: "Khôi phục CSDL về trạng thái ngay trước khi xảy ra sự cố hoặc thời điểm đã sao lưu.",
          },
        ],
        [
          { jp: "ログ{管理|かんり}", vi: "Quản lý nhật ký (Log)" },
          {
            jp: "{障害回復|しょうがいかいふく}(リカバリ{処理|しょり})に{必要|ひつよう}となるログファイルの{保存|ほぞん}・{運用|うんよう}を{行|おこな}う。",
            vi: "Lưu trữ và vận hành tệp nhật ký (log) cần thiết cho việc khôi phục sự cố.",
          },
        ],
        [
          { jp: "{運用管理|うんようかんり}", vi: "Quản lý vận hành" },
          {
            jp: "データベースのバックアップとリストア、データベースの{格納状況|かくのうじょうきょう}やバッファの{利用状況|りようじょうきょう}の{表示|ひょうじ}など、データベースの{運用|うんよう}に{関|かん}する{様々|さまざま}な{機能|きのう}を{持|も}つ。「バッファ」とは、データを{一時的|いちじてき}に{保存|ほぞん}しておくメモリ{上|じょう}の{領域|りょういき}のこと。",
            vi: "Backup/Restore, hiển thị tình trạng lưu trữ và sử dụng bộ nhớ đệm (buffer — vùng RAM lưu tạm dữ liệu).",
          },
        ],
        [
          { jp: "{再編成|さいへんせい}", vi: "Tổ chức lại (Reorganization)" },
          {
            jp: "データの{追加|ついか}や{削除|さくじょ}を{繰|く}り{返|かえ}したために{生|しょう}じる、データベースのフラグメンテーション({断片化|だんぺんか})を{解消|かいしょう}する。データベースを{再編成|さいへんせい}({連続|れんぞく}する{領域|りょういき}に{再配置|さいはいち})すると、データを{操作|そうさ}する{速度|そくど}が{改善|かいぜん}する。",
            vi: "Giải quyết hiện tượng phân mảnh (fragmentation) sinh ra do thêm/xóa dữ liệu liên tục; sắp xếp lại vào vùng liên tiếp giúp tăng tốc độ thao tác.",
          },
        ],
      ],
    )}

    <div class="sub-h3">3-3-2 データベースの${parseRuby("{設計|せっけい}")} <span class="vi-text" style="border:none;font-size:0.82em;">(Thiết kế cơ sở dữ liệu)</span></div>
    ${renderBilingual(
      "データベースの{設計|せっけい}を{行|おこな}うときは、「データベースの{概念設計|がいねんせっけい}」、「データベースの{論理設計|ろんりせっけい}」、「データベースの{物理設計|ぶつりせっけい}」を{行|おこな}います。データベースの{設計|せっけい}の{手順|てじゅん}は、{次|つぎ}のとおりです。",
      "Khi thiết kế CSDL, ta thực hiện theo 3 giai đoạn: “Thiết kế khái niệm”, “Thiết kế logic” và “Thiết kế vật lý”. Quy trình như sau:",
    )}
    `,
        ),
      ]);
;
// ============== 3-3 DATABASE - PART 2 (pp. 181-187: 3-3-2 & 3-3-3) ==============
      window.registerChapterModule("content-3-3", [
        // ---- PAGE 181 (ODD) ----
        buildPage(
          181,
          "odd",
          renderSanko([
            {
              title: "データベース{管理|かんり}システムとの{関係|かんけい}",
              titleVi: "Mối quan hệ với DBMS",
              jp: "データベースの{概念設計|がいねんせっけい}は、データベース{管理|かんり}システムの{仕様|しよう}を{意識|いしき}せず、{業務|ぎょうむ}で{必要|ひつよう}なデータを{抽出|ちゅうしゅつ}するため、データベース{管理|かんり}システムに{依存|いぞん}しない。",
              vi: "Thiết kế khái niệm CSDL trích xuất các dữ liệu cần thiết cho nghiệp vụ mà không phụ thuộc vào thông số kỹ thuật của DBMS, do đó không lệ thuộc vào DBMS.",
            },
          ]),
          `
    ${renderSteps([
      {
        num: 1,
        titleJp: "データベースの{概念設計|がいねんせっけい}",
        titleVi: "Thiết kế khái niệm CSDL",
        jp: "{対象業務|たいしょうぎょうむ}に{必要|ひつよう}なデータを{分析|ぶんせき}・{抽出|ちゅうしゅつ}し、{各|かく}データがどのような{関連|かんれん}を{持|も}っているかを{整理|せいり}する。",
        vi: "Phân tích, trích xuất dữ liệu cần thiết cho nghiệp vụ mục tiêu và sắp xếp mối liên hệ giữa các dữ liệu.",
      },
      {
        num: 2,
        titleJp: "データベースの{論理設計|ろんりせっけい}",
        titleVi: "Thiết kế logic CSDL",
        jp: "データの{正規化|せいきか}を{行|おこな}って、{表|ひょう}、{表内|ひょうない}の{項目|こうもく}、{項目|こうもく}のデータ{型|かた}やサイズ、{複数|ふくすう}の{表|ひょう}の{関連|かんれん}({主|しゅ}キーや{外部|がいぶ}キーなど)、{各制約|かくせいやく}を{定義|ていぎ}する。",
        vi: "Thực hiện chuẩn hóa dữ liệu; định nghĩa bảng, các cột trong bảng, kiểu dữ liệu & kích thước, liên kết giữa các bảng (khóa chính, khóa ngoại) và các ràng buộc.",
      },
      {
        num: 3,
        titleJp: "データベースの{物理設計|ぶつりせっけい}",
        titleVi: "Thiết kế vật lý CSDL",
        jp: "ストレージ{上|じょう}(ハードディスク{上|じょう}やSSD{上|じょう})への{表|ひょう}やログファイルの{配置|はいち}など、データベースの{物理的|ぶつりてき}な{構造|こうぞう}を{設計|せっけい}する。",
        vi: "Thiết kế cấu trúc vật lý của CSDL như bố trí bảng và tệp log trên thiết bị lưu trữ (HDD hoặc SSD).",
      },
    ])}

    <div class="h4-num"><span class="circle-num">1</span><span>データベースの${parseRuby("{概念設計|がいねんせっけい}")} <span class="vi-text" style="border:none;font-weight:600;">(Thiết kế khái niệm CSDL)</span></span></div>
    ${renderBilingual(
      "「データベースの{概念設計|がいねんせっけい}」では、{対象業務|たいしょうぎょうむ}にとって{必要|ひつよう}なデータを{分析|ぶんせき}・{抽出|ちゅうしゅつ}し、{各|かく}データがどのような{関連|かんれん}を{持|も}っているかを{整理|せいり}します。",
      "Trong “Thiết kế khái niệm CSDL”, ta phân tích, trích xuất các dữ liệu cần thiết cho nghiệp vụ và sắp xếp mối liên hệ giữa chúng.",
    )}

    <div class="h5-paren">(1) データの${parseRuby("{分析|ぶんせき}と{抽出|ちゅうしゅつ}")} <span class="vi-text" style="display:inline;border:none;">(Phân tích và trích xuất dữ liệu)</span></div>
    ${renderBilingual(
      "システム{化|か}する{対象業務|たいしょうぎょうむ}に{必要|ひつよう}なデータを{分析|ぶんせき}し、{抽出|ちゅうしゅつ}します。{例|たと}えば、{現在|げんざい}の{業務|ぎょうむ}において{次|つぎ}のような{伝票|でんぴょう}や{帳票|ちょうひょう}が{利用|りよう}されていて、システム{化|か}する{対象業務|たいしょうぎょうむ}で{取|と}り{扱|あつか}う{場合|ばあい}には、{伝票|でんぴょう}や{帳票|ちょうひょう}などからデータの{項目|こうもく}を{抽出|ちゅうしゅつ}していきます。",
      "Phân tích và trích xuất dữ liệu cần thiết cho nghiệp vụ cần tin học hóa. Ví dụ nếu nghiệp vụ hiện tại dùng các phiếu chứng từ hoặc biểu mẫu sau, ta sẽ trích xuất các mục dữ liệu từ đó:",
    )}

    <div class="diagram-card">
      <div class="diagram-title">${parseRuby("{受注伝票|じゅちゅうでんぴょう} と {顧客一覧|こきゃくいちらん}")} / Phiếu đặt hàng &amp; Danh sách khách hàng (p.181)</div>
      <div style="text-align:left;font-size:0.82rem;">
        <div style="border:1px solid #94a3b8;padding:10px;border-radius:6px;background:#fff;margin-bottom:10px;">
          <div style="text-align:center;font-weight:800;margin-bottom:4px;">受注伝票 (Phiếu nhận đặt hàng)</div>
          <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;margin-bottom:6px;">
            <span>受注番号: 00001 / 受注日: 2025/04/01</span>
            <span>顧客名: 株式会社冨田貿易 (顧客番号: 1001)</span>
          </div>
          <table class="tb-table" style="margin:0;">
            <thead><tr><th>商品番号</th><th>商品名</th><th>単価</th><th>数量</th><th>受注小計</th></tr></thead>
            <tbody>
              <tr><td>A01</td><td>テレビ(液晶大型)</td><td>200,000</td><td>2</td><td>400,000</td></tr>
              <tr><td>G02</td><td>HDDレコーダ</td><td>80,000</td><td>3</td><td>240,000</td></tr>
              <tr><td colspan="4" style="text-align:right;font-weight:700;">受注合計</td><td><strong>640,000</strong></td></tr>
            </tbody>
          </table>
        </div>
        <div style="border:1px solid #94a3b8;padding:10px;border-radius:6px;background:#fff;">
          <div style="text-align:center;font-weight:800;margin-bottom:4px;">顧客一覧 (Danh sách khách hàng)</div>
          <table class="tb-table" style="margin:0;">
            <thead><tr><th>顧客番号</th><th>顧客名</th><th>住所</th><th>電話番号</th></tr></thead>
            <tbody>
              <tr><td>1001</td><td>株式会社冨田貿易</td><td>東京都港区芝浦1-X-XX</td><td>03-3256-XXXX</td></tr>
              <tr><td>1003</td><td>宇宙商事株式会社</td><td>東京都足立区神明22-XX</td><td>03-5126-XXXX</td></tr>
              <tr><td>1006</td><td>有限会社吉野物産</td><td>大阪府大阪市中央区城見23-XX</td><td>06-6112-XXXX</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    ${renderBilingual(
      "データの{項目|こうもく}の{抽出|ちゅうしゅつ}にあたって、{同|おな}じ{意味|いみ}の{項目名|こうもくめい}は{重複|ちょうふく}を{排除|はいじょ}するようにします。{項目|こうもく}を{抽出|ちゅうしゅつ}したあとに、{同|おな}じ{項目名|こうもくめい}でも{意味|いみ}が{違|ちが}ったり({同音異義語|どうおんいぎご})、{異|こと}なる{項目名|こうもくめい}でも{意味|いみ}が{同|おな}じだったり({異音同義語|いおんどうぎご})することがあります。{例|たと}えば、“{顧客番号|こきゃくばんごう}”と“顧客コード”という2{種類|しゅるい}の{同|おな}じ{意味|いみ}の{項目名|こうもくめい}が{抽出|ちゅうしゅつ}された{場合|ばあい}、どちらかひとつに{統一|とういつ}するようにします。",
      "Khi trích xuất các mục dữ liệu, cần loại bỏ sự trùng lặp của các tên mục có cùng ý nghĩa. Đôi khi cùng tên nhưng khác nghĩa (đồng âm dị nghĩa), hoặc khác tên nhưng cùng nghĩa (dị âm đồng nghĩa) — ví dụ “顧客番号” và “顧客コード” cùng nghĩa thì phải thống nhất chọn một tên.",
    )}
    ${renderBilingual(
      "データベースの{設計担当者|せっけいたんとうしゃ}は、{標準化|ひょうじゅんか}された{情報|じょうほう}を{共有|きょうゆう}して、データベースの{設計|せっけい}を{効率的|こうりつてき}に{進|すす}めるようにします。",
      "Người phụ trách thiết kế CSDL chia sẻ các thông tin đã được chuẩn hóa này để tiến hành thiết kế CSDL một cách hiệu quả.",
    )}
    `,
        ),

        // ---- PAGE 182 (EVEN) ----
        buildPage(
          182,
          "even",
          renderSanko([
            {
              title: "E-R{図|ず}",
              titleVi: "Sơ đồ thực thể liên kết (E-R)",
              jp: "→「4-2-4 2 E-R{図|ず}」",
              vi: "→ Xem mục 「4-2-4 2 Sơ đồ E-R」",
            },
            {
              title: "データベース{管理|かんり}システムとの{関係|かんけい}",
              titleVi: "Mối quan hệ với DBMS",
              jp: "データベースの{論理設計|ろんりせっけい}は、データベース{管理|かんり}システムで{指定可能|していかのう}な{項目|こうもく}のデータ{型|かた}、{各制約|かくせいやく}などを{定義|ていぎ}するため、データベース{管理|かんり}システムに{依存|いぞん}する。",
              vi: "Thiết kế logic phụ thuộc vào DBMS vì phải định nghĩa kiểu dữ liệu và các ràng buộc khả dụng trên DBMS đó.",
            },
            {
              title: "データの{正規化|せいきか}",
              titleVi: "Chuẩn hóa dữ liệu",
              jp: "→「3-3-3 データの{正規化|せいきか}」",
              vi: "→ Xem mục 「3-3-3 Chuẩn hóa dữ liệu」",
            },
            {
              title: "{非正規化|ひせいきか}の{検討|けんとう}",
              titleVi: "Xem xét phi chuẩn hóa (Denormalization)",
              jp: "「{非正規化|ひせいきか}」とは、データベース{内|ない}に{重複|ちょうふく}したデータを{持|も}たせること。「{逆正規化|ぎゃくせいきか}」ともいう。{通常|つうじょう}はデータの{正規化|せいきか}を{行|おこな}うが、データベースの{性能|せいのう}(アクセス{効率|こうりつ})を{考慮|こうりょ}して、{必要|ひつよう}に{応|おう}じて{非正規化|ひせいきか}する{場合|ばあい}がある。{例|たと}えば、{別|べつ}の{表|ひょう}に{存在|そんざい}する{項目|こうもく}や、{項目|こうもく}から{計算|けいさん}によって{導出|どうしゅつ}される{項目|こうもく}({導出項目|どうしゅつこうもく})を{追加|ついか}する。",
              vi: "“Phi chuẩn hóa” (còn gọi là chuẩn hóa ngược) là cố tình giữ dữ liệu trùng lặp trong CSDL (như thêm cột từ bảng khác hoặc cột tính toán sẵn) nhằm tối ưu hiệu suất truy cập.",
            },
          ]),
          `
    <div class="h5-paren">(2) データの${parseRuby("{関連|かんれん}と{整理|せいり}")} <span class="vi-text" style="display:inline;border:none;">(Liên kết và sắp xếp dữ liệu)</span></div>
    ${renderBilingual(
      "データの{分析|ぶんせき}と{抽出|ちゅうしゅつ}した{内容|ないよう}をもとにし、{各|かく}データがどのような{関連|かんれん}を{持|も}っているかを{整理|せいり}します。データの{関連|かんれん}を{表現|ひょうげん}する{方法|ほうほう}として、E-R{図|ず}があります。E-R{図|ず}によって、エンティティ({実体|じったい})とリレーションシップ({関連|かんれん})を{定義|ていぎ}します。",
      "Dựa trên kết quả phân tích và trích xuất, sắp xếp mối liên kết giữa các dữ liệu. Phương pháp biểu diễn là sơ đồ E-R, định nghĩa Thực thể (Entity) và Mối quan hệ (Relationship).",
    )}

    <div class="h4-num"><span class="circle-num">2</span><span>データベースの${parseRuby("{論理設計|ろんりせっけい}")} <span class="vi-text" style="border:none;font-weight:600;">(Thiết kế logic CSDL)</span></span></div>
    ${renderBilingual(
      "「データベースの{論理設計|ろんりせっけい}」では、データベースの{概念設計|がいねんせっけい}の{結果|けっか}をもとに、データの{正規化|せいきか}や{主|しゅ}キー・{外部|がいぶ}キー、{関係|かんけい}データベースの{制約|せいやく}などを{検討|けんとう}・{定義|ていぎ}します。",
      "Trong “Thiết kế logic”, dựa trên kết quả thiết kế khái niệm, ta xem xét và định nghĩa chuẩn hóa dữ liệu, khóa chính, khóa ngoại và các ràng buộc của CSDL quan hệ.",
    )}

    <div class="h5-paren">(1) データの${parseRuby("{正規化|せいきか}")} <span class="vi-text" style="display:inline;border:none;">(Chuẩn hóa dữ liệu)</span></div>
    ${renderBilingual(
      "データベースを{利用|りよう}するためには、{表|ひょう}の{形|かたち}を{決|き}める{必要|ひつよう}があります。このとき、「データの{正規化|せいきか}」を{行|おこな}います。データの{正規化|せいきか}とは、データベース{内|ない}でデータの{重複|ちょうふく}がないように{表|ひょう}を{適切|てきせつ}に{分割|ぶんかつ}することで、{複数|ふくすう}の{表|ひょう}からなるデータベースを{作成|さくせい}するときに{必要|ひつよう}な{作業|さぎょう}です。",
      "Để dùng CSDL cần quyết định hình dạng các bảng thông qua “Chuẩn hóa dữ liệu” — tách bảng hợp lý để không trùng lặp dữ liệu trong CSDL.",
    )}
    ${renderBilingual(
      "データの{正規化|せいきか}を{行|おこな}うことで、データベース{内|ない}のデータに{重複|ちょうふく}や{矛盾|むじゅん}がなくなり、{一元管理|いちげんかんり}できるようになります。その{結果|けっか}、データの{不整合|ふせいごう}が{発生|はっせい}するリスクが{低|ひく}くなります。",
      "Chuẩn hóa giúp loại bỏ trùng lặp và mâu thuẫn, quản lý tập trung thống nhất và giảm nguy cơ mất đồng bộ dữ liệu.",
    )}

    <div class="h5-paren">(2) ${parseRuby("{関係|かんけい}データベースの{概念|がいねん}")} <span class="vi-text" style="display:inline;border:none;">(Khái niệm trong CSDL quan hệ)</span></div>
    ${renderBilingual(
      "{関係|かんけい}データベースでは、{複数|ふくすう}の{表|ひょう}を「{主|しゅ}キー」と「{外部|がいぶ}キー」によって{関連付|かんれんづ}けます。{例|たと}えば、{次|つぎ}の2つの{表|ひょう}({受注|じゅちゅう}、{顧客|こきゃく})の{場合|ばあい}、{表|ひょう}「{受注|じゅちゅう}」には{顧客名|こきゃくめい}がありません。2つの{表|ひょう}を「{顧客番号|こきゃくばんごう}」で{関連付|かんれんづ}けることにより、{表|ひょう}「{受注|じゅちゅう}」の{顧客番号|こきゃくばんごう}の{値|あたい}をもとに、{表|ひょう}「{顧客|こきゃく}」から{該当|がいとう}する{顧客名|こきゃくめい}を{参照|さんしょう}できます。このとき、{表|ひょう}「{顧客|こきゃく}」の{顧客番号|こきゃくばんごう}が{主|しゅ}キー、{表|ひょう}「{受注|じゅちゅう}」の{顧客番号|こきゃくばんごう}が{外部|がいぶ}キーになります。",
      "Nhiều bảng liên kết qua “Khóa chính” và “Khóa ngoại”. Với 2 bảng 受注 và 顧客, nhờ liên kết qua 「顧客番号」 (khóa chính ở bảng 顧客, khóa ngoại ở bảng 受注) mà từ đơn hàng có thể tra cứu tên khách hàng.",
    )}
    ${renderBilingual(
      "{主|しゅ}キーを{参照|さんしょう}する{外部|がいぶ}キーが{設定|せってい}されている{場合|ばあい}、{主|しゅ}キーにない{値|あたい}は、{外部|がいぶ}キーに{追加|ついか}できません。また、{外部|がいぶ}キー{側|がわ}から{参照|さんしょう}されている{主|しゅ}キーの{値|あたい}は、{削除|さくじょ}や{変更|へんこう}ができません。{外部|がいぶ}キー{側|がわ}の{参照|さんしょう}している{値|あたい}をすべて{削除|さくじょ}したあと、{主|しゅ}キー{側|がわ}の{参照|さんしょう}されていた{値|あたい}の{削除|さくじょ}や{変更|へんこう}ができるようになります。",
      "Khi đã đặt khóa ngoại tham chiếu khóa chính: (1) Không thể thêm vào khóa ngoại giá trị không tồn tại ở khóa chính; (2) Không thể xóa/sửa giá trị ở khóa chính khi vẫn đang bị khóa ngoại tham chiếu (phải xóa ở phía khóa ngoại trước).",
    )}

    <div class="diagram-card">
      <div class="diagram-title">${parseRuby("{主|しゅ}キーと{外部|がいぶ}キーの{制約|せいやく}")} / Ràng buộc Khóa chính &amp; Khóa ngoại (p.182)</div>
      <div style="text-align:left;font-size:0.82rem;">
        <div><strong>顧客</strong> (Khóa chính: <span style="color:#dc2626;">顧客番号</span>)</div>
        <table class="tb-table" style="margin:4px 0 8px;">
          <thead><tr><th>顧客番号 (PK)</th><th>顧客名</th><th>住所</th><th>電話番号</th></tr></thead>
          <tbody>
            <tr><td>1001</td><td>株式会社冨田貿易</td><td>東京都港区芝浦1-X-XX</td><td>03-3256-XXXX</td></tr>
            <tr><td>1003</td><td>宇宙商事株式会社</td><td>東京都足立区神明22-XX</td><td>03-5126-XXXX</td></tr>
            <tr><td>1006</td><td>有限会社吉野物産</td><td>大阪府大阪市中央区城見23-XX</td><td>06-6112-XXXX</td></tr>
          </tbody>
        </table>
        <div style="color:#dc2626;font-weight:700;">⚠ Không thể xóa bản ghi hoặc sửa 顧客番号 đang được bảng「受注」liên kết!</div>
        <div style="margin-top:8px;"><strong>受注</strong> (PK: 受注番号 | FK tới bảng 顧客: <span style="color:#dc2626;">顧客番号</span>)</div>
        <table class="tb-table" style="width:auto;margin:4px 0;">
          <thead><tr><th>受注番号 (PK)</th><th>受注年月日</th><th>顧客番号 (FK)</th><th>受注合計</th></tr></thead>
          <tbody>
            <tr><td>00001</td><td>2025/04/01</td><td>1001</td><td>640,000</td></tr>
            <tr><td>00002</td><td>2025/04/02</td><td>1006</td><td>518,000</td></tr>
            <tr><td>00003</td><td>2025/04/02</td><td>1003</td><td>600,000</td></tr>
            <tr><td>00004</td><td>2025/04/05</td><td>1001</td><td>3,000</td></tr>
          </tbody>
        </table>
        <div style="color:#dc2626;font-weight:700;">⚠ Không thể thêm 顧客番号 không tồn tại trong bảng「顧客」!</div>
      </div>
    </div>
    `,
        ),

        // ---- PAGE 183 (ODD) ----
        buildPage(
          183,
          "odd",
          renderSanko([
            {
              title: "NULL (ヌル)",
              titleVi: "Giá trị NULL",
              jp: "{何|なに}のデータも{含|ふく}まれない{状態|じょうたい}、または{空|から}の{文字列|もじれつ}のこと。",
              vi: "Trạng thái không chứa bất kỳ dữ liệu nào (rỗng).",
            },
            {
              title: "{複合|ふくごう}キー",
              titleVi: "Khóa tổ hợp (Composite Key)",
              jp: "{複数|ふくすう}の{項目|こうもく}を{組|く}み{合|あ}わせて{設定|せってい}した{主|しゅ}キーのこと。{複合|ふくごう}キーは{必|かなら}ず{一意|いちい}になる。{例|たと}えば、「{受注明細|じゅちゅうめいさい}」の「{受注番号|じゅちゅうばんごう}」と「{商品番号|しょうひんばんごう}」を{組|く}み{合|あ}わせて{複合|ふくごう}キーを{設定|せってい}する。",
              vi: "Khóa chính tạo bằng cách kết hợp nhiều cột (luôn duy nhất), ví dụ kết hợp 受注番号 và 商品番号 trong bảng 受注明細.",
            },
            {
              title: "データベース{管理|かんり}システムとの{関係|かんけい}",
              titleVi: "Mối quan hệ với DBMS",
              jp: "データベースの{物理設計|ぶつりせっけい}は、データベース{管理|かんり}システムで{指定可能|していかのう}な{方法|ほうほう}に{基|もと}づき、{表|ひょう}やログファイルなどの{配置|はいち}を{定義|ていぎ}するため、データベース{管理|かんり}システムに{依存|いぞん}する。",
              vi: "Thiết kế vật lý phụ thuộc vào DBMS vì phải bố trí bảng và tệp log theo cách thức mà DBMS hỗ trợ.",
            },
          ]),
          `
    <div class="h5-paren">● ${parseRuby("{主|しゅ}キー")} <span class="vi-text" style="display:inline;border:none;">(Khóa chính - Primary Key)</span></div>
    ${renderBilingual(
      "「{主|しゅ}キー」とは、レコードを{特定|とくてい}するための{項目|こうもく}({列|れつ})のことで、{項目内|こうもくない}の{値|あたい}は{必|かなら}ず{一意|いちい}になります({値|あたい}の{重複|ちょうふく}を{許|ゆる}しません)。「PRIMARY KEY」ともいいます。なお、1つの{表|ひょう}に1つだけ{設定|せってい}することができ、「NULL」の{値|あたい}を{入力|にゅうりょく}できません。{主|しゅ}キーは、{複数|ふくすう}の{項目|こうもく}を{組|く}み{合|あ}わせて{設定|せってい}することもできます。これを「{複合|ふくごう}キー」といいます。",
      "“Khóa chính (PRIMARY KEY)” là cột dùng để xác định duy nhất một bản ghi; giá trị bên trong không được phép trùng lặp. Mỗi bảng chỉ đặt được 1 khóa chính và không được nhập NULL. Có thể kết hợp nhiều cột gọi là “Khóa tổ hợp”.",
    )}

    <div class="h5-paren">● ${parseRuby("{外部|がいぶ}キー")} <span class="vi-text" style="display:inline;border:none;">(Khóa ngoại - Foreign Key)</span></div>
    ${renderBilingual(
      "「{外部|がいぶ}キー」とは、{項目|こうもく}の{値|あたい}が、{別|べつ}の{表|ひょう}の{主|しゅ}キーに{存在|そんざい}する{値|あたい}であるようにする{項目|こうもく}のことです。「FOREIGN KEY」、「{副|ふく}キー」ともいいます。1つの{表|ひょう}に{対|たい}して、{複数|ふくすう}の{外部|がいぶ}キーを{設定|せってい}することができます。",
      "“Khóa ngoại (FOREIGN KEY)” là cột mà giá trị của nó phải tồn tại trong khóa chính của một bảng khác. Một bảng có thể thiết lập nhiều khóa ngoại.",
    )}

    <div class="h5-paren">● ${parseRuby("{関係|かんけい}データベースの{制約|せいやく}")} <span class="vi-text" style="display:inline;border:none;">(Các ràng buộc trong CSDL quan hệ)</span></div>
    ${renderBilingual("{関係|かんけい}データベースでは、{様々|さまざま}な{制約|せいやく}を{付|つ}けることができます。{関係|かんけい}データベースの{制約|せいやく}には、{次|つぎ}のようなものがあります。", "Trong CSDL quan hệ có thể gắn các ràng buộc sau:")}
    ${renderTable(
      ["{名称|めいしょう}", "{説明|せつめい}"],
      ["Tên ràng buộc", "Giải thích"],
      [
        [
          {
            jp: "{参照制約|さんしょうせいやく}",
            vi: "Ràng buộc tham chiếu (Referential Integrity)",
          },
          {
            jp: "{外部|がいぶ}キーの{項目|こうもく}の{値|あたい}が、{参照|さんしょう}される{主|しゅ}キー{側|がわ}の{項目|こうもく}の{値|あたい}に{必|かなら}ず{存在|そんざい}するように、{表間|ひょうかん}の{整合性|せいごうせい}を{保|たも}つために{設定|せってい}する{制約|せいやく}。{参照制約|さんしょうせいやく}は、{表間|ひょうかん}の{関連|かんれん}において、データの{矛盾|むじゅん}を{発生|はっせい}させないようにするために{利用|りよう}できる。データベース{管理|かんり}システムに{依存|いぞん}するが、{表|ひょう}に{対|たい}して{外部|がいぶ}キー({主|しゅ}キーと{外部|がいぶ}キーの{関係|かんけい})を{定義|ていぎ}した{場合|ばあい}は、{自動的|じどうてき}に{参照制約|さんしょうせいやく}が{設定|せってい}される。",
            vi: "Đảm bảo giá trị khóa ngoại luôn tồn tại bên khóa chính được tham chiếu để giữ tính nhất quán giữa các bảng.",
          },
        ],
        [
          {
            jp: "{一意性制約|いちいせいせいやく}",
            vi: "Ràng buộc duy nhất (UNIQUE)",
          },
          {
            jp: "{表|ひょう}の{項目|こうもく}の{値|あたい}が{重複|ちょうふく}せず、{必|かなら}ず{一意|いちい}になるようにする{制約|せいやく}。「UNIQUE{制約|せいやく}」ともいう。{表|ひょう}にデータを{追加|ついか}・{更新|こうしん}する{場合|ばあい}に、{項目|こうもく}の{値|あたい}が{一意|いちい}になっているかどうかをチェックするために{利用|りよう}できる。{一般的|いっぱんてき}にNULLの{値|あたい}は{入力|にゅうりょく}できるが、1{件|けん}しか{存在|そんざい}が{許|ゆる}されない。",
            vi: "Không cho phép trùng giá trị trong cột (UNIQUE). Thường cho phép NULL nhưng chỉ tối đa 1 dòng.",
          },
        ],
        [
          {
            jp: "{非|ひ}NULL{制約|せいやく}",
            vi: "Ràng buộc khác rỗng (NOT NULL)",
          },
          {
            jp: "{表|ひょう}の{項目|こうもく}の{値|あたい}がNULLにならないようにする{制約|せいやく}。「NOT NULL{制約|せいやく}」ともいう。{表|ひょう}にデータを{追加|ついか}・{更新|こうしん}する{場合|ばあい}に、{項目|こうもく}の{値|あたい}がNULLになっていないことをチェックするために{利用|りよう}できる。",
            vi: "Cấm giá trị trong cột bị NULL (bắt buộc phải nhập).",
          },
        ],
        [
          { jp: "{検査制約|けんさせいやく}", vi: "Ràng buộc kiểm tra (CHECK)" },
          {
            jp: "{表|ひょう}の{項目|こうもく}の{値|あたい}が、{設定|せってい}した{条件|じょうけん}になるようにする{制約|せいやく}。「CHECK{制約|せいやく}」ともいう。{表|ひょう}にデータを{追加|ついか}・{更新|こうしん}する{場合|ばあい}に、{項目|こうもく}の{値|あたい}が{決|き}められた{範囲|はんい}などから{入力|にゅうりょく}されているかをチェックするために{利用|りよう}できる。",
            vi: "Kiểm tra giá trị nhập/cập nhật có thỏa mãn điều kiện đặt trước (ví dụ khoảng giá trị) hay không.",
          },
        ],
      ],
    )}

    <div class="h4-num"><span class="circle-num">3</span><span>データベースの${parseRuby("{物理設計|ぶつりせっけい}")} <span class="vi-text" style="border:none;font-weight:600;">(Thiết kế vật lý CSDL)</span></span></div>
    ${renderBilingual(
      "「データベースの{物理設計|ぶつりせっけい}」では、データベースの{論理設計|ろんりせっけい}の{結果|けっか}をもとにして、ストレージ{上|じょう}(ハードディスク{上|じょう}やSSD{上|じょう})の{表|ひょう}やログファイルの{配置|はいち}など、データベースの{物理的|ぶつりてき}な{構造|こうぞう}を{設計|せっけい}します。データベースの{物理設計|ぶつりせっけい}で{考慮|こうりょ}すべき{点|てん}には、{次|つぎ}のようなものがあります。",
      "Trong “Thiết kế vật lý”, dựa trên thiết kế logic để thiết kế cấu trúc lưu trữ vật lý trên HDD/SSD. Các điểm cần cân nhắc gồm:",
    )}
    ${renderTable(
      ["{項目|こうもく}", "{説明|せつめい}"],
      ["Hạng mục", "Giải thích"],
      [
        [
          {
            jp: "データ{容量|ようりょう}の{見積|みつも}り",
            vi: "Ước tính dung lượng dữ liệu",
          },
          {
            jp: "{各表|かくひょう}の{初期時|しょきじ}のデータ{量|りょう}や、{運用開始|うんようかいし}してから{一定期間経過後|いっていきかんけいかご}のデータ{量|りょう}を{予測|よそく}して、データベース{全体|ぜんたい}で{必要|ひつよう}となるデータ{量|りょう}を{見積|みつも}る。{見積|みつも}もったデータ{量|りょう}をもとに、{各表|かくひょう}をどのストレージ(ハードディスクやSSD)に{配置|はいち}するかを{決定|けってい}する。",
            vi: "Dự đoán lượng dữ liệu ban đầu và sau thời gian vận hành để quyết định phân bổ bảng vào ổ đĩa nào.",
          },
        ],
        [
          {
            jp: "{性能|せいのう}を{考慮|こうりょ}した{設計|せっけい}",
            vi: "Thiết kế cân nhắc hiệu năng",
          },
          {
            jp: "アクセスが{重|かさ}なるデータ{部分|ぶぶん}({利用頻度|りようひんど}の{高|たか}い{表|ひょう}や{常|つね}に{書込|かきこ}みが{行|おこな}われるログファイルなど)は、{異|こと}なるストレージ(ハードディスクやSSD)に{負荷|ふか}を{分散|ぶんさん}するなど、{性能|せいのう}を{考慮|こうりょ}した{設計|せっけい}を{行|おこな}う。",
            vi: "Phân tán tải sang các ổ lưu trữ khác nhau cho những phần truy cập chồng chéo (bảng hay dùng, tệp log ghi liên tục).",
          },
        ],
        [
          {
            jp: "{危険分散|きけんぶんさん}の{設計|せっけい}",
            vi: "Thiết kế phân tán rủi ro",
          },
          {
            jp: "データ({表|ひょう}など)を{格納|かくのう}しているストレージ(ハードディスクやSSD)に{障害|しょうがい}が{発生|はっせい}した{場合|ばあい}に{備|そな}えて、{重要|じゅうよう}なデータは{異|こと}なるストレージ(ハードディスクやSSD)に{分散|ぶんさん}したり、データを{二重化|にじゅうか}したりして、{万|まん}が{一|いち}の{危険|きけん}に{備|そな}えた{設計|せっけい}を{行|おこな}う。",
            vi: "Phòng khi ổ lưu trữ hỏng, phân tán dữ liệu quan trọng ra nhiều ổ hoặc nhân đôi (mirroring/RAID).",
          },
        ],
      ],
    )}
    `,
        ),

        // ---- PAGE 184 (EVEN) ----
        buildPage(
          184,
          "even",
          `<div class="sanko-box"><div class="sanko-tag">Ghi chú trực quan</div><p style="font-size:0.84rem;">Quan sát bảng <strong>受注伝票 (Phiếu đặt hàng)</strong> bên cạnh: các cột từ 商品番号 đến 受注小計 lặp lại nhiều dòng cho cùng 1 đơn 00001 và 00002 → đây chính là <strong>繰り返し項目 (Mục lặp lại)</strong> khiến bảng ở dạng <em>Phi chuẩn (非正規形)</em>.</p></div>`,
          `
    <div class="sub-h3">3-3-3 データの${parseRuby("{正規化|せいきか}")} <span class="vi-text" style="border:none;font-size:0.82em;">(Chuẩn hóa dữ liệu)</span></div>
    ${renderBilingual(
      "「{正規化|せいきか}」とは、データの{重複|ちょうふく}がないように{表|ひょう}を{適切|てきせつ}に{分割|ぶんかつ}することです。{正規化|せいきか}された{表|ひょう}を「{正規形|せいきけい}」、{正規化|せいきか}されていない{表|ひょう}を「{非正規形|ひせいきけい}」といいます。{次|つぎ}の{表|ひょう}は、{繰|く}り{返|かえ}し{項目|こうもく}を{持|も}つため、{非正規形|ひせいきけい}になります。",
      "“Chuẩn hóa (Normalization)” là chia tách bảng hợp lý để tránh trùng lặp dữ liệu. Bảng đã chuẩn hóa gọi là “Dạng chuẩn (正規形)”, chưa chuẩn hóa gọi là “Dạng phi chuẩn (非正規形)”. Bảng dưới đây có các mục lặp lại nên là dạng phi chuẩn:",
    )}

    <div class="diagram-card" style="overflow-x:auto;">
      <div class="diagram-title">${parseRuby("{非正規形|ひせいきけい}の{表|ひょう}「{受注伝票|じゅちゅうでんぴょう}」")} / Bảng phi chuẩn (p.184)</div>
      <table class="tb-table" style="font-size:0.78rem;margin:0;">
        <thead>
          <tr><th>受注番号</th><th>受注年月日</th><th>顧客番号</th><th>顧客名</th><th>住所</th><th>電話番号</th><th>商品番号</th><th>商品名</th><th>単価</th><th>数量</th><th>受注小計</th><th>受注合計</th></tr>
        </thead>
        <tbody>
          <tr><td rowspan="2">00001</td><td rowspan="2">2025/04/01</td><td rowspan="2">1001</td><td rowspan="2">株式会社冨田貿易</td><td rowspan="2">東京都港区芝浦1-X-XX</td><td rowspan="2">03-3256-XXXX</td><td>A01</td><td>テレビ(液晶大型)</td><td>200,000</td><td>2</td><td>400,000</td><td rowspan="2">640,000</td></tr>
          <tr><td>G02</td><td>HDDレコーダ</td><td>80,000</td><td>3</td><td>240,000</td></tr>
          <tr><td rowspan="2">00002</td><td rowspan="2">2025/04/02</td><td rowspan="2">1006</td><td rowspan="2">有限会社吉野物産</td><td rowspan="2">大阪府大阪市中央区城見23-XX</td><td rowspan="2">06-6112-XXXX</td><td>S05</td><td>ラジオ</td><td>3,000</td><td>6</td><td>18,000</td><td rowspan="2">518,000</td></tr>
          <tr><td>A11</td><td>テレビ(液晶小型)</td><td>50,000</td><td>10</td><td>500,000</td></tr>
          <tr><td>00003</td><td>2025/04/02</td><td>1003</td><td>宇宙商事株式会社</td><td>東京都足立区神明22-XX</td><td>03-5126-XXXX</td><td>A01</td><td>テレビ(液晶大型)</td><td>200,000</td><td>3</td><td>600,000</td><td>600,000</td></tr>
          <tr><td>00004</td><td>2025/04/05</td><td>1001</td><td>株式会社冨田貿易</td><td>東京都港区芝浦1-X-XX</td><td>03-3256-XXXX</td><td>S05</td><td>ラジオ</td><td>3,000</td><td>1</td><td>3,000</td><td>3,000</td></tr>
        </tbody>
      </table>
      <div style="font-size:0.78rem;color:#dc2626;font-weight:700;margin-top:4px;">↑ Vùng [商品番号・商品名・単価・数量・受注小計] là 繰り返し項目 (mục lặp lại)</div>
    </div>

    <div class="h4-num"><span class="circle-num">1</span><span>${parseRuby("{正規化|せいきか}の{手順|てじゅん}")} <span class="vi-text" style="border:none;font-weight:600;">(Quy trình chuẩn hóa)</span></span></div>
    ${renderBilingual(
      "{繰|く}り{返|かえ}し{項目|こうもく}を{含|ふく}む、{非正規形|ひせいきけい}の{表|ひょう}に{対|たい}して、「{第|だい}1{正規化|せいきか}」、「{第|だい}2{正規化|せいきか}」、「{第|だい}3{正規化|せいきか}」の{手順|てじゅん}で{実施|じっし}します。{第|だい}3{正規化|せいきか}まで{実施|じっし}することによって、データの{重複|ちょうふく}がなくなります。{正規化|せいきか}を{実施|じっし}する{手順|てじゅん}は、{次|つぎ}のとおりです。",
      "Với bảng phi chuẩn có mục lặp lại, ta thực hiện lần lượt Chuẩn hóa mức 1 (1NF), mức 2 (2NF) và mức 3 (3NF). Đến mức 3 sẽ hết trùng lặp dữ liệu:",
    )}
    ${renderSteps([
      {
        num: 1,
        titleJp: "{第|だい}1{正規化|せいきか}",
        titleVi: "Chuẩn hóa mức 1 (1NF)",
        jp: "{繰|く}り{返|かえ}し{項目|こうもく}をなくす。{繰|く}り{返|かえ}し{項目|こうもく}の{部分|ぶぶん}を{別|べつ}の{表|ひょう}に{分割|ぶんかつ}する。",
        vi: "Loại bỏ mục lặp lại bằng cách tách phần lặp lại sang bảng riêng.",
      },
      {
        num: 2,
        titleJp: "{第|だい}2{正規化|せいきか}",
        titleVi: "Chuẩn hóa mức 2 (2NF)",
        jp: "{主|しゅ}キーの{一部|いちぶ}によって{決|き}まる{項目|こうもく}を{別|べつ}の{表|ひょう}に{分割|ぶんかつ}する。",
        vi: "Tách các cột chỉ phụ thuộc vào một phần của khóa chính sang bảng riêng.",
      },
      {
        num: 3,
        titleJp: "{第|だい}3{正規化|せいきか}",
        titleVi: "Chuẩn hóa mức 3 (3NF)",
        jp: "{主|しゅ}キー{以外|いがい}の{項目|こうもく}によって{決|き}まる{項目|こうもく}を{別|べつ}の{表|ひょう}に{分割|ぶんかつ}する。",
        vi: "Tách các cột phụ thuộc vào một cột không phải khóa chính sang bảng riêng.",
      },
    ])}
    `,
        ),

        // ---- PAGE 185 (ODD) ----
        buildPage(
          185,
          "odd",
          `<div class="sanko-box"><div class="sanko-tag">Điểm nhớ 1NF</div><p style="font-size:0.84rem;">Ở <strong>第1正規化 (1NF)</strong>: (1) Tách phần lặp lại thành bảng <code>受注明細</code>; (2) Xóa bỏ các <strong>導出項目</strong> (cột tính toán được từ cột khác) là <code>受注合計</code> và <code>受注小計</code>.</p></div>`,
          `
    <div class="h4-num"><span class="circle-num">2</span><span>${parseRuby("{第|だい}1{正規化|せいきか}")} <span class="vi-text" style="border:none;font-weight:600;">(Chuẩn hóa mức 1 - 1NF)</span></span></div>
    ${renderBilingual(
      "「{第|だい}1{正規化|せいきか}」とは、{繰|く}り{返|かえ}し{項目|こうもく}を{別|べつ}の{表|ひょう}に{分割|ぶんかつ}して、{繰|く}り{返|かえ}し{項目|こうもく}をなくすことです。また、{項目|こうもく}から{計算|けいさん}によって{導出|どうしゅつ}される{項目|こうもく}({導出項目|どうしゅつこうもく})を{削除|さくじょ}します。",
      "“Chuẩn hóa mức 1” là tách các mục lặp lại sang bảng khác để loại bỏ lặp lại, đồng thời xóa các mục dẫn xuất (tính toán được từ mục khác).",
    )}

    <div class="diagram-card" style="overflow-x:auto;text-align:left;font-size:0.78rem;">
      <div class="diagram-title">${parseRuby("{第|だい}1{正規化|せいきか}の{結果|けっか}")} / Kết quả sau 1NF (p.185)</div>
      <div style="margin-bottom:8px;"><strong>表「受注」</strong> (PK: <span style="color:#dc2626;">受注番号</span> | Đã xóa cột dẫn xuất 受注合計)</div>
      <table class="tb-table" style="margin:0 0 10px;">
        <thead><tr><th>受注番号 (PK)</th><th>受注年月日</th><th>顧客番号</th><th>顧客名</th><th>住所</th><th>電話番号</th></tr></thead>
        <tbody>
          <tr><td>00001</td><td>2025/04/01</td><td>1001</td><td>株式会社冨田貿易</td><td>東京都港区芝浦1-X-XX</td><td>03-3256-XXXX</td></tr>
          <tr><td>00002</td><td>2025/04/02</td><td>1006</td><td>有限会社吉野物産</td><td>大阪府大阪市中央区城見23-XX</td><td>06-6112-XXXX</td></tr>
          <tr><td>00003</td><td>2025/04/02</td><td>1003</td><td>宇宙商事株式会社</td><td>東京都足立区神明22-XX</td><td>03-5126-XXXX</td></tr>
          <tr><td>00004</td><td>2025/04/05</td><td>1001</td><td>株式会社冨田貿易</td><td>東京都港区芝浦1-X-XX</td><td>03-3256-XXXX</td></tr>
        </tbody>
      </table>
      <div style="margin-bottom:4px;"><strong>表「受注明細」</strong> (PK tổ hợp: <span style="color:#dc2626;">受注番号 + 商品番号</span> | FK: 受注番号 | Đã xóa cột dẫn xuất 受注小計)</div>
      <table class="tb-table" style="width:auto;margin:0;">
        <thead><tr><th>受注番号 (PK/FK)</th><th>商品番号 (PK)</th><th>商品名</th><th>単価</th><th>数量</th></tr></thead>
        <tbody>
          <tr><td>00001</td><td>A01</td><td>テレビ(液晶大型)</td><td>200,000</td><td>2</td></tr>
          <tr><td>00001</td><td>G02</td><td>HDDレコーダ</td><td>80,000</td><td>3</td></tr>
          <tr><td>00002</td><td>S05</td><td>ラジオ</td><td>3,000</td><td>6</td></tr>
          <tr><td>00002</td><td>A11</td><td>テレビ(液晶小型)</td><td>50,000</td><td>10</td></tr>
          <tr><td>00003</td><td>A01</td><td>テレビ(液晶大型)</td><td>200,000</td><td>3</td></tr>
          <tr><td>00004</td><td>S05</td><td>ラジオ</td><td>3,000</td><td>1</td></tr>
        </tbody>
      </table>
    </div>

    ${renderBilingual(
      "① {表|ひょう}「{受注伝票|じゅちゅうでんぴょう}」は、{繰|く}り{返|かえ}し{項目|こうもく}を{持|も}つので、{繰|く}り{返|かえ}し{項目|こうもく}を{別|べつ}の{表|ひょう}「{受注明細|じゅちゅうめいさい}」に{分割|ぶんかつ}する。なお、{元|もと}の{表名|ひょうめい}は「{受注|じゅちゅう}」とする。{第|だい}1{正規化後|せいきかご}は、{関連付|かんれんづ}ける{項目|こうもく}を「{受注番号|じゅちゅうばんごう}」とし、{表|ひょう}「{受注|じゅちゅう}」では「{受注番号|じゅちゅうばんごう}」が{主|しゅ}キーとなる。{表|ひょう}「{受注明細|じゅちゅうめいさい}」では「{受注番号|じゅちゅうばんごう}」と「{商品番号|しょうひんばんごう}」が{主|しゅ}キー、「{受注番号|じゅちゅうばんごう}」が{外部|がいぶ}キーとなる。",
      "① Vì bảng 「受注伝票」 có mục lặp lại, tách phần lặp lại sang bảng 「受注明細」, bảng gốc đặt tên là 「受注」. Sau 1NF, liên kết bằng 「受注番号」: trong bảng 「受注」 khóa chính là 「受注番号」; trong bảng 「受注明細」 khóa chính là cặp (「受注番号」, 「商品番号」) và khóa ngoại là 「受注番号」.",
    )}
    ${renderBilingual(
      "② {項目|こうもく}から{計算|けいさん}によって{導出|どうしゅつ}される{項目|こうもく}である「{受注合計|じゅちゅうごうけい}」と「{受注小計|じゅちゅうしょうけい}」を{削除|さくじょ}する。",
      "② Xóa bỏ 「受注合計」 và 「受注小計」 vì là các mục dẫn xuất tính toán được từ các mục khác.",
    )}
    `,
        ),

        // ---- PAGE 186 (EVEN) ----
        buildPage(
          186,
          "even",
          renderSanko([
            {
              title: "{関数従属|かんすうじゅうぞく}",
              titleVi: "Phụ thuộc hàm (Functional Dependency)",
              jp: "ある{項目|こうもく}によって{項目|こうもく}が{決|き}まる{関係|かんけい}のこと。xによってyが{決|き}まる{場合|ばあい}は、yはxに{関数従属|かんすうじゅうぞく}するという。",
              vi: "Mối quan hệ mà giá trị cột này xác định giá trị cột khác. Nếu x xác định y thì nói y phụ thuộc hàm vào x.",
            },
            {
              title: "{部分関数従属|ぶぶんかんすうじゅうぞく}",
              titleVi: "Phụ thuộc hàm bộ phận",
              jp: "{主|しゅ}キーが{複合|ふくごう}キーである{場合|ばあい}に、{主|しゅ}キーを{構成|こうせい}する{一部|いちぶ}の{項目|こうもく}で{項目|こうもく}が{決|き}まる{関係|かんけい}のこと。{例|たと}えば、{第|だい}2{正規化前|せいきかまえ}の{表|ひょう}「{受注明細|じゅちゅうめいさい}」は、{部分関数従属|ぶぶんかんすうじゅうぞく}の{関係|かんけい}を{持|も}っている。",
              vi: "Khi khóa chính là khóa tổ hợp, có cột chỉ phụ thuộc vào một phần của khóa chính (như bảng 受注明細 trước 2NF).",
            },
            {
              title: "{完全関数従属|かんぜんかんすうじゅうぞく}",
              titleVi: "Phụ thuộc hàm đầy đủ",
              jp: "{主|しゅ}キーによって、{主|しゅ}キー{以外|いがい}の{表|ひょう}のすべての{項目|こうもく}が{決|き}まる{関係|かんけい}のこと。{例|たと}えば、{第|だい}2{正規化後|せいきかご}の{表|ひょう}「{受注明細|じゅちゅうめいさい}」と「{商品|しょうひん}」は、{各表内|かくひょうない}で{完全関数従属|かんぜんかんすうじゅうぞく}の{関係|かんけい}を{持|も}っている。",
              vi: "Mọi cột không phải khóa đều phụ thuộc hoàn toàn vào toàn bộ khóa chính (như bảng 受注明細 và 商品 sau 2NF).",
            },
          ]),
          `
    <div class="h4-num"><span class="circle-num">3</span><span>${parseRuby("{第|だい}2{正規化|せいきか}")} <span class="vi-text" style="border:none;font-weight:600;">(Chuẩn hóa mức 2 - 2NF)</span></span></div>
    ${renderBilingual(
      "「{第|だい}2{正規化|せいきか}」とは、{主|しゅ}キーの{一部|いちぶ}によって{決|き}まる{項目|こうもく}を{別|べつ}の{表|ひょう}に{分割|ぶんかつ}することです。",
      "“Chuẩn hóa mức 2” là tách các mục được xác định chỉ bởi một phần của khóa chính sang một bảng riêng.",
    )}

    <div class="diagram-card" style="overflow-x:auto;text-align:left;font-size:0.78rem;">
      <div class="diagram-title">${parseRuby("{第|だい}2{正規化|せいきか}の{結果|けっか}")} / Kết quả sau 2NF (p.186)</div>
      <div style="display:flex;gap:14px;flex-wrap:wrap;">
        <div>
          <strong>表「受注明細」</strong> (PK: 受注番号+商品番号)
          <table class="tb-table" style="width:auto;margin:4px 0;">
            <thead><tr><th>受注番号</th><th>商品番号 (FK)</th><th>数量</th></tr></thead>
            <tbody>
              <tr><td>00001</td><td>A01</td><td>2</td></tr>
              <tr><td>00001</td><td>G02</td><td>3</td></tr>
              <tr><td>00002</td><td>S05</td><td>6</td></tr>
              <tr><td>00002</td><td>A11</td><td>10</td></tr>
              <tr><td>00003</td><td>A01</td><td>3</td></tr>
              <tr><td>00004</td><td>S05</td><td>1</td></tr>
            </tbody>
          </table>
        </div>
        <div>
          <strong>表「商品」</strong> (PK: 商品番号) — Liên kết qua「商品番号」
          <table class="tb-table" style="width:auto;margin:4px 0;">
            <thead><tr><th>商品番号 (PK)</th><th>商品名</th><th>単価</th></tr></thead>
            <tbody>
              <tr><td>A01</td><td>テレビ(液晶大型)</td><td>200,000</td></tr>
              <tr><td>A11</td><td>テレビ(液晶小型)</td><td>50,000</td></tr>
              <tr><td>G02</td><td>HDDレコーダ</td><td>80,000</td></tr>
              <tr><td>S05</td><td>ラジオ</td><td>3,000</td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <div style="margin-top:6px;color:#475569;">(Bảng <strong>受注</strong> giữ nguyên như trang 185 vì khóa chính chỉ có 1 cột là 受注番号.)</div>
    </div>

    ${renderBilingual(
      "① 「{受注明細|じゅちゅうめいさい}」は、{主|しゅ}キーが「{受注番号|じゅちゅうばんごう}」と「{商品番号|しょうひんばんごう}」からなり、{主|しゅ}キーの{一部|いちぶ}({商品番号|しょうひんばんごう})によって{決|き}まる{項目|こうもく}があるので、{別|べつ}の{表|ひょう}「{商品|しょうひん}」に{分割|ぶんかつ}する。<br>・「{受注番号|じゅちゅうばんごう}」と「{商品番号|しょうひんばんごう}」によって、「{数量|すうりょう}」が{決|き}まる。<br>・「{商品番号|しょうひんばんごう}」によって、「{商品名|しょうひんめい}」、「{単価|たんか}」が{決|き}まる。<br>{第|だい}2{正規化後|せいきかご}は、{関連付|かんれんづ}ける{項目|こうもく}を「{商品番号|しょうひんばんごう}」とし、{表|ひょう}「{商品|しょうひん}」では「{商品番号|しょうひんばんごう}」が{主|しゅ}キー、{表|ひょう}「{受注明細|じゅちゅうめいさい}」では「{商品番号|しょうひんばんごう}」が{外部|がいぶ}キーとなる。",
      "① Bảng 「受注明細」 có khóa chính gồm 「受注番号」 và 「商品番号」, trong đó 「商品名」 và 「単価」 chỉ phụ thuộc vào 「商品番号」 (một phần khóa chính), nên tách ra bảng 「商品」. Sau 2NF, 「商品番号」 là khóa chính của 「商品」 và khóa ngoại của 「受注明細」.",
    )}
    ${renderBilingual(
      "② {表|ひょう}「{受注|じゅちゅう}」は、{主|しゅ}キーがひとつの{項目|こうもく}({受注番号|じゅちゅうばんごう}だけ)からなるので、{別|べつ}の{表|ひょう}に{分割|ぶんかつ}する{必要|ひつよう}はない。",
      "② Bảng 「受注」 có khóa chính chỉ gồm 1 cột duy nhất (受注番号) nên không cần tách ở bước 2NF.",
    )}
    `,
        ),

        // ---- PAGE 187 (ODD) ----
        buildPage(
          187,
          "odd",
          renderSanko([
            {
              title: "{推移関数従属|すいいかんすうじゅうぞく}",
              titleVi: "Phụ thuộc hàm bắc cầu (Transitive Dependency)",
              jp: "{主|しゅ}キー{以外|いがい}の{項目|こうもく}によって{項目|こうもく}が{決|き}まる{関係|かんけい}のこと。{例|たと}えば、{第|だい}3{正規化前|せいきかまえ}の{表|ひょう}「{受注|じゅちゅう}」は、{推移関数従属|すいいかんすうじゅうぞく}の{関係|かんけい}を{持|も}っている。",
              vi: "Mối quan hệ mà một cột được xác định bởi một cột không phải khóa chính (như bảng 受注 trước 3NF: 受注番号 → 顧客番号 → 顧客名/住所/電話番号).",
            },
          ]),
          `
    <div class="h4-num"><span class="circle-num">4</span><span>${parseRuby("{第|だい}3{正規化|せいきか}")} <span class="vi-text" style="border:none;font-weight:600;">(Chuẩn hóa mức 3 - 3NF)</span></span></div>
    ${renderBilingual(
      "「{第|だい}3{正規化|せいきか}」とは、{主|しゅ}キー{以外|いがい}の{項目|こうもく}によって{決|き}まる{項目|こうもく}を{別|べつ}の{表|ひょう}に{分割|ぶんかつ}することです。",
      "“Chuẩn hóa mức 3” là tách các mục được xác định bởi một mục không phải khóa chính sang một bảng khác.",
    )}

    <div class="diagram-card" style="overflow-x:auto;text-align:left;font-size:0.78rem;">
      <div class="diagram-title">${parseRuby("{第|だい}3{正規化|せいきか}の{結果|けっか}")} / Kết quả hoàn chỉnh sau 3NF (p.187)</div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;">
        <div>
          <strong>表「受注」</strong> (PK: 受注番号 | FK: 顧客番号)
          <table class="tb-table" style="margin:4px 0;">
            <thead><tr><th>受注番号</th><th>受注年月日</th><th>顧客番号 (FK)</th></tr></thead>
            <tbody>
              <tr><td>00001</td><td>2025/04/01</td><td>1001</td></tr>
              <tr><td>00002</td><td>2025/04/02</td><td>1006</td></tr>
              <tr><td>00003</td><td>2025/04/02</td><td>1003</td></tr>
              <tr><td>00004</td><td>2025/04/05</td><td>1001</td></tr>
            </tbody>
          </table>
        </div>
        <div>
          <strong>表「顧客」</strong> (PK: 顧客番号) — Liên kết qua「顧客番号」
          <table class="tb-table" style="margin:4px 0;">
            <thead><tr><th>顧客番号</th><th>顧客名</th><th>住所</th><th>電話番号</th></tr></thead>
            <tbody>
              <tr><td>1001</td><td>株式会社冨田貿易</td><td>東京都港区芝浦1-X-XX</td><td>03-3256-XXXX</td></tr>
              <tr><td>1003</td><td>宇宙商事株式会社</td><td>東京都足立区神明22-XX</td><td>03-5126-XXXX</td></tr>
              <tr><td>1006</td><td>有限会社吉野物産</td><td>大阪府大阪市中央区城見23-XX</td><td>06-6112-XXXX</td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <div style="margin-top:6px;color:#16a34a;font-weight:700;">✔ Các bảng 「受注明細」 và 「商品」 giữ nguyên như bước 2NF → Hoàn tất 4 bảng chuẩn 3NF!</div>
    </div>

    ${renderBilingual(
      "① {表|ひょう}「{受注|じゅちゅう}」は、{主|しゅ}キー{以外|いがい}の{項目|こうもく}({顧客番号|こきゃくばんごう})によって{決|き}まる{項目|こうもく}があるので、{別|べつ}の{表|ひょう}「{顧客|こきゃく}」に{分割|ぶんかつ}する。<br>・「{受注番号|じゅちゅうばんごう}」によって、「{受注年月日|じゅちゅうねんがっぴ}」、「{顧客番号|こきゃくばんごう}」が{決|き}まる。<br>・「{顧客番号|こきゃくばんごう}」によって、「{顧客名|こきゃくめい}」、「{住所|じゅうしょ}」、「{電話番号|でんわばんごう}」が{決|き}まる。<br>{第|だい}3{正規化後|せいきかご}は、{関連付|かんれんづ}ける{項目|こうもく}を「{顧客番号|こきゃくばんごう}」とし、{表|ひょう}「{顧客|こきゃく}」では「{顧客番号|こきゃくばんごう}」が{主|しゅ}キー、{表|ひょう}「{受注|じゅちゅう}」では「{顧客番号|こきゃくばんごう}」が{外部|がいぶ}キーとなる。",
      "① Bảng 「受注」 có các cột 「顧客名」, 「住所」, 「電話番号」 phụ thuộc vào 「顧客番号」 (không phải khóa chính), nên tách ra bảng 「顧客」. Sau 3NF, 「顧客番号」 là khóa chính của 「顧客」 và khóa ngoại của 「受注」.",
    )}
    ${renderBilingual(
      "② {表|ひょう}「{受注明細|じゅちゅうめいさい}」、{表|ひょう}「{商品|しょうひん}」は、{主|しゅ}キー{以外|いがい}の{項目|こうもく}によって{決|き}まる{項目|こうもく}がないので、{別|べつ}の{表|ひょう}に{分割|ぶんかつ}する{必要|ひつよう}はない。",
      "② Bảng 「受注明細」 và 「商品」 không có cột nào phụ thuộc vào cột không phải khóa chính nên không cần tách thêm.",
    )}
    `,
        ),
      ]);
;
// ============== 3-3 DATABASE - PART 3 (pp. 188-194: 3-3-4 part A) ==============
      window.registerChapterModule("content-3-3", [
        // ---- PAGE 188 (EVEN) ----
        buildPage(
          188,
          "even",
          `<div class="sanko-box"><div class="sanko-tag">Tóm tắt nhanh</div><p style="font-size:0.84rem;"><strong>ACID</strong> là 4 chữ cái đầu của:<br><strong>A</strong>tomicity (Nguyên tử)<br><strong>C</strong>onsistency (Nhất quán)<br><strong>I</strong>solation (Độc lập)<br><strong>D</strong>urability (Bền vững)</p></div>`,
          `
    <div class="sub-h3">3-3-4 トランザクション${parseRuby("{処理|しょり}")} <span class="vi-text" style="border:none;font-size:0.82em;">(Xử lý giao dịch - Transaction Processing)</span></div>
    ${renderBilingual(
      "「トランザクション」とは、ひとつの{完結|かんけつ}した{処理単位|しょりたんい}のことです。{例|たと}えば、“{商品|しょうひん}Aを15{個発注|こはっちゅう}する”という{処理|しょり}が、トランザクションになります。データベースは、トランザクションという{処理単位|しょりたんい}で{実行|じっこう}し、{同時実行制御|どうじじっこうせいぎょ}({排他制御|はいたせいぎょ})や{障害回復|しょうがいかいふく}などの{機能|きのう}によって、データベースの{整合性|せいごうせい}を{維持|いじ}します。",
      "“Giao dịch (Transaction)” là một đơn vị xử lý hoàn chỉnh không thể tách rời. Ví dụ, thao tác “Đặt mua 15 sản phẩm A” là một giao dịch. CSDL thực thi theo từng đơn vị giao dịch và duy trì tính toàn vẹn nhờ các chức năng như kiểm soát đồng thời (khóa loại trừ) và khôi phục sự cố.",
    )}

    <div class="h4-num"><span class="circle-num">1</span><span>ACID${parseRuby("{特性|とくせい}")} <span class="vi-text" style="border:none;font-weight:600;">(Tính chất ACID)</span></span></div>
    ${renderBilingual(
      "データベースには、{複数|ふくすう}の{利用者|りようしゃ}が{同時|どうじ}にアクセスするので、トランザクション{処理|しょり}には「ACID{特性|とくせい}」が{求|もと}められます。ACID{特性|とくせい}とは、{次|つぎ}の4つの{特性|とくせい}からなり、それぞれの{頭文字|かしらもじ}を{並|なら}べたものです。",
      "Vì nhiều người dùng truy cập CSDL cùng lúc nên xử lý giao dịch đòi hỏi “Tính chất ACID”, ghép từ chữ cái đầu của 4 đặc tính sau:",
    )}
    ${renderTable(
      ["{特性|とくせい}", "{説明|せつめい}"],
      ["Đặc tính", "Giải thích"],
      [
        [
          { jp: "Atomicity<br>({原子性|げんしせい})", vi: "Tính nguyên tử" },
          {
            jp: "トランザクションは、{正|ただ}しく{完全|かんぜん}に{処理|しょり}されるか、{異常時|いじょうじ}に{全|まった}く{処理|しょり}されないかのいずれかになる。",
            vi: "Giao dịch chỉ có 2 trạng thái: hoặc thực hiện trọn vẹn 100%, hoặc khi lỗi thì hủy bỏ toàn bộ như chưa từng chạy (All or Nothing).",
          },
        ],
        [
          {
            jp: "Consistency<br>({一貫性|いっかんせい})",
            vi: "Tính nhất quán",
          },
          {
            jp: "トランザクションが{処理|しょり}されても、データ{間|かん}に{矛盾|むじゅん}が{生|しょう}じない。",
            vi: "Sau khi giao dịch hoàn tất, dữ liệu vẫn đảm bảo không phát sinh mâu thuẫn, tuân thủ mọi ràng buộc.",
          },
        ],
        [
          {
            jp: "Isolation<br>({独立性|どくりつせい})",
            vi: "Tính độc lập (Cô lập)",
          },
          {
            jp: "{複数|ふくすう}のトランザクションが{同時|どうじ}に{実行|じっこう}されても、あるトランザクションは{別|べつ}のトランザクションの{影響|えいきょう}を{受|う}けない。",
            vi: "Nhiều giao dịch chạy đồng thời nhưng giao dịch này không bị ảnh hưởng bởi trạng thái dở dang của giao dịch khác.",
          },
        ],
        [
          {
            jp: "Durability<br>({耐久性|たいきゅうせい})",
            vi: "Tính bền vững",
          },
          {
            jp: "{正|ただ}しく{完了|かんりょう}したトランザクションは、{障害|しょうがい}が{発生|はっせい}しても{失|うしな}われることがない。",
            vi: "Giao dịch đã hoàn tất thành công thì kết quả được lưu vĩnh viễn, không bị mất kể cả khi có sự cố.",
          },
        ],
      ],
    )}

    <div class="h4-num"><span class="circle-num">2</span><span>${parseRuby("{同時実行制御|どうじじっこうせいぎょ}")} <span class="vi-text" style="border:none;font-weight:600;">(Kiểm soát thực thi đồng thời)</span></span></div>
    ${renderBilingual(
      "「{同時実行制御|どうじじっこうせいぎょ}」とは、「{排他制御|はいたせいぎょ}」ともいい、データに{矛盾|むじゅん}が{生|しょう}じることを{防|ふせ}ぐために、{複数|ふくすう}のトランザクションがデータベースの{同|おな}じデータに、{同時|どうじ}にアクセスしないように{制御|せいぎょ}する{機能|きのう}のことです。データの{整合性|せいごうせい}を{保|たも}つためには、{同時実行制御|どうじじっこうせいぎょ}が{必要|ひつよう}になります。",
      "“Kiểm soát thực thi đồng thời” (còn gọi là Kiểm soát loại trừ lẫn nhau / Concurrency Control) là chức năng ngăn nhiều giao dịch truy cập cùng lúc vào cùng một dữ liệu gây mâu thuẫn.",
    )}

    <div class="h5-paren">(1) ロック${parseRuby("{方式|ほうしき}")} <span class="vi-text" style="display:inline;border:none;">(Phương thức Khóa - Locking)</span></div>
    ${renderBilingual(
      "「ロック」をかけると、ある{利用者|りようしゃ}が{更新|こうしん}したり{参照|さんしょう}したりしているデータを、ほかの{利用者|りようしゃ}が{一時的|いちじてき}に{利用|りよう}できないようにできます。データベースは、このロックの{方式|ほうしき}によって、データの{整合性|せいごうせい}を{維持|いじ}します。",
      "Khi đặt “Khóa (Lock)”, dữ liệu đang được người này cập nhật hoặc đọc sẽ tạm thời bị khóa để người khác không dùng xung đột, nhờ đó giữ tính toàn vẹn.",
    )}

    <div class="h5-paren">● ${parseRuby("{専有|せんゆう}ロックと{共有|きょうゆう}ロック")} <span class="vi-text" style="display:inline;border:none;">(Khóa độc quyền &amp; Khóa chia sẻ)</span></div>
    ${renderBilingual(
      "ロックには、データの{更新|こうしん}と{参照|さんしょう}の{両方|りょうほう}をロックする「{専有|せんゆう}ロック({排他|はいた}ロック)」と、データの{更新|こうしん}だけをロックする「{共有|きょうゆう}ロック({読込|よみこみ}ロック)」があります。{一般的|いっぱんてき}に、{更新処理|こうしんしょり}({挿入|そうにゅう}や{更新|こうしん}、{削除|さくじょ})を{実行|じっこう}する場合は、データベース{管理|かんり}システムが{自動的|じどうてき}に{専有|せんゆう}ロックをかけます。また、{参照処理|さんしょうしょり}を{実行|じっこう}する{場合|ばあい}は、{共有|きょうゆう}ロックをかけるかどうか{指定|してい}できます。",
      "Có 2 loại khóa: “Khóa độc quyền / Exclusive Lock” (khóa cả việc cập nhật lẫn đọc của người khác) và “Khóa chia sẻ / Shared Lock” (chỉ khóa cập nhật, người khác vẫn đọc chung được). Khi chạy lệnh ghi (INSERT/UPDATE/DELETE), DBMS tự động đặt khóa độc quyền.",
    )}
    `,
        ),

        // ---- PAGE 189 (ODD) ----
        buildPage(
          189,
          "odd",
          renderSanko([
            {
              title: "ページ",
              titleVi: "Trang dữ liệu (Page)",
              jp: "データベース{管理|かんり}システムが{管理|かんり}するデータを{格納|かくのう}する{単位|たんい}のこと。ページには、{一般的|いっぱんてき}に{複数|ふくすう}のレコードが{格納|かくのう}できる。",
              vi: "Đơn vị lưu trữ dữ liệu do DBMS quản lý. Một Page thường chứa nhiều bản ghi (record).",
            },
            {
              title: "ロック{粒度|りゅうど}とメモリ{使用領域|しようりょういき}",
              titleVi: "Độ mịn khóa & Vùng nhớ sử dụng",
              jp: "{更新|こうしん}する{場合|ばあい}、ロック{粒度|りゅうど}を{小|ちい}さくすると、{複数|ふくすう}のトランザクションを{同時|どうじ}に{実行|じっこう}できるので、{複数|ふくすう}のロックを{管理|かんり}するためにRDBMSのメモリ{使用領域|しようりょういき}がより{多|おお}く{必要|ひつよう}になる。{例|たと}えば、{並列|へいれつ}に{処理|しょり}するトランザクションがそれぞれ1つの{表内|ひょうない}の{複数|ふくすう}の{行|ぎょう}を{更新|こうしん}するときに、ロック{粒度|りゅうど}がレコード{単位|たんい}と{表単位|ひょうたんい}の{場合|ばあい}を{比較|ひかく}すると、レコード{単位|たんい}の{方|ほう}がRDBMSのメモリ{使用領域|しようりょういき}が{多|おお}く{必要|ひつよう}になる。",
              vi: "Khi khóa ở mức độ mịn nhỏ (từng bản ghi/dòng), nhiều giao dịch chạy song song được nhưng RDBMS tốn nhiều bộ nhớ RAM hơn để quản lý số lượng khóa lớn so với khóa cả bảng.",
            },
          ]),
          `
    ${renderBilingual("{同|おな}じデータに{対|たい}してアクセスが{重|かさ}なった{場合|ばあい}、{専有|せんゆう}ロックと{共有|きょうゆう}ロックの{獲得|かくとく}は、{次|つぎ}のようになります。", "Khi nhiều truy cập chồng chéo lên cùng dữ liệu, khả năng lấy khóa như bảng sau:")}
    ${renderTable(
      [
        "あとから{実行|じっこう}して{獲得|かくとく}するロック ＼ {先|さき}に{獲得|かくとく}",
        "{専有|せんゆう}ロック (X)",
        "{共有|きょうゆう}ロック (S)",
      ],
      ["Khóa muốn lấy sau ＼ Đã khóa trước", "Khóa độc quyền", "Khóa chia sẻ"],
      [
        [
          { jp: "{専有|せんゆう}ロック", vi: "Khóa độc quyền" },
          { jp: "× ({獲得|かくとく}できない)", vi: "× Không lấy được" },
          { jp: "× ({獲得|かくとく}できない)", vi: "× Không lấy được" },
        ],
        [
          { jp: "{共有|きょうゆう}ロック", vi: "Khóa chia sẻ" },
          { jp: "× ({獲得|かくとく}できない)", vi: "× Không lấy được" },
          { jp: "○ ({獲得|かくとく}できる)", vi: "○ Lấy được (cùng đọc)" },
        ],
      ],
    )}
    ${renderBilingual(
      "{先|さき}に{専有|せんゆう}ロックがかけられているデータに{対|たい}して、あとから{専有|せんゆう}ロックと{共有|きょうゆう}ロックをかけることはできません。また、{先|さき}に{共有|きょうゆう}ロックがかけられているデータに{対|たい}して、あとから{専有|せんゆう}ロックをかけることはできませんが、{共有|きょうゆう}ロックをかけることはできます。",
      "Dữ liệu đang bị khóa độc quyền thì sau đó không thể đặt thêm khóa độc quyền hay chia sẻ. Dữ liệu đang bị khóa chia sẻ thì không thể đặt khóa độc quyền, nhưng có thể đặt thêm khóa chia sẻ khác.",
    )}

    <div class="diagram-card">
      <div class="diagram-title">${parseRuby("{例|れい}：2{人|り}が{同時|どうじ}に{商品|しょうひん}Aを{発注|はっちゅう}して{在庫数|ざいこすう}を{減|へ}らす{場合|ばあい}")} / Minh họa khóa độc quyền (p.189)</div>
      <div style="font-size:0.82rem;text-align:left;background:#fff;padding:10px;border-radius:6px;border:1px solid #cbd5e1;">
        <strong>Bối cảnh:</strong> Tồn kho Sản phẩm A = <strong>50</strong>. User A đặt <strong>15</strong> cái, cùng lúc User B đặt <strong>20</strong> cái.<br>
        1️⃣ <strong>User A</strong> đọc tồn kho (50) → đặt <strong>専有ロック (Khóa độc quyền)</strong> → tính 50 - 15 = 35 → cập nhật <strong>35</strong> → mở khóa.<br>
        2️⃣ Trong lúc A đang khóa, <strong>User B</strong> bị chặn (×:参照) và phải <em>chờ (待たされる)</em>.<br>
        3️⃣ Khi A mở khóa, <strong>User B</strong> mới đọc được <strong>35</strong> → đặt khóa độc quyền → tính 35 - 20 = <strong>15</strong> → cập nhật chính xác còn 15 cái!
      </div>
    </div>

    <div class="h5-paren">● ロック${parseRuby("{粒度|りゅうど}")} <span class="vi-text" style="display:inline;border:none;">(Độ mịn của khóa - Lock Granularity)</span></div>
    ${renderBilingual(
      "「ロック{粒度|りゅうど}」とは、ロックをかける{単位|たんい}({範囲|はんい})のことです。ロック{粒度|りゅうど}には、レコード、ページ、{表|ひょう}、データベース{全体|ぜんたい}などがあります。レコードのロック{粒度|りゅうど}が{一番小|いちばんちい}さく、ページ、{表|ひょう}、データベース{全体|ぜんたい}の{順番|じゅんばん}で{大|おお}きくなっていきます。ロック{粒度|りゅうど}は、データベース{管理|かんり}システムが{自動的|じどうてき}に{設定|せってい}しますが、{利用者|りようしゃ}が{設定|せってい}することもできます。",
      "“Độ mịn khóa” là đơn vị (phạm vi) đặt khóa: từ nhỏ nhất là Bản ghi (Record) → Trang (Page) → Bảng (Table) → Toàn bộ CSDL.",
    )}
    ${renderBilingual(
      "トランザクションを{同時|どうじ}に{実行|じっこう}する{確率|かくりつ}を{上|あ}げるには、ロック{粒度|りゅうど}を{小|ちい}さくします。データベース{管理|かんり}システムは、データ{操作|そうさ}が{実行|じっこう}された{場合|ばあい}、{基本的|きほんてき}にロック{粒度|りゅうど}をレコード{単位|たんい}でかけるように{自動的|じどうてき}に{設定|せってい}します。また、データベースのメンテナンス{作業|さぎょう}を{行|おこな}うときなどは、{表単位|ひょうたんい}でロックをかけてロック{粒度|りゅうど}を{大|おお}きくすることで、トランザクションを{同時|どうじ}に{実行|じっこう}できないようにします。",
      "Để tăng khả năng chạy song song nhiều giao dịch, cần thu nhỏ độ mịn khóa (mặc định DBMS khóa theo đơn vị bản ghi). Khi bảo trì CSDL thì khóa theo cả bảng (độ mịn lớn) để chặn giao dịch chạy đồng thời.",
    )}
    `,
        ),

        // ---- PAGE 190 (EVEN) ----
        buildPage(
          190,
          "even",
          `<div class="sanko-box"><div class="sanko-tag">Mẹo tránh Deadlock</div><p style="font-size:0.84rem;">Để giảm bớt <strong>デッドロック (Khóa chết)</strong>:<br>① Giảm độ mịn khóa (ロック粒度を低くする)<br>② Quy định thứ tự truy cập dữ liệu thống nhất (アクセスの順番を決める).</p></div>`,
          `
    <div class="h5-paren">● デッドロック <span class="vi-text" style="display:inline;border:none;">(Khóa chết / Bế tắc - Deadlock)</span></div>
    ${renderBilingual(
      "「デッドロック」とは、2つのトランザクションがお{互|たが}いにデータのロックを{獲得|かくとく}し、{双方|そうほう}のロックの{解放|かいほう}を{待|ま}った{状態|じょうたい}のまま、{処理|しょり}が{停止|ていし}してしまうことです。",
      "“Deadlock (Khóa chết)” là tình trạng 2 giao dịch đều giữ khóa một dữ liệu và cùng chờ bên kia nhả khóa dữ liệu còn lại, dẫn đến cả hai bị treo đứng yên mãi mãi.",
    )}
    <div class="diagram-card">
      <div class="diagram-title">${parseRuby("デッドロックの{発生例|はっせいれい}")} / Minh họa Deadlock (p.190)</div>
      <svg viewBox="0 0 560 155" style="max-width:100%;height:auto;">
        <rect x="15" y="20" width="145" height="115" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
        <text x="87" y="42" text-anchor="middle" font-size="12" font-weight="bold">ユーザーA</text>
        <text x="87" y="65" text-anchor="middle" font-size="10">① Giữ khóa Sản phẩm A</text>
        <text x="87" y="85" text-anchor="middle" font-size="10">② Muốn đọc Sản phẩm B</text>
        <text x="87" y="115" text-anchor="middle" font-size="10" fill="#dc2626" font-weight="bold">⏳ Chờ B nhả khóa (Treo)</text>

        <rect x="210" y="25" width="140" height="42" rx="6" fill="#fecaca" stroke="#dc2626"/>
        <text x="280" y="50" text-anchor="middle" font-size="11" font-weight="bold">商品A在庫 (50個)</text>
        <rect x="210" y="88" width="140" height="42" rx="6" fill="#fecaca" stroke="#dc2626"/>
        <text x="280" y="113" text-anchor="middle" font-size="11" font-weight="bold">商品B在庫 (20個)</text>

        <rect x="400" y="20" width="145" height="115" rx="8" fill="#fff7ed" stroke="#f97316"/>
        <text x="472" y="42" text-anchor="middle" font-size="12" font-weight="bold">ユーザーB</text>
        <text x="472" y="65" text-anchor="middle" font-size="10">① Giữ khóa Sản phẩm B</text>
        <text x="472" y="85" text-anchor="middle" font-size="10">② Muốn đọc Sản phẩm A</text>
        <text x="472" y="115" text-anchor="middle" font-size="10" fill="#dc2626" font-weight="bold">⏳ Chờ A nhả khóa (Treo)</text>

        <path d="M160 46 H208" stroke="#2563eb" stroke-width="2" marker-end="url(#arrow)"/>
        <path d="M400 109 H352" stroke="#ea580c" stroke-width="2"/>
        <path d="M160 109 H208" stroke="#dc2626" stroke-dasharray="4" stroke-width="2"/>
        <path d="M400 46 H352" stroke="#dc2626" stroke-dasharray="4" stroke-width="2"/>
      </svg>
    </div>
    ${renderBilingual(
      "デッドロックの{発生|はっせい}は、{完全|かんぜん}に{抑制|よくせい}できません。しかし、ロック{粒度|りゅうど}を{低|ひく}くして、データへのアクセスの{順番|じゅんばん}を{決|き}めることで、デッドロックの{発生|はっせい}を{少|すく}なくすることができます。",
      "Không thể triệt tiêu hoàn toàn Deadlock, nhưng có thể giảm thiểu bằng cách thu nhỏ độ mịn khóa và quy định thứ tự truy cập dữ liệu thống nhất.",
    )}

    <div class="h5-paren">(2) コミットメント${parseRuby("{制御|せいぎょ}")} <span class="vi-text" style="display:inline;border:none;">(Kiểm soát xác nhận giao dịch - Commitment Control)</span></div>
    ${renderBilingual(
      "トランザクションは、{正|ただ}しく{完全|かんぜん}に{処理|しょり}されるか(コミット)、{異常|いじょう}となって{全|まった}く{処理|しょり}されないか(ロールバック)のいずれかとなります。{正常|せいじょう}にトランザクションが{終了|しゅうりょう}した{場合|ばあい}は、データベースに{更新内容|こうしんないよう}が{反映|はんえい}されますが、{途中|とちゅう}で{異常終了|いじょうしゅうりょう}した{場合|ばあい}は、{更新内容|こうしんないよう}がデータベースに{反映|はんえい}されません。この{仕組|しく}みによって、データベースの{整合性|せいごうせい}が{維持|いじ}されます。",
      "Giao dịch hoặc hoàn tất trọn vẹn (Commit), hoặc hủy toàn bộ khi lỗi (Rollback) không ghi vào CSDL. Cơ chế này duy trì tính toàn vẹn.",
    )}
    ${renderBilingual(
      "「コミットメント{制御|せいぎょ}」とは、トランザクションを{正|ただ}しく{完全|かんぜん}に{処理|しょり}させるか(コミット)、{異常|いじょう}となって{全|まった}く{処理|しょり}させないか(ロールバック)を{制御|せいぎょ}することです。",
      "“Kiểm soát Commitment” là kiểm soát việc cho giao dịch xác nhận hoàn tất (Commit) hoặc hủy bỏ toàn bộ (Rollback).",
    )}
    `,
        ),

        // ---- PAGE 191 (ODD) ----
        buildPage(
          191,
          "odd",
          renderSanko([
            {
              title: "コミットの{実行|じっこう}",
              titleVi: "Thực thi Commit",
              jp: "コミットは、{利用者|りようしゃ}がコミットの{命令|めいれい}を{指定|してい}することによって{実行|じっこう}される。データベース{管理|かんり}システムによっては、{更新処理|こうしんしょり}の{実行後|じっこうご}、{自動的|じどうてき}にコミットを{実行|じっこう}するものもある。",
              vi: "Commit được thực thi khi người dùng ra lệnh (hoặc một số DBMS tự động commit sau lệnh cập nhật).",
            },
            {
              title: "トランザクションのアクティブ{状態|じょうたい}",
              titleVi: "Trạng thái Active",
              jp: "トランザクションを{処理|しょり}している{状態|じょうたい}のこと。",
              vi: "Trạng thái giao dịch đang được xử lý.",
            },
            {
              title: "ロールバックの{実行|じっこう}",
              titleVi: "Thực thi Rollback",
              jp: "ロールバックは、{利用者|りようしゃ}がロールバックの{命令|めいれい}を{指定|してい}することによって{実行|じっこう}される。トランザクションが{実行途中|じっこうとちゅう}に{異常終了|いじょうしゅうりょう}する{場合|ばあい}は、データベース{管理|かんり}システムによって{自動的|じどうてき}にロールバックが{実行|じっこう}される。",
              vi: "Rollback thực thi khi người dùng gọi lệnh hoặc tự động bởi DBMS nếu giao dịch lỗi giữa chừng.",
            },
            {
              title: "トランザクションのアボート",
              titleVi: "Hủy ngang giao dịch (Abort)",
              jp: "トランザクションを{処理|しょり}している{途中|とちゅう}で、{強制終了|きょうせいしゅうりょう}すること。その{結果|けっか}、トランザクションはロールバックされることになる。",
              vi: "Cưỡng chế kết thúc giao dịch giữa chừng, dẫn tới giao dịch bị Rollback.",
            },
            {
              title: "フェーズ",
              titleVi: "Pha / Giai đoạn (Phase)",
              jp: "2{相|そう}コミットメントでは、2つのフェーズ({段階|だんかい})に{分|わ}けてコミットメント{制御|せいぎょ}する。「フェーズ1」とは、1{段階目|だんかいめ}のフェーズのこと。「フェーズ2」とは、2{段階目|だんかいめ}のフェーズのこと。",
              vi: "Trong 2-Phase Commit, chia làm 2 giai đoạn: Pha 1 (giai đoạn 1) và Pha 2 (giai đoạn 2).",
            },
          ]),
          `
    <div class="h5-paren">● トランザクションのコミット <span class="vi-text" style="display:inline;border:none;">(Commit giao dịch)</span></div>
    ${renderBilingual(
      "トランザクションは、データベースへの{更新処理|こうしんしょり}を{実施|じっし}したあとに「コミット」を{実行|じっこう}した{場合|ばあい}だけ、{更新処理|こうしんしょり}の{結果|けっか}をデータベースに{反映|はんえい}します。コミットには“{確定|かくてい}する”という{意味|いみ}があります。",
      "Chỉ khi thực thi “Commit” sau khi cập nhật thì kết quả mới được phản ánh vào CSDL. Commit có nghĩa là “xác nhận chốt”.",
    )}
    <div class="diagram-card" style="font-size:0.82rem;text-align:left;">
      <strong>Trường hợp Commit:</strong> ① Đọc tồn kho (50) → ② Cập nhật (50-15=35) → ③ <strong>コミット (Kết thúc bình thường)</strong> → Tồn kho trong DB thành <strong>35個</strong> (Cập nhật có hiệu lực).
    </div>

    <div class="h5-paren">● トランザクションのロールバック <span class="vi-text" style="display:inline;border:none;">(Rollback giao dịch)</span></div>
    ${renderBilingual(
      "トランザクションは、データベースへの{更新処理|こうしんしょり}を{実施|じっし}したあとに「ロールバック」を{実行|じっこう}した{場合|ばあい}、{更新処理|こうしんしょり}の{結果|けっか}を{無効|むこう}としてデータベースに{反映|はんえい}しません。ロールバックには“{元|もと}に{戻|もど}す”という{意味|いみ}があります。",
      "Nếu thực thi “Rollback”, kết quả cập nhật bị vô hiệu hóa và không ghi vào CSDL. Rollback nghĩa là “hoàn nguyên về trạng thái ban đầu”.",
    )}
    <div class="diagram-card" style="font-size:0.82rem;text-align:left;">
      <strong>Trường hợp Rollback:</strong> ① Đọc tồn kho (50) → ② Cập nhật (50-15=35) → ③ <strong>ロールバック (Kết thúc bất thường)</strong> → Tồn kho trong DB vẫn giữ nguyên <strong>50個</strong> (Cập nhật bị hủy).
    </div>

    <div class="h5-paren">(3) 2${parseRuby("{相|そう}")}コミットメント <span class="vi-text" style="display:inline;border:none;">(Cam kết 2 pha - Two-Phase Commit)</span></div>
    ${renderBilingual(
      "データベースを{更新|こうしん}するためのコミットメント{制御|せいぎょ}の{方式|ほうしき}には、{通常|つうじょう}のコミットメント{制御|せいぎょ}(1{相|そう}コミットメント)だけでなく、「2{相|そう}コミットメント」という{方式|ほうしき}があります。2{相|そう}コミットメントは、ひとつのトランザクションからネットワーク{上|じょう}の{複数|ふくすう}のデータベースに{対|たい}して{同時|どうじ}に{更新|こうしん}するような{場合|ばあい}に、2つのフェーズ({段階|だんかい})に{分|わ}けてコミットメント{制御|せいぎょ}することです。「2フェーズコミットメント」ともいいます。",
      "Khi một giao dịch cần cập nhật đồng thời nhiều CSDL phân tán trên mạng, người ta dùng “2-Phase Commit (2PC)”, chia kiểm soát xác nhận thành 2 pha để đảm bảo tất cả cùng Commit hoặc cùng Rollback.",
    )}
    `,
        ),

        // ---- PAGE 192 (EVEN) ----
        buildPage(
          192,
          "even",
          renderSanko([
            {
              title: "セマフォ{方式|ほうしき}",
              titleVi: "Cơ chế Semaphore",
              jp: "{共有資源|きょうゆうしげん}にデータの{不整合|ふせいごう}が{生|しょう}じないようにするために{共有資源|きょうゆうしげん}を{管理|かんり}する{方式|ほうしき}のこと。あるデータに{対|たい}して、{使用|しよう}を{許可|きょか}するか、{許可|きょか}しないかのいずれかになるように{管理|かんり}する。セマフォ{方式|ほうしき}では、あるデータに{対|たい}してセマフォ{変数|へんすう}という{変数|へんすう}を{設定|せってい}し、あるプロセスがそのデータに{対|たい}してアクセスした{場合|ばあい}、セマフォ{変数|へんすう}の{値|あたい}によってそのデータの{利用|りよう}を{許可|きょか}するかどうかが{決定|けってい}される。",
              vi: "Phương thức quản lý tài nguyên dùng chung bằng biến cờ Semaphore để quyết định cấp phép hay từ chối truy cập.",
            },
            {
              title: "OLTP",
              titleVi: "Xử lý giao dịch trực tuyến (OLTP)",
              jp: "ネットワークに{接続|せつぞく}された{端末|たんまつ}が、サーバに{対|たい}して{処理要求|しょりようきゅう}を{行|おこな}い、サーバが{要求|ようきゅう}を{受|う}けたトランザクションを{処理|しょり}したあと、{即座|そくざ}に{端末|たんまつ}に{処理結果|しょりけっか}を{送|おく}り{返|かえ}す{処理方式|しょりほうしき}のこと。「OnLine Transaction Processing」の{略|りゃく}。{日本語|にほんご}では「オンライントランザクション{処理|しょり}」の{意味|いみ}。",
              vi: "Thiết bị đầu cuối gửi yêu cầu qua mạng, máy chủ xử lý giao dịch và trả kết quả tức thì.",
            },
          ]),
          `
    <div class="diagram-card" style="font-size:0.82rem;text-align:left;">
      <div class="diagram-title">${parseRuby("2{相|そう}コミットメントの{流|なが}れ")} / Luồng 2-Phase Commit (p.192)</div>
      ① Bắt đầu giao dịch → ② Cập nhật Tồn kho SP A (50→35) &amp; ③ Cập nhật Hồ sơ đặt hàng SP A (trống→15)<br>
      <strong>Pha 1 (フェーズ1):</strong> ④ Hỏi tất cả các CSDL xem <em>có thể Commit không?</em><br>
      <strong>Pha 2 (フェーズ2):</strong> Nếu tất cả trả lời OK → ⑤ Ra lệnh <strong>Commit</strong> đồng loạt (Tồn kho=35, Đặt hàng=15). Nếu có 1 CSDL không Commit được hoặc quá thời gian chờ → <strong>Rollback toàn bộ</strong>!
    </div>
    ${renderBilingual(
      "フェーズ1では、すべてのデータベースに{対|たい}してコミットが{可能|かのう}かどうか{問合|といあわ}せを{行|おこな}います。すべてのデータベースからコミットが{可能|かのう}であるという{結果|けっか}を{受|う}け{取|と}った{場合|ばあい}だけ、フェーズ2に{進|すす}み、{一定時間経過|いっていじかんけいか}しても{結果|けっか}を{受|う}け{取|と}れない{場合|ばあい}は、コミットが{不可能|ふかのう}であると{認識|にんしき}します。",
      "Ở Pha 1, hỏi tất cả CSDL xem có Commit được không. Chỉ khi tất cả đồng ý mới sang Pha 2; nếu quá giờ không nhận được phản hồi thì coi là không thể Commit.",
    )}
    ${renderBilingual(
      "フェーズ2では、すべてのデータベースに{対|たい}してコミットするように{指示|しじ}を{出|だ}します。コミットできた{場合|ばあい}は、{各|かく}データベースからコミットできたという{結果|けっか}を{受|う}け{取|と}ります。コミットできないデータベースがあった{場合|ばあい}やデータベースから{一定時間経過|いっていじかんけいか}しても{結果|けっか}が{返|かえ}ってこない{場合|ばあい}は、すべてのデータベースをロールバックします。",
      "Ở Pha 2, ra lệnh tất cả các CSDL thực hiện Commit. Nếu có bất kỳ CSDL nào lỗi hoặc quá thời gian không phản hồi, ra lệnh Rollback toàn bộ các CSDL.",
    )}

    <div class="h4-num"><span class="circle-num">3</span><span>${parseRuby("{障害回復|しょうがいかいふく}")} <span class="vi-text" style="border:none;font-weight:600;">(Khôi phục sự cố - Failure Recovery)</span></span></div>
    ${renderBilingual(
      "データベース{管理|かんり}システムでは、データベースに{対|たい}する{更新内容|こうしんないよう}をログファイルに{自動的|じどうてき}に{書|か}き{込|こ}む{機能|きのう}を{持|も}っています。{障害|しょうがい}が{発生|はっせい}したときには、このログファイルを{利用|りよう}して、{障害|しょうがい}が{発生|はっせい}した{直前|ちょくぜん}、またはバックアップを{取得|しゅとく}した{最新|さいしん}の{状態|じょうたい}までデータベースを{回復|かいふく}({復旧|ふっきゅう})させることができます。",
      "DBMS tự động ghi nội dung cập nhật vào tệp nhật ký (Log file). Khi gặp sự cố, có thể dùng tệp log này khôi phục CSDL về trạng thái ngay trước sự cố hoặc từ bản sao lưu mới nhất.",
    )}

    <div class="h5-paren">(1) ${parseRuby("{障害|しょうがい}の{種類|しゅるい}")} <span class="vi-text" style="display:inline;border:none;">(Các loại sự cố)</span></div>
    ${renderBilingual("データベースの{障害|しょうがい}の{種類|しゅるい}には、{次|つぎ}のようなものがあります。", "Các loại sự cố trong CSDL gồm:")}

    <div class="h5-paren">● トランザクション${parseRuby("{障害|しょうがい}")} <span class="vi-text" style="display:inline;border:none;">(Sự cố giao dịch)</span></div>
    ${renderBilingual(
      "「トランザクション{障害|しょうがい}」とは、トランザクションが{異常終了|いじょうしゅうりょう}したことが{原因|げんいん}で{発生|はっせい}し、データベース{管理|かんり}システムが{停止|ていし}しない{障害|しょうがい}のことです。トランザクション{障害|しょうがい}は、トランザクション{開始直前|かいしちょくぜん}までデータベースを{回復|かいふく}します。",
      "Là sự cố do giao dịch kết thúc bất thường gây ra nhưng DBMS không bị sập. Khôi phục bằng cách đưa về thời điểm ngay trước khi bắt đầu giao dịch đó (Rollback).",
    )}

    <div class="h5-paren">● システム${parseRuby("{障害|しょうがい}")} <span class="vi-text" style="display:inline;border:none;">(Sự cố hệ thống)</span></div>
    ${renderBilingual(
      "「システム{障害|しょうがい}」とは、OSが{何|なん}らかの{原因|げんいん}でシステムダウンするような{場合|ばあい}のように、システムが{停止|ていし}したことが{原因|げんいん}で{発生|はっせい}し、データベース{管理|かんり}システムが{停止|ていし}してしまう{障害|しょうがい}のことです。システム{障害|しょうがい}は、データベース{管理|かんり}システムを{再起動|さいきどう}することでデータベースを{回復|かいふく}できます。",
      "Là sự cố khiến hệ thống và DBMS ngừng hoạt động (như treo OS, mất điện), nhưng đĩa cứng vẫn nguyên vẹn. Có thể khôi phục khi khởi động lại DBMS.",
    )}
    `,
        ),

        // ---- PAGE 193 (ODD) ----
        buildPage(
          193,
          "odd",
          renderSanko([
            {
              title: "ログファイルの{更新|こうしん}",
              titleVi: "Cập nhật tệp Log",
              jp: "データベースに{対|たい}する{更新処理時|こうしんしょりじ}にログファイルに{書|か}き{込|こ}まれる{更新前情報|こうしんまえじょうほう}と{更新後情報|こうしんごじょうほう}は、{実際|じっさい}にはメモリ{上|じょう}のログバッファに{対|たい}して{書|か}き{込|こ}まれる。ログバッファ{上|じょう}の{更新情報|こうしんじょうほう}は、コミットまたはロールバックのタイミングでログファイルに{反映|はんえい}される。",
              vi: "Thông tin trước/sau cập nhật thực tế được ghi vào vùng đệm Log Buffer trên RAM trước, sau đó mới ghi xuống tệp Log khi Commit hoặc Rollback.",
            },
            {
              title: "ログバッファ",
              titleVi: "Bộ đệm nhật ký (Log Buffer)",
              jp: "データベース{管理|かんり}システムが{管理|かんり}し、ログファイル(ハードディスク{上|じょう}やSSD{上|じょう})への{更新処理|こうしんしょり}を{高速化|こうそくか}するために、{更新|こうしん}データを{一時的|いちじてき}に{保存|ほぞん}しておくメモリ{上|じょう}の{領域|りょういき}のこと。",
              vi: "Vùng nhớ trên RAM lưu tạm dữ liệu log để tăng tốc ghi xuống tệp Log trên HDD/SSD.",
            },
          ]),
          `
    <div class="h5-paren">● ハードウェア${parseRuby("{障害|しょうがい}")} <span class="vi-text" style="display:inline;border:none;">(Sự cố phần cứng)</span></div>
    ${renderBilingual(
      "「ハードウェア{障害|しょうがい}」とは、データベースに{割|わ}り{当|あ}てている{記憶媒体|きおくばいたい}が{破壊|はかい}された{場合|ばあい}のように、ハードウェアが{故障|こしょう}したことが{原因|げんいん}で{発生|はっせい}し、データベース{管理|かんり}システムが{停止|ていし}してしまう{障害|しょうがい}のことです。ハードウェア{障害|しょうがい}は、データベース{管理|かんり}システムを{再起動|さいきどう}しても{回復|かいふく}できず、{破損|はそん}したハードウェアを{交換|こうかん}したあとに、バックアップ{済|ずみ}のデータを{利用|りよう}してデータベースを{回復|かいふく}します。",
      "Là sự cố hỏng hóc thiết bị lưu trữ khiến DBMS ngừng chạy và không thể tự phục hồi bằng cách khởi động lại. Phải thay phần cứng hỏng rồi dùng dữ liệu đã sao lưu (Backup) để khôi phục.",
    )}

    <div class="h5-paren">(2) ログファイル <span class="vi-text" style="display:inline;border:none;">(Tệp nhật ký - Log File)</span></div>
    ${renderBilingual(
      "「ログファイル」とは、{障害発生時|しょうがいはっせいじ}にデータを{復旧|ふっきゅう}させるために、データベースの{更新時|こうしんじ}に{書|か}き{込|こ}まれるデータ{更新履歴|こうしんりれき}を{持|も}つファイルのことです。データベースに{対|たい}して{更新処理|こうしんしょり}を{実行|じっこう}すると、データベース{管理|かんり}システムはログファイルに、{更新情報|こうしんじょうほう}を{自動的|じどうてき}に{書|か}き{込|こ}みます。ログファイルには、{更新処理|こうしんしょり}される{前|まえ}の{情報|じょうほう}である「{更新前情報|こうしんまえじょうほう}」と、{更新処理|こうしんしょり}された{後|あと}の{情報|じょうほう}である「{更新後情報|こうしんごじょうほう}」の2つが{同時|どうじ}に{書|か}き{込|こ}まれます。{更新前情報|こうしんまえじょうほう}は「{更新前|こうしんまえ}イメージ」、{更新後情報|こうしんごじょうほう}は「{更新後|こうしんご}イメージ」ともいいます。",
      "“Tệp Log” lưu lịch sử cập nhật dữ liệu để phục hồi khi có sự cố. Mỗi khi cập nhật, DBMS tự động ghi đồng thời 2 thông tin: “Thông tin trước cập nhật (更新前情報 / Before Image)” và “Thông tin sau cập nhật (更新後情報 / After Image)”.",
    )}
    ${renderBilingual(
      "また、ログファイルは「ジャーナルファイル」ともいい、ログファイルの{更新前情報|こうしんまえじょうほう}のことを「{更新前|こうしんまえ}ジャーナル」、ログファイルの{更新後情報|こうしんごじょうほう}のことを「{更新後|こうしんご}ジャーナル」といいます。",
      "Tệp Log còn gọi là Tệp Journal (ジャーナルファイル), với Nhật ký trước cập nhật (更新前ジャーナル) và Nhật ký sau cập nhật (更新後ジャーナル).",
    )}

    <div class="h5-paren">(3) ハードウェア${parseRuby("{障害|しょうがい}に{備|そな}えたバックアップ")} <span class="vi-text" style="display:inline;border:none;">(Sao lưu phòng ngừa sự cố phần cứng)</span></div>
    ${renderBilingual(
      "ハードウェア{障害|しょうがい}に{備|そな}えて、{定期的|ていきてき}にデータベースとログファイルをバックアップしておきます。2つをバックアップしておくことで、ハードウェア{障害|しょうがい}が{発生|はっせい}した{場合|ばあい}でも、バックアップした{時点|じてん}までデータベースを{回復|かいふく}させることができます。データベースのバックアップは、データベースの{全体|ぜんたい}をバックアップします。{毎週末|まいしゅうまつ}に{実施|じっし}するなど{運用|うんよう}スケジュールを{決|き}め、{定期的|ていきてき}に{行|おこな}うようにします。",
      "Để đề phòng hỏng phần cứng, cần sao lưu định kỳ cả CSDL (toàn bộ, theo lịch cố định như cuối tuần) và tệp Log để có thể khôi phục lại tới thời điểm sao lưu.",
    )}
    `,
        ),

        // ---- PAGE 194 (EVEN) ----
        buildPage(
          194,
          "even",
          renderSanko([
            {
              title: "データベースバッファ",
              titleVi: "Bộ đệm CSDL (Database Buffer)",
              jp: "データベース{管理|かんり}システムが{管理|かんり}し、データベース(ハードディスク{上|じょう}やSSD{上|じょう})への{更新処理|こうしんしょり}を{高速化|こうそくか}するために、{更新|こうしん}データを{一時的|いちじてき}に{保存|ほぞん}しておくメモリ{上|じょう}の{領域|りょういき}のこと。",
              vi: "Vùng nhớ trên RAM dùng lưu tạm dữ liệu cập nhật để tăng tốc độ trước khi ghi xuống CSDL trên HDD/SSD.",
            },
          ]),
          `
    ${renderBilingual(
      "ログファイルのバックアップは、データベース{管理|かんり}システムが{自動的|じどうてき}に{行|おこな}います。ログファイルは、{容量|ようりょう}と{個数|こすう}を{決|き}めて、{複数|ふくすう}のログファイルを{循環|じゅんかん}させて{運用|うんよう}します。あるログファイルの{容量|ようりょう}が{満杯|まんぱい}になると、{別|べつ}のログファイルに{運用|うんよう}が{切|き}り{替|わ}わります。",
      "Việc sao lưu tệp Log do DBMS tự động thực hiện. Các tệp Log được vận hành xoay vòng theo dung lượng và số lượng cố định; khi một tệp đầy sẽ chuyển sang tệp khác và sao lưu.",
    )}

    <div class="h5-paren">(4) チェックポイント <span class="vi-text" style="display:inline;border:none;">(Điểm kiểm tra - Checkpoint)</span></div>
    ${renderBilingual(
      "「チェックポイント」とは、メモリ{上|じょう}の「データベースバッファ」に{存在|そんざい}する{更新|こうしん}データを、ハードディスク{上|じょう}やSSD{上|じょう}のデータベースに{反映|はんえい}するタイミングのことで、データベース{管理|かんり}システムがチェックポイントを{発生|はっせい}させます。",
      "“Checkpoint” là thời điểm đồng bộ/ghi toàn bộ dữ liệu cập nhật đang nằm trên vùng đệm RAM (Database Buffer) xuống CSDL thực tế trên đĩa cứng/SSD.",
    )}
    ${renderBilingual(
      "データベースの{更新|こうしん}は、データベースそのものに{対|たい}して{更新|こうしん}を{行|おこな}うのではなく、いったんメモリ{上|じょう}にあるデータベースバッファに{対|たい}して{更新|こうしん}が{行|おこな}われます。これは{処理速度|しょりそくど}を{向上|こうじょう}させるために、データベース{管理|かんり}システムが{持|も}っている{仕組|しく}みです。データベースバッファ{上|じょう}の{更新|こうしん}データは、チェックポイントの{発生|はっせい}によって、データベースに{反映|はんえい}されます。{一般|いっぱん}にチェックポイントは、データベース{管理|かんり}システムで{決|き}められた{間隔|かんかく}や{設定|せってい}する{間隔|かんかく}で、{強制的|きょうせいてき}に{発生|はっせい}させます。",
      "Để tăng tốc độ, việc cập nhật ban đầu diễn ra trên Database Buffer (RAM). Khi Checkpoint phát sinh theo chu kỳ định sẵn, dữ liệu từ Buffer mới được ghi xuống đĩa.",
    )}
    <div class="diagram-card" style="font-size:0.82rem;text-align:left;">
      <div class="diagram-title">${parseRuby("チェックポイントの{仕組|しく}み")} / Cơ chế Checkpoint (p.194)</div>
      ① Giao dịch cập nhật (50→35) &amp; Commit → Giá trị <strong>35個</strong> nằm trên <strong>データベースバッファ (RAM)</strong>.<br>
      ② Khi xảy ra <strong>チェックポイント発生 (Checkpoint)</strong> → Dữ liệu <strong>35個</strong> mới được ghi xuống <strong>データベース (HDD/SSD)</strong>!
    </div>
    `,
        ),
      ]);
;
// ============== 3-3 DATABASE - PART 4 (pp. 195-200: 3-3-4 part B) ==============
      window.registerChapterModule("content-3-3", [
        // ---- PAGE 195 (ODD) ----
        buildPage(
          195,
          "odd",
          `<div class="sanko-box"><div class="sanko-tag">Ghi nhớ</div><p style="font-size:0.84rem;"><strong>ロールバック (Rollback)</strong> = Backward Recovery (Phục hồi lùi): dùng <em>更新前情報</em> (dữ liệu trước cập nhật) để hoàn nguyên giao dịch bị lỗi về trước khi bắt đầu.</p></div>`,
          `
    <div class="h5-paren">(5) リカバリ${parseRuby("{処理|しょり}を{実現|じつげん}する{仕組|しく}み")} <span class="vi-text" style="display:inline;border:none;">(Cơ chế thực hiện xử lý khôi phục)</span></div>
    ${renderBilingual(
      "「リカバリ{処理|しょり}」とは、システム{障害|しょうがい}またはハードウェア{障害|しょうがい}が{発生|はっせい}したときに、データベースを{回復|かいふく}する{処理|しょり}のことです。リカバリ{処理|しょり}を{行|おこな}う{仕組|しく}みには、「ロールバック」と「ロールフォワード」があります。",
      "“Xử lý khôi phục (Recovery)” là quá trình phục hồi CSDL khi xảy ra sự cố hệ thống hoặc sự cố phần cứng. Có 2 cơ chế là “Rollback” và “Rollforward”.",
    )}

    <div class="h5-paren">● ロールバック <span class="vi-text" style="display:inline;border:none;">(Rollback / Backward Recovery)</span></div>
    ${renderBilingual(
      "「ロールバック」とは、ハードディスク{上|じょう}やSSD{上|じょう}のログファイルの{更新前情報|こうしんまえじょうほう}、またはバックアップ{済|ずみ}のログファイルの{更新前情報|こうしんまえじょうほう}を{利用|りよう}して、トランザクションの{開始直前|かいしちょくぜん}の{状態|じょうたい}までデータベースを{回復|かいふく}することです。「バックワードリカバリ」ともいいます。ロールバックは、{障害|しょうがい}が{発生|はっせい}したときに、データベース{管理|かんり}システムが{自動的|じどうてき}に{実行|じっこう}します。{次|つぎ}の{例|れい}では、トランザクション{障害|しょうがい}が{発生|はっせい}したときに、ロールバックを{実行|じっこう}しています。",
      "“Rollback” (còn gọi là Backward Recovery) dùng thông tin trước cập nhật (更新前情報) trong tệp Log để đưa CSDL lùi về trạng thái ngay trước khi bắt đầu giao dịch. DBMS tự động chạy khi xảy ra lỗi giao dịch.",
    )}

    <div class="diagram-card">
      <div class="diagram-title">${parseRuby("ロールバックの{流|なが}れ")} / Sơ đồ Rollback khi lỗi giao dịch (p.195)</div>
      <svg viewBox="0 0 580 140" style="max-width:100%;height:auto;">
        <line x1="20" y1="42" x2="540" y2="42" stroke="#dc2626" stroke-width="3"/>
        <polygon points="540,36 556,42 540,48" fill="#dc2626"/>
        <text x="480" y="30" font-size="10" font-weight="bold">時間の経過 →</text>
        <line x1="320" y1="15" x2="320" y2="128" stroke="#94a3b8" stroke-dasharray="4"/>
        <text x="320" y="12" text-anchor="middle" font-size="10" font-weight="bold">障害発生時点</text>
        <rect x="270" y="25" width="100" height="32" rx="4" fill="#fee2e2" stroke="#dc2626"/>
        <text x="320" y="45" text-anchor="middle" font-size="11" font-weight="bold">ログファイル</text>

        <rect x="190" y="68" width="130" height="22" fill="#fff" stroke="#64748b"/>
        <text x="255" y="83" text-anchor="middle" font-size="10">トランザクション (処理途中)</text>
        <text x="110" y="83" text-anchor="middle" font-size="10" fill="#2563eb" font-weight="bold">①開始 →</text>
        <text x="430" y="83" text-anchor="middle" font-size="10" fill="#dc2626" font-weight="bold">②障害発生 (Chưa Commit)</text>

        <path d="M320 105 H195" stroke="#dc2626" stroke-width="2"/>
        <polygon points="198,100 188,105 198,110" fill="#dc2626"/>
        <text x="255" y="122" text-anchor="middle" font-size="10" font-weight="bold" fill="#dc2626">③ ロールバック (Dùng 更新前情報 → ④ Về trước khi bắt đầu)</text>
      </svg>
    </div>
    `,
        ),

        // ---- PAGE 196 (EVEN) ----
        buildPage(
          196,
          "even",
          `<div class="sanko-box"><div class="sanko-tag">Ghi nhớ</div><p style="font-size:0.84rem;"><strong>ロールフォワード (Rollforward)</strong> = Forward Recovery (Phục hồi tiến): dùng <em>更新後情報</em> (dữ liệu sau cập nhật) để chạy lại các giao dịch đã Commit.</p></div>`,
          `
    <div class="h5-paren">● ロールフォワード <span class="vi-text" style="display:inline;border:none;">(Rollforward / Forward Recovery)</span></div>
    ${renderBilingual(
      "「ロールフォワード」とは、ハードディスク{上|じょう}やSSD{上|じょう}のログファイルの{更新後情報|こうしんごじょうほう}、またはバックアップ{済|ずみ}のログファイルの{更新後情報|こうしんごじょうほう}を{利用|りよう}して、トランザクションのコミット{時点|じてん}の{状態|じょうたい}までデータベースを{回復|かいふく}することです。「フォワードリカバリ」ともいいます。ロールフォワードでは、ログファイルの{内容|ないよう}を{読|よ}んで、すでにコミットしたトランザクションを{再処理|さいしょり}していきます。ロールフォワードは、{障害|しょうがい}が{発生|はっせい}したときに、データベース{管理|かんり}システムが{自動的|じどうてき}に{実行|じっこう}します。{次|つぎ}の{例|れい}では、システム{障害|しょうがい}が{発生|はっせい}したときに、ロールフォワードを{実行|じっこう}しています。",
      "“Rollforward” (còn gọi là Forward Recovery) dùng thông tin sau cập nhật (更新後情報) trong tệp Log để thực thi lại các giao dịch đã Commit nhằm khôi phục CSDL tới thời điểm Commit. DBMS tự động thực hiện khi khôi phục sự cố hệ thống.",
    )}

    <div class="diagram-card">
      <div class="diagram-title">${parseRuby("ロールフォワードの{流|なが}れ")} / Sơ đồ Rollforward (p.196)</div>
      <svg viewBox="0 0 580 140" style="max-width:100%;height:auto;">
        <line x1="20" y1="42" x2="540" y2="42" stroke="#dc2626" stroke-width="3"/>
        <polygon points="540,36 556,42 540,48" fill="#dc2626"/>
        <line x1="360" y1="15" x2="360" y2="128" stroke="#94a3b8" stroke-dasharray="4"/>
        <text x="360" y="12" text-anchor="middle" font-size="10" font-weight="bold">障害発生時点</text>
        <rect x="310" y="25" width="100" height="32" rx="4" fill="#fee2e2" stroke="#dc2626"/>
        <text x="360" y="45" text-anchor="middle" font-size="11" font-weight="bold">ログファイル</text>

        <rect x="170" y="68" width="120" height="22" fill="#fff" stroke="#64748b"/>
        <text x="230" y="83" text-anchor="middle" font-size="10">トランザクション (Đã Commit)</text>
        <text x="105" y="83" text-anchor="middle" font-size="10" fill="#16a34a" font-weight="bold">①開始 → ②コミット</text>
        <text x="455" y="83" text-anchor="middle" font-size="10" fill="#dc2626" font-weight="bold">③システム障害発生</text>

        <path d="M170 105 H285" stroke="#16a34a" stroke-width="2"/>
        <polygon points="282,100 292,105 282,110" fill="#16a34a"/>
        <text x="280" y="124" text-anchor="middle" font-size="10" font-weight="bold" fill="#16a34a">④ ロールフォワード (Dùng 更新後情報 chạy lại → ⑤ Khôi phục đến điểm Commit)</text>
      </svg>
    </div>
    `,
        ),

        // ---- PAGE 197 (ODD) ----
        buildPage(
          197,
          "odd",
          `<div class="sanko-box"><div class="sanko-tag">Bảng đối chiếu nhanh (p.197)</div><p style="font-size:0.82rem;">Trong <strong>Warm Start</strong> (lỗi hệ thống):<br>🔹 <strong>A</strong> (xong trước Checkpoint): Không làm gì.<br>🔹 <strong>B</strong> (bắt đầu trước CP, Commit sau CP): <em>Rollforward</em> từ CP trở đi.<br>🔹 <strong>C</strong> (bắt đầu &amp; Commit sau CP): <em>Rollforward</em>.<br>🔹 <strong>D</strong> (chưa Commit khi lỗi): <em>Rollback</em>.</p></div>`,
          `
    <div class="h5-paren">(6) リカバリ${parseRuby("{処理|しょり}による{回復方式|かいふくほうしき}")} <span class="vi-text" style="display:inline;border:none;">(Các phương thức phục hồi)</span></div>
    ${renderBilingual(
      "リカバリ{処理|しょり}では、ロールバックとロールフォワードによって、トランザクションを{再処理|さいしょり}したり、{元|もと}に{戻|もど}したりしてデータベースを{回復|かいふく}します。リカバリ{処理|しょり}によってデータベースを{回復|かいふく}する{方式|ほうしき}には、「ウォームスタート{方式|ほうしき}」と「コールドスタート{方式|ほうしき}」があります。",
      "Bằng việc kết hợp Rollback và Rollforward để xử lý lại hoặc hoàn nguyên giao dịch, có 2 phương thức phục hồi CSDL: “Warm Start” và “Cold Start”.",
    )}

    <div class="h5-paren">● ウォームスタート${parseRuby("{方式|ほうしき}")} <span class="vi-text" style="display:inline;border:none;">(Phương thức Khởi động ấm - Warm Start)</span></div>
    ${renderBilingual(
      "「ウォームスタート{方式|ほうしき}」とは、{最新|さいしん}のチェックポイントまでデータベースの{状態|じょうたい}を{戻|もど}し、ハードディスク{上|じょう}やSSD{上|じょう}のログファイルを{利用|りよう}してデータベースを{回復|かいふく}する{方式|ほうしき}のことです。ウォームスタート{方式|ほうしき}では、システム{障害|しょうがい}が{発生|はっせい}してシステムを{再起動|さいきどう}したあと、チェックポイント{発生時点|はっせいじてん}までデータベースの{状態|じょうたい}を{戻|もど}します。その{後|ご}、ハードディスク{上|じょう}やSSD{上|じょう}のログファイルを{利用|りよう}して、ロールバックや、ロールフォワードによるトランザクションの{再処理|さいしょり}によってデータベースを{回復|かいふく}します。",
      "“Phương thức Warm Start” đưa trạng thái CSDL về mốc Checkpoint gần nhất, sau đó dùng tệp Log trên HDD/SSD để chạy Rollback (cho giao dịch chưa Commit) và Rollforward (cho giao dịch đã Commit sau Checkpoint). Áp dụng khi xảy ra sự cố hệ thống.",
    )}

    <div class="diagram-card">
      <div class="diagram-title">${parseRuby("ウォームスタート{方式|ほうしき}の{回復範囲|かいふくはんい}")} / Cơ chế Warm Start (p.197)</div>
      <svg viewBox="0 0 580 185" style="max-width:100%;height:auto;">
        <line x1="20" y1="35" x2="550" y2="35" stroke="#dc2626" stroke-width="2.5"/>
        <line x1="210" y1="12" x2="210" y2="175" stroke="#3b82f6" stroke-dasharray="4"/>
        <line x1="430" y1="12" x2="430" y2="175" stroke="#dc2626" stroke-dasharray="4"/>
        <rect x="155" y="22" width="110" height="24" rx="4" fill="#dbeafe" stroke="#2563eb"/><text x="210" y="38" text-anchor="middle" font-size="10" font-weight="bold">② チェックポイント発生</text>
        <rect x="380" y="22" width="100" height="24" rx="4" fill="#fee2e2" stroke="#dc2626"/><text x="430" y="38" text-anchor="middle" font-size="10" font-weight="bold">① システム障害発生</text>

        <rect x="60" y="60" width="110" height="20" fill="#e5e7eb" stroke="#64748b"/><text x="115" y="74" text-anchor="middle" font-size="10">Tx A (Commit trước CP)</text>
        <text x="315" y="74" font-size="10" fill="#475569">③ Không làm gì (đã ghi đĩa)</text>

        <rect x="140" y="90" width="145" height="20" fill="#dcfce7" stroke="#16a34a"/><text x="212" y="104" text-anchor="middle" font-size="10">Tx B (Commit sau CP)</text>
        <text x="390" y="104" font-size="10" fill="#16a34a" font-weight="bold">④ Rollforward từ CP</text>

        <rect x="245" y="120" width="135" height="20" fill="#dcfce7" stroke="#16a34a"/><text x="312" y="134" text-anchor="middle" font-size="10">Tx C (Commit sau CP)</text>
        <text x="460" y="134" font-size="10" fill="#16a34a" font-weight="bold">⑤ Rollforward</text>

        <rect x="190" y="150" width="240" height="20" fill="#fee2e2" stroke="#dc2626"/><text x="310" y="164" text-anchor="middle" font-size="10">Tx D (Đang chạy lúc lỗi - Chưa Commit)</text>
        <text x="505" y="164" font-size="10" fill="#dc2626" font-weight="bold">⑥ Rollback</text>
      </svg>
    </div>
    `,
        ),

        // ---- PAGE 198 (EVEN) ----
        buildPage(
          198,
          "even",
          renderSanko([
            {
              title: "インデックスの{更新|こうしん}",
              titleVi: "Cập nhật chỉ mục (Index)",
              jp: "データの{更新処理|こうしんしょり}({追加|ついか}、{更新|こうしん}、{削除|さくじょ})を{実行|じっこう}すると、インデックスも{更新|こうしん}されるため、むやみにインデックスを{作成|さくせい}すると、{処理速度|しょりそくど}が{遅|おそ}くなる。",
              vi: "Khi thêm, sửa, xóa dữ liệu thì Index cũng phải cập nhật theo. Tạo Index bừa bãi sẽ làm chậm tốc độ ghi dữ liệu.",
            },
          ]),
          `
    <div class="h5-paren">● コールドスタート${parseRuby("{方式|ほうしき}")} <span class="vi-text" style="display:inline;border:none;">(Phương thức Khởi động lạnh - Cold Start)</span></div>
    ${renderBilingual(
      "「コールドスタート{方式|ほうしき}」とは、データベースを{初期状態|しょきじょうたい}に{戻|もど}し、バックアップ{取得済|しゅとくずみ}のデータベースとログファイルを{利用|りよう}してデータベースを{回復|かいふく}する{方式|ほうしき}のことです。コールドスタート{方式|ほうしき}では、ハードウェア{障害|しょうがい}が{発生|はっせい}し、ハードウェアを{交換|こうかん}してデータベースの{利用環境|りようかんきょう}の{準備|じゅんび}を{行|おこな}ったあと、データベースを{初期状態|しょきじょうたい}に{戻|もど}します。その{後|ご}、バックアップ{取得済|しゅとくずみ}のデータベースとログファイルを{利用|りよう}して、ロールフォワードによるトランザクションの{再処理|さいしょり}によってデータベースを{回復|かいふく}します。",
      "“Phương thức Cold Start” áp dụng khi hỏng phần cứng (HDD/SSD hỏng không truy cập được DB & Log trên đĩa): thay phần cứng mới, đưa DB về trạng thái ban đầu, nạp lại bản Backup DB gần nhất rồi dùng bản Backup Log để Rollforward lại các giao dịch đã Commit.",
    )}
    <div class="diagram-card" style="font-size:0.82rem;text-align:left;">
      <div class="diagram-title">${parseRuby("コールドスタート{方式|ほうしき}の{流|なが}れ")} / Quy trình Cold Start (p.198)</div>
      ① Hỏng phần cứng (không đọc được đĩa) → ② Khôi phục DB từ bản <strong>Backup DB</strong> → ③ Bắt đầu khôi phục bằng bản <strong>Backup Log</strong> → ④ <strong>Rollforward</strong> cho giao dịch A (đã Commit) đến thời điểm Log backup → ⑤ Giao dịch B chưa Commit nên bỏ qua → ⑥ Khôi phục xong tại mốc đó.
    </div>

    <div class="h4-num"><span class="circle-num">4</span><span>データベースの${parseRuby("{性能向上|せいのうこうじょう}")} <span class="vi-text" style="border:none;font-weight:600;">(Nâng cao hiệu năng cơ sở dữ liệu)</span></span></div>
    ${renderBilingual(
      "データベースの{性能|せいのう}(アクセス{効率|こうりつ})を{向上|こうじょう}させるためには、「インデックスの{活用|かつよう}」、「アクセスの{分散|ぶんさん}」、「データベースの{再編成|さいへんせい}」、「ストアドプロシージャの{利用|りよう}」などがあります。",
      "Để nâng cao hiệu năng truy cập CSDL, có các giải pháp: Tận dụng Index, Phân tán truy cập, Tái cấu trúc CSDL và Sử dụng Stored Procedure.",
    )}

    <div class="h5-paren">(1) インデックスの${parseRuby("{活用|かつよう}")} <span class="vi-text" style="display:inline;border:none;">(Tận dụng chỉ mục - Index)</span></div>
    ${renderBilingual(
      "「インデックス」とは、データの{検索|けんさく}を{高速化|こうそくか}するために{作成|さくせい}する{索引|さくいん}のことです。インデックスは、{検索|けんさく}の{条件|じょうけん}で{指定|してい}する{表|ひょう}の{項目|こうもく}に{対|たい}して{作成|さくせい}します。",
      "“Index (Chỉ mục)” là bảng mục lục tạo ra để tăng tốc tìm kiếm dữ liệu, được tạo trên cột thường dùng trong điều kiện tìm kiếm.",
    )}
    `,
        ),

        // ---- PAGE 199 (ODD) ----
        buildPage(
          199,
          "odd",
          renderSanko([
            {
              title: "{複合|ふくごう}インデックス",
              titleVi: "Chỉ mục tổ hợp (Composite Index)",
              jp: "{複数|ふくすう}の{項目|こうもく}の{値|あたい}を{条件|じょうけん}に{検索|けんさく}するようなデータ{操作|そうさ}を{実行|じっこう}する{場合|ばあい}は、{各項目|かくこうもく}に{対|たい}してではなく、{複数|ふくすう}の{項目|こうもく}に{対|たい}してひとつのインデックスを{設定|せってい}した{方|ほう}が{処理効率|しょりこうりつ}がよくなる{場合|ばあい}がある。{複数|ふくすう}の{項目|こうもく}に{対|たい}して{作成|さくせい}するインデックスのことを「{複合|ふくごう}インデックス」という。「マルチカラムインデックス」ともいう。",
              vi: "Tạo một Index chung cho nhiều cột khi hay truy vấn đồng thời nhiều cột làm điều kiện lọc (Multi-column Index).",
            },
            {
              title: "B⁺{木|ぎ}インデックスとハッシュインデックス",
              titleVi: "B+ Tree Index & Hash Index",
              jp: "インデックスの{種類|しゅるい}には、「B⁺{木|ぎ}インデックス」や「ハッシュインデックス」などがある。<br>●<strong>B⁺{木|ぎ}インデックス</strong>: {左側|ひだりがわ}に{小|ちい}さいキー{値|ち}、{右側|みぎがわ}に{大|おお}きいキー{値|ち}を{振|ふ}り{分|わ}けて、{木構造|きこうぞう}としてレコードの{格納位置|かくのういち}を{管理|かんり}するインデックスのこと。キー{値|ち}が{昇順|しょうじゅん}に{管理|かんり}されているため、{完全|かんぜん}に{一致|いっち}するキー{値|ち}の{検索|けんさく}だけでなく、{比較演算子|ひかくえんざんし}やワイルドカードを{使|つか}って{部分的|ぶぶんてき}に{一致|いっち}するキー{値|ち}の{検索|けんさく}にも{適|てき}している。「B-treeインデックス」ともいう。<br>●<strong>ハッシュインデックス</strong>: ハッシュ{関数|かんすう}を{使|つか}ってキー{値|ち}に{対|たい}するレコードの{格納位置|かくのういち}を{管理|かんり}するインデックスのこと。{完全|かんぜん}に{一致|いっち}するキー{値|ち}の{検索|けんさく}に{適|てき}している。",
              vi: "B+ Tree Index lưu cấu trúc cây tăng dần nên hợp cả tìm chính xác, so sánh khoảng (<, >) và wildcard; Hash Index dùng hàm băm nên chỉ thích hợp tìm kiếm khớp chính xác (=).",
            },
            {
              title: "オプティマイザ",
              titleVi: "Bộ tối ưu hóa truy vấn (Optimizer)",
              jp: "データを{検索|けんさく}する{際|さい}に、データベース{管理|かんり}システムが{効率|こうりつ}がよいと{判断|はんだん}するアクセス{経路|けいろ}を{選択|せんたく}する{機能|きのう}のこと。オプティマイザによって、インデックスの{使用|しよう}の{有無|うむ}や、どのインデックスを{使用|しよう}して{検索|けんさく}すべきかなど、{最適|さいてき}なアクセス{経路|けいろ}を{選択|せんたく}したデータ{検索|けんさく}ができるようになる。",
              vi: "Chức năng của DBMS giúp chọn đường truy cập tối ưu nhất (có dùng Index hay không, dùng Index nào) khi tìm kiếm dữ liệu.",
            },
          ]),
          `
    ${renderBilingual(
      "ただし、インデックスは{一意性|いちいせい}の{高|たか}い{項目|こうもく}({学生番号|がくせいばんごう}など)に{対|たい}して{作成|さくせい}すると{検索|けんさく}が{速|はや}くなりますが、{一意性|いちいせい}の{低|ひく}い{項目|こうもく}({性別|せいべつ}など)に{対|たい}して{作成|さくせい}すると{検索|けんさく}が{遅|おそ}くなります。また、{件数|けんすう}の{少|すく}ない{表|ひょう}に{作成|さくせい}しても{検索|けんさく}が{速|はや}くなりません。これはインデックスの{特性上|とくせいじょう}、{検索|けんさく}ですべてのレコードのうち、よりレコードの{数|かず}を{特定|とくてい}できる{方|ほう}が{活用|かつよう}する{効果|こうか}がでるためです。",
      "Tuy nhiên, tạo Index trên cột có tính duy nhất cao (như mã sinh viên) giúp tìm nhanh; ngược lại tạo trên cột ít phân biệt (như giới tính) hoặc bảng quá ít dòng thì tìm kiếm lại chậm đi.",
    )}
    <div class="diagram-card" style="font-size:0.82rem;text-align:left;">
      <div class="diagram-title">${parseRuby("インデックスの{有無|うむ}による{動作|どうさ}の{違|ちが}い")} / So sánh có &amp; không có Index (p.199)</div>
      <div><strong>Truy vấn:</strong> <code>SELECT 商品番号,商品名,単価 FROM 商品 WHERE 商品名="ラジオ"</code></div>
      <div style="margin-top:6px;padding:8px;background:#dcfce7;border-radius:6px;">
        <strong>✔ Khi DÙNG Index (インデックスを活用する場合):</strong><br>
        ① Thực thi lệnh → ② Đọc bảng chỉ mục <code>I_商品名</code> → ③ Tìm vị trí lưu của "ラジオ" trong Index → ④ Nhảy thẳng tới dòng "S05 | ラジオ | 3,000" trong bảng <code>商品</code>. (Rất nhanh!)
      </div>
      <div style="margin-top:6px;padding:8px;background:#fee2e2;border-radius:6px;">
        <strong>✖ Khi KHÔNG DÙNG Index (インデックスを活用しない場合):</strong><br>
        ① Thực thi lệnh → ② Quét tuần tự từ đầu tới cuối toàn bộ bảng <code>商品</code> (Full Table Scan), đọc từng dòng và loại bỏ các dòng không khớp → ③ Lấy dòng "ラジオ".
      </div>
    </div>

    <div class="h5-paren">(2) アクセスの${parseRuby("{分散|ぶんさん}")} <span class="vi-text" style="display:inline;border:none;">(Phân tán truy cập)</span></div>
    ${renderBilingual(
      "ひとつのデータに{対|たい}してアクセスが{集中|しゅうちゅう}すると、データベースの{性能|せいのう}が{悪|わる}くなります。アクセスが{集中|しゅうちゅう}するようなデータは、できるだけ{競合|きょうごう}しないようにするためにストレージ(ハードディスクやSSD)を{分散|ぶんさん}し、{性能|せいのう}が{向上|こうじょう}するようにします。{例|たと}えば、マスタ{表|ひょう}と{受注表|じゅちゅうひょう}に{対|たい}して{互|たが}いにアクセスが{集中|しゅうちゅう}する{場合|ばあい}は、{各表|かくひょう}を{別々|べつべつ}のストレージ(ハードディスクやSSD)に{配置|はいち}するようにします。また、{書込|かきこ}み{処理|しょり}が{頻繁|ひんぱん}に{発生|はっせい}するログファイルは、{表|ひょう}などの{実|じつ}データとは{別|べつ}の{専用|せんよう}のストレージ(ハードディスクやSSD)を{割|わ}り{当|あ}てるようにします。",
      "Nếu truy cập dồn vào một nơi, hiệu năng sẽ giảm. Ta phân tán dữ liệu hay xung đột (như bảng Master và bảng Đơn hàng) và tách riêng tệp Log ghi liên tục sang các ổ đĩa HDD/SSD vật lý khác nhau.",
    )}
    `,
        ),

        // ---- PAGE 200 (EVEN) ----
        buildPage(
          200,
          "even",
          renderSanko([
            {
              title: "CSVファイル",
              titleVi: "Tệp CSV",
              jp: "データを「,(カンマ)」で{区切|くぎ}って{並|なら}べたテキスト{形式|けいしき}のファイルのこと。{異|こと}なる{種類|しゅるい}のソフトウェア{間|かん}でデータ{交換|こうかん}するときに、よく{利用|りよう}されている。CSVは、「Comma Separated Values」の{略|りゃく}。",
              vi: "Tệp văn bản phân tách các giá trị bằng dấu phẩy (,), hay dùng để trao đổi dữ liệu giữa các phần mềm khác nhau.",
            },
          ]),
          `
    ${renderBilingual(
      "なお、アクセスの{分散|ぶんさん}は、データベースの{物理設計|ぶつりせっけい}の{段階|だんかい}で{考慮|こうりょ}するようにします。{運用後|うんようご}に{性能|せいのう}が{悪|わる}くなった{場合|ばあい}は、アクセスの{集中|しゅうちゅう}が{発生|はっせい}していないかどうかを{調査|ちょうさ}して、{該当|がいとう}する{場合|ばあい}にはストレージ(ハードディスクやSSD)の{追加|ついか}と{再配置|さいはいち}を{検討|けんとう}します。",
      "Phân tán truy cập được cân nhắc từ giai đoạn thiết kế vật lý; sau khi vận hành nếu chậm lại cần kiểm tra nghẽn truy cập để bổ sung và bố trí lại ổ lưu trữ.",
    )}

    <div class="h5-paren">(3) データベースの${parseRuby("{再編成|さいへんせい}")} <span class="vi-text" style="display:inline;border:none;">(Tái cấu trúc CSDL)</span></div>
    ${renderBilingual(
      "データベースの{運用後|うんようご}、{追加|ついか}したデータに{対|たい}して、{削除|さくじょ}や{更新|こうしん}を{繰|く}り{返|かえ}すと、データベースの{格納領域内|かくのうりょういきない}で{空|あ}き{領域|りょういき}が{不連続|ふれんぞく}に{発生|はっせい}します。これによって、{格納領域内|かくのうりょういきない}でデータが{不連続|ふれんぞく}に{並|なら}ぶことになり、{格納効率|かくのうこうりつ}が{悪|わる}くなります。{結果的|けっかてき}にデータベースへのアクセス{効率|こうりつ}が{悪|わる}くなります。",
      "Sau khi vận hành, việc thêm/xóa/cập nhật liên tục làm xuất hiện các khoảng trống rời rạc (phân mảnh), khiến hiệu suất lưu trữ và truy cập giảm xuống.",
    )}
    ${renderBilingual(
      "これを{解消|かいしょう}するためには、データベースの{再編成|さいへんせい}が{必要|ひつよう}になります。データベースの{再編成|さいへんせい}では、{空|あ}き{領域|りょういき}や{不連続|ふれんぞく}に{並|なら}ぶデータを{順番|じゅんばん}どおりに{並|なら}べ{替|か}えたりして、{格納効率|かくのうこうりつ}を{上|あ}げることができます。{定期的|ていきてき}にデータベースの{格納状況|かくのうじょうきょう}を{調査|ちょうさ}して、メンテナンスを{行|おこな}うようにします。データベースの{再編成|さいへんせい}は、データベース{管理|かんり}システムの{再編成|さいへんせい}の{機能|きのう}を{利用|りよう}します。{一般的|いっぱんてき}な{動作|どうさ}では、{表|ひょう}のデータをCSVファイルなどの{外部|がいぶ}ファイルとして{出力|しゅつりょく}し、{表|ひょう}を{再作成|さいさくせい}して{格納領域|かくのうりょういき}を{初期化|しょきか}します。その{後|ご}、{出力済|しゅつりょくずみ}の{外部|がいぶ}ファイルからデータをロード(ファイル{入力|にゅうりょく})するという{手順|てじゅん}をとります。",
      "Để khắc phục cần tái cấu trúc CSDL: sắp xếp lại dữ liệu liên tục để tăng hiệu suất. Quy trình phổ biến là xuất dữ liệu bảng ra tệp ngoài (như CSV), tạo lại bảng để khởi tạo vùng lưu trữ, rồi nạp (load) dữ liệu từ tệp ngoài vào lại.",
    )}

    <div class="h5-paren">(4) ストアドプロシージャの${parseRuby("{利用|りよう}")} <span class="vi-text" style="display:inline;border:none;">(Sử dụng Stored Procedure)</span></div>
    ${renderBilingual(
      "「ストアドプロシージャ」とは、データベースに{対|たい}するいくつかの{処理|しょり}(SQL{文|ぶん})をデータベース{管理|かんり}システム{側|がわ}に{保存|ほぞん}したものです。クライアント{側|がわ}からデータベース{管理|かんり}システムに{保存|ほぞん}されているストアドプロシージャを{呼|よ}び{出|だ}すことで、ストアドプロシージャを{実行|じっこう}できます。クライアント{側|がわ}からいくつかの{処理|しょり}を{実行|じっこう}する{場合|ばあい}は、SQL{文|ぶん}を1{文|ぶん}ずつ{送信|そうしん}して{実行|じっこう}するより{処理命令|しょりめいれい}の{送信時間|そうしんじかん}を{短縮|たんしゅく}(ネットワーク{負荷|ふか}を{軽減|けいげん})できるので、{処理時間|しょりじかん}を{短縮|たんしゅく}することができます。",
      "“Stored Procedure (Thủ tục lưu trữ)” là tập hợp các câu lệnh SQL được lưu sẵn trên phía DBMS. Client chỉ cần gọi tên thủ tục thay vì gửi từng câu SQL qua mạng, giúp giảm tải mạng và rút ngắn thời gian xử lý.",
    )}

    <div class="h4-num"><span class="circle-num">5</span><span>データ${parseRuby("{制御|せいぎょ}")} <span class="vi-text" style="border:none;font-weight:600;">(Kiểm soát dữ liệu)</span></span></div>
    ${renderBilingual(
      "データベースには、{個人情報|こじんじょうほう}などの{重要|じゅうよう}な{情報|じょうほう}が{格納|かくのう}されます。データベース{管理者|かんりしゃ}は、{不正|ふせい}アクセスをされないように、{利用者|りようしゃ}ごとにデータに{対|たい}するアクセス{制御|せいぎょ}を{行|おこな}う{必要|ひつよう}があります。{設定|せってい}できるアクセス{権限|けんげん}は、データベース{管理|かんり}システムに{依存|いぞん}します。{一般的|いっぱんてき}に{設定|せってい}できるアクセス{権限|けんげん}には、「データベースに{接続|せつぞく}する{権限|けんげん}」、「データを{検索|けんさく}する{権限|けんげん}({参照権限|さんしょうけんげん})」、「データを{新規登録|しんきとうろく}する{権限|けんげん}({挿入権限|そうにゅうけんげん})」、「データを{更新|こうしん}する{権限|けんげん}({更新権限|こうしんけんげん})」、「データを{削除|さくじょ}する{権限|けんげん}({削除権限|さくじょけんげん})」などがあります。",
      "Vì CSDL chứa thông tin quan trọng (thông tin cá nhân...), quản trị viên cần kiểm soát quyền truy cập cho từng người dùng: quyền kết nối, quyền đọc (SELECT), quyền chèn (INSERT), quyền cập nhật (UPDATE), quyền xóa (DELETE)...",
    )}
    ${renderBilingual(
      "{実際|じっさい}にアクセス{権限|けんげん}を{設定|せってい}する{場合|ばあい}は、{利用者|りようしゃ}ごとに{割|わ}り{当|あ}てるのではなく、いくつかの「ロール(グループ)」に{各利用者|かくりようしゃ}を{割|わ}り{当|あ}てておき、ロールに{対|たい}してアクセス{権限|けんげん}を{設定|せってい}します。",
      "Trên thực tế, thay vì gán quyền lẻ cho từng cá nhân, ta gán người dùng vào các “Vai trò (Role / Nhóm)” rồi cấp quyền truy cập trên Role đó.",
    )}
    `,
        ),
      ]);
;
// ============== 3-3 DATABASE - PART 5 (pp. 201-205: 3-3-5 & 3-3-6) ==============
      window.registerChapterModule("content-3-3", [
        // ---- PAGE 201 (ODD) ----
        buildPage(
          201,
          "odd",
          renderSanko([
            {
              title: "データウェアハウス",
              titleVi: "Kho dữ liệu (Data Warehouse)",
              jp: "{通常|つうじょう}の{業務|ぎょうむ}で{利用|りよう}しているデータベースから、{大量|たいりょう}のデータを{整理|せいり}し{取|と}り{出|だ}して{蓄積|ちくせき}したデータのこと。{蓄積|ちくせき}したデータを{分析|ぶんせき}することで、{意思決定|いしけってい}に{利用|りよう}される。データウェアハウスから、{特定|とくてい}の{目的|もくてき}のために{取|と}り{出|だ}されたデータのことを「データマート」という。",
              vi: "Dữ liệu khổng lồ được trích xuất, sắp xếp và tích lũy từ các CSDL nghiệp vụ thông thường để phân tích phục vụ ra quyết định. Phần trích xuất riêng cho một mục đích cụ thể từ Data Warehouse gọi là “Data Mart”.",
            },
            {
              title: "ETL",
              titleVi: "Quy trình ETL",
              jp: "{企業内|きぎょうない}に{分散|ぶんさん}している{複数|ふくすう}のデータベースからデータを{抽出|ちゅうしゅつ}し、{適切|てきせつ}な{形|かたち}に{変換|へんかん}・{加工|かこう}したあと、データウェアハウスを{構築|こうちく}すること。「Extract(データ{抽出|ちゅうしゅつ})」、「Transform({変換|へんかん}・{加工|かこう})」、「Load(データ{書込|かきこ}み)」の3つの{工程|こうてい}の{略|りゃく}。なお、{最後|さいご}に{変換|へんかん}・{加工|かこう}を{行|おこな}う「ELT」という{考|かんが}え{方|かた}もある。",
              vi: "Quy trình 3 bước xây dựng Kho dữ liệu: Extract (Trích xuất) → Transform (Biến đổi/Làm sạch) → Load (Nạp vào kho). Ngoài ra còn có biến thể ELT (biến đổi ở bước cuối).",
            },
            {
              title: "データクレンジング",
              titleVi: "Làm sạch dữ liệu (Data Cleansing)",
              jp: "データベース{内|ない}のデータの{誤|あやま}り、{重複|ちょうふく}などを{補正|ほせい}・{排除|はいじょ}することにより、データの{精度|せいど}を{高|たか}めること。",
              vi: "Hiệu chỉnh lỗi sai, loại bỏ trùng lặp trong dữ liệu để nâng cao độ chính xác của dữ liệu.",
            },
            {
              title: "ビッグデータ",
              titleVi: "Dữ liệu lớn (Big Data)",
              jp: "{従来|じゅうらい}の{一般的|いっぱんてき}なデータベース{管理|かんり}システムでは{取|と}り{扱|あつか}うことが{困難|こんなん}なほど{莫大|ばくだい}かつ{多様|たよう}なデータの{こと}。",
              vi: "Lượng dữ liệu khổng lồ và đa dạng đến mức các DBMS truyền thống khó xử lý nổi.",
            },
            {
              title: "2{相|そう}コミットメント",
              titleVi: "Cam kết 2 pha",
              jp: "→「3-3-4 2 (3) 2{相|そう}コミットメント」",
              vi: "→ Xem mục 「3-3-4 2 (3) Cam kết 2 pha」",
            },
          ]),
          `
    <div class="sub-h3">3-3-5 データベースの${parseRuby("{応用|おうよう}")} <span class="vi-text" style="border:none;font-size:0.82em;">(Ứng dụng cơ sở dữ liệu)</span></div>
    ${renderBilingual("データベースは、{集中的|しゅうちゅうてき}に{管理|かんり}するだけでなく、{蓄積|ちくせき}したデータを{分析|ぶんせき}して{有効活用|ゆうこうかつよう}されています。", "CSDL không chỉ dùng để quản lý tập trung mà còn dùng phân tích dữ liệu tích lũy để khai thác hiệu quả.")}

    <div class="h4-num"><span class="circle-num">1</span><span>データを${parseRuby("{分析|ぶんせき}")}する${parseRuby("{技術|ぎじゅつ}")} <span class="vi-text" style="border:none;font-weight:600;">(Kỹ thuật phân tích dữ liệu)</span></span></div>
    ${renderBilingual("データを{分析|ぶんせき}する{技術|ぎじゅつ}には、{次|つぎ}のようなものがあります。", "Các kỹ thuật phân tích dữ liệu gồm:")}
    ${renderTable(
      ["{名称|めいしょう}", "{説明|せつめい}"],
      ["Tên kỹ thuật", "Giải thích"],
      [
        [
          { jp: "OLAP(オーラップ)", vi: "OLAP" },
          {
            jp: "データを{多次元|たじげん}で{分析|ぶんせき}するシステムやツール。データウェアハウスなどの{蓄積|ちくせき}された{大量|たいりょう}のデータをもとに、システムやツールを{操作|そうさ}して、“{受注|じゅちゅう}された{商品|しょうひん}を{月別|つきべつ}、{価格別|かかくべつ}、{顧客住所地域別|こきゃくじゅうしょちいきべつ}”など、{多次元|たじげん}の{軸|じく}で{切|き}り{替|か}えて{分析|ぶんせき}する。「OnLine Analytical Processing」の{略|りゃく}。{日本語|にほんご}では「オンライン{分析処理|ぶんせきしょり}」の{意味|いみ}。",
            vi: "Hệ thống/công cụ phân tích dữ liệu đa chiều từ Data Warehouse (chuyển đổi góc nhìn theo tháng, mức giá, khu vực địa lý...).",
          },
        ],
        [
          { jp: "データマイニング", vi: "Khai phá dữ liệu (Data Mining)" },
          {
            jp: "データウェアハウスなどに{蓄積|ちくせき}された{大量|たいりょう}のデータを{分析|ぶんせき}して、{法則性|ほうそくせい}や{規則性|きそくせい}を{導|みちび}き{出|だ}す{方法|ほうほう}。“{日曜日|にちようび}Aという{商品|しょうひん}を{購入|こうにゅう}する{男性|だんせい}は{同時|どうじ}にBも{購入|こうにゅう}する”など、{複数|ふくすう}の{項目|こうもく}での{相関関係|そうかんかんけい}を{発見|はっけん}するために{利用|りよう}される。",
            vi: "Phân tích lượng lớn dữ liệu để tìm ra quy luật ẩn hoặc mối tương quan (VD: đàn ông mua A vào Chủ nhật thường mua kèm B).",
          },
        ],
      ],
    )}

    ${renderBilingual("データを{分析|ぶんせき}する{技術|ぎじゅつ}は、{次|つぎ}のような{業務|ぎょうむ}システムで{利用|りよう}されています。", "Kỹ thuật phân tích dữ liệu được ứng dụng trong các hệ thống nghiệp vụ sau:")}
    ${renderTable(
      ["{名称|めいしょう}", "{説明|せつめい}"],
      ["Hệ thống", "Giải thích"],
      [
        [
          {
            jp: "{企業会計|きぎょうかいけい}システム",
            vi: "Hệ thống kế toán doanh nghiệp",
          },
          {
            jp: "{企業|きぎょう}の{会計|かいけい}において、{損益計算書|そんえきけいさんしょ}や{貸借対照表|たいしゃくたいしょうひょう}などの{会計|かいけい}に{関|かん}する{情報|じょうほう}を{管理|かんり}するためのシステム。{例|たと}えば、{利益|りえき}や{経費|けいひ}、{資産|しさん}などの{財務諸表|ざいむしょひょう}のデータについて、{様々|さまざま}な{角度|かくど}から{分析|ぶんせき}し、{深|ふか}く{掘|ほ}り{下|さ}げて{課題|かだい}を{導|みちび}き{出|だ}す。",
            vi: "Quản lý báo cáo kết quả kinh doanh, bảng cân đối kế toán; phân tích lợi nhuận, chi phí, tài sản từ nhiều góc độ để tìm vấn đề.",
          },
        ],
        [
          {
            jp: "{在庫管理|ざいこかんり}システム",
            vi: "Hệ thống quản lý tồn kho",
          },
          {
            jp: "{企業|きぎょう}で{販売|はんばい}する{商品|しょうひん}の{在庫量|ざいこりょう}を{最適|さいてき}に{管理|かんり}するためのシステム。{例|たと}えば、{過去|かこ}の{実績|じっせき}によるデータ{分析|ぶんせき}の{結果|けっか}に{基|もと}づいて、{販売|はんばい}する{商品|しょうひん}の{機会損失|きかいそんしつ}や{無駄|むだ}をなくすように、{適切|てきせつ}な{在庫量|ざいこりょう}を{判断|はんだん}できるようにする。",
            vi: "Quản lý lượng tồn kho tối ưu dựa trên dữ liệu quá khứ để tránh mất cơ hội bán hàng hoặc tồn đọng lãng phí.",
          },
        ],
        [
          {
            jp: "{文書管理|ぶんしょかんり}システム",
            vi: "Hệ thống quản lý tài liệu",
          },
          {
            jp: "{企業|きぎょう}などで{扱|あつか}う{文書|ぶんしょ}を{効率的|こうりつてき}に{管理|かんり}するためのシステム。{例|たと}えば、{膨大|ぼうだい}な{文書|ぶんしょ}のデータを{分析|ぶんせき}し、{様々|さまざま}な{切|き}り{口|くち}で{必要|ひつよう}とする{文書|ぶんしょ}を{検索|けんさく}できるようにする。",
            vi: "Quản lý hiệu quả lượng tài liệu khổng lồ của doanh nghiệp và tìm kiếm theo nhiều tiêu chí.",
          },
        ],
        [
          {
            jp: "{営業支援|えいぎょうしえん}システム",
            vi: "Hệ thống hỗ trợ kinh doanh (SFA)",
          },
          {
            jp: "{企業|きぎょう}の{営業活動|えいぎょうかつどう}を{支援|しえん}するためのシステム。{例|たと}えば、{様々|さまざま}な{角度|かくど}からデータを{分析|ぶんせき}し、{営業戦略|えいぎょうせんりゃく}を{決定|けってい}するために{必要|ひつよう}とする{情報|じょうほう}を{導|みちび}き{出|だ}す。",
            vi: "Hỗ trợ hoạt động bán hàng, phân tích dữ liệu đa góc độ để hoạch định chiến lược kinh doanh.",
          },
        ],
      ],
    )}

    <div class="h4-num"><span class="circle-num">2</span><span>${parseRuby("{分散|ぶんさん}")}データベース <span class="vi-text" style="border:none;font-weight:600;">(Cơ sở dữ liệu phân tán)</span></span></div>
    ${renderBilingual(
      "「{分散|ぶんさん}データベース」とは、{互|たが}いに{関連|かんれん}するデータベースが、ネットワーク{上|じょう}の{複数|ふくすう}の{場所|ばしょ}に{分散|ぶんさん}して{配置|はいち}され、あたかもひとつのデータベースとしてアクセスできるようにしたデータベースのことです。{本来|ほんらい}、データベースは、{集中管理|しゅうちゅうかんり}することが{目的|もくてき}であるため、1か{所|しょ}で{管理|かんり}します。しかし、データベースの{大規模化|だいきぼか}や{企業|きぎょう}の{運用形態|うんようけいたい}によっては、ネットワーク{上|じょう}の{離|はな}れた{場所|ばしょ}で{管理|かんり}する{運用|うんよう}が{要求|ようきゅう}される{場合|ばあい}もあります。このような{要求|ようきゅう}に{対|たい}して、{分散|ぶんさん}データベースという{考|かんが}え{方|かた}が{登場|とうじょう}しました。",
      "“CSDL phân tán” là các CSDL liên quan được đặt phân tán tại nhiều nơi trên mạng nhưng cho phép truy cập như thể chỉ là một CSDL duy nhất.",
    )}

    <div class="h5-paren">(1) 2${parseRuby("{相|そう}")}コミットメントとレプリケーション <span class="vi-text" style="display:inline;border:none;">(2-Phase Commit &amp; Sao chép nhân bản)</span></div>
    ${renderBilingual(
      "{分散|ぶんさん}データベースでは、{異|こと}なるデータベース{間|かん}のデータを{同時|どうじ}に{更新|こうしん}する{場合|ばあい}、データの{整合性|せいごうせい}を{保証|ほしょう}するための{仕組|しく}みとして「2{相|そう}コミットメント」で{解決|かいけつ}しています。また、データベースの{複製|ふくせい}(レプリカ)を、ネットワーク{上|じょう}の{離|はな}れたデータベースに{持|も}つことがあります。データベースの{複製|ふくせい}データベースをネットワーク{上|じょう}に{持|も}ち、{更新|こうしん}した{結果|けっか}などは{一定時間|いっていじかん}をおいて{複製|ふくせい}データベースにコピーします。この{方式|ほうしき}のことを「レプリケーション」といいます。",
      "Khi cập nhật đồng thời giữa các CSDL phân tán, tính nhất quán được đảm bảo bằng “2-Phase Commit”. Ngoài ra, việc giữ bản sao (Replica) ở nơi khác trên mạng và sao chép đồng bộ định kỳ kết quả cập nhật sang bản sao gọi là “Replication”.",
    )}
    `,
        ),

        // ---- PAGE 202 (EVEN) ----
        buildPage(
          202,
          "even",
          renderSanko([
            {
              title: "IRDS",
              titleVi: "Hệ thống từ điển tài nguyên thông tin",
              jp: "データ{資源|しげん}のすべてを{管理|かんり}するデータベースのこと。「{情報資源辞書|じょうほうしげんじしょ}システム」ともいう。「Information Resource Dictionary System」の{略|りゃく}。",
              vi: "CSDL quản lý toàn bộ tài nguyên dữ liệu (Information Resource Dictionary System).",
            },
            {
              title: "{関係代数|かんけいだいすう}",
              titleVi: "Đại số quan hệ (Relational Algebra)",
              jp: "{文字|もじ}を{用|もち}いた{演算|えんざん}の{体系|たいけい}や{総称|そうしょう}のこと。{関係演算|かんけいえんざん}や{集合演算|しゅうごうえんざん}がある。",
              vi: "Hệ thống phép toán trên các quan hệ, bao gồm Phép toán quan hệ và Phép toán tập hợp.",
            },
          ]),
          `
    ${renderBilingual(
      "{分散|ぶんさん}データベースは、2{相|そう}コミットメントやレプリケーションなどの{機能|きのう}によって{実現|じつげん}できます。なお、{分散|ぶんさん}データベースを{運用|うんよう}するには、ひとつのデータベースの{運用|うんよう}と{比較|ひかく}して、コミットメント{制御|せいぎょ}や{障害回復|しょうがいかいふく}などが{複雑|ふくざつ}になることに{留意|りゅうい}する{必要|ひつよう}があります。",
      "CSDL phân tán vận hành nhờ 2PC và Replication, tuy nhiên cần lưu ý việc kiểm soát commit và khôi phục sự cố sẽ phức tạp hơn nhiều so với 1 CSDL đơn lẻ.",
    )}

    <div class="h5-paren">(2) データベースの${parseRuby("{透過性|とうかせい}")} <span class="vi-text" style="display:inline;border:none;">(Tính trong suốt của CSDL)</span></div>
    ${renderBilingual(
      "{分散|ぶんさん}データベースでは、データベースがネットワーク{上|じょう}に{分散|ぶんさん}されていることを、{利用者|りようしゃ}が{意識|いしき}しないで{利用|りよう}できるようにします。これを「{透過性|とうかせい}」といいます。{利用者|りようしゃ}は、{論理的|ろんりてき}に{決|き}められたデータベース{名|めい}などでアクセスすることによって、{透過的|とうかてき}にアクセスできます。",
      "“Tính trong suốt (Transparency)” là việc giúp người dùng truy cập CSDL phân tán bằng tên logic mà không cần bận tâm dữ liệu thực tế đang nằm phân tán ở đâu trên mạng.",
    )}

    <div class="h4-num"><span class="circle-num">3</span><span>データ${parseRuby("{資源|しげん}の{管理|かんり}")} <span class="vi-text" style="border:none;font-weight:600;">(Quản lý tài nguyên dữ liệu)</span></span></div>
    ${renderBilingual("データベースを{効率的|こうりつてき}に{管理|かんり}するためには、データそのものだけではなく、メタデータやリポジトリなどのデータ{資源|しげん}の{管理|かんり}が{重要|じゅうよう}になります。", "Để quản lý hiệu quả CSDL, ngoài dữ liệu chính còn cần quản lý các tài nguyên dữ liệu như Metadata và Repository.")}

    <div class="h5-paren">(1) メタデータ <span class="vi-text" style="display:inline;border:none;">(Siêu dữ liệu - Metadata)</span></div>
    ${renderBilingual(
      "「メタデータ」とは、データの{項目名|こうもくめい}や{意味|いみ}({内容|ないよう})、{項目|こうもく}のデータ{型|かた}やサイズ、{格納場所|かくのうばしょ}など、データについての{情報|じょうほう}を{記述|きじゅつ}したデータのことです。メタデータは、メタデータを{登録|とうろく}する{辞書|じしょ}である「データディクショナリ」で{管理|かんり}します。メタデータは、{設計工程|せっけいこうてい}において{異音同義語|いおんどうぎご}のようなデータの{項目|こうもく}を{標準化|ひょうじゅんか}するなど、{決定|けってい}した{内容|ないよう}を{管理|かんり}します。また、データベースの{運用後|うんようご}にデータの{項目|こうもく}が{変更|へんこう}された{場合|ばあい}は、メタデータに{変更内容|へんこうないよう}を{反映|はんえい}し、{最新情報|さいしんじょうほう}を{保持|ほじ}します。",
      "“Metadata” là dữ liệu mô tả về dữ liệu (tên cột, ý nghĩa, kiểu dữ liệu, kích thước, vị trí lưu), được quản lý trong “Từ điển dữ liệu (Data Dictionary)”.",
    )}

    <div class="h5-paren">(2) リポジトリ <span class="vi-text" style="display:inline;border:none;">(Kho lưu trữ thông số - Repository)</span></div>
    ${renderBilingual(
      "「リポジトリ」とは、{設計仕様書|せっけいしようしょ}やソフトウェアコードなど、ソフトウェア{開発|かいはつ}と{保守|ほしゅ}における{様々|さまざま}な{情報|じょうほう}を{一元的|いちげんてき}に{管理|かんり}する{場所|ばしょ}のことです。リポジトリで{一元管理|いちげんかんり}することによって、{設計工程|せっけいこうてい}や{開発工程|かいはつこうてい}での{情報共有|じょうほうきょうゆう}が{可能|かのう}になります。システムの{運用後|うんようご}に{変更|へんこう}された{情報|じょうほう}は、リポジトリに{変更内容|へんこうないよう}を{反映|はんえい}し、{最新情報|さいしんじょうほう}を{保持|ほじ}します。",
      "“Repository” là nơi quản lý tập trung thống nhất mọi thông tin trong phát triển và bảo trì phần mềm như tài liệu đặc tả thiết kế, mã nguồn... giúp chia sẻ thông tin xuyên suốt dự án.",
    )}

    <div class="sub-h3">3-3-6 データベースの${parseRuby("{操作|そうさ}")} <span class="vi-text" style="border:none;font-size:0.82em;">(Thao tác cơ sở dữ liệu)</span></div>
    ${renderBilingual("{関係|かんけい}データベースのデータ{操作|そうさ}には、{検索系|けんさくけい}のデータ{操作|そうさ}と{更新系|こうしんけい}のデータ{操作|そうさ}があります。", "Thao tác dữ liệu trong CSDL quan hệ gồm thao tác tìm kiếm (truy vấn) và thao tác cập nhật.")}
    <div class="h4-num"><span class="circle-num">1</span><span>${parseRuby("{検索系|けんさくけい}のデータ{操作|そうさ}")} <span class="vi-text" style="border:none;font-weight:600;">(Thao tác tìm kiếm dữ liệu)</span></span></div>
    ${renderBilingual("「{検索系|けんさくけい}のデータ{操作|そうさ}」とは、データベースから{必要|ひつよう}なデータを{取|と}り{出|だ}すことです。これを「{演算|えんざん}」といい、{演算|えんざん}の{種類|しゅるい}には「{関係演算|かんけいえんざん}」と「{集合演算|しゅうごうえんざん}」があります。", "Là việc trích xuất dữ liệu cần thiết từ CSDL (gọi là các Phép toán), gồm “Phép toán quan hệ” và “Phép toán tập hợp”.")}
    <div class="h5-paren">(1) ${parseRuby("{関係演算|かんけいえんざん}")} <span class="vi-text" style="display:inline;border:none;">(Phép toán quan hệ)</span></div>
    ${renderBilingual("「{関係演算|かんけいえんざん}」とは、{表|ひょう}(テーブル)から{目的|もくてき}とするデータを{取|と}り{出|だ}す{演算|えんざん}のことです。{関係演算|かんけいえんざん}には、{次|つぎ}のようなものがあります。", "Phép toán quan hệ gồm 4 phép toán sau:")}
    `,
        ),

        // ---- PAGE 203 (ODD) ----
        buildPage(
          203,
          "odd",
          `<div class="sanko-box"><div class="sanko-tag">Mẹo nhớ 4 phép quan hệ</div><p style="font-size:0.82rem;">🔹 <strong>選択 (Selection)</strong>: Cắt theo <em>Hàng</em> (lọc bản ghi).<br>🔹 <strong>射影 (Projection)</strong>: Cắt theo <em>Cột</em> (chọn thuộc tính).<br>🔹 <strong>結合 (Join)</strong>: Ghép 2 bảng qua cột chung.<br>🔹 <strong>商 (Division)</strong>: Tìm bản ghi khớp hết giá trị của bảng chia rồi xóa cột đó.</p></div>`,
          `
    ${renderTable(
      ["{名称|めいしょう}", "{説明|せつめい}"],
      ["Phép toán", "Giải thích"],
      [
        [
          { jp: "{選択|せんたく}", vi: "Chọn (Selection)" },
          {
            jp: "{表|ひょう}から{指定|してい}したレコードを{取|と}り{出|だ}す。",
            vi: "Lấy ra các hàng (bản ghi) thỏa mãn điều kiện từ bảng.",
          },
        ],
        [
          { jp: "{射影|しゃえい}", vi: "Chiếu (Projection)" },
          {
            jp: "{表|ひょう}から{指定|してい}した{項目|こうもく}を{取|と}り{出|だ}す。",
            vi: "Lấy ra các cột (mục) được chỉ định từ bảng.",
          },
        ],
        [
          { jp: "{結合|けつごう}", vi: "Kết nối (Join)" },
          {
            jp: "2つ{以上|いじょう}の{表|ひょう}で、ある{項目|こうもく}の{値|あたい}が{同|おな}じものについて、{表同士|ひょうどうし}を{連結|れんけつ}させたデータを{取|と}り{出|だ}す。",
            vi: "Ghép nối 2 hay nhiều bảng lại với nhau tại những dòng có giá trị cột liên kết giống nhau.",
          },
        ],
        [
          { jp: "{商|しょう}", vi: "Chia (Division)" },
          {
            jp: "2つの{表|ひょう}を{比較|ひかく}し、{一方|いっぽう}の{表|ひょう}と{同|おな}じ{項目|こうもく}を{含|ふく}むレコードをもう{一方|いっぽう}の{表|ひょう}から{取|と}り{出|だ}す。その{後|ご}、{結果|けっか}からその{項目|こうもく}を{削除|さくじょ}する。",
            vi: "So sánh 2 bảng, lấy từ bảng bị chia các dòng chứa toàn bộ giá trị ở cột chung của bảng chia, sau đó bỏ cột đó khỏi kết quả.",
          },
        ],
      ],
    )}

    <div class="diagram-card" style="text-align:left;font-size:0.8rem;">
      <div class="diagram-title">${parseRuby("{選択|せんたく}・{射影|しゃえい}・{結合|けつごう}・{商|しょう}の{例|れい}")} / Ví dụ 4 phép toán quan hệ (p.203)</div>
      <div style="margin-bottom:8px;"><strong>1. 選択 (Chọn):</strong> Từ bảng <code>受注</code> chỉ lấy dòng có <code>'受注番号' = '00003'</code> → <code>00003 | 2025/04/02 | 1003</code></div>
      <div style="margin-bottom:8px;"><strong>2. 射影 (Chiếu):</strong> Từ bảng <code>受注</code> chỉ lấy cột <code>'顧客番号'</code> → <code>1001, 1006, 1003, 1001</code></div>
      <div style="margin-bottom:8px;"><strong>3. 結合 (Kết nối):</strong> Ghép bảng <code>受注</code> và <code>顧客</code> có cùng <code>'顧客番号'</code> →
        <table class="tb-table" style="margin:4px 0;">
          <thead><tr><th>受注番号</th><th>受注年月日</th><th>顧客番号</th><th>顧客名</th><th>住所</th></tr></thead>
          <tbody>
            <tr><td>00001</td><td>2025/04/01</td><td>1001</td><td>株式会社冨田貿易</td><td>東京都港区芝浦1-X-XX</td></tr>
            <tr><td>00002</td><td>2025/04/02</td><td>1006</td><td>有限会社吉野物産</td><td>大阪府大阪市中央区城見23-XX</td></tr>
            <tr><td>00003</td><td>2025/04/02</td><td>1003</td><td>宇宙商事株式会社</td><td>東京都足立区神明22-XX</td></tr>
            <tr><td>00004</td><td>2025/04/05</td><td>1001</td><td>株式会社冨田貿易</td><td>東京都港区芝浦1-X-XX</td></tr>
          </tbody>
        </table>
      </div>
      <div><strong>4. 商 (Chia: 受注 ÷ VIP顧客[1001]):</strong> Lấy các dòng của <code>受注</code> chứa <code>1001</code> rồi xóa cột <code>顧客番号</code> → <code>00001 | 2025/04/01</code> và <code>00004 | 2025/04/05</code>.</div>
    </div>
    `,
        ),

        // ---- PAGE 204 (EVEN) ----
        buildPage(
          204,
          "even",
          `<div class="sanko-box"><div class="sanko-tag">Lưu ý phép toán tập hợp</div><p style="font-size:0.82rem;">Khi làm <strong>Hợp (和), Hiệu (差), Giao (積)</strong>: Hai bảng bắt buộc phải có <strong>cùng tên cột và số lượng cột giống nhau</strong>! Riêng <strong>Tích Đề-các (直積)</strong> ghép mọi dòng bảng A với mọi dòng bảng B nên không bắt buộc.</p></div>`,
          `
    <div class="h5-paren">(2) ${parseRuby("{集合演算|しゅうごうえんざん}")} <span class="vi-text" style="display:inline;border:none;">(Phép toán tập hợp)</span></div>
    ${renderBilingual(
      "「{集合演算|しゅうごうえんざん}」とは、2つの{表|ひょう}から{集合|しゅうごう}の{考|かんが}え{方|かた}を{利用|りよう}して、データを{取|と}り{出|だ}す{演算|えんざん}のことです。{集合演算|しゅうごうえんざん}をする{場合|ばあい}は、2つの{表|ひょう}の{項目名|こうもくめい}と{数|かず}が{一致|いっち}している{必要|ひつよう}があります。{集合演算|しゅうごうえんざん}には、{次|つぎ}のようなものがあります。",
      "“Phép toán tập hợp” áp dụng lý thuyết tập hợp để lấy dữ liệu từ 2 bảng (yêu cầu 2 bảng phải khớp tên cột và số cột):",
    )}
    ${renderTable(
      ["{名称|めいしょう}", "{説明|せつめい}"],
      ["Phép toán", "Giải thích"],
      [
        [
          { jp: "{和|わ}", vi: "Hợp (Union)" },
          {
            jp: "2つの{表|ひょう}のすべてのデータを{取|と}り{出|だ}す。",
            vi: "Lấy toàn bộ dữ liệu của cả 2 bảng (dòng trùng nhau gộp thành 1).",
          },
        ],
        [
          { jp: "{差|さ}", vi: "Hiệu (Difference)" },
          {
            jp: "2つの{表|ひょう}で{一方|いっぽう}の{表|ひょう}だけにあるデータを{取|と}り{出|だ}す。",
            vi: "Lấy các dữ liệu chỉ có ở bảng thứ nhất mà không có ở bảng thứ hai.",
          },
        ],
        [
          { jp: "{積|せき}({共通|きょうつう})", vi: "Giao (Intersection)" },
          {
            jp: "2つの{表|ひょう}で{共通|きょうつう}するデータを{取|と}り{出|だ}す。",
            vi: "Lấy các dữ liệu cùng có mặt ở cả hai bảng.",
          },
        ],
        [
          { jp: "{直積|ちょくせき}", vi: "Tích Đề-các (Cartesian Product)" },
          {
            jp: "{一方|いっぽう}の{表|ひょう}にある{各|かく}レコードに{対|たい}して、もう{一方|いっぽう}の{表|ひょう}のすべてのレコードを{連結|れんけつ}して{取|と}り{出|だ}す。",
            vi: "Với mỗi dòng của bảng 1, nối với tất cả các dòng của bảng 2.",
          },
        ],
      ],
    )}

    <div class="diagram-card" style="text-align:left;font-size:0.79rem;">
      <div class="diagram-title">${parseRuby("{和|わ}・{差|さ}・{積|せき}の{例|れい}")} / Ví dụ Hợp, Hiệu, Giao (p.204)</div>
      <div style="margin-bottom:6px;">
        <strong>Bảng「受注商品」:</strong> A01(テレビ液晶大型), A11(テレビ液晶小型), G02(HDDレコーダ), S05(ラジオ)<br>
        <strong>Bảng「在庫商品」:</strong> G02(HDDレコーダ), Z01(冷蔵庫), Z11(エアコン)
      </div>
      <div>🔹 <strong>和 (Hợp):</strong> Gồm cả 6 sản phẩm <code>A01, A11, G02, S05, Z01, Z11</code> (G02 trùng chỉ lấy 1 dòng).</div>
      <div>🔹 <strong>差 (Hiệu: 受注商品 － 在庫商品):</strong> Chỉ có ở 受注商品: <code>A01, A11, S05</code>.</div>
      <div>🔹 <strong>積 (Giao: 共通):</strong> Có ở cả hai bảng: <code>G02 (HDDレコーダ, 80,000)</code>.</div>
    </div>
    `,
        ),

        // ---- PAGE 205 (ODD) ----
        buildPage(
          205,
          "odd",
          `<div class="sanko-box"><div class="sanko-tag">Công thức số dòng 直積</div><p style="font-size:0.84rem;">Số dòng kết quả của phép <strong>直積 (Tích Đề-các)</strong> = (Số dòng bảng A) × (Số dòng bảng B).<br>Ví dụ bên cạnh: 4 dòng × 3 dòng = <strong>12 dòng</strong>!</p></div>`,
          `
    <div class="diagram-card" style="text-align:left;font-size:0.78rem;overflow-x:auto;">
      <div class="diagram-title">${parseRuby("{直積|ちょくせき}の{例|れい}")} / Ví dụ Tích Đề-các: 受注商品(4) × 在庫商品(3) = 12 dòng (p.205)</div>
      <table class="tb-table" style="margin:0;">
        <thead><tr><th>商品番号</th><th>商品名</th><th>単価</th><th>商品番号</th><th>商品名</th><th>単価</th></tr></thead>
        <tbody>
          <tr><td>A01</td><td>テレビ(液晶大型)</td><td>200,000</td><td>G02</td><td>HDDレコーダ</td><td>80,000</td></tr>
          <tr><td>A01</td><td>テレビ(液晶大型)</td><td>200,000</td><td>Z01</td><td>冷蔵庫</td><td>150,000</td></tr>
          <tr><td>A01</td><td>テレビ(液晶大型)</td><td>200,000</td><td>Z11</td><td>エアコン</td><td>98,000</td></tr>
          <tr><td colspan="6" style="text-align:center;">... (tương tự cho A11, G02, S05 — tổng cộng 12 dòng) ...</td></tr>
        </tbody>
      </table>
    </div>

    <div class="h4-num"><span class="circle-num">2</span><span>${parseRuby("{更新系|こうしんけい}のデータ{操作|そうさ}")} <span class="vi-text" style="border:none;font-weight:600;">(Thao tác cập nhật dữ liệu)</span></span></div>
    ${renderBilingual(
      "「{更新系|こうしんけい}のデータ{操作|そうさ}」とは、{表|ひょう}にデータを{追加|ついか}したり、{更新|こうしん}や{削除|さくじょ}をしたりするなど、データベースのデータを{変更|へんこう}することです。{更新系|こうしんけい}のデータ{操作|そうさ}には、{次|つぎ}のようなものがあります。",
      "Là các thao tác làm thay đổi dữ liệu trong CSDL như thêm mới, chỉnh sửa hoặc xóa bỏ:",
    )}
    ${renderTable(
      ["{名称|めいしょう}", "{説明|せつめい}"],
      ["Thao tác", "Giải thích"],
      [
        [
          { jp: "{挿入|そうにゅう}", vi: "Chèn (Insert)" },
          {
            jp: "{表|ひょう}に{新|あたら}しいレコードを{挿入|そうにゅう}する。",
            vi: "Thêm bản ghi mới vào bảng.",
          },
        ],
        [
          { jp: "{更新|こうしん}", vi: "Cập nhật (Update)" },
          {
            jp: "{表|ひょう}の{指定|してい}した{項目|こうもく}を{更新|こうしん}する。",
            vi: "Cập nhật giá trị của cột chỉ định trong bảng.",
          },
        ],
        [
          { jp: "{削除|さくじょ}", vi: "Xóa (Delete)" },
          {
            jp: "{表|ひょう}から{指定|してい}したレコードを{削除|さくじょ}する。",
            vi: "Xóa bản ghi chỉ định khỏi bảng.",
          },
        ],
      ],
    )}
    <div class="diagram-card" style="text-align:left;font-size:0.8rem;">
      <strong>Ví dụ trên bảng「商品」(A01, A11, G02, S05 ラジオ 3,000):</strong><br>
      ➕ <strong>挿入 (Chèn):</strong> Thêm dòng mới <code>Z01 | 冷蔵庫 | 150,000</code> vào bảng.<br>
      ✏️ <strong>更新 (Cập nhật):</strong> Sửa <code>単価</code> của <code>ラジオ</code> từ 3,000 thành <code>2,500</code>.<br>
      🗑️ <strong>削除 (Xóa):</strong> Xóa dòng <code>S05 | ラジオ</code> khỏi bảng (chỉ còn A01, A11, G02).
    </div>
    `,
        ),
      ]);
;
// ============== 3-3 DATABASE - PART 6 (pp. 206-215: 3-3-7 SQL Part A) ==============
      window.registerChapterModule("content-3-3", [
        // ---- PAGE 206 (EVEN) ----
        buildPage(
          206,
          "even",
          renderSanko([
            {
              title: "SQL",
              titleVi: "Ngôn ngữ truy vấn có cấu trúc",
              jp: "「Structured Query Language」の{略|りゃく}。",
              vi: "Viết tắt của Structured Query Language.",
            },
            {
              title: "クエリ",
              titleVi: "Truy vấn (Query)",
              jp: "{表|ひょう}のデータ{操作|そうさ}を{行|おこな}うことを「クエリ」と{呼|よ}ぶ{場合|ばあい}もある。",
              vi: "Việc thực hiện thao tác dữ liệu trên bảng đôi khi được gọi là “Query”.",
            },
            {
              title: "スキーマの{削除|さくじょ}",
              titleVi: "Xóa lược đồ (CSDL)",
              jp: "スキーマを{削除|さくじょ}する{方法|ほうほう}は、{次|つぎ}のとおり。<div style='background:#f1f5f9;padding:6px;border-radius:4px;font-family:monospace;margin-top:4px;'>DROP DATABASE データベース名</div>",
              vi: "Cách xóa lược đồ/CSDL: DROP DATABASE tên_CSDL",
            },
          ]),
          `
    <div class="sub-h3">3-3-7 データベース${parseRuby("{言語|げんご}")}(SQL) <span class="vi-text" style="border:none;font-size:0.82em;">(Ngôn ngữ cơ sở dữ liệu - SQL)</span></div>
    ${renderBilingual(
      "データベース{管理|かんり}システムでは、{表|ひょう}の{定義|ていぎ}やデータ{操作|そうさ}({検索系|けんさくけい}・{更新系|こうしんけい})を{行|おこな}うために、「SQL」を{使|つか}います。SQLとは、データベース{言語|げんご}のことで、{表|ひょう}を{定義|ていぎ}したりデータ{操作|そうさ}を{実行|じっこう}したりするときに{利用|りよう}されます。SQLは、{国際規格|こくさいきかく}や{日本産業規格|にほんさんぎょうきかく}により{標準化|ひょうじゅんか}されているため、データベース{管理|かんり}システムの{種類|しゅるい}を{意識|いしき}せずに、データを{扱|あつか}うことができます。SQLには、「DDL」や「DML」があります。",
      "Trong DBMS, ta dùng “SQL” để định nghĩa bảng và thao tác dữ liệu (tìm kiếm & cập nhật). SQL đã được chuẩn hóa quốc tế (ISO) và Nhật Bản (JIS) nên dùng được chung trên nhiều loại DBMS. SQL gồm DDL và DML:",
    )}
    ${renderTable(
      ["{名称|めいしょう}", "{説明|せつめい}"],
      ["Tên", "Giải thích"],
      [
        [
          { jp: "DDL", vi: "Ngôn ngữ định nghĩa dữ liệu (DDL)" },
          {
            jp: "{表|ひょう}やビューなど、データベースの{構造|こうぞう}(スキーマ)を{定義|ていぎ}するための{命令|めいれい}。「データ{定義言語|ていぎげんご}」ともいう。「Data Definition Language」の{略|りゃく}。",
            vi: "Các lệnh định nghĩa cấu trúc (schema) của CSDL như bảng, view (CREATE, ALTER, DROP, GRANT...).",
          },
        ],
        [
          { jp: "DML", vi: "Ngôn ngữ thao tác dữ liệu (DML)" },
          {
            jp: "{表|ひょう}に{格納|かくのう}されたデータを{検索|けんさく}したり、{更新|こうしん}したりするための{命令|めいれい}。データベースのデータを{操作|そうさ}するために{利用|りよう}する。「データ{操作言語|そうさげんご}」ともいう。「Data Manipulation Language」の{略|りゃく}。",
            vi: "Các lệnh dùng để tìm kiếm hoặc cập nhật dữ liệu trong bảng (SELECT, INSERT, UPDATE, DELETE).",
          },
        ],
      ],
    )}

    <div class="h4-num"><span class="circle-num">1</span><span>SQLの${parseRuby("{記述方法|きじゅつほうほう}")} <span class="vi-text" style="border:none;font-weight:600;">(Phương thức viết SQL)</span></span></div>
    ${renderBilingual("SQLの{記述方法|きじゅつほうほう}には、「{独立言語方式|どくりつげんごほうしき}」と「{親言語方式|おやげんごほうしき}」があります。", "Có 2 cách viết SQL: “Ngôn ngữ độc lập” và “Nhúng trong ngôn ngữ chủ”.")}
    ${renderTable(
      ["{名称|めいしょう}", "{説明|せつめい}"],
      ["Phương thức", "Giải thích"],
      [
        [
          {
            jp: "{独立言語方式|どくりつげんごほうしき}",
            vi: "Ngôn ngữ độc lập",
          },
          {
            jp: "SQLを{直接的|ちょくせつてき}に{記述|きじゅつ}する{方法|ほうほう}のこと。SQLを{記述|きじゅつ}して{実行結果|じっこうけっか}が{返|かえ}ってくる{会話的|かいわてき}な{形式|けいしき}であることから「{会話型|かいわがた}SQL」とも{呼|よ}ばれる。{会話形式|かいわけいしき}なので、{利用者|りようしゃ}は{比較的簡単|ひかくてきかんたん}にデータベースを{利用|りよう}できる。SQLを{入力|にゅうりょく}するフォーム{領域|りょういき}に、SQL{文|ぶん}をコマンドのように{記述|きじゅつ}し、{実行結果|じっこうけっか}が{返|かえ}ってくるものが{一般的|いっぱんてき}である。",
            vi: "Viết trực tiếp câu lệnh SQL dạng hội thoại (Interactive SQL) vào giao diện lệnh và nhận kết quả trả về ngay.",
          },
        ],
        [
          {
            jp: "{親言語方式|おやげんごほうしき}",
            vi: "Ngôn ngữ chủ (SQL nhúng)",
          },
          {
            jp: "データ{操作|そうさ}を{行|おこな}うSQLを{拡張命令|かくちょうめいれい}としてプログラムに{埋|う}め{込|こ}む{方法|ほうほう}のこと。「{埋込型|うめこみがた}SQL」、「モジュール{言語方式|げんごほうしき}」ともいう。プログラム{言語|げんご}に{直接記述|ちょくせつきじゅつ}するため、プログラムをコンパイルしたあとに{実行|じっこう}する。{複雑|ふくざつ}な{処理|しょり}や、{大量|たいりょう}のデータ{処理|しょり}を{行|おこな}う{場合|ばあい}によく{利用|りよう}される。",
            vi: "Nhúng câu lệnh SQL như lệnh mở rộng vào bên trong mã nguồn ngôn ngữ lập trình (Embedded SQL), biên dịch rồi chạy khi xử lý phức tạp hoặc dữ liệu lớn.",
          },
        ],
      ],
    )}

    <div class="h4-num"><span class="circle-num">2</span><span>データベースの${parseRuby("{定義|ていぎ}")} <span class="vi-text" style="border:none;font-weight:600;">(Định nghĩa cơ sở dữ liệu - DDL)</span></span></div>
    ${renderBilingual("スキーマや{表|ひょう}、ビューなどデータベースの{構造|こうぞう}を{定義|ていぎ}したり、アクセス{権|けん}を{設定|せってい}したりするには、DDLを{使|つか}います。", "Dùng DDL để định nghĩa cấu trúc như schema, bảng, view và thiết lập quyền truy cập.")}
    <div class="h5-paren">(1) スキーマの${parseRuby("{定義|ていぎ}")} <span class="vi-text" style="display:inline;border:none;">(Định nghĩa Schema)</span></div>
    ${renderBilingual(
      "データベースを{作成|さくせい}するには、スキーマを{定義|ていぎ}しておく{必要|ひつよう}があります。スキーマを{定義|ていぎ}する{場合|ばあい}は、「CREATE DATABASE{文|ぶん}」を{使|つか}います。{一般的|いっぱんてき}に、{表|ひょう}やインデックスなどを{配置|はいち}するための{領域|りょういき}として{定義|ていぎ}し、この{領域|りょういき}に{対|たい}して{表|ひょう}やインデックスなどを{配置|はいち}します。CREATE DATABASE{文|ぶん}では、データベース{名|めい}を{定義|ていぎ}できます。CREATE DATABASE{文|ぶん}の{構文|こうぶん}は、{次|つぎ}のとおりです。",
      "Để tạo CSDL cần định nghĩa schema bằng lệnh CREATE DATABASE:",
    )}
    <div class="red-box" style="font-family:monospace;font-weight:700;">CREATE DATABASE データベース名</div>
    `,
        ),

        // ---- PAGE 207 (ODD) ----
        buildPage(
          207,
          "odd",
          renderSanko([
            {
              title: "{表|ひょう}の{削除|さくじょ}",
              titleVi: "Xóa bảng",
              jp: "{表|ひょう}を{削除|さくじょ}する{方法|ほうほう}は、{次|つぎ}のとおり。<code>DROP TABLE 表名</code>",
              vi: "Lệnh xóa bảng: DROP TABLE tên_bảng",
            },
            {
              title: "インデックスの{定義|ていぎ}と{削除|さくじょ}",
              titleVi: "Định nghĩa & xóa Index",
              jp: "「インデックス」とは、データの{検索|けんさく}を{高速化|こうそくか}するために{作成|さくせい}する{索引|さくいん}のこと。<code>CREATE INDEX インデックス名</code> / <code>DROP INDEX インデックス名</code>",
              vi: "Tạo Index: CREATE INDEX ...; Xóa Index: DROP INDEX ...",
            },
            {
              title: "{表|ひょう}の{定義|ていぎ}の{変更|へんこう}",
              titleVi: "Thay đổi cấu trúc bảng (ALTER TABLE)",
              jp: "{表|ひょう}を{作成|さくせい}したあとで、{項目|こうもく}を{追加|ついか}したり{削除|さくじょ}したりするなど、{表|ひょう}の{定義|ていぎ}を{変更|へんこう}することができる。<br>・{追加|ついか}: <code>ALTER TABLE 表名 ADD 項目名 データ型 [列制約]</code><br>・{削除|さくじょ}: <code>ALTER TABLE 表名 DROP 項目名</code><br>・{変更|へんこう}: <code>ALTER TABLE 表名 MODIFY 項目名 データ型 [列制約]</code>",
              vi: "Sau khi tạo bảng có thể thêm cột (ADD), xóa cột (DROP) hoặc sửa kiểu dữ liệu/ràng buộc cột (MODIFY) bằng lệnh ALTER TABLE.",
            },
          ]),
          `
    <div class="h5-paren">(2) ${parseRuby("{表|ひょう}の{定義|ていぎ}")} <span class="vi-text" style="display:inline;border:none;">(Định nghĩa bảng - CREATE TABLE)</span></div>
    ${renderBilingual(
      "データベースにデータを{格納|かくのう}するためには、データベースの{構造|こうぞう}である{表|ひょう}(テーブル)を{定義|ていぎ}しておく{必要|ひつよう}があります。{表|ひょう}を{定義|ていぎ}する{場合|ばあい}は、「CREATE TABLE{文|ぶん}」を{使|つか}います。CREATE TABLE{文|ぶん}では、{表名|ひょうめい}や{項目名|こうもくめい}、データ{型|かた}、{主|しゅ}キーや{外部|がいぶ}キーなどを{定義|ていぎ}できます。CREATE TABLE{文|ぶん}の{構文|こうぶん}は、{次|つぎ}のとおりです。",
      "Dùng lệnh CREATE TABLE để định nghĩa tên bảng, tên cột, kiểu dữ liệu, khóa chính, khóa ngoại:",
    )}
    <div class="red-box" style="font-family:monospace;font-size:0.86rem;">
      <strong>CREATE TABLE 表名</strong><br>
      (項目名 データ型 [列制約],<br>
      　...,<br>
      　[表制約, ...]<br>
      )<br>
      <span style="font-family:sans-serif;font-size:0.8rem;color:#475569;">※[ ]内は、必要に応じて記述します。(Phần trong [ ] là tùy chọn.)</span>
    </div>

    ${renderBilingual("{例|たと}えば、CREATE TABLE{文|ぶん}で{表|ひょう}「{受注|じゅちゅう}」を{定義|ていぎ}する{場合|ばあい}は、{次|つぎ}のように{記述|きじゅつ}します。", "Ví dụ tạo bảng 「受注」 bằng lệnh CREATE TABLE:")}
    <div class="diagram-card" style="text-align:left;font-family:monospace;font-size:0.84rem;">
      CREATE TABLE 受注　　　　　　　　　　　　　　　　　　①<br>
      (受注番号 CHAR(5) PRIMARY KEY,　　　　　　　　　　　②<br>
      　受注年月日 DATE NOT NULL,　　　　　　　　　　　　　③<br>
      　顧客番号 CHAR(4),　　　　　　　　　　　　　　　　　④<br>
      　受注合計 INT,　　　　　　　　　　　　　　　　　　　⑤<br>
      　FOREIGN KEY(顧客番号) REFERENCES 顧客)　　　　　　⑥
    </div>
    <div style="font-size:0.85rem;margin-bottom:12px;">
      ① Tạo bảng「受注」. ②「受注番号」là khóa chính của bảng, chứa chuỗi cố định 5 byte. ③「受注年月日」bắt buộc nhập (NOT NULL) kiểu ngày (DATE). ④「顧客番号」chuỗi 4 byte. ⑤「受注合計」lưu số nguyên (INT). ⑥「顧客番号」là khóa ngoại tham chiếu tới khóa chính của bảng「顧客」.
    </div>

    <div class="h5-paren">● ${parseRuby("{項目|こうもく}のデータ{型|かた}")} <span class="vi-text" style="display:inline;border:none;">(Kiểu dữ liệu của cột)</span></div>
    ${renderTable(
      ["{名称|めいしょう}", "{設定例|せっていれい}", "{説明|せつめい}"],
      ["Loại", "Cú pháp", "Giải thích"],
      [
        [
          {
            jp: "{文字列型|もじれつがた}({固定長|こていちょう})",
            vi: "Chuỗi ký tự cố định",
          },
          { jp: "CHAR(バイト{数|すう})<br>TEXT", vi: "CHAR(n) / TEXT" },
          {
            jp: "{文字列|もじれつ}として{格納|かくのう}するデータ{型|かた}。{入力|にゅうりょく}されるデータの{値|あたい}に{関係|かんけい}なく、{文字列|もじれつ}のデータ{長|ちょう}を{固定|こてい}して{格納|かくのう}する。",
            vi: "Lưu chuỗi có độ dài cố định bất kể dữ liệu nhập ngắn hơn.",
          },
        ],
      ],
    )}
    `,
        ),

        // ---- PAGE 208 (EVEN) ----
        buildPage(
          208,
          "even",
          renderSanko([
            {
              title: "NULL (ヌル)",
              titleVi: "Giá trị NULL",
              jp: "{何|なに}のデータも{含|ふく}まれない{状態|じょうたい}、または{空|から}の{文字列|もじれつ}のこと。",
              vi: "Trạng thái không chứa dữ liệu nào (rỗng).",
            },
          ]),
          `
    ${renderTable(
      ["{名称|めいしょう}", "{設定例|せっていれい}", "{説明|せつめい}"],
      ["Loại", "Cú pháp", "Giải thích"],
      [
        [
          {
            jp: "{文字列型|もじれつがた}({可変長|かへんちょう})",
            vi: "Chuỗi ký tự biến đổi",
          },
          { jp: "VARCHAR({最大文字数|さいだいもじすう})", vi: "VARCHAR(max)" },
          {
            jp: "{文字列|もじれつ}として{格納|かくのう}するデータ{型|かた}。{入力|にゅうりょく}されるデータの{値|あたい}によって、{文字列|もじれつ}のデータ{長|ちょう}を{変|か}えて{格納|かくのう}する。",
            vi: "Lưu chuỗi với độ dài thay đổi linh hoạt theo dữ liệu thực tế nhập vào.",
          },
        ],
        [
          { jp: "{数値型|すうちがた}", vi: "Kiểu số" },
          { jp: "INT<br>DECIMAL", vi: "INT / DECIMAL" },
          {
            jp: "{数値|すうち}として{格納|かくのう}するデータ{型|かた}。",
            vi: "Lưu dữ liệu số (INT: số nguyên, DECIMAL: số thập phân cố định).",
          },
        ],
        [
          { jp: "{日付型|ひづけがた}", vi: "Kiểu ngày giờ" },
          { jp: "DATE<br>DATETIME", vi: "DATE / DATETIME" },
          {
            jp: "{日付|ひづけ}を{識別|しきべつ}して{格納|かくのう}するデータ{型|かた}。",
            vi: "Lưu dữ liệu ngày tháng (DATE) hoặc ngày giờ (DATETIME).",
          },
        ],
      ],
    )}

    <div class="h5-paren">● ${parseRuby("{列制約|れつせいやく}")} <span class="vi-text" style="display:inline;border:none;">(Ràng buộc cấp cột - Column Constraint)</span></div>
    ${renderBilingual("「{列制約|れつせいやく}」とは、ひとつの{項目|こうもく}に{設定|せってい}できる{制約|せいやく}のことです。{代表的|だいひょうてき}な{列制約|れつせいやく}には、{次|つぎ}のようなものがあります。", "Ràng buộc đặt cho từng cột riêng lẻ:")}
    ${renderTable(
      ["{名称|めいしょう}", "{設定例|せっていれい}", "{説明|せつめい}"],
      ["Tên ràng buộc", "Ví dụ cài đặt", "Giải thích"],
      [
        [
          {
            jp: "{一意性制約|いちいせいせいやく}<br>(UNIQUE{制約|せいやく})",
            vi: "Ràng buộc duy nhất",
          },
          { jp: "PRIMARY KEY", vi: "PRIMARY KEY" },
          {
            jp: "{主|しゅ}キーを{設定|せってい}する。{項目内|こうもくない}の{値|あたい}が{重複|ちょうふく}せず、{必|かなら}ず{一意|いちい}になるようにする{制約|せいやく}。NULLの{入力|にゅうりょく}は{不可|ふか}。※{暗黙的|あんもくてき}に{非|ひ}NULL{制約|せいやく}も{設定|せいやく}されます。",
            vi: "Đặt khóa chính: giá trị không trùng, ngầm định cấm NULL.",
          },
        ],
        [
          { jp: "", vi: "" },
          { jp: "UNIQUE", vi: "UNIQUE" },
          {
            jp: "{主|しゅ}キー{以外|いがい}の{項目|こうもく}を{設定|せってい}する。{項目内|こうもくない}の{値|あたい}が{重複|ちょうふく}せず、{必|かなら}ず{一意|いちい}になるようにする{制約|せいやく}。※1{件|けん}だけNULLの{入力|にゅうりょく}も{許|ゆる}されます。",
            vi: "Không trùng giá trị cho cột không phải khóa chính (cho phép tối đa 1 giá trị NULL).",
          },
        ],
        [
          { jp: "{参照制約|さんしょうせいやく}", vi: "Ràng buộc tham chiếu" },
          {
            jp: "REFERENCES {参照|さんしょう}する{表|ひょう}",
            vi: "REFERENCES bảng",
          },
          {
            jp: "{外部|がいぶ}キーを{設定|せってい}する。{外部|がいぶ}キーの{項目|こうもく}の{値|あたい}が、{参照|さんしょう}される{主|しゅ}キー{側|がわ}の{項目|こうもく}の{値|あたい}に{必|かなら}ず{存在|そんざい}するように、{複数|ふくすう}の{表|ひょう}で{整合性|せいごうせい}を{保|たも}つために{設定|せってい}する{制約|せいやく}。",
            vi: "Đặt khóa ngoại cấp cột, giữ toàn vẹn với bảng được tham chiếu.",
          },
        ],
        [
          { jp: "{非|ひ}NULL{制約|せいやく}", vi: "Cấm rỗng (NOT NULL)" },
          { jp: "NOT NULL", vi: "NOT NULL" },
          {
            jp: "{表|ひょう}の{項目|こうもく}の{値|あたい}がNULLにならないようにする{制約|せいやく}。「NOT NULL{制約|せいやく}」ともいう。",
            vi: "Bắt buộc cột phải có giá trị, không được để NULL.",
          },
        ],
        [
          { jp: "{検査制約|けんさせいやく}", vi: "Ràng buộc kiểm tra" },
          { jp: "CHECK(チェック{条件|じょうけん})", vi: "CHECK(điều kiện)" },
          {
            jp: "{表|ひょう}の{項目|こうもく}の{値|あたい}が、{設定|せってい}した{条件|じょうけん}になるようにする{制約|せいやく}。「CHECK{制約|せいやく}」ともいう。※チェック{条件|じょうけん}は、「CHECK({数量|すうりょう} BETWEEN 1 AND 10)」のように{指定|してい}します。",
            vi: "Kiểm tra giá trị cột phải thỏa mãn điều kiện logic chỉ định.",
          },
        ],
        [
          { jp: "{既定値|きていち}", vi: "Giá trị mặc định" },
          { jp: "DEFAULT デフォルト{値|ち}", vi: "DEFAULT giá_trị" },
          {
            jp: "{既定|きてい}(デフォルト)の{値|あたい}を{設定|せってい}する。",
            vi: "Gán sẵn giá trị mặc định nếu không nhập.",
          },
        ],
      ],
    )}

    <div class="h5-paren">● ${parseRuby("{表制約|ひょうせいやく}")} <span class="vi-text" style="display:inline;border:none;">(Ràng buộc cấp bảng - Table Constraint)</span></div>
    ${renderBilingual("「{表制約|ひょうせいやく}」とは、{表自体|ひょうじたい}に{設定|せってい}できる{制約|せいやく}のことです。{表制約|ひょうせいやく}は、{複数|ふくすう}の{項目|こうもく}を{組|く}み{合|あ}わせて{一意性制約|いちいせいせいやく}を{設定|せってい}するときのように、{列制約|れつせいやく}として{設定|せってい}できない{場合|ばあい}などに{利用|りよう}します。{表制約|ひょうせいやく}は、CREATE TABLE{文|ぶん}の{最後|さいご}に{記述|きじゅつ}します。", "Ràng buộc đặt ở cuối CREATE TABLE, dùng khi cần kết hợp nhiều cột (như khóa chính tổ hợp) hoặc đặt khóa ngoại ở mức bảng.")}
    ${renderTable(
      ["{名称|めいしょう}", "{設定例|せっていれい}", "{説明|せつめい}"],
      ["Tên ràng buộc", "Ví dụ cài đặt", "Giải thích"],
      [
        [
          {
            jp: "{一意性制約|いちいせいせいやく}<br>(UNIQUE{制約|せいやく})",
            vi: "Duy nhất cấp bảng",
          },
          {
            jp: "PRIMARY KEY({項目名|こうもくめい}1, ...)<br>UNIQUE({項目名|こうもくめい}1, ...)",
            vi: "PRIMARY KEY(...) / UNIQUE(...)",
          },
          {
            jp: "{複合|ふくごう}キー({複数|ふくすう}の{項目|こうもく}を{主|しゅ}キーとする)は{列制約|れつせいやく}で{設定不可|せっていふか}のため、{表制約|ひょうせいやく}として{設定|せってい}する。",
            vi: "Dùng cho khóa tổ hợp gồm nhiều cột ngăn cách bằng dấu phẩy.",
          },
        ],
        [
          { jp: "{参照制約|さんしょうせいやく}", vi: "Khóa ngoại cấp bảng" },
          {
            jp: "FOREIGN KEY({項目名|こうもくめい}) REFERENCES {参照|さんしょう}する{表|ひょう}",
            vi: "FOREIGN KEY(...) REFERENCES ...",
          },
          {
            jp: "{外部|がいぶ}キーを{設定|せってい}し、{表間|ひょうかん}の{整合性|せいごうせい}を{保|たも}つ。",
            vi: "Định nghĩa khóa ngoại cho một hoặc nhiều cột tham chiếu tới bảng khác.",
          },
        ],
      ],
    )}
    `,
        ),

        // ---- PAGE 209 (ODD) ----
        buildPage(
          209,
          "odd",
          renderSanko([
            {
              title: "{実表|じっぴょう}",
              titleVi: "Bảng thực (Base Table)",
              jp: "データが{実際|じっさい}に{格納|かくのう}される{表|ひょう}のこと。CREATE TABLE{文|ぶん}で{定義|ていぎ}する{表|ひょう}がこれに{相当|そうとう}する。",
              vi: "Bảng lưu trữ dữ liệu thực tế được tạo bởi CREATE TABLE.",
            },
            {
              title: "ビューの{削除|さくじょ}",
              titleVi: "Xóa View",
              jp: "ビューを{削除|さくじょ}する{方法|ほうほう}は、{次|つぎ}のとおり。<code>DROP VIEW ビュー名</code>",
              vi: "Lệnh xóa View: DROP VIEW tên_view",
            },
          ]),
          `
    <div class="h5-paren">(3) ビューの${parseRuby("{定義|ていぎ}")} <span class="vi-text" style="display:inline;border:none;">(Định nghĩa khung nhìn - CREATE VIEW)</span></div>
    ${renderBilingual(
      "「ビュー」とは、ある{実表|じっぴょう}をもとにして{必要|ひつよう}な{項目|こうもく}だけを{抽出|ちゅうしゅつ}して{集|あつ}め、{仮想的|かそうてき}に{作成|さくせい}する{表|ひょう}のことです。ビューは、{実表|じっぴょう}のある{項目|こうもく}を{隠|かく}して、{参照|さんしょう}させたい{項目|こうもく}だけを{集|あつ}めてデータ{操作|そうさ}させたいときなどに{利用|りよう}すると{便利|べんり}です。ビューにアクセスすると、{内部|ないぶ}には{実表|じっぴょう}に{対|たい}してアクセスします。{例|たと}えば、ビューにアクセスしてデータを{更新|こうしん}した{場合|ばあい}には、それに{対応|たいおう}する{実表|じっぴょう}のデータが{更新|こうしん}されます。ビューを{定義|ていぎ}する{場合|ばあい}は、「CREATE VIEW{文|ぶん}」を{使|つか}います。",
      "“View (Khung nhìn)” là bảng ảo tạo từ bảng thực bằng cách trích chọn chỉ các cột cần thiết (giúp ẩn cột nhạy cảm như số điện thoại, địa chỉ). Khi truy cập View, bên trong sẽ truy cập vào bảng thực. Dùng lệnh CREATE VIEW:",
    )}
    <div class="red-box" style="font-family:monospace;font-size:0.86rem;">
      <strong>CREATE VIEW ビュー名 [(ビューの項目名, ...)]<br>AS SELECT 項目名, ... FROM 表名</strong>
    </div>
    <div class="diagram-card" style="text-align:left;font-size:0.82rem;">
      <code>CREATE VIEW 顧客名簿 AS SELECT 顧客番号, 顧客名 FROM 顧客</code><br>
      → Tạo bảng ảo <strong>ビュー「顧客名簿」</strong> chỉ hiển thị 2 cột <code>顧客番号</code> và <code>顧客名</code> (ẩn <code>住所</code> và <code>電話番号</code> của bảng thực <code>顧客</code>).
    </div>
    ${renderBilingual(
      "ビューにアクセスしてデータを{更新|こうしん}する{場合|ばあい}に、{更新|こうしん}が{可能|かのう}なビューと、{更新|こうしん}が{不可能|ふかのう}なビューがあります。{更新|こうしん}が{可能|かのう}なビューは、{単一|たんいつ}の{表|ひょう}をもとにして{作成|さくせい}したビューです。{上|うえ}のビュー「{顧客名簿|こきゃくめいぼ}」の{場合|ばあい}、{単一|たんいつ}の{表|ひょう}「{顧客|こきゃく}」から{作成|さくせい}しているため{更新|こうしん}が{可能|かのう}ですが、{一般的|いっぱんてき}に{複数|ふくすう}の{表|ひょう}をもとにして{作成|さくせい}したビューは、{更新|こうしん}が{不可能|ふかのう}です。",
      "View tạo từ một bảng đơn (như 顧客名簿) thì có thể cập nhật được dữ liệu; còn View tạo từ nhiều bảng kết hợp (hoặc có hàm tổng hợp/DISTINCT) thì thường không thể cập nhật trực tiếp.",
    )}
    `,
        ),

        // ---- PAGE 210 (EVEN) ----
        buildPage(
          210,
          "even",
          renderSanko([
            {
              title: "グループ{名|めい}の{指定|してい}",
              titleVi: "Chỉ định theo tên nhóm",
              jp: "アクセス{権|けん}の{設定先|せっていさき}には{利用者名|りようしゃめい}を{指定|してい}するが、データベース{管理|かんり}システムによっては、{複数|ふくすう}の{利用者|りようしゃ}をグループにまとめ、グループ{名|めい}を{指定|してい}できるものがある。",
              vi: "Có thể gộp nhiều người dùng thành nhóm (Role/Group) rồi cấp quyền cho tên nhóm để quản lý hiệu quả.",
            },
            {
              title: "アクセス{権|けん}の{取|と}り{消|け}し",
              titleVi: "Thu hồi quyền truy cập (REVOKE)",
              jp: "アクセス{権|けん}の{設定|せってい}を{取|と}り{消|け}す{方法|ほうほう}は、{次|つぎ}のとおり。<code>REVOKE アクセス権 ON 表名 FROM 利用者名</code>",
              vi: "Lệnh thu hồi quyền: REVOKE quyền ON tên_bảng FROM tên_người_dùng",
            },
          ]),
          `
    <div class="h5-paren">(4) アクセス${parseRuby("{権|けん}の{設定|せってい}")} <span class="vi-text" style="display:inline;border:none;">(Thiết lập quyền truy cập - GRANT)</span></div>
    ${renderBilingual(
      "「アクセス{権|けん}」とは、{表|ひょう}やビューなどのデータベースを{利用|りよう}するための{権限|けんげん}のことで、データベース{管理|かんり}システムの{利用者|りようしゃ}に{対|たい}して{設定|せってい}します。アクセス{権|けん}を{設定|せってい}する{場合|ばあい}は、「GRANT{文|ぶん}」を{使|つか}います。",
      "Để cấp quyền truy cập bảng/view cho người dùng, ta dùng lệnh GRANT (nếu cấp cho tất cả người dùng thì dùng PUBLIC):",
    )}
    <div class="red-box" style="font-family:monospace;font-size:0.86rem;"><strong>GRANT アクセス権 ON 表名 TO 利用者名</strong></div>
    ${renderTable(
      ["{項目|こうもく}", "{説明|せつめい}"],
      ["Quyền", "Giải thích"],
      [
        [
          { jp: "SELECT", vi: "SELECT" },
          {
            jp: "{表|ひょう}を{検索|けんさく}({参照|さんしょう})する{権限|けんげん}。",
            vi: "Quyền tìm kiếm / đọc bảng.",
          },
        ],
        [
          { jp: "INSERT", vi: "INSERT" },
          {
            jp: "{表|ひょう}にレコードを{挿入|そうにゅう}する{権限|けんげん}。",
            vi: "Quyền chèn bản ghi mới.",
          },
        ],
        [
          { jp: "UPDATE", vi: "UPDATE" },
          {
            jp: "{表|ひょう}の{項目|こうもく}を{更新|こうしん}する{権限|けんげん}。",
            vi: "Quyền cập nhật dữ liệu.",
          },
        ],
        [
          { jp: "DELETE", vi: "DELETE" },
          {
            jp: "{表|ひょう}のレコードを{削除|さくじょ}する{権限|けんげん}。",
            vi: "Quyền xóa bản ghi.",
          },
        ],
        [
          { jp: "ALL", vi: "ALL" },
          {
            jp: "{表|ひょう}に{対|たい}するすべての{権限|けんげん}。",
            vi: "Tất cả các quyền đối với bảng.",
          },
        ],
      ],
    )}
    <div class="diagram-card" style="text-align:left;font-family:monospace;font-size:0.82rem;">
      • Cấp quyền SELECT trên bảng「受注」cho 利用者A: <strong>GRANT SELECT ON 受注 TO 利用者A</strong><br>
      • Cấp quyền SELECT &amp; UPDATE cho 利用者B: <strong>GRANT SELECT, UPDATE ON 受注 TO 利用者B</strong><br>
      • Cấp toàn quyền cho mọi người dùng: <strong>GRANT ALL ON 受注 TO PUBLIC</strong>
    </div>

    <div class="h4-num"><span class="circle-num">3</span><span>${parseRuby("{検索系|けんさくけい}のデータ{操作|そうさ}")} <span class="vi-text" style="border:none;font-weight:600;">(Thao tác truy vấn dữ liệu - SELECT)</span></span></div>
    ${renderBilingual("{表|ひょう}のデータを{検索|けんさく}する{場合|ばあい}は、DMLの「SELECT{文|ぶん}」を{使|つか}います。SELECT{文|ぶん}を{使|つか}うと、{条件|じょうけん}を{指定|してい}した{検索|けんさく}や、{複数|ふくすう}の{表|ひょう}を{結合|けつごう}した{検索|けんさく}など、{様々|さまざま}な{検索|けんさく}ができます。", "Dùng câu lệnh DML SELECT để truy vấn, lọc điều kiện, kết nối nhiều bảng...")}
    <div class="red-box" style="font-family:monospace;font-size:0.85rem;">
      <strong>SELECT [DISTINCT] 項目名 FROM 表名<br>
      [WHERE 検索条件]<br>
      [GROUP BY グループ化する項目名]<br>
      [HAVING グループ化したデータの検索条件]<br>
      [ORDER BY ソートする項目名]</strong>
    </div>
    `,
        ),

        // ---- PAGE 211-212 (SPREAD) ----
        buildPage(
          "211-212",
          "odd",
          renderSanko([
            {
              title: "{語句|ごく}の{区切|くぎ}り",
              titleVi: "Ngắt từ trong SQL",
              jp: "SQL{文|ぶん}では、{語句|ごく}の{区切|くぎ}りとして、「{空白|くうはく}」または「{改行|かいぎょう}」を{使用|しよう}する。",
              vi: "Trong SQL dùng khoảng trắng hoặc xuống dòng để ngăn cách các từ khóa.",
            },
            {
              title: "{算術演算子|さんじゅつえんざんし}",
              titleVi: "Toán tử số học",
              jp: "<code>+</code> ({加算|かさん}/Cộng), <code>-</code> ({減算|げんざん}/Trừ), <code>*</code> ({乗算|じょうざん}/Nhân), <code>/</code> ({除算|じょざん}/Chia).",
              vi: "Các phép toán cộng, trừ, nhân, chia dùng được ngay trong mệnh đề SELECT.",
            },
            {
              title: "{項目名|こうもくめい}の{変更|へんこう} (AS)",
              titleVi: "Đặt bí danh cột (AS)",
              jp: "<code>SELECT 受注番号, 受注合計*1.1 AS 受注合計(税込) FROM 受注</code><br>{表示|ひょうじ}させたい{項目名|こうもくめい}を{任意|にんい}に{変更|へんこう}できる。",
              vi: "Dùng từ khóa AS sau biểu thức/cột để đổi tên cột hiển thị ở kết quả.",
            },
          ]),
          `
    <div class="h5-paren">(1) ${parseRuby("{項目|こうもく}の{検索|けんさく}")} <span class="vi-text" style="display:inline;border:none;">(Truy vấn các cột - Trang 211–212)</span></div>
    ${renderBilingual("ここでは、{次|つぎ}の{表|ひょう}「{受注|じゅちゅう}」に{対|たい}して{検索|けんさく}を{実行|じっこう}することを{前提|ぜんてい}に{説明|せつめい}します。", "Giả sử thực hiện truy vấn trên bảng 「受注」 gồm 5 dòng (00001~00005, trong đó dòng 00005 có 受注合計 bị NULL):")}
    <div class="diagram-card" style="text-align:left;font-size:0.8rem;">
      <strong>● すべての項目の検索 (Chọn tất cả cột):</strong> <code>SELECT * FROM 受注</code> → Trả về đủ 4 cột và 5 dòng.<br><br>
      <strong>● 特定の項目の検索 (Chọn cột cụ thể):</strong> <code>SELECT 受注番号, 受注合計 FROM 受注</code> → Chỉ lấy 2 cột.<br><br>
      <strong>● 計算結果の表示 (Hiển thị kết quả tính toán):</strong> <code>SELECT 受注番号, 受注合計*1.1 FROM 受注</code> → Nhân 1.1 (dòng 00005 NULL nhân vẫn ra NULL).<br><br>
      <strong>● ひとつの項目で重複するデータを除いた検索 (Loại trùng 1 cột với DISTINCT):</strong><br>
      <code>SELECT DISTINCT 受注年月日 FROM 受注</code> → Chỉ còn 3 ngày duy nhất: <code>2025/04/01, 2025/04/02, 2025/04/05</code>.<br><br>
      <strong>● 複数の項目で重複するデータを除いた検索 (Loại trùng tổ hợp nhiều cột):</strong><br>
      <code>SELECT DISTINCT 受注年月日, 顧客番号 FROM 受注</code> → Chỉ loại bỏ cặp (<code>2025/04/05, 1001</code>) bị lặp, còn lại 4 dòng.
    </div>
    `,
        ),

        // ---- PAGE 213-215 (SPREAD) ----
        buildPage(
          "213-215",
          "even",
          `<div class="sanko-box"><div class="sanko-tag">Lưu ý giá trị NULL</div><p style="font-size:0.83rem;">Không được viết <code>= NULL</code> hay <code>&lt;&gt; NULL</code>! Kiểm tra rỗng bắt buộc phải dùng từ khóa <strong>IS NULL</strong> hoặc <strong>IS NOT NULL</strong>.</p></div>`,
          `
    <div class="h5-paren">(2) ${parseRuby("{条件|じょうけん}を{指定|してい}したデータの{検索|けんさく}")} <span class="vi-text" style="display:inline;border:none;">(Truy vấn có điều kiện - WHERE, Trang 213–215)</span></div>
    ${renderBilingual("データを{絞|しぼ}り{込|こ}む{条件|じょうけん}を{指定|してい}して{検索|けんさく}する{場合|ばあい}は、「WHERE」を{指定|してい}します。{比較演算子|ひかくえんざんし}、{論理演算子|ろんりえんざんし}、{述語|じゅつご}を{使|つか}って{記述|きじゅつ}できます。", "Dùng mệnh đề WHERE kết hợp toán tử so sánh, toán tử logic và vị từ để lọc bản ghi:")}

    ${renderTable(
      [
        "{分類|ぶんるい}",
        "{項目|こうもく}",
        "{説明|せつめい}・{使用例|しようれい}",
      ],
      ["Nhóm", "Toán tử / Vị từ", "Ý nghĩa & Ví dụ"],
      [
        [
          { jp: "{比較演算子|ひかくえんざんし}", vi: "So sánh" },
          {
            jp: "<code>=</code>, <code>&lt;&gt;</code>, <code>&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>&lt;=</code>",
            vi: "=, <>, >, <, >=, <=",
          },
          {
            jp: "{等|ひと}しい(=)、{等|ひと}しくない(&lt;&gt;)、より{大|おお}きい(&gt;)、より{小|ちい}さい(&lt;)、{以上|いじょう}(&gt;=)、{以下|いか}(&lt;=)。{例|たと}：<code>数量&lt;&gt;1</code>",
            vi: "So sánh bằng, khác (<>), lớn hơn, nhỏ hơn, >=, <=.",
          },
        ],
        [
          { jp: "{論理演算子|ろんりえんざんし}", vi: "Logic" },
          {
            jp: "<code>AND</code>, <code>OR</code>, <code>NOT</code>",
            vi: "AND, OR, NOT",
          },
          {
            jp: "{両方|りょうほう}を{満|み}たす(AND)、いずれかを{満|み}たす(OR)、でない(NOT)。",
            vi: "VÀ (thỏa cả 2), HOẶC (thỏa ít nhất 1), PHỦ ĐỊNH.",
          },
        ],
        [
          { jp: "{述語|じゅつご}", vi: "Vị từ (Predicate)" },
          {
            jp: "<code>IS NULL</code> / <code>IS NOT NULL</code>",
            vi: "IS NULL / IS NOT NULL",
          },
          {
            jp: "NULLである / NULLでないレコードを{検索|けんさく}する。",
            vi: "Tìm bản ghi bị rỗng NULL hoặc không rỗng.",
          },
        ],
        [
          { jp: "{述語|じゅつご}", vi: "Vị từ" },
          { jp: "<code>BETWEEN 値1 AND 値2</code>", vi: "BETWEEN v1 AND v2" },
          {
            jp: "{値|あたい}1{以上|いじょう}、{値|あたい}2{以下|いか}のレコードを{検索|けんさく}する。",
            vi: "Tìm giá trị nằm trong đoạn [giá trị 1, giá trị 2].",
          },
        ],
        [
          { jp: "{述語|じゅつご}", vi: "Vị từ" },
          { jp: "<code>IN(値1, 値2)</code>", vi: "IN(v1, v2)" },
          {
            jp: "{値|あたい}1または{値|あたい}2のレコードを{検索|けんさく}する。",
            vi: "Tìm giá trị khớp với một trong các phần tử trong danh sách.",
          },
        ],
        [
          { jp: "{述語|じゅつご}", vi: "Vị từ" },
          { jp: "<code>LIKE '条件文字列'</code>", vi: "LIKE 'mẫu'" },
          {
            jp: "ワイルドカード(<code>%</code>は0{文字以上|もじいじょう}、<code>_</code>は{任意|にんい}の1{文字|もじ})で{検索|けんさく}する。",
            vi: "Tìm gần đúng theo mẫu ký tự (%: chuỗi bất kỳ, _: đúng 1 ký tự bất kỳ).",
          },
        ],
      ],
    )}

    <div class="diagram-card" style="text-align:left;font-size:0.8rem;">
      <strong>Các ví dụ thực hành WHERE (Trang 214–215):</strong><br>
      • <code>SELECT * FROM 受注 WHERE 顧客番号='1001'</code> → Lấy 3 đơn của khách 1001 (00001, 00004, 00005).<br>
      • <code>SELECT * FROM 受注 WHERE 顧客番号='1001' AND 受注合計&gt;600000</code> → Chỉ lấy đơn 00001 (640,000).<br>
      • <code>SELECT * FROM 受注 WHERE 顧客番号='1001' OR 受注合計&gt;=600000</code> → Lấy đơn 00001, 00003, 00004, 00005.<br>
      • <code>SELECT * FROM 受注 WHERE NOT 顧客番号='1001'</code> → Tương đương <code>顧客番号&lt;&gt;'1001'</code> (lấy 00002, 00003).<br>
      • <code>SELECT 受注番号, 受注合計 FROM 受注 WHERE 受注合計 IS NULL</code> → Lấy dòng <code>00005</code>.<br>
      • <code>SELECT 受注番号, 受注合計 FROM 受注 WHERE 受注合計 IS NOT NULL</code> → Lấy 4 dòng <code>00001~00004</code>.
    </div>
    `,
        ),
      ]);
;
// ============== 3-3 DATABASE - PART 7 (pp. 216-226: 3-3-7 SQL Part B + Quiz 3-3) ==============
      window.registerChapterModule(
        "content-3-3",
        [
          // ---- PAGE 216-217 (SPREAD) ----
          buildPage(
            "216-217",
            "odd",
            renderSanko([
              {
                title: "ワイルドカード",
                titleVi: "Ký tự đại diện (Wildcard)",
                jp: "<code>%</code> (0{文字以上|もじいじょう}の{任意|にんい}の{文字列|もじれつ}。<code>*</code>と{同|おな}じ)、<code>_</code> ({任意|にんい}の1{文字|もじ}。<code>?</code>と{同|おな}じ)。{例|たと}：<code>{東京都|とうきょうと}_{区|く}</code>は「{東京都港区|とうきょうとみなとく}」に{一致|いっち}するが「{東京都品川区|とうきょうとしながわく}」には{一致|いっち}しない。",
                vi: "% (hoặc *) đại diện chuỗi bất kỳ độ dài ≥ 0; _ (hoặc ?) đại diện đúng 1 ký tự bất kỳ.",
              },
              {
                title: "INNER JOIN",
                titleVi: "Kết nối trong (INNER JOIN)",
                jp: "<code>SELECT 項目名1, 項目名2, ... FROM 表名1 INNER JOIN 表名2 ON 表名1.項目名=表名2.項目名</code>",
                vi: "Viết câu lệnh kết nối 2 bảng bằng cú pháp INNER JOIN ... ON thay cho phép bằng trong WHERE.",
              },
            ]),
            `
    <div class="diagram-card" style="text-align:left;font-size:0.81rem;">
      <div class="diagram-title">${parseRuby("BETWEEN・IN・NOT IN・LIKEの{例|れい}")} / Ví dụ trang 216–217</div>
      • <strong>BETWEEN (Trong khoảng):</strong> <code>SELECT 受注番号, 受注合計 FROM 受注 WHERE 受注合計 BETWEEN 600000 AND 1000000</code><br>
      <span style="color:#475569;">(Tương đương <code>受注合計&gt;=600000 AND 受注合計&lt;=1000000</code> → Trả về 00001: 640,000 và 00003: 600,000)</span><br><br>
      • <strong>IN (Thuộc danh sách):</strong> <code>SELECT 受注番号, 受注合計 FROM 受注 WHERE 受注番号 IN('00001', '00004')</code><br>
      <span style="color:#475569;">(Tương đương <code>受注番号='00001' OR 受注番号='00004'</code>)</span><br><br>
      • <strong>NOT IN (Không thuộc danh sách):</strong> <code>SELECT 受注番号, 受注合計 FROM 受注 WHERE 受注番号 NOT IN('00001', '00004')</code><br>
      <span style="color:#475569;">(Trả về 00002, 00003, 00005)</span><br><br>
      • <strong>LIKE (Khớp chuỗi một phần):</strong><br>
      <code>SELECT 商品番号, 商品名 FROM 商品 WHERE 商品名 LIKE 'ラ__'</code> → <code>S05 | ラジオ</code> (bắt đầu bằng ラ và sau đó có đúng 2 ký tự)<br>
      <code>SELECT 商品番号, 商品名 FROM 商品 WHERE 商品名 LIKE '%液晶%'</code> → <code>A01 | テレビ(液晶大型)</code>, <code>A11 | テレビ(液晶小型)</code>
    </div>

    <div class="h5-paren">(3) ${parseRuby("{表|ひょう}の{結合|けつごう}")} <span class="vi-text" style="display:inline;border:none;">(Kết nối bảng - Table Join)</span></div>
    ${renderBilingual("{関連|かんれん}のある{表同士|ひょうどうし}を{結合|けつごう}する{場合|ばあい}は、「WHERE」に{結合条件|けつごうじょうけん}を{指定|してい}します。", "Khi kết nối các bảng liên quan, ta chỉ định điều kiện nối ở WHERE (hoặc dùng INNER JOIN):")}
    <div class="red-box" style="font-family:monospace;font-size:0.84rem;">
      <strong>SELECT 項目名1, 項目名2, ... FROM 表名1, 表名2<br>WHERE 表名1.項目名=表名2.項目名</strong>
    </div>
    `,
          ),

          // ---- PAGE 218 (EVEN) ----
          buildPage(
            218,
            "even",
            renderSanko([
              {
                title: "{相関名|そうかんめい}",
                titleVi: "Tên tương quan / Bí danh bảng (Alias)",
                jp: "{表名|ひょうめい}が{長|なが}いときや、WHEREやGROUPの{中|なか}で{何度|なんど}も{同|おな}じ{表名|ひょうめい}を{使用|しよう}する{場合|ばあい}などに、{表|ひょう}に{付|つ}ける{別名|べつめい}のこと。<code>FROM 受注 AS X, 顧客 AS Y WHERE X.顧客番号=Y.顧客番号</code> (ASは{省略|しょうりゃく}が{可能|かのう})。",
                vi: "Đặt tên ngắn gọn cho bảng trong FROM (từ khóa AS có thể lược bỏ) để viết gọn điều kiện.",
              },
              {
                title: "INNER JOINによる3{表結合|ひょうけつごう}",
                titleVi: "Nối nhiều bảng bằng INNER JOIN",
                jp: "3つ{以上|いじょう}の{表|ひょう}を{結合|けつごう}する{場合|ばあい}は、カッコで{囲|かこ}んで{記述|きじゅつ}する。",
                vi: "Khi nối từ 3 bảng trở lên bằng INNER JOIN thì dùng dấu ngoặc đơn nhóm lại.",
              },
              {
                title: "ソートマージ{結合法|けつごうほう}",
                titleVi: "Thuật toán nối Sort-Merge Join",
                jp: "{結合|けつごう}する{項目名|こうもくめい}({結合|けつごう}キー)の{値|あたい}で、{各表|かくひょう}のデータを{並|なら}べ{替|か}えておき、{先頭|せんとう}から{順|じゅん}に{結合|けつごう}していく{手法|しゅほう}のこと。",
                vi: "Sắp xếp dữ liệu các bảng theo khóa nối rồi quét từ đầu ghép nối tuần tự.",
              },
            ]),
            `
    <div class="diagram-card" style="text-align:left;font-size:0.8rem;">
      <strong>● 2つの表の結合 (Nối 2 bảng 受注 và 顧客):</strong><br>
      <code>SELECT 受注番号, 受注.顧客番号, 顧客名 FROM 受注, 顧客 WHERE 受注.顧客番号=顧客.顧客番号</code><br>
      <span style="color:#475569;">※Khi nhiều bảng có cột trùng tên (顧客番号), bắt buộc viết <code>TênBảng.TênCột</code>.</span><br><br>
      <strong>● 3つ以上の表の結合 (Nối 4 bảng 受注, 顧客, 受注明細, 商品):</strong><br>
      <code>SELECT 受注.受注番号, 受注.顧客番号, 顧客名, 受注明細.商品番号, 商品名, 単価, 数量, 受注小計 FROM 受注, 顧客, 受注明細, 商品 WHERE 受注.顧客番号=顧客.顧客番号 AND 受注.受注番号=受注明細.受注番号 AND 受注明細.商品番号=商品.商品番号</code>
    </div>

    <div class="h5-paren">(4) データの${parseRuby("{集計|しゅうけい}")} <span class="vi-text" style="display:inline;border:none;">(Tổng hợp dữ liệu - Aggregate Functions)</span></div>
    ${renderBilingual("{項目|こうもく}のデータの{個数|こすう}や{平均|へいきん}などを{計算|けいさん}する{場合|ばあい}は、「{集合関数|しゅうごうかんすう}」を{使|つか}います。{集合関数|しゅうごうかんすう}は、「{集約関数|しゅうやくかんすう}」ともいいます。", "Để đếm số dòng, tính tổng, trung bình... ta dùng “Hàm tập hợp (Aggregate Function)”: SELECT 集合関数(項目名) FROM 表名")}
    `,
          ),

          // ---- PAGE 219-220 (SPREAD) ----
          buildPage(
            "219-220",
            "odd",
            renderSanko([
              {
                title: "COUNT({項目名|こうもくめい})の{指定|してい}",
                titleVi: "Lưu ý khi dùng COUNT(tên_cột)",
                jp: "COUNTに{項目名|こうもくめい}を{指定|してい}した{場合|ばあい}は、その{項目|こうもく}がNULLのレコードを{数|かぞ}えない。<code>SELECT COUNT(受注合計) FROM 受注</code> → 実行結果: <strong>4</strong>",
                vi: "COUNT(*) đếm mọi dòng kể cả NULL (ra 5); nhưng COUNT(受注合計) bỏ qua dòng NULL (chỉ ra 4).",
              },
            ]),
            `
    ${renderTable(
      [
        "{項目|こうもく}",
        "{説明|せつめい}",
        "{使用例|しようれい} (Kết quả trên bảng 受注 5 dòng)",
      ],
      ["Hàm", "Giải thích", "Ví dụ & Kết quả"],
      [
        [
          { jp: "COUNT", vi: "Đếm số dòng" },
          {
            jp: "{検索結果|けんさくけっか}の{行数|ぎょうすう}を{数|かぞ}える。",
            vi: "COUNT(*) đếm tất cả dòng; COUNT(cột) bỏ qua NULL.",
          },
          {
            jp: "<code>COUNT(*)</code> → 5 / <code>COUNT(受注合計)</code> → 4",
            vi: "5 dòng / 4 dòng khác NULL",
          },
        ],
        [
          { jp: "SUM({項目名|こうもくめい})", vi: "Tính tổng" },
          {
            jp: "{項目|こうもく}の{値|あたい}の{合計値|ごうけいち}を{求|もと}める。",
            vi: "Tính tổng các giá trị khác NULL.",
          },
          {
            jp: "<code>SELECT SUM(受注合計) FROM 受注</code> → 1,761,000",
            vi: "Tổng = 1,761,000",
          },
        ],
        [
          { jp: "AVG({項目名|こうもくめい})", vi: "Tính trung bình" },
          {
            jp: "{項目|こうもく}の{値|あたい}の{平均値|へいきんち}を{求|もと}める。",
            vi: "Tính trung bình (chỉ chia cho số dòng khác NULL!).",
          },
          {
            jp: "<code>SELECT AVG(受注合計) FROM 受注</code> → 440,250",
            vi: "1,761,000 ÷ 4 = 440,250",
          },
        ],
        [
          { jp: "MAX({項目名|こうもくめい})", vi: "Giá trị lớn nhất" },
          {
            jp: "{項目|こうもく}の{値|あたい}の{最大値|さいだいち}を{求|もと}める。",
            vi: "Tìm giá trị lớn nhất.",
          },
          {
            jp: "<code>SELECT MAX(受注合計) FROM 受注</code> → 640,000",
            vi: "640,000",
          },
        ],
        [
          { jp: "MIN({項目名|こうもくめい})", vi: "Giá trị nhỏ nhất" },
          {
            jp: "{項目|こうもく}の{値|あたい}の{最小値|さいしょうち}を{求|もと}める。",
            vi: "Tìm giá trị nhỏ nhất.",
          },
          {
            jp: "<code>SELECT MIN(受注合計) FROM 受注</code> → 3,000",
            vi: "3,000",
          },
        ],
      ],
    )}
    ${renderBilingual("※{集合関数|しゅうごうかんすう}SUM、AVG、MAX、MINは、{項目|こうもく}の{値|あたい}がNULLのレコードを{集計対象|しゅうけいたいしょう}としません。", "※Các hàm SUM, AVG, MAX, MIN đều bỏ qua các bản ghi có giá trị NULL khi tính toán.")}

    <div class="h5-paren">(5) データのグループ${parseRuby("{化|か}")} <span class="vi-text" style="display:inline;border:none;">(Nhóm dữ liệu - GROUP BY &amp; HAVING)</span></div>
    ${renderBilingual("{項目|こうもく}ごとの{合計|ごうけい}などを{求|もと}める{場合|ばあい}は、{集合関数|しゅうごうかんすう}と「GROUP BY」を{組|く}み{合|あ}わせて{指定|してい}します。GROUP BYは{項目|こうもく}ごとにデータをグループ{化|か}します。さらに、{集合関数|しゅうごうかんすう}で{求|もと}めた{値|あたい}を{絞|しぼ}り{込|こ}む{場合|ばあい}は「HAVING」を{指定|してい}します。", "Dùng GROUP BY để gom nhóm dữ liệu theo cột, và dùng HAVING để lọc điều kiện trên các nhóm đã tính hàm tập hợp.")}
    <div class="red-box" style="font-family:monospace;font-size:0.84rem;">
      <strong>SELECT 項目名, ... FROM 表名 [WHERE ...]<br>
      GROUP BY 項目名, ...<br>
      HAVING グループ化したデータの検索条件</strong>
    </div>
    `,
          ),

          // ---- PAGE 221-222 (SPREAD) ----
          buildPage(
            "221-222",
            "even",
            renderSanko([
              {
                title: "ASC",
                titleVi: "Sắp xếp tăng dần",
                jp: "「Ascending」の{略|りゃく}。",
                vi: "Viết tắt của Ascending (Tăng dần).",
              },
              {
                title: "DESC",
                titleVi: "Sắp xếp giảm dần",
                jp: "「Descending」の{略|りゃく}。",
                vi: "Viết tắt của Descending (Giảm dần).",
              },
            ]),
            `
    <div class="diagram-card" style="text-align:left;font-size:0.8rem;">
      <strong>● 項目ごとにグループ化して表示 (Nhóm theo ngày đặt hàng):</strong><br>
      <code>SELECT 受注年月日, COUNT(*), SUM(受注合計) FROM 受注 GROUP BY 受注年月日</code><br>
      → <code>2025/04/01 | 1 | 640,000</code>; <code>2025/04/02 | 2 | 1,118,000</code>; <code>2025/04/05 | 1 | 3,000</code><br><br>
      <strong>● 項目ごとにグループ化して条件を絞り込んで表示 (Lọc nhóm có tổng &gt; 1,000,000):</strong><br>
      <code>SELECT 受注年月日, COUNT(*), SUM(受注合計) FROM 受注 GROUP BY 受注年月日 HAVING SUM(受注合計)&gt;1000000</code><br>
      → Chỉ còn <code>2025/04/02 | 2 | 1,118,000</code>
    </div>

    <div class="h5-paren">(6) データの${parseRuby("{並|なら}べ{替|か}え")} <span class="vi-text" style="display:inline;border:none;">(Sắp xếp kết quả - ORDER BY)</span></div>
    ${renderBilingual("{検索|けんさく}した{結果|けっか}を{並|なら}べ{替|か}える(ソートする){場合|ばあい}は、「ORDER BY」を{指定|してい}します。「ASC」を{指定|してい}すると{昇順|しょうじゅん}、「DESC」を{指定|してい}すると{降順|こうじゅん}に{並|なら}べ{替|か}えます(ASCまたはDESCの{指定|してい}を{省略|しょうりゃく}したときは、{昇順|しょうじゅん}で{並|なら}べ{替|か}える)。", "Dùng ORDER BY để sắp xếp: ASC là tăng dần (mặc định nếu bỏ trống), DESC là giảm dần.")}
    <div class="diagram-card" style="text-align:left;font-size:0.8rem;">
      • <code>SELECT 受注番号, 顧客番号, 受注合計 FROM 受注 ORDER BY 受注合計</code> → Xếp tăng dần theo 受注合計 (3,000 → 518,000 → 600,000 → 640,000).<br>
      • <code>SELECT 受注番号, 顧客番号, 受注合計 FROM 受注 ORDER BY 顧客番号 ASC, 受注合計 DESC</code> → Xếp tăng dần theo 顧客番号; nếu cùng 顧客番号 (1001) thì xếp giảm dần theo 受注合計 (640,000 trước 3,000).
    </div>

    <div class="h5-paren">(7) ${parseRuby("{副問合|ふくとあわ}せ")} <span class="vi-text" style="display:inline;border:none;">(Truy vấn con - Subquery)</span></div>
    ${renderBilingual("{検索条件|けんさくじょうけん}WHEREの{中|なか}でSELECT{文|ぶん}を{利用|りよう}できます。これを「{副問合|ふくとあわ}せ」といいます。ある{表|ひょう}を{検索|けんさく}した{結果|けっか}を{条件|じょうけん}に{指定|してい}する{場合|ばあい}に{使用|しよう}します。{副問合|ふくとあわ}せには、「{単一行副問合|たんいつぎょうふくとあわ}せ」と「{複数行副問合|ふくすうぎょうふくとあわ}せ」があります。", "Sử dụng câu SELECT lồng bên trong mệnh đề WHERE gọi là “Truy vấn con (Subquery)”, gồm loại trả về 1 dòng và loại trả về nhiều dòng.")}
    `,
          ),

          // ---- PAGE 223-226 (SPREAD) ----
          buildPage(
            "223-226",
            "odd",
            renderSanko([
              {
                title: "{副問合|ふくとあわ}せのエラー",
                titleVi: "Lỗi thường gặp ở truy vấn con",
                jp: "{副問合|ふくとあわ}せの{結果|けっか}が2{件以上|けんいじょう}になるとき、WHEREで{指定|してい}する{項目名|こうもくめい}と「=」で{連結|れんけつ}すると{実行時|じっこうじ}にエラーとなる。{副問合|ふくとあわ}せの{結果|けっか}の{件数|けんすう}が{不明|ふめい}のときには「IN」を{指定|してい}するとよい。",
                vi: "Nếu truy vấn con trả về từ 2 dòng trở lên mà nối bằng dấu 「=」 sẽ bị lỗi! Hãy dùng 「IN」 khi có nhiều dòng hoặc chưa rõ số dòng.",
              },
            ]),
            `
    <div class="diagram-card" style="text-align:left;font-size:0.8rem;">
      <strong>● 単一行副問合せ (Truy vấn con 1 dòng — dùng dấu <code>=</code>):</strong><br>
      <code>SELECT * FROM 顧客 WHERE 顧客番号=(SELECT 顧客番号 FROM 受注 WHERE 受注番号='00001')</code> → <code>1001 | 株式会社冨田貿易 ...</code><br><br>
      <strong>● 複数行副問合せ (Truy vấn con nhiều dòng — dùng <code>IN</code>):</strong><br>
      <code>SELECT * FROM 顧客 WHERE 顧客番号 IN(SELECT 顧客番号 FROM 受注 WHERE 受注合計&gt;=600000)</code> → <code>1001</code> và <code>1003</code>.
    </div>

    <div class="h5-paren">(8) ${parseRuby("{相関副問合|そうかんふくとあわ}せ")} <span class="vi-text" style="display:inline;border:none;">(Truy vấn con tương quan - EXISTS / NOT EXISTS)</span></div>
    ${renderBilingual("「{相関副問合|そうかんふくとあわ}せ」とは、{副問合|ふくとあわ}せを{使|つか}うことによって、{複数|ふくすう}の{表|ひょう}を{比較|ひかく}して{一致|いっち}するまたは{一致|いっち}しないレコードを{検索|けんさく}することです。", "Dùng EXISTS (tồn tại bản ghi khớp) hoặc NOT EXISTS (không tồn tại bản ghi khớp) để đối chiếu giữa 2 bảng (trang 224–225):")}
    <div class="diagram-card" style="text-align:left;font-size:0.8rem;">
      • <strong>EXISTS (Có mặt trong bảng 受注明細):</strong><br>
      <code>SELECT 商品番号, 商品名 FROM 商品 WHERE EXISTS (SELECT * FROM 受注明細 WHERE 商品.商品番号=受注明細.商品番号)</code> → <code>A01, A11, G02, S05</code>.<br><br>
      • <strong>NOT EXISTS (Chưa từng được đặt trong bảng 受注明細):</strong><br>
      <code>SELECT 商品番号, 商品名 FROM 商品 WHERE NOT EXISTS (SELECT * FROM 受注明細 WHERE 商品.商品番号=受注明細.商品番号)</code> → <code>Z01 (冷蔵庫), Z11 (エアコン)</code>.
    </div>

    <div class="h4-num"><span class="circle-num">4</span><span>${parseRuby("{更新系|こうしんけい}のデータ{操作|そうさ}")} <span class="vi-text" style="border:none;font-weight:600;">(Thao tác cập nhật dữ liệu - INSERT &amp; UPDATE, Trang 225–226)</span></span></div>
    ${renderBilingual("{表|ひょう}のデータを{挿入|そうにゅう}や{更新|こうしん}、{削除|さくじょ}する{場合|ばあい}は、DMLの{次|つぎ}のような{構文|こうぶん}を{使|つか}います。", "Để chèn, cập nhật, xóa dữ liệu, dùng các câu lệnh DML:")}
    <div class="red-box" style="font-family:monospace;font-size:0.83rem;">
      <strong>(1) 挿入 (INSERT文):</strong><br>
      INSERT INTO 表名(項目名1, ...) VALUES(データ1, ...)<br>
      <span style="font-family:sans-serif;font-size:0.79rem;color:#475569;">• Đủ mọi cột có thể bỏ tên cột: <code>INSERT INTO 顧客 VALUES('2001','株式会社こあら百貨店','埼玉県入間市東町1-XX','04-2119-XXXX')</code><br>• Chỉ nhập một số cột (cột còn lại tự nhận NULL): <code>INSERT INTO 顧客(顧客番号, 顧客名) VALUES('2001','株式会社こあら百貨店')</code></span><br><br>
      <strong>(2) 更新 (UPDATE文):</strong><br>
      UPDATE 表名 SET 項目名1=更新するデータ1, 項目名2=更新するデータ2 ... [WHERE 更新する条件]<br>
      <span style="font-family:sans-serif;font-size:0.79rem;color:#475569;">※Nếu bỏ qua mệnh đề <code>WHERE</code> thì <strong>tất cả</strong> các dòng trong bảng đều bị cập nhật!</span>
    </div>
    `,
          ),
        ],
        {
          id: "quiz-3-3",
          title:
            "Bài tập tương tác tổng hợp 3-3 (データベース / Cơ sở dữ liệu)",
          data: [
            {
              qJp: "データの{重複|ちょうふく}をなくすための{第|だい}2{正規化|せいきか}では、どのような{項目|こうもく}を{別|べつ}の{表|ひょう}に{分割|ぶんかつ}しますか？",
              qVi: "Trong Chuẩn hóa mức 2 (2NF), những cột nào được tách sang bảng mới?",
              opts: [
                {
                  jp: "{繰|く}り{返|かえ}し{項目|こうもく}",
                  vi: "Các mục lặp lại",
                },
                {
                  jp: "{主|しゅ}キーの{一部|いちぶ}によって{決|き}まる{項目|こうもく}",
                  vi: "Các cột chỉ phụ thuộc vào một phần của khóa chính",
                },
                {
                  jp: "{主|しゅ}キー{以外|いがい}の{項目|こうもく}によって{決|き}まる{項目|こうもく}",
                  vi: "Các cột phụ thuộc vào cột không phải khóa chính",
                },
                {
                  jp: "{計算|けいさん}によって{導出|どうしゅつ}される{項目|こうもく}",
                  vi: "Các cột tính toán dẫn xuất",
                },
              ],
              ans: 1,
              expJp:
                "1NF={繰|く}り{返|かえ}し{項目|こうもく}・{導出項目|どうしゅつこうもく}の{排除|はいじょ}、2NF={部分関数従属|ぶぶんかんすうじゅうぞく}({主|しゅ}キーの{一部|いちぶ}で{決|き}まる)、3NF={推移関数従属|すいいかんすうじゅうぞく}({主|しゅ}キー{以外|いがい}で{決|き}まる)です。",
              expVi:
                "1NF: bỏ lặp/dẫn xuất; 2NF: tách phụ thuộc bộ phận vào 1 phần khóa chính; 3NF: tách phụ thuộc bắc cầu qua cột ngoài khóa chính.",
            },
            {
              qJp: "トランザクションのACID{特性|とくせい}のうち、「{障害|しょうがい}が{発生|はっせい}しても{正|ただ}しく{完了|かんりょう}したトランザクションの{結果|けっか}は{失|うしな}われない」という{特性|とくせい}はどれですか？",
              qVi: "Trong tính chất ACID, đặc tính “Kết quả giao dịch đã hoàn tất đúng sẽ không bị mất kể cả khi có sự cố” là gì?",
              opts: [
                { jp: "Atomicity ({原子性|げんしせい})", vi: "Tính nguyên tử" },
                {
                  jp: "Consistency ({一貫性|いっかんせい})",
                  vi: "Tính nhất quán",
                },
                { jp: "Isolation ({独立性|どくりつせい})", vi: "Tính độc lập" },
                {
                  jp: "Durability ({耐久性|たいきゅうせい})",
                  vi: "Tính bền vững",
                },
              ],
              ans: 3,
              expJp:
                "Durability({耐久性|たいきゅうせい})は、コミット{済|ずみ}のデータが{障害|しょうがい}でも{消|き}えないことを{保証|ほしょう}します。",
              expVi:
                "Durability (Tính bền vững) đảm bảo dữ liệu đã Commit không bị mất sau sự cố.",
            },
            {
              qJp: "{システム障害|しすてむしょうがい}から{回復|かいふく}するウォームスタート{方式|ほうしき}において、チェックポイント{後|ご}にコミットされたトランザクションに{対|たい}して{行|おこな}う{処理|しょり}はどれですか？",
              qVi: "Trong phương thức Warm Start phục hồi sau lỗi hệ thống, xử lý nào áp dụng cho giao dịch đã Commit sau Checkpoint?",
              opts: [
                {
                  jp: "ロールバック ({更新前情報|こうしんまえじょうほう}を{使用|しよう})",
                  vi: "Rollback (dùng dữ liệu trước cập nhật)",
                },
                {
                  jp: "ロールフォワード ({更新後情報|こうしんごじょうほう}を{使用|しよう})",
                  vi: "Rollforward (dùng dữ liệu sau cập nhật)",
                },
                { jp: "{何|なに}もしない", vi: "Không làm gì cả" },
                {
                  jp: "データベースの{初期化|しょきか}",
                  vi: "Khởi tạo lại toàn bộ CSDL",
                },
              ],
              ans: 1,
              expJp:
                "コミット{済|ずみ}でまだディスクに{反映|はんえい}されていない{可能性|かのうせい}があるトランザクションは、ログの{更新後情報|こうしんごじょうほう}を{使|つか}ってロールフォワードで{再処理|さいしょり}します。",
              expVi:
                "Giao dịch đã Commit sau Checkpoint được Rollforward bằng 更新後情報 để ghi lại vào CSDL.",
            },
            {
              qJp: "2つの{表|ひょう}の{共通|きょうつう}するレコードだけを{取|と}り{出|だ}す{集合演算|しゅうごうえんざん}はどれですか？",
              qVi: "Phép toán tập hợp nào chỉ lấy ra các bản ghi cùng tồn tại ở cả hai bảng?",
              opts: [
                { jp: "{和|わ}", vi: "Hợp (Union)" },
                { jp: "{差|さ}", vi: "Hiệu (Difference)" },
                {
                  jp: "{積|せき}({共通|きょうつう})",
                  vi: "Giao (Intersection)",
                },
                {
                  jp: "{直積|ちょくせき}",
                  vi: "Tích Đề-các (Cartesian Product)",
                },
              ],
              ans: 2,
              expJp:
                "{積|せき}({共通|きょうつう})は、2つの{表|ひょう}の{両方|りょうほう}に{含|ふく}まれるレコードを{取|と}り{出|だ}します。",
              expVi:
                "Phép Giao (積) lấy các bản ghi xuất hiện đồng thời ở cả hai bảng.",
            },
            {
              qJp: "SQLにおいて、GROUP BYでグループ{化|か}した{結果|けっか}に{対|たい}して{条件|じょうけん}を{絞|しぼ}り{込|こ}む{句|く}はどれですか？",
              qVi: "Trong SQL, mệnh đề nào dùng để lọc điều kiện trên các nhóm đã gom bởi GROUP BY?",
              opts: [
                { jp: "WHERE", vi: "WHERE" },
                { jp: "HAVING", vi: "HAVING" },
                { jp: "ORDER BY", vi: "ORDER BY" },
                { jp: "DISTINCT", vi: "DISTINCT" },
              ],
              ans: 1,
              expJp:
                "WHEREはグループ{化前|かまえ}の{行|ぎょう}の{絞|しぼ}り{込|こ}み、HAVINGはGROUP BYでグループ{化|か}した{後|あと}の{絞|しぼ}り{込|こ}みに{使|つか}います。",
              expVi:
                "WHERE lọc từng dòng trước khi gom nhóm; HAVING lọc sau khi đã gom nhóm bằng GROUP BY.",
            },
            {
              qJp: "{表|ひょう}「{受注|じゅちゅう}」に5{件|けん}のレコードがあり、うち1{件|けん}だけ「{受注合計|じゅちゅうごうけい}」がNULLであるとき、<code>SELECT COUNT(受注合計) FROM 受注</code> の{結果|けっか}はいくつになりますか？",
              qVi: "Bảng 受注 có 5 dòng, trong đó 1 dòng có cột 受注合計 là NULL. Kết quả của SELECT COUNT(受注合計) FROM 受注 là bao nhiêu?",
              opts: [
                { jp: "5", vi: "5" },
                { jp: "4", vi: "4" },
                { jp: "1", vi: "1" },
                { jp: "エラーになる", vi: "Báo lỗi" },
              ],
              ans: 1,
              expJp:
                "<code>COUNT(*)</code>はNULLも{数|かぞ}えて5になりますが、<code>COUNT(項目名)</code>はNULLを{除外|じょがい}するため4になります。",
              expVi:
                "COUNT(*) đếm ra 5, còn COUNT(tên_cột) bỏ qua NULL nên đếm ra 4.",
            },
          ],
        },
      );

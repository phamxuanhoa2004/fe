// ============== 1. RUBY / FURIGANA PARSER ==============
      // Converts {漢字|かんじ} into <ruby>漢字<rt>かんじ</rt></ruby>
      function parseRuby(str) {
        if (!str) return "";
        return str.replace(
          /\{([^|{}]+)\|([^|{}]+)\}/g,
          "<ruby>$1<rt>$2</rt></ruby>",
        );
      }

      function renderBilingual(jp, vi) {
        return (
          `<div class="jp-text">${parseRuby(jp)}</div>` +
          (vi ? `<div class="vi-text">${vi}</div>` : "")
        );
      }

      function renderSanko(items) {
        return items
          .map(
            (it) => `
    <div class="sanko-box">
      <div class="sanko-tag">参考 / Tham khảo</div>
      <div class="sanko-title">${parseRuby(it.title)}</div>
      ${it.titleVi ? `<div class="vi-text" style="font-weight:700;margin-bottom:4px;">${it.titleVi}</div>` : ""}
      ${it.bodyHtml ? it.bodyHtml : renderBilingual(it.jp, it.vi)}
    </div>
  `,
          )
          .join("");
      }

      function renderTable(headersJp, headersVi, rows) {
        const ths = headersJp
          .map(
            (h, i) =>
              `<th><div class="jp-text">${parseRuby(h)}</div><div class="vi-text" style="color:#e5e7eb;border:none;padding:0;font-size:0.82em;">${headersVi[i]}</div></th>`,
          )
          .join("");
        const trs = rows
          .map(
            (r) =>
              `<tr>${r.map((c) => `<td>${renderBilingual(c.jp, c.vi)}</td>`).join("")}</tr>`,
          )
          .join("");
        return `<table class="tb-table"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table>`;
      }

      function renderRedBox(items) {
        return `<div class="red-box"><ul>${items.map((it) => `<li>${renderBilingual(it.jp, it.vi)}</li>`).join("")}</ul></div>`;
      }

      function renderSteps(steps) {
        return `<div class="step-flow">${steps
          .map(
            (s) => `
    <div class="step-item">
      <div class="step-num">${s.num}</div>
      <div class="step-body">
        <div class="step-title">${parseRuby(s.titleJp)} <span class="vi-text" style="display:inline;border:none;padding-left:6px;">(${s.titleVi})</span></div>
        ${renderBilingual(s.jp, s.vi)}
      </div>
    </div>
  `,
          )
          .join("")}</div>`;
      }

      function buildPage(pageNum, parity, sidebarHtml, mainHtml) {
        return `
    <article class="book-page ${parity}">
      <div class="page-grid">
        <aside class="sidebar-col">${sidebarHtml}</aside>
        <div class="main-col">${mainHtml}</div>
      </div>
      <div class="page-num">${pageNum}</div>
    </article>
  `;
      }

      // ============== 2. COMPLETE DATA FOR 3-1 (pp.163-170) ==============
      const html31 = [
        // ---- PAGE 163 (ODD) ----
        buildPage(
          163,
          "odd",
          renderSanko([
            {
              title: "マークアップ{言語|げんご}",
              titleVi: "Ngôn ngữ đánh dấu (Markup Language)",
              jp: "→「1-2-5 マークアップ{言語|げんご}」",
              vi: "→ Xem mục 「1-2-5 Ngôn ngữ đánh dấu」",
            },
            {
              title: "ナビゲーション",
              titleVi: "Điều hướng (Navigation)",
              jp: "{情報|じょうほう}の{閲覧|えつらん}や{移動|いどう}を{手助|てだす}けする{仕組|しく}みのこと。Webページであればサイトマップ、{書籍|しょせき}であれば{目次|もくじ}や{索引|さくいん}などがナビゲーションにあたる。",
              vi: "Là cơ chế hỗ trợ việc xem và di chuyển giữa các thông tin. Nếu là trang Web thì sitemap (sơ đồ trang), còn nếu là sách thì mục lục hay bảng tra cứu chính là điều hướng.",
            },
          ]),
          `
    <div class="section-banner">
      <div class="section-num-box">3-1</div>
      <div class="section-title-box">
        <h2>ユーザーインタフェース</h2>
        <div class="vi-text" style="border:none;padding:0;font-weight:700;">Giao diện người dùng (User Interface)</div>
      </div>
    </div>

    <div class="sub-h3">3-1-1 ${parseRuby("{情報|じょうほう}アーキテクチャ")} <span class="vi-text" style="border:none;font-size:0.82em;">(Kiến trúc thông tin)</span></div>
    ${renderBilingual(
      "{人|ひと}の{目|め}に{触|ふ}れる{情報|じょうほう}は、ただ{羅列|られつ}すればよいものではありません。{収集|しゅうしゅう}した{情報|じょうほう}は、{利用者|りようしゃ}にとってわかりやすく{活用|かつよう}しやすいように{分類|ぶんるい}・{整理|せいり}して{発信|はっしん}していく{必要|ひつよう}があります。",
      "Thông tin tiếp xúc với mắt người không phải cứ liệt kê ra là được. Thông tin thu thập được cần phải được phân loại, sắp xếp và truyền tải sao cho dễ hiểu và dễ sử dụng đối với người dùng.",
    )}
    ${renderBilingual(
      "「{情報|じょうほう}アーキテクチャ」とは、{情報|じょうほう}を{構造化|こうぞうか}したり{組織化|そしきか}したりして、{分類|ぶんるい}・{整理|せいり}することです。『インフォメーションアーキテクチャ』ともいいます。{発信|はっしん}する{情報|じょうほう}をデザインする{方法|ほうほう}として、Webページなど{様々|さまざま}な{場面|ばめん}で{活用|かつよう}されています。",
      "“Kiến trúc thông tin (Information Architecture)” là việc cấu trúc hóa, tổ chức hóa thông tin để phân loại và sắp xếp. Còn gọi là Information Architecture. Đây là phương pháp thiết kế thông tin được phát đi, ứng dụng trong nhiều bối cảnh như trang Web, v.v.",
    )}

    <div class="diagram-card">
      <div class="diagram-title">${parseRuby("{情報|じょうほう}アーキテクチャの{イメージ|いめーじ}")} / Minh họa Kiến trúc thông tin</div>
      <svg viewBox="0 0 680 185" style="max-width:100%;height:auto;">
        <rect x="8" y="10" width="275" height="165" rx="10" fill="#f3f4f6" stroke="#cbd5e1"/>
        <text x="145" y="32" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">Chưa tổ chức (雑然) ❓</text>
        <text x="45" y="58" font-size="11">エアコン</text>
        <text x="120" y="48" font-size="11">キャンペーン</text>
        <text x="200" y="65" font-size="11">商品情報</text>
        <text x="65" y="88" font-size="11">会社概要</text>
        <text x="180" y="92" font-size="11">企業情報</text>
        <text x="25" y="115" font-size="11">プレスリリース</text>
        <text x="155" y="118" font-size="11">ニュース</text>
        <text x="105" y="142" font-size="11">事業内容</text>
        <text x="20" y="155" font-size="11">スマートフォン</text>
        <text x="220" y="152" font-size="11">PC</text>

        <path d="M295 92 L345 92 L345 80 L372 98 L345 116 L345 104 L295 104 Z" fill="#e66a5e"/>

        <rect x="382" y="10" width="290" height="165" rx="10" fill="#fff7ed" stroke="#fdba74"/>
        <text x="527" y="30" text-anchor="middle" font-size="12" font-weight="bold" fill="#16a34a">Đã cấu trúc &amp; tổ chức hóa ❗</text>
        <text x="398" y="52" font-size="11" font-weight="bold">商品情報 (SP)</text>
        <text x="415" y="70" font-size="10">├ PC</text>
        <text x="415" y="85" font-size="10">├ エアコン</text>
        <text x="415" y="100" font-size="10">└ スマートフォン</text>

        <text x="545" y="52" font-size="11" font-weight="bold">企業情報 (DN)</text>
        <text x="560" y="70" font-size="10">├ 会社概要</text>
        <text x="560" y="85" font-size="10">└ 事業内容</text>

        <text x="398" y="128" font-size="11" font-weight="bold">ニュース (Tin)</text>
        <text x="415" y="146" font-size="10">├ プレスリリース</text>
        <text x="415" y="161" font-size="10">└ キャンペーン</text>
      </svg>
    </div>

    <div class="h4-num"><span class="circle-num">1</span><span>${parseRuby("{情報|じょうほう}の{構造化|こうぞうか}")} <span class="vi-text" style="border:none;font-weight:600;">(Cấu trúc hóa thông tin)</span></span></div>
    ${renderBilingual(
      "「{情報|じょうほう}の{構造化|こうぞうか}」とは、{情報|じょうほう}に{構造|こうぞう}を{与|あた}えることです。{例|たと}えば、{飲食店|いんしょくてん}のデータを{管理|かんり}している{場合|ばあい}に、“ジャンル”、“{店舗名|てんぽめい}”、“{住所|じゅうしょ}”、“{電話番号|でんわばんごう}”などの{構造|こうぞう}を{指定|してい}すると、{利用者|りようしゃ}が{情報|じょうほう}を{検索|けんさく}しやすくなります。また、マークアップ{言語|げんご}のタグによって{情報|じょうほう}の{型|かた}を{定義|ていぎ}することも、{構造化|こうぞうか}のひとつです。",
      "“Cấu trúc hóa thông tin” là việc cung cấp cấu trúc cho thông tin. Ví dụ, khi quản lý dữ liệu nhà hàng, nếu chỉ định cấu trúc gồm “Thể loại”, “Tên cửa hàng”, “Địa chỉ”, “Số điện thoại”, người dùng sẽ dễ dàng tìm kiếm thông tin hơn. Ngoài ra, việc định nghĩa kiểu thông tin bằng thẻ của ngôn ngữ đánh dấu (HTML/XML) cũng là một hình thức cấu trúc hóa.",
    )}

    <div class="h4-num"><span class="circle-num">2</span><span>${parseRuby("{情報|じょうほう}の{組織化|そしきか}")} <span class="vi-text" style="border:none;font-weight:600;">(Tổ chức hóa thông tin)</span></span></div>
    ${renderBilingual(
      "「{情報|じょうほう}の{組織化|そしきか}」とは、{構造化|こうぞうか}した{情報|じょうほう}を{分類|ぶんるい}・{整理|せいり}することです。{組織化|そしきか}した{情報|じょうほう}の{塊|かたまり}・まとまりのことを「チャンク」、チャンクごとに{決|き}める{名前|なまえ}のことを「ラベル」といいます。{適切|てきせつ}に{分類|ぶんるい}することによって、あとから{見|み}てもわかりやすく{活用|かつよう}しやすくなります。",
      "“Tổ chức hóa thông tin” là phân loại và sắp xếp các thông tin đã được cấu trúc hóa. Một khối/nhóm thông tin được tổ chức gọi là “Chunk (チャンク)”, và tên đặt cho từng chunk gọi là “Label (ラベル)”. Nhờ phân loại hợp lý, về sau khi xem lại sẽ dễ hiểu và dễ sử dụng hơn.",
    )}
    ${renderBilingual(
      "{組織化|そしきか}する{方法|ほうほう}には「LATCH(ラッチ){法|ほう}」があります。LATCH{法|ほう}とは、{次|つぎ}の{名称|めいしょう}の{頭文字|かしらもじ}を{並|なら}べたものです。",
      "Phương pháp để tổ chức hóa có “Phương pháp LATCH”. Phương pháp LATCH là ghép chữ cái đầu của các tên gọi sau:",
    )}
    ${renderTable(
      ["{項目|こうもく} (LATCH)", "{意味|いみ}"],
      ["Mục (LATCH)", "Ý nghĩa"],
      [
        [
          { jp: "Location", vi: "Vị trí" },
          { jp: "{場所|ばしょ}や{位置|いち}", vi: "Địa điểm hoặc vị trí" },
        ],
        [
          { jp: "Alphabet", vi: "Bảng chữ cái" },
          {
            jp: "アルファベットや{五十音順|ごじゅうおんじゅん}",
            vi: "Thứ tự chữ cái Alphabet hoặc bảng 50 âm tiếng Nhật",
          },
        ],
        [
          { jp: "Time", vi: "Thời gian" },
          { jp: "{時間|じかん}", vi: "Thời gian" },
        ],
        [
          { jp: "Category", vi: "Phân loại" },
          { jp: "{分野|ぶんや}", vi: "Lĩnh vực / Phân loại" },
        ],
        [
          { jp: "Hierarchy", vi: "Phân cấp" },
          { jp: "{階層|かいそう}", vi: "Thứ bậc / Phân cấp" },
        ],
      ],
    )}
    `,
        ),

        // ---- PAGE 164 (EVEN) ----
        buildPage(
          164,
          "even",
          renderSanko([
            {
              title: "UI",
              titleVi: "Giao diện người dùng",
              jp: "「User Interface」の{略|りゃく}。",
              vi: "Viết tắt của 「User Interface」.",
            },
            {
              title: "GUI",
              titleVi: "Giao diện đồ họa người dùng",
              jp: "「Graphical User Interface」の{略|りゃく}。",
              vi: "Viết tắt của 「Graphical User Interface」.",
            },
            {
              title: "リストボックス",
              titleVi: "Hộp danh sách (List box)",
              jp: "1つ、または{複数|ふくすう}の{項目|こうもく}を{選択|せんたく}する。ラジオボタンやチェックボックスより{項目数|こうもくすう}が{多|おお}い{場合|ばあい}に{有効|ゆうこう}である。",
              vi: "Chọn một hoặc nhiều mục. Hữu hiệu khi số lượng mục nhiều hơn so với nút radio hoặc hộp kiểm.",
            },
            {
              title: "アイコン",
              titleVi: "Biểu tượng (Icon)",
              jp: "ファイルやディレクトリ(フォルダ)などを{表|あらわ}す{図柄|ずがら}のこと。ファイルを{選択|せんたく}したり、{読|よ}み{込|こ}んだりするときに{使|つか}う。",
              vi: "Hình vẽ biểu thị tệp tin hoặc thư mục (folder), v.v. Dùng khi chọn hoặc tải tệp.",
            },
            {
              title: "ポップアップメニュー",
              titleVi: "Menu bật lên (Pop-up menu)",
              jp: "{現在|げんざい}の{画面|がめん}の{内容|ないよう}を{維持|いじ}しながら、{画面|がめん}の{任意|にんい}の{位置|いち}に{表示|ひょうじ}するメニューのこと。「ショートカットメニュー」ともいう。",
              vi: "Menu hiển thị tại vị trí bất kỳ trên màn hình trong khi vẫn giữ nguyên nội dung màn hình hiện tại. Còn gọi là “Shortcut menu”.",
            },
            {
              title: "パンくずリスト",
              titleVi: "Đường dẫn Breadcrumb",
              jp: "Webサイトのトップページから{利用者|りようしゃ}が{現在閲覧|げんざいえつらん}しているWebページまでの{経路情報|けいろじょうほう}のこと。{利用者|りようしゃ}がWebサイト{内|ない}のどの{位置|いち}にいるのかを{階層|かいそう}で{表現|ひょうげん}する。{通常|つうじょう}、Webページの{上部|じょうぶ}に{表示|ひょうじ}する。",
              vi: "Thông tin đường dẫn từ trang chủ của trang Web đến trang Web mà người dùng đang xem. Biểu thị người dùng đang ở vị trí nào trong trang Web theo phân cấp. Thường hiển thị ở phần trên của trang Web.",
            },
          ]),
          `
    <div class="sub-h3">3-1-2 ユーザーインタフェース${parseRuby("{技術|ぎじゅつ}")} <span class="vi-text" style="border:none;font-size:0.82em;">(Kỹ thuật giao diện người dùng)</span></div>
    ${renderBilingual(
      "「ユーザーインタフェース」とは、{人間|にんげん}とコンピュータの{接点|せってん}にあたる{部分|ぶぶん}のことです。「UI」、「ヒューマンインタフェース」ともいいます。{具体的|ぐたいてき}には、{操作画面|そうさがめん}や{帳票|ちょうひょう}のレイアウト、コンピュータの{操作方法|そうさほうほう}のことです。",
      "“Giao diện người dùng (User Interface)” là phần tiếp xúc giữa con người và máy tính. Còn gọi là “UI” hoặc “Human Interface”. Cụ thể là bố cục màn hình thao tác, biểu mẫu và phương thức thao tác máy tính.",
    )}
    ${renderBilingual(
      "システム{開発|かいはつ}の{設計|せっけい}において、{利用者|りようしゃ}の{立場|たちば}で{使|つ}いやすさを{考|かんが}えたユーザーインタフェースを{実現|じつげん}することは{重要|じゅうよう}であり、これを{設計|せっけい}するための{知識|ちしき}や{手順|てじゅん}を{身|み}に{付|つ}ける{必要|ひつよう}があります。",
      "Trong thiết kế phát triển hệ thống, việc hiện thực hóa giao diện người dùng hướng đến sự dễ sử dụng từ lập trường người dùng là rất quan trọng, và cần trang bị kiến thức cũng như quy trình để thiết kế điều này.",
    )}

    <div class="h4-num"><span class="circle-num">1</span><span>GUI</span></div>
    ${renderBilingual(
      "「GUI」とは、グラフィックスを{多用|たよう}して{情報|じょうほう}を{視覚的|しかくてき}に{表現|ひょうげん}し、{基礎的|きそてき}な{操作|そうさ}をマウスなどのポインティングデバイスによって{行|おこな}うことができるユーザーインタフェースのことです。GUIを{構成|こうせい}するそれぞれの{要素|ようそ}は、{次|つぎ}のとおりです。",
      "“GUI” là giao diện người dùng sử dụng nhiều đồ họa để biểu thị thông tin một cách trực quan, cho phép thực hiện các thao tác cơ bản bằng thiết bị trỏ như chuột. Các thành phần cấu thành GUI như sau:",
    )}

    <div class="diagram-card">
      <div class="diagram-title">${parseRuby("GUIの{構成要素|こうせいようそ}")} / Các thành phần GUI (p.164)</div>
      <svg viewBox="0 0 640 240" style="max-width:100%;height:auto;">
        <rect x="20" y="15" width="600" height="215" rx="8" fill="#fff" stroke="#64748b" stroke-width="2"/>
        <rect x="20" y="15" width="600" height="28" rx="8" fill="#e2e8f0"/>
        <circle cx="38" cy="29" r="5" fill="#ef4444"/><circle cx="54" cy="29" r="5" fill="#f59e0b"/><circle cx="70" cy="29" r="5" fill="#22c55e"/>
        <text x="15" y="12" font-size="11" font-weight="bold" fill="#dc2626">❶ ウィンドウ (Cửa sổ)</text>
        <text x="320" y="65" text-anchor="middle" font-size="14" font-weight="bold">アンケートにご協力ください (Khảo sát)</text>

        <text x="60" y="95" font-size="11">お名前:</text>
        <rect x="130" y="81" width="240" height="20" fill="#f8fafc" stroke="#94a3b8"/>
        <text x="382" y="95" font-size="11" font-weight="bold" fill="#dc2626">❷ テキストボックス (Hộp văn bản)</text>

        <text x="60" y="125" font-size="11">性別:</text>
        <circle cx="138" cy="121" r="6" fill="#fff" stroke="#334155"/><circle cx="138" cy="121" r="3" fill="#2563eb"/>
        <text x="148" y="125" font-size="11">男性</text>
        <circle cx="195" cy="121" r="6" fill="#fff" stroke="#334155"/>
        <text x="205" y="125" font-size="11">女性</text>
        <text x="245" y="125" font-size="11" font-weight="bold" fill="#dc2626">❸ ラジオボタン (Nút radio)</text>

        <text x="60" y="155" font-size="11">職業:</text>
        <rect x="130" y="141" width="150" height="20" fill="#f8fafc" stroke="#94a3b8"/>
        <text x="138" y="155" font-size="11">会社員 ▼</text>
        <text x="292" y="155" font-size="11" font-weight="bold" fill="#dc2626">❹ プルダウンメニュー (Menu thả xuống)</text>

        <text x="60" y="185" font-size="11">購入場所:</text>
        <rect x="130" y="174" width="12" height="12" fill="#2563eb"/><text x="146" y="185" font-size="11">店舗</text>
        <rect x="185" y="174" width="12" height="12" fill="#fff" stroke="#334155"/><text x="201" y="185" font-size="11">オンライン</text>
        <text x="272" y="185" font-size="11" font-weight="bold" fill="#dc2626">❺ チェックボックス (Hộp kiểm)</text>

        <rect x="230" y="198" width="90" height="24" rx="4" fill="#3b82f6"/>
        <text x="275" y="214" text-anchor="middle" font-size="11" fill="#fff" font-weight="bold">送信 (Gửi)</text>
        <text x="330" y="214" font-size="11" font-weight="bold" fill="#dc2626">❻ コマンドボタン (Nút lệnh)</text>
      </svg>
    </div>

    <div class="h5-paren">❶ ウィンドウ <span class="vi-text" style="display:inline;border:none;">(Cửa sổ - Window)</span></div>
    ${renderBilingual("{操作画面内|そうさがめんない}に{用意|ようい}されたそれぞれ{独立|どくりつ}した{小|ちい}さな{画面|がめん}のこと。{画像|がぞう}や{文書|ぶんしょ}の{表示領域|ひょうじりょういき}となる。", "Mỗi màn hình nhỏ độc lập được chuẩn bị bên trong màn hình thao tác. Là vùng hiển thị hình ảnh hoặc văn bản.")}

    <div class="h5-paren">❷ テキストボックス <span class="vi-text" style="display:inline;border:none;">(Hộp văn bản - Text Box)</span></div>
    ${renderBilingual("{文字列|もじれつ}や{数値|すうち}などのデータを{入力|にゅうりょく}する。", "Dùng để nhập dữ liệu như chuỗi ký tự hoặc số.")}

    <div class="h5-paren">❸ ラジオボタン <span class="vi-text" style="display:inline;border:none;">(Nút chọn đơn - Radio Button)</span></div>
    ${renderBilingual("{複数|ふくすう}の{項目|こうもく}の{中|なか}から1つだけ{選択|せんたく}する。{別|べつ}の{項目|こうもく}を{選択|せんたく}すると、すでに{選択|せんたく}されていた{項目|こうもく}が{自動的|じどうてき}に{解除|かいじょ}される。「ラジオボックス」ともいう。", "Chỉ chọn duy nhất 1 mục trong nhiều mục. Khi chọn mục khác, mục đã chọn trước đó sẽ tự động bị hủy. Còn gọi là “Radio box”.")}

    <div class="h5-paren">❹ プルダウンメニュー <span class="vi-text" style="display:inline;border:none;">(Menu thả xuống - Pull-down Menu)</span></div>
    ${renderBilingual("{選択|せんたく}したメニューを{画面上方向|がめんうえほうこう}から{下方向|したほうこう}に{向|む}かって{展開|てんかい}して{表示|ひょうじ}する。また、{選択項目|せんたくこうもく}にないものをテキストボックスから{入力|にゅうりょく}できるようにしたものを「コンボボックス」という。", "Hiển thị mở rộng menu đã chọn từ trên xuống dưới màn hình. Ngoài ra, loại cho phép nhập từ hộp văn bản những mục không có sẵn trong danh sách chọn gọi là “Combo box”.")}
    `,
        ),

        // ---- PAGE 165 (ODD) ----
        buildPage(
          165,
          "odd",
          renderSanko([
            {
              title: "インタラクティブ",
              titleVi: "Tương tác (Interactive)",
              jp: "{日本語|にほんご}で「{双方向|そうほうこう}」、「{対話型|たいわがた}」などの{意味|いみ}。",
              vi: "Trong tiếng Nhật có nghĩa là “hai chiều”, “dạng đối thoại”, v.v.",
            },
            {
              title: "{特徴抽出|とくちょうちゅうしゅつ}",
              titleVi: "Trích xuất đặc trưng",
              jp: "{静止画|せいしが}や{動画|どうが}、{音声|おんせい}などのデータから、{特徴|とくちょう}となるデータを{抽出|ちゅうしゅつ}する{技術|ぎじゅつ}のこと。この{技術|ぎじゅつ}によって、{認識|にんしき}の{精度|せいど}が{上|あ}がり、{的確|てきかく}に{人|ひと}の{操作指示|そうさしじ}を{認識|にんしき}できるようになる。",
              vi: "Kỹ thuật trích xuất dữ liệu đặc trưng từ ảnh tĩnh, video, âm thanh... Nhờ kỹ thuật này, độ chính xác nhận dạng tăng lên và nhận biết chính xác chỉ thị thao tác của con người.",
            },
            {
              title: "ノンバーバル",
              titleVi: "Phi ngôn ngữ (Non-verbal)",
              jp: "{言語以外|げんごいがい}の{方法|ほうほう}でコミュニケーションをとること。",
              vi: "Giao tiếp bằng phương pháp khác ngoài ngôn ngữ lời nói.",
            },
            {
              title: "{人間中心設計|にんげんちゅうしんせっけい}",
              titleVi: "Thiết kế lấy con người làm trung tâm (HCD)",
              jp: "{人間工学|にんげんこうがく}に{基|もと}づき、{人間|にんげん}にとって{使|つ}いやすい{設計|せっけい}にすること。{利用者|りようしゃ}の{利用状況|りようじょうきょう}やニーズなどを{十分|じゅうぶん}に{把握|はあく}し、デザインに{盛|も}り{込|こ}んでいく。「JIS Z 8530(ISO 9241-210)」によって{規定|きてい}されたプロセスに{基|もと}づいて{設計|せっけい}する。",
              vi: "Thiết kế sao cho dễ sử dụng đối với con người dựa trên công thái học. Nắm bắt đầy đủ tình huống sử dụng, nhu cầu của người dùng để đưa vào thiết kế. Thiết kế dựa trên quy trình quy định bởi JIS Z 8530 (ISO 9241-210).",
            },
            {
              title: "ユーザビリティ{評価|ひょうか}",
              titleVi: "Đánh giá tính khả dụng",
              jp: "ユーザビリティの{有効性|ゆうこうせい}・{効率性|こうりつせい}・{満足度|まんぞくど}について{評価|ひょうか}すること。{代表的|だいひょうてき}なユーザビリティ{評価|ひょうか}には、「ヒューリスティック{評価|ひょうか}」がある。",
              vi: "Đánh giá về tính hiệu quả, hiệu suất và mức độ hài lòng của tính khả dụng. Đánh giá tiêu biểu có “Đánh giá Heuristic”.",
            },
            {
              title: "ヒューリスティック{評価|ひょうか}",
              titleVi: "Đánh giá Heuristic",
              jp: "{専門家|せんもんか}による{経験則|けいけんそく}や、ユーザーインタフェース{設計|せっけい}のガイドラインに{基|もと}づいて、ユーザビリティを{評価|ひょうか}する{手法|しゅほう}のこと。",
              vi: "Phương pháp đánh giá tính khả dụng dựa trên quy tắc kinh nghiệm của chuyên gia và hướng dẫn thiết kế giao diện người dùng.",
            },
          ]),
          `
    <div class="h5-paren">❺ チェックボックス <span class="vi-text" style="display:inline;border:none;">(Hộp kiểm - Check Box)</span></div>
    ${renderBilingual("{複数|ふくすう}の{項目|こうもく}の{中|なか}から{該当|がいとう}する{項目|こうもく}を{選択|せんたく}する。{選択|せんたく}する{項目|こうもく}は1つでも{複数|ふくすう}でもよい。1つの{項目|こうもく}についてON/OFFを{選択|せんたく}する。", "Chọn các mục tương ứng trong nhiều mục. Có thể chọn 1 hoặc nhiều mục. Với 1 mục thì chọn BẬT/TẮT (ON/OFF).")}

    <div class="h5-paren">❻ コマンドボタン <span class="vi-text" style="display:inline;border:none;">(Nút lệnh - Command Button)</span></div>
    ${renderBilingual("ボタンに{対応付|たいおうづ}けられた{処理|しょり}を{実行|じっこう}する。", "Thực thi tác vụ đã được gắn tương ứng với nút.")}

    <div class="h4-num"><span class="circle-num">2</span><span>インタラクティブシステム <span class="vi-text" style="border:none;font-weight:600;">(Hệ thống tương tác)</span></span></div>
    ${renderBilingual(
      "「インタラクティブシステム」とは、{音声|おんせい}や{画像|がぞう}などの{多種多様|たしゅたよう}な{方法|ほうほう}を{使|つか}って、コンピュータを{操作|そうさ}するシステムのことです。{利用者|りようしゃ}の{立場|たちば}で{使|つ}いやすい{操作|そうさ}を{実現|じつげん}するためには、インタラクティブシステムの{導入|どうにゅう}を{検討|けんとう}することも{必要|ひつよう}です。{代表的|だいひょうてき}なインタラクティブシステムには、{次|つぎ}のようなものがあります。",
      "“Hệ thống tương tác” là hệ thống điều khiển máy tính bằng nhiều phương pháp đa dạng như âm thanh, hình ảnh. Để thực hiện thao tác dễ dùng cho người dùng, cần xem xét áp dụng hệ thống tương tác. Các hệ thống tiêu biểu gồm:",
    )}
    ${renderTable(
      ["{種類|しゅるい}", "{説明|せつめい}"],
      ["Loại", "Giải thích"],
      [
        [
          { jp: "{音声認識|おんせいにんしき}", vi: "Nhận dạng giọng nói" },
          {
            jp: "{人間|にんげん}の{発|はっ}する{音声|おんせい}を{認識|にんしき}するシステム。{手|て}がふさがっている{場合|ばあい}でも、{音声|おんせい}によって{操作|そうさ}できる。",
            vi: "Hệ thống nhận diện giọng nói con người phát ra. Ngay cả khi đang bận tay vẫn thao tác được bằng giọng nói.",
          },
        ],
        [
          {
            jp: "{画像認識|がぞうにんしき}・{動画認識|どうがにんしき}",
            vi: "Nhận dạng ảnh tĩnh & video",
          },
          {
            jp: "{静止画|せいしが}や{動画|どうが}を{認識|にんしき}するシステム。{静止画|せいしが}や{動画|どうが}の{中|なか}から、{人|ひと}の{顔|かお}や{行動|こうどう}を{検出|けんしゅつ}できる。",
            vi: "Hệ thống nhận diện ảnh tĩnh hoặc video. Có thể phát hiện khuôn mặt hoặc hành động của người trong ảnh/video.",
          },
        ],
        [
          { jp: "ノンバーバルインタフェース", vi: "Giao diện phi ngôn ngữ" },
          {
            jp: "{表情|ひょうじょう}や{身振|みぶ}りを{認識|にんしき}するシステム。{表情|ひょうじょう}を{認識|にんしき}してロボットを{操作|そうさ}したり、{身振|みぶ}りに{合|あ}わせてロボットアームを{動|うご}かしたりすることができる。",
            vi: "Hệ thống nhận diện biểu cảm hoặc cử chỉ. Có thể nhận diện nét mặt để điều khiển robot, hoặc cử động cánh tay robot theo cử chỉ.",
          },
        ],
        [
          {
            jp: "{自然言語|しぜんげんご}インタフェース",
            vi: "Giao diện ngôn ngữ tự nhiên",
          },
          {
            jp: "{日常会話|にちじょうかいわ}で{使用|しよう}している{自然言語|しぜんげんご}で{操作|そうさ}できるシステム。{自然言語|しぜんげんご}で{検索条件|けんさくじょうけん}を{指定|してい}できるデータベースシステムなどがある。",
            vi: "Hệ thống thao tác bằng ngôn ngữ tự nhiên dùng trong hội thoại hằng ngày. Ví dụ hệ thống CSDL cho phép chỉ định điều kiện tìm kiếm bằng ngôn ngữ tự nhiên.",
          },
        ],
      ],
    )}

    <div class="sub-h3">3-1-3 ユーザーインタフェースの${parseRuby("{要件|ようけん}")} <span class="vi-text" style="border:none;font-size:0.82em;">(Yêu cầu của giao diện người dùng)</span></div>
    ${renderBilingual(
      "{使|つ}いやすいユーザーインタフェースを{実現|じつげん}するには、{人間|にんげん}が{画面|がめん}を{見|み}たり、コンピュータを{操作|そうさ}したりするときの{特性|とくせい}({癖|くせ})を{知|し}っておく{必要|ひつよう}があります。そのため、{利用者|りようしゃ}の{年齢|ねんれい}や{性別|せいべつ}、{習熟度|しゅうじゅくど}などによって{操作|そうさ}を{分析|ぶんせき}し、その{評価結果|ひょうかけっか}をユーザーインタフェースに{反映|はんえい}させていくことが{重要|じゅうよう}です。{使|つ}いやすいユーザーインタフェースを{実現|じつげん}する{要件|ようけん}には、{次|つぎ}のようなものがあります。",
      "Để tạo giao diện dễ dùng, cần biết đặc tính (thói quen) của con người khi nhìn màn hình và thao tác máy tính. Do đó cần phân tích thao tác theo tuổi tác, giới tính, mức độ thành thạo của người dùng và phản ánh kết quả đánh giá vào UI. Các yêu cầu gồm:",
    )}

    <div class="h4-num"><span class="circle-num">1</span><span>ユーザビリティ <span class="vi-text" style="border:none;font-weight:600;">(Tính khả dụng - Usability)</span></span></div>
    ${renderBilingual(
      "「ユーザビリティ」とは、{操作|そうさ}のわかりやすさや{見|み}やすさなどを{整|ととの}えて、{利用者|りようしゃ}が{使|つ}いやすいユーザーインタフェースを{設計|せっけい}するための{指標|しひょう}のことです。",
      "“Tính khả dụng (Usability)” là chỉ số để thiết kế giao diện dễ hiểu, dễ nhìn và dễ sử dụng cho người dùng.",
    )}
    ${renderBilingual(
      "ISO 9241-11では、“{特定|とくてい}の{利用状況|りようじょうきょう}において、{特定|とくてい}の{利用者|りようしゃ}によって、ある{製品|せいひん}が、{指定|してい}された{目標|もくひょう}を{達成|たっせい}するために{用|もち}いられる{際|さい}の、{有効|ゆうこう}さ、{効率|こうりつ}、{利用者|りようしゃ}の{満足度|まんぞくど}の{度合|どあ}い”と{定義|ていぎ}しています。ユーザビリティを{実現|じつげん}する{際|さい}のポイントは、{次|つぎ}のとおりです。",
      "Theo tiêu chuẩn ISO 9241-11, nó được định nghĩa là: “Mức độ hiệu quả, hiệu suất và sự hài lòng của người dùng khi một sản phẩm được sử dụng bởi những người dùng cụ thể, trong bối cảnh sử dụng cụ thể, để đạt được mục tiêu đề ra”. Các điểm chính gồm:",
    )}

    <div class="h5-paren">(1) ${parseRuby("{選択的知覚|せんたくてきちかく}の{理解|りかい}")} <span class="vi-text" style="display:inline;border:none;">(Hiểu về tri giác chọn lọc)</span></div>
    ${renderBilingual(
      "「{選択的知覚|せんたくてきちかく}」とは、{自分|じぶん}にとってわかりやすい{情報|じょうほう}だけを{選択|せんたく}して{受|う}け{入|い}れることです。{何|なに}が{受|う}け{入|い}れられるかは、{利用者|りようしゃ}の{経験|けいけん}や{心理状態|しんりじょうたい}によって{大|おお}きく{異|こと}なるため、より{多|おお}くの{利用者|りようしゃ}にとってわかりやすい{情報|じょうほう}を{提供|ていきょう}することが{重要|じゅうよう}です。",
      "“Tri giác chọn lọc” là việc chỉ chọn lọc tiếp nhận những thông tin dễ hiểu đối với bản thân. Tùy vào kinh nghiệm và tâm lý người dùng mà thứ được tiếp nhận khác nhau rất nhiều, nên cần cung cấp thông tin dễ hiểu cho càng nhiều người dùng càng tốt.",
    )}
    `,
        ),

        // ---- PAGE 166 (EVEN) ----
        buildPage(
          166,
          "even",
          renderSanko([
            {
              title: "{情報|じょうほう}バリアフリー",
              titleVi: "Không rào cản thông tin",
              jp: "{情報機器|じょうほうきき}の{操作|そうさ}や{利用時|りようじ}に{障|しょう}がいとなるバリアを{取|と}り{除|のぞ}いて、{支障|ししょう}なく{利用|りよう}できるようにすること。{基本的|きほんてき}には、{一部|いちぶ}の{障|しょう}がいや{特性|とくせい}を{持|も}った{人|ひと}にとって{使|つ}いやすい{機器|きき}や{見|み}やすい{画面|がめん}は、すべての{人|ひと}にとって{使|つ}いやすく、{見|み}やすいと{考|かんが}えられている。",
              vi: "Loại bỏ các rào cản gây trở ngại khi sử dụng thiết bị thông tin để ai cũng dùng được bình thường. Về cơ bản, thiết bị dễ dùng cho người khuyết tật cũng sẽ dễ dùng và dễ nhìn cho tất cả mọi người.",
            },
            {
              title: "JIS X 8341",
              titleVi: "Tiêu chuẩn quốc gia Nhật Bản JIS X 8341",
              jp: "{高齢者|こうれいしゃ}や{障|しょう}がい{者|しゃ}などが{情報通信機器|じょうほうつうしんきき}・ソフトウェア・サービスを、{不便|ふべん}なく{容易|ようい}に{使|つか}えるようにするために{配慮|はいりょ}すべき{設計指針|せっけいししん}が{記|しる}された{国家規格|こっかきかく}のこと。JISC({日本産業標準調査会|にほんさんぎょうひょうじゅんちょうさかい})が{策定|さくてい}している。",
              vi: "Tiêu chuẩn quốc gia ghi nhận chỉ dẫn thiết kế cần lưu ý để người cao tuổi, người khuyết tật dễ dàng sử dụng thiết bị CNTT, phần mềm, dịch vụ. Do JISC xây dựng.",
            },
            {
              title: "スタイルシート{言語|げんご}",
              titleVi: "Ngôn ngữ bảng định kiểu (CSS)",
              jp: "→「1-2-5 (3) スタイルシート{言語|げんご}」",
              vi: "→ Xem mục 「1-2-5 (3) Ngôn ngữ bảng định kiểu」",
            },
            {
              title: "フレーム",
              titleVi: "Khung (Frame)",
              jp: "Webブラウザのウィンドウを{複数|ふくすう}に{区切|くぎ}ったもの。{各|かく}フレームには、{別々|べつべつ}の{内容|ないよう}を{表示|ひょうじ}させることができる。ただし、フレーム{未対応|みたいおう}のWebブラウザがあり、{印刷|いんさつ}にも{不便|ふべん}なことから、{推奨|すいしょう}されていない。",
              vi: "Chia cửa sổ trình duyệt thành nhiều khung hiển thị nội dung khác nhau. Tuy nhiên có trình duyệt không hỗ trợ và bất tiện khi in ấn nên không được khuyến khích.",
            },
            {
              title: "WCAG2.0",
              titleVi: "Hướng dẫn WCAG 2.0",
              jp: "Webコンテンツのアクセシビリティを{実現|じつげん}するために、W3Cによって{勧告|かんこく}されたガイドラインのこと。「Web Content Accessibility Guidelines 2.0」の{略|りゃく}。",
              vi: "Hướng dẫn do W3C khuyến nghị để hiện thực hóa khả năng tiếp cận nội dung Web.",
            },
            {
              title: "WAI-ARIA",
              titleVi: "Chuẩn WAI-ARIA",
              jp: "マウスが{使|つか}えない{利用者|りようしゃ}や{音声読|おんせいよ}み{上|あ}げソフトウェアの{利用者|りようしゃ}でも、JavaScriptなどの{動的|どうてき}コンテンツを{利用|りよう}できるようにするためのガイドラインのこと。「Web Accessibility Initiative-Accessible Rich Internet Applications」の{略|りゃく}。",
              vi: "Hướng dẫn giúp người không dùng được chuột hoặc dùng trình đọc màn hình vẫn sử dụng được nội dung động như JavaScript.",
            },
          ]),
          `
    <div class="h5-paren">(2) ${parseRuby("{身体的適合性|しんたいてきてきごうせい}の{理解|りかい}")} <span class="vi-text" style="display:inline;border:none;">(Hiểu về tính tương thích thể chất)</span></div>
    ${renderBilingual(
      "「{身体的適合性|しんたいてきてきごうせい}」とは、{人|ひと}の{身体|しんたい}の{動|うご}きを{研究|けんきゅう}し、{操作|そうさ}による{疲労|ひろう}や{苦痛|くつう}などの{負担|ふたん}を{減|へ}らすことです。{身長|しんちょう}や{筋力|きんりょく}の{違|ちが}い、{車椅子|くるまいす}の{有無|うむ}などに{柔軟|じゅうなん}に{対応|たいおう}し、{様々|さまざま}な{負担|ふたん}を{減|へ}らすことが、ユーザビリティの{実現|じつげん}につながります。",
      "“Tính tương thích thể chất” là nghiên cứu chuyển động cơ thể người để giảm gánh nặng như mệt mỏi hay đau đớn do thao tác. Đáp ứng linh hoạt sự khác biệt chiều cao, sức cơ, người dùng xe lăn sẽ góp phần tạo nên tính khả dụng.",
    )}

    <div class="h4-num"><span class="circle-num">2</span><span>アクセシビリティ <span class="vi-text" style="border:none;font-weight:600;">(Khả năng tiếp cận - Accessibility)</span></span></div>
    ${renderBilingual(
      "「アクセシビリティ」とは、{高齢者|こうれいしゃ}や{障|しょう}がい{者|しゃ}などを含む、できるかぎり{多|おお}くの{人々|ひとびと}が{情報|じょうほう}に{触|ふ}れ、{自分|じぶん}が{求|もと}める{情報|じょうほう}やサービスを{得|え}ることができるように{設計|せっけい}するための{指標|しひょう}のことです。また、Webページの{利用|りよう}のしやすさ({設計|せっけい}するための{指標|しひょう})のことを、「Webアクセシビリティ」といいます。",
      "“Khả năng tiếp cận (Accessibility)” là chỉ số thiết kế để càng nhiều người càng tốt, bao gồm người cao tuổi và người khuyết tật, có thể tiếp cận thông tin và dịch vụ họ cần. Riêng đối với trang Web gọi là “Web Accessibility”.",
    )}

    <div class="h4-num"><span class="circle-num">3</span><span>Webデザイン <span class="vi-text" style="border:none;font-weight:600;">(Thiết kế Web)</span></span></div>
    ${renderBilingual(
      "「Webデザイン」とは、{利用者|りようしゃ}の{立場|たちば}で{使|つ}いやすいWebページをデザインすることです。Webページを{作成|さくせい}するうえでのユーザビリティともいえます。Webページをデザインするにあたっては、Webデザインを{考慮|こうりょ}して、{誰|だれ}にとっても{使|つ}いやすいものになることを{目指|めざ}す{必要|ひつよう}があります。Webデザインを{実現|じつげん}する{際|さい}のポイントは、{次|つぎ}のとおりです。",
      "“Thiết kế Web” là thiết kế trang Web dễ dùng từ lập trường người dùng (tính khả dụng trên Web). Các điểm cần lưu ý khi thiết kế Web:",
    )}
    ${renderRedBox([
      {
        jp: "スタイルシート{言語|げんご}を{利用|りよう}して、{色調|しきちょう}やデザインを{統一|とういつ}する。",
        vi: "Sử dụng ngôn ngữ Style Sheet (CSS) để thống nhất tông màu và thiết kế.",
      },
      {
        jp: "Webサイト{内検索|ないけんさく}を{利用|りよう}して、{欲|ほ}しい{情報|じょうほう}を{検索|けんさく}する{機能|きのう}を{提供|ていきょう}する。",
        vi: "Cung cấp chức năng tìm kiếm nội bộ trang Web để tìm thông tin mong muốn.",
      },
      {
        jp: "ナビゲーション(メニューやサイトマップ)を{配置|はいち}し、{見|み}たい{情報|じょうほう}に直接ジャンプできるようにする。",
        vi: "Bố trí điều hướng (menu, sitemap) để nhảy trực tiếp tới thông tin muốn xem.",
      },
      {
        jp: "{画像|がぞう}の{使用|しよう}を{最小限|さいしょうげん}にし、ストレスのない{操作性|そうさせい}を{実現|じつげん}する。",
        vi: "Hạn chế tối đa việc dùng ảnh nặng để đảm bảo thao tác mượt mà không gây khó chịu.",
      },
      {
        jp: "{特定|とくてい}のWebブラウザでしか{表示|ひょうじ}できない{機能|きのう}は{盛|も}り{込|こ}まず、どのWebブラウザでも{表示|ひょうじ}できる{作|つく}りにする。",
        vi: "Không đưa vào tính năng chỉ chạy trên một trình duyệt cụ thể, mà thiết kế để hiển thị được trên mọi trình duyệt.",
      },
    ])}

    <div class="h4-num"><span class="circle-num">4</span><span>ユニバーサルデザイン <span class="vi-text" style="border:none;font-weight:600;">(Thiết kế phổ quát - Universal Design)</span></span></div>
    ${renderBilingual(
      "「ユニバーサルデザイン」とは、{直訳|ちょくやく}すると「{万人|ばんにん}のデザイン」の{意味|いみ}で、{生活|せいかつ}する{国|くに}や{文化|ぶんか}、{性別|せいべつ}や{年齢|ねんれい}、{障|しょう}がいの{有無|うむ}にかかわらず、すべての{人|ひと}が{使|つか}えるようにユーザーインタフェースをデザインする{考|かんが}え{方|かた}のことです。",
      "“Universal Design (Thiết kế phổ quát)” dịch sát nghĩa là “Thiết kế cho tất cả mọi người”, là tư duy thiết kế giao diện sao cho bất kể quốc gia, văn hóa, giới tính, tuổi tác hay khuyết tật, tất cả mọi người đều có thể sử dụng được.",
    )}
    ${renderBilingual(
      "{例|たと}えば、{視覚障|しかくしょう}がい{者|しゃ}は、{画面|がめん}に{表示|ひょうじ}されている{情報|じょうほう}を{音声|おんせい}で{読|よ}み{上|あ}げるソフトウェアや、{点字|てんじ}ディスプレイ、{点字印刷|てんじいんさつ}システムを{使|つか}うことで、コンピュータの{操作|そうさ}ができます。ほかにも、{誰|だれ}もが{余裕|よゆう}を{持|も}って{通|とお}り{抜|ぬ}けできる{幅|はば}の{広|ひろ}い{自動改札|じどうかいさつ}などがあります。これらは、{車椅子|くるまいす}の{利用者|りようしゃ}や、{大|おお}きな{荷物|にもつ}を{持|も}っている{人|ひと}だけでなく、すべての{人|ひと}に{共通|きょうつう}した{使|つ}いやすさを{提供|ていきょう}するデザインといえます。",
      "Ví dụ, người khiếm thị dùng phần mềm đọc màn hình, màn hình chữ nổi Braille, máy in chữ nổi. Hay cổng soát vé tự động bề rộng lớn giúp người đi xe lăn, người mang hành lý to và cả mọi người đều đi qua thoải mái.",
    )}
    ${renderBilingual(
      "また、Webデザインにおいても、ユニバーサルデザインは{重要|じゅうよう}になります。{個人|こじん}の{能力差|のうりょくさ}にかかわらず、すべての{人|ひと}がWebサイトから{情報|じょうほう}を{平等|びょうどう}に{入手|にゅうしゅ}できるようにすることが{求|もと}められます。{具体的|ぐたいてき}には、{高齢者|こうれいしゃ}に{配慮|はいりょ}して{大|おお}きな{文字|もじ}サイズに{調整可能|ちょうせいかのう}にすることなどがあります。",
      "Trong thiết kế Web, thiết kế phổ quát cũng rất quan trọng: bất kể chênh lệch năng lực cá nhân, mọi người đều tiếp cận thông tin bình đẳng (ví dụ: cho phép chỉnh cỡ chữ lớn cho người cao tuổi).",
    )}
    `,
        ),

        // ---- PAGE 167 (ODD) ----
        buildPage(
          167,
          "odd",
          renderSanko([
            {
              title: "VUI",
              titleVi: "Giao diện giọng nói",
              jp: "{人間|にんげん}の{発|はっ}する{音声|おんせい}を{認識|にんしき}するインタフェース({人間|にんげん}とコンピュータとの{接点|せってん})のこと。「Voice User Interface」の{略|りゃく}。",
              vi: "Giao diện nhận diện giọng nói con người. Viết tắt của Voice User Interface.",
            },
            {
              title: "UX",
              titleVi: "Trải nghiệm người dùng",
              jp: "「User Experience」の{略|りゃく}。",
              vi: "Viết tắt của User Experience.",
            },
            {
              title: "クロスブラウザ",
              titleVi: "Đa trình duyệt (Cross-browser)",
              jp: "WebブラウザでWebサイトを{表示|ひょうじ}・{動作|どうさ}させる{場合|ばあい}に、どのWebブラウザでも、{同|おな}じ{表示|ひょうじ}・{動作|どうさ}を{実現|じつげん}すること。",
              vi: "Đảm bảo website hiển thị và hoạt động giống nhau trên mọi trình duyệt Web.",
            },
            {
              title: "プログレッシブエンハンスメント",
              titleVi: "Nâng cao tiệm tiến (Progressive Enhancement)",
              jp: "どのWebブラウザを{使用|しよう}していても{同|おな}じ{情報|じょうほう}を{提供|ていきょう}する{一方|いっぽう}で、{使用|しよう}するWebブラウザに{適|てき}した{表示方法|ひょうじほうほう}を{実現|じつげん}すること。",
              vi: "Cung cấp cùng một thông tin cốt lõi cho mọi trình duyệt, đồng thời tối ưu hóa cách hiển thị phù hợp với từng trình duyệt đang dùng.",
            },
            {
              title: "ファンクションキー",
              titleVi: "Phím chức năng",
              jp: "{特定|とくてい}の{機能|きのう}が{割|わ}り{当|あ}てられているキーボード{上|じょう}のキーのこと。「F1」「F2」「F3」のように{表記|ひょうき}されている。",
              vi: "Phím trên bàn phím được gán chức năng cố định, ký hiệu như F1, F2, F3.",
            },
            {
              title: "デフォルト{値|ち}",
              titleVi: "Giá trị mặc định (Default)",
              jp: "あらかじめ{項目|こうもく}に{設定|せってい}しておく{値|あたい}のことで、データを{入力|にゅうりょく}すると、{入力|にゅうりょく}した{値|あたい}に{置|お}き{換|か}えることができる。",
              vi: "Giá trị được cài đặt sẵn cho mục nhập; khi người dùng nhập dữ liệu thì có thể thay thế giá trị đó.",
            },
          ]),
          `
    <div class="sub-h3">3-1-4 UX/UIデザイン <span class="vi-text" style="border:none;font-size:0.82em;">(Thiết kế UX/UI)</span></div>
    ${renderBilingual(
      "「UX」とは、{製品|せいひん}やサービスを{通|つう}じて{得|え}られる{体験|たいけん}のことです。{使|つ}いやすさだけでなく、{満足感|まんぞくかん}や{印象|いんしょう}なども{含|ふく}まれます。{利用者|りようしゃ}のそのような{体験価値|たいけんかち}を{重視|じゅうし}してデザイン({設計|せっけい})することを「UXデザイン」といいます。また、ユーザーインタフェースをデザイン({設計|せっけい})することを「UIデザイン」といいます。",
      "“UX (Trải nghiệm người dùng)” là trải nghiệm có được thông qua sản phẩm/dịch vụ, không chỉ là sự dễ dùng mà còn gồm sự hài lòng và ấn tượng. Thiết kế chú trọng giá trị trải nghiệm đó gọi là “UX Design”; thiết kế giao diện gọi là “UI Design”.",
    )}
    ${renderBilingual(
      "UXデザインとUIデザインにおける{具体的|ぐたいてき}な{内容|ないよう}としては、{大|おお}きく「{画面設計|がめんせっけい}」と「{帳票設計|ちょうひょうせっけい}」の2つに{分|わ}けることができます。また、コードを{設計|せっけい}したり、{入力内容|にゅうりょくないよう}をチェックしたりすることも{重要|じゅうよう}になります。",
      "Nội dung cụ thể trong UX/UI Design chia lớn thành 2 phần: “Thiết kế màn hình” và “Thiết kế biểu mẫu”. Ngoài ra việc thiết kế mã (code) và kiểm tra dữ liệu nhập cũng rất quan trọng.",
    )}

    <div class="h4-num"><span class="circle-num">1</span><span>${parseRuby("{画面設計|がめんせっけい}")} <span class="vi-text" style="border:none;font-weight:600;">(Thiết kế màn hình)</span></span></div>
    ${renderBilingual("{入力画面|にゅうりょくがめん}は、システムの{中|なか}でも{利用者|りようしゃ}が{最|もっと}も{利用|りよう}するインタフェースのひとつです。{利用者|りようしゃ}の{立場|たちば}で{使|つ}いやすい{入力画面|にゅうりょくがめん}を{設計|せっけい}します。", "Màn hình nhập liệu là một trong những giao diện được người dùng sử dụng nhiều nhất. Cần thiết kế màn hình nhập dễ dùng từ góc độ người dùng.")}

    <div class="h5-paren">(1) ${parseRuby("{画面設計時|がめんせっけいじ}のポイント")} <span class="vi-text" style="display:inline;border:none;">(Điểm lưu ý khi thiết kế màn hình)</span></div>
    ${renderRedBox([
      {
        jp: "{入力|にゅうりょく}の{流|なが}れが{自然|しぜん}になるよう、{左|ひだり}から{右|みぎ}、{上|うえ}から{下|した}へと{移動|いどう}する{並|なら}びにする。",
        vi: "Sắp xếp trình tự di chuyển từ trái sang phải, từ trên xuống dưới để luồng nhập tự nhiên.",
      },
      {
        jp: "{選択肢|せんたくし}の{数|かず}が{多|おお}いときは、{選択肢|せんたくし}をグループ{分|わ}けするなどして{選択|せんたく}しやすくする。",
        vi: "Khi có nhiều lựa chọn, hãy phân nhóm để dễ chọn.",
      },
      {
        jp: "{色|いろ}の{使|つか}い{方|かた}にルールを{設|もう}ける。",
        vi: "Đặt quy tắc thống nhất cho cách sử dụng màu sắc.",
      },
      {
        jp: "{操作|そうさ}に{慣|な}れていない{人|ひと}のために{操作|そうさ}ガイド(ヘルプ)を{表示|ひょうじ}する。",
        vi: "Hiển thị hướng dẫn thao tác (Help) cho người chưa quen.",
      },
      {
        jp: "{利用目的|りようもくてき}に{応|おう}じて、キーボード{以外|いがい}の{入力装置|にゅうりょくそうち}(バーコード、タッチパネル、スキャナーなど)でも{使用|しよう}できるようにする。",
        vi: "Tùy mục đích sử dụng, cho phép dùng thiết bị nhập khác ngoài bàn phím (mã vạch, màn hình cảm ứng, máy quét...).",
      },
    ])}

    <div class="h5-paren">(2) ${parseRuby("{画面設計|がめんせっけい}の{手順|てじゅん}")} <span class="vi-text" style="display:inline;border:none;">(Quy trình thiết kế màn hình)</span></div>
    ${renderSteps([
      {
        num: 1,
        titleJp: "{画面|がめん}の{標準化|ひょうじゅんか}",
        titleVi: "Chuẩn hóa màn hình",
        jp: "{画面|がめん}タイトルの{位置|いち}やファンクションキーの{割当|わりあ}てなど、{各画面|かくがめん}に{共通|きょうつう}する{項目|こうもく}について{標準化|ひょうじゅんか}する。",
        vi: "Chuẩn hóa các mục chung cho mọi màn hình như vị trí tiêu đề, gán phím chức năng.",
      },
      {
        num: 2,
        titleJp: "{画面|がめん}の{体系化|たいけいか}",
        titleVi: "Hệ thống hóa màn hình",
        jp: "{関連|かんれん}する{画面|がめん}の{間|あいだ}での{階層関係|かいそうかんけい}や{遷移|せんい}(フロー)を{設計|せっけい}する。{画面|がめん}を{体系化|たいけいか}したときは、「{画面階層図|がめんかいそうず}」や「{画面遷移図|がめんせんいず}」などの{図|ず}に{表|あらわ}す。",
        vi: "Thiết kế quan hệ phân cấp và luồng chuyển đổi giữa các màn hình liên quan; thể hiện bằng Sơ đồ phân cấp màn hình và Sơ đồ chuyển màn hình.",
      },
      {
        num: 3,
        titleJp:
          "{画面項目|がめんこうもく}の{定義|ていぎ}とレイアウトの{設計|せっけい}",
        titleVi: "Định nghĩa mục màn hình & thiết kế bố cục",
        jp: "それぞれの{画面|がめん}について、{項目|こうもく}の{配置|はいち}やデフォルト{値|ち}、{入力方法|にゅうりょくほうほう}などを{決|き}める。",
        vi: "Với từng màn hình, quyết định vị trí các mục, giá trị mặc định, cách nhập liệu...",
      },
    ])}
    `,
        ),

        // ---- PAGE 168 (EVEN) ----
        buildPage(
          168,
          "even",
          renderSanko([
            {
              title: "メインメニュー",
              titleVi: "Menu chính (Main Menu)",
              jp: "システムを{利用|りよう}するときに{最初|さいしょ}に{表示|ひょうじ}される{画面|がめん}のこと。",
              vi: "Màn hình được hiển thị đầu tiên khi sử dụng hệ thống.",
            },
            {
              title: "Ajax",
              titleVi: "Công nghệ Ajax",
              jp: "WebブラウザとWebサーバ{間|かん}で、XML{形式|けいしき}のデータによる{非同期通信|ひどうきつうしん}を{行|おこな}い、{動的|どうてき}に{画面|がめん}を{再描画|さいびょうが}する{仕組|しく}みのこと。JavaScriptの{非同期通信|ひどうきつうしん}の{機能|きのう}を{使|つか}うことで、{動的|どうてき}なユーザーインタフェースを{画面遷移|がめんせんい}しないで{実現|じつげん}できる。「Asynchronous JavaScript+XML」の{略|りゃく}。",
              vi: "Cơ chế giao tiếp bất đồng bộ giữa trình duyệt và máy chủ để vẽ lại màn hình động mà không cần tải lại/chuyển trang.",
            },
            {
              title: "WYSIWYG (ウィジウィグ)",
              titleVi: "WYSIWYG",
              jp: "「{見|み}たものが、そのまま{手|て}に{入|はい}るもの」という{意味|いみ}で、{画面表示|がめんひょうじ}と{印刷結果|いんさつけっか}が{同|おな}じであること。「What You See Is What You Get」の{略|りゃく}。",
              vi: "Nghĩa là “Thấy gì được nấy” — hiển thị màn hình và kết quả in giống hệt nhau.",
            },
            {
              title: "フォームオーバーレイ",
              titleVi: "Form Overlay (Lớp phủ mẫu)",
              jp: "{請求書|せいきゅうしょ}や{納品書|のうひんしょ}など{使用頻度|しようひんど}の{高|たか}い{帳票|ちょうひょう}のひな{型|がた}をプリンターやサーバに{登録|とうろく}しておき、データ{転送時間|てんそうじかん}を{短縮|たんしゅく}する{機能|きのう}のこと。",
              vi: "Đăng ký sẵn mẫu biểu hay dùng (hóa đơn, phiếu giao hàng) vào máy in hoặc máy chủ để rút ngắn thời gian truyền dữ liệu.",
            },
          ]),
          `
    ${renderBilingual("{会議室予約|かいぎしつよやく}システムを{画面階層図|がめんかいそうず}で{表|あらわ}した{場合|ばあい}、{次|つぎ}のようになります。", "Khi biểu diễn hệ thống đặt phòng họp bằng Sơ đồ phân cấp màn hình, ta có:")}
    <div class="diagram-card">
      <div class="diagram-title">${parseRuby("{画面階層図|がめんかいそうず}")} / Sơ đồ phân cấp màn hình</div>
      <svg viewBox="0 0 600 165" style="max-width:100%;height:auto;">
        <rect x="210" y="10" width="180" height="32" rx="6" fill="#fecaca" stroke="#dc2626" stroke-width="2"/>
        <text x="300" y="31" text-anchor="middle" font-size="12" font-weight="bold">メインメニュー (Menu chính)</text>
        <path d="M300 42 V58 M160 58 H440 M160 58 V72 M440 58 V72" stroke="#475569" stroke-width="2" fill="none"/>
        <rect x="90" y="72" width="140" height="30" rx="5" fill="#fff" stroke="#64748b"/>
        <text x="160" y="92" text-anchor="middle" font-size="12" font-weight="bold">利用予約 (Đặt phòng)</text>
        <rect x="370" y="72" width="140" height="30" rx="5" fill="#fff" stroke="#64748b"/>
        <text x="440" y="92" text-anchor="middle" font-size="12" font-weight="bold">照会 (Tra cứu)</text>
        <path d="M160 102 V128 M440 102 V115 M320 115 H510 M320 115 V128 M510 115 V128" stroke="#475569" stroke-width="2" fill="none"/>
        <rect x="95" y="128" width="130" height="28" rx="5" fill="#f8fafc" stroke="#94a3b8"/>
        <text x="160" y="146" text-anchor="middle" font-size="11">取り消し (Hủy)</text>
        <rect x="255" y="128" width="130" height="28" rx="5" fill="#f8fafc" stroke="#94a3b8"/>
        <text x="320" y="146" text-anchor="middle" font-size="11">イベント開催情報</text>
        <rect x="445" y="128" width="130" height="28" rx="5" fill="#f8fafc" stroke="#94a3b8"/>
        <text x="510" y="146" text-anchor="middle" font-size="11">空き部屋情報 (Phòng trống)</text>
      </svg>
    </div>

    ${renderBilingual("また、{会議室予約|かいぎしつよやく}システムを{画面遷移図|がめんせんいず}で{表|あらわ}した{場合|ばあい}、{次|つぎ}のようになります。", "Ngoài ra, khi biểu diễn bằng Sơ đồ chuyển màn hình, ta có:")}
    <div class="diagram-card">
      <div class="diagram-title">${parseRuby("{画面遷移図|がめんせんいず}")} / Sơ đồ chuyển đổi màn hình</div>
      <svg viewBox="0 0 600 180" style="max-width:100%;height:auto;">
        <rect x="40" y="70" width="130" height="32" rx="5" fill="#fff" stroke="#475569"/>
        <text x="105" y="90" text-anchor="middle" font-size="11" font-weight="bold">利用予約 (Đặt)</text>
        <rect x="235" y="70" width="130" height="32" rx="5" fill="#fecaca" stroke="#dc2626"/>
        <text x="300" y="90" text-anchor="middle" font-size="11" font-weight="bold">メインメニュー</text>
        <rect x="430" y="70" width="130" height="32" rx="5" fill="#fff" stroke="#475569"/>
        <text x="495" y="90" text-anchor="middle" font-size="11" font-weight="bold">照会 (Tra cứu)</text>
        <rect x="40" y="135" width="130" height="30" rx="5" fill="#f8fafc" stroke="#94a3b8"/>
        <text x="105" y="154" text-anchor="middle" font-size="11">取り消し (Hủy)</text>
        <rect x="430" y="10" width="130" height="30" rx="5" fill="#f8fafc" stroke="#94a3b8"/>
        <text x="495" y="29" text-anchor="middle" font-size="11">空き部屋情報</text>
        <rect x="430" y="135" width="130" height="30" rx="5" fill="#f8fafc" stroke="#94a3b8"/>
        <text x="495" y="154" text-anchor="middle" font-size="11">イベント開催情報</text>
        <text x="202" y="88" font-size="14" font-weight="bold">⇄</text>
        <text x="392" y="88" font-size="14" font-weight="bold">⇄</text>
        <text x="100" y="123" font-size="14" font-weight="bold">⇅</text>
        <text x="490" y="60" font-size="14" font-weight="bold">⇅</text>
        <text x="490" y="123" font-size="14" font-weight="bold">⇅</text>
      </svg>
    </div>

    <div class="h4-num"><span class="circle-num">2</span><span>${parseRuby("{帳票設計|ちょうひょうせっけい}")} <span class="vi-text" style="border:none;font-weight:600;">(Thiết kế biểu mẫu / báo cáo)</span></span></div>
    ${renderBilingual("{日常的|にちじょうてき}に{業務|ぎょうむ}で{使用|しよう}される{帳票|ちょうひょう}は、{誰|だれ}にとっても{使|つ}いやすい{設計|せっけい}にする{必要|ひつよう}があります。", "Biểu mẫu được dùng hằng ngày trong nghiệp vụ cần được thiết kế sao cho ai cũng dễ sử dụng.")}
    <div class="h5-paren">(1) ${parseRuby("{帳票設計時|ちょうひょうせっけいじ}のポイント")} <span class="vi-text" style="display:inline;border:none;">(Điểm lưu ý khi thiết kế biểu mẫu)</span></div>
    ${renderRedBox([
      {
        jp: "{各帳票|かくちょうひょう}に{共通|きょうつう}している{項目|こうもく}は、{同|おな}じような{場所|ばしょ}に{配置|はいち}する。",
        vi: "Các mục chung giữa các biểu mẫu phải đặt ở vị trí giống nhau.",
      },
      {
        jp: "{余分|よぶん}な{情報|じょうほう}は{除|のぞ}いて{必要最小限|ひつようさいしょうげん}の{情報|じょうほう}を{盛|も}り{込|こ}む。",
        vi: "Loại bỏ thông tin thừa, chỉ đưa vào lượng thông tin tối thiểu cần thiết.",
      },
      {
        jp: "{数値|すうち}データなどは3{桁|けた}ごとにカンマを{付|つ}けるなどして{読|よ}みやすくする。",
        vi: "Dữ liệu số nên ngăn cách dấu phẩy mỗi 3 chữ số để dễ đọc.",
      },
      {
        jp: "{目的|もくてき}に{応|おう}じて、{表|ひょう}やグラフ、{図形|ずけい}などを{使|つか}い{分|わ}けたレイアウトにする。",
        vi: "Tùy mục đích mà phối hợp bố cục dùng bảng, biểu đồ, hình vẽ phù hợp.",
      },
      {
        jp: "{目的|もくてき}に{応|おう}じて、バーコードなどの{特殊|とくしゅ}な{出力|しゅつりょく}も{考慮|こうりょ}する。",
        vi: "Tùy mục đích, cân nhắc cả xuất định dạng đặc biệt như mã vạch.",
      },
    ])}
    `,
        ),

        // ---- PAGE 169 (ODD) ----
        buildPage(
          169,
          "odd",
          renderSanko([
            {
              title: "ビットマップフォント",
              titleVi: "Phông chữ Bitmap",
              jp: "{文字|もじ}を{小|ちい}さな{点|てん}(ドット)の{集合|しゅうごう}で{表現|ひょうげん}したフォント({書体|しょたい})のこと。{表示|ひょうじ}や{印字|いんじ}などの{処理|しょり}は{高速|こうそく}であるが、{拡大|かくだい}・{縮小時|しゅくしょうじ}にはドットの{大|おお}きさを{変化|へんか}させるため、{文字|もじ}にギザギザが{現|あらわ}れたり{隙間|すきま}がつぶれたりして{文字|もじ}の{形|かたち}が{崩|くず}れる。",
              vi: "Phông chữ biểu diễn ký tự bằng tập hợp các chấm nhỏ (dot). Xử lý hiển thị/in nhanh nhưng khi phóng to/thu nhỏ dễ bị răng cưa hoặc vỡ nét.",
            },
            {
              title: "アウトラインフォント",
              titleVi: "Phông chữ Outline (Vector)",
              jp: "{文字|もじ}の{輪郭|りんかく}(アウトライン)をデータとして{表現|ひょうげん}したフォント({書体|しょたい})のこと。{文字|もじ}の{拡大|かくだい}・{縮小時|しゅくしょうじ}には、データを{再計算|さいけいさん}して{斜線|しゃせん}や{曲線|きょくせん}を{滑|なめ}らかに{描|えが}くことにより、{文字|もじ}をきれいに{表現|ひょうげん}することができる。",
              vi: "Phông chữ biểu diễn đường viền ký tự bằng dữ liệu toán học. Khi phóng to/thu nhỏ sẽ tính toán lại giúp đường nét mượt mà, sắc nét.",
            },
          ]),
          `
    <div class="h5-paren">(2) ${parseRuby("{帳票設計|ちょうひょうせっけい}の{手順|てじゅん}")} <span class="vi-text" style="display:inline;border:none;">(Quy trình thiết kế biểu mẫu)</span></div>
    ${renderSteps([
      {
        num: 1,
        titleJp: "{帳票|ちょうひょう}の{標準化|ひょうじゅんか}",
        titleVi: "Chuẩn hóa biểu mẫu",
        jp: "タイトルの{位置|いち}や1ページ{当|あ}たりの{行数|ぎょうすう}など、{各帳票|かくちょうひょう}に{共通|きょうつう}する{項目|こうもく}について{標準化|ひょうじゅんか}する。",
        vi: "Chuẩn hóa các mục chung của từng biểu mẫu như vị trí tiêu đề, số dòng trên một trang.",
      },
      {
        num: 2,
        titleJp: "レイアウトの{設計|せっけい}",
        titleVi: "Thiết kế bố cục",
        jp: "{各項目|かくこうもく}のレイアウト({配置|はいち})を{設計|せっけい}する。",
        vi: "Thiết kế bố cục (vị trí sắp xếp) cho từng mục.",
      },
      {
        num: 3,
        titleJp: "プリンターや{帳票用紙|ちょうひょうようし}の{決定|けってい}",
        titleVi: "Quyết định máy in & giấy in",
        jp: "{印刷|いんさつ}する{場合|ばあい}は、{利用目的|りようもくてき}に{合|あ}わせてプリンターや{印刷用紙|いんさつようし}を{決定|けってい}する。",
        vi: "Nếu in ấn, chọn máy in và khổ giấy phù hợp mục đích sử dụng.",
      },
    ])}

    <div class="h4-num"><span class="circle-num">3</span><span>${parseRuby("コード{設計|せっけい}と{入力|にゅうりょく}チェック")} <span class="vi-text" style="border:none;font-weight:600;">(Thiết kế mã &amp; Kiểm tra đầu vào)</span></span></div>
    ${renderBilingual(
      "コンピュータでは、{様々|さまざま}なコードを{用|もち}いてデータを{表現|ひょうげん}します。これらのコードは、{利用者|りようしゃ}が{理解|りかい}しやすいように、{利用目的|りようもくてき}や{適用分野|てきようぶんや}に{合|あ}わせて{設計|せっけい}する{必要|ひつよう}があります。また、{利用者|りようしゃ}が{入力|にゅうりょく}した{内容|ないよう}をコンピュータ{側|がわ}でチェックする{必要|ひつよう}もあります。{利用者|りようしゃ}が{気付|きづ}きにくい{誤|あやま}りをチェックし、{結果|けっか}として{使|つ}いやすくなるように{設計|せっけい}します。",
      "Trong máy tính, dữ liệu được biểu thị bằng nhiều loại mã (code). Cần thiết kế mã phù hợp mục đích để người dùng dễ hiểu, đồng thời phía máy tính phải kiểm tra nội dung người dùng nhập để phát hiện các lỗi khó nhận ra.",
    )}
    <div class="h5-paren">(1) ${parseRuby("コード{設計|せっけい}")} <span class="vi-text" style="display:inline;border:none;">(Thiết kế mã)</span></div>
    ${renderBilingual("{代表的|だいひょうてき}なコード{設計|せっけい}の{方法|ほうほう}には、{次|つぎ}のようなものがあります。", "Các phương pháp thiết kế mã tiêu biểu gồm:")}
    ${renderTable(
      ["{名称|めいしょう}", "{説明|せつめい}"],
      ["Tên loại mã", "Giải thích"],
      [
        [
          { jp: "{順番|じゅんばん}コード", vi: "Mã tuần tự" },
          {
            jp: "{先頭|せんとう}から{連続|れんぞく}した{番号|ばんごう}を{付|つ}ける{方法|ほうほう}。「シーケンスコード」ともいう。{例|たと}えば、「001」から{始|はじ}まる{連番|れんばん}を{振|ふ}る。",
            vi: "Đánh số liên tiếp từ đầu. Còn gọi là Sequence Code. Ví dụ đánh số liên tiếp từ 「001」.",
          },
        ],
        [
          { jp: "{区分|くぶん}コード", vi: "Mã phân nhóm" },
          {
            jp: "グループに{分|わ}け、グループごとに{連番|れんばん}を{割|わ}り{振|ふ}る{方法|ほうほう}。「{分類|ぶんるい}コード」ともいう。{例|たと}えば、「{野球|やきゅう}」、「テニス」、「ゴルフ」のグループに{分|わ}け、それぞれ「1001」、「2001」、「3001」から{始|はじ}まる{連番|れんばん}を{振|ふ}る。",
            vi: "Chia theo nhóm và gán số liên tiếp cho từng nhóm (Classification Code). Ví dụ Bóng chày 1001~, Tennis 2001~, Golf 3001~.",
          },
        ],
        [
          { jp: "{桁別|けたべつ}コード", vi: "Mã theo vị trí chữ số" },
          {
            jp: "コードの{桁|けた}に、{何|なん}らかの{意味|いみ}を{持|も}たせる{方法|ほうほう}。{例|たと}えば、{先頭|せんとう}の{桁|けた}から、{入社年数|にゅうしゃねんすう}4{桁|けた}と{社員番号|しゃいんばんごう}3{桁|けた}で{合計|ごうけい}7{桁|けた}のコードにする。「2025001」や「2025002」など。",
            vi: "Gán ý nghĩa nhất định cho từng hàng chữ số của mã. Ví dụ 4 số năm vào công ty + 3 số mã nhân viên = 7 chữ số (2025001, 2025002).",
          },
        ],
        [
          { jp: "{表意|ひょうい}コード", vi: "Mã biểu ý" },
          {
            jp: "コードに{文字列|もじれつ}を{用|もち}いて、{何|なん}らかの{意味|いみ}を{持|も}たせる{方法|ほうほう}。{例|たと}えば、{先頭|せんとう}の{桁|けた}から、{紙|かみ}の{規格|きかく}、サイズ、{色|いろ}、{枚数|まいすう}を{意味|いみ}する{文字列|もじれつ}や{数字|すうじ}を{割|わ}り{振|ふ}る。「A4W500」でA4の{白|しろ}で500{枚|まい}など。",
            vi: "Dùng chuỗi ký tự mang ý nghĩa gợi nhớ trực tiếp. Ví dụ 「A4W500」 nghĩa là giấy A4, màu trắng (White), 500 tờ.",
          },
        ],
        [
          { jp: "{合成|ごうせい}コード", vi: "Mã tổng hợp" },
          {
            jp: "上記のコード{設計|せっけい}を{組|く}み{合|あ}わせる{方法|ほうほう}。",
            vi: "Phương pháp kết hợp các loại mã nêu trên.",
          },
        ],
      ],
    )}
    `,
        ),

        // ---- PAGE 170 (EVEN) ----
        buildPage(
          170,
          "even",
          renderSanko([
            {
              title: "チェックキャラクター",
              titleVi: "Ký tự kiểm tra (Check Character)",
              jp: "{誤|あやま}りを{検査|けんさ}するための{文字|もじ}のこと。「{検査文字|けんさもじ}」ともいう。また、{追加|ついか}する{文字|もじ}が{数字|すうじ}であるときは、「チェックデジット」ともいう。",
              vi: "Ký tự thêm vào để kiểm tra lỗi nhập liệu. Khi ký tự thêm vào là chữ số thì gọi là “Check Digit”.",
            },
            {
              title: "コントロールトータルチェック",
              titleVi: "Kiểm tra tổng kiểm soát",
              jp: "データを{入力|にゅうりょく}した{件数|けんすう}の{合計|ごうけい}と、データを{出力|しゅつりょく}した{件数|けんすう}の{合計|ごうけい}を{照合|しょうごう}することで、データの{漏|も}れや{重複|ちょうふく}がないかどうかをチェックすること。",
              vi: "Đối chiếu tổng số bản ghi đầu vào và tổng số bản ghi đầu ra để kiểm tra xem có bị sót hay trùng lặp dữ liệu không.",
            },
          ]),
          `
    <div class="h5-paren">(2) ${parseRuby("コード{設計|せっけい}の{手順|てじゅん}")} <span class="vi-text" style="display:inline;border:none;">(Quy trình thiết kế mã)</span></div>
    ${renderBilingual("{一般的|いっぱんてき}なコード{設計|せっけい}の{手順|てじゅん}は、{次|つぎ}のとおりです。", "Quy trình thiết kế mã thông thường như sau:")}
    ${renderSteps([
      {
        num: 1,
        titleJp: "コード{化|か}するデータの{検討|けんとう}",
        titleVi: "Xem xét dữ liệu cần mã hóa",
        jp: "どのデータをコード{化|か}するのかを{検討|けんとう}する。その{際|さい}、コード{化|か}する{目的|もくてき}を{明確化|めいかくか}する。",
        vi: "Xem xét mã hóa dữ liệu nào và làm rõ mục đích mã hóa.",
      },
      {
        num: 2,
        titleJp:
          "コードの{使用範囲|しようはんい}や{使用期間|しようきかん}の{検討|けんとう}",
        titleVi: "Xem xét phạm vi và thời gian sử dụng mã",
        jp: "コードが{使用|しよう}される{影響範囲|えいきょうはんい}を{調査|ちょうさ}し、{一時的|いちじてき}なコードなのか、{永続的|えいぞくてき}に{使用|しよう}するコードなのかを{検討|けんとう}する。",
        vi: "Điều tra phạm vi ảnh hưởng, xem là mã tạm thời hay dùng lâu dài.",
      },
      {
        num: 3,
        titleJp: "コードの{桁数|けたすう}の{検討|けんとう}",
        titleVi: "Xem xét số chữ số của mã",
        jp: "コードを{追加|ついか}できる{最大件数|さいだいけんすう}を{見積|みつ}もり、コードに{必要|ひつよう}な{桁数|けたすう}を{検討|けんとう}する。",
        vi: "Ước tính số lượng tối đa có thể thêm mới để quyết định độ dài mã cần thiết.",
      },
      {
        num: 4,
        titleJp: "{入力|にゅうりょく}チェックの{検討|けんとう}",
        titleVi: "Xem xét kiểm tra đầu vào",
        jp: "{必要|ひつよう}に{応|おう}じて、{入力|にゅうりょく}チェックを{検討|けんとう}する。",
        vi: "Xem xét phương pháp kiểm tra lỗi nhập liệu tùy theo nhu cầu.",
      },
      {
        num: 5,
        titleJp: "コードの{体系化|たいけいか}",
        titleVi: "Hệ thống hóa mã",
        jp: "{上記|じょうき}の{検討内容|けんとうないよう}をもとに、コードを{決定|けってい}し、コード{表|ひょう}を{作成|さくせい}する。",
        vi: "Dựa trên các nội dung trên để chốt mã và lập bảng mã.",
      },
    ])}

    <div class="h5-paren">(3) ${parseRuby("{入力|にゅうりょく}チェック")} <span class="vi-text" style="display:inline;border:none;">(Kiểm tra đầu vào - Input Check)</span></div>
    ${renderBilingual("{代表的|だいひょうてき}な{入力|にゅうりょく}チェックの{方法|ほうほう}には、{次|つぎ}のようなものがあります。", "Các phương pháp kiểm tra dữ liệu đầu vào tiêu biểu gồm:")}
    ${renderTable(
      ["{名称|めいしょう}", "{説明|せつめい}"],
      ["Tên kiểm tra", "Giải thích"],
      [
        [
          {
            jp: "ニューメリックチェック",
            vi: "Kiểm tra kiểu số (Numeric Check)",
          },
          {
            jp: "{利用者|りようしゃ}が{入力|にゅうりょく}したデータが、{数値|すうち}であるかどうかを{判別|はんべつ}する。{例|たと}えば、{数字|すうじ}だけ{入力|にゅうりょく}させたい{場合|ばあい}に、{文字列|もじれつ}が{含|ふく}まれていないかなどをチェックする。",
            vi: "Phân biệt xem dữ liệu nhập vào có phải là số hay không (ví dụ kiểm tra có lẫn chữ cái khi chỉ cho nhập số).",
          },
        ],
        [
          {
            jp: "フォーマットチェック",
            vi: "Kiểm tra định dạng (Format Check)",
          },
          {
            jp: "{利用者|りようしゃ}が{入力|にゅうりょく}したデータが、フォーマット({一定|いってい}の{形式|けいしき})に{従|したが}っているかどうかを{判別|はんべつ}する。{例|たと}えば、{郵便番号|ゆうびんばんごう}が「ー」で{区切|くぎ}られているかなどをチェックする。",
            vi: "Kiểm tra dữ liệu có tuân theo định dạng quy định không (ví dụ mã bưu điện có dấu gạch nối hay không).",
          },
        ],
        [
          { jp: "リミットチェック", vi: "Kiểm tra giới hạn (Limit Check)" },
          {
            jp: "{利用者|りようしゃ}が{入力|にゅうりょく}したデータが、{一定|いってい}の{範囲|はんい}に{収|おさ}まっているかどうかを{判別|はんべつ}する。{例|たと}えば、{月数|つきすう}に「13」と{入力|にゅうりょく}していないかなどをチェックする。",
            vi: "Kiểm tra dữ liệu có nằm trong phạm vi cho phép không (ví dụ kiểm tra xem tháng có bị nhập thành 「13」 hay không).",
          },
        ],
        [
          {
            jp: "{照合|しょうごう}チェック",
            vi: "Kiểm tra đối chiếu (Matching Check)",
          },
          {
            jp: "{利用者|りようしゃ}が{入力|にゅうりょく}したデータが{存在|そんざい}するかどうかを、マスタデータ({基準|きじゅん}となるデータ)と{照|て}らし{合|あ}わせる。",
            vi: "Đối chiếu dữ liệu nhập vào với dữ liệu gốc (Master Data) xem có tồn tại hay không.",
          },
        ],
        [
          { jp: "{組合|くみあわ}せチェック", vi: "Kiểm tra tổ hợp" },
          {
            jp: "{利用者|りようしゃ}が{入力|にゅうりょく}した{複数|ふくすう}のデータの{組合|くみあわ}せに{矛盾|むじゅん}がないかどうかを{判別|はんべつ}する。",
            vi: "Phân biệt xem sự kết hợp giữa nhiều dữ liệu nhập vào có mâu thuẫn không.",
          },
        ],
        [
          { jp: "バランスチェック", vi: "Kiểm tra cân bằng" },
          {
            jp: "{利用者|りようしゃ}が{入力|にゅうりょく}した{複数|ふくすう}の{関係|かんけい}のあるデータのバランスが{正|ただ}しいかどうかを{判別|はんべつ}する。{例|たと}えば、{仕入数|しいれすう}と{販売数|はんばいすう}の{関係|かんけい}に{矛盾|むじゅん}がないかなどをチェックする。",
            vi: "Kiểm tra tính cân bằng hợp lý giữa các dữ liệu liên quan (ví dụ số lượng nhập kho và số lượng bán ra).",
          },
        ],
        [
          { jp: "{重複|ちょうふく}チェック", vi: "Kiểm tra trùng lặp" },
          {
            jp: "{利用者|りようしゃ}が{入力|にゅうりょく}したデータが、{重複|ちょうふく}していないかどうかを{判別|はんべつ}する。",
            vi: "Kiểm tra xem dữ liệu nhập vào có bị trùng lặp hay không.",
          },
        ],
        [
          { jp: "{論理|ろんり}チェック", vi: "Kiểm tra logic" },
          {
            jp: "{利用者|りようしゃ}が{入力|にゅうりょく}したデータが、{論理的|ろんりてき}に{正|ただ}しいかどうかを{判別|はんべつ}する。{例|たと}えば、{注文日|ちゅうもんび}が{入力日以前|にゅうりょくびいぜん}の{営業日|えいぎょうび}かどうかなどをチェックする。",
            vi: "Kiểm tra tính hợp lý logic của dữ liệu (ví dụ ngày đặt hàng có phải ngày làm việc trước ngày nhập hay không).",
          },
        ],
      ],
    )}
    `,
        ),
      ];

      // ============== 3. COMPLETE DATA FOR 3-2 (pp.171-175) ==============
      const html32 = [
        // ---- PAGE 171 (ODD) ----
        buildPage(
          171,
          "odd",
          renderSanko([
            {
              title: "Webコンテンツ",
              titleVi: "Nội dung Web",
              jp: "Webブラウザ{上|じょう}の{静止画|せいしが}・{動画|どうが}・{音声|おんせい}・{文字列|もじれつ}などの{情報|じょうほう}やデータの{総称|そうしょう}のこと。",
              vi: "Tên gọi chung của thông tin và dữ liệu trên trình duyệt Web như ảnh tĩnh, video, âm thanh, chuỗi văn bản.",
            },
            {
              title: "ハイパーメディア",
              titleVi: "Siêu phương tiện (Hypermedia)",
              jp: "{文字列|もじれつ}を{対象|たいしょう}としたハイパーテキストを{拡張|かくちょう}した{概念|がいねん}で、{文字列|もじれつ}、{静止画|せいしが}、{動画|どうが}、{音声|おんせい}などを{関係付|かんけいづ}けて、{多様|たよう}なアクセスを{可能|かのう}にした{形態|けいたい}のこと。",
              vi: "Khái niệm mở rộng từ siêu văn bản (Hypertext), liên kết văn bản, ảnh tĩnh, video, âm thanh giúp truy cập đa dạng.",
            },
            {
              title: "コンテナフォーマット",
              titleVi: "Định dạng chứa (Container Format)",
              jp: "「コンテナ」は{入|い}れ{物|もの}を{意味|いみ}し、「コンテナフォーマット」とは{静止画|せいしが}や{動画|どうが}、{音声|おんせい}などの{様々|さまざま}なデータを{格納|かくのう}するためのファイル{形式|けいしき}のこと。{主|おも}にマルチメディアのデータを{格納|かくのう}するファイル{形式|けいしき}のことを{指|さ}す。",
              vi: "Định dạng tệp dùng để chứa nhiều loại dữ liệu đa phương tiện như ảnh, video, âm thanh.",
            },
            {
              title: "ストリーミング",
              titleVi: "Truyền phát trực tuyến (Streaming)",
              jp: "{音声|おんせい}や{動画|どうが}などのWebコンテンツを{効率的|こうりつてき}に{配信|はいしん}・{再生|さいせい}する{技術|ぎじゅつ}のこと。データをダウンロードしながら{再生|さいせい}するため、{利用者|りようしゃ}はダウンロードの{終了|しゅうりょう}を{待|ま}つ{必要|ひつよう}がない。インターネットから{映画|えいが}を{見|み}たり、{音楽|おんがく}を{聴|き}いたりすることがより{容易|ようい}になる。",
              vi: "Kỹ thuật truyền và phát nội dung âm thanh/video vừa tải vừa phát, người dùng không cần chờ tải xong.",
            },
            {
              title: "PDF",
              titleVi: "Định dạng PDF",
              jp: "PCの{機種|きしゅ}や{環境|かんきょう}にかかわらず、{元|もと}のアプリケーションで{作成|さくせい}したとおりに{正確|せいかく}に{表示|ひょうじ}できるファイル{形式|けいしき}のこと。{作成|さくせい}したアプリケーションがなくてもファイルを{表示|ひょうじ}できるので、{閲覧用|えつらんよう}によく{利用|りよう}されている。「Portable Document Format」の{略|りゃく}。",
              vi: "Định dạng tệp hiển thị chính xác như khi tạo bất kể dòng máy hay môi trường, rất hay dùng để xem tài liệu.",
            },
          ]),
          `
    <div class="section-banner">
      <div class="section-num-box">3-2</div>
      <div class="section-title-box">
        <h2>${parseRuby("{情報|じょうほう}メディア")}</h2>
        <div class="vi-text" style="border:none;padding:0;font-weight:700;">Phương tiện thông tin (Information Media)</div>
      </div>
    </div>

    <div class="sub-h3">3-2-1 マルチメディア${parseRuby("{技術|ぎじゅつ}")} <span class="vi-text" style="border:none;font-size:0.82em;">(Công nghệ đa phương tiện)</span></div>
    ${renderBilingual(
      "{情報|じょうほう}メディアを{活用|かつよう}するためには、コンピュータ{上|じょう}で{文字|もじ}や{数字|すうじ}、{静止画|せいしが}、{動画|どうが}、{音声|おんせい}などの{情報|じょうほう}を{統合的|とうごうてき}に{扱|あつか}うことができる「マルチメディア{技術|ぎじゅつ}」が{不可欠|ふかけつ}です。",
      "Để tận dụng phương tiện thông tin, “Công nghệ đa phương tiện” giúp xử lý tích hợp chữ viết, con số, ảnh tĩnh, video, âm thanh trên máy tính là không thể thiếu.",
    )}
    ${renderBilingual(
      "「マルチメディア」とは、{文字|もじ}や{数字|すうじ}だけでなく、{静止画|せいしが}や{動画|どうが}、{音声|おんせい}など、{様々|さまざま}な{種類|しゅるい}のアナログデータをデジタル{化|か}し{統合|とうごう}したものです。「Webコンテンツ」、「ハイパーメディア」、「ストリーミング」などのマルチメディアコンテンツを{作成|さくせい}したり、{文字列|もじれつ}や{画像|がぞう}などを「PDF」として{電子文書化|でんしぶんしょか}したりして、インタラクティブな{情報伝達|じょうほうでんたつ}の{手段|しゅだん}として{利用|りよう}できます。",
      "“Đa phương tiện (Multimedia)” là sự số hóa và tích hợp nhiều loại dữ liệu tương tự như chữ, số, ảnh tĩnh, video, âm thanh. Có thể tạo Web Content, Hypermedia, Streaming hoặc tài liệu điện tử PDF để truyền đạt thông tin tương tác.",
    )}
    ${renderBilingual(
      "また、{文字列|もじれつ}、{静止画|せいしが}、{動画|どうが}、{音声|おんせい}などを{統合|とうごう}することを「オーサリング」と{呼|よ}び、オーサリング{環境|かんきょう}を{提供|ていきょう}するソフトウェアのことを「マルチメディアオーサリングツール」といいます。",
      "Ngoài ra, việc tích hợp chữ, ảnh tĩnh, video, âm thanh gọi là “Authoring”, và phần mềm cung cấp môi trường đó gọi là “Multimedia Authoring Tool”.",
    )}

    <div class="h4-num"><span class="circle-num">1</span><span>${parseRuby("{静止画|せいしが}")} <span class="vi-text" style="border:none;font-weight:600;">(Ảnh tĩnh)</span></span></div>
    ${renderBilingual(
      "「{静止画|せいしが}」とは、{図形|ずけい}や{絵画|かいが}、{写真|しゃしん}などの{動|うご}かない{画像|がぞう}のことをいいます。{読|よ}み{込|こ}んだ{画像|がぞう}を{表示|ひょうじ}、{加工|かこう}、{保存|ほぞん}するには、{色|いろ}の{表現|ひょうげん}や{要素|ようそ}について{理解|りかい}しておく{必要|ひつよう}があります。",
      "“Ảnh tĩnh” là hình ảnh không chuyển động như hình vẽ, tranh, ảnh chụp. Để hiển thị, xử lý và lưu trữ ảnh, cần hiểu cách biểu diễn và các yếu tố của màu sắc.",
    )}
    <div class="h5-paren">(1) ${parseRuby("{色|いろ}の{構成|こうせい}")} <span class="vi-text" style="display:inline;border:none;">(Cấu tạo màu sắc)</span></div>
    ${renderBilingual("ディスプレイでカラー{表示|ひょうじ}したり、プリンターでカラー{印刷|いんさつ}したりするには、「{光|ひかり}の3{原色|げんしょく}(RGB)」と「{色|いろ}の3{原色|げんしょく}(CMYK)」といった{色|いろ}の{構成方法|こうせいほうほう}が{使用|しよう}されます。", "Để hiển thị màu trên màn hình hoặc in màu bằng máy in, người ta dùng “3 màu gốc của ánh sáng (RGB)” và “3 màu gốc của màu sắc (CMYK)”.")}
    ${renderTable(
      ["{名称|めいしょう}", "{説明|せつめい}"],
      ["Tên hệ màu", "Giải thích"],
      [
        [
          {
            jp: "{光|ひかり}の3{原色|げんしょく} (RGB)",
            vi: "3 màu gốc ánh sáng (RGB)",
          },
          {
            jp: "ディスプレイのカラー{表示|ひょうじ}は、Red({赤|あか})、Green({緑|みどり})、Blue({青|あお})の3つの{光|ひか}る{点|てん}で{構成|こうせい}される。すべての{色|いろ}はRGBのそれぞれの{光|ひかり}の{強弱|きょうじゃく}で{表現|ひょうげん}し、RGBのすべてを{光|ひか}らせると{白色|しろいろ}、RGBのすべてを{光|ひか}らせないと{黒色|くろいろ}になる。",
            vi: "Hiển thị màu màn hình gồm 3 điểm phát sáng Đỏ (Red), Lục (Green), Lam (Blue). Bật sáng hết cả 3 sẽ thành màu trắng; tắt hết thành màu đen (Trộn màu cộng).",
          },
        ],
        [
          {
            jp: "{色|いろ}の3{原色|げんしょく} (CMYK)",
            vi: "3 màu gốc sắc tố (CMYK)",
          },
          {
            jp: "プリンターでカラー{印刷|いんさつ}する{場合|ばあい}は、Cyan({水色|みずいろ})、Magenta({赤紫|あかむらさき})、Yellow({黄|き})を{混|ま}ぜ{合|あ}わせて{色|いろ}が{作|つく}り{出|だ}される。CMYを{混|ま}ぜると{黒色|くろいろ}になるが、{鮮|あざ}やかな{黒|くろ}にするためにBlack({黒|くろ})を{加|くわ}えたCMYKインクが{利用|りよう}される。",
            vi: "Khi in màu, trộn Lơ (Cyan), Hồng cánh sen (Magenta), Vàng (Yellow). Trộn CMY ra đen nhưng để đen đậm nét hơn người ta thêm mực Đen (Key/Black) thành CMYK.",
          },
        ],
      ],
    )}

    <div class="diagram-card">
      <div class="diagram-title">${parseRuby("{光|ひかり}の3{原色|げんしょく}(RGB) と {色|いろ}の3{原色|げんしょく}(CMYK)")}</div>
      <svg viewBox="0 0 600 205" style="max-width:100%;height:auto;">
        <!-- RGB -->
        <rect x="10" y="10" width="275" height="185" rx="8" fill="#111827"/>
        <text x="147" y="28" text-anchor="middle" fill="#fff" font-size="12" font-weight="bold">光の3原色 (RGB - Cộng sáng)</text>
        <circle cx="147" cy="82" r="46" fill="#ff0000" fill-opacity="0.72"/>
        <circle cx="117" cy="130" r="46" fill="#00ff00" fill-opacity="0.72"/>
        <circle cx="177" cy="130" r="46" fill="#0000ff" fill-opacity="0.72"/>
        <circle cx="147" cy="112" r="16" fill="#ffffff"/>
        <text x="147" y="55" text-anchor="middle" fill="#fff" font-size="11" font-weight="bold">赤(R)</text>
        <text x="90" y="150" text-anchor="middle" fill="#fff" font-size="11" font-weight="bold">緑(G)</text>
        <text x="204" y="150" text-anchor="middle" fill="#fff" font-size="11" font-weight="bold">青(B)</text>
        <text x="147" y="116" text-anchor="middle" fill="#111" font-size="10" font-weight="bold">白</text>
        <!-- CMYK -->
        <rect x="315" y="10" width="275" height="185" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
        <text x="452" y="28" text-anchor="middle" fill="#111" font-size="12" font-weight="bold">色の3原色 (CMYK - Trộn mực)</text>
        <circle cx="452" cy="82" r="46" fill="#00ffff" fill-opacity="0.68"/>
        <circle cx="422" cy="130" r="46" fill="#ff00ff" fill-opacity="0.68"/>
        <circle cx="482" cy="130" r="46" fill="#ffff00" fill-opacity="0.68"/>
        <circle cx="452" cy="112" r="16" fill="#111111"/>
        <text x="452" y="55" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="bold">シアン(C)</text>
        <text x="392" y="150" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="bold">マゼンタ(M)</text>
        <text x="512" y="150" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="bold">イエロー(Y)</text>
        <text x="452" y="116" text-anchor="middle" fill="#fff" font-size="9" font-weight="bold">黒(K)</text>
      </svg>
    </div>
    `,
        ),

        // ---- PAGE 172 (EVEN) ----
        buildPage(
          172,
          "even",
          renderSanko([
            {
              title: "{映像|えいぞう}の{規格|きかく}",
              titleVi: "Các chuẩn độ phân giải hình ảnh",
              bodyHtml: `
          ${renderBilingual("テレビやディスプレイなどの{映像|えいぞう}の{規格|きかく}には、{次|つぎ}のようなものがある。", "Các chuẩn màn hình/TV gồm có:")}
          <table class="tb-table" style="font-size:0.8rem;">
            <tr><td><strong>フルHD</strong></td><td>1,920×1,080 (約207万画素). FHD, 2K.</td></tr>
            <tr><td><strong>4K</strong></td><td>3,840×2,160 (約829万画素). Ngang &amp; dọc gấp 2 lần Full HD (diện tích gấp 4).</td></tr>
            <tr><td><strong>8K</strong></td><td>7,680×4,320 (約3,318万画素). Ngang &amp; dọc gấp 2 lần 4K (diện tích gấp 4).</td></tr>
          </table>
          <svg viewBox="0 0 230 135" style="width:100%;height:auto;background:#fff;border:1px solid #cbd5e1;border-radius:6px;">
            <rect x="10" y="10" width="200" height="112" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
            <text x="195" y="25" text-anchor="end" font-size="11" font-weight="bold">8K (7,680×4,320)</text>
            <rect x="10" y="66" width="100" height="56" fill="#fecaca" stroke="#dc2626" stroke-width="1.5"/>
            <text x="104" y="80" text-anchor="end" font-size="10" font-weight="bold">4K (3,840×2,160)</text>
            <rect x="10" y="94" width="50" height="28" fill="#fca5a5" stroke="#dc2626" stroke-width="1.5"/>
            <text x="35" y="112" text-anchor="middle" font-size="8" font-weight="bold">フルHD</text>
          </svg>
        `,
            },
            {
              title: "{非可逆圧縮方式|ひかぎゃくあっしゅくほうしき}",
              titleVi: "Phương pháp nén mất dữ liệu (Lossy)",
              jp: "{画像|がぞう}などのファイルを{圧縮|あっしゅく}し、そのファイルを{伸長|しんちょう}しても{完全|かんぜん}にもとどおりに{復元|ふくげん}できないデータ{圧縮方法|あっしゅくほうほう}のこと。",
              vi: "Phương pháp nén mà khi giải nén không thể khôi phục hoàn toàn nguyên vẹn như ban đầu.",
            },
            {
              title: "{可逆圧縮方式|かぎゃくあっしゅくほうしき}",
              titleVi: "Phương pháp nén không mất dữ liệu (Lossless)",
              jp: "{画像|がぞう}などのファイルを{圧縮|あっしゅく}し、そのファイルを{伸長|しんちょう}して{完全|かんぜん}にもとどおりに{復元|ふくげん}できるデータ{圧縮方法|あっしゅくほうほう}のこと。",
              vi: "Phương pháp nén mà khi giải nén có thể khôi phục hoàn toàn nguyên vẹn như ban đầu.",
            },
            {
              title: "{圧縮率|あっしゅくりつ}",
              titleVi: "Tỉ lệ nén",
              jp: "データ{圧縮|あっしゅく}の{比率|ひりつ}のこと。{圧縮率|あっしゅくりつ}が{高|たか}いほど、ファイルサイズを{小|ちい}さくできる。",
              vi: "Tỉ lệ nén dữ liệu. Tỉ lệ nén càng cao thì kích thước tệp càng nhỏ.",
            },
            {
              title: "Exif (エグジフ)",
              titleVi: "Định dạng siêu dữ liệu Exif",
              jp: "デジタルカメラで{撮影|さつえい}した{画像|がぞう}ファイルの{規格|きかく}のこと。{撮影日付|さつえいひづけ}や{解像度|かいぞうど}などの{画像情報|がぞうじょうほう}を{追加|ついか}でき、{編集|へんしゅう}や{印刷|いんさつ}に{活用|かつよう}できる。「Exchangeable Image File Format」の{略|りゃく}。",
              vi: "Chuẩn lưu thông tin bổ sung (ngày chụp, độ phân giải...) vào tệp ảnh máy ảnh số.",
            },
          ]),
          `
    <div class="h5-paren">(2) ${parseRuby("{色|いろ}の3{要素|ようそ}")} <span class="vi-text" style="display:inline;border:none;">(3 yếu tố của màu sắc)</span></div>
    ${renderBilingual("{色|いろ}には、「{色相|しきそう}」、「{明度|めいど}」、「{彩度|さいど}」と{呼|よ}ばれる3つの{要素|ようそ}があります。これらの3つの{要素|ようそ}を{調整|ちょうせい}することで、{色|いろ}の{統一感|とういつかん}を{出|だ}したり、アクセントとして{目立|めだ}つ{色|いろ}を{用|もち}いたりするなど、{様々|さまざま}な{工夫|くふう}ができます。", "Màu sắc có 3 yếu tố: “Sắc độ (Hue)”, “Độ sáng (Lightness/Value)”, “Độ bão hòa (Saturation)”. Điều chỉnh 3 yếu tố này giúp tạo sự thống nhất hoặc làm màu nổi bật làm điểm nhấn.")}
    ${renderTable(
      ["{名称|めいしょう}", "{説明|せつめい}"],
      ["Tên yếu tố", "Giải thích"],
      [
        [
          { jp: "{色相|しきそう}", vi: "Sắc độ (Hue)" },
          {
            jp: "{色|いろ}の{持|も}つ{色合|いろあ}いのこと。{色相|しきそう}は、{色|いろ}を{環状|かんじょう}に{配置|はいち}した「{色相環|しきそうかん}」で{表|あらわ}す。",
            vi: "Tông màu riêng của màu đó, biểu diễn bằng “Vòng tròn màu (色相環)”.",
          },
        ],
        [
          { jp: "{明度|めいど}", vi: "Độ sáng (Brightness/Value)" },
          {
            jp: "{色|いろ}の{明|あか}るさのこと。{明度|めいど}が{高|たか}いほど{白|しろ}に{近|ちか}くなり、{低|ひく}いほど{黒|くろ}に{近|ちか}くなる。",
            vi: "Độ sáng tối của màu. Càng cao càng gần màu trắng, càng thấp càng gần màu đen.",
          },
        ],
        [
          { jp: "{彩度|さいど}", vi: "Độ bão hòa (Saturation)" },
          {
            jp: "{色|いろ}の{鮮|あざ}やかさのこと。{彩度|さいど}が{高|たか}いほど{原色|げんしょく}に{近|ちか}い{派手|はで}な{色味|いろみ}になり、{低|ひく}いほど{落|お}ち{着|つ}いた{地味|じみ}な{色味|いろみ}になる。",
            vi: "Độ rực rỡ của màu. Càng cao càng rực rỡ gần màu gốc, càng thấp càng trầm nhạt.",
          },
        ],
      ],
    )}

    <div class="h5-paren">(3) ${parseRuby("{画像|がぞう}の{品質|ひんしつ}")} <span class="vi-text" style="display:inline;border:none;">(Chất lượng hình ảnh)</span></div>
    ${renderBilingual("{画像|がぞう}の{品質|ひんしつ}は、{画素|がそ}や{解像度|かいぞうど}、{階調|かいちょう}によって{決|き}まります。", "Chất lượng hình ảnh được quyết định bởi điểm ảnh, độ phân giải và cấp độ màu.")}
    ${renderTable(
      ["{名称|めいしょう}", "{説明|せつめい}"],
      ["Thuật ngữ", "Giải thích"],
      [
        [
          { jp: "{画素|がそ}", vi: "Điểm ảnh (Pixel)" },
          {
            jp: "{画像|がぞう}を{構成|こうせい}する{点|てん}のことで、{画像|がぞう}の{最小単位|さいしょうたんい}を{表|あらわ}す。{画素数|がそすう}が{多|おお}いほど{情報量|じょうほうりょう}は{大|おお}きくなる。「ピクセル」、「ドット」ともいう。",
            vi: "Là điểm nhỏ nhất cấu thành ảnh. Càng nhiều điểm ảnh thì lượng thông tin càng lớn. Còn gọi là Pixel, Dot.",
          },
        ],
        [
          { jp: "{解像度|かいぞうど}", vi: "Độ phân giải (Resolution)" },
          {
            jp: "{画素|がそ}の{密度|みつど}を{表|あらわ}す{値|あたい}のことで、{画像|がぞう}のきめ{細|こま}やかさや{滑|なめ}らかさを{表|あらわ}す{尺度|しゃくど}になる。{解像度|かいぞうど}が{高|たか}いほどより{自然|しぜん}で{鮮明|せんめい}な{画像|がぞう}になり、{低|ひく}いと{画像|がぞう}にギザギザが{表示|ひょうじ}されたりする。1インチ({約|やく}2.5cm){当|あ}たりの{画素数|がそすう}を「ppi(pixels per inch)」の{単位|たんい}で{表|あらわ}す。",
            vi: "Mật độ điểm ảnh, biểu thị độ mịn và sắc nét. Đơn vị ppi (số điểm ảnh trên 1 inch ≈ 2.54cm).",
          },
        ],
        [
          { jp: "{階調|かいちょう}", vi: "Cấp độ sắc thái (Gradation)" },
          {
            jp: "{色|いろ}の{濃淡|のうたん}の{変化|へんか}、つまりグラデーションのことで、{画像表現|がぞうひょうげん}の{細|こま}やかさを{表|あらわ}す{尺度|しゃくど}になる。{階調|かいちょう}が{多|おお}いほど{滑|なめ}らかな{画像|がぞう}になり、{少|すく}ないほど{色|いろ}がはっきりした{画像|がぞう}になる。「コントラスト」ともいう。",
            vi: "Sự chuyển sắc đậm nhạt (gradation). Nhiều cấp độ ảnh càng mượt mà.",
          },
        ],
      ],
    )}

    <div class="h5-paren">(4) ${parseRuby("{静止画|せいしが}のファイル{形式|けいしき}")} <span class="vi-text" style="display:inline;border:none;">(Các định dạng tệp ảnh tĩnh)</span></div>
    ${renderTable(
      ["{形式|けいしき}", "{拡張子|かくちょうし}", "{説明|せつめい}"],
      ["Định dạng", "Phần mở rộng", "Giải thích"],
      [
        [
          { jp: "JPEG (ジェイペグ)", vi: "JPEG" },
          { jp: ".jpg<br>.jpeg", vi: ".jpg / .jpeg" },
          {
            jp: "{非可逆圧縮方式|ひかぎゃくあっしゅくほうしき}のファイル{形式|けいしき}。24ビットフルカラー({約|やく}1,677{万色|まんしょく})を{扱|あつか}うことができ、{圧縮率|あっしゅくりつ}が{変|か}えられる。{静止画|せいしが}の{国際標準|こくさいひょうじゅん}である。「Joint Photographic Experts Group」の{略|りゃく}。",
            vi: "Nén mất dữ liệu, hỗ trợ 24-bit full color (~16,77 triệu màu), chỉnh được tỉ lệ nén. Chuẩn quốc tế cho ảnh tĩnh (ảnh chụp).",
          },
        ],
        [
          { jp: "GIF (ジフ)", vi: "GIF" },
          { jp: ".gif", vi: ".gif" },
          {
            jp: "{可逆圧縮方式|かぎゃくあっしゅくほうしき}のファイル{形式|けいしき}。8ビットカラー(256{色|しょく})を{扱|あつか}うことができる。「Graphics Interchange Format」の{略|りゃく}。",
            vi: "Nén không mất dữ liệu, hỗ trợ màu 8-bit (256 màu), dùng tốt cho hình minh họa đơn giản/ảnh động nhẹ.",
          },
        ],
        [
          { jp: "BMP (ビットマップ)", vi: "BMP" },
          { jp: ".bmp", vi: ".bmp" },
          {
            jp: "{静止画|せいしが}を{圧縮|あっしゅく}せず、ドットの{集|あつ}まりとして{保存|ほぞん}するファイル{形式|けいしき}。「Bit Map」の{略|りゃく}。",
            vi: "Lưu ảnh không nén dưới dạng tập hợp các chấm điểm ảnh, dung lượng lớn.",
          },
        ],
        [
          { jp: "TIFF (ティフ)", vi: "TIFF" },
          { jp: ".tif", vi: ".tif" },
          {
            jp: "{可逆圧縮方式|かぎゃくあっしゅくほうしき}のファイル{形式|けいしき}。{圧縮|あっしゅく}を{行|おこな}うかどうかを{指定|してい}できるほか、{記憶形式|きおくけいしき}の{属性情報|ぞくせいじょうほう}(タグ)が{付|つ}いていて、この{情報|じょうほう}に{基|もと}づいて{再生|さいせい}されるため、{解像度|かいぞうど}や{色数|いろすう}などの{形式|けいしき}にとらわれず{画像|がぞう}を{記録|きろく}できる。「Tagged Image File Format」の{略|りゃく}。",
            vi: "Nén không mất dữ liệu, có thẻ thuộc tính (tag) nên lưu được ảnh không phụ thuộc độ phân giải hay số màu.",
          },
        ],
        [
          { jp: "PNG (ピング)", vi: "PNG" },
          { jp: ".png", vi: ".png" },
          {
            jp: "{可逆圧縮方式|かぎゃくあっしゅくほうしき}のファイル{形式|けいしき}。48ビットカラーを{扱|あつか}うことができる。「Portable Network Graphics」の{略|りゃく}。",
            vi: "Nén không mất dữ liệu, hỗ trợ tới màu 48-bit (hỗ trợ nền trong suốt).",
          },
        ],
        [
          { jp: "HEIF (ヒーフ)", vi: "HEIF" },
          { jp: ".heif<br>.heic", vi: ".heif / .heic" },
          {
            jp: "MPEGによって{規格化|きかくか}された{非可逆圧縮方式|ひかぎゃくあっしゅくほうしき}のファイル{形式|けいしき}。JPEGと{比較|ひかく}して{圧縮率|あっしゅくりつ}が{高|たか}い。{今後|こんご}の{普及|ふきゅう}が{期待|きたい}される。「High Efficiency Image File Format」の{略|りゃく}。",
            vi: "Định dạng nén mất dữ liệu do MPEG chuẩn hóa, tỉ lệ nén cao hơn JPEG.",
          },
        ],
      ],
    )}
    `,
        ),

        // ---- PAGE 173 (ODD) ----
        buildPage(
          173,
          "odd",
          renderSanko([
            {
              title: "fps",
              titleVi: "Khung hình trên giây (fps)",
              jp: "1{秒間|びょうかん}に{表示|ひょうじ}できるフレーム{数|すう}のこと。フレームレートを{表|あらわ}す{単位|たんい}。「frames per second」の{略|りゃく}。",
              vi: "Số khung hình hiển thị được trong 1 giây. Đơn vị đo tốc độ khung hình.",
            },
            {
              title: "ノンリニア{画像編集|がぞうへんしゅう}システム",
              titleVi: "Hệ thống chỉnh sửa video phi tuyến",
              jp: "コンピュータを{使|つか}って{映像|えいぞう}を{編集|へんしゅう}する{方式|ほうしき}のこと。ノンリニア{画像編集|がぞうへんしゅう}システムでは、{映像|えいぞう}をハードディスクやSSDなどに{記録|きろく}し、{必要|ひつよう}な{場面|ばめん}の{頭出|あたまだ}しや{削除|さくじょ}、{挿入|そうにゅう}などをすばやく{行|おこな}うことができる。{従来|じゅうらい}のように、ビデオテープに{記録|きろく}された{映像|えいぞう}を{編集|へんしゅう}するシステムのことを、「リニア{画像編集|がぞうへんしゅう}システム」という。",
              vi: "Chỉnh sửa video lưu trên HDD/SSD giúp tua, cắt, chèn cảnh bất kỳ nhanh chóng (khác với kiểu tuyến tính trên băng từ).",
            },
            {
              title: "HD (ハイビジョン)",
              titleVi: "Chuẩn HD",
              jp: "{解像度|かいぞうど}が1,280×720({横|よこ}×{縦|たて})、{約|やく}92{万画素|まんがそ}を{持|も}つ。",
              vi: "Độ phân giải 1.280×720, khoảng 920 nghìn điểm ảnh.",
            },
          ]),
          `
    <div class="h4-num"><span class="circle-num">2</span><span>${parseRuby("{動画|どうが}")} <span class="vi-text" style="border:none;font-weight:600;">(Video / Ảnh động)</span></span></div>
    ${renderBilingual("「{動画|どうが}」とは、{映画|えいが}やアニメーションなどの{動|うご}く{画像|がぞう}のことです。{動画|どうが}を{表示|ひょうじ}、{加工|かこう}、{保存|ほぞん}するには、{動画|どうが}の{仕組|しく}みについて{理解|りかい}しておく{必要|ひつよう}があります。", "“Video” là hình ảnh chuyển động như phim, hoạt hình. Cần hiểu cơ chế của video để hiển thị, xử lý và lưu trữ.")}
    <div class="h5-paren">(1) フレーム <span class="vi-text" style="display:inline;border:none;">(Khung hình - Frame)</span></div>
    ${renderBilingual("「フレーム」とは、{動画|どうが}を{構成|こうせい}する{静止画|せいしが}のことで、フレームを{連続的|れんぞくてき}に{再生|さいせい}したときの{残像|ざんぞう}によって{動|うご}いているように{見|み}えます。その{際|さい}、1{秒間|びょうかん}に{表示|ひょうじ}するフレームの{数|かず}を{表|あらわ}す{指標|しひょう}のことを「フレームレート」といいます。", "“Frame” là các ảnh tĩnh cấu thành nên video; nhờ hiệu ứng lưu ảnh khi phát liên tiếp mà mắt thấy chuyển động. Số khung hình phát trong 1 giây gọi là “Frame rate”.")}

    <div class="diagram-card">
      <div class="diagram-title">${parseRuby("フレームとフレームレート")} / Khung hình &amp; Tốc độ khung hình</div>
      <svg viewBox="0 0 560 95" style="max-width:100%;height:auto;">
        <rect x="20" y="10" width="75" height="52" fill="#fff" stroke="#64748b"/><circle cx="38" cy="28" r="8" fill="#dc2626"/>
        <rect x="110" y="10" width="75" height="52" fill="#fff" stroke="#64748b"/><circle cx="138" cy="42" r="8" fill="#dc2626"/>
        <rect x="200" y="10" width="75" height="52" fill="#fff" stroke="#64748b"/><circle cx="238" cy="24" r="8" fill="#dc2626"/>
        <rect x="290" y="10" width="75" height="52" fill="#fff" stroke="#64748b"/><circle cx="328" cy="44" r="8" fill="#dc2626"/>
        <rect x="380" y="10" width="75" height="52" fill="#fff" stroke="#64748b"/><circle cx="435" cy="26" r="8" fill="#dc2626"/>
        <text x="237" y="84" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">1秒間のフレーム数 ＝ フレームレート (fps)</text>
      </svg>
    </div>

    <div class="h5-paren">(2) ${parseRuby("{動画|どうが}のファイル{形式|けいしき}")} <span class="vi-text" style="display:inline;border:none;">(Định dạng tệp video)</span></div>
    ${renderTable(
      ["{形式|けいしき}", "{拡張子|かくちょうし}", "{説明|せつめい}"],
      ["Định dạng", "Mở rộng", "Giải thích"],
      [
        [
          { jp: "MPEG (エムペグ)", vi: "MPEG" },
          { jp: ".mpg<br>.mpeg", vi: ".mpg / .mpeg" },
          {
            jp: "{動画|どうが}を{圧縮|あっしゅく}して{保存|ほぞん}するファイル{形式|けいしき}。カラー{動画|どうが}および{音声|おんせい}の{国際標準|こくさいひょうじゅん}のデータ{形式|けいしき}。MPEGには、{次|つぎ}の3つの{形式|けいしき}がある。<br>●<strong>MPEG-1</strong>: CD(Video-CD)などで{利用|りよう}されている。{画質|がしつ}はVHSのビデオ{並|な}み。<br>●<strong>MPEG-2</strong>: DVD(DVD-Video)やデジタル{衛星放送|えいせいほうそう}などで{利用|りよう}されている。{画質|がしつ}はHD(ハイビジョン){並|な}み。<br>●<strong>MPEG-4</strong>: {以前|いぜん}は{携帯電話|けいたいでんわ}の{動画配信|どうがはいしん}など{低速|ていそく}な{回線|かいせん}で{利用|りよう}されてきたが、「H.264/MPEG-4 AVC」として、{携帯端末|けいたいたんまつ}の{動画配信|どうがはいしん}、デジタルハイビジョン{対応|たいおう}のビデオカメラ、Blu-ray(BD-Video)などで{利用|りよう}されている。{最近|さいきん}では、その{後継|こうけい}である「H.265/MPEG-H HEVC」が{実用化|じつようか}されている。{同|おな}じ{画質|がしつ}でデータ{圧縮効率|あっしゅくこうりつ}が2{倍|ばい}となり、{画面全体|がめんぜんたい}を{細|こま}かく{分解|ぶんかい}し、{変化|へんか}した{部分|ぶぶん}だけを{送信|そうしん}するためデータ{量|りょう}を{抑|おさ}えることができる。8Kや4Kの{放送|ほうそう}、インターネット{放送|ほうそう}、{最新|さいしん}のスマートフォンなどで{利用|りよう}されている。(「Moving Picture Experts Group」の{略|りゃく}。)",
            vi: "Chuẩn quốc tế nén video màu & âm thanh: MPEG-1 (Video-CD), MPEG-2 (DVD/Truyền hình vệ tinh), MPEG-4 (H.264/AVC dùng cho Blu-ray, camera HD; kế nhiệm H.265/HEVC hiệu quả nén gấp đôi dùng cho 4K/8K).",
          },
        ],
        [
          { jp: "AVI", vi: "AVI" },
          { jp: ".avi", vi: ".avi" },
          {
            jp: "マイクロソフト{社|しゃ}によって{規格化|きかくか}された{動画|どうが}と{音声|おんせい}の{複合|ふくごう}ファイル{形式|けいしき}。Windowsで{標準的|ひょうじゅんてき}に{用|もち}いられる。AVIファイルを{作成|さくせい}するには、{画像|がぞう}と{音声|おんせい}のそれぞれの{圧縮形式|あっしゅくけいしき}に{対応|たいおう}した「CODEC(コーデック)」というソフトウェアが{必要|ひつよう}になる。「Audio Video Interleaving」の{略|りゃく}。",
            vi: "Định dạng kết hợp video & âm thanh do Microsoft chuẩn hóa (Windows). Cần phần mềm CODEC tương ứng để mã hóa/giải mã.",
          },
        ],
        [
          { jp: "QuickTime (クイックタイム)", vi: "QuickTime" },
          { jp: ".mov", vi: ".mov" },
          {
            jp: "アップル{社|しゃ}によって{規格化|きかくか}された{動画|どうが}のファイル{形式|けいしき}。macOSだけでなく、Windowsなどでも{利用|りよう}されている。",
            vi: "Định dạng video do Apple chuẩn hóa, dùng trên cả macOS và Windows.",
          },
        ],
      ],
    )}
    `,
        ),

        // ---- PAGE 174 (EVEN) ----
        buildPage(
          174,
          "even",
          renderSanko([
            {
              title: "{音声|おんせい}フェード{処理|しょり}",
              titleVi: "Xử lý Fade âm thanh",
              jp: "{音声|おんせい}データを{再生|さいせい}するときに、{音量|おんりょう}が{徐々|じょじょ}に{上|あ}がって{聞|き}こえるように(フェードイン){処理|しょり}したり、{音量|おんりょう}が{徐々|じょじょ}に{下|さ}がって{聞|き}こえなくなるように(フェードアウト){処理|しょり}したりすること。",
              vi: "Tăng dần âm lượng khi bắt đầu phát (Fade-in) hoặc giảm dần về im lặng khi kết thúc (Fade-out).",
            },
            {
              title: "MR{符号|ふごう}",
              titleVi: "Mã nén MR",
              jp: "ファクシミリの{画像|がぞう}を{圧縮|あっしゅく}する{方式|ほうしき}のこと。G3{規格|きかく}のファクシミリで{使|つか}われる。MRは、「Modified Read」の{略|りゃく}。",
              vi: "Phương pháp nén ảnh máy Fax chuẩn G3.",
            },
            {
              title: "MMR{符号|ふごう}",
              titleVi: "Mã nén MMR",
              jp: "MR{符号|ふごう}を{拡張|かくちょう}したもの。{業務用製品|ぎょうむようせいひん}などのファクシミリであるスーパーG3{規格|きかく}で{使|つか}われる。MMRは、「Modified Modified Read」の{略|りゃく}。",
              vi: "Mở rộng của mã MR, dùng trong máy Fax chuyên dụng Super G3.",
            },
            {
              title: "JPEGやMPEGの{圧縮|あっしゅく}",
              titleVi: "Tính tự nén của JPEG và MPEG",
              jp: "JPEGやMPEGなどは、ファイル{形式自体|けいしきじたい}が{圧縮|あっしゅく}する{仕組|しく}みを{持|も}っているため、{自動的|じどうてき}にデータが{圧縮|あっしゅく}される。",
              vi: "Bản thân định dạng JPEG hay MPEG đã tích hợp cơ chế nén nên dữ liệu được tự động nén.",
            },
          ]),
          `
    <div class="h4-num"><span class="circle-num">3</span><span>${parseRuby("{音声|おんせい}")} <span class="vi-text" style="border:none;font-weight:600;">(Âm thanh)</span></span></div>
    ${renderBilingual("「{音声|おんせい}」とは、{人|ひと}の{声|こえ}や{音楽|おんがく}などのことです。{音声|おんせい}をマルチメディア{処理|しょり}するには、{音声|おんせい}データのデジタル{化|か}について{理解|りかい}しておく{必要|ひつよう}があります。{代表的|だいひょうてき}な{音声|おんせい}ファイルの{形式|けいしき}は、{次|つぎ}のとおりです。", "“Âm thanh” là giọng người, âm nhạc... Các định dạng tệp âm thanh tiêu biểu gồm:")}
    ${renderTable(
      ["{形式|けいしき}", "{拡張子|かくちょうし}", "{説明|せつめい}"],
      ["Định dạng", "Mở rộng", "Giải thích"],
      [
        [
          { jp: "MP3", vi: "MP3" },
          { jp: ".mp3", vi: ".mp3" },
          {
            jp: "MPEG-1の{音声|おんせい}を{制御|せいぎょ}する{部分|ぶぶん}を{利用|りよう}して、オーディオのデータを{圧縮|あっしゅく}して{保存|ほぞん}するファイル{形式|けいしき}。{音楽|おんがく}CDの1/10{程度|ていど}にデータを{圧縮|あっしゅく}できるため、{携帯音楽|けいたいおんがく}プレーヤやインターネットでの{音楽配信|おんがくはいしん}に{利用|りよう}されている。「MPEG-1 Audio Layer-3」の{略|りゃく}。",
            vi: "Nén âm thanh còn khoảng 1/10 dung lượng CD nhạc, rất phổ biến trên máy nghe nhạc và nhạc số.",
          },
        ],
        [
          { jp: "WAV (ウェーブ)", vi: "WAV" },
          { jp: ".wav", vi: ".wav" },
          {
            jp: "CDの{音|おと}と{同|おな}じく{生|なま}の{音|おと}をサンプリングしたデータを{保存|ほぞん}するファイル{形式|けいしき}。Windows{用音声|ようおんせい}データの{形式|けいしき}として{利用|りよう}されている。{圧縮|あっしゅく}されないので、データ{容量|ようりょう}が{大|おお}きい。「WAVE」ともいう。「Waveform audio format」の{略|りゃく}。",
            vi: "Lưu dữ liệu lấy mẫu âm thanh gốc tương đương CD, không nén nên dung lượng lớn (chuẩn trên Windows).",
          },
        ],
        [
          { jp: "MIDI (ミディ)", vi: "MIDI" },
          { jp: ".midi", vi: ".midi" },
          {
            jp: "{音程|おんてい}や{音|おと}の{強弱|きょうじゃく}、{音色|ねいろ}など{音楽|おんがく}の{演奏|えんそう}データを{保存|ほぞん}するファイル{形式|けいしき}。{電子楽器|でんしがっき}(シンセサイザや{音源|おんげん}ユニット)で{作成|さくせい}されたデータをコンピュータで{演奏|えんそう}させたり、{通信|つうしん}カラオケに{利用|りよう}されたりしている。「Musical Instrument Digital Interface」の{略|りゃく}。",
            vi: "Lưu dữ liệu biểu diễn nhạc (cao độ, cường độ, âm sắc) chứ không lưu sóng âm ghi âm. Dùng cho nhạc cụ điện tử và Karaoke.",
          },
        ],
      ],
    )}

    <div class="h4-num"><span class="circle-num">4</span><span>${parseRuby("{情報|じょうほう}の{圧縮|あっしゅく}・{伸長|しんちょう}")} <span class="vi-text" style="border:none;font-weight:600;">(Nén và giải nén thông tin)</span></span></div>
    ${renderBilingual("「{圧縮|あっしゅく}」とは、ファイルのデータ{量|りょう}を{小|ちい}さくするための{技術|ぎじゅつ}のことで、{圧縮|あっしゅく}したファイルを{元|もと}に{戻|もど}すことを「{伸長|しんちょう}」といいます。ファイルを{圧縮|あっしゅく}・{伸長|しんちょう}するときはデータ{圧縮|あっしゅく}ソフトを{利用|りよう}します。ほとんどのデータ{圧縮|あっしゅく}ソフトで、「ZIP(ジップ){形式|けいしき}」や「LZH{形式|けいしき}」などの{代表的|だいひょうてき}な{圧縮|あっしゅく}ファイルの{形式|けいしき}を{選択|せんたく}できるので、{用途|ようと}に{応|おう}じて{適切|てきせつ}な{形式|けいしき}を{指定|してい}します。", "“Nén (圧縮)” là kỹ thuật giảm kích thước tệp; khôi phục về ban đầu gọi là “Giải nén (伸長)”. Thường dùng các định dạng như ZIP, LZH.")}
    ${renderTable(
      ["{形式|けいしき}", "{拡張子|かくちょうし}", "{説明|せつめい}"],
      ["Định dạng", "Mở rộng", "Giải thích"],
      [
        [
          { jp: "ZIP", vi: "ZIP" },
          { jp: ".zip", vi: ".zip" },
          {
            jp: "「WinZip」などのファイル{圧縮|あっしゅく}ソフトで{圧縮|あっしゅく}したファイル{形式|けいしき}。{可逆圧縮方式|かぎゃくあっしゅくほうしき}なので、{圧縮|あっしゅく}したデータは{伸長|しんちょう}して{完全|かんぜん}にもとどおりに{復元|ふくげん}できる。",
            vi: "Định dạng nén không mất dữ liệu (Lossless), giải nén khôi phục nguyên vẹn.",
          },
        ],
        [
          { jp: "LZH", vi: "LZH" },
          { jp: ".lzh", vi: ".lzh" },
          {
            jp: "「LHA」などのファイル{圧縮|あっしゅく}ソフトで{圧縮|あっしゅく}したファイル{形式|けいしき}。{可逆圧縮方式|かぎゃくあっしゅくほうしき}なので、{圧縮|あっしゅく}したデータは{伸長|しんちょう}して{完全|かんぜん}にもとどおりに{復元|ふくげん}できる。",
            vi: "Định dạng nén không mất dữ liệu bởi phần mềm LHA, giải nén khôi phục nguyên vẹn.",
          },
        ],
      ],
    )}
    ${renderBilingual("また、データ{圧縮|あっしゅく}ソフトでは、ファイルサイズを{小|ちい}さくするとともに、「アーカイブ」も{行|おこな}えます。アーカイブとは、{複数|ふくすう}のファイルをひとつにまとめる{処理|しょり}のことで、{容量|ようりょう}の{大|おお}きいファイルを{圧縮|あっしゅく}して{空|あ}き{容量|ようりょう}を{増|ふ}やしたり、{複数|ふくすう}のファイルをまとめて{配布|はいふ}したりすることができます。ファイルをアーカイブすると、{電子|でんし}メールに{添付|てんぷ}したりWebページに{公開|こうかい}したりする{作業|さぎょう}が{簡便化|かんべんか}され、ネットワークの{負荷|ふか}の{軽減|けいげん}にもなります。", "Ngoài giảm dung lượng, phần mềm nén còn thực hiện “Lưu trữ gộp (Archive)” — gom nhiều tệp thành một tệp duy nhất, giúp việc đính kèm email, phân phối và giảm tải mạng trở nên tiện lợi hơn.")}
    `,
        ),

        // ---- PAGE 175 (ODD) ----
        buildPage(
          175,
          "odd",
          renderSanko([
            {
              title: "クリッピング",
              titleVi: "Cắt xén vùng hiển thị (Clipping)",
              jp: "{画像表示領域|がぞうひょうじりょういき}を{特定|とくてい}の{範囲|はんい}だけに{限定|げんてい}し、その{限定|げんてい}した{範囲内|はんいない}の{見|み}える{部分|ぶぶん}だけを{取|と}り{出|だ}す{手法|しゅほう}のこと。",
              vi: "Giới hạn vùng hiển thị ảnh trong phạm vi nhất định và chỉ trích xuất phần nhìn thấy trong phạm vi đó.",
            },
            {
              title: "テクスチャマッピング",
              titleVi: "Dán kết cấu bề mặt (Texture Mapping)",
              jp: "モデリングされた{物体|ぶったい}の{質感|しつかん}を{高|たか}めるために、{表面|ひょうめん}に{柄|がら}や{模様|もよう}などの{画像|がぞう}(テクスチャ)を{貼|は}り{付|つ}ける(マッピング){手法|しゅほう}のこと。",
              vi: "Dán ảnh hoa văn/chất liệu (texture) lên bề mặt mô hình 3D để tăng tính chân thực.",
            },
            {
              title: "3{次元映像|じげんえいぞう}",
              titleVi: "Hình ảnh 3D",
              jp: "{立体的|りったいてき}に{見|み}える{映像|えいぞう}のこと。「3D{映像|えいぞう}」、「{立体映像|りったいえいぞう}」ともいう。「3D」とは、コンピュータの3{次元|じげん}の{表現|ひょうげん}のことで「3 Dimension」の{略|りゃく}。",
              vi: "Hình ảnh tạo cảm giác nổi khối 3 chiều.",
            },
            {
              title: "CAD",
              titleVi: "Thiết kế hỗ trợ máy tính (CAD)",
              jp: "→「8-3-2 コンピュータ{支援|しえん}システム」",
              vi: "→ Xem mục 「8-3-2 Hệ thống hỗ trợ bằng máy tính」",
            },
            {
              title: "アンチエイリアシング",
              titleVi: "Khử răng cưa (Anti-aliasing)",
              jp: "{画像|がぞう}の{斜|なな}め{線|せん}や{曲線部分|きょくせんぶぶん}のギザギザした{感|かん}じを{滑|なめ}らかに{表現|ひょうげん}する{手法|しゅほう}のこと。",
              vi: "Kỹ thuật làm mượt các nét chéo và đường cong bị răng cưa.",
            },
            {
              title: "ブレンディング",
              titleVi: "Pha trộn ảnh (Blending)",
              jp: "ある{画像|がぞう}に{別|べつ}の{半透明|はんとうめい}の{画像|がぞう}を{重|かさ}ね{合|あ}わせる{手法|しゅほう}のこと。",
              vi: "Chồng ghép một ảnh bán trong suốt lên trên một ảnh khác.",
            },
            {
              title: "レイトレーシング",
              titleVi: "Dò tia sáng (Ray Tracing)",
              jp: "{物体|ぶったい}に対して{光源|こうげん}の{位置|いち}を{定|さだ}め、{光|ひかり}のあたり{具合|ぐあい}を{画像|がぞう}に{表現|ひょうげん}する{手法|しゅほう}のこと。",
              vi: "Xác định vị trí nguồn sáng và mô phỏng đường đi của ánh sáng lên vật thể.",
            },
            {
              title: "シェーディング",
              titleVi: "Đổ bóng tạo khối (Shading)",
              jp: "{立体感|りったいかん}を{持|も}たせるために、{物体|ぶったい}の{表面|ひょうめん}に{影付|かげづ}けを{行|おこな}う{手法|しゅほう}のこと。",
              vi: "Tạo bóng đổ trên bề mặt vật thể để mang lại cảm giác khối 3D.",
            },
            {
              title: "モーフィング",
              titleVi: "Biến hình mượt (Morphing)",
              jp: "ある{物体|ぶったい}から{別|べつ}の{物体|ぶったい}へ{変形|へんけい}する{動画|どうが}を{表示|ひょうじ}するために、その{中間画像|ちゅうかんがぞう}を{作成|さくせい}する{手法|しゅほう}のこと。",
              vi: "Tạo các khung hình trung gian để biến đổi mượt từ vật thể này sang vật thể khác.",
            },
          ]),
          `
    <div class="sub-h3">3-2-2 マルチメディアの${parseRuby("{応用技術|おうようぎじゅつ}")} <span class="vi-text" style="border:none;font-size:0.82em;">(Công nghệ ứng dụng đa phương tiện)</span></div>
    ${renderBilingual(
      "マルチメディアを{表現|ひょうげん}する{応用技術|おうようぎじゅつ}を{使|つか}うと、{静止画|せいしが}や{動画|どうが}を{作成|さくせい}したり、{音響効果|おんきょうこうか}などを{加|くわ}えて{人工的|じんこうてき}に{現実感|げんじつかん}を{作|つく}り{出|だ}したりすることができます。これらは、テレビゲームなどの{娯楽|ごらく}や{様々|さまざま}な{職業訓練|しょくぎょうくんれん}などに{利用|りよう}されています。{代表的|だいひょうてき}な{応用技術|おうようぎじゅつ}には、{次|つぎ}のようなものがあります。",
      "Sử dụng công nghệ ứng dụng đa phương tiện giúp tạo ảnh/video hoặc thêm hiệu ứng âm thanh tạo cảm giác thực tế nhân tạo, ứng dụng trong giải trí (game) và đào tạo nghề.",
    )}
    ${renderTable(
      ["{名称|めいしょう}", "{説明|せつめい}"],
      ["Công nghệ", "Giải thích"],
      [
        [
          { jp: "コンピュータグラフィックス (CG)", vi: "Đồ họa máy tính (CG)" },
          {
            jp: "コンピュータを{使|つか}って{静止画|せいしが}や{動画|どうが}を{処理|しょり}・{生成|せいせい}する{技術|ぎじゅつ}、またはその{技術|ぎじゅつ}を{使|つか}って{作成|さくせい}された{静止画|せいしが}や{動画|どうが}。「CG」ともいう。CGは、「Computer Graphics」の{略|りゃく}。3{次元|じげん}の{表現|ひょうげん}は、ゲームなどの{仮想世界|かそうせかい}の{表現|ひょうげん}や、{未来|みらい}の{都市景観|としけいかん}のシミュレーション、CADを{利用|りよう}した{工業|こうぎょう}デザインなどに{応用|おうよう}されている。CG{作成|さくせい}の{最終段階|さいしゅうだんかい}で、{図形|ずけい}や{物体|ぶったい}などのデータをディスプレイに{描画|びょうが}できるように{映像化|えいぞうか}する{処理|しょり}のことを「レンダリング」という。また、{指定|してい}された{視点|してん}から、{手前|てまえ}にある{面|めん}の{陰|かげ}に{隠|かく}れて{見|み}えない{線|せん}を{消去|しょうきょ}する{処理|しょり}を「{陰線消去|いんせんしょうきょ}」、{手前|てまえ}にある{面|めん}の{陰|かげ}に{隠|かく}れて{見|み}えない{面|めん}を{消去|しょうきょ}する{処理|しょり}を「{陰面消去|いんめんしょうきょ}」という。",
            vi: "Kỹ thuật xử lý/tạo ảnh và video bằng máy tính. Giai đoạn cuối kết xuất thành hình ảnh hiển thị gọi là Rendering (レンダリング); xóa đường bị che khuất gọi là 陰線消去; xóa mặt bị che khuất gọi là 陰面消去.",
          },
        ],
        [
          { jp: "バーチャルリアリティ (VR)", vi: "Thực tế ảo (VR)" },
          {
            jp: "コンピュータグラフィックスや{音響効果|おんきょうこうか}を{組|く}み{合|あ}わせて、{人工的|じんこうてき}な{仮想現実|かそうげんじつ}を{作|つく}り{出|だ}す{技術|ぎじゅつ}。「VR」ともいう。VRは、「Virtual Reality」の{略|りゃく}。{遠|とお}く{離|はな}れた{世界|せかい}や、{過去|かこ}や{未来|みらい}の{空間|くうかん}などの{仮想的|かそうてき}な{現実|げんじつ}を{作|つく}って、{現実|げんじつ}の{時間空間|じかんくうかん}にいながら、あたかも{実際|じっさい}にそこにいるような{感覚|かんかく}を{体験|たいけん}できる。",
            vi: "Kết hợp đồ họa máy tính và âm thanh tạo thế giới ảo nhân tạo khiến người dùng cảm thấy như đang ở trong không gian đó.",
          },
        ],
        [
          {
            jp: "{拡張現実|かくちょうげんじつ} (AR)",
            vi: "Thực tế tăng cường (AR)",
          },
          {
            jp: "{現実|げんじつ}の{世界|せかい}に、コンピュータグラフィックスで{作成|さくせい}した{情報|じょうほう}を{追加|ついか}する{技術|ぎじゅつ}。「AR」ともいう。ARは、「Augmented Reality」の{略|りゃく}。{現実|げんじつ}の{風景|ふうけい}にコンピュータが{処理|しょり}した{地図|ちず}を{重|かさ}ね{合|あ}わせて{表示|ひょうじ}するなど、{現実|げんじつ}の{世界|せかい}を{拡張|かくちょう}できる。",
            vi: "Thêm thông tin đồ họa máy tính chồng lên thế giới thực (ví dụ chồng bản đồ lên cảnh thật qua camera).",
          },
        ],
        [
          { jp: "コンピュータシミュレーション", vi: "Mô phỏng bằng máy tính" },
          {
            jp: "コンピュータを{使|つか}って{何|なん}らかの{現象|げんしょう}を{擬似的|ぎじてき}に{作|つく}り{出|だ}す{技術|ぎじゅつ}。{実際|じっさい}に{実験|じっけん}することが{困難|こんなん}な{事象|じしょう}について{擬似的|ぎじてき}に{実験|じっけん}することで、{結果|けっか}を{検証|けんしょう}できる。コンピュータシミュレーションを{行|おこな}うハードウェアやソフトウェアを「シミュレーター」という。",
            vi: "Mô phỏng giả lập hiện tượng khó thí nghiệm ngoài đời thực bằng máy tính. Thiết bị/phần mềm thực hiện gọi là Simulator.",
          },
        ],
        [
          { jp: "インターネット{放送|ほうそう}", vi: "Phát sóng Internet" },
          {
            jp: "インターネットを{通|つう}じて{放送|ほうそう}される{動画|どうが}。あらかじめ{放送時間|ほうそうじかん}が{決|き}められている{場合|ばあい}と、「VOD」によって{放送|ほうそう}される{場合|ばあい}がある。VODとは、{利用者|りようしゃ}の{要求|ようきゅう}に{応|おう}じてインターネット{上|じょう}で{配信|はいしん}される{再放送|さいほうそう}のドラマや、{映画|えいが}などの{動画|どうが}を{視聴|しちょう}できるサービスのこと。「Video On Demand」の{略|りゃく}。{利用者|りようしゃ}は、レンタルビデオのような{感覚|かんかく}で{動画|どうが}を{見|み}ることができる。",
            vi: "Video phát qua Internet: theo lịch cố định hoặc theo yêu cầu VOD (Video On Demand - xem phim/chương trình bất cứ lúc nào người dùng muốn).",
          },
        ],
        [
          {
            jp: "モーションキャプチャ",
            vi: "Ghi hình chuyển động (Motion Capture)",
          },
          {
            jp: "{人物|じんぶつ}や{物体|ぶったい}にセンサーを{取|と}り{付|つ}け、その{動|うご}きや{表情|ひょうじょう}を{測定|そくてい}して電子データとしてコンピュータに{取|と}り{込|こ}む{技術|ぎじゅつ}。",
            vi: "Gắn cảm biến lên người/vật để đo chuyển động và biểu cảm, chuyển thành dữ liệu số đưa vào máy tính.",
          },
        ],
        [
          { jp: "バーチャルサラウンド", vi: "Âm thanh vòm ảo" },
          {
            jp: "{人間|にんげん}の{聴覚|ちょうかく}の{特性|とくせい}を{利用|りよう}して、{臨場感|りんじょうかん}のある{音響効果|おんきょうこうか}を{再現|さいげん}する{技術|ぎじゅつ}。",
            vi: "Lợi dụng đặc tính thính giác con người để tái hiện hiệu ứng âm thanh sống động như thật.",
          },
        ],
        [
          { jp: "コラージュ", vi: "Ghép ảnh nghệ thuật (Collage)" },
          {
            jp: "{別々|べつべつ}に{撮影|さつえい}した{風景|ふうけい}と{人物|じんぶつ}などの{映像|えいぞう}を、コンピュータを{利用|りよう}して{合成|ごうせい}し、{実際|じっさい}とは{異|こと}なる{映像|えいぞう}を{作|つく}る{手法|しゅほう}。",
            vi: "Tổng hợp hình ảnh phong cảnh và nhân vật chụp riêng rẽ tạo thành khung hình mới khác thực tế.",
          },
        ],
      ],
    )}
    `,
        ),
      ];

      // ============== 4. INTERACTIVE QUIZZES (3-1 & 3-2) ==============
      const quizData31 = [
        {
          qJp: "LATCH{法|ほう}のうち、「{分野|ぶんや}」で{情報|じょうほう}を{組織化|そしきか}するのはどれですか？",
          qVi: "Trong phương pháp tổ chức thông tin LATCH, chữ cái nào đại diện cho phân loại theo 「Lĩnh vực / Phân loại (分野)」?",
          opts: [
            { jp: "Location", vi: "Location" },
            { jp: "Category", vi: "Category" },
            { jp: "Hierarchy", vi: "Hierarchy" },
            { jp: "Alphabet", vi: "Alphabet" },
          ],
          ans: 1,
          expJp:
            "L=Location({場所|ばしょ}), A=Alphabet({五十音順|ごじゅうおんじゅん}), T=Time({時間|じかん}), C=Category({分野|ぶんや}), H=Hierarchy({階層|かいそう})です。",
          expVi:
            "L=Location (Vị trí), A=Alphabet (Bảng chữ cái), T=Time (Thời gian), C=Category (Lĩnh vực/Phân loại), H=Hierarchy (Phân cấp).",
        },
        {
          qJp: "{複数|ふくすう}の{項目|こうもく}から1つだけ{選択|せんたく}し、{別|べつ}の{項目|こうもく}を{選|えら}ぶと{前|まえ}の{選択|せんたく}が{自動解除|じどうかいじょ}されるGUI{要素|ようそ}はどれですか？",
          qVi: "Thành phần GUI nào chỉ cho phép chọn 1 mục trong nhiều mục và tự động bỏ chọn mục cũ khi chọn mục khác?",
          opts: [
            { jp: "チェックボックス", vi: "Check box (Hộp kiểm)" },
            { jp: "ラジオボタン", vi: "Radio button (Nút radio)" },
            { jp: "テキストボックス", vi: "Text box (Hộp văn bản)" },
            { jp: "コマンドボタン", vi: "Command button (Nút lệnh)" },
          ],
          ans: 1,
          expJp:
            "ラジオボタンは{排他的|はいたてき}に1つだけ{選択|せんたく}します。{複数選択|ふくすうせんたく}はチェックボックスです。",
          expVi:
            "Radio button chỉ cho chọn duy nhất 1 mục; Check box dùng để chọn nhiều mục.",
        },
        {
          qJp: "「{月数|つきすう}に『13』と{入力|にゅうりょく}していないか」を{判別|はんべつ}する{入力|にゅうりょく}チェックはどれですか？",
          qVi: "Kiểu kiểm tra đầu vào nào phát hiện lỗi như nhập tháng là 「13」?",
          opts: [
            {
              jp: "ニューメリックチェック",
              vi: "Numeric check (Kiểm tra kiểu số)",
            },
            {
              jp: "フォーマットチェック",
              vi: "Format check (Kiểm tra định dạng)",
            },
            { jp: "リミットチェック", vi: "Limit check (Kiểm tra giới hạn)" },
            {
              jp: "{照合|しょうごう}チェック",
              vi: "Matching check (Kiểm tra đối chiếu)",
            },
          ],
          ans: 2,
          expJp:
            "{一定|いってい}の{範囲|はんい}(1〜12など)に{収|おさ}まっているかを{調|しら}べるのがリミットチェックです。",
          expVi:
            "Limit check kiểm tra giá trị có nằm trong khoảng cho phép (như 1~12) hay không.",
        },
        {
          qJp: "コードの{桁|けた}に{入社年|にゅうしゃねん}4{桁|けた}＋{社員番号|しゃいんばんごう}3{桁|けた}のように{意味|いみ}を{持|も}たせるコード{設計|せっけい}はどれですか？",
          qVi: "Thiết kế mã mà mỗi nhóm chữ số mang ý nghĩa riêng (VD: 4 số năm vào công ty + 3 số mã nhân viên) gọi là gì?",
          opts: [
            { jp: "{順番|じゅんばん}コード", vi: "Mã tuần tự" },
            { jp: "{区分|くぶん}コード", vi: "Mã phân nhóm" },
            { jp: "{桁別|けたべつ}コード", vi: "Mã theo vị trí chữ số" },
            { jp: "{表意|ひょうい}コード", vi: "Mã biểu ý" },
          ],
          ans: 2,
          expJp:
            "コードの{各桁|かくけた}の{位置|いち}に{意味|いみ}を{持|も}たせるのが{桁別|けたべつ}コードです。",
          expVi:
            "Mã theo vị trí chữ số (桁別コード) gán ý nghĩa cho từng cụm chữ số.",
        },
        {
          qJp: "{画面表示|がめんひょうじ}と{印刷結果|いんさつけっか}が{同|おな}じであることを{何|なん}といいますか？",
          qVi: "Việc hiển thị trên màn hình và kết quả in ra giống hệt nhau gọi là gì?",
          opts: [
            { jp: "Ajax", vi: "Ajax" },
            { jp: "WYSIWYG", vi: "WYSIWYG" },
            { jp: "WAI-ARIA", vi: "WAI-ARIA" },
            { jp: "VUI", vi: "VUI" },
          ],
          ans: 1,
          expJp:
            "What You See Is What You Get の{略|りゃく}で「WYSIWYG(ウィジウィグ)」といいます。",
          expVi: "WYSIWYG (What You See Is What You Get — Thấy gì được nấy).",
        },
      ];

      const quizData32 = [
        {
          qJp: "{光|ひかり}の3{原色|げんしょく}(RGB)のすべてを{光|ひか}らせると{何色|なにいろ}になりますか？",
          qVi: "Trong hệ 3 màu gốc ánh sáng (RGB), khi phát sáng hết cả 3 màu sẽ tạo thành màu gì?",
          opts: [
            { jp: "{黒色|くろいろ}", vi: "Màu đen" },
            { jp: "{白色|しろいろ}", vi: "Màu trắng" },
            { jp: "{灰色|はいいろ}", vi: "Màu xám" },
            { jp: "シアン", vi: "Màu xanh lơ (Cyan)" },
          ],
          ans: 1,
          expJp:
            "RGBは{加法混色|かほうこんしょく}であり、すべてを{光|ひか}らせると{白色|しろいろ}、すべて消すと{黒色|くろいろ}になります。",
          expVi:
            "RGB là trộn màu cộng ánh sáng: bật cả 3 ra màu trắng, tắt cả 3 ra màu đen.",
        },
        {
          qJp: "{可逆圧縮方式|かぎゃくあっしゅくほうしき}で48ビットカラーを{扱|あつか}うことができる{静止画|せいしが}ファイル{形式|けいしき}はどれですか？",
          qVi: "Định dạng ảnh tĩnh nào nén không mất dữ liệu (Lossless) và hỗ trợ tới màu 48-bit?",
          opts: [
            { jp: "JPEG", vi: "JPEG" },
            { jp: "GIF", vi: "GIF" },
            { jp: "PNG", vi: "PNG" },
            { jp: "BMP", vi: "BMP" },
          ],
          ans: 2,
          expJp:
            "PNGは{可逆圧縮|かぎゃくあっしゅく}で48ビットカラーに{対応|たいおう}しています。GIFは256{色|しょく}、JPEGは{非可逆圧縮|ひかぎゃくあっしゅく}、BMPは{非圧縮|ひあっしゅく}です。",
          expVi:
            "PNG nén không mất dữ liệu và hỗ trợ 48-bit. GIF chỉ 256 màu, JPEG mất dữ liệu, BMP không nén.",
        },
        {
          qJp: "4K{映像|えいぞう}の{解像度|かいぞうど}は、フルHDの{面積|めんせき}の{何倍|なんばい}ですか？",
          qVi: "Diện tích (tổng số điểm ảnh) của chuẩn hình ảnh 4K gấp bao nhiêu lần so với Full HD?",
          opts: [
            { jp: "2{倍|ばい}", vi: "2 lần" },
            { jp: "4{倍|ばい}", vi: "4 lần" },
            { jp: "8{倍|ばい}", vi: "8 lần" },
            { jp: "16{倍|ばい}", vi: "16 lần" },
          ],
          ans: 1,
          expJp:
            "4K(3,840×2,160)はフルHD(1,920×1,080)の{縦横|たてよこ}それぞれ2{倍|ばい}、{面積|めんせき}では4{倍|ばい}です。",
          expVi:
            "4K có chiều ngang và dọc gấp 2 lần Full HD, nên diện tích gấp 2×2 = 4 lần.",
        },
        {
          qJp: "{音程|おんてい}や{音色|ねいろ}など{音楽|おんがく}の{演奏|えんそう}データを{保存|ほぞん}し、{電子楽器|でんしがっき}や{通信|つうしん}カラオケなどに{使|つか}われる{形式|けいしき}はどれですか？",
          qVi: "Định dạng nào lưu dữ liệu biểu diễn nhạc (cao độ, âm sắc) dùng cho nhạc cụ điện tử và karaoke?",
          opts: [
            { jp: "MP3", vi: "MP3" },
            { jp: "WAV", vi: "WAV" },
            { jp: "MIDI", vi: "MIDI" },
            { jp: "AVI", vi: "AVI" },
          ],
          ans: 2,
          expJp:
            "MIDIは{録音|ろくおん}された{波形|はけい}データではなく、{演奏情報|えんそうじょうほう}({楽譜|がくふ}データ)を{保存|ほぞん}する{形式|けいしき}です。",
          expVi:
            "MIDI lưu thông tin điều khiển biểu diễn (như bản nhạc), không phải sóng âm thanh thu âm.",
        },
        {
          qJp: "CGにおいて、{手前|てまえ}にある{面|めん}の{陰|かげ}に{隠|かく}れて{見|み}えない{面|めん}を{消去|しょうきょ}する{処理|しょり}を{何|なん}といいますか？",
          qVi: "Trong đồ họa máy tính (CG), xử lý loại bỏ các mặt bị che khuất bởi mặt phía trước gọi là gì?",
          opts: [
            {
              jp: "{陰線消去|いんせんしょうきょ}",
              vi: "Loại bỏ đường khuất (Hidden-line removal)",
            },
            {
              jp: "{陰面消去|いんめんしょうきょ}",
              vi: "Loại bỏ mặt khuất (Hidden-surface removal)",
            },
            { jp: "アンチエイリアシング", vi: "Khử răng cưa (Anti-aliasing)" },
            { jp: "テクスチャマッピング", vi: "Dán kết cấu (Texture mapping)" },
          ],
          ans: 1,
          expJp:
            "{隠|かく}れて{見|み}えない「{面|めん}」を{消|け}すのが{陰面消去|いんめんしょうきょ}、「{線|せん}」を{消|け}すのが{陰線消去|いんせんしょうきょ}です。",
          expVi: "Ẩn mặt bị che là 陰面消去; ẩn đường bị che là 陰線消去.",
        },
      ];

      function renderQuiz(containerId, title, questions) {
        const el = document.getElementById(containerId);
        let score = 0;
        let answered = 0;

        const updateScore = () => {
          const sc = el.querySelector(".quiz-score");
          sc.textContent = `Điểm: ${score} / ${questions.length} (${answered} đã trả lời)`;
        };

        el.innerHTML = `
    <div class="quiz-header">
      <div class="quiz-title">📝 ${title}</div>
      <div class="quiz-score">Điểm: 0 / ${questions.length}</div>
    </div>
    ${questions
      .map(
        (item, qi) => `
      <div class="q-card" data-qi="${qi}">
        <div class="q-prompt">Câu ${qi + 1}: ${renderBilingual(item.qJp, item.qVi)}</div>
        <div class="q-options">
          ${item.opts
            .map(
              (o, oi) => `
            <button class="q-opt" data-oi="${oi}">
              <span class="jp-text">${String.fromCharCode(65 + oi)}. ${parseRuby(o.jp)}</span>
              <span class="vi-text" style="display:inline;border:none;padding-left:6px;">(${o.vi})</span>
            </button>
          `,
            )
            .join("")}
        </div>
        <div class="q-explain">
          <strong>Giải thích:</strong>
          ${renderBilingual(item.expJp, item.expVi)}
        </div>
      </div>
    `,
      )
      .join("")}
    <button class="btn-primary" onclick="resetQuiz('${containerId}')">Làm lại bài tập (やり直す)</button>
  `;

        el.querySelectorAll(".q-card").forEach((card, qi) => {
          const btns = card.querySelectorAll(".q-opt");
          const exp = card.querySelector(".q-explain");
          btns.forEach((btn) => {
            btn.addEventListener("click", () => {
              if (card.dataset.done) return;
              card.dataset.done = "1";
              answered++;
              const chosen = Number(btn.dataset.oi);
              const correct = questions[qi].ans;
              btns.forEach((b, idx) => {
                b.disabled = true;
                if (idx === correct) b.classList.add("correct");
              });
              if (chosen === correct) {
                score++;
              } else {
                btn.classList.add("wrong");
              }
              exp.classList.add("show");
              updateScore();
            });
          });
        });
      }

      function resetQuiz(containerId) {
        if (containerId === "quiz-3-1")
          renderQuiz(
            "quiz-3-1",
            "Bài tập tương tác 3-1 (UI / UX / Kiểm tra đầu vào)",
            quizData31,
          );
        if (containerId === "quiz-3-2")
          renderQuiz(
            "quiz-3-2",
            "Bài tập tương tác 3-2 (Thông tin đa phương tiện)",
            quizData32,
          );
        if (window.extraQuizzes && window.extraQuizzes[containerId]) {
          const q = window.extraQuizzes[containerId];
          renderQuiz(containerId, q.title, q.data);
        }
      }

      // ============== 5. INTERACTIVE LAB FUNCTIONS ==============
      function testGuiLab() {
        const name = document.getElementById("labText").value || "(trống)";
        const gender = document.querySelector(
          'input[name="labRadio"]:checked',
        ).value;
        const job = document.getElementById("labSelect").value;
        const interests = Array.from(
          document.querySelectorAll(".labChk:checked"),
        ).map((c) => c.value);
        document.getElementById("labGuiOut").textContent =
          `Đã nhận: Tên=${name}, Giới tính=${gender}, Nghề=${job}, Quan tâm=[${interests.join(", ") || "Không"}]`;
      }

      function runInputCheck() {
        const month = document.getElementById("chkMonth").value.trim();
        const zip = document.getElementById("chkZip").value.trim();
        const msgs = [];
        if (!/^\d+$/.test(month)) {
          msgs.push("❌ Tháng vi phạm ニューメリックチェック (không phải số)");
        } else if (Number(month) < 1 || Number(month) > 12) {
          msgs.push("❌ Tháng vi phạm リミットチェック (ngoài khoảng 1~12)");
        } else {
          msgs.push("✅ Tháng hợp lệ (Numeric + Limit OK)");
        }
        if (!/^\d{3}-\d{4}$/.test(zip)) {
          msgs.push(
            "❌ Mã bưu điện vi phạm フォーマットチェック (cần dạng NNN-NNNN)",
          );
        } else {
          msgs.push("✅ Mã bưu điện đúng định dạng (Format OK)");
        }
        document.getElementById("labCheckOut").innerHTML = msgs.join("<br>");
      }

      function updateRgb() {
        const r = document.getElementById("rRange").value;
        const g = document.getElementById("gRange").value;
        const b = document.getElementById("bRange").value;
        document.getElementById("rVal").textContent = r;
        document.getElementById("gVal").textContent = g;
        document.getElementById("bVal").textContent = b;
        const box = document.getElementById("rgbPreview");
        box.style.background = `rgb(${r},${g},${b})`;
        box.textContent = `rgb(${r}, ${g}, ${b})`;
      }

      function updateHsl() {
        const h = document.getElementById("hRange").value;
        const s = document.getElementById("sRange").value;
        const l = document.getElementById("lRange").value;
        document.getElementById("hVal").textContent = h;
        document.getElementById("sVal").textContent = s;
        document.getElementById("lVal").textContent = l;
        document.getElementById("hslPreview").style.background =
          `hsl(${h}, ${s}%, ${l}%)`;
      }

      // ============== 6. CONTROLS ==============
      document
        .getElementById("btnFurigana")
        .addEventListener("click", function () {
          document.body.classList.toggle("hide-furigana");
          const on = !document.body.classList.contains("hide-furigana");
          this.classList.toggle("active", on);
          this.textContent = on ? "Furigana: BẬT" : "Furigana: TẮT";
        });

      document.querySelectorAll("[data-lang]").forEach((btn) => {
        btn.addEventListener("click", () => {
          document
            .querySelectorAll("[data-lang]")
            .forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          document.body.classList.remove("mode-jp", "mode-vi");
          if (btn.dataset.lang === "jp") document.body.classList.add("mode-jp");
          if (btn.dataset.lang === "vi") document.body.classList.add("mode-vi");
        });
      });

      // Hook for external / continuation modules (3-3, 3-4, 3-5)
      window.extraQuizzes = {};
      window.registerChapterModule = function (sectionId, htmlParts, quizCfg) {
        const container = document.getElementById(sectionId);
        if (!container) return;
        if (container.querySelector(".notice-pending"))
          container.innerHTML = "";
        container.insertAdjacentHTML("beforeend", htmlParts.join(""));
        if (quizCfg) {
          let qDiv = document.getElementById(quizCfg.id);
          if (!qDiv) {
            qDiv = document.createElement("div");
            qDiv.className = "quiz-section";
            qDiv.id = quizCfg.id;
            container.parentElement.appendChild(qDiv);
          }
          window.extraQuizzes[quizCfg.id] = {
            title: quizCfg.title,
            data: quizCfg.data,
          };
          renderQuiz(quizCfg.id, quizCfg.title, quizCfg.data);
        }
        const navBtn = document.querySelector(
          `.nav-btn[href="#sec-${sectionId.replace("content-", "")}"]`,
        );
        if (navBtn && !navBtn.textContent.includes("✓"))
          navBtn.textContent += " ✓";
      };

      // ============== 7. INITIAL RENDER ==============
      document.querySelectorAll("[data-ruby]").forEach((el) => {
        el.innerHTML = parseRuby(el.dataset.ruby);
      });
      document.querySelectorAll(".bilingual").forEach((el) => {
        el.innerHTML = renderBilingual(el.dataset.jp, el.dataset.vi);
      });

      document.getElementById("content-3-1").innerHTML = html31.join("");
      document.getElementById("content-3-2").innerHTML = html32.join("");
      renderQuiz(
        "quiz-3-1",
        "Bài tập tương tác 3-1 (ユーザーインタフェース)",
        quizData31,
      );
      renderQuiz(
        "quiz-3-2",
        "Bài tập tương tác 3-2 (情報メディア)",
        quizData32,
      );
      updateRgb();
      updateHsl();

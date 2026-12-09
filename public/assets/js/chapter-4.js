
      // Helper: parse {漢字|ふりがな} -> <ruby>漢字<rt>ふりがな</rt></ruby>
      function f(str) {
        if (!str) return "";
        return String(str).replace(
          /\{([^|{}]+)\|([^|{}]+)\}/g,
          "<ruby>$1<rt>$2</rt></ruby>",
        );
      }

      function bi(jp, vi, extraClass = "") {
        return `
    <div class="bi-block ${extraClass}">
      <div class="jp-text">${f(jp)}</div>
      <div class="vi-text">${vi}</div>
    </div>
  `;
      }

      function subsec(jp, vi) {
        return `
    <div class="subsec-h">
      <div class="jp-text">${f(jp)}</div>
      <div class="vi-text">${vi}</div>
    </div>
  `;
      }

      function topic(jp, vi) {
        return `
    <div class="topic-h">
      <div class="jp-text">${f(jp)}</div>
      <div class="vi-text">${vi}</div>
    </div>
  `;
      }

      function minor(jp, vi) {
        return `
    <div class="minor-h">
      <div class="jp-text">${f(jp)}</div>
      <div class="vi-text">${vi}</div>
    </div>
  `;
      }

      function refBox(
        titleJp,
        titleVi,
        bodyJp,
        bodyVi,
        badge = "参考 / Tham khảo",
      ) {
        return `
    <div class="ref-box">
      <span class="ref-badge">${badge}</span>
      <div class="ref-title-jp">${f(titleJp)}</div>
      <div class="ref-title-vi">${titleVi}</div>
      ${bodyJp || bodyVi ? bi(bodyJp, bodyVi) : ""}
    </div>
  `;
      }

      function makeTable(headers, rows) {
        const ths = headers
          .map(
            (h) =>
              `<th><div class="jp-text">${f(h[0])}</div><div class="vi-text">${h[1]}</div></th>`,
          )
          .join("");
        const trs = rows
          .map((r) => {
            const tds = r
              .map(
                (c) =>
                  `<td><div class="jp-text">${f(c[0])}</div><div class="vi-text">${c[1]}</div></td>`,
              )
              .join("");
            return `<tr>${tds}</tr>`;
          })
          .join("");
        return `<div class="table-wrap"><table class="tb-table"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div>`;
      }

      function makeFlow(steps) {
        return (
          `<div class="flow-list">` +
          steps
            .map(
              (s, idx) => `
    <div class="flow-step">
      <div class="flow-num">${s.num}</div>
      <div class="flow-body">
        <div class="jp-text"><strong>${f(s.titleJp)}</strong>${s.descJp ? "<br>" + f(s.descJp) : ""}</div>
        <div class="vi-text"><strong>${s.titleVi}</strong>${s.descVi ? "<br>" + s.descVi : ""}</div>
      </div>
    </div>
    ${idx < steps.length - 1 ? '<div class="flow-arrow-down">▼</div>' : ""}
  `,
            )
            .join("") +
          `</div>`
        );
      }

      // ============================================================
      // COMPLETE CHAPTER 4 CURRICULUM DATA (Pages 303 - 348)
      // ============================================================
      const SECTIONS = [
        // -------------------- 4-1 --------------------
        {
          id: "sec-4-1",
          code: "4-1",
          page: "p.303",
          titleJp: "システム{開発技術|かいはつぎじゅつ}",
          titleVi: "Công nghệ phát triển hệ thống",
          mainHtml: () => `
      ${subsec("4-1-1 システム{開発|かいはつ}の{流|なが}れ", "4-1-1 Quy trình phát triển hệ thống")}
      ${bi(
        "「システム{開発|かいはつ}」とは、{企業|きぎょう}の{目的|もくてき}を{達成|たっせい}するために{必要|ひつよう}となるシステムを{作成|さくせい}することです。<br>システム{開発|かいはつ}を{行|おこな}う{手順|てじゅん}は、{次|つぎ}のとおりです。",
        '"Phát triển hệ thống" là việc xây dựng hệ thống cần thiết để đạt được mục tiêu của doanh nghiệp.<br>Trình tự thực hiện phát triển hệ thống như sau:',
      )}
      ${makeFlow([
        {
          num: 1,
          titleJp: "{要件定義|ようけんていぎ}",
          titleVi: "1. Định nghĩa yêu cầu",
          descJp:
            "システムやソフトウェアに{要求|ようきゅう}される{機能|きのう}や{要件|ようけん}を{整理|せいり}する。",
          descVi:
            "Sắp xếp, làm rõ các chức năng và yêu cầu đòi hỏi đối với hệ thống và phần mềm.",
        },
        {
          num: 2,
          titleJp: "{設計|せっけい}",
          titleVi: "2. Thiết kế",
          descJp:
            "{要件定義|ようけんていぎ}に{基|もと}づき、システムやソフトウェアを{設計|せっけい}する。",
          descVi: "Thiết kế hệ thống và phần mềm dựa trên định nghĩa yêu cầu.",
        },
        {
          num: 3,
          titleJp: "{実装|じっそう}・{構築|こうちく}",
          titleVi: "3. Cài đặt (Lập trình) & Xây dựng",
          descJp:
            "{設計|せっけい}した{内容|ないよう}に{基|もと}づき、ソフトウェアコードを{作成|さくせい}する。",
          descVi:
            "Viết mã nguồn phần mềm (software code) dựa trên nội dung đã thiết kế.",
        },
        {
          num: 4,
          titleJp: "テスト",
          titleVi: "4. Kiểm thử (Test)",
          descJp:
            "{開発|かいはつ}したソフトウェアが{設計|せっけい}したとおりに{動作|どうさ}するかどうかを{確認|かくにん}する。",
          descVi:
            "Xác nhận xem phần mềm đã phát triển có hoạt động đúng như thiết kế hay không.",
        },
        {
          num: 5,
          titleJp: "{導入|どうにゅう}・{受入|うけい}れ{支援|しえん}",
          titleVi: "5. Triển khai & Hỗ trợ nghiệm thu",
          descJp:
            "{完成|かんせい}したシステムを{導入|どうにゅう}し、{利用者|りようしゃ}は{運用開始前|うんようかいしまえ}の{動作検証|どうさけんしょう}を{行|おこな}う。",
          descVi:
            "Đưa hệ thống đã hoàn thành vào môi trường thực tế, người dùng thực hiện kiểm chứng hoạt động trước khi vận hành.",
        },
        {
          num: 6,
          titleJp: "{運用|うんよう}・{保守|ほしゅ}",
          titleVi: "6. Vận hành & Bảo trì",
          descJp:
            "{利用者|りようしゃ}が{実際|じっさい}にシステムを{運用|うんよう}し、{不具合|ふぐあい}があれば{改善|かいぜん}する。",
          descVi:
            "Người dùng vận hành hệ thống thực tế; nếu có sự cố hay điểm chưa tốt sẽ tiến hành cải thiện.",
        },
      ])}
    `,
          sideHtml: () => `
      ${refBox(
        "学習ポイント",
        "Điểm trọng tâm",
        "システム{開発|かいはつ}の6つの{工程|こうてい}は、4-2から4-7までの{章構成|しょうこうせい}と1{対|たい}1で{対応|たいおう}しています。",
        "6 công đoạn phát triển hệ thống này tương ứng 1-1 với các mục từ 4-2 đến 4-7 trong chương.",
      )}
    `,
          quizzes: [
            {
              type: "mcq",
              qJp: "システム{開発|かいはつ}の{流|なが}れで、「{設計|せっけい}した{内容|ないよう}に{基|もと}づき、ソフトウェアコードを{作成|さくせい}する」{工程|こうてい}はどれですか？",
              qVi: 'Trong quy trình phát triển hệ thống, công đoạn "viết mã phần mềm dựa trên nội dung đã thiết kế" là công đoạn nào?',
              opts: [
                ["{要件定義|ようけんていぎ}", "Định nghĩa yêu cầu"],
                ["{設計|せっけい}", "Thiết kế"],
                ["{実装|じっそう}・{構築|こうちく}", "Cài đặt & Xây dựng"],
                [
                  "{導入|どうにゅう}・{受入|うけい}れ{支援|しえん}",
                  "Triển khai & Hỗ trợ nghiệm thu",
                ],
              ],
              ans: 2,
              expJp:
                "{設計書|せっけいしょ}をもとにプログラミングやコーディングを{行|おこな}うのが「{実装|じっそう}・{構築|こうちく}」です。",
              expVi:
                "Thực hiện lập trình/coding dựa trên tài liệu thiết kế chính là giai đoạn Cài đặt & Xây dựng (実装・構築).",
            },
            {
              type: "mcq",
              qJp: "{完成|かんせい}したシステムを{導入|どうにゅう}し、{運用開始前|うんようかいしまえ}に{利用者|りようしゃ}が{動作検証|どうさけんしょう}を{行|おこな}う{工程|こうてい}はどれですか？",
              qVi: "Công đoạn đưa hệ thống hoàn thành vào sử dụng và người dùng kiểm chứng hoạt động trước khi vận hành là gì?",
              opts: [
                ["テスト", "Kiểm thử"],
                [
                  "{導入|どうにゅう}・{受入|うけい}れ{支援|しえん}",
                  "Triển khai & Hỗ trợ nghiệm thu",
                ],
                ["{運用|うんよう}・{保守|ほしゅ}", "Vận hành & Bảo trì"],
                ["{設計|せっけい}", "Thiết kế"],
              ],
              ans: 1,
              expJp:
                "{導入|どうにゅう}・{受入|うけい}れ{支援|しえん}では、{本番環境|ほんばんかんきょう}への{移行|いこう}と{利用者|りようしゃ}による{受入|うけい}れテストを{支援|しえん}します。",
              expVi:
                "Ở bước Triển khai & Hỗ trợ nghiệm thu, hệ thống được chuyển sang môi trường thực tế và hỗ trợ người dùng kiểm thử nghiệm thu.",
            },
          ],
        },

        // -------------------- 4-2 --------------------
        {
          id: "sec-4-2",
          code: "4-2",
          page: "p.304–309",
          titleJp: "{要件定義|ようけんていぎ}",
          titleVi: "Định nghĩa yêu cầu (Requirements Definition)",
          mainHtml: () => `
      ${subsec("4-2-1 {要件定義|ようけんていぎ}の{流|なが}れ", "4-2-1 Quy trình định nghĩa yêu cầu")}
      ${bi(
        "「{要件定義|ようけんていぎ}」とは、{要求分析|ようきゅうぶんせき}の{結果|けっか}に{基|もと}づいて、システムや{業務全体|ぎょうむぜんたい}の{枠組|わくぐ}み、システム{化|か}の{範囲|はんい}、システムを{構成|こうせい}するハードウェアやソフトウェアに{要求|ようきゅう}される{機能|きのう}や{性能|せいのう}などを{決定|けってい}することです。<br>{要件定義|ようけんていぎ}には、{業務|ぎょうむ}に{必要|ひつよう}な{要件|ようけん}を{定義|ていぎ}する「<strong>{業務要件定義|ぎょうむようけんていぎ}</strong>」と、{業務要件|ぎょうむようけん}を{実現|じつげん}するために{必要|ひつよう}なシステムの{機能要件|きのうようけん}を{定義|ていぎ}する「<strong>{機能要件定義|きのうようけんていぎ}</strong>」、パフォーマンスや{信頼性|しんらいせい}、{移行要件|いこうようけん}などの{機能以外|きのういがい}の{要件|ようけん}を{定義|ていぎ}する「<strong>{非機能要件定義|ひきのうようけんていぎ}</strong>」の3つがあります。",
        '"Định nghĩa yêu cầu" là việc dựa vào kết quả phân tích yêu cầu để quyết định khung tổng thể của hệ thống và nghiệp vụ, phạm vi hệ thống hóa, cũng như các chức năng và hiệu năng đòi hỏi đối với phần cứng, phần mềm cấu thành hệ thống.<br>Có 3 loại: <strong>Định nghĩa yêu cầu nghiệp vụ</strong> (業務要件定義), <strong>Định nghĩa yêu cầu chức năng</strong> (機能要件定義), và <strong>Định nghĩa yêu cầu phi chức năng</strong> (非機能要件定義 - hiệu năng, độ tin cậy, chuyển đổi...).',
      )}
      ${makeFlow([
        {
          num: 1,
          titleJp: "システム{要件定義|ようけんていぎ}",
          titleVi: "1. Định nghĩa yêu cầu hệ thống",
          descJp:
            "システムに{必要|ひつよう}な{機能|きのう}や{性能|せいのう}などの{要件|ようけん}を{定義|ていぎ}する。{利用者|りようしゃ}がどのような{機能|きのう}を{必要|ひつよう}としているか{要望|ようぼう}を{調査|ちょうさ}・{分析|ぶんせき}し、{業務処理手順|ぎょうむしょりてじゅん}や{入出力情報要件|にゅうしゅつりょくじょうほうようけん}など、{技術的|ぎじゅつてき}に{実現可能|じつげんかのう}かどうかの{判断|はんだん}を{行|おこな}う。{利用者|りようしゃ}が{主体|しゅたい}となってシステム{開発部門|かいはつぶもん}と{共同|きょうどう}で{実施|じっし}する。",
          descVi:
            "Định nghĩa chức năng, hiệu năng cần thiết cho hệ thống. Khảo sát/phân tích mong muốn của người dùng, đánh giá khả năng hiện thực hóa về mặt kỹ thuật. Người dùng đóng vai trò chủ thể phối hợp cùng bộ phận phát triển.",
        },
        {
          num: 2,
          titleJp: "ソフトウェア{要件定義|ようけんていぎ}",
          titleVi: "2. Định nghĩa yêu cầu phần mềm",
          descJp:
            "システムを{構成|こうせい}するソフトウェアについて、{利用者|りようしゃ}から{見|み}える{部分|ぶぶん}の{要件|ようけん}を{定義|ていぎ}する。{業務|ぎょうむ}モデリング、ユーザーインタフェースの{設計|せっけい}、データベースの{概念設計|がいねんせっけい}・{論理設計|ろんりせっけい}などを{行|おこな}う。{利用者|りようしゃ}が{主体|しゅたい}となってシステム{開発部門|かいはつぶもん}と{共同|きょうどう}で{実施|じっし}する。",
          descVi:
            "Định nghĩa các yêu cầu phần mềm ở phần người dùng nhìn thấy: mô hình hóa nghiệp vụ, thiết kế giao diện người dùng (UI), thiết kế khái niệm & logic cơ sở dữ liệu. Người dùng làm chủ thể phối hợp cùng bộ phận phát triển.",
        },
      ])}

      ${subsec("4-2-2 システム{要件定義|ようけんていぎ}", "4-2-2 Định nghĩa yêu cầu hệ thống")}
      ${bi(
        "「システム{要件定義|ようけんていぎ}」とは、システムに{必要|ひつよう}な{機能|きのう}や{性能|せいのう}などを{明確|めいかく}にしたものです。{要望|ようぼう}の{実現|じつげん}に{向|む}けた{要件|ようけん}を{細|こま}かく{定義|ていぎ}し、「<strong>システム{要件定義書|ようけんていぎしょ}</strong>」として{整理|せいり}します。システム{化|か}を{行|おこな}う{目的|もくてき}や{意義|いぎ}、{対象範囲|たいしょうはんい}、{境界部分|きょうかいぶぶん}などを{明確|めいかく}にするほかに、{次|つぎ}のような{点|てん}を{整理|せいり}します。",
        'Làm rõ chức năng, hiệu năng, mục đích, ý nghĩa, phạm vi và ranh giới hệ thống hóa, tổng hợp thành "<strong>Tài liệu định nghĩa yêu cầu hệ thống (システム要件定義書)</strong>" gồm các điểm sau:',
      )}
      ${topic("❶ {機能|きのう}や{能力|のうりょく}の{要件|ようけん}", "❶ Yêu cầu về chức năng và năng lực")}
      ${bi(
        "システムに{求|もと}められる{機能|きのう}や{性能|せいのう}は、「{機能要件|きのうようけん}」や「{性能要件|せいのうようけん}」として「システム{機能仕様|きのうしよう}」にまとめます。<br>{特|とく}に、システムの{性能要件|せいのうようけん}は、システムに{処理|しょり}を{依頼|いらい}してから{最初|さいしょ}の{反応|はんのう}が{返|かえ}ってくるまでの{時間|じかん}である「<strong>レスポンスタイム</strong>」や、システムの{単位時間当|たんいじかんあ}たりの{処理量|しょりりょう}である「<strong>スループット</strong>」を{使|つか}って、システムに{必要|ひつよう}な{性能|せいのう}を{明確|めいかく}にします。",
        'Các chức năng và hiệu năng được tổng hợp thành "Đặc tả chức năng hệ thống" dưới dạng Yêu cầu chức năng & Yêu cầu hiệu năng.<br>Đặc biệt, hiệu năng hệ thống được làm rõ qua: <strong>Thời gian phản hồi (Response Time / レスポンスタイム)</strong> — thời gian từ lúc gửi yêu cầu xử lý đến lúc nhận được phản hồi đầu tiên, và <strong>Thông lượng (Throughput / スループット)</strong> — lượng xử lý trên một đơn vị thời gian.',
      )}
      ${topic("❷ {業務|ぎょうむ}・{組織|そしき}および{利用者|りようしゃ}からの{要件|ようけん}", "❷ Yêu cầu từ nghiệp vụ, tổ chức và người sử dụng")}
      ${makeTable(
        [
          ["{要件|ようけん}", "Yêu cầu"],
          ["{説明|せつめい}", "Giải thích"],
        ],
        [
          [
            [
              "{業務処理手順|ぎょうむしょりてじゅん}",
              "Quy trình xử lý nghiệp vụ",
            ],
            [
              "{利用者|りようしゃ}の{行|おこな}う{業務処理|ぎょうむしょり}の{手順|てじゅん}を{明確|めいかく}にする。システムでの{処理|しょり}の{流|なが}れも{左右|さゆう}されるため{重要|じゅうよう}なポイントとなる。",
              "Làm rõ trình tự xử lý nghiệp vụ của người dùng; đây là điểm quan trọng vì quyết định luồng xử lý của hệ thống.",
            ],
          ],
          [
            [
              "システムの{操作要件|そうさようけん}",
              "Yêu cầu thao tác hệ thống",
            ],
            [
              "{利用者|りようしゃ}がシステムを{操作|そうさ}するときのイメージなどの{要件|ようけん}、および{操作教育|そうさきょういく}（{訓練|くんれん}）などの{実施要件|じっしようけん}を{明確|めいかく}にする。",
              "Làm rõ hình ảnh thao tác của người dùng và các yêu cầu đào tạo/huấn luyện sử dụng.",
            ],
          ],
          [
            [
              "{入出力情報要件|にゅうしゅつりょくじょうほうようけん}",
              "Yêu cầu thông tin nhập/xuất",
            ],
            [
              "{入出力|にゅうしゅつりょく}する{情報|じょうほう}の{前提条件|ぜんていじょうけん}（入力{範囲|はんい}やセキュリティ{上|じょう}の出力{項目|こうもく}{制限|せいげん}など）を{明確|めいかく}にする。",
              "Làm rõ điều kiện tiên quyết của dữ liệu nhập/xuất (phạm vi nhập, giới hạn mục hiển thị vì lý do bảo mật...).",
            ],
          ],
          [
            ["データベース{要件|ようけん}", "Yêu cầu cơ sở dữ liệu"],
            [
              "データベースとして{管理|かんり}するデータ{量|りょう}、{障害回復|しょうがいかいふく}の{条件|じょうけん}、データベース管理システムの{選択|せんたく}などを{明確|めいかく}にする。",
              "Làm rõ dung lượng dữ liệu quản lý, điều kiện khôi phục sự cố, lựa chọn hệ quản trị CSDL (DBMS)...",
            ],
          ],
          [
            ["{運用要件|うんようようけん}", "Yêu cầu vận hành"],
            [
              "{障害|しょうがい}が{発生|はっせい}した{場合|ばあい}の{対処方法|たいしょほうほう}や、{費用|ひよう}を{考慮|こうりょ}した{運用時間|うんようじかん}・{保守|ほしゅ}などシステム{運用上|うんようじょう}の{要件|ようけん}を{明確|めいかく}にする。",
              "Làm rõ cách xử lý khi có sự cố, thời gian vận hành và bảo trì có cân nhắc chi phí.",
            ],
          ],
          [
            [
              "テスト・{移行|いこう}の{要件|ようけん}",
              "Yêu cầu kiểm thử & chuyển đổi",
            ],
            [
              "テストを{実施|じっし}する{環境|かんきょう}やテストデータの{利用条件|りようじょうけん}、{旧|きゅう}システムから{新|しん}システムへの{移行条件|いこうじょうけん}などを{明確|めいかく}にする。",
              "Làm rõ môi trường test, điều kiện dữ liệu test và điều kiện chuyển đổi từ hệ thống cũ sang mới.",
            ],
          ],
        ],
      )}
      ${topic("❸ システム{要件定義|ようけんていぎ}の{評価|ひょうか}・レビュー", "❸ Đánh giá & Review định nghĩa yêu cầu hệ thống")}
      ${bi(
        "システム{要件定義書|ようけんていぎしょ}を{作成後|さくせいご}、レビュー{方式|ほうしき}に{基|もと}づき、{利用者|りようしゃ}と{開発者|かいはつしゃ}が{共同|きょうどう}でレビューを{行|おこな}います。コストに{見合|みあ}うかどうか、{限|かぎ}られた{予算|よさん}の{中|なか}で{最大限|さいだいげん}の{効果|こうか}を{発揮|はっき}できるか、{費用対効果|ひようたいこうか}の{面|めん}から{優先順位|ゆうせんじゅんい}を{付|つ}けることも{必要|ひつよう}です。",
        "Sau khi lập tài liệu, người dùng và nhà phát triển cùng review: kiểm tra tính hợp lý so với chi phí, hiệu quả tối đa trong ngân sách giới hạn và sắp xếp độ ưu tiên theo hiệu quả chi phí.",
      )}

      ${subsec("4-2-3 ソフトウェア{要件定義|ようけんていぎ}", "4-2-3 Định nghĩa yêu cầu phần mềm")}
      ${bi(
        "「ソフトウェア{要件定義|ようけんていぎ}」では、システムを{構成|こうせい}するソフトウェアについて、{利用者|りようしゃ}から{見|み}える{部分|ぶぶん}の{要件|ようけん}を{定義|ていぎ}し、「<strong>ソフトウェア{要件定義書|ようけんていぎしょ}</strong>」に{整理|せいり}します。{利用者|りようしゃ}が{主体|しゅたい}となってシステム{開発部門|かいはつぶもん}と{共同|きょうどう}で{実施|じっし}します。",
        'Định nghĩa các yêu cầu ở phần người dùng nhìn thấy của phần mềm và tổng hợp thành "<strong>Tài liệu định nghĩa yêu cầu phần mềm (ソフトウェア要件定義書)</strong>". Người dùng làm chủ thể phối hợp với bộ phận phát triển.',
      )}
      ${topic("❶ {業務|ぎょうむ}モデリング", "❶ Mô hình hóa nghiệp vụ (Business Modeling)")}
      ${bi(
        "「{業務|ぎょうむ}モデリング」とは、{業務|ぎょうむ}の{詳細|しょうさい}な{流|なが}れを{明確|めいかく}にする{手法|しゅほう}のことです。{業務|ぎょうむ}は、データ（{情報|じょうほう}）とプロセス（{処理|しょり}）の{要素|ようそ}からなります。データを{中心|ちゅうしん}にモデリングを{行|おこな}う「<strong>データモデリング</strong>」と、プロセスを{中心|ちゅうしん}にモデリングを{行|おこな}う「<strong>プロセスモデリング</strong>」があり、DFDやE-R{図|ず}、UMLなどの{手法|しゅほう}を{利用|りよう}します。",
        "Làm rõ luồng nghiệp vụ chi tiết gồm 2 yếu tố: Dữ liệu (Data) và Quy trình (Process). Có <strong>Mô hình hóa dữ liệu</strong> (trọng tâm dữ liệu) và <strong>Mô hình hóa quy trình</strong> (trọng tâm xử lý), sử dụng các công cụ như DFD, sơ đồ E-R, UML.",
      )}
      ${topic("❷ ユーザーインタフェースの{設計|せっけい}", "❷ Thiết kế giao diện người dùng (UI)")}
      ${bi(
        "「ユーザーインタフェース（UI／ヒューマンインタフェース）」とは、{人間|にんげん}とコンピュータとの{接点|せってん}にあたる{部分|ぶぶん}のことです。{画面設計|がめんせっけい}（GUIの{入出力画面|にゅうしゅつりょくがめん}）、{帳票設計|ちょうひょうせっけい}（{印刷|いんさつ}イメージ）、{伝票設計|でんぴょうせっけい}（{伝票|でんぴょう}フォーマットのイメージ）、コード{設計|せっけい}（コード{化|か}する{項目|こうもく}やルール{決定|けってい}）を{行|おこな}います。",
        "UI là điểm tiếp xúc giữa người và máy tính. Bao gồm: thiết kế màn hình (GUI), thiết kế báo biểu in ấn (帳票), thiết kế chứng từ (伝票) và thiết kế mã định danh (コード設計).",
      )}
      ${topic("❸ データベースの{概念設計|がいねんせっけい}・{論理設計|ろんりせっけい}", "❸ Thiết kế khái niệm & thiết kế logic cơ sở dữ liệu")}
      ${bi(
        "{取扱対象|とりあつかいたいしょう}データをすべて{洗|あら}い{出|だ}し、{正規化|せいきか}によって{重複|ちょうふく}する{項目|こうもく}を{取|と}り{除|のぞ}いたうえで、{関係|かんけい}データベースの{表|ひょう}、{項目|こうもく}、データ{型|がた}や{桁数|けたすう}、{主|しゅ}キーや{外部|がいぶ}キー、{制約|せいやく}などを{定義|ていぎ}し、{必要|ひつよう}に{応|おう}じて{非正規化|ひせいきか}も{検討|けんとう}します。",
        "Liệt kê toàn bộ dữ liệu, chuẩn hóa (Normalization) để loại bỏ trùng lặp, định nghĩa bảng, cột, kiểu dữ liệu, độ dài, khóa chính, khóa ngoại và ràng buộc; cân nhắc phi chuẩn hóa nếu cần.",
      )}
      ${topic("❹ その{他|た}の{要件|ようけん}", "❹ Các yêu cầu khác")}
      ${makeTable(
        [
          ["{要件|ようけん}", "Yêu cầu"],
          ["{説明|せつめい}", "Giải thích"],
        ],
        [
          [
            [
              "ソフトウェアの{品質要件|ひんしつようけん}",
              "Yêu cầu chất lượng phần mềm",
            ],
            [
              "{開発|かいはつ}するソフトウェアが{利用可能|りようかのう}な{品質|ひんしつ}であることを{確認|かくにん}する{基準|きじゅん}を{明確|めいかく}にする。",
              "Làm rõ các tiêu chuẩn xác nhận phần mềm đạt chất lượng khả dụng.",
            ],
          ],
          [
            [
              "セキュリティの{実現方式|じつげんほうしき}の{要件|ようけん}",
              "Yêu cầu phương thức bảo mật",
            ],
            [
              "セキュリティに{関|かん}する{実現方式|じつげんほうしき}を{明確|めいかく}にする（グループごとの{閲覧権限|えつらんけんげん}など）。",
              "Làm rõ cách hiện thực bảo mật (ví dụ phân quyền xem theo từng nhóm người dùng).",
            ],
          ],
        ],
      )}
      ${topic("❺ ソフトウェア{要件定義|ようけんていぎ}の{評価|ひょうか}・レビュー", "❺ Đánh giá & Review định nghĩa yêu cầu phần mềm")}
      ${bi(
        "{利用者|りようしゃ}や{開発者|かいはつしゃ}が{共同|きょうどう}でレビューを{行|おこな}うほか、{早|はや}い{段階|だんかい}から「プロトタイプ（{試作品|しさくひん}）」を{作成|さくせい}して{確認|かくにん}を{得|え}ながら{開発|かいはつ}を{進|すす}める「<strong>プロトタイピング</strong>」による{評価|ひょうか}もあります。",
        "Ngoài việc cùng review chung, còn có phương pháp đánh giá bằng <strong>Prototyping</strong>: tạo bản mẫu (prototype) từ giai đoạn sớm để lấy xác nhận của người dùng trong quá trình phát triển.",
      )}

      ${subsec("4-2-4 ソフトウェア{要件定義|ようけんていぎ}に{用|もち}いられる{手法|しゅほう}", "4-2-4 Các phương pháp sử dụng trong định nghĩa yêu cầu phần mềm")}
      ${topic("❶ DFD（Data Flow Diagram）", "❶ Sơ đồ luồng dữ liệu (DFD)")}
      ${bi(
        "「DFD」とは、{業務|ぎょうむ}モデリングを{行|おこな}うときに、{業務|ぎょうむ}のデータの{流|なが}れと{処理|しょり}を{図|ず}で{表現|ひょうげん}する{手法|しゅほう}です。{次|つぎ}の4つの{要素|ようそ}を{使|つか}います。",
        "DFD là phương pháp biểu diễn bằng hình vẽ luồng dữ liệu và xử lý trong nghiệp vụ khi mô hình hóa, sử dụng 4 ký hiệu cơ bản sau:",
      )}
      ${makeTable(
        [
          ["{記号|きごう}", "Ký hiệu"],
          ["{名称|めいしょう}", "Tên gọi"],
          ["{意味|いみ}", "Ý nghĩa"],
        ],
        [
          [
            ["→（{矢印|やじるし}）", "→ (Mũi tên)"],
            ["データフロー", "Luồng dữ liệu (Data Flow)"],
            [
              "データや{情報|じょうほう}の{流|なが}れを{表現|ひょうげん}する。",
              "Biểu diễn dòng chảy của dữ liệu hoặc thông tin.",
            ],
          ],
          [
            ["○（{丸|まる}）", "○ (Hình tròn)"],
            ["プロセス（{処理|しょり}）", "Tiến trình / Xử lý (Process)"],
            [
              "データの{処理|しょり}を{表現|ひょうげん}する。",
              "Biểu diễn việc xử lý dữ liệu.",
            ],
          ],
          [
            ["＝（{二重線|にじゅうせん}）", "＝ (Hai đường song song)"],
            ["データストア（ファイル）", "Kho dữ liệu (Data Store)"],
            [
              "データの{蓄積|ちくせき}を{表現|ひょうげん}する。",
              "Biểu diễn nơi lưu trữ dữ liệu.",
            ],
          ],
          [
            ["□（{長方形|ちょうほうけい}）", "□ (Hình chữ nhật)"],
            [
              "{外部|がいぶ}（データの{源泉|げんせん}／{吸収|きゅうしゅう}）",
              "Thực thể ngoài (External)",
            ],
            [
              "データの{発生源|はっせいげん}や{行|ゆ}き{先|さき}を{表現|ひょうげん}する。",
              "Biểu diễn nguồn phát sinh hoặc đích đến của dữ liệu.",
            ],
          ],
        ],
      )}
      <div class="diagram-box">
        <div class="diagram-caption">DFDの例：受注〜在庫引当〜納品 / Ví dụ DFD: Nhận đơn hàng → Giữ tồn kho → Giao hàng (p.307)</div>
        <svg viewBox="0 0 680 430" width="660" xmlns="http://www.w3.org/2000/svg" font-family="Be Vietnam Pro, Noto Sans JP, sans-serif" font-size="13">
          <defs>
            <marker id="arr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 z" fill="#334155"/>
            </marker>
          </defs>
          <!-- External: 顧客 -->
          <rect x="30" y="135" width="95" height="36" fill="#fff" stroke="#334155" stroke-width="2"/>
          <text x="77" y="158" text-anchor="middle" font-weight="700" fill="#0f172a">顧客 (Khách)</text>
          <!-- Data store: 顧客マスタ & 商品マスタ -->
          <line x1="165" y1="22" x2="265" y2="22" stroke="#334155" stroke-width="2"/>
          <line x1="165" y1="48" x2="265" y2="48" stroke="#334155" stroke-width="2"/>
          <text x="215" y="40" text-anchor="middle" font-weight="700" fill="#0f172a">顧客マスタ</text>
          <line x1="315" y1="22" x2="415" y2="22" stroke="#334155" stroke-width="2"/>
          <line x1="315" y1="48" x2="415" y2="48" stroke="#334155" stroke-width="2"/>
          <text x="365" y="40" text-anchor="middle" font-weight="700" fill="#0f172a">商品マスタ</text>
          <!-- Process 1: 受注処理 -->
          <circle cx="290" cy="153" r="40" fill="#fff1f2" stroke="#dc2626" stroke-width="2.2"/>
          <text x="290" y="150" text-anchor="middle" font-weight="700" fill="#991b1b">受注処理</text>
          <text x="290" y="167" text-anchor="middle" font-size="11" fill="#475569">(Xử lý nhận đơn)</text>
          <!-- Arrows to 受注処理 -->
          <line x1="125" y1="153" x2="248" y2="153" stroke="#334155" stroke-width="1.8" marker-end="url(#arr)"/>
          <text x="186" y="145" text-anchor="middle" font-size="11" fill="#334155">注文情報</text>
          <line x1="215" y1="48" x2="265" y2="118" stroke="#334155" stroke-width="1.8" marker-end="url(#arr)"/>
          <text x="212" y="88" text-anchor="middle" font-size="11" fill="#334155">顧客情報</text>
          <line x1="365" y1="48" x2="315" y2="118" stroke="#334155" stroke-width="1.8" marker-end="url(#arr)"/>
          <text x="368" y="88" text-anchor="middle" font-size="11" fill="#334155">商品情報</text>
          <!-- Data store: 受注 & 商品在庫 -->
          <line x1="395" y1="190" x2="495" y2="190" stroke="#334155" stroke-width="2"/>
          <line x1="395" y1="216" x2="495" y2="216" stroke="#334155" stroke-width="2"/>
          <text x="445" y="208" text-anchor="middle" font-weight="700" fill="#0f172a">受注 (Đơn hàng)</text>
          <line x1="395" y1="234" x2="495" y2="234" stroke="#334155" stroke-width="2"/>
          <line x1="395" y1="260" x2="495" y2="260" stroke="#334155" stroke-width="2"/>
          <text x="445" y="252" text-anchor="middle" font-weight="700" fill="#0f172a">商品在庫 (Tồn kho)</text>
          <!-- Process 2: 在庫引当処理 -->
          <circle cx="290" cy="272" r="42" fill="#fff1f2" stroke="#dc2626" stroke-width="2.2"/>
          <text x="290" y="268" text-anchor="middle" font-weight="700" fill="#991b1b">在庫引当処理</text>
          <text x="290" y="285" text-anchor="middle" font-size="11" fill="#475569">(Giữ tồn kho)</text>
          <line x1="326" y1="172" x2="395" y2="200" stroke="#334155" stroke-width="1.8" marker-end="url(#arr)"/>
          <text x="372" y="176" font-size="11" fill="#334155">受注情報</text>
          <line x1="290" y1="193" x2="290" y2="228" stroke="#334155" stroke-width="1.8" marker-end="url(#arr)"/>
          <text x="255" y="214" font-size="11" fill="#334155">受注情報</text>
          <!-- Bidirectional stock arrows -->
          <line x1="395" y1="244" x2="334" y2="262" stroke="#334155" stroke-width="1.8" marker-end="url(#arr)"/>
          <text x="368" y="242" font-size="11" fill="#334155">在庫情報</text>
          <line x1="334" y1="276" x2="395" y2="256" stroke="#334155" stroke-width="1.8" marker-end="url(#arr)"/>
          <text x="385" y="282" font-size="11" fill="#334155">在庫更新情報</text>
          <!-- Process 3: 発注処理 & External 仕入先 -->
          <circle cx="445" cy="346" r="36" fill="#fff1f2" stroke="#dc2626" stroke-width="2.2"/>
          <text x="445" y="344" text-anchor="middle" font-weight="700" fill="#991b1b">発注処理</text>
          <text x="445" y="360" text-anchor="middle" font-size="11" fill="#475569">(Đặt hàng NCC)</text>
          <rect x="545" y="328" width="110" height="36" fill="#fff" stroke="#334155" stroke-width="2"/>
          <text x="600" y="351" text-anchor="middle" font-weight="700" fill="#0f172a">仕入先 (NCC)</text>
          <line x1="328" y1="292" x2="412" y2="332" stroke="#334155" stroke-width="1.8" marker-end="url(#arr)"/>
          <text x="394" y="308" font-size="11" fill="#334155">発注指示情報</text>
          <line x1="481" y1="346" x2="543" y2="346" stroke="#334155" stroke-width="1.8" marker-end="url(#arr)"/>
          <text x="512" y="338" text-anchor="middle" font-size="11" fill="#334155">発注情報</text>
          <!-- Process 4: 出荷処理 & Data store 出荷 -->
          <circle cx="195" cy="365" r="36" fill="#fff1f2" stroke="#dc2626" stroke-width="2.2"/>
          <text x="195" y="363" text-anchor="middle" font-weight="700" fill="#991b1b">出荷処理</text>
          <text x="195" y="379" text-anchor="middle" font-size="11" fill="#475569">(Xuất hàng)</text>
          <line x1="258" y1="300" x2="222" y2="336" stroke="#334155" stroke-width="1.8" marker-end="url(#arr)"/>
          <text x="275" y="328" font-size="11" fill="#334155">出荷指示情報</text>
          <line x1="168" y1="340" x2="82" y2="173" stroke="#334155" stroke-width="1.8" marker-end="url(#arr)"/>
          <text x="88" y="275" font-size="11" fill="#334155">納品情報</text>
          <line x1="245" y1="395" x2="345" y2="395" stroke="#334155" stroke-width="2"/>
          <line x1="245" y1="421" x2="345" y2="421" stroke="#334155" stroke-width="2"/>
          <text x="295" y="413" text-anchor="middle" font-weight="700" fill="#0f172a">出荷 (Xuất hàng)</text>
          <line x1="226" y1="384" x2="255" y2="402" stroke="#334155" stroke-width="1.8" marker-end="url(#arr)"/>
        </svg>
      </div>
      ${bi(
        "① “{受注処理|じゅちゅうしょり}”は、“{顧客|こきゃく}”から{注文情報|ちゅうもんじょうほう}を{受|う}け、{顧客|こきゃく}マスタと{商品|しょうひん}マスタを{読|よ}み{込|こ}んで“{受注|じゅちゅう}”に{書|か}き{込|こ}み、“{在庫引当処理|ざいこひきあてしょり}”へ{移|うつ}ります。<br>② “{在庫引当処理|ざいこひきあてしょり}”は、{在庫状況|ざいこじょうきょう}を{確認|かくにん}して{在庫引当|ざいこひきあて}し、{出荷指示|しゅっかしじ}（{在庫|ざいこ}がない{場合|ばあい}は“{仕入先|しいれさき}”へ“{発注処理|はっちゅうしょり}”）を{出|だ}します。<br>③ “{出荷処理|しゅっかしょり}”は、{出荷情報|しゅっかじょうほう}を“{出荷|しゅっか}”に{書|か}き{込|こ}み、“{顧客|こきゃく}”に{納品情報|のうひんじょうほう}を{出|だ}します。",
        '① "Xử lý nhận đơn" nhận thông tin đặt hàng từ "Khách", đọc Master Khách hàng & Sản phẩm để ghi vào "Đơn hàng" rồi chuyển sang "Giữ tồn kho".<br>② "Giữ tồn kho" kiểm tra tồn kho và trừ kho; xuất chỉ thị giao hàng (nếu hết hàng thì yêu cầu "Đặt hàng" tới "Nhà cung cấp").<br>③ "Xử lý xuất hàng" ghi thông tin xuất vào kho "Xuất hàng" và gửi thông tin giao hàng tới "Khách".',
      )}

      ${topic("❷ E-R{図|ず}（Entity-Relationship Diagram）", "❷ Sơ đồ thực thể liên kết (E-R)")}
      ${bi(
        "「E-R{図|ず}」とは、「エンティティ（Entity：{実体|じったい}）」と「リレーションシップ（Relationship：{関連|かんれん}）」を{使|つか}ってデータの{関連|かんれん}を{図|ず}で{表現|ひょうげん}する{手法|しゅほう}です（{概念|がいねん}E-R{図|ず}・E-Rモデル）。{主|おも}にデータベースの{概念設計|がいねんせっけい}に{使用|しよう}します。<br>リレーションシップには、<strong>1{対|たい}1</strong>（{直線|ちょくせん}）、<strong>1{対|たい}{多|た}</strong>（{多側|たがわ}を{指|さ}す{片方向矢印|かたほうこうやじるし}）、<strong>{多|た}{対|たい}{多|た}</strong>（{両方向矢印|りょうほうこうやじるし}）の3{種類|しゅるい}があります。",
        "Sơ đồ E-R biểu diễn mối liên kết dữ liệu bằng Thực thể (Entity - hình chữ nhật) và Liên kết (Relationship), dùng chủ yếu trong thiết kế khái niệm CSDL.<br>Có 3 loại bội số (Cardinality): <strong>1 đối 1</strong> (đường thẳng), <strong>1 đối nhiều</strong> (mũi tên 1 chiều chỉ về phía nhiều), <strong>Nhiều đối nhiều</strong> (mũi tên 2 chiều).",
      )}
      ${bi(
        "さらに{論理設計|ろんりせっけい}を{利用|りよう}した「<strong>{詳細|しょうさい}E-R{図|ず}</strong>」では、{正規化|せいきか}により{多|た}{対|たい}{多|た}の{関係|かんれん}をなくし、「アトリビュート（{属性|ぞくせい}）」を{追加|ついか}します。<strong>{主|しゅ}キーには{実線|じっせん}の{下線|かせん}</strong>、<strong>{外部|がいぶ}キーには{点線|てんせん}の{下線|かせん}</strong>を{付|ふ}けます。",
        'Trong "<strong>Sơ đồ E-R chi tiết</strong>" (dùng thiết kế logic), chuẩn hóa để loại bỏ quan hệ nhiều-nhiều, bổ sung thuộc tính (Attribute): <strong>Khóa chính gạch chân nét liền</strong>, <strong>Khóa ngoại gạch chân nét đứt</strong>.',
      )}
      <div class="diagram-box">
        <div class="diagram-caption">詳細E-R図の例 / Ví dụ Sơ đồ E-R chi tiết (p.309)</div>
        <svg viewBox="0 0 620 260" width="600" xmlns="http://www.w3.org/2000/svg" font-family="Be Vietnam Pro, Noto Sans JP, sans-serif" font-size="12">
          <defs>
            <marker id="er-arr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 z" fill="#dc2626"/>
            </marker>
          </defs>
          <!-- 顧客 -->
          <rect x="40" y="15" width="150" height="105" fill="#fff" stroke="#334155" stroke-width="1.8" rx="4"/>
          <line x1="40" y1="42" x2="190" y2="42" stroke="#334155" stroke-width="1.5"/>
          <text x="115" y="33" text-anchor="middle" font-weight="700" fill="#0f172a">顧客 (Khách hàng)</text>
          <text x="55" y="62" text-decoration="underline" font-weight="700" fill="#0f172a">顧客番号 (PK)</text>
          <text x="55" y="79" fill="#334155">顧客名</text>
          <text x="55" y="96" fill="#334155">住所</text>
          <text x="55" y="112" fill="#334155">電話番号</text>
          <!-- 受注 -->
          <rect x="260" y="15" width="160" height="105" fill="#fff" stroke="#334155" stroke-width="1.8" rx="4"/>
          <line x1="260" y1="42" x2="420" y2="42" stroke="#334155" stroke-width="1.5"/>
          <text x="340" y="33" text-anchor="middle" font-weight="700" fill="#0f172a">受注 (Đơn đặt hàng)</text>
          <text x="275" y="62" text-decoration="underline" font-weight="700" fill="#0f172a">受注番号 (PK)</text>
          <text x="275" y="81" fill="#334155">受注年月日</text>
          <text x="275" y="100" fill="#b91c1c">顧客番号 (FK: nét đứt)</text>
          <line x1="275" y1="103" x2="365" y2="103" stroke="#b91c1c" stroke-dasharray="3,2" stroke-width="1.3"/>
          <!-- 1対多 顧客 -> 受注 -->
          <line x1="190" y1="65" x2="258" y2="65" stroke="#dc2626" stroke-width="2" marker-end="url(#er-arr)"/>
          <text x="224" y="57" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">1対多</text>
          <!-- 受注明細 -->
          <rect x="260" y="148" width="160" height="98" fill="#fff" stroke="#334155" stroke-width="1.8" rx="4"/>
          <line x1="260" y1="175" x2="420" y2="175" stroke="#334155" stroke-width="1.5"/>
          <text x="340" y="166" text-anchor="middle" font-weight="700" fill="#0f172a">受注明細 (Chi tiết đơn)</text>
          <text x="275" y="195" text-decoration="underline" font-weight="700" fill="#0f172a">受注番号 (PK+FK)</text>
          <text x="275" y="214" text-decoration="underline" font-weight="700" fill="#0f172a">商品番号 (PK+FK)</text>
          <text x="275" y="233" fill="#334155">数量</text>
          <!-- 1対多 受注 -> 受注明細 -->
          <line x1="340" y1="120" x2="340" y2="146" stroke="#dc2626" stroke-width="2" marker-end="url(#er-arr)"/>
          <!-- 商品 -->
          <rect x="465" y="148" width="140" height="98" fill="#fff" stroke="#334155" stroke-width="1.8" rx="4"/>
          <line x1="465" y1="175" x2="605" y2="175" stroke="#334155" stroke-width="1.5"/>
          <text x="535" y="166" text-anchor="middle" font-weight="700" fill="#0f172a">商品 (Sản phẩm)</text>
          <text x="480" y="195" text-decoration="underline" font-weight="700" fill="#0f172a">商品番号 (PK)</text>
          <text x="480" y="214" fill="#334155">商品名</text>
          <text x="480" y="233" fill="#334155">単価</text>
          <!-- 1対多 商品 -> 受注明細 -->
          <line x1="465" y1="197" x2="422" y2="197" stroke="#dc2626" stroke-width="2" marker-end="url(#er-arr)"/>
        </svg>
      </div>

      ${topic("❸ UML & ❹ プロトタイプとモックアップ", "❸ UML & ❹ Prototype và Mockup")}
      ${bi(
        "<strong>UML</strong>はソフトウェアの{機能|きのう}や{構造|こうぞう}を{決定|けってい}する{段階|だんかい}で{利用|りよう}される{図|ず}の{表記法|ひょうきほう}で、オブジェクト{指向設計|しこうせっけい}でよく{使|つか}われます（ユースケース{図|ず}、クラス{図|ず}など）。<br><strong>プロトタイプ</strong>は{仕様|しよう}の{有効性|ゆうこうせい}や{漏|も}れを{確認|かくにん}するための{試作品|しさくひん}であり、<strong>モックアップ</strong>は{外見|がいけん}だけをそっくりに{似|に}せた{見本品|みほんひん}で{細|こま}かい{仕様|しよう}までは{確認|かくにん}できません。",
        "<strong>UML</strong> là ký pháp sơ đồ dùng khi thiết kế hướng đối tượng (Use Case, Class...).<br><strong>Prototype</strong> là sản phẩm mẫu dùng để kiểm chứng tính hợp lệ và thiếu sót của đặc tả; còn <strong>Mockup</strong> chỉ là mẫu mô phỏng giống vẻ bề ngoài để xem giao diện, không kiểm chứng được đặc tả chi tiết bên trong.",
      )}
    `,
          sideHtml: () => `
      ${refBox("ヒアリング", "Phỏng vấn lấy yêu cầu", "{利用者|りようしゃ}へのインタビューで{要望|ようぼう}を{聞|き}き{出|だ}す{有効|ゆうこう}な{方法|ほうほう}。{漏|も}れなく{聞|き}くため{計画|けいかく}を{立|た}て、{議事録|ぎじろく}に{残|のこ}す。", "Cách hiệu quả để khai thác yêu cầu qua phỏng vấn người dùng. Cần lập kế hoạch hỏi trước và ghi lại biên bản họp.")}
      ${refBox("その{他|た}の{要件|ようけん}（p.305）", "Các yêu cầu hệ thống khác", "システム{構成要件|こうせいようけん}、{設計|せっけい}・{実装|じっそう}の{制約要件|せいやくようけん}、システムの{品質要件|ひんしつようけん}、{開発環境要件|かいはつかんきょうようけん}、{実行環境要件|じっこうかんきょうようけん}、UXを{考慮|こうりょ}した{要件|ようけん}。", "Yêu cầu cấu hình hệ thống, ràng buộc thiết kế/cài đặt, chất lượng, môi trường phát triển, môi trường thực thi (tách biệt với môi trường phát triển), và yêu cầu xét đến UX.")}
      ${refBox("コンテキストダイアグラム / ミニスペック", "Context Diagram / Mini-spec", "コンテキストダイアグラムはDFDの{最上位|さいじょうい}でシステム{全体像|ぜんたいぞう}を1つのフローで{表|あらわ}したもの。ミニスペックはDFDで{細分化|さいぶんか}したプロセスの{詳細説明|しょうさいせつめい}（ミニ{仕様書|しようしょ}）。", "Context Diagram là tầng cao nhất của DFD mô tả tổng thể hệ thống như 1 quy trình. Mini-spec là mô tả chi tiết cho từng process đã chia nhỏ.")}
      ${refBox("抽象化・カーディナリティ", "Trừu tượng hóa & Bội số liên kết", "{抽象化|ちゅうしょうか}＝{共通|きょうつう}の{特徴|とくちょう}を{抜|ぬ}き{出|だ}して{一般化|いっぱんか}すること。カーディナリティ＝エンティティ{間|かん}の{対応関係|たいおうかんけい}の{多重度|たじゅうど}（1{対|たい}1、1{対|たい}{多|た}、{多|た}{対|たい}{多|た}）。", "Trừu tượng hóa: rút ra đặc điểm chung để khái quát hóa. Cardinality: bội số tương ứng giữa các thực thể (1-1, 1-n, n-n).")}
    `,
          quizzes: [
            {
              type: "mcq",
              qJp: "システムの{性能要件|せいのうようけん}のうち、「{処理|しょり}を{依頼|いらい}してから{最初|さいしょ}の{反応|はんのう}が{返|かえ}ってくるまでの{時間|じかん}」を{何|なん}といいますか？",
              qVi: "Trong yêu cầu hiệu năng hệ thống, thời gian từ lúc gửi yêu cầu xử lý đến khi nhận được phản hồi đầu tiên gọi là gì?",
              opts: [
                ["スループット", "Throughput (Thông lượng)"],
                ["レスポンスタイム", "Response Time (Thời gian phản hồi)"],
                ["カーディナリティ", "Cardinality (Bội số)"],
                ["プロトタイプ", "Prototype (Bản mẫu)"],
              ],
              ans: 1,
              expJp:
                "レスポンスタイムは{応答時間|おうとうじかん}、スループットは{単位時間当|たんいじかんあ}たりの{処理量|しょりりょう}です。",
              expVi:
                "Response Time là thời gian phản hồi; Throughput là lượng công việc xử lý trên một đơn vị thời gian.",
            },
            {
              type: "mcq",
              qJp: "DFDで「データの{蓄積|ちくせき}（ファイルなど）」を{表現|ひょうげん}する{要素|ようそ}はどれですか？",
              qVi: 'Trong sơ đồ DFD, thành phần biểu diễn "nơi lưu trữ/tích lũy dữ liệu (file...)" là gì?',
              opts: [
                ["データフロー（→）", "Luồng dữ liệu (→)"],
                ["プロセス（○）", "Tiến trình (○)"],
                ["データストア（＝）", "Kho dữ liệu (＝)"],
                ["{外部|がいぶ}（□）", "Thực thể ngoài (□)"],
              ],
              ans: 2,
              expJp:
                "データストアは{二重線|にじゅうせん}で{表現|ひょうげん}し、データベースやファイルなどのデータ{蓄積|ちくせき}を{表|あらわ}します。",
              expVi:
                "Data Store (＝) biểu diễn nơi lưu trữ dữ liệu như file hay cơ sở dữ liệu.",
            },
            {
              type: "mcq",
              qJp: "「{外見|がいけん}だけをそっくりに{似|に}せた{見本品|みほんひん}で、{細|こま}かい{仕様|しよう}までは{確認|かくにん}できないもの」はどれですか？",
              qVi: "Loại mẫu thử nào chỉ mô phỏng giống vẻ bề ngoài và không kiểm tra được các đặc tả chi tiết?",
              opts: [
                ["プロトタイプ", "Prototype"],
                ["モックアップ", "Mockup"],
                ["ミニスペック", "Mini-spec"],
                ["{詳細|しょうさい}E-R{図|ず}", "Sơ đồ E-R chi tiết"],
              ],
              ans: 1,
              expJp:
                "{仕様|しよう}の{確認|かくにん}ができるのはプロトタイプ、{外見|がいけん}だけの{見本品|みほんひん}がモックアップです。",
              expVi:
                "Prototype cho phép kiểm chứng tính năng/đặc tả sớm; Mockup chỉ là mẫu hình thức bề ngoài.",
            },
          ],
        },

        // -------------------- 4-3 --------------------
        {
          id: "sec-4-3",
          code: "4-3",
          page: "p.310–324",
          titleJp: "{設計|せっけい}",
          titleVi: "Thiết kế (Design)",
          mainHtml: () => `
      ${subsec("4-3-1 {設計|せっけい}の{流|なが}れ ＆ 4-3-2 システム{設計|せっけい}", "4-3-1 Quy trình thiết kế & 4-3-2 Thiết kế hệ thống")}
      ${bi(
        "「{設計|せっけい}」は<strong>1. システム{設計|せっけい}</strong>（{利用者|りようしゃ}が{主体|しゅたい}で{共同実施|きょうどうじっし}）と <strong>2. ソフトウェア{設計|せっけい}</strong>（システム{開発部門|かいはつぶもん}が{実施|じっし}）の2{段階|だんかい}で{行|おこな}います。<br>システム{設計|せっけい}では、システム{要件|ようけん}を「ハードウェア{構成品目|こうせいひんもく}」「ソフトウェア{構成品目|こうせいひんもく}」「{手作業|てさぎょう}」に{分割|ぶんかつ}し、「<strong>システム{設計書|せっけいしょ}</strong>」と「<strong>システム{統合|とうごう}テスト{仕様書|しようしょ}</strong>」「{利用者|りようしゃ}マニュアルの{暫定版|ざんていばん}」を{作成|さくせい}します。",
        'Thiết kế gồm 2 bước: <strong>1. Thiết kế hệ thống</strong> (người dùng chủ thể phối hợp thực hiện) và <strong>2. Thiết kế phần mềm</strong> (bộ phận phát triển thực hiện).<br>Trong Thiết kế hệ thống, chia yêu cầu thành "Phần cứng", "Phần mềm", "Thao tác thủ công"; lập "<strong>Tài liệu thiết kế hệ thống</strong>", "<strong>Đặc tả test tích hợp hệ thống</strong>" và bản nháp "Hướng dẫn sử dụng".',
      )}
      ${makeTable(
        [
          ["{項目|こうもく}", "Hạng mục"],
          ["{説明|せつめい}", "Nội dung quyết định"],
        ],
        [
          [
            ["ハードウェア{構成|こうせい}", "Cấu hình phần cứng"],
            [
              "{信頼性|しんらいせい}や{性能要件|せいのうようけん}に{基|もと}づき、{冗長化|じょうちょうか}（{二重化|にじゅうか}）、フォールトトレラント{設計|せっけい}、{機能分散|きのうぶんさん}・{負荷分散|ふかぶんさん}・{危険分散|きけんぶんさん}などを{検討|けんとう}。",
              "Dựa trên yêu cầu tin cậy/hiệu năng, xem xét dự phòng (nhân đôi), thiết kế chịu lỗi (Fault-tolerant), phân tán chức năng/tải/rủi ro.",
            ],
          ],
          [
            ["ソフトウェア{構成|こうせい}", "Cấu hình phần mềm"],
            [
              "すべて{新規開発|しんきかいはつ}かパッケージ{利用|りよう}か、ミドルウェアの{選択|せんたく}など{開発方針|かいはつほうしん}を{決定|けってい}。",
              "Quyết định tự phát triển mới hay dùng phần mềm đóng gói, chọn middleware.",
            ],
          ],
          [
            ["システム{処理方式|しょりほうしき}", "Phương thức xử lý"],
            [
              "{集中処理|しゅうちゅうしょり}・{分散処理|ぶんさんしょり}の{選択|せんたく}、Webシステム、クライアントサーバシステムなどを{決定|けってい}。",
              "Chọn xử lý tập trung hay phân tán, Web, Client-Server...",
            ],
          ],
          [
            ["データベース{方式|ほうしき}", "Phương thức CSDL"],
            [
              "{関係|かんけい}データベースやNoSQLなど、データベースの{種類|しゅるい}を{検討|けんとう}・{決定|けってい}。",
              "Xem xét chọn loại CSDL như RDBMS hay NoSQL.",
            ],
          ],
        ],
      )}

      ${subsec("4-3-3 ソフトウェア{設計|せっけい}", "4-3-3 Thiết kế phần mềm")}
      ${bi(
        "ソフトウェア{設計|せっけい}は{開発者側|かいはつしゃがわ}の{視点|してん}から{実施|じっし}し（{利用者|りようしゃ}は{関与|かんよ}しない）、「<strong>ソフトウェア{設計書|せっけいしょ}</strong>」に{整理|せいり}します。<br>❶ <strong>ソフトウェア{要素|ようそ}（コンポーネント）の{設計|せっけい}</strong>：{処理|しょり}パターンや{処理|しょり}タイミングなどで{分割|ぶんかつ}し、よく{利用|りよう}する{要素|ようそ}は{部品化|ぶひんか}・{再利用|さいりよう}します。<br>❷ <strong>モジュールの{設計|せっけい}</strong>：ソフトウェア{要素|ようそ}を{構成|こうせい}する{最小単位|さいしょうたんい}「モジュール（ソフトウェアユニット）」に{分割|ぶんかつ}します。",
        'Thiết kế phần mềm thực hiện từ góc nhìn nhà phát triển (người dùng không tham gia trực tiếp), tổng hợp thành "<strong>Tài liệu thiết kế phần mềm</strong>".<br>❶ <strong>Thiết kế thành phần phần mềm (Component)</strong>: Chia theo mẫu xử lý, thời điểm xử lý; thành phần dùng nhiều được đóng gói để tái sử dụng.<br>❷ <strong>Thiết kế Module</strong>: Chia thành phần phần mềm thành đơn vị nhỏ nhất gọi là Module (Software Unit).',
      )}
      <div class="diagram-box">
        <div class="diagram-caption">ソフトウェアシステム → ソフトウェア要素 → モジュール の階層例 (p.312)</div>
        <div class="tree-box">
          <div class="tree-node accent">{主処理|しゅしょり}（ソフトウェアシステム / Hệ thống phần mềm）</div>
          <div class="flow-arrow-down">▼</div>
          <div class="tree-children">
            <div class="tree-node">ログイン{処理|しょり}<br><small>(Thành phần: Đăng nhập)</small></div>
            <div class="tree-node">ダウンロード{処理|しょり}<br><small>(Tải xuống)</small></div>
            <div class="tree-node">ログアウト{処理|しょり}<br><small>(Đăng xuất)</small></div>
          </div>
          <div class="flow-arrow-down">▼ {分割|ぶんかつ} (Chia nhỏ ログイン処理 thành Module)</div>
          <div class="tree-children">
            <div class="tree-node">ログイン{処理|しょり}の{組|く}み{立|た}て<br><small>(Module điều phối - 上位)</small></div>
            <div class="tree-node">{会員情報|かいいんじょうほう}とパスワード{入力|にゅうりょく}<br><small>(Nhập ID/Pass - 下位)</small></div>
            <div class="tree-node">{会員|かいいん}マスタの{検索|けんさく}<br><small>(Tìm master - 下位)</small></div>
            <div class="tree-node">{会員|かいいん}パスワードの{照合|しょうごう}<br><small>(Đối chiếu Pass - 下位)</small></div>
          </div>
        </div>
      </div>

      ${minor("(1) モジュールの{分割手法|ぶんかつしゅほう}", "(1) Các phương pháp phân chia Module")}
      ${makeTable(
        [
          ["{分類|ぶんるい}", "Phân loại"],
          ["{名称|めいしょう}", "Tên phương pháp"],
          ["{説明|せつめい}", "Giải thích"],
        ],
        [
          [
            ["データの{流|なが}れに{着目|ちゃくもく}", "Theo luồng dữ liệu"],
            ["STS{分割|ぶんかつ}", "Phân chia STS (Source-Transform-Sink)"],
            [
              "「{源泉|げんせん}(Source：{入力|にゅうりょく})」「{変換|へんかん}(Transform：{変換処理|へんかんしょり})」「{吸収|きゅうしゅう}(Sink：{出力|しゅつりょく})」の3つに{分割|ぶんかつ}。",
              "Chia thành 3 module: Nguồn (nhập), Biến đổi (xử lý) và Đích (xuất).",
            ],
          ],
          [
            ["データの{流|なが}れに{着目|ちゃくもく}", "Theo luồng dữ liệu"],
            ["TR{分割|ぶんかつ}", "Phân chia TR (Transaction)"],
            [
              "トランザクション（{処理要求|しょりようきゅう}）の{種類|しゅるい}ごとにモジュールを{分割|ぶんかつ}。",
              "Chia module theo từng loại giao dịch (Transaction).",
            ],
          ],
          [
            ["データの{流|なが}れに{着目|ちゃくもく}", "Theo luồng dữ liệu"],
            [
              "{共通機能分割|きょうつうきのうぶんかつ}",
              "Tách chức năng dùng chung",
            ],
            [
              "{共通|きょうつう}する{機能|きのう}を{取|と}り{出|だ}し、{共通|きょうつう}モジュール（サブルーチン）として{分割|ぶんかつ}。",
              "Tách phần xử lý chung thành module dùng chung (Subroutine) để gọi lại.",
            ],
          ],
          [
            [
              "データの{構造|こうぞう}に{着目|ちゃくもく}",
              "Theo cấu trúc dữ liệu",
            ],
            ["ジャクソン{法|ほう}", "Phương pháp Jackson"],
            [
              "{入力|にゅうりょく}と{出力|しゅつりょく}データの{構造|こうぞう}を{対比|たいひ}させ、{主|おも}に{出力|しゅつりょく}データの{構造|こうぞう}をもとに{分割|ぶんかつ}。",
              "Đối chiếu cấu trúc dữ liệu vào/ra, chủ yếu dựa trên cấu trúc đầu ra để chia module.",
            ],
          ],
          [
            [
              "データの{構造|こうぞう}に{着目|ちゃくもく}",
              "Theo cấu trúc dữ liệu",
            ],
            ["ワーニエ{法|ほう}", "Phương pháp Warnier"],
            [
              "{入力|にゅうりょく}データが「いつ、どこで、{何回|なんかい}」{使|つか}われるかをもとに{分割|ぶんかつ}。",
              'Chia module dựa trên việc dữ liệu đầu vào được dùng "khi nào, ở đâu, bao nhiêu lần".',
            ],
          ],
        ],
      )}

      ${minor("(2) モジュールの{分割基準|ぶんかつきじゅん}：モジュールの{強度|きょうど}・{結合度|けつごうど}", "(2) Tiêu chuẩn phân chia: Độ kết dính (Strength) & Độ phụ thuộc (Coupling)")}
      ${bi(
        "モジュールの{独立性|どくりつせい}を{高|たか}くすると{保守|ほしゅ}の{影響範囲|えいきょうはんい}を{少|すく}なくできます。<strong>{強度|きょうど}が{強|つよ}いほど{独立性|どくりつせい}が{高|たか}く（{良|よ}い）</strong>、<strong>{結合度|けつごうど}が{弱|よわ}いほど{独立性|どくりつせい}が{高|たか}く（{良|よ}い）</strong>です。",
        "Module có tính độc lập càng cao thì càng dễ bảo trì. <strong>Độ kết dính (Strength/Cohesion) càng MẠNH → độc lập càng CAO (tốt)</strong>; <strong>Độ liên kết/phụ thuộc (Coupling) càng YẾU → độc lập càng CAO (tốt)</strong>.",
      )}
      ${makeTable(
        [
          [
            "{モジュールの強度|もじゅーるのきょうど}（{上|うえ}ほど{強|つよ}く{独立性|どくりつせい}{高|たか}）",
            "Độ kết dính (Càng lên trên càng mạnh / độc lập cao)",
          ],
          ["{説明|せつめい}", "Mô tả"],
          ["{強度|きょうど}/{独立性|どくりつせい}", "Mức độ"],
        ],
        [
          [
            ["{機能的強度|きのうてききょうど}", "Kết dính chức năng"],
            [
              "モジュール{内|ない}に、ひとつの{機能|きのう}だけを{持|も}つ。",
              "Trong module chỉ thực hiện duy nhất 1 chức năng.",
            ],
            ["<span class='scale-high'>強・高 (Tốt nhất)</span>", "Mạnh / Cao"],
          ],
          [
            ["{情報的強度|じょうほうてききょうど}", "Kết dính thông tin"],
            [
              "{複数|ふくすう}の{機能|きのう}を{持|も}ち、{各機能|かくきのう}から{同|おな}じデータを{利用|りよう}する。",
              "Có nhiều chức năng nhưng cùng thao tác trên một dữ liệu/bảng chung.",
            ],
            ["<span class='scale-high'>強・高</span>", "Mạnh / Cao"],
          ],
          [
            [
              "{連絡的強度|れんらくてききょうど}",
              "Kết dính liên lạc (Tuần tự dữ liệu)",
            ],
            [
              "{順番|じゅんばん}に{データ|でーた}を{参照|さんしょう}や{受|う}け{渡|わた}しを{行|おこな}いながら{利用|りよう}する。",
              "Chức năng trước truyền kết quả sang chức năng sau theo trình tự.",
            ],
            ["<span class='scale-mid'>中</span>", "Trung bình"],
          ],
          [
            ["{手順的強度|てじゅんてききょうど}", "Kết dính thủ tục"],
            [
              "{複数|ふくすう}の{機能|きのう}を{決|き}められた{順番|じゅんばん}に{実行|じっこう}する。",
              "Thực thi nhiều chức năng theo một thứ tự cố định.",
            ],
            ["<span class='scale-mid'>中</span>", "Trung bình"],
          ],
          [
            ["{時間的強度|じかんてききょうど}", "Kết dính thời gian"],
            [
              "{複数|ふくすう}の{機能|きのう}を{同|おな}じタイミングで{連続|れんぞく}して{実行|じっこう}する（{初期化|しょきか}など）。",
              "Thực thi nhiều chức năng tại cùng một thời điểm (vd: khởi tạo).",
            ],
            ["<span class='scale-low'>弱・低</span>", "Yếu / Thấp"],
          ],
          [
            ["{論理的強度|ろんりてききょうど}", "Kết dính logic"],
            [
              "{呼|よ}び{出|だ}し{元|もと}のパラメータで{決定|けってい}した{条件|じょうけん}によって、ひとつの{機能|きのう}を{選択|せんたく}・{実行|じっこう}する。",
              "Dựa vào tham số truyền vào để chọn nhánh thực hiện 1 trong các chức năng.",
            ],
            ["<span class='scale-low'>弱・低</span>", "Yếu / Thấp"],
          ],
          [
            [
              "{暗号的強度|あんごうてききょうど}",
              "Kết dính ngẫu nhiên (Mật mã)",
            ],
            [
              "モジュール{内|ない}の{各機能|かくきのう}の{関連性|かんれんせい}がない。",
              "Gom các chức năng không liên quan gì nhau vào chung module.",
            ],
            [
              "<span class='scale-low'>最弱・低 (Kém nhất)</span>",
              "Yếu nhất / Thấp nhất",
            ],
          ],
        ],
      )}
      ${makeTable(
        [
          [
            "{モジュールの結合度|もじゅーるのけつごうど}（{上|うえ}ほど{弱|よわ}く{独立性|どくりつせい}{高|たか}）",
            "Độ phụ thuộc (Càng lên trên càng yếu / độc lập cao)",
          ],
          ["{説明|せつめい}", "Mô tả"],
          ["{結合度|けつごうど}/{独立性|どくりつせい}", "Mức độ"],
        ],
        [
          [
            ["データ{結合|けつごう}", "Liên kết dữ liệu (Data)"],
            [
              "データ{項目|こうもく}だけを{引数|ひきすう}として、モジュール{間|かん}で{受|う}け{渡|わた}す。",
              "Chỉ truyền từng mục dữ liệu cần thiết qua tham số.",
            ],
            [
              "<span class='scale-high'>弱・独立性 高 (Tốt nhất)</span>",
              "Yếu / Độc lập Cao",
            ],
          ],
          [
            ["スタンプ{結合|けつごう}", "Liên kết đóng dấu (Stamp)"],
            [
              "データ{構造|こうぞう}（テーブルデータなど）を{引数|ひきすう}として{受|う}け{渡|わた}す。",
              "Truyền cả cấu trúc dữ liệu (bảng/bản ghi) qua tham số.",
            ],
            ["<span class='scale-high'>弱・高</span>", "Yếu / Cao"],
          ],
          [
            ["{制御結合|せいぎょけつごう}", "Liên kết điều khiển (Control)"],
            [
              "{制御|せいぎょ}パラメータ（フラグ）を{引数|ひきすう}で{渡|わた}し、{処理|しょり}を{選択|せんたく}・{実行|じっこう}する。",
              "Truyền tham số điều khiển (cờ) để chọn nhánh xử lý bên trong module khác.",
            ],
            ["<span class='scale-mid'>中</span>", "Trung bình"],
          ],
          [
            ["{外部結合|がいぶけつごう}", "Liên kết ngoài (External)"],
            [
              "モジュール{同士|どうし}で{共通領域|きょうつうりょういき}に{定義|ていぎ}したデータを{参照|さんしょう}する。",
              "Cùng tham chiếu tới biến đơn khai báo ở vùng dùng chung bên ngoài.",
            ],
            ["<span class='scale-low'>強・低</span>", "Mạnh / Thấp"],
          ],
          [
            ["{共通結合|きょうつうけつごう}", "Liên kết chung (Common)"],
            [
              "モジュール{同士|どうし}で{共通領域|きょうつうりょういき}に{定義|ていぎ}したデータ{構造|こうぞう}を{参照|さんしょう}する。",
              "Cùng tham chiếu tới cấu trúc dữ liệu (global) ở vùng dùng chung.",
            ],
            ["<span class='scale-low'>強・低</span>", "Mạnh / Thấp"],
          ],
          [
            ["{内容結合|ないようけつごう}", "Liên kết nội dung (Content)"],
            [
              "モジュール{間|かん}でほかのモジュールの{内容|ないよう}を{直接参照|ちょくせつさんしょう}する。",
              "Truy cập/can thiệp trực tiếp vào mã hoặc biến nội bộ của module khác.",
            ],
            [
              "<span class='scale-low'>最強・独立性 低 (Kém nhất)</span>",
              "Mạnh nhất / Độc lập Thấp nhất",
            ],
          ],
        ],
      )}
      ${bi(
        "<strong>(3) モジュール{仕様書|しようしょ}の{作成|さくせい}</strong>：{流|なが}れ{図|ず}、{決定表|けっていひょう}、ジャクソン{法|ほう}、ワーニエ{法|ほう}、NSチャートなどで{仕様書|しようしょ}を{作成|さくせい}します。<br><strong>❸ UIの{詳細設計|しょうさいせっけい}</strong>（{操作性|そうさせい}・{応答性|おうとうせい}・{視認性|しにんせい}）、<strong>❹ データベースの{物理設計|ぶつりせっけい}</strong>（ストレージ{配置|はいち}）、<strong>❺ ソフトウェアユニットテストの{設計|せっけい}</strong>、<strong>❻ ソフトウェア{統合|とうごう}テストの{設計|せっけい}</strong>、<strong>❼ {評価|ひょうか}・レビュー</strong>を{行|おこな}います。",
        "Tiếp theo là: <strong>(3) Lập đặc tả Module</strong> (dùng lưu đồ, bảng quyết định, NS Chart...), <strong>❸ Thiết kế chi tiết UI</strong>, <strong>❹ Thiết kế vật lý CSDL</strong> (phân bổ trên HDD/SSD), <strong>❺ Thiết kế Unit Test</strong>, <strong>❻ Thiết kế Integration Test phần mềm</strong>, và <strong>❼ Đánh giá & Review</strong>.",
      )}

      ${subsec("4-3-4 ソフトウェア{設計|せっけい}に{用|もち}いられる{手法|しゅほう}", "4-3-4 Các phương pháp dùng trong thiết kế phần mềm")}
      ${topic("❶ プロセス{中心設計|ちゅうしんせっけい}・データ{中心設計|ちゅうしんせっけい}", "❶ Thiết kế hướng quy trình & Thiết kế hướng dữ liệu")}
      ${bi(
        "「<strong>プロセス{中心設計|ちゅうしんせっけい}</strong>」は{業務|ぎょうむ}プロセス（{処理|しょり}）に{着目|ちゃくもく}する{方法|ほうほう}で、{業務内容|ぎょうむないよう}が{変更|へんこう}されるとシステムを{大幅|おおはば}に{改修|かいしゅう}する{必要|ひつよう}があります。対して「<strong>データ{中心設計|ちゅうしんせっけい}</strong>」はデータ（{情報|じょうほう}）の{構造|こうぞう}に{着目|ちゃくもく}してデータベースを{作成|さくせい}（ひとつの{事実|じじつ}は1か{所|しょ}に{存在|そんざい}）するため、{業務内容|ぎょうむないよう}が{変|か}わっても{改修|かいしゅう}が{容易|ようい}です。",
        "<strong>Thiết kế hướng quy trình</strong> tập trung vào xử lý nghiệp vụ (nếu nghiệp vụ đổi thì phải sửa hệ thống lớn). Ngược lại, <strong>Thiết kế hướng dữ liệu</strong> tập trung vào cấu trúc dữ liệu ít thay đổi (mỗi dữ liệu chỉ nằm ở 1 nơi), nên rất dễ sửa đổi khi nghiệp vụ thay đổi.",
      )}

      ${topic("❷ {構造化設計|こうぞうかせっけい}", "❷ Thiết kế có cấu trúc (Structured Design)")}
      ${bi(
        "システムを{個々|ここ}の{処理|しょり}に{分割|ぶんかつ}し、{階層的|かいそうてき}な{構造|こうぞう}（システム→ソフトウェアシステム→ソフトウェア{要素|ようそ}→モジュール）にして{設計|せっけい}する{手法|しゅほう}です。{必要|ひつよう}な{機能|きのう}の{不足|ふそく}を{防|ふせ}ぎ、{部分|ぶぶん}の{役割|やくわり}がわかりやすく、{再利用|さいりよう}しやすくなります。<br><strong>(1) {機能|きのう}の{分割|ぶんかつ}と{構造化|こうぞうか}</strong>：1.{機能|きのう}の{洗|あら}い{出|だ}し → 2.データフローの{明確化|めいかくか} → 3.{機能|きのう}のグループ{化|か} → 4.{機能|きのう}の{構造化|こうぞうか} → 5.ソフトウェア{要素|ようそ}の{機能|きのう}の{決定|けってい} → 6.{機能仕様|きのうしよう}の{文書化|ぶんしょか}。<br><strong>(2) ソフトウェア{要素|ようそ}の{分割|ぶんかつ}と{構造化|こうぞうか}</strong>：1.{処理内容|しょりないよう}の{確認|かくにん} → 2.モジュールの{構造化|こうぞうか} → 3.モジュールの{機能|きのう}の{決定|けってい} → 4.{機能仕様|きのうしよう}の{文書化|ぶんしょか}。",
        "Chia hệ thống thành các xử lý nhỏ theo cấu trúc phân tầng (Hệ thống → Hệ thống PM → Thành phần PM → Module), giúp tránh thiếu chức năng, dễ hiểu và dễ tái sử dụng.",
      )}
      ${makeTable(
        [
          ["{名称|めいしょう}", "Tên biểu đồ / kỹ thuật"],
          ["{説明|せつめい}", "Mô tả (4-3-4 (3) 構造化設計の手法)"],
        ],
        [
          [
            ["{構造化|こうぞうか}チャート", "Structured Chart"],
            [
              "ソフトウェア{要素|ようそ}の{構造|こうぞう}を{階層構造|かいそうこうぞう}で{表現|ひょうげん}し、モジュールの{階層|かいそう}やインタフェースを{表|あらわ}す。",
              "Biểu diễn cấu trúc phân tầng của các module và giao diện truyền dữ liệu giữa chúng.",
            ],
          ],
          [
            ["NSチャート", "Biểu đồ Nassi-Shneiderman"],
            [
              "モジュールの{処理内容|しょりないよう}を{順次|じゅんじ}・{選択|せんたく}・{繰|く}り{返|かえ}しの3つの{基本構造|きほんこうぞう}だけで{構成|こうせい}する{図|ず}。",
              "Biểu diễn logic xử lý bên trong module chỉ bằng 3 cấu trúc cơ bản: Tuần tự, Lựa chọn, Lặp.",
            ],
          ],
          [
            ["HIPO（ハイポ）", "HIPO (Hierarchy plus Input Process Output)"],
            [
              "システム{階層構造|かいそうこうぞう}を{表|あらわ}す{図式目次|ずしきもくじ}と、{入力|にゅうりょく}・{処理|しょり}・{出力|しゅつりょく}の{詳細|しょうさい}を{記|しる}したIPOダイアグラムからなる。",
              "Gồm bảng mục lục phân cấp (VTOC) và các sơ đồ IPO mô tả chi tiết Đầu vào – Xử lý – Đầu ra.",
            ],
          ],
        ],
      )}

      ${topic("❸ オブジェクト{指向設計|しこうせっけい}", "❸ Thiết kế hướng đối tượng (Object-Oriented Design)")}
      ${bi(
        "「オブジェクト（{車|くるま}など）」という{単位|たんい}で{設計|せっけい}します。オブジェクトは「<strong>{属性|ぞくせい}</strong>（{固有|こゆう}に{持|も}つデータ：{走行速度|そうこうそくど}・{燃料|ねんりょう}）」と「<strong>メソッド</strong>（{処理|しょり}：{アクセルを踏む|あくせるをふむ}など）」を{持|も}ちます。<br><strong>(1) {情報隠|じょうほうかく}ぺいとカプセル{化|か}</strong>：ほかのオブジェクトから{直接|ちょくせつ}{属性|ぞくせい}を{変更|へんこう}・{参照|さんしょう}できないようにすること（<strong>{情報隠|じょうほうかく}ぺい</strong>）と、{属性|ぞくせい}とメソッドを{一体化|いったいか}すること（<strong>カプセル{化|か}</strong>）。メッセージ{送信|そうしん}によりメソッドを{介|かい}してやり{取|と}りします。<br><strong>(2) クラスとインスタンス</strong>：「クラス」はオブジェクトのひな{型|がた}（{設計図|せっけいず}）、クラスから{作成|さくせい}された{実体|じったい}のオブジェクトが「インスタンス」です。<br><strong>(3) {関連|かんれん}・{集約|しゅうやく}・{分解|ぶんかい}</strong>：{複数|ふくすう}の{部分|ぶぶん}クラス（エンジン・ボディ・タイヤ）をひとつの{全体|ぜんたい}クラス（{車|くるま}）にまとめるのが「{集約|しゅうやく}」、{逆|ぎゃく}が「{分解|ぶんかい}」です。<br><strong>(4) {継承|けいしょう}（インヘリタンス）・{汎化|はんか}・{特化|とっか}</strong>：{基準|きじゅん}となる「スーパークラス（{基底|きてい}クラス：{車|くるま}）」の{属性|ぞくせい}やメソッドを{利用|りよう}して{新|あたら}しい「サブクラス（{派生|はせい}クラス：バス・トラック）」を{作|つく}ること。サブクラスからスーパークラスを{作|つく}るのが「{汎化|はんか}」、{逆|ぎゃく}が「{特化|とっか}」です。<br><strong>(5) デザインパターン</strong>：{設計|せっけい}ノウハウを{生成|せいせい}・{構造|こうぞう}・{振|ふ}る{舞|ま}いの3{種類|しゅるい}に{分類|ぶんるい}し{再利用|さいりよう}できるようにしたもの。",
        "Thiết kế theo đơn vị <strong>Đối tượng (Object)</strong> gồm <strong>Thuộc tính (Attribute)</strong> và <strong>Phương thức (Method)</strong>.<br><strong>(1) Che giấu thông tin & Đóng gói (Encapsulation)</strong>: Không cho truy cập trực tiếp thuộc tính từ bên ngoài mà phải gửi thông điệp (Message) gọi Method.<br><strong>(2) Class & Instance</strong>: Class là khuôn mẫu/bản thiết kế; Instance là đối tượng cụ thể tạo từ Class.<br><strong>(3) Liên kết, Tụ hợp (Aggregation) & Phân rã</strong>: Gom các lớp bộ phận (động cơ, thân, lốp) thành lớp tổng thể (xe) là <em>Tụ hợp</em>; ngược lại là <em>Phân rã</em>.<br><strong>(4) Kế thừa (Inheritance), Khái quát hóa (汎化) & Chuyên biệt hóa (特化)</strong>: Lớp con (Subclass: Bus/Truck) kế thừa thuộc tính & phương thức từ lớp cha (Superclass: Xe).<br><strong>(5) Design Pattern</strong>: Mẫu thiết kế chia 3 nhóm (Khởi tạo, Cấu trúc, Hành vi).",
      )}

      ${minor("(6) UMLの{代表|だいひょう}的な{図式|ずしき}（p.321–323）", "(6) Các biểu đồ tiêu biểu của UML")}
      <div class="diagram-box">
        <div class="diagram-caption">UML：ユースケース図・クラス図・シーケンス図 の要点 / Điểm cốt lõi 3 sơ đồ UML chính</div>
        <svg viewBox="0 0 680 250" width="660" xmlns="http://www.w3.org/2000/svg" font-family="Be Vietnam Pro, Noto Sans JP, sans-serif" font-size="11.5">
          <defs>
            <marker id="uml-arr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 z" fill="#2563eb"/>
            </marker>
          </defs>
          <!-- 1. Use Case -->
          <rect x="8" y="8" width="205" height="234" fill="#fff" stroke="#cbd5e1" rx="8"/>
          <text x="110" y="28" text-anchor="middle" font-weight="700" fill="#dc2626">① ユースケース図 (Use Case)</text>
          <!-- stick actor -->
          <circle cx="38" cy="95" r="9" fill="none" stroke="#334155" stroke-width="2"/>
          <line x1="38" y1="104" x2="38" y2="128" stroke="#334155" stroke-width="2"/>
          <line x1="25" y1="114" x2="51" y2="114" stroke="#334155" stroke-width="2"/>
          <line x1="38" y1="128" x2="28" y2="146" stroke="#334155" stroke-width="2"/>
          <line x1="38" y1="128" x2="48" y2="146" stroke="#334155" stroke-width="2"/>
          <text x="38" y="162" text-anchor="middle" font-size="11">顧客(Actor)</text>
          <!-- system boundary -->
          <rect x="75" y="45" width="128" height="150" fill="#f8fafc" stroke="#334155" stroke-width="1.5"/>
          <text x="139" y="61" text-anchor="middle" font-weight="700" font-size="10.5">受注管理システム</text>
          <ellipse cx="139" cy="95" rx="50" ry="18" fill="#fff" stroke="#334155"/>
          <text x="139" y="99" text-anchor="middle" font-size="10.5">注文情報の登録</text>
          <ellipse cx="139" cy="145" rx="50" ry="18" fill="#fff" stroke="#334155"/>
          <text x="139" y="149" text-anchor="middle" font-size="10.5">注文情報の検索</text>
          <line x1="51" y1="110" x2="89" y2="95" stroke="#334155" stroke-width="1.4"/>
          <line x1="51" y1="120" x2="89" y2="145" stroke="#334155" stroke-width="1.4"/>
          <text x="110" y="218" text-anchor="middle" font-size="10.5" fill="#475569">アクター(人型)・ユースケース(楕円)</text>
          <text x="110" y="233" text-anchor="middle" font-size="10.5" fill="#475569">関連(直線)・システム境界(長方形)</text>

          <!-- 2. Class Diagram -->
          <rect x="225" y="8" width="225" height="234" fill="#fff" stroke="#cbd5e1" rx="8"/>
          <text x="337" y="28" text-anchor="middle" font-weight="700" fill="#dc2626">② クラス図 (Class Diagram)</text>
          <rect x="235" y="52" width="90" height="92" fill="#fff" stroke="#334155" stroke-width="1.5"/>
          <line x1="235" y1="74" x2="325" y2="74" stroke="#334155"/>
          <line x1="235" y1="120" x2="325" y2="120" stroke="#334155"/>
          <text x="280" y="67" text-anchor="middle" font-weight="700">顧客</text>
          <text x="241" y="90" font-size="10.5">- 顧客番号</text>
          <text x="241" y="106" font-size="10.5">- 顧客名</text>
          <text x="241" y="136" font-size="10.5">+ 登録する()</text>

          <rect x="355" y="52" width="88" height="92" fill="#fff" stroke="#334155" stroke-width="1.5"/>
          <line x1="355" y1="74" x2="443" y2="74" stroke="#334155"/>
          <line x1="355" y1="120" x2="443" y2="120" stroke="#334155"/>
          <text x="399" y="67" text-anchor="middle" font-weight="700">受注</text>
          <text x="361" y="90" font-size="10.5">- 受注番号</text>
          <text x="361" y="106" font-size="10.5">- 合計金額</text>
          <text x="361" y="136" font-size="10.5">+ 登録する()</text>
          <line x1="325" y1="98" x2="355" y2="98" stroke="#334155" stroke-width="1.5"/>
          <text x="331" y="91" font-size="10" font-weight="700">1</text>
          <text x="342" y="91" font-size="10" font-weight="700">0..*</text>
          <text x="337" y="168" text-anchor="middle" font-size="10.5" fill="#475569">+ : public(全公開) / - : private(非公開)</text>
          <text x="337" y="185" text-anchor="middle" font-size="10.5" fill="#475569">0..* : 0以上多 / ロール名(注文者)</text>
          <text x="337" y="203" text-anchor="middle" font-size="10.5" fill="#475569">集約: ◇付直線 / 継承: △付直線</text>

          <!-- 3. Sequence Diagram -->
          <rect x="462" y="8" width="210" height="234" fill="#fff" stroke="#cbd5e1" rx="8"/>
          <text x="567" y="28" text-anchor="middle" font-weight="700" fill="#dc2626">③ シーケンス図 (Sequence)</text>
          <rect x="478" y="45" width="76" height="26" fill="#eff6ff" stroke="#2563eb"/>
          <text x="516" y="62" text-anchor="middle" font-weight="700" font-size="10.5">:顧客</text>
          <rect x="578" y="45" width="80" height="26" fill="#eff6ff" stroke="#2563eb"/>
          <text x="618" y="62" text-anchor="middle" font-weight="700" font-size="10.5">:受注管理</text>
          <line x1="516" y1="71" x2="516" y2="185" stroke="#64748b" stroke-dasharray="4,3"/>
          <line x1="618" y1="71" x2="618" y2="185" stroke="#64748b" stroke-dasharray="4,3"/>
          <line x1="516" y1="102" x2="615" y2="102" stroke="#2563eb" stroke-width="1.6" marker-end="url(#uml-arr)"/>
          <text x="566" y="96" text-anchor="middle" font-size="10">注文情報の入力</text>
          <line x1="618" y1="145" x2="519" y2="145" stroke="#64748b" stroke-dasharray="3,2" stroke-width="1.6" marker-end="url(#uml-arr)"/>
          <text x="566" y="139" text-anchor="middle" font-size="10">完了通知</text>
          <text x="567" y="215" text-anchor="middle" font-size="10.5" fill="#475569">時間の経過に沿ってオブジェクト間の</text>
          <text x="567" y="230" text-anchor="middle" font-size="10.5" fill="#475569">メッセージのやり取りを表現</text>
        </svg>
      </div>

      ${subsec("4-3-5 レビュー ＆ 4-3-6 ソフトウェアの{品質|ひんしつ}", "4-3-5 Review & 4-3-6 Chất lượng phần mềm")}
      ${bi(
        "「<strong>レビュー</strong>」は{各段階|かくだんかい}の{成果物|せいかぶつ}に{間違|まちが}いがないかチェックし、{手戻|てもど}りを{防|ふせ}ぐ{活動|かつどう}です。{方式決定|ほうしきけってい}→{基準決定|きじゅんけってい}→{参加者選出|さんかしゃせんしゅつ}→{実施|じっし}→{結果反映|けっかはんえい}の{手順|てじゅん}で{行|おこな}います。",
        "<strong>Review</strong> kiểm tra sản phẩm từng giai đoạn để phát hiện sớm lỗi, tránh làm lại. Quy trình: Chọn phương thức → Định tiêu chí → Chọn người tham gia → Thực hiện → Phản ánh kết quả vào tài liệu.",
      )}
      ${makeTable(
        [
          ["{レビュー方式|れびゅーほうしき}", "Phương thức Review"],
          ["{説明|せつめい}", "Mô tả"],
        ],
        [
          [
            ["デザインレビュー", "Design Review"],
            [
              "{設計工程|せっけいこうてい}で{行|おこな}うチェック。{不備|ふび}や{誤|あやま}りを{早期発見|そうきはっけん}し{手戻|てもど}りを{削減|さくげん}。",
              "Kiểm tra ở giai đoạn thiết kế để sớm phát hiện thiếu sót, giảm việc làm lại.",
            ],
          ],
          [
            ["ウォークスルー", "Walkthrough"],
            [
              "ソフトウェアの{作成者|さくせいしゃ}と{複数|ふくすう}の{開発|かいはつ}メンバーが{討議|とうぎ}を{行|おこな}い{欠陥|けっかん}をチェック。",
              "Tác giả và các thành viên phát triển cùng thảo luận tìm khiếm khuyết.",
            ],
          ],
          [
            ["インスペクション", "Inspection"],
            [
              "{第三者|だいさんしゃ}が{検証|けんしょう}して{誤|あやま}りや{問題点|もんだいてん}を{摘出|てきしゅつ}。{主催|しゅさい}する{専門家|せんもんか}を「<strong>モデレータ</strong>」という。",
              "Bên thứ ba kiểm chứng theo quy trình chặt chẽ; chuyên gia điều phối gọi là <strong>Moderator</strong>.",
            ],
          ],
          [
            ["コードレビュー", "Code Review"],
            [
              "ソフトウェアコードがコーディング{標準|ひょうじゅん}を{守|まも}っているか、{効率的|こうりつてき}かなどをチェック。",
              "Kiểm tra mã nguồn có tuân thủ chuẩn coding và viết hiệu quả hay không.",
            ],
          ],
        ],
      )}

      ${bi(
        "ソフトウェア{品質|ひんしつ}の{標準規格|ひょうじゅんきかく}「<strong>JIS X 25010（ISO/IEC 25010）</strong>」では、<strong>❶ {製品品質|せいひんひんしつ}モデル（8{特性|とくせい}）</strong>と <strong>❷ {利用時|りようじ}の{品質|ひんしつ}モデル（5{特性|とくせい}）</strong>を{定|さだ}めています。",
        "Tiêu chuẩn chất lượng phần mềm <strong>JIS X 25010 (ISO/IEC 25010)</strong> quy định 2 mô hình: <strong>❶ Mô hình chất lượng sản phẩm (8 đặc tính)</strong> và <strong>❷ Mô hình chất lượng khi sử dụng (5 đặc tính)</strong>.",
      )}
      ${makeTable(
        [
          [
            "❶ {製品品質|せいひんひんしつ}モデル（8{特性|とくせい}）",
            "8 Đặc tính sản phẩm",
          ],
          ["{説明|せつめい}", "Ý nghĩa"],
          [
            "❷ {利用時|りようじ}の{品質|ひんしつ}モデル（5{特性|とくせい}）",
            "5 Đặc tính khi sử dụng",
          ],
        ],
        [
          [
            ["{機能適合性|きのうてきごうせい}", "Tính phù hợp chức năng"],
            [
              "{必要|ひつよう}な{機能|きのう}が{適切|てきせつ}に{盛|も}り{込|こ}まれているか。",
              "Có đủ chức năng cần thiết không.",
            ],
            [
              "<strong>{有効性|ゆうこうせい}</strong>：{業務目標|ぎょうむもくひょう}が{達成|たっせい}されたか。<br><small>(Hiệu quả: có đạt mục tiêu nghiệp vụ không)</small>",
            ],
          ],
          [
            ["{性能効率性|せいのうこうりつせい}", "Hiệu năng"],
            [
              "{応答時間|おうとうじかん}や{少|すく}ない{資源|しげん}で{動作|どうさ}するか。",
              "Thời gian phản hồi, tài nguyên sử dụng.",
            ],
            [
              "<strong>{効率性|こうりつせい}</strong>：{時間|じかん}・{人材|じんざい}・コストが{合理的|ごうりてき}か。<br><small>(Hiệu suất: sử dụng thời gian/nhân lực/chi phí hợp lý)</small>",
            ],
          ],
          [
            ["{互換性|ごかんせい}", "Tính tương thích"],
            [
              "ほかのプラットフォームやデバイスで{動作|どうさ}するか。",
              "Hoạt động đúng trên nền tảng/thiết bị khác.",
            ],
            [
              "<strong>{満足性|まんぞくせい}</strong>：ソフトウェアに{満足|まんぞく}しているか。<br><small>(Sự hài lòng của người dùng)</small>",
            ],
          ],
          [
            ["{使用性|しようせい}", "Tính khả dụng (Usability)"],
            [
              "{使|つか}いやすいか（{操作性|そうさせい}がよいか）。",
              "Có dễ sử dụng/thao tác không.",
            ],
            [
              "<strong>リスク{回避性|かいひせい}</strong>：{想定|そうてい}されるリスクを{回避|かいひ}できたか。<br><small>(Tránh rủi ro dự kiến)</small>",
            ],
          ],
          [
            ["{信頼性|しんらいせい}", "Độ tin cậy"],
            [
              "{継続|けいぞく}して{正|ただ}しく{動作|どうさ}するか。",
              "Có hoạt động đúng liên tục không.",
            ],
            [
              "<strong>{利用状況網羅性|りようじょうきょうもうらせい}</strong>：{様々|さまざま}な{利用状況|りようじょうきょう}が{想定|そうてい}されているか。<br><small>(Bao phủ mọi ngữ cảnh sử dụng)</small>",
            ],
          ],
          [
            ["セキュリティ", "Bảo mật (Security)"],
            [
              "セキュリティ{上|じょう}のリスクに{対応|たいおう}しているか。",
              "Có ứng phó rủi ro bảo mật không.",
            ],
            ["—"],
          ],
          [
            ["{保守性|ほしゅせい}", "Tính bảo trì"],
            [
              "{修正|しゅうせい}がしやすいか（{影響範囲|えいきょうはんい}が{少|すく}ないか）。",
              "Có dễ sửa chữa, ít ảnh hưởng xung quanh không.",
            ],
            ["—"],
          ],
          [
            ["{移植性|いしょくせい}", "Tính khả chuyển"],
            [
              "{簡単|かんたん}に{別環境|べつかんきょう}へ{移|うつ}せるか。",
              "Có dễ chuyển sang môi trường khác không.",
            ],
            ["—"],
          ],
        ],
      )}
    `,
          sideHtml: () => `
      ${refBox("冗長化・フォールトトレラント・危険分散", "Dự phòng, Chịu lỗi, Phân tán rủi ro", "{冗長化|じょうちょうか}＝{故障|こしょう}に{備|そな}え{設備|せつび}を{二重化|にじゅうか}。フォールトトレラント＝{一部|いちぶ}が{故障|こしょう}しても{機能|きのう}を{継続|けいぞく}させる{設計|せっけい}。{危険分散|きけんぶんさん}＝複数サーバにデータ{分散|ぶんさん}。", "Dự phòng: nhân đôi thiết bị. Fault-tolerant: hệ thống vẫn chạy tiếp dù có phần hỏng. Phân tán rủi ro: chia dữ liệu ra nhiều server/ổ cứng.")}
      ${refBox("分割量・部品化のコスト", "Kích thước chia & Chi phí đóng gói", "{分割量|ぶんかつりょう}＝ステップ{数|すう}（{行数|ぎょうすう}）に{制限|せいげん}を{設|もう}け、{超|こ}えたら{再分割|さいぶんかつ}。{再利用度|さいりようど}の{高|たか}いソフトウェア{要素|ようそ}を{部品化|ぶひんか}（コンポーネントウェア）すると{開発|かいはつ}コストが{減|へ}る。", "Giới hạn số dòng lệnh mỗi module; tái sử dụng linh kiện phần mềm (Componentware) giúp giảm chi phí phát triển.")}
      ${refBox("メンバ変数・ローカル変数", "Biến thành viên & Biến cục bộ", "オブジェクトの{属性|ぞくせい}＝メンバ{変数|へんすう}（クラス{内|ない}どのメソッドからも{利用可|りようか}）。ローカル{変数|へんすう}はメソッド{内|ない}でのみ{有効|ゆうこう}。", "Biến thành viên (thuộc tính) dùng được trong mọi method của class; biến cục bộ chỉ dùng trong 1 method.")}
      ${refBox("オーバーロード・オーバーライド・多相性", "Overload, Override & Đa hình", "<strong>オーバーロード</strong>：{同|おな}じクラス{内|ない}で{同名|どうめい}メソッドだが{引数|ひきすう}の{数|かず}や{型|かた}が{異|こと}なる。<br><strong>オーバーライド</strong>：サブクラスでスーパークラスのメソッドを{再定義|さいていぎ}。<br><strong>{多相性|たそうせい}（ポリモーフィズム）</strong>：{同|おな}じメッセージで{複数|ふくすう}オブジェクトが{異|こと}なる{動作|どうさ}をすること。", "Overload: cùng tên khác tham số trong 1 class. Override: viết lại method của lớp cha ở lớp con. Đa hình (Polymorphism): cùng 1 lời gọi nhưng các đối tượng phản ứng khác nhau.")}
      ${refBox("MVCモデル（アーキテクチャパターン）", "Mô hình MVC", "<strong>Model</strong>（データ・{処理|しょり}）、<strong>View</strong>（{画面表示|がめんひょうじ}・{入出力|にゅうしゅつりょく}）、<strong>Controller</strong>（{入力解釈|にゅうりょくかいしゃく}とM/Vの{調整|ちょうせい}）の3{要素|ようそ}に{分割|ぶんかつ}。", "Tách thành 3 thành phần: Model (dữ liệu & xử lý), View (hiển thị), Controller (điều phối nhập liệu giữa M và V).")}
      ${refBox("その{他|た}のUML{図|ず}", "Các sơ đồ UML khác", "<strong>オブジェクト{図|ず}</strong>（ある{時点|じてん}のインスタンス{関係|かんけい}）、<strong>コミュニケーション{図|ず}</strong>（オブジェクト{間|かん}のメッセージに{焦点|しょうてん}）、<strong>アクティビティ{図|ず}</strong>（{業務|ぎょうむ}プロセスの{実行順序|じっこうじゅんじょ}や{条件分岐|じょうけんぶんき}）。", "Object Diagram, Communication Diagram, Activity Diagram (luồng quy trình có phân nhánh điều kiện).")}
    `,
          quizzes: [
            {
              type: "mcq",
              qJp: "モジュールの{独立性|どくりつせい}が{最|もっと}も{高|たか}い「{強度|きょうど}」と「{結合度|けつごうど}」の{組|く}み{合|あ}わせはどれですか？",
              qVi: 'Cặp "Độ kết dính (Strength)" và "Độ liên kết (Coupling)" nào giúp module có tính độc lập CAO NHẤT?',
              opts: [
                [
                  "{暗号的強度|あんごうてききょうど} ＋ {内容結合|ないようけつごう}",
                  "Kết dính ngẫu nhiên + Liên kết nội dung",
                ],
                [
                  "{機能的強度|きのうてききょうど} ＋ データ{結合|けつごう}",
                  "Kết dính chức năng + Liên kết dữ liệu",
                ],
                [
                  "{論理的強度|ろんりてききょうど} ＋ {制御結合|せいぎょけつごう}",
                  "Kết dính logic + Liên kết điều khiển",
                ],
                [
                  "{手順的強度|てじゅんてききょうど} ＋ {共通結合|きょうつうけつごう}",
                  "Kết dính thủ tục + Liên kết chung",
                ],
              ],
              ans: 1,
              expJp:
                "{強度|きょうど}は「{機能的強度|きのうてききょうど}」が{最強|さいきょう}、{結合度|けつごうど}は「データ{結合|けつごう}」が{最弱|さいじゃく}で、この{組|く}み{合|あ}わせが{最|もっと}も{独立性|どくりつせい}が{高|たか}くなります。",
              expVi:
                "Kết dính mạnh nhất là Kết dính chức năng (機能的強度) và liên kết yếu nhất là Liên kết dữ liệu (データ結合) → cho tính độc lập cao nhất.",
            },
            {
              type: "mcq",
              qJp: "モジュールの{処理内容|しょりないよう}を「{順次|じゅんじ}・{選択|せんたく}・{繰|く}り{返|かえ}し」の3つの{基本構造|きほんこうぞう}だけで{表現|ひょうげん}する{図|ず}はどれですか？",
              qVi: "Biểu đồ nào chỉ dùng 3 cấu trúc cơ bản (Tuần tự, Lựa chọn, Lặp) để biểu diễn xử lý của module?",
              opts: [
                ["HIPO", "HIPO"],
                ["NSチャート", "Biểu đồ NS (Nassi-Shneiderman)"],
                ["ユースケース{図|ず}", "Biểu đồ Use Case"],
                ["E-R{図|ず}", "Biểu đồ E-R"],
              ],
              ans: 1,
              expJp:
                "NS（Nassi-Shneiderman）チャートは{順次|じゅんじ}・{選択|せんたく}・{繰|く}り{返|かえ}しの3{構造|こうぞう}だけで{記述|きじゅつ}します。",
              expVi:
                "Biểu đồ NS (NS Chart) biểu diễn thuật toán bằng đúng 3 khối cơ bản: tuần tự, rẽ nhánh và lặp.",
            },
            {
              type: "mcq",
              qJp: "第三者が{検証|けんしょう}を{行|おこな}い、「モデレータ」が{主催|しゅさい}するレビュー{方式|ほうしき}はどれですか？",
              qVi: 'Phương thức review do bên thứ ba kiểm chứng và được chuyên gia gọi là "Moderator" chủ trì là gì?',
              opts: [
                ["ウォークスルー", "Walkthrough"],
                ["インスペクション", "Inspection"],
                ["デザインレビュー", "Design Review"],
                ["ペアプログラミング", "Pair Programming"],
              ],
              ans: 1,
              expJp:
                "インスペクションは{第三者|だいさんしゃ}が{公式|こうしき}に{検証|けんしょう}するレビューで、{進行役|しんこうやく}をモデレータと{呼|よ}びます。",
              expVi:
                "Inspection là hình thức review chính thức bởi bên thứ ba, người điều phối là Moderator.",
            },
            {
              type: "mcq",
              qJp: "JIS X 25010の「{利用時|りようじ}の{品質|ひんしつ}モデル」に{含|ふく}まれる{特性|とくせい}はどれですか？",
              qVi: 'Đặc tính nào thuộc "Mô hình chất lượng khi sử dụng (利用時の品質モデル)" của JIS X 25010?',
              opts: [
                ["{移植性|いしょくせい}", "Tính khả chuyển"],
                ["{互換性|ごかんせい}", "Tính tương thích"],
                [
                  "リスク{回避性|かいひせい}",
                  "Tính tránh rủi ro (Freedom from risk)",
                ],
                ["{保守性|ほしゅせい}", "Tính bảo trì"],
              ],
              ans: 2,
              expJp:
                "{利用時|りようじ}の{品質|ひんしつ}モデルは「{有効性|ゆうこうせい}・{効率性|こうりつせい}・{満足性|まんぞくせい}・リスク{回避性|かいひせい}・{利用状況網羅性|りようじょうきょうもうらせい}」の5つです。",
              expVi:
                "5 đặc tính khi sử dụng gồm: Hiệu quả, Hiệu suất, Hài lòng, Tránh rủi ro, Bao phủ ngữ cảnh sử dụng. Các đáp án kia thuộc Mô hình chất lượng sản phẩm.",
            },
          ],
        },

        // -------------------- 4-4 --------------------
        {
          id: "sec-4-4",
          code: "4-4",
          page: "p.325–326",
          titleJp: "{実装|じっそう}・{構築|こうちく}",
          titleVi: "Cài đặt (Lập trình) & Xây dựng",
          mainHtml: () => `
      ${subsec("4-4-1 ソフトウェア{構築|こうちく}", "4-4-1 Xây dựng phần mềm")}
      ${bi(
        "ソフトウェア{設計書|せっけいしょ}をもとに、プログラム{言語|げんご}の{仕様|しよう}や「プログラミング{作法|さほう}」「コーディング{標準|ひょうじゅん}」に{従|したが}ってソフトウェアコードを{作成|さくせい}すること（プログラミング／コーディング）です。{作成後|さくせいご}は{共同|きょうどう}で「<strong>コードレビュー</strong>」、{必要|ひつよう}に{応|おう}じて「<strong>デバッグ</strong>」を{行|おこな}います。",
        "Viết mã nguồn (Programming/Coding) dựa trên tài liệu thiết kế, tuân thủ quy tắc lập trình và chuẩn coding; sau đó tiến hành <strong>Code Review</strong> và <strong>Debug</strong>.",
      )}
      ${topic("❶ コーディング{支援|しえん}", "❶ Công cụ hỗ trợ Coding")}
      ${bi(
        "<strong>(1) コード{補完|ほかん}</strong>：{入力中|にゅうりょくちゅう}のコードから{予測|よそく}して{選択肢|せんたくし}を{表示|ひょうじ}する{機能|きのう}。<br><strong>(2) コードオーディター</strong>：{規約違反|きやくいはん}がないかをチェックするツール。<br><strong>(3) シンタックスハイライト</strong>：コードの{部分|ぶぶん}を{分類|ぶんるい}ごとに{異|こと}なる{色|いろ}やフォントで{表示|ひょうじ}し{構文|こうぶん}エラーに{気|き}づきやすくする{機能|きのう}。",
        "<strong>(1) Code Completion (Tự động hoàn thành)</strong>: Gợi ý từ khóa/biến khi đang gõ.<br><strong>(2) Code Auditor</strong>: Công cụ kiểm tra vi phạm quy ước coding.<br><strong>(3) Syntax Highlight</strong>: Tô màu từ khóa/cú pháp để dễ phân biệt và phát hiện lỗi.",
      )}
      ${topic("❷ コードレビュー", "❷ Code Review")}
      ${bi(
        "ソースレビューともいい、コーディング{標準|ひょうじゅん}や{効率|こうりつ}・{保守性|ほしゅせい}、{設計書|せっけいしょ}どおりかをテスト{工程|こうてい}の{前|まえ}に{確認|かくにん}し、バグをなくします。",
        "Còn gọi là Source Review; thực hiện trước giai đoạn Test để kiểm tra chuẩn coding, độ hiệu quả, bảo trì và đối chiếu thiết kế nhằm loại bỏ bug.",
      )}
      ${topic("❸ デバッグ", "❸ Gỡ lỗi (Debug)")}
      ${bi(
        "「デバッグ」とは、ソフトウェアコードのバグ（{誤|あやま}りや{欠陥|けっかん}）を{探|さが}して{原因|げんいん}を{調査|ちょうさ}し、{修正|しゅうせい}することです。",
        "Tìm kiếm, điều tra nguyên nhân và sửa lỗi (bug) trong mã nguồn phần mềm.",
      )}
      ${makeTable(
        [
          ["{名称|めいしょう}", "Phương pháp"],
          ["{説明|せつめい}", "Mô tả"],
        ],
        [
          [
            ["{机上|きじょう}デバッグ", "Debug trên giấy (Desk Check)"],
            [
              "{印刷|いんさつ}したソフトウェアコードを{目|め}で{追|お}ってバグを{探|さが}す。{単純|たんじゅん}なバグは{発見|はっけん}しやすいが、{見落|みお}とすことも{多|おお}い。",
              "Đọc mã nguồn bằng mắt để dò lỗi; dễ tìm lỗi đơn giản nhưng dễ bỏ sót.",
            ],
          ],
          [
            [
              "デバッガを{使用|しよう}したデバッグ",
              "Debug bằng công cụ Debugger",
            ],
            [
              "デバッグ{支援|しえん}ソフト（デバッガ）を{使|つか}って、{一般的|いっぱんてき}に{漏|も}れなくバグを{探|さが}し{修正|しゅうせい}できる。",
              "Dùng phần mềm Debugger giúp tìm và sửa lỗi ít bỏ sót hơn.",
            ],
          ],
        ],
      )}
      ${bi(
        "<strong>(1) トレーサー</strong>：1{行|ぎょう}ずつ{実行|じっこう}し、{停止位置|ていしいち}（<strong>ブレークポイント</strong>）を{設定|せってい}して{処理順序|しょりじゅんじょ}やメモリ{内容|ないよう}を{確認|かくにん}。<br><strong>(2) ダンプ</strong>：メモリ{内容|ないよう}をファイル{出力|しゅつりょく}して{確認|かくにん}（{異常終了時|いじょうしゅうりょうじ}の「<strong>メモリダンプ</strong>」と{特定命令実行時|とくていめいれいじっこうじ}の「<strong>スナップショットダンプ</strong>」）。<br><strong>(3) アサーション</strong>：{変数|へんすう}の{値|あたい}や{動作|どうさ}を{確認|かくにん}するための{命令文|めいれいぶん}を{コード内|ない}に{埋|う}め{込|こ}んでチェックする{方法|ほうほう}（{実行|じっこう}には{影響|えいきょう}しない）。",
        "<strong>(1) Tracer</strong>: Chạy từng dòng (step-by-step) kết hợp <strong>Breakpoint</strong> để xem thứ tự chạy và bộ nhớ.<br><strong>(2) Dump</strong>: Xuất nội dung bộ nhớ ra file (<strong>Memory Dump</strong> khi lỗi dừng đột ngột; <strong>Snapshot Dump</strong> tại lệnh chỉ định).<br><strong>(3) Assertion</strong>: Chèn câu lệnh kiểm tra điều kiện/giá trị biến vào code mà không ảnh hưởng luồng chạy.",
      )}
    `,
          sideHtml: () => `
      ${refBox("コードインスペクション / ピアコードレビュー", "Code Inspection / Peer Code Review", "コードインスペクション＝{第三者|だいさんしゃ}が{検証|けんしょう}。ピアコードレビュー＝{開発|かいはつ}チームのメンバー{同士|どうし}で{相互|そうご}に{検証|けんしょう}。", "Code Inspection: bên thứ ba kiểm tra. Peer Code Review: các thành viên trong nhóm phát triển kiểm tra chéo cho nhau.")}
      ${refBox("メトリクス計測", "Đo lường Metrics", "{要求|ようきゅう}されたソフトウェアの{品質特性|ひんしつとくせい}を{備|そな}えている{度合|どあ}いを{数値化|すうちか}すること。", "Số hóa mức độ đáp ứng các đặc tính chất lượng của phần mềm.")}
      ${refBox("静的解析 ＆ 動的解析", "Phân tích tĩnh & Phân tích động", "<strong>{静的解析|せいてきかいせき}（{静的|せいてき}テスト）</strong>：コードを{実行|じっこう}せずに{規約違反|きやくいはん}や{構造|こうぞう}を{解析|かいせき}。<br><strong>{動的解析|どうてきかいせき}（{動的|どうてき}テスト）</strong>：実際にコードを{実行|じっこう}して{解析|かいせき}。", "Phân tích tĩnh (Static): kiểm tra không cần chạy code. Phân tích động (Dynamic): chạy code thực tế để kiểm tra.")}
    `,
          quizzes: [
            {
              type: "mcq",
              qJp: "ソフトウェアコードの{実行|じっこう}を{途中|とちゅう}で{停止|ていし}させてメモリの{内容|ないよう}を{確認|かくにん}するために{設定|せってい}する{停止位置|ていしいち}を{何|なん}といいますか？",
              qVi: "Vị trí dừng được đặt để tạm ngưng chương trình và kiểm tra nội dung bộ nhớ khi chạy Tracer gọi là gì?",
              opts: [
                ["スナップショットダンプ", "Snapshot Dump"],
                ["ブレークポイント", "Breakpoint"],
                ["コードオーディター", "Code Auditor"],
                ["アサーション", "Assertion"],
              ],
              ans: 1,
              expJp:
                "トレーサーでは{停止位置|ていしいち}を「ブレークポイント」として{設定|せってい}し、そこまで{実行|じっこう}してメモリ{内容|ないよう}などを{確認|かくにん}します。",
              expVi: "Điểm dừng đặt trong Tracer gọi là Breakpoint.",
            },
            {
              type: "mcq",
              qJp: "ソフトウェアコードを「{実行|じっこう}せずに」、{作法|さほう}やコーディング{標準|ひょうじゅん}に{従|したが}っているかを{解析|かいせき}することを{何|なん}といいますか？",
              qVi: 'Việc phân tích xem mã nguồn có tuân thủ chuẩn coding hay không "mà KHÔNG cần chạy chương trình" gọi là gì?',
              opts: [
                ["{動的解析|どうてきかいせき}", "Phân tích động"],
                ["{静的解析|せいてきかいせき}", "Phân tích tĩnh"],
                ["メモリダンプ", "Memory Dump"],
                ["ドライバテスト", "Driver Test"],
              ],
              ans: 1,
              expJp:
                "コードを{実行|じっこう}せずに{解析|かいせき}するのが「{静的解析|せいてきかいせき}（{静的|せいてき}テスト）」、{実行|じっこう}するのが「{動的解析|どうてきかいせき}」です。",
              expVi:
                "Không cần chạy code là Phân tích tĩnh (静的解析); phải chạy code là Phân tích động (動的解析).",
            },
          ],
        },

        // -------------------- 4-5 --------------------
        {
          id: "sec-4-5",
          code: "4-5",
          page: "p.327–334",
          titleJp: "テスト",
          titleVi: "Kiểm thử (Testing)",
          mainHtml: () => `
      ${subsec("4-5-1 テストの{流|なが}れ（V字モデル）", "4-5-1 Quy trình kiểm thử (Mô hình chữ V)")}
      ${bi(
        "各テストは{要件定義|ようけんていぎ}・{設計|せっけい}・{実装|じっそう}の{工程|こうてい}と{対応|たいおう}しています。また、1.テスト{計画|けいかく}の{作成|さくせい} → 2.テストケースの{設計|せっけい} → 3.テストの{準備|じゅんび} → 4.テストの{実施|じっし} → 5.テスト{結果|けっか}の{評価|ひょうか} → 6.{障害|しょうがい}や{欠陥|けっかん}の{修正|しゅうせい} の{手順|てじゅん}で{行|おこな}います。",
        "Mỗi cấp độ kiểm thử tương ứng trực tiếp với từng giai đoạn Định nghĩa yêu cầu – Thiết kế – Cài đặt theo 6 bước từ Lập kế hoạch → Thiết kế Test Case → Chuẩn bị → Thực hiện → Đánh giá → Sửa lỗi.",
      )}
      <div class="diagram-box">
        <div class="diagram-caption">開発工程とテスト工程の対応関係 / Mối tương ứng giữa Công đoạn phát triển và Kiểm thử (p.327)</div>
        <svg viewBox="0 0 660 270" width="640" xmlns="http://www.w3.org/2000/svg" font-family="Be Vietnam Pro, Noto Sans JP, sans-serif" font-size="11.5">
          <defs>
            <marker id="v-arr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
              <path d="M0,0 L7,3.5 L0,7 z" fill="#dc2626"/>
            </marker>
          </defs>
          <!-- Left boxes -->
          <rect x="20" y="15" width="215" height="32" rx="6" fill="#fff1f2" stroke="#dc2626" stroke-width="1.5"/>
          <text x="127" y="35" text-anchor="middle" font-weight="700">システム要件定義 (YC Hệ thống)</text>
          <rect x="45" y="57" width="215" height="32" rx="6" fill="#fff1f2" stroke="#dc2626" stroke-width="1.5"/>
          <text x="152" y="77" text-anchor="middle" font-weight="700">ソフトウェア要件定義 (YC PM)</text>
          <rect x="70" y="99" width="215" height="32" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>
          <text x="177" y="119" text-anchor="middle" font-weight="700">システム設計 (TK Hệ thống)</text>
          <rect x="95" y="141" width="215" height="32" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>
          <text x="202" y="161" text-anchor="middle" font-weight="700">ソフトウェア設計 (要素 / Thành phần)</text>
          <rect x="120" y="183" width="215" height="32" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>
          <text x="227" y="203" text-anchor="middle" font-weight="700">ソフトウェア設計 (モジュール)</text>
          <rect x="145" y="225" width="190" height="32" rx="6" fill="#f1f5f9" stroke="#475569" stroke-width="1.5"/>
          <text x="240" y="245" text-anchor="middle" font-weight="700">ソフトウェア構築 (Lập trình)</text>

          <!-- Right boxes -->
          <rect x="425" y="15" width="215" height="32" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
          <text x="532" y="35" text-anchor="middle" font-weight="700">システム検証テスト (4-5-6)</text>
          <rect x="400" y="57" width="215" height="32" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
          <text x="507" y="77" text-anchor="middle" font-weight="700">システム統合テスト (4-5-5)</text>
          <rect x="375" y="99" width="215" height="32" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
          <text x="482" y="119" text-anchor="middle" font-weight="700">ソフトウェア検証テスト (4-5-4)</text>
          <rect x="350" y="141" width="215" height="32" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
          <text x="457" y="161" text-anchor="middle" font-weight="700">ソフトウェア統合テスト (4-5-3)</text>
          <rect x="335" y="183" width="215" height="32" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
          <text x="442" y="203" text-anchor="middle" font-weight="700">ソフトウェアユニットテスト (4-5-2)</text>
          <rect x="360" y="225" width="190" height="32" rx="6" fill="#f1f5f9" stroke="#475569" stroke-width="1.5"/>
          <text x="455" y="245" text-anchor="middle" font-weight="700">コードレビュー・デバッグ</text>

          <!-- Correspondence arrows -->
          <line x1="235" y1="31" x2="423" y2="31" stroke="#dc2626" stroke-dasharray="4,2" marker-end="url(#v-arr)"/>
          <line x1="260" y1="73" x2="398" y2="73" stroke="#dc2626" stroke-dasharray="4,2" marker-end="url(#v-arr)"/>
          <line x1="285" y1="115" x2="373" y2="115" stroke="#dc2626" stroke-dasharray="4,2" marker-end="url(#v-arr)"/>
          <line x1="310" y1="157" x2="348" y2="157" stroke="#dc2626" stroke-dasharray="4,2" marker-end="url(#v-arr)"/>
          <line x1="335" y1="241" x2="358" y2="241" stroke="#475569" stroke-dasharray="4,2"/>
        </svg>
      </div>

      ${subsec("4-5-2 ソフトウェアユニットテスト（{単体|たんたい}テスト）", "4-5-2 Kiểm thử đơn vị phần mềm (Unit Test)")}
      ${bi(
        "モジュール{単体|たんたい}で{行|おこな}うテスト（{開発者自身|かいはつしゃじしん}が{実施|じっし}）。<br><strong>❶ テストケースの{設計|せっけい}</strong>：<strong>{正常|せいじょう}データ</strong>、<strong>{例外|れいがい}データ</strong>（{業務|ぎょうむ}で{発生|はっせい}する{例外|れいがい}）、<strong>エラーデータ</strong>（{誤|あやま}ったデータ）の3{種類|しゅるい}を{用意|ようい}します。<br><strong>❷ テストの{実施|じっし}</strong>：「<strong>ブラックボックステスト</strong>」と「<strong>ホワイトボックステスト</strong>」があります。",
        "Kiểm thử từng module riêng lẻ (do chính lập trình viên thực hiện).<br><strong>❶ Thiết kế Test Case</strong>: Chuẩn bị 3 loại: Dữ liệu hợp lệ (正常), Dữ liệu ngoại lệ (例外), và Dữ liệu lỗi (エラー).<br><strong>❷ Thực hiện Test</strong>: Gồm 2 kỹ thuật chính: <strong>Black-box Test</strong> và <strong>White-box Test</strong>.",
      )}
      ${minor("(1) ブラックボックステスト（{入力|にゅうりょく}と{出力|しゅつりょく}に{着目|ちゃくもく}）", "(1) Kiểm thử hộp đen (Chỉ xét đầu vào & đầu ra)")}
      ${bi(
        "プログラムの{中身|なかみ}や{論理|ろんり}を{意識|いしき}せず、{仕様書|しようしょ}どおりかをチェックします（{冗長|じょうちょう}なコードやインデント{不備|ふび}は{検出|けんしゅつ}できません）。<br>● <strong>{同値分割法|どうちぶんかつほう}</strong>：{入力|にゅうりょく}データを「{有効同値|ゆうこうどうち}クラス（20{歳以上|さいいじょう}49{歳以下|さいいか}→例：23）」と「{無効同値|むこうどうち}クラス（19{歳以下|さいいか}→例：3、50{歳以上|さいいじょう}→例：51）」に{分|わ}け、{代表値|だいひょうち}をテストデータとします。<br>● <strong>{限界値分析法|げんかいちぶんせきほう}</strong>（{境界値分析|きょうかいちぶんせき}）：クラスの{境界|きょうかい}にあたる{値|あたい}（19、20 と 49、50）をテストデータとします。",
        "Không quan tâm cấu trúc code bên trong, chỉ kiểm tra đúng đặc tả không.<br>● <strong>Phân vùng tương đương (同値分割法)</strong>: Chia miền dữ liệu thành vùng hợp lệ (20–49 tuổi → lấy 23) và không hợp lệ (≤19 → lấy 3; ≥50 → lấy 51), mỗi vùng chọn 1 giá trị đại diện.<br>● <strong>Phân tích giá trị biên (限界値分析法)</strong>: Kiểm tra ngay tại ranh giới các vùng (19, 20 và 49, 50).",
      )}
      ${minor("(2) ホワイトボックステスト（{内部構造|ないぶこうぞう}・{論理|ろんり}に{着目|ちゃくもく}）", "(2) Kiểm thử hộp trắng (Xét cấu trúc & logic bên trong)")}
      ${makeTable(
        [
          ["{網羅|もうら}の{種類|しゅるい}", "Loại bao phủ (Coverage)"],
          [
            "{説明|せつめい}（{例|れい}：{条件|じょうけん}A AND {条件|じょうけん}B）",
            "Giải thích (Ví dụ: Điều kiện A AND Điều kiện B)",
          ],
        ],
        [
          [
            ["{命令網羅|めいれいもうら}", "Bao phủ lệnh (Statement)"],
            [
              "すべての{命令|めいれい}を{少|すく}なくとも1{回|かい}は{実行|じっこう}。（例：(真, 真) の1パターン）",
              "Mỗi câu lệnh được chạy ít nhất 1 lần. (Vd: A=Đúng, B=Đúng)",
            ],
          ],
          [
            [
              "{判定条件網羅|はんていじょうけんもうら}（{分岐網羅|ぶんきもうら}）",
              "Bao phủ nhánh (Branch/Decision)",
            ],
            [
              "{判定条件|はんていじょうけん}の{真|しん}と{偽|ぎ}を{少|すく}なくとも1{回|かい}は{実行|じっこう}。（例：(真, 真) と (偽, 真)）",
              "Mỗi nhánh rẽ Đúng và Sai của điều kiện tổng đều chạy ít nhất 1 lần. (Vd: (T,T) & (F,T))",
            ],
          ],
          [
            ["{条件網羅|じょうけんもうら}", "Bao phủ điều kiện (Condition)"],
            [
              "{複合条件|ふくごうじょうけん}のそれぞれの{条件|じょうけん}の{真|しん}・{偽|ぎ}をすべて{試|ため}す。（例：(真, 偽) と (偽, 真)）",
              "Mỗi điều kiện con A và B đều thử cả Đúng và Sai. (Vd: (T,F) & (F,T))",
            ],
          ],
          [
            [
              "{複数条件網羅|ふくすうじょうけんもうら}",
              "Bao phủ đa điều kiện (Multiple Condition)",
            ],
            [
              "すべての{条件|じょうけん}の{真偽|しんぎ}の{組|く}み{合|あ}わせを{網羅|もうら}。（例：(真,真)(真,偽)(偽,真)(偽,偽)）",
              "Thử toàn bộ mọi tổ hợp Đúng/Sai của các điều kiện con (cả 4 trường hợp).",
            ],
          ],
        ],
      )}
      ${bi(
        "<strong>❸ テスト{結果|けっか}の{評価|ひょうか}</strong>：(1) <strong>{網羅率|もうらりつ}（カバレッジ）</strong>が100%で{完了|かんりょう}と判断。(2) <strong>バグ{管理図|かんりず}</strong>：{時間経過|じかんけいか}と{検出|けんしゅつ}バグの{累積数|るいせきすう}のグラフが「<strong>ゴンペルツ{曲線|きょくせん}（{信頼度成長曲線|しんらいどせいちょうきょくせん}）</strong>」（S{字型|じがた}で{終期|しゅうき}に{収束|しゅうそく}）を描けば{品質安定|ひんしつあんてい}。ただし{未消化|みしょうか}テストがある{場合|ばあい}は{要注意|ようちゅうい}。",
        "<strong>❸ Đánh giá kết quả</strong>: (1) Độ bao phủ (Coverage) đạt 100%. (2) <strong>Biểu đồ quản lý Bug</strong>: đường tích lũy số bug phát hiện theo thời gian có dạng chữ S tiệm cận ngang ở cuối gọi là <strong>Đường cong Gompertz</strong> (nếu không hội tụ mà tăng vọt là chất lượng/cách test có vấn đề).",
      )}
      <div class="diagram-box">
        <div class="diagram-caption">バグ管理図：ゴンペルツ曲線 vs 問題のある曲線 / Biểu đồ quản lý Bug (p.331)</div>
        <svg viewBox="0 0 600 175" width="580" xmlns="http://www.w3.org/2000/svg" font-family="Be Vietnam Pro, Noto Sans JP, sans-serif" font-size="11.5">
          <!-- Good: Gompertz -->
          <line x1="40" y1="140" x2="255" y2="140" stroke="#334155" stroke-width="2"/>
          <line x1="40" y1="140" x2="40" y2="20" stroke="#334155" stroke-width="2"/>
          <path d="M 42 136 Q 115 130, 145 75 T 245 35" fill="none" stroke="#16a34a" stroke-width="3"/>
          <text x="148" y="160" text-anchor="middle" font-weight="700" fill="#15803d">ゴンペルツ曲線 (Tốt: bão hòa)</text>
          <text x="155" y="65" font-size="10.5" fill="#334155">バグが増えずテスト進行</text>
          <!-- Bad -->
          <line x1="340" y1="140" x2="555" y2="140" stroke="#334155" stroke-width="2"/>
          <line x1="340" y1="140" x2="340" y2="20" stroke="#334155" stroke-width="2"/>
          <path d="M 342 135 Q 430 120, 480 85 T 535 24" fill="none" stroke="#dc2626" stroke-width="3"/>
          <text x="448" y="160" text-anchor="middle" font-weight="700" fill="#b91c1c">ゴンペルツ曲線でない (Chưa hội tụ)</text>
          <text x="440" y="68" font-size="10.5" fill="#334155">バグ増・テスト未進捗</text>
        </svg>
      </div>

      ${subsec("4-5-3 ソフトウェア{統合|とうごう}テスト（{結合|けつごう}テスト）", "4-5-3 Kiểm thử tích hợp phần mềm")}
      ${bi(
        "モジュール{同士|どうし}をソフトウェア{要素|ようそ}（コンポーネント）{単位|たんい}まで{統合|とうごう}し、データの{受|う}け{渡|わた}しやインタフェースを{検証|けんしょう}します（{開発部門|かいはつぶもん}が{実施|じっし}）。<br><strong>(1) トップダウンテスト</strong>：{上位|じょうい}モジュールから{順番|じゅんばん}にテスト。{未完成|みかんせい}の{下位|かい}モジュールの{代|か}わりに{仮|かり}のモジュール「<strong>スタブ</strong>」を{用意|ようい}します。<br><strong>(2) ボトムアップテスト</strong>：{下位|かい}モジュールから{順番|じゅんばん}にテスト。{未完成|みかんせい}の{上位|じょうい}モジュールの{代|か}わりに{仮|かり}のモジュール「<strong>ドライバ</strong>」を{用意|ようい}します。",
        "Tích hợp các module thành phần mềm để kiểm tra giao diện và truyền dữ liệu.<br><strong>(1) Top-down Test</strong>: Test từ module cấp trên xuống dưới; dùng module giả cấp dưới gọi là <strong>Stub</strong>.<br><strong>(2) Bottom-up Test</strong>: Test từ module cấp dưới lên trên; dùng module giả cấp trên gọi là <strong>Driver</strong>.",
      )}

      ${subsec("4-5-4〜4-5-6 {検証|けんしょう}テスト・システム{統合|とうごう}・システム{検証|けんしょう}", "4-5-4 đến 4-5-6 Kiểm thử xác minh & tích hợp hệ thống")}
      ${bi(
        "<strong>4-5-4 ソフトウェア{検証|けんしょう}テスト</strong>（{利用者主体|りようしゃしゅたい}）：ソフトウェア{要件定義書|ようけんていぎしょ}どおりかを{確認|かくにん}。<br><strong>4-5-5 システム{統合|とうごう}テスト</strong>（{利用者主体|りようしゃしゅたい}）：ハード・ソフト・{手作業|てさぎょう}を{含|ふく}めたシステム{全体|ぜんたい}の{動作|どうさ}を{確認|かくにん}（{問題点|もんだいてん}があれば「<strong>チューニング</strong>」）。<br><strong>4-5-6 システム{検証|けんしょう}テスト</strong>（{利用者主体|りようしゃしゅたい}）：{実際|じっさい}の{業務|ぎょうむ}データと{利用者|りようしゃ}マニュアルどおりに{稼働|かどう}するかを{確認|かくにん}。",
        "Từ 4-5-4 trở đi đều do <strong>người dùng làm chủ thể</strong> phối hợp thực hiện: xác minh theo đặc tả PM (4-5-4), tích hợp cả phần cứng + phần mềm + thủ công (4-5-5), và chạy thử bằng dữ liệu nghiệp vụ thực tế (4-5-6).",
      )}
      ${makeTable(
        [
          ["{工程|こうてい}", "Giai đoạn"],
          ["{テストの種類|てすとのしゅるい}", "Các loại test chính"],
        ],
        [
          [
            [
              "4-5-4 ソフトウェア{検証|けんしょう}テスト",
              "Kiểm thử xác minh PM",
            ],
            [
              "<strong>{機能|きのう}テスト</strong>（{機能網羅|きのうもうら}）、<strong>{性能|せいのう}テスト</strong>（{応答時間|おうとうじかん}・スループット）、<strong>{負荷|ふか}テスト</strong>（ラッシュテスト）、<strong>セキュリティテスト</strong>、<strong>{回帰|かいき}テスト</strong>（リグレッション／{退行|たいこう}テスト：{変更|へんこう}が{他箇所|たかしょ}に{悪影響|あくえいきょう}していないか）。",
              "Test chức năng, hiệu năng, tải (Rush test), bảo mật, và <strong>Test hồi quy (Regression Test)</strong> để chắc chắn sửa đổi không gây lỗi chỗ khác.",
            ],
          ],
          [
            ["4-5-5 システム{統合|とうごう}テスト", "Kiểm thử tích hợp HT"],
            [
              "<strong>{操作性|そうさせい}テスト</strong>、<strong>{例外処理|れいがいしょり}テスト</strong>（{回復機能|かいふくきのう}）、<strong>ペネトレーションテスト</strong>（{侵入|しんにゅう}テスト：{外部攻撃|がいぶこうげき}でセキュリティホール{検出|けんしゅつ}）。",
              "Test thao tác, xử lý ngoại lệ/khôi phục, và <strong>Penetration Test</strong> (giả lập tấn công từ ngoài để tìm lỗ hổng bảo mật).",
            ],
          ],
          [
            ["4-5-6 システム{検証|けんしょう}テスト", "Kiểm thử xác minh HT"],
            [
              "{実業務|じつぎょうむ}データで、{業務機能|ぎょうむきのう}・{操作性|そうさせい}・{異常対策|いじょうたいさく}・{処理能力|しょりのうりょく}・{処理時間|しょりじかん}を{検証|けんしょう}。",
              "Kiểm chứng chức năng nghiệp vụ, thao tác, xử lý bất thường, năng lực & thời gian xử lý trên dữ liệu thật.",
            ],
          ],
        ],
      )}
    `,
          sideHtml: () => `
      ${refBox("ブラックボックスの{特性|とくせい}", "Đặc tính Black-box", "{冗長|じょうちょう}なコードやインデンテーションが{不適切|ふてきせつ}でも{検出|けんしゅつ}できない。", "Không thể phát hiện code thừa hay thụt lề sai.")}
      ${refBox("{原因結果|げんいんけっか}グラフ{法|ほう}・エラー{埋込法|うめこみほう}", "Đồ thị nguyên nhân-kết quả & Cấy lỗi", "{原因結果|げんいんけっか}グラフ{法|ほう}＝{入力条件|にゅうりょくじょうけん}と{出力結果|しゅつりょくけっか}を{決定表|けっていひょう}に{整理|せいり}。<br>エラー{埋込法|うめこみほう}＝{意図的|いとてき}にエラーを{埋|う}め{込|こ}み、{発見比率|はっけんひりつ}から{残存|ざんぞん}エラー{数|すう}を{推定|すいてい}。", "Cause-Effect Graph: lập bảng quyết định. Error Seeding: cố tình cấy lỗi vào để ước lượng số lỗi còn sót.")}
      ${refBox("テストデータジェネレーター / {実験計画法|じっけんけいかくほう}", "Trình tạo dữ liệu test / Thiết kế thí nghiệm", "ジェネレーター＝テストデータを{自動生成|じどうせいせい}（{個人情報|こじんじょうほう}の{匿名化|とくめいか}にも{利用|りよう}）。{実験計画法|じっけんけいかくほう}＝{効率|こうりつ}よく{精度|せいど}の{高|たか}い{結果|けっか}を{導|みちび}く{統計手法|とうけいしゅほう}。", "Generator tự động sinh dữ liệu test; Experimental Design là phương pháp thống kê giảm số lần test dư thừa.")}
      ${refBox("{折衷|せっちゅう}テスト・ビッグバンテスト", "Sandwich Test & Big Bang Test", "{折衷|せっちゅう}（サンドイッチ）テスト＝{上位|じょうい}はトップダウン、{下位|かい}はボトムアップを{組合|くみあわ}せ。<br>ビッグバンテスト＝全モジュールを{一斉|いっせい}に{統合|とうごう}してテスト。", "Sandwich Test: kết hợp Top-down và Bottom-up. Big Bang Test: gộp tất cả module test cùng một lúc.")}
    `,
          quizzes: [
            {
              type: "mcq",
              qJp: "{年齢|ねんれい}「20{歳以上|さいいじょう}50{歳未満|さいみまん}」という{条件|じょうけん}に{対|たい}して、「{限界値分析法|げんかいちぶんせきほう}」で{選|えら}ぶべきテストデータの{組|く}み{合|あ}わせはどれですか？",
              qVi: 'Với điều kiện tuổi "từ 20 đến dưới 50" (20 ≤ tuổi < 50), bộ giá trị kiểm thử cần chọn theo "Phân tích giá trị biên" là bộ nào?',
              opts: [
                ["3, 23, 51", "3, 23, 51"],
                ["19, 20, 49, 50", "19, 20, 49, 50"],
                ["20, 35, 50", "20, 35, 50"],
                ["1, 20, 49, 100", "1, 20, 49, 100"],
              ],
              ans: 1,
              expJp:
                "{有効同値|ゆうこうどうち}クラスは20〜49{歳|さい}なので、{下限|かげん}の{境界|きょうかい}「19, 20」と{上限|じょうげん}の{境界|きょうかい}「49, 50」が{限界値|げんかいち}になります。",
              expVi:
                "Vùng hợp lệ là từ 20 đến 49 tuổi, nên biên dưới là (19, 20) và biên trên là (49, 50).",
            },
            {
              type: "mcq",
              qJp: "トップダウンテストで、{未完成|みかんせい}の{下位|かい}モジュールの{代|か}わりに{用意|ようい}する{仮|かり}のモジュールを{何|なん}といいますか？",
              qVi: "Trong Top-down Test, module giả dùng để thay thế cho module cấp dưới chưa hoàn thành gọi là gì?",
              opts: [
                ["ドライバ", "Driver"],
                ["スタブ", "Stub"],
                ["トレーサー", "Tracer"],
                ["モデレータ", "Moderator"],
              ],
              ans: 1,
              expJp:
                "トップダウンでは{下位|かい}の{代用|だいよう}として「スタブ」、ボトムアップでは{上位|じょうい}の{代用|だいよう}として「ドライバ」を{使|つか}います。",
              expVi:
                "Top-down dùng Stub (thay cấp dưới); Bottom-up dùng Driver (thay cấp trên).",
            },
            {
              type: "mcq",
              qJp: "{外部|がいぶ}からの{攻撃|こうげき}や{侵入|しんにゅう}を{実際|じっさい}に{行|おこな}い、システムのセキュリティホールやファイアウォールの{弱点|じゃくてん}を{検出|けんしゅつ}するテストはどれですか？",
              qVi: "Loại kiểm thử nào thực hiện tấn công xâm nhập thực tế từ bên ngoài để tìm lỗ hổng bảo mật hoặc điểm yếu tường lửa?",
              opts: [
                ["リグレッションテスト", "Regression Test"],
                ["ラッシュテスト", "Rush Test"],
                ["ペネトレーションテスト", "Penetration Test"],
                ["{操作性|そうさせい}テスト", "Usability Test"],
              ],
              ans: 2,
              expJp:
                "ペネトレーションテスト（{侵入|しんにゅう}テスト）は、{実際|じっさい}に{侵入|しんにゅう}を{試|こころ}みてセキュリティの{弱点|じゃくてん}を{検出|けんしゅつ}します。",
              expVi:
                "Penetration Test (Kiểm thử xâm nhập) giúp phát hiện lỗ hổng bảo mật thực tế.",
            },
          ],
        },

        // -------------------- 4-6 --------------------
        {
          id: "sec-4-6",
          code: "4-6",
          page: "p.335–336",
          titleJp: "{導入|どうにゅう}・{受入|うけい}れ{支援|しえん}",
          titleVi: "Triển khai & Hỗ trợ nghiệm thu",
          mainHtml: () => `
      ${subsec("4-6-1 {導入|どうにゅう}", "4-6-1 Triển khai hệ thống")}
      ${bi(
        "{完成|かんせい}したシステムを{開発環境|かいはつかんきょう}から{実際|じっさい}に{運用|うんよう}する{環境|かんきょう}へ{移行|いこう}します。",
        "Chuyển hệ thống đã hoàn thành từ môi trường phát triển sang môi trường vận hành thực tế theo 4 bước:",
      )}
      ${makeFlow([
        {
          num: 1,
          titleJp:
            "{新|しん}システムに{移行|いこう}するデータの{決定|けってい}",
          titleVi: "1. Quyết định dữ liệu cần chuyển đổi",
          descJp:
            "{旧|きゅう}システムから{新|しん}システムに{移行|いこう}するデータを{決|き}める。",
          descVi:
            "Xác định dữ liệu nào từ hệ thống cũ sẽ mang sang hệ thống mới.",
        },
        {
          num: 2,
          titleJp: "データの{移行方法|いこうほうほう}の{決定|けってい}",
          titleVi: "2. Quyết định phương pháp chuyển đổi dữ liệu",
          descJp:
            "そのまま{利用|りよう}するかデータ{変換|へんかん}が{必要|ひつよう}か（システム{移行要件|いこうようけん}）を{明確|めいかく}にする。",
          descVi:
            "Làm rõ dùng nguyên trạng hay cần chuyển đổi định dạng dữ liệu.",
        },
        {
          num: 3,
          titleJp: "システム{導入計画|どうにゅうけいかく}の{作成|さくせい}",
          titleVi: "3. Lập kế hoạch triển khai hệ thống",
          descJp:
            "インストール{手順|てじゅん}やスケジュールなどを「<strong>システム{導入計画書|どうにゅうけいかくしょ}</strong>」として{文書化|ぶんしょか}する。",
          descVi:
            'Văn bản hóa lịch trình, cách cài đặt thành "Kế hoạch triển khai hệ thống".',
        },
        {
          num: 4,
          titleJp: "システムの{導入|どうにゅう}",
          titleVi: "4. Triển khai hệ thống",
          descJp:
            "{導入計画|どうにゅうけいかく}に{従|したが}ってシステムを{導入|どうにゅう}し、{作業結果|さぎょうけっか}を{文書化|ぶんしょか}して{残|のこ}す。",
          descVi:
            "Cài đặt vào môi trường thực tế (thường do bộ phận vận hành hỗ trợ người dùng) và ghi lại kết quả.",
        },
      ])}
      ${makeTable(
        [
          [
            "{導入計画書|どうにゅうけいかくしょ}の{項目|こうもく}",
            "Các mục trong Kế hoạch triển khai",
          ],
          ["{説明|せつめい}", "Nội dung"],
        ],
        [
          [
            [
              "システムの{実環境|じつかんきょう}への{導入|どうにゅう}",
              "Đưa vào môi trường thật",
            ],
            [
              "{必要|ひつよう}な{環境整備|かんきょうせいび}（システム{導入要件|どうにゅうようけん}）や、{導入|どうにゅう}・{運用|うんよう}にかかる{費用|ひよう}（{可否判断基準|かひはんだんきじゅん}）などを{明確|めいかく}にする。",
              "Làm rõ hạ tầng môi trường cần thiết và chi phí triển khai/vận hành.",
            ],
          ],
          [
            [
              "{新|しん}システムの{移行方法|いこうほうほう}",
              "Phương thức chuyển đổi",
            ],
            [
              "{休日|きゅうじつ}に{一度|いちど}に{移行|いこう}するか、{支店|してん}ごとなど{部分的|ぶぶんてき}に{移行|いこう}するかなどの{方法|ほうほう}を{決|き}める。",
              "Chuyển đồng loạt (một lần vào ngày nghỉ) hay chuyển từng phần (theo chi nhánh...).",
            ],
          ],
          [
            ["データの{保全|ほぜん}", "Bảo toàn dữ liệu"],
            [
              "{旧|きゅう}システムデータを{移行|いこう}するときのバックアップ{方法|ほうほう}を{明確|めいかく}にする。",
              "Làm rõ phương án sao lưu (backup) khi chuyển dữ liệu cũ.",
            ],
          ],
          [
            [
              "{業務|ぎょうむ}への{影響範囲|えいきょうはんい}",
              "Phạm vi ảnh hưởng nghiệp vụ",
            ],
            [
              "{影響範囲|えいきょうはんい}を{明確|めいかく}にし、{必要|ひつよう}に{応|おう}じて{対策|たいさく}を{行|おこな}う。",
              "Xác định phạm vi ảnh hưởng nghiệp vụ để có đối sách.",
            ],
          ],
          [
            ["スケジュール・{体制|たいせい}", "Lịch trình & Cơ cấu nhân sự"],
            [
              "{導入|どうにゅう}スケジュールと{支援体制|しえんたいせい}を{明確|めいかく}にする。",
              "Làm rõ lịch trình và đội ngũ hỗ trợ triển khai.",
            ],
          ],
        ],
      )}

      ${subsec("4-6-2 {受入|うけい}れ{支援|しえん}", "4-6-2 Hỗ trợ nghiệm thu")}
      ${bi(
        "<strong>❶ {受入|うけい}れテストと{納入|のうにゅう}</strong>：「<strong>{受入|うけい}れテスト</strong>」とは、{利用者|りようしゃ}の{要求|ようきゅう}がすべて{満|み}たされ、{契約|けいやく}どおりにシステムが{完成|かんせい}しているかを{開発部門|かいはつぶもん}と{利用者|りようしゃ}が{相互|そうご}に{確認|かくにん}するテストです。{業務|ぎょうむ}で{正|ただ}しく{使|つか}えるかという「<strong>{妥当性確認|だとうせいかくにん}テスト</strong>」も{行|おこな}います。<br>{問題|もんだい}がなければ{納入|のうにゅう}し、{利用者|りようしゃ}はテストして{受|う}け{入|い}れる「<strong>{検収|けんしゅう}</strong>」を{行|おこな}います。<br><strong>❷ {教育訓練|きょういくくんれん}</strong>：{システム開発部門|かいはつぶもん}は{運用|うんよう}のための{教育訓練|きょういくくんれん}を{支援|しえん}します。",
        "<strong>❶ Kiểm thử nghiệm thu & Bàn giao</strong>: Hai bên cùng xác nhận hệ thống đáp ứng đúng hợp đồng và kiểm tra tính khả dụng thực tế (<strong>Validation Test / 妥当性確認テスト</strong>). Nếu đạt, bên phát triển bàn giao (納入) và người dùng làm thủ tục <strong>Nghiệm thu (検収)</strong>.<br><strong>❷ Đào tạo huấn luyện</strong>: Bộ phận phát triển hỗ trợ đào tạo người dùng vận hành hệ thống.",
      )}
    `,
          sideHtml: () => `
      ${refBox("インストール", "Install", "ソフトウェアやハードウェアをコンピュータシステムに{組|く}み{込|こ}むこと。", "Cài đặt, tích hợp phần mềm hoặc phần cứng vào hệ thống máy tính.")}
      ${refBox("{利用者|りようしゃ}マニュアル（{利用者文書|りようしゃぶんしょ}）", "Tài liệu hướng dẫn người dùng", "{運用手順|うんようてじゅん}や操作{方法|ほうほう}・{運用規程|うんようきてい}などを{記|しる}した{説明書|せつめいしょ}。", "Sách hướng dẫn thao tác, quy trình và quy định vận hành.")}
      ${refBox("チュートリアル", "Tutorial", "{指示|しじ}に{従|したが}って{進|すす}めていくだけで{機能|きのう}や{操作|そうさ}を{簡単|かんたん}にマスターできる{教材|きょうざい}。", "Tài liệu/hướng dẫn từng bước giúp người dùng nhanh chóng làm quen phần mềm.")}
    `,
          quizzes: [
            {
              type: "mcq",
              qJp: "{受入|うけい}れテストの{中|なか}で、「システムを{利用|りよう}して{業務|ぎょうむ}が{正|ただ}しく{行|おこな}えるか、つまり{意図|いと}したとおりにシステムが{利用|りよう}できるか」をテストすることを{何|なん}といいますか？",
              qVi: 'Trong kiểm thử nghiệm thu, bài test kiểm tra "hệ thống có thực hiện đúng nghiệp vụ như ý định ban đầu không" gọi là gì?',
              opts: [
                [
                  "{妥当性確認|だとうせいかくにん}テスト",
                  "Kiểm thử xác nhận tính hợp lệ (Validation Test)",
                ],
                ["ペネトレーションテスト", "Penetration Test"],
                ["ストレス・{負荷|ふか}テスト", "Load Test"],
                ["ユニットテスト", "Unit Test"],
              ],
              ans: 0,
              expJp:
                "{運用環境|うんようかんきょう}で{本来|ほんらい}の{業務|ぎょうむ}が{正|ただ}しく{行|おこな}えるか（{意図|いと}したとおりか）を{確認|かくにん}するのが「{妥当性確認|だとうせいかくにん}テスト」です。",
              expVi:
                "Validation Test (妥当性確認テスト) xác nhận hệ thống thực sự dùng được cho mục đích nghiệp vụ đề ra.",
            },
            {
              type: "mcq",
              qJp: "{納入|のうにゅう}されたシステムを{利用者|りようしゃ}がテストし、{基準|きじゅん}を{満|み}たしていることを{確認|かくにん}して{受|う}け{入|い}れることを{何|なん}といいますか？",
              qVi: "Hành động người dùng kiểm tra hệ thống được bàn giao và chính thức chấp nhận tiếp nhận gọi là gì?",
              opts: [
                ["{検収|けんしゅう}", "Nghiệm thu (Inspection & Acceptance)"],
                ["{構築|こうちく}", "Xây dựng"],
                ["{抽象化|ちゅうしょうか}", "Trừu tượng hóa"],
                ["{廃棄|はいき}", "Hủy bỏ"],
              ],
              ans: 0,
              expJp:
                "{受入|うけい}れテストに{問題|もんだい}がなければ{納入|のうにゅう}され、{利用者|りようしゃ}が「{検収|けんしゅう}」を{行|おこな}います。",
              expVi:
                "Nghiệm thu (検収) là bước xác nhận đạt chuẩn và tiếp nhận bàn giao.",
            },
          ],
        },

        // -------------------- 4-7 --------------------
        {
          id: "sec-4-7",
          code: "4-7",
          page: "p.337–339",
          titleJp: "{運用|うんよう}・{保守|ほしゅ}",
          titleVi: "Vận hành & Bảo trì",
          mainHtml: () => `
      ${subsec("4-7-1 {運用|うんよう}・{保守|ほしゅ}", "4-7-1 Vận hành & Bảo trì")}
      ${bi(
        "システムが{稼働|かどう}している{段階|だんかい}で、バグや{組織変更|そしきへんこう}・{法改正|ほうかいせい}・ITの{進展|しんてん}に{伴|ともな}いプログラムの{追加|ついか}や{修正|しゅうせい}を{行|おこな}うことを「<strong>{保守|ほしゅ}</strong>」といいます。",
        "Khi hệ thống đang vận hành, việc sửa lỗi hoặc cập nhật/thêm tính năng do thay đổi tổ chức, luật pháp, công nghệ gọi là <strong>Bảo trì (保守)</strong>.",
      )}
      ${topic("❶ {保守要件|ほしゅようけん} ＆ ❷ {回帰|かいき}テスト", "❶ Yêu cầu bảo trì & ❷ Kiểm thử hồi quy")}
      ${makeTable(
        [
          ["{保守要件|ほしゅようけん}", "Yêu cầu bảo trì"],
          ["{説明|せつめい}", "Nội dung"],
        ],
        [
          [
            [
              "{保守|ほしゅ}の{実現可能性|じつげんかのうせい}",
              "Tính khả thi bảo trì",
            ],
            [
              "どのようにな{保守|ほしゅ}を{実施|じっし}し、どのように{実施|じっし}しないかを{明確|めいかく}にする。",
              "Làm rõ phạm vi những gì sẽ bảo trì và không bảo trì.",
            ],
          ],
          [
            [
              "{保守手順|ほしゅてじゅん}・{保守体制|ほしゅたいせい}・{保守|ほしゅ}テスト",
              "Quy trình, nhân sự & Test bảo trì",
            ],
            [
              "{保守|ほしゅ}の{手順|てじゅん}、{体制|たいせい}、{回帰|かいき}テストなどのテストケースを{明確|めいかく}にする。",
              "Làm rõ quy trình, đội ngũ chịu trách nhiệm và test case hồi quy.",
            ],
          ],
        ],
      )}
      ${bi(
        "<strong>❷ {回帰|かいき}テスト（リグレッションテスト／{退行|たいこう}テスト）</strong>：{修正|しゅうせい}や{機能追加|きのうついか}によって、{他|ほか}の{箇所|かしょ}に{悪影響|あくえいきょう}がないか・{新|あたら}しいバグが{発生|はっせい}していないかを{検証|けんしょう}します。",
        "<strong>❷ Kiểm thử hồi quy (Regression Test)</strong>: Xác minh việc sửa lỗi hay thêm tính năng không làm hỏng các phần khác đang chạy tốt.",
      )}
      ${topic("❸ {保守|ほしゅ}の{形態|けいたい}", "❸ Các hình thức bảo trì")}
      ${makeTable(
        [
          ["{大分類|だいぶんるい}", "Nhóm chính"],
          ["{小分類|しょうぶんるい}", "Loại cụ thể"],
          ["{説明|せつめい}", "Mô tả"],
        ],
        [
          [
            ["(1) {予防保守|よぼうほしゅ}", "(1) Bảo trì phòng ngừa"],
            ["{日常点検|にちじょうてんけん}", "Kiểm tra hàng ngày"],
            [
              "ログなどを{日常的|にちじょうてき}にチェックし{異常|いじょう}を{点検|てんけん}（{基本|きほん}は{稼働状態|かどうじょうたい}で{実施|じっし}）。",
              "Kiểm tra log hàng ngày để phát hiện bất thường (thực hiện khi hệ thống đang chạy).",
            ],
          ],
          [
            ["(1) {予防保守|よぼうほしゅ}", "(1) Bảo trì phòng ngừa"],
            ["{定期保守|ていきほしゅ}", "Bảo trì định kỳ"],
            [
              "{月末|げつまつ}・{週末|しゅうまつ}などに{消耗度合|しょうもうどあい}を{点検|てんけん}し{部品交換|ぶひんこうかん}（{基本|きほん}は{停止状態|ていしじょうたい}で{実施|じっし}）。",
              "Kiểm tra hao mòn và thay linh kiện định kỳ (thực hiện khi tạm dừng hệ thống).",
            ],
          ],
          [
            [
              "(2) {是正保守|ぜせいほしゅ}（{事後保守|じごほしゅ}）",
              "(2) Bảo trì khắc phục",
            ],
            ["{緊急保守|きんきゅうほしゅ}", "Bảo trì khẩn cấp"],
            [
              "システム{停止|ていし}などの{障害|しょうがい}が{起|お}きたときに{緊急|きんきゅう}で{原因調査|げんいんちょうさ}・{復旧|ふっきゅう}。",
              "Xử lý khẩn cấp khi hệ thống bị dừng hoặc gặp sự cố nghiêm trọng.",
            ],
          ],
          [
            [
              "(2) {是正保守|ぜせいほしゅ}（{事後保守|じごほしゅ}）",
              "(2) Bảo trì khắc phục",
            ],
            ["{臨時保守|りんじほしゅ}", "Bảo trì đột xuất"],
            [
              "{応答性|おうとうせい}が{悪|わる}いなど{異常状態|いじょうじょうたい}が{確認|かくにん}されたときに{非定期|ひていき}で{実施|じっし}。",
              "Thực hiện đột xuất khi phát hiện trạng thái bất thường (vd: phản hồi chậm).",
            ],
          ],
        ],
      )}
      ${topic("❹ {保守|ほしゅ}の{手順|てじゅん} ＆ 4-7-2 {廃棄|はいき}", "❹ Quy trình bảo trì & 4-7-2 Hủy bỏ hệ thống")}
      ${makeFlow([
        {
          num: 1,
          titleJp: "{保守|ほしゅ}の{準備|じゅんび}",
          titleVi: "1. Chuẩn bị bảo trì",
          descJp:
            "{設計書|せっけいしょ}などを{引|ひ}き{継|つ}ぎ、{保守計画|ほしゅけいかく}や{ルール|るーる}を{決定|けってい}。",
          descVi: "Tiếp nhận tài liệu từ công đoạn trước, đặt quy tắc bảo trì.",
        },
        {
          num: 2,
          titleJp:
            "{問題|もんだい}や{改善要求|かいぜんようきゅう}の{把握|はあく}と{分析|ぶんせき}、{修正方法|しゅうせいほうほう}の{計画|けいかく}",
          titleVi: "2. Nắm bắt/phân tích vấn đề & lập kế hoạch sửa",
          descJp:
            "{問題|もんだい}を{検証|けんしょう}（{再現|さいげん}）し{修正方法|しゅうせいほうほう}を{計画|けいかく}。",
          descVi: "Tái hiện lỗi, phân tích và lên phương án sửa.",
        },
        {
          num: 3,
          titleJp: "{修正|しゅうせい}の{実施|じっし}",
          titleVi: "3. Thực hiện sửa đổi",
          descJp:
            "{機能修正|きのうしゅうせい}・{追加|ついか}・{改良|かいりょう}を{行|おこな}い、{回帰|かいき}テストを{実施|じっし}。",
          descVi: "Sửa code/tài liệu và chạy kiểm thử hồi quy.",
        },
        {
          num: 4,
          titleJp: "{保守|ほしゅ}レビュー",
          titleVi: "4. Review bảo trì",
          descJp:
            "{動作|どうさ}や{設計書|せっけいしょ}・マニュアルをレビューし{承認|しょうにん}。",
          descVi: "Review hệ thống sau sửa và phê duyệt hoàn tất.",
        },
        {
          num: 5,
          titleJp: "{再発防止策|さいはつぼうしさく}の{実施|じっし}",
          titleVi: "5. Thực hiện biện pháp phòng tái diễn",
          descJp:
            "「{特性要因分析|とくせいよういんぶんせき}」などで{原因|げんいん}を{分析|ぶんせき}し{改善|かいぜん}。",
          descVi:
            "Phân tích nguyên nhân gốc (vd: biểu đồ xương cá) để ngăn tái diễn.",
        },
        {
          num: 6,
          titleJp: "{移行|いこう}の{計画|けいかく}と{実施|じっし}",
          titleVi: "6. Lập kế hoạch & chuyển đổi",
          descJp:
            "{事前通知|じぜんつうち}・{並行運用|へいこううんよう}・{教育訓練|きょういくくんれん}などを{行|おこな}う。",
          descVi:
            "Thông báo trước, chạy song song khi cần để chuyển đổi an toàn.",
        },
      ])}
      ${bi(
        "<strong>4-7-2 {廃棄|はいき}</strong>：{不要|ふよう}となったハード・ソフトは{廃棄計画|はいきけいかく}を{立|た}て、{事前通知|じぜんつうち}やデータ{移行|いこう}・{並行運用|へいこううんよう}を{行|おこな}い{運用|うんよう}に{支障|ししょう}がないように{廃棄|はいき}します。",
        "<strong>4-7-2 Hủy bỏ (廃棄)</strong>: Lập kế hoạch hủy bỏ, thông báo trước, chuyển dữ liệu cần thiết hoặc chạy song song tạm thời để không gián đoạn vận hành.",
      )}
    `,
          sideHtml: () => `
      ${refBox("システムライフサイクル", "Vòng đời hệ thống", "{要件定義|ようけんていぎ}から{廃棄|はいき}までの{一連|いちれん}のプロセス。{保守|ほしゅ}にかかる{費用|ひよう}は{全体|ぜんたい}の{半分|はんぶん}を{超|こ}える{場合|ばあい}も{多|おお}い。", "Toàn bộ chu trình từ định nghĩa yêu cầu đến hủy bỏ; chi phí bảo trì thường chiếm hơn một nửa tổng chi phí vòng đời.")}
      ${refBox("オンサイト{保守|ほしゅ}・{遠隔保守|えんかくほしゅ}・WOL", "Bảo trì tại chỗ, Từ xa & WOL", "オンサイト＝{現地|げんち}へ{行|い}って{保守|ほしゅ}。{遠隔保守|えんかくほしゅ}＝ネットワーク{経由|けいゆ}で{操作|そうさ}。<strong>WOL（Wake On LAN）</strong>＝LAN{経由|けいゆ}で{遠隔地|えんかくち}のPCの{電源|でんげん}を{入|い}れる{機能|きのう}。", "Onsite: đến tận nơi. Remote: qua mạng. WOL: bật nguồn máy tính từ xa qua mạng LAN.")}
      ${refBox("{適応保守|てきおうほしゅ} ＆ {完全化保守|かんぜんかほしゅ}", "Bảo trì thích ứng & Bảo trì hoàn thiện", "<strong>{適応保守|てきおうほしゅ}</strong>＝{運用環境|うんようかんきょう}の{変化|へんか}に{順応|じゅんのう}するための{保守|ほしゅ}。<br><strong>{完全化保守|かんぜんかほしゅ}</strong>＝システムの{性能|せいのう}や{保守性|ほしゅせい}を{改善|かいぜん}するための{保守|ほしゅ}。", "Bảo trì thích ứng: thích nghi thay đổi môi trường. Bảo trì hoàn thiện: cải thiện hiệu năng/tính bảo trì.")}
      ${refBox("{特性要因分析|とくせいよういんぶんせき}（{特性要因図|とくせいよういんず}）", "Phân tích nhân quả (Biểu đồ xương cá)", "{問題|もんだい}（{結果|けっか}）と{要因|よういん}（{原因|げんいん}）の{関係|かんけい}を{線|せん}で{結|むす}んだ{図|ず}で{分析|ぶんせき}するQC{七|なな}つ{道具|どうぐ}のひとつ。", "Biểu đồ nối kết quả (vấn đề) với các nguyên nhân gốc rễ.")}
    `,
          quizzes: [
            {
              type: "mcq",
              qJp: "{実際|じっさい}に{障害|しょうがい}や{問題|もんだい}が{発生|はっせい}する前に、{予防|よぼう}を{目的|もくてき}として{実施|じっし}する{保守|ほしゅ}（{日常点検|にちじょうてんけん}・{定期保守|ていきほしゅ}など）を{何|なん}といいますか？",
              qVi: "Loại bảo trì thực hiện TRƯỚC khi sự cố xảy ra nhằm mục đích phòng ngừa (kiểm tra hàng ngày, bảo trì định kỳ) là gì?",
              opts: [
                [
                  "{予防保守|よぼうほしゅ}",
                  "Bảo trì phòng ngừa (Preventive Maintenance)",
                ],
                [
                  "{是正保守|ぜせいほしゅ}",
                  "Bảo trì khắc phục (Corrective Maintenance)",
                ],
                ["{緊急保守|きんきゅうほしゅ}", "Bảo trì khẩn cấp"],
                ["{適応保守|てきおうほしゅ}", "Bảo trì thích ứng"],
              ],
              ans: 0,
              expJp:
                "{障害発生前|しょうがいはっせいまえ}に{行|おこな}うのが「{予防保守|よぼうほしゅ}」、{発生後|はっせいご}に{行|おこな}うのが「{是正保守|ぜせいほしゅ}（{事後保守|じごほしゅ}）」です。",
              expVi:
                "Làm trước khi hỏng là Bảo trì phòng ngừa (予防保守); làm sau khi hỏng là Bảo trì khắc phục (是正保守).",
            },
            {
              type: "mcq",
              qJp: "LANに{接続|せつぞく}された{電源|でんげん}の{入|はい}っていないコンピュータを、ネットワーク{経由|けいゆ}で{起動|きどう}できる{機能|きのう}を{何|なん}といいますか？",
              qVi: "Tính năng cho phép bật nguồn từ xa một máy tính đang tắt thông qua mạng LAN gọi là gì?",
              opts: [
                ["SLCP", "SLCP"],
                ["WOL（Wake On LAN）", "WOL (Wake On LAN)"],
                ["CMMI", "CMMI"],
                ["TDD", "TDD"],
              ],
              ans: 1,
              expJp:
                "WOL（Wake On LAN）を{利用|りよう}すると、{遠隔地|えんかくち}のコンピュータの{電源|でんげん}をオンにして{保守作業|ほしゅさぎょう}が{行|おこな}えます。",
              expVi:
                "WOL (Wake On LAN) giúp bật nguồn máy tính từ xa qua mạng LAN để bảo trì.",
            },
          ],
        },

        // -------------------- 4-8 --------------------
        {
          id: "sec-4-8",
          code: "4-8",
          page: "p.340–348",
          titleJp: "ソフトウェア{開発管理技術|かいはつかんりぎじゅつ}",
          titleVi: "Kỹ thuật quản lý phát triển phần mềm",
          mainHtml: () => `
      ${subsec("4-8-1 {開発|かいはつ}プロセス・{手法|しゅほう}", "4-8-1 Quy trình & Phương pháp phát triển")}
      ${topic("❶(1) ソフトウェア{開発|かいはつ}モデル", "❶(1) Các mô hình phát triển phần mềm")}
      ${makeTable(
        [
          ["{開発|かいはつ}モデル", "Mô hình phát triển"],
          [
            "{特徴|とくちょう}・メリット・デメリット",
            "Đặc điểm, Ưu & Nhược điểm",
          ],
        ],
        [
          [
            ["ウォーターフォールモデル", "Mô hình Thác nước (Waterfall)"],
            [
              "{上流工程|じょうりゅうこうてい}から{下流工程|かりゅうこうてい}へ{後戻|あともど}りせず{順番|じゅんばん}に{進|すす}む。{見積|みつも}りや{要員管理|よういんかんり}がしやすいが、{仕様変更|しようへんこう}やミスがあると{修正作業量|しゅうせいさぎょうりょう}が{膨大|ぼうだい}になる。",
              "Đi tuần tự từ thượng nguồn xuống hạ nguồn không quay lui. Dễ dự toán chi phí/nhân lực nhưng nếu đổi yêu cầu sẽ tốn rất nhiều công sức sửa.",
            ],
          ],
          [
            ["プロトタイピングモデル", "Mô hình Tạo mẫu (Prototyping)"],
            [
              "{早|はや}い{段階|だんかい}から「プロトタイプ（{試作品|しさくひん}）」を{作成|さくせい}し{利用者|りようしゃ}の{確認|かくにん}を{得|え}ながら{進|すす}める。{認識|にんしき}の{食|く}い{違|ちが}いを{早期発見|そうきはっけん}できるが、{試作|しさく}の{繰|く}り{返|かえ}しでコストが{増|ふ}えることもある。",
              "Làm bản mẫu sớm để khách hàng xác nhận, giảm hiểu lầm; nhưng nếu làm lại mẫu nhiều lần có thể tăng chi phí.",
            ],
          ],
          [
            ["スパイラルモデル", "Mô hình Xoắn ốc (Spiral)"],
            [
              "システムをいくつかのサブシステムに{分割|ぶんかつ}し、{要件定義|ようけんていぎ}〜テストのサイクルを{繰|く}り{返|かえ}しながら{完成度|かんせいど}を{高|たか}める（{繰返型|くりかえしがた}）。{満足度|まんぞくど}は{高|たか}いが{工程管理|こうていかんり}が{複雑|ふくざつ}になる。",
              "Chia thành các phân hệ, lặp lại chu trình yêu cầu→thiết kế→xây dựng→test theo vòng xoắn để tăng dần độ hoàn thiện. Hài lòng cao nhưng quản lý phức tạp.",
            ],
          ],
        ],
      )}

      ${topic("❶(2) アジャイル（Agile：{俊敏|しゅんびん}な）", "❶(2) Phát triển phần mềm Linh hoạt (Agile)")}
      ${bi(
        "{仕様変更|しようへんこう}に{柔軟|じゅうなん}に{対応|たいおう}し、{効率|こうりつ}よく{素早|すばや}く{開発|かいはつ}する{手法|しゅほう}です。1〜2{週間|しゅうかん}などの{短|みじか}い{期間|きかん}「<strong>イテレーション（イテレータ）</strong>」ごとに1つずつ{機能|きのう}を{完成|かんせい}させ、{課題|かだい}について「<strong>ふりかえり（レトロスペクティブ）</strong>」を{行|おこな}います。",
        "Phát triển nhanh và linh hoạt trước thay đổi yêu cầu. Chia thành các chu kỳ ngắn 1–2 tuần gọi là <strong>Iteration</strong> để hoàn thành từng chức năng, kèm buổi <strong>Retrospective (nhìn lại & cải tiến)</strong>.",
      )}
      ${makeTable(
        [
          ["{手法|しゅほう}", "Phương pháp Agile"],
          [
            "{重要価値|じゅうようかち}・プラクティス",
            "Giá trị cốt lõi & Thực hành tiêu biểu",
          ],
        ],
        [
          [
            [
              "<strong>XP</strong>（エクストリームプログラミング）",
              "Extreme Programming (XP)",
            ],
            [
              "10{人程度|にんていど}の{少人数|しょうにんずう}・{小規模|しょうきぼ}チーム{向|む}け。5つの{価値|かち}：{単純|たんじゅん}さ・コミュニケーション・フィードバック・{勇気|ゆうき}・{尊重|そんちょう}。<br>● <strong>ペアプログラミング</strong>：2{人|にん}1{組|くみ}で1つのプログラムを{開発|かいはつ}し{相互|そうご}チェック。<br>● <strong>テスト{駆動開発|くどうかいはつ}（TDD）</strong>：テストケースを{先|さき}に{記述|きじゅつ}し、それをクリアするよう実装。<br>● <strong>リファクタリング</strong>：{外部|がいぶ}の{呼出|よびだ}し{方法|ほうほう}を{変|か}えずコード{中身|なかみ}を{改善|かいぜん}。<br>● <strong>{継続的|けいぞくてき}インテグレーション（CI）</strong>：{結合|けつごう}とテストを{継続的|けいぞくてき}に{繰|く}り{返|かえ}す。",
              "Phù hợp nhóm nhỏ (~10 người). Thực hành: <strong>Pair Programming</strong> (2 người 1 máy), <strong>TDD</strong> (viết test trước viết code sau), <strong>Refactoring</strong> (cải thiện code bên trong không đổi hành vi ngoài), <strong>CI</strong> (tích hợp & test liên tục).",
            ],
          ],
          [
            ["<strong>スクラム</strong>（Scrum）", "Scrum"],
            [
              "9{人程度|にんていど}の{少人数|しょうにんずう}で、{最長|さいちょう}4{週間|しゅうかん}の「<strong>スプリント</strong>」ごとに{開発|かいはつ}。スプリント{終了後|しゅうりょうご}に「<strong>スプリントレトロスペクティブ</strong>」で{振|ふ}り{返|かえ}り、{次|つぎ}の「<strong>スプリントプランニング</strong>」に{活|い}かす。{期間|きかん}（スプリント）は{延長|えんちょう}しない。",
              "Nhóm ~9 người, mỗi chu kỳ tối đa 4 tuần gọi là <strong>Sprint</strong> (không bao giờ kéo dài thời hạn Sprint). Cuối Sprint có Sprint Retrospective và Sprint Planning.",
            ],
          ],
        ],
      )}

      ${topic("❶(3)〜(6) {再利用|さいりよう}・リバースエンジニアリング・マッシュアップ・モバイル", "❶(3)–(6) Tái sử dụng, Kỹ nghệ đảo ngược, Mashup & Mobile")}
      ${bi(
        "<strong>(3) ソフトウェア{再利用|さいりよう}</strong>：{信頼性|しんらいせい}の{高|たか}い{部品|ぶひん}を{組|く}み{合|あ}わせ{生産性|せいさんせい}・{品質|ひんしつ}を{向上|こうじょう}。<br><strong>(4) リバースエンジニアリング</strong>：{既存|きぞん}のソフトウェアコードを{解析|かいせき}して{仕様|しよう}や{設計情報|せっけいじょうほう}を{取|と}り{出|だ}すこと（{逆|ぎゃく}に{設計|せっけい}からコードを作るのは「<strong>フォワードエンジニアリング</strong>」）。リバースエンジニアリングで{設計情報|せっけいじょうほう}を{復元|ふくげん}したうえで{新|あたら}しい{仕様|しよう}で{再開発|さいかいはつ}することを「<strong>リエンジニアリング</strong>」といいます（※{著作権|ちょさくけん}や{利用許諾|りようきょだく}に{注意|ちゅうい}）。<br><strong>(5) マッシュアップ</strong>：{提供元|ていきょうもと}のAPIやWebサービスを{組|く}み{合|あ}わせて{新|あたら}しいサービスを{構築|こうちく}する{手法|しゅほう}。<br><strong>(6) モバイルアプリ{開発|かいはつ}</strong>：「ネイティブアプリ（OSごと）」「モバイル{用|よう}Webアプリ（ブラウザ{利用|りよう}）」「ハイブリッドアプリ（{両方|りょうほう}の{特性|とくせい}）」があり、{配布|はいふ}にはストア{審査|しんさ}や利用時の「パーミッション{要求|ようきゅう}」に{留意|りゅうい}します。",
        "<strong>(3) Tái sử dụng</strong>: Dùng lại các module có độ độc lập cao.<br><strong>(4) Reverse Engineering</strong>: Phân tích mã nguồn có sẵn để khôi phục thiết kế/đặc tả; ngược lại từ đặc tả tạo code là <strong>Forward Engineering</strong>; kết hợp cả hai để tái xây dựng theo đặc tả mới là <strong>Re-engineering</strong>.<br><strong>(5) Mashup</strong>: Kết hợp các API/Web service công khai để tạo dịch vụ mới.<br><strong>(6) Mobile App</strong>: Native App (theo từng OS), Mobile Web App (qua trình duyệt), Hybrid App; cần qua xét duyệt Store và chú ý cấp quyền (Permission).",
      )}

      ${topic("❷ {構造化手法|こうぞうかしゅほう}・❸ {形式手法|けいしきしゅほう}・❹ {開発|かいはつ}プロセス", "❷ Phương pháp cấu trúc, ❸ Phương pháp hình thức & ❹ Quy trình phát triển")}
      ${bi(
        "<strong>❷ {構造化手法|こうぞうかしゅほう}</strong>：{複雑|ふくざつ}な{処理|しょり}を{最小単位|さいしょうたんい}モジュールまで{分割|ぶんかつ}・{並行開発|へいこうかいはつ}。<br><strong>❸ {形式手法|けいしきしゅほう}（Formal Method）</strong>：{曖昧|あいまい}さの出やすい{自然言語|しぜんげんご}ではなく、「{形式仕様記述言語|けいしきしようきじゅつげんご}（{例|れい}：VDM、VDM-SL、VDM++）」という{厳密|げんみつ}な{規則|きそく}で{仕様|しよう}を{記述|きじゅつ}する{手法|しゅほう}。<br><strong>❹(1) ソフトウェアライフサイクルプロセス（SLCP）</strong>：{共通|きょうつう}フレーム（JIS X 0160 / ISO/IEC 12207、{日本|にほん}ではSLCP-JCF98→2007→2013）。{発注側|はっちゅうがわ}と{開発側|かいはつがわ}の{共通|きょうつう}{枠組|わくぐ}み。",
        "<strong>❷ Phương pháp cấu trúc</strong>: Chia đến module nhỏ nhất để phát triển song song.<br><strong>❸ Phương pháp hình thức (Formal Method)</strong>: Dùng ngôn ngữ đặc tả hình thức chặt chẽ (như VDM, VDM-SL, VDM++) thay ngôn ngữ tự nhiên để tránh hiểu nhầm.<br><strong>❹(1) SLCP (JIS X 0160 / ISO/IEC 12207)</strong>: Khung quy trình vòng đời phần mềm chung giúp bên mua và bên phát triển thống nhất thuật ngữ và trách nhiệm.",
      )}
      ${makeTable(
        [
          ["CMMIレベル", "Cấp độ CMMI (4-8-1 ❹(2))"],
          ["プロセス{成熟度|せいじゅくど}", "Trạng thái trưởng thành"],
          ["{説明|せつめい}", "Mô tả"],
        ],
        [
          [
            ["1", "Cấp 1"],
            ["{初期|しょき}の{状態|じょうたい}", "Khởi đầu (Initial)"],
            [
              "{開発|かいはつ}ルールが{定義|ていぎ}されておらず、{個人|こじん}のスキルに{依存|いぞん}。",
              "Chưa định nghĩa quy tắc, phụ thuộc kỹ năng cá nhân.",
            ],
          ],
          [
            ["2", "Cấp 2"],
            ["{管理|かんり}された{状態|じょうたい}", "Được quản lý (Managed)"],
            [
              "ルールが{組織|そしき}の{経験則|けいけんそく}として{存在|そんざい}し{管理|かんり}されている。",
              "Có quy tắc quản lý dựa trên kinh nghiệm ở mức dự án.",
            ],
          ],
          [
            ["3", "Cấp 3"],
            [
              "{定義|ていぎ}された{状態|じょうたい}",
              "Được định nghĩa (Defined)",
            ],
            [
              "{組織|そしき}で{標準定義|ひょうじゅんていぎ}されており、{安定|あんてい}して{一定水準|いっていすいじゅん}のシステムが{開発|かいはつ}できる。",
              "Quy trình chuẩn hóa toàn tổ chức, phát triển ổn định.",
            ],
          ],
          [
            ["4", "Cấp 4"],
            [
              "{定量的|ていりょうてき}に{管理|かんり}された{状態|じょうたい}",
              "Quản lý định lượng",
            ],
            [
              "レベル3に{加|くわ}え、{一定|いってい}の{基準|きじゅん}で{数値化|すうちか}して{評価|ひょうか}できる。",
              "Đo lường và đánh giá quy trình bằng chỉ số định lượng.",
            ],
          ],
          [
            ["5", "Cấp 5"],
            [
              "{最適化|さいてきか}している{状態|じょうたい}",
              "Đang tối ưu hóa (Optimizing)",
            ],
            [
              "レベル4に{加|くわ}え、{組織|そしき}として{継続的|けいぞくてき}に{工程|こうてい}の{改善|かいぜん}に{取|と}り{組|く}んでいる。",
              "Liên tục cải tiến quy trình trong toàn tổ chức.",
            ],
          ],
        ],
      )}

      ${subsec("4-8-2 {開発環境|かいはつかんきょう}の{管理|かんり} ＆ 4-8-3 {構成管理|こうせいかんり}・{変更管理|へんこうかんり}", "4-8-2 Quản lý môi trường phát triển & 4-8-3 Quản lý cấu hình & thay đổi")}
      ${bi(
        "<strong>4-8-2 {開発環境|かいはつかんきょう}の{管理|かんり}</strong>：❶ {構築|こうちく}では{自社特許|じしゃとっきょ}のないソフトは「ソフトウェアライセンス」を{受|う}け、{個人情報保護|こじんじょうほうほご}・セキュリティに{配慮|はいりょ}。❷ {管理対象|かんりたいしょう}は、(1) {稼働状況|かどうじょうきょう}、(2) {設計|せっけい}データ（{更新履歴|こうしんりれき}・アクセス{権|けん}）、(3) ツール（バージョン{統一|とういつ}）、(4) ライセンス（{不正|ふせい}コピー{防止|ぼうし}・{定期棚卸|ていきたなおろし}）の4つ。<br><strong>4-8-3 {構成管理|こうせいかんり}・{変更管理|へんこうかんり}</strong>：❶ <strong>{構成管理|こうせいかんり}（SCM）</strong>は{管理対象|かんりたいしょう}である「<strong>ソフトウェア{構成品目|こうせいひんもく}（SCI）</strong>」の{組|く}み{合|あ}わせを{体系化|たいけいか}・{管理|かんり}します。❷ <strong>{変更管理|へんこうかんり}</strong>は、{変更要求|へんこうようきゅう}の{受理|じゅり}〜{確認|かくにん}を{行|おこな}い、(1)「{変更履歴|へんこうりれき}」「{構成情報|こうせいじょうほう}」の{記録|きろく}、(2) {品目|ひんもく}の{完全性保証|かんぜんせいほしょう}（{一貫性|いっかんせい}・{正確性|せいかくせい}）、(3) リリース{管理|かんり}と{出荷|しゅっか}（{旧|きゅう}コードも{稼働期間|かどうきかん}は{保管|ほかん}）を{行|おこな}います。",
        "<strong>4-8-2 Quản lý môi trường phát triển</strong>: Đảm bảo bản quyền (License), bảo mật dữ liệu; quản lý 4 đối tượng: (1) Tình trạng vận hành tài nguyên, (2) Dữ liệu thiết kế (lịch sử, phân quyền), (3) Phiên bản công cụ (Tool), (4) Kiểm kê bản quyền phần mềm.<br><strong>4-8-3 Quản lý cấu hình (SCM) & Thay đổi</strong>: Quản lý các hạng mục cấu hình phần mềm (SCI). Khi thay đổi: (1) Ghi lại <em>Lịch sử thay đổi</em> & <em>Thông tin cấu hình</em>, (2) Đảm bảo tính toàn vẹn của hạng mục, (3) Quản lý phát hành (Release) và lưu giữ mã nguồn cũ suốt thời gian vận hành.",
      )}
    `,
          sideHtml: () => `
      ${refBox("{進捗的|しんちょくてき}・インクリメンタル・RAD・プロダクトライン", "Evolutionary, Incremental, RAD & Product Line", "<strong>{進捗的|しんちょくてき}モデル</strong>＝バージョンアップを{繰|く}り{返|かえ}し{完成|かんせい}。<br><strong>インクリメンタル</strong>＝{段階的|だんかいてき}に{機能|きのう}を{増|ふ}やす。<br><strong>RAD</strong>＝{高機能|こうきのう}ツールで{短期間|たんきかん}・{低|てい}コスト{開発|かいはつ}。<br><strong>ソフトウェアプロダクトライン</strong>＝{共通|きょうつう}コア{資産|しさん}を{再利用|さいりよう}して{効率開発|こうりつかいはつ}。", "Evolutionary: nâng cấp dần. Incremental: thêm dần từng chức năng. RAD: dùng công cụ nhanh phát triển ngắn hạn. Product Line: tái sử dụng tài sản lõi.")}
      ${refBox("アジャイルソフトウェア{開発宣言|かいはつせんげん}（2001{年|ねん}）", "Tuyên ngôn Agile (2001)", "・プロセスやツールよりも、<strong>{個人|こじん}と{対話|たいわ}</strong><br>・{包括的|ほうかつてき}なドキュメントよりも、<strong>{動|うご}くソフトウェア</strong><br>・{契約交渉|けいやくこうしょう}よりも、<strong>{顧客|こきゃく}との{協調|きょうちょう}</strong><br>・{計画|けいかく}に{従|したが}うことよりも、<strong>{変化|へんか}への{対応|たいおう}</strong>", "Cá nhân & tương tác hơn quy trình; Phần mềm chạy được hơn tài liệu đầy đủ; Cộng tác khách hàng hơn đàm phán hợp đồng; Phản hồi thay đổi hơn bám sát kế hoạch.")}
      ${refBox("ユーザーストーリー ＆ DevOps", "User Story & DevOps", "<strong>ユーザーストーリー</strong>＝{利用者|りようしゃ}にとって{価値|かち}のあることを{簡潔|かんけつ}に{表現|ひょうげん}。<br><strong>DevOps</strong>＝Development（{開発|かいはつ}）とOperations（{運用|うんよう}）が{密接|みっせつ}に{連携|れんけい}し{迅速|じんそく}にリリースし{続|つづ}ける{体制|たいせい}。", "User Story: mô tả ngắn gọn giá trị cho người dùng. DevOps: kết hợp chặt giữa Phát triển và Vận hành để phát hành liên tục.")}
      ${refBox("コールグラフ・Web2.0・User-Agent", "Call Graph, Web2.0 & User-Agent", "<strong>コールグラフ</strong>＝関数/メソッドの{呼出|よびだ}し{依存関係|いぞんかんけい}の{図|ず}。<br><strong>Web2.0</strong>＝API{連携|れんけい}などで{新|あたら}しいサービス{構築|こうちく}。<br><strong>User-Agent</strong>＝ブラウザからWebサーバに{通知|つうち}される{環境情報|かんきょうじょうほう}。", "Call Graph: đồ thị phụ thuộc lời gọi hàm. Web2.0: kết hợp API mở. User-Agent: thông tin trình duyệt gửi lên server.")}
    `,
          quizzes: [
            {
              type: "mcq",
              qJp: "XP（エクストリームプログラミング）のプラクティスのうち、「{外部|がいぶ}からソフトウェアを{呼|よ}び{出|だ}す{方法|ほうほう}を{変更|へんこう}せずに、ソフトウェアの{中身|なかみ}（コード）を{変更|へんこう}して{改善|かいぜん}すること」はどれですか？",
              qVi: 'Thực hành nào trong XP nghĩa là "cải thiện cấu trúc bên trong mã nguồn mà không làm thay đổi hành vi/cách gọi từ bên ngoài"?',
              opts: [
                ["ペアプログラミング", "Pair Programming"],
                [
                  "テスト{駆動開発|くどうかいはつ}（TDD）",
                  "Test-Driven Development (TDD)",
                ],
                ["リファクタリング", "Refactoring"],
                [
                  "{継続的|けいぞくてき}インテグレーション（CI）",
                  "Continuous Integration (CI)",
                ],
              ],
              ans: 2,
              expJp:
                "リファクタリングは{外部|がいぶ}の{振|ふ}る{舞|ま}いを{変|か}えずに{内部構造|ないぶこうぞう}を{整理|せいり}・{改善|かいぜん}する{作業|さぎょう}です。",
              expVi:
                "Refactoring là tái cấu trúc mã nguồn bên trong để sạch đẹp hơn mà không thay đổi giao diện/hành vi bên ngoài.",
            },
            {
              type: "mcq",
              qJp: "すでに{完成|かんせい}しているソフトウェアコードを{解析|かいせき}して、その{仕組|しく}みや{仕様|しよう}などの{情報|じょうほう}を{取|と}り{出|だ}すことを{何|なん}といいますか？",
              qVi: "Việc phân tích mã nguồn phần mềm đã hoàn thành để trích xuất lại cấu trúc, đặc tả và thông tin thiết kế gọi là gì?",
              opts: [
                ["フォワードエンジニアリング", "Forward Engineering"],
                ["リバースエンジニアリング", "Reverse Engineering"],
                ["マッシュアップ", "Mashup"],
                ["プロトタイピング", "Prototyping"],
              ],
              ans: 1,
              expJp:
                "{既存|きぞん}コードから{仕様|しよう}を{抽出|ちゅうしゅつ}するのが「リバースエンジニアリング」、{逆|ぎゃく}に{仕様|しよう}からコードを{作|つく}るのが「フォワードエンジニアリング」です。",
              expVi:
                "Từ code suy ngược ra đặc tả là Reverse Engineering; từ đặc tả tạo ra code là Forward Engineering.",
            },
            {
              type: "mcq",
              qJp: "CMMIのプロセス{成熟度|せいじゅくど}レベルにおいて、「{組織|そしき}の{開発|かいはつ}ルールが{標準|ひょうじゅん}で{定義|ていぎ}されており、{安定|あんてい}して{一定水準|いっていすいじゅん}のシステムが{開発|かいはつ}できる{状態|じょうたい}」はどれですか？",
              qVi: 'Trong các cấp độ trưởng thành quy trình CMMI, trạng thái "quy tắc phát triển được định nghĩa chuẩn trong tổ chức, giúp phát triển ổn định ở mức chuẩn" là cấp độ nào?',
              opts: [
                [
                  "レベル1（{初期|しょき}の{状態|じょうたい}）",
                  "Cấp 1 (Khởi đầu)",
                ],
                [
                  "レベル2（{管理|かんり}された{状態|じょうたい}）",
                  "Cấp 2 (Được quản lý)",
                ],
                [
                  "レベル3（{定義|ていぎ}された{状態|じょうたい}）",
                  "Cấp 3 (Được định nghĩa)",
                ],
                [
                  "レベル4（{定量的|ていりょうてき}に{管理|かんり}された{状態|じょうたい}）",
                  "Cấp 4 (Quản lý định lượng)",
                ],
              ],
              ans: 2,
              expJp:
                "レベル3が「{定義|ていぎ}された{状態|じょうたい}」、レベル4が「{定量的|ていりょうてき}に{管理|かんり}された{状態|じょうたい}」、レベル5が「{最適化|さいてきか}している{状態|じょうたい}」です。",
              expVi:
                "Cấp 3 là Được định nghĩa (Defined); Cấp 4 mới bổ sung đo lường định lượng; Cấp 5 là Tối ưu hóa liên tục.",
            },
          ],
        },

        // -------------------- 4-9 章末総合演習 --------------------
        {
          id: "sec-4-9",
          code: "4-9",
          page: "Tổng hợp",
          titleJp:
            "{章末|しょうまつ}まとめ・{総合|そうごう}マッチング{演習|えんしゅう}",
          titleVi: "Tổng kết Chương 4 & Bài tập ghép nối tổng hợp",
          mainHtml: () => `
      ${subsec("4-9-1 {第|だい}4{章|しょう}の{総復習|そうふくしゅう}", "4-9-1 Ôn tập tổng hợp toàn Chương 4")}
      ${bi(
        "ここまでの「4-1 システム{開発技術|かいはつぎじゅつ}」〜「4-8 ソフトウェア{開発管理技術|かいはつかんりぎじゅつ}」の{重要|じゅうよう}キーワードを、{対話型|たいわがた}マッチング{問題|もんだい}と{確認|かくにん}クイズで{定着|ていちゃく}させましょう。",
        "Hãy củng cố lại toàn bộ từ khóa cốt lõi từ 4-1 đến 4-8 thông qua trò chơi ghép cặp thuật ngữ và câu hỏi tổng hợp dưới đây.",
      )}
      <div class="highlight-box">
        <div class="jp-text"><strong>{重要|じゅうよう}ポイントまとめ：</strong><br>
        ① {要件定義|ようけんていぎ}（DFD・E-R{図|ず}・プロトタイプ）→ ② {設計|せっけい}（{モジュール強度|もじゅーるきょうど}・{結合度|けつごうど}・UML・JIS X 25010）→ ③ {実装|じっそう}（デバッグ・{静的|せいてき}/{動的解析|どうてきかいせき}）→ ④ テスト（V{字|じ}モデル・{同値分割|どうちぶんかつ}/{限界値|げんかいち}・{網羅率|もうらりつ}・スタブ/ドライバ）→ ⑤ {導入|どうにゅう}・{受入|うけい}れ（{検収|けんしゅう}）→ ⑥ {運用|うんよう}・{保守|ほしゅ}（{予防|よぼう}/{是正|ぜせい}）→ ⑦ {管理手法|かんりしゅほう}（ウォーターフォール/アジャイル/SLCP/CMMI/SCM）</div>
        <div class="vi-text"><strong>Tóm tắt lộ trình Chương 4:</strong> ① Định nghĩa yêu cầu (DFD, E-R, Prototype) → ② Thiết kế (Độ kết dính/liên kết module, UML, JIS X 25010) → ③ Cài đặt (Debug, Phân tích tĩnh/động) → ④ Kiểm thử (Mô hình V, Phân vùng/Biên, Độ phủ, Stub/Driver) → ⑤ Triển khai & Nghiệm thu → ⑥ Vận hành & Bảo trì (Phòng ngừa/Khắc phục) → ⑦ Quản lý quy trình (Waterfall/Agile/SLCP/CMMI/SCM).</div>
      </div>
    `,
          sideHtml: () => `
      ${refBox("試験対策アドバイス", "Mẹo thi chứng chỉ IT (FE / IT Passport)", "{特|とく}に{出題頻度|しゅつだいひんど}が{高|たか}いのは「モジュールの{強度|きょうど}・{結合度|けつごうど}」「{境界値分析|きょうかいちぶんせき}」「スタブとドライバ」「アジャイル（XP・スクラム）」「V{字|じ}モデル」です。", "Các phần hay ra đề thi nhất: Độ kết dính & liên kết module, Phân tích giá trị biên, Stub & Driver, Agile (XP/Scrum), và Mô hình chữ V.")}
    `,
          matchPairs: [
            {
              leftJp: "{機能的強度|きのうてききょうど}",
              leftVi: "Kết dính chức năng",
              rightJp:
                "1つの{機能|きのう}だけを持ち{独立性|どくりつせい}{最高|さいこう}",
              rightVi: "Chỉ làm 1 nhiệm vụ, độc lập cao nhất",
            },
            {
              leftJp: "スタブ (Stub)",
              leftVi: "Stub (mô phỏng dưới)",
              rightJp:
                "トップダウンテストで{下位|かい}モジュールを{代用|だいよう}",
              rightVi: "Thay module cấp dưới trong Top-down",
            },
            {
              leftJp: "ドライバ (Driver)",
              leftVi: "Driver (mô phỏng trên)",
              rightJp:
                "ボトムアップテストで{上位|じょうい}モジュールを{代用|だいよう}",
              rightVi: "Thay module cấp trên trong Bottom-up",
            },
            {
              leftJp: "SLCP (JIS X 0160)",
              leftVi: "SLCP",
              rightJp:
                "{発注側|はっちゅうがわ}と{開発側|かいはつがわ}の{共通|きょうつう}フレーム",
              rightVi: "Khung chuẩn chung vòng đời phần mềm",
            },
            {
              leftJp: "SCM / SCI",
              leftVi: "Quản lý cấu hình",
              rightJp:
                "{構成品目|こうせいひんもく}のバージョンや{変更|へんこう}を{体系的管理|たいけいてきかんり}",
              rightVi: "Quản lý phiên bản & thay đổi hạng mục",
            },
          ],
          quizzes: [
            {
              type: "mcq",
              qJp: "V{字|じ}モデルにおいて、「システム{要件定義|ようけんていぎ}」と{直接|ちょくせつ}{対応|たいおう}するテスト{工程|こうてい}はどれですか？",
              qVi: 'Trong mô hình chữ V, giai đoạn kiểm thử nào tương ứng trực tiếp với "Định nghĩa yêu cầu hệ thống"?',
              opts: [
                ["ソフトウェアユニットテスト", "Kiểm thử đơn vị phần mềm"],
                [
                  "ソフトウェア{統合|とうごう}テスト",
                  "Kiểm thử tích hợp phần mềm",
                ],
                ["システム{統合|とうごう}テスト", "Kiểm thử tích hợp hệ thống"],
                [
                  "システム{検証|けんしょう}テスト",
                  "Kiểm thử xác minh hệ thống",
                ],
              ],
              ans: 3,
              expJp:
                "システム{要件定義|ようけんていぎ} ↔ システム{検証|けんしょう}テスト、ソフトウェア{要件定義|ようけんていぎ} ↔ システム{統合|とうごう}テスト、システム{設計|せっけい} ↔ ソフトウェア{検証|けんしょう}テストと{対応|たいおう}します。",
              expVi:
                "Đỉnh chữ V: Định nghĩa yêu cầu hệ thống tương ứng với Kiểm thử xác minh hệ thống (4-5-6).",
            },
          ],
        },
      ];

      // ============================================================
      // RENDERING & INTERACTIVE ENGINE
      // ============================================================
      const state = {
        answered: {}, // key: "secId-qIdx" -> boolean (correct)
        totalQuestions: 0,
        matchDone: {}, // key: secId -> true
      };

      function renderApp() {
        document.getElementById("brandTitle").innerHTML =
          f("{第|だい}4{章|しょう} {開発技術|かいはつぎじゅつ}") +
          " — Chương 4: Công nghệ phát triển";

        const tocList = document.getElementById("tocList");
        const mainRoot = document.getElementById("mainRoot");

        // Render Cover (Page 1)
        const cover = document.createElement("section");
        cover.className = "chapter-cover";
        cover.innerHTML = `
    <div class="cover-badge-box">${f("{第|だい}")}<span class="num">4</span>${f("{章|しょう}")}</div>
    <h1 class="cover-h1">
      <span class="jp-inline">${f("{開発技術|かいはつぎじゅつ}")}</span>
      <span class="vi-inline"> — Chương 4: Công nghệ phát triển hệ thống & phần mềm</span>
    </h1>
    <p class="cover-desc">
      <span class="jp-text">${f("{企業|きぎょう}で{運用|うんよう}するシステムを{作成|さくせい}するときの{工程|こうてい}や{開発管理技術|かいはつかんりぎじゅつ}などについて{解説|かいせつ}します。")}</span>
      <span class="vi-text">Giải thích toàn bộ quy trình xây dựng hệ thống vận hành trong doanh nghiệp và các kỹ thuật quản lý phát triển (Trang 303–348), kèm Furigana trên đầu Kanji và bài tập tương tác ngay sau mỗi mục.</span>
    </p>
    <div class="cover-toc-grid">
      ${SECTIONS.map(
        (s) => `
        <a class="cover-toc-item" href="#${s.id}">
          <span><strong>${s.code}</strong> <span class="jp-inline">${f(s.titleJp)}</span> <span class="vi-inline">(${s.titleVi})</span></span>
          <span style="color:#64748b;font-weight:600">${s.page}</span>
        </a>
      `,
      ).join("")}
    </div>
  `;
        mainRoot.appendChild(cover);

        // Count questions & render each section
        SECTIONS.forEach((sec) => {
          state.totalQuestions +=
            (sec.quizzes ? sec.quizzes.length : 0) + (sec.matchPairs ? 1 : 0);

          // TOC entry
          const li = document.createElement("li");
          li.innerHTML = `
      <a class="toc-link" href="#${sec.id}" id="toc-${sec.id}">
        <span><strong>${sec.code}</strong> ${sec.titleVi}</span>
        <span class="toc-status" id="status-${sec.id}">0/${(sec.quizzes ? sec.quizzes.length : 0) + (sec.matchPairs ? 1 : 0)}</span>
      </a>
    `;
          tocList.appendChild(li);

          // Section card
          const card = document.createElement("article");
          card.className = "section-card";
          card.id = sec.id;

          card.innerHTML = `
      <div class="section-banner">
        <div class="sec-num-box">${sec.code}</div>
        <div class="sec-title-wrap">
          <div class="sec-title-jp jp-text">${f(sec.titleJp)}</div>
          <div class="sec-title-vi vi-text">${sec.titleVi}</div>
        </div>
        <span class="page-tag">${sec.page}</span>
      </div>
      <div class="spread-grid">
        <div class="main-col">${sec.mainHtml()}</div>
        <aside class="side-col">${sec.sideHtml()}</aside>
      </div>
      <div class="quiz-section" id="quiz-wrap-${sec.id}">
        <div class="quiz-header">
          <div class="quiz-title">
            <span class="jp-inline">${f("{確認|かくにん}クイズ・{練習問題|れんしゅうもんだい}")}</span>
            <span class="vi-inline"> — Bài tập tương tác (${sec.code})</span>
          </div>
          <span class="quiz-score" id="score-${sec.id}">Đúng: 0 / ${(sec.quizzes ? sec.quizzes.length : 0) + (sec.matchPairs ? 1 : 0)}</span>
        </div>
        ${sec.matchPairs ? renderMatchGame(sec.id, sec.matchPairs) : ""}
        ${(sec.quizzes || []).map((q, qi) => renderQuizCard(sec.id, qi, q)).join("")}
      </div>
    `;
          mainRoot.appendChild(card);
        });

        bindInteractions();
        updateProgress();
      }

      function renderQuizCard(secId, qi, q) {
        return `
    <div class="q-card" data-sec="${secId}" data-qi="${qi}">
      <div class="q-prompt">
        <div class="jp-text">Q${qi + 1}. ${f(q.qJp)}</div>
        <div class="vi-text">Câu ${qi + 1}: ${q.qVi}</div>
      </div>
      <div class="q-options">
        ${q.opts
          .map(
            (opt, oi) => `
          <button type="button" class="q-opt" data-oi="${oi}" data-ans="${q.ans}">
            <div class="jp-text">${String.fromCharCode(65 + oi)}. ${f(opt[0])}</div>
            <div class="vi-text" style="border-left:none;padding-left:0;font-size:0.84rem">${opt[1]}</div>
          </button>
        `,
          )
          .join("")}
      </div>
      <div class="q-explain" id="exp-${secId}-${qi}">
        <div class="jp-text"><strong>{解説|かいせつ}：</strong>${f(q.expJp)}</div>
        <div class="vi-text"><strong>Giải thích:</strong> ${q.expVi}</div>
      </div>
    </div>
  `;
      }

      function renderMatchGame(secId, pairs) {
        const shuffledRight = [...pairs]
          .map((p, i) => ({ ...p, origIdx: i }))
          .sort(
            (a, b) => ((a.origIdx * 7 + 3) % 5) - ((b.origIdx * 7 + 3) % 5),
          );
        return `
    <div class="q-card" id="match-${secId}">
      <div class="q-prompt">
        <div class="jp-text">${f("{用語|ようご}マッチング：左と右の{正|ただ}しいペアをクリックして{結|むす}びましょう。")}</div>
        <div class="vi-text">Trò chơi ghép đôi: Chọn 1 thuật ngữ bên trái và 1 mô tả tương ứng bên phải (5 cặp).</div>
      </div>
      <div class="match-grid">
        <div class="match-col">
          ${pairs
            .map(
              (p, i) => `
            <button type="button" class="match-item match-left" data-idx="${i}">
              <div class="jp-text"><strong>${f(p.leftJp)}</strong></div>
              <div class="vi-text" style="border:none;padding:0">${p.leftVi}</div>
            </button>
          `,
            )
            .join("")}
        </div>
        <div class="match-col">
          ${shuffledRight
            .map(
              (p) => `
            <button type="button" class="match-item match-right" data-idx="${p.origIdx}">
              <div class="jp-text">${f(p.rightJp)}</div>
              <div class="vi-text" style="border:none;padding:0">${p.rightVi}</div>
            </button>
          `,
            )
            .join("")}
        </div>
      </div>
      <div class="q-explain" id="match-exp-${secId}">
        <div class="jp-text"><strong>{全問正解|ぜんもんせいかい}！</strong>すべてのキーワードを{正|ただ}しく{理解|りかい}できました。</div>
        <div class="vi-text"><strong>Xuất sắc!</strong> Bạn đã ghép chính xác toàn bộ 5 cặp thuật ngữ trọng tâm Chương 4.</div>
      </div>
    </div>
  `;
      }

      function bindInteractions() {
        // MCQ clicks
        document.querySelectorAll(".q-opt").forEach((btn) => {
          btn.addEventListener("click", () => {
            const card = btn.closest(".q-card");
            const secId = card.dataset.sec;
            const qi = card.dataset.qi;
            const key = `${secId}-${qi}`;
            if (state.answered[key] !== undefined) return; // already answered

            const chosen = Number(btn.dataset.oi);
            const ans = Number(btn.dataset.ans);
            const allBtns = card.querySelectorAll(".q-opt");
            allBtns.forEach((b) => {
              b.disabled = true;
              if (Number(b.dataset.oi) === ans) b.classList.add("correct");
            });

            const exp = document.getElementById(`exp-${secId}-${qi}`);
            if (chosen === ans) {
              state.answered[key] = true;
            } else {
              btn.classList.add("wrong");
              exp.classList.add("wrong-exp");
              state.answered[key] = false;
            }
            exp.classList.add("show");
            updateProgress();
          });
        });

        // Matching mini-game
        SECTIONS.filter((s) => s.matchPairs).forEach((sec) => {
          const box = document.getElementById(`match-${sec.id}`);
          let selLeft = null;
          let matchedCount = 0;

          box.querySelectorAll(".match-left").forEach((btn) => {
            btn.addEventListener("click", () => {
              if (btn.classList.contains("matched")) return;
              box
                .querySelectorAll(".match-left")
                .forEach((b) => b.classList.remove("selected"));
              btn.classList.add("selected");
              selLeft = btn;
            });
          });

          box.querySelectorAll(".match-right").forEach((rBtn) => {
            rBtn.addEventListener("click", () => {
              if (!selLeft || rBtn.classList.contains("matched")) return;
              if (selLeft.dataset.idx === rBtn.dataset.idx) {
                selLeft.classList.remove("selected");
                selLeft.classList.add("matched");
                rBtn.classList.add("matched");
                selLeft = null;
                matchedCount++;
                if (matchedCount === sec.matchPairs.length) {
                  state.matchDone[sec.id] = true;
                  state.answered[`${sec.id}-match`] = true;
                  document
                    .getElementById(`match-exp-${sec.id}`)
                    .classList.add("show");
                  updateProgress();
                }
              } else {
                rBtn.classList.add("shake");
                setTimeout(() => rBtn.classList.remove("shake"), 380);
              }
            });
          });
        });

        // Toolbar toggles
        const btnFuri = document.getElementById("btnFuri");
        btnFuri.addEventListener("click", () => {
          const off = document.body.classList.toggle("hide-furigana");
          btnFuri.classList.toggle("active", !off);
          btnFuri.textContent = off ? "ふりがな: OFF" : "ふりがな: ON";
        });

        const modeBtns = [
          { id: "btnModeBoth", cls: "" },
          { id: "btnModeJp", cls: "mode-jp" },
          { id: "btnModeVi", cls: "mode-vi" },
        ];
        modeBtns.forEach((m) => {
          document.getElementById(m.id).addEventListener("click", () => {
            document.body.classList.remove("mode-jp", "mode-vi");
            if (m.cls) document.body.classList.add(m.cls);
            modeBtns.forEach((x) =>
              document
                .getElementById(x.id)
                .classList.toggle("active", x.id === m.id),
            );
          });
        });
      }

      function updateProgress() {
        let totalCorrect = 0;
        let totalDone = Object.keys(state.answered).length;

        SECTIONS.forEach((sec) => {
          const totalSec =
            (sec.quizzes ? sec.quizzes.length : 0) + (sec.matchPairs ? 1 : 0);
          let secCorrect = 0;
          let secDone = 0;

          (sec.quizzes || []).forEach((_, qi) => {
            const val = state.answered[`${sec.id}-${qi}`];
            if (val !== undefined) secDone++;
            if (val === true) secCorrect++;
          });
          if (sec.matchPairs && state.matchDone[sec.id]) {
            secDone++;
            secCorrect++;
          }

          totalCorrect += secCorrect;
          const scoreEl = document.getElementById(`score-${sec.id}`);
          if (scoreEl)
            scoreEl.textContent = `Đúng: ${secCorrect} / ${totalSec}`;

          const stEl = document.getElementById(`status-${sec.id}`);
          if (stEl) {
            stEl.textContent = `${secDone}/${totalSec}`;
            stEl.classList.toggle("done", secDone === totalSec && totalSec > 0);
          }
        });

        document.getElementById("globalProgress").textContent =
          `Hoàn thành: ${totalDone}/${state.totalQuestions} (Đúng ${totalCorrect})`;
      }

      document.addEventListener("DOMContentLoaded", renderApp);
    
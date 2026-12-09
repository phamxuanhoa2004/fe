// ============== 3-5 SECURITY - PART 1 (pp. 253-262: 3-5-1, 3-5-2, 3-5-3) ==============
      window.registerChapterModule("content-3-5", [
        // ---- PAGE 253-254 (SPREAD) ----
        buildPage(
          "253-254",
          "odd",
          renderSanko([
            {
              title: "セキュリティバイデザイン / プライバシーバイデザイン",
              titleVi: "Bảo mật & Riêng tư ngay từ khâu thiết kế",
              jp: "システム{企画|きかく}・{設計|せっけい}の{段階|だんかい}から、セキュリティやプライバシー{保護|ほご}の{対策|たいさく}を{組|く}み{込|こ}んでおくこと。",
              vi: "Tích hợp sẵn biện pháp bảo mật và bảo vệ dữ liệu cá nhân ngay từ giai đoạn lập kế hoạch & thiết kế hệ thống.",
            },
            {
              title:
                "{真正性|しんせいせい} / {責任追跡性|せきにんついせきせい} / {否認防止|ひにんぼうし} / {信頼性|しんらいせい}",
              titleVi: "4 đặc tính bổ sung theo ISO/IEC 27000",
              jp: "●<strong>{真正性|しんせいせい}</strong>(Authenticity): {利用者|りようしゃ}やシステムが{間違|まちが}いなく{本人|ほんにん}であることを{保証|ほしょう}。●<strong>{責任追跡性|せきにんついせきせい}</strong>(Accountability): {行動|こうどう}・{動作|どうさ}を{一意|いちい}に{追跡|ついせき}できる。●<strong>{否認防止|ひにんぼうし}</strong>(Non-Repudiation): あとになって{否定|ひてい}されないよう{保証|ほしょう}。●<strong>{信頼性|しんらいせい}</strong>(Reliability): {一貫|いっかん}して{期待|きたい}した{結果|けっか}を{導|みちび}く。",
              vi: "Ngoài CIA, ISO/IEC 27000 còn định nghĩa: Tính xác thực (Authenticity), Tính giải trình (Accountability), Tính chống chối bỏ (Non-Repudiation), Tính tin cậy (Reliability).",
            },
            {
              title: "OECD / {情報|じょうほう}セキュリティインシデント",
              titleVi: "OECD & Sự cố bảo mật thông tin",
              jp: "<strong>OECD</strong>: {経済協力開発機構|けいざいきょうりょくかいはつきこう}。<strong>{情報|じょうほう}セキュリティインシデント</strong>: ネットワークへの{不正侵入|ふせいしんにゅう}や{情報漏|じょうほうろう}えいなどの{事件|じけん}・{事故|じこ}のこと。",
              vi: "Sự cố bảo mật là các vụ xâm nhập trái phép, rò rỉ dữ liệu gây thiệt hại thực tế.",
            },
          ]),
          `
    <div class="section-banner">
      <div class="section-num-box">3-5</div>
      <div class="section-title-box">
        <h2>セキュリティ</h2>
        <div class="vi-text" style="border:none;padding:0;font-weight:700;">Bảo mật thông tin (Security)</div>
      </div>
    </div>

    <div class="sub-h3">3-5-1 ${parseRuby("{情報|じょうほう}セキュリティ")} <span class="vi-text" style="border:none;font-size:0.82em;">(An toàn thông tin)</span></div>
    ${renderBilingual("「{情報|じょうほう}セキュリティ」とは、{企業|きぎょう}や{組織|そしき}の{大切|たいせつ}な{資産|しさん}である{情報|じょうほう}を、{安全|あんぜん}な{状態|じょうたい}となるように{守|まも}ることです。", "“An toàn thông tin” là việc bảo vệ tài sản thông tin quan trọng của doanh nghiệp/tổ chức luôn ở trạng thái an toàn.")}

    <div class="h4-num"><span class="circle-num">1</span><span>${parseRuby("{情報|じょうほう}セキュリティの{目的|もくてき}と{考|かんが}え{方|かた}")} <span class="vi-text" style="border:none;font-weight:600;">(Mục đích và 3 yếu tố cốt lõi CIA)</span></span></div>
    ${renderTable(
      ["{要素|ようそ} (CIA)", "{説明|せつめい}"],
      ["Yếu tố (CIA)", "Giải thích"],
      [
        [
          { jp: "{機密性|きみつせい}<br>(Confidentiality)", vi: "Tính bí mật" },
          {
            jp: "アクセスを{許可|きょか}された{者|もの}だけが、{確実|かくじつ}に{情報|じょうほう}にアクセスできること。",
            vi: "Chỉ những người được cấp phép mới có thể truy cập thông tin.",
          },
        ],
        [
          { jp: "{完全性|かんぜんせい}<br>(Integrity)", vi: "Tính toàn vẹn" },
          {
            jp: "{情報|じょうほう}および{処理方法|しょりほうほう}が{正確|せいかく}であり、{完全|かんぜん}である{状態|じょうたい}に{保|たも}たれていること。",
            vi: "Thông tin và phương pháp xử lý luôn chính xác, không bị sửa đổi sai lệch.",
          },
        ],
        [
          { jp: "{可用性|かようせい}<br>(Availability)", vi: "Tính sẵn sàng" },
          {
            jp: "{認可|にんか}された{利用者|りようしゃ}が{必要|ひつよう}なときに、{情報|じょうほう}および{関連|かんれん}する{資産|しさん}に{確実|かくじつ}にアクセスできること。",
            vi: "Người dùng hợp lệ có thể truy cập thông tin và hệ thống bất cứ khi nào cần thiết.",
          },
        ],
      ],
    )}

    <div class="h4-num"><span class="circle-num">2</span><span>OECDセキュリティガイドライン <span class="vi-text" style="border:none;font-weight:600;">(9 nguyên tắc hướng dẫn của OECD)</span></span></div>
    ${renderBilingual("9つの{原則|げんそく}：①{認識|にんしき}の{原則|げんそく}、②{責任|せきにん}の{原則|げんそく}、③{対応|たいおう}の{原則|げんそく}、④{倫理|りんり}の{原則|げんそく}、⑤{民主主義|みんしゅしゅぎ}の{原則|げんそく}、⑥リスクアセスメントの{原則|げんそく}、⑦セキュリティの{設計及|せっけいおよ}び{実装|じっそう}の{原則|げんそく}、⑧セキュリティマネジメントの{原則|げんそく}、⑨{再評価|さいひょうか}の{原則|げんそく}。", "9 nguyên tắc: Nhận thức, Trách nhiệm, Phản ứng kịp thời, Đạo đức, Dân chủ, Đánh giá rủi ro, Thiết kế & triển khai bảo mật, Quản trị bảo mật, Tái đánh giá định kỳ.")}

    <div class="h4-num"><span class="circle-num">3</span><span>${parseRuby("{情報|じょうほう}セキュリティの{重要性|じゅうようせい}")} <span class="vi-text" style="border:none;font-weight:600;">(Sự hình thành Rủi ro)</span></span></div>
    <div class="red-box" style="text-align:center;font-weight:700;">
      価値のある情報資産 (Tài sản thông tin) ＋ 脅威 (Mối đe dọa) ＋ 脆弱性 (Lỗ hổng) ＝ リスクの顕在化 (Rủi ro xảy ra)
    </div>
    `,
        ),

        // ---- PAGE 255-256 (SPREAD) ----
        buildPage(
          "255-256",
          "even",
          renderSanko([
            {
              title: "ビジネスメール{詐欺|さぎ} (BEC) / サラミ{法|ほう}",
              titleVi: "Lừa đảo email doanh nghiệp & Phương pháp Salami",
              jp: "<strong>BEC</strong>: {取引先|とりひきさき}や{自社|じしゃ}の{経営者|けいえいしゃ}などを{装|よそお}って{振込先口座|ふりこみさきこうざ}を{変更|へんこう}させて{騙|だま}し{取|と}る。<br><strong>サラミ{法|ほう}</strong>: {気付|きづ}かれない{程度|ていど}に{多|おお}くの{資産|しさん}から{少|すこ}しずつ{詐取|さしゅ}すること。",
              vi: "BEC giả danh đối tác/sếp để lừa chuyển khoản; Salami ăn cắp từng khoản tiền lẻ rất nhỏ trên nhiều tài khoản.",
            },
            {
              title: "シャドーIT / BYOD",
              titleVi: "Shadow IT & BYOD",
              jp: "<strong>シャドーIT</strong>: {従業員|じゅうぎょういん}が{私物|しぶつ}機器を{企業側|きぎょうがわ}の{許可|きょか}を{得|え}ずに{業務|ぎょうむ}で{使用|しよう}。<br><strong>BYOD</strong>(Bring Your Own Device): {私物|しぶつ}端末を{会社|かいしゃ}の{ルール下|るーるか}で{業務|ぎょうむ}に{使|つか}う。",
              vi: "Shadow IT là tự ý dùng thiết bị/app cá nhân không phép; BYOD là dùng thiết bị cá nhân làm việc theo chính sách cho phép.",
            },
            {
              title:
                "バグ / セキュリティホール / {状況的犯罪予防|じょうきょうてきはんざいよぼう}",
              titleVi: "Bug, Security Hole & Phòng ngừa theo tình huống",
              jp: "<strong>バグ</strong>: プログラムの{誤|あやま}り。<strong>セキュリティホール</strong>: ソフトウェア上のセキュリティの{脆弱性|ぜいじゃくせい}。",
              vi: "Lỗ hổng bảo mật phát sinh do lỗi thiết kế/lập trình phần mềm.",
            },
          ]),
          `
    <div class="h4-num"><span class="circle-num">4</span><span>${parseRuby("{脅威|きょうい}")} / <span class="circle-num">5</span> ${parseRuby("{脆弱性|ぜいじゃくせい}")} <span class="vi-text" style="border:none;font-weight:600;">(Mối đe dọa &amp; Lỗ hổng - Trang 255)</span></span></div>
    ${renderTable(
      [
        "{分類|ぶんるい}",
        "{脅威|きょうい} ({直接|ちょくせつ}の{要因|よういん})",
        "{脆弱性|ぜいじゃくせい} ({受|う}け{入|い}れてしまう{弱点|じゃくてん})",
      ],
      ["Phân loại", "Mối đe dọa (Threat)", "Lỗ hổng (Vulnerability)"],
      [
        [
          { jp: "{人的|じんてき}", vi: "Con người" },
          {
            jp: "{誤操作|ごそうさ}、{紛失|ふんしつ}、{内部不正|ないぶふせい}、ソーシャルエンジニアリング({心理的|しんりてき}な{隙|すき}を{突|つ}く)。",
            vi: "Thao tác nhầm, làm mất, nội gián, lừa đảo tâm lý (Social Engineering).",
          },
          {
            jp: "{行動規範|こうどうきはん}の{徹底|てってい}や{職務分掌|しょくむぶんしょう}が{整備|せいび}されていない{状態|じょうたい}。",
            vi: "Chưa có quy tắc hành xử, thiếu phân tách nhiệm vụ.",
          },
        ],
        [
          { jp: "{技術的|ぎじゅつてき}", vi: "Kỹ thuật" },
          {
            jp: "クラッキング({不正|ふせい}アクセス、{改|かい}ざん、DoS)、マルウェア。",
            vi: "Tin tặc xâm nhập trái phép, phá hoại, mã độc.",
          },
          {
            jp: "ウイルス{対策|たいさく}の{未導入|みどうにゅう}、バグ・セキュリティホールの{放置|ほうち}。",
            vi: "Chưa cài diệt virus, chưa vá lỗi phần mềm.",
          },
        ],
        [
          { jp: "{物理的|ぶつりてき}", vi: "Vật lý" },
          {
            jp: "{自然災害|しぜんさいがい}({水害|すいがい}・{火災|かさい}・{地震|じしん})、{破壊行為|はかいこうい}、{盗難|とうなん}。",
            vi: "Thiên tai, cháy nổ, phá hoại, trộm cắp.",
          },
          {
            jp: "{自然災害|しぜんさいがい}や{不正侵入|ふせいしんにゅう}への{対策|たいさく}ができていない{状態|じょうたい}。",
            vi: "Không có khóa cửa, camera, chống cháy, chống ngập.",
          },
        ],
      ],
    )}

    <div class="h4-num"><span class="circle-num">6</span><span>${parseRuby("{不正|ふせい}のメカニズムと{攻撃者|こうげきしゃ}")} <span class="vi-text" style="border:none;font-weight:600;">(Cơ chế gian lận &amp; Kẻ tấn công - Trang 255–257)</span></span></div>
    ${renderBilingual(
      "(1) <strong>{不正|ふせい}のトライアングル</strong>(Tam giác gian lận của Cressey): ①{機会|きかい}(Cơ hội: ai cũng biết chỗ để chìa khóa) ＋ ②{動機|どうき}(Động cơ: túng thiếu/áp lực) ＋ ③{正当化|せいとうか}(Tự biện minh: “chỉ mượn tạm chút”).<br>(2) <strong>{攻撃者|こうげきしゃ}の{種類|しゅるい}</strong>: ハッカー({善悪|ぜんあく}の{区別|くべつ}なく{高|たか}い{技術|ぎじゅつ}を{持|も}つ{者|もの})、クラッカー({悪用|あくよう}する{者|もの})、スクリプトキディ({他人|たにん}のツールを{使|つか}う{未熟|みじゅく}な{者|もの})、ボットハーダー(ボットネットを{操|あやつ}る{者|もの})、{内部関係者|ないぶかんけいしゃ}、{愉快犯|ゆかいはん}、{詐欺犯|さぎはん}、{故意犯|こいはん}。<br>(3) <strong>{攻撃|こうげき}の{動機|どうき}</strong>: {金銭奪取|きんせんだっしゅ}、ハクティビズム({政治的主張|せいじてきしゅちょう}・アノニマス等)、サイバーテロリズム。",
      "Tam giác gian lận xảy ra khi hội tụ đủ 3 yếu tố: Cơ hội + Động cơ + Tự biện minh. Các loại kẻ tấn công gồm Hacker, Cracker (kẻ phá hoại), Script Kiddie (dùng tool có sẵn), Bot Herder, Nội gián... với động cơ chiếm đoạt tiền, chính trị (Hacktivism), khủng bố mạng.",
    )}
    `,
        ),

        // ---- PAGE 257-258 (SPREAD) ----
        buildPage(
          "257-258",
          "odd",
          renderSanko([
            {
              title: "ダークウェブ / サイバー{空間|くうかん}",
              titleVi: "Dark Web & Không gian mạng",
              jp: "<strong>ダークウェブ</strong>: {専用|せんよう}ソフトウェアを{利用|りよう}しないと{接続|せつぞく}できないWebサイト群。{匿名化|とくめいか}され{追跡|ついせき}が{困難|こんなん}。",
              vi: "Dark Web đòi hỏi phần mềm chuyên dụng (như Tor), ẩn danh danh tính và hay bị dùng cho hoạt động phi pháp.",
            },
            {
              title: "C&Cサーバ / ルート{権限|けんげん}",
              titleVi: "Máy chủ C&C & Quyền Root",
              jp: "<strong>C&Cサーバ</strong>(Command and Control Server): ゾンビコンピュータに{命令|めいれい}を{出|だ}す{司令塔|しれいとう}サーバ。<br><strong>ルート{権限|けんげん}</strong>: {管理者権限|かんりしゃけんげん}。",
              vi: "Máy chủ C&C điều khiển từ xa mạng máy tính ma (Botnet); Root là quyền quản trị tối cao trên hệ thống.",
            },
          ]),
          `
    <div class="sub-h3">3-5-2 マルウェア・${parseRuby("{不正|ふせい}")}プログラム <span class="vi-text" style="border:none;font-size:0.82em;">(Mã độc &amp; Phần mềm độc hại - Trang 257–258)</span></div>
    <div class="h4-num"><span class="circle-num">1</span><span>コンピュータウイルスの${parseRuby("{定義|ていぎ}")} <span class="vi-text" style="border:none;font-weight:600;">(Định nghĩa Virus theo Bộ Kinh tế Nhật Bản)</span></span></div>
    ${renderBilingual("{経済産業省|けいざいさんぎょうしょう}の基準では、{次|つぎ}の3つの{機能|きのう}のうち{少|すく}なくとも1つ{以上|いじょう}を持つもの：①{自己伝染機能|じこでんせんきのう}（{自|みずか}らをコピーし{他|ほか}へ{伝染|でんせん}）、②{潜伏機能|せんぷくきのう}（{条件|じょうけん}が{満|み}たされるまで{潜伏|せんぷく}）、③{発病機能|はつびょうきのう}（データ{破壊|はかい}など{意図|いと}しない{動作|どうさ}）。", "Virus phải có ít nhất 1 trong 3 chức năng: ① Tự lây lan, ② Ẩn náu chờ thời điểm kích hoạt, ③ Phát bệnh (phá dữ liệu/chạy lệnh ngoài ý muốn).")}

    <div class="h4-num"><span class="circle-num">2</span><span>マルウェア・${parseRuby("{不正|ふせい}")}プログラムの${parseRuby("{種類|しゅるい}")} <span class="vi-text" style="border:none;font-weight:600;">(Các loại mã độc phổ biến)</span></span></div>
    ${renderTable(
      ["{種類|しゅるい}", "{説明|せつめい}"],
      ["Loại mã độc", "Giải thích"],
      [
        [
          { jp: "マクロウイルス", vi: "Macro Virus" },
          {
            jp: "ワープロや{表計算|ひょうけいさん}ソフトのマクロ{機能|きのう}を{悪用|あくよう}し、{文書|ぶんしょ}ファイルを{開|ひら}くことで{感染|かんせん}する。",
            vi: "Lợi dụng tính năng Macro của Word/Excel, lây khi mở tệp tài liệu.",
          },
        ],
        [
          { jp: "ワーム", vi: "Sâu máy tính (Worm)" },
          {
            jp: "ネットワークを{介|かい}して{単独|たんどく}で{次々|つぎつぎ}と{自己増殖|じこぞうしょく}して{拡散|かくさん}し、ネットワークにも{負荷|ふか}をかける。",
            vi: "Tự nhân bản và lan truyền độc lập qua mạng (không cần vật chủ) gây nghẽn mạng.",
          },
        ],
        [
          { jp: "ボット (BOT)", vi: "Bot / Botnet" },
          {
            jp: "{感染|かんせん}したPCを{遠隔操作|えんかくそうさ}(ゾンビコンピュータ)し、{一斉|いっせい}にスパム{送信|そうしん}やDoS{攻撃|こうげき}を{行|おこな}う。{集団|しゅうだん}を「ボットネット」という。",
            vi: "Biến máy nhiễm thành máy tính ma (Zombie) để máy chủ C&C điều khiển từ xa (RAT).",
          },
        ],
        [
          { jp: "トロイの{木馬|もくば}", vi: "Trojan Horse" },
          {
            jp: "{有用|ゆうよう}なプログラムを{装|よそお}い、{実行|じっこう}すると{内部|ないぶ}からデータ{破壊|はかい}や{情報盗聴|じょうほうとうちょう}を{行|おこな}う({自己伝染|じこでんせん}はしない)。",
            vi: "Ngụy trang thành phần mềm hữu ích để lừa người dùng cài; không tự lây lan.",
          },
        ],
        [
          { jp: "スパイウェア", vi: "Spyware" },
          {
            jp: "{利用者|りようしゃ}に{気付|きづ}かれないように、PC{内|ない}からインターネットに{個人情報|こじんじょうほう}などを{送|おく}り{出|だ}す。",
            vi: "Thu thập lén lút thông tin cá nhân, mật khẩu gửi ra ngoài.",
          },
        ],
        [
          { jp: "ランサムウェア", vi: "Ransomware (Mã độc tống tiền)" },
          {
            jp: "PCの{操作|そうさ}をロックしたりファイルを{暗号化|あんごうか}したりして{使|つか}えなくし、{復旧|ふっきゅう}と{引|ひ}き{換|か}えに{身代金|みのしろきん}を{要求|ようきゅう}する。",
            vi: "Mã hóa tệp tin hoặc khóa máy rồi đòi tiền chuộc (thường qua tiền ảo).",
          },
        ],
        [
          { jp: "キーロガー", vi: "Keylogger" },
          {
            jp: "キーボードからの{入力内容|にゅうりょくないよう}を{記録|きろく}してIDやパスワードを{盗|ぬす}む。",
            vi: "Ghi lại toàn bộ phím bấm để đánh cắp mật khẩu, số thẻ.",
          },
        ],
        [
          { jp: "バックドア", vi: "Backdoor (Cửa hậu)" },
          {
            jp: "{通常|つうじょう}の{認証|にんしょう}を{経由|けいゆ}せず、{攻撃者|こうげきしゃ}がいつでも{再侵入|さいしんにゅう}できるように{仕込|しこ}む{裏口|うらぐち}。",
            vi: "Cửa hậu cài sẵn để tin tặc quay lại xâm nhập mà không cần đăng nhập.",
          },
        ],
        [
          { jp: "ルートキット (rootkit)", vi: "Rootkit" },
          {
            jp: "{侵入後|しんにゅうご}にルート{権限|けんげん}を{奪|うば}い、{侵入|しんにゅう}の{痕跡|こんせき}(ログ等)を{削除|さくじょ}するツール群。",
            vi: "Bộ công cụ chiếm quyền Root và xóa sạch dấu vết xâm nhập.",
          },
        ],
        [
          {
            jp: "{偽|にせ}セキュリティ{対策|たいさく}ソフト",
            vi: "Phần mềm diệt virus giả mạo",
          },
          {
            jp: "「ウイルスに{感染|かんせん}しました」と{偽警告|にせけいこく}を{出|だ}して{有償版|ゆうしょうばん}の{代金|だいきん}を{騙|だま}し{取|と}る。",
            vi: "Báo nhiễm virus giả để lừa người dùng trả tiền mua bản trả phí.",
          },
        ],
      ],
    )}
    `,
        ),

        // ---- PAGE 259-262 (SPREAD) ----
        buildPage(
          "259-262",
          "even",
          renderSanko([
            {
              title: "サイバーキルチェーン",
              titleVi: "Chuỗi tấn công Cyber Kill Chain",
              jp: "①{偵察|ていさつ} → ②{武器化|ぶきか} → ③{配送|はいそう} → ④{攻撃|こうげき} → ⑤インストール → ⑥{遠隔操作|えんかくそうさ} → ⑦{目的|もくてき}の{実行|じっこう}の7{段階|だんかい}。",
              vi: "7 giai đoạn của một cuộc tấn công có chủ đích từ trinh sát đến đạt mục tiêu.",
            },
            {
              title: "ICMP / スパムメール",
              titleVi: "ICMP & Thư rác (Spam)",
              jp: "<strong>ICMP</strong>: IPパケットによる{通信状態|つうしんじょうたい}を{通知|つうち}(pingやSmurf{攻撃|こうげき}で{利用|りよう})。<strong>スパム</strong>: {無差別大量送信|むさべつたいりょうそうしん}メール。",
              vi: "ICMP nằm ở tầng mạng (Lớp 3 OSI).",
            },
            {
              title: "{中間者攻撃|ちゅうかんしゃこうげき} (MITM)",
              titleVi: "Tấn công người đứng giữa (MITM)",
              jp: "AとBの{通信|つうしん}の{間|あいだ}に{割|わ}り{込|こ}み、双方に{気付|きづ}かれず{盗聴|とうちょう}・{改|かい}ざんする(Man-in-the-middle)。",
              vi: "Chặn giữa hai bên giao tiếp để nghe lén hoặc sửa nội dung.",
            },
            {
              title: "XSS / CSRF / ワンクリック{詐欺|さぎ}",
              titleVi: "XSS, CSRF & Lừa đảo 1 chạm",
              jp: "<strong>XSS</strong>: Cross Site Scripting。<strong>CSRF</strong>: Cross Site Request Forgeries。<strong>ワンクリック{詐欺|さぎ}</strong>: {画像|がぞう}や{文字|もじ}をクリックしただけで{高額請求画面|こうがくせいきゅうがめん}を{出|だ}す。",
              vi: "XSS chèn mã độc hại vào trình duyệt nạn nhân; CSRF lợi dụng phiên đăng nhập sẵn của nạn nhân để gửi lệnh trái phép.",
            },
          ]),
          `
    <div class="sub-h3">3-5-3 サイバー${parseRuby("{攻撃手法|こうげきしゅほう}")} <span class="vi-text" style="border:none;font-size:0.82em;">(Các phương pháp tấn công mạng - Trang 259–262)</span></div>

    <div class="h4-num"><span class="circle-num">1</span><span>パスワードクラック${parseRuby("{攻撃|こうげき}")} <span class="vi-text" style="border:none;font-weight:600;">(Tấn công dò mật khẩu)</span></span></div>
    ${renderTable(
      ["{攻撃|こうげき}", "{説明|せつめい}"],
      ["Hình thức", "Giải thích"],
      [
        [
          {
            jp: "{総当|そうあ}たり(ブルートフォース){攻撃|こうげき}",
            vi: "Tấn công vét cạn (Brute Force)",
          },
          {
            jp: "すべての{文字|もじ}の{組合|くみあわ}せを{順番|じゅんばん}に{試|ため}す。パスワードを{固定|こてい}しIDを{総当|そうあ}たりするのは「リバースブルートフォース{攻撃|こうげき}」。",
            vi: "Thử mọi tổ hợp ký tự. Cố định 1 mật khẩu phổ biến để thử hàng loạt ID gọi là Reverse Brute Force.",
          },
        ],
        [
          { jp: "{辞書攻撃|じしょこうげき}", vi: "Tấn công từ điển" },
          {
            jp: "{辞書|じしょ}に{掲載|けいさい}されている{単語|たんご}やパスワードとして{使|つか}われやすい{単語|たんご}リストを{順番|じゅんばん}に{試|ため}す。",
            vi: "Thử các từ khóa có nghĩa trong từ điển mật khẩu.",
          },
        ],
        [
          {
            jp: "パスワードリスト{攻撃|こうげき}",
            vi: "Tấn công danh sách mật khẩu (Credential Stuffing)",
          },
          {
            jp: "他サイトから{流出|りゅうしゅつ}したID・パスワードのリストを{使|つか}って、{別|べつ}のWebサイトへログインを{試|ため}みる({使|つか}い{回|まわ}しを{狙|ねら}う)。",
            vi: "Lấy cặp ID/Pass lộ từ web này thử đăng nhập sang web khác do thói quen dùng chung mật khẩu.",
          },
        ],
      ],
    )}

    <div class="h4-num"><span class="circle-num">2</span><span>${parseRuby("{標的型攻撃|ひょうてきがたこうげき}")} <span class="vi-text" style="border:none;font-weight:600;">(Tấn công có chủ đích - Targeted Attack)</span></span></div>
    ${renderTable(
      ["{攻撃|こうげき}", "{説明|せつめい}"],
      ["Loại", "Giải thích"],
      [
        [
          { jp: "APT{攻撃|こうげき}", vi: "Tấn công APT (Kiên trì nâng cao)" },
          {
            jp: "{特定|とくてい}の{組織|そしき}を{狙|ねら}い{気付|きづ}かれないよう{長期間|ちょうきかん}{執拗|しつよう}に{行|おこな}う({標的型諜報攻撃|ひょうてきがたちょうほうこうげき})。",
            vi: "Advanced Persistent Threat: tấn công dai dẳng, tinh vi nhằm đánh cắp bí mật.",
          },
        ],
        [
          {
            jp: "{水飲|みずの}み{場型攻撃|ばがたこうげき}",
            vi: "Tấn công hố nước (Watering Hole)",
          },
          {
            jp: "{標的|ひょうてき}がよくアクセスするWebサイトを{改|かい}ざんしてマルウェアを{仕込|しこ}み、{アクセス|あくせす}を{待|ま}って{感染|かんせん}させる。",
            vi: "Gài mã độc lên trang web mà mục tiêu thường xuyên ghé thăm.",
          },
        ],
        [
          {
            jp: "やり{取|と}り{型攻撃|がたこうげき}",
            vi: "Tấn công tương tác dần",
          },
          {
            jp: "メールなどで{複数回|ふくすうかい}やり{取|と}りして{相手|あいて}を{油断|ゆだん}させてから{攻撃|こうげき}する。",
            vi: "Trao đổi email qua lại nhiều lần tạo lòng tin rồi mới gửi tệp/link độc.",
          },
        ],
      ],
    )}

    <div class="h4-num"><span class="circle-num">3</span><span>サービス${parseRuby("{妨害攻撃|ぼうがいこうげき}")} (DoS/DDoS) &amp; <span class="circle-num">4</span> なりすまし <span class="vi-text" style="border:none;font-weight:600;">(Từ chối dịch vụ &amp; Giả mạo)</span></span></div>
    ${renderBilingual(
      "● <strong>DoS/DDoS{攻撃|こうげき}</strong>: {大量|たいりょう}のパケットを{送|おく}りサーバを{停止|ていし}させる(ICMP Flood、送信元を偽装しブロードキャストするSmurf{攻撃|こうげき}、多数のゾンビPCから一斉攻撃するDDoS、メールを大量に送り付けるメールボム)。<br>" +
        "● <strong>なりすまし</strong>: セッションハイジャック(TCPセッションID{奪取|だっしゅ})、{踏|ふ}み{台|だい}({第三者中継|だいさんしゃちゅうけい}/オープンリレー)、IPスプーフィング({送信元|そうしんもと}IP{偽装|ぎそう})、DNSキャッシュポイズニング({偽|にせ}IPをキャッシュさせる)、MITB{攻撃|こうげき}(ブラウザ{乗|の}っ{取|と}り)、SEOポイズニング({検索上位|けんさくじょうい}に{悪意|あくい}あるサイトを{並|なら}べる)。",
      "DoS làm sập dịch vụ (DDoS huy động mạng botnet tấn công đồng loạt). Các kiểu giả mạo gồm chiếm Session ID, mượn máy chủ làm bàn đạp, giả mạo IP nguồn, đầu độc bộ nhớ đệm DNS, MITB chiếm quyền trình duyệt và SEO Poisoning.",
    )}

    <div class="h4-num"><span class="circle-num">5</span><span>${parseRuby("{不正|ふせい}")}なスクリプト・${parseRuby("{命令|めいれい}")} &amp; <span class="circle-num">6</span> その{他|た}の${parseRuby("{攻撃|こうげき}")} <span class="vi-text" style="border:none;font-weight:600;">(Tấn công Web, Tiêm lệnh &amp; Tấn công khác - Trang 261–262)</span></span></div>
    ${renderTable(
      ["{攻撃|こうげき}", "{説明|せつめい}"],
      ["Tên tấn công", "Cơ chế"],
      [
        [
          { jp: "クロスサイトスクリプティング (XSS)", vi: "XSS" },
          {
            jp: "Webサイトに{悪意|あくい}あるスクリプトを{埋|う}め{込|こ}み、{閲覧者|えつらんしゃ}のブラウザで{実行|じっこう}させCookie等を{盗|ぬす}み{出|だ}す。",
            vi: "Chèn mã JS độc hại vào trang Web để chạy trên trình duyệt người dùng.",
          },
        ],
        [
          { jp: "クロスサイトリクエストフォージェリ (CSRF)", vi: "CSRF" },
          {
            jp: "ログイン{済|ずみ}の{利用者|りようしゃ}に{意図|いと}しないリクエスト({勝手|かって}な{買|か}い{物|もの}や{送金|そうきん}等)を{送信|そうしん}させる。",
            vi: "Lợi dụng phiên đăng nhập sẵn để lừa trình duyệt gửi yêu cầu trái ý muốn.",
          },
        ],
        [
          { jp: "SQLインジェクション", vi: "SQL Injection" },
          {
            jp: "{入力|にゅうりょく}フォームから{不正|ふせい}なSQL{文|ぶん}を{注入|ちゅうにゅう}し、データベースを{不正操作|ふせいそうさ}・{情報漏|じょうほうろう}えいさせる。",
            vi: "Chèn mã lệnh SQL qua ô nhập liệu để đọc/xóa/sửa trái phép CSDL.",
          },
        ],
        [
          { jp: "ディレクトリトラバーサル", vi: "Directory Traversal" },
          {
            jp: "ファイル{名入力|めいにゅうりょく}エリアに「../」などを{入|い}れ、{管理者が意図しない|かんりしゃがいとしない}{上位|じょうい}フォルダのファイルにアクセスする。",
            vi: "Dùng ký tự 「../」 để leo ra ngoài thư mục gốc đọc tệp nhạy cảm.",
          },
        ],
        [
          { jp: "クリックジャッキング", vi: "Clickjacking" },
          {
            jp: "{悪意|あくい}ある{透明|とうめい}なボタンを{重|かさ}ねておき、{利用者|りようしゃ}に{意図|いと}しない{操作|そうさ}をクリックさせる。",
            vi: "Đặt lớp nút bấm tàng hình đè lên nút thật để lừa người dùng bấm nhầm.",
          },
        ],
        [
          { jp: "ドライブバイダウンロード", vi: "Drive-by Download" },
          {
            jp: "Webサイトを{表示|ひょうじ}しただけで、{気付|きづ}かないうちに{不正|ふせい}なプログラムを{自動|じどう}ダウンロードさせる。",
            vi: "Chỉ cần mở trang web là tự động tải mã độc về máy.",
          },
        ],
        [
          {
            jp: "フィッシング / ゼロデイ{攻撃|こうげき}",
            vi: "Phishing & Zero-day",
          },
          {
            jp: "<strong>フィッシング</strong>: {偽|にせ}メールや{偽|にせ}サイトでID/パスワードを{盗|ぬす}む。<strong>ゼロデイ{攻撃|こうげき}</strong>: {修正|しゅうせい}パッチ{配布前|はいふまえ}の{脆弱性|ぜいじゃくせい}を{狙|ねら}う。",
            vi: "Lừa đảo giả danh ngân hàng; tấn công lỗ hổng chưa kịp phát hành bản vá.",
          },
        ],
        [
          {
            jp: "サイドチャネル{攻撃|こうげき} / バッファオーバーフロー",
            vi: "Side-channel & Buffer Overflow",
          },
          {
            jp: "<strong>サイドチャネル</strong>: {消費電力|しょうひでんりょく}や{処理時間|しょりじかん}から{暗号鍵|あんごうかぎ}を{推定|すいてい}。<strong>バッファオーバーフロー</strong>: メモリ{容量|ようりょう}を{超|こ}えるデータを{送|おく}り{不正処理|ふせいしょり}させる。",
            vi: "Đo điện năng/thời gian đoán khóa mã hóa; gửi dữ liệu tràn bộ đệm.",
          },
        ],
        [
          {
            jp: "フットプリンティング / ポートスキャン",
            vi: "Footprinting & Port Scan",
          },
          {
            jp: "{事前|じぜん}にIPやOS{情報|じょうほう}を{収集|しゅうしゅう}(フットプリンティング)し、{空|あ}いているポートを{調査|ちょうさ}(ポートスキャン)する。",
            vi: "Thu thập thông tin mục tiêu và quét các cổng dịch vụ đang mở để chuẩn bị tấn công.",
          },
        ],
      ],
    )}
    `,
        ),
      ]);
;
// ============== 3-5 SECURITY - PART 2 (pp. 263-278: 3-5-4 & 3-5-5 Part A) ==============
      window.registerChapterModule("content-3-5", [
        // ---- PAGE 263-266 (SPREAD) ----
        buildPage(
          "263-266",
          "odd",
          renderSanko([
            {
              title: "{有形資産|ゆうけいしさん}と{無形資産|むけいしさん}",
              titleVi: "Tài sản hữu hình & vô hình",
              jp: "{物理的|ぶつりてき}に{存在|そんざい}するサーバ・PC等が{有形資産|ゆうけいしさん}、{論理的|ろんりてき}な電子データ・ソフトウェア・{知識|ちしき}等が{無形資産|むけいしさん}。",
              vi: "Server/giấy tờ là hữu hình; dữ liệu điện tử/phần mềm/tri thức là vô hình.",
            },
            {
              title: "ハザードとペリル",
              titleVi: "Hazard & Peril",
              jp: "<strong>ハザード</strong>: {損失|そんしつ}を{発生|はっせい}させる{間接的要因|かんせつてきよういん}({未徹底|みてってい}やモラルハザード)。<strong>ペリル</strong>: {損失|そんしつ}の{直接的要因|ちょくせつてきよういん}({情報漏|じょうほうろう}えいやマルウェア{感染|かんせん})。",
              vi: "Hazard là yếu tố gián tiếp làm tăng rủi ro; Peril là nguyên nhân trực tiếp gây tổn thất.",
            },
            {
              title: "残留リスク / リスク所有者",
              titleVi: "Rủi ro tồn dư & Chủ sở hữu rủi ro",
              jp: "<strong>{残留|ざんりゅう}リスク</strong>: リスク{対応後|たいおうご}に{残|のこ}るリスク。<strong>リスク{所有者|しょゆうしゃ}</strong>: {該当|がいとう}リスクを{管理|かんり}し{対応|たいおう}する{責任|せきにん}を{持|も}つ{者|もの}。",
              vi: "Rủi ro tồn dư là phần rủi ro còn lại sau khi đã áp dụng biện pháp ứng phó.",
            },
            {
              title: "BCM / コンティンジェンシープラン",
              titleVi: "Quản trị liên tục kinh doanh (BCM)",
              jp: "<strong>BCM</strong>(Business Continuity Management): {不測時|ふそくじ}の{事業継続|じぎょうけいぞく}のためのマネジメントサイクル。<strong>コンティンジェンシープラン</strong>: {緊急時対応計画|きんきゅうじたいおうけいかく}。",
              vi: "BCM dùng Kế hoạch ứng phó khẩn cấp (Contingency Plan) và Kế hoạch phục hồi (Disaster Recovery) để duy trì hoạt động khi có thảm họa/tấn công.",
            },
          ]),
          `
    <div class="sub-h3">3-5-4 ${parseRuby("{情報|じょうほう}セキュリティ{管理|かんり}")} <span class="vi-text" style="border:none;font-size:0.82em;">(Quản trị an toàn thông tin - Trang 263–266)</span></div>
    <div class="h4-num"><span class="circle-num">1</span><span>${parseRuby("{情報資産|じょうほうしさん}の{管理|かんり}")} &amp; <span class="circle-num">2</span> リスクマネジメント <span class="vi-text" style="border:none;font-weight:600;">(Quản lý tài sản &amp; Quản trị rủi ro)</span></span></div>
    ${renderBilingual("{組織|そしき}の{情報資産|じょうほうしさん}を「{情報資産台帳|じょうほうしさんだいちょう}」に{記載|きさい}し、{機密性|きみつせい}・{完全性|かんぜんせい}・{可用性|かようせい}の3{側面|そくめん}で{分類|ぶんるい}します。", "Lập Sổ đăng ký tài sản thông tin và phân loại theo 3 khía cạnh CIA.")}
    ${renderSteps([
      {
        num: 1,
        titleJp: "リスク{特定|とくてい}",
        titleVi: "Nhận diện rủi ro (Thuộc Đánh giá rủi ro)",
        jp: "リスク{分析|ぶんせき}の{対象|たいしょう}となる{情報資産|じょうほうしさん}が、どこに、どのように{存在|そんざい}しているのかを{特定|とくてい}する。",
        vi: "Xác định tài sản thông tin đang nằm ở đâu và có nguy cơ gì.",
      },
      {
        num: 2,
        titleJp: "リスク{分析|ぶんせき}",
        titleVi: "Phân tích rủi ro (Thuộc Đánh giá rủi ro)",
        jp: "{機密性|きみつせい}・{完全性|かんぜんせい}・{可用性|かようせい}の{側面|そくめん}から{重要度|じゅうようど}をランク{付|づ}けし、{定量的|ていりょうてき}({金額換算|きんがくかんざん})または{定性的|ていせいてき}({大中小|だいしょうちゅう}・{得点法|とくてんほう})に{分析|ぶんせき}する。",
        vi: "Phân tích định lượng (tính ra tiền) hoặc định tính (cao/trung bình/thấp) để xác định mức độ rủi ro.",
      },
      {
        num: 3,
        titleJp: "リスク{評価|ひょうか}",
        titleVi: "Đánh giá rủi ro (Thuộc Đánh giá rủi ro)",
        jp: "{組織|そしき}が{定|さだ}めた「リスク{受容基準|じゅようきじゅん}」に{基|もと}づき{優先順位|ゆうせんじゅんい}を{決定|けってい}する。(1〜3が<strong>リスクアセスメント</strong>)",
        vi: "So sánh với Ngưỡng chấp nhận rủi ro để xếp thứ tự ưu tiên xử lý.",
      },
      {
        num: 4,
        titleJp: "リスク{対応|たいおう}",
        titleVi: "Ứng phó rủi ro",
        jp: "リスク{評価結果|ひょうかけっか}に{基|もと}づき、{具体|ぐたい}的{対策|たいさく}を{決定|けってい}・{実施|じっし}する。",
        vi: "Lựa chọn biện pháp ứng phó phù hợp.",
      },
    ])}

    <div class="h5-paren">(5) リスク${parseRuby("{対応|たいおう}")}と (6) リスクマトリックス <span class="vi-text" style="display:inline;border:none;">(5 cách ứng phó &amp; Ma trận rủi ro - Trang 265–266)</span></div>
    ${renderTable(
      [
        "{分類|ぶんるい}",
        "{対策|たいさく}",
        "{説明|せつめい}・マトリックス{区分|くぶん}",
      ],
      [
        "Nhóm",
        "Biện pháp",
        "Giải thích & Vị trí trên ma trận (Tần suất × Thiệt hại)",
      ],
      [
        [
          { jp: "リスクコントロール", vi: "Kiểm soát rủi ro" },
          { jp: "リスク{回避|かいひ}", vi: "Né tránh rủi ro" },
          {
            jp: "リスクが{発生|はっせい}しそうな{状況|じょうきょう}を{避|さ}ける({ネット遮断|ねっとしゃだん}・{業務廃止|ぎょうむはいし}等)。【頻度:{大|だい} × 損害:{大|だい}】",
            vi: "Ngưng hoạt động gây rủi ro (Tần suất CAO × Thiệt hại LỚN).",
          },
        ],
        [
          { jp: "", vi: "" },
          { jp: "リスク{分散|ぶんさん}", vi: "Phân tán / Giảm nhẹ" },
          {
            jp: "{資産|しさん}や{設備|せつび}を{複数|ふくすう}に{分割|ぶんかつ}し{影響|えいきょう}を{小規模|しょうきぼ}に{抑|おさ}える(リスク{低減|ていげん})。【頻度:{大|だい} × 損害:{小|しょう}】",
            vi: "Chia nhỏ hệ thống, cài đặt bảo mật để giảm thiệt hại (Tần suất CAO × Thiệt hại NHỎ).",
          },
        ],
        [
          { jp: "", vi: "" },
          { jp: "リスク{集約|しゅうやく}", vi: "Tập trung rủi ro" },
          {
            jp: "リスク要因をひとつに{集約|しゅうやく}して{専門的|せんもんてき}・{効率的|こうりつてき}に{管理|かんり}する。",
            vi: "Gom về một mối để tập trung nguồn lực bảo vệ chuyên sâu.",
          },
        ],
        [
          { jp: "リスクファイナンシング", vi: "Tài chính rủi ro" },
          { jp: "リスク{移転|いてん}", vi: "Chuyển giao rủi ro" },
          {
            jp: "{外部委託|がいぶいたく}や{保険加入|ほけんかにゅう}により{他者|たしゃ}に{責任|せきにん}を{移転|いてん}する(リスク{共有|きょうゆう})。【頻度:{小|しょう} × 損害:{大|だい}】",
            vi: "Mua bảo hiểm, thuê ngoài (Tần suất THẤP × Thiệt hại LỚN).",
          },
        ],
        [
          { jp: "", vi: "" },
          { jp: "リスク{保有|ほゆう}", vi: "Chấp nhận rủi ro" },
          {
            jp: "リスクが{小|ちい}さい{場合|ばあい}、{自|みずか}ら{責任|せきにん}・{損失|そんしつ}を{負|お}って{対処|たいしょ}する(リスク{受容|じゅよう})。【頻度:{小|しょう} × 損害:{小|しょう}】",
            vi: "Chấp nhận tự chịu nếu xảy ra (Tần suất THẤP × Thiệt hại NHỎ).",
          },
        ],
      ],
    )}
    `,
        ),

        // ---- PAGE 267-272 (SPREAD) ----
        buildPage(
          "267-272",
          "even",
          renderSanko([
            {
              title: "IDC / ディザスタリカバリ",
              titleVi: "Trung tâm dữ liệu IDC & Khôi phục thảm họa",
              jp: "<strong>IDC</strong>(Internet Data Center): サーバ等を{預|あず}かり{運用|うんよう}・{保守|ほしゅ}を{提供|ていきょう}する{専用施設|せんようしせつ}。<strong>ディザスタリカバリ</strong>: {災害|さいがい}から{復旧|ふっきゅう}する{体制|たいせい}・{仕組|しく}み。",
              vi: "Đặt máy chủ tại IDC chuyên nghiệp và sao lưu dữ liệu ở vùng địa lý xa.",
            },
            {
              title:
                "ISMS{適合性評価制度|てきごうせいひょうかせいど} / ISO/IEC 27000ファミリー",
              titleVi: "Chứng nhận ISMS & Bộ tiêu chuẩn ISO 27000",
              jp: "<strong>ISO/IEC 27001</strong>(JIS Q 27001): ISMS{要求事項|ようきゅうじこう}({認証|にんしょう}の{基準|きじゅん})。<strong>27002</strong>: ベストプラクティス。<strong>27017</strong>: クラウドサービス{向け|むけ}。",
              vi: "Doanh nghiệp lấy chứng nhận ISMS theo tiêu chuẩn ISO/IEC 27001.",
            },
            {
              title: "CISO / {内部不正防止|ないぶふせいぼうし}5{原則|げんそく}",
              titleVi: "CISO & 5 nguyên tắc chống gian lận nội bộ",
              jp: "<strong>CISO</strong>: {最高情報|さいこうじょうほう}セキュリティ{責任者|せきにんしゃ}。IPA5原則：①やりにくくする ②やると{見|み}つかる ③{割|わり}に{合|あ}わない ④その{気|き}にさせない ⑤{言|い}い{訳|わけ}させない。",
              vi: "CISO là Giám đốc An toàn thông tin.",
            },
          ]),
          `
    <div class="h4-num"><span class="circle-num">4</span><span>${parseRuby("{情報|じょうほう}セキュリティポリシー")} <span class="vi-text" style="border:none;font-weight:600;">(Chính sách an toàn thông tin 3 tầng - Trang 267–268)</span></span></div>
    ${renderBilingual(
      "{組織全体|そしきぜんたい}で{統一|とういつ}されたセキュリティ{対策|たいさく}を{明文化|めいぶんか}したもので、3{階層|かいそう}から{成|な}ります：①<strong>{情報|じょうほう}セキュリティ{基本方針|きほんほうしん}</strong>({経営|けいえい}トップの{宣言|せんげん}・{憲法|けんぽう}、{対外的|たいがいてき}アピール)、②<strong>{情報|じょうほう}セキュリティ{対策基準|たいさくきじゅん}</strong>(“何を”“どの程度”{守|まも}るかの{判断基準|はんだんきじゅん})、③<strong>{情報|じょうほう}セキュリティ{実施手順|じっしていじゅん}</strong>({具体的|ぐたいてき}な{業務マニュアル|ぎょうむまにゅある})。",
      "Gồm 3 tầng từ trên xuống dưới: ① Chính sách cơ bản (Tuyên ngôn của lãnh đạo, ít sửa đổi) → ② Tiêu chuẩn đối sách (Quy định bảo vệ cái gì ở mức nào) → ③ Quy trình thực thi (Hướng dẫn thao tác chi tiết hàng ngày).",
    )}

    <div class="h4-num"><span class="circle-num">5</span><span>ISMS ({情報|じょうほう}セキュリティマネジメントシステム) <span class="vi-text" style="border:none;font-weight:600;">(Hệ thống quản lý ISMS - Trang 268–269)</span></span></div>
    ${renderBilingual("「Plan(計画) → Do(運用) → Check(評価) → Act(改善)」のPDCAサイクルを回して組織のセキュリティ水準を継続的に改善する仕組みです。", "Vận hành theo chu trình PDCA: Plan (Lập kế hoạch & Đánh giá rủi ro) → Do (Triển khai) → Check (Kiểm tra/Đánh giá nội bộ) → Act (Khắc phục & Cải tiến).")}

    <div class="h4-num"><span class="circle-num">6</span><span>{組織|そしき}・{機関|きかん} &amp; <span class="circle-num">7</span> ${parseRuby("{評価基準|ひょうかきじゅん}")} <span class="vi-text" style="border:none;font-weight:600;">(Tổ chức &amp; Tiêu chuẩn đánh giá - Trang 270–272)</span></span></div>
    ${renderTable(
      ["{名称|めいしょう}", "{説明|せつめい}"],
      ["Tổ chức / Tiêu chuẩn", "Vai trò"],
      [
        [
          { jp: "CSIRT (シーサート) / SOC", vi: "CSIRT & SOC" },
          {
            jp: "<strong>CSIRT</strong>: インシデント{対応|たいおう}を{行|おこな}う{組織|そしき}(国内代表はJPCERT/CC)。<strong>SOC</strong>: 24{時間|じかん}365{日監視|にちかんし}・{分析|ぶんせき}を{行|おこな}う{拠点|きょてん}。",
            vi: "CSIRT ứng phó sự cố khi xảy ra; SOC trực giám sát phát hiện 24/7.",
          },
        ],
        [
          {
            jp: "NISC / IPA / CRYPTREC / NIST",
            vi: "NISC, IPA, CRYPTREC, NIST",
          },
          {
            jp: "<strong>NISC</strong>: {内閣|ないかく}サイバーセキュリティセンター。<strong>IPA</strong>: {情報処理推進機構|じょうほうしょりすいしんきこう}。<strong>CRYPTREC</strong>: {電子政府推奨暗号|でんしせいふすいしょうあんごう}の{評価|ひょうか}。<strong>NIST</strong>: {米国|べいこく}{標準技術研究所|ひょうじゅんぎじゅつけんきゅうじょ}。",
            vi: "Các cơ quan quản lý, khuyến nghị mã hóa và tiêu chuẩn quốc gia (Nhật & Mỹ).",
          },
        ],
        [
          { jp: "JVN / J-CSIP", vi: "JVN & J-CSIP" },
          {
            jp: "<strong>JVN</strong>: {脆弱性対策情報|ぜいじゃくせいたいさくじょうほう}ポータルサイト。<strong>J-CSIP</strong>: {重工|じゅうこう}・{重要|じゅうよう}インフラ{企業間|きぎょうかん}の{攻撃情報共有|こうげきじょうほうきょうゆう}。",
            vi: "Cổng thông tin lỗ hổng bảo mật Nhật Bản và liên minh chia sẻ tin tấn công hạ tầng trọng yếu.",
          },
        ],
        [
          {
            jp: "CC (ISO/IEC 15408) / JISEC / JCMVP",
            vi: "Common Criteria (ISO 15408)",
          },
          {
            jp: "IT{製品|せいひん}のセキュリティ{品質|ひんしつ}を{客観的|きゃっかんてき}に{評価|ひょうか}する{国際基準|こくさいきじゅん}。{日本|にほん}の{認証制度|にんしょうせいど}がJISEC、{暗号|あんごう}モジュール{試験|しけん}がJCMVP。",
            vi: "Chuẩn đánh giá sản phẩm IT quốc tế (Common Criteria); hệ thống chứng nhận Nhật là JISEC.",
          },
        ],
        [
          { jp: "PCI DSS / CVSS / CVE", vi: "PCI DSS, CVSS & CVE" },
          {
            jp: "<strong>PCI DSS</strong>: クレジットカード{情報保護基準|じょうほうほごきじゅん}。<strong>CVSS</strong>: {脆弱性|ぜいじゃくせい}の{深刻度評価|しんこくどひょうか}(0〜10)。<strong>CVE</strong>: {個別脆弱性|こべつぜいじゃくせい}の{共通識別番号|きょうつうしきべつばんごう}。",
            vi: "PCI DSS bảo vệ thẻ thanh toán; CVSS chấm điểm mức độ nghiêm trọng lỗ hổng; CVE cấp mã định danh lỗi.",
          },
        ],
        [
          { jp: "ペネトレーションテスト", vi: "Kiểm thử xâm nhập (PenTest)" },
          {
            jp: "{外部|がいぶ}から{実際|じっさい}に{擬似攻撃|ぎじこうげき}を{行|おこな}い、{弱点|じゃくてん}を{検出|けんしゅつ}するテスト。「{侵入テスト|しんにゅうてすと}」ともいう。",
            vi: "Thử tấn công thực tế vào hệ thống để tìm lỗ hổng thực sự.",
          },
        ],
      ],
    )}
    `,
        ),

        // ---- PAGE 273-278 (SPREAD) ----
        buildPage(
          "273-278",
          "odd",
          renderSanko([
            {
              title: "need-to-know / {特権的|とっけんてき}アクセス{権|けん}",
              titleVi: "Nguyên tắc Need-to-know & Quyền đặc quyền",
              jp: "<strong>need-to-know</strong>: {最小権限|さいしょうけんげん}で{情報|じょうほう}を{必要|ひつよう}な{人|ひと}に{必要|ひつよう}な{部分|ぶぶん}だけ{開示|かいじ}する。",
              vi: "Chỉ cấp quyền xem đúng phần thông tin cần thiết cho công việc.",
            },
            {
              title: "{多層防御|たそうぼうぎょ} / WAF / {秘匿化|ひとくか}",
              titleVi: "Phòng thủ đa lớp, WAF & Che giấu",
              jp: "<strong>{多層防御|たそうぼうぎょ}</strong>: {入口対策|いりぐちたいさく}と{出口対策|でぐちたいさく}を{両方並行実施|りょうほうへいこうじっし}。<strong>WAF</strong>: Webアプリケーションに特化したファイアウォール(XSS・SQLインジェクションに{有効|ゆうこう})。",
              vi: "Kết hợp cả chặn đầu vào lẫn giám sát đầu ra; WAF bảo vệ tầng ứng dụng Web.",
            },
            {
              title:
                "リバースプロキシ / バインド{機構|きこう} / サニタイジング",
              titleVi: "Reverse Proxy, Bind & Sanitizing",
              jp: "<strong>リバースプロキシ</strong>: {特定|とくてい}サーバへの{外部|がいぶ}アクセスを{代理中継|だいりちゅうけい}。<strong>バインド{機構|きこう}</strong>: SQL{構文|こうぶん}を{事前解析|じぜんかいせき}し{入力値|にゅうりょくち}を単なるデータとして{扱|あつか}う(SQLインジェクション{対策|たいさく})。<strong>サニタイジング</strong>: {特殊文字|とくしゅもじ}を{無害化|むがいか}。",
              vi: "Dùng Bind (Prepared Statement) để chống SQL Injection; Escaping/Sanitizing để vô hiệu hóa ký tự đặc biệt.",
            },
            {
              title: "{検疫|けんえき}ネットワーク / デジタルフォレンジックス",
              titleVi: "Mạng cách ly kiểm dịch & Điều tra số",
              jp: "<strong>{検疫|けんえき}ネットワーク</strong>: {社内|しゃない}接続{前|まえ}に{専用|せんよう}ネットワークでOS・ウイルス{定義|ていぎ}を{検査|けんさ}。<strong>デジタルフォレンジックス</strong>: {不正|ふせい}アクセス{時|じ}のログ等{証拠保全|しょうこほぜん}・{解析|かいせき}。",
              vi: "Kiểm dịch máy trước khi cho vào mạng nội bộ; điều tra chứng cứ số khi xảy ra sự cố.",
            },
          ]),
          `
    <div class="sub-h3">3-5-5 ${parseRuby("{情報|じょうほう}セキュリティ{対策|たいさく}")} <span class="vi-text" style="border:none;font-size:0.82em;">(Các biện pháp bảo mật thông tin - Trang 272–278)</span></div>
    <div class="h4-num"><span class="circle-num">1</span><span>${parseRuby("{人的|じんてき}")}セキュリティ${parseRuby("{対策|たいさく}")} <span class="vi-text" style="border:none;font-weight:600;">(Biện pháp về con người - Trang 272–273)</span></span></div>
    ${renderBilingual(
      "①{情報|じょうほう}セキュリティポリシーの{実現|じつげん}、②{情報|じょうほう}セキュリティ{啓発|けいはつ}({教育|きょういく}・{訓練|くんれん})、③アカウント・パスワード{管理|かんり}、④アクセス{管理|かんり}(need-to-know・{特権|とっけん}ID{管理|かんり})、⑤ログ{管理|かんり}({誰|だれ}が・いつ・{何|なに}をしたかを{記録|きろく})。",
      "Gồm: Hiện thực hóa chính sách, Đào tạo/diễn tập nâng cao nhận thức, Quản lý tài khoản/mật khẩu, Kiểm soát truy cập theo nguyên tắc tối thiểu, và Quản lý nhật ký (Log).",
    )}

    <div class="h4-num"><span class="circle-num">2</span><span>${parseRuby("{技術的|ぎじゅつてき}")}セキュリティ${parseRuby("{対策|たいさく}")} <span class="vi-text" style="border:none;font-weight:600;">(Biện pháp kỹ thuật - Trang 273–278)</span></span></div>
    ${renderTable(
      ["{対策|たいさく}・{技術|ぎじゅつ}", "{説明|せつめい}"],
      ["Công nghệ / Biện pháp", "Giải thích"],
      [
        [
          {
            jp: "{入口対策|いりぐちたいさく}と{出口対策|でぐちたいさく}",
            vi: "Phòng thủ Đầu vào & Đầu ra",
          },
          {
            jp: "<strong>{入口対策|いりぐちたいさく}</strong>: {不正侵入|ふせいしんにゅう}そのものを{防|ふせ}ぐ。<strong>{出口対策|でぐちたいさく}</strong>: {侵入|しんにゅう}されても{情報|じょうほう}の{外部持|がいぶも}ち{出|だ}しやC&C通信を{阻止|そし}する。",
            vi: "Kết hợp chặn xâm nhập từ ngoài (Entrance) và chặn rò rỉ/giao tiếp độc hại từ trong ra (Exit).",
          },
        ],
        [
          {
            jp: "ファイアウォール / DMZ / プロキシ",
            vi: "Firewall, DMZ & Proxy",
          },
          {
            jp: "<strong>ファイアウォール</strong>: IPやポート{番号|ばんごう}によるパケットフィルタリング。<strong>DMZ</strong>({非武装地帯|ひぶそうちたい}): {公開|こうかい}Web/メールサーバを{社内|しゃない}LANと{隔離|かくり}して{設置|せっち}。<strong>プロキシ</strong>: {社内|しゃない}からインターネットへの{通信中継|つうしんちゅうけい}・キャッシュ・URLフィルタリング。",
            vi: "DMZ cách ly các máy chủ công cộng khỏi mạng nội bộ công ty; Proxy làm trung gian bảo vệ máy khách nội bộ.",
          },
        ],
        [
          { jp: "IDS と IPS", vi: "IDS & IPS" },
          {
            jp: "<strong>IDS</strong>({侵入検知|しんにゅうけんち}): {不正|ふせい}アクセスを{検出|けんしゅつ}・{通知|つうち}(シグネチャによる{不正検出|ふせいけんしゅつ}と{通常|つうじょう}との{差異|さい}を{見|み}る{異常検出|いじょうけんしゅつ})。<strong>IPS</strong>({侵入防止|しんにゅうぼうし}): {検出|けんしゅつ}した{不正|ふせい}通信を{自動遮断|じどうしゃだん}。",
            vi: "IDS phát hiện và cảnh báo; IPS chủ động chặn đứng lưu lượng tấn công.",
          },
        ],
        [
          {
            jp: "{脆弱性管理|ぜいじゃくせいかんり} &amp; セキュアプログラミング",
            vi: "Quản lý lỗ hổng & Lập trình an toàn",
          },
          {
            jp: "OSアップデート・セキュリティパッチ{適用|てきよう}、コーディング{標準|ひょうじゅん}、ファジング({異常|いじょう}データ{入力|にゅうりょく}テスト)、バインド{機構|きこう}・エスケープ{処理|しょり}・WAF。",
            vi: "Cập nhật bản vá kịp thời; kiểm thử Fuzzing; chống SQL Injection bằng Bind và chống XSS bằng Escaping/WAF.",
          },
        ],
        [
          {
            jp: "マルウェア{対策|たいさく}ソフト",
            vi: "Phần mềm chống mã độc",
          },
          {
            jp: "①<strong>パターンマッチング{法|ほう}</strong>({既知|きち}のウイルス{定義|ていぎ}ファイルと{照合|しょうごう})、②<strong>ヒューリスティック{法|ほう}</strong>({特徴的|とくちょうてき}な{行動|こうどう}パターンから{未知|みち}も{検知|けんち})、③<strong>ビヘイビア{法|ほう}</strong>({実際|じっさい}に{実行|じっこう}して{挙動|きょどう}を{監視|かんし})。",
            vi: "3 phương pháp phát hiện: So khớp mẫu (biết trước), Heuristic (phân tích hành vi nghi ngờ), Behavior (giám sát khi chạy thực tế).",
          },
        ],
        [
          {
            jp: "{電子|でんし}メール{対策|たいさく}",
            vi: "Chống giả mạo & Spam Email",
          },
          {
            jp: "<strong>SPF</strong>(DNSのIPで{送信元|そうしんもと}{認証|にんしょう})、<strong>DKIM</strong>({デジタル署名|しょめい}で{改|かい}ざん・なりすまし{防止|ぼうし})、<strong>SMTP-AUTH</strong>({送信時|そうしんじ}ID/パスワード{認証|にんしょう})、<strong>OP25B</strong>(25{番|ばん}ポート{宛|あて}の{外部送信|がいぶそうしん}ブロック)。",
            vi: "SPF xác thực IP; DKIM ký số chống giả mạo; SMTP-AUTH xác thực người gửi; OP25B chặn spam qua cổng 25.",
          },
        ],
        [
          {
            jp: "{携帯端末対策|けいたいたんまつたいさく} (MDM)",
            vi: "Bảo mật di động & MDM",
          },
          {
            jp: "{暗証番号|あんしょうばんごう}・PIN{設定|せってい}、<strong>MDM</strong>(Mobile Device Management)による{遠隔|えんかく}ロック・ワイプ・{一括設定|いっかつせってい}。",
            vi: "Quản lý tập trung thiết bị di động công ty, hỗ trợ khóa/xóa dữ liệu từ xa khi mất.",
          },
        ],
      ],
    )}
    `,
        ),
      ]);
;
// ============== 3-5 SECURITY - PART 3 (pp. 279-294: 3-5-5B, 3-5-6 & Quiz 3-5) ==============
      window.registerChapterModule(
        "content-3-5",
        [
          // ---- PAGE 279-283 (SPREAD) ----
          buildPage(
            "279-283",
            "even",
            renderSanko([
              {
                title: "SSID / ESSIDステルス / {公衆無線|こうしゅうむせん}LAN",
                titleVi: "SSID, Ẩn SSID & Wi-Fi công cộng",
                jp: "<strong>SSID</strong>(Service Set Identifier): {無線|むせん}LANを{識別|しきべつ}する{最大|さいだい}32{文字|もじ}の{文字列|もじれつ}。<strong>SSIDステルス</strong>: ビーコンの{発信|はっしん}を{停止|ていし}して{周囲|しゅうい}に{知|し}られにくくする。",
                vi: "MACアドレスフィルタリングは許可した端末MACのみ接続許可する対策です。",
              },
              {
                title:
                  "{許可|きょか}リスト・{拒否|きょひ}リスト / フォールスネガティブ・ポジティブ",
                titleVi: "Allow/Block List & False Negative/Positive",
                jp: "<strong>フォールスネガティブ</strong>: {実際|じっさい}に{侵入|しんにゅう}・{感染|かんせん}しているのに「していない」と{見逃|みのが}す{誤検出|ごけんしゅつ}。<br><strong>フォールスポジティブ</strong>: {安全|あんぜん}なのに「{侵入|しんにゅう}・{感染|かんせん}」と{誤判定|ごはんてい}すること。",
                vi: "False Negative = bỏ sót mã độc thật (nguy hiểm); False Positive = báo nhầm tệp sạch.",
              },
              {
                title: "RAS / RASIS と {二重化|にじゅうか}",
                titleVi: "Chỉ số RASIS & Hệ thống dự phòng",
                jp: "<strong>RASIS</strong>: Reliability({信頼性|しんらいせい})・Availability({可用性|かようせい})・Serviceability({保守性|ほしゅせい})・Integrity({保全性|ほぜんせい})・Security({安全性|あんぜんせい})。<br><strong>二重化</strong>: ホットスタンバイ({即時切替|そくじきりかえ})・コールドスタンバイ({時間後切替|じかんごきりかえ})・ミラーリング・デュプレックス({主従|しゅじゅう})・デュアル({並列比較|へいれつひかく})。",
                vi: "RASIS là 5 thước đo độ tin cậy hệ thống; Dual System chạy song song 2 hệ thống đối chiếu kết quả.",
              },
            ]),
            `
    <div class="h5-paren">(5) ${parseRuby("{無線|むせん}")}LAN・(6) クラウド・(7) IoT・(8) ブロックチェーン <span class="vi-text" style="display:inline;border:none;">(Trang 279–281)</span></div>
    ${renderTable(
      ["{分野|ぶんや}", "{セキュリティ対策|たいさく}・{仕組|しく}み"],
      ["Lĩnh vực", "Cơ chế & Biện pháp bảo mật"],
      [
        [
          { jp: "{無線|むせん}LAN", vi: "Wi-Fi (WLAN)" },
          {
            jp: "{認証|にんしょう}(SSID, MACフィルタリング)と{通信暗号化|つうしんあんごうか}。{暗号化|あんごうか}は{脆弱性|ぜいじゃくせい}のあるWEPからWPA→WPA2→<strong>WPA3</strong>(2018{年規格化|ねんきかくか})へと{強化|きょうか}。",
            vi: "Dùng WPA2/WPA3 thay WEP yếu; kết hợp ẩn SSID và lọc địa chỉ MAC.",
          },
        ],
        [
          { jp: "クラウド / IoT", vi: "Cloud & IoT" },
          {
            jp: "<strong>クラウド</strong>: {通信経路|つうしんけいろ}の{冗長化|じょうちょうか}と{事業者|じぎょうしゃ}の{水準確認|すいじゅんかくにん}。<strong>IoT</strong>: {初期|しょき}パスワード{変更|へんこう}、ネットへ{直接接続|ちょくせつせつぞく}しない、ファームウェアを{最新|さいしん}に{保|たも}つ。",
            vi: "Cloud cần kiểm tra mức độ bảo mật nhà cung cấp; IoT phải đổi mật khẩu mặc định và cập nhật firmware.",
          },
        ],
        [
          { jp: "ブロックチェーン", vi: "Blockchain" },
          {
            jp: "{直前|ちょくぜん}データの「ハッシュ{値|ち}」＋「タイムスタンプ」＋「{取引|とりひき}データ」をブロックに{格納|かくのう}し、{複数|ふくすう}コンピュータで{分散管理|ぶんさんかんり}。{改|かい}ざんが極めて{困難|こんなん}で{高|たか}い{完全性|かんぜんせい}・{可用性|かようせい}・{低|てい}コストを実現。",
            vi: "Sổ cái phân tán nối chuỗi bằng mã băm (Hash) giúp gần như không thể sửa đổi dữ liệu quá khứ.",
          },
        ],
      ],
    )}

    <div class="h5-paren">(9) その{他|た}の{対策|たいさく} ＆ <span class="circle-num">3</span> ${parseRuby("{物理的|ぶつりてき}")}セキュリティ${parseRuby("{対策|たいさく}")} <span class="vi-text" style="display:inline;border:none;">(Trang 282–283)</span></div>
    ${renderBilingual(
      "● <strong>{その他|そのた}</strong>: {電子透|でんしす}かし(著作権情報埋込)、<strong>UTM</strong>(ファイアウォール・IPS等を1台に統合)、<strong>SIEM</strong>(ログをリアルタイム相関分析)、syslog、ハニーポット({囮|おとり}サーバで攻撃調査)、ネットワークモニター。<br>" +
        "● <strong>{物理的対策|ぶつりてきたいさく}</strong>: {入退室管理|にゅうたいしつかんり}(ICカード)、{監視|かんし}カメラ、{遠隔|えんかく}バックアップ、USBキー、<strong>クリアデスク</strong>({机上|きじょう}に書類放置しない)、<strong>クリアスクリーン</strong>({離席時|りせきじ}画面ロック)、セキュリティゲート、<strong>UPS</strong>({無停電電源装置|むていでんでんげんそうち})、セキュリティケーブル。",
      "UTM hợp nhất nhiều tính năng bảo mật trên 1 thiết bị; SIEM phân tích tập trung log thời gian thực; Honeypot là máy chủ mồi nhử tin tặc. Vật lý có Clear Desk, Clear Screen, UPS giữ điện khi mất điện và kiểm soát ra vào.",
    )}
    `,
          ),

          // ---- PAGE 283-286 (SPREAD) ----
          buildPage(
            "283-286",
            "odd",
            renderSanko([
              {
                title: "シングルサインオン (SSO) / PIN",
                titleVi: "Đăng nhập một lần (SSO) & Mã PIN",
                jp: "<strong>SSO</strong>: 1{度|ど}の{認証|にんしょう}で{複数|ふくすう}システムを{利用|りよう}できる。<strong>PIN</strong>(Personal Identification Number): ICカードの{所有者本人|しょゆうしゃほんにん}を{証明|しょうめい}する{暗証番号|あんしょうばんごう}。",
                vi: "SSO giúp đăng nhập 1 lần dùng nhiều hệ thống liên kết.",
              },
              {
                title:
                  "{本人拒否率|ほんにんきょひりつ}(FRR)と{他人受入率|たにんうけいれりつ}(FAR)",
                titleVi: "Tỉ lệ từ chối nhầm & Chấp nhận nhầm",
                jp: "{生体認証|せいたいにんしょう}では、{本人|ほんにん}を{誤|あやま}って{拒否|きょひ}する{率|りつ}(FRR)と、{他人|たにん}を{誤|あやま}って{許可|きょか}する{率|りつ}(FAR)の{双方|そうほう}を{考慮|こうりょ}して{調整|ちょうせい}する(しきい値を厳しくするとFARは下がるがFRRが上がる)。",
                vi: "Tăng độ khắt khe sẽ giảm chấp nhận nhầm người lạ (FAR) nhưng tăng từ chối nhầm chủ nhân (FRR).",
              },
              {
                title: "リスクベース{認証|にんしょう} / {危殆化|きたいか}",
                titleVi: "Xác thực theo rủi ro & Sự suy yếu mã hóa",
                jp: "<strong>リスクベース{認証|にんしょう}</strong>: {普段|ふだん}と{異|こと}なる{環境|かんきょう}からのアクセス時に{追加認証|ついかにんしょう}を{求|もと}める。<strong>{危殆化|きたいか}</strong>: {暗号|あんごう}やハッシュの{安全性|あんぜんせい}が{低下|ていか}すること。",
                vi: "Đăng nhập từ thiết bị/IP lạ sẽ bị hỏi thêm câu hỏi/OTP bảo vệ.",
              },
            ]),
            `
    <div class="sub-h3">3-5-6 ${parseRuby("{情報|じょうほう}セキュリティ{技術|ぎじゅつ}")} <span class="vi-text" style="border:none;font-size:0.82em;">(Kỹ thuật bảo mật thông tin - Trang 283–294)</span></div>
    <div class="h4-num"><span class="circle-num">1</span><span>${parseRuby("{利用者認証|りようしゃにんしょう}")} <span class="vi-text" style="border:none;font-weight:600;">(Xác thực người dùng - Trang 283–286)</span></span></div>
    ${renderBilingual(
      "認証の3要素：①<strong>{知識|ちしき}による{認証|にんしょう}</strong>(パスワード等)、②<strong>{所有物|しょゆうぶつ}による{認証|にんしょう}</strong>(ICカード・トークン等)、③<strong>{生体情報|せいたいじょうほう}による{認証|にんしょう}</strong>(指紋・静脈等)。{異|こと}なる{複数|ふくすう}の{要素|ようそ}を{使|つか}うのが「<strong>{多要素認証|たようにんしょう}</strong>」(2つなら{二要素認証|にようにんしょう})、{複数|ふくすう}の{段階|だんかい}に{分|わ}けるのが「<strong>{多段階認証|ただんかいにんしょう}</strong>」です。",
      "3 yếu tố xác thực: Tri thức (Biết gì: mật khẩu), Sở hữu (Có gì: thẻ IC/SMS/Token), Sinh trắc học (Là ai: vân tay/tĩnh mạch). Kết hợp nhiều loại khác nhau là Xác thực đa yếu tố (MFA).",
    )}
    ${renderTable(
      ["{手法|しゅほう}", "{説明|せつめい}"],
      ["Kỹ thuật xác thực", "Giải thích"],
      [
        [
          { jp: "ICカード", vi: "Thẻ thông minh (IC Card)" },
          {
            jp: "ICチップ{内蔵|ないぞう}。{接触型|せっしょくがた}(ETC)と{非接触型|ひせっしょくがた}(Suica/社員証)があり、{耐|たい}タンパ{性|せい}({外部解析|がいぶかいせき}への{耐性|たいせい})を{高|たか}めている。",
            vi: "Có khả năng chống bóc tách dữ liệu (Tamper-resistant) và dùng kèm mã PIN.",
          },
        ],
        [
          {
            jp: "{生体認証|せいたいにんしょう}(バイオメトリクス)",
            vi: "Xác thực sinh trắc học",
          },
          {
            jp: "{指紋|しもん}・{静脈|じょうみゃく}({体内|たいない}のため偽造困難)・{網膜|もうまく}・{虹彩|こうさい}・{顔|かお}・{声紋|せいもん}など。{経年変化|けいねんへんか}が{小|ちい}さいものが{優|すぐ}れる。",
            vi: "Vân tay, Tĩnh mạch (khó làm giả nhất), Võng mạc/Mống mắt, Khuôn mặt, Giọng nói; ngoài ra có hành vi (nét chữ, nhịp gõ phím).",
          },
        ],
        [
          { jp: "ワンタイムパスワード (OTP)", vi: "Mật khẩu dùng một lần" },
          {
            jp: "ログインごとに{使|つか}い{捨|す}ての{別|べつ}の{値|あたい}をトークン等で{生成|せいせい}。{漏|も}れても{安全|あんぜん}。",
            vi: "Thay đổi liên tục mỗi lần đăng nhập, chống nghe lén hoặc dùng lại.",
          },
        ],
        [
          { jp: "CAPTCHA", vi: "CAPTCHA" },
          {
            jp: "{歪|ゆが}めた{文字画像|もじがぞう}などを{読|よ}み{取|と}らせ、プログラムによる{自動入力|じどうにゅうりょく}を{防|ふせ}ぎ{人間|にんげん}か{識別|しきべつ}する。",
            vi: "Phân biệt người thật với bot tự động.",
          },
        ],
      ],
    )}
    `,
          ),

          // ---- PAGE 286-290 (SPREAD) ----
          buildPage(
            "286-290",
            "even",
            renderSanko([
              {
                title:
                  "DES / AES / {ブロック暗号|ぶろっくあんごう}・ストリーム{暗号|あんごう}",
                titleVi: "Thuật toán DES, AES & Kiểu mã hóa",
                jp: "<strong>DES</strong>: 64bitブロック/鍵56bit(現在安全性低い)。<strong>AES</strong>: DES後継で128bitブロック/鍵128・192・256bit。<strong>ブロック暗号</strong>(DES, AES) vs <strong>ストリーム暗号</strong>(1bit/1byte単位: KCipher-2, RC4)。",
                vi: "AES là chuẩn mã hóa đối xứng mạnh hiện nay thay cho DES.",
              },
              {
                title: "RSA / {楕円曲線暗号|だえんきょくせんあんごう} (ECC)",
                titleVi: "Thuật toán RSA & Đường cong Elliptic (ECC)",
                jp: "<strong>RSA</strong>: {大|おお}きな{数|かず}の{素因数分解|そいんすうぶんかい}の{難|むずか}しさを{利用|りよう}(鍵長2048bit以上推奨)。<strong>ECC</strong>: RSAより{短|みじか}い鍵長で同等の安全性。",
                vi: "RSA dựa trên độ khó phân tích thừa số nguyên tố; ECC dùng khóa ngắn hơn nhưng rất an toàn.",
              },
              {
                title: "ソルト (Salt) / ストレージ{暗号化|あんごうか}",
                titleVi: "Muối băm (Salt) & Mã hóa ổ đĩa",
                jp: "<strong>ソルト</strong>: パスワードをハッシュ化する際に元データに付加するランダムデータ(同じパスワードでも違うハッシュ値になりレインボー攻撃を防ぐ)。",
                vi: "Thêm Salt ngẫu nhiên trước khi băm để chống lộ mật khẩu trùng nhau.",
              },
            ]),
            `
    <div class="h4-num"><span class="circle-num">2</span><span>${parseRuby("{暗号技術|あんごうぎじゅつ}")} <span class="vi-text" style="border:none;font-weight:600;">(Kỹ thuật mật mã - Trang 286–290)</span></span></div>
    ${renderBilingual("{理解|りかい}できる情報を「{平文|ひらぶん}」、{変換|へんかん}して{解読|かいどく}できなくしたものを「{暗号文|あんごうぶん}」、{元|もと}に{戻|もど}すことを「{復号|ふくごう}」といいます。", "Chuyển Văn bản rõ (平文) thành Bản mã (暗号文) là Mã hóa (暗号化); khôi phục lại là Giải mã (復号).")}

    ${renderTable(
      ["{方式|ほうしき}", "{特徴|とくちょう}・{鍵|かぎ}の{数|かず}"],
      ["Phương thức mã hóa", "Đặc điểm & Công thức số lượng khóa cho n người"],
      [
        [
          {
            jp: "(1) {共通鍵暗号方式|きょうつうかぎあんごうほうしき}<br>(DES, AES)",
            vi: "Mã hóa khóa đối xứng (Symmetric)",
          },
          {
            jp: "暗号化と復号で{同一|どういつ}の{鍵|かぎ}({共通鍵|きょうつうかぎ})を{使用|しよう}。<strong>{処理速度|しょりそくど}が{速|はや}い</strong>が、鍵の事前配送が危険。n人が相互通信する鍵総数 ＝ <code>n(n-1)/2</code> (100人で<strong>4,950個</strong>)。",
            vi: "Dùng chung 1 khóa. Tốc độ nhanh nhưng khó trao đổi khóa an toàn; 100 người cần 4.950 khóa.",
          },
        ],
        [
          {
            jp: "(2) {公開鍵暗号方式|こうかいかぎあんごうほうしき}<br>(RSA, ECC)",
            vi: "Mã hóa khóa công khai (Asymmetric)",
          },
          {
            jp: "{受信者|じゅしんしゃ}の<strong>{公開鍵|こうかいかぎ}</strong>で暗号化し、対になる<strong>{秘密鍵|ひみつかぎ}</strong>で復号。<strong>鍵管理が容易</strong>だが処理速度は遅い。鍵総数 ＝ <code>2n</code> (100人で<strong>200個</strong>)。",
            vi: "Mã hóa bằng Khóa công khai của người nhận, giải mã bằng Khóa bí mật. Quản lý khóa dễ; 100 người chỉ cần 200 khóa.",
          },
        ],
        [
          {
            jp: "(3) ハイブリッド{暗号方式|あんごうほうしき}",
            vi: "Mã hóa lai (Hybrid)",
          },
          {
            jp: "①{共通鍵|きょうつうかぎ}を{受信者|じゅしんしゃ}の{公開鍵|こうかいかぎ}で{暗号化|あんごうか}して{安全|あんぜん}に{送信|そうしん} → ②{受信者|じゅしんしゃ}が{秘密鍵|ひみつかぎ}で{復号|ふくごう} → ③④{実データ|じつでーた}は{高速|こうそく}な<strong>{共通鍵|きょうつうかぎ}</strong>で{暗号化|あんごうか}・{復号|ふくごう}。",
            vi: "Kết hợp ưu điểm cả hai: dùng Khóa bất đối xứng để trao đổi Khóa chung an toàn, rồi dùng Khóa chung mã hóa dữ liệu thực rất nhanh (dùng trong HTTPS, S/MIME).",
          },
        ],
        [
          {
            jp: "(4) ハッシュ{関数|かんすう}<br>(SHA-1, SHA-2, MD5)",
            vi: "Hàm băm một chiều (Hash)",
          },
          {
            jp: "任意の長さのデータから一定長のハッシュ値を生成(一方向性で元に戻せない)。データの{改|かい}ざん{検出|けんしゅつ}に利用。<strong>SHA-2</strong>(SHA-256等)が推奨、MD5やSHA-1は危殆化。",
            vi: "Tạo chuỗi băm độ dài cố định không thể đảo ngược để kiểm tra toàn vẹn dữ liệu.",
          },
        ],
        [
          {
            jp: "(5) {電子|でんし}メールの{暗号技術|あんごうぎじゅつ}",
            vi: "Bảo mật Email: S/MIME & PGP",
          },
          {
            jp: "<strong>S/MIME</strong>: ハイブリッド暗号＋デジタル署名(CAのPKI利用、本文のみ暗号化)。<strong>PGP</strong>: CAを使わず利用者同士が信頼し合う「信頼の輪(Web of Trust)」。",
            vi: "S/MIME dùng chứng thư CA; PGP dùng mạng lưới tin cậy ngang hàng.",
          },
        ],
      ],
    )}
    `,
          ),

          // ---- PAGE 291-294 (SPREAD) ----
          buildPage(
            "291-294",
            "odd",
            renderSanko([
              {
                title: "MAC / セキュアブート",
                titleVi: "Mã xác thực MAC & Secure Boot",
                jp: "<strong>MAC</strong>({メッセージ認証符号|にんしょうふごう}): {共通鍵|きょうつうかぎ}とハッシュ{関数|かんすう}で{改|かい}ざん{検出|けんしゅつ}。<strong>セキュアブート</strong>: OS起動時にデジタル署名を検証しマルウェア起動を防ぐ。",
                vi: "MAC kiểm tra toàn vẹn thông điệp bằng khóa chia sẻ; Secure Boot kiểm chữ ký khi khởi động máy.",
              },
              {
                title: "GPKI / CRL / OCSP",
                titleVi: "Hạ tầng khóa chính phủ GPKI, CRL & OCSP",
                jp: "<strong>CRL</strong>: {有効期限内|ゆうこうきげんない}に{失効|しっこう}したデジタル{証明書|しょうめいしょ}のリスト。<strong>OCSP</strong>: {失効状態|しっこうじょうたい}をオンラインでリアルタイム{検証|けんしょう}するプロトコル。",
                vi: "CRL là danh sách chứng thư bị thu hồi; OCSP kiểm tra trạng thái chứng thư trực tuyến.",
              },
              {
                title: "HTTPS / SSLアクセラレータ",
                titleVi: "HTTPS & Bộ tăng tốc SSL",
                jp: "<strong>HTTPS</strong>: HTTPをSSL/TLSで{暗号化|あんごうか}。<strong>SSL/TLSアクセラレータ</strong>: 暗号・復号処理を専用で行うハード/ソフト。",
                vi: "HTTPS chạy HTTP trên lớp bảo mật SSL/TLS.",
              },
            ]),
            `
    <div class="h4-num"><span class="circle-num">3</span><span>${parseRuby("{認証技術|にんしょうぎじゅつ}")} <span class="vi-text" style="border:none;font-weight:600;">(Kỹ thuật xác thực - Trang 291–293)</span></span></div>
    ${renderBilingual(
      "<strong>(1) デジタル{署名|しょめい}</strong> ({送信者本人|そうしんしゃほんにん}の{証明|しょうめい}・{改|かい}ざん{検出|けんしゅつ}): ①{送信側|そうしんがわ}が{平文|ひらぶん}からメッセージダイジェスト(ハッシュ{値|ち})を{生成|せいせい} → ②<strong>{送信者|そうしんしゃ}の{秘密鍵|ひみつかぎ}({署名鍵|しょめいかぎ})</strong>で{暗号化|あんごうか}しデジタル{署名|しょめい}を{作成|さくせい} → ③{平文|ひらぶん}＋{署名|しょめい}を{送信|そうしん} → ④{受信側|じゅしんがわ}が<strong>{送信者|そうしんしゃ}の{公開鍵|こうかいかぎ}({検証鍵|けんしょうかぎ})</strong>で{署名|しょめい}を{復号|ふくごう} → ⑤{受信平文|じゅしんひらぶん}のハッシュ{値|ち}と{照合|しょうごう}。",
      "Chữ ký số chứng minh danh tính người gửi và chống sửa đổi: Người gửi băm văn bản và ký bằng Khóa BÍ MẬT của mình; Người nhận giải mã chữ ký bằng Khóa CÔNG KHAI của người gửi rồi so khớp mã băm.",
    )}
    ${renderBilingual(
      "<strong>(2) タイムスタンプ</strong>: TSA({時刻認証局|じこくにんしょうきょく})により「その{時刻|じこく}に{存在|そんざい}していたこと」と「それ以降{改|いこうかい}ざんされていないこと」を{証明|しょうめい}。<br>" +
        "<strong>(3) チャレンジレスポンス{認証|にんしょう}</strong>: サーバから{毎回異|まいかいこと}なる「チャレンジ」を{送|おく}り、クライアントがパスワードと{合|あ}わせてハッシュ{化|か}した「レスポンス」を{返|かえ}すため、パスワード{自体|じたい}をネットワークに{流|なが}さない。<br>" +
        "<strong>(4) {公開鍵基盤|こうかいかぎきばん}(PKI)</strong>: {認証局|にんしょうきょく}(CA)が「デジタル{証明書|しょうめいしょ}」を{発行|はっこう}し、{公開鍵|こうかいかぎ}の{真正性|しんせいせい}を{保証|ほしょう}する{社会基盤|しゃかいきばん}({最上位|さいじょうい}をルートCA/ルート{証明書|しょうめいしょ}、サーバ{証明書|しょうめいしょ}・クライアント{証明書|しょうめいしょ}あり)。",
      "Timestamp chứng minh thời điểm tồn tại tài liệu; Challenge-Response gửi giá trị thách thức ngẫu nhiên để không bao giờ truyền mật khẩu thô qua mạng; PKI dùng Tổ chức chứng thực (CA) cấp Chứng thư số xác minh chủ nhân của khóa công khai.",
    )}

    <div class="h4-num"><span class="circle-num">4</span><span>セキュリティ${parseRuby("{実装技術|じっそうぎじゅつ}")} <span class="vi-text" style="border:none;font-weight:600;">(Công nghệ triển khai bảo mật - Trang 293–294)</span></span></div>
    ${renderTable(
      ["{技術|ぎじゅつ}", "{説明|せつめい}"],
      ["Giao thức / Công nghệ", "Giải thích"],
      [
        [
          { jp: "SSH", vi: "SSH (Secure Shell)" },
          {
            jp: "telnetの{代替|だいたい}として、リモートログイン時のパスワードやデータをすべて{暗号化|あんごうか}する。",
            vi: "Đăng nhập điều khiển từ xa có mã hóa an toàn thay cho Telnet.",
          },
        ],
        [
          { jp: "SSL / TLS (HTTPS)", vi: "SSL / TLS" },
          {
            jp: "トランスポート{層|そう}とアプリケーション{層|そう}の{間|あいだ}で{動作|どうさ}しWeb{通信|つうしん}を{暗号化|あんごうか}(SSL 3.0の{次|つぎ}がTLS 1.0)。",
            vi: "Mã hóa kết nối Web (HTTPS) và các giao thức mạng.",
          },
        ],
        [
          { jp: "IPsec", vi: "IPsec" },
          {
            jp: "OSI{ネットワーク層|ねっとわーくそう}でIPパケット{単位|たんい}で{暗号化|あんごうか}(IPv6で{標準|ひょうじゅん})。AH({認証|にんしょう}・{非改ざん|ひかいざん})とESP({暗号化|あんごうか})がある。",
            vi: "Mã hóa ở tầng mạng (IP) thường dùng cho VPN; gồm header AH và ESP.",
          },
        ],
        [
          { jp: "OAuth", vi: "OAuth (Ủy quyền truy cập)" },
          {
            jp: "ID・パスワードを{渡|わた}すことなく、{別|べつ}のWebサービスへアクセス{権限|けんげん}({認可|にんか})を{委譲|いじょう}する{技術|ぎじゅつ}。",
            vi: "Cấp quyền truy cập giới hạn cho ứng dụng bên thứ 3 mà không phải đưa mật khẩu.",
          },
        ],
        [
          { jp: "DNSSEC", vi: "DNSSEC" },
          {
            jp: "DNSサーバの応答にデジタル{署名|しょめい}を{付与|ふよ}し、DNSキャッシュポイズニングを{防|ふせ}ぐ。",
            vi: "Chống đầu độc bộ nhớ đệm DNS bằng chữ ký số.",
          },
        ],
        [
          { jp: "EAP / EAP-TLS / PEAP", vi: "EAP, EAP-TLS & PEAP" },
          {
            jp: "PPP/無線LAN等の認証枠組。<strong>EAP-TLS</strong>はサーバ・クライアント双方にデジタル証明書を使用(極めて安全)。",
            vi: "EAP-TLS xác thực 2 chiều bằng chứng thư số rất bảo mật.",
          },
        ],
        [
          { jp: "RADIUS", vi: "RADIUS" },
          {
            jp: "リモートアクセス等の利用者認証とアクセス管理を一元化するプロトコル(認証サーバ)。",
            vi: "Máy chủ xác thực, cấp quyền và ghi nhận truy cập tập trung.",
          },
        ],
      ],
    )}
    `,
          ),
        ],
        {
          id: "quiz-3-5",
          title:
            "Bài tập tương tác tổng hợp 3-5 (セキュリティ / Bảo mật thông tin)",
          data: [
            {
              qJp: "{情報|じょうほう}セキュリティの3{大要素|だいようそ}(CIA)のうち、「{認可|にんか}された{利用者|りようしゃ}が{必要|ひつよう}なときに{情報|じょうほう}に{確実|かくじつ}にアクセスできること」を{指|さ}すのはどれですか？",
              qVi: "Trong 3 yếu tố CIA, yếu tố nào chỉ việc “Người dùng hợp lệ luôn truy cập được thông tin/hệ thống khi cần thiết”?",
              opts: [
                {
                  jp: "{機密性|きみつせい} (Confidentiality)",
                  vi: "Tính bí mật",
                },
                {
                  jp: "{完全性|かんぜんせい} (Integrity)",
                  vi: "Tính toàn vẹn",
                },
                {
                  jp: "{可用性|かようせい} (Availability)",
                  vi: "Tính sẵn sàng",
                },
                {
                  jp: "{真正性|しんせいせい} (Authenticity)",
                  vi: "Tính xác thực",
                },
              ],
              ans: 2,
              expJp:
                "{機密性|きみつせい}は{許可|きょか}された{者|もの}だけアクセス{可能|かのう}、{完全性|かんぜんせい}は{正確|せいかく}で{改|かい}ざんされない、{可用性|かようせい}は{必要|ひつよう}なときにいつでも{使|つか}えることです。",
              expVi:
                "Tính sẵn sàng (Availability) đảm bảo hệ thống luôn hoạt động phục vụ người dùng hợp lệ khi cần.",
            },
            {
              qJp: "{Webアプリケーション|うぇぶあぷりけーしょん}の{入力|にゅうりょく}フォームに{悪意|あくい}のあるSQL{文|ぶん}を{入力|にゅうりょく}してデータベースを{不正操作|ふせいそうさ}する{攻撃|こうげき}と、その{有効|ゆうこう}な{対策|たいさく}の{組合|くみあわ}せはどれですか？",
              qVi: "Tên cuộc tấn công tiêm lệnh SQL qua ô nhập liệu và biện pháp phòng chống hiệu quả nhất là gì?",
              opts: [
                { jp: "XSS / SPF", vi: "XSS / SPF" },
                {
                  jp: "SQLインジェクション / バインド{機構|きこう}(プレースホルダ)",
                  vi: "SQL Injection / Cơ chế Bind (Prepared Statement)",
                },
                { jp: "CSRF / OP25B", vi: "CSRF / OP25B" },
                {
                  jp: "DoS{攻撃|こうげき} / サニタイジング",
                  vi: "DoS / Sanitizing",
                },
              ],
              ans: 1,
              expJp:
                "SQLインジェクションの{根本対策|こんぽんたいさく}は、SQL{構文|こうぶん}と{入力値|にゅうりょくち}を{分離|ぶんり}して{処理|しょり}するバインド{機構|きこう}です。",
              expVi:
                "SQL Injection được chặn triệt để bằng cơ chế Bind (Prepared Statement) tách câu lệnh SQL khỏi dữ liệu nhập.",
            },
            {
              qJp: "{発生頻度|はっせいひんど}は{低|ひく}いが、{発生|はっせい}したときの{損害|そんがい}が{大|おお}きいリスクに{対|たい}して、{保険加入|ほけんかにゅう}や{外部委託|がいぶいたく}などで{対処|たいしょ}するリスク{対応|たいおう}はどれですか？",
              qVi: "Với rủi ro có tần suất xảy ra THẤP nhưng thiệt hại LỚN, biện pháp xử lý bằng mua bảo hiểm hoặc thuê ngoài gọi là gì?",
              opts: [
                { jp: "リスク{回避|かいひ}", vi: "Né tránh rủi ro" },
                { jp: "リスク{分散|ぶんさん}", vi: "Phân tán rủi ro" },
                { jp: "リスク{移転|いてん}", vi: "Chuyển giao rủi ro" },
                { jp: "リスク{保有|ほゆう}", vi: "Chấp nhận rủi ro" },
              ],
              ans: 2,
              expJp:
                "{低頻度|ていひんど}・{大損害|だいそんがい}には、{保険|ほけん}やアウトソーシングで{他者|たしゃ}にリスクを{移|うつ}す「リスク{移転|いてん}」が{適|てき}しています。",
              expVi:
                "Rủi ro ít xảy ra nhưng hậu quả lớn áp dụng Chuyển giao rủi ro (Risk Transfer).",
            },
            {
              qJp: "デジタル{署名|しょめい}において、{送信側|そうしんがわ}がメッセージダイジェストを{暗号化|あんごうか}してデジタル{署名|しょめい}を{生成|せいせい}する際に{使用|しよう}する{鍵|かぎ}はどれですか？",
              qVi: "Trong Chữ ký số, bên gửi dùng khóa nào để mã hóa mã băm (Message Digest) tạo thành chữ ký số?",
              opts: [
                {
                  jp: "{送信者|そうしんしゃ}の{公開鍵|こうかいかぎ}",
                  vi: "Khóa công khai của người gửi",
                },
                {
                  jp: "{送信者|そうしんしゃ}の{秘密鍵|ひみつかぎ}",
                  vi: "Khóa bí mật của người gửi",
                },
                {
                  jp: "{受信者|じゅしんしゃ}の{公開鍵|こうかいかぎ}",
                  vi: "Khóa công khai của người nhận",
                },
                {
                  jp: "{受信者|じゅしんしゃ}の{秘密鍵|ひみつかぎ}",
                  vi: "Khóa bí mật của người nhận",
                },
              ],
              ans: 1,
              expJp:
                "デジタル{署名|しょめい}は「{送信者|そうしんしゃ}の{秘密鍵|ひみつかぎ}({署名鍵|しょめいかぎ})」で{暗号化|あんごうか}し、{受信側|じゅしんがわ}は「{送信者|そうしんしゃ}の{公開鍵|こうかいかぎ}({検証鍵|けんしょうかぎ})」で{復号|ふくごう}して{本人確認|ほんにんかくにん}します。",
              expVi:
                "Ký số bằng Khóa BÍ MẬT của người gửi (chỉ mình họ có); người nhận kiểm chứng bằng Khóa CÔNG KHAI của người gửi.",
            },
            {
              qJp: "100{人|にん}が{共通鍵暗号方式|きょうつうかぎあんごうほうしき}で{相互|そうご}に1{対|たい}1で{暗号通信|あんごうつうしん}をする{場合|ばあい}、{必要|ひつよう}な{共通鍵|きょうつうかぎ}の{総数|そうすう}はいくつですか？",
              qVi: "Khi 100 người giao tiếp bảo mật đôi một với nhau bằng mã hóa khóa đối xứng, tổng số khóa chung cần thiết là bao nhiêu?",
              opts: [
                { jp: "100{個|こ}", vi: "100 khóa" },
                { jp: "200{個|こ}", vi: "200 khóa" },
                { jp: "4,950{個|こ}", vi: "4.950 khóa" },
                { jp: "10,000{個|こ}", vi: "10.000 khóa" },
              ],
              ans: 2,
              expJp:
                "{共通鍵|きょうつうかぎ}の{総数|そうすう}は <code>n(n-1)/2</code> ＝ <code>100×99÷2</code> ＝ <strong>4,950{個|こ}</strong>です。({公開鍵暗号|こうかいかぎあんごう}なら <code>2n = 200個</code>)。",
              expVi:
                "Khóa đối xứng cần n(n-1)/2 = 100×99/2 = 4.950 khóa (trong khi khóa công khai chỉ cần 2n = 200 khóa).",
            },
            {
              qJp: "{電子|でんし}メールのなりすまし{対策|たいさく}のうち、{送信元|そうしんもと}ドメインのDNSサーバに{登録|とうろく}されたIPアドレスと{照合|しょうごう}して{認証|にんしょう}する{技術|ぎじゅつ}はどれですか？",
              qVi: "Trong các biện pháp chống giả mạo Email, kỹ thuật đối chiếu địa chỉ IP máy gửi với bản ghi đăng ký trên DNS của tên miền gửi là gì?",
              opts: [
                { jp: "SPF", vi: "SPF" },
                { jp: "DKIM", vi: "DKIM" },
                { jp: "OP25B", vi: "OP25B" },
                { jp: "SMTP-AUTH", vi: "SMTP-AUTH" },
              ],
              ans: 0,
              expJp:
                "SPF(Sender Policy Framework)はDNSのIPアドレス情報で{送信元|そうしんもと}を{認証|にんしょう}します。DKIMは電子署名、OP25Bは25番ポート遮断です。",
              expVi:
                "SPF xác thực qua IP đăng ký trên DNS; DKIM xác thực qua chữ ký số.",
            },
          ],
        },
      );

// ============== 3-4 NETWORK - PART 1 (pp. 229-234: 3-4-1) ==============
      window.registerChapterModule("content-3-4", [
        // ---- PAGE 229 (ODD) ----
        buildPage(
          229,
          "odd",
          renderSanko([
            {
              title: "LAN",
              titleVi: "Mạng cục bộ",
              jp: "「Local Area Network」の{略|りゃく}。",
              vi: "Viết tắt của Local Area Network.",
            },
            {
              title: "WAN",
              titleVi: "Mạng diện rộng",
              jp: "「Wide Area Network」の{略|りゃく}。",
              vi: "Viết tắt của Wide Area Network.",
            },
          ]),
          `
          <div class="section-banner">
            <div class="section-num-box">3-4</div>
            <div class="section-title-box">
              <h2>ネットワーク</h2>
              <div class="vi-text" style="border:none;padding:0;font-weight:700;">Mạng máy tính (Network)</div>
            </div>
          </div>

          <div class="sub-h3">3-4-1 ネットワーク <span class="vi-text" style="border:none;font-size:0.82em;">(Mạng máy tính)</span></div>
          ${renderBilingual(
            "「ネットワーク」とは、{複数|ふくすう}のコンピュータを{通信回線|つうしんかいせん}で{接続|せつぞく}して{利用|りよう}する{形態|けいたい}のことです。プリンタや{記憶装置|きおくそうち}などのハードウェア{資源|しげん}を{共有|きょうゆう}したり、{様々|さまざま}な{情報|じょうほう}をやり{取|と}りしたりするなど、コミュニケーション{手段|しゅだん}としても{利用|りよう}できます。",
            "“Mạng (Network)” là mô hình kết nối nhiều máy tính qua đường truyền thông để sử dụng, giúp chia sẻ tài nguyên phần cứng (máy in, thiết bị lưu trữ) và trao đổi thông tin.",
          )}

          <div class="h4-num"><span class="circle-num">1</span><span>ネットワークの${parseRuby("{種類|しゅるい}")} <span class="vi-text" style="border:none;font-weight:600;">(Các loại mạng)</span></span></div>
          ${renderBilingual("ネットワークの{形態|けいたい}やネットワークを{利用|りよう}した{技術|ぎじゅつ}、{接続形態|せつぞくけいたい}には、{次|つぎ}のような{種類|しゅるい}があります。", "Về hình thái, công nghệ ứng dụng và cấu trúc kết nối của mạng, có các loại sau:")}

          <div class="h5-paren">(1) ネットワークの${parseRuby("{形態|けいたい}")} <span class="vi-text" style="display:inline;border:none;">(Hình thái mạng)</span></div>
          ${renderTable(
            ["{種類|しゅるい}", "{説明|せつめい}"],
            ["Loại", "Giải thích"],
            [
              [
                { jp: "LAN<br>(ラン)", vi: "Mạng cục bộ (LAN)" },
                {
                  jp: "{同一|どういつ}の{建物|たてもの}や{敷地内|しきちない}など{比較的狭|ひかくてきせま}い{範囲|はんい}で、{複数|ふくすう}のコンピュータやプリンタなどをケーブルで{接続|せつぞく}したネットワークのこと。「{構内情報通信網|こうないじょうほうつうしんもう}」ともいう。",
                  vi: "Mạng kết nối máy tính, máy in trong phạm vi hẹp như cùng một tòa nhà hoặc khuôn viên (còn gọi là Mạng thông tin nội bộ).",
                },
              ],
              [
                { jp: "WAN<br>(ワン)", vi: "Mạng diện rộng (WAN)" },
                {
                  jp: "{離|はな}れたLAN{同士|どうし}を{相互|そうご}に{接続|せつぞく}した{広域|こういき}のネットワークのこと。LAN{同士|どうし}を{接続|せつぞく}するには、{電気通信事業者|でんきつうしんじぎょうしゃ}が{提供|ていきょう}する{通信|つうしん}サービス({回線|かいせん}サービス)を{利用|りよう}する。「{広域通信網|こういきつうしんもう}」ともいう。",
                  vi: "Mạng diện rộng kết nối các mạng LAN ở xa nhau (ví dụ trụ sở Tokyo với chi nhánh Osaka) thông qua dịch vụ đường truyền của nhà mạng viễn thông.",
                },
              ],
            ],
          )}
          `,
        ),

        // ---- PAGE 230 (EVEN) ----
        buildPage(
          230,
          "even",
          renderSanko([
            {
              title: "EC",
              titleVi: "Thương mại điện tử",
              jp: "→「8-3-1 1 {電子商取引|でんししょうとりひき}」",
              vi: "→ Xem mục 「8-3-1 1 Thương mại điện tử」",
            },
            {
              title: "EDI",
              titleVi: "Trao đổi dữ liệu điện tử",
              jp: "→「8-3-1 2 EDI」",
              vi: "→ Xem mục 「8-3-1 2 EDI」",
            },
          ]),
          `
          <div class="h5-paren">(2) ネットワークを${parseRuby("{利用|りよう}")}した${parseRuby("{技術|ぎじゅつ}")} <span class="vi-text" style="display:inline;border:none;">(Công nghệ ứng dụng mạng)</span></div>
          ${renderTable(
            ["{名称|めいしょう}", "{説明|せつめい}"],
            ["Tên", "Giải thích"],
            [
              [
                { jp: "インターネット", vi: "Internet" },
                {
                  jp: "{企業|きぎょう}におけるLANやWAN、{各家庭内|かくかていない}における{単一|たんいつ}のコンピュータなどが、{全世界規模|ぜんせかいきぼ}で{相互接続|そうごせつぞく}されたネットワーク。",
                  vi: "Mạng lưới kết nối lẫn nhau trên phạm vi toàn cầu giữa các mạng LAN/WAN doanh nghiệp và máy tính gia đình.",
                },
              ],
              [
                { jp: "イントラネット", vi: "Mạng nội bộ (Intranet)" },
                {
                  jp: "{社内|しゃない}ネットワークにインターネット{技術|ぎじゅつ}を{適用|てきよう}したネットワーク。インターネット{技術|ぎじゅつ}を{利用|りよう}することで{安価|あんか}に{社内|しゃない}ネットワークが{構築|こうちく}でき、{電子|でんし}メールやWebページなどで{情報|じょうほう}を{交換|こうかん}できる。",
                  vi: "Mạng nội bộ công ty áp dụng công nghệ Internet (Web, Email) giúp xây dựng chi phí thấp.",
                },
              ],
              [
                { jp: "エクストラネット", vi: "Mạng mở rộng (Extranet)" },
                {
                  jp: "{複数|ふくすう}の{企業|きぎょう}のイントラネットを{結|むす}んだもの。EC({電子商取引|でんししょうとりひき})や、{企業間|きぎょうかん}で{協力|きょうりょく}して{事業活動|じぎょうかつどう}をするEDIなどの{情報伝達|じょうほうでんたつ}に{役立|やくだ}てることができる。",
                  vi: "Kết nối mạng Intranet của nhiều doanh nghiệp đối tác với nhau, phục vụ EC và EDI.",
                },
              ],
            ],
          )}

          <div class="h5-paren">(3) ネットワークトポロジ <span class="vi-text" style="display:inline;border:none;">(Hình trạng mạng - Network Topology)</span></div>
          ${renderBilingual("ネットワークの{接続形態|せつぞくけいたい}のことを、「ネットワークトポロジ」といいます。ネットワークトポロジには、{次|つぎ}のようなものがあります。", "Hình thái kết nối vật lý/logic của mạng gọi là “Network Topology”:")}
          <div class="h5-paren">● LANのネットワークトポロジ <span class="vi-text" style="display:inline;border:none;">(Topology mạng LAN)</span></div>
          ${renderTable(
            ["{名称|めいしょう}", "{説明|せつめい}"],
            ["Kiểu kết nối", "Giải thích"],
            [
              [
                { jp: "バス{型|がた}", vi: "Dạng Bus (Đường trục)" },
                {
                  jp: "バス({母線|ぼせん})と{呼|よ}ばれる1{本|ぽん}の{伝送路|でんそうろ}を{中心|ちゅうしん}に、コンピュータや{周辺機器|しゅうへんきき}をバスから{分岐|ぶんき}して{接続|せつぞく}する{形態|けいたい}。",
                  vi: "Các máy tính nối rẽ nhánh từ một đường truyền trục chính duy nhất (Bus).",
                },
              ],
              [
                { jp: "スター{型|がた}", vi: "Dạng Star (Hình sao)" },
                {
                  jp: "ハブなどの{集線装置|しゅうせんそうち}を{中心|ちゅうしん}として、コンピュータや{周辺機器|しゅうへんきき}を{放射状|ほうしゃじょう}に{接続|せつぞく}する{形態|けいたい}。",
                  vi: "Lấy thiết bị tập trung như Hub làm tâm, các máy tính nối tỏa hình sao ra xung quanh.",
                },
              ],
              [
                { jp: "リング{型|がた}", vi: "Dạng Ring (Vòng)" },
                {
                  jp: "{伝送路|でんそうろ}をリング{状|じょう}に{配置|はいち}し、コンピュータや{周辺機器|しゅうへんきき}を{接続|せつぞく}する{形態|けいたい}。",
                  vi: "Đường truyền bố trí thành vòng tròn khép kín nối các máy tính.",
                },
              ],
            ],
          )}
          <div class="diagram-card">
            <div class="diagram-title">${parseRuby("LANトポロジ{図解|ずかい}")} / Minh họa Bus, Star, Ring (p.230)</div>
            <svg viewBox="0 0 560 95" style="max-width:100%;height:auto;">
              <!-- Bus -->
              <text x="85" y="15" text-anchor="middle" font-size="11" font-weight="bold">バス型 (Bus)</text>
              <line x1="20" y1="45" x2="150" y2="45" stroke="#dc2626" stroke-width="3"/>
              <line x1="45" y1="25" x2="45" y2="45" stroke="#475569"/><rect x="35" y="20" width="20" height="12" fill="#e2e8f0" stroke="#475569"/>
              <line x1="85" y1="45" x2="85" y2="68" stroke="#475569"/><rect x="75" y="65" width="20" height="12" fill="#e2e8f0" stroke="#475569"/>
              <line x1="125" y1="25" x2="125" y2="45" stroke="#475569"/><rect x="115" y="20" width="20" height="12" fill="#e2e8f0" stroke="#475569"/>
              <!-- Star -->
              <text x="280" y="15" text-anchor="middle" font-size="11" font-weight="bold">スター型 (Star)</text>
              <rect x="265" y="42" width="30" height="16" fill="#fecaca" stroke="#dc2626"/>
              <line x1="280" y1="42" x2="240" y2="25" stroke="#475569"/><line x1="280" y1="42" x2="320" y2="25" stroke="#475569"/>
              <line x1="280" y1="58" x2="240" y2="75" stroke="#475569"/><line x1="280" y1="58" x2="320" y2="75" stroke="#475569"/>
              <circle cx="240" cy="25" r="7" fill="#cbd5e1"/><circle cx="320" cy="25" r="7" fill="#cbd5e1"/>
              <circle cx="240" cy="75" r="7" fill="#cbd5e1"/><circle cx="320" cy="75" r="7" fill="#cbd5e1"/>
              <!-- Ring -->
              <text x="465" y="15" text-anchor="middle" font-size="11" font-weight="bold">リング型 (Ring)</text>
              <circle cx="465" cy="54" r="26" fill="none" stroke="#dc2626" stroke-width="2.5"/>
              <rect x="457" y="22" width="16" height="12" fill="#cbd5e1" stroke="#475569"/>
              <rect x="433" y="55" width="16" height="12" fill="#cbd5e1" stroke="#475569"/>
              <rect x="481" y="55" width="16" height="12" fill="#cbd5e1" stroke="#475569"/>
            </svg>
          </div>
          `,
        ),

        // ---- PAGE 231 (ODD) ----
        buildPage(
          231,
          "odd",
          renderSanko([
            {
              title: "ケーブルの{種類|しゅるい}",
              titleVi: "Các loại cáp mạng LAN",
              jp: "●<strong>{同軸|どうじく}ケーブル</strong>: {絶縁体|ぜつえんたい}の{中心|ちゅうしん}にある{銅線|どうせん}と、それを{囲|かこ}んだ{編|あ}み{目状|めじょう}の{銅線|どうせん}で{構成|こうせい}されたケーブル。{外部|がいぶ}からのノイズに{強|つよ}い。{太|ふと}さによって、{直径|ちょっけい}10mmの{標準同軸|ひょうじゅんどうじく}ケーブルと5mmの{細心同軸|さいしんどうじく}ケーブルがある。<br>●<strong>ツイストペアケーブル</strong>: {銅線|どうせん}をより{合|あ}わせてできていることから「より{対線|ついせん}」とも{呼|よ}ばれる。{主|おも}に10BASE-Tや100BASE-TX、1000BASE-TなどのLANの{規格|きかく}に{沿|そ}って{構築|こうちく}するネットワークで{使用|しよう}される。ケーブル{内部|ないぶ}で{入力|にゅうりょく}と{出力|しゅつりょく}の{信号線|しんごうせん}を{交差|こうさ}させたケーブルを「クロスケーブル」という。<br>●<strong>{光|ひかり}ファイバケーブル</strong>: {石英|せきえい}ガラスやプラスチックなどでできている{細|ほそ}くて{軽|かる}いケーブル。データの{劣化|れっか}や{減衰|げんすい}がほとんどなく{信号|しんごう}を{伝達|でんたつ}することができ、{電磁波|でんじは}の{影響|えいきょう}を{受|う}けない。データの{伝送|でんそう}には{電気信号|でんきしんごう}ではなく{光|ひかり}を{使用|しよう}する。",
              vi: "Cáp đồng trục (chống nhiễu tốt), Cáp xoắn đôi (Twisted Pair — có loại cáp chéo Cross Cable), và Cáp quang (truyền bằng ánh sáng, suy hao cực thấp, miễn nhiễm điện từ).",
            },
          ]),
          `
          <div class="h5-paren">● WANのネットワークトポロジ <span class="vi-text" style="display:inline;border:none;">(Topology mạng WAN)</span></div>
          ${renderTable(
            ["{名称|めいしょう}", "{説明|せつめい}"],
            ["Kiểu kết nối", "Giải thích"],
            [
              [
                {
                  jp: "ポイントツーポイント",
                  vi: "Điểm nối điểm (Point-to-Point)",
                },
                {
                  jp: "1{対|たい}1で2つの{地点|ちてん}を{接続|せつぞく}する{形態|けいたい}。{専用線|せんようせん}を{使|つか}って{接続|せつぞく}する。「2{地点間接続|ちてんかんせつぞく}」という。",
                  vi: "Kết nối trực tiếp 1-1 giữa 2 điểm bằng đường dây thuê riêng.",
                },
              ],
              [
                { jp: "ツリー{型|がた}", vi: "Dạng cây (Tree)" },
                {
                  jp: "ひとつの{地点|ちてん}をもとに、{木|き}の{枝|えだ}が{分|わ}かれるように{地点間|ちてんかん}を{接続|せつぞく}する{形態|けいたい}。{広|ひろ}い{範囲|はんい}のネットワークを{接続|せつぞく}できる。",
                  vi: "Từ một điểm gốc phân nhánh kết nối nhiều điểm như cành cây.",
                },
              ],
            ],
          )}

          <div class="h4-num"><span class="circle-num">2</span><span>ネットワークの${parseRuby("{構成要素|こうせいようそ}")} <span class="vi-text" style="border:none;font-weight:600;">(Các thành phần cấu tạo mạng)</span></span></div>
          ${renderBilingual("ネットワークを{構築|こうちく}するには、ネットワークの{構成機器|こうせいきき}や{規格|きかく}を{理解|りかい}する{必要|ひつよう}があります。", "Để xây dựng mạng, cần hiểu rõ thiết bị cấu thành và các tiêu chuẩn mạng.")}
          <div class="h5-paren">(1) LANの${parseRuby("{構成機器|こうせいきき}")} <span class="vi-text" style="display:inline;border:none;">(Thiết bị cấu thành LAN)</span></div>
          ${renderBilingual("LANの{種類|しゅるい}には、「{有線|ゆうせん}LAN」と「{無線|むせん}LAN」があり、それぞれ{必要|ひつよう}なハードウェアが{異|こと}なります。", "LAN có 2 loại: LAN có dây và LAN không dây, với phần cứng khác nhau.")}
          <div class="h5-paren">● ${parseRuby("{有線|ゆうせん}")}LAN <span class="vi-text" style="display:inline;border:none;">(LAN có dây)</span></div>
          ${renderBilingual("「{有線|ゆうせん}LAN」とは、LANケーブルを{使|つか}って、{有線|ゆうせん}で{通信|つうしん}を{行|おこな}うLANのことです。", "LAN dùng cáp mạng để truyền thông có dây:")}
          ${renderTable(
            ["{名称|めいしょう}", "{説明|せつめい}"],
            ["Thiết bị", "Giải thích"],
            [
              [
                { jp: "LANボード", vi: "Card mạng (LAN Board)" },
                {
                  jp: "ネットワークに{接続|せつぞく}するためのLANケーブルを{差|さ}し{込|こ}む「LANポート」。PC{本体|ほんたい}に{内蔵|ないぞう}されているものが{多|おお}い。",
                  vi: "Bo mạch có cổng LAN để cắm cáp mạng (thường tích hợp sẵn trên máy tính).",
                },
              ],
              [
                { jp: "LANケーブル", vi: "Cáp LAN" },
                {
                  jp: "コンピュータをネットワークに{接続|せつぞく}するためのケーブル。{一般的|いっぱんてき}には、「ツイストペアケーブル」が{使用|しよう}されている。",
                  vi: "Cáp nối máy tính vào mạng (thường dùng cáp xoắn đôi).",
                },
              ],
              [
                { jp: "ハブ(HUB)", vi: "Bộ tập trung Hub" },
                {
                  jp: "LANケーブルを{接続|せつぞく}する{集線装置|しゅうせんそうち}。ネットワークの{中継点|ちゅうけいてん}としての{役割|やくわり}を{担|にな}う。",
                  vi: "Thiết bị tập trung kết nối các cáp LAN, đóng vai trò điểm trung chuyển.",
                },
              ],
            ],
          )}
          `,
        ),

        // ---- PAGE 232 (EVEN) ----
        buildPage(
          232,
          "even",
          renderSanko([
            {
              title: "テザリング",
              titleVi: "Chia sẻ mạng (Tethering)",
              jp: "スマートフォンなどの{携帯端末|けいたいたんまつ}をアクセスポイントのように{用|もち}いて、PCやゲーム{機|き}などをインターネットに{接続|せつぞく}する{機能|きのう}のこと。",
              vi: "Dùng smartphone làm điểm phát Wi-Fi/USB cho PC hoặc máy chơi game kết nối Internet.",
            },
            {
              title: "ホットスポット",
              titleVi: "Điểm phát công cộng (Hotspot)",
              jp: "{無線|むせん}LANアクセスポイントを{設置|せっち}し、{無線|むせん}でインターネットに{接続|せつぞく}できる{空間|くうかん}のこと。",
              vi: "Không gian lắp đặt điểm truy cập không dây giúp kết nối Internet nơi công cộng.",
            },
            {
              title: "センサーネットワーク",
              titleVi: "Mạng cảm biến",
              jp: "{様々|さまざま}な{機器|きき}に{搭載|とうさい}されたセンサーを{使|つか}って{構築|こうちく}するネットワークのこと。センサーの{計測結果|けいそくけっか}を{個別|こべつ}に{判断|はんだん}するのではなく、{複数|ふくすう}のセンサーを{総合的|そうごうてき}に{判断|はんだん}して{機器|きき}を{制御|せいぎょ}できる。",
              vi: "Mạng kết nối các cảm biến trên nhiều thiết bị để tổng hợp dữ liệu và điều khiển.",
            },
          ]),
          `
          <div class="h5-paren">● ${parseRuby("{無線|むせん}")}LAN <span class="vi-text" style="display:inline;border:none;">(LAN không dây)</span></div>
          ${renderBilingual("「{無線|むせん}LAN」とは、{電波|でんぱ}や{赤外線|せきがいせん}を{使|つか}って、{無線|むせん}で{通信|つうしん}を{行|おこな}うLANのことです。LANケーブルを{使|つか}わないので、オフィスのレイアウトを{頻繁|ひんぱん}に{変更|へんこう}したり、{配線|はいせん}が{容易|ようい}でなかったり、または{美観|びかん}を{重視|じゅうし}したりするような{場所|ばしょ}で{利用|りよう}されます。", "LAN dùng sóng vô tuyến hoặc hồng ngoại không cần đi dây, tiện lợi khi thay đổi bố cục văn phòng hoặc cần thẩm mỹ.")}
          ${renderTable(
            ["{名称|めいしょう}", "{説明|せつめい}"],
            ["Thiết bị", "Giải thích"],
            [
              [
                { jp: "{無線|むせん}LANカード", vi: "Card mạng không dây" },
                {
                  jp: "{通信機能|つうしんきのう}を{備|そな}えた{拡張|かくちょう}カードで、{無線|むせん}LANアクセスポイントを{介|かい}してネットワークに{接続|せつぞく}するための{装置|そうち}。PC{本体|ほんたい}に{内蔵|ないぞう}されているものが{多|おお}い。",
                  vi: "Card mở rộng gắn trong máy tính để kết nối qua điểm truy cập không dây (hoặc kết nối trực tiếp giữa các card).",
                },
              ],
              [
                {
                  jp: "{無線|むせん}LANアクセスポイント",
                  vi: "Điểm truy cập không dây (AP)",
                },
                {
                  jp: "{無線|むせん}LANカード{同士|どうし}のデータのやり{取|と}りを{仲介|ちゅうかい}する{装置|そうち}。",
                  vi: "Thiết bị trung gian thu phát dữ liệu giữa các thiết bị không dây trong vùng phủ sóng.",
                },
              ],
            ],
          )}

          <div class="h5-paren">(2) LANの${parseRuby("{規格|きかく}")} <span class="vi-text" style="display:inline;border:none;">(Các chuẩn mạng LAN)</span></div>
          ${renderBilingual("LANには{様々|さまざま}な{規格|きかく}があり、{使用|しよう}するケーブルや{通信方法|つうしんほうほう}などが{決|き}められています。LANの{代表的|だいひょうてき}な{規格|きかく}として、「イーサネット」や「IEEE802.11」などがあります。", "Các chuẩn LAN tiêu biểu gồm Ethernet và IEEE 802.11:")}
          <div class="h5-paren">● イーサネット <span class="vi-text" style="display:inline;border:none;">(Ethernet)</span></div>
          ${renderBilingual("「イーサネット」とは、{有線|ゆうせん}LANを{構築|こうちく}するための{国際標準規格|こくさいひょうじゅんきかく}のことです。", "Chuẩn quốc tế xây dựng LAN có dây:")}
          ${renderTable(
            ["{種類|しゅるい}", "{説明|せつめい}"],
            ["Chuẩn Ethernet", "Giải thích"],
            [
              [
                { jp: "イーサネット", vi: "Ethernet (10Mbps)" },
                {
                  jp: "{通信速度|つうしんそくど}は10Mbpsで、{主|おも}に{企業|きぎょう}や{家庭内|かていない}のコンピュータを{接続|せつぞく}する{用途|ようと}で{使|つか}われる。ツイストペアケーブルを{利用|りよう}した「10BASE-T」などがある。",
                  vi: "Tốc độ 10Mbps, ví dụ 10BASE-T dùng cáp xoắn đôi.",
                },
              ],
              [
                { jp: "ファスト・イーサネット", vi: "Fast Ethernet (100Mbps)" },
                {
                  jp: "{通信速度|つうしんそくど}を100Mbpsに{高|たか}めた、{高速|こうそく}なイーサネット{規格|きかく}。「100BASE-TX」や{光|ひかり}ファイバを{利用|りよう}した「100BASE-FX」などがある。",
                  vi: "Tốc độ 100Mbps (100BASE-TX cáp đồng, 100BASE-FX cáp quang).",
                },
              ],
              [
                {
                  jp: "ギガビット・イーサネット",
                  vi: "Gigabit Ethernet (1Gbps)",
                },
                {
                  jp: "{通信速度|つうしんそくど}を1Gbps(1000Mbps)に{高|たか}めた、{高速|こうそく}なイーサネット{規格|きかく}。「1000BASE-T」や「1000BASE-LX」などがある。",
                  vi: "Tốc độ 1Gbps = 1000Mbps (1000BASE-T, 1000BASE-LX).",
                },
              ],
            ],
          )}
          `,
        ),

        // ---- PAGE 233 (ODD) ----
        buildPage(
          233,
          "odd",
          renderSanko([
            {
              title: "Wi-Fi",
              titleVi: "Thương hiệu Wi-Fi",
              jp: "{高品質|こうひんしつ}な{接続環境|せつぞくかんきょう}を{実現|じつげん}した{無線|むせん}LANのこと。「Wireless Fidelity」の{略|りゃく}。",
              vi: "Tên thương hiệu chứng nhận thiết bị mạng không dây đạt chuẩn tương thích chất lượng cao.",
            },
            {
              title: "メッシュWi-Fi",
              titleVi: "Mesh Wi-Fi",
              jp: "{複数|ふくすう}のアクセスポイントを{設置|せっち}して{網|あみ}の{目|め}のようにWi-Fiを{張|は}り{巡|めぐ}らせること。",
              vi: "Đặt nhiều điểm phát liên kết dạng lưới phủ sóng ổn định khắp không gian rộng.",
            },
            {
              title: "カスケード{接続|せつぞく}",
              titleVi: "Kết nối tầng (Cascade)",
              jp: "{中継装置同士|ちゅうけいそうちどうし}を{接続|せつぞく}すること。リピータハブの{場合|ばあい}は{最大|さいだい}4{台|だい}(100BASE-TXは{最大|さいだい}2{台|だい})までに{制限|せいげん}されている。",
              vi: "Nối các Hub với nhau qua cổng Cascade (Uplink) hoặc dùng cáp chéo nối cổng LAN thường.",
            },
            {
              title: "パケット",
              titleVi: "Gói tin (Packet)",
              jp: "データを{一定|いってい}の{長|なが}さ{以下|いか}に{分割|ぶんかつ}したデータ{転送|てんそう}の{単位|たんい}のこと。{宛先|あてさき}や{分割|ぶんかつ}した{順序|じゅんじょ}などを{記|しる}したヘッダーを{付|つ}けて{送信|そうしん}する。",
              vi: "Đơn vị truyền dữ liệu sau khi cắt nhỏ kèm phần đầu (Header) ghi địa chỉ đích và thứ tự.",
            },
          ]),
          `
          <div class="h5-paren">● IEEE802.11 <span class="vi-text" style="display:inline;border:none;">(Các chuẩn Wi-Fi IEEE 802.11)</span></div>
          ${renderBilingual("「IEEE802.11」とは、{無線|むせん}LANを{構築|こうちく}するための{国際標準規格|こくさいひょうじゅんきかく}のことです。{使用|しよう}する{周波数帯|しゅうはすうたい}や{通信速度|つうしんそくど}によっていくつかの{規格|きかく}があり、{代表的|だいひょうてき}な{規格|きかく}には{次|つぎ}のようなものがあります。", "Chuẩn quốc tế mạng LAN không dây gồm:")}
          ${renderTable(
            [
              "{名称|めいしょう}",
              "{使用周波数帯|しようしゅうはすうたい}",
              "{通信速度|つうしんそくど}",
              "{説明|せつめい}",
            ],
            ["Chuẩn", "Băng tần", "Tốc độ", "Đặc điểm"],
            [
              [
                { jp: "IEEE802.11n", vi: "11n (Wi-Fi 4)" },
                { jp: "2.4GHz / 5GHz", vi: "2.4 / 5GHz" },
                { jp: "600Mbps", vi: "600Mbps" },
                {
                  jp: "{複数|ふくすう}のアンテナ(MIMO)で{高速化|こうそくか}。2.4GHzと5GHzを{使用|しよう}。",
                  vi: "Dùng nhiều ăng-ten (MIMO) đạt lý thuyết 600Mbps.",
                },
              ],
              [
                { jp: "IEEE802.11ac", vi: "11ac (Wi-Fi 5)" },
                { jp: "5GHz", vi: "5GHz" },
                { jp: "6.9Gbps", vi: "6.9Gbps" },
                {
                  jp: "{現在|げんざい}の{主流|しゅりゅう}。5GHz{帯|たい}を{使用|しよう}し{超高速化|ちょうこうそくか}。",
                  vi: "Chuẩn phổ biến hiện nay trên băng tần 5GHz.",
                },
              ],
              [
                { jp: "IEEE802.11ax", vi: "11ax (Wi-Fi 6)" },
                { jp: "2.4GHz / 5GHz", vi: "2.4 / 5GHz" },
                { jp: "9.6Gbps", vi: "9.6Gbps" },
                {
                  jp: "11acの{後継|こうけい}。{複数端末接続|ふくすうたんまつせつぞく}やセキュリティも{強化|きょうか}。",
                  vi: "Thế hệ kế tiếp tối ưu nhiều thiết bị kết nối đồng thời.",
                },
              ],
            ],
          )}
          ${renderBilingual(
            "2.4GHz{帯|たい}は、{電波|でんぱ}が{回|まわ}り{込|こ}みやすく、{障害物|しょうがいぶつ}に{強|つよ}いという{特徴|とくちょう}がありますが、{電子|でんし}レンジやBluetooth{機器|きき}と{干渉|かんしょう}が{起|お}こりやすいです。5GHz{帯|たい}は、{電波|でんぱ}の{直進性|ちょくしんせい}が{高|たか}く{障害物|しょうがいぶつ}に{弱|よわ}いですが、{干渉|かんしょう}が{少|すく}なく{安定|あんてい}しています。",
            "Băng tần 2.4GHz vòng qua vật cản tốt, đi xa nhưng dễ nhiễu (lò vi sóng, Bluetooth). Băng tần 5GHz truyền thẳng nên yếu khi gặp tường cản nhưng ít nhiễu và rất ổn định.",
          )}
          <div class="h5-paren">(3) ${parseRuby("{中継装置|ちゅうけいそうち}")} <span class="vi-text" style="display:inline;border:none;">(Thiết bị chuyển tiếp mạng)</span></div>
          ${renderBilingual("LAN{内|ない}やLAN{同士|どうし}、LANとWANを{接続|せつぞく}してネットワークを{拡張|かくちょう}するには、{様々|さまざま}な{中継装置|ちゅうけいそうち}が{利用|りよう}されます。", "Nhiều thiết bị chuyển tiếp được dùng để mở rộng mạng LAN và kết nối LAN-WAN (xem bảng trang 234).")}
          `,
        ),

        // ---- PAGE 234 (EVEN) ----
        buildPage(
          234,
          "even",
          renderSanko([
            {
              title: "OSI{基本参照|きほんさんしょう}モデル / MACアドレス",
              titleVi: "Mô hình OSI & Địa chỉ MAC",
              jp: "→「3-4-3 1 OSI{基本参照|きほんさんしょう}モデル」 / →「3-4-4 IPアドレス」",
              vi: "Xem các mục 3-4-3 và 3-4-4 bên dưới.",
            },
            {
              title: "レイヤー2スイッチとレイヤー3スイッチ",
              titleVi: "Switch Tầng 2 (L2) & Tầng 3 (L3)",
              jp: "●<strong>L2スイッチ</strong>: 第2層で接続、専用ハードウェア処理でブリッジより高速。<br>●<strong>L3スイッチ</strong>: 第3層で接続、専用ハードウェア処理でルータより高速。",
              vi: "L2 Switch hoạt động ở tầng 2 nhanh hơn Bridge; L3 Switch định tuyến bằng phần cứng ở tầng 3 nhanh hơn Router.",
            },
            {
              title: "デフォルトゲートウェイ",
              titleVi: "Cổng mặc định (Default Gateway)",
              jp: "ネットワーク{外|がい}のコンピュータにアクセスする{際|さい}に{使用|しよう}するルータなどの{機器|きき}のこと。{出入口|でいりぐち}となる。",
              vi: "Cửa ngõ (thường là Router) dùng khi kết nối ra ngoài mạng nội bộ.",
            },
            {
              title: "ISDN / アナログ{回線|かいせん}",
              titleVi: "Đường truyền ISDN & Analog",
              jp: "<strong>ISDN</strong>は{基本|きほん}インタフェース(2B+D)でBチャネル2{本|ほん}+Dチャネル1{本|ほん}。<strong>アナログ{回線|かいせん}</strong>は{最大|さいだい}56kbpsと{低速|ていそく}。",
              vi: "ISDN (2B+D) truyền đồng thời thoại & dữ liệu; đường Analog truyền tối đa 56kbps.",
            },
          ]),
          `
          <div class="h5-paren">● LAN${parseRuby("{内|ない}の{中継装置|ちゅうけいそうち}")} <span class="vi-text" style="display:inline;border:none;">(Thiết bị chuyển tiếp trong nội bộ LAN)</span></div>
          ${renderTable(
            ["{名称|めいしょう}", "{説明|せつめい}"],
            ["Thiết bị", "Giải thích"],
            [
              [
                { jp: "リピータ", vi: "Repeater (Bộ khuếch đại tín hiệu)" },
                {
                  jp: "{伝送距離|でんそうきょり}を{延長|えんちょう}するためにケーブル{上|じょう}を{流|なが}れる{電気信号|でんきしんごう}を{増幅|ぞうふく}させる{装置|そうち}。OSI{基本参照|きほんさんしょう}モデルの{第|だい}1{層|そう}({物理層|ぶつりそう})で{接続|せつぞく}する。「リピータハブ」という。",
                  vi: "Khuếch đại tín hiệu điện để kéo dài khoảng cách cáp. Hoạt động ở Tầng 1 (Vật lý) của mô hình OSI.",
                },
              ],
              [
                { jp: "スイッチングハブ", vi: "Switching Hub (Switch)" },
                {
                  jp: "{宛先|あてさき}MACアドレスが{存在|そんざい}するLANポートだけにパケット{転送|てんそう}する{機能|きのう}を{持|も}っているハブのこと。OSI{基本参照|きほんさんしょう}モデルの{第|だい}2{層|そう}({データリンク層|でーたりんくそう})で{接続|せつぞく}する。",
                  vi: "Học địa chỉ MAC ở từng cổng và chỉ chuyển gói tin tới đúng cổng đích (không giới hạn số tầng nối như Repeater Hub). Hoạt động ở Tầng 2.",
                },
              ],
            ],
          )}

          <div class="h5-paren">● LAN{同士|どうし}・LANとWANの${parseRuby("{中継装置|ちゅうけいそうち}")} <span class="vi-text" style="display:inline;border:none;">(Thiết bị nối các LAN / LAN-WAN)</span></div>
          ${renderTable(
            ["{名称|めいしょう}", "{説明|せつめい}"],
            ["Thiết bị", "Giải thích"],
            [
              [
                { jp: "ブリッジ", vi: "Bridge (Cầu nối)" },
                {
                  jp: "{複数|ふくすう}のLAN{同士|どうし}を{接続|せつぞく}する{装置|そうち}。MACアドレスを{記憶|きおく}し{不要|ふよう}なデータは{流|なが}さない。OSI{第|だい}2{層|そう}({データリンク層|でーたりんくそう})で{接続|せつぞく}。",
                  vi: "Nối các mạng LAN, lọc lưu lượng dựa theo địa chỉ MAC ở Tầng 2.",
                },
              ],
              [
                { jp: "ルータ", vi: "Router (Bộ định tuyến)" },
                {
                  jp: "{複数|ふくすう}のLANやWANを{接続|せつぞく}する{装置|そうち}。{最適|さいてき}な{伝送経路|でんそうけいろ}で{転送|てんそう}する(ルーティング)。OSI{第|だい}3{層|そう}({ネットワーク層|ねっとわーくそう})で{接続|せつぞく}。",
                  vi: "Nối nhiều mạng LAN và WAN, định tuyến (Routing) gói tin theo đường tối ưu ở Tầng 3.",
                },
              ],
              [
                { jp: "ゲートウェイ", vi: "Gateway (Cổng chuyển đổi)" },
                {
                  jp: "プロトコルの{異|こと}なるLANやWANをプロトコル{変換|へんかん}して{接続|せつぞく}する{装置|そうち}。OSI{第|だい}4{層以上|そういじょう}で{接続|せつぞく}する。",
                  vi: "Chuyển đổi giao thức giữa các mạng khác giao thức nhau. Hoạt động từ Tầng 4 trở lên.",
                },
              ],
            ],
          )}

          <div class="h5-paren">● ${parseRuby("{回線接続装置|かいせんせつぞくそうち}")} <span class="vi-text" style="display:inline;border:none;">(Thiết bị đầu cuối kết nối đường truyền)</span></div>
          ${renderTable(
            [
              "{回線|かいせん}の{種類|しゅるい}",
              "{必要|ひつよう}な{機器|きき}",
              "{機器|きき}の{役割|やくわり}",
            ],
            ["Loại đường truyền", "Thiết bị", "Vai trò"],
            [
              [
                { jp: "FTTH", vi: "Cáp quang FTTH" },
                { jp: "メディアコンバータ", vi: "Media Converter" },
                {
                  jp: "{光信号|ひかりしんごう}と{電気信号|でんきしんごう}とを{変換|へんかん}する。",
                  vi: "Chuyển đổi giữa tín hiệu quang và tín hiệu điện.",
                },
              ],
              [
                { jp: "ADSL", vi: "ADSL" },
                { jp: "ADSLモデム / スプリッタ", vi: "ADSL Modem / Splitter" },
                {
                  jp: "デジタルとアナログ{信号|しんごう}を{変換|へんかん} / {音声|おんせい}とデータ{信号|しんごう}を{分離|ぶんり}。",
                  vi: "Điều chế tín hiệu & tách dải tần thoại và dữ liệu.",
                },
              ],
              [
                { jp: "CATV", vi: "Truyền hình cáp" },
                { jp: "ケーブルモデム", vi: "Cable Modem" },
                {
                  jp: "ケーブルテレビ{回線|かいせん}をデータ{通信|つうしん}で{利用|りよう}できるよう{変換|へんかん}。",
                  vi: "Chuyển đổi tín hiệu trên dải tần truyền hình cáp.",
                },
              ],
              [
                { jp: "ISDN", vi: "ISDN" },
                {
                  jp: "DSU / TA / ダイヤルアップルータ",
                  vi: "DSU / TA / Dial-up Router",
                },
                {
                  jp: "デジタル{回線終端|かいせんしゅうたん} / アナログ機器{変換|ききへんかん} / LAN{共有接続|きょうゆうせつぞく}。",
                  vi: "Kết nối đường dây số ISDN, chuyển đổi thiết bị analog.",
                },
              ],
              [
                {
                  jp: "アナログ{回線|かいせん}",
                  vi: "Đường điện thoại Analog",
                },
                {
                  jp: "モデム({変復調装置|へんふくちょうそうち})",
                  vi: "Modem",
                },
                {
                  jp: "デジタル{信号|しんごう}とアナログ{信号|しんごう}とを{変換|へんかん}する。",
                  vi: "Điều chế và giải điều chế tín hiệu số ↔ tương tự.",
                },
              ],
            ],
          )}
          `,
        ),
      ]);
;
// ============== 3-4 NETWORK - PART 2 (pp. 235-241: 3-4-2 & 3-4-3) ==============
      window.registerChapterModule("content-3-4", [
        // ---- PAGE 235 (ODD) ----
        buildPage(
          235,
          "odd",
          renderSanko([
            {
              title: "スパニングツリー",
              titleVi: "Giao thức Spanning Tree (STP)",
              jp: "LANの{中|なか}でデータが{永遠|えいえん}にループするのを{防|ふせ}ぐ{制御機能|せいぎょきのう}のこと。ブリッジに{組|く}み{込|こ}まれる{機能|きのう}である。",
              vi: "Chức năng kiểm soát (tích hợp trong Bridge/Switch) ngăn dữ liệu chạy vòng lặp vĩnh viễn trong mạng LAN.",
            },
            {
              title: "データリンク",
              titleVi: "Liên kết dữ liệu (Data Link)",
              jp: "{論理的|ろんりてき}な{伝送経路|でんそうけいろ}のこと。",
              vi: "Đường truyền dữ liệu logic giữa hai thiết bị.",
            },
            {
              title: "コネクション{方式|ほうしき}",
              titleVi: "Phương thức hướng kết nối",
              jp: "データリンクを{確立|かくりつ}してからデータを{送受信|そうじゅしん}する{方式|ほうしき}のこと。ベーシック{手順|てじゅん}とHDLC{手順|てじゅん}はコネクション{方式|ほうしき}に{相当|そうとう}する。{一方|いっぽう}、データリンクが{確立|かくりつ}したことを{確認|かくにん}せず{送受信|そうじゅしん}する{方法|ほうほう}のことを「コネクションレス{方式|ほうしき}」という。",
              vi: "Thiết lập kết nối trước khi truyền nhận (Connection-oriented); ngược lại truyền ngay không cần xác nhận thiết lập gọi là Connectionless.",
            },
            {
              title: "キャラクタ{同期|どうき}",
              titleVi: "Đồng bộ ký tự",
              jp: "→「1-1-4 1 (3) {信号同期方式|しんごうどうきほうしき}」",
              vi: "→ Xem mục 「1-1-4 1 (3) Phương thức đồng bộ tín hiệu」",
            },
          ]),
          `
    <div class="sub-h3">3-4-2 データの${parseRuby("{制御|せいぎょ}")} <span class="vi-text" style="border:none;font-size:0.82em;">(Kiểm soát truyền dữ liệu)</span></div>
    ${renderBilingual("ネットワークでデータをやり{取|と}りするには、{伝送制御|でんそうせいぎょ}やメディアアクセス{制御方式|せいぎょほうしき}を{理解|りかい}する{必要|ひつよう}があります。", "Để trao đổi dữ liệu qua mạng, cần hiểu về Kiểm soát truyền dẫn và Phương thức kiểm soát truy cập môi trường (MAC).")}

    <div class="h4-num"><span class="circle-num">1</span><span>${parseRuby("{伝送制御|でんそうせいぎょ}")} <span class="vi-text" style="border:none;font-weight:600;">(Kiểm soát truyền dẫn)</span></span></div>
    ${renderBilingual("「{伝送制御|でんそうせいぎょ}」とは、データを{正|ただ}しく{伝送|でんそう}するためのルールのことです。データを{伝送|でんそう}するときの、{基本的|きほんてき}な{流|なが}れは{次|つぎ}のとおりです。", "“Kiểm soát truyền dẫn” là các quy tắc giúp truyền dữ liệu chính xác. Luồng cơ bản gồm 5 bước:")}
    ${renderSteps([
      {
        num: 1,
        titleJp: "{回線|かいせん}の{接続|せつぞく}",
        titleVi: "Kết nối đường truyền",
        jp: "",
        vi: "",
      },
      {
        num: 2,
        titleJp: "データリンクの{確立|かくりつ}",
        titleVi: "Thiết lập liên kết dữ liệu",
        jp: "(Bước 2–4 thuộc データリンク制御 / Kiểm soát liên kết dữ liệu)",
        vi: "",
      },
      {
        num: 3,
        titleJp: "データの{転送|てんそう}",
        titleVi: "Truyền tải dữ liệu",
        jp: "",
        vi: "",
      },
      {
        num: 4,
        titleJp: "データリンクの{終結|しゅうけつ}",
        titleVi: "Kết thúc liên kết dữ liệu",
        jp: "",
        vi: "",
      },
      {
        num: 5,
        titleJp: "{回線|かいせん}の{切断|せつだん}",
        titleVi: "Ngắt kết nối đường truyền",
        jp: "",
        vi: "",
      },
    ])}
    ${renderBilingual("データリンクの{確立|かくりつ}から{終結|しゅうけつ}の{流|なが}れを{制御|せいぎょ}する{手順|てじゅん}のことを、「データリンク{制御|せいぎょ}」といいます。データの{伝送路|でんそうろ}を{制御|せいぎょ}する「ルーティング{制御|せいぎょ}」と、データの{流|なが}れを{制御|せいぎょ}する「フロー{制御|せいぎょ}」があります。", "Quy trình từ bước 2 đến 4 gọi là “Kiểm soát liên kết dữ liệu”. Ngoài ra còn có “Kiểm soát định tuyến (Routing)” và “Kiểm soát luồng (Flow Control)”.")}

    <div class="h4-num"><span class="circle-num">2</span><span>${parseRuby("{伝送制御|でんそうせいぎょ}")}の${parseRuby("{種類|しゅるい}")} <span class="vi-text" style="border:none;font-weight:600;">(Các loại thủ tục truyền dẫn)</span></span></div>
    ${renderBilingual("{代表的|だいひょうてき}な{伝送制御|でんそうせいぎょ}の{手順|てじゅん}には、「ベーシック{手順|てじゅん}」と「HDLC{手順|てじゅん}」があります。", "Các thủ tục tiêu biểu gồm “Thủ tục Basic” và “Thủ tục HDLC”.")}

    <div class="h5-paren">(1) ベーシック${parseRuby("{手順|てじゅん}")} <span class="vi-text" style="display:inline;border:none;">(Thủ tục Basic)</span></div>
    ${renderBilingual(
      "「ベーシック{手順|てじゅん}」は、データをブロックに{分割|ぶんかつ}し、「{伝送制御|でんそうせいぎょ}キャラクター」を{追加|ついか}してデータを{伝送|でんそう}する{手順|てじゅん}のことです。「{基本形|きほんけい}データ{伝送制御手順|でんそうせいぎょてじゅん}」ともいいます。キャラクター{同期方式|どうきほうしき}を{使|つか}い、{伝送|でんそう}できるのはテキストデータだけで、{銀行|ぎんこう}のホストコンピュータとATM{端末|たんまつ}との{伝送|でんそう}など{確実性|かくじつせい}が{要求|ようきゅう}される{場合|ばあい}に{使|つか}われる{手順|てじゅん}です。",
      "“Thủ tục Basic” chia dữ liệu thành các khối và gắn thêm “Ký tự điều khiển truyền dẫn”, dùng đồng bộ ký tự, chỉ truyền được dữ liệu văn bản; hay dùng ở nơi đòi hỏi độ tin cậy cao như máy chủ ngân hàng và cây ATM.",
    )}
    `,
        ),

        // ---- PAGE 236 (EVEN) ----
        buildPage(
          236,
          "even",
          renderSanko([
            {
              title: "パリティチェック",
              titleVi: "Kiểm tra chẵn lẻ (Parity Check)",
              jp: "ベーシック{手順|てじゅん}の{誤|あやま}り{制御|せいぎょ}は「パリティチェック」によって{行|おこな}われる。",
              vi: "Kiểm soát lỗi của thủ tục Basic thực hiện bằng Parity Check.",
            },
            {
              title: "マルチリンク{手順|てじゅん}",
              titleVi: "Thủ tục Multi-link",
              jp: "{複数|ふくすう}のデータリンクを{束|たば}ねて、ひとつのデータリンクとしてデータを{送受信|そうじゅしん}する{手順|てじゅん}のこと。HDLC{手順|てじゅん}で{採用|さいよう}されている。",
              vi: "Gộp nhiều liên kết dữ liệu thành một đường truyền chung tốc độ cao (dùng trong HDLC).",
            },
            {
              title: "HDLC / FCS / CRC{符号|ふごう}",
              titleVi: "HDLC, FCS & Mã CRC",
              jp: "<strong>HDLC</strong>: High-level Data Link Control。<strong>FCS</strong>: Frame Check Sequence。HDLC{手順|てじゅん}の{誤|あやま}り{制御|せいぎょ}は「CRC{符号|ふごう}」によって{行|おこな}われる。",
              vi: "Kiểm soát lỗi của HDLC dùng mã kiểm tra dư vòng (CRC) lưu trong trường FCS.",
            },
          ]),
          `
    ${renderTable(
      ["{符号|ふごう}", "{意味|いみ}"],
      ["Ký tự điều khiển", "Ý nghĩa"],
      [
        [
          { jp: "SOH", vi: "SOH" },
          {
            jp: "ヘディング{開始|かいし}",
            vi: "Bắt đầu phần tiêu đề (Start of Heading)",
          },
        ],
        [
          { jp: "STX", vi: "STX" },
          {
            jp: "テキスト{開始|かいし}",
            vi: "Bắt đầu nội dung văn bản (Start of Text)",
          },
        ],
        [
          { jp: "ETX", vi: "ETX" },
          {
            jp: "テキスト{終了|しゅうりょう}",
            vi: "Kết thúc nội dung văn bản (End of Text)",
          },
        ],
        [
          { jp: "ENQ", vi: "ENQ" },
          {
            jp: "{問合|といあわ}せ",
            vi: "Hỏi thăm thiết lập kết nối (Enquiry)",
          },
        ],
        [
          { jp: "ACK", vi: "ACK" },
          {
            jp: "{肯定応答|こうていおうとう}",
            vi: "Phản hồi đồng ý / đã nhận tốt (Acknowledge)",
          },
        ],
        [
          { jp: "NAK", vi: "NAK" },
          {
            jp: "{否定応答|ひていおうとう}",
            vi: "Phản hồi từ chối / lỗi (Negative Acknowledge)",
          },
        ],
        [
          { jp: "SYN", vi: "SYN" },
          {
            jp: "{同期信号|どうきしんごう}",
            vi: "Tín hiệu đồng bộ (Synchronous Idle)",
          },
        ],
      ],
    )}
    <div class="diagram-card" style="font-size:0.82rem;">
      <strong>● メッセージの構成 (Cấu trúc thông điệp Basic):</strong><br>
      <code>| SOH | ヘディング (Header) | STX | テキスト (Dữ liệu) | ETX |</code>
    </div>

    <div class="h5-paren">● データリンクの${parseRuby("{確立方法|かくりつほうほう}")} <span class="vi-text" style="display:inline;border:none;">(Phương thức thiết lập liên kết dữ liệu)</span></div>
    ${renderTable(
      ["{名称|めいしょう}", "{説明|せつめい}"],
      ["Phương thức", "Giải thích"],
      [
        [
          {
            jp: "コンテンション{方式|ほうしき}",
            vi: "Phương thức Contention (Tranh chấp)",
          },
          {
            jp: "ポイントツーポイント(1{対|たい}1)の{通信|つうしん}において、データリンクを{確立|かくりつ}させる{方法|ほうほう}。{送信側|そうしんがわ}から「ENQ」を{送信|そうしん}し、{受信側|じゅしんがわ}が「ACK」を{返|かえ}すことによってデータリンクが{確立|かくりつ}する。{受信側|じゅしんがわ}が「NAK」を{返|かえ}した{場合|ばあい}は、「ACK」になるまで「ENQ」を{繰|く}り{返|かえ}す。",
            vi: "Dùng cho kết nối 1-1: bên gửi phát ENQ, bên nhận trả ACK thì thiết lập liên kết (nếu trả NAK thì gửi lại ENQ cho tới khi được ACK).",
          },
        ],
        [
          {
            jp: "ポーリング／セレクティング{方式|ほうしき}",
            vi: "Polling / Selecting",
          },
          {
            jp: "マルチポイント(1{対多|たいた})の{通信|つうしん}において、データリンクを{確立|かくりつ}させる{方法|ほうほう}。ホスト{側|がわ}から「ENQ」を{送信|そうしん}し、{各端末|かくたんまつ}が「ACK」を{返|かえ}すことによってデータリンクが{確立|かくりつ}する。{送信|そうしん}するデータがあるかどうかを{問|と}い{合|あ}わせることを「ポーリング」、{受信可能|じゅしんかのう}かどうかを{問|と}い{合|あ}わせることを「セレクティング」という。",
            vi: "Dùng cho kết nối 1-nhiều: Máy chủ gửi ENQ hỏi các trạm đầu cuối. Hỏi xem trạm có dữ liệu gửi không gọi là Polling; hỏi trạm có sẵn sàng nhận không gọi là Selecting.",
          },
        ],
      ],
    )}

    <div class="h5-paren">(2) HDLC${parseRuby("{手順|てじゅん}")} <span class="vi-text" style="display:inline;border:none;">(Thủ tục HDLC)</span></div>
    ${renderBilingual(
      "「HDLC{手順|てじゅん}」とは、フラグシーケンスやアドレスなどを{含|ふく}んだフレームを{構成|こうせい}し、フレーム{単位|たんい}でデータを{伝送|でんそう}する{手順|てじゅん}のことです。フラグ{同期方式|どうきほうしき}を{使|つか}い、ベーシック{手順|てじゅん}と{比|くら}べて{効率|こうりつ}と{性能|せいのう}に{優|すぐ}れ、{高速|こうそく}にデータを{伝送|でんそう}する{場合|ばあい}に{使|つか}われます。",
      "“Thủ tục HDLC” đóng gói dữ liệu thành các Khung (Frame) dùng đồng bộ cờ (Flag), hiệu quả và tốc độ cao hơn hẳn thủ tục Basic.",
    )}
    <div class="diagram-card" style="font-size:0.8rem;overflow-x:auto;">
      <div class="diagram-title">${parseRuby("HDLCフレームの{構成|こうせい}")} / Cấu trúc Frame HDLC (p.236)</div>
      <table class="tb-table" style="margin:0;">
        <thead><tr><th>フラグシーケンス (8 bit)</th><th>アドレス (8 bit)</th><th>制御 (8 bit)</th><th>情報 (n bit)</th><th>FCS (16 bit)</th><th>フラグシーケンス (8 bit)</th></tr></thead>
        <tbody><tr><td>Bit đồng bộ (<code>01111110</code>)</td><td>Địa chỉ bên gửi</td><td>Số thứ tự frame</td><td>Dữ liệu truyền</td><td>Mã kiểm lỗi CRC</td><td>Bit đồng bộ (<code>01111110</code>)</td></tr></tbody>
      </table>
    </div>
    `,
        ),

        // ---- PAGE 237-238 (SPREAD) ----
        buildPage(
          "237-238",
          "odd",
          renderSanko([
            {
              title: "MAC / CSMA/CD",
              titleVi: "MAC & CSMA/CD",
              jp: "<strong>MAC</strong>: Media Access Control。<br><strong>CSMA/CD</strong>: Carrier Sense Multiple Access with Collision Detection。",
              vi: "MAC: Kiểm soát truy cập môi trường; CSMA/CD: Đa truy cập cảm nhận sóng mang phát hiện xung đột.",
            },
            {
              title: "CSMA/CA{方式|ほうしき}",
              titleVi: "Phương thức CSMA/CA (dùng cho Wi-Fi)",
              jp: "CSMA/CD{方式|ほうしき}では{衝突|しょうとつ}が{検出|けんしゅつ}されるとすぐに{送信|そうしん}を{中止|ちゅうし}し{待機|たいき}してから{再送信|さいそうしん}するのに{対|たい}し、CSMA/CA{方式|ほうしき}では、{送信|そうしん}の{前|まえ}に{毎回待機時間|まいかいたいきじかん}を{入|い}れて、{一定時間以上継続|いっていじかんいじょうけいぞく}して{空|あ}いていることを{確認|かくにん}する。{衝突|しょうとつ}を{検出|けんしゅつ}しにくい{無線|むせん}LANなどで{使用|しよう}される。「Collision Avoidance」の{略|りゃく}。",
              vi: "CSMA/CA (Tránh xung đột) dùng trong mạng không dây Wi-Fi: trước khi gửi luôn chờ thêm khoảng thời gian ngẫu nhiên để chắc chắn kênh rảnh, tránh xung đột ngay từ đầu.",
            },
            {
              title: "OSI",
              titleVi: "Tổ chức/Mô hình OSI",
              jp: "「Open Systems Interconnection」の{略|りゃく}。",
              vi: "Viết tắt của Open Systems Interconnection.",
            },
          ]),
          `
    <div class="h4-num"><span class="circle-num">3</span><span>メディアアクセス${parseRuby("{制御方式|せいぎょほうしき}")} <span class="vi-text" style="border:none;font-weight:600;">(Kiểm soát truy cập môi trường - MAC)</span></span></div>
    ${renderBilingual("「メディアアクセス{制御方式|せいぎょほうしき}」とは、データをどのような{方法|ほうほう}で{伝送路|でんそうろ}に{送受信|そうじゅしん}するかなどを{制御|せいぎょ}する{方式|ほうしき}のことです。「MAC{方式|ほうしき}」ともいいます。", "Là phương thức điều khiển cách thức gửi/nhận dữ liệu trên đường truyền chung, khác nhau tùy topology LAN:")}

    <div class="h5-paren">(1) CSMA/CD${parseRuby("{方式|ほうしき}")} <span class="vi-text" style="display:inline;border:none;">(Phương thức CSMA/CD - Trang 237)</span></div>
    ${renderBilingual(
      "「CSMA/CD{方式|ほうしき}」とは、{伝送路|でんそうろ}が{空|あ}いているかどうかを{確認|かくにん}してから、データを{送信|そうしん}する{方式|ほうしき}のことです。そのとき、{伝送路|でんそうろ}が{空|あ}いていればデータを{送信|そうしん}し、{空|あ}いていなければ{一時待機|いちじたいき}してからデータを{送信|そうしん}します。{複数|ふくすう}のコンピュータから{同時|どうじ}にデータが{送信|そうしん}されると、「{衝突|しょうとつ}(コリジョン)」が{発生|はっせい}します。{衝突|しょうとつ}が{検出|けんしゅつ}されると、データを{送信|そうしん}したそれぞれのコンピュータが{一時待機|いちじたいき}し、{時間|じかん}をずらして{再送信|さいそうしん}します。そのため、LAN{上|じょう}に{流|なが}すべきデータが{多|おお}くなればなるほど、{同時|どうじ}にデータを{送信|そうしん}する{可能性|かのうせい}が{高|たか}くなり、{伝送効率|でんそうこうりつ}が{下|さ}がります。バス{型|がた}やスター{型|がた}のLANで{多|おお}く{使|つか}われている{方式|ほうしき}です。",
      "Nghe ngóng đường truyền rảnh rồi mới gửi. Nếu nhiều máy cùng gửi gây “Xung đột (Collision)”, các máy sẽ dừng, chờ thời gian ngẫu nhiên lệch nhau rồi gửi lại. Lưu lượng càng đông càng dễ xung đột nên hiệu suất giảm. Dùng trong LAN Bus và Star.",
    )}

    <div class="h5-paren">(2) トークンパッシング${parseRuby("{方式|ほうしき}")} <span class="vi-text" style="display:inline;border:none;">(Chuyển thẻ bài - Token Passing, Trang 238)</span></div>
    ${renderBilingual(
      "「トークンパッシング{方式|ほうしき}」とは、データの{送信権|そうしんけん}を{表|あらわ}す「トークン」を{伝送路|でんそうろ}{上|じょう}に{一定方向|いっていほうこう}で{巡回|じゅんかい}させ、トークンを{受|う}け{取|と}ったコンピュータだけがデータを{送信|そうしん}する{権利|けんり}を{得|え}ることができる{方式|ほうしき}のことです。トークンを{持|も}たないコンピュータはデータを{送信|そうしん}できないため、{同時|どうじ}に{複数|ふくすう}のコンピュータが{送信|そうしん}することはなくデータの{衝突|しょうとつ}は{発生|はっせい}しません。{主|おも}にリング{型|がた}のLANで{使|つか}われている{方式|ほうしき}です。",
      "Cho một “Thẻ bài (Token)” đại diện cho quyền gửi chạy vòng tròn theo một chiều; chỉ máy nào giữ Token mới được gửi dữ liệu nên không bao giờ xảy ra xung đột. Chủ yếu dùng trong mạng LAN dạng Ring.",
    )}

    <div class="sub-h3">3-4-3 ${parseRuby("{通信|つうしん}プロトコル")} <span class="vi-text" style="border:none;font-size:0.82em;">(Giao thức truyền thông)</span></div>
    ${renderBilingual("「プロトコル」とは、ネットワーク{上|じょう}でコンピュータ{同士|どうし}がデータ{通信|つうしん}をするための{決|き}まりごと(ルール)のことです。「{通信|つうしん}プロトコル」ともいいます。", "“Giao thức (Protocol)” là bộ quy tắc để các máy tính giao tiếp dữ liệu với nhau trên mạng.")}
    `,
        ),

        // ---- PAGE 239 (ODD) ----
        buildPage(
          239,
          "odd",
          renderSanko([
            {
              title: "データの{単位|たんい}",
              titleVi: "Đơn vị dữ liệu theo từng tầng OSI",
              jp: "下位層へ渡される前にヘッダーが追加され、データの単位が変化する。<br>・トランスポート層: <strong>セグメント</strong> (Segment)<br>・ネットワーク層: <strong>パケット</strong> (Packet)<br>・データリンク層: <strong>フレーム</strong> (Frame)<br>・物理層: <strong>ビット</strong> (Bit)",
              vi: "Mỗi tầng đóng gói thêm Header: Tầng 4 = Segment, Tầng 3 = Packet, Tầng 2 = Frame, Tầng 1 = Bit.",
            },
          ]),
          `
    <div class="h4-num"><span class="circle-num">1</span><span>OSI${parseRuby("{基本参照|きほんさんしょう}")}モデル <span class="vi-text" style="border:none;font-weight:600;">(Mô hình tham chiếu chuẩn OSI 7 tầng)</span></span></div>
    ${renderBilingual(
      "「OSI{基本参照|きほんさんしょう}モデル」とは、{通信|つうしん}プロトコルを{階層|かいそう}(レイヤー)に{分|わ}け、それぞれの{階層|かいそう}で{実現|じつげん}する{機能|きのう}を{定義|ていぎ}したものです。ネットワークを{考|かんが}えるうえで{基本|きほん}となる{概念|がいねん}です。",
      "Mô hình tham chiếu chuẩn OSI chia chức năng truyền thông mạng thành 7 tầng (Layer) rõ ràng:",
    )}
    ${renderTable(
      ["{階層|かいそう}", "{説明|せつめい}"],
      ["Tầng (Layer)", "Chức năng"],
      [
        [
          {
            jp: "{第|だい}7{層|そう} アプリケーション{層|そう}",
            vi: "Tầng 7: Ứng dụng",
          },
          {
            jp: "ファイル{転送|てんそう}や{電子|でんし}メールなどの{通信|つうしん}サービスを{提供|ていきょう}する。",
            vi: "Cung cấp dịch vụ truyền thông cho ứng dụng (Web, Email, truyền tệp...).",
          },
        ],
        [
          {
            jp: "{第|だい}6{層|そう} プレゼンテーション{層|そう}",
            vi: "Tầng 6: Trình diễn",
          },
          {
            jp: "データを{通信|つうしん}に{適|てき}した{形式|けいしき}に{変換|へんかん}したり、アプリケーション{層|そう}に{適|てき}した{形式|けいしき}に{変換|へんかん}したりする。",
            vi: "Chuyển đổi định dạng dữ liệu (mã hóa, nén, bảng mã ký tự...).",
          },
        ],
        [
          {
            jp: "{第|だい}5{層|そう} セッション{層|そう}",
            vi: "Tầng 5: Phiên",
          },
          {
            jp: "{通信|つうしん}の{開始|かいし}と{終了|しゅうりょう}を{認識|にんしき}する。",
            vi: "Thiết lập, duy trì và kết thúc phiên giao tiếp.",
          },
        ],
        [
          {
            jp: "{第|だい}4{層|そう} トランスポート{層|そう}",
            vi: "Tầng 4: Giao vận",
          },
          {
            jp: "{通信異常|つうしんいじょう}が{発生|はっせい}したときに、{再送|さいそう}するなどの{信頼性|しんらいせい}のある{通信|つうしん}を{保証|ほしょう}する。",
            vi: "Đảm bảo truyền tin cậy (kiểm lỗi, gửi lại, phân cổng Port).",
          },
        ],
        [
          {
            jp: "{第|だい}3{層|そう} ネットワーク{層|そう}",
            vi: "Tầng 3: Mạng",
          },
          {
            jp: "{複数|ふくすう}のネットワークにまたがったコンピュータ{間|かん}のデータ{転送|てんそう}やデータの{中継|ちゅうけい}をする。",
            vi: "Định tuyến và truyền gói tin xuyên qua nhiều mạng (địa chỉ IP).",
          },
        ],
        [
          {
            jp: "{第|だい}2{層|そう} データリンク{層|そう}",
            vi: "Tầng 2: Liên kết dữ liệu",
          },
          {
            jp: "{隣接|りんせつ}するコンピュータ{間|かん}でデータを{送信|そうしん}する。",
            vi: "Truyền khung dữ liệu giữa các thiết bị kề nhau trong LAN (địa chỉ MAC).",
          },
        ],
        [
          {
            jp: "{第|だい}1{層|そう} {物理層|ぶつりそう}",
            vi: "Tầng 1: Vật lý",
          },
          {
            jp: "データを{電気信号|でんきしんごう}に{変換|へんかん}し、{伝送|でんそう}する。",
            vi: "Chuyển đổi bit thành tín hiệu điện/quang/sóng để truyền trên cáp.",
          },
        ],
      ],
    )}

    <div class="h4-num"><span class="circle-num">2</span><span>TCP/IP <span class="vi-text" style="border:none;font-weight:600;">(Bộ giao thức TCP/IP)</span></span></div>
    ${renderBilingual(
      "「TCP/IP」とは、インターネットでデータ{通信|つうしん}するためのプロトコルであり、TCPとIPというプロトコルを{中心|ちゅうしん}とした{複数|ふくすう}のプロトコルの{集|あつ}まりのことです。TCP/IPは、OSI{基本参照|きほんさんしょう}モデルと{同様|どうよう}に{階層構造|かいそうこうぞう}で{体系化|たいけいか}されています。",
      "TCP/IP là bộ giao thức chuẩn của Internet, hệ thống hóa thành 4 tầng tương ứng với 7 tầng OSI:",
    )}
    ${renderTable(
      [
        "OSI{基本参照|きほんさんしょう}モデル",
        "TCP/IP",
        "{主|おも}なプロトコル",
      ],
      ["Mô hình OSI", "Tầng TCP/IP (4 tầng)", "Giao thức chính"],
      [
        [
          {
            jp: "{第|だい}7{層|そう} アプリケーション{層|そう}<br>{第|だい}6{層|そう} プレゼンテーション{層|そう}<br>{第|だい}5{層|そう} セッション{層|そう}",
            vi: "Tầng 7, 6, 5",
          },
          { jp: "アプリケーション{層|そう}", vi: "Tầng Ứng dụng" },
          {
            jp: "SMTP, POP3, IMAP4, HTTP, FTP, TELNET, SNMP, DNS, DHCP, NTP",
            vi: "Các giao thức ứng dụng",
          },
        ],
        [
          { jp: "{第|だい}4{層|そう} トランスポート{層|そう}", vi: "Tầng 4" },
          { jp: "トランスポート{層|そう}", vi: "Tầng Giao vận" },
          { jp: "TCP, UDP", vi: "TCP, UDP" },
        ],
        [
          { jp: "{第|だい}3{層|そう} ネットワーク{層|そう}", vi: "Tầng 3" },
          { jp: "インターネット{層|そう}", vi: "Tầng Internet" },
          { jp: "IP, ICMP, ARP", vi: "IP, ICMP, ARP" },
        ],
        [
          {
            jp: "{第|だい}2{層|そう} データリンク{層|そう}<br>{第|だい}1{層|そう} {物理層|ぶつりそう}",
            vi: "Tầng 2, 1",
          },
          {
            jp: "ネットワークインタフェース{層|そう}",
            vi: "Tầng Giao diện mạng",
          },
          { jp: "PPP, PPPoE, IPoE", vi: "PPP, PPPoE, IPoE" },
        ],
      ],
    )}
    `,
        ),

        // ---- PAGE 240-241 (SPREAD) ----
        buildPage(
          "240-241",
          "even",
          renderSanko([
            {
              title: "TCPとUDPの{違|ちが}い",
              titleVi: "Khác biệt giữa TCP và UDP",
              jp: "いずれもOSI{第|だい}4{層|そう}に{相当|そうとう}する。TCPは{通信相手|つうしんあいて}に{送信|そうしん}されたことを{確認|かくにん}しながら{通信|つうしん}を{行|おこな}い、{信頼性|しんらいせい}が{高|たか}い。UDPは{確認|かくにん}しないで{通信|つうしん}を{行|おこな}い、{信頼性|しんらいせい}よりも{速度|そくど}を{重視|じゅうし}して{通信|つうしん}する。",
              vi: "TCP xác nhận đã nhận (hướng kết nối, tin cậy cao); UDP gửi thẳng không xác nhận (không kết nối, ưu tiên tốc độ cho video/thoại).",
            },
            {
              title: "ポート{番号|ばんごう}の{代表例|だいひょうれい}",
              titleVi: "Các cổng (Port) tiêu biểu",
              jp: "<strong>20, 21</strong>: FTP / <strong>23</strong>: TELNET / <strong>25</strong>: SMTP / <strong>80</strong>: HTTP / <strong>8080</strong>: {代替|だいたい}HTTP",
              vi: "Số cổng giúp xác định đúng ứng dụng nhận dữ liệu trên máy chủ.",
            },
          ]),
          `
    <div class="h5-paren">(1) アプリケーション${parseRuby("{層|そう}")} <span class="vi-text" style="display:inline;border:none;">(Tầng Ứng dụng)</span></div>
    ${renderTable(
      ["{名称|めいしょう}", "{説明|せつめい}"],
      ["Giao thức", "Chức năng"],
      [
        [
          { jp: "SMTP", vi: "SMTP" },
          {
            jp: "{電子|でんし}メールを{送信|そうしん}またはメールサーバ{間|かん}で{転送|てんそう}する。(Simple Mail Transfer Protocol)",
            vi: "Gửi email và chuyển tiếp email giữa các máy chủ mail.",
          },
        ],
        [
          { jp: "POP3 (ポップ)", vi: "POP3" },
          {
            jp: "メールサーバから{電子|でんし}メールを{受信|じゅしん}する。(Post Office Protocol version3)",
            vi: "Nhận (tải) email từ máy chủ về máy.",
          },
        ],
        [
          { jp: "IMAP4 (アイマップ)", vi: "IMAP4" },
          {
            jp: "メールサーバに{保存|ほぞん}されている{電子|でんし}メールを{選択|せんたく}して{受信|じゅしん}することができる。",
            vi: "Xem và quản lý email trực tiếp trên máy chủ từ nhiều thiết bị.",
          },
        ],
        [
          { jp: "HTTP", vi: "HTTP" },
          {
            jp: "ハイパーテキストを{転送|てんそう}する。(HyperText Transfer Protocol)",
            vi: "Truyền tải trang Web (siêu văn bản).",
          },
        ],
        [
          { jp: "FTP", vi: "FTP" },
          {
            jp: "ファイルを{転送|てんそう}する。(File Transfer Protocol)",
            vi: "Truyền tải tệp tin lên/xuống máy chủ.",
          },
        ],
        [
          { jp: "TELNET (テルネット)", vi: "TELNET" },
          {
            jp: "ネットワークを{介|かい}してコンピュータをリモートで{遠隔操作|えんかくそうさ}する。",
            vi: "Điều khiển máy tính từ xa (không mã hóa).",
          },
        ],
        [
          { jp: "SNMP", vi: "SNMP" },
          {
            jp: "ネットワークを{介|かい}してネットワークに{接続|せつぞく}された{通信機器|つうしんきき}を{管理|かんり}する。",
            vi: "Giám sát và quản lý thiết bị mạng.",
          },
        ],
        [
          { jp: "DNS", vi: "DNS" },
          {
            jp: "IPアドレスとドメイン{名|めい}を{対応付|たいおうづ}ける。(Domain Name System)",
            vi: "Phân giải tên miền ↔ địa chỉ IP.",
          },
        ],
        [
          { jp: "DHCP", vi: "DHCP" },
          {
            jp: "ネットワークに{接続|せつぞく}しているコンピュータに{対|たい}し、{使用|しよう}していないIPアドレスを{自動的|じどうてき}に{割|わ}り{振|ふ}る。",
            vi: "Cấp phát tự động địa chỉ IP cho các máy tính kết nối mạng.",
          },
        ],
        [
          { jp: "NTP", vi: "NTP" },
          {
            jp: "ネットワークを{介|かい}して{各装置|かくそうち}の{時刻|じこく}を{同期|どうき}する。(Network Time Protocol)",
            vi: "Đồng bộ thời gian hệ thống qua mạng.",
          },
        ],
      ],
    )}

    <div class="h5-paren">(2) トランスポート${parseRuby("{層|そう}")} <span class="vi-text" style="display:inline;border:none;">(Tầng Giao vận)</span></div>
    ${renderTable(
      ["{名称|めいしょう}", "{説明|せつめい}"],
      ["Giao thức", "Giải thích"],
      [
        [
          { jp: "TCP", vi: "TCP" },
          {
            jp: "データが{正|ただ}しく{送信|そうしん}されたことを{確認|かくにん}しながら{通信|つうしん}を{行|おこな}い、{信頼性|しんらいせい}の{高|たか}いデータ{転送|てんそう}サービスを{提供|ていきょう}する。「コネクション{型|がた}プロトコル」のひとつ。",
            vi: "Giao thức hướng kết nối, đảm bảo độ tin cậy cao.",
          },
        ],
        [
          { jp: "UDP", vi: "UDP" },
          {
            jp: "データが{正|ただ}しく{送信|そうしん}されたことを{確認|かくにん}しないため{信頼性|しんらいせい}は{保証|ほしょう}しないが、{高速|こうそく}データ{転送|てんそう}サービスを{提供|ていきょう}する。「コネクションレス{型|がた}プロトコル」のひとつ。",
            vi: "Giao thức không kết nối, ưu tiên tốc độ truyền nhanh.",
          },
        ],
      ],
    )}

    <div class="h5-paren">(3) インターネット${parseRuby("{層|そう}")} <span class="vi-text" style="display:inline;border:none;">(Tầng Internet - Trang 241)</span></div>
    ${renderTable(
      ["{名称|めいしょう}", "{説明|せつめい}"],
      ["Giao thức", "Giải thích"],
      [
        [
          { jp: "IP", vi: "IP" },
          {
            jp: "ネットワーク{上|じょう}で{一意|いちい}のアドレスを{使|つか}って{個別|こべつ}のコンピュータやサーバを{識別|しきべつ}する。(Internet Protocol)",
            vi: "Định danh thiết bị và chuyển gói tin qua các mạng.",
          },
        ],
        [
          { jp: "ICMP", vi: "ICMP" },
          {
            jp: "IPパケットによる{通信状態|つうしんじょうたい}をメッセージで{送信|そうしん}する。(pingコマンドで{利用|りよう})",
            vi: "Báo lỗi và kiểm tra trạng thái truyền IP (dùng trong lệnh ping).",
          },
        ],
        [
          { jp: "ARP", vi: "ARP" },
          {
            jp: "データを{送信|そうしん}する{際|さい}に、{送信先|そうしんさき}IPアドレスから{相手|あいて}のMACアドレスを{検知|けんち}する。",
            vi: "Tìm địa chỉ MAC (vật lý) từ địa chỉ IP đích đã biết.",
          },
        ],
      ],
    )}

    <div class="h5-paren">(4) ネットワークインタフェース${parseRuby("{層|そう}")} <span class="vi-text" style="display:inline;border:none;">(Tầng Giao diện mạng - Trang 241)</span></div>
    ${renderTable(
      ["{名称|めいしょう}", "{説明|せつめい}"],
      ["Giao thức", "Giải thích"],
      [
        [
          { jp: "PPP", vi: "PPP" },
          {
            jp: "2つの{地点|ちてん}を{接続|せつぞく}して{通信|つうしん}を{行|おこな}う。{電話回線|でんわかいせん}を{利用|りよう}したコンピュータ{間|かん}の{接続|せつぞく}などで{使|つか}われる。",
            vi: "Giao thức điểm-nối-điểm qua đường truyền nối tiếp.",
          },
        ],
        [
          { jp: "PPPoE", vi: "PPPoE" },
          {
            jp: "LAN{上|じょう}でPPP{機能|きのう}を{提供|ていきょう}する。PPPを{応用|おうよう}して、インターネットで{利用|りよう}できるようにしたもの。(PPP over Ethernet)",
            vi: "Đóng gói PPP chạy trên nền Ethernet (dùng xác thực nhà mạng).",
          },
        ],
        [
          { jp: "IPoE", vi: "IPoE" },
          {
            jp: "LAN{上|じょう}でIPパケットを{伝送|でんそう}して{通信|つうしん}を{行|おこな}う。PPPoEと{比較|ひかく}して、より{高速通信|こうそくつうしん}が{可能|かのう}となる。(IP over Ethernet)",
            vi: "Truyền trực tiếp gói IP trên Ethernet không qua PPP, tốc độ cao hơn PPPoE.",
          },
        ],
      ],
    )}
    `,
        ),
      ]);
;
// ============== 3-4 NETWORK - PART 3 (pp. 241-246: 3-4-4 & 3-4-5) ==============
      window.registerChapterModule("content-3-4", [
        // ---- PAGE 241-242 (SPREAD) ----
        buildPage(
          "241-242",
          "odd",
          renderSanko([
            {
              title: "VLAN / {認証|にんしょう}VLAN",
              titleVi: "Mạng LAN ảo & VLAN xác thực",
              jp: "{物理的|ぶつりてき}に{接続|せつぞく}せず、{仮想的|かそうてき}に{構築|こうちく}されたLANのこと(Virtual LAN)。{認証|にんしょう}VLANは{利用者認証|りようしゃにんしょう}を{組|く}み{合|あ}わせて{不正端末|ふせいたんまつ}を{排除|はいじょ}する。",
              vi: "Chia các cổng trên Switch thành các mạng LAN logic tách biệt; VLAN xác thực kết hợp kiểm tra ID/mật khẩu trước khi cho vào mạng.",
            },
            {
              title: "MACアドレス / オクテット",
              titleVi: "Địa chỉ MAC (48 bit) & Octet",
              jp: "<strong>MACアドレス</strong>: 48ビットの{一意|いちい}の{番号|ばんごう}({前半|ぜんはん}24ビットはベンダーID、{後半|こうはん}24ビットは{固有製造番号|こゆうせいぞうばんごう})。「{物理|ぶつり}アドレス」ともいう。<br><strong>オクテット</strong>: 2{進数|しんすう}で8ビットを{表|あらわ}す{単位|たんい}のこと。",
              vi: "Địa chỉ MAC dài 48 bit gắn cứng trên card mạng; 1 Octet = 8 bit.",
            },
            {
              title: "ループバック / マルチキャスト / ブロードキャスト",
              titleVi: "Các địa chỉ đặc biệt",
              jp: "<strong>ループバック</strong>: <code>127.0.0.0</code>で{始|はじ}まり、{自分自身|じぶんじしん}を{表|あらわ}す。<br><strong>ユニキャスト</strong>: {単一|たんいつ}の{相手|あいて}に{送信|そうしん}。<br><strong>マルチキャスト</strong>: {複数|ふくすう}の{相手|あいて}を{指定|してい}して{送信|そうしん}。<br><strong>ブロードキャスト</strong>: {同一|どういつ}ネットワーク{内|ない}のすべての{機器|きき}に{送信|そうしん}。",
              vi: "127.x.x.x là Loopback (chính máy mình); Unicast = 1-1; Multicast = 1-nhóm; Broadcast = 1-tất cả trong mạng.",
            },
            {
              title: "JPNIC",
              titleVi: "Tổ chức quản lý IP Nhật Bản",
              jp: "「Japan Network Information Center」の{略|りゃく}。",
              vi: "Tổ chức điều phối địa chỉ IP và tên miền tại Nhật Bản.",
            },
          ]),
          `
    <div class="sub-h3">3-4-4 IPアドレス <span class="vi-text" style="border:none;font-size:0.82em;">(Địa chỉ IP)</span></div>
    ${renderBilingual(
      "「IPアドレス」とは、ネットワークに{接続|せつぞく}されているコンピュータやサーバを{識別|しきべつ}するための{番号|ばんごう}のことです。IPアドレスは2{進数|しんすう}32ビットで{表現|ひょうげん}され、{複数|ふくすう}のネットワークを{区別|くべつ}する「ネットワークアドレス」とネットワーク{内|ない}の{各|かく}コンピュータを{区別|くべつ}する「ホストアドレス」から{構成|こうせい}されています。ただし、2{進数|しんすう}は{見|み}づらいため、8ビットごとに「.(ドット)」で{区切|くぎ}り、{各|かく}オクテットを10{進数|しんすう}で{表|あらわ}します。",
      "“Địa chỉ IP (IPv4)” dài 32 bit nhị phân, gồm “Địa chỉ mạng (Network Address)” và “Địa chỉ máy trạm (Host Address)”. Để dễ nhìn, tách thành 4 phần (Octet) 8 bit ngăn cách bằng dấu chấm (.) và viết bằng hệ thập phân (VD: <code>11000000.10101000.00000001.00011001</code> → <code>192.168.1.25</code>).",
    )}

    <div class="h4-num"><span class="circle-num">1</span><span>アドレスクラス <span class="vi-text" style="border:none;font-weight:600;">(Các lớp địa chỉ IP)</span></span></div>
    ${renderTable(
      ["クラス", "{説明|せつめい}"],
      ["Lớp", "Đặc điểm (Bit đầu / Dải octet 1 / Số bit mạng-host)"],
      [
        [
          { jp: "クラスA", vi: "Lớp A" },
          {
            jp: "{上位|じょうい}1ビットが「0」。{第|だい}1オクテットは「1〜126」(127は予約)。ネットワーク部8ビット、ホスト部24ビット({約|やく}1,677{万台|まんだい})。",
            vi: "Bit đầu 0 | Octet 1: 1~126 | 8 bit mạng + 24 bit host (~16,77 triệu máy).",
          },
        ],
        [
          { jp: "クラスB", vi: "Lớp B" },
          {
            jp: "{上位|じょうい}2ビットが「10」。{第|だい}1オクテットは「128〜191」。ネットワーク部16ビット、ホスト部16ビット({約|やく}65,000{台|だい})。",
            vi: "2 bit đầu 10 | Octet 1: 128~191 | 16 bit mạng + 16 bit host (~65.000 máy).",
          },
        ],
        [
          { jp: "クラスC", vi: "Lớp C" },
          {
            jp: "{上位|じょうい}3ビットが「110」。{第|だい}1オクテットは「192〜223」。ネットワーク部24ビット、ホスト部8ビット(254{台|だい})。",
            vi: "3 bit đầu 110 | Octet 1: 192~223 | 24 bit mạng + 8 bit host (254 máy).",
          },
        ],
        [
          { jp: "クラスD, E", vi: "Lớp D, E" },
          {
            jp: "Dは「1110」(マルチキャスト{用|よう})、Eは「1111」({実験用|じっけんよう})のため{通常|つうじょう}のコンピュータには{割|わ}り{当|あ}てない。",
            vi: "D (1110): Multicast; E (1111): Nghiên cứu.",
          },
        ],
      ],
    )}

    <div class="h4-num"><span class="circle-num">2</span><span>グローバルIPアドレスとプライベートIPアドレス <span class="vi-text" style="border:none;font-weight:600;">(IP Public &amp; IP Private)</span></span></div>
    ${renderBilingual("「グローバルIPアドレス」とはインターネットで{使用|しよう}できる一意のIPアドレス、「プライベートIPアドレス」とはある{範囲|はんい}のIPアドレスに{限|かぎ}り{自由|じゆう}に{設定|せってい}できるIPアドレスのことです。", "IP Global (Public) dùng duy nhất trên toàn Internet; IP Private dùng tự do trong nội bộ mạng LAN theo 3 dải sau:")}
    ${renderTable(
      ["アドレスクラス", "プライベートIPアドレスの{範囲|はんい}"],
      ["Lớp", "Dải địa chỉ Private IP"],
      [
        [
          { jp: "アドレスクラスA", vi: "Lớp A" },
          {
            jp: "<code>10.0.0.0 〜 10.255.255.255</code>",
            vi: "10.0.0.0 ~ 10.255.255.255",
          },
        ],
        [
          { jp: "アドレスクラスB", vi: "Lớp B" },
          {
            jp: "<code>172.16.0.0 〜 172.31.255.255</code>",
            vi: "172.16.0.0 ~ 172.31.255.255",
          },
        ],
        [
          { jp: "アドレスクラスC", vi: "Lớp C" },
          {
            jp: "<code>192.168.0.0 〜 192.168.255.255</code>",
            vi: "192.168.0.0 ~ 192.168.255.255",
          },
        ],
      ],
    )}
    ${renderBilingual("※{各|かく}アドレスクラスのホストアドレスがすべて0({開始|かいし}アドレス)の{場合|ばあい}は「ネットワークアドレス」、すべて1({終了|しゅうりょう}アドレス)の{場合|ばあい}は「ブロードキャストアドレス」という{特殊|とくしゅ}なIPアドレスに{使用|しよう}されるため、これらはコンピュータに{割|わ}り{当|あ}てることはできません。", "※Phần Host toàn bit 0 là Địa chỉ mạng (Network Address), toàn bit 1 là Địa chỉ quảng bá (Broadcast Address), không thể gán cho máy trạm.")}
    `,
        ),

        // ---- PAGE 243-244 (SPREAD) ----
        buildPage(
          "243-244",
          "even",
          renderSanko([
            {
              title: "NAT と IPマスカレード (NAPT)",
              titleVi: "Chuyển đổi địa chỉ NAT & IP Masquerade",
              jp: "<strong>NAT</strong>: プライベートIPとグローバルIPを<strong>1{対|たい}1</strong>で{変換|へんかん}。<br><strong>IPマスカレード</strong>: TCPのポート{番号|ばんごう}まで{含|ふく}め<strong>N{対|たい}1</strong>で{変換|へんかん}。「NAPT」、「マルチNAT」ともいう。",
              vi: "NAT đổi 1-1; IP Masquerade (NAPT) đổi N-1 dùng thêm số cổng Port để cả công ty cùng ra Internet qua 1 IP Public.",
            },
            {
              title: "CIDR / オーバーレイ / P2P",
              titleVi: "CIDR & Mạng P2P",
              jp: "<strong>CIDR</strong>: サブネットマスクの{値|あたい}でネットワーク部とホスト部の{境界|きょうかい}を{決|き}める{方法|ほうほう}。<br><strong>P2P</strong>: サーバに{依存|いぞん}せず{利用者同士|りようしゃどうし}でやり{取|と}りする{技術|ぎじゅつ}。",
              vi: "CIDR bỏ giới hạn lớp cứng bằng ký hiệu /prefix (VD: /23).",
            },
            {
              title: "IPv6",
              titleVi: "Giao thức IPv6 (128 bit)",
              jp: "アドレス{空間|くうかん}を32ビットから128ビットに{拡大|かくだい}。16ビットごとに「:(コロン)」で{区切|くぎ}って16{進数|しんすう}で{表記|ひょうき}。{暗号化|あんごうか}プロトコル「IPsec」を{標準|ひょうじゅん}で{使用|しよう}できる。",
              vi: "IPv6 dài 128 bit, viết hệ thập lục phân cách bằng dấu hai chấm (:), giải quyết cạn kiệt IP và tích hợp sẵn bảo mật IPsec.",
            },
            {
              title: "ARPANET / ドメイン{名|めい} / ルーティングテーブル",
              titleVi: "ARPANET, Tên miền & Bảng định tuyến",
              jp: "インターネットは1969{年|ねん}のARPANETから{誕生|たんじょう}。ドメイン{名|めい}は{右側|みぎがわ}からトップレベルドメイン(TLD)、{第|だい}2レベルドメイン。",
              vi: "Tên miền đọc phân cấp từ phải sang trái (.jp/.com là TLD).",
            },
          ]),
          `
    <div class="h4-num"><span class="circle-num">3</span><span>サブネッティング <span class="vi-text" style="border:none;font-weight:600;">(Chia mạng con - Subnetting)</span></span></div>
    ${renderBilingual(
      "「サブネッティング」とは、ひとつのネットワークを{複数|ふくすう}のネットワーク(サブネット)に{分割|ぶんかつ}して{運用|うんよう}することです。IPアドレスとサブネットマスクの{論理積|ろんりせき}(AND)によって、ネットワークアドレスを{識別|しきべつ}します。",
      "“Subnetting” là chia một mạng lớn thành nhiều mạng con (Subnet) để dùng IP hiệu quả. Thực hiện phép toán logic AND giữa IP và Subnet Mask để tách lấy Địa chỉ mạng.",
    )}
    <div class="diagram-card" style="text-align:left;font-size:0.81rem;">
      <div class="diagram-title">${parseRuby("{例題|れいだい}：サブネッティングの{計算|けいさん}")} / Bài toán tính số lượng Host (p.243)</div>
      <strong>Đề bài:</strong> Chia mạng Lớp B <code>172.21.0.0</code> bằng Subnet Mask <code>255.255.254.0</code> (tức <code>172.21.0.0/23</code>). Tổng cộng gán được tối đa bao nhiêu địa chỉ Host?<br>
      • Đổi sang nhị phân: <code>255.255.254.0</code> = <code>11111111.11111111.1111111<strong>0</strong>.00000000</code> (23 bit <code>1</code> và 9 bit <code>0</code>).<br>
      • Vì Lớp B vốn có 16 bit mạng → phần mở rộng Subnet là <code>23 - 16 = 7</code> bit → số mạng con = <code>2⁷ = 128</code> subnet.<br>
      • Phần Host còn lại <code>9</code> bit → mỗi subnet có <code>2⁹ - 2 = 512 - 2 = 510</code> địa chỉ Host khả dụng (trừ 2 địa chỉ toàn 0 và toàn 1).<br>
      • <strong>Tổng số Host toàn mạng:</strong> <code>128 × 510 = <strong>65,280</strong></code> địa chỉ!
    </div>

    <div class="h4-num"><span class="circle-num">4</span><span>ルーティング <span class="vi-text" style="border:none;font-weight:600;">(Định tuyến - Routing)</span></span></div>
    ${renderBilingual(
      "「ルーティング」とは、データを{宛先|あてさき}のコンピュータに{届|とど}けることを{目的|もくてき}とし、{最適|さいてき}な{伝送経路|でんそうけいろ}で{転送|てんそう}することです。ルータ{内|ない}のルーティングテーブルから{検索|けんさく}して{行|おこな}います。「{経路制御|けいろせいぎょ}」、「{経路選択|けいろせんたく}」ともいいます。",
      "Định tuyến là chọn đường đi tối ưu để chuyển gói tin tới máy đích dựa vào bảng định tuyến (Routing Table) trong Router.",
    )}

    <div class="sub-h3">3-4-5 インターネット <span class="vi-text" style="border:none;font-size:0.82em;">(Mạng Internet)</span></div>
    <div class="h4-num"><span class="circle-num">1</span><span>DNS <span class="vi-text" style="border:none;font-weight:600;">(Hệ thống phân giải tên miền)</span></span></div>
    ${renderBilingual("「DNS」とは、IPアドレスとドメイン{名|めい}を1:1の{関係|かんけい}で{対応付|たいおうづ}けて{管理|かんり}するサービスの{仕組|しく}みのことです。", "DNS là hệ thống ánh xạ 1-1 giữa tên miền dễ nhớ (VD: <code>ooo.co.jp</code>) và địa chỉ IP (<code>172.16.12.5</code>).")}
    <div class="diagram-card" style="font-size:0.81rem;text-align:left;">
      <strong>Luồng hoạt động DNS (p.244):</strong> Client gửi truy vấn ① hỏi <code>ooo.co.jp</code> → DNS Server trả lời ② <code>172.16.12.5</code> → Client dùng IP đó ③ truy cập máy chủ đích.
    </div>
    `,
        ),

        // ---- PAGE 245-246 (SPREAD) ----
        buildPage(
          "245-246",
          "odd",
          renderSanko([
            {
              title: "MIME (マイム)",
              titleVi: "Mở rộng thư điện tử MIME",
              jp: "{静止画|せいしが}や{動画|どうが}、{音声|おんせい}などのマルチメディアも{添付|てんぷ}ファイルとして{送受信|そうじゅしん}できる{拡張|かくちょう}プロトコル。「Multipurpose Internet Mail Extensions」の{略|りゃく}。",
              vi: "Mở rộng email vốn chỉ gửi chữ thuần túy sang gửi được ảnh, âm thanh, tệp đính kèm.",
            },
            {
              title: "{電子|でんし}メールの{宛先|あてさき} (TO / CC / BCC)",
              titleVi: "Phân biệt TO, CC, BCC",
              jp: "<strong>TO</strong>: {相手|あいて}のメールアドレス。<br><strong>CC</strong>: {参考|さんこう}として{読|よ}んでほしい{相手|あいて}(Carbon Copy)。<br><strong>BCC</strong>: {当人以外|とうにんいがい}に{公開|こうかい}されない(Blind Carbon Copy)。",
              vi: "TO = người nhận chính; CC = gửi kèm để biết; BCC = gửi ẩn danh (các người nhận khác không thấy email trong BCC).",
            },
            {
              title: "cookie (クッキー) / セッションID / CGI",
              titleVi: "Cookie, Session ID & CGI",
              jp: "<strong>cookie</strong>: ブラウザと{情報|じょうほう}を{交換|こうかん}するため{一時的|いちじてき}に{保存|ほぞん}するファイル({識別|しきべつ}に{利用|りよう})。<br><strong>セッションID</strong>: {通信|つうしん}を{連続|れんぞく}して{行|おこな}うための{値|あたい}。<br><strong>CGI</strong>: Webサーバ{側|がわ}のプログラムを{利用|りよう}する{仕組|しく}み。",
              vi: "Cookie lưu tạm thông tin trên trình duyệt; Session ID duy trì phiên đăng nhập; CGI chạy chương trình phía máy chủ Web.",
            },
            {
              title: "FQDN",
              titleVi: "Tên miền đầy đủ (FQDN)",
              jp: "ホスト{名|めい}とドメイン{名|めい}を{合|あ}わせた{完全修飾|かんぜんしゅうしょく}ドメイン{名|めい}のこと。「Fully Qualified Domain Name」の{略|りゃく}。",
              vi: "Tên đầy đủ gồm tên máy chủ + tên miền (VD: www.fom.fujitsu.com).",
            },
          ]),
          `
    <div class="h4-num"><span class="circle-num">2</span><span>${parseRuby("{電子|でんし}")}メール <span class="vi-text" style="border:none;font-weight:600;">(Thư điện tử - Email)</span></span></div>
    ${renderBilingual(
      "プロバイダに{加入|かにゅう}するとメールボックス({私書箱|ししょばこ})が{与|あた}えられます。AさんからBさんへの{送信|そうしん}の{流|なが}れ：①{送信|そうしん}は<strong>SMTP</strong> → ②メールサーバ{間|かん}の{転送|てんそう}は<strong>SMTP</strong> → ③{受信|じゅしん}は<strong>POP3</strong>または<strong>IMAP4</strong>。",
      "Luồng gửi nhận Email: ① Người gửi dùng SMTP đẩy lên Mail Server gửi → ② Chuyển tiếp sang Mail Server nhận bằng SMTP → ③ Người nhận đọc thư bằng POP3 hoặc IMAP4.",
    )}

    <div class="h4-num"><span class="circle-num">3</span><span>Web <span class="vi-text" style="border:none;font-weight:600;">(Mạng toàn cầu WWW)</span></span></div>
    ${renderBilingual("「WWW」とは、インターネット{上|じょう}の「ハイパーテキスト」の{情報|じょうほう}を{検索|けんさく}・{閲覧|えつらん}するためのサービスやシステムのことです。Webサーバとクライアントの{通信|つうしん}には「HTTP」や「HTTPS」が使われます。", "WWW là hệ thống xem/tìm kiếm siêu văn bản (HTML/XML) trên Internet qua giao thức HTTP hoặc HTTPS.")}
    <div class="h5-paren">(1) URL <span class="vi-text" style="display:inline;border:none;">(Địa chỉ tài nguyên Web - URL)</span></div>
    <div class="red-box" style="font-family:monospace;font-size:0.84rem;">
      <strong>プロトコル名://FQDN/ディレクトリ名/ファイル名</strong><br>
      Ví dụ: <code>http://www.fom.fujitsu.com/goods/index.html</code> (<code>www</code> = tên host, <code>fom.fujitsu.com</code> = tên miền)
    </div>
    <div class="h5-paren">(2) ${parseRuby("{検索|けんさく}エンジン")} <span class="vi-text" style="display:inline;border:none;">(Công cụ tìm kiếm)</span></div>
    ${renderTable(
      ["{名称|めいしょう}", "{説明|せつめい}"],
      ["Loại", "Giải thích"],
      [
        [
          { jp: "ディレクトリ{型|がた}", vi: "Dạng thư mục" },
          {
            jp: "{人間|にんげん}がデータベースにWebページの{情報|じょうほう}を{登録|とうろく}する。「{登録型|とうろくがた}」ともいう。",
            vi: "Con người phân loại và đăng ký thủ công các trang Web vào danh mục.",
          },
        ],
        [
          { jp: "ロボット{型|がた}", vi: "Dạng Robot (Crawler)" },
          {
            jp: "ロボット(クローラ)がインターネット{上|じょう}を{巡回|じゅんかい}し、{自動的|じどうてき}にデータベースに{登録|とうろく}する。",
            vi: "Phần mềm Robot tự động bò khắp Internet thu thập từ khóa/URL đưa vào chỉ mục.",
          },
        ],
      ],
    )}

    <div class="h4-num"><span class="circle-num">4</span><span>ファイル${parseRuby("{転送|てんそう}")} <span class="vi-text" style="border:none;font-weight:600;">(Truyền tệp - FTP)</span></span></div>
    ${renderBilingual("「ファイル{転送|てんそう}」とは、FTPサーバとクライアント{間|かん}でファイルを{転送|てんそう}するサービスのことです。FTPサーバに{送|おく}ることを「アップロード」、{受|う}け{取|と}ることを「ダウンロード」といいます。", "Truyền tệp giữa máy chủ FTP và máy khách: gửi lên là Upload, tải về là Download.")}
    `,
        ),
      ]);
;
// ============== 3-4 NETWORK - PART 4 (pp. 246-252: 3-4-6 & 3-4-7 + Quiz 3-4) ==============
      window.registerChapterModule(
        "content-3-4",
        [
          // ---- PAGE 246-247 (SPREAD) ----
          buildPage(
            "246-247",
            "even",
            renderSanko([
              {
                title: "ISP / {回線事業者|かいせんじぎょうしゃ}",
                titleVi: "Nhà cung cấp dịch vụ Internet (ISP)",
                jp: "インターネットへの{接続|せつぞく}サービスを{提供|ていきょう}する「インターネットサービスプロバイダ(ISP)」と、{接続|せつぞく}するための{物理回線|ぶつりかいせん}を{提供|ていきょう}する{回線事業者|かいせんじぎょうしゃ}がある。",
                vi: "ISP (Internet Service Provider) cung cấp dịch vụ kết nối Internet; nhà mạng viễn thông cung cấp đường truyền.",
              },
              {
                title: "WDM / TDMA",
                titleVi: "Ghép kênh WDM & TDMA",
                jp: "<strong>WDM</strong>({波長分割多重|はちょうぶんかつたじゅう}): 1{本|ぽん}の{光|ひかり}ケーブルで{複数|ふくすう}の{光信号|ひかりしんごう}を{多重化|たじゅうか}。<br><strong>TDMA</strong>({時分割多元接続|じぶんかつたげんせつぞく}): {周波数帯|しゅうはすうたい}を{時間|じかん}で{区切|くぎ}り{複数|ふくすう}の{発信者|はっしんしゃ}で{共有|きょうゆう}。",
                vi: "WDM ghép nhiều bước sóng ánh sáng trên 1 sợi quang; TDMA chia khe thời gian cho nhiều thiết bị.",
              },
              {
                title: "VoIP / VPN / {広域|こういき}イーサネット",
                titleVi: "VoIP, VPN & Ethernet diện rộng",
                jp: "<strong>VoIP</strong>: IPを{使|つか}って{音声|おんせい}データを{送受信|そうじゅしん}する{技術|ぎじゅつ}。<br><strong>VPN</strong>: {公衆回線|こうしゅうかいせん}に{仮想的|かそうてき}な{専用網|せんようもう}({暗号化|あんごうか}・{認証|にんしょう})を{構築|こうちく}する{技術|ぎじゅつ}。<br><strong>{広域|こういき}イーサネット</strong>: スイッチングハブを{使|つか}って{構成|こうせい}した{大規模|だいきぼ}ネットワーク。",
                vi: "VoIP truyền thoại qua IP; VPN tạo mạng riêng ảo bảo mật trên đường truyền công cộng.",
              },
            ]),
            `
    <div class="sub-h3">3-4-6 インターネットへの${parseRuby("{接続|せつぞく}")} <span class="vi-text" style="border:none;font-size:0.82em;">(Kết nối Internet)</span></div>
    <div class="h4-num"><span class="circle-num">1</span><span>${parseRuby("{通信|つうしん}サービスの{種類|しゅるい}")} <span class="vi-text" style="border:none;font-weight:600;">(Các loại dịch vụ truyền thông)</span></span></div>

    <div class="h5-paren">(1) ${parseRuby("{個人向|こじんむ}けの{通信|つうしん}サービス")} <span class="vi-text" style="display:inline;border:none;">(Dành cho cá nhân)</span></div>
    ${renderTable(
      ["{名称|めいしょう}", "{説明|せつめい}"],
      ["Dịch vụ", "Giải thích"],
      [
        [
          { jp: "FTTH", vi: "Cáp quang đến tận nhà (FTTH)" },
          {
            jp: "{電話局|でんわきょく}から{利用者宅|りようしゃたく}まで{光|ひかり}ファイバを{使用|しよう}して、{最大|さいだい}10Mbps〜100Mbpsにおよぶ{超高速|ちょうこうそく}データ{通信|つうしん}を{提供|ていきょう}する。「{光通信|ひかりつうしん}」ともいう。",
            vi: "Dùng cáp quang từ tổng đài tới hộ gia đình cho tốc độ siêu cao.",
          },
        ],
        [
          { jp: "ADSL", vi: "Đường dây thuê bao số bất đối xứng" },
          {
            jp: "{電話回線|でんわかいせん}(アナログ){上|じょう}の{使|つか}われていない{帯域|たいいき}を{利用|りよう}する{非対称型|ひたいしょうがた}サービス。{上|のぼ}りより{下|くだ}りが{速|はや}い。",
            vi: "Tận dụng băng tần rảnh trên dây điện thoại đồng; tốc độ tải xuống (Down) nhanh hơn tải lên (Up).",
          },
        ],
        [
          { jp: "CATV", vi: "Internet truyền hình cáp" },
          {
            jp: "ケーブルテレビ{回線|かいせん}の{使|つか}われていない{帯域|たいいき}を{利用|りよう}して{数|すう}10Mbps{程度|ていど}の{高速通信|こうそくつうしん}を{提供|ていきょう}。",
            vi: "Dùng hạ tầng cáp truyền hình để truyền Internet.",
          },
        ],
        [
          { jp: "IP{電話|でんわ}", vi: "Điện thoại IP" },
          {
            jp: "デジタル{化|か}した{音声|おんせい}をインターネットを{利用|りよう}して{通信|つうしん}する。{距離|きょり}による{料金差|りょうきんさ}がなく{安価|あんか}。",
            vi: "Gọi điện qua Internet bằng công nghệ VoIP, giá rẻ không phụ thuộc khoảng cách.",
          },
        ],
        [
          { jp: "{衛星通信|えいせいつうしん}サービス", vi: "Internet vệ tinh" },
          {
            jp: "{人工衛星|じんこうえいせい}を{使|つか}う。{受信専用|じゅしんせんよう}アンテナのみの{場合|ばあい}、{送信|そうしん}には{別回線|べつかいせん}が{必要|ひつよう}。",
            vi: "Kết nối qua vệ tinh nhân tạo.",
          },
        ],
      ],
    )}

    <div class="h5-paren">(2) ${parseRuby("{企業向|きぎょうむ}けの{通信|つうしん}サービス")} <span class="vi-text" style="display:inline;border:none;">(Dành cho doanh nghiệp)</span></div>
    ${renderTable(
      ["{名称|めいしょう}", "{説明|せつめい}"],
      ["Dịch vụ", "Giải thích"],
      [
        [
          {
            jp: "{専用線|せんようせん}サービス",
            vi: "Đường dây thuê riêng (Leased Line)",
          },
          {
            jp: "{特定|とくてい}の{物理回線|ぶつりかいせん}を{占有|せんゆう}して{通信|つうしん}する。{接続先|せつぞくさき}は{固定|こてい}。",
            vi: "Độc chiếm 1 đường truyền vật lý cố định giữa 2 điểm.",
          },
        ],
        [
          { jp: "VPN{接続|せつぞく}サービス", vi: "Kết nối VPN" },
          {
            jp: "{公衆回線|こうしゅうかいせん}を{利用|りよう}して{特定企業間|とくていきぎょうかん}に{閉|と}じたネットワークを{提供|ていきょう}(IP-VPN、{広域|こういき}イーサネット等)。",
            vi: "Mạng nội bộ khép kín chạy trên hạ tầng nhà mạng (IP-VPN, Wide-area Ethernet).",
          },
        ],
        [
          { jp: "{回線交換|かいせんこうかん}サービス", vi: "Chuyển mạch kênh" },
          {
            jp: "{必要|ひつよう}に{応|おう}じて{接続|せつぞく}を{確立|かくりつ}して{専有|せんゆう}{通信|つうしん}する({電話網|でんわもう}、ISDN)。",
            vi: "Thiết lập kênh nối riêng suốt cuộc gọi/truyền (mạng điện thoại, ISDN).",
          },
        ],
        [
          { jp: "パケット{交換|こうかん}サービス", vi: "Chuyển mạch gói" },
          {
            jp: "データをパケットに{分割|ぶんかつ}して{送信|そうしん}。フレームリレーや{固定長|こていちょう}53バイトのセルを{使|つか}うATMサービスなど。",
            vi: "Cắt dữ liệu thành gói (hoặc tế bào ATM cố định 53 byte) để truyền chia sẻ đường.",
          },
        ],
      ],
    )}
    `,
          ),

          // ---- PAGE 248-250 (SPREAD) ----
          buildPage(
            "248-250",
            "odd",
            renderSanko([
              {
                title: "ATM / モバイル{端末|たんまつ}",
                titleVi: "Chế độ truyền không đồng bộ ATM",
                jp: "<strong>ATM</strong>: Asynchronous Transfer Mode({非同期転送|ひどうきてんそう}モード)。53バイト{固定長|こていちょう}セルで{伝送|でんそう}。",
                vi: "ATM dùng gói tế bào cố định 53 byte truyền tốc độ cao.",
              },
              {
                title: "{移動体通信|いどうたいつうしん}の{規格|きかく}",
                titleVi: "Thế hệ mạng di động (3G → 4G → 5G)",
                jp: "3G → LTE(3.9G) → 4G(LTE-Advanced) → 5G。LTEを{利用|りよう}した{高品質通話|こうひんしつうわ}が<strong>VoLTE</strong>。",
                vi: "VoLTE là công nghệ gọi thoại chất lượng cao qua mạng 4G LTE.",
              },
              {
                title: "IoT / PLC",
                titleVi: "IoT & Truyền qua đường dây điện PLC",
                jp: "<strong>PLC</strong>({電力線通信|でんりょくせんつうしん}): {電源|でんげん}コンセントを{利用|りよう}してLANを{構築|こうちく}する{技術|ぎじゅつ}。",
                vi: "PLC dùng chính dây điện có sẵn trong nhà để truyền dữ liệu mạng LAN.",
              },
              {
                title:
                  "{回線速度|かいせんそくど} / {回線利用率|かいせんりようりつ} / ビット{誤|あやま}り{率|りつ}",
                titleVi: "Tốc độ, Hiệu suất & Tỉ lệ lỗi bit",
                jp: "<strong>bps</strong>: bits per second(1{秒間|びょうかん}に{送|おく}れるビット{数|すう})。<strong>{回線利用率|かいせんりようりつ}</strong>: {伝送効率|でんそうこうりつ}。<strong>ビット{誤|あやま}り{率|りつ}</strong>: {伝送|でんそう}データにエラーが{発生|はっせい}する{割合|わりあい}。",
                vi: "Lưu ý đổi đơn vị: 1 Byte = 8 bits!",
              },
            ]),
            `
    <div class="h5-paren">(3) モバイル${parseRuby("{通信|つうしん}")}サービス <span class="vi-text" style="display:inline;border:none;">(Dịch vụ truyền thông di động - Trang 248)</span></div>
    ${renderBilingual("携帯端末に「SIMカード」を装着し、無線でデータ通信するサービスです。事業者には、回線網を自前で持つ「移動体通信事業者(MNO)」と、回線網を借りて低価格提供する「MVNO(仮想移動体通信事業者)」があります。", "Dịch vụ gắn thẻ SIM lên thiết bị di động: gồm nhà mạng hạ tầng (MNO) và nhà mạng ảo thuê lại hạ tầng (MVNO).")}
    ${renderTable(
      ["5Gの{特徴|とくちょう}", "{内容|ないよう}"],
      ["3 đặc trưng của 5G", "Nội dung (so với 4G)"],
      [
        [
          { jp: "{超高速|ちょうこうそく}", vi: "Siêu tốc độ" },
          {
            jp: "4Gの10{倍以上|ばいいじょう}の{高速化|こうそくか}。2{時間|じかん}の{映画|えいが}が4Gで30{秒|びょう}のところ3{秒|びょう}でダウンロード。",
            vi: "Nhanh gấp >10 lần 4G (tải phim 2 tiếng chỉ mất 3 giây thay vì 30 giây).",
          },
        ],
        [
          { jp: "{超低遅延|ちょうていちえん}", vi: "Độ trễ siêu thấp" },
          {
            jp: "{遅延|ちえん}が1ミリ{秒|びょう}({1000分の1秒|せんぶんのいちびょう}){以下|いか}(4Gは10ミリ{秒|びょう})。{遠隔医療|えんかくいりょう}や{自動運転|じどううんてん}に{活用|かつよう}。",
            vi: "Độ trễ ≤ 1ms (4G là 10ms), ứng dụng phẫu thuật/điều khiển từ xa.",
          },
        ],
        [
          {
            jp: "{多数同時接続|たすうどうじせつぞく}",
            vi: "Kết nối đồng thời số lượng lớn",
          },
          {
            jp: "{自宅程度|じたくていど}のエリアで100{台程度|だいていど}({4Gは10台程度|4Gはじゅうだいていど})の{同時接続|どうじせつぞく}が{可能|かのう}。",
            vi: "Kết nối ~100 thiết bị cùng lúc trong không gian gia đình (IoT).",
          },
        ],
      ],
    )}

    <div class="h5-paren">(4) モバイル${parseRuby("{通信技術|つうしんぎじゅつ}")} <span class="vi-text" style="display:inline;border:none;">(Công nghệ truyền thông di động - Trang 249)</span></div>
    ${renderTable(
      ["{名称|めいしょう}", "{説明|せつめい}"],
      ["Công nghệ", "Giải thích"],
      [
        [
          { jp: "LPWA", vi: "LPWA (Low Power Wide Area)" },
          {
            jp: "{消費電力|しょうひでんりょく}が{小|ちい}さく、{広域|こういき}({最大数|さいだいすう}10km)の{通信|つうしん}が{可能|かのう}な{無線技術|むせんぎじゅつ}。IoTで{電池数年運用|でんちすうねんうんよう}に{最適|さいてき}。",
            vi: "Tiêu thụ điện cực thấp (pin chạy nhiều năm) nhưng phủ sóng rộng hàng chục km cho IoT.",
          },
        ],
        [
          { jp: "IoTエリアネットワーク", vi: "Mạng IoT phạm vi hẹp" },
          {
            jp: "{工場|こうじょう}・{学校|がっこう}・{家庭|かてい}など{狭|せま}いエリアでIoTデバイスを{接続|せつぞく}する{通信技術|つうしんぎじゅつ}({無線|むせん}LAN、PLCなど)。",
            vi: "Kết nối thiết bị IoT trong nhà/nhà máy.",
          },
        ],
        [
          { jp: "MIMO (マイモ)", vi: "MIMO (Multiple Input Multiple Output)" },
          {
            jp: "{送信側|そうしんがわ}と{受信側|じゅしんがわ}の{両方|りょうほう}にアンテナを{複数用意|ふくすうようい}し、{同|おな}じ{周波数帯|しゅうはすうたい}で{同時|どうじ}に{通信|つうしん}し{高速化|こうそくか}。",
            vi: "Dùng nhiều ăng-ten thu/phát cùng lúc trên 1 băng tần để tăng tốc.",
          },
        ],
        [
          {
            jp: "キャリアアグリゲーション",
            vi: "Gộp sóng mang (Carrier Aggregation)",
          },
          {
            jp: "{複数|ふくすう}の{異|こと}なる{周波数帯|しゅうはすうたい}を{同時|どうじ}に{利用|りよう}して{通信|つうしん}することで{高速通信|こうそくつうしん}を{実現|じつげん}。",
            vi: "Gộp nhiều băng tần khác nhau cùng lúc để tăng băng thông (LTE-Advanced).",
          },
        ],
        [
          { jp: "ハンドオーバー", vi: "Chuyển giao trạm (Handover)" },
          {
            jp: "スマートフォンなどを{移動|いどう}しながら{使用|しよう}するときに、{通信接続先|つうしんせつぞくさき}である{基地局|きちきょく}を{切|き}り{替|か}える{動作|どうさ}。",
            vi: "Chuyển trạm phát sóng (BTS) mượt mà khi người dùng di chuyển.",
          },
        ],
        [
          { jp: "ローミング", vi: "Chuyển vùng (Roaming)" },
          {
            jp: "{無線|むせん}LANアクセスポイントや{提携他社網|ていけいたしゃもう}を{自動的|じどうてき}に{切|き}り{替|か}えて{接続|せつぞく}を{維持|いじ}する{仕組|しく}み。",
            vi: "Tự động chuyển vùng phủ sóng (hoặc sang mạng đối tác nước ngoài) để duy trì kết nối.",
          },
        ],
      ],
    )}

    <div class="h4-num"><span class="circle-num">2</span><span>${parseRuby("{通信|つうしん}サービスの{課金方式|かきんほうしき}")} <span class="vi-text" style="border:none;font-weight:600;">(Các hình thức tính cước - Trang 249)</span></span></div>
    ${renderTable(
      ["{方式|ほうしき}", "{説明|せつめい}"],
      ["Hình thức", "Giải thích"],
      [
        [
          { jp: "{定額制|ていがくせい}", vi: "Trọn gói cố định" },
          {
            jp: "「{月額|げつがく}1,000{円|えん}」などのように、{利用時間|りようじかん}の{長|なが}さにかかわらず{常|つね}に{一定|いってい}の{料金|りょうきん}が{課金|かきん}される。",
            vi: "Trả mức phí cố định bất kể thời gian sử dụng.",
          },
        ],
        [
          { jp: "{従量制|じゅうりょうせい}", vi: "Tính theo lượng dùng" },
          {
            jp: "「3{分|ふん}10{円|えん}」などのように、{利用時間|りようじかん}やデータ{量|りょう}に{応|おう}じて{課金|かきん}される。",
            vi: "Dùng bao nhiêu trả bấy nhiêu.",
          },
        ],
        [
          {
            jp: "{半従量制|はんじゅうりょうせい}",
            vi: "Bán trọn gói (Cơ bản + vượt mức)",
          },
          {
            jp: "{基本料金|きほんりょうきん}に{一定時間分|いっていじかんぶん}の{料金|りょうきん}を{含|ふく}み、{超過|ちょうか}した{部分|ぶぶん}について{従量制|じゅうりょうせい}で{追加料金|ついかりょうきん}が{課金|かきん}される。",
            vi: "Phí cơ bản bao gồm một hạn mức, dùng vượt mức tính thêm theo lượng.",
          },
        ],
        [
          { jp: "キャップ{制|せい}", vi: "Tính cước có trần tối đa (Cap)" },
          {
            jp: "「1{時間|じかん}まで3{分|ふん}10{円|えん}、それ{以上|いじょう}はいくら{利用|りよう}しても{月額|げつがく}1,000{円|えん}」などのように、{料金|りょうきん}の{上限|じょうげん}が{決|き}まっている。",
            vi: "Tính theo lượng dùng nhưng có mức trần tối đa không vượt quá.",
          },
        ],
      ],
    )}

    <div class="h4-num"><span class="circle-num">3</span><span>${parseRuby("{回線|かいせん}に{関|かん}する{計算|けいさん}")} <span class="vi-text" style="border:none;font-weight:600;">(Tính toán thời gian truyền dữ liệu - Trang 249–250)</span></span></div>
    <div class="red-box" style="text-align:center;font-weight:700;">
      伝送時間 (Thời gian truyền) ＝ 伝送するデータ量 ÷ (回線速度 × 回線利用率)
    </div>
    <div class="diagram-card" style="text-align:left;font-size:0.82rem;">
      <strong>Ví dụ (p.250):</strong> Truyền video <code>1.5GB</code> qua đường truyền <code>100Mbps</code>, hiệu suất sử dụng <code>60%</code>. Mất bao nhiêu giây?<br>
      • Đổi đơn vị đồng bộ về MB: <code>1.5GB = 1,500MB</code>.<br>
      • Đổi tốc độ đường truyền sang MB/s: <code>100Mbps = 100Mbps ÷ 8 bit = 12.5MB/s</code>.<br>
      • Thời gian truyền = <code>1,500MB ÷ (12.5MB/s × 0.6) = 1,500 ÷ 7.5 = <strong>200秒 (giây)</strong></code>.
    </div>
    `,
          ),

          // ---- PAGE 250-252 (SPREAD) ----
          buildPage(
            "250-252",
            "even",
            renderSanko([
              {
                title: "QoS / {呼量|こりょう}",
                titleVi: "Chất lượng dịch vụ (QoS) & Lưu lượng (Erlang)",
                jp: "<strong>QoS</strong>(Quality of Service): 音声や動画などリアルタイム性が要求される通信の優先度を上げて品質を保証。<br><strong>{呼量|こりょう}</strong>: 単位時間あたりのトラフィック量(単位：アーラン)。",
                vi: "QoS ưu tiên băng thông cho cuộc gọi/video thời gian thực.",
              },
              {
                title: "SNMP / MIB",
                titleVi: "Giao thức SNMP & Cơ sở thông tin MIB",
                jp: "<strong>SNMP</strong>(Simple Network Management Protocol)で{管理|かんり}される{機器|きき}には、{管理情報|かんりじょうほう}データベース「<strong>MIB</strong>(Management Information Base)」が{組|く}み{込|こ}まれている。",
                vi: "SNMP Manager giám sát các thiết bị có SNMP Agent chứa dữ liệu MIB.",
              },
              {
                title: "SDN / NFV",
                titleVi: "Mạng định nghĩa bằng phần mềm SDN & Ảo hóa NFV",
                jp: "<strong>SDN</strong>: Software Defined Networking。<br><strong>NFV</strong>: Network Functions Virtualization(ネットワーク{機能|きのう}の{仮想化|かそうか})。",
                vi: "SDN tách điều khiển tập trung bằng phần mềm; NFV chạy chức năng Router/Firewall dưới dạng phần mềm trên máy chủ phổ thông.",
              },
            ]),
            `
    <div class="sub-h3">3-4-7 ネットワーク${parseRuby("{管理|かんり}")} <span class="vi-text" style="border:none;font-size:0.82em;">(Quản trị mạng - Trang 250–252)</span></div>
    <div class="h4-num"><span class="circle-num">1</span><span>ネットワーク${parseRuby("{運用管理|うんようかんり}")} <span class="vi-text" style="border:none;font-weight:600;">(Quản lý vận hành mạng)</span></span></div>
    ${renderBilingual(
      "(1) <strong>{構成管理|こうせいかんり}</strong>(Quản lý cấu hình): {構成図|こうせいず}やIPアドレス{一覧|いちらん}、{設定情報|せっていじょうほう}のバージョンを{管理|かんり}。<br>(2) <strong>{障害管理|しょうがいかいふく}</strong>(Quản lý sự cố): ①{情報収集|じょうほうしゅうしゅう} → ②{障害|しょうがい}の{切|き}り{分|わ}け・{原因特定|げんいんとくてい} → ③{復旧作業|ふっきゅうさぎょう} → ④{記録|きろく}。<br>(3) <strong>{性能管理|せいのうかんり}</strong>(Quản lý hiệu năng): トラフィック({移動|いどう}するデータ{量|りょう})を{監視|かんし}・{分析|ぶんせき}する。",
      "Gồm 3 mảng: (1) Quản lý cấu hình (sơ đồ, bảng IP, phiên bản); (2) Quản lý sự cố theo 4 bước (Thu thập log → Khoanh vùng tìm nguyên nhân → Khắc phục → Ghi chép phòng tái diễn); (3) Quản lý hiệu năng (giám sát lưu lượng Traffic).",
    )}

    <div class="h4-num"><span class="circle-num">2</span><span>TCP/IPユーティリティ <span class="vi-text" style="border:none;font-weight:600;">(Các lệnh chẩn đoán mạng TCP/IP - Trang 251)</span></span></div>
    ${renderTable(
      ["コマンド", "{説明|せつめい}"],
      ["Lệnh", "Công dụng"],
      [
        [
          { jp: "ipconfig", vi: "ipconfig" },
          {
            jp: "Windows{系|けい}OSでTCP/IPの{構成情報|こうせいじょうほう}(IPアドレス、サブネットマスク等)を{確認|かくにん}する。",
            vi: "Xem cấu hình TCP/IP trên Windows.",
          },
        ],
        [
          { jp: "ifconfig", vi: "ifconfig" },
          {
            jp: "UNIX{系|けい}OS(Linux等)でTCP/IPの{構成情報|こうせいじょうほう}を{確認|かくにん}する。",
            vi: "Xem cấu hình TCP/IP trên UNIX/Linux.",
          },
        ],
        [
          { jp: "arp", vi: "arp" },
          {
            jp: "ARPテーブル(IPアドレスとMACアドレスの{対応情報|たいおうじょうほう})を{表示|ひょうじ}および{変更|へんこう}する。",
            vi: "Xem và sửa bảng ánh xạ IP ↔ MAC.",
          },
        ],
        [
          { jp: "ping", vi: "ping" },
          {
            jp: "コンピュータや{周辺機器|しゅうへんきき}の{接続確認|せつぞくかくにん}(疎通確認)をするコマンド({応答時間|おうとうじかん}も{表示|ひょうじ})。",
            vi: "Kiểm tra kết nối thông suốt tới máy đích (dùng ICMP) và đo độ trễ.",
          },
        ],
        [
          { jp: "netstat", vi: "netstat" },
          {
            jp: "TCP/IPの{通信状況|つうしんじょうきょう}({接続先|せつぞくさき}一覧やルーティングテーブル等)を{表示|ひょうじ}する。",
            vi: "Hiển thị trạng thái kết nối mạng, cổng đang mở và bảng định tuyến.",
          },
        ],
      ],
    )}

    <div class="h4-num"><span class="circle-num">3</span><span>SNMP <span class="vi-text" style="border:none;font-weight:600;">(Giám sát mạng SNMP - Trang 252)</span></span></div>
    ${renderBilingual("「SNMP」とは、ネットワークに{接続|せつぞく}された{通信機器|つうしんきき}を{管理|かんり}するプロトコルです。{管理|かんり}する{側|がわ}を「SNMP{管理|かんり}ステーション」、{管理|かんり}される{側|がわ}を「SNMPエージェント(MIBを{内蔵|ないぞう})」と{呼|よ}びます。", "Giao thức giám sát thiết bị mạng: phía quản lý là SNMP Management Station, phía thiết bị bị quản lý (Router, Bridge, PC) chạy SNMP Agent chứa dữ liệu MIB.")}

    <div class="h4-num"><span class="circle-num">4</span><span>${parseRuby("{仮想|かそう}")}ネットワーク <span class="vi-text" style="border:none;font-weight:600;">(Mạng ảo hóa: SDN &amp; NFV - Trang 252)</span></span></div>
    ${renderBilingual(
      "(1) <strong>SDN</strong>: {仮想的|かそうてき}なネットワークを{構築|こうちく}し、ネットワークの{構成|こうせい}や{機能|きのう}をソフトウェアによって{一括|いっかつ}して{制御|せいぎょ}する{技術|ぎじゅつ}。「OpenFlow」という{技術仕様|ぎじゅつしよう}を{使|つか}い、{制御機能|せいぎょきのう}とデータ{転送機能|てんそうきのう}を{分離|ぶんり}する。<br>(2) <strong>NFV</strong>: {仮想化技術|かそうかぎじゅつ}を{利用|りよう}し、ルータやファイアウォールなどのネットワーク{機器|きき}の{機能|きのう}を{汎用|はんよう}サーバ{上|じょう}にソフトウェアとして{実装|じっそう}する{技術|ぎじゅつ}。",
      "(1) SDN (dùng OpenFlow) tách rời tầng điều khiển và tầng chuyển tiếp dữ liệu để điều khiển tập trung toàn mạng bằng phần mềm.<br>(2) NFV ảo hóa các thiết bị mạng chuyên dụng (Router, Firewall) thành phần mềm chạy trên máy chủ phổ thông.",
    )}
    `,
          ),
        ],
        {
          id: "quiz-3-4",
          title:
            "Bài tập tương tác tổng hợp 3-4 (ネットワーク / Mạng máy tính)",
          data: [
            {
              qJp: "OSI{基本参照|きほんさんしょう}モデルの{第|だい}3{層|そう}({ネットワーク層|ねっとわーくそう})で{動作|どうさ}し、IPアドレスをもとに{最適|さいてき}な{経路|けいろ}を{選択|せんたく}(ルーティング)する{装置|そうち}はどれですか？",
              qVi: "Thiết bị nào hoạt động ở Tầng 3 (Network Layer) của mô hình OSI và thực hiện định tuyến (Routing) theo địa chỉ IP?",
              opts: [
                { jp: "リピータハブ", vi: "Repeater Hub" },
                {
                  jp: "ブリッジ / スイッチングハブ",
                  vi: "Bridge / Switching Hub",
                },
                { jp: "ルータ", vi: "Router" },
                { jp: "ゲートウェイ", vi: "Gateway" },
              ],
              ans: 2,
              expJp:
                "リピータは{第|だい}1{層|そう}、ブリッジ・スイッチングハブは{第|だい}2{層|そう}、ルータは{第|だい}3{層|そう}、ゲートウェイは{第|だい}4{層以上|そういじょう}です。",
              expVi:
                "Repeater (Tầng 1), Bridge/Switch (Tầng 2 - MAC), Router (Tầng 3 - IP), Gateway (Tầng 4+).",
            },
            {
              qJp: "{無線|むせん}LANなどで{使用|しよう}され、{送信|そうしん}の{前|まえ}に{毎回待機時間|まいかいたいきじかん}を{入|い}れて{衝突|しょうとつ}を{回避|かいひ}するメディアアクセス{制御方式|せいぎょほうしき}はどれですか？",
              qVi: "Phương thức kiểm soát truy cập môi trường nào được dùng trong Wi-Fi để tránh xung đột trước khi gửi?",
              opts: [
                { jp: "CSMA/CD{方式|ほうしき}", vi: "CSMA/CD" },
                { jp: "CSMA/CA{方式|ほうしき}", vi: "CSMA/CA" },
                {
                  jp: "トークンパッシング{方式|ほうしき}",
                  vi: "Token Passing",
                },
                { jp: "コンテンション{方式|ほうしき}", vi: "Contention" },
              ],
              ans: 1,
              expJp:
                "{衝突|しょうとつ}を{検出|けんしゅつ}しにくい{無線|むせん}LANではCSMA/CA(Collision Avoidance)を{使|つか}います。有線LANはCSMA/CD、リング型はトークンパッシングです。",
              expVi:
                "Wi-Fi dùng CSMA/CA (Tránh xung đột); Ethernet có dây dùng CSMA/CD (Phát hiện xung đột).",
            },
            {
              qJp: "IPアドレスから{通信相手|つうしんあいて}のMACアドレスを{取得|しゅとく}するときに{使|つか}われるプロトコルはどれですか？",
              qVi: "Giao thức nào dùng để tìm địa chỉ MAC từ địa chỉ IP đã biết?",
              opts: [
                { jp: "DNS", vi: "DNS" },
                { jp: "DHCP", vi: "DHCP" },
                { jp: "ARP", vi: "ARP" },
                { jp: "ICMP", vi: "ICMP" },
              ],
              ans: 2,
              expJp:
                "ARP(Address Resolution Protocol)はIPアドレスからMACアドレスを{調|しら}べます。DNSはドメイン{名|めい}↔IP、DHCPはIP{自動割当|じどうわりあ}てです。",
              expVi:
                "ARP phân giải IP → MAC; DNS phân giải Tên miền ↔ IP; DHCP cấp phát IP tự động.",
            },
            {
              qJp: "プライベートIPアドレスをグローバルIPアドレスに1{対|たい}1ではなく、TCPのポート{番号|ばんごう}も{含|ふく}めてN{対|たい}1で{変換|へんかん}する{技術|ぎじゅつ}はどれですか？",
              qVi: "Kỹ thuật chuyển đổi nhiều IP Private sang 1 IP Public (N:1) bằng cách sử dụng thêm số cổng Port TCP là gì?",
              opts: [
                { jp: "NAT", vi: "NAT" },
                { jp: "IPマスカレード (NAPT)", vi: "IP Masquerade (NAPT)" },
                { jp: "VPN", vi: "VPN" },
                { jp: "PPPoE", vi: "PPPoE" },
              ],
              ans: 1,
              expJp:
                "NATは1{対|たい}1の{変換|へんかん}、IPマスカレード(NAPT/マルチNAT)はポート{番号|ばんごう}を{使|つか}ったN{対|たい}1の{変換|へんかん}です。",
              expVi:
                "NAT đổi 1:1; IP Masquerade (NAPT) đổi N:1 nhờ số hiệu cổng Port.",
            },
            {
              qJp: "{電子|でんし}メールを{送信|そうしん}する{際|さい}に、{他|ほか}の{受信者|じゅしんしゃ}にメールアドレスを{知|し}られずに{送信|そうしん}したい{場合|ばあい}に{指定|してい}する{宛先欄|あてさきらん}はどれですか？",
              qVi: "Khi gửi email, muốn gửi cho một người mà không để những người nhận khác biết địa chỉ của họ thì điền vào mục nào?",
              opts: [
                { jp: "TO", vi: "TO" },
                { jp: "CC", vi: "CC" },
                { jp: "BCC", vi: "BCC" },
                { jp: "MIME", vi: "MIME" },
              ],
              ans: 2,
              expJp:
                "BCC(Blind Carbon Copy)に{指定|してい}したアドレスは、{当人以外|とうにんいがい}の{受信者|じゅしんしゃ}には{公開|こうかい}されません。",
              expVi:
                "BCC (Blind Carbon Copy) giúp ẩn địa chỉ người nhận khỏi những người nhận khác.",
            },
            {
              qJp: "1.5GBのデータを、{回線速度|かいせんそくど}100Mbps、{回線利用率|かいせんりようりつ}60%の{回線|かいせん}で{伝送|でんそう}するのにかかる{時間|じかん}は{何秒|なんびょう}ですか？（1GB=1,000MB、1MB=1,000KB）",
              qVi: "Truyền 1,5GB dữ liệu qua đường truyền tốc độ 100Mbps với hiệu suất sử dụng 60% mất bao nhiêu giây?",
              opts: [
                { jp: "25{秒|びょう}", vi: "25 giây" },
                { jp: "120{秒|びょう}", vi: "120 giây" },
                { jp: "200{秒|びょう}", vi: "200 giây" },
                { jp: "1,600{秒|びょう}", vi: "1.600 giây" },
              ],
              ans: 2,
              expJp:
                "1.5GB＝1,500MB。100Mbps÷8＝12.5MB/{秒|びょう}。1,500÷(12.5×0.6)＝1,500÷7.5＝200{秒|びょう}です。",
              expVi: "1,500MB ÷ (12,5MB/s × 0,6) = 1,500 ÷ 7,5 = 200 giây.",
            },
          ],
        },
      );


      // =========================================================
      // 1. LANGUAGE & FURIGANA TOGGLE CONTROLS
      // =========================================================
      function setLangMode(mode) {
        document.body.classList.remove("mode-jp", "mode-vi");
        document.getElementById("btn-both").classList.remove("active");
        document.getElementById("btn-jp").classList.remove("active");
        document.getElementById("btn-vi").classList.remove("active");
        if (mode === "jp") {
          document.body.classList.add("mode-jp");
          document.getElementById("btn-jp").classList.add("active");
        } else if (mode === "vi") {
          document.body.classList.add("mode-vi");
          document.getElementById("btn-vi").classList.add("active");
        } else {
          document.getElementById("btn-both").classList.add("active");
        }
      }

      function toggleFurigana() {
        const btn = document.getElementById("btn-furi");
        document.body.classList.toggle("hide-furigana");
        const hidden = document.body.classList.contains("hide-furigana");
        btn.textContent = hidden ? "Furigana: TẮT" : "Furigana: BẬT";
        btn.classList.toggle("active", !hidden);
      }

      // =========================================================
      // 2. QUIZ DATA (BILINGUAL WITH FURIGANA)
      // =========================================================
      const quiz71Data = [
        {
          q_jp: "問1：<ruby>企業<rt>きぎょう</rt></ruby>の<ruby>販売<rt>はんばい</rt></ruby>・<ruby>在庫<rt>ざいこ</rt></ruby>・<ruby>生産<rt>せいさん</rt></ruby>・<ruby>会計<rt>かいけい</rt></ruby>・<ruby>人事<rt>じんじ</rt></ruby>などの<ruby>基幹<rt>きかん</rt></ruby><ruby>業務<rt>ぎょうむ</rt></ruby>を<ruby>一元的<rt>いちげんてき</rt></ruby>に<ruby>管理<rt>かんり</rt></ruby>するシステムはどれか。",
          q_vi: "Câu 1: Hệ thống quản lý tập trung các nghiệp vụ cốt lõi như bán hàng, tồn kho, sản xuất, kế toán, nhân sự là hệ thống nào?",
          opts: [
            { jp: "ア. SCM", vi: "Quản lý chuỗi cung ứng" },
            { jp: "イ. ERP", vi: "Hoạch định nguồn lực doanh nghiệp" },
            { jp: "ウ. SFA", vi: "Hỗ trợ hoạt động bán hàng" },
            { jp: "エ. KMS", vi: "Hệ thống quản trị tri thức" },
          ],
          ans: 1,
          exp: "ERP (Enterprise Resource Planning / 企業資源計画) quản lý tập trung toàn bộ nghiệp vụ cốt lõi nội bộ doanh nghiệp. SCM quản lý chuỗi cung ứng với đối tác ngoài; SFA hỗ trợ bán hàng; KMS chia sẻ tri thức.",
        },
        {
          q_jp: "問2：エンタープライズアーキテクチャ（EA）において、<ruby>現状<rt>げんじょう</rt></ruby>（As-is）と<ruby>理想<rt>りそう</rt></ruby>（To-be）から<ruby>導<rt>みちび</rt></ruby>き<ruby>出<rt>だ</rt></ruby>された「<ruby>現実的<rt>げんじつてき</rt></ruby>な<ruby>目標<rt>もくひょう</rt></ruby>としての<ruby>次期<rt>じき</rt></ruby>モデル」を<ruby>何<rt>なん</rt></ruby>というか。",
          q_vi: "Câu 2: Trong Enterprise Architecture (EA), 'mô hình kỳ tiếp theo làm mục tiêu thực tế' rút ra từ As-is và To-be gọi là gì?",
          opts: [
            {
              jp: "ア. <ruby>部分<rt>ぶぶん</rt></ruby><ruby>最適<rt>さいてき</rt></ruby>モデル",
              vi: "Mô hình tối ưu cục bộ",
            },
            { jp: "イ. ターゲットEA", vi: "Target EA" },
            { jp: "ウ. レガシーモデル", vi: "Mô hình kế thừa cũ" },
            { jp: "エ. スコアリングモデル", vi: "Mô hình chấm điểm" },
          ],
          ans: 1,
          exp: "Mô hình kỳ tiếp theo thực tế dẫn xuất từ việc phân tích khoảng cách giữa As-is và To-be trong EA được gọi là Target EA (ターゲットEA, tr.400).",
        },
        {
          q_jp: "問3：<ruby>業務<rt>ぎょうむ</rt></ruby>プロセスを<ruby>基礎<rt>きそ</rt></ruby>から<ruby>組<rt>く</rt></ruby>み<ruby>立<rt>た</rt></ruby>て<ruby>直<rt>なお</rt></ruby>して<ruby>飛躍的<rt>ひやくてき</rt></ruby>な<ruby>業績<rt>ぎょうせき</rt></ruby><ruby>向上<rt>こうじょう</rt></ruby>を<ruby>図<rt>はか</rt></ruby>る<ruby>手法<rt>しゅほう</rt></ruby>はどれか。",
          q_vi: "Câu 3: Phương pháp tái thiết kế lại quy trình nghiệp vụ từ nền tảng để tạo bước nhảy vọt về hiệu quả kinh doanh là gì?",
          opts: [
            { jp: "ア. BPR", vi: "Business Process Reengineering" },
            { jp: "イ. BPO", vi: "Business Process Outsourcing" },
            { jp: "ウ. RPA", vi: "Robotic Process Automation" },
            { jp: "エ. JIT", vi: "Just In Time" },
          ],
          ans: 0,
          exp: "BPR (Business Process Reengineering / ビジネスプロセス再構築) là tái cấu trúc triệt để quy trình từ gốc. BPO là thuê ngoài nghiệp vụ; RPA là robot phần mềm tự động thao tác; JIT là sản xuất đúng lúc/đúng lượng.",
        },
        {
          q_jp: "問4：ASPサービスとSaaSを<ruby>比較<rt>ひかく</rt></ruby>したとき、SaaSの<ruby>特徴<rt>とくちょう</rt></ruby>として<ruby>正<rt>ただ</rt></ruby>しいものはどれか。",
          q_vi: "Câu 4: Khi so sánh ASP và SaaS, đâu là đặc trưng đúng của SaaS?",
          opts: [
            {
              jp: "ア. <ruby>企業<rt>きぎょう</rt></ruby>ごとに<ruby>環境<rt>かんきょう</rt></ruby>を<ruby>用意<rt>ようい</rt></ruby>するシングルテナント<ruby>方式<rt>ほうしき</rt></ruby>",
              vi: "Mô hình Single-tenant chuẩn bị môi trường riêng từng công ty",
            },
            {
              jp: "イ. <ruby>複数<rt>ふくすう</rt></ruby>の<ruby>企業<rt>きぎょう</rt></ruby>で<ruby>環境<rt>かんきょう</rt></ruby>を<ruby>共有<rt>きょうゆう</rt></ruby>するマルチテナント<ruby>方式<rt>ほうしき</rt></ruby>",
              vi: "Mô hình Multi-tenant dùng chung môi trường giữa nhiều công ty",
            },
            {
              jp: "ウ. ハードウェアの<ruby>設置<rt>せっち</rt></ruby><ruby>場所<rt>ばしょ</rt></ruby>と<ruby>回線<rt>かいせん</rt></ruby>だけを<ruby>貸<rt>か</rt></ruby>す",
              vi: "Chỉ cho thuê chỗ đặt phần cứng và đường truyền",
            },
            {
              jp: "エ. オンプレミス<ruby>環境<rt>かんきょう</rt></ruby>でのみ<ruby>動作<rt>どうさ</rt></ruby>する",
              vi: "Chỉ chạy trong môi trường On-premises",
            },
          ],
          ans: 1,
          exp: "SaaS đặc trưng bởi Multi-tenant (マルチテナント方式 - nhiều doanh nghiệp dùng chung môi trường), còn ASP là Single-tenant (シングルテナント方式, tr.405).",
        },
        {
          q_jp: "問5：<ruby>顧客<rt>こきゃく</rt></ruby><ruby>自身<rt>じしん</rt></ruby>が<ruby>用意<rt>ようい</rt></ruby>したサーバを<ruby>預<rt>あず</rt></ruby>かり、<ruby>設置<rt>せっち</rt></ruby><ruby>場所<rt>ばしょ</rt></ruby>や<ruby>回線<rt>かいせん</rt></ruby>を<ruby>含<rt>ふく</rt></ruby>む<ruby>運用<rt>うんよう</rt></ruby>を<ruby>受託<rt>じゅたく</rt></ruby>するサービスはどれか。",
          q_vi: "Câu 5: Dịch vụ nhận giữ máy chủ do chính khách hàng chuẩn bị, cung cấp chỗ đặt, đường truyền và vận hành là gì?",
          opts: [
            { jp: "ア. ホスティングサービス", vi: "Hosting Service" },
            { jp: "イ. ハウジングサービス", vi: "Housing Service" },
            { jp: "ウ. DaaS", vi: "Desktop as a Service" },
            { jp: "エ. FaaS", vi: "Function as a Service" },
          ],
          ans: 1,
          exp: "Housing Service (ハウジングサービス) là khách hàng tự mang máy chủ gửi vào trung tâm dữ liệu. Hosting Service là nhà cung cấp chuẩn bị sẵn máy chủ cho thuê (tr.406).",
        },
        {
          q_jp: "問6：ビッグデータの「5V」に<ruby>含<rt>ふく</rt></ruby>まれないものはどれか。",
          q_vi: "Câu 6: Khái niệm nào KHÔNG nằm trong '5V' của Big Data?",
          opts: [
            {
              jp: "ア. Volume（<ruby>量<rt>りょう</rt></ruby>）",
              vi: "Khối lượng lớn",
            },
            {
              jp: "イ. Variety（<ruby>多様性<rt>たようせい</rt></ruby>）",
              vi: "Tính đa dạng",
            },
            {
              jp: "ウ. Vendor（<ruby>供給者<rt>きょうきゅうしゃ</rt></ruby>）",
              vi: "Nhà cung cấp",
            },
            {
              jp: "エ. Veracity（<ruby>正確性<rt>せいかくせい</rt></ruby>）",
              vi: "Tính chính xác",
            },
          ],
          ans: 2,
          exp: "5V của Big Data gồm: Volume (Lượng), Variety (Đa dạng), Velocity (Tốc độ), Veracity (Chính xác), Value (Giá trị). Vendor không nằm trong 5V (tr.408).",
        },
        {
          q_jp: "問7：<ruby>大量<rt>たいりょう</rt></ruby>の<ruby>文章<rt>ぶんしょう</rt></ruby>を<ruby>自然<rt>しぜん</rt></ruby><ruby>言語<rt>げんご</rt></ruby><ruby>処理<rt>しょり</rt></ruby>によって<ruby>単語<rt>たんご</rt></ruby><ruby>単位<rt>たんい</rt></ruby>に<ruby>区切<rt>くぎ</rt></ruby>り、<ruby>有益<rt>ゆうえき</rt></ruby>な<ruby>情報<rt>じょうほう</rt></ruby>を<ruby>取<rt>と</rt></ruby>り<ruby>出<rt>だ</rt></ruby>す<ruby>技術<rt>ぎじゅつ</rt></ruby>はどれか。",
          q_vi: "Câu 7: Kỹ thuật dùng xử lý ngôn ngữ tự nhiên tách văn bản thành từng từ để phân tích tần suất/xu hướng và rút trích thông tin hữu ích gọi là gì?",
          opts: [
            { jp: "ア. テキストマイニング", vi: "Text Mining" },
            { jp: "イ. エンタープライズサーチ", vi: "Enterprise Search" },
            { jp: "ウ. ゲーミフィケーション", vi: "Gamification" },
            { jp: "エ. デジタルディバイド", vi: "Digital Divide" },
          ],
          ans: 0,
          exp: "Text Mining (テキストマイニング) chuyên phân tích dữ liệu văn bản phi cấu trúc từ Web, Blog, SNS (tr.409).",
        },
        {
          q_jp: "問8：ITやインターネットを<ruby>利用<rt>りよう</rt></ruby>できる<ruby>人<rt>ひと</rt></ruby>とできない<ruby>人<rt>ひと</rt></ruby>との<ruby>間<rt>あいだ</rt></ruby>に<ruby>生<rt>しょう</rt></ruby>じる<ruby>経済的<rt>けいざいてき</rt></ruby>・<ruby>社会的<rt>しゃかいてき</rt></ruby><ruby>格差<rt>かくさ</rt></ruby>を<ruby>何<rt>なん</rt></ruby>というか。",
          q_vi: "Câu 8: Khoảng cách kinh tế, xã hội phát sinh giữa người biết/có cơ hội dùng IT, Internet và người không có gọi là gì?",
          opts: [
            { jp: "ア. デジタルリテラシー", vi: "Năng lực số" },
            {
              jp: "イ. デジタルディバイド",
              vi: "Khoảng cách số (Digital Divide)",
            },
            { jp: "ウ. ITガバナンス", vi: "Quản trị IT" },
            { jp: "エ. ナレッジマネジメント", vi: "Quản trị tri thức" },
          ],
          ans: 1,
          exp: "Digital Divide (デジタルディバイド / 情報格差) chỉ sự chênh lệch do khả năng và cơ hội tiếp cận công nghệ số (tr.409).",
        },
      ];

      const quiz72Data = [
        {
          q_jp: "問1：IoTシステムなどに<ruby>代表<rt>だいひょう</rt></ruby>される、フロントエンド<ruby>側<rt>がわ</rt></ruby>で「つながること」を<ruby>重視<rt>じゅうし</rt></ruby>したシステムを<ruby>何<rt>なん</rt></ruby>というか。",
          q_vi: "Câu 1: Hệ thống tiêu biểu như IoT nằm ở phía Front-end, coi trọng sự kết nối tương tác ('つながりのシステム') gọi là gì?",
          opts: [
            { jp: "ア. SoR (Systems of Record)", vi: "Hệ thống ghi chép" },
            { jp: "イ. SoE (Systems of Engagement)", vi: "Hệ thống kết nối" },
            {
              jp: "ウ. SoI (Systems of Insight)",
              vi: "Hệ thống phân tích thấu hiểu",
            },
            { jp: "エ. ERP", vi: "Hoạch định nguồn lực" },
          ],
          ans: 1,
          exp: "SoE (Systems of Engagement) tập trung kết nối phía người dùng/IoT; SoR tập trung ghi chép dữ liệu cốt lõi ở Back-end; SoI khai thác dữ liệu từ SoR+SoE để tìm insight (tr.411).",
        },
        {
          q_jp: "問2：<ruby>複数<rt>ふくすう</rt></ruby>のプロジェクトへの<ruby>情報化<rt>じょうほうか</rt></ruby><ruby>投資<rt>とうし</rt></ruby>を<ruby>並行<rt>へいこう</rt></ruby>して<ruby>進<rt>すす</rt></ruby>める<ruby>場合<rt>ばあい</rt></ruby>に、<ruby>優先<rt>ゆうせん</rt></ruby><ruby>順位<rt>じゅんい</rt></ruby>を<ruby>付<rt>つ</rt></ruby>けて<ruby>投資<rt>とうし</rt></ruby>を<ruby>最適<rt>さいてき</rt></ruby><ruby>配分<rt>はいぶん</rt></ruby>する<ruby>手法<rt>しゅほう</rt></ruby>はどれか。",
          q_vi: "Câu 2: Phương pháp đánh giá độ đóng góp để xếp thứ tự ưu tiên và phân bổ vốn đầu tư tối ưu giữa nhiều dự án IT song song gọi là gì?",
          opts: [
            { jp: "ア. ITポートフォリオ", vi: "IT Portfolio" },
            { jp: "イ. ファシリテーション", vi: "Facilitation" },
            { jp: "ウ. オフショア", vi: "Offshore" },
            { jp: "エ. オンプレミス", vi: "On-premises" },
          ],
          ans: 0,
          exp: "IT Portfolio (ITポートフォリオ) giúp cân đối tỷ trọng và thứ tự ưu tiên đầu tư giữa nhiều dự án (tr.412).",
        },
        {
          q_jp: "問3：<ruby>業務<rt>ぎょうむ</rt></ruby><ruby>要件<rt>ようけん</rt></ruby><ruby>定義<rt>ていぎ</rt></ruby>の<ruby>手法<rt>しゅほう</rt></ruby>である「DOA（データ<ruby>中心<rt>ちゅうしん</rt></ruby>アプローチ）」は、<ruby>何<rt>なに</rt></ruby>に<ruby>注目<rt>ちゅうもく</rt></ruby>して<ruby>業務<rt>ぎょうむ</rt></ruby>を<ruby>分析<rt>ぶんせき</rt></ruby>するか。",
          q_vi: "Câu 3: Phương pháp DOA (Data Oriented Approach) trong định nghĩa yêu cầu nghiệp vụ chú trọng vào yếu tố nào?",
          opts: [
            {
              jp: "ア. ハードウェアの<ruby>価格<rt>かかく</rt></ruby>",
              vi: "Giá cả phần cứng",
            },
            {
              jp: "イ. データの<ruby>流<rt>なが</rt></ruby>れやデータ<ruby>間<rt>かん</rt></ruby>の<ruby>関連性<rt>かんれんせい</rt></ruby>",
              vi: "Luồng dữ liệu và mối liên hệ giữa các dữ liệu",
            },
            {
              jp: "ウ. ネットワーク<ruby>回線<rt>かいせん</rt></ruby><ruby>速度<rt>そくど</rt></ruby>",
              vi: "Tốc độ đường truyền mạng",
            },
            {
              jp: "エ. ベンダーのCSR<ruby>活動<rt>かつどう</rt></ruby>",
              vi: "Hoạt động CSR của Vendor",
            },
          ],
          ans: 1,
          exp: "DOA (Data Oriented Approach / データ中心アプローチ) tập trung phân tích luồng dữ liệu và quan hệ giữa các dữ liệu (tr.414).",
        },
        {
          q_jp: "問4：<ruby>調達<rt>ちょうたつ</rt></ruby>において、ベンダーへ<ruby>具体的<rt>ぐたいてき</rt></ruby>な<ruby>提案<rt>ていあん</rt></ruby>を<ruby>求<rt>もと</rt></ruby>める「RFP」の<ruby>作成<rt>さくせい</rt></ruby>に<ruby>先立<rt>さきだ</rt></ruby>って、<ruby>技術<rt>ぎじゅつ</rt></ruby><ruby>情報<rt>じょうほう</rt></ruby>や<ruby>事例<rt>じれい</rt></ruby>を<ruby>広<rt>ひろ</rt></ruby>く<ruby>収集<rt>しゅうしゅう</rt></ruby>するための<ruby>文書<rt>ぶんしょ</rt></ruby>はどれか。",
          q_vi: "Câu 4: Văn bản gửi trước khi lập RFP để thu thập rộng rãi thông tin công nghệ và case study từ các Vendor là gì?",
          opts: [
            { jp: "ア. RFI", vi: "Request For Information" },
            { jp: "イ. RFQ", vi: "Request For Quotation" },
            { jp: "ウ. SLA", vi: "Service Level Agreement" },
            { jp: "エ. PMO", vi: "Program Management Office" },
          ],
          ans: 0,
          exp: "RFI (情報提供依頼書) được gửi trước RFP để thu thập thông tin kỹ thuật, kinh nghiệm triển khai; RFQ (見積依頼書) thường đi kèm trong RFP (tr.416).",
        },
        {
          q_jp: "問5：<ruby>複数<rt>ふくすう</rt></ruby>のベンダーに<ruby>企画書<rt>きかくしょ</rt></ruby>の<ruby>提出<rt>ていしゅつ</rt></ruby>やプレゼンを<ruby>求<rt>もと</rt></ruby>め、<ruby>提案<rt>ていあん</rt></ruby><ruby>内容<rt>ないよう</rt></ruby>を<ruby>競争<rt>きょうそう</rt></ruby>させて<ruby>調達先<rt>ちょうたつさき</rt></ruby>を<ruby>選定<rt>せんてい</rt></ruby>する<ruby>方法<rt>ほうほう</rt></ruby>はどれか。",
          q_vi: "Câu 5: Phương pháp yêu cầu nhiều Vendor nộp hồ sơ đề án/thuyết trình và cạnh tranh về nội dung đề xuất để chọn nhà cung cấp gọi là gì?",
          opts: [
            {
              jp: "ア. <ruby>一般<rt>いっぱん</rt></ruby><ruby>競争<rt>きょうそう</rt></ruby><ruby>入札<rt>にゅうさつ</rt></ruby>",
              vi: "Đấu thầu cạnh tranh giá rộng rãi",
            },
            {
              jp: "イ. <ruby>企画<rt>きかく</rt></ruby><ruby>競争<rt>きょうそう</rt></ruby><ruby>入札<rt>にゅうさつ</rt></ruby>",
              vi: "Đấu thầu cạnh tranh đề xuất/ý tưởng",
            },
            {
              jp: "ウ. グリーン<ruby>調達<rt>ちょうたつ</rt></ruby>",
              vi: "Mua sắm xanh",
            },
            {
              jp: "エ. <ruby>準委任<rt>じゅんいにん</rt></ruby><ruby>契約<rt>けいやく</rt></ruby>",
              vi: "Hợp đồng ủy thác bán phần",
            },
          ],
          ans: 1,
          exp: "企画競争入札 cạnh tranh về nội dung đề xuất/giải pháp; còn 一般競争入札 cạnh tranh chủ yếu về giá (tr.417).",
        },
        {
          q_jp: "問6：<ruby>環境<rt>かんきょう</rt></ruby>に<ruby>配慮<rt>はいりょ</rt></ruby>した<ruby>原材料<rt>げんざいりょう</rt></ruby>や、<ruby>環境<rt>かんきょう</rt></ruby><ruby>経営<rt>けいえい</rt></ruby>を<ruby>実践<rt>じっせん</rt></ruby>する<ruby>企業<rt>きぎょう</rt></ruby>から<ruby>優先的<rt>ゆうせんてき</rt></ruby>に<ruby>購入<rt>こうにゅう</rt></ruby>する<ruby>取組<rt>とりく</rt></ruby>みはどれか。",
          q_vi: "Câu 6: Hoạt động ưu tiên mua nguyên vật liệu/sản phẩm từ các doanh nghiệp thực hành quản trị thân thiện môi trường gọi là gì?",
          opts: [
            {
              jp: "ア. CSR<ruby>調達<rt>ちょうたつ</rt></ruby>",
              vi: "Mua sắm CSR",
            },
            {
              jp: "イ. グリーン<ruby>調達<rt>ちょうたつ</rt></ruby>",
              vi: "Mua sắm xanh (Green Procurement)",
            },
            {
              jp: "ウ. <ruby>内部<rt>ないぶ</rt></ruby><ruby>統制<rt>とうせい</rt></ruby>",
              vi: "Kiểm soát nội bộ",
            },
            {
              jp: "エ. ライセンス<ruby>管理<rt>かんり</rt></ruby>",
              vi: "Quản lý bản quyền",
            },
          ],
          ans: 1,
          exp: "グリーン調達 (グリーン購入) tập trung vào yếu tố bảo vệ môi trường; CSR調達 tập trung vào trách nhiệm xã hội như nhân quyền, lao động, an toàn (tr.417).",
        },
        {
          q_jp: "問7：<ruby>可用性<rt>かようせい</rt></ruby>、<ruby>信頼性<rt>しんらいせい</rt></ruby>、<ruby>性能<rt>せいのう</rt></ruby>、セキュリティなど、システムの<ruby>機能<rt>きのう</rt></ruby><ruby>以外<rt>いがい</rt></ruby>の<ruby>要件<rt>ようけん</rt></ruby>を<ruby>定義<rt>ていぎ</rt></ruby>するのはどれか。",
          q_vi: "Câu 7: Việc định nghĩa các yêu cầu ngoài chức năng như tính sẵn sàng, độ tin cậy, hiệu năng, bảo mật thuộc nhóm nào?",
          opts: [
            {
              jp: "ア. <ruby>業務<rt>ぎょうむ</rt></ruby><ruby>要件<rt>ようけん</rt></ruby><ruby>定義<rt>ていぎ</rt></ruby>",
              vi: "Định nghĩa yêu cầu nghiệp vụ",
            },
            {
              jp: "イ. <ruby>機能<rt>きのう</rt></ruby><ruby>要件<rt>ようけん</rt></ruby><ruby>定義<rt>ていぎ</rt></ruby>",
              vi: "Định nghĩa yêu cầu chức năng",
            },
            {
              jp: "ウ. <ruby>非機能<rt>ひきのう</rt></ruby><ruby>要件<rt>ようけん</rt></ruby><ruby>定義<rt>ていぎ</rt></ruby>",
              vi: "Định nghĩa yêu cầu phi chức năng",
            },
            {
              jp: "エ. <ruby>契約<rt>けいやく</rt></ruby><ruby>締結<rt>ていけつ</rt></ruby>",
              vi: "Ký kết hợp đồng",
            },
          ],
          ans: 2,
          exp: "Tính sẵn sàng, độ tin cậy, khả dụng, hiệu năng, bảo mật đều thuộc 非機能要件定義 (Định nghĩa yêu cầu phi chức năng, tr.415).",
        },
      ];

      const scores = { "7-1": 0, "7-2": 0 };
      const answeredSet = new Set();

      function renderQuiz(containerId, data, groupKey) {
        const container = document.getElementById(containerId);
        data.forEach((item, idx) => {
          const qId = `${groupKey}-${idx}`;
          const block = document.createElement("div");
          block.className = "quiz-block";
          block.innerHTML = `
          <div class="quiz-q-title">
            <p class="jp">${item.q_jp}</p>
            <p class="vi">${item.q_vi}</p>
          </div>
          <div class="quiz-options" id="opts-${qId}"></div>
          <div class="quiz-explain" id="exp-${qId}">💡 <strong>Giải thích:</strong> ${item.exp}</div>
        `;
          container.appendChild(block);

          const optsWrap = block.querySelector(`#opts-${qId}`);
          item.opts.forEach((opt, oIdx) => {
            const btn = document.createElement("button");
            btn.className = "quiz-opt";
            btn.innerHTML = `<span class="jp">${opt.jp}</span> <span class="vi-inline" style="color:#4b5563;font-size:0.85rem;">— ${opt.vi}</span>`;
            btn.onclick = () => {
              if (answeredSet.has(qId)) return;
              answeredSet.add(qId);
              const allBtns = optsWrap.querySelectorAll(".quiz-opt");
              allBtns.forEach((b, bIdx) => {
                b.disabled = true;
                if (bIdx === item.ans) b.classList.add("correct");
              });
              if (oIdx === item.ans) {
                scores[groupKey]++;
              } else {
                btn.classList.add("wrong");
              }
              document.getElementById(`exp-${qId}`).classList.add("show");
              document.getElementById(`score-${groupKey}`).textContent =
                `Điểm ${groupKey}: ${scores[groupKey]} / ${data.length}`;
              updateTotalProgress();
            };
            optsWrap.appendChild(btn);
          });
        });
      }

      function updateTotalProgress() {
        const totalDone = answeredSet.size;
        const totalQ = quiz71Data.length + quiz72Data.length;
        document.getElementById("progress-text").textContent =
          `${totalDone} / ${totalQ}`;
        document.getElementById("progress-fill").style.width =
          `${(totalDone / totalQ) * 100}%`;
      }

      renderQuiz("quiz-7-1-questions", quiz71Data, "7-1");
      renderQuiz("quiz-7-2-questions", quiz72Data, "7-2");

      // =========================================================
      // 3. MATCHING GAME 7-1
      // =========================================================
      const matchPairs = [
        {
          id: "scm",
          left: "SCM (Supply Chain Management)",
          right: "Quản lý từ đặt hàng, vật tư, tồn kho đến giao hàng",
        },
        {
          id: "crm",
          left: "CRM (Customer Relationship Mgmt)",
          right: "Củng cố quan hệ khách hàng trên quy mô toàn công ty",
        },
        {
          id: "rpa",
          left: "RPA (Robotic Process Automation)",
          right: "Tự động hóa tác vụ văn phòng bằng robot phần mềm",
        },
        {
          id: "soa",
          left: "SOA (Service Oriented Arch.)",
          right: "Coi chức năng phần mềm là dịch vụ độc lập để lắp ghép",
        },
        {
          id: "cobit",
          left: "COBIT",
          right: "Framework đo mức độ trưởng thành của Quản trị IT",
        },
      ];

      let selLeft = null;
      let matchedCount = 0;

      function initMatchGame() {
        const box = document.getElementById("match-7-1");
        const leftCol = document.createElement("div");
        leftCol.className = "match-col";
        const rightCol = document.createElement("div");
        rightCol.className = "match-col";

        const shuffledRight = [...matchPairs].sort(() => Math.random() - 0.5);

        matchPairs.forEach((p) => {
          const b = document.createElement("button");
          b.className = "match-item";
          b.textContent = p.left;
          b.dataset.id = p.id;
          b.onclick = () => {
            if (b.classList.contains("matched")) return;
            leftCol
              .querySelectorAll(".match-item")
              .forEach((x) => x.classList.remove("selected"));
            b.classList.add("selected");
            selLeft = b;
          };
          leftCol.appendChild(b);
        });

        shuffledRight.forEach((p) => {
          const b = document.createElement("button");
          b.className = "match-item";
          b.textContent = p.right;
          b.dataset.id = p.id;
          b.onclick = () => {
            if (b.classList.contains("matched") || !selLeft) return;
            const st = document.getElementById("match-7-1-status");
            if (selLeft.dataset.id === b.dataset.id) {
              selLeft.classList.remove("selected");
              selLeft.classList.add("matched");
              b.classList.add("matched");
              selLeft = null;
              matchedCount++;
              st.style.color = "#15803d";
              st.textContent =
                matchedCount === matchPairs.length
                  ? "🎉 Xuất sắc! Bạn đã ghép đúng toàn bộ 5 cặp!"
                  : `✅ Chính xác! (${matchedCount}/${matchPairs.length})`;
            } else {
              st.style.color = "#dc2626";
              st.textContent = "❌ Chưa khớp, hãy thử lại!";
            }
          };
          rightCol.appendChild(b);
        });

        box.appendChild(leftCol);
        box.appendChild(rightCol);
      }
      initMatchGame();

      // =========================================================
      // 4. ORDERING GAMES (EA 4 LAYERS & PROCUREMENT 5 STEPS)
      // =========================================================
      const orderConfigs = {
        ea: {
          correct: [
            "1. ビジネスアーキテクチャ (BA - Nghiệp vụ)",
            "2. データアーキテクチャ (DA - Dữ liệu)",
            "3. アプリケーションアーキテクチャ (AA - Ứng dụng)",
            "4. テクノロジアーキテクチャ (TA - Công nghệ)",
          ],
          picked: [],
        },
        proc: {
          correct: [
            "1. 情報提供依頼書 (RFI)",
            "2. 提案依頼書 (RFP)",
            "3. 提案書・見積書の入手 (Nhận Đề xuất & Báo giá)",
            "4. 調達先の選定 (Chọn nhà cung cấp)",
            "5. 契約締結 (Ký kết hợp đồng)",
          ],
          picked: [],
        },
      };

      function resetOrder(key) {
        const cfg = orderConfigs[key];
        cfg.picked = [];
        const pool = document.getElementById(`${key}-order-pool`);
        const res = document.getElementById(`${key}-order-result`);
        const msg = document.getElementById(`${key}-order-msg`);
        pool.innerHTML = "";
        res.innerHTML = "";
        msg.textContent = "";

        const shuffled = [...cfg.correct].sort(() => Math.random() - 0.5);
        shuffled.forEach((label) => {
          const chip = document.createElement("button");
          chip.className = "order-chip";
          chip.textContent = label.replace(/^\d+\.\s/, "");
          chip.dataset.full = label;
          chip.onclick = () => {
            if (chip.classList.contains("used")) return;
            chip.classList.add("used");
            cfg.picked.push(label);
            const tag = document.createElement("span");
            tag.className = "order-chip";
            tag.style.background = "#dbeafe";
            tag.textContent = `${cfg.picked.length}. ${chip.textContent}`;
            res.appendChild(tag);
          };
          pool.appendChild(chip);
        });
      }

      function checkOrder(key) {
        const cfg = orderConfigs[key];
        const msg = document.getElementById(`${key}-order-msg`);
        if (cfg.picked.length < cfg.correct.length) {
          msg.style.color = "#b45309";
          msg.textContent =
            "⚠️ Hãy chọn đủ tất cả các bước trước khi kiểm tra!";
          return;
        }
        const ok = cfg.correct.every((val, i) => val === cfg.picked[i]);
        msg.style.color = ok ? "#15803d" : "#dc2626";
        msg.textContent = ok
          ? "🎉 Hoàn hảo! Thứ tự hoàn toàn chính xác!"
          : "❌ Chưa đúng thứ tự chuẩn trong giáo trình. Nhấn 'Làm lại' để thử lại nhé.";
      }

      resetOrder("ea");
      resetOrder("proc");

      // =========================================================
      // 5. REQUIREMENT CLASSIFICATION MINI-GAME (7-2-2)
      // =========================================================
      const reqItems = [
        {
          text: "Định rõ khi nào, ở đâu, ai thực hiện nghiệp vụ và luồng đi của chứng từ/hóa đơn bằng DOA hoặc DFD.",
          type: "biz",
        },
        {
          text: "Quy định hệ thống phải hoạt động liên tục 99.9%, thời gian phản hồi dưới 2 giây và mã hóa mật khẩu.",
          type: "nonfunc",
        },
        {
          text: "Xác định chức năng tìm kiếm đơn hàng, xuất file báo cáo PDF và sắp xếp thứ tự ưu tiên theo ngân sách.",
          type: "func",
        },
      ];

      function initReqClassify() {
        const box = document.getElementById("req-classify-box");
        reqItems.forEach((item, idx) => {
          const row = document.createElement("div");
          row.style.cssText =
            "background:#fff;padding:0.75rem;border-radius:8px;border:1px solid #bbf7d0;";
          row.innerHTML = `
          <div style="font-size:0.9rem;font-weight:600;margin-bottom:0.45rem;">${idx + 1}. ${item.text}</div>
          <div style="display:flex;flex-wrap:wrap;gap:0.4rem;">
            <button class="ctrl-btn" onclick="checkReq(this, '${item.type}', 'biz')">業務要件 (Nghiệp vụ)</button>
            <button class="ctrl-btn" onclick="checkReq(this, '${item.type}', 'func')">機能要件 (Chức năng)</button>
            <button class="ctrl-btn" onclick="checkReq(this, '${item.type}', 'nonfunc')">非機能要件 (Phi chức năng)</button>
          </div>
          <div class="req-fb" style="margin-top:0.35rem;font-size:0.84rem;font-weight:700;"></div>
        `;
          box.appendChild(row);
        });
      }

      function checkReq(btn, correctType, chosen) {
        const parent = btn.closest("div").parentElement;
        const fb = parent.querySelector(".req-fb");
        if (chosen === correctType) {
          fb.style.color = "#15803d";
          fb.textContent = "✅ Chính xác!";
        } else {
          fb.style.color = "#dc2626";
          fb.textContent = "❌ Chưa đúng, xem lại mục 7-2-2 (p.414-415) nhé!";
        }
      }
      initReqClassify();
    

      // 1. Convert {漢字|かんじ} to <ruby>漢字<rt>かんじ</rt></ruby> synchronously across .jp elements
      (function renderFurigana() {
        const jpNodes = document.querySelectorAll(".jp");
        const regex = /\{([^|{}]+)\|([^|{}]+)\}/g;
        jpNodes.forEach((node) => {
          node.innerHTML = node.innerHTML.replace(
            regex,
            "<ruby>$1<rt>$2</rt></ruby>",
          );
        });
      })();

      // 2. Language & Furigana Toggle Controls
      function setLangMode(mode) {
        document.body.classList.remove("mode-jp-only", "mode-vi-only");
        document.getElementById("btn-mode-bi").classList.remove("active");
        document.getElementById("btn-mode-jp").classList.remove("active");
        document.getElementById("btn-mode-vi").classList.remove("active");
        if (mode === "jp") {
          document.body.classList.add("mode-jp-only");
          document.getElementById("btn-mode-jp").classList.add("active");
        } else if (mode === "vi") {
          document.body.classList.add("mode-vi-only");
          document.getElementById("btn-mode-vi").classList.add("active");
        } else {
          document.getElementById("btn-mode-bi").classList.add("active");
        }
      }

      function toggleFurigana() {
        const btn = document.getElementById("btn-furigana");
        document.body.classList.toggle("hide-furigana");
        const hidden = document.body.classList.contains("hide-furigana");
        btn.classList.toggle("active", !hidden);
        btn.textContent = hidden
          ? "Đang ẩn Furigana (ルビ)"
          : "Hiện Furigana (ルビ)";
      }

      // 3. Quiz Data & Engine
      const quiz61 = [
        {
          qJp: "問1. サービス提供者と利用者の間で、提供するサービス内容やサービスレベル目標を明文化して交わす合意文書はどれか。",
          qVi: "Câu 1. Văn bản thỏa thuận ghi rõ nội dung dịch vụ và mục tiêu mức dịch vụ giữa nhà cung cấp và người dùng là gì?",
          opts: [
            "SLM (Service Level Management)",
            "SLA (Service Level Agreement)",
            "CMDB (Configuration Management DataBase)",
            "RFC (Request For Change)",
          ],
          ans: 1,
          exp: "Đáp án đúng: <strong>SLA</strong> (Service Level Agreement - Thỏa thuận mức dịch vụ). Còn SLM là chuỗi hoạt động quản lý, duy trì mức dịch vụ dựa trên SLA.",
        },
        {
          qJp: "問2. 構成品目（CI）のバージョン、所有者、変更履歴、関係性などの構成情報を格納するデータベースはどれか。",
          qVi: "Câu 2. Cơ sở dữ liệu lưu trữ thông tin cấu hình của các CI (phiên bản, chủ sở hữu, lịch sử thay đổi, mối quan hệ) là gì?",
          opts: [
            "サービスカタログ (Service Catalog)",
            "サービスポートフォリオ (Service Portfolio)",
            "CMDB (構成管理データベース)",
            "FAQ",
          ],
          ans: 2,
          exp: "Đáp án đúng: <strong>CMDB</strong> (Configuration Management DataBase). Service Portfolio quản lý toàn bộ vòng đời dịch vụ (kế hoạch, phát triển, vận hành, ngừng).",
        },
        {
          qJp: "問3. 変更管理において、影響が深刻または重大な変更要求（RFC）について最終的な検討・承認を行う組織はどれか。",
          qVi: "Câu 3. Trong quản lý thay đổi, tổ chức xem xét và phê duyệt cuối cùng đối với các RFC có ảnh hưởng nghiêm trọng là gì?",
          opts: [
            "PIR (Post Implementation Review)",
            "CAB (変更諮問委員会)",
            "SPOC (Single Point Of Contact)",
            "OGC (Office of Government Commerce)",
          ],
          ans: 1,
          exp: "Đáp án đúng: <strong>CAB</strong> (Change Advisory Board - Ủy ban tư vấn thay đổi). PIR là đánh giá sau khi thực hiện thay đổi.",
        },
        {
          qJp: "問4. インシデント管理と問題管理の違いについて、最も適切な記述はどれか。",
          qVi: "Câu 4. Mô tả nào đúng nhất về sự khác biệt giữa Quản lý sự cố và Quản lý vấn đề?",
          opts: [
            "インシデント管理は根本原因を排除し、問題管理は暫定対応を行う。",
            "インシデント管理は迅速な回復（暫定対応）を優先し、問題管理は根本原因の特定と再発防止に重点を置く。",
            "インシデント管理は利用者要因のパスワード忘れのみを扱う。",
            "問題管理はサービスデスクの単一窓口（SPOC）のことである。",
          ],
          ans: 1,
          exp: "Đáp án đúng: <strong>B</strong>. Quản lý sự cố ưu tiên khôi phục dịch vụ nhanh nhất (kể cả dùng biện pháp tạm thời - workaround), còn Quản lý vấn đề truy tìm nguyên nhân gốc rễ để ngăn tái diễn.",
        },
        {
          qJp: "問5. サービス可用性管理において、「障害発生時の回復力（保守性）」を示す指標として適切なものはどれか。",
          qVi: "Câu 5. Trong quản lý tính sẵn sàng, chỉ số nào biểu thị “khả năng khôi phục khi xảy ra sự cố (tính bảo trì)“?",
          opts: [
            "MTBF（平均故障間隔）",
            "MTTR（平均修復時間）",
            "RPO（目標復旧時点）",
            "TCO（総保有コスト）",
          ],
          ans: 1,
          exp: "Đáp án đúng: <strong>MTTR</strong> (Mean Time To Repair - Thời gian sửa chữa trung bình) là chỉ số của Tính bảo trì. MTBF là chỉ số của Độ tin cậy.",
        },
        {
          qJp: "問6. サービス継続管理において、「どの時点までのデータを復旧させるか」を示す目標値はどれか。",
          qVi: "Câu 6. Trong quản lý tính liên tục dịch vụ, giá trị mục tiêu chỉ “khôi phục dữ liệu về thời điểm nào” là gì?",
          opts: ["RTO（目標復旧時間）", "RPO（目標復旧時点）", "SLA", "CTI"],
          ans: 1,
          exp: "Đáp án đúng: <strong>RPO</strong> (Recovery Point Objective). Còn RTO là thời gian tối đa để khôi phục.",
        },
        {
          qJp: "問7. サービスデスクにおいて、問合せ窓口を一本化することを何というか。",
          qVi: "Câu 7. Tại Service Desk, việc hợp nhất các đầu mối tiếp nhận yêu cầu thành một cửa duy nhất gọi là gì?",
          opts: ["FAQ", "SPOC（Single Point Of Contact）", "ITAM", "BCP"],
          ans: 1,
          exp: "Đáp án đúng: <strong>SPOC</strong> (Single Point Of Contact - Một điểm liên hệ duy nhất).",
        },
        {
          qJp: "問8. データセンターのファシリティマネジメントにおいて、サーバラック背面から排気される暖気だけを集めた空間を何というか。",
          qVi: "Câu 8. Trong quản lý trung tâm dữ liệu, không gian chỉ tập trung luồng khí nóng xả ra từ mặt sau tủ rack gọi là gì?",
          opts: [
            "コールドアイル (Cold Aisle)",
            "ホットアイル (Hot Aisle)",
            "MDF（主配線盤）",
            "UPS（無停電電源装置）",
          ],
          ans: 1,
          exp: "Đáp án đúng: <strong>ホットアイル (Hot Aisle)</strong>. Tách biệt Hot Aisle và Cold Aisle giúp tăng hiệu quả làm mát và tiết kiệm điện điều hòa.",
        },
      ];

      const quiz62 = [
        {
          qJp: "問1. システム監査人に求められる「外観上の独立性」として最も適切な説明はどれか。",
          qVi: "Câu 1. Giải thích nào đúng nhất về “Tính độc lập về hình thức” đòi hỏi ở kiểm toán viên hệ thống?",
          opts: [
            "監査対象となる組織と同じ指揮命令系統に属していること。",
            "監査対象となる組織と同じ指揮命令系統に属していないなど、独立した立場が確保されていること。",
            "被監査部門の責任者が自らシステムを評価すること。",
            "システム開発の経験が一切ないこと。",
          ],
          ans: 1,
          exp: "Đáp án đúng: <strong>B</strong>. Kiểm toán viên hệ thống không được thuộc cùng hệ thống chỉ huy mệnh lệnh với đơn vị được kiểm toán.",
        },
        {
          qJp: "問2. システム監査の手順において、監査報告書の記載内容に事実誤認がないか被監査部門の代表者と確認するステップはどれか。",
          qVi: "Câu 2. Trong quy trình kiểm toán hệ thống, bước trao đổi với đại diện bộ phận được kiểm toán xem báo cáo có sai lệch sự thật không là bước nào?",
          opts: [
            "予備調査 (Điều tra sơ bộ)",
            "意見交換会 (Hội nghị trao đổi ý kiến)",
            "監査報告会 (Hội nghị báo cáo kiểm toán)",
            "フォローアップ (Follow-up)",
          ],
          ans: 1,
          exp: "Đáp án đúng: <strong>意見交換会</strong> (Bước 5), diễn ra ngay sau khi soạn thảo báo cáo và trước khi trình bày tại Hội nghị báo cáo kiểm toán (Bước 6) cho lãnh đạo.",
        },
        {
          qJp: "問3. データの生成・入力・出力・活用までのプロセスや各コントロールを追跡するシステム監査技法はどれか。",
          qVi: "Câu 3. Kỹ thuật kiểm toán theo dõi xuyên suốt quy trình từ tạo, nhập, xuất, sử dụng dữ liệu và từng chốt kiểm soát gọi là gì?",
          opts: [
            "チェックリスト法",
            "ドキュメントレビュー法",
            "ウォークスルー法 (Walk-through)",
            "現地調査法",
          ],
          ans: 2,
          exp: "Đáp án đúng: <strong>ウォークスルー法</strong> (Walk-through).",
        },
        {
          qJp: "問4. 米国COSOフレームワークと比較して、「日本版COSOキューブ」で新たに追加された「目的」と「基本的要素」の組合せはどれか。",
          qVi: "Câu 4. So với khung COSO của Mỹ, cặp “Mục tiêu” và “Yếu tố cơ bản” nào được thêm mới trong “Khối lập phương COSO phiên bản Nhật”?",
          opts: [
            "目的：報告の信頼性 ／ 基本的要素：統制環境",
            "目的：資産の保全 ／ 基本的要素：ITへの対応",
            "目的：法令等の遵守 ／ 基本的要素：モニタリング",
            "目的：業務の有効性 ／ 基本的要素：統制活動",
          ],
          ans: 1,
          exp: "Đáp án đúng: <strong>Mục tiêu: 資産の保全 (Bảo toàn tài sản) / Yếu tố cơ bản: ITへの対応 (Ứng phó CNTT)</strong>.",
        },
        {
          qJp: "問5. アクセスログや修正履歴を残すなど、不正やミスをあとから発見できる仕組みを用意する統制活動はどれか。",
          qVi: "Câu 5. Hoạt động kiểm soát chuẩn bị cơ chế để phát hiện gian lận/sai sót về sau (như lưu access log, lịch sử sửa đổi) gọi là gì?",
          opts: [
            "予防統制 (Kiểm soát phòng ngừa)",
            "発見統制 (Kiểm soát phát hiện)",
            "IT全般統制",
            "CSA（統制自己評価）",
          ],
          ans: 1,
          exp: "Đáp án đúng: <strong>発見統制</strong> (Kiểm soát phát hiện). Còn ngăn chặn từ trước gọi là 予防統制.",
        },
        {
          qJp: "問6. ひとつの職務を複数の担当者に分離させ、相互牽制を働かせることを何というか。",
          qVi: "Câu 6. Việc tách một nhiệm vụ cho nhiều người phụ trách để tạo cơ chế kiềm chế lẫn nhau gọi là gì?",
          opts: [
            "職務分掌 (Phân tách nhiệm vụ)",
            "フォローアップ",
            "突合法",
            "内部通報制度",
          ],
          ans: 0,
          exp: "Đáp án đúng: <strong>職務分掌</strong> (ぶんしょう - Segregation of duties), giúp tạo ra 相互牽制 (kiềm chế lẫn nhau).",
        },
        {
          qJp: "問7. 内部統制の構築において、業務プロセスの明確化のために作成が欠かせない「3種類の文書」に含まれないものはどれか。",
          qVi: "Câu 7. Tài liệu nào KHÔNG nằm trong “3 loại văn bản không thể thiếu” để làm rõ quy trình khi xây dựng kiểm soát nội bộ?",
          opts: [
            "業務フロー図",
            "業務記述書",
            "リスクコントロールマトリクス (RCM)",
            "システム監査委託契約書",
          ],
          ans: 3,
          exp: "Đáp án đúng: <strong>システム監査委託契約書</strong> (đây là hợp đồng thuê kiểm toán ngoài). 3 văn bản cốt lõi gồm: 業務フロー図, 業務記述書, リスクコントロールマトリクス (RCM).",
        },
        {
          qJp: "問8. ITガバナンスの国際規格およびJIS規格の組合せとして正しいものはどれか。",
          qVi: "Câu 8. Cặp tiêu chuẩn quốc tế và tiêu chuẩn JIS đúng cho Quản trị CNTT (IT Governance) là gì?",
          opts: [
            "ISO/IEC 20000 / JIS Q 20000",
            "ISO/IEC 38500 / JIS Q 38500",
            "JIS Q 15001 / JIS Q 19011",
            "ISO/IEC 27001 / JIS Q 27001",
          ],
          ans: 1,
          exp: "Đáp án đúng: <strong>ISO/IEC 38500 / JIS Q 38500</strong>.",
        },
      ];

      function renderQuiz(containerId, scoreId, data) {
        const container = document.getElementById(containerId);
        const answered = new Array(data.length).fill(null);
        container.innerHTML = "";

        data.forEach((item, idx) => {
          const card = document.createElement("div");
          card.className = "quiz-card";
          card.innerHTML = `
          <div class="quiz-q-title">
            <div style="font-weight:700;">${item.qJp}</div>
            <div class="vi">${item.qVi}</div>
          </div>
          <div class="quiz-options"></div>
          <div class="quiz-feedback" id="${containerId}-fb-${idx}"></div>
        `;
          const optsDiv = card.querySelector(".quiz-options");
          item.opts.forEach((optText, oIdx) => {
            const btn = document.createElement("button");
            btn.className = "quiz-opt";
            btn.textContent = `${String.fromCharCode(65 + oIdx)}. ${optText}`;
            btn.onclick = () => {
              if (answered[idx] !== null) return;
              answered[idx] = oIdx === item.ans;
              const allBtns = optsDiv.querySelectorAll(".quiz-opt");
              allBtns.forEach((b, bi) => {
                b.disabled = true;
                if (bi === item.ans) b.classList.add("correct");
                else if (bi === oIdx) b.classList.add("wrong");
              });
              const fb = document.getElementById(`${containerId}-fb-${idx}`);
              fb.classList.add("show", oIdx === item.ans ? "ok" : "ng");
              fb.innerHTML =
                (oIdx === item.ans ? "✅ Chính xác! " : "❌ Chưa chính xác. ") +
                item.exp;

              const score = answered.filter((v) => v === true).length;
              document.getElementById(scoreId).textContent =
                `Điểm trắc nghiệm: ${score} / ${data.length}`;
            };
            optsDiv.appendChild(btn);
          });
          container.appendChild(card);
        });
      }

      // 4. Ordering Widgets
      const incidentCorrectOrder = [
        "1. インシデントの検知・検出 (Phát hiện & nhận biết sự cố)",
        "2. 記録の開始 (Bắt đầu ghi nhận)",
        "3. 分類 (Phân loại sự cố / tách yêu cầu dịch vụ)",
        "4. 優先順位付け (Sắp xếp thứ tự ưu tiên)",
        "5. 調査と診断 (Điều tra & chẩn đoán / Escalation)",
        "6. 解決と復旧 (Giải quyết & khôi phục dịch vụ)",
        "7. 終了（クローズ） (Kết thúc với sự đồng ý của người dùng)",
      ];
      const incidentSteps = [...incidentCorrectOrder];

      const auditCorrectOrder = [
        "1. システム監査計画の策定 (Lập kế hoạch kiểm toán)",
        "2. 予備調査 (Điều tra sơ bộ)",
        "3. 本調査 (Điều tra chính thức)",
        "4. システム監査報告書の作成 (Lập báo cáo kiểm toán)",
        "5. 意見交換会 (Hội nghị trao đổi ý kiến)",
        "6. 監査報告会 (Hội nghị báo cáo cho lãnh đạo)",
        "7. フォローアップ (Theo dõi khắc phục sau kiểm toán)",
      ];
      const auditSteps = [...auditCorrectOrder];

      const orderState = {};

      function shuffle(arr) {
        const a = [...arr];
        for (let i = a.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
      }

      function initOrder(elId, sourceSteps) {
        const stripped = sourceSteps.map((s) => s.replace(/^\d+\.\s*/, ""));
        orderState[elId] = shuffle(stripped);
        document.getElementById(`${elId}-msg`).className = "quiz-feedback";
        renderOrder(elId);
      }

      function renderOrder(elId) {
        const el = document.getElementById(elId);
        el.innerHTML = "";
        orderState[elId].forEach((text, i) => {
          const row = document.createElement("div");
          row.className = "order-item";
          row.innerHTML = `
          <span><strong>Bước ${i + 1}:</strong> ${text}</span>
          <div class="order-btns">
            <button class="mini-btn" onclick="moveOrder('${elId}', ${i}, -1)" ${i === 0 ? "disabled" : ""}>▲</button>
            <button class="mini-btn" onclick="moveOrder('${elId}', ${i}, 1)" ${i === orderState[elId].length - 1 ? "disabled" : ""}>▼</button>
          </div>
        `;
          el.appendChild(row);
        });
      }

      function moveOrder(elId, idx, dir) {
        const arr = orderState[elId];
        const target = idx + dir;
        if (target < 0 || target >= arr.length) return;
        [arr[idx], arr[target]] = [arr[target], arr[idx]];
        renderOrder(elId);
      }

      function checkOrder(elId, correctFull) {
        const cleanCorrect = correctFull.map((s) => s.replace(/^\d+\.\s*/, ""));
        const current = orderState[elId];
        let hits = 0;
        current.forEach((txt, i) => {
          if (txt === cleanCorrect[i]) hits++;
        });
        const msg = document.getElementById(`${elId}-msg`);
        if (hits === cleanCorrect.length) {
          msg.className = "quiz-feedback show ok";
          msg.innerHTML =
            "🎉 Tuyệt vời! Bạn đã sắp xếp chính xác toàn bộ 7 bước theo đúng thứ tự giáo trình!";
        } else {
          msg.className = "quiz-feedback show ng";
          msg.innerHTML = `Bạn đúng <strong>${hits} / ${cleanCorrect.length}</strong> vị trí. Hãy kiểm tra lại trình tự logic và thử lại nhé!`;
        }
      }

      // 5. Matching Widget (6-1)
      const matchPairs61 = [
        {
          id: "sla",
          left: "SLA",
          right: "Thỏa thuận mức dịch vụ giữa nhà cung cấp và người dùng",
        },
        {
          id: "cmdb",
          left: "CMDB",
          right: "CSDL lưu trữ thông tin cấu hình của các CI",
        },
        {
          id: "cab",
          left: "CAB",
          right: "Ủy ban tư vấn đánh giá và phê duyệt thay đổi lớn",
        },
        {
          id: "rpo",
          left: "RPO",
          right: "Thời điểm mục tiêu cần khôi phục dữ liệu về",
        },
        {
          id: "ups",
          left: "UPS",
          right: "Bộ lưu điện dự phòng cấp nguồn 10–15 phút khi mất điện",
        },
        {
          id: "spoc",
          left: "SPOC",
          right: "Một đầu mối liên hệ duy nhất tại Service Desk",
        },
      ];

      let matchSelectedLeft = null;
      let matchCount61 = 0;

      function initMatch(elId, pairs) {
        matchSelectedLeft = null;
        matchCount61 = 0;
        const el = document.getElementById(elId);
        const msg = document.getElementById(`${elId}-msg`);
        msg.className = "quiz-feedback";

        const lefts = shuffle(pairs);
        const rights = shuffle(pairs);
        el.innerHTML = `
        <div class="match-col" id="${elId}-left"></div>
        <div class="match-col" id="${elId}-right"></div>
      `;

        lefts.forEach((p) => {
          const b = document.createElement("button");
          b.className = "match-chip";
          b.dataset.id = p.id;
          b.innerHTML = `<strong>${p.left}</strong>`;
          b.onclick = () => {
            if (b.classList.contains("matched")) return;
            el.querySelectorAll(`#${elId}-left .match-chip`).forEach((x) =>
              x.classList.remove("selected"),
            );
            b.classList.add("selected");
            matchSelectedLeft = b;
          };
          document.getElementById(`${elId}-left`).appendChild(b);
        });

        rights.forEach((p) => {
          const b = document.createElement("button");
          b.className = "match-chip";
          b.dataset.id = p.id;
          b.textContent = p.right;
          b.onclick = () => {
            if (b.classList.contains("matched") || !matchSelectedLeft) return;
            if (matchSelectedLeft.dataset.id === b.dataset.id) {
              matchSelectedLeft.classList.remove("selected");
              matchSelectedLeft.classList.add("matched");
              b.classList.add("matched");
              matchSelectedLeft = null;
              matchCount61++;
              if (matchCount61 === pairs.length) {
                msg.className = "quiz-feedback show ok";
                msg.innerHTML =
                  "🎉 Hoàn hảo! Bạn đã ghép đúng toàn bộ 6 cặp thuật ngữ!";
              }
            } else {
              b.classList.add("shake");
              setTimeout(() => b.classList.remove("shake"), 400);
            }
          };
          document.getElementById(`${elId}-right`).appendChild(b);
        });
      }

      // 6. Categorizer Widget (6-2 COSO Cube)
      const cosoItems = [
        {
          label: "業務の有効性と効率性 (Tính hữu hiệu & hiệu quả nghiệp vụ)",
          type: "obj",
        },
        { label: "統制環境 (Môi trường kiểm soát)", type: "elem" },
        {
          label: "資産の保全 (Bảo toàn tài sản - Thêm ở bản Nhật)",
          type: "obj",
        },
        { label: "ITへの対応 (Ứng phó CNTT - Thêm ở bản Nhật)", type: "elem" },
        { label: "報告の信頼性 (Độ tin cậy của báo cáo)", type: "obj" },
        { label: "モニタリング (Giám sát)", type: "elem" },
        {
          label: "事業活動にかかわる法令等の遵守 (Tuân thủ pháp luật)",
          type: "obj",
        },
        {
          label: "リスクの評価と対応 (Đánh giá & ứng phó rủi ro)",
          type: "elem",
        },
      ];

      function initCoso() {
        const box = document.getElementById("coso-cat-list");
        document.getElementById("coso-cat-msg").className = "quiz-feedback";
        box.innerHTML = "";
        shuffle(cosoItems).forEach((item, idx) => {
          const row = document.createElement("div");
          row.className = "cat-row";
          row.innerHTML = `
          <span>${item.label}</span>
          <select class="cat-select" data-ans="${item.type}" id="coso-sel-${idx}">
            <option value="">-- Chọn nhóm --</option>
            <option value="obj">目的 (4 Mục tiêu - Mặt trên)</option>
            <option value="elem">基本的要素 (6 Yếu tố - Mặt trước)</option>
          </select>
        `;
          box.appendChild(row);
        });
      }

      function checkCoso() {
        const sels = document.querySelectorAll("#coso-cat-list .cat-select");
        let ok = 0;
        sels.forEach((s) => {
          if (s.value === s.dataset.ans) {
            ok++;
            s.style.borderColor = "#1b8a5a";
            s.style.background = "#eaf8f1";
          } else {
            s.style.borderColor = "#c9302c";
            s.style.background = "#fdecec";
          }
        });
        const msg = document.getElementById("coso-cat-msg");
        msg.className =
          ok === sels.length
            ? "quiz-feedback show ok"
            : "quiz-feedback show ng";
        msg.innerHTML =
          ok === sels.length
            ? "🎉 Xuất sắc! Bạn nắm vững cấu trúc Khối lập phương COSO phiên bản Nhật!"
            : `Bạn phân loại đúng <strong>${ok} / ${sels.length}</strong> mục. Hãy nhớ: Mặt trên là 4 Mục tiêu, Mặt trước là 6 Yếu tố cơ bản!`;
      }

      // Initialize all interactive exercises
      renderQuiz("quiz-container-6-1", "score-6-1", quiz61);
      renderQuiz("quiz-container-6-2", "score-6-2", quiz62);
      initOrder("order-6-1", incidentSteps);
      initOrder("order-6-2", auditSteps);
      initMatch("match-6-1", matchPairs61);
      initCoso();
    
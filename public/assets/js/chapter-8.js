
      // 1. Convert [[漢字|かんじ]] into <ruby>漢字<rt>かんじ</rt></ruby> across the entire textbook
      (function convertFurigana() {
        const walker = document.createTreeWalker(
          document.body,
          NodeFilter.SHOW_TEXT,
          null,
          false,
        );
        const textNodes = [];
        let node;
        while ((node = walker.nextNode())) {
          if (node.nodeValue && node.nodeValue.includes("[[")) {
            textNodes.push(node);
          }
        }
        const regex = /\[\[([^|\]]+)\|([^\]]+)\]\]/g;
        textNodes.forEach((tn) => {
          const frag = document.createDocumentFragment();
          let lastIndex = 0;
          const text = tn.nodeValue;
          let match;
          while ((match = regex.exec(text)) !== null) {
            if (match.index > lastIndex) {
              frag.appendChild(
                document.createTextNode(text.slice(lastIndex, match.index)),
              );
            }
            const ruby = document.createElement("ruby");
            ruby.textContent = match[1];
            const rt = document.createElement("rt");
            rt.textContent = match[2];
            ruby.appendChild(rt);
            frag.appendChild(ruby);
            lastIndex = regex.lastIndex;
          }
          if (lastIndex < text.length) {
            frag.appendChild(document.createTextNode(text.slice(lastIndex)));
          }
          tn.parentNode.replaceChild(frag, tn);
        });
      })();

      // 2. Controls: Furigana toggle, Language mode, Search, Scroll Progress
      const toggleFuriganaBtn = document.getElementById("toggleFurigana");
      toggleFuriganaBtn.addEventListener("click", () => {
        document.body.classList.toggle("hide-furigana");
        const hidden = document.body.classList.contains("hide-furigana");
        toggleFuriganaBtn.textContent = hidden
          ? "Furigana: TẮT"
          : "Furigana: BẬT";
        toggleFuriganaBtn.classList.toggle("active", !hidden);
      });

      document.querySelectorAll(".mode-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          document
            .querySelectorAll(".mode-btn")
            .forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          document.body.classList.remove("mode-jp", "mode-vn");
          if (btn.dataset.mode === "jp") document.body.classList.add("mode-jp");
          if (btn.dataset.mode === "vn") document.body.classList.add("mode-vn");
        });
      });

      const searchBox = document.getElementById("searchBox");
      searchBox.addEventListener("input", () => {
        const q = searchBox.value.trim().toLowerCase();
        document
          .querySelectorAll(".search-hit")
          .forEach((el) => el.classList.remove("search-hit"));
        if (q.length < 2) return;
        const targets = document.querySelectorAll(
          ".ref-box, .content-block, tr, .matrix-cell, .red-box li",
        );
        let firstHit = null;
        targets.forEach((el) => {
          if (el.textContent.toLowerCase().includes(q)) {
            el.classList.add("search-hit");
            if (!firstHit) firstHit = el;
          }
        });
        if (firstHit) {
          firstHit.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      });

      window.addEventListener("scroll", () => {
        const h = document.documentElement;
        const scrolled =
          (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
        document.getElementById("progressFill").style.width =
          Math.min(100, Math.max(0, scrolled)) + "%";
      });

      // 3. Interactive Quizzes after 8-1, 8-2, 8-3
      const quizzes = {
        "8-1": {
          title:
            "Bài tập tương tác 8-1: Chiến lược Quản trị & Marketing (P.421–431)",
          questions: [
            {
              q: "Trong ma trận PPM, sản phẩm có “Thị phần lớn” nhưng “Tốc độ tăng trưởng thị trường thấp”, cần ít vốn đầu tư mà vẫn sinh lời ổn định thuộc nhóm nào?",
              opts: [
                "花形 (Ngôi sao)",
                "金のなる木 (Bò sữa)",
                "問題児 (Dấu hỏi)",
                "負け犬 (Chó mực)",
              ],
              ans: 1,
              exp: "金のなる木 (Bò sữa) có thị phần lớn trong thị trường tăng trưởng thấp, tạo dòng tiền dồi dào với ít chi phí đầu tư (P.423).",
            },
            {
              q: "Trong 4 yếu tố của phân tích SWOT, cặp nào thuộc “Môi trường nội bộ (内部環境)”?",
              opts: [
                "機会 (Cơ hội) và 脅威 (Mối đe dọa)",
                "強み (Điểm mạnh) và 機会 (Cơ hội)",
                "強み (Điểm mạnh) và 弱み (Điểm yếu)",
                "弱み (Điểm yếu) và 脅威 (Mối đe dọa)",
              ],
              ans: 2,
              exp: "Môi trường nội bộ gồm Điểm mạnh (Strength) và Điểm yếu (Weakness); môi trường bên ngoài gồm Cơ hội và Thách thức (P.424).",
            },
            {
              q: "Theo ma trận tăng trưởng của Ansoff, việc đưa “sản phẩm mới” vào “thị trường mới” (lĩnh vực mới) gọi là chiến lược gì?",
              opts: [
                "市場浸透 (Thâm nhập thị trường)",
                "市場開拓 (Mở rộng thị trường)",
                "新製品開発 (Phát triển sản phẩm mới)",
                "多角化 (Đa dạng hóa)",
              ],
              ans: 3,
              exp: "Sản phẩm mới × Thị trường mới là 多角化 (Đa dạng hóa) (P.424).",
            },
            {
              q: "Trong mô hình 4P và 4C của Marketing Mix, yếu tố “Place (Phân phối)” tương ứng với chữ C nào dưới góc nhìn khách hàng?",
              opts: [
                "Customer Value (Giá trị)",
                "Cost (Chi phí)",
                "Convenience (Sự tiện lợi)",
                "Communication (Đối thoại)",
              ],
              ans: 2,
              exp: "Product ↔ Customer Value; Price ↔ Cost; Place ↔ Convenience; Promotion ↔ Communication (P.425).",
            },
            {
              q: "Doanh nghiệp không sở hữu nhà máy riêng, tự thiết kế/nghiên cứu và thuê gia công bên ngoài gọi là mô hình gì?",
              opts: [
                "ファウンドリ (Foundry)",
                "ファブレス (Fabless)",
                "フランチャイズ (Franchise)",
                "シェアードサービス (Shared Service)",
              ],
              ans: 1,
              exp: "Fabless (không có fab - nhà máy) chuyên thiết kế/R&D và đặt gia công ngoài; ngược lại Foundry chuyên làm sản xuất (P.422).",
            },
            {
              q: "Trong vòng đời sản phẩm (PLC), giai đoạn nào sản phẩm bão hòa, doanh thu và lợi nhuận chững lại, sản phẩm thị phần thấp nên cân nhắc chiến lược ngách (Niche)?",
              opts: [
                "導入期 (Giới thiệu)",
                "成長期 (Tăng trưởng)",
                "成熟期 (Chín muồi)",
                "衰退期 (Suy thoái)",
              ],
              ans: 2,
              exp: "Ở giai đoạn 成熟期 (Chín muồi), nhu cầu bão hòa nên sản phẩm mạnh giữ thị phần, sản phẩm yếu chuyển sang chiến lược ngách (P.426).",
            },
            {
              q: "Balanced Scorecard (BSC) đánh giá doanh nghiệp dựa trên 4 góc nhìn nào?",
              opts: [
                "財務・顧客・業務プロセス・学習と成長 (Tài chính, Khách hàng, Quy trình, Học tập & Phát triển)",
                "強み・弱み・機会・脅威",
                "製品・価格・流通・プロモーション",
                "自社・競合・顧客・市場",
              ],
              ans: 0,
              exp: "BSC gồm 4 góc nhìn: Tài chính (財務), Khách hàng (顧客), Quy trình nghiệp vụ (業務プロセス), và Học tập & Phát triển (学習と成長) (P.430).",
            },
            {
              q: "Hệ thống nào quản lý toàn bộ chuỗi từ đặt hàng, thu mua nguyên vật liệu, sản xuất, tồn kho đến phân phối qua nhiều doanh nghiệp nhằm giảm tồn kho dư thừa?",
              opts: ["SFA", "CRM", "SCM", "KM"],
              ans: 2,
              exp: "SCM (Supply Chain Management) quản lý chuỗi cung ứng xuyên suốt các doanh nghiệp từ nguyên liệu đến phân phối (P.431).",
            },
          ],
        },
        "8-2": {
          title:
            "Bài tập tương tác 8-2: Quản trị Chiến lược Công nghệ (P.432–435)",
          questions: [
            {
              q: "Đổi mới quy trình phát triển hoặc quy trình sản xuất (về mặt kỹ thuật sản xuất) được gọi là gì?",
              opts: [
                "プロダクトイノベーション",
                "プロセスイノベーション",
                "オープンイノベーション",
                "リーンスタートアップ",
              ],
              ans: 1,
              exp: "プロセスイノベーション là đổi mới quy trình phát triển/sản xuất; プロダクトイノベーション là đổi mới sản phẩm mới (P.432).",
            },
            {
              q: "Hiện tượng doanh nghiệp lớn quá tập trung cải tiến công nghệ hiện có nên chậm đổi mới đột phá và bị công ty mới nổi chiếm thị phần gọi là gì?",
              opts: [
                "キャズム (Chasm)",
                "イノベーションのジレンマ (Nghịch lý đổi mới)",
                "カニバリゼーション",
                "コモディティ化",
              ],
              ans: 1,
              exp: "イノベーションのジレンマ (Innovator’s Dilemma) xảy ra khi doanh nghiệp lớn mải tối ưu công nghệ cũ và bỏ lỡ giá trị mới (P.432).",
            },
            {
              q: "Trong 3 rào cản của quy trình sản phẩm (研究 → 開発 → 製品化 → 産業化), rào cản nằm giữa “開発 (Phát triển)” và “製品化 (Sản phẩm hóa)” — thường do thiếu vốn — gọi là gì?",
              opts: [
                "魔の川 (Sông Ma)",
                "死の谷 (Thung lũng Chết)",
                "ダーウィンの海 (Biển Darwin)",
                "技術のSカーブ",
              ],
              ans: 1,
              exp: "研究→開発 là 魔の川; 開発→製品化 là 死の谷 (Thung lũng Chết); 製品化→産業化 là ダーウィンの海 (P.433).",
            },
            {
              q: "Thử nghiệm thực tế để chứng minh xem ý tưởng/công nghệ mới (như AI) có khả thi hay không gọi là gì?",
              opts: [
                "PoC (Proof of Concept)",
                "PoV (Proof of Value)",
                "ROI",
                "MOT",
              ],
              ans: 0,
              exp: "PoC kiểm chứng tính khả thi kỹ thuật của khái niệm; PoV kiểm chứng giá trị kinh doanh khi đưa vào ứng dụng (P.434).",
            },
            {
              q: "Phương pháp đưa các bộ phận công đoạn sau tham gia ngay từ đầu và thực hiện song song thiết kế, chuẩn bị sản xuất, chế tạo nhằm rút ngắn Lead Time là gì?",
              opts: [
                "パイロット生産 (Sản xuất thử nghiệm)",
                "コンカレントエンジニアリング (Kỹ thuật đồng thời)",
                "オープンイノベーション",
                "デザイン思考",
              ],
              ans: 1,
              exp: "コンカレントエンジニアリング (Concurrent Engineering) thực hiện đồng thời các công đoạn để giảm chi phí và rút ngắn Lead Time (P.435).",
            },
            {
              q: "Trong “Đường cong chữ S của công nghệ (技術のSカーブ)”, giai đoạn nào công nghệ tiến bộ nhanh vượt bậc nhất?",
              opts: [
                "初期段階 (Giai đoạn đầu)",
                "中期段階 (Giai đoạn giữa)",
                "終期段階 (Giai đoạn cuối)",
                "導入期",
              ],
              ans: 1,
              exp: "Ban đầu tiến chậm → Giai đoạn giữa (中期段階) tiến triển rất nhanh → Cuối cùng chậm dần và bão hòa (P.435).",
            },
            {
              q: "Chỉ số ROI (投資対効果 / Return On Investment) được tính bằng công thức nào?",
              opts: [
                "利益 ÷ 投資額 (Lợi nhuận ÷ Vốn đầu tư)",
                "投資額 ÷ 利益",
                "売上高 − 固定費",
                "変動費 ＋ 固定費",
              ],
              ans: 0,
              exp: "ROI = 利益 ÷ 投資額 (Lợi nhuận chia cho số vốn đã đầu tư) (P.434).",
            },
          ],
        },
        "8-3": {
          title:
            "Bài tập tương tác 8-3: Business Industry & Hệ thống Công nghiệp (P.436–447)",
          questions: [
            {
              q: "Phát hành phiếu giảm giá điện tử (e-coupon) trên mạng để điều hướng khách từ website tới mua hàng tại cửa hàng thực thuộc mô hình nào?",
              opts: ["BtoB", "BtoE", "CtoC", "OtoO (Online to Offline)"],
              ans: 3,
              exp: "OtoO (Online to Offline) kết nối và điều hướng qua lại giữa môi trường trực tuyến và cửa hàng vật lý (P.436).",
            },
            {
              q: "Trong thanh toán không tiền mặt (キャッシュレス決済), thẻ nào trừ tiền ngay lập tức tại thời điểm mua từ tài khoản ngân hàng (即時払い)?",
              opts: [
                "電子マネー (e-Money)",
                "クレジットカード (Thẻ tín dụng)",
                "デビットカード (Thẻ ghi nợ)",
                "キャリア決済",
              ],
              ans: 2,
              exp: "Tiền điện tử là trả trước (前払い), thẻ ghi nợ Debit là trả ngay (即時払い), thẻ tín dụng Credit là trả sau (後払い) (P.437–438).",
            },
            {
              q: "Trong 4 bộ quy ước chuẩn hóa EDI, quy ước nào quy định cú pháp và định dạng thông điệp như EDIFACT, CII, STEP?",
              opts: [
                "情報伝達規約",
                "情報表現規約",
                "業務運用規約",
                "基本取引規約",
              ],
              ans: 1,
              exp: "情報表現規約 quy định quy tắc cú pháp (EDIFACT, CII, STEP); 情報伝達規約 quy định giao thức truyền thông (全銀手順, JCA) (P.438–439).",
            },
            {
              q: "Hệ thống mạng liên thông các cơ quan chính quyền địa phương toàn Nhật Bản (Local Government Wide Area Network) viết tắt là gì?",
              opts: ["EDINET", "e-Gov", "LGWAN", "HEMS"],
              ans: 2,
              exp: "LGWAN (エルジーワン) là mạng hành chính tổng hợp kết nối các tỉnh/thành phố/quận huyện tại Nhật Bản (P.442).",
            },
            {
              q: "Hệ thống nào nhận dữ liệu bản vẽ tạo từ CAD rồi xuất thông tin điều khiển tới máy công cụ NC để tự động hóa gia công?",
              opts: ["CAE", "CAM", "MRP", "PDM"],
              ans: 1,
              exp: "CAD (thiết kế bản vẽ) → CAM (chế tạo hỗ trợ máy tính) → điều khiển máy NC (P.444).",
            },
            {
              q: "Phương pháp sản xuất sử dụng thẻ để công đoạn sau lấy đúng lượng linh kiện cần thiết từ công đoạn trước theo triết lý Just In Time (JIT) gọi là gì?",
              opts: ["セル生産方式", "カンバン方式", "MRP", "FMS"],
              ans: 1,
              exp: "カンバン方式 (Kanban) là phương thức kéo từ công đoạn sau theo triết lý JIT của Toyota để giảm tối thiểu tồn kho trung gian (P.443).",
            },
            {
              q: "Hệ điều hành nào ưu tiên tốc độ xử lý đúng thời hạn thay vì giao diện thân thiện, được dùng phổ biến trong hệ thống nhúng (組込みシステム)?",
              opts: [
                "リアルタイムOS (RTOS)",
                "グループウェア",
                "ERPパッケージ",
                "XBRL",
              ],
              ans: 0,
              exp: "リアルタイムOS (RTOS) chuyên cho xử lý thời gian thực trong thiết bị dân dụng và công nghiệp nhúng (P.446).",
            },
            {
              q: "Chính sách xã hội siêu thông minh của Nhật Bản kết hợp cao độ không gian mạng và không gian thực tiếp nối sau xã hội thông tin (4.0) gọi là gì?",
              opts: [
                "インダストリー4.0",
                "Society 5.0",
                "スマートグリッド",
                "バーチャルカンパニー",
              ],
              ans: 1,
              exp: "Society 5.0 nối tiếp 1.0 (săn bắt) → 2.0 (nông nghiệp) → 3.0 (công nghiệp) → 4.0 (thông tin) hướng tới xã hội siêu thông minh lấy con người làm trung tâm (P.444).",
            },
            {
              q: "Trong công nghệ xe kết nối (コネクテッドカー), giao tiếp trực tiếp giữa xe với xe khác để cảnh báo tránh va chạm gọi là gì?",
              opts: [
                "路車間通信 (Xe – Hạ tầng đường)",
                "車車間通信 (Xe – Xe)",
                "M2M",
                "BLEビーコン",
              ],
              ans: 1,
              exp: "車車間通信 (V2V) là giao tiếp trực tiếp giữa xe với xe; 路車間通信 (V2I) là giao tiếp giữa xe với hạ tầng đường bộ (P.447).",
            },
          ],
        },
      };

      const scoreState = {};
      const totalQuestions = Object.values(quizzes).reduce(
        (s, q) => s + q.questions.length,
        0,
      );
      document.getElementById("globalTotal").textContent = totalQuestions;

      function updateGlobalScore() {
        const correct = Object.values(scoreState).filter(Boolean).length;
        document.getElementById("globalScore").textContent = correct;
      }

      function renderQuiz(key) {
        const container = document.querySelector(`[data-quiz="${key}"]`);
        const data = quizzes[key];
        if (!container || !data) return;

        container.innerHTML = "";
        const header = document.createElement("div");
        header.className = "quiz-header";
        header.innerHTML = `
        <div>
          <span class="quiz-badge">BÀI TẬP TƯƠNG TÁC ${key}</span>
          <h3 style="margin:6px 0 0;font-size:17px;">${data.title}</h3>
        </div>
        <div style="font-weight:700;font-size:13.5px;" id="score-${key}">Điểm phần ${key}: 0 / ${data.questions.length}</div>
      `;
        container.appendChild(header);

        data.questions.forEach((item, idx) => {
          const qId = `${key}-${idx}`;
          const qBox = document.createElement("div");
          qBox.className = "quiz-q";
          qBox.innerHTML = `<div class="quiz-q-title">Câu ${idx + 1}: ${item.q}</div>`;

          const optsDiv = document.createElement("div");
          optsDiv.className = "quiz-opts";

          const expDiv = document.createElement("div");
          expDiv.className = "quiz-explain";

          item.opts.forEach((optText, oIdx) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "quiz-opt";
            btn.innerHTML = `<strong>${String.fromCharCode(65 + oIdx)}.</strong> <span>${optText}</span>`;
            btn.addEventListener("click", () => {
              const allBtns = optsDiv.querySelectorAll(".quiz-opt");
              allBtns.forEach((b) => (b.disabled = true));
              const isCorrect = oIdx === item.ans;
              btn.classList.add(isCorrect ? "correct" : "wrong");
              if (!isCorrect) {
                allBtns[item.ans].classList.add("correct");
              }
              scoreState[qId] = isCorrect;
              expDiv.className = `quiz-explain show ${isCorrect ? "ok" : "bad"}`;
              expDiv.innerHTML = `<strong>${isCorrect ? "Chính xác!" : "Chưa đúng."}</strong> ${item.exp}`;

              const sectionCorrect = data.questions.filter(
                (_, i) => scoreState[`${key}-${i}`],
              ).length;
              document.getElementById(`score-${key}`).textContent =
                `Điểm phần ${key}: ${sectionCorrect} / ${data.questions.length}`;
              updateGlobalScore();
            });
            optsDiv.appendChild(btn);
          });

          qBox.appendChild(optsDiv);
          qBox.appendChild(expDiv);
          container.appendChild(qBox);
        });

        const footer = document.createElement("div");
        footer.className = "quiz-footer";
        const resetBtn = document.createElement("button");
        resetBtn.type = "button";
        resetBtn.className = "btn";
        resetBtn.textContent = `Làm lại bài tập ${key}`;
        resetBtn.addEventListener("click", () => {
          data.questions.forEach((_, i) => delete scoreState[`${key}-${i}`]);
          updateGlobalScore();
          renderQuiz(key);
        });
        footer.appendChild(resetBtn);
        container.appendChild(footer);
      }

      ["8-1", "8-2", "8-3"].forEach(renderQuiz);
    
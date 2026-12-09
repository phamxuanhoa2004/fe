
      // 1. Language Switcher
      function setMode(mode, btn) {
        document.body.classList.remove("mode-jp", "mode-vi");
        if (mode === "jp") document.body.classList.add("mode-jp");
        if (mode === "vi") document.body.classList.add("mode-vi");
        document
          .querySelectorAll("#langToggle button")
          .forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
      }

      // 2. Lab: Radix Converter
      function calcRadix() {
        const raw = document.getElementById("radIn").value.trim().toUpperCase();
        const base = parseInt(document.getElementById("radBase").value, 10);
        const out = document.getElementById("radOut");
        const parts = raw.split(".");
        if (parts.length > 2 || !raw) {
          out.innerHTML =
            '<span style="color:#dc2626">Giá trị không hợp lệ / 無効な入力</span>';
          return;
        }
        const intVal = parseInt(parts[0] || "0", base);
        if (isNaN(intVal)) {
          out.innerHTML =
            '<span style="color:#dc2626">Ký tự không hợp lệ cho cơ số ' +
            base +
            "</span>";
          return;
        }
        let fracVal = 0;
        if (parts[1]) {
          for (let i = 0; i < parts[1].length; i++) {
            const d = parseInt(parts[1][i], base);
            if (isNaN(d)) {
              out.innerHTML =
                '<span style="color:#dc2626">Phần thập phân không hợp lệ</span>';
              return;
            }
            fracVal += d * Math.pow(base, -(i + 1));
          }
        }
        const dec = intVal + fracVal;
        const toBase = (n, b) => {
          const iv = Math.floor(n);
          let fv = n - iv;
          let res = iv.toString(b).toUpperCase();
          if (fv > 1e-12) {
            res += ".";
            for (let i = 0; i < 8 && fv > 1e-12; i++) {
              fv *= b;
              const digit = Math.floor(fv);
              res += digit.toString(b).toUpperCase();
              fv -= digit;
            }
          }
          return res;
        };
        out.innerHTML = `
    <div><b>2進数 (Nhị phân):</b> <code>(${toBase(dec, 2)})<sub>2</sub></code></div>
    <div><b>8進数 (Bát phân):</b> <code>(${toBase(dec, 8)})<sub>8</sub></code></div>
    <div><b>10進数 (Thập phân):</b> <code>(${Number(dec.toFixed(8))})<sub>10</sub></code></div>
    <div><b>16進数 (Thập lục phân):</b> <code>(${toBase(dec, 16)})<sub>16</sub></code></div>
  `;
      }
      calcRadix();

      // 3. Lab: 2's Complement & 8-bit Shift
      function to8Bit(n) {
        return ((n & 0xff) >>> 0).toString(2).padStart(8, "0");
      }
      function fromSigned8(b) {
        const v = parseInt(b, 2);
        return v >= 128 ? v - 256 : v;
      }
      function runShift() {
        let n = parseInt(document.getElementById("shNum").value, 10);
        if (isNaN(n) || n < -128 || n > 127) {
          document.getElementById("shOut").innerHTML =
            "Nhập số trong khoảng -128 ~ 127";
          return;
        }
        const type = document.getElementById("shType").value;
        const dir = document.getElementById("shDir").value;
        const k = Math.max(
          1,
          Math.min(
            7,
            parseInt(document.getElementById("shAmt").value, 10) || 1,
          ),
        );
        const orig = to8Bit(n);
        let res = "";
        if (type === "logic") {
          res =
            dir === "left"
              ? orig.slice(k) + "0".repeat(k)
              : "0".repeat(k) + orig.slice(0, 8 - k);
        } else {
          const sign = orig[0];
          if (dir === "left") {
            res = sign + orig.slice(1 + k) + "0".repeat(k);
          } else {
            res = sign.repeat(k + 1) + orig.slice(1, 8 - k);
          }
        }
        const renderBits = (s) =>
          `<div class="bit-row">${s
            .split("")
            .map((c, i) => `<span class="${i === 0 ? "sign" : ""}">${c}</span>`)
            .join("")}</div>`;
        document.getElementById("shOut").innerHTML = `
    <div>Trước dịch (初期値 = ${n}): ${renderBits(orig)}</div>
    <div>Sau dịch (結果): ${renderBits(res)} → Hệ 10 không dấu: <b>${parseInt(res, 2)}</b> | Có dấu (bù 2): <b>${fromSigned8(res)}</b></div>
  `;
      }
      runShift();

      // 4. Lab: Logic Gates & Adder
      function runLogic() {
        const x = document.getElementById("lgX").checked ? 1 : 0;
        const y = document.getElementById("lgY").checked ? 1 : 0;
        const z = document.getElementById("lgZ").checked ? 1 : 0;
        document.getElementById("lgXv").textContent = x;
        document.getElementById("lgYv").textContent = y;
        document.getElementById("lgZv").textContent = z;
        const haC = x & y,
          haS = x ^ y;
        const faSum = x + y + z;
        const faC = faSum >= 2 ? 1 : 0,
          faS = faSum % 2;
        document.getElementById("lgOut").innerHTML = `
    <b>Cổng cơ bản (X, Y):</b> AND=<code>${x & y}</code> | OR=<code>${x | y}</code> | NOT(X)=<code>${x ^ 1}</code> | XOR=<code>${x ^ y}</code> | NAND=<code>${(x & y) ^ 1}</code> | NOR=<code>${(x | y) ^ 1}</code><br>
    <b>半加算器 (Half Adder X+Y):</b> Carry C=<code>${haC}</code>, Sum S=<code>${haS}</code><br>
    <b>全加算器 (Full Adder X+Y+Z):</b> Carry C=<code>${faC}</code>, Sum S=<code>${faS}</code>
  `;
      }
      runLogic();

      // 5. Lab: M/M/1 Queueing
      function runMM1() {
        const arr = parseFloat(document.getElementById("qArr").value) || 0;
        const ts = parseFloat(document.getElementById("qTs").value) || 0;
        const lam = arr / 3600;
        const rho = lam * ts;
        const out = document.getElementById("qOut");
        if (rho >= 1) {
          out.innerHTML = `<span style="color:#dc2626">ρ = ${rho.toFixed(3)} ≥ 1 → Hàng đợi tắc nghẽn vô hạn (hệ thống quá tải)!</span>`;
          return;
        }
        const tw = (rho * ts) / (1 - rho);
        const t = tw + ts;
        out.innerHTML = `
    <b>平均到着率 λ:</b> ${lam.toFixed(4)} người/giây (TA = ${(1 / lam).toFixed(1)}s)<br>
    <b>平均利用率 ρ:</b> <b>${rho.toFixed(3)}</b> (${(rho * 100).toFixed(1)}%)<br>
    <b>平均待ち時間 TW:</b> <b>${tw.toFixed(1)} giây</b> | <b>平均応答時間 T:</b> <b>${t.toFixed(1)} giây</b>
  `;
      }
      runMM1();

      // 6. Lab: Automaton (p.48)
      let autState = "S1",
        autHist = ["S1"];
      const autTrans = {
        S1: { E1: "S1", E2: "S3", E3: "S1", E4: "S1" },
        S2: { E1: "S3", E2: "S2", E3: "S2", E4: "S1" },
        S3: { E1: "S3", E2: "S2", E3: "S4", E4: "S3" },
        S4: { E1: "S4", E2: "S4", E3: "S1", E4: "S2" },
      };
      function stepAut(ev) {
        const next = autTrans[autState][ev];
        const note = next === autState ? "(何もしない)" : `→ ${next}`;
        autState = next;
        autHist.push(`${ev}:${next}${next === "S2" ? "◎" : ""}`);
        document.getElementById("autSt").textContent =
          autState + (autState === "S2" ? " ◎(最終状態)" : "");
        document.getElementById("autLog").innerHTML =
          `<b>${note}</b> | Chuỗi bước: ${autHist.join(" ➔ ")}`;
      }
      function resetAut() {
        autState = "S1";
        autHist = ["S1"];
        document.getElementById("autSt").textContent = "S1";
        document.getElementById("autLog").textContent =
          "Lịch sử chuyển trạng thái: S1 (初期状態)";
      }

      // 7. Lab: Stack, Queue & Tree Traversal
      let stData = [1, 2, 3, 4],
        quData = [1, 2, 3, 4];
      function sqOp(op) {
        const v = document.getElementById("sqVal").value || "X";
        let msg = "";
        if (op === "push") {
          stData.push(v);
          msg = `PUSH(${v})`;
        }
        if (op === "pop") {
          msg = `POP → ${stData.length ? stData.pop() : "Rỗng"}`;
        }
        if (op === "enq") {
          quData.push(v);
          msg = `ENQUEUE(${v})`;
        }
        if (op === "deq") {
          msg = `DEQUEUE → ${quData.length ? quData.shift() : "Rỗng"}`;
        }
        document.getElementById("sqOut").innerHTML =
          `<b>Thao tác:</b> ${msg}<br>Stack (LIFO): [${stData.join(", ")}] &nbsp;|&nbsp; Queue (FIFO): [${quData.join(", ")}]`;
      }
      function travTree(type) {
        const map = {
          bfs: "幅優先探索 (BFS - từng tầng): 30 → 20 → 40 → 10 → 25 → 35",
          pre: "先行順 (Pre-order: Gốc-Trái-Phải): 30 → 20 → 10 → 25 → 40 → 35",
          in: "中間順 (In-order: Trái-Gốc-Phải, ra dãy tăng dần!): 10 → 20 → 25 → 30 → 35 → 40",
          post: "後行順 (Post-order: Trái-Phải-Gốc): 10 → 25 → 20 → 35 → 40 → 30",
        };
        document.getElementById("treeOut").innerHTML = `<b>${map[type]}</b>`;
      }

      // 8. Lab: Sorting & Binary Search Stepper
      function runSortViz() {
        let a = document
          .getElementById("sortArr")
          .value.split(",")
          .map((x) => parseInt(x.trim(), 10))
          .filter((x) => !isNaN(x));
        if (!a.length) return;
        const alg = document.getElementById("sortAlg").value;
        let logs = [];
        if (alg === "bubble") {
          for (let i = 0; i < a.length - 1; i++) {
            for (let j = a.length - 1; j > i; j--) {
              if (a[j] < a[j - 1]) {
                [a[j], a[j - 1]] = [a[j - 1], a[j]];
              }
            }
            logs.push(`Vòng ${i + 1}: [${a.join(", ")}]`);
          }
        } else if (alg === "select") {
          for (let i = 0; i < a.length - 1; i++) {
            let m = i;
            for (let j = i + 1; j < a.length; j++) if (a[j] < a[m]) m = j;
            [a[i], a[m]] = [a[m], a[i]];
            logs.push(
              `Vòng ${i + 1} (đưa min vào vị trí ${i}): [${a.join(", ")}]`,
            );
          }
        } else if (alg === "insert") {
          for (let i = 1; i < a.length; i++) {
            let key = a[i],
              j = i - 1;
            while (j >= 0 && a[j] > key) {
              a[j + 1] = a[j];
              j--;
            }
            a[j + 1] = key;
            logs.push(`Chèn ${key}: [${a.join(", ")}]`);
          }
        } else {
          a.sort((x, y) => x - y);
          logs.push(`Mảng đã sắp xếp: [${a.join(", ")}]`);
          let l = 0,
            r = a.length - 1,
            target = 30,
            step = 1;
          while (l <= r) {
            let mid = Math.floor((l + r) / 2);
            logs.push(
              `Bước ${step++}: xét giữa idx=${mid} (giá trị ${a[mid]}) trong [${l}..${r}]`,
            );
            if (a[mid] === target) {
              logs.push(`✅ Tìm thấy ${target} tại chỉ số ${mid}!`);
              break;
            }
            if (a[mid] < target) l = mid + 1;
            else r = mid - 1;
          }
        }
        document.getElementById("sortOut").innerHTML = logs
          .map((l) => `<div>${l}</div>`)
          .join("");
      }
      runSortViz();

      // 9. Lab: HTML Preview
      function renderHtmlLab() {
        document.getElementById("htmlPrev").innerHTML =
          document.getElementById("htmlCode").value;
      }
      renderHtmlLab();

      // 10. Interactive Quizzes (10 Sections)
      const QUIZZES = {
        q111: {
          title: "📝 Bài tập 1-1-1: 離散数学 | Toán rời rạc",
          qs: [
            {
              jp: "(1010.01)<sub>2</sub> を10進数に変換したものはどれか。",
              vi: "Chuyển số nhị phân (1010.01)<sub>2</sub> sang hệ thập phân được kết quả nào?",
              opts: ["10.25", "10.5", "12.25", "8.75"],
              ans: 0,
              exp: "2<sup>3</sup> + 2<sup>1</sup> + 2<sup>-2</sup> = 8 + 2 + 0.25 = 10.25 (p.22).",
            },
            {
              jp: "8ビットの「2の補数」で表現できる数値の範囲はどれか。",
              vi: 'Phạm vi số biểu diễn được bằng "Số bù 2" 8 bit là bao nhiêu?',
              opts: ["-127 〜 127", "-128 〜 127", "-128 〜 128", "0 〜 255"],
              ans: 1,
              exp: "Số bù 2 với n bit biểu diễn từ -2<sup>n-1</sup> đến 2<sup>n-1</sup>-1 → -128 đến 127 (p.27).",
            },
            {
              jp: "絶対値の非常に大きい数値と非常に小さい数値を加算したとき、小さい数値が無視される誤差はどれか。",
              vi: "Khi cộng một số rất lớn với một số rất nhỏ khiến số nhỏ bị bỏ qua gọi là sai số gì?",
              opts: [
                "丸め誤差 (Làm tròn)",
                "桁落ち (Triệt tiêu)",
                "情報落ち (Mất thông tin)",
                "オーバーフロー (Tràn số)",
              ],
              ans: 2,
              exp: "情報落ち (Loss of Significance) xảy ra khi chênh lệch độ lớn quá lớn nên phần định trị không đủ chỗ chứa số nhỏ (p.29).",
            },
            {
              jp: "負の数を扱う「算術右シフト」で、空いた左側のビットに格納される値はどれか。",
              vi: "Trong phép dịch phải số học (算術右シフト), các bit trống bên trái được điền giá trị nào?",
              opts: [
                "常に0 (Luôn là 0)",
                "常に1 (Luôn là 1)",
                "符号ビットと同じ値 (Giống bit dấu)",
                "元の最下位ビット",
              ],
              ans: 2,
              exp: "Dịch phải số học giữ dấu bằng cách điền bản sao của bit dấu (MSB) vào các bit trống bên trái (p.29–30).",
            },
            {
              jp: "半加算器を構成する論理回路の組合せとして適切なものはどれか。",
              vi: "Bộ cộng bán phần (Half Adder) gồm những cổng logic nào?",
              opts: ["AND と OR", "AND と XOR", "OR と NOT", "NAND と NOR"],
              ans: 1,
              exp: "Carry C = X·Y (AND), Sum S = X⊕Y (XOR) (p.32).",
            },
          ],
        },
        q112: {
          title: "📝 Bài tập 1-1-2: 応用数学 | Toán ứng dụng",
          qs: [
            {
              jp: "1〜6の数字から異なる4個を取り出して並べる順列 <sub>6</sub>P<sub>4</sub> は何通りか。",
              vi: "Số chỉnh hợp <sub>6</sub>P<sub>4</sub> (chọn 4 số khác nhau từ 1~6 xếp thành hàng) là bao nhiêu?",
              opts: ["15通り", "120通り", "360通り", "720通り"],
              ans: 2,
              exp: "<sub>6</sub>P<sub>4</sub> = 6 × 5 × 4 × 3 = 360 (p.34).",
            },
            {
              jp: "正規分布において、平均値±標準偏差(1σ)の範囲に含まれるデータの割合は約何%か。",
              vi: "Trong phân phối chuẩn, tỷ lệ dữ liệu nằm trong khoảng trung bình ± 1 độ lệch chuẩn là khoảng bao nhiêu?",
              opts: ["約50%", "約68%", "約95%", "約99%"],
              ans: 1,
              exp: "Quy tắc phân phối chuẩn: ±1σ ≈ 68%, ±2σ ≈ 95%, ±3σ ≈ 99% (p.35).",
            },
            {
              jp: "1時間あたり平均72人到着、平均サービス時間TS=45秒のM/M/1窓口の平均待ち時間TWは？",
              vi: "Với 72 người/giờ, TS = 45 giây trong mô hình M/M/1, thời gian chờ trung bình TW là bao nhiêu?",
              opts: ["45秒", "225秒", "405秒", "450秒"],
              ans: 2,
              exp: "λ = 72/3600 = 0.02; ρ = 0.02×45 = 0.9; TW = (0.9×45)/(1-0.9) = 405 giây (p.43–44).",
            },
            {
              jp: "グラフ理論における一般的なグラフの性質として正しいものはどれか。",
              vi: "Tính chất nào đúng với đồ thị thông thường trong lý thuyết đồ thị?",
              opts: [
                "次数の合計は常に奇数",
                "奇数次数の頂点は偶数個ある",
                "入次数と出次数は常に異なる",
                "辺の数は頂点数より少ない",
              ],
              ans: 1,
              exp: "Tổng bậc luôn là số chẵn, nên số đỉnh bậc lẻ luôn là số chẵn (p.42).",
            },
          ],
        },
        q113: {
          title: "📝 Bài tập 1-1-3: 情報に関する理論 | Lý thuyết thông tin",
          qs: [
            {
              jp: "当選確率が 1/128 の事象が伝える情報量は何ビットか。",
              vi: "Lượng thông tin của sự kiện có xác suất 1/128 là bao nhiêu bit?",
              opts: ["4ビット", "7ビット", "8ビット", "128ビット"],
              ans: 1,
              exp: "L = log<sub>2</sub>(1/(1/128)) = log<sub>2</sub>(2<sup>7</sup>) = 7 bit (p.45).",
            },
            {
              jp: "アナログ信号をデジタル信号に変換(A/D変換)する正しい手順の順番はどれか。",
              vi: "Thứ tự đúng của quá trình chuyển đổi A/D là gì?",
              opts: [
                "量子化 → 標本化 → 符号化",
                "符号化 → 標本化 → 量子化",
                "標本化 → 量子化 → 符号化",
                "標本化 → 符号化 → 量子化",
              ],
              ans: 2,
              exp: "A/D gồm 3 bước chính: Lấy mẫu (標本化) → Lượng tử hóa (量子化) → Mã hóa (符号化) (p.46).",
            },
            {
              jp: "中置記法 <code>A×(B+C)</code> を逆ポーランド表記法(後置表記法)で表したものはどれか。",
              vi: "Biểu diễn biểu thức A×(B+C) theo ký pháp Ba Lan ngược (RPN)?",
              opts: ["AB+C×", "ABC+×", "×A+BC", "ABC×+"],
              ans: 1,
              exp: "B+C → BC+, sau đó nhân với A → ABC+× (p.48).",
            },
            {
              jp: "試行錯誤を通じて報酬が得られる行動を学習する機械学習の手法はどれか。",
              vi: "Phương pháp học máy học thông qua thử-sai để tối đa hóa phần thưởng là gì?",
              opts: [
                "教師あり学習 (Có giám sát)",
                "教師なし学習 (Không giám sát)",
                "強化学習 (Học tăng cường)",
                "エキスパートシステム",
              ],
              ans: 2,
              exp: "Học tăng cường (Reinforcement Learning) học qua thử-sai và điểm thưởng (p.49).",
            },
          ],
        },
        q114: {
          title: "📝 Bài tập 1-1-4: 通信に関する理論 | Lý thuyết truyền thông",
          qs: [
            {
              jp: "1本の伝送路を一定時間ごとに切り替えて複数の通信を同時に行う多重化方式はどれか。",
              vi: "Phương thức ghép kênh chia thời gian trên một đường truyền số gọi là gì?",
              opts: [
                "FDM (周波数分割多重)",
                "TDM (時分割多重)",
                "半二重通信",
                "調歩同期",
              ],
              ans: 1,
              exp: "TDM (Time Division Multiplexing) chia khe thời gian cho các kênh truyền (p.51).",
            },
            {
              jp: "2ビットの誤りを検出し、1ビットの誤りを訂正できる誤り制御方式はどれか。",
              vi: "Phương pháp kiểm soát lỗi nào phát hiện được 2 bit lỗi và tự sửa được 1 bit lỗi?",
              opts: [
                "パリティチェック方式",
                "CRC方式",
                "ハミング符号方式",
                "チェックサム",
              ],
              ans: 2,
              exp: "Mã Hamming (một dạng ECC) phát hiện 2 bit và sửa được 1 bit sai (p.52).",
            },
            {
              jp: "フラグ符号「01111110」を付加し、データ長の制約なく高速伝送できる同期方式は？",
              vi: "Phương thức đồng bộ dùng cờ 01111110 để truyền khung tốc độ cao không giới hạn độ dài?",
              opts: [
                "調歩同期",
                "キャラクター同期 (SYN)",
                "フラグ同期 (フレーム同期)",
                "パラレル伝送",
              ],
              ans: 2,
              exp: "Flag Synchronization dùng cờ 01111110 đánh dấu đầu/cuối khung dữ liệu (p.52).",
            },
          ],
        },
        q115: {
          title: "📝 Bài tập 1-1-5: 制御に関する理論 | Lý thuyết điều khiển",
          qs: [
            {
              jp: "現在の状態を常時検知して目標値と比較しながら制御する方式はどれか。",
              vi: "Phương thức điều khiển liên tục đo đầu ra để so sánh với mục tiêu và điều chỉnh gọi là gì?",
              opts: [
                "フィードフォワード制御",
                "フィードバック制御 (閉ループ)",
                "シーケンス制御",
                "オープンループ制御",
              ],
              ans: 1,
              exp: "Feedback Control (điều khiển vòng kín) đo phản hồi từ cảm biến để hiệu chỉnh (p.53).",
            },
            {
              jp: "回転が生じたときの大きさ・角速度を計測し、手ぶれ防止などに使われるセンサーは？",
              vi: "Cảm biến đo vận tốc góc khi xoay, dùng chống rung máy ảnh và cân bằng là loại nào?",
              opts: [
                "加速度センサー",
                "ジャイロセンサー (角速度)",
                "磁気センサー",
                "ひずみゲージ",
              ],
              ans: 1,
              exp: "Cảm biến con quay hồi chuyển (Gyro) đo góc xoay/vận tốc góc (p.54).",
            },
            {
              jp: "電源のオンオフを切り替えるパルス幅変調によりモーター回転速度等を制御する方式は？",
              vi: "Phương pháp điều chế độ rộng xung đóng/ngắt nguồn để điều khiển tốc độ động cơ là gì?",
              opts: ["A/D変換", "PWM制御", "フィルタリング", "ホール効果"],
              ans: 1,
              exp: "PWM (Pulse Width Modulation) điều chỉnh độ rộng xung vuông để kiểm soát công suất/tốc độ (p.53).",
            },
          ],
        },
        q121: {
          title:
            "📝 Bài tập 1-2-1: データとデータ構造 | Dữ liệu & Cấu trúc dữ liệu",
          qs: [
            {
              jp: "最後に挿入したデータを最初に取り出す(LIFO)データ構造はどれか。",
              vi: "Cấu trúc dữ liệu hoạt động theo nguyên tắc LIFO (vào sau ra trước) là gì?",
              opts: [
                "キュー (Queue)",
                "スタック (Stack)",
                "環状リスト",
                "ヒープ",
              ],
              ans: 1,
              exp: "Stack dùng PUSH/POP theo nguyên tắc LIFO (p.57).",
            },
            {
              jp: "2分探索木において、すべての節で成立する大小関係はどれか。",
              vi: "Trong cây tìm kiếm nhị phân (BST), quan hệ thứ tự nào đúng tại mọi nút?",
              opts: [
                "親 ≧ 子",
                "左部分木 &lt; 親 &lt; 右部分木",
                "親 &lt; 左部分木 &lt; 右部分木",
                "左右の高さの差が0",
              ],
              ans: 1,
              exp: "BST luôn thỏa mãn: Mọi nút nhánh trái < Nút cha < Mọi nút nhánh phải (p.59).",
            },
            {
              jp: "演算式を表す木構造を「後行順探索(Post-order)」で読み出すと得られる記法はどれか。",
              vi: "Duyệt cây biểu thức theo thứ tự Hậu tự (Post-order) sẽ cho ra biểu thức dạng nào?",
              opts: ["中置記法", "前置記法", "逆ポーランド表記法", "2分探索木"],
              ans: 2,
              exp: "Trái → Phải → Gốc (Post-order) cho kết quả là Ký pháp Ba Lan ngược (p.58).",
            },
            {
              jp: "すべての節で左部分木と右部分木のレベルの差が1以下のバランス木はどれか。",
              vi: "Cây cân bằng nhị phân mà hiệu chiều cao nhánh trái và phải ≤ 1 là cây nào?",
              opts: ["完全2分木", "AVL木", "B木", "ヒープ"],
              ans: 1,
              exp: "AVL木 (cây AVL) đảm bảo độ lệch chiều cao hai nhánh con ≤ 1 (p.61).",
            },
          ],
        },
        q122: {
          title: "📝 Bài tập 1-2-2: アルゴリズム | Thuật toán",
          qs: [
            {
              jp: "「2分探索法」を利用するための必須前提条件はどれか。",
              vi: "Điều kiện bắt buộc để áp dụng thuật toán tìm kiếm nhị phân là gì?",
              opts: [
                "データ数が偶数であること",
                "データが昇順または降順に整列されていること",
                "データに重複がないこと",
                "ハッシュ関数が定義されていること",
              ],
              ans: 1,
              exp: "Tìm kiếm nhị phân chỉ dùng được khi dữ liệu đã được sắp xếp theo thứ tự tăng hoặc giảm dần (p.66).",
            },
            {
              jp: "ハッシュ表探索法において、異なるデータでハッシュ値が同じになり衝突することを何というか。",
              vi: "Trong bảng băm, hiện tượng 2 dữ liệu khác nhau có cùng giá trị băm gọi là gì?",
              opts: [
                "オーバーフロー",
                "シノニム (Synonym)",
                "再帰 (Recursion)",
                "コントロールブレーク",
              ],
              ans: 1,
              exp: "Gọi là Synonym (đồng nghĩa / đụng độ băm) (p.67).",
            },
            {
              jp: "次の整列アルゴリズムのうち、平均時間計算量が O(n log n) に分類されるものはどれか。",
              vi: "Thuật toán sắp xếp nào sau đây có độ phức tạp thời gian trung bình là O(n log n)?",
              opts: [
                "バブルソート",
                "選択ソート",
                "挿入ソート",
                "クイックソート",
              ],
              ans: 3,
              exp: "Bubble, Selection, Insertion là O(n<sup>2</sup>); Merge, Quick, Heap Sort là O(n log n) (p.77).",
            },
            {
              jp: "文字列探索のボイヤ・ムーア(BM)法では、照合する文字列のどこから比較を始めるか。",
              vi: "Trong thuật toán khớp chuỗi Boyer-Moore (BM), việc so sánh bắt đầu từ vị trí nào của mẫu?",
              opts: [
                "先頭文字から",
                "中央の文字から",
                "最後尾の文字から",
                "ランダムな位置から",
              ],
              ans: 2,
              exp: "BM法 bắt đầu đối chiếu từ ký tự cuối cùng của chuỗi mẫu ngược về đầu (p.75).",
            },
          ],
        },
        q123: {
          title: "📝 Bài tập 1-2-3: プログラミング | Lập trình",
          qs: [
            {
              jp: "プログラムの仕様上、決まった意味を持ち変数名などに使えない単語を何というか。",
              vi: "Các từ mang ý nghĩa cố định của ngôn ngữ lập trình và không được dùng đặt tên biến gọi là gì?",
              opts: [
                "ネスト",
                "インデンテーション",
                "予約語 (Từ khóa dành riêng)",
                "サブルーチン",
              ],
              ans: 2,
              exp: "予約語 (Reserved words) là từ khóa như If, Else, Dim... không thể dùng làm tên biến (p.79).",
            },
            {
              jp: "「属性」と「メソッド」をまとめたオブジェクトのひな型を何というか。",
              vi: "Khuôn mẫu (bản thiết kế) gộp chung thuộc tính và phương thức của đối tượng gọi là gì?",
              opts: [
                "モジュール",
                "クラス (Class)",
                "メインルーチン",
                "メッセージ",
              ],
              ans: 1,
              exp: "クラス (Class) là khuôn mẫu của các đối tượng (Object) trong OOP (p.80).",
            },
            {
              jp: "クライアントからの要求時にWebサーバ側で実行し、結果をブラウザに表示する動的プログラムの例は？",
              vi: "Ví dụ nào là chương trình web động chạy ở phía Web Server?",
              opts: ["HTML", "CSS", "PHP / Javaサーブレット", "XMLファイル"],
              ans: 2,
              exp: "PHP, Perl, Java Servlet chạy phía máy chủ để sinh trang động (p.80).",
            },
          ],
        },
        q124: {
          title: "📝 Bài tập 1-2-4: プログラム言語 | Ngôn ngữ lập trình",
          qs: [
            {
              jp: "Java言語が備える、不要になったメモリ領域を自動的に解放する機能はどれか。",
              vi: "Tính năng tự động giải phóng vùng nhớ không còn sử dụng của Java gọi là gì?",
              opts: [
                "JavaVM",
                "ガーベージコレクション (Garbage Collection)",
                "コンパイル",
                "インタプリタ",
              ],
              ans: 1,
              exp: "Garbage Collection tự thu hồi bộ nhớ rác không còn tham chiếu (p.81).",
            },
            {
              jp: "「非手続型言語」に分類されるプログラム言語の組合せとして適切なものはどれか。",
              vi: "Ngôn ngữ nào thuộc nhóm ngôn ngữ phi thủ tục (非手続型言語)?",
              opts: [
                "C言語、COBOL",
                "Fortran、BASIC",
                "Java、C++ (オブジェクト指向)",
                "Pascal、アセンブラ",
              ],
              ans: 2,
              exp: "C, COBOL, Fortran, BASIC, Pascal là ngôn ngữ thủ tục; Java, C++ (OOP) thuộc nhóm phi thủ tục (p.82).",
            },
            {
              jp: "近年、AI(人工知能)のプログラミング言語として特に注目されているスクリプト言語はどれか。",
              vi: "Ngôn ngữ kịch bản nào gần đây đặc biệt được chú ý cho lập trình AI?",
              opts: ["COBOL", "Python", "ECMAScript", "アセンブラ言語"],
              ans: 1,
              exp: "Python vừa xử lý văn bản, phát triển ứng dụng, vừa là ngôn ngữ hàng đầu cho AI (p.81).",
            },
          ],
        },
        q125: {
          title: "📝 Bài tập 1-2-5: マークアップ言語 | Ngôn ngữ đánh dấu",
          qs: [
            {
              jp: "HTMLやXMLのもとになり、データ交換を容易にするために開発されたマークアップ言語はどれか。",
              vi: "Ngôn ngữ đánh dấu gốc làm nền tảng phát triển nên cả HTML và XML là ngôn ngữ nào?",
              opts: ["SGML", "CSS", "YAML", "SVG"],
              ans: 0,
              exp: "Cả HTML và XML đều được phát triển dựa trên SGML (p.83–84).",
            },
            {
              jp: "XMLファイルをメモリ上にツリー展開せず、先頭から順に読み込みメモリ消費を抑えるAPIはどれか。",
              vi: "API đọc XML tuần tự từ đầu để tiết kiệm bộ nhớ (không sửa được file) là gì?",
              opts: ["DOM", "SAX", "SOAP", "XSL"],
              ans: 1,
              exp: "SAX (Simple API for XML) đọc luồng tuần tự, nhẹ RAM nhưng không cập nhật được file; DOM tạo cây trên RAM và sửa được (p.86).",
            },
            {
              jp: "XMLをベースとしており、拡大・縮小しても画質が劣化しないベクタ画像を記述する言語はどれか。",
              vi: "Ngôn ngữ mô tả ảnh vector dựa trên XML, phóng to thu nhỏ không giảm chất lượng là gì?",
              opts: ["RSS", "YAML", "SVG", "DTD"],
              ans: 2,
              exp: "SVG (Scalable Vector Graphics) dùng XML mô tả đồ họa vector (p.86).",
            },
            {
              jp: "インデントや記号を用いて構造化データを表現し、「マークアップ言語ではない」という意味を持つ形式は？",
              vi: 'Định dạng dữ liệu cấu trúc dùng thụt lề và có tên viết tắt nghĩa là "không phải ngôn ngữ đánh dấu"?',
              opts: ["XHTML", "YAML", "SOAP", "XSL"],
              ans: 1,
              exp: "YAML = YAML Ain't Markup Language (p.84).",
            },
          ],
        },
      };

      const userScores = {};
      function renderQuizzes() {
        Object.keys(QUIZZES).forEach((qid) => {
          const el = document.querySelector(`[data-quiz="${qid}"]`);
          if (!el) return;
          const qobj = QUIZZES[qid];
          let html = `<div class="quiz-head"><div><span class="quiz-badge">KIỂM TRA KIẾN THỨC</span> <strong style="margin-left:8px">${qobj.title}</strong></div><div class="quiz-score-box" id="sc-${qid}">Điểm: 0/${qobj.qs.length}</div></div>`;
          qobj.qs.forEach((item, idx) => {
            html += `<div class="q-item" id="${qid}-${idx}">
        <div class="jp"><b>問${idx + 1}.</b> ${item.jp}</div>
        <div class="vi"><b>Câu ${idx + 1}.</b> ${item.vi}</div>
        <div class="q-opts">${item.opts.map((o, oi) => `<button class="q-opt" onclick="ansQ('${qid}',${idx},${oi},this)">${String.fromCharCode(65 + oi)}. ${o}</button>`).join("")}</div>
        <div class="q-exp" id="exp-${qid}-${idx}">💡 <b>解説 / Giải thích:</b> ${item.exp}</div>
      </div>`;
          });
          el.innerHTML = html;
        });
      }

      function ansQ(qid, qidx, oidx, btn) {
        const box = document.getElementById(`${qid}-${qidx}`);
        if (box.dataset.done) return;
        box.dataset.done = "1";
        const item = QUIZZES[qid].qs[qidx];
        const btns = box.querySelectorAll(".q-opt");
        if (oidx === item.ans) {
          btn.classList.add("correct");
          userScores[qid] = (userScores[qid] || 0) + 1;
        } else {
          btn.classList.add("wrong");
          btns[item.ans].classList.add("correct");
        }
        document.getElementById(`exp-${qid}-${qidx}`).classList.add("show");
        const totalQ = QUIZZES[qid].qs.length;
        const cur = userScores[qid] || 0;
        document.getElementById(`sc-${qid}`).textContent =
          `Điểm: ${cur}/${totalQ}`;
        const completedSections = Object.keys(QUIZZES).filter((k) => {
          const card = document.querySelector(`[data-quiz="${k}"]`);
          return (
            card &&
            card.querySelectorAll('.q-item[data-done="1"]').length ===
              QUIZZES[k].qs.length
          );
        }).length;
        document.getElementById("totalProgress").textContent =
          `Hoàn thành: ${completedSections}/10 mục`;
      }
      renderQuizzes();
    
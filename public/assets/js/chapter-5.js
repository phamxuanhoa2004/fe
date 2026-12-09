
      // ========== DISPLAY CONTROLS (Furigana & Bilingual Mode) ==========
      let showFuri = true;
      function toggleFurigana() {
        showFuri = !showFuri;
        document.body.classList.toggle("hide-furigana", !showFuri);
        const btn = document.getElementById("btn-furi");
        btn.textContent = showFuri ? "あ Furigana: BẬT" : "あ Furigana: TẮT";
        btn.classList.toggle("active", showFuri);
      }

      function setMode(mode) {
        document.body.classList.remove("mode-jp", "mode-vi");
        ["mode-bi", "mode-jp", "mode-vi"].forEach((id) =>
          document.getElementById(id).classList.remove("active"),
        );
        if (mode === "jp") {
          document.body.classList.add("mode-jp");
          document.getElementById("mode-jp").classList.add("active");
        } else if (mode === "vi") {
          document.body.classList.add("mode-vi");
          document.getElementById("mode-vi").classList.add("active");
        } else {
          document.getElementById("mode-bi").classList.add("active");
        }
      }

      // ========== INTERACTIVE PERT SIMULATOR ==========
      function calcPert() {
        const v = (id) =>
          Math.max(
            1,
            parseInt(document.getElementById("in-" + id).value || 1, 10),
          );
        const A = v("A"),
          B = v("B"),
          C = v("C"),
          D = v("D"),
          E = v("E"),
          F = v("F"),
          G = v("G");
        ["A", "B", "C", "D", "E", "F", "G"].forEach((k) => {
          const el = document.getElementById("lbl-" + k);
          if (el) el.textContent = eval(k) + "日間";
        });
        const p1 = A + D + G;
        const p2 = B + E + G;
        const p3 = A + C + F + G;
        const maxD = Math.max(p1, p2, p3);
        const cps = [];
        if (p1 === maxD) cps.push("A→D→G");
        if (p2 === maxD) cps.push("B→E→G");
        if (p3 === maxD) cps.push("A→C→F→G");
        document.getElementById("pert-result").innerHTML =
          `Đường 1 (A→D→G): ${p1} ngày | Đường 2 (B→E→G): ${p2} ngày | Đường 3 (A→C→F→G): ${p3} ngày → <span style="color:#dc2626;">Đường găng: ${cps.join(" & ")} (${maxD} ngày)</span>`;
      }

      // ========== INTERACTIVE QUIZZES ==========
      const QUIZ_DATA = {
        q1: [
          {
            q_jp: "PMBOKの5つのプロセス<ruby>群<rt>ぐん</rt></ruby>のうち、<ruby>計<rt>けい</rt>画<rt>かく</rt></ruby>と<ruby>実<rt>じっ</rt>行<rt>こう</rt></ruby>の<ruby>差<rt>さ</rt>異<rt>い</rt></ruby>を<ruby>検<rt>けん</rt>出<rt>しゅつ</rt></ruby>し、<ruby>是<rt>ぜ</rt>正<rt>せい</rt></ruby><ruby>措<rt>そ</rt>置<rt>ち</rt></ruby>を<ruby>講<rt>こう</rt></ruby>じるのはどれか。",
            q_vi: "Trong 5 nhóm quy trình PMBOK, nhóm nào phát hiện sai lệch giữa kế hoạch và thực thi để đưa ra biện pháp khắc phục?",
            opts: [
              "<ruby>立<rt>た</rt></ruby>ち<ruby>上<rt>あ</rt></ruby>げプロセス<ruby>群<rt>ぐん</rt></ruby> (Khởi tạo)",
              "<ruby>実<rt>じっ</rt>行<rt>こう</rt></ruby>プロセス<ruby>群<rt>ぐん</rt></ruby> (Thực thi)",
              "<ruby>監<rt>かん</rt>視<rt>し</rt></ruby>・コントロールプロセス<ruby>群<rt>ぐん</rt></ruby> (Giám sát & Kiểm soát)",
              "<ruby>終<rt>しゅう</rt>結<rt>けつ</rt></ruby>プロセス<ruby>群<rt>ぐん</rt></ruby> (Kết thúc)",
            ],
            ans: 2,
            exp: "Trang 356: 監視・コントロールプロセス群 theo dõi liên tục sai lệch giữa kế hoạch và thực thi để thực hiện biện pháp khắc phục.",
          },
          {
            q_jp: "プロジェクトマネージャの<ruby>権<rt>けん</rt>限<rt>げん</rt></ruby>を<ruby>超<rt>こ</rt></ruby>える<ruby>問<rt>もん</rt>題<rt>だい</rt></ruby>を<ruby>解<rt>かい</rt>決<rt>けつ</rt></ruby>し、<ruby>経<rt>けい</rt>営<rt>えい</rt>的<rt>てき</rt></ruby>な<ruby>決<rt>けっ</rt>定<rt>てい</rt></ruby>ができる<ruby>人<rt>ひと</rt></ruby>はだれか。",
            q_vi: "Ai là người có thẩm quyền ra quyết định quản trị và giải quyết các vấn đề vượt quá quyền hạn của PM?",
            opts: [
              "PMO (Project Management Office)",
              "プロジェクトスポンサー (Nhà tài trợ dự án)",
              "プロジェクトメンバ (Thành viên dự án)",
              "サプライヤ (Nhà cung cấp)",
            ],
            ans: 1,
            exp: "Trang 357: プロジェクトスポンサー (Project Sponsor) là người phê duyệt dự án, ra quyết định quản trị và giải quyết vấn đề vượt quyền hạn PM.",
          },
          {
            q_jp: "トレンドチャートで、<ruby>実<rt>じっ</rt>績<rt>せき</rt></ruby>（■）が<ruby>予<rt>よ</rt>定<rt>てい</rt></ruby>（▲）より<ruby>右<rt>みぎ</rt></ruby><ruby>下<rt>した</rt></ruby>にある<ruby>場<rt>ば</rt>合<rt>あい</rt></ruby>、<ruby>工<rt>こう</rt>期<rt>き</rt></ruby>と<ruby>費<rt>ひ</rt>用<rt>よう</rt></ruby>はどうなっているか。",
            q_vi: "Trên biểu đồ Trend Chart, nếu điểm Thực tế (■) nằm ở phía dưới bên phải điểm Kế hoạch (▲) của cùng một mốc thì tiến độ và chi phí ra sao?",
            opts: [
              "Tiến độ nhanh hơn dự kiến, chi phí vượt ngân sách",
              "Tiến độ chậm hơn dự kiến, chi phí thấp hơn ngân sách",
              "Tiến độ đúng kế hoạch, chi phí vượt ngân sách",
              "Tiến độ nhanh hơn dự kiến, chi phí thấp hơn ngân sách",
            ],
            ans: 1,
            exp: "Trang 357: Lệch sang phải trên trục 工期 nghĩa là trễ hơn kế hoạch; thấp hơn trên trục 予算消化率 nghĩa là chi phí dưới ngân sách.",
          },
          {
            q_jp: "<ruby>複<rt>ふく</rt>数<rt>すう</rt></ruby>のプロジェクトを<ruby>束<rt>たば</rt></ruby>ねて<ruby>戦<rt>せん</rt>略<rt>りゃく</rt></ruby>的<rt>てき</rt></ruby>にマネジメントや<ruby>開<rt>かい</rt>発<rt>はつ</rt>標<rt>ひょう</rt>準<rt>じゅん</rt>化<rt>か</rt></ruby>の<ruby>支<rt>し</rt>援<rt>えん</rt></ruby>を<ruby>行<rt>おこな</rt></ruby>う<ruby>専<rt>せん</rt>門<rt>もん</rt></ruby><ruby>組<rt>そ</rt>織<rt>しき</rt></ruby>はどれか。",
            q_vi: "Tổ chức chuyên trách điều phối nhiều dự án, hỗ trợ chuẩn hóa phát triển và điều phối nhân sự giữa các dự án là gì?",
            opts: ["CCB", "WBS", "PMO", "PMP"],
            ans: 2,
            exp: "Trang 357: PMO (Project Management Office) hỗ trợ quản lý chiến lược nhiều dự án, chuẩn hóa công cụ và điều phối nhân sự.",
          },
        ],
        q2: [
          {
            q_jp: "プロジェクトの<ruby>発<rt>はっ</rt>足<rt>そく</rt></ruby>について<ruby>認<rt>にん</rt>可<rt>か</rt></ruby>を<ruby>得<rt>え</rt></ruby>るため、<ruby>目<rt>もく</rt>的<rt>てき</rt></ruby>や<ruby>概<rt>がい</rt>略<rt>りゃく</rt></ruby>スケジュールなどを<ruby>記<rt>き</rt>載<rt>さい</rt></ruby>して<ruby>作<rt>さく</rt>成<rt>せい</rt></ruby>する<ruby>文<rt>ぶん</rt>書<rt>しょ</rt></ruby>はどれか。",
            q_vi: "Tài liệu nào được lập để xin phê duyệt chính thức cho việc khởi tạo dự án?",
            opts: [
              "WBS<ruby>辞<rt>じ</rt>書<rt>しょ</rt></ruby> (Từ điển WBS)",
              "プロジェクト<ruby>憲<rt>けん</rt>章<rt>しょう</rt></ruby> (Tuyên ngôn dự án / Project Charter)",
              "リスク<ruby>登<rt>とう</rt>録<rt>ろく</rt>簿<rt>ぼ</rt></ruby> (Sổ đăng ký rủi ro)",
              "<ruby>調<rt>ちょう</rt>達<rt>たつ</rt>文<rt>ぶん</rt>書<rt>しょ</rt></ruby> (Tài liệu mua sắm)",
            ],
            ans: 1,
            exp: "Trang 358: プロジェクト憲章 (Project Charter) được lập để xin phê duyệt chính thức khởi tạo dự án.",
          },
          {
            q_jp: "<ruby>適<rt>てき</rt>切<rt>せつ</rt></ruby>に<ruby>承<rt>しょう</rt>認<rt>にん</rt></ruby>されずにスコープが<ruby>変<rt>へん</rt>更<rt>こう</rt></ruby>されてしまう<ruby>現<rt>げん</rt>象<rt>しょう</rt></ruby>を<ruby>何<rt>なん</rt></ruby>というか。",
            q_vi: "Hiện tượng phạm vi dự án bị thay đổi/mở rộng mà không qua phê duyệt chính thức gọi là gì?",
            opts: [
              "ベースライン (Baseline)",
              "スコープクリープ (Scope Creep)",
              "クリティカルパス (Critical Path)",
              "マイルストーン (Milestone)",
            ],
            ans: 1,
            exp: "Trang 360: スコープクリープ (Scope Creep) là việc phạm vi thay đổi không được phê duyệt hợp lệ.",
          },
          {
            q_jp: "WBSの<ruby>最<rt>さい</rt>下<rt>か</rt>層<rt>そう</rt></ruby>レベルであり、スケジュールやコストの<ruby>見<rt>み</rt>積<rt>つも</rt></ruby>りに<ruby>活<rt>かつ</rt>用<rt>よう</rt></ruby>されるコントロール<ruby>単<rt>たん</rt>位<rt>い</rt></ruby>はどれか。",
            q_vi: "Cấp thấp nhất của WBS, đóng vai trò đơn vị kiểm soát để ước tính tiến độ, chi phí, nguồn lực là gì?",
            opts: [
              "フェーズ (Phase)",
              "ワークパッケージ (Work Package)",
              "プログラム (Program)",
              "ダッシュボード (Dashboard)",
            ],
            ans: 1,
            exp: "Trang 359: ワークパッケージ (Work Package) là mức thấp nhất trong cấu trúc phân cấp WBS.",
          },
          {
            q_jp: "PDMにおいて「<ruby>先<rt>せん</rt>行<rt>こう</rt></ruby>アクティビティAが<ruby>開<rt>かい</rt>始<rt>し</rt></ruby>したら、<ruby>後<rt>こう</rt>続<rt>ぞく</rt></ruby>アクティビティBも<ruby>開<rt>かい</rt>始<rt>し</rt></ruby>する」<ruby>依<rt>い</rt>存<rt>ぞん</rt>関<rt>かん</rt>係<rt>けい</rt></ruby>はどれか。",
            q_vi: 'Trong PDM, quan hệ "Hoạt động A bắt đầu thì hoạt động B mới có thể bắt đầu" là loại nào?',
            opts: [
              "FS (終了−開始)",
              "SS (開始−開始)",
              "FF (終了−終了)",
              "SF (開始−終了)",
            ],
            ans: 1,
            exp: "Trang 361: SS (Start-to-Start / 開始−開始) biểu thị B bắt đầu sau khi A đã bắt đầu.",
          },
        ],
        q3: [
          {
            q_jp: "<ruby>入<rt>にゅう</rt>出<rt>しゅつ</rt>力<rt>りょく</rt>画<rt>が</rt>面<rt>めん</rt></ruby>やファイル<ruby>数<rt>すう</rt></ruby>、<ruby>機<rt>き</rt>能<rt>のう</rt></ruby>の<ruby>難<rt>なん</rt>易<rt>い</rt>度<rt>ど</rt></ruby>を<ruby>数<rt>すう</rt>値<rt>ち</rt>化<rt>か</rt></ruby>して<ruby>開<rt>かい</rt>発<rt>はつ</rt>規<rt>き</rt>模<rt>ぼ</rt></ruby>や<ruby>工<rt>こう</rt>数<rt>すう</rt></ruby>を<ruby>算<rt>さん</rt>出<rt>しゅつ</rt></ruby>する<ruby>見<rt>み</rt>積<rt>つも</rt></ruby>り<ruby>手<rt>しゅ</rt>法<rt>ほう</rt></ruby>はどれか。",
            q_vi: "Phương pháp ước tính nào số hóa số màn hình nhập/xuất, số tệp và độ khó chức năng để tính quy mô & công số?",
            opts: [
              "LOC<ruby>法<rt>ほう</rt></ruby>",
              "ファンクションポイント（FP）<ruby>法<rt>ほう</rt></ruby>",
              "<ruby>類<rt>るい</rt>推<rt>すい</rt>見<rt>み</rt>積<rt>つも</rt></ruby>法",
              "ボトムアップ<ruby>見<rt>み</rt>積<rt>つも</rt></ruby>法",
            ],
            ans: 1,
            exp: "Trang 362: ファンクションポイント（FP）法 định lượng các màn hình, tệp, độ khó chức năng.",
          },
          {
            q_jp: "<ruby>先<rt>せん</rt>行<rt>こう</rt></ruby>アクティビティが<ruby>終<rt>しゅう</rt>了<rt>りょう</rt></ruby>する<ruby>前<rt>まえ</rt></ruby>に<ruby>後<rt>こう</rt>続<rt>ぞく</rt></ruby>アクティビティを<ruby>並<rt>へい</rt>列<rt>れつ</rt></ruby>に<ruby>進<rt>すす</rt></ruby>め、<ruby>工<rt>こう</rt>期<rt>き</rt></ruby><ruby>短<rt>たん</rt>縮<rt>しゅく</rt></ruby>を<ruby>図<rt>はか</rt></ruby>る<ruby>手<rt>しゅ</rt>法<rt>ほう</rt></ruby>はどれか。",
            q_vi: "Kỹ thuật rút ngắn tiến độ bằng cách cho các công việc chạy song song trước khi công việc trước kết thúc hoàn toàn là gì?",
            opts: [
              "クラッシング (Crashing)",
              "ファストトラッキング (Fast-tracking)",
              "ベンチマークテスト (Benchmark)",
              "コンティンジェンシー<ruby>予<rt>よ</rt>備<rt>び</rt></ruby>",
            ],
            ans: 1,
            exp: "Trang 362: ファストトラッキング (Fast-tracking) chạy song song công việc để rút ngắn thời gian nhưng tăng nguy cơ làm lại (rework).",
          },
          {
            q_jp: "<ruby>開<rt>かい</rt>発<rt>はつ</rt>者<rt>しゃ</rt></ruby>が<ruby>参<rt>さん</rt>加<rt>か</rt>者<rt>しゃ</rt></ruby>を<ruby>選<rt>せん</rt>択<rt>たく</rt></ruby>し、<ruby>少<rt>しょう</rt>人<rt>にん</rt>数<rt>ずう</rt></ruby>で<ruby>非<rt>ひ</rt>公<rt>こう</rt>式<rt>しき</rt></ruby>に<ruby>成<rt>せい</rt>果<rt>か</rt>物<rt>ぶつ</rt></ruby>の<ruby>妥<rt>だ</rt>当<rt>とう</rt>性<rt>せい</rt></ruby>を<ruby>確<rt>かく</rt>認<rt>にん</rt></ruby>する<ruby>品<rt>ひん</rt>質<rt>しつ</rt>管<rt>かん</rt>理<rt>り</rt></ruby><ruby>手<rt>しゅ</rt>法<rt>ほう</rt></ruby>はどれか。",
            q_vi: "Kỹ thuật quản lý chất lượng nào do người phát triển chọn người tham gia và tiến hành không chính thức với ít người?",
            opts: [
              "レビュー (Review)",
              "ウォークスルー (Walkthrough)",
              "ベンチマークテスト (Benchmark)",
              "EVM",
            ],
            ans: 1,
            exp: "Trang 363: ウォークスルー (Walkthrough) tiến hành không chính thức với nhóm ít người để phát hiện lỗi sớm.",
          },
          {
            q_jp: "<ruby>組<rt>そ</rt>織<rt>しき</rt></ruby><ruby>要<rt>よう</rt>員<rt>いん</rt></ruby>の<ruby>役<rt>やく</rt>割<rt>わり</rt></ruby>や<ruby>責<rt>せき</rt>任<rt>にん</rt></ruby>を、2<ruby>次<rt>じ</rt>元<rt>げん</rt></ruby>マトリックス<ruby>上<rt>じょう</rt></ruby>にプロットした<ruby>表<rt>ひょう</rt></ruby>を<ruby>何<rt>なん</rt></ruby>というか。",
            q_vi: "Bảng ma trận 2 chiều biểu diễn vai trò và trách nhiệm của từng thành viên/bộ phận đối với công việc gọi là gì?",
            opts: ["OBS", "RAM", "WBS", "PERT"],
            ans: 1,
            exp: "Trang 364: RAM (Responsibility Assignment Matrix / 責任分担マトリックス) là ma trận 2 chiều phân công trách nhiệm.",
          },
        ],
        q4: [
          {
            q_jp: "イントラネットサイトや<ruby>掲<rt>けい</rt>示<rt>じ</rt>板<rt>ばん</rt></ruby>など、<ruby>受<rt>じゅ</rt>信<rt>しん</rt>者<rt>しゃ</rt></ruby>が<ruby>自<rt>じ</rt>分<rt>ぶん</rt></ruby>の<ruby>意<rt>い</rt>思<rt>し</rt></ruby>で<ruby>情<rt>じょう</rt>報<rt>ほう</rt></ruby>にアクセスするコミュニケーション<ruby>形<rt>けい</rt>式<rt>しき</rt></ruby>はどれか。",
            q_vi: "Hình thức truyền thông nào mà người nhận tự chủ động truy cập thông tin khi cần (như intranet, bảng tin)?",
            opts: [
              "プッシュ<ruby>型<rt>がた</rt></ruby>コミュニケーション (Push)",
              "プル<ruby>型<rt>がた</rt></ruby>コミュニケーション (Pull)",
              "<ruby>双<rt>そう</rt>方<rt>ほう</rt>向<rt>こう</rt></ruby>コミュニケーション (Interactive)",
              "ボイスメール (Voicemail)",
            ],
            ans: 1,
            exp: "Trang 365: プル型コミュニケーション (Pull) là người nhận chủ động lấy thông tin từ intranet hoặc bảng tin.",
          },
          {
            q_jp: "<ruby>脅<rt>きょう</rt>威<rt>い</rt></ruby>に<ruby>対<rt>たい</rt></ruby>するリスク<ruby>対<rt>たい</rt>応<rt>おう</rt></ruby><ruby>戦<rt>せん</rt>略<rt>りゃく</rt></ruby>のうち、<ruby>保<rt>ほ</rt>険<rt>けん</rt></ruby>への<ruby>加<rt>か</rt>入<rt>にゅう</rt></ruby>などのように<ruby>他<rt>た</rt>者<rt>しゃ</rt></ruby>に<ruby>責<rt>せき</rt>任<rt>にん</rt></ruby>を<ruby>移<rt>い</rt>転<rt>てん</rt></ruby>するものはどれか。",
            q_vi: "Trong các chiến lược đối phó Mối đe dọa, chiến lược chuyển trách nhiệm cho bên thứ ba (như mua bảo hiểm) gọi là gì?",
            opts: [
              "<ruby>回<rt>かい</rt>避<rt>ひ</rt></ruby> (Avoid)",
              "<ruby>転<rt>てん</rt>嫁<rt>か</rt></ruby> (Transfer)",
              "<ruby>軽<rt>けい</rt>減<rt>げん</rt></ruby> (Mitigate)",
              "<ruby>共<rt>きょう</rt>有<rt>ゆう</rt></ruby> (Share)",
            ],
            ans: 1,
            exp: "Trang 366: 転嫁 (Transfer) chuyển trách nhiệm rủi ro sang bên thứ ba. Lưu ý: 共有 (Share) dùng cho Cơ hội (好機).",
          },
          {
            q_jp: "<ruby>購<rt>こう</rt>入<rt>にゅう</rt>者<rt>しゃ</rt></ruby>が、<ruby>決<rt>き</rt></ruby>められた<ruby>単<rt>たん</rt>価<rt>か</rt></ruby>に<ruby>納<rt>のう</rt>入<rt>にゅう</rt>者<rt>しゃ</rt></ruby>が<ruby>作<rt>さ</rt>業<rt>ぎょう</rt></ruby>に<ruby>費<rt>つい</rt></ruby>やした<ruby>時<rt>じ</rt>間<rt>かん</rt></ruby>を<ruby>掛<rt>か</rt></ruby>け<ruby>合<rt>あ</rt></ruby>わせた<ruby>金<rt>きん</rt>額<rt>がく</rt></ruby>を<ruby>支<rt>し</rt>払<rt>はら</rt></ruby>う<ruby>契<rt>けい</rt>約<rt>やく</rt></ruby>はどれか。",
            q_vi: "Loại hợp đồng mà người mua trả tiền dựa trên đơn giá nhân với thời gian làm việc thực tế của nhà cung cấp là gì?",
            opts: [
              "<ruby>定<rt>てい</rt>額<rt>がく</rt></ruby><ruby>契<rt>けい</rt>約<rt>やく</rt></ruby> (Fixed-Price)",
              "<ruby>実<rt>じっ</rt>費<rt>ぴ</rt></ruby><ruby>償<rt>しょう</rt>還<rt>かん</rt></ruby><ruby>契<rt>けい</rt>約<rt>やく</rt></ruby> (Cost-Reimbursable)",
              "タイム・アンド・マテリアル<ruby>契<rt>けい</rt>約<rt>やく</rt></ruby> (T&M)",
              "SLA<ruby>契<rt>けい</rt>約<rt>やく</rt></ruby>",
            ],
            ans: 2,
            exp: "Trang 367: T&M契約 (Time and Material) thanh toán bằng đơn giá × thời gian làm việc thực tế.",
          },
          {
            q_jp: "<ruby>自<rt>じ</rt>社<rt>しゃ</rt></ruby>の<ruby>業<rt>ぎょう</rt>務<rt>む</rt></ruby>を<ruby>全<rt>ぜん</rt>面<rt>めん</rt>的<rt>てき</rt></ruby>に<ruby>委<rt>い</rt>託<rt>たく</rt></ruby>するのではなく、<ruby>一<rt>いち</rt>部<rt>ぶ</rt></ruby>を<ruby>委<rt>い</rt>託<rt>たく</rt></ruby>し<ruby>自<rt>じ</rt>社<rt>しゃ</rt></ruby>と<ruby>外<rt>がい</rt>部<rt>ぶ</rt></ruby><ruby>業<rt>ぎょう</rt>者<rt>しゃ</rt></ruby>が<ruby>共<rt>きょう</rt>同<rt>どう</rt></ruby>で<ruby>実<rt>じっ</rt>施<rt>し</rt></ruby>する<ruby>形<rt>けい</rt>態<rt>たい</rt></ruby>を<ruby>何<rt>なん</rt></ruby>というか。",
            q_vi: "Hình thức ủy thác một phần nghiệp vụ và doanh nghiệp cùng phối hợp thực hiện chung với bên ngoài gọi là gì?",
            opts: [
              "アウトソーシング (Outsourcing)",
              "コソーシング (Cosourcing)",
              "IDC (Internet Data Center)",
              "システムインテグレータ (SI)",
            ],
            ans: 1,
            exp: "Trang 367: コソーシング (Cosourcing) là hình thức đồng thực hiện nghiệp vụ giữa công ty mình và nhà cung cấp bên ngoài.",
          },
        ],
      };

      const quizState = { q1: {}, q2: {}, q3: {}, q4: {} };

      function renderQuiz(qKey, containerId) {
        const container = document.getElementById(containerId);
        const questions = QUIZ_DATA[qKey];
        container.innerHTML = questions
          .map(
            (item, idx) => `
    <div class="quiz-q" id="${qKey}-q-${idx}">
      <div class="quiz-q-title">
        <span class="jp">問${idx + 1}. ${item.q_jp}</span>
        <span class="vi-inline" style="font-size:13.5px; color:#1e3a5f; margin-top:4px;">Câu ${idx + 1}: ${item.q_vi}</span>
      </div>
      <div class="quiz-options">
        ${item.opts
          .map(
            (opt, oIdx) => `
          <button class="quiz-opt" onclick="answerQuiz('${qKey}', ${idx}, ${oIdx})">
            <strong>${String.fromCharCode(65 + oIdx)}.</strong>
            <span class="jp">${opt}</span>
          </button>
        `,
          )
          .join("")}
      </div>
      <div class="quiz-explain" id="${qKey}-exp-${idx}"></div>
    </div>
  `,
          )
          .join("");
        updateScore(qKey);
      }

      function answerQuiz(qKey, qIdx, optIdx) {
        if (quizState[qKey][qIdx] !== undefined) return;
        const item = QUIZ_DATA[qKey][qIdx];
        const isCorrect = optIdx === item.ans;
        quizState[qKey][qIdx] = isCorrect;

        const qEl = document.getElementById(`${qKey}-q-${qIdx}`);
        const buttons = qEl.querySelectorAll(".quiz-opt");
        buttons.forEach((btn, i) => {
          btn.disabled = true;
          if (i === item.ans) btn.classList.add("correct");
          else if (i === optIdx && !isCorrect) btn.classList.add("wrong");
        });

        const expEl = document.getElementById(`${qKey}-exp-${qIdx}`);
        expEl.className = `quiz-explain show ${isCorrect ? "ok" : "ng"}`;
        expEl.innerHTML = `<strong>${isCorrect ? "✅ Chính xác!" : "❌ Chưa chính xác."}</strong> ${item.exp}`;
        updateScore(qKey);
      }

      function updateScore(qKey) {
        const total = QUIZ_DATA[qKey].length;
        const correctCount = Object.values(quizState[qKey]).filter(
          Boolean,
        ).length;
        document.getElementById(`score-${qKey}`).textContent =
          `${correctCount} / ${total} đúng`;

        let grandCorrect = 0;
        let grandTotal = 0;
        Object.keys(QUIZ_DATA).forEach((k) => {
          grandTotal += QUIZ_DATA[k].length;
          grandCorrect += Object.values(quizState[k]).filter(Boolean).length;
        });
        document.getElementById("total-score").textContent = grandCorrect;
        document.getElementById("total-max").textContent = grandTotal;
        document.getElementById("progress-fill").style.width =
          `${(grandCorrect / grandTotal) * 100}%`;
      }

      function resetQuiz(qKey) {
        quizState[qKey] = {};
        const map = {
          q1: "quiz-1-body",
          q2: "quiz-2-body",
          q3: "quiz-3-body",
          q4: "quiz-4-body",
        };
        renderQuiz(qKey, map[qKey]);
      }

      // Initialize all quizzes on page load
      renderQuiz("q1", "quiz-1-body");
      renderQuiz("q2", "quiz-2-body");
      renderQuiz("q3", "quiz-3-body");
      renderQuiz("q4", "quiz-4-body");
    
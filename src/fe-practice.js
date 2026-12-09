const officialArchiveUrl =
  "https://www.ipa.go.jp/shiken/mondai-kaiotu/index.html";
const officialFeArchiveUrl =
  "https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/index.html";
const officialFeYearUrl = (page) =>
  new URL(page, officialFeArchiveUrl).href;

const officialYears = [
  { year: 2026, href: officialFeYearUrl("2026r08.html") },
  { year: 2025, href: officialFeYearUrl("2025r07.html") },
  { year: 2024, href: officialFeYearUrl("2024r06.html") },
  { year: 2023, href: officialFeYearUrl("2023r05.html") },
  { year: 2022, href: officialArchiveUrl, unavailable: true },
  { year: 2021, href: officialArchiveUrl, unavailable: true },
  { year: 2020, href: officialArchiveUrl, unavailable: true },
];

const questions = [
  {
    id: "q1-a",
    chapter: 1,
    sectionId: "s1-1-2",
    sectionLabel: "1-1-2 • Toán ứng dụng",
    sectionLabelJa: "1-1-2 • 応用数学",
    subject: "科目A",
    topic: "Biểu diễn số",
    topicJa: "数値表現",
    promptJa: "2進数 101101₂ を10進数に変換した値はどれか。",
    promptVi: "Số thập phân tương ứng với 101101₂ là bao nhiêu?",
    options: [
      { key: "A", ja: "43", vi: "43" },
      { key: "B", ja: "45", vi: "45" },
      { key: "C", ja: "53", vi: "53" },
      { key: "D", ja: "57", vi: "57" },
    ],
    answer: "B",
    explanationJa: "101101₂ = 32 + 8 + 4 + 1 = 45 である。",
    explanationVi: "101101₂ = 32 + 8 + 4 + 1 = 45.",
  },
  {
    id: "q1-b",
    chapter: 1,
    sectionId: "s1-1-1",
    sectionLabel: "1-1-1 • Toán rời rạc",
    sectionLabelJa: "1-1-1 • 離散数学",
    subject: "科目B",
    topic: "Tập hợp",
    topicJa: "集合",
    promptJa: "集合 A={1,2,3}、B={2,4,6} の共通部分 A∩B はどれか。",
    promptVi: "Với A={1,2,3}, B={2,4,6}, giao của hai tập hợp A∩B là gì?",
    options: [
      { key: "A", ja: "{1,2,3,4,6}", vi: "{1,2,3,4,6}" },
      { key: "B", ja: "{1,3}", vi: "{1,3}" },
      { key: "C", ja: "{2}", vi: "{2}" },
      { key: "D", ja: "空集合 / Tập rỗng", vi: "空集合 / Tập rỗng" },
    ],
    answer: "C",
    explanationJa: "A と B の両方に含まれる要素は 2 だけである。",
    explanationVi: "Phần tử duy nhất xuất hiện trong cả A và B là 2.",
  },
  {
    id: "q2-a",
    chapter: 2,
    sectionId: "s2-1-1",
    sectionLabel: "2-1-1 • Bộ xử lý",
    sectionLabelJa: "2-1-1 • プロセッサ",
    subject: "科目A",
    topic: "Hiệu năng CPU",
    topicJa: "CPU性能",
    promptJa: "CPI が 2、命令数が 300万、クロック周波数が 1.5 GHz の CPU の実行時間はどれか。",
    promptVi: "CPU có CPI=2, thực hiện 3 triệu lệnh ở xung nhịp 1,5 GHz. Thời gian thực thi là bao nhiêu?",
    options: [
      { key: "A", ja: "2 ms", vi: "2 ms" },
      { key: "B", ja: "4 ms", vi: "4 ms" },
      { key: "C", ja: "6 ms", vi: "6 ms" },
      { key: "D", ja: "9 ms", vi: "9 ms" },
    ],
    answer: "B",
    explanationJa: "実行時間 = 300万 × 2 ÷ 15億 = 0.004 秒 = 4 ms。",
    explanationVi: "Thời gian = 3 triệu × 2 ÷ 1,5 tỷ = 0,004 giây = 4 ms.",
  },
  {
    id: "q2-b",
    chapter: 2,
    sectionId: "s2-1-2",
    sectionLabel: "2-1-2 • Thiết bị lưu trữ",
    sectionLabelJa: "2-1-2 • 記憶装置",
    subject: "科目A",
    topic: "Bộ nhớ",
    topicJa: "メモリ",
    promptJa: "DRAM の特徴として適切なものはどれか。",
    promptVi: "Đặc điểm nào sau đây đúng với DRAM?",
    options: [
      { key: "A", ja: "定期的なリフレッシュが必要である。", vi: "Cần được làm tươi định kỳ." },
      { key: "B", ja: "電源を切っても内容を保持する。", vi: "Giữ dữ liệu khi ngắt nguồn." },
      { key: "C", ja: "フリップフロップだけで記憶する。", vi: "Chỉ lưu trữ bằng flip-flop." },
      { key: "D", ja: "主にキャッシュメモリに使われる。", vi: "Chủ yếu được dùng làm bộ nhớ đệm." },
    ],
    answer: "A",
    explanationJa: "DRAM は電荷でデータを保持するため、電荷の減少を補うリフレッシュが必要である。",
    explanationVi: "DRAM lưu dữ liệu bằng điện tích nên cần làm tươi định kỳ để bù lượng điện tích suy giảm.",
  },
  {
    id: "q3-a",
    chapter: 3,
    sectionId: "sec-3-1-1",
    sectionLabel: "3-1-1 • Kiến trúc thông tin",
    sectionLabelJa: "3-1-1 • 情報アーキテクチャ",
    subject: "科目A",
    topic: "Giao diện người dùng",
    topicJa: "ユーザーインタフェース",
    promptJa: "利用者が操作方法を迷いにくくする UI 設計として最も適切なものはどれか。",
    promptVi: "Thiết kế giao diện nào giúp người dùng ít bối rối khi thao tác nhất?",
    options: [
      { key: "A", ja: "画面ごとにボタンの意味を変える。", vi: "Thay đổi ý nghĩa nút ở từng màn hình." },
      { key: "B", ja: "同じ操作には一貫した表示と動作を使う。", vi: "Dùng cách hiển thị và phản hồi nhất quán cho cùng thao tác." },
      { key: "C", ja: "入力エラーの理由を表示しない。", vi: "Không hiển thị nguyên nhân lỗi nhập liệu." },
      { key: "D", ja: "重要な操作を説明なしで実行する。", vi: "Thực hiện thao tác quan trọng mà không giải thích." },
    ],
    answer: "B",
    explanationJa: "一貫性のある表示と動作は、利用者の学習負荷と操作ミスを減らす。",
    explanationVi: "Tính nhất quán giúp giảm công sức ghi nhớ và hạn chế thao tác sai.",
  },
  {
    id: "q3-b",
    chapter: 3,
    sectionId: "sec-3-5",
    sectionLabel: "3-5 • Bảo mật",
    sectionLabelJa: "3-5 • 情報セキュリティ",
    subject: "科目B",
    topic: "Bảo vệ mật khẩu",
    topicJa: "パスワード保護",
    promptJa: "パスワードを保存するときの方法として最も適切なものはどれか。",
    promptVi: "Cách phù hợp nhất để lưu mật khẩu người dùng là gì?",
    options: [
      { key: "A", ja: "平文のままデータベースに保存する。", vi: "Lưu nguyên văn trong cơ sở dữ liệu." },
      { key: "B", ja: "可逆暗号化し、鍵も同じ表に保存する。", vi: "Mã hóa có thể giải mã rồi lưu khóa cùng bảng." },
      { key: "C", ja: "ソルトを加えてハッシュ化し、ハッシュ値を保存する。", vi: "Thêm salt, băm mật khẩu và chỉ lưu giá trị băm." },
      { key: "D", ja: "利用者名をパスワードとして保存する。", vi: "Lưu tên người dùng làm mật khẩu." },
    ],
    answer: "C",
    explanationJa: "ソルト付きハッシュを使うと、元のパスワードを保存せずに照合できる。",
    explanationVi: "Hash có salt cho phép kiểm tra mật khẩu mà không lưu mật khẩu gốc.",
  },
  {
    id: "q4-a",
    chapter: 4,
    sectionId: "sec-4-1",
    sectionLabel: "4-1 • Quy trình phát triển hệ thống",
    sectionLabelJa: "4-1 • システム開発プロセス",
    subject: "科目A",
    topic: "Quy trình phát triển",
    topicJa: "開発プロセス",
    promptJa: "要件定義の完了後に行う工程として、一般的に最も適切なものはどれか。",
    promptVi: "Sau khi hoàn tất xác định yêu cầu, công đoạn thường thực hiện tiếp theo là gì?",
    options: [
      { key: "A", ja: "システム設計", vi: "Thiết kế hệ thống" },
      { key: "B", ja: "運用の終了", vi: "Kết thúc vận hành" },
      { key: "C", ja: "受入れテストの完了", vi: "Hoàn thành kiểm thử chấp nhận" },
      { key: "D", ja: "保守契約の終了", vi: "Kết thúc hợp đồng bảo trì" },
    ],
    answer: "A",
    explanationJa: "要件を明確にした後、その実現方法をシステム設計で定める。",
    explanationVi: "Sau khi làm rõ yêu cầu, thiết kế hệ thống xác định cách hiện thực chúng.",
  },
  {
    id: "q4-b",
    chapter: 4,
    sectionId: "sec-4-2",
    sectionLabel: "4-2 • Định nghĩa yêu cầu",
    sectionLabelJa: "4-2 • 要件定義",
    subject: "科目B",
    topic: "Kiểm thử phần mềm",
    topicJa: "ソフトウェアテスト",
    promptJa: "同値分割法でテストケースを選ぶ考え方として適切なものはどれか。",
    promptVi: "Nguyên tắc chọn ca kiểm thử phù hợp với phương pháp phân vùng tương đương là gì?",
    options: [
      { key: "A", ja: "すべての入力値を一つずつ試す。", vi: "Thử lần lượt mọi giá trị đầu vào." },
      { key: "B", ja: "同じ結果になると考えられる入力群から代表値を選ぶ。", vi: "Chọn giá trị đại diện từ mỗi nhóm đầu vào dự kiến cho kết quả giống nhau." },
      { key: "C", ja: "出力の見た目だけを確認する。", vi: "Chỉ kiểm tra hình thức đầu ra." },
      { key: "D", ja: "エラーとなる入力をすべて除外する。", vi: "Loại bỏ mọi đầu vào gây lỗi." },
    ],
    answer: "B",
    explanationJa: "同値分割では、同じ振る舞いをする入力をクラスに分け、各クラスの代表値を試す。",
    explanationVi: "Phân vùng tương đương chia đầu vào thành các nhóm có hành vi giống nhau và kiểm tra giá trị đại diện.",
  },
  {
    id: "q5-a",
    chapter: 5,
    sectionId: "p355",
    sectionLabel: "5-1-1 • Mục tiêu và cách tiếp cận",
    sectionLabelJa: "5-1-1 • 目的と考え方",
    subject: "科目A",
    topic: "Đường găng",
    topicJa: "クリティカルパス",
    promptJa: "作業 A は 3 日、作業 B は 5 日で並行して行い、作業 C は A と B の両方の完了後に 2 日かかる。最短の所要日数はどれか。",
    promptVi: "Công việc A mất 3 ngày, B mất 5 ngày và làm song song; C mất 2 ngày sau khi cả A và B hoàn tất. Thời gian ngắn nhất là bao lâu?",
    options: [
      { key: "A", ja: "7 日", vi: "7 ngày" },
      { key: "B", ja: "8 日", vi: "8 ngày" },
      { key: "C", ja: "10 日", vi: "10 ngày" },
      { key: "D", ja: "13 日", vi: "13 ngày" },
    ],
    answer: "A",
    explanationJa: "並行作業は長い方の 5 日が基準となり、C の 2 日を加えて 7 日。",
    explanationVi: "Hai việc song song cần tối đa 5 ngày; cộng 2 ngày của C là 7 ngày.",
  },
  {
    id: "q5-b",
    chapter: 5,
    sectionId: "p356",
    sectionLabel: "5 • Nhóm quy trình và lĩnh vực kiến thức",
    sectionLabelJa: "5 • プロセス群・知識エリア",
    subject: "科目A",
    topic: "Quản lý giá trị thu được",
    topicJa: "アーンド・バリュー管理",
    promptJa: "EV が 80 万円、AC が 100 万円のとき、コスト効率指数 CPI はどれか。",
    promptVi: "Khi EV=80 triệu đồng và AC=100 triệu đồng, chỉ số hiệu quả chi phí CPI bằng bao nhiêu?",
    options: [
      { key: "A", ja: "0.8", vi: "0,8" },
      { key: "B", ja: "1.0", vi: "1,0" },
      { key: "C", ja: "1.25", vi: "1,25" },
      { key: "D", ja: "180", vi: "180" },
    ],
    answer: "A",
    explanationJa: "CPI = EV ÷ AC = 80 ÷ 100 = 0.8。1 未満はコスト効率が計画を下回る状態。",
    explanationVi: "CPI = EV ÷ AC = 80 ÷ 100 = 0,8. Nhỏ hơn 1 nghĩa là hiệu quả chi phí thấp hơn kế hoạch.",
  },
  {
    id: "q6-a",
    chapter: 6,
    sectionId: "sec-6-1",
    sectionLabel: "6-1 • Quản lý dịch vụ",
    sectionLabelJa: "6-1 • サービスマネジメント",
    subject: "科目A",
    topic: "SLA",
    topicJa: "SLA",
    promptJa: "SLA に記載する内容として最も適切なものはどれか。",
    promptVi: "Nội dung nào phù hợp nhất để ghi trong SLA?",
    options: [
      { key: "A", ja: "利用者の個人的な目標", vi: "Mục tiêu cá nhân của người dùng" },
      { key: "B", ja: "サービスの可用性など、提供者と利用者が合意した水準", vi: "Mức dịch vụ hai bên thống nhất, chẳng hạn độ sẵn sàng" },
      { key: "C", ja: "開発者が使うプログラミング言語だけ", vi: "Chỉ ngôn ngữ lập trình mà nhà phát triển sử dụng" },
      { key: "D", ja: "障害発生後の責任者の氏名だけ", vi: "Chỉ tên người chịu trách nhiệm khi có sự cố" },
    ],
    answer: "B",
    explanationJa: "SLA はサービス提供者と利用者が合意したサービス水準と測定方法を定める。",
    explanationVi: "SLA xác định mức dịch vụ và cách đo lường đã được bên cung cấp và bên sử dụng thống nhất.",
  },
  {
    id: "q6-b",
    chapter: 6,
    sectionId: "p371",
    sectionLabel: "6-1-1 • Quản lý dịch vụ và lập kế hoạch",
    sectionLabelJa: "6-1-1 • サービスマネジメントと計画",
    subject: "科目B",
    topic: "Quản lý sự cố",
    topicJa: "インシデント管理",
    promptJa: "サービス停止時に、まずサービスを可能な限り早く復旧させる活動はどれか。",
    promptVi: "Khi dịch vụ bị gián đoạn, hoạt động nào ưu tiên khôi phục dịch vụ nhanh nhất có thể?",
    options: [
      { key: "A", ja: "問題管理", vi: "Quản lý vấn đề" },
      { key: "B", ja: "変更管理", vi: "Quản lý thay đổi" },
      { key: "C", ja: "インシデント管理", vi: "Quản lý sự cố" },
      { key: "D", ja: "構成管理", vi: "Quản lý cấu hình" },
    ],
    answer: "C",
    explanationJa: "インシデント管理の主な目的は、影響を抑え、サービスを速やかに復旧すること。",
    explanationVi: "Quản lý sự cố tập trung hạn chế ảnh hưởng và khôi phục dịch vụ sớm.",
  },
  {
    id: "q7-a",
    chapter: 7,
    sectionId: "sec-7-1-1",
    sectionLabel: "7-1 • Chiến lược hệ thống",
    sectionLabelJa: "7-1 • システム戦略",
    subject: "科目A",
    topic: "Chiến lược hệ thống",
    topicJa: "システム戦略",
    promptJa: "情報システム戦略を策定するとき、最も重視すべき整合性はどれか。",
    promptVi: "Khi xây dựng chiến lược hệ thống thông tin, cần bảo đảm sự phù hợp nào?",
    options: [
      { key: "A", ja: "経営戦略との整合性", vi: "Phù hợp với chiến lược kinh doanh" },
      { key: "B", ja: "担当者が好む機器との整合性", vi: "Phù hợp với thiết bị nhân viên yêu thích" },
      { key: "C", ja: "競合企業の全機能との一致", vi: "Giống toàn bộ chức năng của đối thủ" },
      { key: "D", ja: "既存システムを必ず維持すること", vi: "Bắt buộc giữ nguyên hệ thống hiện có" },
    ],
    answer: "A",
    explanationJa: "情報システム戦略は、企業の目標を支援するため経営戦略と整合させる。",
    explanationVi: "Chiến lược hệ thống cần hỗ trợ mục tiêu doanh nghiệp nên phải thống nhất với chiến lược kinh doanh.",
  },
  {
    id: "q7-b",
    chapter: 7,
    sectionId: "sec-7-1-2",
    sectionLabel: "7-1-2 • Kiến trúc doanh nghiệp",
    sectionLabelJa: "7-1-2 • エンタープライズアーキテクチャ",
    subject: "科目A",
    topic: "Kiến trúc doanh nghiệp",
    topicJa: "エンタープライズアーキテクチャ",
    promptJa: "EA で整理する代表的な構成要素の組合せはどれか。",
    promptVi: "Tổ hợp nào gồm các khía cạnh tiêu biểu được sắp xếp trong kiến trúc doanh nghiệp (EA)?",
    options: [
      { key: "A", ja: "業務・データ・アプリケーション・テクノロジ", vi: "Nghiệp vụ, dữ liệu, ứng dụng và công nghệ" },
      { key: "B", ja: "売上・利益・税金・配当", vi: "Doanh thu, lợi nhuận, thuế và cổ tức" },
      { key: "C", ja: "入力・印刷・保管・廃棄", vi: "Nhập, in, lưu trữ và hủy" },
      { key: "D", ja: "計画・購入・広告・販売", vi: "Lập kế hoạch, mua hàng, quảng cáo và bán hàng" },
    ],
    answer: "A",
    explanationJa: "EA は業務、データ、アプリケーション、テクノロジの観点から全体構造を整理する。",
    explanationVi: "EA mô tả cấu trúc tổng thể theo các góc nhìn nghiệp vụ, dữ liệu, ứng dụng và công nghệ.",
  },
  {
    id: "q8-a",
    chapter: 8,
    sectionId: "p421",
    sectionLabel: "8-1-1 • Phương pháp chiến lược kinh doanh",
    sectionLabelJa: "8-1-1 • 経営戦略手法",
    subject: "科目A",
    topic: "Phân tích SWOT",
    topicJa: "SWOT分析",
    promptJa: "SWOT 分析で、企業の外部環境にある好ましい要因を表すものはどれか。",
    promptVi: "Trong phân tích SWOT, yếu tố thuận lợi thuộc môi trường bên ngoài doanh nghiệp là gì?",
    options: [
      { key: "A", ja: "Strength / 強み", vi: "Strength / Điểm mạnh" },
      { key: "B", ja: "Weakness / 弱み", vi: "Weakness / Điểm yếu" },
      { key: "C", ja: "Opportunity / 機会", vi: "Opportunity / Cơ hội" },
      { key: "D", ja: "Threat / 脅威", vi: "Threat / Thách thức" },
    ],
    answer: "C",
    explanationJa: "機会は外部環境にある好ましい要因である。",
    explanationVi: "Cơ hội là yếu tố thuận lợi đến từ môi trường bên ngoài.",
  },
  {
    id: "q8-b",
    chapter: 8,
    sectionId: "sec-8-1",
    sectionLabel: "8-1 • Quản trị chiến lược kinh doanh",
    sectionLabelJa: "8-1 • 経営戦略マネジメント",
    subject: "科目A",
    topic: "Điểm hòa vốn",
    topicJa: "損益分岐点",
    promptJa: "固定費が 120 万円、製品 1 個の販売価格が 500 円、変動費が 300 円のとき、損益分岐点の販売数量はどれか。",
    promptVi: "Chi phí cố định là 1,2 triệu đồng, giá bán mỗi sản phẩm 500 đồng và biến phí 300 đồng. Sản lượng hòa vốn là bao nhiêu?",
    options: [
      { key: "A", ja: "2,400 個", vi: "2.400 sản phẩm" },
      { key: "B", ja: "4,000 個", vi: "4.000 sản phẩm" },
      { key: "C", ja: "6,000 個", vi: "6.000 sản phẩm" },
      { key: "D", ja: "12,000 個", vi: "12.000 sản phẩm" },
    ],
    answer: "C",
    explanationJa: "損益分岐点数量 = 固定費 ÷ (販売価格 − 変動費) = 1,200,000 ÷ 200 = 6,000 個。",
    explanationVi: "Sản lượng hòa vốn = 1.200.000 ÷ (500 − 300) = 6.000 sản phẩm.",
  },
  {
    id: "q9-a",
    chapter: 9,
    sectionId: "sec-9-1-1",
    sectionLabel: "9-1-1 • Quản trị và tổ chức",
    sectionLabelJa: "9-1-1 • 経営・組織論",
    subject: "科目A",
    topic: "Cơ cấu tổ chức",
    topicJa: "組織構造",
    promptJa: "機能別組織の特徴として適切なものはどれか。",
    promptVi: "Đặc điểm nào phù hợp với cơ cấu tổ chức theo chức năng?",
    options: [
      { key: "A", ja: "営業や製造など、専門機能ごとに部門を編成する。", vi: "Tổ chức phòng ban theo chức năng chuyên môn như kinh doanh, sản xuất." },
      { key: "B", ja: "製品ごとに独立した会社を必ず設立する。", vi: "Bắt buộc thành lập công ty độc lập cho từng sản phẩm." },
      { key: "C", ja: "指揮命令系統をなくす。", vi: "Loại bỏ hệ thống chỉ huy." },
      { key: "D", ja: "すべての業務を外部委託する。", vi: "Thuê ngoài toàn bộ hoạt động." },
    ],
    answer: "A",
    explanationJa: "機能別組織は、営業、製造、経理など専門機能を単位として部門を構成する。",
    explanationVi: "Cơ cấu chức năng chia phòng ban theo chuyên môn như kinh doanh, sản xuất và kế toán.",
  },
  {
    id: "q9-b",
    chapter: 9,
    sectionId: "sec-9-2-1",
    sectionLabel: "9-2-1 • Quyền sở hữu trí tuệ",
    sectionLabelJa: "9-2-1 • 知的財産権",
    subject: "科目A",
    topic: "Sở hữu trí tuệ",
    topicJa: "知的財産権",
    promptJa: "自然法則を利用した技術的な発明を保護する権利はどれか。",
    promptVi: "Quyền nào bảo hộ một sáng chế kỹ thuật sử dụng quy luật tự nhiên?",
    options: [
      { key: "A", ja: "商標権", vi: "Quyền nhãn hiệu" },
      { key: "B", ja: "著作権", vi: "Quyền tác giả" },
      { key: "C", ja: "特許権", vi: "Bằng sáng chế" },
      { key: "D", ja: "意匠権", vi: "Quyền kiểu dáng công nghiệp" },
    ],
    answer: "C",
    explanationJa: "特許権は、一定の要件を満たす技術的な発明を保護する。",
    explanationVi: "Bằng sáng chế bảo hộ các sáng chế kỹ thuật đáp ứng điều kiện luật định.",
  },
];

const chapters = [
  "Cơ sở lý thuyết",
  "Hệ thống máy tính",
  "Yếu tố kỹ thuật",
  "Công nghệ phát triển",
  "Quản lý dự án",
  "Quản lý dịch vụ",
  "Chiến lược hệ thống",
  "Chiến lược quản trị",
  "Doanh nghiệp và pháp lý",
];
const chapterNamesJa = [
  "基礎理論",
  "コンピュータシステム",
  "技術要素",
  "開発技術",
  "プロジェクトマネジメント",
  "サービスマネジメント",
  "システム戦略",
  "経営戦略",
  "企業と法務",
];

const yearList = document.querySelector("#official-year-list");
const questionList = document.querySelector("#question-list");
const progress = document.querySelector("#practice-progress");
const resultSummary = document.querySelector("#question-summary");
const chapterFilter = document.querySelector("#filter-chapter");
const subjectFilter = document.querySelector("#filter-subject");
const searchInput = document.querySelector("#filter-search");
const examModeButton = document.querySelector("#start-exam");
const showAllButton = document.querySelector("#show-all-questions");
const resetButton = document.querySelector("#reset-answers");
const languageToggle = document.querySelector("#language-toggle");
const answerState = new Map();
const languageStorageKey = "fe-practice-language-v1";
let activeExamIds = null;
let languageMode = "both";

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function localizedText(vietnamese, japanese) {
  return languageMode === "jp"
    ? japanese
    : `${vietnamese} / ${japanese}`;
}

function localizeElement(element, vietnamese, japanese) {
  element.dataset.vi = vietnamese;
  element.dataset.ja = japanese;
  element.textContent = localizedText(vietnamese, japanese);
  return element;
}

function localizeNavigation(japaneseOnly) {
  const navigationLabels = {
    learning: ["Học tập", "学習"],
    practice: ["Luyện đề FE", "FE試験対策"],
  };
  document
    .querySelectorAll(".global-nav-link[data-destination]")
    .forEach((link) => {
      const labels = navigationLabels[link.dataset.destination];
      if (labels) link.textContent = localizedText(...labels);
    });

  document
    .querySelectorAll("global-navigation nav, global-bottom-navigation nav")
    .forEach((navigation) => {
      const isBottom = navigation.classList.contains("global-bottom-nav");
      navigation.setAttribute(
        "aria-label",
        japaneseOnly
          ? isBottom
            ? "モバイルメインナビゲーション"
            : "メインナビゲーション"
          : isBottom
            ? "Điều hướng chính trên di động / モバイルメインナビゲーション"
            : "Điều hướng chính / メインナビゲーション",
      );
      const resultsButton = navigation.querySelector(
        ".global-nav-link:not([data-destination])",
      );
      if (resultsButton) {
        resultsButton.textContent = japaneseOnly ? "結果" : "Kết quả / 結果";
        resultsButton.setAttribute(
          "aria-label",
          japaneseOnly ? "結果、利用不可" : "Kết quả, chưa khả dụng",
        );
        resultsButton.title = japaneseOnly
          ? "この機能はまだ利用できません"
          : "Chức năng chưa được triển khai";
      }
    });
}

function setLanguage(mode, persist = true) {
  languageMode = mode === "jp" ? "jp" : "both";
  const japaneseOnly = languageMode === "jp";
  document.body.classList.toggle("fe-japanese-only", japaneseOnly);
  document.documentElement.lang = japaneseOnly ? "ja" : "vi";
  document.title = japaneseOnly
    ? "FE 試験対策 | 日本語"
    : "Luyện đề FE | Song ngữ Nhật - Việt";

  document.querySelectorAll("[data-vi][data-ja]").forEach((element) => {
    element.textContent = localizedText(
      element.dataset.vi,
      element.dataset.ja,
    );
  });
  searchInput.placeholder = japaneseOnly
    ? searchInput.dataset.placeholderJa
    : `${searchInput.dataset.placeholderVi} / ${searchInput.dataset.placeholderJa}`;

  languageToggle.setAttribute("aria-pressed", String(japaneseOnly));
  languageToggle.setAttribute(
    "aria-label",
    japaneseOnly
      ? "Song ngữ / バイリンガル表示に切り替える"
      : "Chuyển sang chỉ tiếng Nhật / 日本語のみ表示に切り替える",
  );
  languageToggle.textContent = japaneseOnly
    ? "Song ngữ / 両方"
    : "Chỉ tiếng Nhật / 日本語のみ";
  localizeNavigation(japaneseOnly);

  if (!persist) return;
  try {
    localStorage.setItem(languageStorageKey, languageMode);
  } catch (error) {
    console.error("Unable to save FE practice language preference:", error);
  }
}

function getSavedLanguage() {
  try {
    return localStorage.getItem(languageStorageKey) === "jp" ? "jp" : "both";
  } catch (error) {
    console.error("Unable to read FE practice language preference:", error);
    return "both";
  }
}

function renderOfficialYears() {
  const fragment = document.createDocumentFragment();
  for (const entry of officialYears) {
    const card = createElement(
      "article",
      `official-year-card${entry.unavailable ? " unavailable" : ""}`,
    );
    const year = localizeElement(
      createElement("h3", "official-year"),
      `Năm ${entry.year}`,
      `${entry.year}年度`,
    );
    const status = localizeElement(
      createElement("p", "official-year-status"),
      entry.unavailable
        ? "IPA không công khai đề FE của năm này"
        : "IPA công bố một phần câu hỏi và đáp án",
      entry.unavailable
        ? "IPAはこの年度のFE問題を公開していません"
        : "IPAが問題と解答例の一部を公開しています",
    );
    const link = localizeElement(
      createElement("a", "official-year-link"),
      entry.unavailable
        ? "Xem thông tin tại IPA ↗"
        : "Mở trang đề chính thức ↗",
      entry.unavailable
        ? "IPAの公開状況を確認 ↗"
        : "IPA公式問題を開く ↗",
    );
    link.href = entry.href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    card.append(year, status, link);
    fragment.append(card);
  }
  yearList.replaceChildren(fragment);
}

function getFilteredQuestions() {
  const chapter = chapterFilter.value;
  const subject = subjectFilter.value;
  const query = searchInput.value.trim().toLocaleLowerCase();
  return questions.filter((question) => {
    if (chapter !== "all" && question.chapter !== Number(chapter)) return false;
    if (subject !== "all" && question.subject !== subject) return false;
    if (!query) return true;
    const searchable = [
      question.topic,
      question.topicJa,
      question.promptJa,
      question.promptVi,
      question.explanationJa,
      question.explanationVi,
      chapters[question.chapter - 1],
      chapterNamesJa[question.chapter - 1],
    ].join(" ").toLocaleLowerCase();
    return searchable.includes(query);
  });
}

function appendBilingual(parent, className, japanese, vietnamese) {
  parent.append(
    createElement("p", `${className} japanese`, japanese),
    createElement("p", `${className} vietnamese`, vietnamese),
  );
}

function showFeedback(question, state, feedback) {
  feedback.replaceChildren();
  feedback.hidden = false;
  feedback.className = `question-feedback ${state.correct ? "correct" : "incorrect"}`;
  feedback.append(
    localizeElement(
      createElement("strong", "feedback-result"),
      state.correct ? "Chính xác!" : "Chưa chính xác.",
      state.correct ? "正解です。" : "不正解です。",
    ),
  );
  appendBilingual(
    feedback,
    "feedback-explanation",
    question.explanationJa,
    question.explanationVi,
  );
}

function renderQuestion(question, index) {
  const card = createElement("article", "practice-question");
  card.id = question.id;
  const heading = createElement("div", "question-heading");
  heading.append(
    localizeElement(
      createElement("span", "question-number"),
      `Câu ${String(index + 1).padStart(2, "0")}`,
      `問${String(index + 1).padStart(2, "0")}`,
    ),
    createElement("span", "question-subject", question.subject),
    localizeElement(
      createElement("span", "question-topic"),
      question.topic,
      question.topicJa,
    ),
  );
  card.append(heading);
  appendBilingual(card, "question-prompt", question.promptJa, question.promptVi);

  const form = document.createElement("form");
  form.className = "question-form";
  const fieldset = document.createElement("fieldset");
  fieldset.append(
    localizeElement(
      createElement("legend", "visually-hidden"),
      `Câu ${index + 1}`,
      `問${index + 1}`,
    ),
  );
  for (const option of question.options) {
    const label = createElement("label", "question-option");
    const input = document.createElement("input");
    input.type = "radio";
    input.name = question.id;
    input.value = option.key;
    const previous = answerState.get(question.id);
    input.checked = previous?.selected === option.key;
    label.classList.toggle("is-selected", input.checked);
    input.addEventListener("change", () => {
      fieldset.querySelectorAll(".question-option").forEach((optionLabel) => {
        optionLabel.classList.toggle(
          "is-selected",
          optionLabel.querySelector("input").checked,
        );
      });
      if (answerState.delete(question.id)) {
        feedback.hidden = true;
        updateProgress();
      }
    });
    const optionContent = createElement("span", "option-content");
    optionContent.append(
      createElement("strong", "option-key", `${option.key}.`),
      createElement("span", "option-japanese", option.ja),
      createElement("span", "option-vietnamese", option.vi),
    );
    label.append(input, optionContent);
    fieldset.append(label);
  }
  const actions = createElement("div", "question-actions");
  const submit = localizeElement(
    createElement("button", "check-answer"),
    "Kiểm tra đáp án",
    "回答を確認",
  );
  submit.type = "submit";
  actions.append(submit);
  const chapterLink = localizeElement(
    createElement("a", "chapter-reference"),
    `Ôn lại Chương ${question.chapter}: ${question.sectionLabel} ↗`,
    `復習：第${question.chapter}章・${question.sectionLabelJa} ↗`,
  );
  chapterLink.href = `/pages/chuong_${question.chapter}.html#${encodeURIComponent(question.sectionId)}`;
  actions.append(chapterLink);

  const feedback = createElement("div", "question-feedback");
  feedback.setAttribute("aria-live", "polite");
  feedback.hidden = true;
  form.append(fieldset, actions, feedback);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const selected = fieldset.querySelector("input:checked");
    if (!selected) {
      feedback.hidden = false;
      feedback.className = "question-feedback needs-answer";
      localizeElement(
        feedback,
        "Hãy chọn một đáp án trước.",
        "回答を選択してください。",
      );
      return;
    }
    const state = {
      selected: selected.value,
      correct: selected.value === question.answer,
    };
    answerState.set(question.id, state);
    showFeedback(question, state, feedback);
    updateProgress();
  });
  const previous = answerState.get(question.id);
  if (previous) showFeedback(question, previous, feedback);
  card.append(form);
  return card;
}

function getVisibleQuestions() {
  const filtered = getFilteredQuestions();
  if (!activeExamIds) return filtered;
  const active = new Set(activeExamIds);
  return filtered.filter(({ id }) => active.has(id));
}

function updateProgress() {
  const visible = getVisibleQuestions();
  const answered = visible.filter(({ id }) => answerState.has(id));
  const correct = answered.filter(({ id }) => answerState.get(id).correct).length;
  localizeElement(
    progress,
    `Đã trả lời ${answered.length}/${visible.length} câu · đúng ${correct} câu`,
    `${visible.length}問中${answered.length}問回答・${correct}問正解`,
  );
}

function renderQuestions() {
  const visible = getVisibleQuestions();
  const availableCount = getFilteredQuestions().length;
  questionList.replaceChildren(
    ...visible.map((question, index) => renderQuestion(question, index)),
  );
  localizeElement(
    examModeButton,
    `Tạo đề ngẫu nhiên · ${Math.min(10, availableCount)} câu`,
    `ランダム問題 · ${Math.min(10, availableCount)}問`,
  );
  localizeElement(
    resultSummary,
    activeExamIds
      ? `Đề tự luyện ngẫu nhiên · ${visible.length} câu`
      : `${visible.length} câu hỏi tự biên soạn`,
    activeExamIds
      ? `ランダム練習問題 · ${visible.length}問`
      : `独自作成問題 · ${visible.length}問`,
  );
  showAllButton.hidden = !activeExamIds;
  examModeButton.disabled = visible.length === 0;
  updateProgress();
}

function shuffle(items) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index--) {
    const target = Math.floor(Math.random() * (index + 1));
    [result[index], result[target]] = [result[target], result[index]];
  }
  return result;
}

for (const filter of [chapterFilter, subjectFilter]) {
  filter.addEventListener("change", () => {
    activeExamIds = null;
    renderQuestions();
  });
}
searchInput.addEventListener("input", () => {
  activeExamIds = null;
  renderQuestions();
});
examModeButton.addEventListener("click", () => {
  const pool = getFilteredQuestions();
  if (pool.length === 0) return;
  activeExamIds = shuffle(pool)
    .slice(0, Math.min(10, pool.length))
    .map(({ id }) => id);
  answerState.clear();
  renderQuestions();
});
showAllButton.addEventListener("click", () => {
  activeExamIds = null;
  renderQuestions();
});
resetButton.addEventListener("click", () => {
  answerState.clear();
  activeExamIds = null;
  renderQuestions();
});
languageToggle.addEventListener("click", () => {
  setLanguage(languageMode === "jp" ? "both" : "jp");
});

renderOfficialYears();
setLanguage(getSavedLanguage(), false);
renderQuestions();

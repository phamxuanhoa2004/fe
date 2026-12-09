
      // ============================================================
      // 1. FURIGANA PARSER & RENDER HELPERS
      // Syntax: {漢字|かんじ} -> <ruby>漢字<rt>かんじ</rt></ruby>
      // ============================================================
      function r(str) {
        if (!str) return "";
        return String(str).replace(
          /\{([^|{}]+)\|([^{}]+)\}/g,
          "<ruby>$1<rt>$2</rt></ruby>",
        );
      }

      function bi(jp, vi) {
        return `<div class="bi-para">
    <div class="jp-block">${r(jp)}</div>
    <div class="vi-block">${vi}</div>
  </div>`;
      }

      function secHead(jp, vi, id) {
        return `<div class="sec-head" id="${id}">
    <h3>${r(jp)}</h3>
    <span class="vi-sub">${vi}</span>
  </div>`;
      }

      function hNum(num, jp, vi, id = "") {
        return `<div class="h-num" ${id ? `id="${id}"` : ""}>
    <span class="num-circle">${num}</span>
    <div>
      <h4>${r(jp)}</h4>
      <span class="vi-sub">${vi}</span>
    </div>
  </div>`;
      }

      function hSub(jp, vi) {
        return `<div class="h-sub">${r(jp)}<span class="vi-sub">${vi}</span></div>`;
      }

      function hBul(jp, vi) {
        return `<div class="h-bullet">${r(jp)}<span class="vi-sub">${vi}</span></div>`;
      }

      function redBox(items) {
        return `<div class="red-box"><ul>${items
          .map(
            (it) => `<li>
    <div class="jp-block">${r(it[0])}</div>
    <div class="vi-block">${it[1]}</div>
  </li>`,
          )
          .join("")}</ul></div>`;
      }

      function tbl(headers, rows) {
        return `<div class="tb-wrap"><table class="book-tbl">
    <thead><tr>${headers.map((h) => `<th><div class="jp-inline">${r(h[0])}</div>${h[1] ? `<span class="vi-sub">${h[1]}</span>` : ""}</th>`).join("")}</tr></thead>
    <tbody>${rows
      .map(
        (row) =>
          `<tr>${row
            .map((c) => {
              if (Array.isArray(c)) {
                return `<td><div class="jp-inline">${r(c[0])}</div>${c[1] ? `<div class="vi-block" style="margin-top:4px">${c[1]}</div>` : ""}</td>`;
              }
              return `<td>${r(c)}</td>`;
            })
            .join("")}</tr>`,
      )
      .join("")}</tbody>
  </table></div>`;
      }

      function refCard(titleJp, titleVi, bodyJp, bodyVi) {
        return `<div class="ref-card">
    <span class="ref-label"><ruby>参考<rt>さんこう</rt></ruby> / Tham khảo</span>
    <div class="ref-title">${r(titleJp)}<span class="vi-sub">${titleVi}</span></div>
    <div class="ref-body">
      <div class="jp-block">${r(bodyJp)}</div>
      <div class="vi-block">${bodyVi}</div>
    </div>
  </div>`;
      }

      function diag(svgHtml, capJp, capVi) {
        return `<div class="diag-box">${svgHtml}<div class="diag-cap"><span class="jp-inline">${r(capJp)}</span> — <span class="vi-inline">${capVi}</span></div></div>`;
      }

      function block(pageLabel, mainHtml, refsHtml) {
        return `<article class="textbook-block">
    <span class="page-tag">${pageLabel}</span>
    <div class="main-col">${mainHtml}</div>
    <aside class="ref-col">${refsHtml}</aside>
  </article>`;
      }

      // ============================================================
      // 2. INLINE SVG DIAGRAMS (Faithful to Textbook)
      // ============================================================
      const SVGS = {
        orgHierarchy: `<svg viewBox="0 0 460 170" width="440">
    <rect x="175" y="6" width="110" height="28" rx="4" fill="#fff" stroke="#334155" stroke-width="1.5"/>
    <text x="230" y="24" text-anchor="middle" font-size="12" font-weight="700">経営者 (Giám đốc)</text>
    <line x1="230" y1="34" x2="230" y2="50" stroke="#334155"/><line x1="80" y1="50" x2="380" y2="50" stroke="#334155"/>
    <line x1="80" y1="50" x2="80" y2="62" stroke="#334155"/><line x1="230" y1="50" x2="230" y2="62" stroke="#334155"/><line x1="380" y1="50" x2="380" y2="62" stroke="#334155"/>
    <rect x="25" y="62" width="110" height="28" rx="4" fill="#fce7f3" stroke="#be185d"/><text x="80" y="80" text-anchor="middle" font-size="11">管理部門 (Quản lý)</text>
    <rect x="175" y="62" width="110" height="28" rx="4" fill="#fce7f3" stroke="#be185d"/><text x="230" y="80" text-anchor="middle" font-size="11">営業部門 (Kinh doanh)</text>
    <rect x="325" y="62" width="110" height="28" rx="4" fill="#fce7f3" stroke="#be185d"/><text x="380" y="80" text-anchor="middle" font-size="11">製造部門 (Sản xuất)</text>
    <line x1="80" y1="90" x2="80" y2="108" stroke="#64748b"/><line x1="40" y1="108" x2="120" y2="108" stroke="#64748b"/>
    <rect x="12" y="118" width="56" height="26" rx="3" fill="#fff" stroke="#64748b"/><text x="40" y="135" text-anchor="middle" font-size="10">人事</text>
    <rect x="92" y="118" width="56" height="26" rx="3" fill="#fff" stroke="#64748b"/><text x="120" y="135" text-anchor="middle" font-size="10">総務</text>
    <line x1="230" y1="90" x2="230" y2="108" stroke="#64748b"/><line x1="188" y1="108" x2="272" y2="108" stroke="#64748b"/>
    <rect x="155" y="118" width="66" height="26" rx="3" fill="#fff" stroke="#64748b"/><text x="188" y="135" text-anchor="middle" font-size="10">法人営業</text>
    <rect x="239" y="118" width="66" height="26" rx="3" fill="#fff" stroke="#64748b"/><text x="272" y="135" text-anchor="middle" font-size="10">個人営業</text>
    <line x1="380" y1="90" x2="380" y2="108" stroke="#64748b"/><line x1="342" y1="108" x2="418" y2="108" stroke="#64748b"/>
    <rect x="314" y="118" width="56" height="26" rx="3" fill="#fff" stroke="#64748b"/><text x="342" y="135" text-anchor="middle" font-size="10">A工場</text>
    <rect x="390" y="118" width="56" height="26" rx="3" fill="#fff" stroke="#64748b"/><text x="418" y="135" text-anchor="middle" font-size="10">B工場</text>
  </svg>`,

        orgFuncLineStaff: `<svg viewBox="0 0 500 220" width="480">
    <text x="120" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">職能別組織 (Theo chức năng)</text>
    <rect x="75" y="24" width="90" height="22" rx="3" fill="#fff" stroke="#334155"/><text x="120" y="39" text-anchor="middle" font-size="10">経営者</text>
    <line x1="120" y1="46" x2="120" y2="56" stroke="#334155"/><line x1="30" y1="56" x2="210" y2="56" stroke="#334155"/>
    <rect x="5" y="64" width="50" height="22" fill="#fee2e2" stroke="#dc2626"/><text x="30" y="79" text-anchor="middle" font-size="9">営業部</text>
    <rect x="65" y="64" width="50" height="22" fill="#fee2e2" stroke="#dc2626"/><text x="90" y="79" text-anchor="middle" font-size="9">生産部</text>
    <rect x="125" y="64" width="50" height="22" fill="#e0f2fe" stroke="#0284c7"/><text x="150" y="79" text-anchor="middle" font-size="9">人事部</text>
    <rect x="185" y="64" width="50" height="22" fill="#e0f2fe" stroke="#0284c7"/><text x="210" y="79" text-anchor="middle" font-size="9">経理部</text>
    <text x="60" y="102" text-anchor="middle" font-size="9" fill="#dc2626">ライン部門 (Trực tiếp)</text>
    <text x="180" y="102" text-anchor="middle" font-size="9" fill="#0284c7">スタッフ部門 (Gián tiếp)</text>

    <text x="375" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">ラインアンドスタッフ組織</text>
    <rect x="330" y="24" width="90" height="22" rx="3" fill="#fff" stroke="#334155"/><text x="375" y="39" text-anchor="middle" font-size="10">経営者</text>
    <line x1="375" y1="46" x2="375" y2="80" stroke="#334155"/>
    <line x1="290" y1="56" x2="460" y2="56" stroke="#0284c7" stroke-dasharray="3,2"/>
    <rect x="265" y="64" width="50" height="22" fill="#e0f2fe" stroke="#0284c7"/><text x="290" y="79" text-anchor="middle" font-size="9">人事部</text>
    <rect x="435" y="64" width="50" height="22" fill="#e0f2fe" stroke="#0284c7"/><text x="460" y="79" text-anchor="middle" font-size="9">経理部</text>
    <rect x="325" y="80" width="46" height="22" fill="#fee2e2" stroke="#dc2626"/><text x="348" y="95" text-anchor="middle" font-size="9">営業部</text>
    <rect x="379" y="80" width="46" height="22" fill="#fee2e2" stroke="#dc2626"/><text x="402" y="95" text-anchor="middle" font-size="9">生産部</text>
    <text x="375" y="116" text-anchor="middle" font-size="9" fill="#dc2626">1つの指揮命令系統 (Line)</text>

    <text x="120" y="140" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">事業部制 / カンパニー制</text>
    <rect x="75" y="146" width="90" height="20" rx="3" fill="#fff" stroke="#334155"/><text x="120" y="160" text-anchor="middle" font-size="10">経営者</text>
    <rect x="15" y="176" width="65" height="22" fill="#fed7aa" stroke="#ea580c"/><text x="47" y="191" text-anchor="middle" font-size="9">○○事業部</text>
    <rect x="90" y="176" width="65" height="22" fill="#fed7aa" stroke="#ea580c"/><text x="122" y="191" text-anchor="middle" font-size="9">△△事業部</text>
    <rect x="165" y="176" width="65" height="22" fill="#fed7aa" stroke="#ea580c"/><text x="197" y="191" text-anchor="middle" font-size="9">××事業部</text>
    <text x="122" y="212" text-anchor="middle" font-size="9" fill="#475569">独立採算制 (Độc lập hạch toán: 生産/営業/経理)</text>

    <text x="375" y="140" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">マトリックス組織 & プロジェクト組織</text>
    <rect x="275" y="148" width="95" height="62" fill="#fff" stroke="#cbd5e1"/>
    <rect x="305" y="148" width="65" height="15" fill="#dc2626"/><text x="337" y="159" text-anchor="middle" font-size="8" fill="#fff">開発/企画/販売</text>
    <rect x="275" y="166" width="30" height="13" fill="#fca5a5"/><text x="290" y="176" text-anchor="middle" font-size="7">PJ A</text>
    <rect x="275" y="182" width="30" height="13" fill="#fca5a5"/><text x="290" y="192" text-anchor="middle" font-size="7">PJ B</text>
    <circle cx="320" cy="173" r="3" fill="#dc2626"/><circle cx="350" cy="188" r="3" fill="#dc2626"/>
    <text x="322" y="219" text-anchor="middle" font-size="8" fill="#475569">マトリックス (Đa tuyến)</text>

    <rect x="395" y="152" width="90" height="48" rx="6" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/>
    <text x="440" y="172" text-anchor="middle" font-size="9" font-weight="700" fill="#9d174d">○×プロジェクト</text>
    <text x="440" y="188" text-anchor="middle" font-size="8" fill="#475569">一時的組織 (Tạm thời)</text>
    <text x="440" y="219" text-anchor="middle" font-size="8" fill="#475569">目的達成で解散</text>
  </svg>`,

        lpGraph: `<svg viewBox="0 0 380 220" width="360">
    <line x1="45" y1="190" x2="350" y2="190" stroke="#1e293b" stroke-width="1.5"/>
    <line x1="45" y1="190" x2="45" y2="20" stroke="#1e293b" stroke-width="1.5"/>
    <text x="355" y="194" font-size="11">x (M)</text>
    <text x="38" y="15" font-size="11">y (N)</text>
    <!-- Feasible polygon: (0,0)->(0,60)->(40,40)->(60,0) scaled x*2.2 + 45, 190 - y*1.25 -->
    <polygon points="45,190 45,115 133,140 177,190" fill="#fca5a5" opacity="0.75"/>
    <!-- Line 6x+3y=360: (0,120)->(45,40) to (60,0)->(177,190) -->
    <line x1="45" y1="40" x2="177" y2="190" stroke="#dc2626" stroke-width="2"/>
    <!-- Line 2x+4y=240: (0,60)->(45,115) to (120,0)->(309,190) -->
    <line x1="45" y1="115" x2="309" y2="190" stroke="#2563eb" stroke-width="2"/>
    <circle cx="45" cy="115" r="5" fill="#111827"/><text x="53" y="112" font-size="10" font-weight="700">①(0, 60)</text>
    <circle cx="133" cy="140" r="5" fill="#dc2626"/><text x="142" y="137" font-size="10" font-weight="700" fill="#b91c1c">②(40, 40) MAX!</text>
    <circle cx="177" cy="190" r="5" fill="#111827"/><text x="172" y="206" font-size="10" font-weight="700">③(60, 0)</text>
    <text x="10" y="44" font-size="9">(0,120)</text>
    <text x="290" y="206" font-size="9">(120,0)</text>
    <text x="115" y="65" font-size="10" fill="#dc2626">6x + 3y ≤ 360</text>
    <text x="225" y="155" font-size="10" fill="#2563eb">2x + 4y ≤ 240</text>
  </svg>`,

        eoqAndOrder: `<svg viewBox="0 0 480 175" width="460">
    <!-- EOQ Chart -->
    <line x1="25" y1="145" x2="185" y2="145" stroke="#1e293b"/><line x1="25" y1="145" x2="25" y2="20" stroke="#1e293b"/>
    <text x="12" y="25" font-size="9">費用</text><text x="150" y="160" font-size="9">発注量</text>
    <path d="M 35 135 L 175 45" stroke="#2563eb" stroke-width="2" fill="none"/><text x="140" y="42" font-size="8" fill="#2563eb">在庫維持費用</text>
    <path d="M 38 35 Q 65 110 175 135" stroke="#ea580c" stroke-width="2" fill="none"/><text x="130" y="122" font-size="8" fill="#ea580c">発注費用</text>
    <path d="M 38 25 Q 85 95 175 30" stroke="#dc2626" stroke-width="2.5" fill="none"/><text x="80" y="30" font-size="9" font-weight="700" fill="#dc2626">在庫総費用</text>
    <line x1="92" y1="68" x2="92" y2="145" stroke="#dc2626" stroke-dasharray="3,2"/>
    <circle cx="92" cy="99" r="4" fill="#dc2626"/>
    <text x="65" y="165" font-size="9" font-weight="700" fill="#dc2626">経済的発注量(EOQ)</text>

    <!-- Fixed Qty vs Fixed Period -->
    <text x="275" y="18" font-size="10" font-weight="700">定量発注方式 (Định lượng)</text>
    <line x1="215" y1="80" x2="340" y2="80" stroke="#1e293b"/><line x1="215" y1="80" x2="215" y2="25" stroke="#1e293b"/>
    <rect x="215" y="68" width="125" height="12" fill="#cbd5e1"/><text x="277" y="77" text-anchor="middle" font-size="8">安全在庫</text>
    <line x1="215" y1="56" x2="340" y2="56" stroke="#dc2626" stroke-dasharray="3,2"/><text x="342" y="59" font-size="8" fill="#dc2626">発注点</text>
    <polyline points="220,30 245,56 245,30 285,56 285,30 320,56" fill="none" stroke="#1d4ed8" stroke-width="1.5"/>

    <text x="275" y="102" font-size="10" font-weight="700">定期発注方式 (Định kỳ)</text>
    <line x1="215" y1="162" x2="340" y2="162" stroke="#1e293b"/><line x1="215" y1="162" x2="215" y2="108" stroke="#1e293b"/>
    <rect x="215" y="150" width="125" height="12" fill="#cbd5e1"/><text x="277" y="159" text-anchor="middle" font-size="8">安全在庫</text>
    <line x1="255" y1="110" x2="255" y2="162" stroke="#ea580c" stroke-dasharray="2,2"/>
    <line x1="295" y1="110" x2="295" y2="162" stroke="#ea580c" stroke-dasharray="2,2"/>
    <polyline points="220,115 255,142 255,112 295,146 295,115" fill="none" stroke="#1d4ed8" stroke-width="1.5"/>
    <text x="350" y="135" font-size="8" fill="#ea580c">発注間隔が一定</text>
  </svg>`,

        decisionTree: `<svg viewBox="0 0 430 130" width="410">
    <rect x="8" y="48" width="95" height="34" rx="4" fill="#fee2e2" stroke="#dc2626"/>
    <text x="55" y="63" text-anchor="middle" font-size="9" font-weight="700">情報処理技術者</text>
    <text x="55" y="75" text-anchor="middle" font-size="9" font-weight="700">資格あり</text>
    <line x1="103" y1="58" x2="140" y2="32" stroke="#334155"/><text x="115" y="40" font-size="9" fill="#dc2626">Yes</text>
    <line x1="103" y1="72" x2="140" y2="98" stroke="#334155"/><text x="115" y="96" font-size="9">No</text>
    <rect x="140" y="18" width="85" height="26" rx="4" fill="#fee2e2" stroke="#dc2626"/><text x="182" y="35" text-anchor="middle" font-size="9">英検資格あり</text>
    <rect x="140" y="84" width="85" height="26" rx="4" fill="#fee2e2" stroke="#dc2626"/><text x="182" y="101" text-anchor="middle" font-size="9">英検資格あり</text>
    <line x1="225" y1="26" x2="270" y2="15" stroke="#334155"/><text x="242" y="17" font-size="8" fill="#dc2626">Yes</text>
    <line x1="225" y1="36" x2="270" y2="46" stroke="#334155"/><text x="242" y="48" font-size="8">No</text>
    <line x1="225" y1="92" x2="270" y2="80" stroke="#334155"/><text x="242" y="82" font-size="8" fill="#dc2626">Yes</text>
    <line x1="225" y1="102" x2="270" y2="112" stroke="#334155"/><text x="242" y="114" font-size="8">No</text>
    <rect x="270" y="4" width="150" height="22" rx="3" fill="#fff" stroke="#475569"/><text x="345" y="19" text-anchor="middle" font-size="9">手当て 8,000円 + 5,000円</text>
    <rect x="270" y="34" width="150" height="22" rx="3" fill="#fff" stroke="#475569"/><text x="345" y="49" text-anchor="middle" font-size="9">手当て 8,000円</text>
    <rect x="270" y="68" width="150" height="22" rx="3" fill="#fff" stroke="#475569"/><text x="345" y="83" text-anchor="middle" font-size="9">手当て 5,000円</text>
    <rect x="270" y="98" width="150" height="22" rx="3" fill="#fff" stroke="#475569"/><text x="345" y="113" text-anchor="middle" font-size="9">手当てなし</text>
  </svg>`,

        qcTools: `<svg viewBox="0 0 500 265" width="480">
    <!-- Pareto -->
    <text x="85" y="14" text-anchor="middle" font-size="10" font-weight="700">パレート図 + ABC分析</text>
    <line x1="20" y1="90" x2="155" y2="90" stroke="#334155"/><line x1="20" y1="90" x2="20" y2="22" stroke="#334155"/>
    <rect x="26" y="40" width="16" height="50" fill="#f87171"/><rect x="46" y="62" width="16" height="28" fill="#f87171"/>
    <rect x="66" y="75" width="16" height="15" fill="#f87171"/><rect x="86" y="81" width="16" height="9" fill="#fca5a5"/>
    <rect x="106" y="84" width="16" height="6" fill="#fca5a5"/><rect x="126" y="86" width="16" height="4" fill="#fecaca"/>
    <polyline points="34,58 54,42 74,34 94,29 114,26 134,24" fill="none" stroke="#dc2626" stroke-width="1.5"/>
    <text x="50" y="102" font-size="8" font-weight="700">A群(70%)</text><text x="95" y="102" font-size="8">B群</text><text x="125" y="102" font-size="8">C群</text>

    <!-- Fishbone -->
    <text x="330" y="14" text-anchor="middle" font-size="10" font-weight="700">特性要因図 (Xương cá / 4M)</text>
    <line x1="185" y1="62" x2="410" y2="62" stroke="#dc2626" stroke-width="2"/>
    <rect x="410" y="50" width="80" height="24" rx="4" fill="#fee2e2" stroke="#dc2626"/><text x="450" y="66" text-anchor="middle" font-size="9" font-weight="700">品質悪化(特性)</text>
    <line x1="220" y1="28" x2="255" y2="62" stroke="#dc2626"/><text x="220" y="24" text-anchor="middle" font-size="8">作業方法(要因)</text>
    <line x1="330" y1="28" x2="365" y2="62" stroke="#dc2626"/><text x="330" y="24" text-anchor="middle" font-size="8">材料(要因)</text>
    <line x1="220" y1="96" x2="255" y2="62" stroke="#dc2626"/><text x="220" y="106" text-anchor="middle" font-size="8">設備(要因)</text>
    <line x1="330" y1="96" x2="365" y2="62" stroke="#dc2626"/><text x="330" y="106" text-anchor="middle" font-size="8">作業員(要因)</text>

    <!-- Control Chart -->
    <text x="115" y="132" text-anchor="middle" font-size="10" font-weight="700">管理図 (Biểu đồ kiểm soát)</text>
    <line x1="25" y1="145" x2="215" y2="145" stroke="#dc2626" stroke-dasharray="4,2"/><text x="22" y="142" font-size="7">UCL</text>
    <line x1="25" y1="175" x2="215" y2="175" stroke="#475569"/><text x="22" y="172" font-size="7">CL</text>
    <line x1="25" y1="205" x2="215" y2="205" stroke="#dc2626" stroke-dasharray="4,2"/><text x="22" y="202" font-size="7">LCL</text>
    <polyline points="35,165 55,180 75,160 95,138 115,182 130,185 145,188 160,183 175,192 190,187 205,190" fill="none" stroke="#475569"/>
    <circle cx="95" cy="138" r="4" fill="#dc2626"/><circle cx="190" cy="187" r="4" fill="#dc2626"/><circle cx="205" cy="190" r="4" fill="#dc2626"/>
    <text x="120" y="220" text-anchor="middle" font-size="8" fill="#dc2626">限界外(1点) + 中心線片側6点連続(7,8点目)</text>

    <!-- PERT Arrow Diagram -->
    <text x="370" y="132" text-anchor="middle" font-size="10" font-weight="700">アローダイアグラム (PERT)</text>
    <circle cx="265" cy="195" r="10" fill="#fff" stroke="#334155"/><circle cx="325" cy="195" r="10" fill="#fff" stroke="#334155"/>
    <circle cx="370" cy="155" r="10" fill="#fff" stroke="#334155"/><circle cx="415" cy="195" r="10" fill="#fff" stroke="#334155"/><circle cx="475" cy="195" r="10" fill="#fff" stroke="#334155"/>
    <line x1="275" y1="195" x2="315" y2="195" stroke="#1e293b" stroke-width="1.5"/><text x="295" y="213" text-anchor="middle" font-size="8">作業A(5日)</text>
    <line x1="333" y1="188" x2="362" y2="162" stroke="#1e293b" stroke-width="1.5"/><text x="333" y="170" font-size="8">B(3日)</text>
    <line x1="335" y1="195" x2="405" y2="195" stroke="#1e293b" stroke-width="1.5"/><text x="370" y="213" text-anchor="middle" font-size="8">作業C(5日)</text>
    <line x1="378" y1="162" x2="407" y2="188" stroke="#1e293b" stroke-width="1.5"/><text x="400" y="170" font-size="8">D(4日)</text>
    <line x1="425" y1="195" x2="465" y2="195" stroke="#1e293b" stroke-width="1.5"/><text x="445" y="213" text-anchor="middle" font-size="8">作業E(2日)</text>

    <!-- OC Curve -->
    <text x="115" y="242" text-anchor="middle" font-size="9" font-weight="700">OC曲線: 不良率 p1以下→合格率L1以上</text>
    <text x="370" y="242" text-anchor="middle" font-size="9" font-weight="700">PDPC: 進捗遅延 → 問題点抽出/増員 → 開発 → 納品</text>
  </svg>`,

        bepGraph: `<svg viewBox="0 0 380 200" width="360">
    <line x1="45" y1="170" x2="345" y2="170" stroke="#1e293b" stroke-width="1.5"/>
    <line x1="45" y1="170" x2="45" y2="20" stroke="#1e293b" stroke-width="1.5"/>
    <text x="20" y="25" font-size="10">金額</text><text x="315" y="185" font-size="10">売上数量</text>
    <!-- Fixed cost: y=145 -->
    <line x1="45" y1="145" x2="320" y2="145" stroke="#64748b" stroke-dasharray="4,2"/>
    <text x="322" y="148" font-size="9">固定費 (10万円)</text>
    <!-- Total cost: (45,145) to (310,60) -->
    <line x1="45" y1="145" x2="310" y2="60" stroke="#2563eb" stroke-width="2"/>
    <text x="312" y="64" font-size="9" fill="#2563eb">総費用</text>
    <!-- Sales: (45,170) to (310,35) -->
    <line x1="45" y1="170" x2="310" y2="35" stroke="#dc2626" stroke-width="2.5"/>
    <text x="312" y="38" font-size="9" fill="#dc2626" font-weight="700">売上高 (100万円)</text>
    <!-- BEP intersection approx x=177, y=103 -->
    <circle cx="177" cy="103" r="5" fill="#dc2626"/>
    <line x1="177" y1="103" x2="177" y2="170" stroke="#dc2626" stroke-dasharray="3,2"/>
    <line x1="45" y1="103" x2="177" y2="103" stroke="#dc2626" stroke-dasharray="3,2"/>
    <text x="145" y="88" font-size="10" font-weight="700" fill="#b91c1c">損益分岐点 (50万円)</text>
    <text x="105" y="158" font-size="9" fill="#64748b">損失ゾーン</text>
    <text x="240" y="55" font-size="9" fill="#15803d" font-weight="700">利益 (10万円)</text>
  </svg>`,

        ipTree: `<svg viewBox="0 0 460 170" width="440">
    <rect x="10" y="65" width="95" height="36" rx="6" fill="#dc2626"/><text x="57" y="87" text-anchor="middle" font-size="11" fill="#fff" font-weight="700">知的財産権</text>
    <line x1="105" y1="83" x2="135" y2="42" stroke="#64748b" stroke-width="1.5"/>
    <line x1="105" y1="83" x2="135" y2="124" stroke="#64748b" stroke-width="1.5"/>
    <rect x="135" y="18" width="160" height="48" rx="6" fill="#fef2f2" stroke="#dc2626"/>
    <text x="215" y="35" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">著作権 (権利登録: 不要)</text>
    <text x="215" y="52" text-anchor="middle" font-size="9">死後70年 / プログラム・Web・映画</text>
    <rect x="315" y="12" width="130" height="24" rx="4" fill="#fca5a5"/><text x="380" y="28" text-anchor="middle" font-size="10" font-weight="700">著作者人格権</text>
    <rect x="315" y="42" width="130" height="24" rx="4" fill="#fca5a5"/><text x="380" y="58" text-anchor="middle" font-size="10" font-weight="700">著作財産権</text>

    <rect x="135" y="100" width="160" height="48" rx="6" fill="#f3f4f6" stroke="#374151"/>
    <text x="215" y="117" text-anchor="middle" font-size="11" font-weight="700">産業財産権 (登録: 必要)</text>
    <text x="215" y="134" text-anchor="middle" font-size="9">10年〜25年 / 発明・デザイン・商標</text>
    <rect x="315" y="80" width="130" height="20" rx="4" fill="#e5e7eb"/><text x="380" y="94" text-anchor="middle" font-size="9">特許権 (出願から20年)</text>
    <rect x="315" y="103" width="130" height="20" rx="4" fill="#e5e7eb"/><text x="380" y="117" text-anchor="middle" font-size="9">実用新案権 (10年)</text>
    <rect x="315" y="126" width="130" height="20" rx="4" fill="#e5e7eb"/><text x="380" y="140" text-anchor="middle" font-size="9">意匠権 (25年)</text>
    <rect x="315" y="149" width="130" height="20" rx="4" fill="#e5e7eb"/><text x="380" y="163" text-anchor="middle" font-size="9">商標権 (10年・更新可)</text>
  </svg>`,

        dispatchVsContract: `<svg viewBox="0 0 470 130" width="450">
    <text x="115" y="16" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">労働者派遣契約 (Phái cử)</text>
    <rect x="20" y="26" width="75" height="26" rx="4" fill="#fee2e2" stroke="#dc2626"/><text x="57" y="43" text-anchor="middle" font-size="10">派遣元</text>
    <rect x="135" y="26" width="75" height="26" rx="4" fill="#fee2e2" stroke="#dc2626"/><text x="172" y="43" text-anchor="middle" font-size="10">派遣先</text>
    <rect x="77" y="92" width="75" height="26" rx="4" fill="#fff" stroke="#334155"/><text x="115" y="109" text-anchor="middle" font-size="10">労働者</text>
    <line x1="95" y1="39" x2="135" y2="39" stroke="#334155"/><text x="115" y="34" text-anchor="middle" font-size="8">派遣契約</text>
    <line x1="57" y1="52" x2="95" y2="92" stroke="#334155"/><text x="48" y="76" font-size="8">雇用契約</text>
    <line x1="172" y1="52" x2="135" y2="92" stroke="#dc2626" stroke-width="1.5"/><text x="180" y="76" font-size="8" fill="#dc2626" font-weight="700">指揮命令関係</text>

    <text x="355" y="16" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">請負契約 (Thầu khoán)</text>
    <rect x="260" y="26" width="75" height="26" rx="4" fill="#dbeafe" stroke="#1d4ed8"/><text x="297" y="43" text-anchor="middle" font-size="10">請負事業者</text>
    <rect x="375" y="26" width="75" height="26" rx="4" fill="#dbeafe" stroke="#1d4ed8"/><text x="412" y="43" text-anchor="middle" font-size="10">注文者</text>
    <rect x="260" y="92" width="75" height="26" rx="4" fill="#fff" stroke="#334155"/><text x="297" y="109" text-anchor="middle" font-size="10">労働者</text>
    <line x1="335" y1="39" x2="375" y2="39" stroke="#334155"/><text x="355" y="34" text-anchor="middle" font-size="8">請負契約</text>
    <line x1="297" y1="52" x2="297" y2="92" stroke="#1d4ed8" stroke-width="1.5"/>
    <text x="370" y="76" font-size="8" fill="#1d4ed8">雇用＋指揮命令(注文者から指示×)</text>
  </svg>`,

        codesSvg: `<svg viewBox="0 0 430 105" width="410">
    <text x="105" y="16" text-anchor="middle" font-size="10" font-weight="700">JANコード (1次元コード / 13桁)</text>
    <rect x="30" y="24" width="150" height="55" fill="#fff" stroke="#cbd5e1"/>
    <g fill="#111827">
      <rect x="40" y="28" width="2" height="40"/><rect x="44" y="28" width="2" height="40"/>
      <rect x="50" y="28" width="4" height="36"/><rect x="57" y="28" width="2" height="36"/><rect x="63" y="28" width="5" height="36"/>
      <rect x="72" y="28" width="3" height="36"/><rect x="78" y="28" width="2" height="36"/><rect x="84" y="28" width="4" height="36"/>
      <rect x="92" y="28" width="2" height="40"/><rect x="96" y="28" width="2" height="40"/>
      <rect x="102" y="28" width="5" height="36"/><rect x="110" y="28" width="2" height="36"/><rect x="116" y="28" width="3" height="36"/>
      <rect x="123" y="28" width="4" height="36"/><rect x="131" y="28" width="2" height="36"/><rect x="137" y="28" width="4" height="36"/>
      <rect x="145" y="28" width="2" height="40"/><rect x="149" y="28" width="2" height="40"/>
    </g>
    <text x="105" y="75" text-anchor="middle" font-size="8" font-family="monospace">4 912345 123459</text>
    <text x="105" y="95" text-anchor="middle" font-size="8" fill="#475569">国2桁 + メーカ5桁 + 商品5桁 + チェック1桁</text>

    <text x="320" y="16" text-anchor="middle" font-size="10" font-weight="700">QRコード (2次元コード)</text>
    <rect x="285" y="24" width="62" height="62" fill="#fff" stroke="#cbd5e1"/>
    <rect x="290" y="29" width="14" height="14" fill="none" stroke="#111827" stroke-width="3"/><rect x="295" y="34" width="4" height="4" fill="#111827"/>
    <rect x="328" y="29" width="14" height="14" fill="none" stroke="#111827" stroke-width="3"/><rect x="333" y="34" width="4" height="4" fill="#111827"/>
    <rect x="290" y="67" width="14" height="14" fill="none" stroke="#111827" stroke-width="3"/><rect x="295" y="72" width="4" height="4" fill="#111827"/>
    <rect x="310" y="35" width="5" height="5"/><rect x="318" y="45" width="6" height="6"/><rect x="308" y="53" width="8" height="4"/>
    <rect x="320" y="59" width="5" height="8"/><rect x="332" y="55" width="7" height="7"/><rect x="312" y="68" width="10" height="5"/>
    <text x="320" y="98" text-anchor="middle" font-size="8" fill="#475569">3箇所の切り出しシンボル (360度高速読取)</text>
  </svg>`,
      };

      // ============================================================
      // 3. COMPLETE TEXTBOOK CONTENT (pp. 451 - 504)
      // ============================================================
      const htmlParts = [];

      // ---------------- PART 9-1 ----------------
      htmlParts.push(`<div class="part-banner" id="part-9-1">
  <div class="part-num">9-1</div>
  <div>
    <h2><ruby>企業活動<rt>きぎょうかつどう</rt></ruby></h2>
    <span class="vi-sub">Phần 9-1: Hoạt động doanh nghiệp (p.451 – p.479)</span>
  </div>
</div>`);

      // 9-1-1: p.451-452
      htmlParts.push(
        block(
          "p.451–452",
          secHead(
            "9-1-1 {経営|けいえい}・{組織論|そしきろん}",
            "9-1-1 Lý luận quản trị và tổ chức",
            "sec-9-1-1",
          ) +
            bi(
              "{業務|ぎょうむ}の{問題|もんだい}を{把握|はあく}・{解決|かいけつ}し、{円滑|えんかつ}に{業務活動|ぎょうむかつどう}を{進|すす}めるためには、{企業|きぎょう}の{活動内容|かつどうないよう}や{目的|もくてき}、{法令|ほうれい}など、{企業|きぎょう}の{概要|がいよう}を{理解|りかい}することが{重要|じゅうよう}です。",
              "Để nắm bắt, giải quyết các vấn đề nghiệp vụ và thúc đẩy hoạt động kinh doanh trôi chảy, việc hiểu khái quát về doanh nghiệp như nội dung hoạt động, mục đích và pháp lệnh là rất quan trọng.",
            ) +
            hNum(
              1,
              "{企業活動|きぎょうかつどう}",
              "1. Hoạt động doanh nghiệp",
            ) +
            bi(
              "{企業活動|きぎょうかつどう}を{行|おこな}うにあたって、{企業|きぎょう}の{存在意義|そんざいいぎ}や{価値観|かちかん}を{明確|めいかく}にすることが{重要|じゅうよう}です。これが{明確|めいかく}になっていないと、どの{方向|ほうこう}に{向|む}かって{企業活動|きぎょうかつどう}をすればよいのか{曖昧|あいまい}になってしまいます。{全社員|ぜんしゃいん}がそれぞれ{一生懸命|いっしょうけんめい}に{努力|どりょく}しても、その{方向|ほうこう}が{間違|まちが}っていたのでは、{効率的|こうりつてき}な{業務|ぎょうむ}を{行|おこな}うことはできません。<br>{企業|きぎょう}が{目指|めざ}す{目標|もくひょう}や{責任|せきにん}について{理解|りかい}することが、{円滑|えんかつ}な{企業活動|きぎょうかつどう}につながっていきます。",
              "Khi thực hiện hoạt động doanh nghiệp, việc làm rõ ý nghĩa tồn tại và hệ giá trị của doanh nghiệp rất quan trọng. Nếu điều này không rõ ràng, phương hướng hoạt động sẽ bị mơ hồ. Dù toàn thể nhân viên cố gắng hết sức nhưng đi sai hướng thì không thể làm việc hiệu quả. Hiểu rõ mục tiêu và trách nhiệm mà doanh nghiệp hướng tới sẽ dẫn đến hoạt động doanh nghiệp suôn sẻ.",
            ) +
            hSub(
              "(1) {企業理念|きぎょうりねん}と{企業目標|きぎょうもくひょう}",
              "(1) Triết lý doanh nghiệp và Mục tiêu doanh nghiệp",
            ) +
            bi(
              "{企業活動|きぎょうかつどう}の{目的|もくてき}は{利益|りえき}を{上|あ}げることと、{社会|しゃかい}に{貢献|こうけん}することです。そのため、{多|おお}くの{企業|きぎょう}が「{企業理念|きぎょうりねん}」や「{企業目標|きぎょうもくひょう}」を{掲|かか}げて{活動|かつどう}をしています。この{企業理念|きぎょうりねん}と{企業目標|きぎょうもくひょう}は、{基本的|きほんてき}に{変化|へんか}することのない{普遍的|ふへんてき}な{理想|りそう}といえます。<br>ところが、{社会環境|しゃかいかんきょう}や{技術|ぎじゅつ}など、{企業|きぎょう}を{取|と}り{巻|ま}く{環境|かんきょう}は{大|おお}きく{変化|へんか}しています。{企業理念|きぎょうりねん}や{企業目標|きぎょうもくひょう}を{達成|たっせい}するためには、{長期的|ちょうきてき}な{視点|してん}で{変化|へんか}に{適応|てきおう}するための{能力|のうりょく}を{作|つく}り{出|だ}していくことが{重要|じゅうよう}です。",
              'Mục đích của hoạt động doanh nghiệp là tạo ra lợi nhuận và đóng góp cho xã hội. Do đó, nhiều doanh nghiệp hoạt động với "Triết lý doanh nghiệp" và "Mục tiêu doanh nghiệp" mang tính lý tưởng phổ quát, về cơ bản không thay đổi. Tuy nhiên, môi trường xung quanh như xã hội và công nghệ biến đổi rất lớn, nên cần rèn luyện năng lực thích ứng với sự thay đổi theo góc nhìn dài hạn.',
            ) +
            hSub("(2) CSR", "(2) Trách nhiệm xã hội của doanh nghiệp (CSR)") +
            bi(
              "「CSR」とは、{企業|きぎょう}が{社会|しゃかい}に{対|たい}して{果|は}たすべき{責任|せきにん}を{意味|いみ}します。{多|おお}くの{企業|きぎょう}がWebページを{通|つう}じてCSRに{対|たい}する{考|かんが}え{方|かた}やCSR{報告書|ほうこくしょ}を{開示|かいじ}し、{社会|しゃかい}の{関心|かんしん}や{利害関係者|りがいかんけいしゃ}の{信頼|しんらい}を{得|え}ようとしています。<br>{企業|きぎょう}は、{利益|りえき}を{追求|ついきゅう}するだけでなく、すべての{利害関係者|りがいかんけいしゃ}の{視点|してん}でビジネスを{創造|そうぞう}していく{必要|ひつよう}があります。“{企業市民|きぎょうしみん}”という{言葉|ことば}があるように、{社会|しゃかい}の{一員|いちいん}としての{行動|こうどう}が{求|もと}められています。それが、{社会|しゃかい}の{信頼|しんらい}を{獲得|かくとく}し、{新|あら}たな{企業価値|きぎょうかち}を{生|う}むことにつながるのです。<br>{不正|ふせい}のない{企業活動|きぎょうかつどう}の{遂行|すいこう}、{法制度|ほうせいど}の{遵守|じゅんしゅ}、{製品|せいひん}やサービスの{提供|ていきょう}による{利便性|りべんせい}や{安全性|あんぜんせい}の{実現|じつげん}などは、{最|もっと}も{基本的|きほんてき}な{責任|せきにん}です。さらに{社会|しゃかい}に{対|たい}してどのように{貢献|こうけん}していくべきかを{追求|ついきゅう}し、「グリーンIT」などの{環境|かんきょう}への{配慮|はいりょ}、{社会福祉活動|しゃかいふくしかつどう}の{推進|すいしん}、{地域社会|ちいきしゃかい}との{連携|れんけい}なども{含|ふく}めてCSRととらえるべき{時代|じだい}になりつつあります。<br>「グリーンIT」とは、PCやサーバ、ネットワークなどの{情報通信機器|じょうほうつうしんきき}の{省エネ|しょうえね}や{資源|しげん}の{有効利用|ゆうこうりよう}だけでなく、それらの{機器|きき}を{利用|りよう}することによって{社会全体|しゃかいぜんたい}の{省エネ|しょうえね}を{推進|すいしん}し、{環境|かんきょう}を{保護|ほご}していくという{考|かんが}え{方|かた}のことです。{例|たと}えば、Web{会議|かいぎ}システムを{導入|どうにゅう}して{出張|しゅっちょう}を{減|へ}らし、{社会全体|しゃかいぜんたい}の{二酸化炭素|にさんかたんそ}(CO₂)の{排出量削減|はいしゅつりょうさくげん}につなげるなど、{環境保護|かんきょうほご}と{経済成長|けいざいせいちょう}の{両立|りょうりつ}を{目指|めざ}します。",
              '"CSR" nghĩa là trách nhiệm mà doanh nghiệp phải thực hiện đối với xã hội. Doanh nghiệp không chỉ theo đuổi lợi nhuận mà cần hành động như một "công dân doanh nghiệp", tuân thủ pháp luật, đảm bảo an toàn sản phẩm, đồng thời quan tâm đến môi trường như "Green IT" (tiết kiệm năng lượng cho thiết bị CNTT và dùng CNTT để giảm CO₂ như họp trực tuyến nhằm giảm công tác), thúc đẩy phúc lợi và gắn kết cộng đồng.',
            ) +
            hSub(
              "(3) {所有|しょゆう}と{経営|けいえい}の{分離|ぶんり}",
              "(3) Tách bạch giữa Sở hữu và Điều hành",
            ) +
            bi(
              "「{所有|しょゆう}と{経営|けいえい}の{分離|ぶんり}」とは、{企業|きぎょう}を{所有|しょゆう}する{株主|かぶぬし}と、{経営|けいえい}を{執行|しっこう}する{経営者|けいえいしゃ}で、{役割|やくわり}を{分離|ぶんり}する{原則|げんそく}のことです。<br>{日本|にほん}の{株式会社|かぶしきがいしゃ}において、{経営|けいえい}の{意思|いし}を{決定|けってい}する{場|ば}が「{株主総会|かぶぬしそうかい}」です。{業務執行|ぎょうむしっこう}の{意思決定|いしけってい}をするのは「{取締役会|とりしまりやくかい}」で、その{中|なか}から{代表取締役|だいひょうとりしまりやく}が{選任|せんにん}されます。{代表取締役|だいひょうとりしまりやく}は、{経営執行担当者|けいえいしっこうたんとうしゃ}となり、{会社|かいしゃ}を{対外的|たいがいてき}に{代表|だいひょう}しているとともに{経営|けいえい}の{最高責任者|さいこうせきにんしゃ}でもあります。このように、{所有|しょゆう}と{経営|けいえい}の{分離|ぶんり}とは、{取締役|とりしまりやく}が{分離|ぶんり}される{原則|げんそく}のことをいいます。<br>{企業活動|きぎょうかつどう}を{行|おこな}うにあたって、{経営|けいえい}と、{株主|かぶぬし}や{投資家|とうしか}などの{利害関係者|りがいかんけいしゃ}との{信頼関係|しんらいかんけい}の{構築|こうちく}や、{経営|けいえい}の{透明性|とうめいせい}を{高|たか}めることが{求|もと}められています。",
              '"Tách bạch sở hữu và điều hành" là nguyên tắc phân tách vai trò giữa cổ đông (người sở hữu) và nhà quản lý (người điều hành). Tại công ty cổ phần Nhật Bản, Đại hội đồng cổ đông là nơi quyết định ý chí quản trị; Hội đồng quản trị quyết định điều hành nghiệp vụ và bầu ra Giám đốc đại diện (代表取締役). Điều này đòi hỏi phải nâng cao tính minh bạch và xây dựng lòng tin với các bên liên quan.',
            ) +
            hSub(
              "(4) ゴーイングコンサーン",
              "(4) Hoạt động liên tục (Going Concern)",
            ) +
            bi(
              "「ゴーイングコンサーン」とは、“{企業|きぎょう}が{永遠|えいえん}に{継続|けいぞく}する”ということを{前提|ぜんてい}とすることです。「{継続的事業体|けいぞくてきじぎょうたい}」ともいいます。ゴーイングコンサーンでは、{企業|きぎょう}が{継続|けいぞく}する{責任|せきにん}を{負|お}い、{継続|けいぞく}していくための{経営戦略|けいえいせんりゃく}を{立|た}てることが{重要|じゅうよう}だと{考|かんが}えられています。{例|たと}えば、{今|いま}までの{技術|ぎじゅつ}を{活|い}かしながら{新|あたら}しい{分野|ぶんや}に{参入|さんにゅう}するなど、{企業目的|きぎょうもくひょう}を{多様化|たようか}・{多角化|たかくか}させることで、ゴーイングコンサーンを{目指|めざ}す{場合|ばあい}もあります。また、ゴーイングコンサーンを{目指|めざ}す{上|うえ}で、「BCP」や「コーポレートガバナンス」への{積極的|せっきょくてき}な{取|と}り{組|く}みが{求|もと}められています。",
              '"Going Concern" (Doanh nghiệp hoạt động liên tục) giả định rằng doanh nghiệp sẽ tồn tại vĩnh viễn. Doanh nghiệp có trách nhiệm duy trì hoạt động thông qua đa dạng hóa/mở rộng lĩnh vực, đồng thời cần tích cực triển khai "BCP" và "Quản trị doanh nghiệp (Corporate Governance)".',
            ) +
            hBul("●BCP", "● Kế hoạch duy trì hoạt động kinh doanh (BCP)") +
            bi(
              "「BCP」とは、{何|なん}らかのリスクが{発生|はっせい}した{場合|ばあい}でも、{企業|きぎょう}が{安定|あんてい}して{事業|じぎょう}を{継続|けいぞく}するために、{事前|じぜん}に{設定|せってい}しておく{計画|けいかく}のことです。「{事業継続計画|じぎょうけいぞくけいかく}」ともいいます。<br>{自然災害|しぜんさいがい}や{事故|じこ}に{遭遇|そうぐう}すると、{情報|じょうほう}システムが{壊滅的|かいめつてき}なダメージを{受|う}け、{事業|じぎょう}が{継続|けいぞく}できなくなる{恐|おそ}れがあります。そこで、{地震|じしん}や{洪水|こうずい}、{火災|かさい}やテロなどのリスクを{想定|そうてい}し、{各|かく}リスクの{影響|えいきょう}を{分析|ぶんせき}します。その{上|うえ}で、{重要|じゅうよう}な{事業|じぎょう}を{選定|せんてい}し、{事業|じぎょう}を{継続|けいぞく}させるための{計画|けいかく}と{体制|たいせい}を{整備|せいび}します。また、{計画|けいかく}や{体制|たいせい}を{見直|みなお}し、{改善|かいぜん}し{続|つづ}けることも{必要|ひつよう}とされています。",
              '"BCP" (Business Continuity Plan) là kế hoạch thiết lập trước để doanh nghiệp tiếp tục kinh doanh ổn định ngay cả khi xảy ra rủi ro (động đất, lũ lụt, hỏa hoạn, khủng bố...). Doanh nghiệp phân tích ảnh hưởng từng rủi ro, chọn các nghiệp vụ trọng yếu, lập kế hoạch/bộ máy duy trì và liên tục rà soát cải thiện.',
            ) +
            hBul(
              "●コーポレートガバナンス",
              "● Quản trị doanh nghiệp (Corporate Governance)",
            ) +
            bi(
              "「コーポレートガバナンス」とは、{企業活動|きぎょうかつどう}を{監視|かんし}し、{経営|けいえい}の{透明性|とうめいせい}や{健全性|けんぜんせい}をチェックしたり、{経営者|けいえいしゃ}や{組織|そしき}による{不祥事|ふしょうじ}を{防止|ぼうし}したりする{仕組|しく}みのことです。<br>{企業|きぎょう}や{官公庁|かんこうちょう}による{不祥事|ふしょうじ}が{相次|あいつ}いで{発生|はっせい}していることから、{適切|てきせつ}な{社外取締役|しゃがいとりしまりやく}の{選任|せんにん}や、{情報開示体制|じょうほうかいじたいせい}の{強化|きょうか}、{監査部門|かんさぶもん}の{増強|ぞうきょう}などを{行|おこな}って、{企業|きぎょう}を{統治|とうち}する{必要|ひつよう}があります。<br>コーポレートガバナンスの{主|おも}な{目的|もくひょう}は、{次|つぎ}のとおりです。",
              '"Corporate Governance" là cơ chế giám sát hoạt động doanh nghiệp, kiểm tra tính minh bạch, lành mạnh và ngăn ngừa bê bối của lãnh đạo/tổ chức (qua việc bổ nhiệm giám đốc độc lập bên ngoài, tăng cường công bố thông tin và bộ phận kiểm toán). Mục đích chính gồm:',
            ) +
            redBox([
              [
                "{経営者|けいえいしゃ}の{私利私欲|しりしよく}による{暴走|ぼうそう}をチェックし、{阻止|そし}する。",
                "Kiểm tra và ngăn chặn sự lạm quyền vì tư lợi của người điều hành.",
              ],
              [
                "{組織|そしき}ぐるみの{違法行為|いほうこうい}をチェックし、{阻止|そし}する。",
                "Kiểm tra và ngăn chặn các hành vi phạm pháp mang tính hệ thống của tổ chức.",
              ],
              [
                "{経営|けいえい}の{透明性|とうめいせい}、{健全性|けんぜんせい}、{遵法性|じゅんぽうせい}を{確保|かくほ}する。",
                "Đảm bảo tính minh bạch, lành mạnh và tuân thủ pháp luật trong điều hành.",
              ],
              [
                "{利害関係者|りがいかんけいしゃ}への{説明責任|せつめいせきにん}を{徹底|てってい}する。",
                "Triệt để thực hiện trách nhiệm giải trình với các bên liên quan.",
              ],
              [
                "{迅速|じんそく}かつ{適切|てきせつ}に{情報開示|じょうほうかいじ}する。",
                "Công bố thông tin nhanh chóng và phù hợp.",
              ],
              [
                "{経営者|けいえいしゃ}ならびに{各層|かくそう}の{経営管理者|けいえいかんりしゃ}の{責任|せきにん}を{明確|めいかく}にする。",
                "Làm rõ trách nhiệm của người điều hành và các cấp quản lý.",
              ],
            ]),

          // Refs for p.451-452
          refCard(
            "{経営資源|けいえいしげん}",
            "Nguồn lực quản trị",
            "{企業経営|きぎょうけいえい}に{欠|か}かせない{要素|ようそ}のことで、{次|つぎ}の4つの{資源|しげん}がある。" +
              tbl(
                [
                  ["{資源|しげん}", "Nguồn lực"],
                  ["{説明|せつめい}", "Giải thích"],
                ],
                [
                  [
                    "ヒト",
                    [
                      "{社員|しゃいん}({人材|じんざい})のこと。すべての{企業活動|きぎょうかつどう}において、{最|もっと}も{重要|じゅうよう}な{資源|しげん}といえる。",
                      "Nhân viên (nhân lực). Nguồn lực quan trọng nhất trong mọi hoạt động.",
                    ],
                  ],
                  [
                    "モノ",
                    [
                      "{製品|せいひん}や{商品|しょうひん}のこと。{企業活動|きぎょうかつどう}に{不可欠|ふかけつ}な、{生産設備|せいさんせつび}、コンピュータ、プリンター、コピー{機|き}なども{含|ふく}む。",
                      "Sản phẩm, hàng hóa, thiết bị sản xuất, máy tính, máy in...",
                    ],
                  ],
                  [
                    "カネ",
                    [
                      "{資金|しきん}のこと。ヒトを{確保|かくほ}するにも、モノを{買|か}うにも{作|つく}るにも、カネが{必要|ひつよう}である。",
                      "Tiền vốn. Cần thiết để tuyển người, mua hoặc sản xuất vật tư.",
                    ],
                  ],
                  [
                    "{情報|じょうほう}",
                    [
                      "{正確|せいかく}な{判断|はんだん}を{下|くだ}し、{競争力|きょうそうりょく}を{持|も}つための{資料|しりょう}やデータのこと。",
                      "Tài liệu, dữ liệu để phán đoán chính xác và tạo năng lực cạnh tranh.",
                    ],
                  ],
                ],
              ),
            "4 yếu tố thiết yếu trong quản trị doanh nghiệp: Nhân lực (Hito), Vật lực (Mono), Tài lực (Kane) và Thông tin (Jouhou).",
          ) +
            refCard(
              "コーポレートアイデンティティ (CI)",
              "Nhận diện doanh nghiệp (CI)",
              "{企業|きぎょう}の{特徴|とくちょう}や{個性|こせい}を{明確|めいかく}に{提示|ていじ}し、{統一|とういつ}されたイメージで{社会|しゃかい}が{認識|にんしき}できるように{働|はたら}きかけること。{例|たと}えば、{社名|しゃめい}、ブランド{名|めい}、ロゴ、{企業|きぎょう}カラーなどを{統一|とういつ}されたデザインにすることで、{社会|しゃかい}における{企業|きぎょう}のイメージを{形成|けいせい}していくことができる。",
              "Thể hiện rõ nét đặc trưng, cá tính doanh nghiệp bằng hình ảnh thống nhất (tên công ty, thương hiệu, logo, màu sắc nhận diện...).",
            ) +
            refCard(
              "コーポレートブランド",
              "Thương hiệu doanh nghiệp",
              "{企業|きぎょう}のブランドのこと。{企業|きぎょう}のイメージや{信頼度|しんらいど}を{表|あらわ}し、{競争優位|きょうそうゆうい}を{確立|かくりつ}する{重要|じゅうよう}な{役割|やくわり}を{持|も}つ。",
              "Thương hiệu của công ty, thể hiện hình ảnh và độ tin cậy, đóng vai trò quan trọng tạo lợi thế cạnh tranh.",
            ) +
            refCard(
              "CSR",
              "CSR",
              "「Corporate Social Responsibility」の{略|りゃく}。{日本語|にほんご}では「{企業|きぎょう}の{社会的責任|しゃかいてきせきにん}」の{意味|いみ}。",
              "Viết tắt của Corporate Social Responsibility (Trách nhiệm xã hội của doanh nghiệp).",
            ) +
            refCard(
              "グリーンIT",
              "Green IT",
              "「Green by IT」の{略|りゃく}。",
              'Viết tắt của "Green by IT" (Xanh hóa nhờ CNTT).',
            ) +
            refCard(
              "SRI",
              "Đầu tư có trách nhiệm xã hội (SRI)",
              "{社会|しゃかい}に{貢献|こうけん}するために{行|おこな}う{投資|とうし}のこと。「{社会的責任投資|しゃかいてきせきにんとうし}」ともいう。「Socially Responsible Investment」の{略|りゃく}。",
              "Khoản đầu tư nhằm đóng góp cho xã hội (Socially Responsible Investment).",
            ) +
            refCard(
              "IR",
              "Quan hệ nhà đầu tư (IR)",
              "{投資家向|とうしかむ}けの{広報活動|こうほうかつどう}のこと。{経営戦略|けいえいせんりゃく}や{財務状況|ざいむじょうきょう}などの{情報|じょうほう}を、{自発的|じはつてき}に{広|ひろ}く{公開|こうかい}することが{求|もと}められている。「Investor Relations」の{略|りゃく}。",
              "Hoạt động quan hệ công chúng dành cho nhà đầu tư, tự nguyện công khai chiến lược và tình hình tài chính.",
            ) +
            refCard(
              "BCP",
              "BCP",
              "「Business Continuity Plan」の{略|りゃく}。",
              "Viết tắt của Business Continuity Plan (Kế hoạch duy trì hoạt động kinh doanh).",
            ) +
            refCard(
              "コーポレートガバナンス",
              "Corporate Governance",
              "{日本語|にほんご}では「{企業統治|きぎょうとうち}」の{意味|いみ}。",
              'Nghĩa tiếng Việt là "Quản trị doanh nghiệp".',
            ) +
            refCard(
              "レピュテーションリスク",
              "Rủi ro danh tiếng",
              "{企業|きぎょう}や{組織|そしき}に{悪|わる}い{評判|ひょうばん}・{評価|ひょうか}が{広|ひろ}まることにより、{企業|きぎょう}や{組織|そしき}の{信用|しんよう}が{失|うしな}われ、{業績|ぎょうせき}が{悪化|あっか}するリスクのこと。「レピュテーション」とは、{評判|ひょうばん}や{評価|ひょうか}を{意味|いみ}する。",
              "Rủi ro mất uy tín và sụt giảm kết quả kinh doanh do tin xấu, đánh giá tiêu cực lan rộng.",
            ),
        ),
      );

      // p.453-454
      htmlParts.push(
        block(
          "p.453–454",
          hNum(2, "{経営管理|けいえいかんり}", "2. Quản trị kinh doanh") +
            bi(
              "「{経営管理|けいえいかんり}」とは、{企業|きぎょう}の{目標達成|もくひょうたっせい}に{向|む}けて、{経営資源|けいえいしげん}(ヒト・モノ・カネ・{情報|じょうほう})を{調整|ちょうせい}・{統合|とうごう}し、{経営資源|けいえいしげん}の{最適配分|さいてきはいぶん}や{有効活用|ゆうこうかつよう}をするための{活動|かつどう}のことです。{企業|きぎょう}が{持|も}ち{得|え}る{資源|しげん}を{最大限|さいだいげん}に{活用|かつよう}し、{効果|こうか}を{引|ひ}き{出|だ}すことが{重要|じゅうよう}です。そのために{経営目標|けいえいもくひょう}を{定|さだ}め、「TQM」や「PDCAマネジメントサイクル」によって{管理|かんり}します。<br>TQMとは、{製品|せいひん}やサービスの{品質向上|ひんしつこうじょう}と、{経営目標|けいえいもくひょう}の{達成|たっせい}を{両立|りょうりつ}させるための{経営管理手法|けいえいかんりしゅほう}のことです。「{総合的品質管理|そうごうてきひんしつかんり}」ともいいます。{従来|じゅうらい}においては、{品質管理活動|ひんしつかんりかつどう}によって{製品|せいひん}やサービスの{品質|ひんしつ}を{向上|こうじょう}させましたが、{顧客満足|こきゃくまんぞく}が{得|え}られなかったり、{目標|もくひょう}となる{利益|りえき}に{達成|たっせい}しなかったりなどの{問題|もんだい}も{発生|はっせい}しました。<br>TQMでは、{経営目標|けいえいもくひょう}に{基|もと}づいて{品質水準|ひんしつすいじゅん}や{顧客満足|こきゃくまんぞく}の{目標|もくひょう}を{作|つく}り{出|だ}し、{組織的|そしきてき}に{取|と}り{組|く}むことで、{製品|せいひん}の{品質|ひんしつ}、{顧客満足|こきゃくまんぞく}の{向上|こうじょう}、{経費削減|けいひさくげん}などを{目指|めざ}します。<br>プロジェクトマネジメントで{利用|りよう}されるPDCAマネジメントサイクルは、{経営管理|けいえいかんり}を{行|おこな}うための{基本的|きほんてき}な{考|かんが}え{方|かた}です。PDCAマネジメントサイクルを{通|とお}して、より{良|よ}いものを{作|つく}り{上|あ}げていきます。",
              '"Quản trị kinh doanh" là hoạt động điều phối, tích hợp và sử dụng hiệu quả tối đa các nguồn lực (Nhân-Vật-Tài-Thông tin) hướng tới mục tiêu doanh nghiệp bằng "TQM" (Quản lý chất lượng toàn diện - kết hợp nâng cao chất lượng, sự hài lòng khách hàng và giảm chi phí trên toàn tổ chức) và "Chu trình PDCA" (Plan-Do-Check-Act).',
            ) +
            hNum(
              3,
              "ヒューマンリソースマネジメント(HRM)",
              "3. Quản trị nguồn nhân lực (HRM)",
            ) +
            bi(
              "「ヒューマンリソースマネジメント」とは、{経営資源|けいえいしげん}である“ヒト”を{管理|かんり}することです。「{人的資源管理|じんてきしげんかんり}」ともいいます。{企業|きぎょう}の{様々|さまざま}な{活動|かつどう}を{実現|じつげん}するには、{社員|しゃいん}の{業務遂行能力|ぎょうむすいこうのうりょく}が{欠|か}かせません。そのため、{行動科学|こうどうかがく}に{基|もと}づいて{管理|かんり}するとともに、{研修制度|けんしゅうせいど}や{人事制度|じんじせいど}を{整備|せいび}する{必要|ひつよう}があります。",
              '"Quản trị nguồn nhân lực (HRM)" là việc quản lý nguồn lực "Con người". Cần quản trị dựa trên khoa học hành vi đồng thời xây dựng chế độ đào tạo và chế độ nhân sự.',
            ) +
            hSub(
              "(1) モチベーション{管理|かんり}",
              "(1) Quản trị động lực làm việc",
            ) +
            bi(
              "「モチベーション」とは、{日本語|にほんご}で“{動機付|どうきづ}け”のことです。モチベーションの{有無|うむ}によって、{社員|しゃいん}の{発揮|はっき}する{能力|のうりょく}が{異|こと}なることから、{社員|しゃいん}に{適切|てきせつ}なモチベーションを{与|あた}えることが{必要|ひつよう}とされています。{研修制度|けんしゅうせいど}や{昇給|しょうきゅう}、{昇進|しょうしん}などによってモチベーションを{与|あた}えることを「モチベーション{管理|かんり}」といいます。",
              '"Motivation" là sự tạo động lực. Việc thúc đẩy nhân viên phát huy năng lực qua chế độ đào tạo, tăng lương, thăng chức... gọi là "Quản trị động lực".',
            ) +
            hBul("●{研修制度|けんしゅうせいど}", "● Chế độ đào tạo") +
            bi(
              "{計画的|けいかくてき}な{研修制度|けんしゅうせいど}によって、{社員|しゃいん}の{能力|のうりょく}を{高|たか}めることは、{経営管理|けいえいかんり}において{必要|ひつよう}であるとともに、{社員|しゃいん}にとっても{成長|せいちょう}していくために{必要|ひつよう}なものです。{代表的|だいひょうてき}な{研修制度|けんしゅうせいど}には、{次|つぎ}のようなものがあります。",
              "Nâng cao năng lực nhân viên qua đào tạo có kế hoạch. Các hình thức tiêu biểu:",
            ) +
            tbl(
              [
                ["{名称|めいしょう}", "Tên gọi"],
                ["{説明|せつめい}", "Giải thích"],
              ],
              [
                [
                  "OJT",
                  [
                    "{職場内|しょくばない}で{実際|じっさい}の{仕事|しごと}を{通|とお}じて、{上司|じょうし}や{先輩|せんぱい}の{指導|しどう}のもとに、{知識|ちしき}や{技能|ぎのう}・{技術|ぎじゅつ}を{習得|しゅうとく}する{制度|せいど}。「{職場内訓練|しょくばないくんれん}」ともいう。「On the Job Training」の{略|りゃく}。",
                    "Đào tạo tại chỗ thông qua công việc thực tế dưới sự hướng dẫn của cấp trên/tiền bối (On the Job Training).",
                  ],
                ],
                [
                  "Off-JT",
                  [
                    "{職場外|しょくばがい}の{研修所|けんしゅうじょ}や{教育機関|きょういくきかん}で、{一定期間|いっていきかん}、{集中的|しゅうちゅうてき}に{知識|ちしき}や{技能|ぎのう}・{技術|ぎじゅつ}を{習得|しゅうとく}する{制度|せいど}。「{職場外訓練|しょくばがいくんれん}」という。{研修|けんしゅう}の{手法|しゅほう}として、ロールプレイングやケーススタディ、e-ラーニングなどがある。「Off the Job Training」の{略|りゃく}。",
                    "Đào tạo ngoài nơi làm việc tập trung tại cơ sở đào tạo bằng nhập vai, nghiên cứu tình huống, e-learning (Off the Job Training).",
                  ],
                ],
              ],
            ) +
            hBul("●{人事制度|じんじせいど}", "● Chế độ nhân sự") +
            bi(
              "{適切|てきせつ}な{人事制度|じんじせいど}を{整備|せいび}することは、{社員|しゃいん}にモチベーションを{与|あた}えるうえで{重要|じゅうよう}です。{代表的|だいひょうてき}な{人事制度|じんじせいど}には、{次|つぎ}のようなものがあります。",
              "Các chế độ nhân sự tiêu biểu:",
            ) +
            tbl(
              [
                ["{名称|めいしょう}", "Tên"],
                ["{説明|せつめい}", "Giải thích"],
              ],
              [
                [
                  "CDP",
                  [
                    "{仕事|しごと}を{通|とお}して{得|え}た{経験|けいけん}や{専門的|せんもんてき}なスキルの{習得状況|しゅうとくじょうきょう}に{基|もと}づき、{社員|しゃいん}の{将来|しょうらい}を{設計|せっけい}し、{計画的|けいかくてき}に{達成|たっせい}させていく{制度|せいど}。「Career Development Program」の{略|りゃく}。",
                    "Chương trình phát triển nghề nghiệp (Career Development Program): thiết kế tương lai cho nhân viên dựa trên kinh nghiệm và kỹ năng tích lũy.",
                  ],
                ],
                [
                  "{成果主義|せいかしゅぎ}",
                  [
                    "{人事考課|じんじこうか}において、{社員|しゃいん}が{目標|もくひょう}を{達成|たっせい}し、{結果|けっか}を{得|え}たかどうかに{重点|じゅうてん}を{置|お}いて{評価|ひょうか}する{制度|せいど}。{成果主義|せいかしゅぎ}のツールのひとつとして、「MBO({目標管理|もくひょうかんり})」があり、{業務上|ぎょうむじょう}の{目標|もくひょう}を{決|き}めて、その{目標|もくひょう}の{達成度|たっせいど}で{評価|ひょうか}する。{評価|ひょうか}の{結果|けっか}は、{昇給|しょうきゅう}や{賞与|しょうよ}、{昇進|しょうしん}などに{反映|はんえい}させる。MBOは、「Management By Objectives」の{略|りゃく}。",
                    "Chủ nghĩa thành tích: đánh giá dựa trên kết quả đạt mục tiêu. Công cụ tiêu biểu là MBO (Quản trị theo mục tiêu) để quyết định tăng lương, thưởng, thăng chức.",
                  ],
                ],
                [
                  "コンピテンシー",
                  [
                    "{業務|ぎょうむ}において{優|すぐ}れた{業績|ぎょうせき}を{上|あ}げた{人|ひと}の{行動特性|こうどうとくせい}を{分析|ぶんせき}することで、ほかの{社員|しゃいん}にも{分析結果|ぶんせきけっか}を{活用|かつよう}してもらい、{社員|しゃいん}の{質|しつ}を{向上|こうじょう}させる{制度|せいど}。{分析結果|ぶんせきけっか}を“{社員|しゃいん}が{身|み}に{付|つ}けるべき{方針|ほうしん}”として{位置付|いちづ}け、{社員|しゃいん}の{教育訓練|きょういくくんれん}や{人材開発|じんざいかいはつ}、{人事考課|じんじこうか}などに{活用|かつよう}する。",
                    "Năng lực hành vi chuẩn (Competency): phân tích đặc điểm hành vi của nhân viên xuất sắc để làm chuẩn mực đào tạo và đánh giá nhân sự.",
                  ],
                ],
              ],
            ) +
            hBul(
              "●{人材開発制度|じんざいかいはつせいど}",
              "● Chế độ phát triển nhân tài",
            ) +
            tbl(
              [
                ["{名称|めいしょう}", "Tên"],
                ["{説明|せつめい}", "Giải thích"],
              ],
              [
                [
                  "コーチング",
                  [
                    "{質問型|しつもんがた}のコミュニケーションで、{本来個人|ほんらいこじん}が{持|も}っている{能力|のうりょく}や{可能性|かのうせい}を{最大限|さいだいげん}に{引|ひ}き{出|だ}し、{自発的|じはつてき}な{行動|こうどう}を{促|うなが}すことで{目標|もくひょう}を{達成|たっせい}させるようサポートすること。{上司|じょうし}や{管理職|かんりしょく}が{部下|ぶか}や{後輩|こうはい}に{対|たい}して{行|おこな}うことが{多|おお}いが、{外部|がいぶ}の{専門機関|せんもんきかん}に{委託|いたく}して{行|おこな}うこともある。",
                    "Coaching (Khai vấn): giao tiếp dạng đặt câu hỏi giúp cá nhân tự phát huy tối đa năng lực và chủ động đạt mục tiêu.",
                  ],
                ],
                [
                  "メンタリング",
                  [
                    "「メンター」と{呼|よ}ばれる{経験豊富|けいけんほうふ}な{指導者|しどうしゃ}が{組織内|そしきない}の{若年者|じゃくねんしゃ}や{未経験者|みけいけんしゃ}と{継続的|けいぞくてき}にコミュニケーションを{取|と}り、{対話|たいわ}や{助言|じょげん}によって{本人|ほんにん}の{自発的|じはつてき}な{成長|せいちょう}をサポートすることで、{組織内|そしきない}の{生産性|せいさんせい}を{最大限|さいだいげん}に{高|たか}めようとすること。",
                    "Mentoring (Cố vấn): người hướng dẫn giàu kinh nghiệm (mentor) đối thoại, khuyên bảo liên tục với nhân viên trẻ/mới.",
                  ],
                ],
                [
                  "ジョブローテーション",
                  [
                    "{社員|しゃいん}の{能力|のうりょく}を{高|たか}めるために、{配置|はいち}を{定期的|ていきてき}に{異動|いどう}すること。{社員|しゃいん}の{人材育成計画|じんざいいくせいけいかく}を{考慮|こうりょ}し、{戦略的|せんりゃくてき}に{行|おこな}うことが{多|おお}い。",
                    "Luân chuyển công việc định kỳ có chiến lược để nâng cao năng lực đa dạng cho nhân viên.",
                  ],
                ],
                [
                  "タレントマネジメント",
                  [
                    "{個々|ここ}の{従業員|じゅうぎょういん}が{持|も}つスキルや{経験|けいけん}、{資質|ししつ}などの{情報|じょうほう}を{一元管理|いちげんかんり}することにより、{戦略的|せんりゃくてき}な{人事配置|じんじはいち}や{人材育成|じんざいいくせい}を{行|おこな}うこと。",
                    "Quản trị nhân tài: quản lý tập trung dữ liệu kỹ năng, kinh nghiệm của từng nhân viên để bố trí và đào tạo chiến lược.",
                  ],
                ],
              ],
            ) +
            hSub("(2) コンフリクト{管理|かんり}", "(2) Quản trị xung đột") +
            bi(
              "「コンフリクト」とは、{日本語|にほんご}で“{意見|いけん}や{感情|かんじょう}の{衝突|しょうとつ}”のことです。{企業内|きぎょうない}では、{上司|じょうし}と{部下|ぶか}、{部門|ぶもん}と{部門|ぶもん}など、{様々|さまざま}な{立場|たちば}や{考|かんが}え{方|かた}の{違|ちが}いによって、{意見|いけん}が{衝突|しょうとつ}したり{緊張|きんちょう}が{高|たか}まったりすることがあります。このような{場合|ばあい}に、{戦略的|せんりゃくてき}に{問題|もんだい}を{解決|かいけつ}することを「コンフリクト{管理|かんり}」といいます。コンフリクト{管理|かんり}では、{次|つぎ}のような{能力|のうりょく}が{求|もと}められます。",
              '"Conflict" là sự xung đột ý kiến hay cảm xúc trong doanh nghiệp. Giải quyết vấn đề này một cách chiến lược gọi là "Quản trị xung đột", đòi hỏi 3 năng lực: Giao tiếp, Lãnh đạo, Đàm phán.',
            ) +
            tbl(
              [
                ["{能力|のうりょく}", "Năng lực"],
                ["{説明|せつめい}", "Giải thích"],
              ],
              [
                [
                  "コミュニケーション",
                  [
                    "{良好|りょうこう}な{人間関係|にんげんかんけい}を{築|きず}くために{必要|ひつよう}な{能力|のうりょく}のこと。{上司|じょうし}と{部下|ぶか}の{指揮命令|しきめいれい}や{横方向|よこほうこう}の{伝達|でんたつ}、または{枠|わく}にとらわれない{自由|じゆう}な{議論|ぎろん}など、{活発|かっぱつ}なコミュニケーションがあってこそ{社員|しゃいん}の{業務|ぎょうむ}に{対|たい}する{満足度|まんぞくど}が{向上|こうじょう}するが、{誤解|ごかい}や{一貫性|いっかんせい}の{欠如|けつじょ}などによるトラブルが{発生|はっせい}する{恐|おそ}れもある。そのため、{社員|しゃいん}が「ロジカルシンキング」を{身|み}に{付|つ}けることが{求|もと}められる。こうしたコミュニケーション{術|じゅつ}は、「プレゼンテーション」や「テクニカルライティング」に{活|い}かすことができる。",
                    "Giao tiếp: năng lực xây dựng quan hệ tốt đẹp. Cần rèn tư duy logic (Logical Thinking) để tránh hiểu nhầm và ứng dụng vào thuyết trình, viết tài liệu kỹ thuật.",
                  ],
                ],
                [
                  "リーダーシップ",
                  [
                    "{指導者|しどうしゃ}が{身|み}に{付|つ}けるべき{能力|のうりょく}のこと。{従来|じゅうらい}は、{素質|そしつ}や{個性|こせい}によると{考|かんが}えられていたが、{現在|げんざい}は{研究|けんきゅう}が{進|すす}み、{教育訓練|きょういくくんれん}によって{誰|だれ}でも{身|み}に{付|つ}けることができると{考|かんが}えられるようになった。{従来|じゅうらい}は、{管理者|かんりしゃ}の{資質|ししつ}がなされてきたが、{現在|げんざい}は、{企業|きぎょう}を{取|と}り{巻|ま}く{様々|さまざま}な{変化|へんか}に{対応|たいおう}できる、{指導者|しどうしゃ}としてのリーダーシップが{求|もと}められている。",
                    "Lãnh đạo: năng lực người dẫn dắt, ngày nay có thể rèn luyện qua đào tạo để thích ứng với sự biến đổi.",
                  ],
                ],
                [
                  "ネゴシエーション",
                  [
                    "{交渉|こうしょう}や{取引|とりひき}などをするときの{能力|のうりょく}のこと。{従来|じゅうらい}の{日本|にほん}では“{根回|ねまわ}し”ととらえられていたが、ネゴシエーションの{本来|ほんらい}の{意味|いみ}は、{相手|あいて}の{感情|かんじょう}を{分析|ぶんせき}して{交渉|こうしょう}することによって、“{相手|あいて}にYesと{言|い}わせる”、“{相手|あいて}を{説得|せっとく}する”ための{戦略的|せんりゃくてき}なコミュニケーション{手法|しゅほう}である。こうした{能力|のうりょく}は、{社内|しゃない}・{社外|しゃがい}を{問|と}わず{求|もと}められるスキルである。",
                    'Đàm phán: phương pháp giao tiếp chiến lược phân tích cảm xúc đối phương để thuyết phục họ đồng ý ("Yes"), cần thiết cả trong và ngoài công ty.',
                  ],
                ],
              ],
            ),

          // Refs p.453-454
          refCard(
            "TQM",
            "TQM",
            "「Total Quality Management」の{略|りゃく}。",
            "Viết tắt của Total Quality Management (Quản lý chất lượng toàn diện).",
          ) +
            refCard(
              "{経営目標|けいえいもくひょう}",
              "Mục tiêu kinh doanh",
              "{企業理念|きぎょうりねん}や{企業目標|きぎょうもくひょう}を{実現|じつげん}するために{定|さだ}める、{中長期的|ちゅうちょうきてき}な{目標|もくひょう}のこと。",
              "Mục tiêu trung và dài hạn nhằm hiện thực hóa triết lý doanh nghiệp.",
            ) +
            refCard(
              "{経営資源|けいえいしげん}の{経営管理|けいえいかんり}",
              "Quản trị các nguồn lực",
              "{経営資源|けいえいしげん}の{要素|ようそ}を{経営管理|けいえいかんり}に{置|お}き{換|か}えると、ヒト→{人事管理|じんじかんり}、モノ→{資産管理|しさんかんり}、カネ→{財務管理|ざいむかんり}、{情報|じょうほう}→{情報管理|じょうほうかんり}となる。",
              "Quy đổi 4 nguồn lực: Nhân sự - Tài sản - Tài chính - Thông tin.",
            ) +
            refCard(
              "フィージビリティスタディ",
              "Nghiên cứu tính khả thi",
              "{新|あたら}しい{事業|じぎょう}やプロジェクトなどの{計画|けいかく}について、その{実現|じつげん}の{可能性|かのうせい}を{評価|ひょうか}するために{調査|ちょうさ}し、{検証|けんしょう}すること。",
              "Điều tra và kiểm chứng tính khả thi của dự án/kinh doanh mới.",
            ) +
            refCard(
              "HRM",
              "HRM",
              "「Human Resource Management」の{略|りゃく}。",
              "Viết tắt của Human Resource Management.",
            ) +
            refCard(
              "{行動科学|こうどうかがく}",
              "Khoa học hành vi",
              "{人|ひと}の{行動|こうどう}や{人間関係|にんげんかんけい}などを{究明|きゅうめい}する{実証科学|じっしょうかがく}のこと。{行動科学|こうどうかがく}は、{企業|きぎょう}における{人間行動|にんげんこうどう}や{人間関係|にんげんかんけい}の在り方を{考|かんが}えるうえで{役立|やくだ}ち、{行動科学|こうどうかがく}に{基|もと}づいて{経営|けいえい}を{管理|かんり}することで、{社員|しゃいん}にモチベーションを{与|あた}え、{衝突|しょうとつ}を{解消|かいしょう}し、{円滑|えんかつ}なコミュニケーションを{図|はか}ることができる。",
              "Khoa học thực chứng nghiên cứu hành vi và quan hệ con người, giúp tạo động lực và giảm xung đột.",
            ) +
            refCard(
              "XY{理論|りろん}",
              "Thuyết X - Y",
              "「XY{理論|りろん}」とは、{米国経営学者|べいこくけいえいがくしゃ}のダグラス・マグレガーによって{提唱|ていしょう}された2つの{経営手法|けいえいしゅほう}のこと。「X{理論|りろん}」とは、{性悪説|せいあくせつ}に{基|もと}づき、{人|ひと}はなまけ{者|もの}で{責任|せきにん}を{回避|かいひ}する{傾向|けいこう}があるため、{経営管理|けいえいかんり}において{命令|めいれい}や{処罰|しょばつ}を{必要|ひつよう}とするという{理論|りろん}のこと。「Y{理論|りろん}」とは、{性善説|せいぜんせつ}に{基|もと}づき、{人|ひと}は{働|はたら}き{者|もの}で{献身的|けんしんてき}に{貢献|こうけん}する{傾向|けいこう}があるため、{経営管理|けいえいかんり}において{自主性|じしゅせい}を{尊重|そんちょう}し、より{良|よ}い{環境|かんきょう}を{提供|ていきょう}する{必要|ひつよう}があるという{理論|りろん}のこと。",
              "Do Douglas McGregor đề xuất: Thuyết X (nhân chi sơ tính ác -> cần mệnh lệnh, phạt) và Thuyết Y (nhân chi sơ tính thiện -> tôn trọng tự chủ).",
            ) +
            refCard(
              "{動機付|どうきづ}け・{衛生理論|えいせいりろん}",
              "Thuyết Động cơ - Duy trì (Herzberg)",
              "{心理学者|しんりがくしゃ}のハーズバーグによって{提唱|ていしょう}された{理論|りろん}で、{職務|しょくむ}への{満足|まんぞく}・{不満足|ふまんぞく}を{引|ひ}き{起|お}こす{要因|よういん}が{異|こと}なるものであるということを{示|しめ}している。{満足感|まんぞくかん}を{得|え}る{要因|よういん}を「{動機付|どうきづ}け{要因|よういん}」、{不満足|ふまんぞく}を{引|ひ}き{起|お}こす{要因|よういん}を「{衛生要因|えいせいよういん}」という。",
              'Của Herzberg: Yếu tố tạo thỏa mãn là "Nhân tố động viên", yếu tố gây bất mãn (nếu thiếu) là "Nhân tố duy trì/vệ sinh".',
            ) +
            refCard(
              "アダプティブラーニング",
              "Học tập thích ứng",
              "{一人|ひとり}ひとりの{学習|がくしゅう}の{進捗度|しんちょくど}や{理解度|りかいど}に{合|あ}わせて、{学習内容|がくしゅうないよう}を{調整|ちょうせい}し、{教育|きょういく}を{実施|じっし}すること。{日本語|にほんご}では「{適応学習|てきおうがくしゅう}」の{意味|いみ}。",
              "Điều chỉnh nội dung học theo tiến độ và mức độ hiểu của từng cá nhân.",
            ) +
            refCard(
              "アクションラーニング",
              "Học tập qua hành động",
              "{組織内|そしきない}における{現実|げんじつ}の{課題|かだい}を{取|と}り{上|あ}げ、グループでその{解決策|かいけつさく}を{立案|りつあん}・{実施|じっし}し、{課題|かだい}を{解決|かいけつ}するスキルを{向上|こうじょう}させる{教育|きょういく}のこと。",
              "Học theo nhóm thông qua lập kế hoạch và giải quyết vấn đề thực tế.",
            ) +
            refCard(
              "ダイバーシティ",
              "Đa dạng hóa (Diversity)",
              "{国籍|こくせき}、{性別|せいべつ}、{年齢|ねんれい}、{学歴|がくれき}、{価値観|かちかん}などの{違|ちが}いにとらわれず、{様々|さまざま}な{人材|じんざい}を{積極的|せっきょくてき}に{活用|かつよう}することで{生産性|せいさんせい}を{高|たか}めようという{考|かんが}え{方|かた}のこと。",
              "Tích cực tận dụng nhân sự đa dạng bất kể quốc tịch, giới tính, tuổi tác để tăng năng suất.",
            ) +
            refCard(
              "ロジカルシンキング",
              "Tư duy logic",
              "{論理的|ろんりてき}な{思考方法|しこうほうほう}のこと。",
              "Phương pháp tư duy hợp lý, có logic.",
            ) +
            refCard(
              "プレゼンテーション",
              "Thuyết trình",
              "{企画|きかく}や{製品|せいひん}を{売|う}り{込|こ}んだりする{会議|かいぎ}の{場|ば}などで、{主張|しゅちょう}・{意見|いけん}・アイディアなどを{説明|せつめい}し、{相手|あいて}の{理解|りかい}を{得|え}るための{積極的|せっきょくてき}な{行動|こうどう}のこと。{略|りゃく}して「プレゼン」ともいう。",
              "Hành động trình bày ý kiến/ý tưởng để thuyết phục người nghe (gọi tắt: Presen).",
            ) +
            refCard(
              "テクニカルライティング",
              "Viết tài liệu kỹ thuật",
              "{社内|しゃない}の{業務|ぎょうむ}や{情報|じょうほう}システムに{関|かん}する{提案書|ていあんしょ}、{操作|そうさ}マニュアルなどを{簡潔|かんけつ}にわかりやすく{作成|さくせい}すること。",
              "Viết đề xuất, tài liệu hướng dẫn ngắn gọn, dễ hiểu.",
            ),
        ),
      );

      // p.455-456
      htmlParts.push(
        block(
          "p.455–456",
          hSub(
            "(3) ワークライフバランスを{考慮|こうりょ}した{勤務形態|きんむけいたい}",
            "(3) Hình thức làm việc cân bằng công việc và cuộc sống",
          ) +
            bi(
              "「ワークライフバランス」とは、{仕事|しごと}と{生活|せいかつ}のバランスのことです。{具体的|ぐたいてき}には、{仕事|しごと}と{家庭|かてい}の{両立|りょうりつ}などが{挙|あ}げられ、それを{実現|じつげん}するための{雇用環境|こようかんきょう}のことをいいます。{労働基準法|ろうどうきじゅんほう}の{改正|かいせい}による{裁量労働制|さいりょうろうどうせい}の{導入|どうにゅう}や、コンピュータやインターネットの{普及|ふきゅう}に{伴|ともな}い、{場所|ばしょ}や{時間|じかん}にとらわれない{働|はたら}き{方|かた}が{増|ふ}えています。また、{国際化|こくさいか}や{業際化|ぎょうさいか}による{経営環境|けいえいかんきょう}の{変化|へんか}に{対応|たいおう}するためにも、{新|あたら}しい{勤務形態|きんむけいたい}を{導入|どうにゅう}することが{求|もと}められます。<br>{新|あたら}しい{勤務形態|きんむけいたい}を{実現|じつげん}する{方法|ほうほう}として、{次|つぎ}のようなものがあります。",
              '"Work-Life Balance" là sự cân bằng giữa công việc và cuộc sống (gia đình). Nhờ CNTT và luật lao động sửa đổi, các hình thức làm việc không gò bó thời gian/địa điểm ngày càng tăng:',
            ) +
            tbl(
              [
                ["{名称|めいしょう}", "Tên"],
                ["{説明|せつめい}", "Giải thích"],
              ],
              [
                [
                  "サテライトオフィス",
                  [
                    "{本拠|ほんきょ}から{離|はな}れた{郊外|こうがい}などに{分散|ぶんさん}したオフィス。{遠距離通勤|えんきょりつうきん}や{都心|としん}の{住宅難|じゅうたくなん}を{改善|かいぜん}できる。",
                    "Văn phòng vệ tinh ở ngoại ô xa trụ sở chính giúp giảm đi lại xa.",
                  ],
                ],
                [
                  "{在宅勤務|ざいたくきんむ}",
                  [
                    "{自宅|じたく}で{仕事|しごと}をする{勤務形態|きんむけいたい}。ライフスタイルに{合|あ}わせた{働|はたら}き{方|かた}ができる。",
                    "Làm việc tại nhà (Work from home).",
                  ],
                ],
                [
                  "テレワーク",
                  [
                    "ICT({情報通信技術|じょうほうつうしんぎじゅつ})を{活用|かつよう}して{時間|じかん}や{場所|ばしょ}の{制約|せいやく}を{受|う}けずに、{柔軟|じゅうなん}に{働|はたら}く{労働形態|ろうどうけいたい}のこと。「tele({遠|とお}い・{離|はな}れた)」と「work({働|はたら}く)」を{組|く}み{合|あ}わせた{造語|ぞうご}である。",
                    "Telework: dùng ICT làm việc linh hoạt không bị giới hạn thời gian hay địa điểm.",
                  ],
                ],
              ],
            ) +
            hNum(4, "リスクマネジメント", "4. Quản trị rủi ro") +
            bi(
              "「リスクマネジメント」とは、リスクを{把握|はあく}・{分析|ぶんせき}し、それらのリスクを{発生頻度|はっせいひんど}と{影響度|えいきょうど}の{観点|かんてん}で{評価|ひょうか}したあと、リスクの{種類|しゅるい}に{応|おう}じて{対策|たいさく}を{講|こう}じることをいいます。また、リスクが{実際|じっさい}に{発生|はっせい}した{場合|ばあい}には、リスクによる{被害|ひがい}を{最小限|さいしょうげん}に{抑|おさ}えることが{求|もと}められます。{重要|じゅうよう}な{業務|ぎょうむ}の{選定|せんてい}と{業務|ぎょうむ}を{継続|けいぞく}させるための{計画|けいかく}の{立案|りつあん}を{行|おこな}い、{実施可能|じっしかのう}な{体制|たいせい}を{整備|せいび}して、{改善|かいぜん}を{図|はか}るための{指針|ししん}を{策定|さくてい}します。",
              '"Quản trị rủi ro" là việc nắm bắt, phân tích, đánh giá tần suất và mức độ ảnh hưởng của rủi ro rồi đưa ra đối sách phù hợp nhằm giảm thiểu thiệt hại khi rủi ro xảy ra.',
            ) +
            hNum(
              5,
              "{企業形態|きぎょうけいたい}",
              "5. Hình thái doanh nghiệp",
            ) +
            bi(
              "「{企業|きぎょう}」とは、{一般|いっぱん}に{営利目的|えいりもくてき}を{持|も}ち、{生産|せいさん}・{販売|はんばい}・サービスなどの{経済活動|けいざいかつどう}を{行|おこな}う{組織体|そしきたい}のことです。その{中|なか}でも、{個人|こじん}または{民間団体|みんかんだんたい}が{出資|しゅっし}して{運営|うんえい}する{企業|きぎょう}を「{私企業|しきぎょう}」と{呼|よ}び、{企業形態|きぎょうけいたい}のひとつとして「{会社|かいしゃ}」があります。なお、{日本|にほん}では、{会社|かいしゃ}の{設立|せつりつ}に{関|かん}して{法律上|ほうりつじょう}の{要件|ようけん}を{満|み}たせば、{行政官庁|ぎょうせいかんちょう}の{許可|きょか}がなくても{法人|ほうじん}として{認|みと}められる「{準則主義|じゅんそくしゅぎ}」を{採用|さいよう}しています。",
              '"Doanh nghiệp" là tổ chức hoạt động kinh tế vì mục tiêu lợi nhuận. Doanh nghiệp do cá nhân/tổ chức tư nhân góp vốn gọi là "Doanh nghiệp tư nhân", trong đó có "Công ty". Nhật Bản áp dụng "Nguyên tắc chuẩn tắc (準則主義)": chỉ cần đủ điều kiện luật định là được công nhận tư cách pháp nhân mà không cần giấy phép riêng của cơ quan hành chính.',
            ) +
            hSub(
              "(1) {会社|かいしゃ}の{種類|しゅるい}",
              "(1) Các loại hình công ty",
            ) +
            bi(
              "{会社|かいしゃ}は、{出資者|しゅっししゃ}の{数|かず}や{責任|せきにん}の{範囲|はんい}によって、{次|つぎ}のように{分類|ぶんりゅう}されます。",
              "Công ty được phân loại theo số người góp vốn và phạm vi trách nhiệm:",
            ) +
            tbl(
              [
                ["{名称|めいしょう}", "Loại hình"],
                ["{出資者|しゅっししゃ}", "Người góp vốn"],
                ["{責任|せきにん}の{種類|しゅるい}", "Trách nhiệm"],
                ["{説明|せつめい}", "Giải thích"],
              ],
              [
                [
                  "{株式会社|かぶしきがいしゃ}",
                  "1{名以上|めいいじょう}",
                  "{有限責任|ゆうげんせきにん}",
                  [
                    "{株式|かぶしき}を{発行|はっこう}することで、{株主|かぶぬし}から{出資金|しゅっしきん}を{集|あつ}める{企業|きぎょう}。{出資者|しゅっししゃ}は、「{有限責任社員|ゆうげんせきにんしゃいん}({株主|かぶぬし})」と{呼|よ}ばれる。",
                    "Công ty cổ phần: phát hành cổ phiếu huy động vốn; cổ đông chịu trách nhiệm hữu hạn.",
                  ],
                ],
                [
                  "{有限会社|ゆうげんがいしゃ}",
                  "50{名以下|めいいか}",
                  "{有限責任|ゆうげんせきにん}",
                  [
                    "{社員|しゃいん}から{出資金|しゅっしきん}を{集|あつ}める{企業|きぎょう}。{出資者|しゅっししゃ}は、「{有限責任社員|ゆうげんせきにんしゃいん}」と{呼|よ}ばれる。2006{年施行|ねんしこう}の{会社法|かいしゃほう}により、{株式会社|かぶしきがいしゃ}に{統合|とうごう}された。",
                    "Công ty hữu hạn (đã được hợp nhất vào Công ty cổ phần theo Luật Công ty 2006).",
                  ],
                ],
                [
                  "{合名会社|ごうめいがいしゃ}",
                  "2{名以上|めいいじょう}",
                  "{無限責任|むげんせきにん}",
                  [
                    "{経営|けいえい}を{担|にな}う{社員|しゃいん}から{出資金|しゅっしきん}を{集|あつ}める{企業|きぎょう}。{出資者|しゅっししゃ}は、「{無限責任社員|むげんせきにんしゃいん}」と{呼|よ}ばれ、{経営|けいえい}に{参加|さんか}する{義務|ぎむ}がある。",
                    "Công ty hợp danh: các thành viên đều chịu trách nhiệm vô hạn và có nghĩa vụ tham gia điều hành.",
                  ],
                ],
                [
                  "{合資会社|ごうしがいしゃ}",
                  "2{名以上|めいいじょう}",
                  "{無限責任|むげんせきにん}と{有限責任|ゆうげんせきにん}",
                  [
                    "{経営|けいえい}を{担|にな}う{社員|しゃいん}と、その他の{社員|しゃいん}から{出資金|しゅっしきん}を{集|あつ}める{企業|きぎょう}。{経営|けいえい}を{担|にな}う{社員|しゃいん}は「{無限責任社員|むげんせきにんしゃいん}」と{呼|よ}ばれ、その他の{社員|しゃいん}は「{有限責任社員|ゆうげんせきにんしゃいん}」と{呼|よ}ばれる。",
                    "Công ty hợp vốn: gồm cả thành viên trách nhiệm vô hạn (điều hành) và thành viên trách nhiệm hữu hạn.",
                  ],
                ],
                [
                  "{合同会社|ごうどうがいしゃ}",
                  "1{名以上|めいいじょう}",
                  "{有限責任|ゆうげんせきにん}",
                  [
                    "{社員|しゃいん}から{出資金|しゅっしきん}を{集|あつ}める{企業|きぎょう}。{出資者|しゅっししゃ}は、「{有限責任社員|ゆうげんせきにんしゃいん}」と{呼|よ}ばれる。2006{年施行|ねんしこう}の{会社法|かいしゃほう}により、{新|あら}たに{設|もう}けられた{企業形態|きぎょうけいたい}。「{日本版|にほんばん}LLC」ともいう。",
                    "Công ty trách nhiệm hữu hạn (LLC phiên bản Nhật, lập mới từ 2006): thành viên chịu trách nhiệm hữu hạn.",
                  ],
                ],
              ],
            ) +
            hSub(
              "(2) {企業|きぎょう}の{構成|こうせい}",
              "(2) Cơ cấu tổ chức doanh nghiệp",
            ) +
            bi(
              "{企業|きぎょう}は、{業務|ぎょうむ}を{効率的|こうりつてき}に{行|おこな}うために、{目的|もくてき}に{応|おう}じて「{組織|そしき}」を{構成|こうせい}しています。{組織|そしき}とは、{共通|きょうつう}の{目的|もくひょう}を{達成|たっせい}するために、{秩序立|ちつじょだ}てて{構成|こうせい}された{集合体|しゅうごうたい}のことです。{組織|そしき}には、{次|つぎ}のような{形態|けいたい}があります。",
              "Để làm việc hiệu quả, doanh nghiệp lập nên các hình thái tổ chức:",
            ) +
            hBul(
              "●{階層型組織|かいそうがたそしき}",
              "● Tổ chức dạng phân cấp (Hình tháp)",
            ) +
            bi(
              "「{階層型組織|かいそうがたそしき}」とは、{階層構造|かいそうこうぞう}になっている{組織形態|そしきけいたい}のことで、{通常|つうじょう}、{指揮命令系統|しきめいれいけいとう}はひとつになります。{例|たと}えば、{社長|しゃちょう}の{下|した}にはいくつもの{部署|ぶしょ}があり、{部署|ぶしょ}の{下|した}には{違|ちが}う{業務|ぎょうむ}を{担当|たんとう}する{課|か}が{存在|そんざい}するような{組織|そしき}です。{階層型組織|かいそうがたそしき}は、「ピラミッド{型組織|がたそしき}」ともいいます。<br>{階層型組織|かいそうがたそしき}は、{企業方針|きぎょうほうしん}を{全体|ぜんたい}に{浸透|しんとう}させることができるという{特徴|とくちょう}があります。",
              "Tổ chức phân cấp (tổ chức kim tự tháp) chỉ có 1 tuyến chỉ huy từ trên xuống, giúp phổ biến chủ trương công ty tới toàn bộ tổ chức.",
            ) +
            diag(
              SVGS.orgHierarchy,
              "{階層型組織|かいそうがたそしき}（ピラミッド{型組織|がたそしき}）",
              "Sơ đồ Tổ chức phân cấp",
            ),

          // Refs p.455-456
          refCard(
            "HRテック (HRTech)",
            "HRTech",
            "{人的資源|じんてきしげん}と{科学技術|かがくぎじゅつ}を{適用|てきよう}して、{業務|ぎょうむ}の{改善|かいぜん}や{効率化|こうりつか}を{図|はか}ること。「HR(Human Resource: {人的資源|じんてきしげん})」と「Technology({科学技術|かがくぎじゅつ})」を{組|く}み{合|あ}わせた{造語|ぞうご}である。{例|たと}えば、{人材評価|じんざいひょうか}や{人材育成|じんざいいくせい}にAI({人工知能|じんこうちのう})を{活用|かつよう}したり、{労務管理|ろうむかんり}にIoTを{活用|かつよう}したりして、{業務|ぎょうむ}の{改善|かいぜん}や{効率化|こうりつか}を{図|はか}る。",
            "Ứng dụng công nghệ (AI, IoT...) vào quản trị nhân sự để cải thiện hiệu suất.",
          ) +
            refCard(
              "SOHO (ソーホー)",
              "SOHO",
              "コンピュータやネットワークを{活用|かつよう}して、{小規模|しょうきぼ}オフィスや{自宅|じたく}を{仕事場|しごとば}とすること。「Small Office Home Office」の{略|りゃく}。",
              "Làm việc tại văn phòng nhỏ hoặc nhà riêng bằng máy tính và mạng.",
            ) +
            refCard(
              "{労働基準法|ろうどうきじゅんほう}",
              "Luật tiêu chuẩn lao động",
              "→「9-2-3 (1) {労働基準法|ろうどうきじゅんほう}」を{参照|さんしょう}。",
              "Xem chi tiết tại mục 9-2-3 (1).",
            ) +
            refCard(
              "ワークシェアリング",
              "Chia sẻ công việc",
              "1{人当|ひとりあ}たりの{労働時間|ろうどうじかん}を{短縮|たんしゅく}し、{複数人|ふくすうにん}で{仕事|しごと}を{分|わ}け{合|あ}うこと。{雇用確保|こようかくほ}や{失業対策|しつぎょうたいさく}を{目的|もくてき}に{実施|じっし}されることが{多|おお}い。",
              "Rút ngắn giờ làm của mỗi người và chia sẻ việc cho nhiều người để giữ việc làm.",
            ) +
            refCard(
              "BCM",
              "Quản trị duy trì kinh doanh (BCM)",
              "{企業|きぎょう}が{安定|あんてい}して{事業継続|じぎょうけいぞく}するための{経営管理手法|けいえいかんりしゅほう}のこと。BCPの{策定|さくてい}や{導入|どうにゅう}、{運用|うんよう}、{見直|みなお}しという{一連|いちれん}の{取|と}り{組|く}みを行って、{継続的|けいぞくてき}な{改善|かいぜん}を{図|はか}る。「{事業継続|じぎょうけいぞく}マネジメント」ともいう。「Business Continuity Management」の{略|りゃく}。",
              "Quy trình lập, vận hành, rà soát và cải tiến liên tục BCP.",
            ) +
            refCard(
              "JIS Q 22301",
              "JIS Q 22301",
              "{国際標準|こくさいひょうじゅん}であるISO 22301の{日本版|にほんばん}であり、{組織|そしき}が{効果的|こうかてき}な「{事業継続|じぎょうけいぞく}マネジメントシステム(BCMS)」を{策定|さくてい}・{運用|うんよう}するための{要求事項|ようきゅうじこう}が{定|さだ}められている。",
              "Tiêu chuẩn Nhật Bản tương ứng ISO 22301 quy định hệ thống quản lý duy trì kinh doanh BCMS.",
            ) +
            refCard(
              "{株式公開|かぶしきこうかい} (IPO)",
              "Phát hành cổ phiếu lần đầu (IPO)",
              "{未上場会社|みじょうじょうがいしゃ}の{株式|かぶしき}を{不特定多数|ふとくていたすう}の{投資家|とうしか}が、{株式市場|かぶしきしじょう}で{売買|ばいばい}できるようにすること。「Initial Public Offering」の{略|りゃく}。",
              "Niêm yết cổ phiếu của công ty chưa niêm yết lên sàn chứng khoán.",
            ) +
            refCard(
              "{有限責任|ゆうげんせきにん} / {無限責任|むげんせきにん}",
              "Trách nhiệm hữu hạn / vô hạn",
              "<b>{有限責任|ゆうげんせきにん}</b>：{債務|さいむ}に{対|たい}して、{限|かぎ}られた{範囲|はんい}で{責任|せきにん}を{負|お}うこと。<br><b>{無限責任|むげんせきにん}</b>：{債務|さいむ}に{対|たい}して、{全財産|ぜんざいさん}を{投|とう}じてでも{責任|せきにん}を{果|は}たすこと。",
              "Hữu hạn: chịu trách nhiệm trong phạm vi vốn góp. Vô hạn: chịu trách nhiệm bằng toàn bộ tài sản cá nhân.",
            ) +
            refCard(
              "{持分会社|もちぶんがいしゃ} / LLC",
              "Công ty đối nhân / LLC",
              "<b>{持分会社|もちぶんがいしゃ}</b>：{合名|ごうめい}・{合資|ごうし}・{合同会社|ごうどうがいしゃ}の{総称|そうしょう}。<br><b>LLC</b>：{米国|べいこく}の{企業形態|きぎょうけいたい}のひとつ。{出資者|しゅっししゃ}は{有限責任|ゆうげんせきにん}を{負|お}い、{出資金|しゅっしきん}や{利益|りえき}の{配分|はいぶん}などで{規定|きてい}が{少|すく}ないのが{特徴|とくちょう}。「Limited Liability Company」の{略|りゃく}。",
              "Mochibun-gaisha là tên gọi chung của 合名・合資・合同. LLC là mô hình công ty trách nhiệm hữu hạn của Mỹ.",
            ) +
            refCard(
              "{会社機能|かいしゃきのう}の{分化|ぶんか} / フラット{型組織|がたそしき}",
              "Phân hóa chức năng / Tổ chức phẳng",
              "<b>{会社機能|かいしゃきのう}の{分化|ぶんか}</b>：{業務機能|ぎょうむきのう}を{細分化|さいぶんか}し、{複数|ふくすう}の{会社|かいしゃ}によってひとつの{製品|せいひん}やサービスを{形成|けいせい}すること。<br><b>フラット{型組織|がたそしき}</b>：{組織|そしき}の{階層|かいそう}をできるだけ{少|すく}なくした{平型|ひらがた}の{構造|こうぞう}になっている{組織形態|そしきけいたい}のこと。",
              "Phân hóa chức năng: nhiều công ty hợp tác tạo 1 sản phẩm. Tổ chức phẳng: giảm tối đa tầng nấc quản lý.",
            ),
        ),
      );

      // p.457-458
      htmlParts.push(
        block(
          "p.457–458",
          hBul(
            "●{職能別組織|しょくのうべつそしき}",
            "● Tổ chức theo chức năng",
          ) +
            bi(
              "「{職能別組織|しょくのうべつそしき}」とは、{営業|えいぎょう}、{生産|せいさん}、{人事|じんじ}、{経理|けいり}などの{職能別|しょくのうべつ}に{構成|こうせい}された{組織|そしき}のことです。それぞれの{職能|しょくのう}が{専門性|せんもんせい}と{効率性|こうりつせい}を{追求|ついきゅう}できるので、{各部門|かくぶもん}が{質|しつ}の{高|たか}い{成果|せいか}を{上|あ}げられるという{特徴|とくちょう}があります。{反面|はんめん}、{部門間|ぶもんかん}で{隔|へだ}たりができ、{自部門|じぶもん}の{都合|つごう}を{優先|ゆうせん}しがちになるという{問題|もんだい}もあります。<br>{職能別組織|しょくのうべつそしき}は、{営業|えいぎょう}、{生産|せいさん}、{調達|ちょうたつ}など{直接収益|ちょくせつしゅうえき}に{関係|かんけい}する「ライン{部門|ぶもん}({直接部門|ちょくせつぶもん})」と、{人事|じんじ}、{経理|けいり}、{総務|そうむ}などライン{部門|ぶもん}を{支援|しえん}する「スタッフ{部門|ぶもん}({間接部門|かんせつぶもん})」に{分|わ}けられます。",
              "Tổ chức theo chức năng (Kinh doanh, Sản xuất, Nhân sự, Kế toán) giúp chuyên môn hóa cao nhưng dễ sinh cục bộ giữa các phòng ban. Chia thành Bộ phận trực tuyến/Line (trực tiếp tạo doanh thu) và Bộ phận tham mưu/Staff (hỗ trợ).",
            ) +
            hBul(
              "●ラインアンドスタッフ{組織|そしき}",
              "● Tổ chức Trực tuyến - Tham mưu (Line and Staff)",
            ) +
            bi(
              "「ラインアンドスタッフ{組織|そしき}」とは、ライン{部門|ぶもん}({直接部門|ちょくせつぶもん})をスタッフ{部門|ぶもん}({間接部門|かんせつぶもん})が{補佐|ほさ}する{組織形態|そしきけいたい}のことです。ライン{部門|ぶもん}は、ひとつの{指揮命令系統|しきめいれいけいとう}を{持|も}ち、スタッフ{部門|ぶもん}は{専門的|せんもんてき}な{立場|たちば}で{補佐|ほさ}や{助言|じょげん}をするという{特徴|とくちょう}があります。",
              "Bộ phận trực tuyến giữ 1 hệ thống mệnh lệnh thống nhất, còn bộ phận tham mưu hỗ trợ và tư vấn chuyên môn.",
            ) +
            hBul(
              "●{事業部制組織|じぎょうぶせいそしき}",
              "● Tổ chức theo bộ phận kinh doanh (Divisional)",
            ) +
            bi(
              "「{事業部制組織|じぎょうぶせいそしき}」とは、{取|と}り{扱|あつか}う{製品|せいひん}や{地域|ちいき}、{市場|しじょう}ごとに{組織|そしき}を{分化|ぶんか}させ、{事業部|じぎょうぶ}ごとに{一部|いちぶ}またはすべてのスタッフ{部門|ぶもん}を{有|ゆう}した{組織|そしき}のことです。ひとつの{事業部|じぎょうぶ}の{中|なか}でひととおりの{機能|きのう}を{有|ゆう}しているため、{指揮命令系統|しきめいれいけいとう}を{統一|とういつ}することができ、{市場|しじょう}ニーズの{変化|へんか}に{迅速|じんそく}に{対応|たいおう}できるという{特徴|とくちょう}があります。また、{各事業部|かくじぎょうぶ}は{原則|げんそく}として{独立採算制|どくりつさいさんせい}をとり、{個別|こべつ}に{利益責任|りえきせきにん}を{負|お}い、{業務|ぎょうむ}を{遂行|すいこう}します。",
              "Phân chia theo sản phẩm, khu vực hoặc thị trường; mỗi đơn vị có đủ chức năng và áp dụng chế độ hạch toán độc lập để phản ứng nhanh với thị trường.",
            ) +
            hBul(
              "●カンパニー{制組織|せいそしき}",
              "● Tổ chức theo chế độ Công ty nội bộ (In-house Company)",
            ) +
            bi(
              "「カンパニー{制組織|せいそしき}」とは、{部門|ぶもん}をあたかも{独立|どくりつ}した{会社|かいしゃ}のように{分|わ}け、{事業|じぎょう}を{運営|うんえい}する{組織|そしき}のことです。{組織|そしき}の{自己完結性|じこかんけつせい}をより{高|たか}めることで、{環境適応力|かんきょうてきおうりょく}を{高|たか}めることができます。{事業部制|じぎょうぶせい}に{組織構成|そしきこうせい}が{似|に}ていますが、より{強力|きょうりょく}な{人事権|じんじけん}や{裁量|さいりょう}が{与|あた}えられます。",
              "Chia các bộ phận như những công ty độc lập trong nội bộ; tương tự Divisional nhưng được trao quyền nhân sự và tự quyết mạnh mẽ hơn.",
            ) +
            hBul("●マトリックス{組織|そしき}", "● Tổ chức Ma trận (Matrix)") +
            bi(
              "「マトリックス{組織|そしき}」とは、{巨大企業|きょだいきぎょう}やグローバル{企業|きぎょう}に{多|おお}く{見|み}られる{組織形態|そしきけいたい}で、{機能|きのう}と{地域|ちいき}、{機能|きのう}と{製品|せいひん}など、{複数|ふくすう}の{指揮命令系統|しきめいれいけいとう}から{構成|こうせい}された{組織|そしき}のことです。{業務担当者|ぎょうむたんとうしゃ}が{複数|ふくすう}の{管理者|かんりしゃ}のもとで{作業|さぎょう}する{形態|けいたい}を{取|と}るため、{指揮命令系統|しきめいれいけいとう}に{混乱|こんらん}が{生|しょう}じることがありますが、{一方|いっぽう}で{作業|さぎょう}の{分担化|ぶんたんか}による{部門間|ぶもんかん}の{隔|へだ}たりをなくすという{特徴|とくちょう}があります。",
              "Kết hợp nhiều tuyến chỉ huy (VD: Chức năng × Dự án). Xóa bỏ rào cản giữa các phòng ban nhưng dễ gây rối loạn chỉ huy do 1 nhân viên có nhiều sếp.",
            ) +
            hBul("●プロジェクト{組織|そしき}", "● Tổ chức Dự án (Project)") +
            bi(
              "「プロジェクト{組織|そしき}」とは、{本来|ほんらい}の{組織|そしき}とは{別|べつ}に、{各種|かくしゅ}の{専門的|せんもんてき}な{能力|のうりょく}を{持|も}つ{人材|じんざい}によって{一時的|いちじてき}に{編成|へんせい}された{組織|そしき}のことです。あくまでも{一時的|いちじてき}な{組織|そしき}なので、{目的|もくてき}を{達成|たっせい}した{時点|じてん}で{解散|かいさん}します。",
              "Tập hợp chuyên gia từ các phòng ban lập thành tổ chức tạm thời; khi hoàn thành mục tiêu dự án sẽ giải tán.",
            ) +
            diag(
              SVGS.orgFuncLineStaff,
              "{各種|かくしゅ}{組織形態|そしきけいたい}の{図解|ずかい}",
              "Sơ đồ minh họa các hình thái tổ chức",
            ),

          refCard(
            "{社内|しゃない}ベンチャー{組織|そしき}",
            "Tổ chức khởi nghiệp nội bộ (Intrapreneurship)",
            "{社内|しゃない}の{人材|じんざい}が{集|あつ}まって{準独立的|じゅんどくりつてき}な{事業|じぎょう}を{起業|きぎょう}し、{経営者|けいえいしゃ}としての{権限|けんげん}および{責任|せきにん}を{与|あた}えられた{組織|そしき}のこと。",
            "Nhân sự nội bộ tập hợp khởi nghiệp kinh doanh bán độc lập và được trao quyền hạn, trách nhiệm như giám đốc.",
          ),
        ),
      );

      // p.459-460: Executive Roles + 9-1-2 LP
      htmlParts.push(
        block(
          "p.459–460",
          hSub(
            "(3) {経営者|けいえいしゃ}の{役職|やくしょく}",
            "(3) Các chức danh điều hành cấp cao (C-suite)",
          ) +
            bi(
              "{日本|にほん}の{経営執行担当者|けいえいしっこうたんとうしゃ}は{代表取締役|だいひょうとりしまりやく}で、{会社|かいしゃ}を{代表|だいひょう}する{存在|そんざい}であるとともに、{経営|けいえい}の{最高責任者|さいこうせきにんしゃ}でもあります。{経営者|けいえいしゃ}の{役職|やくしょく}には、{次|つぎ}のようなものがあります。",
              "Các chức danh lãnh đạo doanh nghiệp:",
            ) +
            tbl(
              [
                ["{名称|めいしょう}", "Chức danh"],
                ["{説明|せつめい}", "Mô tả"],
              ],
              [
                [
                  "CEO",
                  [
                    "「{最高経営責任者|さいこうけいえいせきにんしゃ}」のこと。{会社|かいしゃ}の{代表|だいひょう}として{経営|けいえい}の{責任|せきにん}を{負|お}う{立場|たちば}にある{人|ひと}。「Chief Executive Officer」の{略|りゃく}。",
                    "Giám đốc điều hành (Chief Executive Officer): người chịu trách nhiệm cao nhất về điều hành doanh nghiệp.",
                  ],
                ],
                [
                  "COO",
                  [
                    "「{最高執行責任者|さいこうしっこうせきにんしゃ}」のこと。CEOのもとで{業務運営|ぎょうむうんえい}の{責任|せきにん}を{負|お}う{立場|たちば}にある{人|ひと}。「Chief Operating Officer」の{略|りゃく}。",
                    "Giám đốc vận hành (Chief Operating Officer): chịu trách nhiệm vận hành nghiệp vụ dưới quyền CEO.",
                  ],
                ],
                [
                  "CIO",
                  [
                    "「{最高情報責任者|さいこうじょうほうせきにんしゃ}」のこと。{情報管理|じょうほうかんり}や{情報|じょうほう}システム{戦略|せんりゃく}など{情報関係|じょうほうかんけい}の{責任|せきにん}を{負|お}う{立場|たちば}にある{人|ひと}。「Chief Information Officer」の{略|りゃく}。",
                    "Giám đốc thông tin (Chief Information Officer): chịu trách nhiệm chiến lược hệ thống thông tin và quản lý thông tin.",
                  ],
                ],
                [
                  "CISO",
                  [
                    "「{最高情報|さいこうじょうほう}セキュリティ{責任者|せきにんしゃ}」のこと。{情報|じょうほう}セキュリティ{関係|かんけい}の{責任|せきにん}を{負|お}う{立場|たちば}にある{人|ひと}。「Chief Information Security Officer」の{略|りゃく}。",
                    "Giám đốc an ninh thông tin (Chief Information Security Officer).",
                  ],
                ],
                [
                  "CFO",
                  [
                    "「{最高財務責任者|さいこうざいむせきにんしゃ}」のこと。{資金|しきん}の{調達|ちょうたつ}や{財政|ざいせい}など{財務関係|ざいむかんけい}の{管理|かんり}の{責任|せきにん}を{負|お}う{立場|たちば}にある{人|ひと}。「Chief Financial Officer」の{略|りゃく}。",
                    "Giám đốc tài chính (Chief Financial Officer).",
                  ],
                ],
                [
                  "CPO",
                  [
                    "「{最高|さいこう}プライバシー{責任者|せきにんしゃ}」のこと。{個人情報|こじんじょうほう}の{管理|かんり}の{責任|せきにん}を{負|お}う{立場|たちば}にある{人|ひと}。「Chief Privacy Officer」の{略|りゃく}。",
                    "Giám đốc quyền riêng tư (Chief Privacy Officer): quản lý thông tin cá nhân.",
                  ],
                ],
                [
                  "CTO",
                  [
                    "「{最高技術責任者|さいこうぎじゅつせきにんしゃ}」のこと。{技術戦略|ぎじゅつせんりゃく}や{技術推進|ぎじゅつすいしん}など{技術関係|ぎじゅつかんけい}の{責任|せきにん}を{負|お}う{立場|たちば}にある{人|ひと}。「Chief Technical Officer」の{略|りゃく}。",
                    "Giám đốc công nghệ (Chief Technical Officer).",
                  ],
                ],
              ],
            ) +
            secHead(
              "9-1-2 {業務分析|ぎょうむぶんせき}・データ{利活用|りかつよう}",
              "9-1-2 Phân tích nghiệp vụ và Khai thác dữ liệu",
              "sec-9-1-2",
            ) +
            bi(
              "{企業活動|きぎょうかつどう}を{行|おこな}う{際|さい}には、{経営|けいえい}レベルや{生産現場|せいさんげんば}レベルで{抱|かか}える{問題|もんだい}を{分析|ぶんせき}・{解決|かいけつ}し、{改善|かいぜん}することが{重要|じゅうよう}となります。<br>{経営|けいえい}における{問題|もんだい}の{分析|ぶんせき}や{解決|かいけつ}をするための{手法|しゅほう}のことを「OR(オペレーションズリサーチ)」といいます。{一方|いっぽう}、{生産現場|せいさんげんば}やサービスにおける{問題|もんだい}を{改善|かいぜん}するための{手法|しゅほう}のことを「IE(インダストリアルエンジニアリング)」といいます。",
              "Phân tích và giải quyết vấn đề ở cấp quản trị gọi là OR (Nghiên cứu vận trù - Operations Research), còn ở hiện trường sản xuất/dịch vụ gọi là IE (Kỹ thuật công nghiệp - Industrial Engineering).",
            ) +
            hNum(
              1,
              "{配分問題|はいぶんもんだい}・{輸送問題|ゆそうもんだい}",
              "1. Bài toán phân phối và Bài toán vận chuyển",
            ) +
            bi(
              "「{配分問題|はいぶんもんだい}」とは、{少|すく}ない{投資|とうし}で{最大限|さいだいげん}の{利益|りえき}を{得|え}るために、{経営資源|けいえいしげん}の{配分|はいぶん}を{計画|けいかく}することです。「{輸送問題|ゆそうもんだい}」とは、{物品|ぶっぴん}などを{輸送|ゆそう}する{際|さい}の{運賃|うんちん}を{最小限|さいしょうげん}に{抑|おさ}えるために、{発送元|はっそうもと}から{発送先|はっそうさき}への{輸送量|ゆそうりょう}を{計画|けいかく}することです。{配分問題|はいぶんもんだい}や{輸送問題|ゆそうもんだい}など{定式化|ていしきか}が{可能|かのう}な{問題|もんだい}を{解決|かいけつ}する{手法|しゅほう}に「{線形計画法|せんけいけいかくほう}」があります。<br>{線形計画法|せんけいけいかくほう}とは、{一定|いってい}の{制約条件|せいやくじょうけん}にある{資源|しげん}をどのように{配分|はいぶん}したら{最大|さいだい}の{効果|こうか}({利益|りえき})が{得|え}られるか、という{問題|もんだい}を{解|と}く{手法|しゅほう}です。「LP{法|ほう}」ともいいます。",
              'Bài toán phân phối (tối đa hóa lợi nhuận với nguồn lực hữu hạn) và Bài toán vận chuyển (tối thiểu hóa chi phí vận tải) được giải bằng "Quy hoạch tuyến tính (Linear Programming - LP)".',
            ) +
            `<div class="ex-box"><span class="ex-badge">{例|れい} / Ví dụ</span>
    ${bi(
      "KとLを{複数個組|ふくすうこく}み{合|あ}わせて{箱詰|はこづ}めした{商品|しょうひん}Mと{商品|しょうひん}Nの、1{日|にち}の{販売利益|はんばいりえき}を{最大|さいだい}にするように{製造|せいぞう}した{場合|ばあい}の{利益|りえき}は{何円|なんえん}か。1{日|にち}の{最大製造能力|さいだいせいぞうのうりょく}は、Kが360{個|こ}、Lが240{個|こ}とする。",
      "Sản phẩm M cần 6 K + 2 L (lãi 600 yên); Sản phẩm N cần 3 K + 4 L (lãi 400 yên). Năng lực sản xuất tối đa mỗi ngày: K = 360 cái, L = 240 cái. Lợi nhuận tối đa 1 ngày là bao nhiêu?",
    )}
    ${tbl(
      [
        ["", ""],
        ["K({個|こ})", "K (cái)"],
        ["L({個|こ})", "L (cái)"],
        ["{販売利益|はんばいりえき}({円|えん})", "Lợi nhuận (yên)"],
      ],
      [
        ["{商品|しょうひん}M", "6", "2", "600"],
        ["{商品|しょうひん}N", "3", "4", "400"],
        ["{式|しき}", "6x + 3y ≤ 360", "2x + 4y ≤ 240", "Z = 600x + 400y"],
      ],
    )}
    ${bi(
      "① {制約条件式|せいやくじょうけんしき}: 6x+3y≤360, 2x+4y≤240, x≥0, y≥0<br>② {目的関数|もくてきかんすう}: Z = 600x + 400y<br>③ グラフから{頂点|ちょうてん}①(0,60), ②(40,40), ③(60,0)を{求|もと}める。<br>④ {代入|だいにゅう}: ① 24,000{円|えん}, ② 40,000{円|えん}, ③ 36,000{円|えん}。したがって{最大販売利益|さいだいはんばいりえき}は<b>40,000{円|えん}</b>（M, Nともに40{箱|はこ}）。",
      "Giải 4 bước: Lập bất phương trình ràng buộc → Hàm mục tiêu Z → Vẽ đồ thị tìm các đỉnh ①(0,60), ②(40,40), ③(60,0) → Thay vào Z được đỉnh ②(40,40) cho lợi nhuận lớn nhất <b>40,000 yên</b> (mỗi loại 40 hộp).",
    )}
    ${diag(SVGS.lpGraph, "{線形計画法|せんけいけいかくほう}のグラフ", "Đồ thị miền nghiệm LP")}
    <div class="sim-card">
      <div class="sim-title">🖱️ Tương tác: Bấm chọn từng đỉnh trên đồ thị LP để kiểm tra lợi nhuận Z = 600x + 400y</div>
      <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:8px;">
        <button class="btn-ctrl" onclick="showLP(0,60)">Đỉnh ① (0, 60)</button>
        <button class="btn-ctrl active" onclick="showLP(40,40)">Đỉnh ② (40, 40)</button>
        <button class="btn-ctrl" onclick="showLP(60,0)">Đỉnh ③ (60, 0)</button>
      </div>
      <div class="sim-result" id="lpRes">Tại đỉnh <b>(40, 40)</b>: Z = 600×40 + 400×40 = <b>40,000 yên</b> (Lớn nhất! Dùng hết K: 6×40+3×40=360, L: 2×40+4×40=240)</div>
    </div>
  </div>`,

          refCard(
            "OR / IE / LP / {定式化|ていしきか}",
            "OR / IE / LP / Mô hình hóa",
            "<b>OR</b>(Operations Research): {科学的手法|かがくてきしゅほう}・{数学|すうがく}・コンピュータで{経営計画|けいえいけいかく}の{最適解|さいてきかい}を{見|み}つける。<br><b>IE</b>(Industrial Engineering): {作業時間|さぎょうじかん}や{原価管理|げんかかんり}など{生産現場|せいさんげんば}の{改善手法|かいぜんしゅほう}。<br><b>{定式化|ていしきか}</b>：{問題|もんだい}を{一定|いってい}のルールで{記述|きじゅつ}・{整理|せいり}すること。<br><b>LP</b>：Linear Programming の{略|りゃく}。",
            "OR: Tối ưu quyết định quản trị bằng toán/máy tính. IE: Cải tiến hiện trường sản xuất. Mô hình hóa: Biểu diễn bài toán thành công thức.",
          ) +
            refCard(
              "シンプレックス{法|ほう} / {最適化問題|さいてきかもんだい} / {動的計画法|どうてきけいかくほう}",
              "Đơn hình / Tối ưu hóa / Quy hoạch động",
              "<b>シンプレックス{法|ほう}</b>：{制約条件式|せいやくじょうけんしき}が3つ{以上|いじょう}ある{場合|ばあい}に{使|つか}われるLPの{解法|かいほう}。<br><b>{最適化問題|さいてきかもんだい}</b>：{目的達成|もくてきたっせい}のための{最小値|さいしょうち}・{最大値|さいだいち}を{求|もと}めること。<br><b>{動的計画法|どうてきけいかくほう}</b>：{部分的な解|ぶぶんてきなかい}を{用|もち}いて{全体|ぜんたい}の{問題|もんだい}を{解|と}く{手法|しゅほう}。",
              "Phương pháp Đơn hình (Simplex) dùng khi có ≥ 3 ràng buộc. Quy hoạch động giải bài toán lớn bằng các lời giải con.",
            ),
        ),
      );

      // p.461-462: Inventory EOQ
      htmlParts.push(
        block(
          "p.461–462",
          hNum(2, "{在庫問題|ざいこもんだい}", "2. Bài toán tồn kho") +
            bi(
              "{企業|きぎょう}にとって{在庫|ざいこ}を{管理|かんり}することは、{経営|けいえい}の{基盤|きばん}を{支|ささ}えることでもあります。{在庫|ざいこ}は、{多|おお}すぎても{少|すく}なすぎても、{需要|じゅよう}と{供給|きょうきゅう}のバランスが{崩|くず}れてしまいます。また、{多|おお}すぎる{在庫|ざいこ}は、{企業|きぎょう}の{資金|しきん}を{圧迫|あっぱく}し、{費用|ひよう}の{増大|ぞうだい}につながります。{在庫量|ざいこりょう}は、{常|つね}に{適量|てきりょう}の{在庫量|ざいこりょう}を{保|たも}つことが{重要|じゅうよう}です。",
              "Tồn kho quá nhiều gây ứ đọng vốn và tăng chi phí, quá ít làm mất cân bằng cung cầu. Cần duy trì lượng tồn kho hợp lý.",
            ) +
            hSub(
              "(1) {経済的発注量|けいざいてきはっちゅうりょう} (EOQ)",
              "(1) Lượng đặt hàng kinh tế (EOQ)",
            ) +
            bi(
              "「{経済的発注量|けいざいてきはっちゅうりょう}」とは、{在庫|ざいこ}を{補充|ほじゅう}する{際|さい}の{最適|さいてき}な{発注量|はっちゅうりょう}のことです。「EOQ」ともいいます。{在庫補充|ざいこほじゅう}にかかわる「{発注費用|はっちゅうひよう}」と「{在庫維持費用|ざいこいじひよう}」を{最小限|さいしょうげん}に{抑|おさ}えることは、{利益|りえき}の{確保|かくほ}につながります。",
              "EOQ là lượng đặt hàng tối ưu giúp tổng chi phí đặt hàng và chi phí duy trì tồn kho đạt mức thấp nhất.",
            ) +
            tbl(
              [
                ["{名称|めいしょう}", "Khoản mục"],
                ["{説明|せつめい}", "Giải thích"],
              ],
              [
                [
                  "{発注費用|はっちゅうひよう}",
                  [
                    "1{回|かい}の{発注|はっちゅう}にかかる{費用|ひよう}。1{回当|かいあ}たりの{発注数|はっちゅうすう}が{多|おお}ければ{発注回数|はっちゅうかいすう}が{減|へ}るため、{全体|ぜんたい}の{費用|ひよう}は{少|すく}なくなる。",
                    "Chi phí mỗi lần đặt hàng. Đặt càng nhiều mỗi lần thì số lần đặt càng ít, chi phí giảm.",
                  ],
                ],
                [
                  "{在庫維持費用|ざいこいじひよう}",
                  [
                    "{倉庫|そうこ}の{管理費|かんりひ}など{在庫|ざいこ}を{維持|いじ}するために{必要|ひつよう}な{費用|ひよう}。{在庫数|ざいこすう}が{多|おお}かったり{保管期間|ほかんきかん}が{長|なが}かったりすると{費用|ひよう}は{増加|ぞうか}する。",
                    "Chi phí lưu kho, bảo quản. Tồn kho càng nhiều thì chi phí này càng tăng.",
                  ],
                ],
                [
                  "{在庫総費用|ざいこそうひよう}",
                  [
                    "{発注費用|はっちゅうひよう}と{在庫維持費用|ざいこいじひよう}を{合計|ごうけい}した{費用|ひよう}。",
                    "Tổng chi phí tồn kho = Chi phí đặt hàng + Chi phí duy trì tồn kho.",
                  ],
                ],
              ],
            ) +
            `<div class="ex-box"><span class="ex-badge">{例|れい} / Ví dụ EOQ</span>
    ${bi(
      "・{発注|はっちゅう}はロット{単位|たんい}で{行|おこな}い、1ロット=500{個|こ}。・{在庫維持費用|ざいこいじひよう}=1ロットあたり15,000{円|えん}。・1{回|かい}の{発注費用|はっちゅうひよう}=6,000{円|えん}。・{期間内|きかんない}の{使用量|しようりょう}=20,000{個|こ}。<br>① {発注回数|はっちゅうかいすう}={使用量|しようりょう}÷({発注量|はっちゅうりょう}×500) [{小数点以下切上|しょうすうてんいかきりあ}げ] ② {発注費用|はっちゅうひよう}={回数|かいすう}×6,000 ③ {維持費用|いじひよう}={発注量|はっちゅうりょう}×15,000 ④ {総費用|そうひよう}=②+③",
      "Mỗi lô = 500 cái; Phí lưu kho = 15,000 yên/lô; Phí đặt = 6,000 yên/lần; Tổng nhu cầu = 20,000 cái. Tính tổng chi phí từ 1 đến 5 lô:",
    )}
    ${tbl(
      [
        ["{発注量|はっちゅうりょう}", "Số lô"],
        ["{発注回数|はっちゅうかいすう}", "Số lần đặt"],
        ["{発注費用|はっちゅうひよう}", "Phí đặt"],
        ["{在庫維持費用|ざいこいじひよう}", "Phí lưu kho"],
        ["{在庫総費用|ざいこそうひよう}", "Tổng phí"],
      ],
      [
        [
          "1",
          "20,000÷(1×500)=40",
          "40×6,000=240,000",
          "1×15,000=15,000",
          "255,000円",
        ],
        [
          "2",
          "20,000÷(2×500)=20",
          "20×6,000=120,000",
          "2×15,000=30,000",
          "150,000円",
        ],
        [
          "3",
          "20,000÷(3×500)≒14",
          "14×6,000=84,000",
          "3×15,000=45,000",
          "129,000円",
        ],
        [
          "<b>4</b>",
          "<b>20,000÷(4×500)=10</b>",
          "<b>10×6,000=60,000</b>",
          "<b>4×15,000=60,000</b>",
          '<b style="color:#dc2626">120,000円 (MIN!)</b>',
        ],
        [
          "5",
          "20,000÷(5×500)=8",
          "8×6,000=48,000",
          "5×15,000=75,000",
          "123,000円",
        ],
      ],
    )}
    ${bi("したがって、{在庫総費用|ざいこそうひよう}が{最小|さいしょう}(120,000{円|えん})となる{発注量|はっちゅうりょう}は<b>4ロット</b>になり、これが{経済的発注量|けいざいてきはっちゅうりょう}となる。", "Khi đặt 4 lô, phí đặt (60,000) = phí lưu kho (60,000) và tổng chi phí đạt cực tiểu 120,000 yên.")}
  </div>` +
            hSub(
              "(2) {発注方式|はっちゅうほうしき}",
              "(2) Phương thức đặt hàng",
            ) +
            bi(
              "●<b>{定量発注方式|ていりょうはっちゅうほうしき}</b>：{発注|はっちゅう}する{量|りょう}を{定|さだ}め、その{都度|つど}、{発注|はっちゅう}する{時期|じき}を{検討|けんとう}する{方式|ほうしき}のことです。{発注点|はっちゅうてん}により、{発注|はっちゅう}する{時期|じき}を{決定|けってい}します。<br>●<b>{定期発注方式|ていきはっちゅうほうしき}</b>：{発注|はっちゅう}する{時期|じき}({間隔|かんかく})を{定|さだ}め、その{都度|つど}、{発注量|はっちゅうりょう}を{検討|けんとう}する{方式|ほうしき}のことです。{発注量|はっちゅうりょう}を{決定|けってい}するためには、{需要予測|じゅようよそく}の{正確|せいかく}さが{求|もと}められます。",
              '● <b>Đặt hàng định lượng</b>: Cố định số lượng đặt (EOQ), khi tồn kho tụt xuống "Điểm đặt hàng (発注点)" thì đặt.<br>● <b>Đặt hàng định kỳ</b>: Cố định chu kỳ thời gian đặt hàng, mỗi lần đặt sẽ tính lại số lượng dựa theo dự báo nhu cầu.',
            ) +
            diag(
              SVGS.eoqAndOrder,
              "EOQと{定量|ていりょう}・{定期発注方式|ていきはっちゅうほうしき}",
              "Đường cong EOQ & Hai phương thức đặt hàng",
            ),

          refCard(
            "EOQ / {特性|とくせい} / ロット",
            "EOQ / Đặc tính / Lô (Lot)",
            "<b>EOQ</b>：Economic Ordering Quantity の{略|りゃく}。<br><b>{特性|とくせい}</b>：{在庫総費用|ざいこそうひよう}は、{発注費用|はっちゅうひよう}と{在庫維持費用|ざいこいじひよう}が{同|おな}じ{値|あたい}になる{点|てん}(グラフで{交|まじ}わる{点|てん})で{最小|さいしょう}となる。<br><b>ロット</b>：{生産|せいさん}や{出荷|しゅっか}の{単位|たんい}となる、{同|おな}じ{商品|しょうひん}の{集|あつ}まりのこと。",
            "Tổng chi phí tồn kho nhỏ nhất tại giao điểm của đường chi phí đặt hàng và đường chi phí lưu kho.",
          ) +
            refCard(
              "{発注点|はっちゅうてん} / {安全在庫|あんぜんざいこ}",
              "Điểm đặt hàng / Tồn kho an toàn",
              "<b>{発注点|はっちゅうてん}</b>：{発注|はっちゅう}するタイミングをあらかじめ{設定|せってい}した{在庫量|ざいこりょう}のこと。<br><b>{安全在庫|あんぜんざいこ}</b>：{不測|ふそく}の{事態|じたい}に{備|そな}え、{確保|かくほ}しておく{在庫|ざいこ}のこと。",
              "Điểm đặt hàng là mức tồn kho kích hoạt việc đặt thêm. Tồn kho an toàn là lượng dự phòng cho biến cố bất ngờ.",
            ),
        ),
      );

      // p.463-468: Decision, Work Measurement, QC7 & New QC7
      htmlParts.push(
        block(
          "p.463–468",
          hNum(3, "{意思決定|いしけってい}", "3. Ra quyết định") +
            bi(
              "「{意思決定|いしけってい}」とは、{不確実|ふかくじつ}な{将来|しょうらい}のことについて{意思|いし}を{決定|けってい}し、{経営|けいえい}における{方針|ほうしん}を{定|さだ}めることです。{意思決定|いしけってい}の{手法|しゅほう}には、「{決定表|けっていひょう}」や「{決定木|けっていぎ}」があります。<br>{決定表|けっていひょう}は、{収集|しゅうしゅう}したデータをもとに、{条件|じょうけん}と{行動|こうどう}の{関係|かんけい}を{表形式|ひょうけいしき}で{整理|せいり}したものです。また、{選択|せんたく}や{分岐|ぶんき}を{階層化|かいそうか}し、{樹形図|じゅけいず}({枝|えだ}かれの{形|かたち}で{表|あらわ}した{図|ず})に{描|えが}き{表|あらわ}したものを{決定木|けっていぎ}といいます。",
              "Hai công cụ ra quyết định phổ biến: Bảng quyết định (Decision Table - trình bày điều kiện & hành động dạng bảng) và Cây quyết định (Decision Tree - sơ đồ nhánh cây).",
            ) +
            tbl(
              [
                [
                  "{決定表|けっていひょう} (Decision Table)",
                  "Điều kiện / Hành động",
                ],
                ["①", "Y/Y"],
                ["②", "Y/N"],
                ["③", "N/Y"],
                ["④", "N/N"],
              ],
              [
                [
                  "{情報処理技術者資格|じょうほうしょりぎじゅつしゃしかく}",
                  "Y",
                  "Y",
                  "N",
                  "N",
                ],
                ["{英検資格|えいけんしかく}", "Y", "N", "Y", "N"],
                ["{手当て|てあて}8,000{円|えん}", "X", "X", "－", "－"],
                ["{手当て|てあて}5,000{円|えん}", "X", "－", "X", "－"],
              ],
            ) +
            diag(
              SVGS.decisionTree,
              "{決定木|けっていぎ}（ディシジョンツリー）",
              "Ví dụ Cây quyết định trợ cấp bằng cấp",
            ) +
            hNum(4, "{作業測定|さぎょうそくてい}", "4. Đo lường công việc") +
            bi(
              "「{作業測定|さぎょうそくてい}」とは、{工場|こうじょう}などの{生産現場|せいさんげんば}で{働|はたら}く{人|ひと}の{作業|さぎょう}を{測定|そくてい}することです。",
              "Đo lường công việc tại xưởng sản xuất để tính thời gian chuẩn và cải tiến dây chuyền:",
            ) +
            tbl(
              [
                ["{名称|めいしょう}", "Phương pháp"],
                ["{説明|せつめい}", "Giải thích"],
              ],
              [
                [
                  "{作業時間分析法|さぎょうじかんぶんせきほう}",
                  [
                    "{作業時間|さぎょうじかん}の{分析|ぶんせき}に{使|つか}われる{手法|しゅほう}。ストップウォッチなどを{使|つか}って、{実際|じっさい}の{作業動作|さぎょうどうさ}を{数回|すうかい}にわたり{反復測定|はんぷくそくてい}し、{作業時間|さぎょうじかん}を{分析|ぶんせき}する。",
                    "Dùng đồng hồ bấm giờ đo lặp lại động tác thực tế.",
                  ],
                ],
                [
                  "PTS{法|ほう}",
                  [
                    "{作業|さぎょう}に{必要|ひつよう}な{標準時間|ひょうじゅんじかん}を{見積|みつ}もるときに{使|つか}われる{手法|しゅほう}。{作業|さぎょう}を{基本動作|きほんどうさ}に{分解|ぶんかい}し、{基本動作|きほんどうさ}の{標準時間|ひょうじゅんじかん}を{定義|ていぎ}する。「Predetermined Time Standard」の{略|りゃく}。",
                    "Phân tách công việc thành các động tác cơ bản có thời gian chuẩn định trước để ước lượng.",
                  ],
                ],
                [
                  "ワークサンプリング{法|ほう}",
                  [
                    "{稼働分析|かどうぶんせき}に{使|つか}われる{手法|しゅほう}。{観測回数|かんそくかいすう}や{観測時刻|かんそくじこく}を{決|き}めて、ある{作業者|さぎょうしゃ}の{作業状況|さぎょうじょうきょう}を{観測|かんそく}し、{作業内容|さぎょうないよう}や{時間配分|じかんはいぶん}などを{分析|ぶんせき}する。「{瞬間観測法|しゅんかんかんそくほう}」ともいう。",
                    "Phương pháp lấy mẫu công việc / quan sát tức thời theo thời điểm ngẫu nhiên để phân tích tỷ lệ thời gian làm việc.",
                  ],
                ],
              ],
            ) +
            hNum(5, "{品質管理|ひんしつかんり}", "5. Quản lý chất lượng (QC)") +
            hSub(
              "(1) QC{七|なな}つ{道具|どうぐ}",
              "(1) 7 công cụ QC (Dữ liệu định lượng)",
            ) +
            bi(
              "「QC{七|なな}つ{道具|どうぐ}」とは、{業務|ぎょうむ}の{問題点|もんだいてん}を{整理|せいり}・{分析|ぶんせき}することで、{製品|せいひん}の{品質|ひんしつ}を{維持向上|いじこうじょう}させるための{統計的|とうけいてき}な{手法|しゅほう}のことです。{数値|すうち}で{表|あらわ}すことができる{定量的|ていりょうてき}データの{分析|ぶんせき}に{用|もち}いられます。",
              "Dùng để phân tích <b>dữ liệu định lượng</b> (biểu diễn bằng con số):",
            ) +
            tbl(
              [
                ["{道具|どうぐ}", "Công cụ"],
                ["{特徴|とくちょう}・{用途|ようと}", "Đặc điểm & Công dụng"],
              ],
              [
                [
                  "●ヒストグラム",
                  [
                    "{測定|そくてい}したデータをいくつかの{区間|くかん}に{分|わ}け、データの{分布状態|ぶんぷじょうたい}を{棒|ぼう}グラフで{表|あらわ}したもの。{中心|ちゅうしん}の{位置|いち}やばらつきなどを{確認|かくにん}できる。",
                    "Biểu đồ tần suất (cột): kiểm tra vị trí trung tâm và độ phân tán của dữ liệu.",
                  ],
                ],
                [
                  "●パレート{図|ず}",
                  [
                    "{項目別|こうもくべつ}に{集計|しゅうけい}したデータを{数値|すうち}の{大|おお}きい{順|じゅん}に{並|なら}べた{棒|ぼう}グラフと、その{累積値|るいせきち}を{折|お}れ{線|せん}グラフで{表|あらわ}したもの。{重要度|じゅうようど}を{分析|ぶんせき}する「ABC{分析|ぶんせき}」（{上位|じょうい}70%をA{群|ぐん}、70〜90%をB{群|ぐん}、{残|のこ}りをC{群|ぐん}）にも{応用|おうよう}される。",
                    "Biểu đồ Pareto: cột giảm dần + đường tích lũy %, ứng dụng trong phân tích ABC (Nhóm A chiếm 70% cần quản lý trọng tâm).",
                  ],
                ],
                [
                  "●{散布図|さんぷず}",
                  [
                    "2つの{属性値|ぞくせいち}を{縦軸|たてじく}と{横軸|よこじく}にとって、2{種類|しゅるい}のデータ{間|かん}の{相関関係|そうかんかんけい}（{正|せい}の{相関|そうかん}、{負|ふ}の{相関|そうかん}、{無相関|むそうかん}）を{表|あらわ}す{手法|しゅほう}。",
                    "Biểu đồ phân tán: xem tương quan thuận, nghịch hay không tương quan giữa 2 biến.",
                  ],
                ],
                [
                  "●{特性要因図|とくせいよういんず}",
                  [
                    "{問題|もんだい}となっている{特性|とくせい}({結果|けっか})と、それに{関係|かんけい}するとみられる{要因|よういん}({原因|げんいん})を{魚|さかな}の{骨|ほね}のような{図|ず}で{表|あらわ}す{手法|しゅほう}。「フィッシュボーンチャート」ともいう（4M：{作業方法|さぎょうほうほう}・{材料|ざいりょう}・{設備|せつび}・{作業員|さぎょういん}）。",
                    "Biểu đồ xương cá (Ishikawa): phân tích nguyên nhân dẫn đến kết quả.",
                  ],
                ],
                [
                  "●チェックシート",
                  [
                    "{点検|てんけん}する{項目|こうもく}などを{表|ひょう}にして、{簡単|かんたん}に{分析結果|ぶんせきけっか}を{確認|かくにん}できるように{表|あらわ}したもの。",
                    "Bảng kiểm tra đánh dấu nhanh các hạng mục.",
                  ],
                ],
                [
                  "●{層別|そうべつ}",
                  [
                    "{収集|しゅうしゅう}したデータや{調査結果|ちょうさけっか}を{特性|とくせい}ごとに{分類|ぶんるい}して、{表|あらわ}したもの。",
                    "Phân tầng/phân nhóm dữ liệu theo đặc tính (ca làm, máy móc...).",
                  ],
                ],
                [
                  "●{管理図|かんりず}",
                  [
                    "{工程|こうてい}の{状態|じょうたい}を{折|お}れ{線|せん}グラフで{表|あらわ}す{手法|しゅほう}。{異常|いじょう}の{判断基準|はんだんきじゅん}：①{上方|じょうほう}・{下方管理限界|かほうかんりげんかい}の{外側|そとがわ}に{現|あらわ}れる{点|てん}、②{中心線|ちゅうしんせん}の{上側|うわかわ}または{下側|したかわ}に、6{点以上|てんいじょう}の{点|てん}が{連続|れんぞく}して{現|あらわ}れる{場合|ばあい}の6{点目以降|てんめいこう}の{点|てん}。",
                    "Biểu đồ kiểm soát: phát hiện bất thường khi điểm vượt giới hạn kiểm soát (UCL/LCL) hoặc có ≥6 điểm liên tiếp nằm cùng 1 phía đường trung tâm (tính từ điểm thứ 6).",
                  ],
                ],
              ],
            ) +
            hSub(
              "(2) {新|しん}QC{七|なな}つ{道具|どうぐ}",
              "(2) 7 công cụ QC mới (Dữ liệu định tính)",
            ) +
            bi(
              "{定性的|ていせいてき}な{問題|もんだい}を{分析|ぶんせき}するために、「{新|しん}QC{七|なな}つ{道具|どうぐ}」という{手法|しゅほう}を{使用|しよう}します。TQMのツールとして{営業部門|えいぎょうぶもん}や{研究開発部門|けんきゅうかいはつぶもん}などで{使|つか}われています。",
              "Dùng cho <b>dữ liệu định tính</b> (khó biểu diễn bằng số) trong kinh doanh, R&D:",
            ) +
            tbl(
              [
                ["{道具|どうぐ}", "Công cụ"],
                ["{特徴|とくちょう}・{用途|ようと}", "Đặc điểm & Công dụng"],
              ],
              [
                [
                  "●{連関図|れんかんず}",
                  [
                    "{問題|もんだい}の{構造|こうぞう}を{解明|かいめい}するために、“{原因|げんいん}―{結果|けっか}”または“{目的|もくてき}―{手段|しゅだん}”の{関係|かんけい}を{矢印|やじるし}で{連結|れんけつ}して{表現|ひょうげん}する{手法|しゅほう}。",
                    "Sơ đồ quan hệ: nối nhân-quả phức tạp bằng mũi tên để tìm nguyên nhân gốc.",
                  ],
                ],
                [
                  "●{系統図|けいとうず}",
                  [
                    "{問題|もんだい}を{解決|かいけつ}する{手段|しゅだん}を{見|み}つけるために、“{目的|もくてき}―{手段|しゅだん}”の{連鎖|れんさ}を{階層的|かいそうてき}に{表現|ひょうげん}する{手法|しゅほう}。",
                    "Sơ đồ cây: triển khai phân cấp từ mục tiêu ra các biện pháp cụ thể.",
                  ],
                ],
                [
                  "●{親和図|しんわず}",
                  [
                    "データを{相互|そうご}の{親和性|しんわせい}によってまとめ、グループごとに{表札|ひょうさつ}を{付|つ}けて{整理|せいり}、{分析|ぶんせき}する{手法|しゅほう}。{漠然|ばくぜん}とした{問題|もんだい}を{整理|せいり}する。",
                    "Sơ đồ tương đồng (KJ): nhóm các ý kiến/dữ liệu gần nhau và đặt tiêu đề nhóm.",
                  ],
                ],
                [
                  "●PDPC",
                  [
                    "{目的|もくてき}に{達成|たっせい}するまでのプロセスを{整理|せいり}する{手法|しゅほう}。{不測|ふそく}の{事態|じたい}も{想定|そうてい}しプロセスを{最適化|さいてきか}する。「Process Decision Program Chart」の{略|りゃく}。",
                    "Biểu đồ chương trình quyết định quá trình: dự phòng các tình huống bất ngờ trên đường tới mục tiêu.",
                  ],
                ],
                [
                  "●アローダイアグラム",
                  [
                    "より{良|よ}い{作業計画|さぎょうけいかく}を{作成|さくせい}するための{手法|しゅほう}。{作業|さぎょう}の{順序関係|じゅんじょかんけい}と{必要|ひつよう}な{日数|にっすう}などを{矢印|やじるし}で{整理|せいり}して{表現|ひょうげん}する。{日程計画表|にっていけいかくひょう}(PERT)の{図|ず}としても{使|つか}われる。",
                    "Sơ đồ mũi tên (PERT): biểu diễn thứ tự công việc và số ngày cần thiết.",
                  ],
                ],
                [
                  "●マトリックス{図|ず}",
                  [
                    "{行|ぎょう}と{列|れつ}の{見出|みだ}し{部分|ぶぶん}に{分析|ぶんせき}する{要素|ようそ}を{配置|はいち}し、{交点|こうてん}に{関連|かんれん}を{記述|きじゅつ}する（◎○△×など）ことで{問題|もんだい}の{所在|しょざい}を{探索|たんさく}する{手法|しゅほう}。",
                    "Ma trận: đối chiếu 2 chiều hàng và cột để tìm mối liên hệ.",
                  ],
                ],
                [
                  "●マトリックスデータ{解析|かいせき}",
                  [
                    "マトリックスデータの{相関関係|そうかんかんけい}を{数値|すうち}データで{表現|ひょうげん}できる{場合|ばあい}に、データの{特性|とくせい}をとらえて{整理|せいり}する{手法|しゅほう}。（{例|れい}：{技術系|ぎじゅつけい}・{事務系|じむけい}スキルの2{軸|じく}プロット）",
                    "Phân tích dữ liệu ma trận: lượng hóa và biểu diễn tọa độ nhiều yếu tố (công cụ duy nhất trong New QC7 xử lý dữ liệu số).",
                  ],
                ],
              ],
            ) +
            diag(
              SVGS.qcTools,
              "QC{七|なな}つ{道具|どうぐ}・{新|しん}QC{七|なな}つ{道具|どうぐ}の{代表図解|だいひょうずかい}",
              "Sơ đồ Pareto, Xương cá, Biểu đồ kiểm soát & PERT",
            ),

          refCard(
            "{決定表|けっていひょう} / {決定木|けっていぎ} / ゲーム{理論|りろん}",
            "Bảng/Cây quyết định & Lý thuyết trò chơi",
            "<b>{決定表|けっていひょう}</b>＝ディシジョンテーブル。<b>{決定木|けっていぎ}</b>＝ディシジョンツリー。<br><b>ゲーム{理論|りろん}</b>：{複数|ふくすう}の{人|ひと}の{利害関係|りがいかんけい}を{研究|けんきゅう}して{意思決定|いしけってい}を{行|おこな}う{理論|りろん}。<br><b>ゼロ{和|わ}2{人|にん}ゲーム</b>：2{者|しゃ}が{互|たが}いに{勝|か}ち{負|ま}けを{競|きそ}い、{一方|いっぽう}の{利益|りえき}が{他方|たほう}の{損失|そんしつ}となる（{利害|りがい}が{相反|あいはん}）。<br><b>マキシミン{原理|げんり}</b>：{相手|あいて}がどのような{戦略|せんりゃく}に{出|で}ようとも、{最低限|さいていげん}の{利益|りえき}を{確保|かくほ}しよう（{最悪|さいあく}の中の{最善|さいぜん}）とする{考|かんが}え{方|かた}。",
            "Trò chơi tổng bằng 0: bên này thắng là bên kia thua. Nguyên lý Maximin: chọn phương án có kết quả tệ nhất cao nhất.",
          ) +
            refCard(
              "サーブリック / QC / {品質特性|ひんしつとくせい} / QFD",
              "Therblig / QC / QFD",
              "<b>サーブリック</b>：ギルブレスによって{提唱|ていしょう}された、{人間|にんげん}の{動作|どうさ}を{定義|ていぎ}したもの。つかむ、{探|さが}す、{考|かんが}える、{休|やす}む、{運|はこ}ぶなど18{種類|しゅるい}の基本要素。<br><b>QC</b>：Quality Control。<br><b>{品質機能展開|ひんしつきのうてんかい}</b>：{顧客|こきゃく}の{求|もと}める{品質|ひんしつ}を{実現|じつげん}するため、{開発|かいはつ}する{製品|せいひん}の{品質|ひんしつ}や{機能|きのう}を{定|さだ}め設計すること。",
              "Therblig: 18 động tác cơ bản của con người do Gilbreth đề xuất.",
            ) +
            refCard(
              "{定性的|ていせいてき}データ / PDPC / PERT",
              "Dữ liệu định tính / PDPC / PERT",
              "<b>{定性的|ていせいてき}データ</b>：{数値|すうち}で{表|あらわ}すことが{難|むずか}しいデータ。<br><b>PDPC</b>：Process Decision Program Chart。<br><b>PERT</b>：→「5-1-2 3 (4) アクティビティ{所要期間|しょようきかん}の{見積|みつ}り」。",
              "Dữ liệu định tính là dữ liệu khó biểu thị bằng số (ý kiến, văn bản).",
            ),
        ),
      );

      // p.469-471: Inspection, Forecasting, Other methods
      htmlParts.push(
        block(
          "p.469–471",
          hSub("(3) {検査手法|けんさしゅほう}", "(3) Phương pháp kiểm tra") +
            bi(
              "●<b>サンプリング</b>：{完成|かんせい}した{製品|せいひん}の{中|なか}から、いくつかのサンプルを{抜|ぬ}き{取|と}り、{品質|ひんしつ}をチェックする{検査手法|けんさしゅほう}。「{抜|ぬ}き{取|と}り{検査|けんさ}」ともいう。{母集団|ぼしゅうだん}(ロット)からn{個|こ}の{標本|ひょうほん}を{抜|ぬ}き{取|と}り、{不良品|ふりょうひん}がx{個以下|こいか}ならば{合格|ごうかく}、x+1{個以上|こいじょう}ならば{不合格|ふごうかく}とする。{分析|ぶんせき}には「OC{曲線|きょくせん}({検査特性曲線|けんさとくせいきょくせん})」を{使|つか}い、{不良率|ふりょうりつ}と{合格率|ごうかくつ}の{関係|かんけい}を{見|み}ます。OC{曲線|きょくせん}では、{不良率|ふりょうりつ}がp1より{小|ちい}さければ{合格率|ごうかくりつ}はL1{以上|いじょう}と{非常|ひじょう}に{高|たか}く、p2より{大|おお}きければL2{以下|いか}と{低|ひく}くなることを{表|あらわ}します。<br>●<b>シミュレーション</b>：{現実|げんじつ}に{想定|そうてい}される{条件|じょうけん}を{取|と}り{入|い}れて、{実際|じっさい}に{近|ちか}い{状況|じょうきょう}を{模擬的|もぎてき}に{作|つく}り{出|だ}して{実験|じっけん}する{手法|しゅほう}です。コンピュータを{使|つか}って{実験|じっけん}が{困難|こんなん}な{事象|じしょう}を{疑似的|ぎじてき}に{実験|じっけん}し、{結果|けっか}を{検証|けんしょう}できます。",
              "● <b>Lấy mẫu (Sampling)</b>: Rút n mẫu từ lô hàng; nếu số lỗi ≤ x thì đạt, ≥ x+1 thì loại. Phân tích bằng đường cong OC.<br>● <b>Mô phỏng (Simulation)</b>: Tạo tình huống giả lập gần thực tế trên máy tính để kiểm chứng những sự việc khó thí nghiệm trực tiếp.",
            ) +
            hNum(6, "{需要予測|じゅようよそく}", "6. Dự báo nhu cầu") +
            bi(
              "「{需要予測|じゅようよそく}」とは、{将来|しょうらい}の{需要|じゅよう}を{予測|よそく}することです。{代表的|だいひょうてき}な{手法|しゅほう}として、{時系列|じけいれつ}に{従|したが}ってデータを{分析|ぶんせき}する「{時系列分析|じけいれつぶんせき}」に「{移動平均法|いどうへいきんほう}」（{過去|かこ}の{売上|うりあげ}の{一定区間|いっていくかん}の{平均値|へいきんち}を{計算|けいさん}）と「{回帰分析|かいきぶんせき}」（{要因|よういん}と{結果|けっか}の{因果関係|いんがかんけい}を{分析|ぶんせき}）があります。<br>●<b>デルファイ{法|ほう}</b>：{将来起|しょうらいお}こり{得|う}る{事象|じしょう}に{関|かん}する{予測|よそく}を{行|おこな}う{方法|ほうほう}です。{複数|ふくすう}の{専門家|せんもんか}にそれぞれ{独自|どくじ}の{意見|いけん}を{出|だ}してもらい、それを{相互|そうご}にフィードバックして{再|ふたた}び{意見|いけん}を{出|だ}し{合|あ}う{作業|さぎょう}を{繰|く}り{返|かえ}し、{意見|いけん}を{統計的|とうけいてき}に{集約|しゅうやく}・{収束|しゅうそく}させます。",
              "Phân tích chuỗi thời gian gồm <b>Trung bình trượt</b> và <b>Phân tích hồi quy</b>. Ngoài ra còn có <b>Phương pháp Delphi</b>: lấy ý kiến độc lập của nhiều chuyên gia rồi phản hồi qua lại nhiều vòng để hội tụ dự báo.",
            ) +
            hNum(7, "その他の{手法|しゅほう}", "7. Các phương pháp khác") +
            hSub(
              "(1) データ{収集|しゅうしゅう}：●ブレーンストーミング",
              "(1) Thu thập dữ liệu: ● Brainstorming (Động não)",
            ) +
            bi(
              "「ブレーンストーミング」とは、ルールに{従|したが}ってグループで{意見|いけん}を{出|だ}し{合|あ}うことによって、{新|あたら}たなアイディアを{生|う}み{出|だ}し、{問題解決策|もんだいかいけつさく}を{導|みちび}き{出|だ}す{方法|ほうほう}です。",
              "Phương pháp họp nhóm đưa ra ý tưởng giải quyết vấn đề theo 4 quy tắc vàng:",
            ) +
            tbl(
              [
                ["ルール", "Quy tắc"],
                ["{説明|せつめい}", "Giải thích"],
              ],
              [
                [
                  "{批判禁止|ひはんきんし}",
                  [
                    "{人|ひと}の{意見|いけん}に{対|たい}して、{批判|ひはん}したり{批評|ひひょう}したりしない。",
                    "Cấm chỉ trích, phê phán ý kiến người khác để tránh ức chế phát biểu.",
                  ],
                ],
                [
                  "{質|しつ}より{量|りょう}",
                  [
                    "{短時間|たんじかん}に、できるだけ{多|おお}くの{意見|いけん}が{出|で}るようにする。",
                    "Ưu tiên số lượng hơn chất lượng trong thời gian ngắn.",
                  ],
                ],
                [
                  "{自由奔放|じゆうほんぽう}",
                  [
                    "{既成概念|きせいがいねん}や{固定観念|こていかんねん}にとらわれず、{自由|じゆう}に{発言|はつげん}できるようにする。",
                    "Phát biểu tự do, phóng khoáng không rào cản khuôn mẫu.",
                  ],
                ],
                [
                  "{結合|けつごう}・{便乗|びんじょう}",
                  [
                    "アイディアとアイディアを{結合|けつごう}したり、{他人|たにん}のアイディアを{利用|りよう}して{改善|かいぜん}したりする。",
                    "Kết hợp và phát triển dựa trên ý tưởng của người khác.",
                  ],
                ],
              ],
            ) +
            redBox([
              [
                "{人数|にんずう}は5〜8{名程度|めいていど} / {上下関係|じょうげかんけい}のない{同|おな}じ{階層|かいそう} / リラックスできる{場所|ばしょ} / リーダーが{盛|も}り{上|あ}げる / 1{時間以上|じかんいじょう}は{休憩|きゅうけい}を{入|い}れる",
                "Mẹo tiến hành: 5–8 người; cùng cấp bậc; không gian thoải mái; trưởng nhóm khuấy động; quá 1 giờ nên nghỉ giải lao.",
              ],
            ]) +
            hSub("(2) データ{分析|ぶんせき}", "(2) Phân tích dữ liệu") +
            bi(
              "●<b>クラスタ{分析|ぶんせき}</b>：{互|たが}いに{似|に}たものを{集|あつ}めてグループ{分|わ}けをして、{全体像|ぜんたいぞう}を{把握|はあく}する{分析手法|ぶんせきしゅほう}。<br>●<b>モンテカルロ{法|ほう}</b>：{乱数|らんすう}を{用|もち}いてシミュレーションを{何度|なんど}も{行|おこな}い、{近似値|きんじち}を{求|もと}める{計算方法|けいさんほうほう}。<br>●<b>レーダーチャート</b>：{中心点|ちゅうしんてん}からの{距離|きょり}で、{複数項目|ふくすうこうもく}の{比較|ひかく}やバランスを{表現|ひょうげん}するグラフ（{蜘蛛|くも}の{巣状|すじょう}）。",
              "● <b>Phân tích cụm (Cluster)</b>: Gom các đối tượng tương đồng thành nhóm.<br>● <b>Phương pháp Monte Carlo</b>: Dùng số ngẫu nhiên mô phỏng nhiều lần để tìm giá trị xấp xỉ.<br>● <b>Biểu đồ Radar</b>: So sánh độ cân bằng nhiều hạng mục (hình mạng nhện).",
            ),

          refCard(
            "OC / バスタブ{曲線|きょくせん} / {回帰分析|かいきぶんせき}",
            "OC / Đường cong bồn tắm / Hồi quy",
            "<b>OC</b>：Operating Characteristic。<br><b>バスタブ{曲線|きょくせん}</b>：→「2-2-2 2 (1) システムの{稼働率|かどうりつ}」。<br><b>{回帰分析|かいきぶんせき}</b>：→「1-1-2 2 (3) {散布図|さんぷず}」。",
            "OC là đặc tính vận hành.",
          ) +
            refCard(
              "ブレーンストーミング / フォーカスグループ",
              "Brainstorming / Nhóm tập trung",
              "<b>ブレーンストーミング</b>：“{脳|のう}に{嵐|あらし}を{起|お}こす”の{意味|いみ}。<br><b>フォーカスグループ</b>：あるテーマの{情報|じょうほう}を{収集|しゅうしゅう}するために、{複数|ふくすう}の{人|ひと}を{集|あつ}めてインタビューやディスカッションをすること（マーケティング{調査|ちょうさ}）。",
              "Focus Group là phương pháp phỏng vấn/thảo luận nhóm trong nghiên cứu marketing.",
            ) +
            refCard(
              "データマイニング / データウェアハウス",
              "Khai phá dữ liệu / Kho dữ liệu",
              "<b>データマイニング</b>：データウェアハウスなどに{蓄積|ちくせき}された{大量|たいりょう}のデータを{分析|ぶんせき}して、{法則性|ほうそくせい}や{規則性|きそくせい}を{導|みちび}き{出|だ}す{方法|ほうほう}のこと。",
              "Data Mining: phân tích dữ liệu lớn trong Data Warehouse để tìm quy luật.",
            ),
        ),
      );

      // 9-1-3: p.471-473
      htmlParts.push(
        block(
          "p.471–473",
          secHead(
            "9-1-3 {会計|かいけい}・{財務|ざいむ}",
            "9-1-3 Kế toán và Tài chính",
            "sec-9-1-3",
          ) +
            bi(
              "「{会計|かいけい}」とは、{損益|そんえき}の{発生|はっせい}を{記録|きろく}、{計算|けいさん}、{整理|せいり}することです。その{事務作業|じむさぎょう}を「{財務|ざいむ}」といいます。",
              '"Kế toán" là việc ghi chép, tính toán, sắp xếp các phát sinh lãi lỗ. Nghiệp vụ xử lý tài chính đó gọi là "Tài chính".',
            ) +
            hNum(
              1,
              "{売上高|うりあげだか}と{利益|りえき}",
              "1. Doanh thu và Lợi nhuận",
            ) +
            hSub("(1) {費用|ひよう}", "(1) Chi phí") +
            tbl(
              [
                ["{名称|めいしょう}", "Khoản mục"],
                ["{説明|せつめい}", "Giải thích"],
              ],
              [
                [
                  "{原価|げんか}",
                  [
                    "{商品|しょうひん}の{製造|せいぞう}や{仕入|しいれ}にかかった{費用|ひよう}。{販売|はんばい}した{商品|しょうひん}の{原価|げんか}のことを「{売上原価|うりあげげんか}」という。",
                    "Giá vốn hàng bán: chi phí sản xuất hoặc nhập hàng đã bán.",
                  ],
                ],
                [
                  "{変動費|へんどうひ}",
                  [
                    "{販売費用|はんばいひよう}や{商品配送費用|しょうひんはいそうひよう}などのように、{売上高|うりあげだか}に{応|おう}じて{必要|ひつよう}となる{費用|ひよう}。",
                    "Biến phí: chi phí thay đổi tỷ lệ theo doanh thu (vật tư, vận chuyển...).",
                  ],
                ],
                [
                  "{固定費|こていひ}",
                  [
                    "{設備費|せつびひ}や{人件費|じんけんひ}などのように、{売上高|うりあげだか}に{関係|かんけい}なく{必要|ひつよう}となる{費用|ひよう}。",
                    "Định phí: chi phí cố định không phụ thuộc doanh thu (thuê mặt bằng, khấu hao, lương cứng...).",
                  ],
                ],
                [
                  "{販売費及|はんばいひおよ}び{一般管理費|いっぱんかんりひ}",
                  [
                    "{販売業務|はんばいぎょうむ}や{一般管理業務|いっぱんかんりぎょうむ}など、{商品|しょうひん}の{販売|はんばい}や{製造|せいぞう}にかかったすべての{費用|ひよう}。「{営業費|えいぎょうひ}」ともいう。",
                    "Chi phí bán hàng và quản lý doanh nghiệp (SG&A / Chi phí kinh doanh).",
                  ],
                ],
              ],
            ) +
            hSub("(2) {利益|りえき}", "(2) Lợi nhuận") +
            tbl(
              [
                ["{名称|めいしょう}", "Loại lợi nhuận"],
                [
                  "{説明|せつめい}・{計算式|けいさんしき}",
                  "Giải thích & Công thức",
                ],
              ],
              [
                [
                  "{売上総利益|うりあげそうりえき}",
                  [
                    "{売上高|うりあげだか}から{売上原価|うりあげげんか}を{差|さ}し{引|ひ}いた{利益|りえき}。「{粗利益|あらりえき}」「{粗利|あらり}」ともいう。<br><b>{売上総利益|うりあげそうりえき} ＝ {売上高|うりあげだか} － {売上原価|うりあげげんか}</b>",
                    "Lợi nhuận gộp (Lãi gộp) = Doanh thu − Giá vốn hàng bán.",
                  ],
                ],
                [
                  "{営業利益|えいぎょうりえき}",
                  [
                    "{売上総利益|うりあげそうりえき}から「{販売費及|はんばいひおよ}び{一般管理費|いっぱんかんりひ}」を{差|さ}し{引|ひ}いて{得|え}られた{利益|りえき}。{本業|ほんぎょう}で{稼|かせ}いだ{利益|りえき}。<br><b>{営業利益|えいぎょうりえき} ＝ {売上総利益|うりあげそうりえき} － {販売費及|はんばいひおよ}び{一般管理費|いっぱんかんりひ}</b>",
                    "Lợi nhuận kinh doanh (từ hoạt động cốt lõi) = Lợi nhuận gộp − Chi phí BH & QLDN.",
                  ],
                ],
                [
                  "{経常利益|けいじょうりえき}",
                  [
                    "{営業利益|えいぎょうりえき}に{営業外収益|えいぎょうがいしゅうえき}を{加|くわ}え、{営業外費用|えいぎょうがいひよう}を{差|さ}し{引|ひ}いて{得|え}られた{利益|りえき}。{企業|きぎょう}の{総合的|そうごうてき}な{利益|りえき}。<br><b>{経常利益|けいじょうりえき} ＝ {営業利益|えいぎょうりえき} ＋ {営業外収益|えいぎょうがいしゅうえき} － {営業外費用|えいぎょうがいひよう}</b>",
                    "Lợi nhuận thông thường = Lợi nhuận KD + Thu nhập ngoài KD − Chi phí ngoài KD.",
                  ],
                ],
              ],
            ) +
            hSub(
              "(3) {損益分岐点|そんえきぶんきてん}",
              "(3) Điểm hòa vốn (Break-even Point)",
            ) +
            bi(
              "「{損益分岐点|そんえきぶんきてん}」とは、{売上高|うりあげだか}と{費用|ひよう}が{等|ひと}しく、{利益|りえき}・{損失|そんしつ}とも「0」になる{点|てん}のことです。このときの{売上高|うりあげだか}を「{損益分岐点売上高|そんえきぶんきてんうりあげだか}」といいます。<br><b>{損益分岐点売上高|そんえきぶんきてんうりあげだか} ＝ {固定費|こていひ} ÷ （1 － （{変動費|へんどうひ} ÷ {売上高|うりあげだか}））</b>",
              "Điểm hòa vốn là điểm mà Doanh thu = Tổng chi phí (Lợi nhuận = 0). Công thức: <b>Doanh thu hòa vốn = Định phí ÷ (1 − Tỷ lệ biến phí) = Định phí ÷ Tỷ lệ lãi đóng góp</b>.",
            ) +
            tbl(
              [
                ["{名称|めいしょう}", "Chỉ số"],
                ["{説明|せつめい}", "Công thức"],
              ],
              [
                [
                  "{変動費率|へんどうひりつ}",
                  [
                    "{売上高|うりあげだか}に{対|たい}する{変動費|へんどうひ}の{割合|わりあい}。<b>{変動費率|へんどうひりつ} ＝ {変動費|へんどうひ} ÷ {売上高|うりあげだか}</b>",
                    "Tỷ lệ biến phí = Biến phí ÷ Doanh thu",
                  ],
                ],
                [
                  "{貢献利益率|こうけんりえきりつ}",
                  [
                    "{売上高|うりあげだか}が{利益|りえき}に{貢献|こうけん}する{割合|わりあい}。「{限界利益率|げんかいりえきりつ}」ともいう。<b>{貢献利益率|こうけんりえきりつ} ＝ 1 － {変動費率|へんどうひりつ}</b>",
                    "Tỷ lệ lợi nhuận đóng góp (Lãi biên) = 1 − Tỷ lệ biến phí",
                  ],
                ],
              ],
            ) +
            `<div class="ex-box"><span class="ex-badge">{例|れい} / Ví dụ Điểm hòa vốn</span>
    ${bi(
      "{売上高|うりあげだか}100{万円|まんえん}、{変動費|へんどうひ}80{万円|まんえん}、{固定費|こていひ}10{万円|まんえん}の{場合|ばあい}：<br>① {変動費率|へんどうひりつ} = 80{万|まん} ÷ 100{万} = 0.8　② {貢献利益率|こうけんりえきりつ} = 1 - 0.8 = 0.2　③ {損益分岐点売上高|そんえきぶんきてんうりあげだか} = 10{万} ÷ 0.2 = <b>50{万円|まんえん}</b>",
      "Doanh thu 100 vạn, Biến phí 80 vạn, Định phí 10 vạn → Tỷ lệ biến phí = 0.8 → Tỷ lệ lãi đóng góp = 0.2 → Doanh thu hòa vốn = 10 vạn ÷ 0.2 = <b>50 vạn yên</b>.",
    )}
    ${diag(SVGS.bepGraph, "{損益分岐点|そんえきぶんきてん}グラフ", "Đồ thị Điểm hòa vốn")}
    <div class="sim-card">
      <div class="sim-title">🧮 Máy tính Điểm hòa vốn tương tác (損益分岐点シミュレータ)</div>
      <div class="sim-grid">
        <div class="sim-input"><label>Doanh thu / 売上高: <span id="vS">100</span> 万円</label><input type="range" id="inS" min="20" max="200" value="100" oninput="calcBEP()"/></div>
        <div class="sim-input"><label>Biến phí / 変動費: <span id="vV">80</span> 万円</label><input type="range" id="inV" min="5" max="150" value="80" oninput="calcBEP()"/></div>
        <div class="sim-input"><label>Định phí / 固定費: <span id="vF">10</span> 万円</label><input type="range" id="inF" min="5" max="80" value="10" oninput="calcBEP()"/></div>
      </div>
      <div class="sim-result" id="bepRes"></div>
    </div>
  </div>` +
            hSub(
              "(4) {機会損失|きかいそんしつ}",
              "(4) Tổn thất cơ hội (Opportunity Loss)",
            ) +
            bi(
              "{需要予測|じゅようよそく}を{見誤|みあやま}ったために{在庫|ざいこ}や{人員|じんいん}が{不足|ふそく}すると、{製品|せいひん}やサービスを{供給|きょうきゅう}できなくなり、{本来|ほんらい}ならば{計上|けいじょう}できた{可能性|かのうせい}のある{利益|りえき}を{得|え}られないことを「{機会損失|きかいそんしつ}」といいます。<br><b>{例|れい}</b>：{需要予測|じゅようよそく}1,000{個|こ}に{対|たい}して800{個|こ}しか{仕入|しい}れなかった{場合|ばあい}(1{個|こ}あたり{利益|りえき}500{円|えん})：(1,000 − 800) × 500{円|えん} ＝ <b>100,000{円|えん}</b>。",
              "Khi dự báo sai dẫn đến thiếu hàng/nhân lực và bỏ lỡ lợi nhuận đáng lẽ thu được. VD: Cầu 1,000 cái nhưng chỉ nhập 800 cái (lãi 500 yên/cái) → Tổn thất cơ hội = 200 × 500 = <b>100,000 yên</b>.",
            ) +
            refCard(
              "{企業会計|きぎょうかいけい}の{種類|しゅるい}",
              "Phân loại kế toán doanh nghiệp",
              "<b>{財務会計|ざいむかいけい}</b>：{企業|きぎょう}の{財務状況|ざいむじょうきょう}を{外部|がいぶ}に{報告|ほうこく}するために{必要|ひつよう}な{会計|かいけい}。<br><b>{管理会計|かんりかいけい}</b>：{企業内部|きぎょうないぶ}の{経営管理|けいえいかんり}において{必要|ひつよう}な{会計|かいけい}。",
              "Kế toán tài chính: báo cáo ra bên ngoài. Kế toán quản trị: phục vụ điều hành nội bộ.",
            ) +
            refCard(
              "{営業外損益|えいぎょうがいそんえき} / {特別損益|とくべつそんえき} / {目標利益|もくひょうりえき} / {貢献利益|こうけんりえき}",
              "Lãi lỗ ngoài KD / Đặc biệt / Mục tiêu / Đóng góp",
              "<b>{営業外収益|えいぎょうがいしゅうえき}・{費用|ひよう}</b>：{受取利息|うけとりりそく}・{配当|はいとう}や{支払利息|しはらいりそく}など{本業以外|ほんぎょういがい}の{収支|しゅうし}。<br><b>{特別損益|とくべつそんえき}</b>：{資産売却|しさんばいきゃく}や{災害|さいがい}など{臨時|りんじ}の{損益|そんえき}。<br><b>{目標利益|もくひょうりえき}</b>：{目標利益達成|もくひょうりえきたっせい}の{売上高|うりあげだか} = ({固定費|こていひ}+{目標利益|もくひょうりえき}) ÷ {貢献利益率|こうけんりえきりつ}。<br><b>{貢献利益|こうけんりえき}({限界利益|げんかいりえき})</b>：{売上高|うりあげだか} − {変動費|へんどうひ}。",
              "Lãi/lỗ bất thường do bán tài sản, thiên tai. Lợi nhuận đóng góp = Doanh thu − Biến phí.",
            ),
        ),
      );

      // p.474-479: Settlement, Financial Statements, Ratios, Asset Mgmt
      htmlParts.push(
        block(
          "p.474–479",
          hNum(2, "{決算|けっさん}", "2. Quyết toán (Đóng sổ tài chính)") +
            bi(
              "「{決算|けっさん}」とは、{会計期間|かいけいきかん}ごとに{収入|しゅうにゅう}と{支出|ししゅつ}を{総計算|そうけいさん}し、{金銭|きんせん}の{勘定|かんじょう}を{締|し}めくくることです。手順は <b>1.{帳簿|ちょうぼ}の{作成|さくせい}</b> → <b>2.{計算表|けいさんひょう}の{作成|さくせい}</b> → <b>3.{財務諸表|ざいむしょひょう}の{作成|さくせい}</b> です。",
              "Quyết toán gồm 3 bước: 1. Lập sổ sách (Nhật ký chung, Sổ cái) → 2. Lập bảng tính (Bảng cân đối thử, Bảng tính nháp 6 cột) → 3. Lập Báo cáo tài chính.",
            ) +
            bi(
              "(1) <b>{帳簿|ちょうぼ}の{種類|しゅるい}</b>：●<b>{仕訳帳|しわけちょう}</b>(すべての{取引|とりひき}を{日付順|ひづけじゅん}に{仕訳|しわけ}：{例|れい} {借方|かりかた} {消耗品費|しょうもうひんひ} 1,000 / {貸方|かしかた} {現金|げんきん} 1,000)　●<b>{総勘定元帳|そうかんじょうもとちょう}</b>({勘定科目|かんじょうかもく}ごとに{記帳整理|きちょうせいり})<br>(2) <b>{計算表|けいさんひょう}の{種類|しゅるい}</b>：●<b>{試算表|しさんひょう}</b>({合計残高試算表|ごうけいざんだかしさんひょう})　●<b>{精算表|せいさんひょう}</b>(6{桁精算表|けたせいさんひょう}：{試算表|しさんひょう}・{損益計算書|そんえきけいさんしょ}・{貸借対照表|たいしゃくたいしょうひょう}の{借方|かりかた}・{貸方|かしかた})",
              "(1) Sổ sách: Sổ nhật ký (ghi theo ngày) & Sổ cái (ghi theo từng tài khoản).<br>(2) Bảng tính: Bảng cân đối thử & Bảng tính nháp 6 cột.",
            ) +
            hSub(
              "(3) {財務諸表|ざいむしょひょう}の{種類|しゅるい}",
              "(3) Các loại Báo cáo tài chính",
            ) +
            bi(
              "●<b>{貸借対照表|たいしゃくたいしょうひょう} (B/S)</b>：ある{時点|じてん}における{企業|きぎょう}の{財政状態|ざいせいじょうたい}を{表|あらわ}したもの。{借方|かりかた}({左側|ひだりがわ})は「{資産|しさん}」、{貸方|かしかた}({右側|みぎがわ})は「{負債|ふさい}」と「{純資産|じゅんしさん}」を{表|あらわ}し、{両方|りょうほう}の{合計|ごうけい}が{一致|いっち}するかをチェックする(バランスチェック)。",
              "● <b>Bảng cân đối kế toán (B/S)</b>: Phản ánh tình trạng tài chính tại 1 thời điểm: <b>Tài sản (Trái) = Nợ phải trả + Vốn chủ sở hữu (Phải)</b>.",
            ) +
            tbl(
              [
                ["{資産|しさん}の{部|ぶ} (B/S)", "Tài sản"],
                ["{金額|きんがく}", "Số tiền"],
                [
                  "{負債|ふさい}・{純資産|じゅんしさん}の{部|ぶ}",
                  "Nợ & Vốn CSH",
                ],
                ["{金額|きんがく}", "Số tiền"],
              ],
              [
                [
                  "{現金|げんきん} / {売掛金|うりかけきん} / {商品|しょうひん}",
                  "1,000,000 / 50,000 / 60,000",
                  "{借入金|かりいれきん} / {買掛金|かいかけきん}",
                  "70,000 / 40,000 (計 110,000)",
                ],
                [
                  "<b>{資産|しさん}の{部|ぶ}{合計|ごうけい}</b>",
                  "<b>1,110,000</b>",
                  "{資本金|しほんきん} / {利益|りえき}",
                  "800,000 / 200,000 (純資産計 1,000,000)",
                ],
                [
                  "",
                  "",
                  "<b>{負債|ふさい}・{純資産合計|じゅんしさんごうけい}</b>",
                  "<b>1,110,000</b>",
                ],
              ],
            ) +
            bi(
              "●<b>{損益計算書|そんえきけいさんしょ} (P/L)</b>：{企業|きぎょう}の{一定期間|いっていきかん}の{損益|そんえき}({費用|ひよう}と{収益|しゅうえき})を{表|あらわ}したもの。<br><b>P/L{例|れい}({単位|たんい}：{百万円|ひゃくまんえん})</b>：{売上高|うりあげだか}1,000 − {売上原価|うりあげげんか}650 ＝ {売上総利益|うりあげそうりえき}350 − {販管費|はんかんひ}200 ＝ {営業利益|えいぎょうりえき}150 ＋ {営業外収益|えいぎょうがいしゅうえき}30 − {営業外費用|えいぎょうがいひよう}50 ＝ {経常利益|けいじょうりえき}130 ＋ {特別利益|とくべつりえき}10 − {特別損失|とくべつそんしつ}20 ＝ {税引前当期純利益|ぜいびきまえとうきじゅんりえき}120 − {法人税等|ほうじんぜいとう}50 ＝ <b>{当期純利益|とうきじゅんりえき}70</b>。<br>●<b>キャッシュフロー{計算書|けいさんしょ}</b>：{一定期間|いっていきかん}の{資金|しきん}(キャッシュ)の{流|なが}れを{営業活動|えいぎょうかつどう}(+77)・{投資活動|とうしかつどう}(+886)・{財務活動|ざいむかつどう}(-261)に{分|わ}けて{表|あらわ}したもの（{増減額|ぞうげんがく}+702、{期首|きしゅ}31,355→{期末|きまつ}32,057）。",
              "● <b>Báo cáo kết quả kinh doanh (P/L)</b>: Tổng hợp doanh thu, chi phí và lợi nhuận trong 1 kỳ.<br>● <b>Báo cáo lưu chuyển tiền tệ (C/F)</b>: Dòng tiền từ 3 hoạt động: Kinh doanh, Đầu tư, Tài chính.",
            ) +
            hNum(3, "{財務指標|ざいむしひょう}", "3. Các chỉ số tài chính") +
            hSub(
              "(1) {安全性指標|あんぜんせいしひょう}・(2) {収益性指標|しゅうえきせいしひょう}",
              "(1) Chỉ số an toàn & (2) Chỉ số sinh lời",
            ) +
            tbl(
              [
                ["{指標名|しひょうめい}", "Chỉ số"],
                ["{計算式|けいさんしき}と{意味|いみ}", "Công thức & Ý nghĩa"],
              ],
              [
                [
                  "●{流動比率|りゅうどうひりつ}",
                  [
                    "<b>{流動資産|りゅうどうしさん} ÷ {流動負債|りゅうどうふさい} × 100</b>　{高|たか}いほど{支払能力|しはらいのうりょく}が{高|たか}い。",
                    "Tài sản ngắn hạn ÷ Nợ ngắn hạn × 100 (Khả năng thanh toán).",
                  ],
                ],
                [
                  "●{当座比率|とうざひりつ}",
                  [
                    "<b>{当座資産|とうざしさん} ÷ {流動負債|りゅうどうふさい} × 100</b>　{早期|そうき}の{支払能力|しはらいのうりょく}({換金性|かんきんせい}が{高|たか}い{資産|しさん}のみ)。",
                    "Tài sản thanh khoản nhanh ÷ Nợ ngắn hạn × 100.",
                  ],
                ],
                [
                  "●{自己資本比率|じこしほんひりつ}",
                  [
                    "<b>{自己資本|じこしほん} ÷ {総資産|そうしさん} × 100</b>　{高|たか}いほど{財務|ざいむ}の{安全性|あんぜんせい}が{高|たか}い。",
                    "Vốn chủ sở hữu ÷ Tổng tài sản × 100.",
                  ],
                ],
                [
                  "●ROE ({自己資本利益率|じこしほんりえきりつ})",
                  [
                    "<b>{当期純利益|とうきじゅんりえき} ÷ {自己資本|じこしほん} × 100</b>　{株主資本|かぶぬししほん}でどれだけ{利益|りえき}を{生|う}み{出|だ}したか。",
                    "Lợi nhuận sau thuế ÷ Vốn CSH × 100 (Hiệu quả sinh lời của vốn cổ đông).",
                  ],
                ],
                [
                  "●ROA ({総資産利益率|そうしさんりえきりつ})",
                  [
                    "<b>{経常利益|けいじょうりえき}(または{当期純利益|とうきじゅんりえき}) ÷ {総資産|そうしさん} × 100</b>　{総資産|そうしさん}の{有効活用度|ゆうこうかつようど}。",
                    "Lợi nhuận thông thường (hoặc sau thuế) ÷ Tổng tài sản × 100.",
                  ],
                ],
              ],
            ) +
            hNum(4, "{資産管理|しさんかんり}", "4. Quản lý tài sản") +
            hSub(
              "(1) {在庫|ざいこ}の{評価方法|ひょうかほうほう}",
              "(1) Phương pháp tính giá hàng tồn kho",
            ) +
            tbl(
              [
                ["{種類|しゅるい}", "Phương pháp"],
                ["{説明|せつめい}", "Giải thích"],
              ],
              [
                [
                  "{先入先出法|さきいれさきだしほう}",
                  [
                    "{古|ふる}い{商品|しょうひん}から{販売|はんばい}されたとみなして、{期末棚卸商品|きまつたなおろししょうひん}の{在庫評価額|ざいこひょうかがく}を{計算|けいさん}する({新|あたら}しい{商品|しょうひん}が{在庫|ざいこ}となる)。",
                    "Nhập trước xuất trước (FIFO): hàng tồn cuối kỳ là hàng nhập mới nhất.",
                  ],
                ],
                [
                  "{後入先出法|あといれさきだしほう}",
                  [
                    "{新|あたら}しい{商品|しょうひん}から{販売|はんばい}されたとみなして、{計算|けいさん}する({古|ふる}い{商品|しょうひん}が{在庫|ざいこ}となる)。",
                    "Nhập sau xuất trước (LIFO): hàng tồn cuối kỳ là hàng nhập cũ nhất.",
                  ],
                ],
                [
                  "{総平均法|そうへいきんほう}",
                  [
                    "その{月|つき}(または{特定|とくてい}の{期間|きかん})に{仕入|しい}れた{商品|しょうひん}の{平均単価|へいきんたんか}に{基|もと}づいて{計算|けいさん}する。",
                    "Bình quân gia quyền cuối kỳ.",
                  ],
                ],
                [
                  "{移動平均法|いどうへいきんほう}",
                  [
                    "{仕入|しい}れた{商品|しょうひん}と{在庫|ざいこ}を{合算|がっさん}した{平均単価|へいきんたんか}に{基|もと}づいて{計算|けいさん}する。",
                    "Bình quân gia quyền di động (tính lại đơn giá mỗi lần nhập).",
                  ],
                ],
              ],
            ) +
            bi(
              "<b>{例|れい}</b>：8{個|こ}の{期末在庫|きまつざいこ}（{期首|きしゅ}3{個|こ}×10{円|えん}、4{月|がつ}1{個|こ}×11{円|えん}、6{月|がつ}2{個|こ}×12{円|えん}、7{月|がつ}3{個|こ}×13{円|えん}、9{月|がつ}4{個|こ}×14{円|えん}、{出荷計|しゅっかけい}5{個|こ}）。<br>→ <b>{先入先出法|さきいれさきだしほう}</b>：(6{月|がつ}1{個|こ}×12)+(7{月|がつ}3{個|こ}×13)+(9{月|がつ}4{個|こ}×14) = <b>107{円|えん}</b><br>→ <b>{後入先出法|あといれさきだしほう}</b>：({期首|きしゅ}3{個|こ}×10)+(4{月|がつ}1{個|こ}×11)+(6{月|がつ}2{個|こ}×12)+(7{月|がつ}2{個|こ}×13) = <b>91{円|えん}</b>",
              "Ví dụ 8 sản phẩm tồn cuối kỳ (tổng nhập 13, xuất 5): FIFO = <b>107 yên</b> (tính từ lô mới nhất); LIFO = <b>91 yên</b> (tính từ lô cũ nhất).",
            ) +
            hSub(
              "(2) {減価償却|げんかしょうきゃく}",
              "(2) Khấu hao tài sản cố định",
            ) +
            bi(
              "{機械|きかい}や{建物|たてもの}などの{固定資産|こていしさん}の{価値|かち}が{経過|けいか}とともに{下|さ}がることを「{減価|げんか}」、{毎期分割|まいきぶんかつ}して{費用|ひよう}とすることを「{減価償却|げんかしょうきゃく}」といいます。2007{年|ねん}4{月|がつ}1{日以降取得|にちいこうしゅとく}は{残存価格|ざんぞんかかく}1{円|えん}まで{償却可能|しょうきゃくかのう}です。",
              "Phân bổ giá trị hao mòn tài sản cố định thành chi phí qua các kỳ:",
            ) +
            tbl(
              [
                ["{方法|ほうほう}", "Phương pháp"],
                ["{説明|せつめい}", "Mô tả"],
                ["{計算式|けいさんしき}", "Công thức"],
              ],
              [
                [
                  "{定額法|ていがくほう}",
                  [
                    "{毎期|まいき}、{一定額|いっていがく}を{減価償却|げんかしょうきゃく}していく{方法|ほうほう}。",
                    "Khấu hao đường thẳng (mỗi kỳ bằng nhau).",
                  ],
                  [
                    "■2007/3/31{以前|いぜん}: ({取得価額|しゅとくかがく}−{残存価額|ざんぞんかがく})÷{耐用年数|たいようねんすう}<br>■2007/4/1{以降|いこう}: {取得価額|しゅとくかがく}×{定額法償却率|ていがくほうしょうきゃくりつ}",
                    "Sau 4/2007: Nguyên giá × Tỷ lệ khấu hao",
                  ],
                ],
                [
                  "{定率法|ていりつほう}",
                  [
                    "{未償却残高|みしょうきゃくざんだか}に{毎期一定|まいきいってい}の{償却率|しょうきゃくりつ}を{掛|か}けて{求|もと}める{方法|ほうほう}。",
                    "Khấu hao theo số dư giảm dần (đầu kỳ cao, sau giảm dần).",
                  ],
                  [
                    "■2007/3/31{以前|いぜん}: {未償却残高|みしょうきゃくざんだか}×{償却率|しょうきゃくりつ}<br>■2007/4/1{以降|いこう}: {未償却残高|みしょうきゃくざんだか}×{償却率|しょうきゃくりつ}（{保証額未満|ほしょうがくみまん}なら{改定償却率|かいていしょうきゃくりつ}−1{円|えん}）",
                    "Giá trị còn lại × Tỷ lệ khấu hao",
                  ],
                ],
              ],
            ) +
            hSub(
              "(3) ハードウェアの{導入形態|どうにゅうけいたい}",
              "(3) Hình thức trang bị phần cứng (Mua đứt / Thuê tài chính / Thuê ngắn hạn)",
            ) +
            tbl(
              [
                ["{導入形態|どうにゅうけいたい}", "Tiêu chí"],
                ["{買取|かいと}り", "Mua đứt"],
                ["リース (Lease)", "Thuê tài chính"],
                ["レンタル (Rental)", "Thuê ngắn hạn"],
              ],
              [
                [
                  "{利用目的|りようもくてき}",
                  ["{長期的|ちょうきてき}に{使用|しよう}", "Dùng dài hạn"],
                  [
                    "{買取り|かいとり}と{比較|ひかく}し{経理上有利|けいりじょうゆうり}",
                    "Ưu thế kế toán",
                  ],
                  [
                    "{一時的|いちじてき}・{短期的|たんきてき}",
                    "Tạm thời/ngắn hạn",
                  ],
                ],
                [
                  "{賃貸期間|ちんたいきかん}",
                  "－",
                  [
                    "{主|おも}に3〜5{年|ねん}({法定耐用年数|ほうていたいようねんすう})",
                    "3–5 năm",
                  ],
                  [
                    "{主|おも}に{数日|すうじつ}〜1{年未満|ねんみまん}",
                    "Vài ngày – <1 năm",
                  ],
                ],
                [
                  "{購入主体|こうにゅうしゅたい}",
                  ["{自社|じしゃ}", "Tự mua"],
                  ["リース{会社|がいしゃ}", "Cty Lease"],
                  ["レンタル{会社|がいしゃ}", "Cty Rental"],
                ],
                [
                  "{保守管理|ほしゅかんり}",
                  ["{自社|じしゃ}", "Tự bảo trì"],
                  ["{自社|じしゃ}", "Tự bảo trì"],
                  ["レンタル{会社|がいしゃ}", "Cty Rental chịu"],
                ],
                [
                  "{減価償却費|げんかしょうきゃくひ}・{固定資産税|こていしさんぜい}",
                  ["{自社|じしゃ}が{負担|ふたん}", "Công ty chịu"],
                  ["リース{会社|がいしゃ}が{負担|ふたん}", "Cty Lease chịu"],
                  ["レンタル{会社|がいしゃ}が{負担|ふたん}", "Cty Rental chịu"],
                ],
              ],
            ),

          refCard(
            "{買掛金|かいかけきん}と{売掛金|うりかけきん} / {支払手形|しはらいてがた}と{受取手形|うけとりてがた}",
            "Phải trả / Phải thu & Hối phiếu",
            "<b>{買掛金|かいかけきん}</b>：{掛|か}けで{買|か}った{代金|だいきん}をあとで{支払|しはら}う{義務|ぎむ}。<b>{売掛金|うりかけきん}</b>：{掛|か}けで{売|う}った{代金|だいきん}をあとで{受|う}け{取|と}る{権利|けんり}。",
            "買掛金: Nợ phải trả người bán. 売掛金: Khoản phải thu khách hàng.",
          ) +
            refCard(
              "IFRS / {資産|しさん} / {負債|ふさい} / のれん / キャッシュフロー{会計|かいけい}",
              "IFRS / Tài sản / Nợ / Lợi thế thương mại",
              "<b>IFRS</b>：{国際財務報告基準|こくさいざいむほうこくきじゅん}。<br><b>{資産|しさん}</b>：{流動資産|りゅうどうしさん}({現金|げんきん}・{売掛金|うりかけきん})、{固定資産|こていしさん}({有形|ゆうけい}/{無形|むけい})、{繰延資産|くりのべしさん}。<br><b>{負債|ふさい}</b>：{流動負債|りゅうどうふさい}({買掛金|かいかけきん})、{固定負債|こていふさい}({社債|しゃさい}・{長期借入金|ちょうきかりいれきん})。<br><b>のれん</b>：M&Aでの{買収価格|ばいしゅうかかく}と{時価評価純資産|じかひょうかじゅんしさん}の{差額|さがく}({ブランド力|りょく}など)。<br><b>{黒字倒産対策|くろじとうさんたいさく}</b>：キャッシュフロー{経営|けいえい}・{連結決算|れんけつけっさん}・{決算短信|けっさんたんしん}。",
              "IFRS: Chuẩn mực BCTC quốc tế. Lợi thế thương mại (のれん): chênh lệch giá mua M&A và giá trị thuần tài sản.",
            ) +
            refCard(
              "{法定耐用年数|ほうていたいようねんすう} / {取得価額|しゅとくかがく} / {残存価額|ざんぞんかがく} / {未償却残高|みしょうきゃくざんだか}",
              "Thuật ngữ khấu hao",
              "<b>{法定耐用年数|ほうていたいようねんすう}</b>：{税法|ぜいほう}で{定|さだ}めた{使用可能年数|しようかのうねんすう}。<b>{取得価額|しゅとくかがく}</b>：{購入価格|こうにゅうかかく}+{手数料|てすうりょう}。<b>{残存価額|ざんぞんかがく}</b>：耐用年数経過後の予測価値(通常10%)。<b>{未償却残高|みしょうきゃくざんだか}</b>：{取得価額|しゅとくかがく}−{償却累計額|しょうきゃくるいけいがく}。",
              "Các thông số tính khấu hao theo luật thuế Nhật Bản.",
            ),
        ),
      );

      // QUIZ 9-1 Placeholder
      htmlParts.push(`<section class="quiz-section" id="quiz-9-1"></section>`);

      // ---------------- PART 9-2 ----------------
      htmlParts.push(`<div class="part-banner" id="part-9-2">
  <div class="part-num">9-2</div>
  <div>
    <h2><ruby>法務<rt>ほうむ</rt></ruby></h2>
    <span class="vi-sub">Phần 9-2: Pháp lý doanh nghiệp & CNTT (p.480 – p.503)</span>
  </div>
</div>`);

      // 9-2-1: p.480-484
      htmlParts.push(
        block(
          "p.480–484",
          secHead(
            "9-2-1 {知的財産権|ちてきざいさんけん}",
            "9-2-1 Quyền sở hữu trí tuệ",
            "sec-9-2-1",
          ) +
            bi(
              "「{知的財産権|ちてきざいさんけん}」とは、{人間|にんげん}の{知的|ちてき}な{創造的活動|そうぞうてきかつどう}によって{生|う}み{出|だ}されたものを{保護|ほご}するために{与|あた}えられた{権利|けんり}のことです。",
              "Quyền sở hữu trí tuệ bảo vệ các thành quả sáng tạo trí tuệ của con người, chia thành 2 nhánh lớn: <b>Bản quyền (著作権)</b> và <b>Quyền sở hữu công nghiệp (産業財産権)</b>.",
            ) +
            diag(
              SVGS.ipTree,
              "{知的財産権|ちてきざいさんけん}の{分類|ぶんるい}",
              "Phân loại Quyền sở hữu trí tuệ",
            ) +
            hNum(
              1,
              "{著作権法|ちょさくけんほう}",
              "1. Luật Bản quyền (Tác quyền)",
            ) +
            bi(
              "「{著作権|ちょさくけん}」は{創作者|そうさくしゃ}により{創作的|そうさくてき}に{表現|ひょうげん}されたものを{保護|ほご}し、{創作|そうさく}した{時点|じてん}で{権利|けんり}が{発生|はっせい}するため{登録|とうろく}は{不要|ふよう}です（{無方式主義|むほうしきしゅぎ}）。{保護期間|ほごきかん}は{原則|げんそく}として{著作者|ちょさくしゃ}の{死後|しご}70{年|ねん}（{法人|ほうじん}・{映画|えいが}は{公表後|こうひょうご}70{年|ねん}）。アイデアは{保護|ほご}されません。",
              "Bản quyền bảo vệ hình thức thể hiện sáng tạo (không bảo vệ ý tưởng), tự động phát sinh ngay khi sáng tác mà không cần đăng ký (Nguyên tắc vô hình thức). Thời hạn bảo hộ: 70 năm sau khi tác giả mất (hoặc sau khi công bố với pháp nhân/phim).",
            ) +
            hSub(
              "(1) {著作者人格権|ちょさくしゃじんかくけん}・(2) {著作財産権|ちょさくざいさんけん}",
              "(1) Quyền nhân thân & (2) Quyền tài sản",
            ) +
            tbl(
              [
                ["{区分|くぶん}", "Nhóm quyền"],
                [
                  "{権利名|けんりめい}と{内容|ないよう}",
                  "Tên quyền & Nội dung",
                ],
              ],
              [
                [
                  "<b>{著作者人格権|ちょさくしゃじんかくけん}</b><br>({譲渡|じょうと}・{相続|そうぞく}×)",
                  [
                    "●<b>{公表権|こうひょうけん}</b>：{公表時期|こうひょうじき}や{方法|ほうほう}を{決定|けってい}する{権利|けんり}。<br>●<b>{氏名表示権|しめいひょうじけん}</b>：{氏名表示|しめいひょうじ}や{実名|じつめい}かどうかを{決定|けってい}する{権利|けんり}。<br>●<b>{同一性保持権|どういつせいほじけん}</b>：{著作物|ちょさくぶつ}を{勝手|かって}に{改変|かいへん}されない{権利|けんり}。",
                    "Không thể chuyển nhượng/thừa kế: Quyền công bố, Quyền đứng tên, Quyền bảo toàn sự toàn vẹn tác phẩm.",
                  ],
                ],
                [
                  "<b>{著作財産権|ちょさくざいさんけん}</b><br>({譲渡|じょうと}・{相続|そうぞく}○)",
                  [
                    "●<b>{複製権|ふくせいけん}</b>(コピー) ●<b>{公衆送信権|こうしゅうそうしんけん}</b>({放送|ほうそう}・ネット{送信|そうしん}) ●<b>{頒布権|はんぷけん}</b>({映画|えいが}の{複製販売|ふくせいはんばい}・レンタル) ●<b>{譲渡権|じょうとけん}</b>({映画以外|えいがいか}の{公衆譲渡|こうしゅうじょうと}) ●<b>{貸与権|たいよけん}</b>({映画以外|えいがいか}のレンタル)",
                    "Có thể chuyển nhượng/thừa kế: Quyền sao chép, truyền đạt công chúng, phân phối (phim), chuyển nhượng, cho thuê.",
                  ],
                ],
              ],
            ) +
            hSub(
              "(3) {著作物|ちょさくぶつ}の{公正使用|こうせいしよう}",
              "(3) Sử dụng hợp lý tác phẩm (Không cần xin phép)",
            ) +
            bi(
              "●<b>{私的使用|してきしよう}のための{複製|ふくせい}</b>({個人|こじん}・{家庭内|かていない})　●<b>{引用|いんよう}</b>({正当範囲|せいとうはんい}・{明確|めいかく}に{区別|くべつ}・{出典明記|しゅってんめいき})　●<b>{図書館|としょかん}における{複製|ふくせい}</b>　●<b>{教育機関|きょういくきかん}における{複製|ふくせい}</b>　●<b>{試験問題|しけんもんだい}</b>({営利目的|えいりもくてき}は{補償金必要|ほしょうきんひつよう})　●<b>バックアップ</b>({破損想定|はそんそうてい}のプログラム{複製|ふくせい})",
              "Sao chép dùng cá nhân/gia đình; Trích dẫn (phân biệt rõ & ghi nguồn); Sao chép tại thư viện; Trong giảng dạy; Đề thi (vì lợi nhuận phải trả thù lao); Sao lưu phần mềm dự phòng hư hỏng.",
            ) +
            hNum(
              2,
              "{産業財産権法|さんぎょうざいさんけんほう}",
              "2. Luật Quyền sở hữu công nghiệp (Cần đăng ký tại Cục Sáng chế)",
            ) +
            tbl(
              [
                ["{権利|けんり}", "Quyền"],
                ["{保護|ほご}の{対象|たいしょう}", "Đối tượng"],
                ["{保護期間|ほごきかん}", "Thời hạn"],
              ],
              [
                [
                  "{特許権|とっきょけん}",
                  [
                    "{発明|发明}({自然法則|しぜんほうそく}を{利用|りよう}した{技術的思想|ぎじゅつてきしそう}の{創作|そうさく}のうち{高度|こうど}なもの)。{実施権|じっしけん}に「{専用実施権|せんようじっしけん}({独占|どくせん})」と「{通常実施権|つうじょうじっしけん}({複数許諾|ふくすうきょだく})」がある。",
                    "Sáng chế kỹ thuật trình độ cao. Có quyền khai thác độc quyền và thông thường.",
                  ],
                  [
                    "{出願|しゅつがん}から20{年|ねん}",
                    "20 năm từ ngày nộp đơn",
                  ],
                ],
                [
                  "{実用新案権|じつようしんあんけん}",
                  [
                    "{考案|こうあん}({物品|ぶっぴん}の{形状|けいじょう}・{構造|こうぞう}に{関|かん}するアイディア)",
                    "Giải pháp hữu ích (hình dáng, cấu tạo vật phẩm)",
                  ],
                  [
                    "{出願|しゅつがん}から10{年|ねん}",
                    "10 năm từ ngày nộp đơn",
                  ],
                ],
                [
                  "{意匠権|いしょうけん}",
                  [
                    "{意匠|いしょう}({物品|ぶっぴん}のデザイン、{画面|がめん}デザインなど)",
                    "Kiểu dáng công nghiệp (design vật phẩm, giao diện)",
                  ],
                  [
                    "{出願|しゅつがん}から25{年|ねん}",
                    "25 năm từ ngày nộp đơn",
                  ],
                ],
                [
                  "{商標権|しょうひょうけん}",
                  [
                    "{商標|しょうひょう}({商品|しょうひん}の{目印|めじるし}になるマークや{商品名|しょうひんめい})",
                    "Nhãn hiệu hàng hóa, logo, tên thương mại",
                  ],
                  [
                    "{登録|とうろく}から10{年|ねん}({更新可|こうしんか})",
                    "10 năm (được gia hạn)",
                  ],
                ],
              ],
            ) +
            hNum(
              3,
              "{不正競争防止法|ふせいきょうそうぼうしほう}",
              "3. Luật Chống cạnh tranh không lành mạnh",
            ) +
            bi(
              "「{不正競争防止法|ふせいきょうそうぼうしほう}」は{不正競争|ふせいきょうそう}を{具体的|ぐたいてき}に{列挙|れっきょ}する「{限定列挙|げんていれっきょ}」を{採用|さいよう}しています：",
              "Áp dụng phương thức liệt kê cụ thể 6 hành vi bị nghiêm cấm:",
            ) +
            redBox([
              [
                "{他人|たにん}の{著名|ちょめい}なブランドを{用|もち}い、その{宣伝効果|せんでんこうか}を{利用|りよう}する{行為|こうい}",
                "Lợi dụng thương hiệu nổi tiếng của người khác.",
              ],
              [
                "{本物|ほんもの}とそっくりなコピー{商品|しょうひん}を、{本物|ほんもの}が{販売|はんばい}された{日|ひ}から3{年以内|ねんいない}に{販売|はんばい}する{行為|こうい}",
                "Bán hàng nhái giống hệt hàng thật trong vòng 3 năm từ ngày hàng thật ra mắt.",
              ],
              [
                "{他社|たしゃ}の{製造技術情報|せいぞうぎじゅつじょうほう}や{顧客情報|こきゃくじょうほう}などの{機密情報|きみつじょうほう}({営業秘密|えいぎょうひみつ})を、{詐欺|さぎ}や{窃盗|せっとう}などの{不正|ふせい}な{手段|しゅだん}で{入手|にゅうしゅ}し{使用|しよう}する{行為|こうい}",
                "Đánh cắp, sử dụng bất hợp pháp bí mật kinh doanh của công ty khác.",
              ],
              [
                "{商品|しょうひん}に{原産地|げんさんち}や{品質|ひんしつ}、{内容|ないよう}、{製造方法|せいぞうほうほう}、{用途|ようと}、{数量|すうりょう}などについて、{虚偽|きょぎ}の{情報|じょうほう}を{表示|ひょうじ}する{行為|こうい}",
                "Ghi sai sự thật về xuất xứ, chất lượng, số lượng hàng hóa.",
              ],
              [
                "{競争関係|きょうそうかんけい}にある{他人|たにん}に{対|たい}する、{営業上|えいぎょうじょう}の{信用|しんよう}を{害|がい}する{虚偽|きょぎ}の{事実|じじつ}を{述|の}べたり、うわさで{流|なが}したりする{行為|こうい}",
                "Tung tin đồn sai sự thật hạ uy tín đối thủ cạnh tranh.",
              ],
              [
                "{著名|ちょめい}な{企業|きぎょう}のドメイン{名|めい}を{先|さき}に{取得|しゅとく}して{悪用|あくよう}する{行為|こうい} ／ ビデオやDVDの、スクランブルやコピーガードを{解除|かいじょ}する{装置|そうち}を{販売|はんばい}する{行為|こうい}",
                "Đầu cơ tên miền doanh nghiệp nổi tiếng; Bán thiết bị phá khóa chống sao chép (copy guard).",
              ],
            ]) +
            hNum(
              4,
              "ソフトウェア{使用許諾契約|しようきょだくけいやく}",
              "4. Hợp đồng cấp phép sử dụng phần mềm (License)",
            ) +
            tbl(
              [
                ["{分野|ぶんや}", "Lĩnh vực"],
                ["{保護|ほご}の{対象|たいしょう}", "Được bảo hộ bản quyền"],
                ["{保護|ほご}の{対象外|たいしょうがい}", "KHÔNG được bảo hộ"],
              ],
              [
                [
                  "プログラム{関連|かんれん}",
                  [
                    "プログラム{本体|ほんたい}(ソース/オブジェクト/応用/OS)",
                    "Mã nguồn, mã máy, ứng dụng, OS",
                  ],
                  [
                    "アルゴリズム・プログラム{言語|げんご}・{規約|きやく}",
                    "Thuật toán, ngôn ngữ lập trình, quy ước",
                  ],
                ],
                [
                  "データ/マルチメディア",
                  [
                    "データベース({選択|せんたく}・{体系構成|たいけいこうせい})・Webページ・{素材集|そざいしゅう}",
                    "Cơ sở dữ liệu, trang Web, tập hợp hình/âm thanh",
                  ],
                  ["データそのもの", "Bản thân dữ liệu thô đơn lẻ"],
                ],
              ],
            ) +
            bi(
              "●<b>ライセンス{契約|けいやく}</b>：{著作権者|ちょさくけんしゃ}が{購入者|こうにゅうしゃ}に“使用権”を{許諾|きょだく}する{契約|けいやく}。{多数導入|たすうどうにゅう}は「ボリュームライセンス{契約|けいやく}」。<br>●<b>フリーソフトウェアとシェアウェア</b>：どちらも{特別|とくべつ}な{契約|けいやく}がない{限|かぎ}り{著作権|ちょさくけん}は{製作者|せいさくしゃ}にあり、{無断複製|むだんふくせい}・{再配布|さいはいふ}・{改変|かいへん}はできない。",
              "Hợp đồng License cấp quyền sử dụng (doanh nghiệp mua số lượng lớn dùng Volume License). Freeware (miễn phí) và Shareware (dùng thử rồi trả phí) vẫn thuộc bản quyền tác giả.",
            ) +
            refCard(
              "{職務著作|しょくむちょさく} / {二次的著作物|にじてきちょさくぶつ} / {盗作|とうさく}・{剽窃|ひょうせつ} / DRM",
              "Tác phẩm công vụ / Phái sinh / Đạo văn / DRM",
              "<b>{職務著作|しょくむちょさく}</b>：{従業員|じゅうぎょういん}が{職務上作成|しょくむじょうさくせい}したプログラム等の{著作権|ちょさくけん}は原則として{法人|ほうじん}に{帰属|きぞく}。<br><b>{二次的著作物|にじてきちょさくぶつ}</b>：{翻訳|ほんやく}・{編曲|へんきょく}などは{元|もと}の{著作者|ちょさくしゃ}の{許諾|きょだく}が{必要|ひつよう}。<br><b>{著作隣接権|ちょさくりんせつけん}</b>：{演奏家|えんそうか}や{放送事業者|ほうそうじぎょうしゃ}の{権利|けんり}。<br><b>DRM</b>：{デジタル著作権管理|ちょさくけんかんり}（コピーガード・アクティベーション・CPRMなど）。",
              "Tác phẩm do nhân viên viết trong giờ làm (職務著作) bản quyền thuộc về công ty. DRM quản lý bản quyền số.",
            ) +
            refCard(
              "{営業秘密|えいぎょうひみつ}の{三要件|さんようけん} / システムの{著作権|ちょさくけん}",
              "3 điều kiện Bí mật KD / Bản quyền hệ thống",
              "<b>{営業秘密|えいぎょうひみつ}の{三要件|さんようけん}</b>：①{秘密管理性|ひみつかんりせい}、②{有用性|ゆうようせい}、③{非公知性|ひこうちせい}。<br><b>システムの{著作権|ちょさくけん}</b>：{請負契約|うけおいけいやく}で{外部委託|がいぶいたく}した{場合|ばあい}、{別段|べつだん}の{定|さだ}めがない{限|かぎ}り{開発部門|かいはつぶもん}({請負側|うけおいがわ})に{帰属|きぞく}する。",
              "3 điều kiện bí mật KD: Được quản lý bảo mật, có ích, chưa công khai. Hệ thống thuê ngoài theo hợp đồng khoán thì bản quyền mặc định thuộc bên phát triển (nếu không thỏa thuận khác).",
            ) +
            refCard(
              "シュリンクラップ / サイトライセンス / CAL",
              "Shrink-wrap / Site License / CAL",
              "<b>シュリンクラップ{契約|けいやく}</b>：パッケージを{破|やぶ}ると{使用許諾|しようきょだく}に{同意|どうい}したとみなす{契約|けいやく}。<br><b>サイトライセンス</b>：{特定|とくてい}の{施設|しせつ}・{学校|がっこう}での{複数使用|ふくすうしよう}を{一括許諾|いっかつきょだく}。<br><b>CAL</b>：Client Access License（クライアントがサーバに{接続|せつぞく}する{権利|けんり}）。",
              "Shrink-wrap: bóc màng bọc là đồng ý hợp đồng. CAL: giấy phép máy khách truy cập máy chủ.",
            ),
        ),
      );

      // 9-2-2: p.484-492
      htmlParts.push(
        block(
          "p.484–492",
          secHead(
            "9-2-2 {情報|じょうほう}セキュリティ{関連法規|かんれんほうき}",
            "9-2-2 Pháp luật liên quan đến An ninh thông tin",
            "sec-9-2-2",
          ) +
            hNum(
              1,
              "サイバーセキュリティ{基本法|きほんほう}",
              "1. Luật Cơ bản về An ninh mạng",
            ) +
            bi(
              "サイバー{攻撃|こうげき}に{対|たい}する{施策|しさく}を{総合的|そうごうてき}に{推進|すいしん}する{法律|ほうりつ}(2014{年制定|ねんせいてい}、2019{年改正|ねんかいせい}でサイバーセキュリティ{協議会設立|きょうぎかいせつりつ})。{国|くに}・{地方自治体|ちほうじちたい}・{重要|じゅうよう}インフラ{事業者|じぎょうしゃ}の{責務|せきむ}や「サイバーセキュリティ{戦略本部|せんりゃくほんぶ}」の{設置|せっち}を{定|さだ}める。",
              "Quy định trách nhiệm của nhà nước, địa phương, doanh nghiệp hạ tầng trọng yếu và thành lập Trụ sở chiến lược an ninh mạng.",
            ) +
            hNum(
              2,
              "{不正|ふせい}アクセス{禁止法|きんしほう}",
              "2. Luật Cấm truy cập trái phép",
            ) +
            bi(
              "{刑法|けいほう}とは{異|こと}なり、{不正|ふせい}アクセス{行為|こうい}そのものを{処罰|しょばつ}の{対象|たいしょう}とします：<b>(1){不正|ふせい}アクセス{行為|こうい}</b>({他人|たにん}のID・パスワード{無断使用|むだんしよう})、<b>(2){他人|たにん}の{識別符号|しきべつふごう}を{不正|ふせい}に{取得|しゅとく}・{保管|ほかん}する{行為|こうい}</b>、<b>(3){識別符号|しきべつふごう}の{入力|にゅうりょく}を{不正|ふせい}に{要求|ようきゅう}する{行為|こうい}</b>(フィッシング{詐欺|さぎ})、<b>(4){不正|ふせい}アクセス{行為|こうい}を{助長|じょちょう}する{行為|こうい}</b>({他人|たにん}のID・パスワードを{第三者|だいさんしゃ}に{提供|ていきょう})。",
              "Xử phạt chính hành vi truy cập trái phép gồm 4 nhóm: (1) Dùng trộm ID/PW, (2) Thu thập/lưu giữ trái phép ID/PW, (3) Lừa nhập ID/PW (Phishing), (4) Tiếp tay cung cấp ID/PW cho người khác.",
            ) +
            hNum(
              3,
              "コンピュータ{犯罪|はんざい}の{刑法|けいほう}",
              "3. Bộ luật Hình sự về Tội phạm máy tính",
            ) +
            tbl(
              [
                ["{名称|めいしょう}", "Tội danh"],
                [
                  "{対象|たいしょう}となる{犯罪例|はんざいれい}",
                  "Hành vi phạm tội",
                ],
              ],
              [
                [
                  "{電磁的記録不正作出及|でんじてききろくふせいさくしゅつおよ}び{供用罪|きょうようざい}",
                  [
                    "{事務処理|じむしょり}を{誤|あやま}らせる{目的|もくてき}で、データを{不正|ふせい}に{作成|さくせい}する。",
                    "Làm giả dữ liệu điện tử để gây sai lệch xử lý nghiệp vụ.",
                  ],
                ],
                [
                  "{電磁的公正証書原本不実記録供用罪|でんじてきこうせいしょうしょげんぽんふじつきろくきょうようざい}",
                  [
                    "{公務員|こうむいん}に{虚偽|きょぎ}の{申立|もうした}てをして、{公正証書|こうせいしょうしょ}の{原本|げんぽん}に{不実|ふじつ}の{記録|きろく}をさせる。",
                    "Khai báo gian dối để ghi thông tin sai vào chứng thư điện tử nhà nước.",
                  ],
                ],
                [
                  "{電子計算機損壊等業務妨害罪|でんしけいさんきそんかいとうぎょうむぼうがいざい}",
                  [
                    "コンピュータまたはデータを{破壊|はかい}したり、{虚偽|きょぎ}の{情報|じょうほう}を{与|あた}えたりして{業務|ぎょうむ}を{妨害|ぼうがい}する。",
                    "Phá hủy máy tính/dữ liệu hoặc tấn công làm gián đoạn nghiệp vụ.",
                  ],
                ],
                [
                  "{電子計算機使用詐欺罪|でんしけいさんきしようさぎざい}",
                  [
                    "コンピュータに{虚偽|きょぎ}の{情報|じょうほう}や{不正|ふせい}な{指令|しれい}を{与|あた}えて、{事実|じじつ}ではないデータを作り{不法|ふほう}な{利益|りえき}を{得|え}る。",
                    "Lừa đảo bằng máy tính để trục lợi bất chính.",
                  ],
                ],
                [
                  "{支払用|しはらいよう}カード{電磁的記録不正作出等罪|でんじてききろくふせいさくしゅつとうざい}",
                  [
                    "クレジットカードを{不正|ふせい}に{作|つく}ったり、{譲渡|じょうと}、{貸出|かしだし}、{輸入|ゆにゅう}したりする。",
                    "Làm giả, chuyển nhượng thẻ thanh toán.",
                  ],
                ],
                [
                  "{不正指令電磁的記録|ふせいしれいでんじてききろく}に{関|かん}する{罪|ざい}(ウイルス{作成罪|さくせいざい})",
                  [
                    "{悪用|あくよう}することを{目的|もくてき}にコンピュータウイルスなどのマルウェアを{作成|さくせい}、{提供|ていきょう}、{供用|きょうよう}、{取得|しゅとく}、{保管|ほかん}する。",
                    "Tạo, phát tán, thu thập, tàng trữ mã độc (virus) nhằm mục đích xấu.",
                  ],
                ],
              ],
            ) +
            hNum(
              4,
              "{個人情報保護法|こじんじょうほうほごほう}",
              "4. Luật Bảo vệ thông tin cá nhân",
            ) +
            bi(
              "正式名称は「{個人情報の保護に関する法律|こじんじょうほうのほごにかんするほうりつ}」。2015{年改正|ねんかいせい}・2020{年改正|ねんかいせい}({罰則強化|ばっそくきょうか}：{命令違反|めいれいいはん}は1{年以下|ねんいか}の{懲役|ちょうえき}または100{万円以下|まんえんいか}の{罰金|ばっきん}、{法人|ほうじん}は{最大|さいだい}1{億円以下|おくえんいか})。<b>(2){禁止行為|きんしこうい}</b>：{利用目的外|りようもくてきがい}の{取扱|とりあつか}い、{不正取得|ふせいしゅとく}、{利用目的未通知|りようもくてきみつうち}、{漏洩等|ろうえいとう}の{危険状態|きけんじょうたい}、{同意|どうい}なしの{第三者提供|だいさんしゃていきょう}、{開示|かいじ}・{訂正|ていせい}・{利用停止請求|りようていしせいきゅう}の{拒否|きょひ}など。",
              "Cấm sử dụng ngoài mục đích, thu thập gian dối, tự ý cung cấp cho bên thứ 3 không có sự đồng ý, từ chối yêu cầu xem/sửa/xóa của chính chủ. Phạt tối đa 1 năm tù hoặc 1 triệu yên (pháp nhân tới 100 triệu yên).",
            ) +
            hSub(
              "(3) {安全管理措置|あんぜんかんりそち}（4つの{側面|そくめん}）",
              "(3) 4 biện pháp quản lý an toàn",
            ) +
            tbl(
              [
                ["{種類|しゅるい}", "Loại biện pháp"],
                ["{講|こう}じるべき{措置|そち}の{例|れい}", "Ví dụ cụ thể"],
              ],
              [
                [
                  "{組織的安全管理措置|そしきてきあんぜんかんりそち}",
                  [
                    "{取扱組織体制|とりあつかいそしきたいせい}の{整備|せいび}と{取扱規律|とりあつかいきりつ}に{従|したが}った{運用|うんよう}、{取扱状況確認手段|とりあつかいじょうきょうかくにんしゅだん}の{整備|せいび}。",
                    "Tổ chức: thiết lập bộ máy quản lý, quy chế và cơ chế kiểm tra.",
                  ],
                ],
                [
                  "{人的安全管理措置|じんてきあんぜんかんりそち}",
                  [
                    "{適正|てきせい}な{取扱|とりあつか}いを{周知徹底|しゅうちてってい}するための{従業員|じゅうぎょういん}への{教育|きょういく}。",
                    "Con người: đào tạo nhân viên xử lý thông tin đúng quy định.",
                  ],
                ],
                [
                  "{物理的安全管理措置|ぶつりてきあんぜんかんりそち}",
                  [
                    "{入退室管理|にゅうたいしつかんり}や{持込機器|もちこみきき}の{制限|制限}、{盗難防止|とうなんぼうし}や{廃棄|はいき}など。",
                    "Vật lý: kiểm soát ra vào phòng, khóa thiết bị, tiêu hủy an toàn.",
                  ],
                ],
                [
                  "{技術的安全管理措置|ぎじゅつてきあんぜんかんりそち}",
                  [
                    "アクセス{者|しゃ}の{識別|しきべつ}と{認証|にんしょう}、{外部|がいぶ}からの{不正|ふせい}アクセス{保護|ほご}の{仕組|しく}み。",
                    "Kỹ thuật: định danh, xác thực truy cập, tường lửa chống xâm nhập.",
                  ],
                ],
              ],
            ) +
            hSub(
              "(4) {国際的|こくさいてき}な{取組|とりくみ}と (5) データの{利活用|りかつよう}",
              "(4) Nỗ lực quốc tế & (5) Khai thác dữ liệu",
            ) +
            bi(
              "●<b>OECDプライバシーガイドライン(8{原則|げんそく})</b>：①{収集制限|しゅうしゅうせいげん}、②データ{内容|ないよう}、③{目的明確化|もくてきめいかくか}、④{利用制限|りようせいげん}、⑤{安全保護|あんぜんほご}、⑥{公開|こうかい}、⑦{個人参加|こじんさんか}、⑧{責任|せきにん}の{原則|げんそく}。<br>●<b>GDPR(EU{一般データ保護規則|いっぱんデータほごきそく})</b>：EU{加盟国|かめいこく}の統一ルール(2018{年施行|ねんしこう})。{個人情報|こじんじょうほう}の{範囲|はんい}が広く、EU{域外|いきがい}への{持|も}ち{出|だ}しは{原則禁止|げんそくきんし}。<br>●<b>{匿名化手法|とくめいかしゅほう}</b>：ビッグデータ{利活用|りかつよう}のため「サンプリング({無作為抽出|むさくいちゅうしゅつ})」や「k-{匿名化|とくめいか}({同|おな}じ{属性値|ぞくせいち}の{組合|くみあ}わせをk{件以上|けんいじょう}にして{個人特定|こじんとくてい}を防ぐ)」を{用|もち}いる。",
              "8 nguyên tắc OECD; APEC Privacy Framework; GDPR của EU (cấm chuyển dữ liệu ra ngoài EU nếu không có đồng ý/quy định). Kỹ thuật ẩn danh: Sampling & k-Anonymization (k-ẩn danh).",
            ) +
            hNum(
              5,
              "マイナンバー{法|ほう}・6 {電子署名法|でんししょめいほう}・7 プロバイダ{責任制限法|せきにんせいげんほう}・8 {特定電子メール法|とくていでんしメールほう}",
              "5. Luật My Number ・ 6. Chữ ký điện tử ・ 7. Trách nhiệm nhà cung cấp ・ 8. Thư quảng cáo",
            ) +
            bi(
              "●<b>マイナンバー{法|ほう}</b>：{国民|こくみん}一人ひとりに12{桁|けた}の{重複|じゅうふく}のない{番号|ばんごう}を{割|わ}り{当|あ}て、{社会保障|しゃかいほしょう}・{税|ぜい}・{災害対策|さいがいたいさく}に{利用|りよう}。{特定個人情報|とくていこじんじょうほう}は{本人|ほんにん}の{同意|どうい}があっても{目的外利用禁止|もくてきがいりようきんし}。<br>●<b>{電子署名法|でんししょめいほう}</b>：電子署名の円滑な利用確保と{認定認証事業者|にんていにんしょうじぎょうしゃ}について{定|さだ}める。<br>●<b>プロバイダ{責任制限法|せきにんせいげんほう}</b>：{個人情報流出|こじんじょうほうりゅうしゅつ}や{誹謗中傷|ひぼうちゅうしょう}の際、プロバイダの{損害賠償責任|そんがいばいしょうせきにん}の{制限|せいげん}({免責|めんせき})と{発信者情報開示請求|はっしんしゃじょうほうかいじせいきゅう}を{定|さだ}める。<br>●<b>{特定電子メール法|とくていでんしメールほう}</b>({迷惑メール防止法|めいわくメールぼうしほう})：{宣伝広告|せんでんこうこく}メールの「オプトイン({事前同意|じぜんどうい})」{義務|ぎむ}、{送信者表示義務|そうしんしゃひょうじぎむ}、{受信拒否者|じゅしんきょひしゃ}への{送信禁止|そうしんきんし}。",
              "● <b>Luật My Number</b>: Mã số 12 chữ số duy nhất (An sinh xã hội, Thuế, Thiên tai); cấm dùng sai mục đích kể cả khi chính chủ đồng ý.<br>● <b>Luật Chữ ký điện tử</b>: Quy định tổ chức chứng thực.<br>● <b>Luật Giới hạn trách nhiệm ISP</b>: Miễn trừ bồi thường và quyền yêu cầu tiết lộ thông tin người đăng.<br>● <b>Luật Thư điện tử quảng cáo</b>: Bắt buộc Opt-in (được đồng ý trước), cấm gửi spam.",
            ) +
            hNum(
              9,
              "{情報|じょうほう}セキュリティに{関|かん}する{基準|きじゅん}",
              "9. Các tiêu chuẩn & hướng dẫn về an ninh thông tin",
            ) +
            bi(
              "(1) コンピュータウイルス{対策基準|たいさくきじゅん}　(2) コンピュータ{不正|ふせい}アクセス{対策基準|たいさくきじゅん}　(3) ソフトウェア{製品等|せいひんとう}の{脆弱性関連情報|ぜいじゃくせいかんれんじょうほう}に{関|かん}する{取扱規程|とりあつかいきてい}　(4) {政府機関等|せいふきかんとう}の{統一基準群|とういつきじゅんぐん}<br>(5) <b>サイバーセキュリティ{経営|けいえい}ガイドライン</b>({経済産業省|けいざいさんぎょうしょう}・IPA)：{経営者|けいえいしゃ}が{認識|にんしき}すべき「3{原則|げんそく}」({経営者|けいえいしゃ}のリーダーシップ、サプライチェーン{全体|ぜんたい}での{対策|たいさく}、{平時|へいじ}からの{情報開示|じょうほうかいじ})とCISO{等|とう}に{指示|しじ}すべき「{重要|じゅうよう}10{項目|こうもく}」。<br>(6) {中小企業|ちゅうしょうきぎょう}の{対策|たいさく}ガイドライン　(7) コンシューマ{向|む}けIoTセキュリティガイド(JNSA)　(8) IoTセキュリティガイドライン　(9) サイバー・フィジカル・セキュリティ{対策|たいさく}フレームワーク(Society 5.0 / Connected Industries)<br>(10) <b>スマートフォン{安心安全強化戦略|あんしんあんぜんきょうかせんりゃく}</b>({総務省|そうむしょう})：①スマートフォンプライバシーイニシアティブ、②CS{適正化|てきせいか}イニシアティブ、③スマートユースイニシアティブ　(11) ソーシャルメディアガイドライン(SNS{利用|りよう}ポリシー)。",
              "Tổng hợp 11 bộ tiêu chuẩn/hướng dẫn an ninh thông tin tại Nhật, nổi bật là <b>Hướng dẫn quản trị an ninh mạng (3 nguyên tắc & 10 hạng mục trọng yếu)</b>, Khung bảo mật Cyber-Physical cho Society 5.0 và Chiến lược an toàn Smartphone.",
            ),

          refCard(
            "{要配慮個人情報|ようはいりょこじんじょうほう} / {匿名加工情報|とくめいかこうじょうほう} / プライバシーマーク / PIA",
            "Thông tin nhạy cảm / Ẩn danh / PrivacyMark / PIA",
            "<b>{要配慮個人情報|ようはいりょこじんじょうほう}</b>：{人種|じんしゅ}・{信条|しんじょう}・{病歴|びょうれき}・{犯罪歴|犯罪歴}など({原則|げんそく}あらかじめ{本人同意必要|ほんにんどういひつよう})。<br><b>{匿名加工情報|とくめいかこうじょうほう}</b>：{個人|こじん}を{復元|ふくげん}できないよう{加工|かこう}した{情報|じょうほう}({本人同意不要|ほんにんどういふよう})。<br><b>プライバシーマーク</b>：JIS Q 15001に{適合|てきごう}した{事業者|じぎょうしゃ}に{付与|ふよ}。<br><b>PIA</b>：プライバシー{影響|えいきょう}アセスメント。",
            "Thông tin nhạy cảm (bệnh sử, tôn giáo, tiền án) phải xin đồng ý trước. PrivacyMark cấp cho DN đạt chuẩn JIS Q 15001.",
          ) +
            refCard(
              "NISC / オプトイン・オプトアウト / サプライチェーン",
              "NISC / Opt-in & Opt-out / Chuỗi cung ứng",
              "<b>NISC</b>：{内閣|ないかく}サイバーセキュリティセンター。<br><b>オプトイン</b>：{事前|じぜん}に{許可|きょか}を{得|え}てメール{送信|そうしん}（{特定電子メール法|とくていでんしメールほう}で{義務|ぎむ}）。<b>オプトアウト</b>：{拒否|きょひ}しない{限|かぎ}り{送信|そうしん}（{原則禁止|げんそくきんし}）。",
              "NISC: Trung tâm an ninh mạng Nội các. Opt-in: xin phép trước khi gửi. Opt-out: gửi cho tới khi bị từ chối (bị cấm).",
            ),
        ),
      );

      // 9-2-3: p.492-495
      htmlParts.push(
        block(
          "p.492–495",
          secHead(
            "9-2-3 {労働関連法規|ろうどうかんれんほうき}・{取引関連法規|とりひきかんれんほうき}",
            "9-2-3 Pháp luật về Lao động và Giao dịch",
            "sec-9-2-3",
          ) +
            hNum(
              1,
              "{労働関連法規|ろうどうかんれんほうき}",
              "1. Pháp luật liên quan đến Lao động",
            ) +
            hSub(
              "(1) {労働基準法|ろうどうきじゅんほう}",
              "(1) Luật Tiêu chuẩn Lao động (Bảo vệ người lao động)",
            ) +
            tbl(
              [
                ["{内容|ないよう}", "Nội dung"],
                ["{説明|せつめい}", "Quy định"],
              ],
              [
                [
                  "{労働時間|ろうどうじかん}",
                  [
                    "{原則|げんそく}、1{日|にち}8{時間|じかん}、{週|しゅう}40{時間|じかん}まで。{超|こ}えて{働|はたら}かせるには「36{協定|きょうてい}」の{締結|ていけつ}が{必要|ひつよう}。",
                    "Tối đa 8h/ngày, 40h/tuần. Làm thêm phải ký Hiệp định 36 (Saburoku).",
                  ],
                ],
                [
                  "{賃金|ちんぎん}・{就業規則|しゅうぎょうきそく}",
                  [
                    "{賃金|ちんぎん}は{毎月|まいつき}1{回以上通貨|かいいじょうつうか}で{直接全額払|ちょくせつぜんがくばらい}。10{人以上|にんいじょう}の{事業場|じぎょうじょう}は{就業規則|しゅうぎょうきそく}を{行政官庁|ぎょうせいかんちょう}へ{届出|とどけで}。",
                    "Trả lương trực tiếp hàng tháng bằng tiền. Cơ sở ≥10 người phải nộp Nội quy lao động.",
                  ],
                ],
                [
                  "{災害補償|さいがいほしょう}・{解雇|かいこ}・{定年退職|ていねんたいしょく}",
                  [
                    "{業務上|ぎょうむじょう}の{負傷|ふしょう}は{補償|ほしょう}。{解雇|かいこ}は30{日前|にちまえ}に{予告|よこく}。{定年|ていねん}は65{歳以上|さいいじょう}の{雇用確保義務|こようかくほぎむ}(2021{年|ねん}4{月|がつ}から70{歳|さい}までの{努力義務|どりょくぎむ})。",
                    "Sa thải phải báo trước 30 ngày. Bắt buộc đảm bảo việc làm đến 65 tuổi (nỗ lực đến 70 tuổi từ 4/2021).",
                  ],
                ],
              ],
            ) +
            hSub(
              "(2) {労働者派遣法|ろうどうしゃはけんほう}",
              "(2) Luật Phái cử lao động (Haken)",
            ) +
            redBox([
              [
                "{派遣労働者|はけんろうどうしゃ}が{派遣元|はけんもと}を{辞|や}めることや、{派遣先|はけんさき}に{雇用|こよう}されることを{禁止|きんし}しない。",
                "Không cấm lao động phái cử nghỉ bên phái cử hoặc được bên tiếp nhận tuyển thẳng.",
              ],
              [
                "{派遣先|はけんさき}は、{特定|とくてい}の{派遣|はけん}スタッフを{指名|しめい}して{派遣|はけん}させることはできない。",
                "Bên tiếp nhận không được chỉ định đích danh nhân viên phái cử (tránh phỏng vấn chọn lọc trái luật).",
              ],
              [
                "{派遣期間|はけんきかん}は、{最長|さいちょう}3{年|ねん}である。",
                "Thời hạn phái cử tối đa là 3 năm.",
              ],
            ]) +
            diag(
              SVGS.dispatchVsContract,
              "{労働者派遣契約|ろうどうしゃはけんけいやく}と{請負契約|うけおいけいやく}の{違|ちが}い",
              "Sự khác biệt giữa Hợp đồng Phái cử và Hợp đồng Thầu khoán",
            ) +
            hSub("(3) その他の{法律|ほうりつ}", "(3) Các luật lao động khác") +
            bi(
              "●<b>{労働契約法|ろうどうけいやくほう}</b>({罰則|ばっそく}なし)　●<b>{労働安全衛生法|ろうどうあんぜんえいせいほう}</b>　●<b>{男女雇用機会均等法|だんじょこようきかいきんとうほう}</b>　●<b>{育児|いくじ}・{介護休業法|かいごきゅうぎょうほう}</b>　●<b>パートタイム{労働法|ろうどうほう}</b>　●<b>{公益通報者保護法|こうえきつうほうしゃほごほう}</b>({内部告発者|ないぶこくはつしゃ}の{解雇|かいこ}・{不利益取扱禁止|ふりえきとりあつかいきんし})。",
              "Luật Hợp đồng LĐ, An toàn vệ sinh LĐ, Bình đẳng cơ hội nam nữ, Nghỉ chăm con/người thân, Lao động bán thời gian, và <b>Luật Bảo vệ người tố cáo vì lợi ích công</b>.",
            ) +
            hNum(
              2,
              "{取引関連法規|とりひきかんれんほうき}",
              "2. Pháp luật liên quan đến Giao dịch",
            ) +
            bi(
              "<b>(1) {下請法|したうけほう}</b>({下請代金支払遅延等防止法|したうけだいきんしはらいちえんとうぼうしほう})：{親事業者|おやじぎょうしゃ}の{優越的地位|ゆうえつてきちい}の{濫用|らんよう}を{防|ふせ}ぐ。{代金|だいきん}は{受領日|じゅりょうび}から<b>60{日以内|にちいない}</b>に{支払|しはら}うこと。{対象取引|たいしょうとりひき}は①{製造委託|せいぞういたく}、②{役務提供委託|えきむていきょういたく}、③{情報成果物作成委託|じょうほうせいかぶつさくせいいたく}(ソフトウェア等)、④{修理委託|しゅうりいたく}の4つ。<br><b>(2) {民法|みんぽう}</b>：●<b>{請負契約|うけおいけいやく}</b>({成果物|せいかぶつ}の{完成|かんせい}が{目的|もくてき}。{完成|かんせい}しなければ{報酬|ほうしゅう}なし。{注文者|ちゅうもんしゃ}は{請負労働者|うけおいろうどうしゃ}へ{直接指揮命令|ちょくせつしきめいれい}できない)　●<b>{準委任契約|じゅんいにんけいやく}</b>({業務|ぎょうむ}の{遂行自体|すいこうじたい}が{目的|もくてき}。{結果|けっか}に{拘|かか}わらず{行為|こうい}を行えば{報酬発生|ほうしゅうはっせい})。<br><b>(3) {商法|しょうほう}</b>：{営利目的|えいりもくてき}の{経済活動|けいざいかつどう}に{適用|てきよう}される{民法|みんぽう}の{特別法|とくべつほう}。<br><b>(4) その他の{法規|ほうき}</b>：●<b>{電子消費者契約法|でんししょうひしゃけいやくほう}</b>({確認画面義務|かくにんがめんぎむ}など{操作|そうさ}ミス{救済|きゅうさい})　●<b>{特定商取引法|とくていしょうとりひきほう}</b>(ネット{通販|つうはん}の{氏名住所表示義務|しめいじゅうしょひょうじぎむ})　●<b>{資金決済法|しきんけっさいほう}</b>(プリペイド・{暗号資産|あんごうしさん})　●<b>{景品表示法|けいひんひょうじほう}</b>({誇大広告|こだいこうこく}・{不当表示禁止|ふとうひょうじきんし})。",
              "(1) <b>Luật Thầu phụ</b>: Cấm bên giao thầu lớn chèn ép, phải thanh toán trong vòng <b>60 ngày</b>; áp dụng cho 4 loại giao dịch (sản xuất, dịch vụ, sản phẩm thông tin/phần mềm, sửa chữa).<br>(2) <b>Luật Dân sự</b>: <b>Hợp đồng Khoán (請負)</b> cam kết hoàn thành sản phẩm (không giao chỉ huy trực tiếp); <b>Hợp đồng Ủy thác (準委任)</b> trả công theo quá trình thực hiện nghiệp vụ.<br>(4) <b>Luật Hợp đồng điện tử tiêu dùng</b>, <b>Thương mại đặc biệt</b>, <b>Thanh toán vốn</b>, <b>Cấm quảng cáo phóng đại</b>.",
            ) +
            hNum(
              3,
              "{契約関連法規|けいやくかんれんほうき}",
              "3. Pháp luật về Hợp đồng",
            ) +
            bi(
              "<b>(1) {外部委託契約|がいぶいたくけいやく}</b>　<b>(2) {守秘契約|しゅひけいやく} (NDA / {秘密保持契約|ひみつほじけいやく})</b>：{機密情報|きみつじょうほう}の{目的外利用|もくてきがいりよう}や{第三者漏洩|だいさんしゃろうえい}を{禁止|きんし}する{契約|けいやく}。{主|おも}な{内容|ないよう}：",
              "Hợp đồng bảo mật (NDA) quy định các nội dung chính:",
            ) +
            redBox([
              [
                "{守|まも}るべき{情報|じょうほう}の{特定|とくてい} ／ {管理方法|かんりほうほう} ／ {外部委託|がいぶいたく}などに{伴|ともな}う{第三者|だいさんしゃ}への{開示条件|かいじじょうけん} ／ {複製|ふくせい}の{可否|かひ} ／ {使用目的|しようもくてき} ／ {資料|しりょう}の{返却|へんきゃく}や{廃棄義務|はいきぎむ}の{有無|うむ}",
                "Xác định thông tin bảo mật; Phương pháp quản lý; Điều kiện tiết lộ cho bên thứ 3; Cho phép sao chép hay không; Mục đích sử dụng; Nghĩa vụ hoàn trả/tiêu hủy tài liệu.",
              ],
            ]),

          refCard(
            "フレックスタイム・36{協定|きょうてい}・{裁量労働制|さいりょうろうどうせい}・{偽装請負|ぎそううけおい}",
            "Chế độ giờ làm & Hợp đồng trá hình",
            "<b>フレックスタイム</b>：コアタイム{以外|いがい}の出退勤{自由|じゆう}。<b>36{協定|きょうてい}</b>：{時間外|じかんがい}・{休日労働|きゅうじつろうどう}のための{労使協定|ろうしきょうてい}。<b>{裁量労働制|さいりょうろうどうせい}</b>：{専門業務型|せんもんぎょうむがた}と{企画業務型|きかくぎょうむがた}。<br><b>{偽装請負|ぎそううけおい}</b>：{請負契約|うけおいけいやく}なのに{注文者|ちゅうもんしゃ}が{指揮命令|しきめいれい}すること（{違法|いほう}）。<b>{二重派遣|にじゅうはけん}</b>：{派遣先|はけんさき}からさらに{別企業|べつきぎょう}へ{派遣|はけん}（{違法|いほう}）。",
            "Thầu khoán trá hình (偽装請負) và Phái cử kép (二重派遣) đều vi phạm Luật Phái cử lao động.",
          ) +
            refCard(
              "{独占禁止法|どくせんきんしほう} / パブリックドメイン / NDA",
              "Chống độc quyền / Public Domain / NDA",
              "<b>{独占禁止法|どくせんきんしほう}</b>：カルテル・{入札談合|にゅうさつだんごう}を{禁止|きんし}。<br><b>パブリックドメイン</b>：{保護期間満了|ほごきかんまんりょう}や{権利放棄|けんりほうき}により{誰|だれ}でも{自由|じゆう}に{利用|りよう}できる{状態|じょうたい}。<br><b>NDA</b>：Non-Disclosure Agreement。",
              "Luật Chống độc quyền cấm cartel và thông thầu. Public Domain là tài sản công cộng dùng tự do.",
            ),
        ),
      );

      // 9-2-4 & 9-2-5: p.496-503
      htmlParts.push(
        block(
          "p.496–503",
          secHead(
            "9-2-4 その他の{法律|ほうりつ}・ガイドライン・{技術者倫理|ぎじゅつしゃりんり}",
            "9-2-4 Luật khác, Hướng dẫn và Đạo đức kỹ sư",
            "sec-9-2-4",
          ) +
            bi(
              "<b>1 デジタル{社会形成基本法|しゃかいけいせいきほんほう}</b>(2021{年|ねん}9{月|がつ}施行・デジタル{庁設置|ちょうせっち})：{情報通信ネットワーク|じょうほうつうしん}の{利用機会確保|りようきかいかくほ}、データの{標準化|ひょうじゅんか}、ベースレジストリ{整備|せいび}、サイバーセキュリティ{確保|かくほ}などの{基本方針|きほんほうしん}。<br><b>2 コンプライアンス({法令遵守|ほうれいじゅんしゅ})</b>：{法令|ほうれい}だけでなく{企業倫理|きぎょうりんり}・{行動規範|こうどうきはん}を{守|まも}ること。{取締役|とりしまりやく}はコンプライアンス{体制|たいせい}を{構築|こうちく}する{義務|ぎむ}がある。<br><b>3 {情報倫理|じょうほうりんり}</b>：(1)<b>ネチケット</b>(ネットワーク＋エチケット：{機密|きみつ}メールは{暗号化|あんごうか}、{公的|こうてき}メールで{名乗|なの}る、チェーンメール{禁止|きんし}、{機種依存文字|きしゅいぞんもじ}・{半角|はんかく}カタカナ{不使用|ふしよう}、{誹謗中傷禁止|ひぼうちゅうしょうきんし})　(2)<b>{技術者倫理|ぎじゅつしゃりんり}</b>(プロフェッショナルとしての{倫理綱領|りんりこうりょう})。",
              "1. Luật Cơ bản hình thành xã hội số (thành lập Cơ quan Kỹ thuật số 9/2021). 2. Tuân thủ (Compliance). 3. Đạo đức thông tin: Netiquette (không gửi thư dây chuyền, mã hóa mail mật, không dùng ký tự phụ thuộc máy) & Đạo đức kỹ sư.",
            ) +
            hNum(
              4,
              "その他の{法律|ほうりつ}・{基準|きじゅん}",
              "4. Các luật và tiêu chuẩn khác",
            ) +
            tbl(
              [
                ["{法律名|ほうりつめい}", "Tên luật"],
                ["{概要|がいよう}", "Nội dung chính"],
              ],
              [
                [
                  "(1) ネットワーク{関連法規|かんれんほうき}",
                  [
                    "<b>{電波法|でんぱほう}</b>({無線局|むせんきょく}{免許|めんきょ}) / <b>{電気通信事業法|でんきつうしんじぎょうほう}</b>({通信|つうしん}の{秘密保護|ひみつほご}) / <b>{通信傍受法|つうしんぼうじゅほう}</b>({組織的犯罪|そしきてきはんざい}の{捜査|そうさ})",
                    "Luật Sóng vô tuyến, Luật Kinh doanh viễn thông, Luật Nghe lén điều tra tội phạm có tổ chức.",
                  ],
                ],
                [
                  "(2) {金融商品取引法|きんゆうしょうひんとりひきほう}",
                  [
                    "{有価証券報告書|ゆうかしょうけんほうこくしょ}・{内部統制報告書|ないぶとうせいほうこくしょ}(J-SOX)の{提出義務|ていしゅつぎむ}。{暗号資産|あんごうしさん}ルールも{追加|ついか}。",
                    "Luật Giao dịch công cụ tài chính: bắt buộc nộp báo cáo kiểm soát nội bộ.",
                  ],
                ],
                [
                  "(3) {会社法|かいしゃほう}",
                  [
                    "{機関|きかん}({株主総会|かぶぬしそうかい}・{取締役|とりしまりやく}・{監査役|かんさやく})、{事業報告|じぎょうほうこく}、{合併|がっぺい}、{株式|かぶしき}、{株主代表訴訟|かぶぬしだいひょうそしょう}、{内部統制|ないぶとうせい}システム。",
                    "Luật Công ty: quy định cơ cấu quản trị, sáp nhập, cổ phần, kiểm soát nội bộ.",
                  ],
                ],
                [
                  "(4) {税法|ぜいほう}・(5) e-{文書法|ぶんしょほう}・(6) {電子帳簿保存法|でんしちょうぼほぞんほう}",
                  [
                    "{法人税法|ほうじんぜいほう}・{消費税法|しょうひぜいほう}。e-{文書法|ぶんしょほう}は{法定保存書面|ほうていほぞんしょめん}の{電磁的記録保存|でんじてききろくほぞん}を{容認|ようにん}。{電子帳簿保存法|でんしちょうぼほぞんほう}は{国税関係帳簿書類|こくぜいかんけいちょうぼしょるい}の{電子保存|でんしほぞん}を{容認|ようにん}。",
                    "Luật Thuế; Luật Văn bản điện tử (e-Document) và Luật Lưu trữ sổ sách điện tử.",
                  ],
                ],
                [
                  "(7) PL{法|ほう} ({製造物責任法|せいぞうぶつせきにんほう})",
                  [
                    "{製造物|せいぞうぶつ}の{欠陥|けっかん}による{生命|せいめい}・{身体|しんたい}・{財産|ざいさん}の{損害賠償責任|そんがいばいしょうせきにん}({過失|かしつ}ではなく「{欠陥|けっかん}の{有無|うむ}」が{問|と}われる)。ソフトウェア単体は{対象外|たいしょうがい}だが、{組込|くみこ}み{機器|きき}は{対象|たいしょう}。",
                    'Luật Trách nhiệm sản phẩm: hỏi về "khiếm khuyết" thay vì "lỗi bất cẩn". Phần mềm đơn lẻ không thuộc phạm vi nhưng phần mềm nhúng trong thiết bị thì có!',
                  ],
                ],
                [
                  "(8) {情報公開法|じょうほうこうかいほう}・(9) {環境関連法|かんきょうかんれんほう}・(10) {輸出関連法規|ゆしゅつかんれんほうき}",
                  [
                    "{行政文書開示請求|ぎょうせいぶんしょかいじせいきゅう} / {廃棄物処理法|はいきぶつしょりほう}・リサイクル{法|ほう}(PC・{家電|かでん}等) / {外為法|がいためほう}・{米国輸出管理規則|べいこくゆしゅつかんりきそく}。",
                    "Luật Công khai thông tin; Luật Xử lý rác thải & Tái chế; Luật Ngoại hối & Xuất khẩu.",
                  ],
                ],
              ],
            ) +
            secHead(
              "9-2-5 {標準化関連|ひょうじゅんかかんれん}",
              "9-2-5 Liên quan đến Tiêu chuẩn hóa",
              "sec-9-2-5",
            ) +
            bi(
              "<b>1 {標準化|ひょうじゅんか}</b>：{業務|ぎょうむ}の{利便性|りべんせい}や{意思疎通|いしそつう}を{目的|もくてき}として{多様化|たようか}や{複雑化|ふくざつか}を{防止|ぼうし}する{効果|こうか}がある。<br><b>2 {規格|きかく}と{標準化団体|ひょうじゅんかだんたい}</b>：<br><b>(1) {国際規格|こくさいきかく} (ISO)</b>：●<b>ISO 9000</b>({品質|ひんしつ}マネジメント：JIS Q 9000)　●<b>ISO/IEC 27001</b>(ISMS{情報|じょうほう}セキュリティマネジメント：BS7799由来・JIS Q 27001)　●<b>ISO 14000</b>({環境|かんきょう}マネジメント：JIS Q 14001)　●<b>ISO/IEC 15408</b>(IT{製品|せいひん}のセキュリティ{評価基準|ひょうかきじゅん})。<br><b>(2) {日本産業規格|にほんさんぎょうきかく} (JIS)</b>：●{制定|せいてい}の{流|なが}れ：<b>1.{調査研究|ちょうさけんきゅう} → 2.{原案作成|げんあんさくせい}({主務大臣|しゅむだいじん}/JSA) → 3.{調査審議|ちょうさしんぎ}(JISC) → 4.JISの{制定|せいてい}({官報公示|かんぽうこうじ})</b>。●JIS Q{部門|ぶもん}：JIS Q 9000({品質|ひんしつ})、<b>15001({個人情報保護|こじんじょうほうほご})</b>、<b>20000(サービスマネジメント)</b>、<b>21500(プロジェクトマネジメント)</b>、<b>27001(ISMS)</b>。",
              "<b>Tiêu chuẩn ISO</b>: 9000 (Chất lượng), 27001 (An ninh thông tin ISMS), 14000 (Môi trường), 15408 (Đánh giá bảo mật sản phẩm IT).<br><b>JIS</b>: Quy trình 4 bước (Nghiên cứu → Dự thảo → Thẩm định bởi JISC → Ban hành).",
            ) +
            tbl(
              [
                ["{団体|だんたい}・{区分|くぶん}", "Tổ chức / Loại"],
                ["{説明|せつめい}", "Vai trò tiêu chuẩn hóa"],
              ],
              [
                [
                  "(3) ITU / IEC / IETF / ANSI / IEEE",
                  [
                    "<b>ITU</b>({国際電気通信連合|こくさいでんきつうしんれんごう}) / <b>IEC</b>({国際電気標準会議|こくさいでんきひょうじゅんかいぎ}) / <b>IETF</b>(TCP/IP等・{仕様書|しようしょ}は<b>RFC</b>) / <b>ANSI</b>({米国規格協会|べいこくきかくきょうかい}・ASCII等) / <b>IEEE</b>(802{委員会|いいんかい}でLAN・802.11{無線|むせん}LAN)。",
                    "Các tổ chức tiêu chuẩn quốc tế/Mỹ (IETF ban hành RFC, IEEE 802 chuẩn hóa LAN/Wi-Fi).",
                  ],
                ],
                [
                  "<b>3 デファクトスタンダード</b>",
                  [
                    "{公的規格|こうてききかく}ではないが{業界|ぎょうかい}の{事実上|じじつじょう}の{標準|ひょうじゅん}。<b>W3C</b>(HTML・XML等) / <b>OMG</b>(オブジェクト{指向技術|しこうぎじゅつ}：CORBA等)。({対義|たいぎ}：デジュレスタンダード)",
                    "Tiêu chuẩn thực tế (De facto): W3C (Web), OMG (hướng đối tượng).",
                  ],
                ],
                [
                  "<b>4 コードの{標準化|ひょうじゅんか}</b>",
                  [
                    "●<b>JANコード</b>(1{次元|じげん}バーコード：{標準|ひょうじゅん}13{桁|けた}[{国|くに}2+メーカ5+{商品|しょうひん}5+チェック1]・{短縮|たんしゅく}8{桁|けた})　●<b>QRコード</b>(2{次元|じげん}コード：3{箇所|かしょ}の{切|き}り{出|だ}しシンボルで360{度高速読取|どこうそくよみと}り)。",
                    "Mã vạch JAN (1D) và Mã QR (2D có 3 ô định vị góc đọc 360°).",
                  ],
                ],
              ],
            ) +
            diag(
              SVGS.codesSvg,
              "JANコードとQRコードの{構造|こうぞう}",
              "Cấu trúc mã vạch JAN và mã QR",
            ),

          refCard(
            "{暗号資産|あんごうしさん} / {委員会設置会社|いいんかいせっちがいしゃ} / JSA・JISC・IEEJ・JEITA",
            "Tài sản mã hóa / Hội đồng / Tổ chức JIS",
            "<b>{暗号資産|あんごうしさん}</b>：ブロックチェーン。<b>{委員会設置会社|いいんかいせっちがいしゃ}</b>：{指名|しめい}・{監査|かんさ}・{報酬委員会|ほうしゅういいんかい}。<b>JSA</b>：{日本規格協会|にほんきかくきょうかい}。<b>JISC</b>：{日本産業標準調査会|にほんさんぎょうひょうじゅんちょうさかい}。<b>ISBN</b>：{国際標準図書番号|こくさいひょうじゅんとしょばんごう}(1{次元|じげん})。<b>ITF</b>：{物流梱包材|ぶつりゅうこんぽうざい}用1{次元|じげん}コード。",
            "ISBN là mã sách, ITF là mã thùng hàng logistics.",
          ),
        ),
      );

      // QUIZ 9-2 Placeholder
      htmlParts.push(`<section class="quiz-section" id="quiz-9-2"></section>`);

      // ---------------- PART 9-3 (p.504) ----------------
      htmlParts.push(`<div class="part-banner" id="part-9-3">
  <div class="part-num">9-3</div>
  <div>
    <h2><ruby>章末問題<rt>しょうまつもんだい</rt></ruby></h2>
    <span class="vi-sub">Phần 9-3: Bài tập cuối chương (Đề thi thật trang 504)</span>
  </div>
</div>
<section class="quiz-section" id="quiz-9-3" style="border-color: var(--primary); background: linear-gradient(180deg, #fff5f5 0%, #fff 100%);"></section>`);

      document.getElementById("dynamicRoot").innerHTML = htmlParts.join("");

      // ============================================================
      // 4. INTERACTIVE SIMULATORS (LP & BEP)
      // ============================================================
      function showLP(x, y) {
        const z = 600 * x + 400 * y;
        const k = 6 * x + 3 * y,
          l = 2 * x + 4 * y;
        document.getElementById("lpRes").innerHTML =
          `Tại đỉnh <b>(${x}, ${y})</b>: Z = 600×${x} + 400×${y} = <b>${z.toLocaleString()} yên</b> (Dùng K=${k}/360, L=${l}/240) ${z === 40000 ? "🏆 <b>LỢI NHUẬN TỐI ĐA!</b>" : ""}`;
      }

      function calcBEP() {
        const s = +document.getElementById("inS").value;
        const v = +document.getElementById("inV").value;
        const f = +document.getElementById("inF").value;
        document.getElementById("vS").textContent = s;
        document.getElementById("vV").textContent = v;
        document.getElementById("vF").textContent = f;
        const vr = v / s;
        const cr = 1 - vr;
        const el = document.getElementById("bepRes");
        if (cr <= 0) {
          el.innerHTML = `<span style="color:#dc2626"><b>Biến phí ≥ Doanh thu!</b> Tỷ lệ lãi đóng góp ≤ 0 nên không thể hòa vốn.</span>`;
          return;
        }
        const bep = f / cr;
        const profit = s - v - f;
        el.innerHTML = `• Tỷ lệ biến phí (変動費率): <b>${vr.toFixed(2)}</b> | Tỷ lệ lãi đóng góp (貢献利益率): <b>${cr.toFixed(2)}</b><br>
  • <b>Doanh thu hòa vốn (損益分岐点売上高)</b> = ${f} ÷ ${cr.toFixed(2)} = <b style="color:#d9383a">${bep.toFixed(1)} 万円</b><br>
  • Kết quả kinh doanh hiện tại: <b style="color:${profit >= 0 ? "#15803d" : "#dc2626"}">${profit >= 0 ? "Lãi (利益)" : "Lỗ (損失)"} ${profit.toFixed(1)} 万円</b>`;
      }
      calcBEP();

      // ============================================================
      // 5. QUIZZES DATA & ENGINE (After 9-1, After 9-2, and 9-3)
      // ============================================================
      const QUIZZES = {
        "quiz-9-1": {
          title:
            "📝 Bài tập thực hành sau Chương 9-1 (企業活動 / Hoạt động doanh nghiệp)",
          items: [
            {
              q: 'BCP({事業継続計画|じぎょうけいぞくけいかく})の{説明|せつめい}として{最|もっと}も{適切|てきせつ}なものはどれか。<br><span class="vi-sub">Phát biểu nào đúng nhất về BCP?</span>',
              opts: [
                [
                  "{災害|さいがい}や{事故|じこ}が{発生|はっせい}しても{重要|じゅうよう}な{事業|じぎょう}を{継続|けいぞく}できるよう{事前|じぜん}に{策定|さくてい}する{計画|けいかく}",
                  "Kế hoạch lập trước để duy trì hoạt động kinh doanh trọng yếu ngay cả khi xảy ra thảm họa, sự cố.",
                ],
                [
                  "{社員|しゃいん}の{キャリア|きゃりあ}を{計画的|けいかくてき}に{育成|いくせい}する{人事制度|じんじせいど}",
                  "Chế độ nhân sự đào tạo lộ trình nghề nghiệp cho nhân viên.",
                ],
                [
                  "{製品|せいひん}の{品質|ひんしつ}と{顧客満足|こきゃくまんぞく}を{両立|りょうりつ}させる{品質管理手法|ひんしつかんりしゅほう}",
                  "Phương pháp quản lý chất lượng kết hợp sự hài lòng khách hàng.",
                ],
                [
                  "{企業|きぎょう}の{社会貢献活動|しゃかいこうけんかつどう}を{投資家|とうしか}に{広報|こうほう}する{活動|かつどう}",
                  "Hoạt động PR với nhà đầu tư.",
                ],
              ],
              ans: 0,
              exp: "BCP (Business Continuity Plan) là Kế hoạch duy trì hoạt động kinh doanh khi xảy ra rủi ro thiên tai/sự cố (p.452).",
            },
            {
              q: '{株式会社|かぶしきがいしゃ}の{出資者|しゅっししゃ}({株主|かぶぬし})が{負|お}う{責任|せきにん}の{種類|しゅるい}はどれか。<br><span class="vi-sub">Cổ đông công ty cổ phần chịu loại trách nhiệm nào?</span>',
              opts: [
                ["{無限責任|むげんせきにん}", "Trách nhiệm vô hạn"],
                ["{有限責任|ゆうげんせきにん}", "Trách nhiệm hữu hạn"],
                ["{連帯責任|れんたいせきにん}", "Trách nhiệm liên đới"],
                ["{無責任|むせきにん}", "Không chịu trách nhiệm"],
              ],
              ans: 1,
              exp: "Cổ đông công ty cổ phần (株式会社) và thành viên công ty TNHH (合同会社) đều chịu Trách nhiệm hữu hạn (有限責任) trong phạm vi vốn góp (p.456).",
            },
            {
              q: '{職場内|しょくばない}で{実際|じっさい}の{仕事|しごと}を{通|とお}じて{上司|じょうし}や{先輩|せんぱい}から{指導|しどう}を{受|う}ける{研修制度|けんしゅうせいど}はどれか。<br><span class="vi-sub">Hình thức đào tạo qua công việc thực tế tại nơi làm việc?</span>',
              opts: [
                ["OJT", "OJT (On the Job Training)"],
                ["Off-JT", "Off-JT"],
                ["MBO", "MBO"],
                ["CDP", "CDP"],
              ],
              ans: 0,
              exp: "OJT là đào tạo tại chỗ thông qua công việc thực tế dưới sự hướng dẫn của cấp trên/tiền bối (p.453).",
            },
            {
              q: '{経済的発注量|けいざいてきはっちゅうりょう}(EOQ)において、{在庫総費用|ざいこそうひよう}が{最小|さいしょう}になるのはどのようなときか。<br><span class="vi-sub">Trong EOQ, tổng chi phí tồn kho nhỏ nhất khi nào?</span>',
              opts: [
                [
                  "{発注費用|はっちゅうひよう}と{在庫維持費用|ざいこいじひよう}が{同|おな}じ{値|あたい}になるとき",
                  "Khi Chi phí đặt hàng bằng Chi phí duy trì tồn kho",
                ],
                [
                  "{発注費用|はっちゅうひよう}が0になるとき",
                  "Khi Chi phí đặt hàng bằng 0",
                ],
                [
                  "{在庫維持費用|ざいこいじひよう}が{最大|さいだい}になるとき",
                  "Khi Chi phí lưu kho lớn nhất",
                ],
                [
                  "{安全在庫|あんぜんざいこ}が0になるとき",
                  "Khi Tồn kho an toàn bằng 0",
                ],
              ],
              ans: 0,
              exp: "Tổng chi phí tồn kho đạt cực tiểu tại giao điểm nơi Chi phí đặt hàng = Chi phí duy trì tồn kho (p.461).",
            },
            {
              q: '{定性的|ていせいてき}データを{分析|ぶんせき}する「{新|しん}QC{七|なな}つ{道具|どうぐ}」に{含|ふく}まれるものはどれか。<br><span class="vi-sub">Công cụ nào thuộc 7 công cụ QC mới (dữ liệu định tính)?</span>',
              opts: [
                ["ヒストグラム", "Biểu đồ tần suất (Histogram)"],
                ["パレート{図|ず}", "Biểu đồ Pareto"],
                ["{親和図|しんわず}", "Sơ đồ tương đồng (Affinity Diagram)"],
                ["{管理図|かんりず}", "Biểu đồ kiểm soát"],
              ],
              ans: 2,
              exp: "親和図 (Sơ đồ tương đồng) thuộc 7 công cụ QC mới. Ba đáp án còn lại thuộc 7 công cụ QC cũ (p.464–467).",
            },
            {
              q: '{売上高|うりあげだか}200{万円|まんえん}、{変動費|へんどうひ}120{万円|まんえん}、{固定費|こていひ}40{万円|まんえん}のとき、{損益分岐点売上高|そんえきぶんきてんうりあげだか}はいくらか。<br><span class="vi-sub">Doanh thu 200 vạn, Biến phí 120 vạn, Định phí 40 vạn. Điểm hòa vốn là bao nhiêu?</span>',
              opts: [
                ["80{万円|まんえん}", "80 vạn yên"],
                ["100{万円|まんえん}", "100 vạn yên"],
                ["120{万円|まんえん}", "120 vạn yên"],
                ["160{万円|まんえん}", "160 vạn yên"],
              ],
              ans: 1,
              exp: "Tỷ lệ biến phí = 120/200 = 0.6 → Tỷ lệ lãi đóng góp = 1 - 0.6 = 0.4 → Hòa vốn = 40 ÷ 0.4 = <b>100 vạn yên</b> (p.472).",
            },
            {
              q: '{企業|きぎょう}の{一定期間|いっていきかん}の{収益|しゅうえき}と{費用|ひよう}から{利益|りえき}を{計算|けいさん}して{表|あらわ}す{財務諸表|ざいむしょひょう}はどれか。<br><span class="vi-sub">Báo cáo tài chính thể hiện doanh thu, chi phí và lãi lỗ trong một kỳ là gì?</span>',
              opts: [
                [
                  "{貸借対照表|たいしゃくたいしょうひょう}(B/S)",
                  "Bảng cân đối kế toán (B/S)",
                ],
                [
                  "{損益計算書|そんえきけいさんしょ}(P/L)",
                  "Báo cáo kết quả kinh doanh (P/L)",
                ],
                [
                  "キャッシュフロー{計算書|けいさんしょ}",
                  "Báo cáo lưu chuyển tiền tệ",
                ],
                ["{試算表|しさんひょう}", "Bảng cân đối thử"],
              ],
              ans: 1,
              exp: "P/L (Profit & Loss Statement) phản ánh kết quả kinh doanh (lãi/lỗ) trong một kỳ; B/S phản ánh tài sản/nợ tại một thời điểm (p.475–476).",
            },
            {
              q: 'ハードウェアの{導入形態|どうにゅうけいたい}のうち、{保守管理|ほしゅかんり}・{減価償却費|げんかしょうきゃくひ}・{固定資産税|こていしさんぜい}のすべてを{提供会社側|ていきょうがいしゃがわ}が{負担|ふたん}するものはどれか。<br><span class="vi-sub">Hình thức nào bên cung cấp chịu cả bảo trì, khấu hao và thuế tài sản?</span>',
              opts: [
                ["{買取|かいと}り", "Mua đứt"],
                ["リース", "Thuê tài chính (Lease)"],
                ["レンタル", "Thuê ngắn hạn (Rental)"],
                ["{割賦購入|かっぷこうにゅう}", "Mua trả góp"],
              ],
              ans: 2,
              exp: "Với Rental (thuê ngắn hạn), công ty cho thuê chịu toàn bộ bảo trì, khấu hao và thuế tài sản cố định. Với Lease, doanh nghiệp thuê phải tự bảo trì (p.479).",
            },
          ],
        },
        "quiz-9-2": {
          title:
            "📝 Bài tập thực hành sau Chương 9-2 (法務 / Pháp lý doanh nghiệp & CNTT)",
          items: [
            {
              q: '{著作権法|ちょさくけんほう}による{保護|ほご}の{対象|たいしょう}となるものはどれか。<br><span class="vi-sub">Đối tượng nào được Luật Bản quyền bảo hộ?</span>',
              opts: [
                ["アルゴリズム", "Thuật toán"],
                ["プログラム{言語|げんご}", "Ngôn ngữ lập trình"],
                [
                  "プログラム{本体|ほんたい}(ソースコード)",
                  "Mã nguồn chương trình",
                ],
                ["{規約|きやく}(プロトコル)", "Giao thức / Quy ước"],
              ],
              ans: 2,
              exp: "Bản quyền bảo hộ bản thân chương trình (mã nguồn, mã máy), KHÔNG bảo hộ thuật toán, ngôn ngữ lập trình và quy ước (p.484).",
            },
            {
              q: '{特許権|とっきょけん}の{保護期間|ほごきかん}として{正|ただ}しいものはどれか。<br><span class="vi-sub">Thời hạn bảo hộ của Bằng sáng chế (特許権) là bao lâu?</span>',
              opts: [
                ["{出願|しゅつがん}から10{年|ねん}", "10 năm từ ngày nộp đơn"],
                ["{出願|しゅつがん}から20{年|ねん}", "20 năm từ ngày nộp đơn"],
                ["{出願|しゅつがん}から25{年|ねん}", "25 năm từ ngày nộp đơn"],
                ["{死後|しご}70{年|ねん}", "70 năm sau khi mất"],
              ],
              ans: 1,
              exp: "Sáng chế (特許権): 20 năm; Giải pháp hữu ích (実用新案権): 10 năm; Kiểu dáng (意匠権): 25 năm; Nhãn hiệu (商標権): 10 năm (được gia hạn) (p.482–483).",
            },
            {
              q: 'フィッシング{詐欺|さぎ}のように{他人|たにん}のID・パスワードの{入力|にゅうりょく}を{不正|ふせい}に{要求|ようきゅう}する{行為|こうい}を{禁止|きんし}する{法律|ほうりつ}はどれか。<br><span class="vi-sub">Luật nào cấm hành vi lừa nhập ID/mật khẩu (Phishing)?</span>',
              opts: [
                [
                  "{不正競争防止法|ふせいきょうそうぼうしほう}",
                  "Luật Chống cạnh tranh không lành mạnh",
                ],
                [
                  "{不正|ふせい}アクセス{禁止法|きんしほう}",
                  "Luật Cấm truy cập trái phép",
                ],
                [
                  "{特定電子メール法|とくていでんしメールほう}",
                  "Luật Thư quảng cáo",
                ],
                [
                  "プロバイダ{責任制限法|せきにんせいげんほう}",
                  "Luật Giới hạn trách nhiệm ISP",
                ],
              ],
              ans: 1,
              exp: "Hành vi yêu cầu nhập mã định danh trái phép (Phishing) bị cấm trực tiếp theo Luật Cấm truy cập trái phép (p.486).",
            },
            {
              q: '{個人情報保護法|こじんじょうほうほごほう}の{安全管理措置|あんぜんかんりそち}のうち、{入退室管理|にゅうたいしつかんり}や{盗難防止|とうなんぼうし}はどれに{該当|がいとう}するか。<br><span class="vi-sub">Kiểm soát ra vào phòng và chống trộm thiết bị thuộc biện pháp an toàn nào?</span>',
              opts: [
                [
                  "{組織的安全管理措置|そしきてきあんぜんかんりそち}",
                  "Biện pháp tổ chức",
                ],
                [
                  "{人的安全管理措置|じんてきあんぜんかんりそち}",
                  "Biện pháp con người",
                ],
                [
                  "{物理的安全管理措置|ぶつりてきあんぜんかんりそち}",
                  "Biện pháp vật lý",
                ],
                [
                  "{技術的安全管理措置|ぎじゅつてきあんぜんかんりそち}",
                  "Biện pháp kỹ thuật",
                ],
              ],
              ans: 2,
              exp: "Kiểm soát ra vào phòng, khóa thiết bị, chống trộm là Biện pháp quản lý an toàn vật lý (物理的安全管理措置) (p.487).",
            },
            {
              q: '{労働者派遣法|ろうどうしゃはけんほう}における{派遣期間|はけんきかん}の{原則的|げんそくてき}な{最長期間|さいちょうきかん}はどれか。<br><span class="vi-sub">Thời hạn phái cử tối đa theo nguyên tắc của Luật Phái cử lao động?</span>',
              opts: [
                ["1{年|ねん}", "1 năm"],
                ["3{年|ねん}", "3 năm"],
                ["5{年|ねん}", "5 năm"],
                ["{制限|せいげん}なし", "Không giới hạn"],
              ],
              ans: 1,
              exp: "Thời hạn phái cử tối đa là 3 năm, và bên tiếp nhận không được chỉ định đích danh nhân viên phái cử (p.493).",
            },
            {
              q: '{下請法|したうけほう}において、{親事業者|おやじぎょうしゃ}が{給付受領日|きゅうふじゅりょうび}から{代金|だいきん}を{支払|しはら}わなければならない{期限|きげん}はどれか。<br><span class="vi-sub">Theo Luật Thầu phụ, thời hạn thanh toán kể từ ngày nhận bàn giao là bao lâu?</span>',
              opts: [
                ["30{日以内|にちいない}", "Trong vòng 30 ngày"],
                ["45{日以内|にちいない}", "Trong vòng 45 ngày"],
                ["60{日以内|にちいない}", "Trong vòng 60 ngày"],
                ["90{日以内|にちいない}", "Trong vòng 90 ngày"],
              ],
              ans: 2,
              exp: "Luật Thầu phụ quy định phải thanh toán trong vòng 60 ngày kể từ ngày nhận hàng/kết quả (p.494).",
            },
            {
              q: 'PL{法|ほう}({製造物責任法|せいぞうぶつせきにんほう})に{関|かん}する{記述|きじゅつ}として{適切|てきせつ}なものはどれか。<br><span class="vi-sub">Phát biểu nào đúng về Luật Trách nhiệm sản phẩm (PL)?</span>',
              opts: [
                [
                  "{製造元|せいぞうもと}の{過失|かしつ}の{有無|うむ}が{問|と}われる",
                  "Xét xem nhà sản xuất có lỗi bất cẩn hay không",
                ],
                [
                  "ソフトウェア{単体|たんたい}も{製造物|せいぞうぶつ}としてPL{法|ほう}の{対象|たいしょう}になる",
                  "Phần mềm đơn lẻ cũng thuộc phạm vi áp dụng của Luật PL",
                ],
                [
                  "{製造物|せいぞうぶつ}の{欠陥|けっかん}の{有無|うむ}が{問|と}われ、{組込|くみこ}みソフトウェア{搭載機器|とうさいきき}は{対象|たいしょう}になる",
                  "Xét sự tồn tại của khiếm khuyết sản phẩm; thiết bị có nhúng phần mềm thuộc phạm vi Luật PL",
                ],
                [
                  "{企業|きぎょう}の{営業秘密|えいぎょうひみつ}を{保護|ほご}するための{法律|ほうりつ}である",
                  "Là luật bảo vệ bí mật kinh doanh",
                ],
              ],
              ans: 2,
              exp: 'Luật PL xét yếu tố "khiếm khuyết (欠陥)" chứ không cần chứng minh lỗi bất cẩn. Phần mềm đơn lẻ không phải chế phẩm hữu hình, nhưng thiết bị nhúng phần mềm thì thuộc phạm vi Luật PL (p.499).',
            },
            {
              q: 'JIS Q{部門|ぶもん}のうち、ISMS({情報|じょうほう}セキュリティマネジメントシステム)に{関|かん}する{規格|きかく}はどれか。<br><span class="vi-sub">Tiêu chuẩn nào trong nhóm JIS Q quy định về ISMS?</span>',
              opts: [
                ["JIS Q 9000", "JIS Q 9000"],
                ["JIS Q 15001", "JIS Q 15001"],
                ["JIS Q 20000", "JIS Q 20000"],
                ["JIS Q 27001", "JIS Q 27001"],
              ],
              ans: 3,
              exp: "JIS Q 27001 (tương ứng ISO/IEC 27001) về ISMS; 9000 về chất lượng; 15001 về bảo vệ thông tin cá nhân; 20000 về quản lý dịch vụ IT (p.501).",
            },
          ],
        },
        "quiz-9-3": {
          title: "🏆 9-3 章末問題 (Bài tập cuối chương — Nguyên bản trang 504)",
          items: [
            {
              q: '<span class="q-badge">問題 9-1 (平成26年春期 問75)</span> {特徴|とくちょう}(1)〜(4)をもつ{組織形態|そしきけいたい}はどれか。<br>(1) {戦略的目標|せんりゃくてきもくひょう}を{達成|たっせい}するために、{必要|ひつよう}な{専門家|せんもんか}を{各部門|かくぶもん}から{集|あつ}めて{編成|へんせい}する。<br>(2) {環境|かんきょう}の{変化|へんか}に{適応|てきおう}する{戦略的組織|せんりゃくてきそしき}であり、{職能部門|しょくのうぶもん}などから{独立|どくりつ}している。<br>(3) {所期|しょき}の{目的|もくてき}を{達成|たっせい}すれば{解散|かいさん}する{流動性|りゅうどうせい}をもつ。<br>(4) タスクフォースは、この{組織形態|そしきけいたい}に{属|ぞく}する。<br><span class="vi-sub">Hình thái tổ chức nào có các đặc điểm (1)–(4): tập hợp chuyên gia từ các phòng ban để đạt mục tiêu chiến lược, độc lập với phòng chức năng, giải tán khi xong việc (bao gồm Task Force)?</span>',
              opts: [
                [
                  "ア　{事業部制組織|じぎょうぶせいそしき}",
                  "Tổ chức theo bộ phận kinh doanh",
                ],
                ["イ　プロジェクト{組織|そしき}", "Tổ chức dự án (Project)"],
                ["ウ　マトリックス{組織|そしき}", "Tổ chức ma trận"],
                [
                  "エ　ラインアンドスタッフ{組織|そしき}",
                  "Tổ chức trực tuyến - tham mưu",
                ],
              ],
              ans: 1,
              exp: "<b>Đáp án đúng: イ (プロジェクト組織 / Tổ chức dự án)</b>. Tổ chức dự án tập hợp nhân tài chuyên môn từ các phòng ban khác nhau và giải tán khi đạt mục tiêu (p.458).",
            },
            {
              q: '<span class="q-badge">問題 9-2 (令和5年 問19)</span> CIOの{説明|せつめい}はどれか。<br><span class="vi-sub">Đâu là giải thích đúng về chức danh CIO?</span>',
              opts: [
                [
                  "ア　{経営戦略|けいえいせんりゃく}の{立案|りつあん}及{び|およ}{業務執行|ぎょうむしっこう}を{統括|とうかつ}する{最高責任者|さいこうせきにんしゃ}",
                  "Người chịu trách nhiệm cao nhất hoạch định chiến lược và điều hành kinh doanh (CEO)",
                ],
                [
                  "イ　{資金調達|しきんちょうたつ}、{財務報告|ざいむほうこく}などの{財務面|ざいむめん}での{戦略策定|せんりゃくさくてい}及{び|およ}{執行|しっこう}を{統括|とうかつ}する{最高責任者|さいこうせきにんしゃ}",
                  "Người phụ trách huy động vốn, báo cáo tài chính (CFO)",
                ],
                [
                  "ウ　{自社|じしゃ}の{技術戦略|ぎじゅつせんりゃく}や{研究開発計画|けんきゅうかいはつけいかく}の{立案|りつあん}及{び|およ}{執行|しっこう}を{統括|とうかつ}する{最高責任者|さいこうせきにんしゃ}",
                  "Người phụ trách chiến lược công nghệ và R&D (CTO)",
                ],
                [
                  "エ　{情報管理|じょうほうかんり}、{情報|じょうほう}システムに{関|かん}する{戦略立案|せんりゃくりつあん}及{び|およ}{執行|しっこう}を{統括|とうかつ}する{最高責任者|さいこうせきにんしゃ}",
                  "Người phụ trách quản lý thông tin và chiến lược hệ thống thông tin (CIO)",
                ],
              ],
              ans: 3,
              exp: "<b>Đáp án đúng: エ</b>. CIO (Chief Information Officer / 最高情報責任者) chịu trách nhiệm về quản lý thông tin và chiến lược hệ thống thông tin (p.459). (ア là CEO, イ là CFO, ウ là CTO).",
            },
            {
              q: '<span class="q-badge">問題 9-3 (平成31年春期 問77)</span> {図|ず}は{特性要因図|とくせいよういんず}の{一部|いちぶ}を{表|あらわ}したものである。a、bの{関係|かんけい}はどれか。（aが{右端|みぎはし}の{背骨|せぼね}の{先|さき}、bが{斜|なな}めの{枝|えだ}から{合流|ごうりゅう}）<br><span class="vi-sub">Hình bên dưới là một phần của Biểu đồ xương cá (特性要因図). Mối quan hệ giữa a và b là gì? (Mũi tên từ b hướng vào đường trục dẫn tới a)</span>',
              opts: [
                [
                  "ア　bはaの{原因|げんいん}である。",
                  "b là nguyên nhân của a.",
                ],
                ["イ　bはaの{手段|しゅだん}である。", "b là biện pháp của a."],
                ["ウ　bはaの{属性|ぞくせい}である。", "b là thuộc tính của a."],
                ["エ　bはaの{目的|もくてき}である。", "b là mục đích của a."],
              ],
              ans: 0,
              exp: "<b>Đáp án đúng: ア (b là nguyên nhân của a)</b>. Trong Biểu đồ xương cá (特性要因図 / Fishbone), đầu bên phải (a) là 特性 (Kết quả/Vấn đề), còn các nhánh xương (b) là 要因 (Nguyên nhân) dẫn đến kết quả đó (p.465).",
            },
          ],
        },
      };

      const answeredMap = {};
      const totalQuestions = Object.values(QUIZZES).reduce(
        (acc, q) => acc + q.items.length,
        0,
      );

      function renderQuizzes() {
        Object.entries(QUIZZES).forEach(([secId, qData]) => {
          const container = document.getElementById(secId);
          const headerHtml = `<div class="quiz-header">
      <h3>${qData.title}</h3>
      <span class="quiz-score" id="score-${secId}">0 / ${qData.items.length} đúng</span>
    </div>`;
          const cardsHtml = qData.items
            .map((item, idx) => {
              const qKey = `${secId}-${idx}`;
              return `<div class="q-card" id="card-${qKey}">
        <div class="q-title"><span class="q-badge">Câu ${idx + 1}</span>${r(item.q)}</div>
        <div class="q-opts">
          ${item.opts
            .map(
              (opt, oi) => `
            <button class="q-opt" onclick="answerQuiz('${secId}', ${idx}, ${oi}, this)">
              <div class="jp-inline">${r(opt[0])}</div>
              <span class="vi-sub">${opt[1]}</span>
            </button>
          `,
            )
            .join("")}
        </div>
        <div class="q-explain" id="exp-${qKey}">💡 <b>Giải thích:</b> ${item.exp}</div>
      </div>`;
            })
            .join("");
          container.innerHTML = headerHtml + cardsHtml;
        });
      }

      function answerQuiz(secId, qIdx, chosen, btn) {
        const qKey = `${secId}-${qIdx}`;
        if (answeredMap[qKey] !== undefined) return;
        const item = QUIZZES[secId].items[qIdx];
        const card = document.getElementById(`card-${qKey}`);
        const btns = card.querySelectorAll(".q-opt");
        const isCorrect = chosen === item.ans;
        answeredMap[qKey] = isCorrect;

        btns.forEach((b, i) => {
          b.disabled = true;
          if (i === item.ans) b.classList.add("correct");
          else if (i === chosen && !isCorrect) b.classList.add("wrong");
        });
        document.getElementById(`exp-${qKey}`).classList.add("show");

        // Update section score & total score
        const secCorrect = QUIZZES[secId].items.filter(
          (_, i) => answeredMap[`${secId}-${i}`],
        ).length;
        document.getElementById(`score-${secId}`).textContent =
          `${secCorrect} / ${QUIZZES[secId].items.length} đúng`;
        const allCorrect = Object.values(answeredMap).filter(Boolean).length;
        document.getElementById("quizProgress").textContent =
          `Điểm luyện tập: ${allCorrect} / ${totalQuestions} câu`;
      }
      renderQuizzes();

      // ============================================================
      // 6. TOC BUILDER, SEARCH, & DISPLAY CONTROLS
      // ============================================================
      function buildTOC() {
        const tocData = [
          {
            part: "9-1 企業活動 (Hoạt động DN)",
            href: "#part-9-1",
            links: [
              ["#sec-9-1-1", "9-1-1 経営・組織論 (Quản trị & Tổ chức)"],
              ["#sec-9-1-2", "9-1-2 業務分析・データ利活用"],
              ["#sec-9-1-3", "9-1-3 会計・財務 (Kế toán & Tài chính)"],
              ["#quiz-9-1", "📝 Bài tập thực hành 9-1"],
            ],
          },
          {
            part: "9-2 法務 (Pháp lý)",
            href: "#part-9-2",
            links: [
              ["#sec-9-2-1", "9-2-1 知的財産権 (Sở hữu trí tuệ)"],
              ["#sec-9-2-2", "9-2-2 情報セキュリティ関連法規"],
              ["#sec-9-2-3", "9-2-3 労働・取引関連法規"],
              ["#sec-9-2-4", "9-2-4 その他法律・倫理"],
              ["#sec-9-2-5", "9-2-5 標準化関連 (Tiêu chuẩn hóa)"],
              ["#quiz-9-2", "📝 Bài tập thực hành 9-2"],
            ],
          },
          {
            part: "9-3 章末問題 (Bài cuối chương)",
            href: "#part-9-3",
            links: [["#quiz-9-3", "🏆 Đề thi trang 504 (Câu 9-1〜9-3)"]],
          },
        ];
        document.getElementById("tocContainer").innerHTML = tocData
          .map(
            (g) => `
    <div class="toc-group">
      <a class="toc-part" href="${g.href}">${g.part}</a>
      ${g.links.map((l) => `<a class="toc-link" href="${l[0]}">${l[1]}</a>`).join("")}
    </div>
  `,
          )
          .join("");
      }
      buildTOC();

      function toggleFurigana() {
        document.body.classList.toggle("hide-furigana");
        const btn = document.getElementById("btnFuri");
        const isHidden = document.body.classList.contains("hide-furigana");
        btn.textContent = isHidden ? "あ Furigana: TẮT" : "あ Furigana: BẬT";
        btn.classList.toggle("active", !isHidden);
      }

      function setMode(mode) {
        document.body.classList.remove("mode-jp", "mode-vi");
        ["modeBi", "modeJp", "modeVi"].forEach((id) =>
          document.getElementById(id).classList.remove("active"),
        );
        if (mode === "jp") {
          document.body.classList.add("mode-jp");
          document.getElementById("modeJp").classList.add("active");
        } else if (mode === "vi") {
          document.body.classList.add("mode-vi");
          document.getElementById("modeVi").classList.add("active");
        } else {
          document.getElementById("modeBi").classList.add("active");
        }
      }

      // Instant Keyword Search across all Textbook Blocks & Reference Cards
      document
        .getElementById("searchInput")
        .addEventListener("input", function (e) {
          const q = e.target.value.trim().toLowerCase();
          const blocks = document.querySelectorAll(".textbook-block");
          blocks.forEach((blk) => {
            if (!q) {
              blk.classList.remove("hidden-by-search");
              return;
            }
            const text = blk.innerText.toLowerCase();
            blk.classList.toggle("hidden-by-search", !text.includes(q));
          });
        });
    
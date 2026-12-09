
      // ==================== BILINGUAL RENDERING HELPERS ====================
      const esc = (s) =>
        String(s)
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;");
      const bi = (j, v, inline = false) =>
        inline
          ? `<span class="j">${j}</span><span class="v">${v}</span>`
          : `<div class="b"><div class="j">${j}</div><div class="v">${v}</div></div>`;

      const P = (n) => `<div class="page-badge">📄 p.${n}</div>`;
      const Sub = (j, v, id = "") =>
        `<div class="sub-head" ${id ? `id="${id}"` : ""}><span>${bi(j, v)}</span></div>`;
      const Num = (sym, j, v) =>
        `<div class="num-head"><span class="num-circle">${sym}</span><div>${bi(j, v)}</div></div>`;
      const SubP = (j, v) => `<div class="sub-p">${bi(j, v)}</div>`;
      const RedBox = (items) =>
        `<div class="red-box"><ul>${items.map(([j, v]) => `<li>${bi(j, v)}</li>`).join("")}</ul></div>`;
      const Formula = (tj, tv, ej, ev) =>
        `<div class="formula-box"><div class="formula-title">${bi(tj, tv, true)}</div><div class="formula-eq">${bi(ej, ev)}</div></div>`;
      const Ex = (j, v) =>
        `<div class="ex-box"><span class="ex-tag">例 | Ví dụ</span>${bi(j, v)}</div>`;
      const Ref = (tj, tv, bj, bv, tag = "参考") =>
        `<div class="ref-box"><div class="ref-head"><span><span class="tag">${tag}</span> Tham khảo</span><span>📌</span></div><div class="ref-title">${bi(tj, tv, true)}</div><div class="ref-body">${bi(bj, bv)}</div></div>`;

      const Tbl = (cols, rows) =>
        `<div class="tbl-wrap"><table class="t"><thead><tr>${cols.map(([j, v]) => `<th>${bi(j, v, true)}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map(([j, v]) => `<td>${bi(j, v)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;

      // ==================== SVG TEXTBOOK DIAGRAMS ====================
      const Diagrams = {
        cpuFlow: `<div class="diag-box"><div class="diag-cap">📊 ${bi("図：装置間のデータと制御の流れ (p.94)", "Sơ đồ: Luồng dữ liệu và luồng điều khiển giữa các thiết bị (p.94)", true)}</div>
        <svg viewBox="0 0 640 270" width="600">
          <rect x="445" y="10" width="180" height="250" rx="12" fill="#fff1f2" stroke="#fca5a5" stroke-dasharray="5,4"/>
          <text x="535" y="248" text-anchor="middle" font-size="13" font-weight="bold" fill="#be123c">周辺機器 (Thiết bị ngoại vi)</text>
          <rect x="195" y="20" width="220" height="230" rx="12" fill="#ffe4e6" stroke="#f43f5e"/>
          <text x="305" y="42" text-anchor="middle" font-size="15" font-weight="bold" fill="#be123c">CPU</text>
          <rect x="235" y="52" width="140" height="34" rx="6" fill="#fff" stroke="#64748b"/><text x="305" y="73" text-anchor="middle" font-size="12" font-weight="bold">制御装置 (Điều khiển)</text>
          <rect x="235" y="106" width="140" height="34" rx="6" fill="#fff" stroke="#64748b"/><text x="305" y="127" text-anchor="middle" font-size="12" font-weight="bold">演算装置 (Số học-Logic)</text>
          <rect x="215" y="160" width="180" height="38" rx="6" fill="#fff" stroke="#64748b"/><text x="305" y="177" text-anchor="middle" font-size="12" font-weight="bold">主記憶装置 (Bộ nhớ chính)</text><text x="305" y="192" text-anchor="middle" font-size="10.5" fill="#64748b">(メインメモリ / Main Memory)</text>
          <rect x="225" y="214" width="160" height="30" rx="6" fill="#fff" stroke="#64748b"/><text x="305" y="233" text-anchor="middle" font-size="11.5" font-weight="bold">補助記憶装置 (Bộ nhớ phụ)</text>
          <rect x="40" y="160" width="120" height="38" rx="6" fill="#fff" stroke="#64748b"/><text x="100" y="183" text-anchor="middle" font-size="12" font-weight="bold">入力装置 (Nhập)</text>
          <rect x="465" y="160" width="135" height="38" rx="6" fill="#fff" stroke="#64748b"/><text x="532" y="183" text-anchor="middle" font-size="12" font-weight="bold">出力装置 (Xuất)</text>
          <defs><marker id="arB" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><polygon points="0 0,7 3.5,0 7" fill="#334155"/></marker>
          <marker id="arR" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><polygon points="0 0,7 3.5,0 7" fill="#dc2626"/></marker></defs>
          <!-- Data flow (black/slate) & Control flow (red) -->
          <line x1="160" y1="179" x2="213" y2="179" stroke="#334155" stroke-width="2.5" marker-end="url(#arB)"/>
          <line x1="395" y1="179" x2="463" y2="179" stroke="#334155" stroke-width="2.5" marker-end="url(#arB)"/>
          <line x1="305" y1="140" x2="305" y2="158" stroke="#334155" stroke-width="2" marker-end="url(#arB)"/>
          <line x1="295" y1="160" x2="295" y2="142" stroke="#334155" stroke-width="2" marker-end="url(#arB)"/>
          <line x1="305" y1="198" x2="305" y2="212" stroke="#334155" stroke-width="2" marker-end="url(#arB)"/>
          <line x1="295" y1="214" x2="295" y2="200" stroke="#334155" stroke-width="2" marker-end="url(#arB)"/>
          <line x1="305" y1="86" x2="305" y2="104" stroke="#dc2626" stroke-width="2" marker-end="url(#arR)"/>
          <path d="M235,69 L100,69 L100,158" fill="none" stroke="#dc2626" stroke-width="1.8" marker-end="url(#arR)"/>
          <path d="M375,69 L532,69 L532,158" fill="none" stroke="#dc2626" stroke-width="1.8" marker-end="url(#arR)"/>
          <path d="M375,78 L420,78 L420,174 L397,174" fill="none" stroke="#dc2626" stroke-width="1.8" marker-end="url(#arR)"/>
          <rect x="465" y="15" width="150" height="44" rx="6" fill="#fff" stroke="#cbd5e1"/>
          <line x1="475" y1="28" x2="505" y2="28" stroke="#334155" stroke-width="2.5"/><text x="512" y="32" font-size="11">データの流れ (Dữ liệu)</text>
          <line x1="475" y1="47" x2="505" y2="47" stroke="#dc2626" stroke-width="2.5"/><text x="512" y="51" font-size="11" fill="#dc2626">制御の流れ (Điều khiển)</text>
        </svg></div>`,

        instFormat: `<div class="diag-box"><div class="diag-cap">📊 ${bi("図：命令の構成 (p.96)", "Sơ đồ: Cấu trúc của một lệnh (p.96)", true)}</div>
        <svg viewBox="0 0 540 100" width="500">
          <rect x="20" y="10" width="240" height="34" fill="#fff" stroke="#64748b" stroke-width="1.5"/>
          <rect x="260" y="10" width="260" height="34" fill="#fff" stroke="#64748b" stroke-width="1.5"/>
          <text x="140" y="32" text-anchor="middle" font-size="13" font-weight="bold">命令部(オペコード) / Phần lệnh (Opcode)</text>
          <text x="390" y="32" text-anchor="middle" font-size="13" font-weight="bold">アドレス部(オペランド) / Phần địa chỉ (Operand)</text>
          <path d="M140,46 L140,62" stroke="#dc2626" stroke-width="2"/><path d="M390,46 L390,62" stroke="#dc2626" stroke-width="2"/>
          <text x="140" y="78" text-anchor="middle" font-size="11.5" fill="#dc2626" font-weight="bold">CPUが処理するための命令の種類を表す</text>
          <text x="140" y="93" text-anchor="middle" font-size="10.5" fill="#64748b">(Biểu thị loại lệnh để CPU xử lý)</text>
          <text x="390" y="78" text-anchor="middle" font-size="11.5" fill="#dc2626" font-weight="bold">データそのもの、またはデータ保存アドレスを表す</text>
          <text x="390" y="93" text-anchor="middle" font-size="10.5" fill="#64748b">(Dữ liệu trực tiếp hoặc địa chỉ lưu trữ dữ liệu)</text>
        </svg></div>`,

        clockWave: `<div class="diag-box"><div class="diag-cap">📊 ${bi("図：クロック信号と1クロック (p.99)", "Sơ đồ: Tín hiệu xung nhịp (Clock) và 1 chu kỳ xung nhịp (p.99)", true)}</div>
        <svg viewBox="0 0 420 95" width="380">
          <polyline points="20,60 60,60 60,20 120,20 120,60 180,60 180,20 240,20 240,60 300,60 300,20 360,20 360,60 400,60" fill="none" stroke="#334155" stroke-width="2.5"/>
          <line x1="60" y1="74" x2="180" y2="74" stroke="#dc2626" stroke-width="2"/>
          <line x1="60" y1="66" x2="60" y2="82" stroke="#dc2626" stroke-width="1.5"/>
          <line x1="180" y1="66" x2="180" y2="82" stroke="#dc2626" stroke-width="1.5"/>
          <text x="120" y="90" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">1クロック (1 xung nhịp)</text>
        </svg></div>`,

        pipelines: `<div class="diag-box"><div class="diag-cap">📊 ${bi("図：パイプライン・スーパーパイプライン・スーパースカラ (p.102–103)", "Sơ đồ: Pipeline, Superpipeline và Superscalar (p.102–103)", true)}</div>
        <svg viewBox="0 0 640 220" width="600">
          <text x="10" y="18" font-size="12" font-weight="bold" fill="#be123c">(1) パイプライン方式 (Pipeline - 5 giai đoạn: ①Đọc lệnh ②Giải mã ③Tính ĐC ④Đọc DL ⑤Thực thi)</text>
          <g transform="translate(10,26)">
            ${[0, 1, 2].map((r) => [1, 2, 3, 4, 5].map((c) => `<rect x="${(r + c - 1) * 32}" y="${r * 22}" width="30" height="19" fill="${r === 0 ? "#fff" : "#f8fafc"}" stroke="#64748b"/><text x="${(r + c - 1) * 32 + 15}" y="${r * 22 + 14}" text-anchor="middle" font-size="11">${c}</text>`).join("")).join("")}
            <text x="260" y="20" font-size="11" fill="#dc2626" font-weight="bold">← 命令を分割してずらしながら並列処理 (Chia nhỏ lệnh và xử lý gối đầu)</text>
          </g>
          <text x="10" y="114" font-size="12" font-weight="bold" fill="#be123c">(2) スーパーパイプライン (Superpipeline - Chia mịn thành 10 giai đoạn ①〜⑩)</text>
          <g transform="translate(10,122)">
            ${[0, 1].map((r) => [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((c) => `<rect x="${(r + c - 1) * 24}" y="${r * 20}" width="22" height="17" fill="#fff" stroke="#64748b"/><text x="${(r + c - 1) * 24 + 11}" y="${r * 20 + 12}" text-anchor="middle" font-size="10">${c}</text>`).join("")).join("")}
          </g>
          <text x="10" y="180" font-size="12" font-weight="bold" fill="#be123c">(3) スーパースカラ方式 (Superscalar - Dùng nhiều đường ống xử lý đồng thời nhiều lệnh)</text>
          <g transform="translate(10,186)">
            ${[0, 1].map((r) => [1, 2, 3, 4, 5].map((c) => `<rect x="${(c - 1) * 30}" y="${r * 17}" width="28" height="15" fill="#ffe4e6" stroke="#e11d48"/><text x="${(c - 1) * 30 + 14}" y="${r * 17 + 11}" text-anchor="middle" font-size="10">${c}</text>`).join("")).join("")}
            <text x="170" y="20" font-size="11" fill="#334155">2 lệnh cùng chạy song song ở mỗi chu kỳ</text>
          </g>
        </svg></div>`,

        memHierarchy: `<div class="diag-box"><div class="diag-cap">📊 ${bi("図：メモリの分類と記憶階層ピラミッド (p.105–106)", "Sơ đồ: Phân loại bộ nhớ và Tháp phân cấp bộ nhớ (p.105–106)", true)}</div>
        <svg viewBox="0 0 640 210" width="600">
          <!-- Tree -->
          <rect x="15" y="85" width="75" height="32" rx="5" fill="#475569"/><text x="52" y="105" text-anchor="middle" fill="#fff" font-size="12" font-weight="bold">メモリ</text>
          <rect x="120" y="38" width="65" height="30" rx="5" fill="#fff" stroke="#64748b"/><text x="152" y="57" text-anchor="middle" font-size="12" font-weight="bold">RAM</text>
          <rect x="120" y="132" width="65" height="30" rx="5" fill="#fff" stroke="#64748b"/><text x="152" y="151" text-anchor="middle" font-size="12" font-weight="bold">ROM</text>
          <line x1="90" y1="101" x2="120" y2="53" stroke="#64748b" stroke-width="1.5"/><line x1="90" y1="101" x2="120" y2="147" stroke="#64748b" stroke-width="1.5"/>
          <g font-size="11" font-weight="bold">
            <rect x="215" y="16" width="95" height="24" fill="#fff1f2" stroke="#f43f5e"/><text x="262" y="32" text-anchor="middle">DRAM</text>
            <rect x="215" y="46" width="95" height="24" fill="#fff1f2" stroke="#f43f5e"/><text x="262" y="62" text-anchor="middle">SRAM</text>
            <rect x="215" y="84" width="95" height="22" fill="#f8fafc" stroke="#64748b"/><text x="262" y="99" text-anchor="middle">マスクROM</text>
            <rect x="215" y="110" width="95" height="22" fill="#f8fafc" stroke="#64748b"/><text x="262" y="125" text-anchor="middle">PROM</text>
            <rect x="215" y="136" width="95" height="22" fill="#f8fafc" stroke="#64748b"/><text x="262" y="151" text-anchor="middle">EPROM</text>
            <rect x="215" y="162" width="95" height="22" fill="#f8fafc" stroke="#64748b"/><text x="262" y="177" text-anchor="middle">EEPROM</text>
            <rect x="215" y="186" width="95" height="22" fill="#f8fafc" stroke="#64748b"/><text x="262" y="201" text-anchor="middle">UV-EPROM</text>
          </g>
          <!-- Pyramid -->
          <polygon points="480,18 375,195 585,195" fill="#fff1f2" stroke="#e11d48" stroke-width="2"/>
          <line x1="454" y1="62" x2="506" y2="62" stroke="#e11d48"/><line x1="432" y1="100" x2="528" y2="100" stroke="#e11d48"/>
          <line x1="412" y1="134" x2="548" y2="134" stroke="#e11d48"/><line x1="393" y1="166" x2="567" y2="166" stroke="#e11d48"/>
          <text x="480" y="52" text-anchor="middle" font-size="10.5" font-weight="bold">レジスタ (Thanh ghi)</text>
          <text x="480" y="85" text-anchor="middle" font-size="10" font-weight="bold">キャッシュメモリ(SRAM 1次/2次)</text>
          <text x="480" y="121" text-anchor="middle" font-size="10.5" font-weight="bold">メインメモリ (DRAM)</text>
          <text x="480" y="154" text-anchor="middle" font-size="10.5" font-weight="bold">ディスクキャッシュ</text>
          <text x="480" y="184" text-anchor="middle" font-size="10" font-weight="bold">記録媒体(補助記憶装置 / Bộ nhớ phụ)</text>
          <text x="355" y="28" text-anchor="middle" font-size="11" fill="#dc2626" font-weight="bold">速 (Nhanh)</text>
          <text x="355" y="192" text-anchor="middle" font-size="11" fill="#64748b" font-weight="bold">遅 (Chậm)</text>
          <text x="605" y="28" text-anchor="middle" font-size="11" fill="#64748b" font-weight="bold">小 (Nhỏ)</text>
          <text x="605" y="192" text-anchor="middle" font-size="11" fill="#dc2626" font-weight="bold">大 (Lớn)</text>
        </svg></div>`,

        interleave: `<div class="diag-box"><div class="diag-cap">📊 ${bi("図：メモリインタリーブ (p.108)", "Sơ đồ: Memory Interleaving - Truy cập song song theo Bank (p.108)", true)}</div>
        <svg viewBox="0 0 460 130" width="430">
          <rect x="40" y="8" width="380" height="82" fill="#fff" stroke="#64748b"/>
          <text x="230" y="24" text-anchor="middle" font-size="12" font-weight="bold">主記憶装置 (Bộ nhớ chính)</text>
          ${[0, 1, 2, 3]
            .map(
              (
                i,
              ) => `<text x="${110 + i * 85}" y="42" text-anchor="middle" font-size="11" font-weight="bold" fill="#be123c">バンク${i}</text>
            <rect x="${75 + i * 85}" y="48" width="70" height="18" fill="#fff1f2" stroke="#cbd5e1"/><text x="${110 + i * 85}" y="61" text-anchor="middle" font-size="11">${i + 1}</text>
            <rect x="${75 + i * 85}" y="66" width="70" height="18" fill="#fff" stroke="#cbd5e1"/><text x="${110 + i * 85}" y="79" text-anchor="middle" font-size="11">${i + 5}</text>
            <line x1="${110 + i * 85}" y1="90" x2="${110 + i * 85}" y2="106" stroke="#dc2626" stroke-width="2"/>`,
            )
            .join("")}
          <text x="35" y="61" text-anchor="middle" font-size="10">アドレス</text><text x="35" y="79" text-anchor="middle" font-size="10">アドレス</text>
          <rect x="65" y="106" width="330" height="20" rx="5" fill="#1e293b"/><text x="230" y="120" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="bold">CPU (Đọc nối tiếp đồng thời Bank 0→1→2→3)</text>
        </svg></div>`,

        raid: `<div class="diag-box"><div class="diag-cap">📊 ${bi("図：RAID3 と RAID5 のデータ配置 (p.128)", "Sơ đồ: Cách ghi dữ liệu của RAID3 và RAID5 (p.128)", true)}</div>
        <svg viewBox="0 0 620 140" width="580">
          <text x="135" y="16" text-anchor="middle" font-size="12" font-weight="bold" fill="#be123c">RAID3 (Dành riêng 1 ổ đĩa ghi Parity)</text>
          ${["HD A", "HD B", "HD C"]
            .map(
              (
                h,
                i,
              ) => `<rect x="${20 + i * 80}" y="24" width="72" height="90" rx="6" fill="${i === 2 ? "#ffe4e6" : "#f8fafc"}" stroke="#64748b"/>
            <text x="${56 + i * 80}" y="128" text-anchor="middle" font-size="10.5" font-weight="bold">${h}</text>
            ${[1, 2, 3, 4].map((r) => `<text x="${56 + i * 80}" y="${22 + r * 20}" text-anchor="middle" font-size="10.5">${i === 2 ? "パリティ" + r : "データ" + ((r - 1) * 2 + i + 1)}</text>`).join("")}`,
            )
            .join("")}
          <text x="455" y="16" text-anchor="middle" font-size="12" font-weight="bold" fill="#be123c">RAID5 (Phân tán Parity trên tất cả ổ đĩa)</text>
          ${["HD A", "HD B", "HD C", "HD D"]
            .map(
              (
                h,
                i,
              ) => `<rect x="${295 + i * 80}" y="24" width="72" height="90" rx="6" fill="#f8fafc" stroke="#64748b"/>
            <text x="${331 + i * 80}" y="128" text-anchor="middle" font-size="10.5" font-weight="bold">${h}</text>`,
            )
            .join("")}
          <text x="331" y="42" text-anchor="middle" font-size="10">データ1</text><text x="411" y="42" text-anchor="middle" font-size="10">データ2</text><text x="491" y="42" text-anchor="middle" font-size="10">データ3</text><text x="571" y="42" text-anchor="middle" font-size="10" fill="#be123c" font-weight="bold">パリティ1</text>
          <text x="331" y="62" text-anchor="middle" font-size="10">データ4</text><text x="411" y="62" text-anchor="middle" font-size="10">データ5</text><text x="491" y="62" text-anchor="middle" font-size="10" fill="#be123c" font-weight="bold">パリティ2</text><text x="571" y="62" text-anchor="middle" font-size="10">データ6</text>
          <text x="331" y="82" text-anchor="middle" font-size="10">データ7</text><text x="411" y="82" text-anchor="middle" font-size="10" fill="#be123c" font-weight="bold">パリティ3</text><text x="491" y="82" text-anchor="middle" font-size="10">データ8</text><text x="571" y="82" text-anchor="middle" font-size="10">データ9</text>
          <text x="331" y="102" text-anchor="middle" font-size="10" fill="#be123c" font-weight="bold">パリティ4</text><text x="411" y="102" text-anchor="middle" font-size="10">データ10</text><text x="491" y="102" text-anchor="middle" font-size="10">データ11</text><text x="571" y="102" text-anchor="middle" font-size="10">データ12</text>
        </svg></div>`,

        bathtub: `<div class="diag-box"><div class="diag-cap">📊 ${bi("図：バスタブ曲線(故障率曲線) & 直列/並列システム (p.132–133)", "Sơ đồ: Đường cong bồn tắm (Tỷ lệ hỏng hóc) & Hệ thống Nối tiếp / Song song (p.132–133)", true)}</div>
        <svg viewBox="0 0 620 130" width="580">
          <line x1="30" y1="100" x2="210" y2="100" stroke="#334155" stroke-width="1.5"/>
          <line x1="30" y1="15" x2="30" y2="100" stroke="#334155" stroke-width="1.5"/>
          <path d="M40,22 Q52,85 80,85 L150,85 Q178,85 190,22" fill="none" stroke="#dc2626" stroke-width="3"/>
          <text x="55" y="114" font-size="10" font-weight="bold">①初期故障</text><text x="112" y="114" font-size="10" font-weight="bold">②偶発故障</text><text x="165" y="114" font-size="10" font-weight="bold">③摩耗故障</text>
          <text x="15" y="14" font-size="10">故障率</text>
          <!-- Series -->
          <text x="320" y="20" font-size="11.5" font-weight="bold" fill="#0f172a">直列 (Nối tiếp): A₁ × A₂</text>
          <line x1="250" y1="45" x2="280" y2="45" stroke="#334155" stroke-width="2"/><rect x="280" y="33" width="55" height="24" fill="#fff1f2" stroke="#e11d48"/><text x="307" y="49" text-anchor="middle" font-size="10.5">装置1(A₁)</text>
          <line x1="335" y1="45" x2="355" y2="45" stroke="#334155" stroke-width="2"/><rect x="355" y="33" width="55" height="24" fill="#fff1f2" stroke="#e11d48"/><text x="382" y="49" text-anchor="middle" font-size="10.5">装置2(A₂)</text>
          <line x1="410" y1="45" x2="435" y2="45" stroke="#334155" stroke-width="2"/>
          <!-- Parallel -->
          <text x="525" y="20" font-size="11.5" font-weight="bold" fill="#0f172a">並列 (Song song): 1-(1-A₁)(1-A₂)</text>
          <path d="M460,65 L485,65 L485,42 L505,42 M485,65 L485,88 L505,88" fill="none" stroke="#334155" stroke-width="2"/>
          <rect x="505" y="30" width="55" height="22" fill="#ecfdf5" stroke="#059669"/><text x="532" y="45" text-anchor="middle" font-size="10.5">装置1(A₁)</text>
          <rect x="505" y="77" width="55" height="22" fill="#ecfdf5" stroke="#059669"/><text x="532" y="92" text-anchor="middle" font-size="10.5">装置2(A₂)</text>
          <path d="M560,42 L580,42 L580,65 L605,65 M560,88 L580,88 L580,65" fill="none" stroke="#334155" stroke-width="2"/>
        </svg></div>`,

        taskState: `<div class="diag-box"><div class="diag-cap">📊 ${bi("図：タスクの状態遷移 (p.138)", "Sơ đồ: Chuyển đổi trạng thái của Task (p.138)", true)}</div>
        <svg viewBox="0 0 600 170" width="560">
          <rect x="15" y="110" width="95" height="32" rx="6" fill="#475569"/><text x="62" y="130" text-anchor="middle" fill="#fff" font-size="12" font-weight="bold">タスクの生成</text>
          <rect x="485" y="18" width="95" height="32" rx="6" fill="#475569"/><text x="532" y="38" text-anchor="middle" fill="#fff" font-size="12" font-weight="bold">タスクの消滅</text>
          <ellipse cx="300" cy="36" rx="70" ry="24" fill="#ffe4e6" stroke="#e11d48" stroke-width="2"/><text x="300" y="40" text-anchor="middle" font-size="12.5" font-weight="bold">実行状態</text>
          <ellipse cx="210" cy="126" rx="72" ry="26" fill="#f1f5f9" stroke="#475569" stroke-width="2"/><text x="210" y="124" text-anchor="middle" font-size="12" font-weight="bold">実行可能状態</text><text x="210" y="139" text-anchor="middle" font-size="10" fill="#64748b">(Sẵn sàng)</text>
          <ellipse cx="420" cy="126" rx="66" ry="26" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="420" y="124" text-anchor="middle" font-size="12" font-weight="bold">待ち状態</text><text x="420" y="139" text-anchor="middle" font-size="10" fill="#92400e">(Chờ I/O)</text>
          <defs><marker id="aT" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><polygon points="0 0,7 3.5,0 7" fill="#dc2626"/></marker></defs>
          <line x1="110" y1="126" x2="136" y2="126" stroke="#dc2626" stroke-width="2" marker-end="url(#aT)"/><text x="123" y="118" text-anchor="middle" font-size="11" font-weight="bold" fill="#dc2626">①</text>
          <path d="M225,100 Q240,65 255,54" fill="none" stroke="#dc2626" stroke-width="2" marker-end="url(#aT)"/><text x="228" y="72" font-size="11" font-weight="bold" fill="#dc2626">②Dispatch</text>
          <path d="M272,58 Q260,85 245,102" fill="none" stroke="#dc2626" stroke-width="2" marker-end="url(#aT)"/><text x="275" y="92" font-size="11" font-weight="bold" fill="#dc2626">③Ngắt</text>
          <path d="M350,53 Q395,72 410,100" fill="none" stroke="#dc2626" stroke-width="2" marker-end="url(#aT)"/><text x="405" y="75" font-size="11" font-weight="bold" fill="#dc2626">④Chờ I/O</text>
          <line x1="354" y1="126" x2="284" y2="126" stroke="#dc2626" stroke-width="2" marker-end="url(#aT)"/><text x="319" y="143" text-anchor="middle" font-size="11" font-weight="bold" fill="#dc2626">⑤Xong I/O</text>
          <line x1="370" y1="34" x2="483" y2="34" stroke="#dc2626" stroke-width="2" marker-end="url(#aT)"/><text x="426" y="27" text-anchor="middle" font-size="11" font-weight="bold" fill="#dc2626">⑥Kết thúc</text>
        </svg></div>`,

        gantt: `<div class="diag-box"><div class="diag-cap">📊 ${bi("図：多重プログラミングの実行時間図 (p.139)", "Sơ đồ: Biểu đồ thời gian đa chương trình Task A & Task B (p.139)", true)}</div>
        <svg viewBox="0 0 600 135" width="560">
          <text x="10" y="24" font-size="11" font-weight="bold">経過時間(ms)</text>
          ${[0, 50, 100, 150].map((v, i) => `<line x1="${95 + i * 150}" y1="15" x2="${95 + i * 150}" y2="120" stroke="#cbd5e1" stroke-dasharray="3,3"/><text x="${95 + i * 150}" y="13" font-size="10.5">${v}</text>`).join("")}
          <text x="10" y="46" font-size="11.5" font-weight="bold">CPU</text>
          <rect x="95" y="30" width="30" height="22" fill="#fca5a5" stroke="#dc2626"/><text x="110" y="45" text-anchor="middle" font-size="10">A:10</text>
          <rect x="125" y="30" width="60" height="22" fill="#93c5fd" stroke="#2563eb"/><text x="155" y="45" text-anchor="middle" font-size="10">B:20</text>
          <rect x="185" y="30" width="60" height="22" fill="#e2e8f0"/><text x="215" y="45" text-anchor="middle" font-size="9" fill="#64748b">遊休20</text>
          <rect x="245" y="30" width="60" height="22" fill="#fca5a5" stroke="#dc2626"/><text x="275" y="45" text-anchor="middle" font-size="10">A:20</text>
          <rect x="305" y="30" width="30" height="22" fill="#93c5fd" stroke="#2563eb"/><text x="320" y="45" text-anchor="middle" font-size="10">B:10</text>
          <rect x="335" y="30" width="60" height="22" fill="#e2e8f0"/><text x="365" y="45" text-anchor="middle" font-size="9" fill="#64748b">遊休20</text>
          <rect x="395" y="30" width="30" height="22" fill="#fca5a5" stroke="#dc2626"/><text x="410" y="45" text-anchor="middle" font-size="10">A:10</text>
          <rect x="425" y="30" width="30" height="22" fill="#e2e8f0"/><text x="440" y="45" text-anchor="middle" font-size="9" fill="#64748b">10</text>
          <rect x="455" y="30" width="30" height="22" fill="#93c5fd" stroke="#2563eb"/><text x="470" y="45" text-anchor="middle" font-size="10">B:10</text>
          <text x="10" y="78" font-size="11" font-weight="bold">I/O(タスクA)</text>
          <rect x="125" y="62" width="120" height="20" fill="#fee2e2" stroke="#dc2626"/><text x="185" y="76" text-anchor="middle" font-size="10.5">40ms</text>
          <rect x="305" y="62" width="90" height="20" fill="#fee2e2" stroke="#dc2626"/><text x="350" y="76" text-anchor="middle" font-size="10.5">30ms</text>
          <text x="10" y="108" font-size="11" font-weight="bold">I/O(タスクB)</text>
          <rect x="185" y="92" width="90" height="20" fill="#dbeafe" stroke="#2563eb"/><text x="230" y="106" text-anchor="middle" font-size="10.5">30ms</text>
          <rect x="335" y="92" width="120" height="20" fill="#dbeafe" stroke="#2563eb"/><text x="395" y="106" text-anchor="middle" font-size="10.5">40ms</text>
          <text x="495" y="45" font-size="11" font-weight="bold" fill="#dc2626">← 130ms後!</text>
        </svg></div>`,

        dirTree: `<div class="diag-box"><div class="diag-cap">📊 ${bi("図：ディレクトリ階層ツリー (p.153)", "Sơ đồ: Cây thư mục và Đường dẫn tuyệt đối / tương đối (p.153)", true)}</div>
        <svg viewBox="0 0 560 170" width="520">
          <rect x="235" y="8" width="90" height="26" rx="5" fill="#475569"/><text x="280" y="25" text-anchor="middle" fill="#fff" font-size="12" font-weight="bold">/</text>
          <text x="390" y="24" font-size="11" fill="#dc2626" font-weight="bold">← ルートディレクトリ (Thư mục gốc)</text>
          <line x1="280" y1="34" x2="150" y2="62" stroke="#64748b" stroke-width="1.8"/><line x1="280" y1="34" x2="410" y2="62" stroke="#64748b" stroke-width="1.8"/>
          <rect x="110" y="62" width="80" height="26" rx="5" fill="#e2e8f0" stroke="#64748b"/><text x="150" y="79" text-anchor="middle" font-size="12" font-weight="bold">USR</text>
          <rect x="370" y="62" width="80" height="26" rx="5" fill="#e2e8f0" stroke="#64748b"/><text x="410" y="79" text-anchor="middle" font-size="12" font-weight="bold">ETC</text>
          <line x1="150" y1="88" x2="90" y2="114" stroke="#64748b"/><line x1="150" y1="88" x2="210" y2="114" stroke="#64748b"/>
          <line x1="410" y1="88" x2="350" y2="114" stroke="#64748b"/><line x1="410" y1="88" x2="470" y2="114" stroke="#64748b"/>
          <rect x="50" y="114" width="80" height="24" rx="5" fill="#e2e8f0"/><text x="90" y="130" text-anchor="middle" font-size="11" font-weight="bold">USR1</text>
          <rect x="170" y="114" width="80" height="24" rx="5" fill="#e2e8f0"/><text x="210" y="130" text-anchor="middle" font-size="11" font-weight="bold">USR2</text>
          <rect x="300" y="114" width="100" height="24" rx="5" fill="#ffe4e6" stroke="#e11d48"/><text x="350" y="130" text-anchor="middle" font-size="11" font-weight="bold">MYFILE.txt</text>
          <rect x="420" y="114" width="100" height="24" rx="5" fill="#ffe4e6" stroke="#e11d48"/><text x="470" y="130" text-anchor="middle" font-size="11" font-weight="bold">HERFILE.txt</text>
          <line x1="210" y1="138" x2="155" y2="152" stroke="#64748b"/><line x1="210" y1="138" x2="265" y2="152" stroke="#64748b"/>
          <rect x="100" y="146" width="102" height="20" rx="4" fill="#ffe4e6" stroke="#e11d48"/><text x="151" y="160" text-anchor="middle" font-size="10" font-weight="bold">OURFILE.html</text>
          <rect x="215" y="146" width="102" height="20" rx="4" fill="#ffe4e6" stroke="#e11d48"/><text x="266" y="160" text-anchor="middle" font-size="10" font-weight="bold">YOURFILE.html</text>
        </svg></div>`,

        backup: `<div class="diag-box"><div class="diag-cap">📊 ${bi("図：差分バックアップ vs 増分バックアップ (p.155)", "Sơ đồ: So sánh Sao lưu Khác biệt (Differential) và Sao lưu Tăng dần (Incremental) (p.155)", true)}</div>
        <svg viewBox="0 0 600 175" width="560">
          <text x="105" y="16" text-anchor="middle" font-size="11.5" font-weight="bold">業務用ディスク (Đĩa gốc)</text>
          <text x="305" y="16" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#be123c">差分バックアップ (Khác biệt)</text>
          <text x="495" y="16" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#0369a1">増分バックアップ (Tăng dần)</text>
          <g font-size="10.5" text-anchor="middle">
            <text x="35" y="42" font-weight="bold">月(T2)</text><rect x="65" y="28" width="90" height="20" fill="#f1f5f9" stroke="#64748b"/><text x="110" y="42">A | B | C | D</text>
            <rect x="255" y="28" width="100" height="20" fill="#fff" stroke="#dc2626"/><text x="305" y="42">① A B C D (Full)</text>
            <rect x="445" y="28" width="100" height="20" fill="#fff" stroke="#0284c7"/><text x="495" y="42">① A B C D (Full)</text>
            <text x="35" y="76" font-weight="bold">火(T3)</text><rect x="65" y="62" width="90" height="20" fill="#f1f5f9" stroke="#64748b"/><text x="110" y="76">A | B | C' | D</text>
            <rect x="280" y="62" width="50" height="20" fill="#ffe4e6" stroke="#dc2626"/><text x="305" y="76">② C'</text>
            <rect x="470" y="62" width="50" height="20" fill="#e0f2fe" stroke="#0284c7"/><text x="495" y="76">② C'</text>
            <text x="35" y="110" font-weight="bold">水(T4)</text><rect x="65" y="96" width="90" height="20" fill="#f1f5f9" stroke="#64748b"/><text x="110" y="110">A | B | C' | D'</text>
            <rect x="265" y="96" width="80" height="20" fill="#ffe4e6" stroke="#dc2626"/><text x="305" y="110">③ C' | D'</text>
            <rect x="470" y="96" width="50" height="20" fill="#e0f2fe" stroke="#0284c7"/><text x="495" y="110">③ D'</text>
            <text x="35" y="150" font-weight="bold" fill="#dc2626">復旧</text><rect x="65" y="136" width="90" height="22" fill="#dcfce7" stroke="#059669"/><text x="110" y="151" font-weight="bold">A | B | C' | D'</text>
            <text x="305" y="150" font-size="10" fill="#be123c" font-weight="bold">Restore: ① Full + ③ cuối cùng</text>
            <text x="495" y="150" font-size="10" fill="#0369a1" font-weight="bold">Restore: ① Full → ② → ③ lần lượt</text>
          </g>
        </svg></div>`,
      };

      // ==================== INTERACTIVE LABS ====================
      const Labs = {
        addrLab: `<div class="lab-card" id="lab-addr">
          <div class="lab-head"><span>🔬 Mô phỏng tương tác: 6 Chế độ định địa chỉ CPU (p.96–98)</span><span class="lab-badge">Tương tác trực quan</span></div>
          <div class="lab-controls">
            ${[
              ["imm", "① 即値 (Tức thì)"],
              ["dir", "② 直接 (Trực tiếp)"],
              ["ind", "③ 間接 (Gián tiếp)"],
              ["idx", "④ インデックス (Chỉ số)"],
              ["bas", "⑤ ベース (Cơ sở)"],
              ["rel", "⑥ 相対 (Tương đối)"],
            ]
              .map(
                ([k, l], i) =>
                  `<button class="lab-btn ${i === 0 ? "active" : ""}" onclick="runAddr('${k}',this)">${l}</button>`,
              )
              .join("")}
          </div>
          <div class="lab-out" id="addrOut"></div>
        </div>`,

        perfLab: `<div class="lab-card" id="lab-perf">
          <div class="lab-head"><span>🧮 Máy tính hiệu năng CPU, Bộ nhớ Cache & VRAM (p.100, 108, 119)</span><span class="lab-badge">Tính trực tiếp</span></div>
          <div class="lab-controls">
            <label>Clock (GHz): <input type="number" step="0.1" id="cGHz" value="2" class="lab-input" oninput="calcPerf()"></label>
            <label>CPI: <input type="number" step="0.5" id="cCPI" value="8" class="lab-input" oninput="calcPerf()"></label>
            <label>| Hit率 (%): <input type="number" id="cHit" value="70" class="lab-input" oninput="calcPerf()"></label>
            <label>Cache (ns): <input type="number" id="cCat" value="20" class="lab-input" oninput="calcPerf()"></label>
            <label>Main (ns): <input type="number" id="cMat" value="50" class="lab-input" oninput="calcPerf()"></label>
          </div>
          <div class="lab-controls">
            <label>VRAM (Rộng × Cao px): <input type="number" id="vW" value="1600" class="lab-input" oninput="calcPerf()"> × <input type="number" id="vH" value="1200" class="lab-input" oninput="calcPerf()"></label>
            <label>Màu: <select id="vBit" class="lab-input" style="width:155px" onchange="calcPerf()"><option value="4">16色 (4 bit)</option><option value="8">256色 (8 bit)</option><option value="16">65,536色 (16 bit)</option><option value="24" selected>約1,677万色 (24 bit)</option></select></label>
          </div>
          <div class="lab-out" id="perfOut"></div>
        </div>`,

        availLab: `<div class="lab-card" id="lab-avail">
          <div class="lab-head"><span>⚡ Máy tính Độ sẵn sàng Hệ thống (稼働率 MTBF/MTTR & Nối tiếp/Song song p.132–133)</span><span class="lab-badge">Tính trực tiếp</span></div>
          <div class="lab-controls">
            <label>MTBF (giờ): <input type="number" id="aMtbf" value="190" class="lab-input" oninput="calcAvail()"></label>
            <label>MTTR (giờ): <input type="number" id="aMttr" value="4" class="lab-input" oninput="calcAvail()"></label>
            <label>| A₁: <input type="number" step="0.01" min="0" max="1" id="a1" value="0.9" class="lab-input" oninput="calcAvail()"></label>
            <label>A₂: <input type="number" step="0.01" min="0" max="1" id="a2" value="0.8" class="lab-input" oninput="calcAvail()"></label>
          </div>
          <div class="lab-out" id="availOut"></div>
        </div>`,

        pageLab: `<div class="lab-card" id="lab-page">
          <div class="lab-head"><span>🔄 Mô phỏng Thay thế trang (FIFO vs LRU p.143–144)</span><span class="lab-badge">Bước từng bước</span></div>
          <div class="lab-controls">
            <label>Chuỗi trang: <input type="text" id="pSeq" value="A,B,C,A,D" class="lab-input" style="width:150px"></label>
            <label>Số khung: <input type="number" id="pCap" value="3" min="2" max="5" class="lab-input" style="width:65px"></label>
            <button class="lab-btn active" onclick="simPaging()">Chạy mô phỏng FIFO & LRU</button>
          </div>
          <div class="lab-out" id="pageOut"></div>
        </div>`,
      };

      // ==================== COMPLETE TEXTBOOK CONTENT (p.93 - p.158) ====================
      const Sections = [
        // -------------------- SECTION 2-1 --------------------
        {
          id: "s2-1",
          num: "2-1",
          tj: "コンピュータ構成要素",
          tv: "Các thành phần cấu tạo máy tính",
          spreads: [
            // Spread 1: p.93 - p.94
            {
              main:
                P(93) +
                Sub(
                  "2-1-1 プロセッサ",
                  "2-1-1 Bộ xử lý (Processor)",
                  "s2-1-1",
                ) +
                bi(
                  "「プロセッサ」とは、コンピュータの頭脳ともいえる重要な装置で、コンピュータの中枢をなす部分です。「中央演算処理装置」、「CPU」ともいいます。<br>コンピュータは、CPUを中心に様々な機能を持つ装置で構成されています。",
                  '"Bộ xử lý (Processor)" là thiết bị quan trọng có thể ví như bộ não của máy tính, đóng vai trò trung tâm của máy tính. Nó còn được gọi là "Đơn vị xử lý trung tâm" hoặc "CPU". Máy tính được cấu thành từ nhiều thiết bị có các chức năng khác nhau xoay quanh CPU.',
                ) +
                Num("❶", "コンピュータの種類", "Các loại máy tính") +
                bi(
                  "コンピュータは、もともと科学技術計算を目的として開発されました。<br>その後、技術の進歩によりあらゆる分野に普及し、現在では企業や研究機関だけでなく、家庭や学校などでも様々な目的で利用されています。<br>コンピュータは、性能や目的、形状、大きさによって様々な種類に分類されます。",
                  "Máy tính ban đầu được phát triển nhằm mục đích tính toán khoa học kỹ thuật. Sau đó, nhờ tiến bộ công nghệ, nó phổ biến ra mọi lĩnh vực và hiện nay được dùng với nhiều mục đích khác nhau không chỉ ở doanh nghiệp hay viện nghiên cứu mà cả ở gia đình và trường học. Máy tính được phân loại theo hiệu năng, mục đích, hình dạng và kích thước.",
                ) +
                Tbl(
                  [
                    ["種類", "Loại"],
                    ["説明", "Giải thích"],
                    ["用途", "Ứng dụng"],
                  ],
                  [
                    [
                      ["スーパーコンピュータ", "Siêu máy tính (Supercomputer)"],
                      [
                        "科学技術計算などの高速処理を目的とした、最も高速、高性能なコンピュータ。略して「スパコン」ともいう。",
                        'Máy tính nhanh nhất, hiệu năng cao nhất nhằm mục đích xử lý tốc độ cao như tính toán khoa học kỹ thuật. Gọi tắt là "Supakon".',
                      ],
                      [
                        "気象予測、航空管制、宇宙開発など",
                        "Dự báo thời tiết, kiểm soát không lưu, phát triển vũ trụ, v.v.",
                      ],
                    ],
                    [
                      ["汎用コンピュータ", "Máy tính đa năng (Mainframe)"],
                      [
                        "事務処理、科学技術計算の両方に使用できるように設計されたコンピュータ。「メインフレーム」ともいう。",
                        'Máy tính được thiết kế để sử dụng cho cả xử lý nghiệp vụ văn phòng lẫn tính toán khoa học kỹ thuật. Còn gọi là "Mainframe".',
                      ],
                      [
                        "列車の座席予約、銀行の預貯金オンラインシステムなど",
                        "Đặt chỗ tàu hỏa, hệ thống giao dịch trực tuyến tiền gửi ngân hàng, v.v.",
                      ],
                    ],
                    [
                      ["ワークステーション", "Máy trạm (Workstation)"],
                      [
                        "専門的な業務に用いられる高性能なコンピュータ。CAD(キャド)/CAM(カム)や科学技術計算などに利用される「エンジニアリングワークステーション(EWS)」と、事務処理、情報管理などに利用される「オフィスワークステーション」に分類される。主に、LAN(ラン)に接続し「サーバ」として使用される。",
                        'Máy tính hiệu năng cao dùng cho nghiệp vụ chuyên môn. Phân thành "Engineering Workstation (EWS)" dùng cho CAD/CAM, tính toán khoa học kỹ thuật và "Office Workstation" dùng cho nghiệp vụ văn phòng, quản lý thông tin. Chủ yếu kết nối LAN để dùng làm "Server".',
                      ],
                      [
                        "ソフトウェア開発、CAD/CAM、サーバなど",
                        "Phát triển phần mềm, CAD/CAM, máy chủ (Server), v.v.",
                      ],
                    ],
                    [
                      ["パーソナルコンピュータ(PC)", "Máy tính cá nhân (PC)"],
                      [
                        "個人用に、様々な用途で使用されるコンピュータ。「PC」、「パソコン」ともいう。PCは、「Personal Computer」の略。机の上などに設置して使用する「デスクトップPC」と、液晶ディスプレイ・キーボード・本体が一体とされパレットのように折り曲げて持ち運びが容易にできる「ノートPC」がある。",
                        'Máy tính dùng cho cá nhân với nhiều mục đích. Gọi là "PC" hoặc "Pasokon" (viết tắt của Personal Computer). Có "Desktop PC" đặt trên bàn và "Notebook PC (Laptop)" tích hợp màn hình LCD, bàn phím, thân máy có thể gập lại dễ mang theo.',
                      ],
                      [
                        "インターネット、文書作成、表計算など",
                        "Internet, soạn thảo văn bản, bảng tính, v.v.",
                      ],
                    ],
                    [
                      ["携帯端末", "Thiết bị di động"],
                      [
                        "持ち運びを前提とした小型のコンピュータ。指で触れて操作できるタッチパネル式の携帯端末のことを「タブレット端末」という。タブレット端末の一種で、PCのような高機能を持つ携帯電話のことを「スマートフォン」といい、略して「スマホ」ともいう。また、身に着けて利用することができる携帯端末のことを「ウェアラブル端末」という。",
                        'Máy tính nhỏ gọn thiết kế để mang theo. Thiết bị thao tác chạm ngón tay gọi là "Máy tính bảng (Tablet)". Loại tablet có chức năng điện thoại và tính năng cao như PC gọi là "Smartphone" (gọi tắt "Sumaho"). Thiết bị có thể đeo trên người gọi là "Thiết bị đeo (Wearable)".',
                      ],
                      [
                        "インターネット、個人情報管理など",
                        "Internet, quản lý thông tin cá nhân, v.v.",
                      ],
                    ],
                  ],
                ) +
                P(94) +
                Num("❷", "コンピュータの構成", "Cấu trúc của máy tính") +
                bi(
                  "コンピュータは、「演算」、「制御」、「記憶」、「入力」、「出力」の5つの機能を持つ装置から構成されます。",
                  'Máy tính được cấu tạo từ các thiết bị có 5 chức năng: "Tính toán (演算)", "Điều khiển (制御)", "Lưu trữ/Bộ nhớ (記憶)", "Nhập (入力)", "Xuất (出力)".',
                ) +
                Tbl(
                  [
                    ["名称", "Tên gọi"],
                    ["説明", "Giải thích"],
                  ],
                  [
                    [
                      ["演算装置", "Thiết bị tính toán (ALU)"],
                      [
                        "プログラム内の命令に従って計算する。",
                        "Thực hiện tính toán theo các lệnh trong chương trình.",
                      ],
                    ],
                    [
                      ["制御装置", "Thiết bị điều khiển (CU)"],
                      [
                        "プログラムを解釈し、ほかの装置に命令を出す。",
                        "Diễn giải chương trình và phát lệnh cho các thiết bị khác.",
                      ],
                    ],
                    [
                      ["記憶装置", "Thiết bị lưu trữ"],
                      [
                        "プログラムやデータを記憶する。「主記憶装置(メインメモリ)」と「補助記憶装置」に分かれる。",
                        'Lưu trữ chương trình và dữ liệu. Chia thành "Bộ nhớ chính (Main Memory)" và "Bộ nhớ phụ".',
                      ],
                    ],
                    [
                      ["入力装置", "Thiết bị nhập"],
                      [
                        "主記憶装置にデータを入力する。",
                        "Nhập dữ liệu vào bộ nhớ chính.",
                      ],
                    ],
                    [
                      ["出力装置", "Thiết bị xuất"],
                      [
                        "主記憶装置のデータを出力(表示・印刷など)する。",
                        "Xuất (hiển thị, in ấn...) dữ liệu từ bộ nhớ chính.",
                      ],
                    ],
                  ],
                ) +
                bi(
                  "また、それぞれの装置間でのデータや制御の流れは、次のとおりです。",
                  "Ngoài ra, luồng dữ liệu và luồng điều khiển giữa các thiết bị diễn ra như sau:",
                ) +
                Diagrams.cpuFlow +
                Num("❸", "CPUの構成", "Cấu tạo của CPU") +
                bi(
                  "コンピュータでは、主記憶装置にあるプログラムやデータをひとつずつCPUに読み込み、プログラムの命令を処理したうえで各装置に伝えます。<br>CPUは、「演算装置」や「制御装置」、「レジスタ」から構成されています。",
                  'Trong máy tính, chương trình và dữ liệu ở bộ nhớ chính được đọc từng bước vào CPU, xử lý lệnh của chương trình rồi truyền tới các thiết bị. CPU gồm "Thiết bị tính toán", "Thiết bị điều khiển" và "Thanh ghi (Register)".',
                ) +
                SubP("(1) 演算装置", "(1) Thiết bị tính toán") +
                bi(
                  "「演算装置」は、プログラムの命令に従い、主記憶装置のデータに対して演算を行います。加算や減算などの四則演算や、AND演算やOR演算などの論理演算を行う「算術論理演算装置」などから構成されます。",
                  '"Thiết bị tính toán" thực hiện phép toán trên dữ liệu của bộ nhớ chính theo lệnh chương trình. Nó gồm "Đơn vị số học và logic (ALU)" thực hiện phép tính số học (cộng, trừ...) và phép logic (AND, OR...).',
                ) +
                SubP("(2) 制御装置", "(2) Thiết bị điều khiển") +
                bi(
                  "「制御装置」は、デコーダによってプログラムを解釈してほかの装置に命令を出します。",
                  '"Thiết bị điều khiển" dùng bộ giải mã (Decoder) để diễn giải chương trình và phát lệnh cho các thiết bị khác.',
                ) +
                SubP("(3) レジスタ", "(3) Thanh ghi (Register)") +
                bi(
                  "「レジスタ」とは、処理中の命令などを一時的に記憶する領域のことです。記憶する内容によって様々なレジスタがあります。",
                  '"Thanh ghi (Register)" là vùng nhớ tạm thời các lệnh đang xử lý... Có nhiều loại thanh ghi tùy theo nội dung lưu trữ.',
                ),
              refs:
                Ref(
                  "CPU",
                  "CPU",
                  "「Central Processing Unit」の略。",
                  'Viết tắt của "Central Processing Unit" (Đơn vị xử lý trung tâm).',
                ) +
                Ref(
                  "GPU",
                  "GPU",
                  "画像を専門に処理するための演算装置のこと。CPUでも画像処理はできるが、より高度な画像処理を行う場合は、GPUを使うことで、画像の表示をスムーズにして高速に処理することができる。<br>例えば、3次元(3D)グラフィックスでは、高度な画像処理が必要となるため、GPUを使うとよい。「Graphics Processing Unit」の略。",
                  'Thiết bị tính toán chuyên xử lý hình ảnh. CPU cũng xử lý ảnh được, nhưng khi cần xử lý ảnh cấp cao (như đồ họa 3D), dùng GPU giúp hiển thị mượt mà và tốc độ cao. Viết tắt của "Graphics Processing Unit".',
                ) +
                Ref(
                  "MPU",
                  "MPU",
                  "小型のプロセッサのこと。現在ではCPUと同義で使われている。従来、小型のCPUをMPUと呼んで区別した。「Micro Processing Unit」の略。",
                  'Bộ xử lý cỡ nhỏ. Hiện nay dùng đồng nghĩa với CPU; trước đây dùng để phân biệt CPU cỡ nhỏ. Viết tắt của "Micro Processing Unit".',
                ) +
                Ref(
                  "マイクロコンピュータ",
                  "Máy vi tính nhúng (Microcomputer)",
                  "制御を目的に使用される機器組込み用の超小型コンピュータシステムのこと。略して「マイコン」ともいう。制御用コンピュータとして、洗濯機や冷蔵庫、炊飯器などの家電製品をはじめ、自動車や飛行機、船などの輸送機器、工作機械や産業用ロボットなどの産業機器、商店や飲食店などで使われているPOSシステムなど、身の回りにある様々な機械に組み込まれている。",
                  'Hệ thống máy tính siêu nhỏ gắn trong thiết bị nhằm mục đích điều khiển (gọi tắt "Maikon"). Được nhúng trong máy giặt, tủ lạnh, nồi cơm điện, ô tô, máy bay, tàu thủy, robot công nghiệp, hệ thống POS tại cửa hàng...',
                ) +
                Ref(
                  "リチウムイオン電池",
                  "Pin Lithium-ion",
                  "携帯端末やノートPCで使われている充電式の電池(2次電池)のこと。小さくて大容量、繰り返し充電が可能、自然放電が少ないなどの特徴がある。",
                  "Pin sạc (pin thứ cấp) dùng trong thiết bị di động và laptop. Đặc điểm: nhỏ gọn nhưng dung lượng lớn, sạc lặp lại nhiều lần, ít tự xả.",
                ) +
                Ref(
                  "PC/AT互換機",
                  "Máy tương thích PC/AT",
                  "IBM社が1984年に発売したコンピュータ「PC/AT」と互換性のあるコンピュータのこと。PCの標準的な規格として浸透している。現在、市販されているPCは、Macを除き、ほとんどがPC/AT互換機である。",
                  'Máy tính tương thích với dòng "PC/AT" của IBM ra mắt năm 1984. Trở thành chuẩn phổ biến; hiện nay hầu hết PC thương mại (trừ Mac) đều là máy tương thích PC/AT.',
                ) +
                Ref(
                  "加算器",
                  "Bộ cộng (Adder)",
                  "→「1-1-8 (2) 半加算器と全加算器」",
                  "→ Xem mục 1-1-8 (2) Bộ bán cộng và Bộ cộng toàn phần.",
                ) +
                Ref(
                  "補数器",
                  "Bộ lấy bù (Complementer)",
                  "補数を利用して減算する演算器のこと。",
                  "Mạch tính toán dùng số bù để thực hiện phép trừ.",
                ) +
                Ref(
                  "算術論理演算装置",
                  "Đơn vị số học và logic (ALU)",
                  "通常、算術論理演算装置には加算器と補数器が組み込まれている。「ALU」ともいう。ALUは、「Arithmetic and Logic Unit」の略。",
                  'Thông thường ALU tích hợp sẵn bộ cộng và bộ lấy bù. Viết tắt của "Arithmetic and Logic Unit".',
                ) +
                Ref(
                  "デコーダ",
                  "Bộ giải mã (Decoder)",
                  "プログラムの命令を解読する装置のこと。「命令解読器」、「復号器」ともいう。",
                  'Thiết bị giải mã lệnh của chương trình. Còn gọi là "Bộ giải mã lệnh".',
                ),
            },

            // Spread 2: p.95 - p.98
            {
              main:
                P(95) +
                bi(
                  "代表的なレジスタには、次のようなものがあります。",
                  "Các thanh ghi tiêu biểu gồm có:",
                ) +
                Tbl(
                  [
                    ["名称", "Tên gọi"],
                    ["説明", "Giải thích"],
                  ],
                  [
                    [
                      ["命令レジスタ", "Thanh ghi lệnh (IR)"],
                      [
                        "実行する命令を記憶する。",
                        "Lưu giữ lệnh sắp/đang thực hiện.",
                      ],
                    ],
                    [
                      ["命令アドレスレジスタ", "Thanh ghi địa chỉ lệnh (PC)"],
                      [
                        "次に実行する命令に関する情報(主記憶装置上の命令の格納場所)を記憶する。「命令カウンター」や「プログラムカウンター」、「逐次制御カウンター」ともいう。",
                        'Lưu thông tin về lệnh thực hiện tiếp theo (vị trí lưu lệnh trên bộ nhớ chính). Còn gọi là "Instruction Counter", "Program Counter (PC)", hay "Bộ đếm điều khiển tuần tự".',
                      ],
                    ],
                    [
                      ["インデックスレジスタ", "Thanh ghi chỉ số (Index)"],
                      [
                        "主記憶装置上のデータの格納場所を導き出すときに、指標となる値を記憶する。「指標レジスタ」ともいう。",
                        "Lưu giá trị làm chỉ số khi suy ra vị trí lưu dữ liệu trên bộ nhớ chính.",
                      ],
                    ],
                    [
                      ["ベースレジスタ", "Thanh ghi cơ sở (Base)"],
                      [
                        "プログラムの先頭アドレスを記憶する。",
                        "Lưu địa chỉ đầu tiên của chương trình.",
                      ],
                    ],
                    [
                      ["アキュムレーター", "Thanh ghi tích lũy (Accumulator)"],
                      [
                        "演算対象や演算結果を記憶する。",
                        "Lưu toán hạng hoặc kết quả phép toán.",
                      ],
                    ],
                    [
                      ["汎用レジスタ", "Thanh ghi đa năng (GPR)"],
                      [
                        "様々な目的に利用されるが、通常は演算対象や演算結果を記憶する。",
                        "Dùng cho nhiều mục đích, thông thường lưu đối tượng tính toán hoặc kết quả.",
                      ],
                    ],
                    [
                      ["スタックポインタ", "Con trỏ ngăn xếp (SP)"],
                      [
                        "主記憶装置上のスタックの領域のうち、最も直近に参照されたスタックの一番上の格納場所のアドレスを記憶する。",
                        "Lưu địa chỉ của vị trí trên cùng vừa được tham chiếu gần nhất trong vùng Stack trên bộ nhớ chính.",
                      ],
                    ],
                  ],
                ) +
                Num("❹", "CPUの動作の仕組み", "Cơ chế hoạt động của CPU") +
                bi(
                  "命令を処理するときの手順や、命令の構成など、CPUで命令を処理するときの動作の仕組みは、次のとおりです。",
                  "Quy trình xử lý lệnh, cấu trúc lệnh... và cơ chế hoạt động khi CPU xử lý lệnh như sau:",
                ) +
                SubP("(1) 命令の動作手順", "(1) Trình tự thực hiện lệnh") +
                bi(
                  "プログラム内の命令を処理するとき、CPU内では次のような動作が行われます。",
                  "Khi xử lý lệnh trong chương trình, bên trong CPU diễn ra các bước sau:",
                ) +
                Tbl(
                  [
                    ["手順", "Bước"],
                    ["動作内容", "Nội dung hoạt động"],
                  ],
                  [
                    [
                      ["1 命令の取出し", "1. Lấy lệnh (Fetch)"],
                      [
                        "命令アドレスレジスタから次に実行する命令のアドレスを読み取り、主記憶装置からアドレスに合った命令を取り出す。取り出した命令は命令レジスタに記憶される。",
                        "Đọc địa chỉ lệnh tiếp theo từ Thanh ghi địa chỉ lệnh, lấy lệnh tại địa chỉ đó từ bộ nhớ chính. Lệnh lấy ra được lưu vào Thanh ghi lệnh.",
                      ],
                    ],
                    [
                      ["2 命令部の解読", "2. Giải mã phần lệnh (Decode)"],
                      [
                        "命令レジスタに記憶された命令を、デコーダが解読する。",
                        "Bộ giải mã (Decoder) giải mã lệnh đang lưu trong Thanh ghi lệnh.",
                      ],
                    ],
                    [
                      ["3 アドレスの計算", "3. Tính toán địa chỉ"],
                      [
                        "データが格納されている主記憶装置のアドレスを計算する。",
                        "Tính toán địa chỉ trên bộ nhớ chính nơi dữ liệu đang được lưu.",
                      ],
                    ],
                    [
                      ["4 データの取出し", "4. Lấy dữ liệu (Operand Fetch)"],
                      [
                        "データにアクセスし、データをアキュムレーターや汎用レジスタに読み出す。",
                        "Truy cập dữ liệu và đọc dữ liệu vào Accumulator hoặc thanh ghi đa năng.",
                      ],
                    ],
                    [
                      ["5 命令の実行", "5. Thực thi lệnh (Execute)"],
                      [
                        "算術論理演算装置で処理を実行し、結果をアキュムレーターや汎用レジスタに戻す。",
                        "Thực hiện xử lý tại ALU và đưa kết quả trở lại Accumulator hoặc thanh ghi đa năng.",
                      ],
                    ],
                  ],
                ) +
                P(96) +
                SubP("(2) 命令の構成", "(2) Cấu trúc của lệnh") +
                bi(
                  "命令は、CPUで理解し実行できる言語(機械語)である必要があります。デコーダでは、機械語の命令を読み取り、解析することで処理を行っています。<br>命令の形式はCPUの種類により異なりますが、一般的には次のような構成になっています。",
                  "Lệnh phải ở ngôn ngữ mà CPU hiểu và thực thi được (ngôn ngữ máy). Decoder đọc và phân tích lệnh ngôn ngữ máy để xử lý. Định dạng lệnh khác nhau tùy loại CPU, nhưng thông thường có cấu trúc như sau:",
                ) +
                Diagrams.instFormat +
                SubP(
                  "(3) アドレス指定方式",
                  "(3) Phương thức định địa chỉ (Addressing Mode)",
                ) +
                bi(
                  "「アドレス指定方式」とは、命令のアドレス部をもとに、データが格納されている「実効アドレス」を指定する方式のことです。「アドレス修飾」、「アドレッシング」ともいいます。<br>アドレス指定方式には、次のようなものがあります。",
                  '"Phương thức định địa chỉ" là cách chỉ định "địa chỉ hiệu dụng (Effective Address)" nơi lưu dữ liệu dựa trên phần địa chỉ của lệnh. Còn gọi là "Address Modification" hoặc "Addressing". Gồm các phương thức sau:',
                ) +
                bi(
                  "<b>●即値アドレス指定方式</b><br>「即値アドレス指定方式」とは、命令内のアドレス部の値を処理対象のデータとして使用する方式のことです。<br><small>例：アドレス部 [5] → ①アドレス部で指定された値「5」をデータとして利用する。</small>",
                  '<b>● Định địa chỉ tức thì (Immediate Addressing)</b>: Sử dụng trực tiếp giá trị ở phần địa chỉ trong lệnh làm dữ liệu cần xử lý (VD: Phần địa chỉ chứa [5] → dùng ngay giá trị "5" làm dữ liệu).',
                ) +
                P(97) +
                bi(
                  "<b>●直接アドレス指定方式</b><br>「直接アドレス指定方式」とは、命令内のアドレス部の値を実効アドレスとする方式のことです。<br><small>例：アドレス部 [2000] → ①アドレス「2000」にアクセス → ②アドレス「2000」にあるデータ「5」を使用する。</small>",
                  '<b>● Định địa chỉ trực tiếp (Direct Addressing)</b>: Lấy giá trị phần địa chỉ trong lệnh làm địa chỉ hiệu dụng (VD: Phần địa chỉ [2000] → truy cập ô nhớ 2000 → lấy dữ liệu "5").',
                ) +
                bi(
                  "<b>●間接アドレス指定方式</b><br>「間接アドレス指定方式」とは、命令内のアドレス部が参照する主記憶装置の値を実効アドレスとする方式のことです。<br><small>例：アドレス部 [2000] → ①アドレス「2000」にアクセス(中身はアドレス「2003」) → ②アドレス「2003」にアクセス → ③データ「5」を使用する。</small>",
                  '<b>● Định địa chỉ gián tiếp (Indirect Addressing)</b>: Lấy giá trị tại ô nhớ mà phần địa chỉ trỏ tới làm địa chỉ hiệu dụng (VD: [2000] chứa [2003] → truy cập ô nhớ 2003 → lấy dữ liệu "5").',
                ) +
                bi(
                  "<b>●インデックスアドレス指定方式</b><br>「インデックスアドレス指定方式」とは、命令内のアドレス部の値とインデックスレジスタの値を加算して実効アドレスとする方式のことです。<br><small>例：アドレス部 [1980] + インデックスレジスタ [20] = アドレス「2000」 → データ「5」を使用する。</small>",
                  '<b>● Định địa chỉ chỉ số (Index Addressing)</b>: Cộng giá trị phần địa chỉ (1980) với thanh ghi chỉ số (20) để ra địa chỉ hiệu dụng (2000) → lấy dữ liệu "5".',
                ) +
                P(98) +
                bi(
                  "<b>●ベースアドレス指定方式</b><br>「ベースアドレス指定方式」とは、命令内のアドレス部の値とベースレジスタの値を加算して実効アドレスとする方式のことです。<br><small>例：アドレス部 [1980] + ベースレジスタ [20] = アドレス「2000」 → データ「5」を使用する。</small>",
                  '<b>● Định địa chỉ cơ sở (Base Addressing)</b>: Cộng giá trị phần địa chỉ (1980) với thanh ghi cơ sở (20) để ra địa chỉ hiệu dụng (2000) → lấy dữ liệu "5".',
                ) +
                bi(
                  "<b>●相対アドレス指定方式</b><br>「相対アドレス指定方式」とは、命令内のアドレス部の値と命令アドレスレジスタの値を加算して実効アドレスとする方式のことです。<br><small>例：アドレス部 [1980] + 命令アドレスレジスタ [20] = アドレス「2000」 → データ「5」を使用する。</small>",
                  '<b>● Định địa chỉ tương đối (Relative Addressing)</b>: Cộng giá trị phần địa chỉ (1980) với thanh ghi địa chỉ lệnh/PC (20) để ra địa chỉ hiệu dụng (2000) → lấy dữ liệu "5".',
                ) +
                Labs.addrLab +
                SubP("(4) 割込み", "(4) Ngắt (Interrupt)") +
                bi(
                  "CPUでは、基本的に主記憶装置上の命令を順番に実行します。<br>しかし、命令を実行中に、プログラムやハードウェアのエラーなど突然の問題が発生した場合、それぞれの問題に対応したプログラムが呼び出されます。これを「割込み」といいます。<br>割込みが起こると、CPUは実行中の命令を中断し、問題解決に必要な命令を実行します。その後、問題が解決されると、CPUは割込み前に行っていた命令に戻ります。",
                  'Về cơ bản CPU thực thi tuần tự các lệnh trên bộ nhớ chính. Tuy nhiên, nếu trong lúc thực thi xảy ra sự cố đột xuất như lỗi chương trình hoặc lỗi phần cứng, chương trình xử lý tương ứng sẽ được gọi ra. Cơ chế này gọi là "Ngắt (Interrupt)". Khi xảy ra ngắt, CPU tạm dừng lệnh đang chạy để thực thi lệnh xử lý sự cố; sau khi giải quyết xong sẽ quay lại lệnh trước khi bị ngắt.',
                ),
              refs:
                Ref(
                  "アドレス",
                  "Địa chỉ (Address)",
                  "主記憶装置に記憶された命令やデータの場所を表すもの。",
                  "Giá trị biểu thị vị trí của lệnh hoặc dữ liệu được lưu trong bộ nhớ chính.",
                ) +
                Ref(
                  "プログラム格納方式",
                  "Phương thức lưu trữ chương trình (Stored-program)",
                  "プログラムやデータをいったん主記憶装置の中に読み込み、CPUが順次取り出しながら実行する方式のこと。「プログラム記憶方式」ともいう。",
                  "Phương thức nạp sẵn chương trình và dữ liệu vào bộ nhớ chính, rồi CPU lần lượt lấy ra để thực thi (kiến trúc Von Neumann).",
                ) +
                Ref(
                  "固定長方式と可変長方式",
                  "Định dạng cố định và Độ dài thay đổi",
                  "命令には、すべての命令が同じ長さの「固定長方式」と、命令によって長さが変わる「可変長方式」がある。可変長方式の場合、命令によってオペランドの長さが異なる。<br><b>0アドレス方式</b>：[命令部]<br><b>1アドレス方式</b>：[命令部][オペランド]<br><b>2アドレス方式</b>：[命令部][第1オペランド][第2オペランド]<br><b>3アドレス方式</b>：[命令部][第1][第2][第3オペランド]",
                  'Có "độ dài cố định" (mọi lệnh dài bằng nhau) và "độ dài thay đổi" (số lượng/độ dài toán hạng khác nhau: 0, 1, 2, 3 địa chỉ).',
                ) +
                Ref(
                  "命令の種類",
                  "Các loại lệnh CPU",
                  "<b>算術演算命令</b>：整数データに対して四則演算を行う。<br><b>論理演算命令</b>：論理演算を行うもので、論理積、論理和、排他的論理和、否定がある。<br><b>転送命令</b>：レジスタ間や主記憶装置間、レジスタと主記憶装置間でデータの転送を行う。<br><b>比較命令</b>：比較対象の比較を行う。<br><b>分岐命令</b>：次に実行される命令をジャンプし、ほかの命令に移動する。条件に合っているかどうかを判断した結果によって次に実行する命令を決める「条件分岐命令」と、無条件で分岐する「無条件分岐命令」がある。<br><b>シフト命令</b>：データを構成するビットの列を左右に移動する。<br><b>入出力命令</b>：入出力装置と主記憶装置間でデータの転送を行う。",
                  "<b>Số học</b>: 4 phép tính số nguyên. <b>Logic</b>: AND, OR, XOR, NOT. <b>Truyền dữ liệu</b>: Giữa thanh ghi và bộ nhớ chính. <b>So sánh</b>: So sánh đối tượng. <b>Rẽ nhánh</b>: Nhảy tới lệnh khác (Rẽ nhánh có điều kiện / Không điều kiện). <b>Dịch bit (Shift)</b>: Dịch chuỗi bit trái/phải. <b>Nhập/Xuất</b>: Truyền dữ liệu giữa thiết bị I/O và bộ nhớ chính.",
                ),
            },

            // Spread 3: p.99 - p.101
            {
              main:
                P(99) +
                bi(
                  "割込みは発生する条件によって「内部割込み」と「外部割込み」に分けられます。",
                  'Ngắt được chia theo điều kiện phát sinh thành "Ngắt trong (Internal)" và "Ngắt ngoài (External)".',
                ) +
                Tbl(
                  [
                    ["名称", "Loại ngắt"],
                    ["説明", "Giải thích"],
                  ],
                  [
                    [
                      ["内部割込み", "Ngắt trong"],
                      [
                        "プログラムの処理やエラーなど実行中のプログラム(CPU内部)が原因で行われる割込み。<br>●SVC割込み：入出力処理を実行したり、保護されたメモリ領域にアクセスしたりした場合に発生する。「スーパーバイザーコール」ともいう。",
                        "Ngắt xảy ra do chương trình đang chạy (bên trong CPU) như lỗi chia 0, tràn số. ● Ngắt SVC (Supervisor Call): Khi gọi I/O hoặc truy cập vùng nhớ được bảo vệ.",
                      ],
                    ],
                    [
                      ["外部割込み", "Ngắt ngoài"],
                      [
                        "CPU外部の周辺機器が原因で行われる割込み。<br>●タイマ割込み：CPUの割当て時間が一定時間を経過した場合に発生する。<br>●入出力割込み：入出力処理が終了したり、入出力装置に障害が発生したりした場合に発生する。",
                        "Ngắt do thiết bị ngoại vi ngoài CPU gây ra. ● Ngắt Timer: Hết thời gian CPU phân bổ. ● Ngắt I/O: Hoàn tất nhập/xuất hoặc thiết bị I/O gặp lỗi.",
                      ],
                    ],
                  ],
                ) +
                Num("❺", "CPUの性能", "Hiệu năng của CPU") +
                bi(
                  "CPUの性能を評価する指標には次のようなものがあります。",
                  "Các chỉ số đánh giá hiệu năng CPU gồm có:",
                ) +
                SubP(
                  "(1) クロック周波数",
                  "(1) Tần số xung nhịp (Clock Frequency)",
                ) +
                bi(
                  "システムの処理速度はCPUの性能によって大きく左右され、一度に処理するデータ量によって、「32ビットCPU」、「64ビットCPU」などに分類されます。32ビットCPUは32ビットを、64ビットCPUは64ビットを一度に処理できます。ビット数が大きいほど処理能力が高く、性能がよいCPUといえます。<br>また、CPU内部と外部の装置間で、動作のタイミングを合わせるための周期的な信号を「クロック」といい、「クロック周波数」は1秒間当たりの信号数を表します。",
                  'Tốc độ xử lý hệ thống phụ thuộc lớn vào CPU. Theo lượng dữ liệu xử lý một lần, CPU chia thành 32-bit, 64-bit... Số bit càng lớn năng lực xử lý càng cao. Ngoài ra, tín hiệu chu kỳ dùng để đồng bộ thời gian hoạt động trong CPU và với thiết bị ngoài gọi là "Clock (Xung nhịp)", và "Tần số xung nhịp" biểu thị số xung trong 1 giây.',
                ) +
                Diagrams.clockWave +
                bi(
                  "同じビット数のCPUでも、クロック周波数によって処理能力が異なります。クロック周波数が大きければ大きいほどデータをやり取りする処理回数が多いことになり、処理速度が速いといえます。<br>クロック周波数の単位は、「Hz(ヘルツ)」で表され、「Core i9 10910(3.6GHz)」のように、CPUの名称に続いて「GHz(ギガヘルツ)」で表されます。例えば、3.6GHzのCPUでは、1秒間に約36億回(3.6×10⁹)の動作をします。",
                  'Ngay cả CPU cùng số bit, năng lực xử lý vẫn khác nhau theo tần số xung nhịp. Tần số càng lớn, số lần xử lý càng nhiều nên tốc độ càng nhanh. Đơn vị là Hz (Hertz), ví dụ "Core i9 10910 (3.6GHz)" thực hiện khoảng 3,6 tỷ (3.6×10⁹) thao tác mỗi giây.',
                ) +
                bi(
                  "<b>1Hz —(×1000)→ 1kHz —(×1000)→ 1MHz —(×1000)→ 1GHz</b><br>※コンピュータが扱う情報が2進数のため、厳密的には2¹⁰倍(1024倍)で単位を変換しますが、一般的には細かい端数(24)を切り捨てて10³倍(1000倍)で単位を変換します。<br>※通常、10³(1000倍)を表す場合は「k」と小文字で書きますが、2¹⁰(1024倍)を表す場合は「K」と大文字で書いて区別します。",
                  '※ Vì máy tính dùng hệ nhị phân nên chính xác là nhân 2¹⁰ (1024), nhưng thông thường bỏ phần lẻ (24) để đổi theo 10³ (1000). Thông thường "k" chữ thường biểu thị 10³ (1000), còn "K" chữ hoa biểu thị 2¹⁰ (1024).',
                ) +
                P(100) +
                Formula(
                  "CPUの命令実行数を求める計算式",
                  "Công thức tính số lệnh thực thi của CPU",
                  "CPUのクロック周波数 ÷ 1命令を実行するのに必要なクロック数",
                  "Tần số xung nhịp CPU ÷ Số xung nhịp cần để thực thi 1 lệnh",
                ) +
                Ex(
                  "2GHzで動作するCPUを持つコンピュータがあり、このCPUは、機械語の1命令を平均0.5クロックで実行できる。このCPUは1秒間に何命令実行できるか。<br>2GHz÷0.5クロック ＝ 2×10⁹(クロック/秒)÷0.5(クロック/命令) ＝ 4.0×10⁹ ＝ 40億(命令/秒)<br>したがって、40億命令になる。",
                  "CPU 2GHz thực thi trung bình 1 lệnh mất 0.5 xung nhịp. 1 giây chạy được bao nhiêu lệnh? → 2×10⁹ ÷ 0.5 = 4.0×10⁹ = 4 tỷ lệnh/giây.",
                ) +
                Formula(
                  "CPUの1クロック当たりの処理時間を求める計算式",
                  "Công thức tính thời gian xử lý cho 1 xung nhịp CPU",
                  "1秒 ÷ CPUのクロック周波数",
                  "1 giây ÷ Tần số xung nhịp CPU",
                ) +
                Ex(
                  "2GHzで動作するCPUを持つコンピュータがある。このCPUで1クロック当たりどれだけの時間がかかるか。<br>1秒÷2GHz ＝ 1÷(2×10⁹) ＝ (1÷2)×(1÷10⁹) ＝ 0.5×10⁻⁹ ＝ 0.5ナノ秒<br>したがって、0.5ナノ秒になる。",
                  "CPU 2GHz mất bao lâu cho 1 xung nhịp? → 1 ÷ (2×10⁹) = 0.5×10⁻⁹ = 0.5 nano giây (ns).",
                ) +
                SubP("(2) CPI", "(2) CPI (Cycles Per Instruction)") +
                bi(
                  "「CPI」は、CPUの処理速度を表す単位で、1命令を実行するときに必要なクロック数を示します。1CPIのCPUは1命令を1クロック、2CPIのCPUは1命令を2クロックで実行できます。",
                  '"CPI" là đơn vị biểu thị tốc độ xử lý của CPU, cho biết số xung nhịp cần để thực thi 1 lệnh. CPU 1 CPI thực thi 1 lệnh trong 1 xung nhịp; 2 CPI cần 2 xung nhịp.',
                ) +
                Formula(
                  "CPUの1命令当たりの実行時間を求める計算式",
                  "Công thức tính thời gian thực thi cho 1 lệnh CPU",
                  "CPUの1クロック当たりの処理時間 × CPI(1命令を実行するのに必要なクロック数)",
                  "Thời gian 1 xung nhịp CPU × CPI",
                ) +
                Ex(
                  "2GHz、8CPIで動作するCPUを持つコンピュータがある。このCPUでの1命令当たりの実行時間は何秒か。<br>(1秒÷2GHz)×8CPI ＝ 1÷(2×10⁹)×8 ＝ 0.5×10⁻⁹×8 ＝ 4×10⁻⁹ ＝ 4ナノ秒<br>したがって、4ナノ秒になる。",
                  "CPU 2GHz, 8 CPI mất bao lâu để thực thi 1 lệnh? → (1 ÷ 2GHz) × 8 = 0.5ns × 8 = 4 nano giây.",
                ) +
                P(101) +
                SubP("(3) MIPS", "(3) MIPS") +
                bi(
                  "「MIPS(ミップス)」は、CPUの処理速度を表す単位で、1秒間に実行できる命令の数を示します。1MIPSのCPUは、1秒間に100万個の命令(10⁶命令/秒)を処理できます。",
                  '"MIPS" là đơn vị biểu thị số triệu lệnh thực thi được trong 1 giây. CPU 1 MIPS xử lý được 1 triệu (10⁶) lệnh/giây.',
                ) +
                Formula(
                  "CPUの命令実行数(MIPS)を求める計算式",
                  "Công thức tính MIPS",
                  "1秒 ÷ 1命令を実行するのに必要な時間 ÷ 10⁶(命令/秒)",
                  "1 giây ÷ Thời gian thực thi 1 lệnh ÷ 10⁶",
                ) +
                Ex(
                  "命令実行時間が0.1マイクロ秒のCPUを持つコンピュータがある。このCPUの性能は何MIPSか。<br>1秒÷0.1マイクロ秒 ＝ 1÷(0.1×10⁻⁶) ＝ 10×10⁶(命令/秒) ＝ 10MIPS<br>したがって、10MIPSになる。",
                  "CPU có thời gian thực thi 1 lệnh là 0.1 micro giây (μs). Hiệu năng là bao nhiêu MIPS? → 1 ÷ (0.1×10⁻⁶) = 10×10⁶ = 10 MIPS.",
                ) +
                SubP("(4) 命令ミックス", "(4) Hỗn hợp lệnh (Instruction Mix)") +
                bi(
                  "命令には様々な種類があり、命令によって必要となるクロック周波数が異なります。そのため、実際の作業内容に合ったCPUの処理能力を計測するときには、「命令ミックス」と呼ばれる標準的な命令の組合せを使います。",
                  'Có nhiều loại lệnh khác nhau đòi hỏi số xung nhịp khác nhau. Do đó để đo năng lực CPU sát với công việc thực tế, người ta dùng tổ hợp lệnh chuẩn gọi là "Instruction Mix".',
                ) +
                Formula(
                  "命令ミックスを使ってCPUの処理能力を求める計算式",
                  "Công thức tính thời gian trung bình theo Instruction Mix",
                  "命令1の実行速度(1命令当たりの実行時間)×出現比率 ＋ 命令2の実行速度(1命令当たりの実行時間)×出現比率…",
                  "Thời gian lệnh 1 × Tỷ lệ xuất hiện 1 + Thời gian lệnh 2 × Tỷ lệ xuất hiện 2 + ...",
                ) +
                Ex(
                  "実行速度が2ナノ秒で出現率が50%、実行速度が3ナノ秒で出現率が50%の命令を実行するCPUを持つコンピュータがある。このCPUの性能は何MIPSか。<br>2ナノ秒×0.5＋3ナノ秒×0.5 ＝ 1ナノ秒＋1.5ナノ秒 ＝ 2.5ナノ秒<br>CPUの命令実行数を求める計算式から 1÷(2.5×10⁻⁹) ＝ 0.4×10⁹<br>1MIPSは、1秒間に100万個の命令(10⁶命令/秒)を処理できるので ＝ 0.4×10³×10⁶ ＝ 400MIPS<br>したがって、400MIPSになる。",
                  "Lệnh 2ns chiếm 50%, lệnh 3ns chiếm 50%. Hiệu năng bao nhiêu MIPS? → Thời gian TB = 2×0.5 + 3×0.5 = 2.5ns → Số lệnh/giây = 1 ÷ (2.5×10⁻⁹) = 0.4×10⁹ = 400×10⁶ = 400 MIPS.",
                ) +
                Labs.perfLab,
              refs:
                Ref(
                  "SVC",
                  "SVC",
                  "「SuperVisor Call」の略。",
                  'Viết tắt của "SuperVisor Call".',
                ) +
                Ref(
                  "G(ギガ) / M(メガ) / k(キロ)",
                  "G (Giga) / M (Mega) / k (Kilo)",
                  "「G(ギガ)」は10⁹を表す。「M(メガ)」は10⁶を表す。「k(キロ)」は10³を表す。",
                  "G = 10⁹ (tỷ), M = 10⁶ (triệu), k = 10³ (nghìn).",
                ) +
                Ref(
                  "サイクルタイム",
                  "Chu kỳ (Cycle Time)",
                  "CPUが主記憶装置に命令を出したあと、次の命令を出すまでの時間のこと。",
                  "Thời gian từ lúc CPU gửi lệnh tới bộ nhớ chính đến lúc phát lệnh tiếp theo.",
                ) +
                Ref(
                  "CPUの性能",
                  "Hiệu năng CPU",
                  "CPUの性能は、バスの性能にも左右される。→「2-1-4 3 バスの性能」",
                  "Hiệu năng CPU còn phụ thuộc vào hiệu năng của Bus → mục 2-1-4 ❸.",
                ) +
                Ref(
                  "ナノ / マイクロ",
                  "Nano / Micro",
                  "「ナノ」は10⁻⁹を表す。「マイクロ」は10⁻⁶を表す。",
                  "Nano (n) = 10⁻⁹; Micro (μ) = 10⁻⁶.",
                ) +
                Ref(
                  "CPI",
                  "CPI",
                  "「Cycles Per Instruction」の略。",
                  'Viết tắt của "Cycles Per Instruction".',
                ) +
                Ref(
                  "MIPS",
                  "MIPS",
                  "「Million Instructions Per Second」の略。",
                  'Viết tắt của "Million Instructions Per Second".',
                ) +
                Ref(
                  "FLOPS(フロップス)",
                  "FLOPS",
                  "CPUの処理速度を表す単位で、1秒間に実行できる浮動小数点数演算の数を示す。1FLOPSのCPUは、1秒間に1回の浮動小数点数演算ができる。「Floating point number Operations Per Second」の略。",
                  "Đơn vị đo số phép tính dấu phẩy động (Floating-point) thực hiện được trong 1 giây.",
                ),
            },

            // Spread 4: p.102 - p.104
            {
              main:
                P(102) +
                Num("❻", "CPUのアーキテクチャ", "Kiến trúc CPU") +
                bi(
                  "CPUでは、処理速度を向上させるために様々な技術があります。代表的な技術のアーキテクチャに「RISC」と「CISC」があります。",
                  'CPU có nhiều công nghệ tăng tốc độ xử lý. Hai kiến trúc tiêu biểu là "RISC" và "CISC".',
                ) +
                SubP(
                  "(1) RISC",
                  "(1) RISC (Reduced Instruction Set Computer)",
                ) +
                bi(
                  "「RISC(リスク)」とは、使用頻度の高い命令を固定長方式で単純化することで、パイプライン方式の効率を高め、動作速度の向上や処理速度の短縮を図るものです。PCやワークステーションなどのCPUで採用されています。<br>RISCのCPUでは、ハードウェアの回路で制御信号を発生させる「ワイヤードロジック(結線論理)制御方式」が用いられています。",
                  '"RISC" đơn giản hóa các lệnh dùng thường xuyên theo độ dài cố định nhằm nâng cao hiệu suất Pipeline và tăng tốc độ hoạt động. Dùng phương thức "Điều khiển logic đấu dây (Wired Logic)" tạo tín hiệu trực tiếp bằng mạch phần cứng.',
                ) +
                SubP(
                  "(2) CISC",
                  "(2) CISC (Complex Instruction Set Computer)",
                ) +
                bi(
                  "「CISC(シスク)」とは、可変長方式の複雑な命令をCPUが理解できるようにすることで、全体的に高性能化を図るものです。スーパーコンピュータや汎用コンピュータなどのCPUで採用されています。<br>CISCのCPUでは、1命令中で行う処理が複雑なため、マイクロプログラムを組み合わせた「マイクロプログラム制御方式」が用いられています。機能の追加や変更がマイクロコード(単純な命令)の変更だけで行えるので、命令の追加や変更が容易であるという特徴があります。",
                  '"CISC" cho phép CPU hiểu các lệnh phức tạp có độ dài thay đổi. Do xử lý trong 1 lệnh phức tạp nên dùng "Điều khiển vi chương trình (Microprogram Control)", dễ thêm hoặc sửa lệnh bằng cách thay đổi microcode.',
                ) +
                Num("❼", "CPUの高速化技術", "Kỹ thuật tăng tốc CPU") +
                bi(
                  "CPUを高速化するための技術には、次のようなものがあります。",
                  "Các kỹ thuật tăng tốc CPU gồm:",
                ) +
                SubP(
                  "(1) パイプライン方式",
                  "(1) Kỹ thuật Đường ống (Pipeline)",
                ) +
                bi(
                  "命令の処理は、“①命令の取出し(命令フェッチ)”、“②命令部の解読(命令デコード)”、“③アドレスの計算”、“④データの読出し”、“⑤命令の実行”などいくつかの過程(ステージ)に分割できます。このステージをずらしながら同時に命令を処理することで高速化を図る技術が、「パイプライン方式」です。RISCは単純な命令で構成されるため、パイプライン方式が適しています。<br>ただし、命令によっては、前段階の命令が終了した状態でなければ処理を開始できないものもあるため、必ずしも同時に命令が処理されるわけではありません。",
                  'Quá trình xử lý lệnh chia thành các công đoạn (Stage) như ①Fetch → ②Decode → ③Tính địa chỉ → ④Đọc dữ liệu → ⑤Thực thi. "Pipeline" gối đầu các công đoạn này để xử lý đồng thời nhiều lệnh (rất hợp với RISC). Tuy nhiên nếu lệnh sau phụ thuộc kết quả lệnh trước thì có thể phải chờ.',
                ) +
                P(103) +
                SubP("(2) スーパーパイプライン方式", "(2) Superpipeline") +
                bi(
                  "「スーパーパイプライン方式」とは、パイプライン方式のステージをさらに細分化して高速化を図る技術のことです。次のスーパーパイプライン方式では、パイプライン方式の5つのステージをさらに細分化して10段階にしています。",
                  "Chia nhỏ các công đoạn của Pipeline hơn nữa (VD: từ 5 giai đoạn chia mịn thành 10 giai đoạn ①〜⑩) để tăng xung nhịp và tốc độ.",
                ) +
                SubP("(3) スーパースカラ方式", "(3) Superscalar") +
                bi(
                  "「スーパースカラ方式」とは、複数のパイプラインを使って、同時に複数の命令を処理することで高速化を図る技術のことです。",
                  "Sử dụng nhiều đường ống (Pipeline) song song để xử lý đồng thời nhiều lệnh trong cùng một nhịp.",
                ) +
                Diagrams.pipelines +
                SubP("(4) VLIW", "(4) VLIW (Very Long Instruction Word)") +
                bi(
                  "「VLIW」とは、依存関係にない複数の短い命令を、ひとつの命令にまとめて同時に実行することで高速化を図る技術のことです。命令の長さは一定なので、複数の命令をまとめたときに長さが足りないときは“何もしない”という命令が挿入されます。コンパイラが機械語のプログラム(目的プログラム)を生成する段階で、それぞれの命令がどの演算器を使用するかを割り振ります。",
                  "Gom nhiều lệnh ngắn không phụ thuộc lẫn nhau thành 1 lệnh dài để chạy đồng thời. Độ dài lệnh cố định nên nếu thiếu sẽ chèn lệnh rỗng (NOP). Trình biên dịch (Compiler) sẽ phân công bộ tính toán cho từng lệnh ngay lúc dịch.",
                ) +
                Num(
                  "❽",
                  "マルチプロセッサシステムと並列処理",
                  "Hệ thống đa xử lý và Xử lý song song",
                ) +
                bi(
                  "コンピュータの処理能力を向上させるため、システムによってはCPUを複数持つものもあります。CPUを複数持つシステムを「マルチプロセッサシステム」、「並列コンピュータ」といいます。",
                  'Để nâng cao năng lực xử lý, một số hệ thống trang bị nhiều CPU, gọi là "Hệ thống đa xử lý (Multiprocessor System)" hoặc "Máy tính song song".',
                ) +
                SubP(
                  "(1) マルチプロセッサシステムの種類",
                  "(1) Phân loại hệ thống đa xử lý",
                ) +
                bi(
                  "<b>●密結合マルチプロセッサシステム</b><br>「密結合マルチプロセッサシステム」とは、複数のCPUが、1つの主記憶装置とOSを共有します。複数のCPUをバスで結合してひとまとまりのシステムにしたものです。",
                  "<b>● Đa xử lý ghép chặt (Tightly Coupled)</b>: Nhiều CPU chia sẻ chung 1 bộ nhớ chính và 1 OS, kết nối qua Bus tạo thành một hệ thống thống nhất.",
                ) +
                P(104) +
                bi(
                  "<b>●疎結合マルチプロセッサシステム</b><br>「疎結合マルチプロセッサシステム」とは、複数のCPUが、主記憶装置とOSを個別に持ち、複数のコンピュータを結合してひとまとまりのシステムにしたものです。「コンピュータクラスタ」ともいいます。",
                  "<b>● Đa xử lý ghép lỏng (Loosely Coupled / Computer Cluster)</b>: Mỗi CPU có bộ nhớ chính và OS riêng, kết nối nhiều máy tính lại thành một hệ thống.",
                ) +
                SubP(
                  "(2) CPUのシステム構成",
                  "(2) Phân loại kiến trúc hệ thống CPU (Phân loại Flynn)",
                ) +
                Tbl(
                  [
                    ["名称", "Tên gọi"],
                    ["説明", "Giải thích"],
                  ],
                  [
                    [
                      ["SISD(シスド)", "SISD"],
                      [
                        "1つのCPUを搭載したコンピュータ上で、1つの命令で1つのデータを処理する方式。「Single Instruction Single Data」の略。",
                        "1 CPU, 1 luồng lệnh xử lý 1 luồng dữ liệu.",
                      ],
                    ],
                    [
                      ["SIMD(シムド)", "SIMD"],
                      [
                        "1つのCPUを搭載したコンピュータ上で、1つの命令で複数のデータをまとめて処理する方式。「Single Instruction Multiple Data」の略。",
                        "1 luồng lệnh xử lý đồng thời nhiều dữ liệu (VD: xử lý đồ họa/vector).",
                      ],
                    ],
                    [
                      ["MISD(ミスド)", "MISD"],
                      [
                        "複数のCPUが互いに同期をとりながら、1つのデータを処理する方式。「Multiple Instruction Single Data」の略。",
                        "Nhiều luồng lệnh (nhiều CPU đồng bộ) xử lý trên cùng 1 dữ liệu.",
                      ],
                    ],
                    [
                      ["MIMD(ミムド)", "MIMD"],
                      [
                        "複数のCPUが互いに同期をとりながら、複数のデータを処理する方式。「Multiple Instruction Multiple Data」の略。",
                        "Nhiều CPU đồng bộ xử lý đồng thời nhiều luồng dữ liệu độc lập.",
                      ],
                    ],
                  ],
                ),
              refs:
                Ref(
                  "アーキテクチャ",
                  "Kiến trúc (Architecture)",
                  "ハードウェアやソフトウェアの基本設計や設計思想のこと。",
                  "Thiết kế cơ bản và tư tưởng thiết kế của phần cứng hoặc phần mềm.",
                ) +
                Ref(
                  "RISC / CISC",
                  "RISC / CISC",
                  "RISC:「Reduced Instruction Set Computer」の略。CISC:「Complex Instruction Set Computer」の略。",
                  "RISC: Máy tính tập lệnh rút gọn. CISC: Máy tính tập lệnh phức tạp.",
                ) +
                Ref(
                  "マイクロプログラム",
                  "Vi chương trình (Microprogram)",
                  "基本動作を記述したマイクロコード(単純な命令)でできたプログラムのこと。",
                  "Chương trình viết bằng microcode (lệnh đơn giản) mô tả thao tác cơ bản.",
                ) +
                Ref(
                  "シングルコアとマルチコア",
                  "Single-core & Multi-core",
                  "「シングルコアプロセッサ」とは、1つのCPUに1つのプロセッサコアを搭載しているCPUのこと。複数のアプリケーションを同時に動作させると、処理能力が低下する。<br>「マルチコアプロセッサ」とは、1つのCPUに複数のプロセッサコアを搭載しているCPUのこと。複数のアプリケーションを同時に動作させると、複数のプロセッサコアで並行に処理するので処理能力が向上する。",
                  "Single-core có 1 nhân; Multi-core có nhiều nhân xử lý trên 1 chip CPU giúp chạy đa nhiệm song song mượt hơn.",
                ) +
                Ref(
                  "プロセッサコア / 逐次処理",
                  "Nhân xử lý / Xử lý tuần tự",
                  "プロセッサコア：演算処理などを担うCPUの中核部分のこと。逐次処理：主記憶装置上における命令の処理過程をひとつずつ順番に行うこと(各ステージで他回路が遊休するため時間がかかる)。",
                  "Nhân là phần lõi thực thi tính toán. Xử lý tuần tự là làm xong hẳn từng lệnh mới sang lệnh kế tiếp.",
                ) +
                Ref(
                  "CPUの投機実行",
                  "Thực thi suy đoán (Speculative Execution)",
                  "CPUを高速化するための技術のひとつで、プログラム内の分岐処理を実行する際、分岐先が決まる前に、あらかじめ予測した分岐先の命令を実行すること。",
                  "Kỹ thuật tăng tốc: khi gặp lệnh rẽ nhánh, CPU đoán trước nhánh và thực thi trước khi có kết quả điều kiện.",
                ) +
                Ref(
                  "VLIW / 並列処理",
                  "VLIW / Xử lý song song",
                  "VLIW：「Very Long Instruction Word」の略。日本語では「超長命令語」の意味。並列処理：マルチプロセッサシステムでは、複数のCPUが一連の命令を同時並行で処理する「並列処理」を行うことができる。",
                  "VLIW: Từ lệnh siêu dài. Xử lý song song: Nhiều CPU cùng chạy chuỗi lệnh đồng thời.",
                ) +
                Ref(
                  "アムダールの法則",
                  "Định luật Amdahl",
                  "コンピュータ技術者ジーン・アムダールが提唱した法則で、コンピュータの一部の性能を改善したとき、全体の性能の向上は、改善した性能が利用される場合に限られるというもの。例えば、CPUを増設してマルチプロセッサシステムにしたときに、コンピュータに並列処理を行えない部分がある場合は、大きな性能の向上は望めない。",
                  "Hiệu năng tăng lên khi cải tiến một bộ phận bị giới hạn bởi phần không thể song song hóa.",
                ) +
                Ref(
                  "コンピュータクラスタの構成",
                  "Cấu hình cụm máy tính (Cluster)",
                  "●HAクラスタ構成：信頼性を高めることを目的とした構成。主系サーバ障害時に待機系が引き継ぐ(HA＝High Availability)。<br>●負荷分散クラスタ構成：負荷を分散する通信制御装置である「ロードバランサ」を使用して負荷分散を図る。",
                  "● HA Cluster: Dự phòng sẵn sàng cao khi máy chính hỏng. ● Load-balancing Cluster: Dùng Load Balancer chia tải.",
                ),
            },

            // Spread 5: 2-1-2 Memory (p.104 - p.109)
            {
              main:
                P(104) +
                Sub(
                  "2-1-2 記憶装置",
                  "2-1-2 Thiết bị lưu trữ (Memory & Storage)",
                  "s2-1-2",
                ) +
                bi(
                  "「記憶装置」とは、コンピュータが処理するために必要なデータなどを記憶する装置のことです。<br>記憶装置は、その種類や特徴から「メモリ」と「記録媒体」に分類できます。<br>メモリとは、コンピュータを動作させるうえで、処理に必要なデータやプログラムを記憶しておくための装置の総称のことです。CPUが直接データやプログラムを読み書きする装置で、通常「IC(半導体)」が使われています。「主記憶装置」、「メインメモリ」ともいいます。<br>また、記録媒体とは、作成したデータやファイルを記憶する装置のことで、磁気記憶や光記憶などが使われています。「補助記憶装置」ともいいます。",
                  '"Thiết bị lưu trữ" lưu dữ liệu và chương trình cần cho việc xử lý. Chia thành "Bộ nhớ (Memory)" và "Phương tiện ghi (Storage/Bộ nhớ phụ)". Memory (dùng bán dẫn IC) là bộ nhớ chính (Main Memory) mà CPU đọc ghi trực tiếp. Phương tiện ghi (từ tính, quang học...) lưu file dữ liệu, còn gọi là bộ nhớ phụ.',
                ) +
                P(105) +
                Num("❶", "メモリの種類と特徴", "Các loại bộ nhớ và đặc điểm") +
                bi(
                  "メモリは、データを記憶する方法で次のように分類できます。",
                  "Bộ nhớ được phân loại theo cách lưu dữ liệu như sau:",
                ) +
                Diagrams.memHierarchy +
                SubP("(1) RAM", "(1) RAM (Random Access Memory)") +
                bi(
                  "「RAM(ラム)」とは、電源を切ると記憶している内容が消去される性質(揮発性)を持ったメモリのことです。データの読み書きができ、メインメモリやキャッシュメモリに利用されています。",
                  '"RAM" là bộ nhớ có tính chất bay hơi (mất dữ liệu khi tắt nguồn), cho phép đọc và ghi, dùng làm bộ nhớ chính và bộ nhớ đệm (Cache).',
                ) +
                Tbl(
                  [
                    ["比較内容", "Tiêu chí so sánh"],
                    ["DRAM", "DRAM"],
                    ["SRAM", "SRAM"],
                  ],
                  [
                    [
                      ["容量", "Dung lượng"],
                      ["大きい", "Lớn"],
                      ["小さい", "Nhỏ"],
                    ],
                    [
                      ["アクセス速度", "Tốc độ truy cập"],
                      ["遅い", "Chậm"],
                      ["速い", "Nhanh"],
                    ],
                    [
                      ["コスト", "Chi phí"],
                      ["安い", "Rẻ"],
                      ["高い", "Đắt"],
                    ],
                    [
                      ["リフレッシュ(電気の再供給)", "Làm tươi (Refresh)"],
                      ["あり", "Có"],
                      ["なし", "Không"],
                    ],
                    [
                      ["消費電力", "Điện năng tiêu thụ"],
                      ["多い", "Nhiều"],
                      ["少ない", "Ít"],
                    ],
                  ],
                ) +
                bi(
                  "<b>●DRAM</b>：「DRAM(ディーラム)」とは、コンデンサとトランジスタで構成されたメモリのことです。構造が単純なため、低価格で容量が大きくアクセス速度が遅いという特徴があります。容量を必要とするメインメモリとして使用されます。また、DRAMは自然に放電してしまうため、電気を一定間隔で再供給し、書込みを行う「リフレッシュ」が必要です。",
                  "<b>● DRAM</b>: Cấu tạo từ tụ điện (Capacitor) và transistor. Cấu trúc đơn giản, giá rẻ, dung lượng lớn nhưng chậm hơn, dùng làm Main Memory. Vì tụ tự xả điện nên cần làm tươi (Refresh) định kỳ.",
                ) +
                bi(
                  "<b>●SRAM</b>：「SRAM(エスラム)」とは、トランジスタで構成されたメモリのことです。アクセス速度が速い反面、高価格で容量が小さいという特徴があります。高速なアクセスが必要なキャッシュメモリやレジスタとして使用されます。SRAMは直前の状態を保持する「フリップフロップ回路」を使用するので放電がなく、リフレッシュは必要ありません。",
                  "<b>● SRAM</b>: Cấu tạo hoàn toàn từ transistor (mạch Flip-Flop). Rất nhanh, không cần Refresh, nhưng đắt và dung lượng nhỏ, dùng làm Cache và Thanh ghi.",
                ) +
                P(106) +
                SubP("(2) ROM", "(2) ROM (Read Only Memory)") +
                bi(
                  "「ROM(ロム)」とは、電源を切っても記憶している内容を保持する性質(不揮発性)を持ったメモリのことです。データやプログラムの読出し専用のROMと、書換えが可能なROMがあり、コンピュータの「BIOS」の記憶装置や「フラッシュメモリ」に利用されています。",
                  '"ROM" là bộ nhớ bất biến (không mất dữ liệu khi tắt nguồn). Có loại chỉ đọc và loại ghi lại được, dùng lưu BIOS và Flash Memory.',
                ) +
                Tbl(
                  [
                    ["名称", "Tên loại ROM"],
                    ["説明", "Giải thích"],
                  ],
                  [
                    [
                      ["マスクROM", "Mask ROM"],
                      [
                        "製造段階でデータが書き込まれ、その後書き換えることができない。",
                        "Dữ liệu được ghi từ lúc sản xuất tại nhà máy, không thể sửa lại.",
                      ],
                    ],
                    [
                      ["PROM(ピーロム)", "PROM"],
                      [
                        "あとから1回だけ書き込むことができる。書き込んだデータは消去できない。「Programmable ROM」の略。",
                        "Chỉ ghi được 1 lần sau khi sản xuất, không xóa được.",
                      ],
                    ],
                    [
                      ["EPROM(イーピーロム)", "EPROM"],
                      [
                        "あとからデータを書き込んだり、消去したりすることができる。EPROMは、「EEPROM」と「UV-EPROM」に分類される。「Erasable Programmable ROM」の略。",
                        "Có thể ghi và xóa dữ liệu sau đó. Gồm EEPROM và UV-EPROM.",
                      ],
                    ],
                    [
                      ["EEPROM(イーイーピーロム)", "EEPROM"],
                      [
                        "電気的にデータを消去できるEPROM。代表的なものにフラッシュメモリがあり、デジタルカメラやICカードで使われている。「Electrically EPROM」の略。",
                        "Xóa dữ liệu bằng điện. Tiêu biểu là Flash Memory dùng trong máy ảnh, thẻ IC.",
                      ],
                    ],
                    [
                      ["UV-EPROM(ユーブイイーピーロム)", "UV-EPROM"],
                      [
                        "紫外線を利用してデータを消去できるEPROM。「Ultra Violet EPROM」の略。",
                        "Xóa dữ liệu bằng tia cực tím (UV).",
                      ],
                    ],
                  ],
                ) +
                Num("❷", "記憶階層", "Phân cấp bộ nhớ (Memory Hierarchy)") +
                bi(
                  "記憶装置は、DRAMやSRAM、記録媒体(補助記憶装置)など様々な種類があり、それぞれアクセス速度や容量が異なります。基本的に、記憶装置はアクセス速度が速いほど容量が小さくなります。アクセス速度が速く容量の小さい記憶装置と、アクセス速度が遅く容量の大きい記憶装置を組み合わせることで、コンピュータ全体でアクセス速度が速く容量の大きい記憶装置を構成します。コンピュータで利用する記憶装置の構造をピラミッド型の階層図で表したものが「記憶階層」です。<br>通常、記憶階層ではデータのアクセス速度が遅い記憶装置を下から順に積み重ね、上に積み重なるほどCPUからの位置が近くアクセス速度の速い記憶装置になります。また、容量が大きい記憶装置を下から順に積み重ね、上に積み重なるほどCPUからの位置が近く容量の小さい記憶装置になります。",
                  'Thiết bị càng nhanh thì dung lượng càng nhỏ và giá càng cao. Kết hợp bộ nhớ nhanh-nhỏ (gần CPU ở đỉnh tháp) với bộ nhớ chậm-lớn (ở đáy tháp) tạo thành "Phân cấp bộ nhớ" giúp hệ thống vừa nhanh vừa lưu trữ được nhiều.',
                ) +
                P(107) +
                SubP("(1) キャッシュメモリ", "(1) Bộ nhớ đệm (Cache Memory)") +
                bi(
                  "CPU(高速)と主記憶装置(低速)の処理速度には差があるので、CPUと主記憶装置のアクセス速度の違いを吸収し、高速化を図るために「キャッシュメモリ」が利用されます。コンピュータの多くはキャッシュメモリを複数搭載しており、CPUに近い方から「1次キャッシュメモリ」、「2次キャッシュメモリ」といい、SRAMが使われています。<br>低速な主記憶装置に毎回アクセスするのではなく、一度アクセスしたデータは高速なキャッシュメモリに蓄積しておき、次に同じデータにアクセスするときはキャッシュメモリから読み出します。主記憶装置へのアクセスを減らすことによって処理を高速化します。",
                  "Do chênh lệch tốc độ giữa CPU (nhanh) và Main Memory (chậm), Cache Memory (dùng SRAM: L1 gần CPU nhất, rồi L2...) giúp thu hẹp khoảng cách này. Dữ liệu đã truy cập được lưu tạm ở Cache; lần sau CPU đọc thẳng từ Cache thay vì đợi Main Memory.",
                ) +
                bi(
                  "主記憶装置にデータの書込み命令が実行されたとき、キャッシュメモリと主記憶装置への書込みのタイミングによって、次のように分類されます。",
                  "Khi ghi dữ liệu, tùy thời điểm ghi vào Cache và Bộ nhớ chính mà chia làm 2 cách:",
                ) +
                Tbl(
                  [
                    ["名称", "Phương thức"],
                    ["説明", "Giải thích"],
                  ],
                  [
                    [
                      ["ライトスルー方式", "Write-Through (Ghi xuyên)"],
                      [
                        "キャッシュメモリと主記憶装置の両方に同時に書込みを行う。",
                        "Ghi đồng thời vào cả Cache và Bộ nhớ chính (an toàn, nhất quán cao nhưng chậm hơn).",
                      ],
                    ],
                    [
                      ["ライトバック方式", "Write-Back (Ghi sau)"],
                      [
                        "先にキャッシュメモリだけに書込みを行い、キャッシュメモリからデータを退避するときに主記憶装置に書込みを行う。",
                        "Chỉ ghi vào Cache trước; khi dữ liệu bị đẩy ra khỏi Cache mới ghi xuống Bộ nhớ chính (nhanh hơn).",
                      ],
                    ],
                  ],
                ) +
                P(108) +
                SubP("(2) ディスクキャッシュ", "(2) Disk Cache") +
                bi(
                  "キャッシュメモリと同様に、主記憶装置と記録媒体(補助記憶装置)の処理速度の差を埋めるメモリを「ディスクキャッシュ」といいます。通常は、ハードディスクなどの補助記憶装置に内蔵されています。",
                  "Tương tự Cache Memory, Disk Cache lấp khoảng cách tốc độ giữa Bộ nhớ chính và Bộ nhớ phụ (thường tích hợp sẵn trên ổ cứng HDD).",
                ) +
                Num(
                  "❸",
                  "主記憶装置の高速化技術",
                  "Kỹ thuật tăng tốc bộ nhớ chính",
                ) +
                bi(
                  "主記憶装置の高速化の技術に「メモリインタリーブ」があります。主記憶装置をいくつかの「バンク」と呼ばれる単位で分割し、各バンクを並行して処理することでアクセス速度を高め、高速化を図ります。<br>例えば、主記憶装置のアドレス「1」に対して読出し要求が出されたとき、アドレス「2」、「3」、「4」も同時に読出し要求が出されます。アドレス「1」からのデータの転送が終わる前に、アドレス「2」のデータの転送の準備ができるので、データを連続して処理できます。",
                  'Kỹ thuật "Memory Interleaving": chia bộ nhớ chính thành nhiều "Bank" và xử lý song song giữa các Bank. Khi đọc địa chỉ 1, địa chỉ 2, 3, 4 cũng được chuẩn bị đồng thời nên truyền liên tục không phải chờ.',
                ) +
                Diagrams.interleave +
                Num(
                  "❹",
                  "メモリの実効アクセス時間",
                  "Thời gian truy cập hiệu dụng (Effective Access Time)",
                ) +
                bi(
                  "CPUで命令を実行するときに使用するデータは、キャッシュメモリか主記憶装置かのどちらかにあります。このときデータがキャッシュメモリにある確率を「ヒット率」、主記憶装置にある確率を「NFP」といい、ヒット率とNFPの関係は次のようになります。",
                  'Dữ liệu cần dùng nằm ở Cache (xác suất gọi là "Hit rate / Tỷ lệ trúng") hoặc Bộ nhớ chính (xác suất là "NFP").',
                ) +
                Formula(
                  "ヒット率とNFPの関係",
                  "Mối quan hệ Hit rate & NFP",
                  "ヒット率 ＋ NFP ＝ 1 (100%)",
                  "Hit rate + NFP = 1 (100%)",
                ) +
                bi(
                  "ヒット率と、キャッシュメモリおよび主記憶装置のアクセス時間から、キャッシュメモリを使った実効的な主記憶装置へのアクセス時間(実効アクセス時間)を求めることができます。この実効アクセス時間は、メモリの記憶容量とともにメモリの性能を評価する指標になります。",
                  "Từ tỷ lệ trúng và thời gian truy cập Cache / Bộ nhớ chính, ta tính được thời gian truy cập hiệu dụng.",
                ) +
                Formula(
                  "キャッシュメモリを使った実効アクセス時間",
                  "Thời gian truy cập hiệu dụng dùng Cache",
                  "ヒット率 × キャッシュメモリのアクセス時間 ＋ (1－ヒット率)[NFP] × 主記憶装置のアクセス時間",
                  "Hit rate × Thời gian Cache + (1 - Hit rate) × Thời gian Bộ nhớ chính",
                ) +
                P(109) +
                Ex(
                  "次の条件での実効アクセス時間はどれだけか。[条件]・ヒット率：70% ・キャッシュメモリのアクセス時間：20ナノ秒 ・主記憶装置のアクセス時間：50ナノ秒<br>0.7×20ナノ秒＋(1－0.7)×50ナノ秒 ＝ 14ナノ秒＋15ナノ秒 ＝ 29ナノ秒<br>したがって、29ナノ秒になる。",
                  "Hit rate 70%, Cache 20ns, Main Memory 50ns → 0.7×20 + 0.3×50 = 14 + 15 = 29 nano giây.",
                ),
              refs:
                Ref(
                  "IC / ICの種類",
                  "IC & Phân loại IC",
                  "IC：「Integrated Circuit」の略。<br>ICには、「バイポーラIC」や「MOS」などの種類がある。<br>バイポーラIC：処理速度 速い / コスト 高い / 消費電力 多い。<br>MOS：処理速度 遅い / コスト 安い / 消費電力 少ない。",
                  "IC: Mạch tích hợp. Gồm Bipolar IC (nhanh, đắt, tốn điện) và MOS (chậm hơn, rẻ, ít tốn điện).",
                ) +
                Ref(
                  "RAM / DRAM / コンデンサ / SDRAM",
                  "RAM / DRAM / Tụ điện / SDRAM",
                  "RAM：「Random Access Memory」の略。DRAM：「Dynamic RAM」の略。コンデンサ：2枚の金属板の間に絶縁体をはさんだ電子部品のこと。電圧をかけることで、電気を蓄える。SDRAM：システムバスに同期して動作するDRAMのこと。非同期型のDRAMと比較して、データの読み書きが速い。現在のコンピュータで利用されているDRAMは、SDRAMが主流となっている。「Synchronous DRAM」の略。",
                  "SDRAM (Synchronous DRAM) đồng bộ với bus hệ thống nên nhanh hơn DRAM bất đồng bộ, hiện là chuẩn chính cho RAM.",
                ) +
                Ref(
                  "トランジスタ / SRAM / フリップフロップ回路",
                  "Transistor / SRAM / Flip-Flop",
                  "トランジスタ：電流の増幅やスイッチ動作を制御できる半導体素子のこと。SRAM：「Static RAM」の略。フリップフロップ回路：「0」と「1」の値によって、1回路に1ビットの情報を一時的に記憶できる論理回路のこと。",
                  "Transistor khuếch đại/đóng ngắt dòng điện. Mạch Flip-Flop giữ 1 bit trạng thái 0/1.",
                ) +
                Ref(
                  "ROM / BIOS / フラッシュメモリ",
                  "ROM / BIOS / Flash Memory",
                  "ROM：「Read Only Memory」の略。BIOS(バイオス)：コンピュータ本体と周辺機器間の入出力を制御するプログラムのこと。ROMに記憶され、基板(マザーボード)に組み込まれている。「Basic Input/Output System」の略。フラッシュメモリ：電気的に書換え可能なEEPROMの一種のこと。コンピュータでは、BIOSや補助記憶装置などで利用されている。",
                  "BIOS lưu trên ROM gắn trên bo mạch chủ điều khiển I/O cơ bản. Flash Memory là một dạng EEPROM.",
                ) +
                Ref(
                  "CPUがアクセスする順序",
                  "Thứ tự truy cập của CPU",
                  "CPUがキャッシュメモリからデータを読み込むとき、まず「1次キャッシュメモリ」にアクセスし、データがない場合は「2次キャッシュメモリ」にアクセスする。",
                  "CPU tìm ở Cache L1 trước, không có mới tìm L2 rồi mới xuống RAM.",
                ) +
                Ref(
                  "NFP",
                  "NFP",
                  "「Not Found Probability」の略。",
                  'Viết tắt của "Not Found Probability" (Xác suất không tìm thấy trong Cache).',
                ),
            },

            // Spread 6: 2-1-3 Auxiliary Storage (p.109 - p.112)
            {
              main:
                P(109) +
                Sub(
                  "2-1-3 補助記憶装置",
                  "2-1-3 Thiết bị lưu trữ phụ (Auxiliary Storage)",
                  "s2-1-3",
                ) +
                bi(
                  "「補助記憶装置」に記憶したデータは、電源を切っても記憶内容を保持しているため、データの持ち運びや配布に適しています。また、記憶容量が大きいため、データやプログラムの保存に利用されています。記録する装置のため「記録媒体」と呼ばれ、「外部記憶装置」、「ストレージ」ともいいます。<br>記録媒体には、次のようなものがあります：<br>・<b>磁気ディスク</b>：ハードディスク(HD)<br>・<b>光ディスク</b>：CD-ROM, CD-R, CD-RW / DVD-ROM, DVD-RAM, DVD-R, DVD-RW / Blu-rayディスク<br>・<b>フラッシュメモリ</b>：USBメモリ, SDメモリカード, SSD<br>・<b>その他</b>：ストリーマ, MO",
                  'Dữ liệu lưu ở "Thiết bị lưu trữ phụ" không bị mất khi tắt nguồn, dung lượng lớn, thích hợp mang theo và lưu trữ lâu dài (còn gọi là Phương tiện ghi, Bộ nhớ ngoài, Storage). Gồm Đĩa từ (HD), Đĩa quang (CD/DVD/Blu-ray), Bộ nhớ Flash (USB/SD/SSD) và loại khác (Băng từ Streamer, MO).',
                ) +
                P(110) +
                Num("❶", "磁気ディスク", "Đĩa từ (Magnetic Disk)") +
                SubP("(1) 磁気ディスクを扱う記憶装置", "(1) Thiết bị đĩa từ") +
                Tbl(
                  [
                    ["記憶装置", "Thiết bị"],
                    ["記録媒体", "Đĩa ghi"],
                    ["説明", "Giải thích"],
                    ["記憶容量", "Dung lượng"],
                  ],
                  [
                    [
                      ["ハードディスクドライブ(HDD)", "Ổ đĩa cứng (HDD)"],
                      ["ハードディスク(HD)", "Đĩa cứng (HD)"],
                      [
                        "磁性体を塗布した円盤状の金属を複数枚組み合わせた記録媒体に、データを読み書きする。設置形態により「内蔵型」と「外付け型」がある。ほかの記録媒体に比べて記憶容量が非常に大きい。コンピュータの標準的な記録媒体として利用されている。",
                        "Đọc ghi dữ liệu trên nhiều đĩa kim loại phủ vật liệu từ tính. Có loại gắn trong (Internal) và gắn ngoài (External). Dung lượng rất lớn, là thiết bị lưu trữ tiêu chuẩn.",
                      ],
                      [
                        "数100Gバイト〜数10Tバイト",
                        "Vài trăm GB ~ vài chục TB",
                      ],
                    ],
                  ],
                ) +
                bi(
                  "<small>※記憶容量は、2024年11月現在の目安です。</small>",
                  "<small>※ Dung lượng là mức tham khảo tính đến tháng 11/2024.</small>",
                ) +
                SubP(
                  "(2) 断片化と最適化",
                  "(2) Phân mảnh (Fragmentation) và Chống phân mảnh (Defragmentation)",
                ) +
                bi(
                  "「断片化(フラグメンテーション)」とは、データが磁気ディスク上の複数の場所に分散して記録されていることです。データの追加や削除、移動などを繰り返すことで、連続した領域に記録されていたデータが断片化された状態になります。断片化されると、シーク動作が多くなるため、アクセス速度が低下します。そこで、定期的に断片化を修復する必要があります。これを「最適化(デフラグメンテーション)」といい、専用のソフトウェアを使って修復します。",
                  '"Phân mảnh (Fragmentation)" là hiện tượng một file bị ghi rải rác ở nhiều vị trí không liên tục trên đĩa từ do thêm/xóa/di chuyển dữ liệu nhiều lần. Khi bị phân mảnh, đầu từ phải Seek nhiều lần làm chậm tốc độ truy cập. Dùng phần mềm chuyên dụng sắp xếp lại liên tục gọi là "Tối ưu hóa / Chống phân mảnh (Defragmentation)".',
                ) +
                P(111) +
                Num("❷", "光ディスク", "Đĩa quang (Optical Disk)") +
                bi(
                  "「光ディスク」とは、レーザー光を利用して、データの読み書きを行う記録媒体のことです。代表的な光ディスクを扱う記憶装置には、次のようなものがあります。",
                  '"Đĩa quang" dùng tia laser để đọc/ghi dữ liệu. Các thiết bị tiêu biểu gồm:',
                ) +
                Tbl(
                  [
                    ["記憶装置", "Ổ đĩa"],
                    ["記録媒体", "Đĩa"],
                    ["説明", "Giải thích"],
                    ["記憶容量", "Dung lượng"],
                  ],
                  [
                    [
                      ["CD-ROMドライブ", "Ổ CD-ROM"],
                      ["CD-ROM", "CD-ROM"],
                      [
                        "読出し専用の媒体。安価なため、ソフトウェアパッケージの流通媒体として多く利用されている。「Compact Disc Read Only Memory」の略。",
                        "Chỉ đọc. Rẻ nên hay dùng phân phối phần mềm.",
                      ],
                      ["650Mバイト / 700Mバイト", "650MB / 700MB"],
                    ],
                    [
                      ["CD-Rドライブ", "Ổ CD-R"],
                      ["CD-R", "CD-R"],
                      [
                        "データを読み書きする媒体。一度だけデータを書き込むことができる追記型で、そのデータは読出し専用となる。CD-Rに記録されたデータは、CD-ROMドライブでも読むことができる。「Compact Disc Recordable」の略。",
                        "Loại ghi thêm 1 lần duy nhất (Recordable), sau đó chỉ đọc. Đọc được trên ổ CD-ROM.",
                      ],
                      ["同上", "Như trên"],
                    ],
                    [
                      ["CD-RWドライブ", "Ổ CD-RW"],
                      ["CD-RW", "CD-RW"],
                      [
                        "データを読み書きする媒体。約1,000回書き換えできる。「Compact Disc ReWritable」の略。",
                        "Ghi xóa lại được khoảng 1.000 lần (ReWritable).",
                      ],
                      ["同上", "Như trên"],
                    ],
                    [
                      ["DVD-ROMドライブ", "Ổ DVD-ROM"],
                      ["DVD-ROM", "DVD-ROM"],
                      [
                        "読出し専用の媒体。映画などの大容量の動画ソフトの流通媒体として多く利用されている。「Digital Versatile Disc Read Only Memory」の略。",
                        "Chỉ đọc, dùng nhiều phân phối phim video dung lượng lớn.",
                      ],
                      [
                        "片面1層 4.7Gバイト / 片面2層 8.5Gバイト",
                        "1 mặt 1 lớp 4.7GB / 2 lớp 8.5GB",
                      ],
                    ],
                    [
                      ["DVD-RAMドライブ", "Ổ DVD-RAM"],
                      ["DVD-RAM", "DVD-RAM"],
                      [
                        "データを読み書きする媒体。デジタルビデオカメラなどの大容量の動画を記録する媒体として利用されている。10万回以上書き換えできる。「Digital Versatile Disc Random Access Memory」の略。",
                        "Đọc ghi được trên 100.000 lần, dùng lưu video dung lượng lớn.",
                      ],
                      [
                        "両面1層 9.4Gバイト / 両面2層 17Gバイト",
                        "2 mặt 1 lớp 9.4GB / 2 lớp 17GB",
                      ],
                    ],
                    [
                      ["DVD-Rドライブ", "Ổ DVD-R"],
                      ["DVD-R", "DVD-R"],
                      [
                        "データを読み書きする媒体。一度だけデータを書き込むことができる追記型で、そのデータは読出し専用となる。DVD-Rに記録されたデータは、DVD-ROMドライブやDVDビデオプレーヤでも読むことができる。「Digital Versatile Disc Recordable」の略。",
                        "Ghi 1 lần duy nhất, đọc được trên ổ DVD-ROM và đầu DVD.",
                      ],
                      ["片面1層 4.7Gバイト 等", "4.7GB..."],
                    ],
                    [
                      ["DVD-RWドライブ", "Ổ DVD-RW"],
                      ["DVD-RW", "DVD-RW"],
                      [
                        "データを読み書きする媒体。CD-RWと同様に約1,000回書き換えできる。「Digital Versatile Disc ReWritable」の略。",
                        "Ghi xóa khoảng 1.000 lần.",
                      ],
                      ["同上", "Như trên"],
                    ],
                    [
                      ["Blu-rayドライブ", "Ổ Blu-ray"],
                      ["Blu-rayディスク", "Đĩa Blu-ray"],
                      [
                        "データを読み書きする媒体。ソニー、パナソニックなど9社が共同策定した。CDやDVDと同じ直径12cmの光ディスクをカートリッジに収納した形状で、動画などの大容量記録媒体として利用されている。読出し専用の媒体には「BD-ROM」がある。読み書きする媒体には、一度だけ書き込むことができる「BD-R」、1,000回以上書換えできる「BD-RE」などがある。",
                        "Đĩa quang đường kính 12cm dùng cho video dung lượng rất lớn. Gồm BD-ROM (chỉ đọc), BD-R (ghi 1 lần), BD-RE (ghi xóa >1.000 lần).",
                      ],
                      [
                        "片面1層25GB / 2層50GB / 3層100GB / 4層128GB",
                        "1 lớp 25GB / 2 lớp 50GB / 3 lớp 100GB / 4 lớp 128GB",
                      ],
                    ],
                  ],
                ) +
                P(112) +
                Num("❸", "フラッシュメモリ", "Bộ nhớ Flash (Flash Memory)") +
                bi(
                  "「フラッシュメモリ」とは、電源を切っても記憶している内容を保持する性質(不揮発性)を持ち、電気的に書換え可能なメモリのことで、記憶素子として半導体メモリが使われています。データの書換え回数には上限がありますが、通常利用の範囲では上限回数を上回ることはほとんどありません。代表的なフラッシュメモリには、次のようなものがあります。",
                  '"Flash Memory" là bộ nhớ bán dẫn bất biến, ghi xóa bằng điện. Dù có giới hạn số lần ghi nhưng trong sử dụng thông thường hiếm khi chạm ngưỡng.',
                ) +
                Tbl(
                  [
                    ["記憶装置", "Thiết bị"],
                    ["説明", "Giải thích"],
                    ["記憶容量", "Dung lượng"],
                  ],
                  [
                    [
                      ["USBメモリ", "USB Flash Drive"],
                      [
                        "コンピュータに接続するためのコネクタと一体化しており、コンピュータのUSBインタフェースに接続できる。",
                        "Tích hợp sẵn đầu nối cắm trực tiếp cổng USB.",
                      ],
                      ["数Gバイト〜数Tバイト", "Vài GB ~ vài TB"],
                    ],
                    [
                      ["SDメモリカード", "Thẻ nhớ SD"],
                      [
                        "デジタルカメラや携帯端末などでデータを保存するのに利用されている。「SDカード」ともいう。",
                        "Dùng lưu dữ liệu trên máy ảnh số, thiết bị di động.",
                      ],
                      ["数Gバイト〜数Tバイト", "Vài GB ~ vài TB"],
                    ],
                    [
                      ["SSD", "Ổ cứng thể rắn SSD"],
                      [
                        "ハードディスクよりも、消費電力、データ転送速度、衝撃耐久性の面で優れているため、ハードディスクに代わる次世代ドライブとして利用されている。「Solid State Drive」の略。",
                        "Vượt trội hơn HDD về tiết kiệm điện, tốc độ truyền và chống sốc, thay thế HDD.",
                      ],
                      ["数10Gバイト〜数10Tバイト", "Vài chục GB ~ vài chục TB"],
                    ],
                  ],
                ) +
                Num("❹", "その他", "Các loại thiết bị khác") +
                Tbl(
                  [
                    ["記憶装置", "Thiết bị"],
                    ["記録媒体", "Vật liệu"],
                    ["説明", "Giải thích"],
                    ["記憶容量", "Dung lượng"],
                  ],
                  [
                    [
                      [
                        "ストリーマ(磁気テープドライブ)",
                        "Ổ băng từ (Streamer)",
                      ],
                      ["磁気テープ", "Băng từ"],
                      [
                        "汎用コンピュータなどでデータのバックアップのために利用されている。磁気テープは、ブロック単位の読み書きごとに起動・停止するが、ストリーマは連続してデータの読み書きを行う。磁気テープの種類には「DAT(ダット)」や「8mmテープ」、「LTOテープ」などがある。",
                        "Dùng sao lưu dữ liệu ở máy chủ/Mainframe, đọc ghi liên tục. Gồm DAT, băng 8mm, LTO.",
                      ],
                      [
                        "数100Gバイト〜数10Tバイト",
                        "Vài trăm GB ~ vài chục TB",
                      ],
                    ],
                    [
                      ["MO装置(光磁気ディスクドライブ)", "Ổ đĩa quang từ MO"],
                      ["MO(光磁気ディスク)", "Đĩa MO"],
                      [
                        "レーザー光と磁気を利用して書き込み、レーザー光だけを利用して読み出しする。書き換えできる。「Magneto Optical disk」の略。",
                        "Ghi bằng kết hợp laser và từ trường; đọc bằng tia laser. Có thể ghi xóa lại.",
                      ],
                      ["数100Mバイト〜数Gバイト", "Vài trăm MB ~ vài GB"],
                    ],
                  ],
                ),
              refs:
                Ref(
                  "リムーバブルメディア",
                  "Phương tiện lưu trữ tháo rời",
                  "取り外しができる記録媒体のこと。",
                  "Thiết bị lưu trữ có thể tháo lắp rời (USB, thẻ SD, đĩa quang...).",
                ) +
                Ref(
                  "T(テラ) / トラック / セクター / シーク動作",
                  "Tera / Track / Sector / Seek",
                  "T：「T(テラ)」は10¹²を表す。<br>トラック：磁気ディスク上に区切られた同心円状のデータの記録領域のこと。<br>セクター：トラックを放射状に等分したデータの記録領域のこと。磁気ディスクにおける最小の記録単位。<br>シーク動作：目的のトラック上に、磁気ヘッドを移動する動作のこと。",
                  "T = 10¹². Track: Vòng tròn đồng tâm trên đĩa từ. Sector: Cung tròn chia đều trên Track (đơn vị ghi nhỏ nhất). Seek: Di chuyển đầu từ tới đúng Track.",
                ) +
                Ref(
                  "光ディスクの保存期間 / BD",
                  "Độ bền đĩa quang / BD",
                  "光ディスクには、保護膜があり経年劣化で読めなくなることがある。BD-ROM：Read Only Memory、BD-R：Recordable、BD-RE：REwritableの略。",
                  "Lớp nhựa bảo vệ đĩa quang có thể lão hóa theo thời gian. BD-ROM (chỉ đọc), BD-R (ghi 1 lần), BD-RE (ghi lại nhiều lần).",
                ) +
                Ref(
                  "SDXC / コンパクトフラッシュ / DAT / LTO",
                  "SDXC / CF / DAT / LTO",
                  "SDXC：最大2TバイトのSDメモリカード規格(SD eXtended Capacity)。<br>コンパクトフラッシュ：デジカメやノートPCで使われるフラッシュメモリカード。<br>DAT：「Digital Audio Tape」の略。<br>LTO：「Linear Tape Open」の略。",
                  "SDXC hỗ trợ thẻ tới 2TB. DAT và LTO là các chuẩn băng từ sao lưu.",
                ),
            },

            // Spread 7: 2-1-4 Bus, 2-1-5 Components, 2-1-6 I/O Interfaces (p.113 - p.116)
            {
              main:
                P(113) +
                Sub(
                  "2-1-4 バス",
                  "2-1-4 Bus (Đường truyền dữ liệu)",
                  "s2-1-4",
                ) +
                bi(
                  "「バス」とは、装置間のデータのやり取りに使われるデータの通り道のことです。コンピュータ内部では、各装置がバスによって物理的に接続されています。",
                  '"Bus" là đường truyền dùng để trao đổi dữ liệu giữa các thiết bị. Bên trong máy tính, các thiết bị được nối vật lý với nhau qua Bus.',
                ) +
                Num("❶", "バスの種類と特徴", "Các loại Bus và đặc điểm") +
                SubP("(1) 内部バス", "(1) Bus nội bộ (Internal Bus)") +
                bi(
                  "「内部バス」とは、CPU内部のデータのやり取りに使用する伝送路のことです。「CPU内部バス」ともいいます。",
                  "Đường truyền dùng trao đổi dữ liệu bên trong CPU.",
                ) +
                SubP("(2) 外部バス", "(2) Bus ngoài (External Bus)") +
                bi(
                  "「外部バス」とは、CPUや主記憶装置、周辺機器の間でのデータのやり取りに使用する伝送路のことです。CPUや主記憶装置間を結ぶ高速な「システムバス」とCPUと周辺機器(入出力装置など)を結ぶ低速な「入出力バス」に分類されます。また、外部バスは用途によって、次のように分類されます。",
                  "Đường truyền giữa CPU, Bộ nhớ chính và thiết bị ngoại vi. Chia thành System Bus (tốc độ cao nối CPU-RAM) và I/O Bus (tốc độ chậm nối ngoại vi). Theo công dụng chia thành:",
                ) +
                Tbl(
                  [
                    ["名称", "Tên Bus"],
                    ["説明", "Giải thích"],
                  ],
                  [
                    [
                      ["アドレスバス", "Address Bus"],
                      [
                        "CPUと主記憶装置間で、データが存在する場所(アドレス)のやり取りに使用する伝送路。",
                        "Truyền địa chỉ nơi chứa dữ liệu giữa CPU và bộ nhớ chính.",
                      ],
                    ],
                    [
                      ["データバス", "Data Bus"],
                      [
                        "CPUと主記憶装置間で、データのやり取りに使用する伝送路。",
                        "Truyền dữ liệu thực sự giữa CPU và bộ nhớ chính.",
                      ],
                    ],
                    [
                      ["制御バス", "Control Bus"],
                      [
                        "CPUと各周辺機器間で、読み書きのタイミングなど制御情報のやり取りに使用する伝送路。「コントロールバス」ともいう。",
                        "Truyền tín hiệu điều khiển (thời điểm đọc/ghi...) giữa CPU và ngoại vi.",
                      ],
                    ],
                  ],
                ) +
                SubP("(3) 拡張バス", "(3) Bus mở rộng (Expansion Bus)") +
                bi(
                  "「拡張バス」とは、コンピュータに機能を追加するときに使用する拡張カードとCPU間でのデータのやり取りに使用する伝送路のことです。拡張バスの代表的なものに、「PCバス」があります。ハードディスクやSSDなど、高速なデータのやり取りが求められる周辺機器を接続するときに使われます。",
                  "Đường truyền giữa CPU và card mở rộng để thêm tính năng (VD: PC Bus, PCI...), dùng nối các thiết bị cần tốc độ cao.",
                ) +
                Num("❷", "バスのアーキテクチャ", "Kiến trúc Bus") +
                Tbl(
                  [
                    ["名称", "Kiến trúc"],
                    ["説明", "Giải thích"],
                  ],
                  [
                    [
                      ["ハーバードアーキテクチャ", "Kiến trúc Harvard"],
                      [
                        "命令とデータの転送を別バスで分離したアーキテクチャ。",
                        "Tách riêng đường Bus cho Lệnh và Bus cho Dữ liệu (truy xuất đồng thời nhanh hơn).",
                      ],
                    ],
                    [
                      ["ノイマンアーキテクチャ", "Kiến trúc Von Neumann"],
                      [
                        "命令とデータを分離せず同じバスを利用するアーキテクチャ。",
                        "Dùng chung một Bus cho cả Lệnh và Dữ liệu.",
                      ],
                    ],
                  ],
                ) +
                P(114) +
                Num("❸", "バスの性能", "Hiệu năng của Bus") +
                bi(
                  "バスの性能を評価する指標に、「バス幅」があります。「バス幅」とは、バスが一度のクロックで同時に送れるデータ量のことです。バスが何本の信号線でできているかによって決まり、バス幅の信号線が多いほど多くのデータが処理できます。バス幅はビット単位で表します。<br>例えば32ビットCPUの場合、ワンクロック(クロック回路が1回信号を送る間)ごとに、CPU内部で32ビットのデータがやり取りされます。<br>内部バスのクロック周波数を「コアクロック周波数」、外部バスのクロック周波数を「外部クロック周波数」といいます。",
                  'Chỉ số đánh giá Bus là "Độ rộng Bus (Bus Width)": lượng dữ liệu (tính theo bit) truyền được đồng thời trong 1 xung nhịp (phụ thuộc số dây tín hiệu). Tần số bus trong gọi là Core Clock, bus ngoài gọi là External Clock.',
                ) +
                Sub(
                  "2-1-5 電子回路の構成部品",
                  "2-1-5 Linh kiện cấu thành mạch điện tử",
                  "s2-1-5",
                ) +
                Tbl(
                  [
                    ["名称", "Linh kiện"],
                    ["説明", "Giải thích"],
                  ],
                  [
                    [
                      ["ダイオード", "Đi-ốt (Diode)"],
                      [
                        "片方向にしか電流を流さない半導体素子。電源装置の交流電流を直流電流に変換する電子回路などに利用されている。",
                        "Linh kiện bán dẫn chỉ cho dòng điện đi qua một chiều, dùng chỉnh lưu AC thành DC.",
                      ],
                    ],
                    [
                      ["LED", "Đèn LED"],
                      [
                        "電流を流すと発光する半導体素子。赤色、橙色、黄緑色、黄色、青色、白色などが実用化されている。信号機や大型表示機器から小型照明、一般照明機器など、様々な光源として利用されている。「発光ダイオード」ともいう。「Light Emitting Diode」の略。",
                        "Đi-ốt phát sáng khi có dòng điện chạy qua, dùng trong màn hình, đèn tín hiệu, chiếu sáng.",
                      ],
                    ],
                    [
                      ["トランジスタ", "Transistor"],
                      [
                        "電流の増幅やスイッチ動作を制御できる半導体素子。流れる電流を電圧によって制御する「バイポーラトランジスタ」と電圧から発生された電界によって制御する「電界効果トランジスタ(ユニポーラトランジスタ)」がある。",
                        "Linh kiện bán dẫn khuếch đại dòng điện và đóng ngắt mạch (Bipolar & FET).",
                      ],
                    ],
                    [
                      ["IC", "Mạch tích hợp (IC)"],
                      [
                        "小さなシリコン基盤の中にダイオードやトランジスタなどの半導体素子をつなぎ合わせて作成したひとつの電子回路。「集積回路」ともいう。コンピュータから家電製品まで様々な場面で利用されている。「Integrated Circuit」の略。半導体素子の数が1000素子以上を「LSI(大規模IC)」、100万素子以上を「VLSI(超大規摸IC)」と表現する。LSIは、「Large Scale Integration」の略。VLSIは、「Very LSI」の略。",
                        "Mạch điện tử tích hợp nhiều linh kiện bán dẫn trên đế silicon. ≥1.000 linh kiện gọi là LSI; ≥1.000.000 gọi là VLSI.",
                      ],
                    ],
                  ],
                ) +
                Sub(
                  "2-1-6 入出力インタフェース",
                  "2-1-6 Giao diện Nhập/Xuất (I/O Interface)",
                  "s2-1-6",
                ) +
                bi(
                  "「入出力インタフェース」とは、コンピュータと周辺機器など、2つの間でデータ(電気信号)のやり取りを仲介する装置や方式のことです。入出力インタフェースは、データの転送方式によって、次のように分類されます。",
                  "Thiết bị/phương thức trung gian truyền dữ liệu giữa máy tính và ngoại vi. Phân loại theo cách truyền dữ liệu:",
                ) +
                Tbl(
                  [
                    ["名称", "Loại giao diện"],
                    ["説明", "Giải thích"],
                  ],
                  [
                    [
                      ["シリアルインタフェース", "Giao diện nối tiếp (Serial)"],
                      [
                        "データを1ビットずつ転送するインタフェース。信号のずれが生じにくく長距離伝送に向く。最近では高速なインタフェースが登場している。",
                        "Truyền từng 1 bit một. Ít bị lệch tín hiệu, hợp truyền xa; hiện nay có nhiều chuẩn rất nhanh (USB, SATA...).",
                      ],
                    ],
                    [
                      [
                        "パラレルインタフェース",
                        "Giao diện song song (Parallel)",
                      ],
                      [
                        "データを複数ビットまとめて転送するインタフェース。信号のずれが生じやすく長距離伝送には向かない。",
                        "Truyền nhiều bit cùng lúc trên nhiều dây. Dễ bị lệch pha/nhiễu nên không hợp truyền xa.",
                      ],
                    ],
                    [
                      [
                        "ワイヤレスインタフェース",
                        "Giao diện không dây (Wireless)",
                      ],
                      [
                        "赤外線や無線伝送技術を利用してデータを転送するインタフェース。",
                        "Truyền dữ liệu bằng tia hồng ngoại hoặc sóng vô tuyến.",
                      ],
                    ],
                  ],
                ) +
                P(115) +
                Num(
                  "❶",
                  "入出力インタフェースの種類",
                  "Các chuẩn giao diện Nhập/Xuất tiêu biểu",
                ) +
                Tbl(
                  [
                    ["転送方式", "Truyền"],
                    ["名称", "Tên chuẩn"],
                    ["用途", "Ứng dụng"],
                    ["説明", "Mô tả kỹ thuật"],
                  ],
                  [
                    [
                      ["シリアル", "Serial"],
                      ["USB", "USB"],
                      [
                        "キーボードやマウス、プリンタ、外付けのハードディスクやSSDなど",
                        "Bàn phím, chuột, máy in, HDD/SSD ngoài...",
                      ],
                      [
                        "ツリー接続で127台までの周辺機器を接続できる。伝送速度は、12MbpsのUSB1.1や、480MbpsのUSB2.0や、5GbpsのUSB3.0などがある。また、USB Type A、B、Cなどの規格がある。ホットプラグ、バスパワー方式に対応。",
                        "Kết nối hình cây tối đa 127 thiết bị. Tốc độ: USB 1.1 (12Mbps), 2.0 (480Mbps), 3.0 (5Gbps). Chuẩn đầu cắm Type A, B, C. Hỗ trợ Hot-plug và Bus-power.",
                      ],
                    ],
                    [
                      ["シリアル", "Serial"],
                      ["HDMI", "HDMI"],
                      [
                        "テレビやHDDレコーダ、ディスプレイなど",
                        "TV, đầu ghi, màn hình...",
                      ],
                      [
                        "1本のケーブルで映像・音声・制御情報をデジタル信号で伝送する。劣化しにくいデジタル信号を用いるため、高解像度の映像に適している。ホットプラグに対応。「High-Definition Multimedia Interface」の略。",
                        "Truyền đồng thời hình ảnh, âm thanh, điều khiển dạng số trên 1 cáp. Hỗ trợ Hot-plug.",
                      ],
                    ],
                    [
                      ["シリアル", "Serial"],
                      ["DisplayPort", "DisplayPort"],
                      ["ディスプレイなど", "Màn hình..."],
                      [
                        "コンピュータとディスプレイを接続するインタフェースのひとつで、DVIの後継となるもの。DVIに比べてコンパクトで使いやすくなっている。1本のケーブルで映像・音声・制御情報を伝送できる。ホットプラグに対応。",
                        "Kế nhiệm của DVI, nhỏ gọn, truyền hình ảnh + âm thanh + điều khiển qua 1 cáp. Hỗ trợ Hot-plug.",
                      ],
                    ],
                    [
                      ["シリアル", "Serial"],
                      ["DVI", "DVI"],
                      ["ディスプレイなど", "Màn hình..."],
                      [
                        "コンピュータとディスプレイを接続するインタフェースのひとつ。DVI-D、DVI-I、DVI-Aの3種類があり、DVI-Dはデジタル信号のみ伝送でき、DVI-Iはデジタル信号とアナログ信号の両方を伝送でき、DVI-Aはアナログ信号のみ伝送できる。",
                        "Gồm DVI-D (chỉ số), DVI-I (cả số & tương tự), DVI-A (chỉ tương tự).",
                      ],
                    ],
                    [
                      ["シリアル", "Serial"],
                      ["IEEE1394(アイトリプルイー)", "IEEE 1394"],
                      [
                        "デジタルビデオカメラやDVD-RAMドライブなど",
                        "Máy quay số, ổ DVD...",
                      ],
                      [
                        "映像や音声データなどの再生に適したアイソクロナス転送(データ転送の優先割当てなど)を採用。デイジーチェーン接続で16台(コンピュータを含めると17台)まで、ツリー接続で63台までの周辺機器を接続できる。伝送速度は100Mbps、200Mbps、400Mbpsなど。「FireWire(ファイアワイア)」、「i.Link(アイリンク)」ともいう。ホットプラグ、バスパワー方式に対応。",
                        "Truyền đẳng thời (Isochronous) hợp video/âm thanh. Daisy-chain 16 thiết bị / Tree 63 thiết bị. Còn gọi là FireWire, i.Link.",
                      ],
                    ],
                    [
                      ["シリアル", "Serial"],
                      ["シリアルATA", "Serial ATA (SATA)"],
                      [
                        "内蔵のハードディスクやSSD、DVD-RAMドライブなど",
                        "HDD/SSD gắn trong...",
                      ],
                      [
                        "従来のATAはパラレルであったのに対して、シリアルATAではシリアルインタフェースを採用し、高速伝送を可能にした。「SATA」ともいう。ホットプラグに対応。",
                        "Chuyển từ PATA song song sang truyền nối tiếp tốc độ cao cho ổ cứng gắn trong. Hỗ trợ Hot-plug.",
                      ],
                    ],
                    [
                      ["シリアル", "Serial"],
                      ["RS-232C", "RS-232C"],
                      ["モデムやマウスなど", "Modem, chuột cũ..."],
                      [
                        "以前はPC/AT互換機で標準装備されていたが、現在はレガシーデバイス(古いタイプのデバイス)となっている。",
                        "Trước đây là chuẩn phổ biến, nay là thiết bị cũ (Legacy).",
                      ],
                    ],
                    [
                      ["パラレル", "Parallel"],
                      ["IEEE1284", "IEEE 1284"],
                      ["プリンターなど", "Máy in cũ..."],
                      [
                        "データバス幅は8ビット(1バイト)、ケーブル長は最大5m。現在はレガシーデバイスとなっている。",
                        "Rộng 8 bit (1 byte), cáp tối đa 5m. Nay là thiết bị cũ.",
                      ],
                    ],
                    [
                      ["ワイヤレス", "Wireless"],
                      ["IrDA", "IrDA"],
                      ["ノートPCや携帯端末など", "Laptop, điện thoại cũ..."],
                      [
                        "赤外線を使った通信規格。伝送距離は一般的に2m以内。機器の間に障害物があると、データ転送が阻害される場合がある。「Infrared Data Association」の略。",
                        "Chuẩn hồng ngoại, tầm ngắn ~2m, bị cản bởi vật chắn.",
                      ],
                    ],
                    [
                      ["ワイヤレス", "Wireless"],
                      ["Bluetooth(ブルートゥース)", "Bluetooth"],
                      [
                        "キーボードやマウス、携帯端末など",
                        "Bàn phím, chuột, tai nghe...",
                      ],
                      [
                        "2.4GHzの周波数帯を使用して、半径100m以内の無線通信を行う。機器の間に障害物があっても電波の届く範囲であれば通信でき、伝送速度は最大24Mbps。IrDAに比べて、比較的障害物に強い。",
                        "Băng tần 2.4GHz, bán kính tới 100m, tốc độ tối đa 24Mbps, xuyên vật cản tốt hơn IrDA.",
                      ],
                    ],
                    [
                      ["ワイヤレス", "Wireless"],
                      ["ZigBee(ジグビー)", "ZigBee"],
                      [
                        "テレビのリモコン、エアコンのリモコンなど",
                        "Điều khiển TV, điều hòa, cảm biến...",
                      ],
                      [
                        "2.4GHzの周波数帯を使用して、伝送距離は数10m程度、伝送速度は最大250kbpsの無線通信を行う。Bluetoothに比べて、低速でも伝送距離も短いが、消費電力が少ない。スリープ状態(省電力の待機電源モード)からの復帰時間が短く、ボタンが押されたときだけデータを送るような使い方に適している。また、無線LAN規格のIEEE802.15.4を使用しており、センサーネットワーク(センサーを使って構築するネットワーク)などへの応用も進められている。",
                        "2.4GHz, vài chục mét, tối đa 250kbps. Rất tiết kiệm pin, thức dậy cực nhanh từ Sleep, dùng chuẩn IEEE802.15.4 cho mạng cảm biến IoT.",
                      ],
                    ],
                  ],
                ) +
                P(116) +
                Num(
                  "❷",
                  "入出力制御の方式",
                  "Phương thức điều khiển Nhập/Xuất",
                ) +
                bi(
                  "コンピュータには、様々な周辺機器が接続されています。各周辺機器を効率よく動作させるためには、データの入出力を制御する必要があります。入出力制御の方式には、次のようなものがあります。",
                  "Để các thiết bị ngoại vi hoạt động hiệu quả, cần điều khiển việc nhập xuất dữ liệu theo các phương thức sau:",
                ) +
                Tbl(
                  [
                    ["名称", "Phương thức"],
                    ["説明", "Giải thích"],
                  ],
                  [
                    [
                      ["DMA方式", "DMA (Direct Memory Access)"],
                      [
                        "CPUを介さずに周辺機器へのアクセスを制御し、「DMAコントローラ」という専用の装置によってデータを制御する方式。DMAは、「Direct Memory Access」の略。日本語では「直接記憶アクセス」の意味。",
                        "Không qua CPU, dùng mạch chuyên dụng (DMA Controller) điều khiển truyền trực tiếp giữa thiết bị I/O và bộ nhớ chính.",
                      ],
                    ],
                    [
                      ["チャネル制御方式", "Điều khiển kênh (Channel)"],
                      [
                        "CPUを介さずに周辺機器へのアクセスを制御し、「入出力チャネル」という専用の装置によってデータを制御する方式。主に、汎用コンピュータなどで用いられる。",
                        'Dùng bộ xử lý chuyên dụng "I/O Channel" tự động thực hiện chương trình I/O mà không làm phiền CPU (dùng ở Mainframe).',
                      ],
                    ],
                    [
                      [
                        "プログラム制御方式",
                        "Điều khiển theo chương trình (PIO)",
                      ],
                      [
                        "CPUがデータのやり取りを制御する方式。「PIO」ともいう。CPUの制御に時間がかかるため、その間にほかの処理が遅れてしまう問題が発生する。PIOは、「Program Input/Output」の略。",
                        "CPU trực tiếp đứng ra kiểm soát từng bước truyền I/O nên làm chậm các tác vụ khác của CPU.",
                      ],
                    ],
                  ],
                ) +
                Num(
                  "❸",
                  "デバイスドライバ",
                  "Trình điều khiển thiết bị (Device Driver)",
                ) +
                bi(
                  "「デバイスドライバ」とは、周辺機器を利用できるようにするためのソフトウェアのことです。「ドライバ」ともいいます。新しい周辺機器を接続する際には、適応したデバイスドライバをインストールする必要がありますが、OSやコンピュータの種類に応じたものを用意します。OSと周辺機器が「プラグアンドプレイ」に対応している場合は、周辺機器を接続するだけで自動的にデバイスドライバが組み込まれます。",
                  '"Device Driver" là phần mềm giúp OS giao tiếp và điều khiển thiết bị ngoại vi. Nếu OS và thiết bị hỗ trợ "Plug and Play", chỉ cần cắm vào là Driver tự động được cài đặt.',
                ),
              refs:
                Ref(
                  "システムバス / チップセット / PCI / シリアルvsパラレル",
                  "System Bus / Chipset / PCI / Serial vs Parallel",
                  "システムバスには、フロントサイドバス(FSB：CPUとチップセット間の伝送路)とメモリバス(チップセットと主記憶装置間の伝送路)が含まれる。チップセット：CPUの周辺回路を搭載した半導体集積回路。PCI：「Peripheral Component Interconnect」の略。シリアルバスは同期不要で高速伝送可能。パラレルバスは複数ビット間で同期が必要で高速伝送しにくい。",
                  "FSB nối CPU-Chipset; Memory Bus nối Chipset-RAM. Serial truyền 1 bit không cần đồng bộ giữa nhiều dây nên đạt tốc độ cao hơn Parallel.",
                ) +
                Ref(
                  "バスのアクセスモード / 直流給電 / FPGA / インタフェース / 消費電力",
                  "Access Mode / Cấp nguồn DC / FPGA / Interface / Tiêu thụ điện",
                  "FPGA：「Field Programmable Gate Array」の略。プログラムを書き換えることでICのシミュレーション・機能変更が可能。直流給電：データセンター等では交流⇔直流変換損失を減らすため直流給電が採用されている。",
                  "FPGA là chip lập trình được cấu trúc phần cứng. Cấp nguồn DC trực tiếp ở Data Center giúp giảm tổn thất chuyển đổi AC/DC.",
                ) +
                Ref(
                  "bps / ツリー接続 / ホットプラグ / バスパワー / デイジーチェーン / NFC",
                  "bps / Tree / Hot-plug / Bus-power / Daisy-chain / NFC",
                  "bps：bit per second。ツリー接続：ハブ(USBハブ/リピータハブ)で枝分かれ。ホットプラグ：電源を入れたまま着脱可能。バスパワー：接続ケーブル経由で給電。デイジーチェーン：数珠つなぎ接続(両端にターミネータ)。NFC：「Near Field Communication」(数10cm程度の近距離無線通信、交通系ICカード等、RFIDの一種)。",
                  "Hot-plug: Cắm rút nóng khi máy đang bật. Bus-power: Cấp điện qua cáp kết nối. Daisy-chain: Nối chuỗi hạt cần Terminator ở hai đầu. NFC: Giao tiếp tầm gần ~10cm.",
                ) +
                Ref(
                  "BLE / チャタリング / インストール / プラグアンドプレイ",
                  "BLE / Chattering / Install / Plug & Play",
                  "BLE：「Bluetooth Low Energy」の略。従来電力の1/3程度で動作しボタン電池1つで数年稼働可能。チャタリング：ボタン押下時に数ミリ秒間にON/OFFが複数回発生する現象。プラグアンドプレイ：周辺機器接続時にOSが自動でドライバ追加・設定する機能。",
                  "BLE tiết kiệm điện gấp 3 lần dùng cho cảm biến/đeo tay. Chattering là hiện tượng dội phím khi nhấn nút.",
                ),
            },

            // Spread 8: 2-1-7 I/O Devices (p.117 - p.120)
            {
              main:
                P(117) +
                Sub(
                  "2-1-7 入出力装置",
                  "2-1-7 Thiết bị Nhập/Xuất (I/O Devices)",
                  "s2-1-7",
                ) +
                bi(
                  "「入出力装置」とは、コンピュータに命令やデータを与えたり、結果を表示したりする装置のことです。",
                  "Thiết bị dùng để đưa lệnh/dữ liệu vào máy tính và hiển thị/xuất kết quả ra ngoài.",
                ) +
                Num("❶", "入力装置", "Thiết bị nhập (Input Devices)") +
                bi(
                  "「入力装置」とは、コンピュータに命令やデータを与える装置のことです。人間が扱っているアナログデータをデジタル化し、コンピュータ内部で処理できる形式に変換できます。",
                  "Chuyển đổi thao tác hoặc dữ liệu tương tự (Analog) từ con người thành dữ liệu số (Digital) để máy tính xử lý.",
                ) +
                SubP(
                  "(1) 文字・数字の入力装置",
                  "(1) Thiết bị nhập ký tự & số",
                ) +
                bi(
                  "入力装置として、最も基本的なものが「キーボード」です。キーボード上に配置されているキーを押して、文字や数字、記号などを入力します。",
                  'Cơ bản nhất là "Bàn phím (Keyboard)" để nhập chữ cái, số và ký hiệu.',
                ) +
                SubP(
                  "(2) ポインティングデバイス",
                  "(2) Thiết bị trỏ (Pointing Device)",
                ) +
                bi(
                  "「ポインティングデバイス」とは、画面上の位置情報(座標情報)を入力する装置のことです。",
                  "Thiết bị nhập thông tin vị trí (tọa độ) trên màn hình:",
                ) +
                Tbl(
                  [
                    ["名称", "Thiết bị"],
                    ["説明", "Giải thích"],
                  ],
                  [
                    [
                      ["マウス", "Chuột (Mouse)"],
                      [
                        "机上で、滑らすように動かすことで、画面上のポインタを操作する装置。光学式のタイプやコードレスのタイプなどがある。また、マウスの左右のボタンの間にある「スクロールボタン」で画面の表示を移動することもできる。",
                        "Di chuyển trên bàn để điều khiển con trỏ (quang học, không dây...), có nút cuộn ở giữa.",
                      ],
                    ],
                    [
                      ["トラックボール", "Trackball"],
                      [
                        "ボールを指で回転させることで、アイコンなどの位置情報を入力する装置。",
                        "Xoay viên bi bằng ngón tay để điều khiển tọa độ con trỏ.",
                      ],
                    ],
                    [
                      ["デジタイザ", "Digitizer (Bảng vẽ)"],
                      [
                        "平面上の位置を座標指示器により入力する装置。設計図やイラストなどを入力する。机上で使用できる小型のものを「ペンタブレット」といい、入力には「スタイラスペン」を利用する。",
                        "Bảng nhập tọa độ phẳng dùng cho bản vẽ/minh họa; loại nhỏ để bàn gọi là Pen Tablet dùng kèm bút Stylus.",
                      ],
                    ],
                    [
                      ["タッチパネル", "Màn hình cảm ứng (Touch Panel)"],
                      [
                        "ディスプレイに表示されているアイコンやボタンなどを指などで触れることで、データを入力する装置。銀行のATMや図書館の案内表示などで利用されている。「タッチスクリーン」ともいう。代表的なものに、静電気を利用した静電容量方式がある。",
                        "Chạm ngón tay trực tiếp vào màn hình (ATM, smartphone...); phổ biến là cảm ứng điện dung.",
                      ],
                    ],
                    [
                      ["ジョイスティック", "Joystick (Cần điều khiển)"],
                      [
                        "複数のボタンが付いたスティック(レバー)を前後左右に倒して方向指示を行ったり、ボタンを押したりして操作する装置。主にPCでゲームソフトを利用する場合などに使う。",
                        "Gạt cần nhiều hướng kèm nút bấm, chủ yếu dùng chơi game hoặc điều khiển.",
                      ],
                    ],
                  ],
                ) +
                SubP("(3) 画像入力装置", "(3) Thiết bị nhập hình ảnh") +
                bi(
                  "「画像入力装置」とは、写真や絵などのイメージをコンピュータに入力する装置のことです。「イメージ入力装置」ともいいます。",
                  "Thiết bị đưa hình ảnh, bức vẽ vào máy tính:",
                ) +
                Tbl(
                  [
                    ["名称", "Thiết bị"],
                    ["説明", "Giải thích"],
                  ],
                  [
                    [
                      ["イメージスキャナー", "Máy quét (Image Scanner)"],
                      [
                        "写真、絵、印刷物、手書き文字をデジタルデータとして取り込む装置。フラットベッド型、シートフィーダ型、ハンディ型がある。単に「スキャナー」ともいう。",
                        "Quét ảnh, tài liệu giấy thành dữ liệu số (dạng phẳng Flatbed, nạp giấy Sheet-feed, cầm tay).",
                      ],
                    ],
                    [
                      ["OCR", "OCR"],
                      [
                        "手書き文字や印刷された文字を光学式に読み取る装置。イメージスキャナーで画像を読み取り、OCRソフトで文字として認識する。「光学式文字読取装置」ともいう。「Optical Character Reader」の略。",
                        "Nhận dạng ký tự quang học (chuyển ảnh chữ viết tay/chữ in thành văn bản text).",
                      ],
                    ],
                    [
                      ["OMR", "OMR"],
                      [
                        "マークシート上に、鉛筆などで塗りつぶされたマークの有無を光学式に読み取る装置。「光学式マーク読取装置」ともいう。「Optical Mark Reader」の略。",
                        "Đọc phiếu tô trắc nghiệm (Mark Sheet) bằng quang học.",
                      ],
                    ],
                    [
                      ["デジタルカメラ", "Máy ảnh số (Digital Camera)"],
                      [
                        "通常のカメラと同様に風景や人物などを撮影し、デジタルデータとして取り込む装置。",
                        "Chụp ảnh cảnh vật/con người và lưu trực tiếp thành dữ liệu số.",
                      ],
                    ],
                  ],
                ) +
                P(118) +
                SubP("(4) その他の入力装置", "(4) Các thiết bị nhập khác") +
                Tbl(
                  [
                    ["名称", "Thiết bị"],
                    ["説明", "Giải thích"],
                  ],
                  [
                    [
                      ["音声入力装置", "Thiết bị nhập âm thanh"],
                      [
                        "マイクを利用し、音声でコンピュータを操作したり、データを入力したりする装置。",
                        "Dùng micro để ra lệnh bằng giọng nói hoặc nhập âm thanh.",
                      ],
                    ],
                    [
                      ["生体認証装置", "Thiết bị sinh trắc học"],
                      [
                        "手指の紋様や静脈のパターンなどを読み取る装置。建物の出入り口や銀行のATM、携帯端末などの利用者認証として利用されている。",
                        "Đọc vân tay, tĩnh mạch, mống mắt để xác thực người dùng.",
                      ],
                    ],
                    [
                      ["バーコード読取装置", "Máy quét mã vạch"],
                      [
                        "商品などに付けられたバーコードを光学式に読み取る装置。POS端末の入力装置として利用されている。据え置き型やハンディ型がある。「バーコードリーダー」ともいう。",
                        "Đọc mã vạch trên hàng hóa tại quầy POS.",
                      ],
                    ],
                    [
                      ["磁気カード読取装置", "Đầu đọc thẻ từ"],
                      [
                        "クレジットカードやキャッシュカードなどの磁気が貼ってある部分の情報を読み取る装置。",
                        "Đọc thông tin dải từ trên thẻ tín dụng, thẻ ATM.",
                      ],
                    ],
                    [
                      ["ICカード読取装置", "Đầu đọc thẻ IC"],
                      [
                        "クレジットカードやキャッシュカードなどのICチップ(半導体集積回路)の情報を読み取る装置。",
                        "Đọc thông tin trong chip bán dẫn gắn trên thẻ IC.",
                      ],
                    ],
                  ],
                ) +
                Num("❷", "出力装置", "Thiết bị xuất (Output Devices)") +
                bi(
                  "「出力装置」とは、コンピュータで処理した結果を表示する装置のことで、コンピュータ内部で扱っていたデジタルデータをアナログ化し、人間に理解しやすい形式に変換できます。",
                  "Hiển thị kết quả xử lý, chuyển dữ liệu số bên trong máy tính sang dạng con người dễ tiếp nhận.",
                ) +
                SubP("(1) ディスプレイ", "(1) Màn hình (Display)") +
                bi(
                  "「ディスプレイ」とは、CPUで処理された内容を画面に表示する装置のことです。",
                  "Hiển thị nội dung đã xử lý lên màn hình:",
                ) +
                Tbl(
                  [
                    ["名称", "Loại màn hình"],
                    ["説明", "Giải thích"],
                  ],
                  [
                    [
                      ["液晶ディスプレイ", "Màn hình tinh thể lỏng (LCD)"],
                      [
                        "液晶を使用した装置。液晶に電圧をかけると光の透過性が変化する性質を利用して表示する。液晶パネルの構造により「TFT方式」や「DSTN方式」、「STN方式」がある。",
                        "Dùng tính chất đổi độ xuyên sáng của tinh thể lỏng khi đặt điện áp. Gồm TFT, DSTN, STN.",
                      ],
                    ],
                    [
                      ["有機ELディスプレイ", "Màn hình OLED (Organic EL)"],
                      [
                        "低電圧駆動、低消費電力の装置。電圧を加えて自ら発光するため、バックライトが不要。発光体にジアミンやアントラセンなどの有機体を利用することから、有機ELと呼ばれる。ELは、「Electro-Luminescence」の略。",
                        "Điện áp thấp, tiết kiệm điện, điểm ảnh tự phát sáng nên không cần đèn nền (Backlight).",
                      ],
                    ],
                  ],
                ) +
                P(119) +
                bi(
                  "<b>●ディスプレイの解像度</b><br>ディスプレイの「解像度」とは、画面表示の精細さを表します。画面に表示できる横と縦のドット(点)の数で表し、解像度を高くすると表示できる情報量は多くなり、文字や画像は縮小されます。「ドット」とは、ディスプレイ上の点のこと で、画像の最小単位を表します。「ピクセル」、「画素」ともいいます。",
                  "<b>● Độ phân giải màn hình</b>: Biểu thị độ sắc nét bằng số điểm ảnh (Dot / Pixel) theo chiều ngang × chiều dọc. Độ phân giải càng cao hiển thị được càng nhiều thông tin.",
                ) +
                Tbl(
                  [
                    ["名称", "Chuẩn"],
                    ["解像度(横×縦)", "Độ phân giải (Ngang × Dọc)"],
                    ["表示色", "Số màu hiển thị"],
                  ],
                  [
                    [
                      ["VGA", "VGA"],
                      ["640×480ドット", "640×480"],
                      ["16色", "16 màu"],
                    ],
                    [
                      ["SVGA", "SVGA"],
                      ["800×600ドット", "800×600"],
                      ["256色〜約1,677万色", "256 ~ ~16.77 triệu màu"],
                    ],
                    [
                      ["XGA", "XGA"],
                      ["1024×768ドット", "1024×768"],
                      ["約1,677万色", "~16.77 triệu màu"],
                    ],
                    [
                      ["SXGA", "SXGA"],
                      ["1280×1024ドット", "1280×1024"],
                      ["—", "—"],
                    ],
                    [
                      ["UXGA", "UXGA"],
                      ["1600×1200ドット", "1600×1200"],
                      ["—", "—"],
                    ],
                    [
                      ["FHD(フルHD)", "FHD (Full HD)"],
                      ["1920×1080ドット", "1920×1080"],
                      ["—", "—"],
                    ],
                    [
                      ["WUXGA", "WUXGA"],
                      ["1920×1200ドット", "1920×1200"],
                      ["—", "—"],
                    ],
                    [
                      ["WQHD", "WQHD"],
                      ["2560×1440ドット", "2560×1440"],
                      ["—", "—"],
                    ],
                    [
                      ["QFHD(4K)", "QFHD (4K)"],
                      ["3840×2160ドット", "3840×2160"],
                      ["—", "—"],
                    ],
                  ],
                ) +
                bi(
                  "<b>●ビデオメモリ容量の計算</b><br>ディスプレイにデータを表示するために使うメモリのことを「ビデオメモリ」といいます。ビデオメモリは、「VRAM」ともいいます。ビデオメモリの容量によってディスプレイに表示可能な解像度や色数が異なります。したがって、解像度が高い、あるいは一度に表示できる色数が多いほど、必要なビデオメモリの容量は大きくなります。",
                  "<b>● Tính dung lượng bộ nhớ video (VRAM)</b>: Độ phân giải và số màu càng cao thì dung lượng VRAM cần thiết càng lớn.",
                ) +
                Formula(
                  "表示に必要なビデオメモリの容量",
                  "Công thức tính dung lượng VRAM",
                  "横のドット数 × 縦のドット数 × 1ドット当たりに必要な色のビット数",
                  "Số điểm ngang × Số điểm dọc × Số bit màu trên 1 điểm",
                ) +
                Tbl(
                  [
                    ["表示色", "Số màu"],
                    ["1ドット当たりに必要な色のビット数", "Số bit cho 1 pixel"],
                  ],
                  [
                    [
                      ["16色", "16 màu"],
                      [
                        "4ビット＝2⁴(16通りの色コードを割り当てられる)",
                        "4 bit (= 2⁴ mã màu)",
                      ],
                    ],
                    [
                      ["256色", "256 màu"],
                      [
                        "8ビット＝2⁸(256通りの色コードを割り当てられる)",
                        "8 bit (= 2⁸ mã màu)",
                      ],
                    ],
                    [
                      ["65,536色", "65,536 màu"],
                      [
                        "16ビット＝2¹⁶(65,536通りの色コードを割り当てられる)",
                        "16 bit (= 2¹⁶ mã màu)",
                      ],
                    ],
                    [
                      ["約1,677万色", "~16.77 triệu màu"],
                      [
                        "24ビット＝2²⁴(約1,677万通りの色コードを割り当てられる)",
                        "24 bit (= 2²⁴ mã màu)",
                      ],
                    ],
                  ],
                ) +
                Ex(
                  "UXGA(1600×1200ドット)の解像度で約1,677万色を表示する場合に必要なVRAM容量はいくらか。<br>1600ドット×1200ドット×24ビット ＝ 46,080,000ビット<br>46,080,000ビット÷8(ビット/バイト) ＝ 5,760,000バイト<br>したがって、5,760,000バイト以上のVRAM容量が必要になる。",
                  "UXGA (1600×1200), ~16.77 triệu màu (24 bit) → 1600 × 1200 × 24 = 46,080,000 bit ÷ 8 = 5,760,000 Byte.",
                ) +
                P(120) +
                SubP("(2) プリンター", "(2) Máy in (Printer)") +
                bi(
                  "「プリンター」とは、コンピュータで作成したデータを印刷する装置のことです。プリンターには、次のようなものがあります。",
                  "Thiết bị in dữ liệu tạo từ máy tính ra giấy:",
                ) +
                Tbl(
                  [
                    ["名称", "Loại máy in"],
                    ["説明", "Giải thích"],
                  ],
                  [
                    [
                      ["インクジェットプリンター", "Máy in phun (Inkjet)"],
                      [
                        "ノズルの先から霧状にインクを用紙に吹き付けて印刷する装置。安価でカラー印刷も美しくできることから個人向けプリンターの主流である。",
                        "Phun mực dạng sương từ đầu phun lên giấy. Rẻ, in màu đẹp nên phổ biến cho cá nhân.",
                      ],
                    ],
                    [
                      ["レーザープリンター", "Máy in Laser"],
                      [
                        "レーザー光と静電気の作用でトナーを用紙に付着させることで印刷する装置。印刷は高速で品質も高く、オフィスで利用されるプリンターの主流である。",
                        "Dùng tia laser và tĩnh điện gắn mực bột (toner) lên giấy. Tốc độ nhanh, chất lượng cao, phổ biến ở văn phòng.",
                      ],
                    ],
                    [
                      ["プロッター", "Máy vẽ (Plotter)"],
                      [
                        "設計図などの図形を印刷する装置。CADなどで作成された製図を印刷するのに用いる。",
                        "In bản vẽ kỹ thuật khổ lớn tạo từ phần mềm CAD.",
                      ],
                    ],
                  ],
                ) +
                SubP("(3) その他の出力装置", "(3) Các thiết bị xuất khác") +
                Tbl(
                  [
                    ["名称", "Thiết bị"],
                    ["説明", "Giải thích"],
                  ],
                  [
                    [
                      ["プロジェクター", "Máy chiếu (Projector)"],
                      [
                        "コンピュータやテレビなどの画像を、スクリーンに拡大して映写する装置。",
                        "Phóng đại hình ảnh từ máy tính/TV chiếu lên màn hình lớn.",
                      ],
                    ],
                    [
                      ["音声出力装置", "Thiết bị xuất âm thanh"],
                      [
                        "コンピュータによって音声を人工的に作り出す装置。",
                        "Tạo và phát ra âm thanh/giọng nói từ máy tính (loa, tổng hợp giọng nói).",
                      ],
                    ],
                    [
                      ["3Dプリンター", "Máy in 3D"],
                      [
                        "3次元CADや3次元スキャナーなどで作成した3次元のデータをもとに、立体的な造形物を作成する装置。製造業を中心に建築・医療・教育など幅広い分野で利用されている。",
                        "Tạo vật thể khối 3 chiều từ dữ liệu CAD 3D, dùng trong sản xuất, kiến trúc, y tế, giáo dục.",
                      ],
                    ],
                  ],
                ),
              refs:
                Ref(
                  "A/Dコンバータ / スタイラスペン",
                  "Bộ chuyển đổi A/D / Bút Stylus",
                  "A/Dコンバータ：アナログの信号からデジタルの信号へ変換する装置のこと。<br>スタイラスペン：ペン型の入力装置のこと。ペンタブレットや携帯端末で図形や文字を入力するときに使う。",
                  "A/D Converter chuyển tín hiệu tương tự sang số. Bút Stylus dùng nhập nét vẽ/chữ trên Pen Tablet hoặc thiết bị di động.",
                ) +
                Ref(
                  "生体認証 / D/Aコンバータ",
                  "Sinh trắc học / Bộ chuyển đổi D/A",
                  "生体認証：本人の固有の身体的特徴(指紋や静脈など)や行動的特徴(筆跡など)を使って、本人の正当性を識別する照合技術のこと。「バイオメトリクス認証」ともいう。<br>D/Aコンバータ：デジタルの信号からアナログの信号へ変換する装置のこと。",
                  "Biometrics: Xác thực dựa trên đặc điểm sinh học (vân tay, tĩnh mạch) hoặc hành vi (chữ ký). D/A Converter chuyển số sang tương tự.",
                ) +
                Ref(
                  "インタレース表示 / ノンインタレース表示",
                  "Hiển thị xen kẽ / Không xen kẽ",
                  "インタレース表示：画像の走査を2回に分けて、2回目の走査ではじめて1枚の完成した画像を表示する方法。高性能で画面のちらつきが少ない。<br>ノンインタレース表示：1回の走査で画像を表示する方法のこと。コンピュータのディスプレイで採用されている。",
                  "Interlaced quét 2 lần tạo 1 khung hình; Non-interlaced quét 1 lần toàn khung (dùng ở màn hình máy tính).",
                ) +
                Ref(
                  "TFT方式 / DSTN方式 / STN方式",
                  "Công nghệ màn hình TFT / DSTN / STN",
                  "TFT方式(Thin Film Transistor)：視野角が広く、表示速度が速い、表示が明るいのが特徴。<br>DSTN方式(Dual scan Super Twisted Nematic)：STN方式の表示速度とコントラストを改良したもの。TFT方式と比べると性能は劣る。<br>STN方式(Super Twisted Nematic)：初期の液晶ディスプレイの方式。視野角が狭い、表示速度が遅い、表示が暗いなどのデメリットがある。",
                  "TFT có góc nhìn rộng, tốc độ nhanh, sáng rõ hơn hẳn DSTN và STN.",
                ) +
                Ref(
                  "dpi / VRAM / グラフィックアクセラレータボード",
                  "dpi / VRAM / Card đồ họa",
                  "dpi(dot per inch)：1インチ(約2.5cm)当たりのドット数を表す。数値が高いほど精細である。<br>VRAM：「Video RAM」の略。<br>グラフィックアクセラレータボード：画像処理を高速にするための拡張ボードのこと。画像処理専用のCPUと、ディスプレイに表示するための画像データを一時的に記憶するVRAMを搭載している。",
                  "dpi đo mật độ điểm ảnh trên 1 inch. Card đồ họa chứa GPU chuyên xử lý ảnh và VRAM.",
                ) +
                Ref(
                  "印刷単位・印字方法による分類 / 電子ペーパー",
                  "Phân loại máy in / Giấy điện tử (E-Paper)",
                  "<b>印刷単位</b>：ページプリンター(1ページ一括)／ラインプリンター(1行ずつ)／シリアルプリンター(1文字ずつ)。<br><b>印字方法</b>：インパクトプリンター(印字部を用紙に打ち付ける)／ノンインパクトプリンター(衝撃を利用せず熱・静電気・インク噴射等で印刷)。<br><b>電子ペーパー</b>：10分の数ミリ程度の紙のように扱える薄型ディスプレイ。いったん表示すれば電源を消費しないで表示内容を保持できる。折り曲げ可能なものもある。",
                  "Máy in chia theo đơn vị in (Trang/Dòng/Ký tự) và phương pháp (Impact gõ cơ học vs Non-impact không va chạm). E-paper siêu mỏng, giữ hình ảnh không cần cấp điện liên tục.",
                ),
            },
          ],
          quizId: "quiz2_1",
        },

        // -------------------- SECTION 2-2 --------------------
        {
          id: "s2-2",
          num: "2-2",
          tj: "システム構成要素",
          tv: "Các thành phần cấu tạo hệ thống",
          spreads: [
            // Spread 9: 2-2-1 (p.121 - p.124)
            {
              main:
                P(121) +
                Sub(
                  "2-2-1 システムの構成",
                  "2-2-1 Cấu trúc hệ thống",
                  "s2-2-1",
                ) +
                bi(
                  "「システム」とは、コンピュータを利用して業務活動を行うときの仕組みのことです。システムは、使用するコンピュータの種類や処理形態などによって分類されます。システムを開発するには、目的に合わせた構成を選択します。",
                  '"Hệ thống (System)" là cơ chế vận hành nghiệp vụ bằng máy tính. Khi phát triển hệ thống, cần chọn cấu trúc phù hợp với mục đích.',
                ) +
                Num(
                  "❶",
                  "システムの処理形態",
                  "Các hình thái xử lý của hệ thống",
                ) +
                bi(
                  "システムの処理形態には、次のようなものがあります。",
                  "Các hình thái xử lý hệ thống gồm:",
                ) +
                SubP("(1) バッチ処理", "(1) Xử lý theo lô (Batch Processing)") +
                bi(
                  "「バッチ処理」とは、データを一定期間蓄積したあと、一括で処理する形態のことです。バッチ処理を開始する時間を設定するだけで自動的に行われるため、普段コンピュータが使われていない時間などを活用できます。給与計算などの事務処理に利用します。",
                  "Tích lũy dữ liệu trong một khoảng thời gian rồi xử lý hàng loạt một lần. Tự động chạy theo giờ cài đặt (tận dụng thời gian máy rảnh ban đêm), dùng cho tính lương...",
                ) +
                SubP(
                  "(2) トランザクション処理",
                  "(2) Xử lý giao dịch (Transaction Processing)",
                ) +
                bi(
                  "「トランザクション処理」とは、データベースを使用するシステムで、関連する処理をひとつにまとめて処理する形態のことです。このひとつにまとめた処理の単位を「トランザクション」といいます。<br>例えば、銀行口座のデータベースなどで出金と入金の処理を行う場合、一方だけが成功した状態では入出金のバランスが崩れます。このような場合は、出金と入金をひとつのトランザクションとして扱うことで、出金と入金の両方が成功したときだけ全体が成功したと評価し、入出金処理を更新します。",
                  "Gom các xử lý liên quan thành một khối thống nhất (gọi là Transaction). Ví dụ chuyển khoản gồm rút tiền & nạp tiền: chỉ khi cả hai đều thành công mới cập nhật toàn bộ, nếu một bước lỗi sẽ hủy bỏ để đảm bảo toàn vẹn.",
                ) +
                SubP(
                  "(3) リアルタイム処理",
                  "(3) Xử lý thời gian thực (Real-time Processing)",
                ) +
                bi(
                  "「リアルタイム処理」とは、処理要求が発生した時点で即時に処理する形態のことです。銀行のATMや列車の座席予約など、オンラインシステムと組み合わせて利用する「オンラインリアルタイム処理」があります。",
                  "Xử lý ngay lập tức tại thời điểm phát sinh yêu cầu (VD: ATM ngân hàng, đặt vé tàu trực tuyến).",
                ) +
                SubP(
                  "(4) 対話型処理",
                  "(4) Xử lý tương tác (Interactive Processing)",
                ) +
                bi(
                  "「対話型処理」とは、利用者とコンピュータがディスプレイを通して、対話しているように相互に処理を行う形態のことです。利用者はディスプレイを通して、コンピュータから要求された操作を返し、あたかも対話しているように相互に処理を行います。",
                  "Người dùng và máy tính trao đổi qua lại liên tục thông qua màn hình.",
                ) +
                P(122) +
                Num(
                  "❷",
                  "集中処理と分散処理",
                  "Xử lý tập trung và Xử lý phân tán",
                ) +
                bi(
                  "システムで行う処理は、処理するコンピュータの台数によって、次のように分類できます。",
                  "Theo số lượng máy tính tham gia xử lý, chia thành:",
                ) +
                SubP(
                  "(1) 集中処理",
                  "(1) Xử lý tập trung (Centralized Processing)",
                ) +
                bi(
                  "「集中処理」とは、1台のコンピュータ(ホストコンピュータ)ですべての処理を行う形態のことで、「オンラインシステム」で利用されます。集中処理の特徴には、次のようなものがあります。",
                  "1 máy tính trung tâm (Host) thực hiện mọi xử lý.",
                ) +
                RedBox([
                  [
                    "1台で管理するため、設備や人員を集中できる。",
                    "Quản lý trên 1 máy nên tập trung được thiết bị và nhân lực.",
                  ],
                  [
                    "運用管理やセキュリティ管理、保守が行いやすい。",
                    "Dễ vận hành, quản lý bảo mật và bảo trì.",
                  ],
                  [
                    "処理をしているコンピュータが故障するとシステム全体が停止する。",
                    "Nếu máy tính trung tâm bị hỏng, toàn bộ hệ thống ngừng hoạt động.",
                  ],
                ]) +
                SubP(
                  "(2) 分散処理",
                  "(2) Xử lý phân tán (Distributed Processing)",
                ) +
                bi(
                  "「分散処理」とは、ネットワークに接続されている複数のコンピュータで処理を分担して行う形態のことで、「クライアントサーバシステム」で利用されます。分散処理の特徴には、次のようなものがあります。",
                  "Nhiều máy tính kết nối mạng chia nhau đảm nhận xử lý (dùng trong Client-Server).",
                ) +
                RedBox([
                  ["機能の拡張が容易である。", "Dễ dàng mở rộng chức năng."],
                  [
                    "1台のコンピュータが故障してもシステム全体は停止しない。",
                    "1 máy hỏng thì toàn hệ thống vẫn không bị tê liệt hoàn toàn.",
                  ],
                  [
                    "処理をしているコンピュータが複数台あるため、運用管理、セキュリティ管理、保守が複雑になる。",
                    "Vì có nhiều máy nên việc vận hành, bảo mật và bảo trì phức tạp hơn.",
                  ],
                  [
                    "異常が発生した場合、発生した場所を特定するのが困難である。",
                    "Khi có sự cố, khó xác định vị trí phát sinh lỗi.",
                  ],
                ]) +
                bi(
                  "分散処理をハードウェア的な構成で考えた場合、「水平分散」と「垂直分散」に分類できます。<br><b>●水平分散</b>：「水平分散」とは、コンピュータを対等の立場で結び付けて処理を分散させる処理形態のことです。<br><b>●垂直分散</b>：「垂直分散」とは、コンピュータを階層的に結び付けて機能を分散させる処理形態のことです。",
                  "<b>● Phân tán ngang (Horizontal)</b>: Liên kết các máy tính ở vị thế bình đẳng nhau để chia tải. <b>● Phân tán dọc (Vertical)</b>: Liên kết phân cấp (trên-dưới) để phân chia chức năng.",
                ) +
                Num("❸", "システムの構成", "Các mô hình cấu hình hệ thống") +
                bi(
                  "代表的なシステムの構成には、次のようなものがあります。",
                  "Các mô hình cấu hình tiêu biểu:",
                ) +
                SubP("(1) デュアルシステム", "(1) Hệ thống Kép (Dual System)") +
                bi(
                  "「デュアルシステム」とは、同じ構成を持つ2組のシステムが同一の処理を同時に行い、処理結果に誤りがないかなどを照合(クロスチェック)しながら処理を行うシステムのことです。一方に障害が発生した場合は、障害が発生したシステムを切り離し、もう一方のシステムで処理を継続します。",
                  "2 hệ thống giống hệt nhau chạy CÙNG một tác vụ đồng thời rồi đối chiếu (Cross-check) kết quả. Nếu 1 bên lỗi sẽ tách ra và bên còn lại tiếp tục chạy (độ tin cậy cực cao).",
                ) +
                P(123) +
                SubP(
                  "(2) デュプレックスシステム",
                  "(2) Hệ thống Dự phòng (Duplex System)",
                ) +
                bi(
                  "「デュプレックスシステム」とは、システムを2組用意して、一方を主系(現用系)、もう一方を従系(待機系)として利用し、通常は主系で処理を行うシステムのことです。主系に障害が発生した場合は、主系で行っている処理を従系に切り替えて処理を継続します。「待機冗長化方式」ともいいます。",
                  "Chuẩn bị 2 hệ thống: 1 Hệ chính (Active) chạy tác vụ chính, 1 Hệ phụ (Standby) chờ sẵn. Khi hệ chính hỏng sẽ chuyển sang hệ phụ tiếp tục xử lý.",
                ) +
                SubP(
                  "(3) ロードシェアリングシステム",
                  "(3) Hệ thống Chia tải (Load Sharing System)",
                ) +
                bi(
                  "「ロードシェアリングシステム」とは、同じ構成を持つシステムを複数用意し、処理を分担することで、負荷を分散するシステムのことです。「ロードシェアシステム」、「負荷分散システム」ともいいます。",
                  "Dùng nhiều hệ thống giống nhau cùng hoạt động để chia sẻ công việc và phân tán tải.",
                ) +
                P(124) +
                SubP("(4) その他のシステム", "(4) Các mô hình hệ thống khác") +
                bi(
                  "<b>●仮想化</b>：「仮想化」とは、1台のコンピュータに、複数の仮想的なコンピュータを動作させるための技術のことです。1台のコンピュータを論理的に分割し、それぞれに異なるOSやアプリケーションソフトウェアを動作させることによって、あたかも複数のコンピュータが同時に稼働しているように見せることができます。ハードウェア資源を有効に利用できるため、ハードウェアの購入費用削減、保守費用削減、消費電力削減などのメリットがあります。なお、1台のコンピュータに、複数の仮想的なサーバを動作させるための技術のことを「サーバ仮想化」といいます。",
                  "<b>● Ảo hóa (Virtualization)</b>: Chia logic 1 máy vật lý thành nhiều máy ảo chạy các OS/ứng dụng khác nhau, tiết kiệm chi phí mua sắm, bảo trì và điện năng.",
                ) +
                bi(
                  "<b>●VDI</b>：デスクトップ環境を仮想化する場合は、OSやアプリケーションソフトウェアなどはすべてサーバ上で動作させて、利用者の端末には画面を表示する機能と入力操作に必要な機能(キーボードやマウスなど)だけを用意します。この仕組みのことを「VDI」といいます。",
                  "<b>● VDI</b>: Ảo hóa môi trường desktop; mọi OS/app chạy trên Server, máy người dùng chỉ nhận hình ảnh hiển thị và gửi thao tác phím/chuột.",
                ) +
                bi(
                  "<b>●クラウドコンピューティング</b>：「クラウドコンピューティング」とは、ユーザが必要最低限の機器構成でインターネットを通じてサービスを受ける仕組みのことです。代表的なものには、インターネットを利用してソフトウェアの必要な機能だけを利用できる「SaaS」や、オンラインストレージなど仮想ハードウェアを利用できる「IaaS」などがあります。クラウドコンピューティングのクラウドは雲(Cloud)のことであり、ソフトウェアやデータの場所を意識することなく、雲の上からサービスが利用できるようなことを表しています。",
                  "<b>● Điện toán đám mây (Cloud Computing)</b>: Nhận dịch vụ qua Internet với thiết bị tối thiểu, như SaaS (dùng phần mềm), IaaS (thuê hạ tầng ảo).",
                ) +
                bi(
                  "<b>●エッジコンピューティング</b>：「エッジコンピューティング」とは、IoTデバイスの近くにサーバを分散配置するシステム形態のことです。「ネットワークの周辺部(エッジ)で処理する」という意味から、このように名付けられました。通常、IoTデバイスなどは収集した情報をクラウドサーバに送信します。しかし、クラウドサーバへの処理が集中し、IoTシステム全体の処理が遅延するという問題を解決するために、処理の一部をIoTデバイスに近い場所に配置した「エッジ」と呼ばれるサーバに任せます。IoTデバイス群の近くにエッジ(サーバ)を配置することによって、クラウドサーバの負荷低減と、IoTシステム全体のリアルタイム性を向上させることが可能となります。",
                  "<b>● Điện toán biên (Edge Computing)</b>: Đặt máy chủ phân tán gần thiết bị IoT để xử lý tại chỗ một phần dữ liệu, giảm tải cho Cloud và tăng tính thời gian thực.",
                ) +
                bi(
                  "<b>●バックアップサイト</b>：「バックアップサイト」とは、コンピュータやストレージ(ハードディスクやSSDなど)の障害によって、データやプログラムが破損した場合に備えて、データまたはシステムをコピーしておく場所(システム)のことです。バックアップの対象となるデータまたはシステムは、物理的に離れた補助記憶装置にバックアップを行うことで、万一の場合に備えることができます。",
                  "<b>● Backup Site</b>: Cơ sở/hệ thống dự phòng ở vị trí vật lý tách biệt để sao lưu dữ liệu hoặc hệ thống phòng trường hợp thảm họa.",
                ),
              refs:
                Ref(
                  "オンラインシステム / ハード＆ソフトリアルタイム",
                  "Online / Hard & Soft Real-time",
                  "オンラインシステム：コンピュータ同士を通信回線などで接続して処理するシステム構成。<br>●ハードリアルタイムシステム：障害時に致命的ダメージを受け復旧不可能(エアバッグ制御等)。<br>●ソフトリアルタイムシステム：遅延程度で致命的でなく復旧可能(ATM、座席予約等)。",
                  "Hard Real-time: Trễ là hỏng nặng/nguy hiểm (túi khí ô tô). Soft Real-time: Chỉ gây trễ và khôi phục được (ATM, đặt vé).",
                ) +
                Ref(
                  "クライアントサーバ / ミッションクリティカル",
                  "Client-Server / Mission Critical",
                  "クライアントサーバシステム：→「2-2-1 4」。ミッションクリティカルシステム：システムに障害が発生した場合、企業活動や社会に重大な影響を及ぼすシステムのこと。",
                  "Mission Critical: Hệ thống mà nếu lỗi sẽ gây ảnh hưởng nghiêm trọng tới doanh nghiệp hoặc xã hội.",
                ) +
                Ref(
                  "主系と従系の扱い / 冗長化 / マルチプロセッサ / ロードバランサ",
                  "Active-Standby / Dự phòng / Đa xử lý / Cân bằng tải",
                  "●コールドスタンバイシステム：通常、従系ではバッチ処理など別処理を行い、障害時に切り替える。<br>●ホットスタンバイシステム：従系を常に主系と同じ状態で待機させ、障害時に迅速に切り替える。<br>冗長化：必要以上に多く機材を設置し信頼性を高めること。ロードバランサ：負荷を分散する通信制御装置。",
                  "Cold Standby: Hệ phụ làm việc khác khi bình thường nên chuyển đổi chậm hơn. Hot Standby: Hệ phụ đồng bộ sẵn sàng chuyển tức thì.",
                ) +
                Ref(
                  "ライブマイグレーション / VDI / SaaS・IaaS / IoT",
                  "Live Migration / VDI / SaaS-IaaS / IoT",
                  "ライブマイグレーション：稼働中の仮想化サーバを停止させず別ハードウェアへ移動する技術。VDI：「Virtual Desktop Infrastructure」。SaaS/IaaS：→「7-1-4 2」。IoT：→「8-3-5 1」。",
                  "Live Migration di chuyển máy ảo đang chạy sang máy vật lý khác mà không làm gián đoạn dịch vụ.",
                ) +
                Ref(
                  "ホットサイト／ウォームサイト／コールドサイト",
                  "Hot / Warm / Cold Site",
                  "ホットサイト：主系と同等のサーバを用意し常に稼働・データ同期し即時切替可能。コールドサイト：障害時にバックアップをインストールし稼働させる待機サイト。ウォームサイト：その中間(稼働状態だがデータ同期なし)。",
                  "Hot Site (đồng bộ sẵn, chạy ngay), Warm Site (có sẵn máy nhưng chưa đồng bộ dữ liệu mới nhất), Cold Site (chỉ có mặt bằng/hạ tầng cơ bản).",
                ),
            },

            // Spread 10: 2-2-1 (4)-(7) (p.125 - p.129)
            {
              main:
                P(125) +
                bi(
                  "<b>●グリッドコンピューティング</b>：「グリッドコンピューティング」とは、複数のコンピュータをネットワークで接続し、それぞれのコンピュータで並列処理を行うことによって、仮想的に高性能なひとつのコンピュータとして利用することです。自然現象や生物構造の解析など高度な高速演算が求められる分野において、複数のコンピュータで並列処理を行うことで、高速に大量の処理が可能になります。",
                  "<b>● Grid Computing</b>: Kết nối nhiều máy tính qua mạng để chạy song song, tạo thành một siêu máy tính ảo giải quyết các bài toán tính toán khoa học khổng lồ.",
                ) +
                Num(
                  "❹",
                  "クライアントサーバシステム",
                  "Hệ thống Khách - Chủ (Client-Server System)",
                ) +
                bi(
                  "「クライアントサーバシステム」とは、ネットワークに接続されたコンピュータにサービスを提供する「サーバ」と、サーバにサービスを要求する「クライアント」に役割分担して構成するシステムのことです。",
                  'Hệ thống phân chia vai trò giữa "Server" (cung cấp dịch vụ) và "Client" (yêu cầu dịch vụ) qua mạng.',
                ) +
                SubP(
                  "(1) クライアントサーバシステムの特徴",
                  "(1) Đặc điểm hệ thống Client-Server",
                ) +
                Tbl(
                  [
                    ["特徴", "Đặc điểm"],
                    ["説明", "Giải thích"],
                  ],
                  [
                    [
                      ["システムにかかる負荷の軽減", "Giảm tải hệ thống"],
                      [
                        "クライアントとサーバがそれぞれ役割分担(処理を分散)することでシステムの負荷が軽減できる。",
                        "Client và Server chia sẻ xử lý giúp giảm tải.",
                      ],
                    ],
                    [
                      ["導入コストの軽減", "Giảm chi phí đầu tư"],
                      [
                        "ハードウェア資源(プリンターやストレージなど)を共有して利用することで、導入コストの軽減が図れる。",
                        "Dùng chung máy in, kho lưu trữ giúp tiết kiệm chi phí.",
                      ],
                    ],
                    [
                      ["作業の効率化", "Nâng cao hiệu suất"],
                      [
                        "ソフトウェア資源(ファイルなど)を共有して利用することで、必要なデータを必要なときに取り出して処理を行えるため、作業の効率化が図れる。",
                        "Chia sẻ dữ liệu/tệp dùng chung bất cứ lúc nào.",
                      ],
                    ],
                    [
                      ["システムの拡張が容易", "Dễ mở rộng"],
                      [
                        "サーバやクライアントの追加が容易である。",
                        "Dễ dàng thêm Server hoặc Client mới.",
                      ],
                    ],
                    [
                      ["システム管理の複雑化", "Quản lý phức tạp hơn"],
                      [
                        "サーバやクライアントごとにハードウェアやソフトウェア資源を管理する必要があるため、システムの規模が大きくなるほど複雑になる。また、問題が発生した場合の原因や責任の切り分けが難しい。",
                        "Quy mô lớn sẽ khó quản lý tài nguyên từng máy và khó khoanh vùng nguyên nhân khi lỗi.",
                      ],
                    ],
                  ],
                ) +
                P(126) +
                SubP("(2) サーバの種類", "(2) Các loại máy chủ (Server)") +
                Tbl(
                  [
                    ["名称", "Loại Server"],
                    ["説明", "Giải thích"],
                  ],
                  [
                    [
                      ["データベースサーバ", "Database Server"],
                      [
                        "データベース管理システム(DBMS)を持ったサーバ。すべてのクライアントがデータベースに直接接続されているのと同じ環境を実現できる。データベースサーバは、クライアントの要求に従って大量データの検索や集計、並べ替えなどの処理を行い、結果だけをクライアントに返す。",
                        "Chứa DBMS, xử lý truy vấn/tổng hợp dữ liệu lớn và chỉ trả kết quả cho Client.",
                      ],
                    ],
                    [
                      ["アプリケーションサーバ", "Application Server"],
                      [
                        "アプリケーションソフトウェアを実行するサーバ。各クライアントは、アプリケーションサーバに対して処理を要求する。また、アプリケーションソフトウェアを一元管理しているので、アプリケーションソフトウェアの更新を効率的に行うことができる。",
                        "Chạy logic phần mềm ứng dụng và quản lý tập trung việc cập nhật.",
                      ],
                    ],
                    [
                      ["Webサーバ", "Web Server"],
                      [
                        "クライアント(Webブラウザ)からの要求に対して、コンテンツ(HTMLファイルや画像など)の表示を提供するサーバ。",
                        "Cung cấp trang HTML, hình ảnh theo yêu cầu của trình duyệt Web.",
                      ],
                    ],
                    [
                      ["ファイルサーバ", "File Server"],
                      [
                        "ファイルを一括管理するサーバ。各クライアントは、ファイルサーバのファイルを共有することで情報を有効活用できる。",
                        "Lưu trữ và chia sẻ tệp tập trung cho các Client.",
                      ],
                    ],
                    [
                      ["プリントサーバ", "Print Server"],
                      [
                        "プリンターを管理、制御するサーバ。各クライアントの印刷データは、一度プリントサーバに保存され(スプーリング)、印刷待ち行列(キュー)に登録されたあと、順番に印刷される。",
                        "Quản lý máy in; lưu tạm dữ liệu in (Spooling) vào hàng đợi (Queue) rồi in lần lượt.",
                      ],
                    ],
                  ],
                ) +
                SubP(
                  "(3) クライアントサーバシステムの構成",
                  "(3) Cấu trúc Client-Server",
                ) +
                bi(
                  "クライアントサーバシステムでは、クライアントとサーバがそれぞれ処理を分散することで、システム全体の負荷を軽減できます。クライアントサーバシステムの構成には、「2層クライアントサーバシステム」と「3層クライアントサーバシステム」があります。<br><b>●2層クライアントサーバシステム</b>：「2層クライアントサーバシステム」とは、クライアントサーバシステムを利用者側の「クライアント」と、データベース側の「サーバ」の2つのモジュールに分けるシステムのことで、従来の一般的なクライアントサーバシステムのことを指します。各クライアントから直接データベースサーバへアクセスします。また、クライアント側からデータベースサーバの『ストアドプロシージャ』を利用できるので、クライアントとサーバ間のデータ転送量を抑えることができます。",
                  '<b>● Mô hình 2 tầng (2-Tier)</b>: Chia thành Client và Database Server. Client truy cập trực tiếp DB Server; có thể gọi "Stored Procedure" để giảm lượng dữ liệu truyền qua mạng.',
                ) +
                P(127) +
                bi(
                  "<b>●3層クライアントサーバシステム</b>：「3層クライアントサーバシステム」とは、クライアントサーバシステムを「プレゼンテーション層」、「ファンクション層」、「データベースアクセス層」の3つの階層に分けるシステムのことです。<br>・<b>第1層 プレゼンテーション層</b>(ユーザーインタフェース部分) — クライアント(WebブラウザのGUI)<br>・<b>第2層 ファンクション層</b>(データ加工処理部分) — アプリケーションサーバ<br>・<b>第3層 データベースアクセス層</b>(データベース部分) — データベースサーバ<br>3層クライアントサーバシステムは、データの処理をサーバ側で実行することにより、クライアントとサーバ間のデータ転送量を抑えることができます。また、3つのモジュールに分けることで、仕様の変更が容易になります。",
                  "<b>● Mô hình 3 tầng (3-Tier)</b>: Tách thành 3 tầng: ① Tầng Trình diễn (UI/Trình duyệt), ② Tầng Chức năng (App Server xử lý nghiệp vụ), ③ Tầng Truy cập DB (DB Server). Giúp giảm lưu lượng mạng và dễ bảo trì/thay đổi đặc tả.",
                ) +
                Num("❺", "Webシステム", "Hệ thống Web") +
                bi(
                  "「Webシステム」とは、サーバ上で動作し、Webブラウザを使ってWebサーバと双方向通信を行うシステムのことです。3層クライアントサーバシステムで、クライアント(第1層)のWebブラウザ上に表示されるGUIからデータの入力や要求を行い、Webサーバ(第2層)でデータの加工や蓄積などすべての処理を行います。多くのインターネットで利用できるオンラインショッピングサイトも、Webシステムを利用した形態のひとつです。<br>また、第2層をWebサーバとアプリケーションサーバに物理的に分割することで、負荷が軽い静的コンテンツへの要求はWebサーバだけで処理し、負荷が重い動的コンテンツへの要求はWebサーバ経由のアプリケーションサーバ側で処理する形態も多く見られます。この場合、アプリケーションサーバはWebサーバの要求に対して処理し、Webサーバに実行結果を返します。",
                  "Hệ thống chạy trên server và giao tiếp 2 chiều qua trình duyệt Web. Thường tách tầng 2 thành Web Server (xử lý nội dung tĩnh nhẹ) và Application Server (xử lý nội dung động nặng).",
                ) +
                P(128) +
                Num("❻", "RAID", "Công nghệ lưu trữ RAID") +
                bi(
                  "システムを構成するときには、障害に備える対策が必要です。「RAID(レイド)」とは、信頼性やアクセス速度の向上を目的とした障害対策のひとつで、複数のハードディスクをまとめてひとつの装置として扱う技術のことです。RAIDには次の7つのレベルがあり、主に使用されるのはRAID0やRAID1、RAID3、RAID5です。",
                  '"RAID" gộp nhiều ổ cứng vật lý thành một khối logic nhằm tăng tốc độ truy cập hoặc nâng cao độ tin cậy chống lỗi ổ đĩa.',
                ) +
                Tbl(
                  [
                    ["名称", "Mức RAID"],
                    ["説明", "Giải thích"],
                  ],
                  [
                    [
                      ["RAID0", "RAID 0"],
                      [
                        "特定のデータのブロック(セクター)単位で、複数のハードディスクに分割して書き込む。「ストライピング」ともいう。1台のハードディスクにアクセスが集中しないため、アクセス速度が向上する。",
                        "Chia nhỏ dữ liệu ghi song song lên nhiều ổ đĩa theo block (Striping). Tăng tốc độ truy cập, nhưng không có dự phòng lỗi.",
                      ],
                    ],
                    [
                      ["RAID1", "RAID 1"],
                      [
                        "ハードディスク自体の故障に備えて、2台以上のハードディスクに同じデータを書き込む。「ミラーリング」ともいう。1台のハードディスクが故障した場合でも、別のハードディスクからデータを読み出すことができるため、信頼性が向上する。",
                        "Ghi dữ liệu giống hệt nhau lên 2 ổ trở lên (Mirroring). 1 ổ hỏng vẫn đọc được từ ổ kia, độ tin cậy cao.",
                      ],
                    ],
                    [
                      ["RAID2", "RAID 2"],
                      [
                        "複数のハードディスクにデータを保存し、データのほかに、エラーの検出・訂正を行うためのコード(ハミングコード)を生成して、複数のハードディスクに分散して書き込む。ハードディスクに故障が発生した場合は、ハミングコードからデータを復旧できる。",
                        "Lưu dữ liệu kèm mã sửa lỗi Hamming phân tán trên nhiều ổ.",
                      ],
                    ],
                    [
                      ["RAID3", "RAID 3"],
                      [
                        "複数のハードディスクにデータを保存し、エラーの検出・訂正を行うためのパリティ情報を専用のハードディスクに書き込む。ハードディスクに故障が発生した場合は、パリティ情報からデータを復旧できる。一般的にデータの分割がバイト単位で行われる。",
                        "Chia dữ liệu theo byte và ghi thông tin chẵn lẻ (Parity) vào 1 ổ đĩa chuyên dụng.",
                      ],
                    ],
                    [
                      ["RAID4", "RAID 4"],
                      [
                        "RAID3と同様の仕組みだが、データの分割がブロック(セクター)単位で行われる。",
                        "Cơ chế giống RAID 3 nhưng chia dữ liệu theo block (sector).",
                      ],
                    ],
                    [
                      ["RAID5", "RAID 5"],
                      [
                        "パリティ情報を記録するハードディスクを固定せず、すべてのハードディスクに分散して記録する。「パリティ付きストライピング」ともいう。1台のハードディスクに故障が発生した場合は、パリティ情報からデータを復旧できる。1台のハードディスクにアクセスが集中しないため、アクセス速度が向上する。",
                        "Striping kèm Parity phân tán đều trên tất cả ổ đĩa. Khôi phục được nếu hỏng 1 ổ và không bị nghẽn cổ chai ở ổ Parity.",
                      ],
                    ],
                    [
                      ["RAID6", "RAID 6"],
                      [
                        "パリティ情報を2つ生成し、すべてのハードディスクに分散して記録する。RAID5では同時に2台のハードディスクが故障すると、残されたパリティ情報からデータを復旧できないが、RAID6ではパリティ情報を2つ別々に記録するため、2台同時に故障した場合でもデータを復旧できる。",
                        "Tạo 2 khối Parity độc lập phân tán trên các ổ; chịu được hỏng đồng thời tối đa 2 ổ đĩa.",
                      ],
                    ],
                  ],
                ) +
                Diagrams.raid +
                P(129) +
                Num("❼", "信頼性設計", "Thiết kế độ tin cậy hệ thống") +
                bi(
                  "利用者がいつでも安心してシステムを利用できるような、信頼性の高いシステムを設計するときの考え方として、次のようなものがあります。",
                  "Các nguyên tắc tư duy thiết kế hệ thống có độ tin cậy cao:",
                ) +
                Tbl(
                  [
                    ["名称", "Khái niệm"],
                    ["説明", "Giải thích"],
                  ],
                  [
                    [
                      ["フォールトトレラント", "Fault Tolerant (Chịu lỗi)"],
                      [
                        "故障が発生しても、本来の機能すべてを維持し、処理を続行する。あらかじめシステムを二重化しておくなどの方法がとられる。",
                        "Dù xảy ra lỗi vẫn duy trì TOÀN BỘ chức năng vốn có (nhờ dự phòng kép...).",
                      ],
                    ],
                    [
                      ["フェールソフト", "Fail Soft (Giảm tải an toàn)"],
                      [
                        "故障が発生したとき、システムが全面的に停止しないように機能を縮小して最小限の機能を維持する。",
                        "Khi có lỗi, thu hẹp chức năng để duy trì hoạt động tối thiểu, tránh sập toàn bộ.",
                      ],
                    ],
                    [
                      ["フェールアボイダンス", "Fail Avoidance (Tránh lỗi)"],
                      [
                        "機器自体の信頼性を高めることで、故障しないようにする。",
                        "Nâng cao chất lượng/độ bền thiết bị để ngăn không cho lỗi xảy ra.",
                      ],
                    ],
                    [
                      ["フェールセーフ", "Fail Safe (An toàn khi hỏng)"],
                      [
                        "故障が発生したとき、システムを安全な状態に固定し、その影響を限定する。例えば、信号機で故障があった場合には、すべての信号を赤にして自動車を止めるなど、故障や誤動作が事故につながるようなシステムに適用される。",
                        "Khi hỏng, khóa hệ thống về trạng thái an toàn để tránh tai nạn (VD: đèn giao thông lỗi thì bật toàn bộ đèn đỏ).",
                      ],
                    ],
                    [
                      [
                        "フェールプルーフ",
                        "Fail Proof / Fool Proof (Chống thao tác nhầm)",
                      ],
                      [
                        "ヒューマンエラー回避技術のひとつで、利用者が本来の仕様からはずれた使い方をしても、故障しないようにする。",
                        "Ngăn chặn lỗi do thao tác sai của con người (VD: đầu cắm chỉ cắm đúng 1 chiều, hộp thoại xác nhận trước khi xóa).",
                      ],
                    ],
                  ],
                ),
              refs:
                Ref(
                  "HPC / P2P",
                  "HPC / Peer-to-Peer",
                  "HPC(High Performance Computing)：自然現象や生物構造の解析など高度な高速演算が求められる計算処理。<br>P2P(Peer to Peer)：サーバとクライアントに役割分担せず、対等な関係で接続して通信する形態。",
                  "HPC dùng siêu máy tính cho tính toán hiệu năng cao. P2P các máy ngang hàng vừa là Client vừa là Server.",
                ) +
                Ref(
                  "DBMS / ストアドプロシージャ",
                  "DBMS / Stored Procedure",
                  "DBMS：→「3-3-1 4」。ストアドプロシージャ：データベースに関する一連の処理をひとつのプログラムにまとめてDBMSに保存したもの。SQL文を一文ずつ送信するよりネットワーク通信量を軽減でき処理時間を短縮できる。",
                  "Stored Procedure lưu sẵn chuỗi xử lý SQL trên DB Server để gọi 1 lần, giảm nghẽn mạng.",
                ) +
                Ref(
                  "RPC / GUI / シンクライアント / Webサーバとクライアント",
                  "RPC / GUI / Thin Client",
                  "RPC：「Remote Procedure Call」(遠隔手続呼出し)。<br>シンクライアント：クライアント側には最低限の機能(画面表示・入出力)のみを持たせ、アプリやファイルをサーバ側で集中管理するシステム。",
                  "RPC gọi hàm từ xa qua mạng. Thin Client chỉ làm nhiệm vụ hiển thị/nhập liệu tối thiểu, mọi xử lý nằm ở Server.",
                ) +
                Ref(
                  "RAID / NAS / SAN",
                  "RAID / NAS / SAN",
                  "RAID：「Redundant Arrays of Inexpensive Disks」の略。<br>NAS(ナス)：「Network Attached Storage」の略。LANネットワークに直接接続するファイルサーバ。<br>SAN(サン)：「Storage Area Network」の略。ストレージとコンピュータを結ぶ高速な専用ネットワーク(FC等)。",
                  "NAS là thiết bị lưu trữ gắn mạng LAN chia sẻ file. SAN là mạng lưu trữ chuyên dụng tốc độ cao.",
                ) +
                Ref(
                  "アクティブ-スタンバイ / アクティブ-アクティブ / スループット",
                  "Active-Standby / Active-Active / Throughput",
                  "アクティブ-スタンバイ：主系稼働・他系待機。<br>アクティブ-アクティブ：全台同時稼働し負荷分散・障害時は残りで処理。<br>スループット：システムが単位時間当たりに処理できる処理量のこと。",
                  "Throughput là lượng công việc hệ thống xử lý được trong một đơn vị thời gian.",
                ),
            },

            // Spread 11: 2-2-2 Evaluation Metrics (p.129 - p.133)
            {
              main:
                P(129) +
                Sub(
                  "2-2-2 システムの評価指標",
                  "2-2-2 Các chỉ số đánh giá hệ thống",
                  "s2-2-2",
                ) +
                bi(
                  "システムの評価指標は、コンピュータの性能、信頼性、経済性を総合的に見る必要があります。",
                  "Cần đánh giá tổng hợp hệ thống trên 3 khía cạnh: Hiệu năng, Độ tin cậy và Tính kinh tế.",
                ) +
                Num(
                  "❶",
                  "システムの性能と評価",
                  "Hiệu năng hệ thống và đánh giá",
                ) +
                bi(
                  "システムは、処理の種類やデータ量、処理時間にあった性能を持っていることが重要です。システムを導入する際は、システムが十分な処理性能を持っているかテストし、将来起こり得るシステムの変化に対応できる拡張性を備えておきます。",
                  "Hệ thống cần có hiệu năng tương xứng khối lượng xử lý và khả năng mở rộng cho tương lai.",
                ) +
                SubP(
                  "(1) システムの性能指標",
                  "(1) Các chỉ số hiệu năng hệ thống",
                ) +
                bi(
                  "システムの性能は、システム統合テストや受入れテストの一環として行う「性能テスト」で測定します。性能テストとは、「レスポンスタイム」や「ターンアラウンドタイム」、「ベンチマーク」、「モニタリング」など、処理が要求を満たしているかを検証するテストのことです。<br><b>●レスポンスタイム</b>：「レスポンスタイム」とは、コンピュータに処理を依頼してから、最初の反応が返ってくるまでの時間のことです。「応答時間」ともいいます。オンラインシステムの性能を評価するときに使われます。レスポンスタイムは、CPUの性能や接続している利用者数などによって変化します。負荷が小さければレスポンスタイムは短くなり、負荷が大きければレスポンスタイムは長くなります。",
                  "<b>● Response Time (Thời gian phản hồi)</b>: Từ lúc gửi yêu cầu đến khi nhận được phản hồi ĐẦU TIÊN (đo hiệu năng hệ thống trực tuyến).",
                ) +
                P(130) +
                bi(
                  "<b>●ターンアラウンドタイム</b>：「ターンアラウンドタイム」とは、コンピュータに一連の処理を依頼してから、すべての処理結果を受け取るまでの時間のことです。バッチ処理の性能を評価するときに使われます。<br><small>図：印刷命令 → [レスポンスタイム] → 処理 → 印刷結果（最初から最後まで全体がターンアラウンドタイム）</small>",
                  "<b>● Turnaround Time (Thời gian quay vòng)</b>: Từ lúc gửi yêu cầu đến khi nhận được TOÀN BỘ kết quả cuối cùng (đo hiệu năng xử lý theo lô Batch).",
                ) +
                bi(
                  "<b>●ベンチマーク</b>：「ベンチマーク」とは、システム性能を測定するための指標のことです。実際にプログラムを実行し、その時間を計測することを「ベンチマークテスト」といいます。レスポンスタイムやCPUの稼働率などを計測し、複数のコンピュータの性能を比較・評価します。",
                  "<b>● Benchmark</b>: Chạy thử chương trình chuẩn để đo và so sánh hiệu năng giữa các hệ thống.",
                ) +
                Tbl(
                  [
                    ["名称", "Tên Benchmark"],
                    ["説明", "Giải thích"],
                  ],
                  [
                    [
                      ["TPCベンチマーク", "TPC Benchmark"],
                      [
                        "トランザクション処理に関する性能指標の標準化を進める非営利団体(TPC)で策定されたベンチマーク。TPC-C、TPC-E、TPC-Hなどがある。",
                        "Đo hiệu năng xử lý giao dịch (TPC-C, TPC-E, TPC-H...).",
                      ],
                    ],
                    [
                      ["SPEC(スペック)ベンチマーク", "SPEC Benchmark"],
                      [
                        "CPUやWebサーバなどに関する性能指標の標準化を進める非営利団体(SPEC)で策定されたベンチマーク。CPUの整数演算処理の性能を評価する「SPECint(スペックイント)」や、CPUの実数演算処理の性能を評価する「SPECfp(スペックエフピー)」などがある。",
                        "Đo hiệu năng CPU/Web server: SPECint (số nguyên), SPECfp (số thực dấu phẩy động).",
                      ],
                    ],
                  ],
                ) +
                bi(
                  "<b>●モニタリング</b>：「モニタリング」とは、実際のシステムに性能を測定するための機器やプログラムを組み込み、どのように動作するかを計測することです。機器(ハードウェア)をモニタリングしたり、プログラム(ソフトウェア)をモニタリングしたりします。",
                  "<b>● Monitoring</b>: Gắn công cụ/phần mềm vào hệ thống thực để theo dõi trạng thái vận hành thực tế.",
                ) +
                SubP(
                  "(2) キャパシティプランニング",
                  "(2) Hoạch định năng lực (Capacity Planning)",
                ) +
                bi(
                  "「キャパシティプランニング」とは、予算や費用対効果を考慮しつつ、必要な性能要件を満たすようなシステムを開発できるように管理するプロセスのことです。<br><b>●キャパシティプランニングの目的</b>：",
                  "Quá trình quản lý/dự trù để hệ thống đáp ứng yêu cầu hiệu năng với chi phí hợp lý:",
                ) +
                RedBox([
                  [
                    "システムに求められる処理能力を備えた機種を、容量や台数などを考慮したうえで選定する。",
                    "Chọn dòng máy, dung lượng và số lượng phù hợp với năng lực xử lý yêu cầu.",
                  ],
                  [
                    "将来起こり得るソフトウェアの更新や業務の変化などに対応でき、サービス品質を継続的に維持できる拡張性を備える。",
                    "Đảm bảo khả năng mở rộng để duy trì chất lượng dịch vụ khi nghiệp vụ tăng trưởng.",
                  ],
                ]) +
                P(131) +
                bi(
                  "<b>●キャパシティプランニングの手順</b>：<br><b>1. 負荷情報の収集と性能要件の決定</b>：システムに求められる処理の種類やデータ量、処理時間などの負荷情報を収集し、性能要件を決定する。<br><b>2. スペックの見積り(サイジング)</b>：性能要件から、必要なサーバとストレージなどのスペックなどを見積もる。<br><b>3. システム性能の継続的な把握と評価</b>：サイジングの結果から、今後の拡張性も考慮したシステム性能(容量・能力)を把握・評価する。",
                  "<b>Quy trình 3 bước</b>: 1. Thu thập thông tin tải & xác định yêu cầu hiệu năng → 2. Ước tính cấu hình (Sizing) → 3. Theo dõi & đánh giá liên tục.",
                ) +
                Num(
                  "❷",
                  "システムの信頼性と評価",
                  "Độ tin cậy hệ thống và đánh giá",
                ) +
                bi(
                  "システムを導入したとき、利用者(システム利用部門)にとって信頼できるシステムであることが重要です。システムの信頼性は、システムを運用中、機能が停止することなく稼働し続けることで高くなります。システムを評価するときの項目として「RASIS(レイシス)」があります。RASISとは、次の評価項目の頭文字を並べたものです。",
                  "Chỉ số đánh giá độ tin cậy tổng thể gồm 5 tiêu chí viết tắt là <b>RASIS</b>:",
                ) +
                Tbl(
                  [
                    ["項目", "Tiêu chí"],
                    ["意味", "Ý nghĩa"],
                  ],
                  [
                    [
                      ["Reliability", "Reliability (Độ tin cậy)"],
                      ["信頼性：故障しにくい", "Ít bị hỏng hóc."],
                    ],
                    [
                      ["Availability", "Availability (Tính sẵn sàng)"],
                      [
                        "可用性：稼働率が高い",
                        "Tỷ lệ thời gian hoạt động cao.",
                      ],
                    ],
                    [
                      ["Serviceability", "Serviceability (Tính dễ bảo trì)"],
                      [
                        "保守性：障害時に復旧しやすい",
                        "Dễ sửa chữa, khôi phục khi gặp sự cố.",
                      ],
                    ],
                    [
                      ["Integrity", "Integrity (Tính toàn vẹn)"],
                      [
                        "完全性：データに矛盾が発生しない",
                        "Dữ liệu chính xác, không bị sai lệch/mâu thuẫn.",
                      ],
                    ],
                    [
                      ["Security", "Security (Tính bảo mật)"],
                      [
                        "安全性：機密性が高い",
                        "An toàn, bảo mật thông tin cao.",
                      ],
                    ],
                  ],
                ) +
                SubP(
                  "(1) システムの稼働率",
                  "(1) Tỷ lệ hoạt động / Độ sẵn sàng (Availability)",
                ) +
                bi(
                  "システムの信頼性を測る指標としては、「稼働率」が使用されます。システムの稼働率とは、システムがどの程度正常に稼働しているかを割合で表したものです。稼働率の値が大きいほど、信頼できるシステムといえます。<br>稼働率は、「MTBF(平均故障間隔)」と「MTTR(平均修復時間)」で求めることができ、MTBFが長くMTTRが短いほど、システムの稼働率は高くなります。",
                  "Độ sẵn sàng biểu thị tỷ lệ thời gian hệ thống hoạt động bình thường. Tính từ MTBF (càng dài càng tốt) và MTTR (càng ngắn càng tốt).",
                ) +
                Tbl(
                  [
                    ["名称", "Chỉ số"],
                    ["説明", "Giải thích"],
                  ],
                  [
                    [
                      ["MTBF(平均故障間隔)", "MTBF"],
                      [
                        "故障から故障までの間で、システムが連続して稼働している時間の平均のこと。「Mean Time Between Failures」の略。",
                        "Thời gian trung bình hệ thống chạy liên tục giữa hai lần hỏng.",
                      ],
                    ],
                    [
                      ["MTTR(平均修復時間)", "MTTR"],
                      [
                        "故障したときに、システムの修復にかかる時間の平均のこと。「Mean Time To Repair」の略。",
                        "Thời gian trung bình để sửa chữa xong mỗi lần hỏng.",
                      ],
                    ],
                  ],
                ) +
                P(132) +
                Formula(
                  "稼働率の計算式",
                  "Công thức tính Độ sẵn sàng (Availability)",
                  "稼働率 ＝ MTBF ÷ (MTBF ＋ MTTR) ＝ (全運用時間 － 故障時間) ÷ 全運用時間",
                  "Availability = MTBF ÷ (MTBF + MTTR) = (Tổng thời gian vận hành - Thời gian hỏng) ÷ Tổng thời gian",
                ) +
                Ex(
                  "運用開始 → 稼働100h → 故障6h → 稼働350h → 故障2h → 稼働120h → 故障4h → 運用終了<br>MTBF：(100＋350＋120)÷3 ＝ 190時間 ／ MTTR：(6＋2＋4)÷3 ＝ 4時間<br>稼働率 ＝ 190 ÷ (190＋4) ＝ 0.9793814… ≒ <b>0.979</b><br>または 全運用時間＝582時間、故障時間＝12時間 → (582－12)÷582 ≒ <b>0.979</b>",
                  "Tổng chạy = 100+350+120 = 570h (3 lần → MTBF = 190h); Tổng hỏng = 6+2+4 = 12h (3 lần → MTTR = 4h). Độ sẵn sàng = 190 ÷ (190+4) = 570 ÷ 582 ≈ <b>0.979</b>.",
                ) +
                SubP(
                  "(2) 複合システムの稼働率",
                  "(2) Độ sẵn sàng của hệ thống phức hợp",
                ) +
                bi(
                  "複数のコンピュータや機器で構成されるシステムの場合は、「直列システム」と「並列システム」によって稼働率の求め方が異なります。<br><b>●直列システムの稼働率</b>：「直列システム」とは、システムを構成している装置がすべて稼働しているときだけ、稼働するようなシステムのことです。装置がひとつでも故障した場合は、システムは稼働しなくなります。",
                  "<b>● Hệ thống nối tiếp (Series)</b>: Chỉ hoạt động khi TẤT CẢ các thiết bị đều chạy (1 thiết bị hỏng là toàn hệ thống ngừng).",
                ) +
                Formula(
                  "直列システムの稼働率",
                  "Độ sẵn sàng hệ thống nối tiếp",
                  "稼働率 ＝ A₁ × A₂ （例：A₁=0.9, A₂=0.8 → 0.9×0.8 ＝ 0.72）",
                  "A_nối_tiếp = A₁ × A₂ (VD: 0.9 × 0.8 = 0.72)",
                ) +
                P(133) +
                bi(
                  "<b>●並列システムの稼働率</b>：「並列システム」とは、どれかひとつの装置が稼働していれば、稼働するようなシステムのことです。構成しているすべての装置が故障した場合だけ、システムは稼働しなくなります。",
                  "<b>● Hệ thống song song (Parallel)</b>: Chỉ cần ÍT NHẤT 1 thiết bị chạy là hệ thống vẫn hoạt động (chỉ ngừng khi TẤT CẢ cùng hỏng).",
                ) +
                Formula(
                  "並列システムの稼働率",
                  "Độ sẵn sàng hệ thống song song",
                  "稼働率 ＝ 1 － (1－A₁) × (1－A₂) （例：A₁=0.9, A₂=0.8 → 1－(1－0.9)×(1－0.8) ＝ 0.98）",
                  "A_song_song = 1 - (1 - A₁) × (1 - A₂) (VD: 1 - 0.1×0.2 = 0.98)",
                ) +
                Diagrams.bathtub +
                Labs.availLab +
                Num(
                  "❸",
                  "システムの経済性と評価",
                  "Tính kinh tế của hệ thống và đánh giá",
                ) +
                bi(
                  "システムを企業に導入する際、その効果や評価などの経済性を考慮する必要があります。<br>システムを導入するには、「初期コスト」や「運用コスト」など様々な費用がかかりますが、システムの経済性を考えるには、システムを購入したときから廃棄するまでに必要となる費用を総合した「TCO」を重視する必要があります。<br>TCOとは、コンピュータのハードウェアやソフトウェアの購入費用、利用者に対する教育費用、運用にかかわる費用、システムの保守費用、さらに、システムのトラブルの影響による損失費用などを総合した費用のことです。システムを導入する際の意思決定などにも使われます。TCOは、「総所有費用」ともいいます。<br>システムの経済性は、ソフトウェアライフサイクルを通じて算出したTCOから継続的な投資対効果を考慮することが重要です。",
                  "Khi đầu tư hệ thống cần coi trọng <b>TCO (Total Cost of Ownership - Tổng chi phí sở hữu)</b>: bao gồm toàn bộ chi phí từ mua sắm phần cứng/mềm, đào tạo, vận hành, bảo trì đến thiệt hại do sự cố từ lúc mua đến lúc thanh lý.",
                ),
              refs:
                Ref(
                  "ターンアラウンドタイムの計算式 / バッチ処理",
                  "Công thức Turnaround Time",
                  "ターンアラウンドタイム ＝ CPU時間 ＋ 入出力時間 ＋ 処理待ち時間。バッチ処理：→「2-2-1 1」。",
                  "Turnaround Time = Thời gian CPU + Thời gian I/O + Thời gian chờ.",
                ) +
                Ref(
                  "TPC / SPEC / プロビジョニング",
                  "TPC / SPEC / Provisioning",
                  "TPC：「Transaction Processing Performance Council」の略。SPEC：「Standard Performance Evaluation Corporation」の略。プロビジョニング：需要や障害に備え、あらかじめネットワーク設備やリソースを用意しておくこと。",
                  "Provisioning là việc chuẩn bị sẵn sàng tài nguyên hệ thống để cấp phát nhanh khi có nhu cầu.",
                ) +
                Ref(
                  "スケールアウトとスケールアップ",
                  "Scale-out & Scale-up",
                  "「スケールアウト」とは、サーバの台数を増やして負荷分散することで全体の処理能力を向上させること(Webサーバ等に最適)。<br>「スケールアップ」とは、サーバ自体のCPUやメモリをより高性能なものに替えて処理能力を向上させること(DBサーバ等に最適)。",
                  "Scale-out: Thêm số lượng máy chủ (tốt cho Web server). Scale-up: Nâng cấp cấu hình mạnh hơn cho 1 máy chủ (tốt cho DB server).",
                ) +
                Ref(
                  "故障率 / バスタブ曲線",
                  "Tỷ lệ hỏng / Đường cong bồn tắm",
                  "故障率 ＝ 1÷MTBF ＝ 1－稼働率。<br>バスタブ曲線(故障率曲線)：①初期故障期(製造時の欠陥・初期不良) → ②偶発故障期(操作ミス等でまれに故障・安定) → ③摩耗故障期(劣化・摩耗で故障急増)。",
                  "Đường cong bồn tắm gồm 3 giai đoạn: ① Lỗi ban đầu cao → ② Ổn định ngẫu nhiên → ③ Mài mòn lão hóa tăng mạnh.",
                ) +
                Ref(
                  "初期コスト / 運用コスト / TCO / 直接・間接コスト",
                  "Chi phí ban đầu / Vận hành / TCO / Trực tiếp & Gián tiếp",
                  "初期コスト(イニシャルコスト)：購入費、開発委託費、教育費等。<br>運用コスト(ランニングコスト)：リース費、保守費、セキュリティ費、人件費等。<br>TCO：「Total Cost of Ownership」の略。<br>直接コスト：購入費等外部へ直接支払うコスト。間接コスト：自社社員の人件費など直接経費処理しにくいコスト。",
                  "Initial Cost (chi phí đầu tư ban đầu) + Running Cost (chi phí vận hành định kỳ). TCO gồm cả chi phí trực tiếp và chi phí gián tiếp.",
                ),
            },
          ],
          quizId: "quiz2_2",
        }, // -------------------- SECTION 2-3 --------------------
        {
          id: "s2-3",
          num: "2-3",
          tj: "ソフトウェア",
          tv: "Phần mềm (Software)",
          spreads: [
            // Spread 12: 2-3-1 (1)-(7) (p.134 - p.139)
            {
              main:
                P(134) +
                Sub(
                  "2-3-1 オペレーティングシステム",
                  "2-3-1 Hệ điều hành (Operating System)",
                  "s2-3-1",
                ) +
                bi(
                  "「オペレーティングシステム(OS)」は、コンピュータを動かすために最低限必要なものです。コンピュータは、OS以外のソフトウェアを利用することによって、活用できる幅が広がります。",
                  '"Hệ điều hành (OS)" là phần mềm tối thiểu cần thiết để máy tính hoạt động. Nhờ sử dụng thêm các phần mềm khác ngoài OS, phạm vi ứng dụng của máy tính được mở rộng.',
                ) +
                Num("❶", "ソフトウェアの分類", "Phân loại phần mềm") +
                bi(
                  "コンピュータを構成するソフトウェアは、次のように分類できます：<br>・<b>システムソフトウェア</b> → 基本ソフトウェア(OS)[制御プログラム, 言語プロセッサ, サービスプログラム] / ミドルウェア<br>・<b>アプリケーションソフトウェア</b>",
                  "Phần mềm chia thành <b>Phần mềm hệ thống</b> (Phần mềm cơ bản/OS [Chương trình điều khiển, Trình dịch ngôn ngữ, Chương trình dịch vụ] & Middleware) và <b>Phần mềm ứng dụng</b>.",
                ) +
                SubP("(1) システムソフトウェア", "(1) Phần mềm hệ thống") +
                bi(
                  "「システムソフトウェア」とは、ハードウェアの管理・制御を行ったり、共通する基本機能を提供したりするソフトウェアのことです。システムソフトウェアは、「基本ソフトウェア」と「ミドルウェア」に分類できます。<br><b>●基本ソフトウェア</b>：「基本ソフトウェア」とは、ハードウェアやアプリケーションソフトウェアを管理・制御するソフトウェアのことです。一般的に「OS」のことを指します。ハードウェアとソフトウェアの間を取り持ち、ソフトウェアが動作するように設定したり、利用者からの情報をディスプレイやプリンターなどの周辺機器に伝えたりします。基本ソフトウェアには、次のようなものが含まれます。",
                  "Phần mềm hệ thống quản lý/điều khiển phần cứng và cung cấp chức năng nền tảng. <b>Phần mềm cơ bản</b> thường chỉ chính OS, gồm:",
                ) +
                Tbl(
                  [
                    ["名称", "Thành phần"],
                    ["説明", "Giải thích"],
                  ],
                  [
                    [
                      ["制御プログラム", "Chương trình điều khiển"],
                      [
                        "ハードウェアを管理・制御し、コンピュータを効率的に活用するためのソフトウェア。狭義で「OS」のことを指す。",
                        "Quản lý, điều khiển phần cứng hiệu quả (theo nghĩa hẹp chính là OS).",
                      ],
                    ],
                    [
                      ["言語プロセッサ", "Trình dịch ngôn ngữ"],
                      [
                        "プログラム言語を使って書かれたプログラムを、機械語のプログラムに変換するソフトウェア。「アセンブラ」、「コンパイラ」などがある。",
                        "Chuyển chương trình viết bằng ngôn ngữ lập trình sang ngôn ngữ máy (Assembler, Compiler...).",
                      ],
                    ],
                    [
                      ["サービスプログラム", "Chương trình dịch vụ"],
                      [
                        "コンピュータを効率よく利用し、機能や操作性を向上させるためのソフトウェア。ディスク圧縮や最適化、メモリ管理ソフトなどOSの機能を補うものから、スクリーンセーバやマルウェア対策ソフトまで様々なものがある。「ユーティリティプログラム」ともいう。",
                        "Hỗ trợ nâng cao tính năng và tiện ích (chống phân mảnh, diệt virus, nén đĩa... còn gọi là Utility Program).",
                      ],
                    ],
                  ],
                ) +
                P(135) +
                bi(
                  "<b>●ミドルウェア</b>：「ミドルウェア」とは、基本ソフトウェア(OS)とアプリケーションソフトウェアの中間で動作するソフトウェアのことです。多様な利用分野に共通する基本機能を提供します。",
                  "<b>● Middleware</b>: Hoạt động ở tầng giữa OS và phần mềm ứng dụng, cung cấp chức năng chung cho nhiều lĩnh vực.",
                ) +
                SubP(
                  "(2) アプリケーションソフトウェア",
                  "(2) Phần mềm ứng dụng",
                ) +
                bi(
                  "「アプリケーションソフトウェア」とは、特定の目的で利用するソフトウェアのことです。「応用ソフトウェア」ともいいます。様々な業務や業種に共通して使用されるワープロソフトや表計算ソフトなどの「共通アプリケーションソフトウェア」や、特定の業務や業種を対象として使用される給与計算ソフトや財務会計ソフトなどの「個別アプリケーションソフトウェア」があります。",
                  "Phần mềm dùng cho mục đích cụ thể: Gồm Ứng dụng chung (soạn thảo văn bản, bảng tính...) và Ứng dụng chuyên biệt (tính lương, kế toán...).",
                ) +
                Num("❷", "OSの目的", "Mục đích của OS") +
                Tbl(
                  [
                    ["目的", "Mục đích"],
                    ["説明", "Giải thích"],
                  ],
                  [
                    [
                      [
                        "システムの信頼性や安全性などの確保",
                        "Đảm bảo độ tin cậy & an toàn",
                      ],
                      [
                        "RASISをもとに、システムの信頼性と安全性などの向上を図る。",
                        "Dựa trên RASIS để nâng cao độ tin cậy và bảo mật.",
                      ],
                    ],
                    [
                      [
                        "ハードウェアの有効活用",
                        "Khai thác hiệu quả phần cứng",
                      ],
                      [
                        "CPUや記憶装置などのハードウェアを制御し、無駄なく活用できるように運用管理する。また、スループットの向上や、レスポンスタイムとターンアラウンドタイムの短縮を図る。",
                        "Điều phối CPU/bộ nhớ tránh lãng phí; tăng thông lượng và giảm thời gian phản hồi/quay vòng.",
                      ],
                    ],
                    [
                      ["インタフェースの提供", "Cung cấp giao diện"],
                      [
                        "利用者の操作性を向上するインタフェースを提供する。",
                        "Cung cấp giao diện thân thiện cho người dùng và ứng dụng.",
                      ],
                    ],
                  ],
                ) +
                Num("❸", "OSの構成", "Cấu trúc chế độ hoạt động của OS") +
                bi(
                  "OSは、システムの信頼性を維持するために、システムを保護する構造になっています。例えば、システム全体が致命的な障害を受ける危険性のあるハードウェアの操作はOSの管理下に置かれ、アプリケーションソフトウェアによって直接触れられることがないようにしています。この構造を実現するため、多くのOSではOSの中核となる「カーネルモード」と、アプリケーションソフトウェアを実行する「ユーザーモード」で構成されています。<br><b>(1) カーネルモード</b>：「カーネルモード」とは、高い特権を持つ処理モードのことで、コンピュータのあらゆる部分にアクセスでき、ハードウェアに対する命令も実行できます。「スーパーバイザーモード」ともいいます。カーネルモードは、ユーザーモードとは隔離されたメモリ空間で高い優先度で実行され、誤動作するアプリケーションソフトウェアなどの影響を受けることなくOS自身のタスクを実行できます。<br><b>(2) ユーザーモード</b>：「ユーザーモード」とは、比較的低い権限を持つ処理モードで、様々なアプリケーションソフトウェアを実行・サポートします。",
                  "Để bảo vệ hệ thống, OS phân 2 chế độ: <b>(1) Kernel Mode (Supervisor Mode)</b> có đặc quyền cao nhất chạy nhân OS ở vùng nhớ cách ly, thao tác trực tiếp phần cứng; <b>(2) User Mode</b> quyền hạn thấp chạy các ứng dụng người dùng.",
                ) +
                P(136) +
                Num("❹", "OSの種類", "Các loại Hệ điều hành tiêu biểu") +
                Tbl(
                  [
                    ["名称", "Tên OS"],
                    ["説明", "Giải thích"],
                  ],
                  [
                    [
                      ["MS-DOS", "MS-DOS"],
                      [
                        "マイクロソフト社が開発したOS。CUI操作環境を採用し、シングルタスクで動作する。初期のPC用のOS。",
                        "OS của Microsoft thời kỳ đầu, dùng CUI (dòng lệnh) và đơn nhiệm.",
                      ],
                    ],
                    [
                      ["Windows", "Windows"],
                      [
                        "マイクロソフト社が開発したOSで、PC/AT互換機などの32ビットまたは64ビットCPUで動作する。GUI操作環境を採用し、ネットワーク機能やマルチメディア機能が充実している。",
                        "OS của Microsoft dùng giao diện đồ họa GUI, đa nhiệm, phong phú tính năng mạng.",
                      ],
                    ],
                    [
                      ["macOS", "macOS"],
                      [
                        "アップル社が開発したMac(マック)用のOS。PCでGUI操作環境を初めて実現した。",
                        "OS của Apple cho máy Mac, tiên phong phổ biến GUI.",
                      ],
                    ],
                    [
                      ["UNIX", "UNIX"],
                      [
                        "AT&T社のベル研究所が開発したワークステーション用のOS。CUI操作環境が基本だがX-Windowと呼ばれるユーザーインタフェースを導入することでGUI操作環境にすることも可能。マルチタスク、マルチユーザー(多人数での同時利用)で動作でき、ネットワーク機能に優れている。",
                        "Phát triển bởi Bell Labs (AT&T). Hỗ trợ đa nhiệm, đa người dùng, mạnh về mạng (dùng X-Window cho GUI).",
                      ],
                    ],
                    [
                      ["Linux", "Linux"],
                      [
                        "UNIX互換として一から作成されたOS。OSS(オープンソースソフトウェア)として公開されており、一定の規則に従えば、誰でも自由に改良・再配布ができる。厳密な意味でのLinuxは、OSの中核部分(カーネル)のことを指す。通常Linuxは、カーネルとアプリケーションソフトウェアなどを組み合わせた「ディストリビューション」という形態で配布される。",
                        "OS mã nguồn mở tương thích UNIX. Nghĩa hẹp chỉ nhân Linux Kernel; thường phân phối dưới dạng Bản phân phối (Distribution).",
                      ],
                    ],
                  ],
                ) +
                Num("❺", "OSの機能", "Các chức năng của OS") +
                Tbl(
                  [
                    ["機能", "Chức năng"],
                    ["説明", "Giải thích"],
                  ],
                  [
                    [
                      ["ジョブ管理", "Quản lý Job"],
                      [
                        "利用者から依頼されるジョブを効率よく実行するために、ジョブの分割を行い、ジョブ実行の順番(スケジュール)を管理する。",
                        "Chia nhỏ Job và lập lịch thứ tự thực hiện.",
                      ],
                    ],
                    [
                      ["タスク管理", "Quản lý Task"],
                      [
                        "コンピュータ内の処理(タスク)を管理し、CPUなどの処理装置を有効利用できるようにスケジュールを管理する。最近のOSは多重(マルチ)プログラミングの機能を持ち、複数のタスクを並行して実行できる。「プロセス管理」ともいう。",
                        "Điều phối Task/Process và CPU chạy đa nhiệm.",
                      ],
                    ],
                    [
                      ["データ管理", "Quản lý dữ liệu"],
                      [
                        "ハードディスクやSSDなどの補助記憶装置にデータを書き込んだり読み込んだりすることを管理する。補助記憶装置へのアクセスは、補助記憶装置に依存しないインタフェースによって利用できるようにする。",
                        "Quản lý đọc/ghi tệp trên bộ nhớ phụ qua giao diện thống nhất.",
                      ],
                    ],
                    [
                      ["入出力管理", "Quản lý Nhập/Xuất"],
                      [
                        "ディスプレイやプリンターなどの入出力装置へのデータの入出力を「DMA方式」や「チャネル制御方式」で制御し、正確かつ効率よく入出力装置が動作するように管理する。入出力処理が完了したり、入出力装置に障害が発生したりしたときには「入出力割込み」を行う。",
                        "Điều khiển I/O bằng DMA/Channel và xử lý ngắt I/O.",
                      ],
                    ],
                    [
                      ["記憶管理", "Quản lý bộ nhớ"],
                      [
                        "メモリを有効に利用するために記憶装置の構成を管理する。主記憶装置(メインメモリ)以外に、仮想記憶(仮想メモリ)を利用することで、実際の容量より多くのメモリを使用できる。",
                        "Quản lý bộ nhớ vật lý và bộ nhớ ảo (Virtual Memory).",
                      ],
                    ],
                    [
                      ["運用管理", "Quản lý vận hành"],
                      [
                        "コンピュータの資源(CPU、メモリ、ハードディスクやSSD、ソフトウェア)を効率的に利用するために、資源の割当て、スケジューリングなどの管理を行う。OSの起動や終了時にエラーが発生することがないようにシステムをモニタリングしたり、利用者の操作性を向上するインタフェースを提供したりする。",
                        "Phân bổ tài nguyên, giám sát lỗi khởi động/tắt máy.",
                      ],
                    ],
                    [
                      ["ユーザー管理", "Quản lý người dùng"],
                      [
                        "コンピュータに複数のユーザーアカウントを登録したり削除したりできる。登録したユーザーアカウントごとにパスワードや権限、プロファイルなどの情報を管理する。利用者ごとにコンピュータ内のファイルやディレクトリ(フォルダ)の使用を制限できる。",
                        "Quản lý tài khoản, mật khẩu, quyền truy cập tệp/thư mục.",
                      ],
                    ],
                    [
                      ["ネットワーク管理", "Quản lý mạng"],
                      [
                        "ネットワークの利用時に、回線制御など通信に関する制御を行う。また、ほかのコンピュータと通信を行うときに発生する様々な脅威に対して、コンピュータの信頼性を向上させるためにセキュリティを維持する対策をとる。",
                        "Kiểm soát đường truyền, giao thức và bảo mật mạng.",
                      ],
                    ],
                    [
                      ["障害管理", "Quản lý sự cố"],
                      [
                        "ハードウェアやソフトウェアに障害が発生した場合に、障害からの復旧を行う。",
                        "Phát hiện và khôi phục khi phần cứng hoặc phần mềm gặp lỗi.",
                      ],
                    ],
                  ],
                ) +
                P(137) +
                Num("❻", "ジョブ管理", "Quản lý công việc (Job Management)") +
                bi(
                  "「ジョブ」とは利用者から見た仕事の単位のことです。例えば、利用者が“プログラムを起動する”というジョブを処理する場合、コンピュータは“コンパイル→連係処理→起動”の3つの工程で処理を行います。このひとつずつの工程を「ジョブステップ」といいます。利用者はジョブ制御言語を使ってジョブを依頼し、OSはジョブ管理機能を使ってジョブの分割・実行を行います。<br>ジョブ管理では、「マスタースケジューラー」と「ジョブスケジューラー」を使って効率よくジョブを実行します。マスタースケジューラーで利用者とコンピュータ間での様々な命令のやり取りや、メッセージの受け渡しを行い、ジョブスケジューラーで複数のジョブを効率的に処理できるように、ジョブ実行の順番(スケジュール)を管理しています。",
                  '"Job" là đơn vị công việc dưới góc nhìn người dùng; mỗi bước thực hiện (Biên dịch → Liên kết → Chạy) là 1 "Job Step". Master Scheduler giao tiếp lệnh/thông báo với người dùng; Job Scheduler xếp lịch thứ tự chạy các Job.',
                ) +
                Num("❼", "タスク管理", "Quản lý tác vụ (Task Management)") +
                bi(
                  "ジョブ管理で分割されたジョブステップは、タスク管理でさらに細かい「タスク(プロセス)」を生成し、その後CPUで処理されます。利用者から見た仕事の単位をジョブというのに対して、タスクはコンピュータで実行される内部処理の単位です。タスク管理では、タスクの状態管理を行い、CPUなどの処理装置を有効利用するようにスケジュールを管理します。",
                  'Mỗi Job Step sinh ra các "Task (Process)" nhỏ hơn để CPU thực thi. Job là đơn vị nhìn từ người dùng; Task là đơn vị xử lý nội bộ trong máy tính.',
                ) +
                P(138) +
                SubP("(1) タスクの状態遷移", "(1) Chuyển đổi trạng thái Task") +
                bi(
                  "タスクが生成されてから消滅するまで、「実行可能状態」、「実行状態」、「待ち状態」の3つの状態を、次のように遷移します。",
                  "Từ khi sinh ra đến khi kết thúc, Task chuyển đổi qua 3 trạng thái: Sẵn sàng (Ready) ↔ Đang chạy (Running) → Chờ (Waiting):",
                ) +
                Diagrams.taskState +
                bi(
                  "① ジョブステップから生成されたタスクは、まず「実行可能状態」に遷移する。<br>② 実行可能状態のタスクにCPUを割り当て、「実行状態」に遷移する(ディスパッチ)。<br>③ 実行状態のタスクを処理中、CPUの割当て時間の経過や優先度の高いタスクが生成された場合(タイマ割込みが発生した場合)、「実行可能状態」に遷移する。<br>④ 実行状態のタスクが入出力処理を伴う場合(SVC割込みが発生した場合)、入出力装置の処理速度が遅いためCPUの割当てをいったん解放し、「待ち状態」に遷移する。<br>⑤ ④で待ち状態に遷移したタスクは、入出力処理が完了すると「実行可能状態」に遷移する。<br>⑥ タスクの実行が終了した場合、タスクは消滅する。",
                  "① Sinh Task → Ready. ② Dispatch cấp CPU → Running. ③ Hết giờ (Timer) hoặc bị Task ưu tiên cao chiếm → Ready. ④ Gọi I/O (SVC) → nhả CPU sang Waiting. ⑤ Xong I/O → về Ready. ⑥ Hoàn thành → Kết thúc.",
                ) +
                SubP(
                  "(2) 多重プログラミング",
                  "(2) Đa chương trình (Multiprogramming)",
                ) +
                bi(
                  "「多重プログラミング」とは、タスクが入出力処理を行っていてCPUが利用されていないとき、CPUをほかのタスクの実行に割り当てて、CPUを有効活用する方法のことです。これにより、ワープロソフトや表計算ソフトなどを同時に起動し、複数のタスクが実行されているように見せることができます。「マルチプログラミング」、「マルチタスク」ともいいます。",
                  "Khi một Task đang chờ I/O làm CPU rảnh, OS cấp CPU cho Task khác chạy nhằm tận dụng tối đa CPU (Multitasking).",
                ) +
                Ex(
                  "CPU・入出力(I/O)での必要な処理時間が次のようなA、Bの2つのタスクがある(単位：ミリ秒)。<br>・タスクA：CPU 10 → I/O 40 → CPU 20 → I/O 30 → CPU 10<br>・タスクB：CPU 20 → I/O 30 → CPU 10 → I/O 40 → CPU 10<br>[条件] ・タスクBよりタスクAの優先度が高い。・CPUは1つ、入出力装置は2つあり、並列処理が可能である。・CPU処理の切り替え時間は無視する。<br>→ 結果：<b>タスクBが終了するのは 130ミリ秒後 になる。</b>（p.139 遊休時間：30〜50ms, 80〜100ms, 110〜120ms）",
                  "Task A (ưu tiên cao hơn) và B dùng chung 1 CPU, 2 thiết bị I/O song song → <b>Task B kết thúc sau 130ms</b> (CPU nhàn rỗi ở các khoảng 30–50, 80–100, 110–120ms).",
                ) +
                P(139) +
                Diagrams.gantt +
                SubP(
                  "(3) タスクのスケジューリング",
                  "(3) Lập lịch Task (Scheduling)",
                ) +
                bi(
                  "多重プログラミングでは、複数の実行可能状態のタスクの中から実行するタスクを選択し、CPUを割り当てます。これを「ディスパッチ」といいます。タスクのスケジューリングの代表的な方式には、次のようなものがあります。<br><b>●優先度順方式</b>：処理全体からタスクの優先順位を決めて処理する方式です。優先順位の高いタスクから順番に処理され、優先順位の低いタスクは処理までの時間がかかります。<br><b>●タイムスライス方式</b>：一定の処理時間(タイムクオンタム、タイムスライス)ごとに、タスクを実行する方式のことです。各タスクには、均等に処理時間を割り当てます。タスクが一定の処理時間内に終了しなかった場合、タスクの処理を中断し、同じ優先順位の待ち行列の最後に遷移する方式のことを「ラウンドロビン方式」といいます。<br><b>●到着順方式</b>：実行可能状態になったタスクの順番で、タスクを実行する方式のことです。先に生成されたタスクを優先させて処理します。<br><b>●処理時間順方式</b>：処理時間の短いタスクから実行する方式のことです。処理時間の長いタスクは後回しになります。<br><b>●イベントドリブン方式</b>：ある事象(イベント)の発生によって、タスクを実行する方式のことです。",
                  "Các thuật toán Dispatch cấp CPU: <b>Theo độ ưu tiên</b>; <b>Chia lát thời gian (Time-slice / Round-Robin</b> xếp cuối hàng đợi nếu chưa xong trong 1 quantum); <b>Đến trước phục vụ trước (FCFS)</b>; <b>Thời gian xử lý ngắn nhất (SJF)</b>; <b>Hướng sự kiện (Event-driven)</b>.",
                ),
              refs:
                Ref(
                  "OS / シェル / 言語プロセッサ / VM / RASIS / カーネル",
                  "OS / Shell / VM / Kernel",
                  "OS：「Operating System」の略。シェル：利用者が入力したコマンドをカーネルに伝達し制御を行う(コマンドインタプリタ)。VM：「Virtual Machine」(仮想マシン)。カーネル：OSの中核部分。最小限機能のみ持つ「マイクロカーネル」と多くの機能を持つ「モノリシックカーネル」がある。",
                  "Shell nhận lệnh từ người dùng truyền cho Kernel. Microkernel tối giản vs Monolithic Kernel tích hợp nhiều chức năng.",
                ) +
                Ref(
                  "CUI / リアルタイムOS / ネットワークOS / ブートストラップ",
                  "CUI / Real-time OS / NetWare / Bootstrap",
                  "CUI：「Character User Interface」。リアルタイムOS：処理速度最優先で組込みシステム等で活躍。ネットワークOS：NetWare等。ブートストラップ：起動時に「ブートローダ」によりOSを起動する処理(フラッシュブートローダ、ネットワークブート、マルチブート)。",
                  "Bootstrap dùng Bootloader nạp OS khi bật máy. Multi-boot cho phép chọn OS khi khởi động.",
                ) +
                Ref(
                  "ジョブ / JCL / パイプ",
                  "Job / JCL / Pipe",
                  "JCL：「Job Control Language」(ジョブ制御言語)。パイプ「|」：UNIX等のOSで、前のコマンドの標準出力を次のコマンドの標準入力につなぐ機能(例：cat 顧客リスト | sort で昇順並べ替え表示)。",
                  "Pipe (|) chuyển đầu ra lệnh trước thành đầu vào lệnh sau (VD: cat list | sort).",
                ) +
                Ref(
                  "スプーリング / スレッド / ポーリング / 遊休時間 / ディスパッチャ / プリエンプティブ",
                  "Spooling / Thread / Polling / Idle / Dispatcher / Preemptive",
                  "スプーリング：入出力待ち中に一時的にディスクに書き出しスループット向上。スレッド：タスク内のさらに細かい実行単位(マルチスレッド)。ポーリング制御：CPUが機器の状態を定期的に監視。遊休時間：アイドルタイム。ディスパッチャ：ディスパッチを行うOSプログラム。<br>●ノンプリエンプティブ方式：実行中タスクが自主的にCPU解放するまで切替しない。●プリエンプティブ方式：OSが時間経過や高優先度タスク出現で強制的に切替する。",
                  "Spooling tăng thông lượng I/O. Thread là đơn vị thực thi nhỏ trong Task. Preemptive cho phép OS cưỡng chế ngắt chuyển Task; Non-preemptive phải đợi Task tự nhả CPU.",
                ),
            },

            // Spread 13: 2-3-1 (8)-(11) (p.139 - p.147)
            {
              main:
                P(139) +
                Num("❽", "記憶管理", "Quản lý bộ nhớ (Memory Management)") +
                bi(
                  "「記憶管理」とは、メモリを有効に利用するために記憶装置の構成を管理する機能のことです。主記憶装置(メインメモリ)以外に仮想記憶(仮想メモリ)を利用することで、実際の主記憶装置の容量より多くのメモリを使用できます。",
                  "Quản lý cấu trúc nhớ để dùng RAM hiệu quả; kết hợp bộ nhớ ảo để dùng nhiều hơn dung lượng RAM vật lý.",
                ) +
                P(140) +
                SubP(
                  "(1) 実記憶管理",
                  "(1) Quản lý bộ nhớ thực (Real Memory)",
                ) +
                bi(
                  "「実記憶管理」とは、主記憶装置にプログラムを有効に配置して、効率よく主記憶装置を使用できるように管理する機能のことです。実記憶管理の方式には、「区画方式」や「スワッピング方式」、「オーバーレイ方式」があります。<br><b>●区画方式</b>：「区画方式」とは、プログラムを実行するときに、主記憶装置をいくつかの区画(パーティション)に分けて、区画ごとにプログラムを配置する方法のことです。区画方式には、次の2つの種類があります。",
                  "Quản lý phân bổ trực tiếp trên RAM thật: <b>● Phương thức phân vùng (Partition)</b> chia RAM thành các vùng:",
                ) +
                Tbl(
                  [
                    ["名称", "Phương thức"],
                    ["説明", "Giải thích"],
                  ],
                  [
                    [
                      ["固定区画方式", "Phân vùng cố định"],
                      [
                        "あらかじめ主記憶装置を固定した大きさの区画に分割する方式。区画にプログラムを配置したとき、区画内の余った部分は再利用できない。<br>●単一区画方式：主記憶装置にひとつの区画を作る。<br>●多重区画方式：主記憶装置に複数の区画を作る。",
                        "Chia trước các vùng kích thước cố định (Đơn phân vùng hoặc Đa phân vùng). Phần thừa trong vùng không dùng lại được.",
                      ],
                    ],
                    [
                      ["可変区画方式", "Phân vùng động (biến đổi)"],
                      [
                        "主記憶装置をプログラムの大きさの区画に合わせて分割する方式。区画は可変のため、余った部分を再利用できる。",
                        "Cấp vùng vừa khít kích thước chương trình, phần dư có thể tái sử dụng.",
                      ],
                    ],
                  ],
                ) +
                bi(
                  "区画方式では、主記憶装置へのプログラムの配置と解放を繰り返すことで、未使用の区画が多数できてしまう「断片化(フラグメンテーション)」が発生することがあります。このような場合、ほかのプログラムを配置できるようにする「コンパクション」という処理を行って、未使用の区画をひとつにまとめます。<br><small>図：①プログラムA,B,C,D → ②B,D終了し空きが散在(Eが入らない) → ③コンパクションで空きを統合 → ④プログラムEを配置。</small>",
                  "Nạp/giải phóng liên tục gây phân mảnh (Fragmentation) các khoảng trống nhỏ lẻ không chứa vừa chương trình lớn; khắc phục bằng <b>Compaction (Nén vùng nhớ)</b> để gom các ô trống thành 1 khối lớn.",
                ) +
                bi(
                  "<b>●スワッピング方式</b>：「スワッピング方式」とは、主記憶装置の容量不足で複数のプログラムを同時に実行できない場合に、実行中のプログラムを中断して補助記憶装置に配置し、優先度の高いプログラムを主記憶装置に配置する方法のことです。優先度の高いプログラムが終了した段階で、元のプログラムを主記憶装置に再配置し再度実行します。実行中のプログラムを中断して補助記憶装置に配置することを「スワップアウト(ロールアウト)」、元のプログラムを主記憶装置に再配置し再度実行されることを「スワップイン(ロールイン)」といいます。",
                  "<b>● Swapping</b>: Khi thiếu RAM, đẩy tạm chương trình đang chạy ra ổ đĩa (<b>Swap-out / Roll-out</b>) để nhường chỗ cho chương trình ưu tiên cao; xong xuôi nạp lại vào RAM (<b>Swap-in / Roll-in</b>).",
                ) +
                P(141) +
                bi(
                  "<b>●オーバーレイ方式</b>：「オーバーレイ方式」とは、主記憶装置の記憶容量より大きなプログラムを実行するために、プログラムをセグメント単位に分割し、プログラムの全体は補助記憶装置に配置したまま、実行に必要なセグメントだけを主記憶装置に配置する方法のことです。オーバーレイ方式では、プログラムをセグメント単位で実行することで、実行に必要な主記憶装置の容量を減らして、主記憶装置を効率的に利用できるようになります。",
                  "<b>● Overlay</b>: Để chạy chương trình lớn hơn RAM, chia thành các Segment và chỉ nạp Segment đang cần thực thi vào RAM, các phần còn lại giữ ở bộ nhớ phụ.",
                ) +
                SubP(
                  "(2) 仮想記憶管理",
                  "(2) Quản lý bộ nhớ ảo (Virtual Memory)",
                ) +
                bi(
                  "「仮想記憶管理」とは、ハードディスクやSSDなどの補助記憶装置の一部を利用して、主記憶装置の記憶容量より大きな記憶空間(仮想記憶)を作成する機能のことです。複数のプログラムを同時に実行したり、画像ファイルなどの大きなデータを編集したりするとき、主記憶装置の記憶容量だけでは足りない場合に、主記憶装置のデータの一部を一時的に補助記憶装置に退避することで、主記憶装置の見かけ上の容量を大きくする効果があります。<br>主記憶装置ではアドレスを実アドレス(主記憶アドレス)で管理しますが、仮想記憶では仮想アドレスとして管理します。そのため、プログラムを実行するとき、仮想記憶上の仮想アドレスを実アドレスに変換する必要があります。この変換を行うハードウェアを「動的アドレス変換機構(DAT：ダット)」といいます。仮想記憶管理の方式には、「ページング方式」や「セグメント方式」などがあります。",
                  "Dùng một phần HDD/SSD làm không gian nhớ ảo lớn hơn RAM thật. Phần cứng <b>DAT (Dynamic Address Translation)</b> dịch địa chỉ ảo sang địa chỉ thực. Gồm Paging và Segmentation.",
                ) +
                P(142) +
                bi(
                  "<b>●ページング方式</b>：「ページング方式」とは、あらかじめ主記憶装置とプログラムを固定長の「ページ」という単位で分割し、効率よくメモリを管理する方法のことです。<br>① 主記憶装置とプログラムをページ単位に分割する。<br>② プログラムの実行に必要なページA・B・Dが主記憶装置にない(ページフォルト)場合、補助記憶装置から主記憶装置に配置する(ページイン)。<br>③ 空きスペースがない場合、必要のないページを判断する(ページリプレースメント)。<br>④ 必要のないページBを補助記憶装置に移動し(ページアウト)、必要なページCを主記憶装置にページインする。",
                  "<b>● Paging (Phân trang)</b>: Chia RAM và chương trình thành các trang cố định (Page). Nếu trang cần dùng chưa có trong RAM gọi là <b>Page Fault</b> → nạp từ đĩa vào (<b>Page-in</b>); nếu đầy RAM thì chọn 1 trang đẩy ra đĩa (<b>Page-out / Page Replacement</b>).",
                ) +
                P(143) +
                bi(
                  "主記憶装置から必要のないページを判断するページリプレースメントには、「ページ置換えアルゴリズム」が使われます。",
                  "Các thuật toán thay thế trang (Page Replacement):",
                ) +
                Tbl(
                  [
                    ["種類", "Thuật toán"],
                    ["説明", "Giải thích"],
                  ],
                  [
                    [
                      ["FIFO方式", "FIFO"],
                      [
                        "最も古くからあるページを選ぶ。FIFOは、「First-In First-Out」の略。",
                        "Chọn trang được nạp vào sớm nhất (vào trước ra trước).",
                      ],
                    ],
                    [
                      ["LRU方式", "LRU"],
                      [
                        "最も長い時間使用されていないページを選ぶ。LRUは、「Least Recently Used」の略。",
                        "Chọn trang lâu nhất chưa được dùng tới.",
                      ],
                    ],
                    [
                      ["NRU方式", "NRU"],
                      [
                        "一定時間使用されていないページを選ぶ。NRUは、「Not Recently Used」の略。",
                        "Chọn trang không được sử dụng trong một khoảng thời gian gần đây.",
                      ],
                    ],
                    [
                      ["LFU方式", "LFU"],
                      [
                        "最も使用頻度が低いページを選ぶ。LFUは、「Least Frequently Used」の略。",
                        "Chọn trang có tần suất sử dụng thấp nhất.",
                      ],
                    ],
                    [
                      ["LIFO方式", "LIFO"],
                      [
                        "最も新しいページを選ぶ。LIFOは、「Last-In First-Out」の略。",
                        "Chọn trang mới nạp vào gần nhất (vào sau ra trước).",
                      ],
                    ],
                  ],
                ) +
                Ex(
                  "次の条件でプログラムを実行する場合に、FIFO方式・LRU方式で必要のないページと判断されるものはどれか。[条件] ・3つまで主記憶装置上にページを配置できる。・プログラムの参照順序：<b>ページA → ページB → ページC → ページA → ページD</b><br>・<b>FIFO方式</b>：①A → ②A,B → ③A,B,C → ④A(命中) → ⑤Dを入れるため最も古くからある<b>ページA</b>をページアウト。<br>・<b>LRU方式(p.144)</b>：①A → ②A,B → ③A,B,C → ④Aを参照(Aが最新使用になる) → ⑤Dを入れるため最も長い時間使用されていない<b>ページB</b>をページアウト。",
                  "3 khung trang, thứ tự A→B→C→A→D: theo <b>FIFO</b> đẩy <b>A</b> ra (vào đầu tiên); theo <b>LRU</b> vì A vừa được dùng lại ở bước 4 nên đẩy <b>B</b> ra (lâu nhất không dùng).",
                ) +
                Labs.pageLab +
                P(144) +
                bi(
                  "<b>●セグメント方式</b>：「セグメント方式」とは、あらかじめプログラムやデータを論理的にひとまとまりにしたセグメント単位で分割し、効率よくメモリを管理する方法のことです。セグメントは可変長のため、セグメントごとに容量が異なります。そのためプログラムを作成する際には、セグメントのサイズに注意する必要があります。",
                  "<b>● Segmentation</b>: Chia theo đơn vị khối logic (Segment) có độ dài thay đổi tùy chức năng.",
                ) +
                Num("❾", "ユーザー管理", "Quản lý người dùng") +
                bi(
                  "コンピュータを使うために必要となるユーザー名やパスワードなどの情報の集まりのことを「ユーザーアカウント」といいます。このユーザーアカウントを管理する機能が「ユーザー管理」です。ユーザーアカウントには、ひとつの「プロファイル」が関連付けられており、ログインするとプロファイルの情報が読み込まれます。また、ユーザーアカウントの種類によっては、利用者ごとにコンピュータ内のファイルやディレクトリ(フォルダ)の使用を制限することもできます。",
                  "Quản lý User Account, mật khẩu, quyền hạn và Profile môi trường của từng người dùng.",
                ) +
                P(145) +
                SubP(
                  "(1) ユーザーアカウントの種類",
                  "(1) Các loại tài khoản người dùng",
                ) +
                Tbl(
                  [
                    ["名称", "Loại tài khoản"],
                    ["説明", "Giải thích"],
                  ],
                  [
                    [
                      ["管理者", "Quản trị viên (Admin)"],
                      [
                        "システム管理者用のユーザーアカウント。システム利用権やファイルアクセス権など、コンピュータのすべての操作が許可された「管理者権限」を持つ。●root(ルート)：UNIX系OSの管理者アカウントのこと。「スーパーユーザー」ともいう。●Administrator(アドミニストレータ)：Windows系OSの管理者アカウントのこと。",
                        "Có toàn quyền hệ thống: <b>root</b> (Superuser trên UNIX/Linux), <b>Administrator</b> (trên Windows).",
                      ],
                    ],
                    [
                      ["ゲスト", "Khách (Guest)"],
                      [
                        "一時的にコンピュータを利用する利用者用のユーザーアカウント。端末利用権だけが与えられ、一切の管理者権限を持たない。",
                        "Tài khoản tạm thời, chỉ có quyền sử dụng cơ bản, không có quyền quản trị.",
                      ],
                    ],
                  ],
                ) +
                SubP(
                  "(2) ディレクトリサービス",
                  "(2) Dịch vụ thư mục (Directory Service)",
                ) +
                bi(
                  "「ディレクトリサービス」とは、ユーザーアカウントやコンピュータの情報などネットワークで使用する様々な情報を、ディレクトリデータベースで集中管理する機能のことです。ネットワーク上でコンピュータを利用する場合、通常は個々のコンピュータにユーザーアカウントの登録が必要ですが、ディレクトリサービスを利用することで、個々のコンピュータにユーザーアカウントを登録する必要がなくなります。",
                  "Quản lý tập trung tài khoản người dùng và tài nguyên mạng trong cơ sở dữ liệu thư mục (VD: Active Directory, LDAP) giúp không phải tạo tài khoản lẻ trên từng máy.",
                ) +
                Num("❿", "ネットワーク管理", "Quản lý mạng") +
                bi(
                  "「ネットワーク管理」では、LANやWANといったネットワークを利用して、ほかのコンピュータ間でデータのやり取りを行うときに、回線制御やプロトコル制御など、通信に関する制御を行います。脅威に対してOSには次のような機能があります。",
                  "Điều khiển truyền thông mạng và các chức năng bảo mật của OS:",
                ) +
                Tbl(
                  [
                    ["機能", "Chức năng"],
                    ["説明", "Giải thích"],
                  ],
                  [
                    [
                      ["アクセス制御", "Kiểm soát truy cập"],
                      [
                        "利用者ごとにシステム利用の許可や拒否を制御する機能。利用者や利用内容を制御することで、データの盗難や改ざんを防ぐ。",
                        "Cấp hoặc từ chối quyền truy cập theo từng người dùng.",
                      ],
                    ],
                    [
                      ["暗号化制御", "Mã hóa"],
                      [
                        "ほかのコンピュータとデータをやり取りするときに、情報が第三者に漏れないような形式に変換する機能(暗号化)。暗号化を利用することで、情報の盗聴を防止できる。",
                        "Mã hóa dữ liệu truyền để ngăn nghe lén.",
                      ],
                    ],
                    [
                      ["ファイアウォール", "Tường lửa (Firewall)"],
                      [
                        "ほかのコンピュータからの不正侵入を防御する機能。インターネットなどネットワークの出入り口で、不正な通信を遮断する。",
                        "Ngăn chặn truy cập trái phép tại cửa ngõ mạng.",
                      ],
                    ],
                    [
                      ["オーディット機能(p.146)", "Kiểm toán (Audit)"],
                      [
                        "ログイン・ログアウトの情報やファイルへのアクセスなどセキュリティに関するイベントを追跡する機能。これにより、利用者のアカウンタビリティを確保したり、コンピュータの不正利用などを発見したりできる。「監査機能」ともいう。",
                        "Theo dõi sự kiện bảo mật (đăng nhập, truy cập file) để đảm bảo trách nhiệm giải trình và phát hiện gian lận.",
                      ],
                    ],
                    [
                      ["ロギング機能(p.146)", "Ghi nhật ký (Logging)"],
                      [
                        "システムのエラーや信頼されていないプロセスが実行されようとしたときの警告、監査の成功または失敗などをログファイルとして保存する機能。障害が発生したときなどに、ログファイルから状態を把握できる。「ログ」とは、履歴を記録すること、またはその履歴のこと。",
                        "Ghi lại nhật ký lỗi, cảnh báo, lịch sử hệ thống vào file Log để điều tra khi có sự cố.",
                      ],
                    ],
                  ],
                ) +
                P(146) +
                Num(
                  "⓫",
                  "言語プロセッサ",
                  "Trình dịch ngôn ngữ (Language Processor)",
                ) +
                bi(
                  "機械語以外のプログラム言語を使って書かれたプログラム(原始プログラム)を、機械語のプログラム(目的プログラム)に変換する作業は、OSの言語プロセッサで行われます。<br><b>原始プログラム(Source) → 言語プロセッサ → 目的プログラム(Object)</b>",
                  "Chuyển mã nguồn (Source Program) sang mã máy (Object Program):",
                ) +
                SubP("(1) アセンブラ", "(1) Assembler (Hợp dịch)") +
                bi(
                  "「アセンブラ」とは、アセンブラ言語で書かれた原始プログラムを目的プログラムに変換する言語プロセッサのことです。アセンブラで変換することを「アセンブル」といいます。反対に、目的プログラムをアセンブラ言語に変換することを、「逆アセンブル」といいます。",
                  "Dịch ngôn ngữ Assembly sang mã máy (Assemble); dịch ngược lại gọi là Disassemble.",
                ) +
                SubP("(2) コンパイラ", "(2) Compiler (Trình biên dịch)") +
                bi(
                  "「コンパイラ」とは、高水準言語で書かれた原始プログラムを一括して目的プログラムに変換する言語プロセッサのことです。コンパイラで変換することを「コンパイル」といいます。<br><b>●コンパイラでの変換手順</b>：<br><b>1. 字句解析</b>：原始プログラムを、変数名や演算子、定数など、文字列の最小単位の字句(トークン)に分ける。<br><b>2. 構文解析</b>：字句をプログラム言語の文法に従って解析する。<br><b>3. 意味解析</b>：変数や演算など構文解析で解析できない部分を解析する。<br><b>4. 最適化(p.147)</b>：処理効率向上のため、プログラムを再編成する。<br><b>5. コード生成(p.147)</b>：目的プログラムを作成する。",
                  "Biên dịch TOÀN BỘ chương trình ngôn ngữ bậc cao sang mã máy qua 5 bước: 1. Phân tích từ vựng (Token) → 2. Phân tích cú pháp → 3. Phân tích ngữ nghĩa → 4. Tối ưu hóa → 5. Sinh mã.",
                ) +
                P(147) +
                bi(
                  "<b>●連係編集プログラム</b>：コンパイラの変換で作成した「目的プログラム」は、そのままでは実行できません。実行可能な目的プログラムを作成するには、「連係編集プログラム」を使って、ほかの目的プログラムや「ライブラリ」との連係を行います。連係編集プログラムは、「リンカ」、「リンケージエディタ」ともいいます。連係ができた目的プログラムは、実行可能な目的プログラム(ロードモジュール)となり、「ローダ」から主記憶装置に読み込まれて実行されます。",
                  "<b>● Trình liên kết (Linker / Linkage Editor)</b>: Ghép Object Program với các thư viện/module khác thành Load Module khả thi, sau đó <b>Loader</b> nạp vào RAM để chạy.",
                ) +
                SubP("(3) インタプリタ", "(3) Interpreter (Trình thông dịch)") +
                bi(
                  "「インタプリタ」とは、高水準言語で書かれた原始プログラムを1行ずつ目的プログラムに変換・実行を繰り返す言語プロセッサのことです。",
                  "Dịch và thực thi TỪNG DÒNG lệnh một của mã nguồn.",
                ) +
                SubP("(4) ジェネレーター", "(4) Generator (Trình sinh mã)") +
                bi(
                  "「ジェネレーター」とは、高水準言語で書かれた原始プログラムを、パラメータに入力した条件に従って、目的プログラムに変換する言語プロセッサのことです。",
                  "Sinh mã chương trình mục tiêu dựa theo các tham số điều kiện đầu vào.",
                ),
              refs:
                Ref(
                  "メモリリーク / 再配置 / プログラムに要求される性質",
                  "Memory Leak / Tái định vị / 4 tính chất chương trình",
                  "メモリリーク：解放されず利用可能メモリが減る現象(解放する仕組みが「ガーベジコレクション」)。再配置(リロケータブル)：別の領域に配置し直しアドレス補正すること。<br><b>4つの性質(p.141)</b>：●<b>再配置可能</b>(リロケータブル)：主記憶のどこにでも配置可能。●<b>再使用可能</b>(リユーザブル)：一度実行後も再ロードせず繰返し使用可能。●<b>再入可能</b>(リエントラント)：実行中に別タスクから同時に呼び出しても正しく動作。●<b>再帰</b>(リカーシブ)：自分自身を呼び出せる。",
                  "Garbage Collection thu hồi bộ nhớ rò rỉ. 4 tính chất: Relocatable (nạp đâu cũng chạy), Reusable (dùng lại được), Reentrant (nhiều task gọi lồng nhau an toàn), Recursive (đệ quy tự gọi chính mình).",
                ) +
                Ref(
                  "DAT / スラッシング / セグメントページング / プロファイル",
                  "DAT / Thrashing / Segmented Paging / Profile",
                  "DAT：「Dynamic Address Translation」の略。スラッシング：ページイン・ページアウトが頻繁に起き処理速度が急低下する現象。セグメントページング：セグメントをさらにページ分割する方式。プロファイル：ユーザーごとのデスクトップやネットワーク設定の集まり。",
                  "Thrashing xảy ra khi thiếu RAM trầm trọng khiến máy chỉ lo hoán đổi trang liên tục làm chậm hệ thống.",
                ) +
                Ref(
                  "LDAP / LAN・WAN / 通信プロトコル / アカウンタビリティ",
                  "LDAP / TCP/IP / Accountability",
                  "LDAP：「Lightweight Directory Access Protocol」。TCP/IP：通信プロトコル。アカウンタビリティ：ソフトウェア保有・使用状況や責任を明確に管理すること。",
                  "LDAP dùng truy vấn cơ sở dữ liệu thư mục qua TCP/IP.",
                ) +
                Ref(
                  "高水準言語 / 中間言語 / クロスコンパイラ / 動的・静的リンキング / JIT / プリプロセッサ",
                  "Ngôn ngữ bậc cao / Trung gian / Cross-compiler / JIT",
                  "中間言語：コンパイル効率化のため一度中間言語に置き換えること。クロスコンパイラ：実行環境と異なるプラットフォーム上で目的プログラムを作ること。動的リンキング：実行時に結合。静的リンキング：実行前に結合。JIT(Just In Time)コンパイラ：実行時に中間言語等を目的プログラムに一括変換。プリプロセッサ：コンパイル前のマクロ展開等の前処理。",
                  "Cross-compiler biên dịch mã cho nền tảng đích khác. JIT biên dịch ngay lúc chạy (Java, .NET).",
                ),
            },

            // Spread 14: 2-3-2 Middleware & 2-3-3 Dev Tools (p.147 - p.150)
            {
              main:
                P(147) +
                Sub(
                  "2-3-2 ミドルウェア",
                  "2-3-2 Phần mềm trung gian (Middleware)",
                  "s2-3-2",
                ) +
                bi(
                  "「ミドルウェア」とは、OSとアプリケーションソフトウェアの中間で動作するソフトウェアのことです。特定の分野のアプリケーションソフトウェア間で共通の基本的な処理を、標準化したインタフェースで提供します。また、アプリケーションソフトウェア(プログラム)からミドルウェアやOSへ命令を伝達するための仕組み(インタフェース)として、「API」があります。APIとは、プログラムの機能等を、外部のほかのプログラムから呼び出すことができる仕組みのことです。APIを利用してプログラム同士が情報交換することで、効率化や高機能化など、単体のプログラムではできなかったことができるようになります。例えば、アプリケーションソフトウェア(プログラム)からデータベース管理システム(DBMS)に接続し、SQLを利用してデータベースの操作ができるAPIとして、「ODBC」があります。",
                  "Middleware chạy giữa OS và ứng dụng. <b>API</b> là giao diện để chương trình gọi tính năng của chương trình khác/OS (VD: <b>ODBC</b> là API giúp ứng dụng kết nối DBMS bằng SQL).",
                ) +
                P(148) +
                Num("❶", "ミドルウェアの種類", "Các loại Middleware") +
                Tbl(
                  [
                    ["名称", "Loại"],
                    ["説明", "Giải thích"],
                  ],
                  [
                    [
                      ["データベース管理システム(DBMS)", "DBMS"],
                      [
                        "共有データベースを管理するミドルウェア。データの一貫性を保ちながら、データを構造的に蓄積する。また、利用者の要求に従って効率的にデータを取り出す機能がある。「Oracle(オラクル)」や「SQL Server(エスキューエル サーバ)」などがこれに該当する。",
                        "Quản lý CSDL dùng chung, đảm bảo nhất quán và truy vấn hiệu quả (Oracle, SQL Server...).",
                      ],
                    ],
                    [
                      ["開発支援ツール", "Công cụ hỗ trợ phát triển"],
                      [
                        "アプリケーションソフトウェアの開発(要件定義、設計、実装・構築、テスト、運用・保守)を支援するミドルウェア。開発に必要となるエディタやコンパイラ、デバッグ、テストなどを支援する「IDE(統合開発環境)」、設計を支援する「CASEツール」などがある。",
                        "Hỗ trợ vòng đời phát triển phần mềm (IDE, CASE tools...).",
                      ],
                    ],
                    [
                      ["運用管理ツール", "Công cụ quản lý vận hành"],
                      [
                        "ネットワーク上のシステムで、システムの安定稼動などのために、クライアントのコンピュータやネットワーク、サーバ、システムに使用されている装置を管理するミドルウェア。",
                        "Giám sát, quản lý máy trạm, máy chủ, mạng hoạt động ổn định.",
                      ],
                    ],
                    [
                      ["通信管理システム", "Hệ thống quản lý truyền thông"],
                      [
                        "異なるプラットフォーム間などで通信を行うときに、同期をとって送信するような通信回線の制御や、文字コードの変換などを行うミドルウェア。",
                        "Kiểm soát đường truyền, chuyển đổi mã ký tự khi giao tiếp khác nền tảng.",
                      ],
                    ],
                    [
                      ["TPモニター", "TP Monitor"],
                      [
                        "トランザクション処理を実現し、トランザクションを効率的に実行するように制御したり、トランザクション処理を監視したりするミドルウェア。「トランザクション処理モニター」ともいう。",
                        "Điều phối và giám sát các giao dịch (Transaction Processing Monitor).",
                      ],
                    ],
                  ],
                ) +
                Num("❷", "ライブラリ", "Thư viện (Library)") +
                bi(
                  "「ライブラリ」とは、アプリケーションソフトウェアでよく利用される関数や機能、データなどをほかのプログラムでも利用できるようにひとつのファイルにまとめたものです。",
                  "Tập hợp các hàm, chức năng, dữ liệu tái sử dụng được đóng gói thành tệp cho nhiều chương trình dùng chung.",
                ) +
                SubP(
                  "(1) ライブラリの場所",
                  "(1) Phân loại theo vị trí liên kết",
                ) +
                Tbl(
                  [
                    ["名称", "Loại"],
                    ["説明", "Giải thích"],
                  ],
                  [
                    [
                      ["動的リンクライブラリ", "Thư viện liên kết động (DLL)"],
                      [
                        "OS内に組み込まれ、必要なときだけ連結・実行されるライブラリ。「DLL」ともいう。",
                        "Nạp và liên kết động chỉ khi chạy cần tới (tiết kiệm RAM).",
                      ],
                    ],
                    [
                      ["静的リンクライブラリ", "Thư viện liên kết tĩnh"],
                      [
                        "実行ファイル内に直接組み込まれるライブラリ。「ロードライブラリ」ともいう。",
                        "Gắn trực tiếp vào file thực thi lúc biên dịch/liên kết.",
                      ],
                    ],
                  ],
                ) +
                SubP("(2) ライブラリの形式", "(2) Phân loại theo định dạng") +
                Tbl(
                  [
                    ["名称", "Loại"],
                    ["説明", "Giải thích"],
                  ],
                  [
                    [
                      ["ソースライブラリ", "Thư viện mã nguồn"],
                      [
                        "複数のアプリケーションソフトウェア間で共通して利用できる、ソースコードが公開されたライブラリのこと。開発工程を大幅に短縮できる。「共有ライブラリ」ともいう。",
                        "Chứa mã nguồn mở chia sẻ chung giúp rút ngắn thời gian lập trình.",
                      ],
                    ],
                    [
                      ["オブジェクトライブラリ", "Thư viện đối tượng"],
                      [
                        "オブジェクト指向で使われるライブラリで、よく使われるクラス(属性やメソッドを定義したもの)をまとめたライブラリのこと。「クラスライブラリ」ともいう。",
                        "Tập hợp các Class định nghĩa sẵn dùng trong lập trình hướng đối tượng.",
                      ],
                    ],
                  ],
                ) +
                P(149) +
                Sub(
                  "2-3-3 開発支援ツール",
                  "2-3-3 Công cụ hỗ trợ phát triển",
                  "s2-3-3",
                ) +
                bi(
                  "「開発支援ツール」とは、システムやアプリケーションソフトウェアなどの開発を行うときに、開発作業を支援するミドルウェアのことです。",
                  "Các phần mềm hỗ trợ quy trình phát triển hệ thống:",
                ) +
                Num("❶", "設計支援ツール", "Công cụ hỗ trợ thiết kế") +
                bi(
                  "システムを開発するとき、ソフトウェア要件定義をもとにソフトウェアの構造とソフトウェア要素(コンポーネント)の設計、データベースの設計、インタフェースの設計といった作業が行われます。これらの作業を支援するためのツールとして、「設計支援ツール」があります。",
                  "Hỗ trợ thiết kế kiến trúc, thành phần phần mềm, CSDL, giao diện từ đặc tả yêu cầu.",
                ) +
                Num(
                  "❷",
                  "プログラミング支援ツール",
                  "Công cụ hỗ trợ lập trình",
                ) +
                bi(
                  "ソフトウェア設計後、実際にシステムを作成する「プログラミング」が行われます。このプログラミングを支援するためのツールとして、ソフトウェアコードを入力してプログラムの作成・編集を行う「エディタ」や、コンパイラを使って作成された目的プログラムを連係し、実行可能なロードモジュールを作成する「連係編集プログラム」があります。",
                  "Gồm Editor (soạn mã nguồn) và Linker (tạo Load Module khả thi).",
                ) +
                Num(
                  "❸",
                  "テストツール・デバッグツール",
                  "Công cụ kiểm thử & gỡ lỗi (Test & Debug)",
                ) +
                bi(
                  "開発したシステムが設計したとおりに動作するかどうかを確認するための「テストツール」や、システムに「バグ」があった場合の検出・調査・修正を行う「デバッグツール」があります。",
                  "Test Tool kiểm tra phần mềm chạy đúng thiết kế; Debug Tool tìm và sửa lỗi (Bug):",
                ) +
                Tbl(
                  [
                    ["名称", "Công cụ"],
                    ["説明", "Giải thích"],
                  ],
                  [
                    [
                      ["アサーションチェッカ", "Assertion Checker"],
                      [
                        "条件が真でなければならない部分にチェック用のソフトウェアコードを挿入し、偽の場合にエラーを出力するツール。",
                        "Chèn mã kiểm tra điều kiện logic; báo lỗi ngay nếu sai điều kiện.",
                      ],
                    ],
                    [
                      ["シミュレーター", "Simulator"],
                      [
                        "想定どおりシステムが動作するか、稼働前にチェックを行うツール。自然科学分野などで、実現しにくい現象をテスト(シミュレーション)するときに使われる。",
                        "Mô phỏng hoạt động hệ thống/hiện tượng bằng phần mềm trước khi chạy thật.",
                      ],
                    ],
                    [
                      ["エミュレーター", "Emulator"],
                      [
                        "コンピュータ上で異なるOSやCPUを擬似的に動作させるツール。マイクロコンピュータのシステムを開発するときに使われる「ICE」などがある。",
                        "Giả lập phần cứng/CPU/OS khác (VD: ICE khi phát triển hệ thống nhúng).",
                      ],
                    ],
                    [
                      ["トレーサー", "Tracer"],
                      [
                        "プログラムの動作過程を追跡し、命令の順番や変数、実行結果などを出力するツール。",
                        "Theo dõi vết thực thi từng lệnh, giá trị biến và kết quả.",
                      ],
                    ],
                    [
                      ["スナップショットダンプ", "Snapshot Dump"],
                      [
                        "特定の命令や条件での変数やレジスタ、主記憶装置の一部の内容(ダンプリスト)を出力するツール。",
                        "Xuất trạng thái biến, thanh ghi, bộ nhớ tại một thời điểm/điều kiện nhất định.",
                      ],
                    ],
                    [
                      ["インスペクター", "Inspector"],
                      [
                        "デバッグ時に、各オブジェクトのデータ構造や値を確認するツール。",
                        "Kiểm tra cấu trúc dữ liệu và giá trị các đối tượng khi gỡ lỗi.",
                      ],
                    ],
                  ],
                ) +
                Num(
                  "❹",
                  "CASEツール",
                  "Công cụ CASE (Computer Aided Software Engineering)",
                ) +
                bi(
                  "「CASE(ケース)」とは、コンピュータ支援ソフトウェア工学の意味で、システムを開発するときの作業効率の向上を目的とした開発方法のことです。CASEでは「CASEツール」と呼ばれる、システム開発の作業を自動化する開発支援ツールが使われます。",
                  "Công cụ tự động hóa và tăng hiệu suất phát triển phần mềm:",
                ) +
                P(150) +
                Tbl(
                  [
                    ["種類", "Loại CASE"],
                    ["説明", "Giải thích"],
                  ],
                  [
                    [
                      ["上流CASEツール", "Upper CASE"],
                      [
                        "システム開発のプロセスにおいて、システム要件定義からソフトウェア設計までの工程(上流工程)を支援するツール。システムの分析や、設計工程において必要な資料の作成などを行う。",
                        "Hỗ trợ giai đoạn thượng nguồn (Định nghĩa yêu cầu → Thiết kế).",
                      ],
                    ],
                    [
                      ["下流CASEツール", "Lower CASE"],
                      [
                        "システム開発のプロセスにおいて、実装・構築から導入・受入れ支援までの工程(下流工程)を支援するツール。ソフトウェア構築やテスト支援などを行う。",
                        "Hỗ trợ giai đoạn hạ nguồn (Lập trình → Kiểm thử → Triển khai).",
                      ],
                    ],
                    [
                      ["保守CASEツール", "Maintenance CASE"],
                      [
                        "システム開発のプロセスにおいて、運用・保守の工程を支援するツール。",
                        "Hỗ trợ giai đoạn vận hành & bảo trì.",
                      ],
                    ],
                    [
                      ["統合CASEツール", "Integrated CASE"],
                      [
                        "上流CASEツール、下流CASEツール、保守CASEツールを合わせたツール。システム開発のすべての工程での開発支援を行う。",
                        "Tích hợp cả 3 loại trên cho toàn bộ vòng đời phát triển.",
                      ],
                    ],
                  ],
                ),
              refs:
                Ref(
                  "API / ODBC / コンポーネントウェア / CORBA",
                  "API / ODBC / Componentware / CORBA",
                  "API：「Application Programming Interface」。ODBC：「Open Database Connectivity」。コンポーネントウェア：再利用可能なソフトウェア部品を組み合わせて開発する手法(JavaBeans, OMGのCORBAなど)。",
                  "API là giao diện kết nối lập trình. Componentware lắp ghép linh kiện phần mềm tái sử dụng (JavaBeans, CORBA).",
                ) +
                Ref(
                  "IDE / バージョン管理 / ツールチェーン / バグ / ICE / CASE",
                  "IDE / Git / Toolchain / Bug / ICE / CASE",
                  "IDE(統合開発環境)：エディタ、コンパイラ、デバッガを統合(JavaではEclipse等)。バージョン管理ツール：変更履歴管理。ツールチェーン：前ツールの出力を次ツールの入力につなぐツール集合。ICE：「In-Circuit Emulator」。CASE：「Computer Aided Software Engineering」。",
                  "IDE tích hợp trình soạn thảo, biên dịch và gỡ lỗi (như Eclipse). Toolchain nối chuỗi công cụ liên tiếp.",
                ) +
                Ref(
                  "開発フレームワーク / EUCとEUD",
                  "Framework / EUC & EUD",
                  "開発フレームワーク：開発のひな型としてクラスやライブラリ集を提供し生産性・標準化を向上。EUC(End User Computing)：利用者が自らシステムを使い業務処理を行う。EUD(End User Developing)：利用者がマクロ等で自らシステム開発に参加する。",
                  "Framework cung cấp bộ khung chuẩn hóa. EUC/EUD là người dùng cuối tự vận hành hoặc tự tạo công cụ.",
                ),
            },

            // Spread 15: 2-3-4 File Management (p.150 - p.155)
            {
              main:
                P(150) +
                Sub(
                  "2-3-4 ファイル管理",
                  "2-3-4 Quản lý tệp (File Management)",
                  "s2-3-4",
                ) +
                bi(
                  "「ファイル」とは、データを扱うときの基本的な単位のことです。ファイルシステムの種類やファイル編成、アクセス手法、ディレクトリなど、コンピュータでファイルを管理する仕組みを理解する必要があります。",
                  '"File" là đơn vị dữ liệu cơ bản. Cần nắm vững hệ thống tệp, cách tổ chức, truy cập, cây thư mục và sao lưu.',
                ) +
                Num(
                  "❶",
                  "ファイルシステムの種類と特徴",
                  "Các loại hệ thống tệp (File System)",
                ) +
                bi(
                  "「ファイルシステム」とは、ハードディスクやSSDなどの記録媒体内でファイルを管理する仕組みのことです。ファイルシステムによって、記録媒体にファイルやディレクトリ(フォルダ)を作成する方法や、記録媒体のボリュームの最大容量などが決められています。OSによって、サポートされているファイルシステムは異なるため、使用するOSに合ったファイルシステムであらかじめボリュームをフォーマットしておく必要があります。",
                  "Cơ chế quản lý tệp/thư mục trên đĩa; cần Format đúng chuẩn hệ thống tệp mà OS hỗ trợ.",
                ) +
                P(151) +
                Tbl(
                  [
                    ["名称", "Hệ thống tệp"],
                    ["説明", "Giải thích"],
                  ],
                  [
                    [
                      ["FAT(ファット)", "FAT"],
                      [
                        "Windowsで使われているファイルシステム。1つのボリュームとして定義できる最大容量は約32Gバイト。1つのファイルの最大サイズは約4Gバイト。「File Allocation Table」の略。",
                        "Dùng trên Windows cũ/USB. Dung lượng volume tối đa ~32GB, kích thước 1 file tối đa ~4GB.",
                      ],
                    ],
                    [
                      ["NTFS", "NTFS"],
                      [
                        "Windowsで使われているファイルシステム。1つのボリュームとして定義できる最大容量は約16Eバイト。1つのファイルが約4Gバイト以上でも保存できる(最大サイズは約16Eバイト)。FATとは異なり、利用者アカウントごとのアクセス権を設定できる。「NT File System」の略。",
                        "Chuẩn chính của Windows hiện đại. Hỗ trợ tối đa ~16EB, lưu file >4GB và phân quyền truy cập theo từng User Account.",
                      ],
                    ],
                  ],
                ) +
                Num(
                  "❷",
                  "アクセス手法とファイル編成",
                  "Phương pháp truy cập và Tổ chức tệp",
                ) +
                bi(
                  "ファイルは複数の「レコード」で構成されており、コンピュータではレコード単位で処理を行います。",
                  'Mỗi tệp gồm nhiều "Bản ghi (Record)".',
                ) +
                SubP(
                  "(1) アクセス手法",
                  "(1) Phương pháp truy cập (Access Method)",
                ) +
                Tbl(
                  [
                    ["名称", "Phương pháp"],
                    ["説明", "Giải thích"],
                  ],
                  [
                    [
                      ["順次アクセス", "Truy cập tuần tự (Sequential)"],
                      [
                        "ファイルの先頭から順番に、レコードにアクセスする方法。「シーケンシャルアクセス」ともいう。",
                        "Đọc lần lượt từng bản ghi từ đầu tệp đến vị trí cần tìm.",
                      ],
                    ],
                    [
                      ["直接アクセス", "Truy cập trực tiếp (Direct/Random)"],
                      [
                        "ファイル内のレコードの順番に関係なく、任意のレコードに直接アクセスする方法。「ランダムアクセス」ともいう。",
                        "Nhảy thẳng tới bản ghi bất kỳ không cần qua các bản ghi trước.",
                      ],
                    ],
                    [
                      ["動的アクセス", "Truy cập động (Dynamic)"],
                      [
                        "順次アクセスと直接アクセスを組み合わせた方法。任意のレコードに直接アクセスしたあと、それ以降は順番にレコードにアクセスする。",
                        "Kết hợp cả hai: nhảy thẳng tới 1 bản ghi rồi đọc tuần tự tiếp.",
                      ],
                    ],
                  ],
                ) +
                SubP(
                  "(2) ファイル編成",
                  "(2) Tổ chức tệp (File Organization - dùng ở Mainframe)",
                ) +
                bi(
                  "<b>●順編成</b>：「順編成」とは、ファイルの先頭から順番にレコードを格納するファイル編成のことです。先頭から順番にレコードを追加するため、記憶装置を効率よく使用できますが、ファイル内の途中の位置にレコードを追加できません。順編成では、順次アクセスだけ行えます。<br><b>●索引順編成</b>：「索引順編成」とは、ファイルを「索引域」や「基本データ域」、「あふれ域」で構成するファイル編成のことです。",
                  "<b>● Tổ chức tuần tự (Sequential)</b>: Lưu nối tiếp từ đầu tệp, chỉ truy cập tuần tự, không chèn vào giữa.<br><b>● Tuần tự có chỉ mục (Indexed Sequential)</b>: Gồm 3 vùng:",
                ) +
                Tbl(
                  [
                    ["名称", "Vùng"],
                    ["説明", "Giải thích"],
                  ],
                  [
                    [
                      ["索引域", "Vùng chỉ mục (Index)"],
                      [
                        "レコードの格納位置が索引として記録された領域。",
                        "Lưu bảng chỉ mục trỏ tới vị trí bản ghi.",
                      ],
                    ],
                    [
                      ["基本データ域", "Vùng dữ liệu chính (Prime)"],
                      [
                        "レコードが記録される領域。レコードはキー値順に記録されている。",
                        "Lưu các bản ghi sắp xếp theo thứ tự khóa.",
                      ],
                    ],
                    [
                      ["あふれ域", "Vùng tràn (Overflow)"],
                      [
                        "基本データ域に入りきらなかったレコードを記録する領域。",
                        "Lưu các bản ghi phát sinh thêm khi vùng chính đã đầy.",
                      ],
                    ],
                  ],
                ) +
                bi(
                  "索引順編成では、索引域からレコードの格納位置を調べ、基本データ域のレコードに直接アクセスします。直接アクセス後、順次アクセスすることもできます。検索処理は高速ですが、レコードの削除や追加を行うと索引域の更新処理に時間がかかるため、アクセス効率や使用効率が低下します。このアクセス効率や使用効率低下の解消には、ファイルの再編成が必要です。",
                  "Hỗ trợ cả truy cập trực tiếp (qua Index) và tuần tự, nhưng thêm/xóa nhiều sẽ làm chậm truy cập nên cần tái tổ chức tệp định kỳ.",
                ) +
                P(152) +
                bi(
                  "<b>●直接編成</b>：「直接編成」とは、レコードのキー値からアドレスを求めるファイル編成のことです。直接編成では、ファイル内の任意の場所にレコードを書き込むことができるので、レコードにアクセスするときは直接アクセスで行われます。レコードの削除や追加が容易という特徴があります。直接編成には、次の2つの方式があります。",
                  "<b>● Tổ chức trực tiếp (Direct)</b>: Tính thẳng địa chỉ từ giá trị khóa, truy cập ngẫu nhiên nhanh, dễ thêm/xóa:",
                ) +
                Tbl(
                  [
                    ["名称", "Cách tính địa chỉ"],
                    ["説明", "Giải thích"],
                  ],
                  [
                    [
                      ["直接アドレス指定方式", "Định địa chỉ trực tiếp"],
                      [
                        "レコードのキー値を、そのままレコードのアドレスとして使用する方式。(例：キー値13 → アドレス13に格納)。ただし、キー値にばらつきが多い場合、ファイルの記憶領域が無駄に使われる。",
                        "Dùng luôn giá trị khóa làm địa chỉ (VD: Khóa 13 → ô 13). Nếu khóa thưa thớt sẽ lãng phí bộ nhớ.",
                      ],
                    ],
                    [
                      ["間接アドレス指定方式", "Định địa chỉ gián tiếp (Hash)"],
                      [
                        "レコードのキー値を一定の規則をもとに計算して、アドレスを求める方式。この計算はハッシュ関数で行われる。計算の結果、異なるキー値のレコードが同じアドレスになることがある(シノニム)。変換後のアドレスを利用できるレコードを「ホームレコード」、利用できないレコードを「シノニムレコード」という。<br>例：71で除算した余りをアドレスにする場合：1504÷71=21余り<b>13</b>(ホーム)、2924÷71=41余り<b>13</b> → <b>シノニム発生！</b>",
                        "Dùng <b>Hàm băm (Hash)</b> tính địa chỉ từ khóa. Nếu 2 khóa khác nhau ra cùng địa chỉ gọi là đụng độ (<b>Synonym</b>): bản ghi đầu chiếm chỗ là Home Record, bản ghi sau là Synonym Record.",
                      ],
                    ],
                  ],
                ) +
                bi(
                  "<b>●区分編成</b>：「区分編成」とは、順編成と索引順編成を組み合わせたファイル編成のことで、ファイルを「ディレクトリ域」と複数の「メンバ域」で構成します。メンバ内での削除・追加時はメンバ全体の再構成が必要になるため効率が下がりますが、メンバ単位での追加や削除は簡単に行うことができます。バージョン管理が容易という特徴があるため、プログラムを格納するライブラリとして利用されます。",
                  "<b>● Tổ chức phân vùng (Partitioned)</b>: Gồm <b>Vùng thư mục (Directory / Sổ đăng ký)</b> và nhiều <b>Vùng thành viên (Member)</b> lưu theo kiểu tuần tự. Dễ quản lý phiên bản, hay dùng làm thư viện lưu chương trình.",
                ) +
                P(153) +
                bi(
                  "<b>●VSAM編成</b>：「VSAM(ブイサム)編成」とは、順編成や索引順編成、直接編成を組み合わせて、アクセス効率の向上を図ったファイル編成のことで、仮想記憶管理で利用されます。VSAM編成ではファイルを「データセット」といい、次の3種類に分けられています：<br>・<b>入力順データセット</b>(順編成に相当) ・<b>キー順データセット</b>(索引順編成に相当) ・<b>相対レコードデータセット</b>(直接編成に相当)",
                  "<b>● Tổ chức VSAM</b>: Kết hợp cả 3 kiểu trên dùng với bộ nhớ ảo, gọi tệp là Dataset (Input-sequenced, Key-sequenced, Relative-record).",
                ) +
                Num(
                  "❸",
                  "ディレクトリ管理",
                  "Quản lý thư mục (Directory Management)",
                ) +
                bi(
                  "「ディレクトリ管理」とは、ファイルの検索をしやすくするために、ファイルを階層的な構造で管理することです。階層のうち、最上位のディレクトリを「ルートディレクトリ」、ディレクトリの下にあるディレクトリを「サブディレクトリ」、基点となる操作対象のディレクトリを「カレントディレクトリ」といいます。ディレクトリは、ツリー型の構造を持っています。",
                  "Quản lý phân cấp dạng cây: Thư mục gốc trên cùng là <b>Root Directory (/)</b>, thư mục con là <b>Subdirectory</b>, thư mục đang đứng làm gốc thao tác là <b>Current Directory</b>.",
                ) +
                Diagrams.dirTree +
                bi(
                  "上の図の「USR」をカレントディレクトリとした場合にファイルの位置を指定する方法には、次の2つがあります。",
                  "Nếu Current Directory là <b>USR</b>, có 2 cách chỉ định đường dẫn tới <b>MYFILE.txt</b>:",
                ) +
                Tbl(
                  [
                    ["指定方法", "Cách chỉ định"],
                    ["説明", "Giải thích"],
                    ["パスの記述", "Ví dụ đường dẫn"],
                  ],
                  [
                    [
                      ["絶対パス", "Đường dẫn tuyệt đối"],
                      [
                        "ルートディレクトリを基点として、目的のファイルまですべてのディレクトリ名とファイル名を階層順に指定する方法。",
                        "Tính từ thư mục gốc (/) đi hết các cấp tới tệp đích.",
                      ],
                      ["/ETC/MYFILE.txt", "/ETC/MYFILE.txt"],
                    ],
                    [
                      ["相対パス", "Đường dẫn tương đối"],
                      [
                        "現在のディレクトリ(カレントディレクトリ)を基点として、目的のファイルの位置を指定する方法。",
                        "Tính từ thư mục hiện tại (USR → lùi 1 cấp bằng .. lên gốc / rồi vào ETC).",
                      ],
                      ["../ETC/MYFILE.txt", "../ETC/MYFILE.txt"],
                    ],
                  ],
                ) +
                P(154) +
                Num("❹", "ファイルの共有", "Chia sẻ tệp (File Sharing)") +
                bi(
                  "ネットワークを構築していると、ネットワーク上でコンピュータのファイルを複数の利用者で共有して利用できます。ネットワーク上で、ディレクトリやファイルを共有するような場合は、「アクセス権」を設定し、利用者ごとに書込みや読取りを制限できます。",
                  "Khi chia sẻ thư mục/tệp qua mạng, cần thiết lập <b>Quyền truy cập (Access Rights)</b> Đọc/Ghi cho từng cá nhân hoặc nhóm người dùng.",
                ) +
                Num("❺", "バックアップ", "Sao lưu dữ liệu (Backup)") +
                bi(
                  "「バックアップ」とは、コンピュータやストレージ(ハードディスクやSSDなど)の障害によって、データやプログラムが破損した場合に備えて、補助記憶装置にファイルをコピーしておくことです。バックアップを行う際の留意点には、次のようなものがあります。",
                  "Sao chép tệp sang thiết bị dự phòng để đề phòng hỏng ổ đĩa/lỗi dữ liệu. Các lưu ý quan trọng:",
                ) +
                RedBox([
                  [
                    "毎日、毎週、毎月など定期的にバックアップを行う。",
                    "Thực hiện sao lưu định kỳ (hằng ngày, hằng tuần, hằng tháng).",
                  ],
                  [
                    "業務処理の終了時など、日常業務に支障のないようにスケジューリングする。",
                    "Lên lịch chạy ngoài giờ (cuối ngày) để không ảnh hưởng công việc.",
                  ],
                  [
                    "バックアップ用の媒体は、バックアップに要する時間や費用を考慮して、バックアップするデータがすべて格納できる媒体を選択する。",
                    "Chọn thiết bị đủ dung lượng chứa toàn bộ dữ liệu với thời gian và chi phí hợp lý.",
                  ],
                  [
                    "バックアップファイルは、ファイルの消失などを回避するために、通常、正副の2つを作成し、別々の場所に保管する。",
                    "Tạo 2 bản (chính - phụ) và cất giữ ở 2 nơi tách biệt để tránh mất mát đồng thời.",
                  ],
                  [
                    "紛失や盗難に注意し、安全な場所に保管する。",
                    "Cất giữ nơi an toàn, đề phòng thất lạc hoặc trộm cắp.",
                  ],
                ]) +
                SubP(
                  "(1) バックアップ対象ファイル",
                  "(1) Đối tượng cần sao lưu",
                ) +
                bi(
                  "コンピュータ内にあるすべてのファイルやレジストリのバックアップを取ろうとすると大容量の記録媒体が必要になり、多くの時間がかかります。OSやアプリケーションソフトウェアは再度インストールすれば、初期の状態に復元できるので、通常バックアップの対象にはしません。利用者が作成した大切なファイルや環境設定を格納したファイルなどをバックアップの対象にします。ただし、障害による影響が大きい場合には、ハードディスク全体やSSD全体をバックアップの対象にします。",
                  "Thường ưu tiên sao lưu tệp dữ liệu quan trọng của người dùng và tệp cấu hình (vì OS/ứng dụng có thể cài lại); trừ hệ thống trọng yếu sẽ sao lưu toàn bộ ổ đĩa.",
                ) +
                P(155) +
                SubP(
                  "(2) バックアップ方法の選択",
                  "(2) Lựa chọn phương pháp sao lưu",
                ) +
                Tbl(
                  [
                    ["種類", "Loại"],
                    ["対象データ", "Dữ liệu sao lưu"],
                    ["復旧方法", "Cách khôi phục (Restore)"],
                    ["Backup/Restore", "Thời gian"],
                  ],
                  [
                    [
                      ["フル(全体)バックアップ", "Full Backup (Toàn phần)"],
                      [
                        "ディスク上のすべてのデータ。",
                        "Toàn bộ dữ liệu trên đĩa.",
                      ],
                      [
                        "フルバックアップをリストア。",
                        "Khôi phục trực tiếp từ bản Full.",
                      ],
                      [
                        "バックアップ：長い / リストア：短い",
                        "Backup: Lâu / Restore: Nhanh",
                      ],
                    ],
                    [
                      ["差分バックアップ", "Differential Backup (Khác biệt)"],
                      [
                        "前回、フルバックアップした時点から変更されたデータ。",
                        "Mọi thay đổi TỪ LẦN FULL BACKUP gần nhất.",
                      ],
                      [
                        "フルバックアップと最後に取った差分バックアップからリストア。",
                        "Khôi phục bản Full + bản Differential CUỐI CÙNG.",
                      ],
                      ["中間", "Trung bình"],
                    ],
                    [
                      ["増分バックアップ", "Incremental Backup (Tăng dần)"],
                      [
                        "前回、バックアップした時点から変更されたデータ。",
                        "Chỉ các thay đổi TỪ LẦN BACKUP (bất kỳ) gần nhất.",
                      ],
                      [
                        "フルバックアップとフルバックアップ以降に取ったすべての増分バックアップを順にリストア。",
                        "Khôi phục bản Full + LẦN LƯỢT TẤT CẢ các bản Incremental sau đó.",
                      ],
                      [
                        "バックアップ：短い / リストア：長い",
                        "Backup: Nhanh / Restore: Lâu",
                      ],
                    ],
                  ],
                ) +
                Diagrams.backup +
                SubP(
                  "(3) バックアップの方法 & (4) バックアップの記録媒体(p.156)",
                  "(3) Cách thực hiện & (4) Phương tiện sao lưu",
                ) +
                bi(
                  "・<b>ファイルやディレクトリ(フォルダ)をコピー</b>：ドラッグアンドドロップやコピー・貼り付けでバックアップ。<br>・<b>バックアップツールの利用</b>：専用のアプリケーションソフトウェアを使ってバックアップ。<br>媒体にはハードディスクやSSD、DVD-R、DVD-RW、DATなどが利用されます。",
                  "Có thể copy trực tiếp thư mục hoặc dùng phần mềm chuyên dụng lên HDD, SSD, DVD-R/RW, băng từ DAT...",
                ),
              refs:
                Ref(
                  "ボリューム / exFAT / E(エクサ) / 物理・論理レコード / ファイル編成",
                  "Volume / exFAT / Exa / Record",
                  "ボリューム：パーティション。exFAT(Extended FAT)：リムーバブルメディア向け、最大2Tバイト。E(エクサ)＝10¹⁸。物理レコード(複数論理レコードをまとめた単位)／論理レコード(プログラム内の処理単位)。ファイル編成はWindows/UNIXでは使われず汎用機向け。",
                  "exFAT tối đa 2TB dùng cho thẻ nhớ/USB. 1 Exa = 10¹⁸.",
                ) +
                Ref(
                  "「.」「..」記号 / 表記 / 検索 / 参照情報(リンク)",
                  "Ký hiệu . và .. / Symlink / Shortcut / Alias",
                  "「.」はカレントディレクトリ、「..」はひとつ上の親ディレクトリ。区切り文字はOSにより「/」または「\\」。シンボリックリンク(UNIX系)、ショートカット(Windows)、エイリアス(macOS)は実体への参照情報。",
                  "「.」là thư mục hiện tại,「..」là thư mục cha. Symlink (UNIX), Shortcut (Windows), Alias (macOS) đều là liên kết trỏ tới file gốc.",
                ) +
                Ref(
                  "多重バックアップ / リストア / 世代管理",
                  "Sao lưu đa tầng / Restore / Quản lý thế hệ",
                  "多重バックアップ：二重・三重にバックアップ。リストア：バックアップ内容をディスク上に戻すこと。世代管理：誤上書き等に備え過去のバックアップを何世代分か保管しておくこと。",
                  "Restore là phục hồi dữ liệu từ bản sao lưu. Quản lý thế hệ giữ lại nhiều bản cũ theo thời gian.",
                ),
            },

            // Spread 16: 2-3-5 OSS (p.156 - p.158)
            {
              main:
                P(156) +
                Sub(
                  "2-3-5 OSS",
                  "2-3-5 Phần mềm nguồn mở (Open Source Software)",
                  "s2-3-5",
                ) +
                bi(
                  "「OSS」とは、ソフトウェアの作成者がソースコードを公開し、著作権を守りながら誰でもソフトウェアの改変や再頒布を可能にしたものです。「オープンソースソフトウェア」ともいいます。<br>商用ソフトウェアは、有償で頒布を行っていますが、一定期間内は無料で保証を行っています。それに対して、OSSは、無保証を原則とし再頒布を自由に行うことで、ソフトウェアを発展させようとする狙いがあります。OSSには、次のような特徴があります。",
                  '"OSS" là phần mềm mà tác giả công khai mã nguồn, cho phép mọi người chỉnh sửa và tái phân phối miễn phí (thường kèm nguyên tắc không bảo hành) nhằm thúc đẩy phần mềm phát triển:',
                ) +
                RedBox([
                  ["自由な再頒布を許可する。", "Cho phép tự do tái phân phối."],
                  [
                    "ソースコードの頒布を許可する。",
                    "Cho phép phân phối kèm mã nguồn.",
                  ],
                  [
                    "派生ソフトウェアの頒布を許可する。",
                    "Cho phép phân phối phần mềm phái sinh.",
                  ],
                  [
                    "オリジナルのソースコードの完全性を守る。",
                    "Bảo vệ tính toàn vẹn của mã nguồn gốc.",
                  ],
                  [
                    "個人やグループに対して差別をしない。",
                    "Không phân biệt đối xử cá nhân hay tổ chức.",
                  ],
                  [
                    "利用分野に対して差別をしない。",
                    "Không phân biệt lĩnh vực sử dụng (thương mại, học thuật...).",
                  ],
                  [
                    "再頒布時に追加ライセンスを必要としない。",
                    "Không yêu cầu giấy phép bổ sung khi tái phân phối.",
                  ],
                  [
                    "特定ソフトウェアに依存しない。",
                    "Không phụ thuộc vào phần mềm cụ thể nào.",
                  ],
                  [
                    "同じ媒体で頒布されるほかのソフトウェアを制限しない。",
                    "Không hạn chế các phần mềm khác phân phối chung trên cùng phương tiện.",
                  ],
                  [
                    "特定の技術やインタフェースに依存しない。",
                    "Không phụ thuộc vào một công nghệ hay giao diện cụ thể nào.",
                  ],
                ]) +
                Num("❶", "OSSの種類と特徴", "Các loại OSS và đặc điểm") +
                SubP("(1) UNIX系OS", "(1) Hệ điều hành họ UNIX") +
                bi(
                  "OSSとして配布されたUNIXは、当初、アメリカの企業や大学、政府機関で急速に普及し、その後企業や大学でさらに独自の改良が行われた結果、いろいろなUNIX系OSが開発されました。<br><b>●System V(システムファイブ)系(p.157)</b>：オリジナルのUNIXをもとにした、一連のOSです。商用UNIXとして各メーカの汎用コンピュータに搭載されていることが多いという特徴があります。",
                  "Từ UNIX ban đầu phát triển ra các nhánh: <b>● Nhánh System V</b> (thường dùng thương mại trên máy chủ các hãng):",
                ) +
                P(157) +
                Tbl(
                  [
                    ["名称", "Tên OS"],
                    ["説明", "Giải thích"],
                  ],
                  [
                    [
                      ["SunOS(サンオーエス)", "SunOS"],
                      [
                        "サン・マイクロシステムズ社が開発したUNIX互換OS。バージョン5以降、「Solaris(ソラリス)」と改称された。",
                        "Do Sun Microsystems phát triển; từ bản 5 đổi tên thành Solaris.",
                      ],
                    ],
                    [
                      ["HP-UX", "HP-UX"],
                      [
                        "ヒューレット・パッカード社が開発したUNIX互換OS。「Hewlett Packard UniX」の略。",
                        "Do Hewlett-Packard (HP) phát triển.",
                      ],
                    ],
                    [
                      ["AIX", "AIX"],
                      [
                        "IBM社が開発したUNIX互換OS。「Advanced Interactive eXecutive」の略。",
                        "Do IBM phát triển.",
                      ],
                    ],
                    [
                      ["UnixWare(ユニックスウェア)", "UnixWare"],
                      [
                        "System Vのライセンスを取得したノベル社から配布されたUNIX互換OS。PC/AT互換機で動作する。バージョン8以降、「Open UNIX(オープンユニックス)」と改称された。",
                        "Do Novell phân phối chạy trên PC/AT; bản 8 đổi thành Open UNIX.",
                      ],
                    ],
                  ],
                ) +
                bi(
                  "<b>●BSD系</b>：カリフォルニア大学バークレー校が開発したUNIX系OSをもとにした、一連のOSです。BSD系のOSには、次のようなものがあります。",
                  "<b>● Nhánh BSD</b> (phát triển từ ĐH UC Berkeley):",
                ) +
                Tbl(
                  [
                    ["名称", "Tên OS"],
                    ["説明", "Giải thích"],
                  ],
                  [
                    [
                      ["NetBSD(ネットビーエスディー)", "NetBSD"],
                      [
                        "4.4BSDをもとに開発されたUNIX互換OS。移植性が高く、PC/AT互換機やゲーム機などの様々なプラットフォームで動作する。",
                        "Tính khả chuyển cao, chạy trên nhiều nền tảng phần cứng.",
                      ],
                    ],
                    [
                      ["FreeBSD(フリービーエスディー)", "FreeBSD"],
                      [
                        "386BSDと4.4BSDをもとに開発されたUNIX互換OS。",
                        "Rất phổ biến cho máy chủ mạng và nhúng.",
                      ],
                    ],
                    [
                      ["OpenBSD(オープンビーエスディー)", "OpenBSD"],
                      [
                        "NetBSDをもとに開発されたUNIX互換OS。ほかのUNIX系OSに比べて、セキュリティが高いという特徴がある。",
                        "Nổi tiếng với mức độ bảo mật cực cao.",
                      ],
                    ],
                  ],
                ) +
                bi(
                  "<b>●Linux系</b>：「Linux」は、UNIX互換として一から作成されたOSです。通常、Linuxはカーネルとアプリケーションソフトウェアなどを組み合わせた「ディストリビューション」という態で配布されます。そのため、厳密な意味でのLinuxは、OSのカーネルのことを指します(Linuxカーネル)。",
                  "<b>● Nhánh Linux</b>: Viết mới hoàn toàn tương thích UNIX, phân phối dưới dạng các bản Distribution.",
                ) +
                SubP("(2) LAMP・LAPP", "(2) Bộ phần mềm Web LAMP・LAPP") +
                bi(
                  "「LAMP(ランプ)」や「LAPP(ラップ)」とは、Webアプリケーション開発の環境構築のために使われるOSSの組合せのことで、それぞれのOSSの頭文字を並べたものです。",
                  "Tổ hợp các phần mềm OSS ghép chữ cái đầu dùng dựng môi trường ứng dụng Web:",
                ) +
                Tbl(
                  [
                    ["組合わせ", "Thành phần"],
                    ["LAMP", "LAMP"],
                    ["LAPP", "LAPP"],
                  ],
                  [
                    [
                      ["OS", "Hệ điều hành"],
                      ["<b>L</b>inux", "<b>L</b>inux"],
                    ],
                    [
                      ["Webサーバソフトウェア", "Web Server"],
                      ["<b>A</b>pache", "<b>A</b>pache"],
                    ],
                    [
                      ["リレーショナルデータベース管理システム", "RDBMS"],
                      ["<b>M</b>ySQL", "<b>P</b>ostgreSQL"],
                    ],
                    [
                      ["プログラム言語(スクリプト言語)", "Ngôn ngữ Script"],
                      ["<b>P</b>HP/Perl/Python", "<b>P</b>HP/Perl/Python"],
                    ],
                  ],
                ) +
                P(158) +
                Num(
                  "❷",
                  "ライセンスの種類と特徴",
                  "Các loại giấy phép OSS và đặc điểm",
                ) +
                bi(
                  "OSSは、無保証を原則としていますが、ソフトウェアの発展のために一定の条件での利用、改変、再頒布を認めています。OSSのライセンスは、二次著作物作成時のライセンスの適用などの違いによって、いろいろな種類があります。",
                  "Các giấy phép OSS khác nhau ở quy định công khai mã nguồn khi tạo phần mềm phái sinh:",
                ) +
                Tbl(
                  [
                    ["名称", "Giấy phép"],
                    ["説明", "Giải thích"],
                  ],
                  [
                    [
                      ["GPL", "GPL"],
                      [
                        "FSFによって提唱された、コピーレフトを実現するライセンス。GPLが適用された著作物はソースコードを公開する必要がある。また、GPLが適用された著作物を二次著作する場合にも、GPLが適用される。FSFが進めているGNU(UNIX互換ソフトウェア群の開発プロジェクト)で採用されている。「GNU General Public License」の略。GNUは、FSFの主な活動内容のひとつ。",
                        "Tính chất <b>Copyleft</b> mạnh: Bắt buộc công khai mã nguồn và mọi tác phẩm phái sinh cũng phải dùng giấy phép GPL.",
                      ],
                    ],
                    [
                      ["BSDL", "BSDL"],
                      [
                        "再頒布の際に著作権表示を行うことを条件に、利用、改変、再頒布を認めたライセンス。条件を満たしたGPLが適用された著作物を二次著作する場合、ソースコードを公開せずに頒布できる。また、BSDLが適用された著作物を二次著作する場合、ライセンスは制限されない。BSDLをもとに作成されたライセンスに「Apacheライセンス」がある。「Berkeley Software Distribution License」の略。",
                        "Chỉ cần giữ thông báo bản quyền, cho phép sửa và phân phối lại (kể cả phần mềm thương mại đóng mã nguồn). Apache License dựa trên BSDL.",
                      ],
                    ],
                    [
                      ["MPL", "MPL"],
                      [
                        "ネットスケープコミュニケーションズ社とMozilla Organization(モジラオーガニゼーション)社によって提唱された、コピーレフトを実現するライセンス。MPLが適用された著作物はソースコードを公開する必要がある。ただし、MPLが適用された著作物に独自に開発したソースコードを組み合わせ、そのバイナリコードを頒布する場合、MPLが適用された著作物のソースコードだけを公開する。主に、Firefox(ファイアーフォックス)、Thunderbird(サンダーバード)などのMozilla Foundation(モジラファウンデーション)社のソフトウェアで採用されている。「Mozilla Public License」の略。",
                        "Copyleft ở mức tệp: Mã gốc MPL phải công khai khi sửa, nhưng mã mới viết riêng ghép vào có thể giữ kín (dùng cho Firefox, Thunderbird).",
                      ],
                    ],
                  ],
                ) +
                Num(
                  "❸",
                  "OSSの活用・利用と考慮点",
                  "Ứng dụng OSS và những điểm cần cân nhắc",
                ) +
                bi(
                  "OSSには、UNIX系OSだけでなく、ミドルウェアや業務用のアプリケーションソフトウェアなど様々なものがあり、それらが活用されています。しかし、OSSを業務に利用する場合、低コストに抑えることができる反面、瑕疵のために利用時の安全性や信頼性に問題がある可能性があります。OSSは基本的には無保証なため、問題が発生したときには利用者自身で対処するか、信頼できるメーカなどにサポートを依頼する必要がありますが、その際コスト面の考慮も必要です。サポートを有料で行っているOSSもあります。また、OSSのライセンスによっては頒布時にソースコードの公開が必要になるため、OSSをもとに業務用のアプリケーションソフトウェアを開発する場合は、ライセンスについても考慮する必要があります。",
                  "Ưu điểm của OSS là tiết kiệm chi phí, nhưng vì nguyên tắc không bảo hành nên doanh nghiệp cần cân nhắc rủi ro lỗi kỹ thuật (瑕疵), chi phí thuê hỗ trợ bảo trì và ràng buộc công khai mã nguồn của từng loại giấy phép.",
                ),
              refs:
                Ref(
                  "OSS / OSI / ソースコード公開 / オープンソースライブラリ",
                  "OSS / OSI / Thư viện nguồn mở",
                  "OSS：「Open Source Software」。OSI：「the Open Source Initiative」(OSSの定義策定団体)。社内利用のみで再頒布しない場合は改変してもソースコード公開不要。<br>●CPAN：Perlのライブラリ群。●PEAR：PHPのライブラリ群。●jQuery：JavaScriptのライブラリ群。",
                  "Nếu chỉ dùng nội bộ không tái phân phối thì không bắt buộc công khai mã nguồn chỉnh sửa. CPAN (Perl), PEAR (PHP), jQuery (JS).",
                ) +
                Ref(
                  "The Open Group / BSD / バザー方式 / OSS言語",
                  "The Open Group / BSD / Bazaar / Ngôn ngữ",
                  "The Open Group：UNIX標準化団体。BSD：「Berkeley Software Distribution」。バザー方式：不特定多数の参加者で開発協力する方式(Linux等)。OSSスクリプト言語：Perl、Python、Ruby。",
                  "Mô hình Bazaar cho phép đông đảo cộng đồng cùng phát triển (như Linux).",
                ) +
                Ref(
                  "デュアルライセンス / LGPL / FSF / コピーレフト / 瑕疵 / Hadoop",
                  "Dual License / LGPL / FSF / Copyleft / Hadoop",
                  "デュアルライセンス：2種のライセンスを提示し利用者が選択。LGPL(Lesser GPL)：GPL派生で再頒布時のソース開示義務を和らげた形式。FSF：「Free Software Foundation」。コピーレフト：公開されたソフトは誰もが利用・改変・再頒布できる考え方。瑕疵(かし)：機能や品質の欠陥。Apache Hadoop：MapReduceによる大規模データ分散処理フレームワーク。",
                  "LGPL nới lỏng nghĩa vụ công khai mã hơn GPL khi liên kết thư viện. Copyleft đối lập với Copyright độc quyền. Apache Hadoop dùng MapReduce xử lý Big Data.",
                ),
            },
          ],
          quizId: "quiz2_3",
        },
      ];

      // ==================== INTERACTIVE QUIZZES (AFTER 2-1, 2-2, 2-3 & 2-4) ====================
      const Quizzes = {
        quiz2_1: {
          titleJ: "演習問題 2-1：コンピュータ構成要素",
          titleV: "Bài tập tương tác 2-1: Cấu tạo phần cứng máy tính",
          questions: [
            {
              type: "mcq",
              j: "命令の実行において、命令内のアドレス部の値と「ベースレジスタ」の値を加算して実効アドレスを求める方式はどれか。",
              v: "Cách xác định địa chỉ hiệu dụng bằng cách cộng giá trị phần địa chỉ với thanh ghi cơ sở (Base Register) gọi là gì?",
              opts: [
                ["即値アドレス指定方式", "Định địa chỉ tức thì (Immediate)"],
                ["直接アドレス指定方式", "Định địa chỉ trực tiếp (Direct)"],
                ["ベースアドレス指定方式", "Định địa chỉ cơ sở (Base)"],
                ["相対アドレス指定方式", "Định địa chỉ tương đối (Relative)"],
              ],
              ans: 2,
              expJ: "ベースアドレス指定方式は、アドレス部の値＋ベースレジスタの値で実効アドレスを算出します(p.98)。",
              expV: "Base Addressing cộng phần địa chỉ với Base Register (p.98).",
            },
            {
              type: "mcq",
              j: "入出力処理の完了やタイマ経過など、CPU外部の周辺機器が原因で発生する割込みはどれか。",
              v: "Loại ngắt nào phát sinh do các thiết bị ngoại vi bên ngoài CPU (như hết thời gian Timer, xong I/O)?",
              opts: [
                ["内部割込み", "Ngắt trong (Internal)"],
                ["外部割込み", "Ngắt ngoài (External)"],
                ["SVC割込み", "Ngắt SVC"],
                ["ページフォルト", "Lỗi trang (Page Fault)"],
              ],
              ans: 1,
              expJ: "タイマ割込みや入出力割込みは「外部割込み」、プログラムのエラーやSVC割込みは「内部割込み」です(p.99)。",
              expV: "Ngắt Timer và I/O thuộc Ngắt ngoài; lỗi chương trình và SVC thuộc Ngắt trong (p.99).",
            },
            {
              type: "calc",
              j: "2.5GHz、10CPIのCPUにおける「1命令当たりの実行時間」は何ナノ秒(ns)か？(数値のみ)",
              v: "CPU xung nhịp 2.5GHz, 10 CPI mất bao nhiêu nano giây (ns) để thực thi 1 lệnh? (Chỉ nhập số)",
              ans: 4,
              tol: 0.01,
              unit: "ナノ秒 (ns)",
              expJ: "1クロック＝1÷(2.5×10⁹)＝0.4ns。1命令＝0.4ns×10CPI＝4ナノ秒(p.100)。",
              expV: "1 chu kỳ = 1/(2.5×10⁹) = 0.4 ns → 1 lệnh = 0.4 × 10 = 4 ns.",
            },
            {
              type: "calc",
              j: "キャッシュのヒット率80%、キャッシュアクセス時間10ns、主記憶アクセス時間60nsのとき、実効アクセス時間は何nsか？",
              v: "Hit rate 80%, Cache 10ns, Main Memory 60ns. Thời gian truy cập hiệu dụng là bao nhiêu ns?",
              ans: 20,
              tol: 0.01,
              unit: "ns",
              expJ: "0.8×10 ＋ (1－0.8)×60 ＝ 8 ＋ 12 ＝ 20ナノ秒(p.108–109)。",
              expV: "0.8×10 + 0.2×60 = 8 + 12 = 20 ns.",
            },
            {
              type: "mcq",
              j: "キャッシュメモリと主記憶装置の両方に同時に書込みを行う方式はどれか。",
              v: "Phương thức ghi đồng thời vào cả Cache Memory và Bộ nhớ chính là gì?",
              opts: [
                ["ライトバック方式", "Write-Back"],
                ["ライトスルー方式", "Write-Through"],
                ["メモリインタリーブ", "Memory Interleaving"],
                ["DMA方式", "DMA"],
              ],
              ans: 1,
              expJ: "ライトスルー方式は両方に同時書込み、ライトバック方式は退避時に主記憶へ書き込みます(p.107)。",
              expV: "Write-Through ghi đồng thời cả hai; Write-Back chỉ ghi xuống RAM khi đẩy khỏi Cache (p.107).",
            },
            {
              type: "calc",
              j: "FHD(1920×1080ドット)で65,536色(16ビット)を表示するのに必要なVRAM容量は何バイトか？(数値のみ)",
              v: "Màn hình FHD (1920×1080), hiển thị 65,536 màu (16 bit) cần tối thiểu bao nhiêu Byte VRAM? (Nhập số nguyên)",
              ans: 4147200,
              tol: 1,
              unit: "バイト (Byte)",
              expJ: "1920×1080×16ビット÷8 ＝ 4,147,200バイト(p.119)。",
              expV: "1920 × 1080 × 16 ÷ 8 = 4,147,200 Byte.",
            },
            {
              type: "mcq",
              j: "CPUを介さずに「DMAコントローラ」が周辺機器と主記憶間のデータ転送を制御する方式はどれか。",
              v: "Phương thức truyền dữ liệu trực tiếp giữa ngoại vi và RAM qua mạch chuyên dụng không qua CPU là gì?",
              opts: [
                ["プログラム制御方式(PIO)", "PIO"],
                ["DMA方式", "DMA"],
                ["スーパースカラ方式", "Superscalar"],
                ["パイプライン方式", "Pipeline"],
              ],
              ans: 1,
              expJ: "DMA(Direct Memory Access)方式はCPUを介さず高速転送します(p.116)。",
              expV: "DMA dùng DMA Controller truyền trực tiếp không làm bận CPU (p.116).",
            },
          ],
        },
        quiz2_2: {
          titleJ: "演習問題 2-2：システム構成要素",
          titleV: "Bài tập tương tác 2-2: Cấu trúc & Đánh giá hệ thống",
          questions: [
            {
              type: "mcq",
              j: "同じ構成の2組のシステムで同一処理を同時に行い、処理結果を照合(クロスチェック)して信頼性を高める構成はどれか。",
              v: "Mô hình 2 hệ thống chạy đồng thời cùng tác vụ rồi đối chiếu (Cross-check) kết quả gọi là gì?",
              opts: [
                ["デュプレックスシステム", "Duplex System"],
                ["デュアルシステム", "Dual System"],
                ["ロードシェアリングシステム", "Load Sharing"],
                ["コールドスタンバイ", "Cold Standby"],
              ],
              ans: 1,
              expJ: "デュアルシステムは同時実行＋照合、デュプレックスシステムは主系と従系(待機系)の構成です(p.122–123)。",
              expV: "Dual System chạy song song và đối chiếu; Duplex System gồm 1 hệ chính + 1 hệ chờ (p.122–123).",
            },
            {
              type: "mcq",
              j: "すべてのハードディスクにデータとパリティ情報を分散して記録し、1台故障しても復旧できるRAIDレベルはどれか。",
              v: "Mức RAID nào phân tán cả dữ liệu lẫn Parity đều lên tất cả ổ đĩa, chịu lỗi tối đa 1 ổ?",
              opts: [
                ["RAID0", "RAID 0"],
                ["RAID1", "RAID 1"],
                ["RAID3", "RAID 3"],
                ["RAID5", "RAID 5"],
              ],
              ans: 3,
              expJ: "RAID5は「パリティ付きストライピング」、RAID3はパリティ専用ディスクを使用、RAID6は2台同時故障に対応します(p.128)。",
              expV: "RAID 5 phân tán Parity đều; RAID 3 dùng 1 ổ Parity riêng; RAID 6 chịu được hỏng 2 ổ (p.128).",
            },
            {
              type: "mcq",
              j: "故障が発生したとき、システムを安全な状態に固定して事故を防ぐ設計考え方はどれか(例：信号機故障時に全方向を赤にする)。",
              v: "Nguyên tắc thiết kế đưa hệ thống về trạng thái an toàn khi hỏng (VD: đèn giao thông lỗi chuyển hết sang đỏ) là gì?",
              opts: [
                ["フェールソフト", "Fail Soft"],
                ["フェールセーフ", "Fail Safe"],
                ["フェールプルーフ", "Fail Proof"],
                ["フェールアボイダンス", "Fail Avoidance"],
              ],
              ans: 1,
              expJ: "フェールセーフは安全側固定、フェールソフトは機能縮退運転、フェールプルーフは誤操作防止です(p.129)。",
              expV: "Fail Safe khóa an toàn; Fail Soft giảm tải tối thiểu; Fail Proof chống thao tác nhầm (p.129).",
            },
            {
              type: "calc",
              j: "稼働率0.8の装置を2台「並列」に接続したシステムの稼働率はいくらか？(小数第2位まで)",
              v: "Hai thiết bị độ sẵn sàng 0.8 mắc SONG SONG có độ sẵn sàng tổng hợp là bao nhiêu? (VD: 0.96)",
              ans: 0.96,
              tol: 0.001,
              unit: "",
              expJ: "並列稼働率 ＝ 1－(1－0.8)×(1－0.8) ＝ 1－0.04 ＝ 0.96(p.133)。",
              expV: "1 - (1 - 0.8) × (1 - 0.8) = 1 - 0.04 = 0.96.",
            },
            {
              type: "calc",
              j: "MTBFが180時間、MTTRが20時間のシステムの稼働率はいくらか？(小数第1位まで)",
              v: "Hệ thống có MTBF = 180 giờ, MTTR = 20 giờ. Độ sẵn sàng là bao nhiêu?",
              ans: 0.9,
              tol: 0.001,
              unit: "",
              expJ: "稼働率 ＝ 180÷(180＋20) ＝ 180÷200 ＝ 0.9(p.132)。",
              expV: "180 ÷ (180 + 20) = 0.9.",
            },
            {
              type: "mcq",
              j: "RASISの5項目のうち、「S」が表す2つの言葉の組合せとして正しいものはどれか。",
              v: "Trong RASIS, chữ 'S' đầu tiên và chữ 'S' cuối cùng đại diện cho cặp khái niệm nào?",
              opts: [
                [
                  "保守性(Serviceability) と 安全性(Security)",
                  "Serviceability & Security",
                ],
                ["信頼性 と 可用性", "Reliability & Availability"],
                ["拡張性 と 安定性", "Scalability & Stability"],
                ["完全性 と 保守性", "Integrity & Serviceability"],
              ],
              ans: 0,
              expJ: "RASIS＝Reliability(信頼性), Availability(可用性), Serviceability(保守性), Integrity(完全性), Security(安全性)です(p.131)。",
              expV: "RASIS: Reliability, Availability, Serviceability, Integrity, Security (p.131).",
            },
          ],
        },
        quiz2_3: {
          titleJ: "演習問題 2-3：ソフトウェア",
          titleV: "Bài tập tương tác 2-3: Phần mềm & Hệ điều hành",
          questions: [
            {
              type: "mcq",
              j: "実行状態のタスクが入出力処理(SVC割込み)を要求したとき、タスクはどの状態に遷移するか。",
              v: "Khi Task đang chạy (Running) cần thực hiện nhập/xuất (ngắt SVC), nó chuyển sang trạng thái nào?",
              opts: [
                ["実行可能状態", "Ready (Sẵn sàng)"],
                ["待ち状態", "Waiting (Chờ)"],
                ["タスクの消滅", "Kết thúc"],
                ["スワップイン", "Swap-in"],
              ],
              ans: 1,
              expJ: "入出力処理完了まではCPUを解放して「待ち状態」に遷移します(p.138)。",
              expV: "Task nhả CPU để chờ I/O hoàn tất nên chuyển sang trạng thái Chờ - Waiting (p.138).",
            },
            {
              type: "mcq",
              j: "固定長ページング方式で「ページA→B→C→A→D」と参照したとき(3枠)、LRU方式で最後にページアウトされるのはどれか。",
              v: "Với 3 khung trang và chuỗi truy cập A→B→C→A→D, thuật toán LRU đẩy trang nào ra ở bước cuối?",
              opts: [
                ["ページA", "Trang A"],
                ["ページB", "Trang B"],
                ["ページC", "Trang C"],
                ["ページD", "Trang D"],
              ],
              ans: 1,
              expJ: "ステップ4でAが再参照されるため、最も長く使われていないページBが追い出されます(p.144)。",
              expV: "Ở bước 4 trang A vừa được dùng lại nên trang lâu chưa dùng nhất là B bị đẩy ra (p.144).",
            },
            {
              type: "mcq",
              j: "「/」の下に「USR」と「ETC」があり、ETCの中に「MYFILE.txt」がある。カレントディレクトリが「USR」のとき、MYFILE.txtの相対パスはどれか。",
              v: "Dưới '/' có 'USR' và 'ETC', trong ETC có 'MYFILE.txt'. Khi đang đứng ở 'USR', đường dẫn tương đối tới MYFILE.txt là gì?",
              opts: [
                ["/ETC/MYFILE.txt", "/ETC/MYFILE.txt"],
                ["./ETC/MYFILE.txt", "./ETC/MYFILE.txt"],
                ["../ETC/MYFILE.txt", "../ETC/MYFILE.txt"],
                ["../../MYFILE.txt", "../../MYFILE.txt"],
              ],
              ans: 2,
              expJ: "USRから「..」で親(/)へ上がり、ETCへ降りるので「../ETC/MYFILE.txt」です(p.153)。",
              expV: "Lùi 1 cấp bằng '..' lên '/' rồi vào ETC: ../ETC/MYFILE.txt (p.153).",
            },
            {
              type: "mcq",
              j: "月曜日にフルバックアップ、火・水曜日に「増分バックアップ」を行った。水曜日の障害からリストアする手順として正しいものはどれか。",
              v: "Thứ 2 chạy Full Backup, Thứ 3 và Thứ 4 chạy Incremental Backup. Để khôi phục sau sự cố tối Thứ 4 cần làm gì?",
              opts: [
                [
                  "月曜日のフルと水曜日の増分だけを使う",
                  "Chỉ dùng Full T2 và Incremental T4",
                ],
                [
                  "月曜日のフルと火・水曜日のすべての増分を順に使う",
                  "Dùng Full T2 rồi khôi phục lần lượt cả Incremental T3 và T4",
                ],
                ["水曜日の増分だけを使う", "Chỉ dùng Incremental T4"],
                ["火曜日の増分だけを使う", "Chỉ dùng Incremental T3"],
              ],
              ans: 1,
              expJ: "増分バックアップは前回からの変更分だけなので、フル＋その後の全増分を順にリストアします(p.155)。",
              expV: "Incremental chỉ lưu thay đổi từ lần liền trước nên phải nạp Full + toàn bộ các bản Incremental sau đó theo thứ tự (p.155).",
            },
            {
              type: "mcq",
              j: "OSSライセンスのうち、強いコピーレフト性を持ち、二次著作物にも同じライセンス適用とソースコード公開を義務付けるものはどれか。",
              v: "Giấy phép OSS nào mang tính Copyleft mạnh, bắt buộc phần mềm phái sinh cũng phải dùng cùng giấy phép và công khai mã nguồn?",
              opts: [
                ["BSDL", "BSDL"],
                ["GPL", "GPL"],
                ["Apacheライセンス", "Apache License"],
                ["商用ライセンス", "Thương mại"],
              ],
              ans: 1,
              expJ: "GPLは二次著作物にもGPL適用・ソース開示を義務付けます。BSDLは著作権表示で非公開頒布も可能です(p.158)。",
              expV: "GPL áp dụng Copyleft truyền nhiễm cho mọi sản phẩm phái sinh (p.158).",
            },
            {
              type: "mcq",
              j: "コンパイラの処理手順のうち、変数名や演算子など文字列の最小単位(トークン)に分解する最初の段階はどれか。",
              v: "Bước đầu tiên của trình biên dịch (Compiler) tách mã nguồn thành các đơn vị nhỏ nhất (Token) gọi là gì?",
              opts: [
                ["構文解析", "Phân tích cú pháp"],
                ["意味解析", "Phân tích ngữ nghĩa"],
                ["字句解析", "Phân tích từ vựng"],
                ["コード生成", "Sinh mã"],
              ],
              ans: 2,
              expJ: "①字句解析 → ②構文解析 → ③意味解析 → ④最適化 → ⑤コード生成の順です(p.146–147)。",
              expV: "Thứ tự: 1. Từ vựng (Lexical) → 2. Cú pháp → 3. Ngữ nghĩa → 4. Tối ưu → 5. Sinh mã (p.146–147).",
            },
          ],
        },
        quiz2_4: {
          titleJ: "2-4 章末問題（第2章 総合テスト）",
          titleV: "2-4 Bài tập cuối chương (Tổng hợp Chương 2)",
          questions: [
            {
              type: "mcq",
              j: "RISCの特徴として正しい記述はどれか。",
              v: "Mô tả nào sau đây ĐÚNG về kiến trúc CPU RISC?",
              opts: [
                [
                  "マイクロプログラム制御方式を用い命令長が可変である",
                  "Dùng vi chương trình và độ dài lệnh thay đổi",
                ],
                [
                  "命令を固定長で単純化しパイプライン効率を高める(ワイヤードロジック)",
                  "Đơn giản hóa lệnh cố định, tối ưu Pipeline (Wired Logic)",
                ],
                [
                  "1命令で複雑な複合処理を直接実行する",
                  "1 lệnh thực hiện trực tiếp xử lý phức tạp",
                ],
                [
                  "主に汎用大型機専用でPCには使われない",
                  "Chỉ dùng cho Mainframe",
                ],
              ],
              ans: 1,
              expJ: "RISCは固定長・単純命令・ワイヤードロジック制御でパイプラインに適します(p.102)。",
              expV: "RISC dùng lệnh đơn giản độ dài cố định và mạch cứng Wired Logic (p.102).",
            },
            {
              type: "mcq",
              j: "1つの命令で複数のデータをまとめて処理する、ベクトル演算などに適したCPU構成(フライイン分類)はどれか。",
              v: "Kiến trúc 1 luồng lệnh xử lý đồng thời nhiều luồng dữ liệu là loại nào?",
              opts: [
                ["SISD", "SISD"],
                ["SIMD", "SIMD"],
                ["MISD", "MISD"],
                ["MIMD", "MIMD"],
              ],
              ans: 1,
              expJ: "SIMD＝Single Instruction Multiple Data(p.104)。",
              expV: "SIMD (Single Instruction Multiple Data) - p.104.",
            },
            {
              type: "calc",
              j: "実行時間1nsの命令(出現率60%)と実行時間4nsの命令(出現率40%)があるCPUの性能は何MIPSか？(小数点以下切捨て整数、例:454)",
              v: "Lệnh 1ns (60%) và lệnh 4ns (40%). Hiệu năng CPU khoảng bao nhiêu MIPS? (Làm tròn số nguyên gần nhất, gợi ý: 1/(2.2ns))",
              ans: 455,
              tol: 5,
              unit: "MIPS",
              expJ: "平均実行時間＝1×0.6＋4×0.4＝0.6＋1.6＝2.2ns。1÷(2.2×10⁻⁹)≒4.545×10⁸＝約455MIPS(p.101)。",
              expV: "Thời gian TB = 1×0.6 + 4×0.4 = 2.2ns → 1 / 2.2×10⁻⁹ ≈ 454.5×10⁶ ≈ 455 MIPS.",
            },
            {
              type: "mcq",
              j: "3層クライアントサーバシステムにおいて、データ加工・業務ロジックを実行する「第2層」の名称はどれか。",
              v: "Trong kiến trúc Client-Server 3 tầng, tầng thứ 2 xử lý nghiệp vụ và dữ liệu gọi là gì?",
              opts: [
                ["プレゼンテーション層", "Tầng Trình diễn"],
                ["ファンクション層", "Tầng Chức năng (Function)"],
                ["データベースアクセス層", "Tầng Truy cập DB"],
                ["物理層", "Tầng Vật lý"],
              ],
              ans: 1,
              expJ: "第1層：プレゼンテーション層、第2層：ファンクション層、第3層：データベースアクセス層(p.127)。",
              expV: "Tầng 1: Presentation, Tầng 2: Function (App Server), Tầng 3: Database Access (p.127).",
            },
            {
              type: "mcq",
              j: "間接アドレス指定の直接編成ファイルで、71で割った余りをアドレスとする。キー値1504と2924が同じアドレス13になる現象を何というか。",
              v: "Khi dùng hàm băm chia lấy dư 71, cả khóa 1504 và 2924 đều ra địa chỉ 13. Hiện tượng trùng lặp này gọi là gì?",
              opts: [
                ["スラッシング", "Thrashing"],
                ["シノニム(Synonym)", "Synonym (Đồng nghĩa/Đụng độ)"],
                ["デフラグメンテーション", "Defragmentation"],
                ["ページフォルト", "Page Fault"],
              ],
              ans: 1,
              expJ: "異なるキー値が同じハッシュアドレスになることを「シノニム」といいます(p.152)。",
              expV: "2 khóa khác nhau băm ra cùng địa chỉ gọi là Synonym (p.152).",
            },
            {
              type: "mcq",
              j: "Webアプリケーション構築に使われるOSSの組合せ「LAMP」の「M」は何を指すか。",
              v: "Trong bộ công cụ OSS 'LAMP', chữ 'M' viết tắt của phần mềm nào?",
              opts: [
                ["Microsoft SQL Server", "Microsoft SQL Server"],
                ["MySQL", "MySQL"],
                ["macOS", "macOS"],
                ["MongoDB", "MongoDB"],
              ],
              ans: 1,
              expJ: "LAMP＝Linux + Apache + MySQL + PHP/Perl/Python。PostgreSQLを使う場合はLAPPです(p.157)。",
              expV: "LAMP = Linux, Apache, MySQL, PHP/Perl/Python (p.157).",
            },
          ],
        },
      };

      // ==================== APP RENDER & ENGINE ====================
      function renderApp() {
        let tocHtml = "";
        let mainHtml = "";
        Sections.forEach((sec) => {
          tocHtml += `<div class="nav-sec"><a class="nav-main" href="#${sec.id}">${sec.num} ${sec.tj} <small>(${sec.tv})</small></a>`;
          mainHtml += `<div class="section-banner" id="${sec.id}"><div class="sec-num">${sec.num}</div><div><h2 class="sec-title">${bi(sec.tj, sec.tv, true)}</h2></div></div>`;
          sec.spreads.forEach((sp) => {
            mainHtml += `<div class="spread"><div class="main-col">${sp.main}</div><aside class="ref-col">${sp.refs || ""}</aside></div>`;
          });
          // Extract subheadings for TOC
          const matches = [
            ...sec.spreads
              .map((s) => s.main)
              .join("")
              .matchAll(
                /id="(s2-[^"]+)"[^>]*>.*?<div class="j">([^<]+)<\/div><div class="v">([^<]+)<\/div>/g,
              ),
          ];
          matches.forEach((m) => {
            tocHtml += `<a class="nav-sub" href="#${m[1]}">${m[2]}<br><small>${m[3]}</small></a>`;
          });
          // Quiz right after section
          if (sec.quizId && Quizzes[sec.quizId]) {
            mainHtml += renderQuizBlock(sec.quizId);
            tocHtml += `<a class="nav-quiz" href="#${sec.quizId}">✍️ Bài tập ${sec.num}</a>`;
          }
          tocHtml += `</div>`;
        });
        // Final Chapter Quiz 2-4
        mainHtml += renderQuizBlock("quiz2_4");
        tocHtml += `<div class="nav-sec"><a class="nav-quiz" href="#quiz2_4">🏆 2-4 章末問題 (Đề tổng hợp)</a></div>`;

        document.getElementById("toc").innerHTML = tocHtml;
        document.getElementById("contentRoot").innerHTML = mainHtml;

        // Initialize interactive labs
        runAddr("imm", document.querySelector("#lab-addr .lab-btn"));
        calcPerf();
        calcAvail();
        simPaging();
        updateGlobalScore();
      }

      function renderQuizBlock(qid) {
        const qz = Quizzes[qid];
        let h = `<section class="quiz-section" id="${qid}"><div class="quiz-header"><div><h2>✍️ ${bi(qz.titleJ, qz.titleV, true)}</h2></div><button class="q-retry" onclick="resetQuiz('${qid}')">🔄 Làm lại / やり直す</button></div>`;
        qz.questions.forEach((q, idx) => {
          const key = `${qid}_${idx}`;
          h += `<div class="q-card" id="card_${key}"><div class="q-stem">Q${idx + 1}. ${bi(q.j, q.v)}</div>`;
          if (q.type === "mcq") {
            h +=
              `<div class="q-opts">` +
              q.opts
                .map(
                  (o, oi) =>
                    `<button class="q-opt" onclick="checkMcq('${qid}',${idx},${oi},this)"><span><b>${String.fromCharCode(65 + oi)}.</b></span><span>${bi(o[0], o[1], true)}</span></button>`,
                )
                .join("") +
              `</div>`;
          } else {
            h += `<div class="q-calc-row"><input type="number" step="any" id="inp_${key}" placeholder="Nhập đáp án..."> <span>${q.unit || ""}</span> <button class="q-submit" onclick="checkCalc('${qid}',${idx})">Kiểm tra / 確認</button></div>`;
          }
          h += `<div class="q-exp" id="exp_${key}"></div></div>`;
        });
        h += `</section>`;
        return h;
      }

      // Quiz State & Scoring
      const scoreMap = {};
      function totalQuestions() {
        return Object.values(Quizzes).reduce(
          (a, q) => a + q.questions.length,
          0,
        );
      }
      function updateGlobalScore() {
        const got = Object.values(scoreMap).filter(Boolean).length;
        document.getElementById("globalScore").textContent =
          `Điểm bài tập: ${got} / ${totalQuestions()}`;
      }
      function checkMcq(qid, idx, oi, btn) {
        const q = Quizzes[qid].questions[idx];
        const card = document.getElementById(`card_${qid}_${idx}`);
        const btns = card.querySelectorAll(".q-opt");
        btns.forEach((b) => (b.disabled = true));
        const ok = oi === q.ans;
        btn.classList.add(ok ? "correct" : "wrong");
        if (!ok) btns[q.ans].classList.add("correct");
        scoreMap[`${qid}_${idx}`] = ok;
        const exp = document.getElementById(`exp_${qid}_${idx}`);
        exp.innerHTML = `<b>${ok ? "✅ Chính xác! / 正解！" : "❌ Chưa đúng! / 不正解"}</b> ${bi(q.expJ, q.expV)}`;
        exp.classList.add("show");
        updateGlobalScore();
      }
      function checkCalc(qid, idx) {
        const q = Quizzes[qid].questions[idx];
        const key = `${qid}_${idx}`;
        const val = parseFloat(document.getElementById(`inp_${key}`).value);
        const ok = !isNaN(val) && Math.abs(val - q.ans) <= (q.tol || 0);
        scoreMap[key] = ok;
        const exp = document.getElementById(`exp_${key}`);
        exp.style.background = ok ? "#ecfdf5" : "#fef2f2";
        exp.style.borderLeftColor = ok ? "#10b981" : "#ef4444";
        exp.innerHTML = `<b>${ok ? "✅ Chính xác! / 正解！" : `❌ Đáp án đúng là ${q.ans} ${q.unit || ""}`}</b> ${bi(q.expJ, q.expV)}`;
        exp.classList.add("show");
        updateGlobalScore();
      }
      function resetQuiz(qid) {
        Quizzes[qid].questions.forEach((q, idx) => {
          const key = `${qid}_${idx}`;
          delete scoreMap[key];
          const card = document.getElementById(`card_${key}`);
          card.querySelectorAll(".q-opt").forEach((b) => {
            b.disabled = false;
            b.classList.remove("correct", "wrong");
          });
          const inp = document.getElementById(`inp_${key}`);
          if (inp) inp.value = "";
          const exp = document.getElementById(`exp_${key}`);
          exp.classList.remove("show");
        });
        updateGlobalScore();
      }

      // Language & Search
      function setLang(mode, btn) {
        document.body.className = "mode-" + mode;
        document
          .querySelectorAll(".lang-btn")
          .forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
      }
      function filterContent(q) {
        q = q.trim().toLowerCase();
        document.querySelectorAll(".spread, .ref-box").forEach((el) => {
          if (!q) {
            el.classList.remove("hidden-search");
            return;
          }
          el.classList.toggle(
            "hidden-search",
            !el.textContent.toLowerCase().includes(q),
          );
        });
      }

      // Lab 1: Addressing Modes
      function runAddr(mode, btn) {
        document
          .querySelectorAll("#lab-addr .lab-btn")
          .forEach((b) => b.classList.remove("active"));
        if (btn) btn.classList.add("active");
        const data = {
          imm: `<b>① 即値アドレス指定 (Immediate)</b>: [命令部 | アドレス部: <b>5</b>] → Không cần truy cập RAM, lấy luôn giá trị <b>5</b> làm dữ liệu!`,
          dir: `<b>② 直接アドレス指定 (Direct)</b>: [アドレス部: <b>2000</b>] → Truy cập ô nhớ <b>2000</b> → Lấy dữ liệu <b>5</b>.`,
          ind: `<b>③ 間接アドレス指定 (Indirect)</b>: [アドレス部: <b>2000</b>] → Ô nhớ <b>2000</b> chứa con trỏ <b>2003</b> → Truy cập ô nhớ <b>2003</b> → Lấy dữ liệu <b>5</b>.`,
          idx: `<b>④ インデックスアドレス指定 (Index)</b>: [アドレス部: <b>1980</b>] + [Index Register: <b>20</b>] = Địa chỉ hiệu dụng <b>2000</b> → Lấy dữ liệu <b>5</b>.`,
          bas: `<b>⑤ ベースアドレス指定 (Base)</b>: [アドレス部: <b>1980</b>] + [Base Register: <b>20</b>] = Địa chỉ hiệu dụng <b>2000</b> → Lấy dữ liệu <b>5</b>.`,
          rel: `<b>⑥ 相対アドレス指定 (Relative)</b>: [アドレス部: <b>1980</b>] + [Thanh ghi địa chỉ lệnh PC: <b>20</b>] = Địa chỉ hiệu dụng <b>2000</b> → Lấy dữ liệu <b>5</b>.`,
        };
        document.getElementById("addrOut").innerHTML = data[mode];
      }

      // Lab 2: Performance & VRAM Calculator
      function calcPerf() {
        const ghz = parseFloat(document.getElementById("cGHz").value) || 2;
        const cpi = parseFloat(document.getElementById("cCPI").value) || 8;
        const hit =
          (parseFloat(document.getElementById("cHit").value) || 70) / 100;
        const cat = parseFloat(document.getElementById("cCat").value) || 20;
        const mat = parseFloat(document.getElementById("cMat").value) || 50;
        const clkNs = 1 / ghz;
        const instNs = clkNs * cpi;
        const mips = (1000 / instNs).toFixed(2);
        const eff = (hit * cat + (1 - hit) * mat).toFixed(2);
        const w = parseInt(document.getElementById("vW").value) || 1600;
        const h = parseInt(document.getElementById("vH").value) || 1200;
        const b = parseInt(document.getElementById("vBit").value) || 24;
        const bytes = (w * h * b) / 8;
        document.getElementById("perfOut").innerHTML =
          `⏱️ <b>CPU</b>: 1 xung = <b>${clkNs.toFixed(3)} ns</b> | 1 lệnh = <b>${instNs.toFixed(3)} ns</b> | Hiệu năng ≈ <b>${mips} MIPS</b><br>` +
          `💾 <b>Cache 実効アクセス時間</b>: ${hit}×${cat} + ${(1 - hit).toFixed(2)}×${mat} = <b>${eff} ns</b><br>` +
          `🖥️ <b>VRAM</b>: ${w}×${h}×${b} bit ÷ 8 = <b>${bytes.toLocaleString()} Byte</b> (≈ ${(bytes / 1048576).toFixed(2)} MiB)`;
      }

      // Lab 3: Availability Calculator
      function calcAvail() {
        const mtbf = parseFloat(document.getElementById("aMtbf").value) || 190;
        const mttr = parseFloat(document.getElementById("aMttr").value) || 4;
        const a1 = parseFloat(document.getElementById("a1").value) || 0.9;
        const a2 = parseFloat(document.getElementById("a2").value) || 0.8;
        const av = mtbf / (mtbf + mttr);
        const ser = a1 * a2;
        const par = 1 - (1 - a1) * (1 - a2);
        document.getElementById("availOut").innerHTML =
          `📈 <b>稼働率 (Availability)</b> = ${mtbf}÷(${mtbf}+${mttr}) = <b>${av.toFixed(4)}</b> (Tỷ lệ hỏng = ${(1 - av).toFixed(4)})<br>` +
          `🔗 <b>直列 (Nối tiếp)</b> = ${a1}×${a2} = <b>${ser.toFixed(4)}</b> | 🔀 <b>並列 (Song song)</b> = 1-(1-${a1})(1-${a2}) = <b>${par.toFixed(4)}</b>`;
      }

      // Lab 4: Paging Simulator (FIFO & LRU)
      function simPaging() {
        const seq = document
          .getElementById("pSeq")
          .value.split(/[\s,→]+/)
          .map((s) => s.trim())
          .filter(Boolean);
        const cap = Math.max(
          2,
          Math.min(5, parseInt(document.getElementById("pCap").value) || 3),
        );
        function runAlgo(mode) {
          let frames = [],
            faults = 0,
            logs = [];
          seq.forEach((p) => {
            const idx = frames.indexOf(p);
            if (idx !== -1) {
              if (mode === "LRU") {
                frames.splice(idx, 1);
                frames.push(p);
              }
              logs.push(
                `<td><b>${p}</b><br><small style="color:#059669">Hit</small><br>[${frames.join(",")}]</td>`,
              );
            } else {
              faults++;
              let out = "";
              if (frames.length >= cap) {
                out = frames.shift();
              }
              frames.push(p);
              logs.push(
                `<td><b>${p}</b><br><small style="color:#dc2626">${out ? "Out:" + out : "Fault"}</small><br>[${frames.join(",")}]</td>`,
              );
            }
          });
          return {
            faults,
            html: `<div class="tbl-wrap"><table class="t"><tr><th>${mode}</th>${logs.join("")}</tr></table></div><small>Tổng Page Fault: <b>${faults}</b></small>`,
          };
        }
        const f = runAlgo("FIFO"),
          l = runAlgo("LRU");
        document.getElementById("pageOut").innerHTML = f.html + l.html;
      }

      renderApp();
    
// Esquemas anatómicos vectoriales descriptivos (colores sólidos exclusivamente, sin gradientes)
window.SCHEMATICS = {
  entamoeba: `
    <svg viewBox="0 0 420 260" class="schematic-svg" role="img" aria-label="Esquema descriptivo del quiste maduro de Entamoeba histolytica">
      <rect width="420" height="260" fill="#FBF9F5" rx="10"/>
      <!-- Pared quística -->
      <circle cx="155" cy="132" r="82" fill="#CCFBF1" stroke="#0F766E" stroke-width="5"/>
      <circle cx="155" cy="132" r="73" fill="#E6FFFA" stroke="#14B8A6" stroke-width="2" stroke-dasharray="5 4"/>
      <!-- 4 Núcleos con cariosoma central y cromatina periférica uniforme -->
      <g>
        <circle cx="122" cy="96" r="16" fill="#FFFFFF" stroke="#0F766E" stroke-width="2.5" stroke-dasharray="3 2"/>
        <circle cx="122" cy="96" r="3.5" fill="#111827"/>
        <circle cx="182" cy="94" r="16" fill="#FFFFFF" stroke="#0F766E" stroke-width="2.5" stroke-dasharray="3 2"/>
        <circle cx="182" cy="94" r="3.5" fill="#111827"/>
        <circle cx="126" cy="166" r="16" fill="#FFFFFF" stroke="#0F766E" stroke-width="2.5" stroke-dasharray="3 2"/>
        <circle cx="126" cy="166" r="3.5" fill="#111827"/>
        <circle cx="185" cy="164" r="16" fill="#FFFFFF" stroke="#0F766E" stroke-width="2.5" stroke-dasharray="3 2"/>
        <circle cx="185" cy="164" r="3.5" fill="#111827"/>
      </g>
      <!-- Barra cromatoide con extremos romos -->
      <rect x="136" y="121" width="44" height="17" rx="8.5" fill="#1E293B"/>
      <!-- Etiquetas -->
      <g font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700" fill="#111827">
        <line x1="215" y1="68" x2="262" y2="48" stroke="#0F766E" stroke-width="1.8"/>
        <circle cx="215" cy="68" r="3" fill="#0F766E"/>
        <text x="268" y="46">Pared quística lisa</text>
        <text x="268" y="60" font-size="10" font-weight="500" fill="#4B5563">12–15 µm (esférico)</text>

        <line x1="198" y1="94" x2="262" y2="100" stroke="#0F766E" stroke-width="1.8"/>
        <circle cx="198" cy="94" r="3" fill="#0F766E"/>
        <text x="268" y="98">4 núcleos maduros</text>
        <text x="268" y="112" font-size="10" font-weight="500" fill="#4B5563">Cromatina periférica fina</text>

        <line x1="180" y1="130" x2="262" y2="152" stroke="#1E293B" stroke-width="1.8"/>
        <circle cx="180" cy="130" r="3" fill="#1E293B"/>
        <text x="268" y="150">Barra cromatoide</text>
        <text x="268" y="164" font-size="10" font-weight="500" fill="#4B5563">Extremos romos/redondos</text>

        <line x1="185" y1="164" x2="262" y2="206" stroke="#D97706" stroke-width="1.8"/>
        <circle cx="185" cy="164" r="3" fill="#D97706"/>
        <text x="268" y="204">Cariosoma central</text>
        <text x="268" y="218" font-size="10" font-weight="500" fill="#4B5563">Puntiforme y denso</text>
      </g>
    </svg>
  `,

  giardia: `
    <svg viewBox="0 0 420 260" class="schematic-svg" role="img" aria-label="Esquema descriptivo del quiste maduro de Giardia duodenalis">
      <rect width="420" height="260" fill="#FBF9F5" rx="10"/>
      <!-- Quiste ovoide doble pared -->
      <ellipse cx="148" cy="132" rx="64" ry="86" fill="#CCFBF1" stroke="#0F766E" stroke-width="5"/>
      <ellipse cx="148" cy="132" rx="53" ry="74" fill="#FFFFFF" stroke="#14B8A6" stroke-width="2"/>
      <!-- Axonemas longitudinales -->
      <path d="M138 72 L158 194" stroke="#0F766E" stroke-width="3" stroke-linecap="round"/>
      <path d="M156 72 L136 194" stroke="#0F766E" stroke-width="3" stroke-linecap="round"/>
      <!-- Cuerpos medianos -->
      <path d="M126 146 Q148 162 170 144" fill="none" stroke="#D97706" stroke-width="5" stroke-linecap="round"/>
      <path d="M130 156 Q150 170 168 155" fill="none" stroke="#D97706" stroke-width="4" stroke-linecap="round"/>
      <!-- 4 Núcleos en polo anterior -->
      <circle cx="131" cy="86" r="11" fill="#0F766E"/>
      <circle cx="131" cy="86" r="4" fill="#FFFFFF"/>
      <circle cx="164" cy="86" r="11" fill="#0F766E"/>
      <circle cx="164" cy="86" r="4" fill="#FFFFFF"/>
      <circle cx="133" cy="112" r="10" fill="#115E59"/>
      <circle cx="133" cy="112" r="3.5" fill="#FFFFFF"/>
      <circle cx="162" cy="112" r="10" fill="#115E59"/>
      <circle cx="162" cy="112" r="3.5" fill="#FFFFFF"/>
      <!-- Etiquetas -->
      <g font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700" fill="#111827">
        <line x1="205" y1="74" x2="256" y2="50" stroke="#0F766E" stroke-width="1.8"/>
        <circle cx="205" cy="74" r="3" fill="#0F766E"/>
        <text x="262" y="48">Pared quística doble</text>
        <text x="262" y="62" font-size="10" font-weight="500" fill="#4B5563">Ovoide, 8–19 µm (prom. 10–14)</text>

        <line x1="175" y1="88" x2="256" y2="102" stroke="#0F766E" stroke-width="1.8"/>
        <circle cx="175" cy="88" r="3" fill="#0F766E"/>
        <text x="262" y="100">4 núcleos (maduro)</text>
        <text x="262" y="114" font-size="10" font-weight="500" fill="#4B5563">Usualmente en un polo</text>

        <line x1="170" y1="146" x2="256" y2="154" stroke="#D97706" stroke-width="1.8"/>
        <circle cx="170" cy="146" r="3" fill="#D97706"/>
        <text x="262" y="152">Cuerpos medianos</text>
        <text x="262" y="166" font-size="10" font-weight="500" fill="#4B5563">Forma de coma / barra</text>

        <line x1="158" y1="184" x2="256" y2="206" stroke="#1E293B" stroke-width="1.8"/>
        <circle cx="158" cy="184" r="3" fill="#1E293B"/>
        <text x="262" y="204">Axonemas (fibrillas)</text>
        <text x="262" y="218" font-size="10" font-weight="500" fill="#4B5563">Restos flagelares internos</text>
      </g>
    </svg>
  `,

  cryptosporidium: `
    <svg viewBox="0 0 420 260" class="schematic-svg" role="img" aria-label="Esquema descriptivo del ooquiste esporulado de Cryptosporidium spp.">
      <rect width="420" height="260" fill="#FBF9F5" rx="10"/>
      <!-- Ooquiste (tinción Kinyoun rojo sólido) -->
      <circle cx="148" cy="132" r="76" fill="#FEE2E2" stroke="#B91C1C" stroke-width="6"/>
      <circle cx="148" cy="132" r="65" fill="#FCA5A5" stroke="#991B1B" stroke-width="2"/>
      <!-- 4 Esporozoítos en semiluna -->
      <path d="M110 96 Q135 80 156 104 Q134 102 118 118 Z" fill="#7F1D1D"/>
      <path d="M188 102 Q196 130 172 152 Q176 128 164 112 Z" fill="#7F1D1D"/>
      <path d="M168 174 Q138 184 118 160 Q140 164 156 152 Z" fill="#7F1D1D"/>
      <path d="M104 154 Q98 124 122 106 Q116 128 126 144 Z" fill="#7F1D1D"/>
      <!-- Cuerpo residual -->
      <circle cx="148" cy="132" r="14" fill="#FEF2F2" stroke="#991B1B" stroke-width="2"/>
      <circle cx="144" cy="129" r="3" fill="#991B1B"/>
      <circle cx="153" cy="135" r="2.5" fill="#991B1B"/>
      <!-- Etiquetas -->
      <g font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700" fill="#111827">
        <line x1="212" y1="84" x2="258" y2="54" stroke="#B91C1C" stroke-width="1.8"/>
        <circle cx="212" cy="84" r="3" fill="#B91C1C"/>
        <text x="264" y="52">Ooquiste de pared gruesa</text>
        <text x="264" y="66" font-size="10" font-weight="500" fill="#4B5563">4.2–5.4 µm (muy pequeño)</text>

        <line x1="184" y1="122" x2="258" y2="112" stroke="#7F1D1D" stroke-width="1.8"/>
        <circle cx="184" cy="122" r="3" fill="#7F1D1D"/>
        <text x="264" y="110">4 esporozoítos desnudos</text>
        <text x="264" y="124" font-size="10" font-weight="500" fill="#4B5563">Sin esporoquistes; ya infectante</text>

        <line x1="162" y1="136" x2="258" y2="168" stroke="#991B1B" stroke-width="1.8"/>
        <circle cx="162" cy="136" r="3" fill="#991B1B"/>
        <text x="264" y="166">Cuerpo residual granular</text>
        <text x="264" y="180" font-size="10" font-weight="500" fill="#4B5563">Visible en microscopía DIC</text>

        <rect x="264" y="198" width="140" height="36" rx="6" fill="#FEE2E2" stroke="#B91C1C" stroke-width="1.5"/>
        <text x="274" y="214" font-size="10" fill="#991B1B">Ácido-alcohol resistente</text>
        <text x="274" y="227" font-size="9.5" font-weight="500" fill="#7F1D1D">Rojo brillante en Kinyoun</text>
      </g>
    </svg>
  `,

  balantioides: `
    <svg viewBox="0 0 420 260" class="schematic-svg" role="img" aria-label="Esquema descriptivo del quiste de Balantioides coli">
      <rect width="420" height="260" fill="#FBF9F5" rx="10"/>
      <!-- Pared doble gruesa -->
      <circle cx="148" cy="132" r="84" fill="#CCFBF1" stroke="#0F766E" stroke-width="6"/>
      <circle cx="148" cy="132" r="74" fill="#F0FDFA" stroke="#0F766E" stroke-width="2"/>
      <!-- Cilios retraídos dentro de la pared (quiste joven) -->
      <circle cx="148" cy="132" r="69" fill="none" stroke="#14B8A6" stroke-width="3" stroke-dasharray="3 5"/>
      <!-- Macronúcleo arriñonado gigante -->
      <path d="M114 96 C92 108 94 162 122 174 C144 182 158 164 150 148 C142 135 142 124 150 112 C158 98 136 84 114 96 Z" fill="#115E59"/>
      <!-- Micronúcleo adyacente -->
      <circle cx="156" cy="132" r="7" fill="#D97706"/>
      <!-- Vacuola contráctil -->
      <circle cx="184" cy="156" r="14" fill="#FFFFFF" stroke="#0F766E" stroke-width="2"/>
      <!-- Etiquetas -->
      <g font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700" fill="#111827">
        <line x1="220" y1="86" x2="258" y2="54" stroke="#0F766E" stroke-width="1.8"/>
        <circle cx="220" cy="86" r="3" fill="#0F766E"/>
        <text x="264" y="52">Pared quística gruesa</text>
        <text x="264" y="66" font-size="10" font-weight="500" fill="#4B5563">50–70 µm (protozoo enorme)</text>

        <line x1="138" y1="110" x2="258" y2="108" stroke="#115E59" stroke-width="1.8"/>
        <circle cx="138" cy="110" r="3" fill="#115E59"/>
        <text x="264" y="106">Macronúcleo arriñonado</text>
        <text x="264" y="120" font-size="10" font-weight="500" fill="#4B5563">En forma de frijol, muy visible</text>

        <line x1="163" y1="132" x2="258" y2="158" stroke="#D97706" stroke-width="1.8"/>
        <circle cx="163" cy="132" r="3" fill="#D97706"/>
        <text x="264" y="156">Micronúcleo esférico</text>
        <text x="264" y="170" font-size="10" font-weight="500" fill="#4B5563">Junto a la concavidad nuclear</text>

        <line x1="196" y1="162" x2="258" y2="206" stroke="#0F766E" stroke-width="1.8"/>
        <circle cx="196" cy="162" r="3" fill="#0F766E"/>
        <text x="264" y="204">Vacuola y cilios</text>
        <text x="264" y="218" font-size="10" font-weight="500" fill="#4B5563">Cilios visibles en quistes jóvenes</text>
      </g>
    </svg>
  `,

  blastocystis: `
    <svg viewBox="0 0 420 260" class="schematic-svg" role="img" aria-label="Esquema descriptivo de Blastocystis sp. (forma vacuolar y quiste)">
      <rect width="420" height="260" fill="#FBF9F5" rx="10"/>
      <!-- Forma Vacuolar (Diagnóstica) -->
      <circle cx="136" cy="128" r="76" fill="#0F766E"/>
      <circle cx="136" cy="128" r="61" fill="#FEF3C7" stroke="#D97706" stroke-width="2.5"/>
      <!-- Núcleos en el anillo citoplasmático periférico -->
      <circle cx="136" cy="60" r="6.5" fill="#F8FAFC"/>
      <circle cx="203" cy="128" r="6.5" fill="#F8FAFC"/>
      <circle cx="136" cy="196" r="6.5" fill="#F8FAFC"/>
      <circle cx="69" cy="128" r="6.5" fill="#F8FAFC"/>
      <text x="136" y="132" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="700" fill="#92400E">Cuerpo central</text>
      <text x="136" y="146" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="9.5" fill="#B45309">(5–40 µm; usual 8–10)</text>
      <!-- Mini quiste postulado -->
      <circle cx="230" cy="204" r="24" fill="#CCFBF1" stroke="#0F766E" stroke-width="4"/>
      <circle cx="224" cy="200" r="4" fill="#111827"/>
      <circle cx="236" cy="208" r="4" fill="#111827"/>
      <!-- Etiquetas -->
      <g font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700" fill="#111827">
        <line x1="142" y1="58" x2="256" y2="54" stroke="#0F766E" stroke-width="1.8"/>
        <circle cx="142" cy="58" r="3" fill="#0F766E"/>
        <text x="262" y="52">Anillo citoplasmático</text>
        <text x="262" y="66" font-size="10" font-weight="500" fill="#4B5563">Delgado, periférico</text>

        <line x1="206" y1="126" x2="256" y2="108" stroke="#111827" stroke-width="1.8"/>
        <circle cx="206" cy="126" r="3" fill="#111827"/>
        <text x="262" y="106">Hasta 6 núcleos periféricos</text>
        <text x="262" y="120" font-size="10" font-weight="500" fill="#4B5563">Se tiñen púrpura en tricrómica</text>

        <line x1="254" y1="204" x2="262" y2="196" stroke="#0F766E" stroke-width="1.8"/>
        <text x="266" y="194">Quiste postulado</text>
        <text x="266" y="208" font-size="10" font-weight="500" fill="#4B5563">3–5 µm, pared gruesa</text>
        <text x="266" y="221" font-size="9.5" font-weight="500" fill="#4B5563">(Fase infectante propuesta)</text>
      </g>
    </svg>
  `,

  tcruzi: `
    <svg viewBox="0 0 420 260" class="schematic-svg" role="img" aria-label="Esquema descriptivo de Trypanosoma cruzi: tripomastigote y amastigote (sin quistes)">
      <rect width="420" height="260" fill="#FBF9F5" rx="10"/>
      <!-- Badge sin quiste -->
      <rect x="18" y="14" width="184" height="26" rx="5" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.5"/>
      <text x="28" y="31" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" font-weight="700" fill="#991B1B">NO FORMA QUISTES</text>
      <!-- Tripomastigote en C -->
      <path d="M180 76 C125 60 72 95 76 146 C80 194 128 214 176 196 C140 198 106 178 104 144 C102 108 134 86 180 76 Z" fill="#0F766E"/>
      <!-- Membrana ondulante + flagelo anterior -->
      <path d="M174 196 Q135 224 98 205 Q64 184 62 146 Q60 100 94 74 Q134 48 180 76 L218 58" fill="none" stroke="#D97706" stroke-width="3" stroke-linecap="round"/>
      <!-- Cinetoplasto gigante subterminal -->
      <circle cx="163" cy="196" r="8.5" fill="#111827"/>
      <!-- Núcleo central -->
      <ellipse cx="94" cy="142" rx="11" ry="16" fill="#CCFBF1" stroke="#111827" stroke-width="2"/>
      <!-- Amastigote comparativo -->
      <circle cx="176" cy="138" r="21" fill="#E0E7FF" stroke="#4338CA" stroke-width="2.5"/>
      <circle cx="172" cy="134" r="7" fill="#3730A3"/>
      <rect x="181" y="139" width="10" height="3.5" rx="1.5" fill="#111827" transform="rotate(-25 181 139)"/>
      <!-- Etiquetas -->
      <g font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700" fill="#111827">
        <line x1="210" y1="62" x2="254" y2="54" stroke="#D97706" stroke-width="1.8"/>
        <text x="260" y="52">Flagelo y memb. ondulante</text>
        <text x="260" y="66" font-size="10" font-weight="500" fill="#4B5563">Tripomastigote en "C" (12–30 µm)</text>

        <line x1="197" y1="138" x2="254" y2="122" stroke="#4338CA" stroke-width="1.8"/>
        <circle cx="197" cy="138" r="3" fill="#4338CA"/>
        <text x="260" y="120">Amastigote tisular</text>
        <text x="260" y="134" font-size="10" font-weight="500" fill="#4B5563">Intracelular, sin flagelo libre</text>

        <line x1="171" y1="196" x2="254" y2="196" stroke="#111827" stroke-width="1.8"/>
        <circle cx="171" cy="196" r="3" fill="#111827"/>
        <text x="260" y="194">Cinetoplasto gigante</text>
        <text x="260" y="208" font-size="10" font-weight="500" fill="#4B5563">Posterior/subterminal prominente</text>
      </g>
    </svg>
  `,

  leishmania: `
    <svg viewBox="0 0 420 260" class="schematic-svg" role="img" aria-label="Esquema descriptivo de Leishmania mexicana: amastigote y promastigote (sin quistes)">
      <rect width="420" height="260" fill="#FBF9F5" rx="10"/>
      <rect x="18" y="14" width="184" height="26" rx="5" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.5"/>
      <text x="28" y="31" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" font-weight="700" fill="#991B1B">NO FORMA QUISTES</text>
      <!-- Macrófago con vacuola parasitófora (típico L. mexicana) -->
      <circle cx="122" cy="112" r="56" fill="#E0E7FF" stroke="#4338CA" stroke-width="2.5"/>
      <circle cx="132" cy="116" r="36" fill="#FFFFFF" stroke="#6366F1" stroke-width="2" stroke-dasharray="4 3"/>
      <!-- Amastigotes revistiendo pared de vacuola -->
      <g>
        <ellipse cx="110" cy="96" rx="10" ry="7" fill="#0F766E"/><circle cx="107" cy="96" r="3" fill="#CCFBF1"/><rect x="112" y="95" width="5" height="2" fill="#111827"/>
        <ellipse cx="152" cy="98" rx="10" ry="7" fill="#0F766E"/><circle cx="149" cy="98" r="3" fill="#CCFBF1"/><rect x="154" y="97" width="5" height="2" fill="#111827"/>
        <ellipse cx="112" cy="136" rx="10" ry="7" fill="#0F766E"/><circle cx="109" cy="136" r="3" fill="#CCFBF1"/><rect x="114" y="135" width="5" height="2" fill="#111827"/>
        <ellipse cx="152" cy="134" rx="10" ry="7" fill="#0F766E"/><circle cx="149" cy="134" r="3" fill="#CCFBF1"/><rect x="154" y="133" width="5" height="2" fill="#111827"/>
      </g>
      <!-- Promastigote (en flebótomo) -->
      <path d="M58 212 Q104 192 146 212 Q104 232 58 212 Z" fill="#0F766E"/>
      <circle cx="96" cy="212" r="8" fill="#CCFBF1"/>
      <rect x="122" y="209" width="7" height="5" rx="1.5" fill="#111827"/>
      <path d="M146 212 Q178 198 202 214 Q218 224 236 208" fill="none" stroke="#D97706" stroke-width="3" stroke-linecap="round"/>
      <!-- Etiquetas -->
      <g font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700" fill="#111827">
        <line x1="164" y1="98" x2="250" y2="64" stroke="#0F766E" stroke-width="1.8"/>
        <text x="256" y="62">Amastigotes (1–5 × 1–2 µm)</text>
        <text x="256" y="76" font-size="10" font-weight="500" fill="#4B5563">Núcleo + cinetoplasto en barra</text>

        <line x1="168" y1="126" x2="250" y2="122" stroke="#4338CA" stroke-width="1.8"/>
        <text x="256" y="120">Vacuola parasitófora</text>
        <text x="256" y="134" font-size="10" font-weight="500" fill="#4B5563">Amastigotes pegados a la pared</text>

        <line x1="210" y1="214" x2="250" y2="196" stroke="#D97706" stroke-width="1.8"/>
        <text x="256" y="194">Promastigote (10–12 µm)</text>
        <text x="256" y="208" font-size="10" font-weight="500" fill="#4B5563">Flagelo libre anterior (en vector)</text>
      </g>
    </svg>
  `,

  toxoplasma: `
    <svg viewBox="0 0 420 260" class="schematic-svg" role="img" aria-label="Esquema descriptivo de ooquiste esporulado y quiste tisular de Toxoplasma gondii">
      <rect width="420" height="260" fill="#FBF9F5" rx="10"/>
      <!-- Izquierda arriba: Ooquiste esporulado (heces felino) -->
      <ellipse cx="100" cy="84" rx="54" ry="44" fill="#CCFBF1" stroke="#0F766E" stroke-width="4.5"/>
      <!-- 2 Esporoquistes con 4 esporozoítos c/u -->
      <ellipse cx="78" cy="84" rx="22" ry="18" fill="#FFFFFF" stroke="#0F766E" stroke-width="2.5"/>
      <ellipse cx="122" cy="84" rx="22" ry="18" fill="#FFFFFF" stroke="#0F766E" stroke-width="2.5"/>
      <circle cx="72" cy="79" r="3.5" fill="#115E59"/><circle cx="84" cy="79" r="3.5" fill="#115E59"/>
      <circle cx="72" cy="89" r="3.5" fill="#115E59"/><circle cx="84" cy="89" r="3.5" fill="#115E59"/>
      <circle cx="116" cy="79" r="3.5" fill="#115E59"/><circle cx="128" cy="79" r="3.5" fill="#115E59"/>
      <circle cx="116" cy="89" r="3.5" fill="#115E59"/><circle cx="128" cy="89" r="3.5" fill="#115E59"/>
      <!-- Izquierda abajo: Quiste tisular con bradizoítos -->
      <circle cx="100" cy="192" r="50" fill="#FEF3C7" stroke="#D97706" stroke-width="3.5"/>
      <!-- Bradizoítos empaquetados -->
      <g fill="#92400E">
        <ellipse cx="82" cy="174" rx="9" ry="4" transform="rotate(-25 82 174)"/>
        <ellipse cx="104" cy="168" rx="9" ry="4" transform="rotate(15 104 168)"/>
        <ellipse cx="122" cy="182" rx="9" ry="4" transform="rotate(40 122 182)"/>
        <ellipse cx="76" cy="196" rx="9" ry="4" transform="rotate(10 76 196)"/>
        <ellipse cx="100" cy="192" rx="9" ry="4" transform="rotate(-15 100 192)"/>
        <ellipse cx="122" cy="204" rx="9" ry="4" transform="rotate(-30 122 204)"/>
        <ellipse cx="86" cy="216" rx="9" ry="4" transform="rotate(20 86 216)"/>
        <ellipse cx="108" cy="218" rx="9" ry="4" transform="rotate(-10 108 218)"/>
      </g>
      <!-- Etiquetas -->
      <g font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700" fill="#111827">
        <line x1="154" y1="74" x2="214" y2="58" stroke="#0F766E" stroke-width="1.8"/>
        <text x="220" y="56">Ooquiste esporulado (felinos)</text>
        <text x="220" y="70" font-size="10" font-weight="500" fill="#4B5563">10–12 µm • 2 esporoquistes</text>
        <text x="220" y="83" font-size="10" font-weight="500" fill="#4B5563">4 esporozoítos en cada uno</text>

        <line x1="150" y1="184" x2="214" y2="176" stroke="#D97706" stroke-width="1.8"/>
        <text x="220" y="174">Quiste tisular (cerebro/músculo)</text>
        <text x="220" y="188" font-size="10" font-weight="500" fill="#4B5563">5–50 µm • Pared delgada</text>
        <text x="220" y="201" font-size="10" font-weight="500" fill="#4B5563">Lleno de bradizoítos (latencia)</text>
      </g>
    </svg>
  `,

  trichomonas: `
    <svg viewBox="0 0 420 260" class="schematic-svg" role="img" aria-label="Esquema descriptivo del trofozoíto de Trichomonas vaginalis (no forma quistes)">
      <rect width="420" height="260" fill="#FBF9F5" rx="10"/>
      <rect x="18" y="14" width="218" height="26" rx="5" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.5"/>
      <text x="28" y="31" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" font-weight="700" fill="#991B1B">SIN FASE QUÍSTICA (SOLO TROFOZOÍTO)</text>
      <!-- Cuerpo piriforme -->
      <path d="M136 74 C172 74 186 112 174 156 C164 190 148 206 136 212 C124 206 108 190 98 156 C86 112 100 74 136 74 Z" fill="#CCFBF1" stroke="#0F766E" stroke-width="3.5"/>
      <!-- Axostilo central saliente -->
      <path d="M136 82 L136 244" stroke="#115E59" stroke-width="5" stroke-linecap="round"/>
      <!-- Núcleo oval anterior -->
      <ellipse cx="128" cy="110" rx="12" ry="18" fill="#0F766E"/>
      <circle cx="128" cy="108" r="3" fill="#FFFFFF"/>
      <!-- 4 Flagelos anteriores -->
      <path d="M136 74 Q112 52 84 62" fill="none" stroke="#D97706" stroke-width="2.5"/>
      <path d="M136 74 Q122 46 108 42" fill="none" stroke="#D97706" stroke-width="2.5"/>
      <path d="M136 74 Q146 44 166 44" fill="none" stroke="#D97706" stroke-width="2.5"/>
      <path d="M136 74 Q162 50 186 58" fill="none" stroke="#D97706" stroke-width="2.5"/>
      <!-- 5º flagelo + membrana ondulante (mitad superior) -->
      <path d="M138 74 Q194 84 184 106 Q200 124 180 146" fill="none" stroke="#DC2626" stroke-width="3"/>
      <!-- Etiquetas -->
      <g font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700" fill="#111827">
        <line x1="176" y1="54" x2="246" y2="54" stroke="#D97706" stroke-width="1.8"/>
        <text x="252" y="52">4 flagelos anteriores</text>
        <text x="252" y="66" font-size="10" font-weight="500" fill="#4B5563">Movimiento espasmódico</text>

        <line x1="188" y1="112" x2="246" y2="108" stroke="#DC2626" stroke-width="1.8"/>
        <text x="252" y="106">Membrana ondulante</text>
        <text x="252" y="120" font-size="10" font-weight="500" fill="#4B5563">5.º flagelo (recorre ~1/2 cuerpo)</text>

        <line x1="140" y1="112" x2="246" y2="160" stroke="#0F766E" stroke-width="1.8"/>
        <text x="252" y="158">Núcleo anterior único</text>
        <text x="252" y="172" font-size="10" font-weight="500" fill="#4B5563">Trofozoíto: 7–30 µm</text>

        <line x1="138" y1="226" x2="246" y2="216" stroke="#115E59" stroke-width="1.8"/>
        <text x="252" y="214">Axostilo rígido</text>
        <text x="252" y="228" font-size="10" font-weight="500" fill="#4B5563">Sobresale en polo posterior</text>
      </g>
    </svg>
  `,

  naegleria: `
    <svg viewBox="0 0 420 260" class="schematic-svg" role="img" aria-label="Esquema descriptivo del quiste de Naegleria fowleri">
      <rect width="420" height="260" fill="#FBF9F5" rx="10"/>
      <!-- Quiste pared simple lisa -->
      <circle cx="144" cy="132" r="74" fill="#CCFBF1" stroke="#0F766E" stroke-width="5"/>
      <!-- Núcleo único con gran cariosoma, sin cromatina periférica -->
      <circle cx="144" cy="132" r="24" fill="#FFFFFF" stroke="#0F766E" stroke-width="2.5"/>
      <circle cx="144" cy="132" r="13" fill="#111827"/>
      <text x="144" y="226" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="10" font-weight="700" fill="#991B1B">Solo en ambiente/cultivo (NO en tejido cerebral)</text>
      <g font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700" fill="#111827">
        <line x1="210" y1="92" x2="254" y2="64" stroke="#0F766E" stroke-width="1.8"/>
        <text x="260" y="62">Pared simple y lisa</text>
        <text x="260" y="76" font-size="10" font-weight="500" fill="#4B5563">7–15 µm, esférico</text>

        <line x1="168" y1="132" x2="254" y2="124" stroke="#111827" stroke-width="1.8"/>
        <text x="260" y="122">1 núcleo • Cariosoma grande</text>
        <text x="260" y="136" font-size="10" font-weight="500" fill="#4B5563">Sin cromatina periférica</text>

        <rect x="256" y="158" width="148" height="44" rx="6" fill="#E0F2FE" stroke="#0369A1" stroke-width="1.5"/>
        <text x="265" y="176" font-size="10.5" fill="#0C4A6E">Única con fase flagelada</text>
        <text x="265" y="191" font-size="9.5" font-weight="500" fill="#075985">Ameboflagelado transitorio</text>
      </g>
    </svg>
  `,

  acanthamoeba: `
    <svg viewBox="0 0 420 260" class="schematic-svg" role="img" aria-label="Esquema descriptivo del quiste de doble pared de Acanthamoeba spp.">
      <rect width="420" height="260" fill="#FBF9F5" rx="10"/>
      <!-- Exoquiste arrugado -->
      <path d="M144 48 C178 46 210 66 218 98 C228 134 218 174 190 198 C160 220 112 216 86 192 C60 166 62 114 78 86 C94 58 118 50 144 48 Z" fill="#CCFBF1" stroke="#0F766E" stroke-width="4.5"/>
      <!-- Endoquiste estrellado/poligonal -->
      <polygon points="144,74 188,100 184,158 144,186 100,158 98,100" fill="#FFFFFF" stroke="#D97706" stroke-width="4"/>
      <!-- Poros (ostiolos) en vértices -->
      <circle cx="144" cy="74" r="5" fill="#DC2626"/>
      <circle cx="188" cy="100" r="5" fill="#DC2626"/>
      <circle cx="184" cy="158" r="5" fill="#DC2626"/>
      <circle cx="100" cy="158" r="5" fill="#DC2626"/>
      <!-- Núcleo único -->
      <circle cx="144" cy="132" r="20" fill="#E6FFFA" stroke="#0F766E" stroke-width="2"/>
      <circle cx="144" cy="132" r="10" fill="#111827"/>
      <g font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700" fill="#111827">
        <line x1="210" y1="84" x2="254" y2="54" stroke="#0F766E" stroke-width="1.8"/>
        <text x="260" y="52">Exoquiste fibroso arrugado</text>
        <text x="260" y="66" font-size="10" font-weight="500" fill="#4B5563">10–25 µm • Presente en tejido</text>

        <line x1="188" y1="100" x2="254" y2="108" stroke="#DC2626" stroke-width="1.8"/>
        <text x="260" y="106">Poros (ostiolos)</text>
        <text x="260" y="120" font-size="10" font-weight="500" fill="#4B5563">En vértices del endoquiste</text>

        <line x1="180" y1="158" x2="254" y2="162" stroke="#D97706" stroke-width="1.8"/>
        <text x="260" y="160">Endoquiste estrellado</text>
        <text x="260" y="174" font-size="10" font-weight="500" fill="#4B5563">Poligonal / hexagonal</text>

        <line x1="164" y1="132" x2="254" y2="210" stroke="#111827" stroke-width="1.8"/>
        <text x="260" y="208">1 núcleo (gran cariosoma)</text>
        <text x="260" y="222" font-size="10" font-weight="500" fill="#4B5563">Trofozoíto con acantópodos</text>
      </g>
    </svg>
  `,

  balamuthia: `
    <svg viewBox="0 0 420 260" class="schematic-svg" role="img" aria-label="Esquema descriptivo del quiste de pared triple sin poros de Balamuthia mandrillaris">
      <rect width="420" height="260" fill="#FBF9F5" rx="10"/>
      <!-- Exoquiste ondulado -->
      <path d="M144 50 C184 52 214 78 218 118 C224 160 198 202 152 208 C108 214 70 184 68 138 C66 90 100 48 144 50 Z" fill="#CCFBF1" stroke="#0F766E" stroke-width="4"/>
      <!-- Mesoquiste (solo ME) -->
      <circle cx="144" cy="130" r="64" fill="#E6FFFA" stroke="#14B8A6" stroke-width="2" stroke-dasharray="5 3"/>
      <!-- Endoquiste redondeado SIN poros -->
      <circle cx="144" cy="130" r="54" fill="#FFFFFF" stroke="#115E59" stroke-width="4"/>
      <!-- Núcleo único -->
      <circle cx="144" cy="130" r="20" fill="#F0FDFA" stroke="#0F766E" stroke-width="2"/>
      <circle cx="144" cy="130" r="10" fill="#111827"/>
      <g font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700" fill="#111827">
        <line x1="210" y1="88" x2="254" y2="56" stroke="#0F766E" stroke-width="1.8"/>
        <text x="260" y="54">Exoquiste fibroso externo</text>
        <text x="260" y="68" font-size="10" font-weight="500" fill="#4B5563">10–25 µm (media 15 µm)</text>

        <line x1="204" y1="118" x2="254" y2="110" stroke="#14B8A6" stroke-width="1.8"/>
        <text x="260" y="108">Mesoquiste amorfo</text>
        <text x="260" y="122" font-size="10" font-weight="500" fill="#4B5563">3.ª capa (solo microscopía elec.)</text>

        <line x1="194" y1="152" x2="254" y2="162" stroke="#115E59" stroke-width="1.8"/>
        <text x="260" y="160">Endoquiste SIN poros</text>
        <text x="260" y="174" font-size="10" font-weight="500" fill="#4B5563">Diferencia clave vs. Acanthamoeba</text>

        <line x1="164" y1="130" x2="254" y2="212" stroke="#111827" stroke-width="1.8"/>
        <text x="260" y="210">1 núcleo central</text>
        <text x="260" y="224" font-size="10" font-weight="500" fill="#4B5563">Presente en tejido cerebral/piel</text>
      </g>
    </svg>
  `,

  plasmodium: `
    <svg viewBox="0 0 420 260" class="schematic-svg" role="img" aria-label="Esquema descriptivo de Plasmodium vivax en eritrocitos y gametocitos dimórficos">
      <rect width="420" height="260" fill="#FBF9F5" rx="10"/>
      <!-- Eritrocito agrandado (1.5-2x) con trofozoíto ameboide y gránulos de Schüffner -->
      <circle cx="106" cy="96" r="56" fill="#FEE2E2" stroke="#DC2626" stroke-width="2.5"/>
      <!-- Gránulos de Schüffner -->
      <g fill="#E11D48">
        <circle cx="72" cy="72" r="2"/><circle cx="88" cy="56" r="2"/><circle cx="122" cy="56" r="2"/>
        <circle cx="144" cy="74" r="2"/><circle cx="146" cy="112" r="2"/><circle cx="126" cy="136" r="2"/>
        <circle cx="84" cy="134" r="2"/><circle cx="64" cy="108" r="2"/><circle cx="136" cy="92" r="2"/>
      </g>
      <!-- Trofozoíto ameboide azul + punto de cromatina -->
      <path d="M84 86 Q106 70 124 90 Q132 114 106 118 Q84 114 84 86 Z" fill="#2563EB"/>
      <circle cx="104" cy="98" r="10" fill="#FEE2E2"/>
      <circle cx="96" cy="82" r="6" fill="#991B1B"/>
      <!-- Comparación Dimorfismo de Gametocitos -->
      <circle cx="74" cy="196" r="34" fill="#FEE2E2" stroke="#DC2626" stroke-width="2"/>
      <circle cx="74" cy="196" r="28" fill="#1D4ED8"/>
      <circle cx="88" cy="186" r="7" fill="#7F1D1D"/>
      <text x="74" y="244" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="9.5" font-weight="700" fill="#1E3A8A">Macrogametocito (♀)</text>

      <circle cx="164" cy="196" r="27" fill="#FEE2E2" stroke="#DC2626" stroke-width="2"/>
      <circle cx="164" cy="196" r="22" fill="#93C5FD"/>
      <ellipse cx="164" cy="196" rx="12" ry="9" fill="#F87171"/>
      <text x="164" y="244" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="9.5" font-weight="700" fill="#1E3A8A">Microgametocito (♂)</text>

      <!-- Etiquetas -->
      <g font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700" fill="#111827">
        <line x1="154" y1="68" x2="226" y2="54" stroke="#DC2626" stroke-width="1.8"/>
        <text x="232" y="52">Eritrocito agrandado (1.5–2×)</text>
        <text x="232" y="66" font-size="10" font-weight="500" fill="#4B5563">Con punteado de Schüffner</text>

        <line x1="124" y1="96" x2="226" y2="108" stroke="#2563EB" stroke-width="1.8"/>
        <text x="232" y="106">Trofozoíto ameboide</text>
        <text x="232" y="120" font-size="10" font-weight="500" fill="#4B5563">Cromatina roja + pigmento pardo</text>

        <line x1="191" y1="192" x2="226" y2="178" stroke="#1D4ED8" stroke-width="1.8"/>
        <text x="232" y="176">Dimorfismo en gametocitos</text>
        <text x="232" y="190" font-size="10" font-weight="500" fill="#4B5563">♀ azul oscuro / ♂ más pálido y difuso</text>
        <text x="232" y="206" font-size="9.5" font-weight="700" fill="#991B1B">Ooquiste solo en mosquito Anopheles</text>
      </g>
    </svg>
  `,

  ascaris: `
    <svg viewBox="0 0 420 260" class="schematic-svg" role="img" aria-label="Esquema descriptivo del huevo fértil mamelonado de Ascaris lumbricoides">
      <rect width="420" height="260" fill="#FBF9F5" rx="10"/>
      <rect x="18" y="12" width="214" height="24" rx="5" fill="#FFEDD5" stroke="#C2410C" stroke-width="1.5"/>
      <text x="28" y="28" font-family="Plus Jakarta Sans, sans-serif" font-size="10" font-weight="700" fill="#9A3412">HELMINTO: HUEVO (NO QUISTE)</text>
      <!-- Capa mamelonada ondulada parda -->
      <path d="M138 66 Q152 58 164 68 Q178 64 186 78 Q200 84 198 100 Q210 112 204 128 Q212 144 202 158 Q204 174 190 182 Q182 196 166 196 Q152 206 138 200 Q122 206 108 196 Q92 196 86 182 Q72 174 74 158 Q64 144 72 128 Q66 112 78 100 Q76 84 90 78 Q98 64 112 68 Q124 58 138 66 Z" fill="#B45309" stroke="#78350F" stroke-width="3"/>
      <!-- Cáscara hialina gruesa -->
      <ellipse cx="138" cy="133" rx="52" ry="56" fill="#FEF3C7" stroke="#92400E" stroke-width="5"/>
      <!-- Célula embrionaria (blastómero) -->
      <circle cx="138" cy="133" r="34" fill="#FDBA74" stroke="#C2410C" stroke-width="2.5"/>
      <circle cx="138" cy="133" r="10" fill="#9A3412"/>
      <!-- Etiquetas -->
      <g font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700" fill="#111827">
        <line x1="196" y1="92" x2="246" y2="62" stroke="#78350F" stroke-width="1.8"/>
        <text x="252" y="60">Capa mamelonada externa</text>
        <text x="252" y="74" font-size="10" font-weight="500" fill="#4B5563">Albuminosa, teñida por bilis</text>

        <line x1="190" y1="132" x2="246" y2="118" stroke="#92400E" stroke-width="1.8"/>
        <text x="252" y="116">Cubierta hialina gruesa</text>
        <text x="252" y="130" font-size="10" font-weight="500" fill="#4B5563">Fértil: 45–75 × 35–50 µm</text>

        <line x1="172" y1="146" x2="246" y2="174" stroke="#C2410C" stroke-width="1.8"/>
        <text x="252" y="172">Masa embrionaria unicelular</text>
        <text x="252" y="186" font-size="10" font-weight="500" fill="#4B5563">Embriona en suelo (2–4 sem.)</text>

        <text x="252" y="218" font-size="10" font-weight="700" fill="#9A3412">Adulto ♂: cola curvada (15–30 cm)</text>
        <text x="252" y="232" font-size="10" font-weight="700" fill="#9A3412">Adulto ♀: cola recta (20–35 cm)</text>
      </g>
    </svg>
  `,

  enterobius: `
    <svg viewBox="0 0 420 260" class="schematic-svg" role="img" aria-label="Esquema descriptivo del huevo planoconvexo en D de Enterobius vermicularis">
      <rect width="420" height="260" fill="#FBF9F5" rx="10"/>
      <rect x="18" y="12" width="214" height="24" rx="5" fill="#FFEDD5" stroke="#C2410C" stroke-width="1.5"/>
      <text x="28" y="28" font-family="Plus Jakarta Sans, sans-serif" font-size="10" font-weight="700" fill="#9A3412">HELMINTO: HUEVO EN "D" (NO QUISTE)</text>
      <!-- Huevo planoconvexo (lado izquierdo plano, lado derecho convexo) -->
      <path d="M98 62 C92 62 88 198 98 202 C164 214 212 178 212 132 C212 86 164 50 98 62 Z" fill="#FFFFFF" stroke="#C2410C" stroke-width="5"/>
      <path d="M104 72 C100 72 98 192 104 192 C158 202 200 172 200 132 C200 92 158 62 104 72 Z" fill="#FFF7ED" stroke="#F97316" stroke-width="2"/>
      <!-- Larva enrollada en el interior -->
      <path d="M120 100 C145 78 184 96 180 132 C176 166 142 184 120 166 C106 154 114 128 136 128 C152 128 158 144 146 152" fill="none" stroke="#9A3412" stroke-width="9" stroke-linecap="round"/>
      <!-- Etiquetas -->
      <g font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700" fill="#111827">
        <line x1="94" y1="90" x2="246" y2="62" stroke="#C2410C" stroke-width="1.8"/>
        <text x="252" y="60">Cara aplanada (forma de "D")</text>
        <text x="252" y="74" font-size="10" font-weight="500" fill="#4B5563">Asimétrico, 50–60 × 20–30 µm</text>

        <line x1="210" y1="126" x2="246" y2="118" stroke="#F97316" stroke-width="1.8"/>
        <text x="252" y="116">Cubierta delgada transparente</text>
        <text x="252" y="130" font-size="10" font-weight="500" fill="#4B5563">Incoloro; prueba de Graham</text>

        <line x1="176" y1="152" x2="246" y2="174" stroke="#9A3412" stroke-width="1.8"/>
        <text x="252" y="172">Larva embrionada interna</text>
        <text x="252" y="186" font-size="10" font-weight="500" fill="#4B5563">Infectante en solo 4–6 horas</text>

        <text x="252" y="218" font-size="10" font-weight="700" fill="#9A3412">Adulto ♀: 8–13 mm, cola puntiaguda</text>
        <text x="252" y="232" font-size="10" font-weight="700" fill="#9A3412">Adulto ♂: 2–5 mm, cola curva + 1 espícula</text>
      </g>
    </svg>
  `,

  taenia_adulto: `
    <svg viewBox="0 0 420 260" class="schematic-svg" role="img" aria-label="Esquema descriptivo del escólex armado y huevo radiado de Taenia solium adulto">
      <rect width="420" height="260" fill="#FBF9F5" rx="10"/>
      <!-- Izquierda arriba: Escólex armado -->
      <path d="M68 124 L68 148 L142 148 L142 124 C156 108 156 72 132 58 L122 46 L88 46 L78 58 C54 72 54 108 68 124 Z" fill="#E0E7FF" stroke="#4338CA" stroke-width="3"/>
      <!-- Doble corona de ganchos en rostelo -->
      <path d="M84 46 L90 34 L96 46 L102 32 L108 46 L114 34 L120 46 L126 36 L128 46" fill="none" stroke="#111827" stroke-width="2.5"/>
      <!-- 4 Ventosas -->
      <circle cx="82" cy="86" r="14" fill="#FFFFFF" stroke="#3730A3" stroke-width="3"/>
      <circle cx="128" cy="86" r="14" fill="#FFFFFF" stroke="#3730A3" stroke-width="3"/>
      <circle cx="94" cy="112" r="11" fill="#C7D2FE" stroke="#3730A3" stroke-width="2.5"/>
      <circle cx="116" cy="112" r="11" fill="#C7D2FE" stroke="#3730A3" stroke-width="2.5"/>
      <!-- Izquierda abajo: Huevo con embrióforo radiado -->
      <circle cx="105" cy="204" r="38" fill="#B45309" stroke="#78350F" stroke-width="3"/>
      <circle cx="105" cy="204" r="33" fill="none" stroke="#FEF3C7" stroke-width="6" stroke-dasharray="3 3"/>
      <circle cx="105" cy="204" r="24" fill="#FEF3C7" stroke="#78350F" stroke-width="2"/>
      <!-- 6 Ganchos de la oncosfera -->
      <g stroke="#111827" stroke-width="2" stroke-linecap="round">
        <line x1="93" y1="196" x2="99" y2="208"/><line x1="99" y1="196" x2="105" y2="208"/>
        <line x1="106" y1="196" x2="112" y2="208"/><line x1="112" y1="196" x2="118" y2="208"/>
        <line x1="96" y1="212" x2="105" y2="216"/><line x1="108" y1="212" x2="117" y2="216"/>
      </g>
      <!-- Etiquetas -->
      <g font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700" fill="#111827">
        <line x1="126" y1="38" x2="216" y2="44" stroke="#111827" stroke-width="1.8"/>
        <text x="222" y="42">Rostelo con doble corona</text>
        <text x="222" y="56" font-size="10" font-weight="500" fill="#4B5563">~26 ganchos + 4 ventosas (1–2 mm)</text>

        <line x1="142" y1="136" x2="216" y2="112" stroke="#4338CA" stroke-width="1.8"/>
        <text x="222" y="110">Estróbilo hermafrodita (2–7 m)</text>
        <text x="222" y="124" font-size="10" font-weight="500" fill="#4B5563">Proglótido grávido: 7–13 ramas uterinas</text>

        <line x1="143" y1="204" x2="216" y2="188" stroke="#78350F" stroke-width="1.8"/>
        <text x="222" y="186">Huevo de Taenia (30–35 µm)</text>
        <text x="222" y="200" font-size="10" font-weight="500" fill="#4B5563">Embrióforo pardo radiado +</text>
        <text x="222" y="213" font-size="10" font-weight="500" fill="#4B5563">oncosfera hexacanta (6 ganchos)</text>
      </g>
    </svg>
  `,

  taenia_metacestodo: `
    <svg viewBox="0 0 420 260" class="schematic-svg" role="img" aria-label="Esquema descriptivo del metacestodo cisticerco de Taenia solium">
      <rect width="420" height="260" fill="#FBF9F5" rx="10"/>
      <!-- Vesícula translúcida llena de líquido -->
      <ellipse cx="144" cy="134" rx="88" ry="68" fill="#E0E7FF" stroke="#4338CA" stroke-width="4.5"/>
      <ellipse cx="144" cy="134" rx="78" ry="58" fill="#EEF2FF" stroke="#6366F1" stroke-width="2" stroke-dasharray="6 4"/>
      <!-- Cuello / canal espiral invaginado -->
      <path d="M144 66 C144 88 122 94 124 114 C126 130 154 130 156 146" fill="none" stroke="#3730A3" stroke-width="5"/>
      <!-- Escólex invaginado armado -->
      <circle cx="144" cy="146" r="30" fill="#FFFFFF" stroke="#3730A3" stroke-width="3.5"/>
      <circle cx="132" cy="139" r="7" fill="#C7D2FE" stroke="#3730A3" stroke-width="2"/>
      <circle cx="156" cy="139" r="7" fill="#C7D2FE" stroke="#3730A3" stroke-width="2"/>
      <circle cx="136" cy="156" r="6" fill="#C7D2FE" stroke="#3730A3" stroke-width="2"/>
      <circle cx="152" cy="156" r="6" fill="#C7D2FE" stroke="#3730A3" stroke-width="2"/>
      <!-- Ganchos refringentes internos -->
      <path d="M134 148 L144 140 L154 148" fill="none" stroke="#DC2626" stroke-width="3" stroke-linecap="round"/>
      <!-- Etiquetas -->
      <g font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700" fill="#111827">
        <line x1="212" y1="88" x2="254" y2="56" stroke="#4338CA" stroke-width="1.8"/>
        <text x="260" y="54">Pared vesicular translúcida</text>
        <text x="260" y="68" font-size="10" font-weight="500" fill="#4B5563">5–15 mm (hasta 5 cm)</text>

        <line x1="154" y1="100" x2="254" y2="108" stroke="#3730A3" stroke-width="1.8"/>
        <text x="260" y="106">Canal espiral invaginado</text>
        <text x="260" y="120" font-size="10" font-weight="500" fill="#4B5563">Conecta pared con escólex</text>

        <line x1="174" y1="150" x2="254" y2="162" stroke="#DC2626" stroke-width="1.8"/>
        <text x="260" y="160">Escólex armado interno</text>
        <text x="260" y="174" font-size="10" font-weight="500" fill="#4B5563">4 ventosas + doble corona ganchos</text>

        <rect x="258" y="196" width="146" height="40" rx="6" fill="#E0E7FF" stroke="#4338CA" stroke-width="1.5"/>
        <text x="268" y="213" font-size="10" fill="#3730A3">Quiste larvario tisular</text>
        <text x="268" y="227" font-size="9.5" font-weight="500" fill="#312E81">Músculo, SNC, ojo, subcutáneo</text>
      </g>
    </svg>
  `,

  fasciola: `
    <svg viewBox="0 0 420 260" class="schematic-svg" role="img" aria-label="Esquema descriptivo de metacercaria enquistada y huevo operculado de Fasciola hepatica">
      <rect width="420" height="260" fill="#FBF9F5" rx="10"/>
      <!-- Arriba izquierda: Metacercaria enquistada en hoja acuática -->
      <path d="M36 106 Q110 74 186 106 Q110 124 36 106 Z" fill="#86EFAC" stroke="#15803D" stroke-width="2"/>
      <circle cx="110" cy="76" r="38" fill="#DCFCE7" stroke="#15803D" stroke-width="5"/>
      <circle cx="110" cy="76" r="29" fill="#FFFFFF" stroke="#166534" stroke-width="2.5"/>
      <!-- Larva juvenil enrollada -->
      <ellipse cx="110" cy="76" rx="18" ry="14" fill="#22C55E"/>
      <circle cx="102" cy="73" r="4" fill="#FFFFFF"/>
      <circle cx="116" cy="79" r="5" fill="#FFFFFF"/>
      <!-- Abajo izquierda: Huevo operculado grande -->
      <ellipse cx="110" cy="192" rx="66" ry="40" fill="#FEF3C7" stroke="#B45309" stroke-width="4"/>
      <!-- Opérculo -->
      <path d="M52 172 Q60 192 52 212" fill="none" stroke="#78350F" stroke-width="3"/>
      <!-- Células vitelinas -->
      <circle cx="88" cy="186" r="7" fill="#F59E0B"/><circle cx="108" cy="182" r="8" fill="#F59E0B"/>
      <circle cx="128" cy="190" r="7" fill="#F59E0B"/><circle cx="100" cy="202" r="7" fill="#D97706"/>
      <circle cx="122" cy="205" r="6" fill="#D97706"/><circle cx="146" cy="192" r="7" fill="#F59E0B"/>
      <!-- Etiquetas -->
      <g font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700" fill="#111827">
        <line x1="148" y1="68" x2="216" y2="54" stroke="#15803D" stroke-width="1.8"/>
        <text x="222" y="52">Metacercaria enquistada</text>
        <text x="222" y="66" font-size="10" font-weight="500" fill="#4B5563">200–300 µm • Pared multicapa</text>
        <text x="222" y="79" font-size="10" font-weight="500" fill="#4B5563">Adherida a berros / plantas acuáticas</text>

        <line x1="176" y1="188" x2="216" y2="168" stroke="#B45309" stroke-width="1.8"/>
        <text x="222" y="166">Huevo operculado gigante</text>
        <text x="222" y="180" font-size="10" font-weight="500" fill="#4B5563">130–150 × 60–90 µm (no embrionado)</text>

        <line x1="54" y1="192" x2="216" y2="222" stroke="#78350F" stroke-width="1.5" stroke-dasharray="3 3"/>
        <text x="222" y="218">Opérculo pequeño</text>
        <text x="222" y="232" font-size="10" font-weight="500" fill="#4B5563">Adulto con cono cefálico (≤30 mm)</text>
      </g>
    </svg>
  `,

  paragonimus: `
    <svg viewBox="0 0 420 260" class="schematic-svg" role="img" aria-label="Esquema descriptivo de metacercaria desnuda y huevo operculado de Paragonimus mexicanus">
      <rect width="420" height="260" fill="#FBF9F5" rx="10"/>
      <!-- Arriba izquierda: Metacercaria DESNUDA (sin quiste!) -->
      <path d="M52 78 C58 50 158 50 168 78 C158 106 58 106 52 78 Z" fill="#DCFCE7" stroke="#15803D" stroke-width="3.5" stroke-dasharray="6 3"/>
      <!-- Ventosa oral y acetábulo + ciegos -->
      <circle cx="72" cy="78" r="9" fill="#FFFFFF" stroke="#15803D" stroke-width="2.5"/>
      <circle cx="110" cy="78" r="11" fill="#FFFFFF" stroke="#15803D" stroke-width="2.5"/>
      <path d="M81 74 Q118 60 152 72 M81 82 Q118 96 152 84" fill="none" stroke="#166534" stroke-width="3"/>
      <rect x="44" y="110" width="144" height="20" rx="4" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.2"/>
      <text x="116" y="124" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="9.5" font-weight="700" fill="#991B1B">SIN PARED QUÍSTICA (DESNUDA)</text>
      <!-- Abajo izquierda: Huevo operculado con hombros y engrosamiento abopercular -->
      <ellipse cx="110" cy="196" rx="54" ry="34" fill="#FEF3C7" stroke="#B45309" stroke-width="4"/>
      <!-- Opérculo con hombros marcados -->
      <path d="M62 178 Q68 196 62 214" fill="none" stroke="#78350F" stroke-width="3.5"/>
      <!-- Engrosamiento abopercular -->
      <path d="M158 180 Q168 196 158 212" fill="none" stroke="#78350F" stroke-width="6" stroke-linecap="round"/>
      <circle cx="106" cy="196" r="14" fill="#F59E0B"/>
      <!-- Etiquetas -->
      <g font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="700" fill="#111827">
        <line x1="168" y1="74" x2="216" y2="54" stroke="#15803D" stroke-width="1.8"/>
        <text x="222" y="52">Metacercaria desnuda</text>
        <text x="222" y="66" font-size="10" font-weight="500" fill="#4B5563">~890 × 418 µm (móvil, sin quiste)</text>
        <text x="222" y="79" font-size="10" font-weight="500" fill="#4B5563">En cangrejos de agua dulce</text>

        <line x1="164" y1="196" x2="216" y2="168" stroke="#78350F" stroke-width="1.8"/>
        <text x="222" y="166">Huevo dorado operculado</text>
        <text x="222" y="180" font-size="10" font-weight="500" fill="#4B5563">65–85 × 40–50 µm (esputo/heces)</text>

        <text x="222" y="210" font-size="10.5" font-weight="700" fill="#92400E">Polo abopercular engrosado</text>
        <text x="222" y="224" font-size="10" font-weight="500" fill="#4B5563">Opérculo ancho con "hombros"</text>
      </g>
    </svg>
  `
};

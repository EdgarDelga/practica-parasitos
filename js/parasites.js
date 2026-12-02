// Base de datos científica verificada de los 17 agentes parasitarios
// Sintaxis interactiva: {{clave_glosario|texto visible}} y [[id_referencia]]
window.PARASITES = [
  {
    id: 'entamoeba-histolytica',
    index: 1,
    group: 'Protozoario',
    groupKey: 'protozoario',
    name: 'Entamoeba histolytica',
    disease: 'Amebiasis intestinal y extraintestinal (absceso hepático amebiano)',
    videoStart: 6.38,
    sizeSummary: 'Quiste: 12–15 µm · Trofozoíto: 15–20 µm (rango 10–60 µm)',
    dimorphismBadge: 'No presenta',
    dimorphismType: 'none',
    dimorphismDetail: 'Organismo unicelular asexual; se multiplica por fisión binaria sin diferenciación sexual [[1]][[18]].',
    cystStatusBadge: 'Quiste verdadero (4 núcleos)',
    cystStatusType: 'cyst',
    generalDescription: 'Ameba protozoaria intestinal invasiva capaz de colonizar el colon y destruir la mucosa o diseminarse por vía sanguínea hacia hígado, pulmones y encéfalo [[1]][[18]]. Es morfológicamente indistinguible en microscopía óptica de las especies no patógenas *E. dispar* y *E. moshkovskii*, salvo cuando el {{trofozoíto|trofozoíto}} presenta {{eritrofagocitosis|eritrofagocitosis}} o mediante pruebas de antígeno/PCR [[1]].',
    cystTitle: 'Descripción del quiste',
    cystDescription: 'Forma infectante esférica de 12–15 µm con pared quística lisa y resistente [[1]]. El {{quiste|quiste}} maduro posee **4 núcleos** esféricos con {{cariosoma|cariosoma}} pequeño, puntiforme y central, además de {{cromatina periférica|cromatina periférica}} fina y uniforme [[1]][[18]]. Los quistes jóvenes (1–2 núcleos) muestran una vacuola de glucógeno y {{cuerpos cromatoides|barras cromatoides}} características con **extremos romos o redondeados** [[1]].',
    schematicKey: 'entamoeba',
    images: [
      {
        src: 'assets/cdc/ehistolytica_cyst.jpg',
        label: 'Quiste maduro (Tricrómica)',
        caption: 'CDC DPDx (Fig. C): Quiste de E. histolytica/E. dispar teñido con tricrómica. Se observan 3 núcleos en el plano focal (flechas negras) y un cuerpo cromatoide con extremos romos (flecha roja).',
        refId: 1
      },
      {
        src: 'assets/cdc/ehistolytica_immature.jpg',
        label: 'Quiste inmaduro (Tricrómica)',
        caption: 'CDC DPDx (Fig. A): Quiste inmaduro de E. histolytica preservado en PVA y teñido con tricrómica (especie confirmada por PCR).',
        refId: 1
      }
    ],
    hasMultipleMorphologies: true,
    lifeCycleNote: 'Alterna entre dos morfologías principales durante su ciclo directo fecal-oral [[1]].',
    stages: [
      { name: 'Quiste maduro (4 núcleos)', size: '12–15 µm', where: 'Ambiente / Agua / Alimentos', desc: 'Fase de resistencia e infectante al ingerirse por vía oral.' },
      { name: 'Exquistamiento', size: '—', where: 'Intestino delgado', desc: 'Cada quiste tetranucleado se abre ({{exquistamiento|exquistamiento}}) y origina trofozoítos móviles.' },
      { name: 'Trofozoíto', size: '15–20 µm (10–60 µm)', where: 'Colon (y órganos extraintestinales)', desc: 'Núcleo único con cariosoma central; fisión binaria. Puede invadir mucosa (disentería) e ingerir eritrocitos.' },
      { name: 'Quiste inmaduro → maduro', size: '10–15 µm', where: 'Luz del colon → Heces formadas', desc: 'Por {{enquistamiento|enquistamiento}} pasa de 1 a 2 y finalmente 4 núcleos antes de eliminarse en heces.' }
    ],
    refs: [1, 18, 19]
  },

  {
    id: 'giardia-duodenalis',
    index: 2,
    group: 'Protozoario',
    groupKey: 'protozoario',
    name: 'Giardia duodenalis',
    subtitle: 'Sinónimos: G. lamblia, G. intestinalis',
    disease: 'Giardiasis (diarrea acuosa y síndrome de malabsorción)',
    videoStart: 16.23,
    sizeSummary: 'Quiste: 8–19 µm (prom. 10–14 µm) · Trofozoíto: 10–20 µm',
    dimorphismBadge: 'No presenta',
    dimorphismType: 'none',
    dimorphismDetail: 'Protozoario flagelado asexual; se divide por fisión binaria longitudinal sin {{dimorfismo sexual|dimorfismo sexual}} [[2]][[18]].',
    cystStatusBadge: 'Quiste verdadero (ovoide)',
    cystStatusType: 'cyst',
    generalDescription: 'Protozoario flagelado binucleado que habita el intestino delgado proximal (duodeno y yeyuno), donde el {{trofozoíto|trofozoíto}} piriforme se adhiere a la mucosa mediante su {{disco suctorio|disco suctorio ventral}} provocando malabsorción de grasas y nutrientes [[2]][[19]]. Posee simetría bilateral y 8 flagelos distribuidos en 4 pares [[2]].',
    cystTitle: 'Descripción del quiste',
    cystDescription: 'El {{quiste|quiste}} es ovalado a elipsoidal, mide **8–19 µm** (promedio 10–14 µm) y posee pared lisa refringente (en tinción tricrómica el citoplasma suele retraerse dejando un halo claro) [[2]]. El quiste maduro contiene **4 núcleos** agrupados hacia un polo, fibrillas intracitoplasmáticas longitudinales ({{axonema|axonemas}}) y {{cuerpos medianos|cuerpos medianos}} curvos [[2]][[18]].',
    schematicKey: 'giardia',
    images: [
      {
        src: 'assets/cdc/giardia_cyst_dic.jpg',
        label: 'Quiste (Microscopía DIC 1000×)',
        caption: 'CDC DPDx (Fig. A): Quiste de G. duodenalis en montaje húmedo observado con contraste de interferencia diferencial (DIC) a 1000×.',
        refId: 2
      },
      {
        src: 'assets/cdc/giardia_cyst_iodine.jpg',
        label: 'Quiste (Lugol / Yodo)',
        caption: 'CDC DPDx (Fig. A): Quiste de G. duodenalis en montaje húmedo teñido con solución de yodo.',
        refId: 2
      },
      {
        src: 'assets/cdc/giardia_troph.jpg',
        label: 'Trofozoíto (Tricrómica)',
        caption: 'CDC DPDx (Fig. A): Trofozoíto piriforme de G. duodenalis teñido con tricrómica; muestra los dos núcleos anteriores y cuerpos medianos.',
        refId: 2
      }
    ],
    hasMultipleMorphologies: true,
    lifeCycleNote: 'Presenta 2 morfologías bien diferenciadas: quiste ovalado (infectante) y trofozoíto piriforme con 8 flagelos [[2]].',
    stages: [
      { name: 'Quiste maduro (4 núcleos)', size: '8–19 µm', where: 'Agua fría, alimentos, fómites', desc: 'Muy resistente al cloro estándar; basta ingerir 10–25 quistes para infectarse.' },
      { name: 'Trofozoíto piriforme', size: '10–20 µm largo', where: 'Duodeno y yeyuno', desc: 'Cada quiste libera 2 trofozoítos tras {{exquistamiento|exquistamiento}}; tiene 2 núcleos ("cara"), disco suctorio y 8 flagelos.' },
      { name: 'Enquistamiento en tránsito', size: '10–14 µm', where: 'Íleon → Colon → Heces', desc: 'Al descender al colon forma quistes maduros que se eliminan ya infectantes en las heces.' }
    ],
    refs: [2, 18, 19]
  },

  {
    id: 'cryptosporidium',
    index: 3,
    group: 'Protozoario',
    groupKey: 'protozoario',
    name: 'Cryptosporidium spp.',
    subtitle: 'Principalmente C. hominis y C. parvum',
    disease: 'Criptosporidiosis (diarrea acuosa grave en inmunocomprometidos)',
    videoStart: 26.08,
    sizeSummary: 'Ooquiste esporulado: 4.2–5.4 µm de diámetro',
    dimorphismBadge: 'Solo en gamontes (fase sexual)',
    dimorphismType: 'partial',
    dimorphismDetail: 'Los ooquistes diagnósticos no muestran dimorfismo; sin embargo, dentro del enterocito realiza {{gametogonia|gametogonia}} diferenciando microgamontes (♂) y macrogamontes (♀) [[3]].',
    cystStatusBadge: 'Ooquiste esporulado (4 esporozoítos)',
    cystStatusType: 'oocyst',
    generalDescription: 'Protozoario coccidio (Apicomplexa) intracelular pero extracitoplasmático que invade el borde en cepillo del epitelio gastrointestinal (y ocasionalmente respiratorio) [[3]][[22]]. Es extremadamente resistente a la cloración del agua potable y causa brotes hídricos frecuentes [[3]].',
    cystTitle: 'Descripción del ooquiste (forma de resistencia)',
    cystDescription: 'No forma quistes protozoarios clásicos sino **{{ooquiste|ooquistes}}** redondeados y muy pequeños (**4.2–5.4 µm**) que se excretan ya esporulados e inmediatamente infectantes [[3]]. Contienen **4 {{esporozoíto|esporozoítos}} desnudos** (sin esporoquistes) y un cuerpo residual granular. Requieren tinción {{ácido-alcohol resistente|ácido-alcohol resistente modificada}} (se tiñen de rojo brillante sobre fondo azul-verde) [[3]].',
    schematicKey: 'cryptosporidium',
    images: [
      {
        src: 'assets/cdc/crypto_oocyst_af.jpg',
        label: 'Ooquistes (Ácido-alcohol resistente)',
        caption: 'CDC DPDx (Fig. A): Ooquistes de Cryptosporidium parvum en tinción ácido-alcohol resistente modificada; destacan en rojo brillante con esporozoítos visibles.',
        refId: 3
      },
      {
        src: 'assets/cdc/crypto_oocyst_dic.jpg',
        label: 'Ooquistes (Microscopía DIC)',
        caption: 'CDC DPDx (Fig. B): Ooquistes redondeados de C. parvum (4.2–5.4 µm) en montaje húmedo bajo microscopía DIC mostrando esporozoítos internos.',
        refId: 3
      }
    ],
    hasMultipleMorphologies: true,
    lifeCycleNote: 'Ciclo monoxeno complejo con fase asexual (esquizogonia) y fase sexual (gametogonia) en el mismo hospedero [[3]].',
    stages: [
      { name: 'Ooquiste de pared gruesa', size: '4.2–5.4 µm', where: 'Ambiente / Heces', desc: 'Esporulado con 4 esporozoítos; infectante de inmediato al excretarse.' },
      { name: 'Esporozoítos → Merontes', size: 'Intracelular', where: 'Borde en cepillo intestinal', desc: 'Invaden enterocitos y realizan {{esquizogonia|esquizogonia}} produciendo merozoítos.' },
      { name: 'Microgamontes (♂) y Macrogamontes (♀)', size: 'Intracelular', where: 'Epitelio intestinal', desc: 'Fase sexual ({{gametogonia|gametogonia}}): fecundación que origina el cigoto.' },
      { name: 'Ooquiste de pared delgada / gruesa', size: '4.2–5.4 µm', where: 'Intestino / Excreción', desc: 'Los de pared delgada producen autoinfección interna; los de pared gruesa salen al exterior.' }
    ],
    refs: [3, 18, 22]
  },

  {
    id: 'balantioides-coli',
    index: 4,
    group: 'Protozoario',
    groupKey: 'protozoario',
    name: 'Balantioides coli',
    subtitle: 'Anteriormente Balantidium coli',
    disease: 'Balantidiasis (colitis ulcerativa y disentería zoonótica)',
    videoStart: 35.23,
    sizeSummary: 'Quiste: 50–70 µm · Trofozoíto: 40–200 µm (el mayor protozoo humano)',
    dimorphismBadge: 'No presenta',
    dimorphismType: 'none',
    dimorphismDetail: 'Se divide asexualmente por fisión binaria transversal; puede realizar {{conjugación|conjugación}} (intercambio genético) sin dimorfismo sexual [[4]][[18]].',
    cystStatusBadge: 'Quiste verdadero (50–70 µm)',
    cystStatusType: 'cyst',
    generalDescription: 'Es el **único protozoario ciliado patógeno para el ser humano** y el protozoario de mayor tamaño que parasita al hombre [[4]][[18]]. El cerdo constituye su principal reservorio natural. Su {{trofozoíto|trofozoíto}} (40–200 µm) está cubierto de cilios, posee una hendidura anterior llamada {{citostoma|citostoma}} y un enorme {{macronúcleo|macronúcleo}} arriñonado [[4]].',
    cystTitle: 'Descripción del quiste',
    cystDescription: 'El {{quiste|quiste}} es esférico u ovoide, de gran tamaño (**50–70 µm**), envuelto por una pared quística doble y gruesa [[4]]. Su rasgo diagnóstico principal es el prominente **{{macronúcleo|macronúcleo}} en forma de frijol o riñón**, acompañado de un pequeño micronúcleo y vacuolas; en quistes recién formados los cilios pueden verse aún latiendo dentro de la pared [[4]][[19]].',
    schematicKey: 'balantioides',
    images: [
      {
        src: 'assets/cdc/bcoli_cyst.jpg',
        label: 'Quiste (Montaje húmedo)',
        caption: 'CDC DPDx (Fig. A): Quiste de Balantioides coli en montaje húmedo sin teñir; se distingue su gran tamaño, pared gruesa y macronúcleo.',
        refId: 4
      },
      {
        src: 'assets/cdc/bcoli_troph.jpg',
        label: 'Trofozoíto ciliado (1000×)',
        caption: 'CDC DPDx (Fig. D): Trofozoíto de B. coli en montaje húmedo a 1000× mostrando los cilios en la superficie celular (Oregon Public Health Lab).',
        refId: 4
      }
    ],
    hasMultipleMorphologies: true,
    lifeCycleNote: 'Alterna entre quiste esférico (forma infectante) y trofozoíto ciliado gigante [[4]].',
    stages: [
      { name: 'Quiste infectante', size: '50–70 µm', where: 'Agua/alimentos contaminados (cerdos/humanos)', desc: 'Ingerido por vía fecal-oral; resistente al medio ambiente.' },
      { name: 'Trofozoíto ciliado', size: '40–200 µm', where: 'Intestino grueso y apéndice', desc: 'Cilios periféricos, citostoma anterior, macronúcleo arriñonado; puede invadir la pared colónica y formar úlceras.' },
      { name: 'Enquistamiento', size: '50–70 µm', where: 'Colon distal → Heces', desc: 'Se enquista en heces formadas; en diarrea aguda predominan los trofozoítos.' }
    ],
    refs: [4, 18, 19]
  },

  {
    id: 'blastocystis',
    index: 5,
    group: 'Protozoario',
    groupKey: 'protozoario',
    name: 'Blastocystis sp.',
    subtitle: 'Stramenopila (antes clasificado como levadura/protozoo)',
    disease: 'Blastocistosis (colonización frecuentemente asintomática o diarrea)',
    videoStart: 46.06,
    sizeSummary: 'Forma vacuolar: 5–40 µm (usual 8–10 µm) · Quiste postulado: 3–5 µm',
    dimorphismBadge: 'No presenta',
    dimorphismType: 'none',
    dimorphismDetail: 'No se ha descrito dimorfismo sexual; se multiplica principalmente por fisión binaria (su ciclo completo aún sigue en estudio) [[5]].',
    cystStatusBadge: 'Quiste postulado + Forma vacuolar',
    cystStatusType: 'cyst',
    generalDescription: 'Microorganismo eucariota anaerobio polimórfico (filogenéticamente perteneciente a *Stramenopila*, estudiado tradicionalmente entre protozoarios intestinales) muy frecuente en exámenes coproparasitoscópicos humanos [[5]][[21]]. Presenta gran diversidad genética en subtipos (ST1–ST17) [[5]].',
    cystTitle: 'Descripción del quiste y forma vacuolar diagnóstica',
    cystDescription: 'Posee una **forma quística postulada** pequeña (**3–5 µm**) de pared gruesa multicapa propuesta como fase infectante fecal-oral [[5]]. Sin embargo, en el laboratorio casi siempre se identifica la **forma vacuolar (de {{cuerpo central|cuerpo central}})**: esférica u oval (usualmente 8–10 µm, rango 5–40 µm), dominada por una gran vacuola central rodeada de un delgado anillo periférico de citoplasma con **hasta 6 núcleos** que se tiñen púrpura en tricrómica [[5]].',
    schematicKey: 'blastocystis',
    images: [
      {
        src: 'assets/cdc/blastocystis_tric.jpg',
        label: 'Forma vacuolar (Tricrómica)',
        caption: 'CDC DPDx (Fig. A): Blastocystis sp. teñido con tricrómica; se distinguen el cuerpo central y los núcleos teñidos en púrpura en el anillo periférico.',
        refId: 5
      },
      {
        src: 'assets/cdc/blastocystis_wtmt.jpg',
        label: 'Montaje húmedo sin teñir',
        caption: 'CDC DPDx (Fig. A): Blastocystis sp. en montaje húmedo sin teñir mostrando la gran vacuola central refringente.',
        refId: 5
      }
    ],
    hasMultipleMorphologies: true,
    lifeCycleNote: 'Es notablemente pleomórfico; se reconocen 4 morfologías principales en heces y cultivos [[5]].',
    stages: [
      { name: 'Forma quística (postulada)', size: '3–5 µm', where: 'Ambiente / Heces', desc: 'Pared gruesa resistente al agua y pH gástrico; probable fase infectante.' },
      { name: 'Forma vacuolar (cuerpo central)', size: '5–40 µm (usual 8–10 µm)', where: 'Intestino grueso / Heces', desc: 'Estadio diagnóstico clásico: enorme vacuola central + 1 a 6 núcleos en el borde.' },
      { name: 'Forma granular', size: '10–60 µm', where: 'Cultivo / Heces', desc: 'Similar a la vacuolar pero con gránulos metabólicos o lipídicos dentro del cuerpo central.' },
      { name: 'Forma ameboide', size: '10–15 µm', where: 'Heces diarreicas / Cultivo', desc: 'Irregular, con pseudópodos; algunos estudios la asocian a cuadros sintomáticos.' }
    ],
    refs: [5, 18, 21]
  },

  {
    id: 'trypanosoma-cruzi',
    index: 6,
    group: 'Protozoario',
    groupKey: 'protozoario',
    name: 'Trypanosoma cruzi',
    disease: 'Enfermedad de Chagas (tripanosomiasis americana)',
    videoStart: 56.05,
    sizeSummary: 'Tripomastigote: 12–30 µm · Amastigote: 1.5–4 µm',
    dimorphismBadge: 'No presenta',
    dimorphismType: 'none',
    dimorphismDetail: 'Reproducción por fisión binaria en estadios amastigote (humano) y epimastigote (vector); sin dimorfismo sexual [[6]][[18]].',
    cystStatusBadge: 'No forma quistes',
    cystStatusType: 'none',
    generalDescription: 'Protozoario hemoflagelado cinetoplástido transmitido por insectos triatominos hematófagos ("chinche besucona", géneros *Triatoma*, *Rhodnius*, *Panstrongylus*) a través de sus heces contaminadas al picar [[6]][[18]]. Afecta miocardio, plexos nerviosos digestivos (megaesófago/megacolon) y otros tejidos [[6]].',
    cystTitle: 'Ausencia de quistes y morfología diagnóstica',
    cystDescription: '**No presenta fase quística** (se transmite mediante vector insecto, transfusión, trasplante o vía congénita/oral) [[6]]. En frotis sanguíneo con Giemsa se diagnostica el **{{tripomastigote|tripomastigote}} sanguíneo** (12–30 µm): cuerpo delgado en forma típica de **"C"** o **"S"**, {{cinetoplasto|cinetoplasto}} **grande subterminal o terminal**, núcleo central, {{membrana ondulante|membrana ondulante}} y flagelo anterior [[6]]. En biopsias (corazón) forman nidos de {{amastigote|amastigotes}} intracelulares [[6]].',
    schematicKey: 'tcruzi',
    images: [
      {
        src: 'assets/cdc/tcruzi_trypo.jpg',
        label: 'Tripomastigote sanguíneo (Giemsa)',
        caption: 'CDC DPDx (Fig. A): Tripomastigote de Trypanosoma cruzi en frotis fino teñido con Giemsa; obsérvese la típica forma en "C" y el gran cinetoplasto posterior.',
        refId: 6
      },
      {
        src: 'assets/cdc/tcruzi_amast.jpg',
        label: 'Amastigotes en miocardio (H&E)',
        caption: 'CDC DPDx (Fig. A): Pseudoquiste con amastigotes intracelulares de T. cruzi en tejido cardíaco teñido con hematoxilina-eosina (H&E).',
        refId: 6
      }
    ],
    hasMultipleMorphologies: true,
    lifeCycleNote: 'Presenta 3 morfologías fundamentales (4 subestadios) entre el hospedero mamífero y el triatomino [[6]].',
    stages: [
      { name: 'Tripomastigote metacíclico', size: '12–25 µm', where: 'Heces del triatomino → Herida/mucosas', desc: 'Estadio infectante para el humano; penetra células cercanas a la picadura.' },
      { name: 'Amastigote intracelular', size: '1.5–4 µm', where: 'Células humanas (miocardio, músculo)', desc: 'Esférico, sin flagelo libre; único estadio que se multiplica en el humano (forma nidos/"pseudoquistes").' },
      { name: 'Tripomastigote sanguíneo', size: '12–30 µm', where: 'Sangre circulante', desc: 'No se divide en sangre; forma en "C" con cinetoplasto gigante; infecta nuevas células o al vector.' },
      { name: 'Epimastigote', size: '15–25 µm', where: 'Intestino medio del triatomino', desc: '{{epimastigote|Epimastigote}} flagelado con cinetoplasto anterior al núcleo; se multiplica y pasa a metacíclico en intestino posterior.' }
    ],
    refs: [6, 18, 19]
  },

  {
    id: 'leishmania-mexicana',
    index: 7,
    group: 'Protozoario',
    groupKey: 'protozoario',
    name: 'Leishmania mexicana',
    disease: 'Leishmaniasis cutánea localizada ("úlcera de los chicleros") y difusa',
    videoStart: 66.09,
    sizeSummary: 'Amastigote: 1–5 × 1–2 µm · Promastigote: 10–12 µm (+ flagelo)',
    dimorphismBadge: 'No presenta',
    dimorphismType: 'none',
    dimorphismDetail: 'Se multiplica por división binaria simple en macrófagos y en el intestino del flebótomo; sin dimorfismo sexual [[7]][[18]].',
    cystStatusBadge: 'No forma quistes',
    cystStatusType: 'none',
    generalDescription: 'Protozoario cinetoplástido intracelular obligado del subgénero *Leishmania* endémico de México, Centroamérica y sur de EE. UU. [[7]][[18]]. Es transmitido por la picadura de la hembra de flebótomos (*Lutzomyia*, llamada "mosca chiclera") y causa úlceras cutáneas crónicas (frecuentemente en pabellón auricular) [[18]][[21]].',
    cystTitle: 'Ausencia de quistes y morfología diagnóstica',
    cystDescription: '**No forma quistes** [[7]]. En tejido humano (raspado cutáneo o biopsia) únicamente se observan **{{amastigote|amastigotes}}** (1–5 × 1–2 µm): cuerpos esféricos u ovoides intracelulares en macrófagos con **núcleo grande** y **{{cinetoplasto|cinetoplasto}} en barra** prominente [[7]]. Un hallazgo histológico típico de *L. mexicana* es ver numerosos amastigotes **revistiendo las paredes de grandes vacuolas parasitóforas** [[7]].',
    schematicKey: 'leishmania',
    images: [
      {
        src: 'assets/cdc/lmexicana_skin.jpg',
        label: 'L. mexicana en piel (H&E)',
        caption: 'CDC DPDx (Fig. B): Amastigotes de Leishmania mexicana en biopsia cutánea (H&E) dispuestos revistiendo las paredes de dos vacuolas parasitóforas.',
        refId: 7
      },
      {
        src: 'assets/cdc/lmexicana_amast.jpg',
        label: 'Amastigotes (Raspado, Giemsa)',
        caption: 'CDC DPDx (Fig. A): Amastigotes de Leishmania sp. en raspado tisular teñido con Giemsa (núcleo redondo y cinetoplasto en barra).',
        refId: 7
      }
    ],
    hasMultipleMorphologies: true,
    lifeCycleNote: 'Ciclo heteroxeno dimórfico con dos estadios bien definidos: promastigote (vector) y amastigote (humano) [[7]].',
    stages: [
      { name: 'Promastigote metacíclico', size: '10–12 µm (+ flagelo)', where: 'Probóscide de flebótomo (Lutzomyia)', desc: '{{promastigote|Promastigote}} fusiforme, cinetoplasto anterior y flagelo libre; inyectado en la piel al picar.' },
      { name: 'Amastigote intracelular', size: '1–5 × 1–2 µm', where: 'Macrófagos dérmicos humanos', desc: 'Pierde el flagelo libre tras ser fagocitado; se multiplica en vacuolas parasitóforas rompiendo la célula.' },
      { name: 'Promastigote procíclico', size: '10–12 µm', where: 'Intestino medio del flebótomo', desc: 'Al ingerir sangre infectada, el amastigote se transforma nuevamente en promastigote y migra a la probóscide.' }
    ],
    refs: [7, 18, 21]
  },

  {
    id: 'toxoplasma-gondii',
    index: 8,
    group: 'Protozoario',
    groupKey: 'protozoario',
    name: 'Toxoplasma gondii',
    disease: 'Toxoplasmosis (congénita, ocular y encefalitis en inmunocomprometidos)',
    videoStart: 75.89,
    sizeSummary: 'Ooquiste: 10–12 µm · Quiste tisular: 5–50 µm · Taquizoíto: 4–8 × 2–3 µm',
    dimorphismBadge: 'Ciclo sexual solo en felinos',
    dimorphismType: 'partial',
    dimorphismDetail: 'Los estadios diagnósticos carecen de dimorfismo sexual; la fase sexual (gametogonia) ocurre exclusivamente en el epitelio intestinal de felinos (hospedero definitivo) [[8]].',
    cystStatusBadge: 'Quiste tisular + Ooquiste felino',
    cystStatusType: 'both',
    generalDescription: 'Protozoario coccidio (Apicomplexa) intracelular cosmopolita capaz de infectar a casi todos los animales de sangre caliente como hospederos intermediarios, pero solo los **felinos** completan el ciclo sexual intestinal [[8]][[22]]. El humano se infecta al ingerir carne mal cocida con quistes tisulares, agua/verduras con ooquistes o por vía transplacentaria [[8]].',
    cystTitle: 'Descripción de ooquistes y quistes tisulares',
    cystDescription: 'Presenta **dos estructuras quísticas distintas**: (1) **{{ooquiste|Ooquiste}} fecal (10–12 µm)**, excretado sin esporular por gatos; madura en 1–5 días formando **2 esporoquistes** con 4 esporozoítos cada uno [[8]]. (2) **{{quiste tisular|Quiste tisular}} (5–50 µm)**, de pared delgada, esférico en cerebro y alargado en músculo cardíaco/esquelético, repleto de cientos de **{{bradizoíto|bradizoítos}}** de multiplicación lenta [[8]].',
    schematicKey: 'toxoplasma',
    images: [
      {
        src: 'assets/cdc/toxoplasma_oocyst.jpg',
        label: 'Ooquiste esporulado (DIC)',
        caption: 'CDC DPDx (Fig. B): Ooquiste esporulado de Toxoplasma gondii (10–12 µm) en montaje húmedo bajo microscopía DIC con sus dos esporoquistes.',
        refId: 8
      },
      {
        src: 'assets/cdc/toxoplasma_cyst_brain.jpg',
        label: 'Quiste tisular cerebral (H&E)',
        caption: 'CDC DPDx (Fig. A): Quiste tisular de T. gondii lleno de bradizoítos en tejido cerebral teñido con H&E.',
        refId: 8
      },
      {
        src: 'assets/cdc/toxoplasma_tachy.jpg',
        label: 'Taquizoítos (Giemsa)',
        caption: 'CDC DPDx (Fig. A): Taquizoítos en semiluna de T. gondii teñidos con Giemsa (frotis de líquido peritoneal).',
        refId: 8
      }
    ],
    hasMultipleMorphologies: true,
    lifeCycleNote: 'Exhibe tres formas infectantes clave: ooquiste esporulado, taquizoíto y bradizoíto (en quiste tisular) [[8]].',
    stages: [
      { name: 'Ooquiste (no esporulado → esporulado)', size: '10–12 µm', where: 'Heces de felinos → Ambiente', desc: 'Esporula en 1–5 días formando 2 esporoquistes (8 esporozoítos totales); sobrevive meses en el suelo.' },
      { name: 'Taquizoíto', size: '4–8 × 2–3 µm', where: 'Sangre y tejidos (fase aguda)', desc: '{{taquizoíto|Taquizoíto}} en semiluna de división rápida; atraviesa la placenta en primoinfección materna.' },
      { name: 'Quiste tisular con bradizoítos', size: '5–50 µm', where: 'Cerebro, ojo, músculo (fase crónica)', desc: 'Persiste latente de por vida; fuente de infección por carnes crudas y de reactivación en inmunosupresión.' }
    ],
    refs: [8, 18, 22]
  },

  {
    id: 'trichomonas-vaginalis',
    index: 9,
    group: 'Protozoario',
    groupKey: 'protozoario',
    name: 'Trichomonas vaginalis',
    disease: 'Tricomoniasis urogenital (infección de transmisión sexual)',
    videoStart: 85.95,
    sizeSummary: 'Trofozoíto: 7–30 µm de largo',
    dimorphismBadge: 'No presenta',
    dimorphismType: 'none',
    dimorphismDetail: 'Protozoario flagelado asexual; se multiplica por fisión binaria longitudinal sin dimorfismo sexual [[9]][[18]].',
    cystStatusBadge: 'No forma quistes',
    cystStatusType: 'none',
    generalDescription: 'Protozoario flagelado anaerobio que habita exclusivamente el tracto urogenital humano (vagina y uretra en mujeres; uretra y próstata en varones) y se transmite por contacto sexual directo [[9]][[22]]. En mujeres provoca vaginitis con leucorrea espumosa amarillo-verdosa; en varones suele ser asintomática [[9]].',
    cystTitle: 'Ausencia total de fase quística (solo trofozoíto)',
    cystDescription: '**No forma quistes** en ningún momento de su ciclo vital, por lo que depende de la transmisión directa persona a persona [[9]]. Su única morfología es el **{{trofozoíto|trofozoíto}} piriforme (7–30 µm)** con **5 flagelos** (4 anteriores libres + 1 posterior adherido al borde de una {{membrana ondulante|membrana ondulante}} corta que recorre la mitad del cuerpo), núcleo oval anterior y un {{axostilo|axostilo}} rígido que atraviesa el cuerpo y sobresale atrás [[9]][[18]].',
    schematicKey: 'trichomonas',
    images: [
      {
        src: 'assets/cdc/trichomonas_troph.jpg',
        label: 'Trofozoítos (Giemsa)',
        caption: 'CDC DPDx (Fig. A): Dos trofozoítos de Trichomonas vaginalis de cultivo in vitro teñidos con Giemsa mostrando forma piriforme, núcleo anterior y flagelos.',
        refId: 9
      }
    ],
    hasMultipleMorphologies: false,
    lifeCycleNote: 'No aplica cambio morfológico: únicamente existe el estadio de trofozoíto en todo su ciclo de vida [[9]].',
    stages: [
      { name: 'Trofozoíto piriforme (único estadio)', size: '7–30 µm', where: 'Tracto urogenital humano', desc: 'Se divide por fisión binaria longitudinal y se transmite directamente como trofozoíto durante el contacto sexual; su movilidad espasmódica en fresco es diagnóstica.' }
    ],
    refs: [9, 18, 22]
  },

  {
    id: 'amebas-vida-libre',
    index: 10,
    group: 'Protozoario',
    groupKey: 'protozoario',
    name: 'Naegleria fowleri, Acanthamoeba spp. y Balamuthia mandrillaris',
    subtitle: 'Amebas de vida libre (AVL) patógenas oportunistas y primarias',
    disease: 'MEAP (N. fowleri), Queratitis y EAG (Acanthamoeba / Balamuthia)',
    videoStart: 95.99,
    sizeSummary: 'Quistes: 7–15 µm (Naegleria) · 10–25 µm (Acanthamoeba y Balamuthia)',
    dimorphismBadge: 'No presentan',
    dimorphismType: 'none',
    dimorphismDetail: 'Todas se reproducen asexualmente (Naegleria por {{promitosis|promitosis}}; Acanthamoeba y Balamuthia por mitosis convencional), sin dimorfismo sexual [[10]].',
    cystStatusBadge: '3 quistes distintivos (ver comparador)',
    cystStatusType: 'cyst',
    generalDescription: 'Grupo de protozoarios ameboides de agua dulce y suelo que no requieren hospedero para sobrevivir, pero pueden causar infecciones mortales del SNC o córnea en humanos [[10]][[18]]. Todas comparten un núcleo único con **gran {{cariosoma|cariosoma}} central y ausencia de {{cromatina periférica|cromatina periférica}}**, pero difieren radicalmente en sus quistes y ciclo [[10]].',
    cystTitle: 'Comparación interactiva de quistes (3 especies)',
    cystDescription: 'Selecciona cada especie abajo para inspeccionar su **esquema anatómico**, **micrografía real del CDC** y claves de diferenciación: pared simple lisa (*N. fowleri*), doble pared con poros y endoquiste estrellado (*Acanthamoeba* spp.), y pared doble/triple sin poros (*B. mandrillaris*) [[10]].',
    isMultiSpecies: true,
    subSpecies: [
      {
        key: 'naegleria',
        name: 'Naegleria fowleri',
        clinical: 'Meningoencefalitis Amebiana Primaria (MEAP) fulminante por aguas dulces templadas',
        sizes: 'Quiste: 7–15 µm · Trofozoíto: 10–35 µm (redondeado 10–15 µm)',
        cystDesc: 'Quiste esférico de **7–15 µm** con **pared simple y lisa** y un solo núcleo [[10]]. **Clave clínica:** los quistes solo existen en el ambiente/cultivo y **NO se encuentran en tejido cerebral humano** (solo trofozoítos) [[10]]. Es la única AVL con fase **ameboflagelada** temporal (biflagelada, observable ocasionalmente en LCR) [[10]].',
        schematicKey: 'naegleria',
        images: [
          {
            src: 'assets/cdc/nfowleri_cyst.jpg',
            label: 'Quiste (Cultivo)',
            caption: 'CDC DPDx (Fig. A): Quiste esférico de pared lisa de Naegleria fowleri en cultivo (7–15 µm).',
            refId: 10
          },
          {
            src: 'assets/cdc/nfowleri_troph.jpg',
            label: 'Trofozoíto en LCR (Tricrómica)',
            caption: 'CDC DPDx (Fig. E): Trofozoíto de N. fowleri en LCR teñido con tricrómica (Texas State Health Dept).',
            refId: 10
          }
        ]
      },
      {
        key: 'acanthamoeba',
        name: 'Acanthamoeba spp.',
        clinical: 'Queratitis amebiana (lentes de contacto) y Encefalitis Amebiana Granulomatosa (EAG)',
        sizes: 'Quiste: 10–25 µm · Trofozoíto: 15–45 µm',
        cystDesc: 'Quiste de **10–25 µm** presente **tanto en ambiente como en tejidos humanos (córnea/cerebro)** [[10]]. Posee **doble pared con poros (ostiolos)**: {{exoquiste|exoquiste}} externo fibroso arrugado y **endoquiste interno poligonal, hexagonal o estrellado** [[10]]. Su trofozoíto exhibe espinas delgadas llamadas **{{acantópodos|acantópodos}}** y carece de fase flagelada [[10]].',
        schematicKey: 'acanthamoeba',
        images: [
          {
            src: 'assets/cdc/acanthamoeba_cyst.jpg',
            label: 'Quistes doble pared (Cultivo)',
            caption: 'CDC DPDx (Fig. A): Quistes de Acanthamoeba spp. en cultivo mostrando exoquiste arrugado y endoquiste poligonal.',
            refId: 10
          },
          {
            src: 'assets/cdc/acanthamoeba_troph.jpg',
            label: 'Trofozoíto con acantópodos',
            caption: 'CDC DPDx (Fig. A): Trofozoíto de Acanthamoeba sp. en cultivo con finos acantópodos espinosos.',
            refId: 10
          }
        ]
      },
      {
        key: 'balamuthia',
        name: 'Balamuthia mandrillaris',
        clinical: 'Encefalitis Amebiana Granulomatosa (EAG) y lesiones cutáneas crónicas',
        sizes: 'Quiste: 10–25 µm (media 15 µm) · Trofozoíto: 15–60 µm',
        cystDesc: 'Quiste de **10–25 µm** (media 15 µm) presente en tejido cerebral y cutáneo [[10]]. En microscopía óptica muestra **dos paredes SIN poros** (exoquiste arrugado + endoquiste redondeado; en microscopía electrónica se aprecia una 3.ª capa media llamada mesoquiste) [[10]]. Trofozoíto grande (15–60 µm) con pseudópodos anchos y sin fase flagelada [[10]].',
        schematicKey: 'balamuthia',
        images: [
          {
            src: 'assets/cdc/balamuthia_cyst.jpg',
            label: 'Quistes (Montaje)',
            caption: 'CDC DPDx (Fig. A): Quistes de Balamuthia mandrillaris (10–25 µm) con pared doble sin poros.',
            refId: 10
          },
          {
            src: 'assets/cdc/balamuthia_cyst_he.jpg',
            label: 'Quiste en cerebro (H&E)',
            caption: 'CDC DPDx (Fig. D): Quiste de B. mandrillaris en tejido cerebral teñido con H&E.',
            refId: 10
          }
        ]
      }
    ],
    hasMultipleMorphologies: true,
    lifeCycleNote: 'N. fowleri posee 3 morfologías (quiste, trofozoíto y flagelado); Acanthamoeba y Balamuthia solo 2 (quiste y trofozoíto) [[10]].',
    stages: [
      { name: 'Quiste ambiental / tisular', size: '7–25 µm', where: 'Agua dulce, suelo (y tejido en Acanthamoeba/Balamuthia)', desc: 'Resistente a desecación y desinfectantes; N. fowleri NO forma quistes en el cerebro humano.' },
      { name: 'Trofozoíto ameboide', size: '10–60 µm', where: 'Ambiente → Mucosa nasal, córnea, piel o SNC', desc: 'Estadio invasivo y replicativo (acantópodos en Acanthamoeba; pseudópodos amplios en Balamuthia).' },
      { name: 'Ameboflagelado (solo N. fowleri)', size: '10–15 µm', where: 'Agua dulce / Ocasionalmente LCR', desc: 'Estadio biflagelado transitorio no reproductivo que revierte a trofozoíto ameboide.' }
    ],
    refs: [10, 18, 21]
  },

  {
    id: 'plasmodium-vivax',
    index: 11,
    group: 'Protozoario',
    groupKey: 'protozoario',
    name: 'Plasmodium vivax',
    disease: 'Paludismo / Malaria terciana benigna (fiebre cada 48 h con recaídas)',
    videoStart: 105.74,
    sizeSummary: 'Eritrocito infectado agrandado 1.5–2× (≈11–16 µm); microgametocito ≈1×',
    dimorphismBadge: 'Sí, en gametocitos (♂ / ♀)',
    dimorphismType: 'partial',
    dimorphismDetail: 'Presenta claro dimorfismo entre **macrogametocitos (♀)** (grandes, 1.5–2× eritrocito, citoplasma azul oscuro, cromatina compacta excéntrica) y **microgametocitos (♂)** (~1× eritrocito, citoplasma pálido gris-rosado, cromatina difusa) [[11]].',
    cystStatusBadge: 'Ooquiste solo en mosquito Anopheles',
    cystStatusType: 'oocyst',
    generalDescription: 'Protozoario apicomplejo hemático transmitido por la picadura de la hembra del mosquito *Anopheles* [[11]][[18]]. Invade preferentemente reticulocitos (eritrocitos jóvenes), los agranda hasta **1.5–2 veces** su tamaño normal y genera fino punteado rosado llamado **{{gránulos de Schüffner|gránulos de Schüffner}}** [[11]]. Es célebre por formar **{{hipnozoíto|hipnozoítos}}** hepáticos durmientes causantes de recaídas meses después [[11]].',
    cystTitle: 'Ooquiste en el vector y morfología diagnóstica en sangre',
    cystDescription: '**No forma quistes fecales ambientales**; el **{{ooquiste|ooquiste}}** se desarrolla exclusivamente en la pared del estómago del mosquito *Anopheles* tras la fecundación de gametos ({{oocineto|oocineto}} → ooquiste → esporozoítos) [[11]]. En sangre humana (Giemsa) se diagnostican: trofozoítos en anillo grueso, **trofozoítos muy ameboides** con gránulos de Schüffner, esquizontes maduros con **12–24 merozoítos** y {{gametocito|gametocitos}} dimórficos [[11]].',
    schematicKey: 'plasmodium',
    images: [
      {
        src: 'assets/cdc/pvivax_troph.jpg',
        label: 'Trofozoíto ameboide (Giemsa)',
        caption: 'CDC DPDx (Fig. B): Trofozoíto de Plasmodium vivax en frotis fino; obsérvese el aspecto ameboide, eritrocito agrandado y gránulos de Schüffner.',
        refId: 11
      },
      {
        src: 'assets/cdc/pvivax_gametocyte.jpg',
        label: 'Macrogametocito (Giemsa)',
        caption: 'CDC DPDx (Fig. D): Macrogametocito (♀) de P. vivax en frotis fino; llena el eritrocito agrandado (1.5–2×).',
        refId: 11
      },
      {
        src: 'assets/cdc/pvivax_schizont.jpg',
        label: 'Esquizonte maduro (Giemsa)',
        caption: 'CDC DPDx (Fig. F): Esquizonte maduro de P. vivax con 12–24 merozoítos y pigmento pardo coalescido.',
        refId: 11
      }
    ],
    hasMultipleMorphologies: true,
    lifeCycleNote: 'Uno de los ciclos más polimórficos de la parasitología, con fase hepática, eritrocítica (humano) y esporogónica (mosquito) [[11]].',
    stages: [
      { name: 'Esporozoíto', size: 'Alargado (~10–15 µm)', where: 'Glándulas salivales Anopheles → Hígado', desc: 'Inoculado por el mosquito; invade hepatocitos en minutos.' },
      { name: 'Esquizonte hepático e Hipnozoíto', size: 'Intrahepático', where: 'Hepatocitos humanos', desc: 'Los {{hipnozoíto|hipnozoítos}} quedan latentes y provocan recaídas tardías.' },
      { name: 'Anillo → Trofozoíto ameboide → Esquizonte', size: 'Eritrocito 1.5–2×', where: 'Eritrocitos (sangre)', desc: 'Ciclo eritrocítico de 48 h con gránulos de Schüffner y 12–24 merozoítos.' },
      { name: 'Macro y Microgametocito', size: '1× a 2× eritrocito', where: 'Sangre → Estómago de Anopheles', desc: 'Formas sexuales dimórficas ingeridas por el mosquito.' },
      { name: 'Cigoto → Oocineto → Ooquiste', size: 'Pared gástrica', where: 'Mosquito Anopheles', desc: 'El ooquiste madura y libera miles de esporozoítos hacia las glándulas salivales.' }
    ],
    refs: [11, 18, 22]
  },

  {
    id: 'ascaris-lumbricoides',
    index: 12,
    group: 'Nematodo',
    groupKey: 'nematodo',
    name: 'Ascaris lumbricoides',
    disease: 'Ascariasis (helmintiasis intestinal más frecuente a nivel mundial)',
    videoStart: 116,
    sizeSummary: 'Hembra: 20–35 cm · Macho: 15–30 cm · Huevo fértil: 45–75 × 35–50 µm',
    dimorphismBadge: 'Sí — Dimorfismo sexual marcado',
    dimorphismType: 'yes',
    dimorphismDetail: 'Nematodo {{dioico|dioico}}: la **hembra** (20–35 cm) es más grande y termina en **cola recta**; el **macho** (15–30 cm) es más delgado y posee **extremo posterior curvado/enrollado** con 2 {{espícula copulatoria|espículas copulatorias}} [[12]][[18]].',
    cystStatusBadge: 'No forma quistes (Huevo diagnóstico)',
    cystStatusType: 'egg',
    generalDescription: 'El nematodo intestinal de mayor tamaño que parasita al ser humano; cilíndrico, blanquecino-rosado, con cutícula estriada y **tres labios** característicos en su extremo anterior [[12]][[19]]. Las hembras adultas en el intestino delgado producen alrededor de **200,000 huevos diarios** [[12]].',
    cystTitle: 'Ausencia de quistes — Descripción del huevo de resistencia',
    cystDescription: 'Al ser un helminto nematodo, **no forma quistes**; su forma de resistencia ambiental y diagnóstica es el **huevo** [[12]]. El **huevo fértil cortiado** (45–75 × 35–50 µm) es ovoide con gruesa cubierta y capa externa **{{mamelonado|mamelonada}}** parda teñida por bilis (puede perderla y verse **{{decorticado|decorticado}}**) [[12]]. El **huevo infértil** es más alargado (hasta 90 µm), con cubierta más delgada y masa interna de gránulos refringentes [[12]].',
    schematicKey: 'ascaris',
    images: [
      {
        src: 'assets/cdc/ascaris_egg_fert.jpg',
        label: 'Huevo fértil mamelonado (200×)',
        caption: 'CDC DPDx (Fig. C): Huevo fertilizado de Ascaris lumbricoides en montaje húmedo (200×) con capa mamelonada y división temprana.',
        refId: 12
      },
      {
        src: 'assets/cdc/ascaris_egg_unfert.jpg',
        label: 'Huevo infértil (200×)',
        caption: 'CDC DPDx (Fig. B): Huevo infértil alargado (hasta 90 µm) de A. lumbricoides en montaje húmedo a 200×.',
        refId: 12
      },
      {
        src: 'assets/cdc/ascaris_posterior.jpg',
        label: 'Cola curvada de macho adulto',
        caption: 'CDC DPDx (Fig. D): Extremo posterior curvado característico de un macho adulto de A. lumbricoides (evidencia de dimorfismo sexual).',
        refId: 12
      }
    ],
    hasMultipleMorphologies: true,
    lifeCycleNote: 'Presenta huevo no embrionado, huevo larvado infectante, larvas migratorias (ciclo de Loos) y adultos dioicos [[12]].',
    stages: [
      { name: 'Huevo fértil no embrionado', size: '45–75 × 35–50 µm', where: 'Heces → Suelo húmedo y sombreado', desc: 'No es infectante al excretarse; madura en tierra durante 18 días a varias semanas.' },
      { name: 'Huevo embrionado (larva L2/L3)', size: '45–75 µm', where: 'Suelo / Alimentos contaminados', desc: 'Fase infectante por ingestión oral.' },
      { name: 'Larva migratoria (ciclo pulmonar)', size: '0.2–2 mm', where: 'Intestino → Sangre → Pulmones → Tráquea', desc: 'Eclosiona en intestino, atraviesa alvéolos (síndrome de Löffler), asciende y es deglutida.' },
      { name: 'Adultos macho y hembra', size: '♂ 15–30 cm · ♀ 20–35 cm', where: 'Luz del intestino delgado', desc: 'Maduran en 2–3 meses y viven 1–2 años.' }
    ],
    refs: [12, 18, 19]
  },

  {
    id: 'enterobius-vermicularis',
    index: 13,
    group: 'Nematodo',
    groupKey: 'nematodo',
    name: 'Enterobius vermicularis',
    subtitle: 'Oxiuro ("lombriz alfiler")',
    disease: 'Enterobiasis / Oxiuriasis (prurito perianal nocturno)',
    videoStart: 126.59,
    sizeSummary: 'Hembra: 8–13 mm · Macho: 2–5 mm · Huevo: 50–60 × 20–30 µm',
    dimorphismBadge: 'Sí — Dimorfismo sexual marcado',
    dimorphismType: 'yes',
    dimorphismDetail: 'Nematodo {{dioico|dioico}}: la **hembra** (8–13 mm) posee una **cola larga, delgada y afilada** como alfiler; el **macho** (2–5 mm, mucho menor) tiene **extremo posterior romo/curvado** con una única {{espícula copulatoria|espícula copulatoria}} [[13]].',
    cystStatusBadge: 'No forma quistes (Huevo en "D")',
    cystStatusType: 'egg',
    generalDescription: 'Pequeño nematodo blanquecino que habita el ciego y colon humano [[13]][[18]]. Ambos sexos presentan **{{aletas cefálicas|expansiones cefálicas}}** y un esófago con bulbo posterior bien marcado [[13]]. Las hembras grávidas migran durante la noche hacia los pliegues perianales para depositar miles de huevos pegajosos, causando intenso prurito nocturno [[13]].',
    cystTitle: 'Ausencia de quistes — Descripción del huevo planoconvexo',
    cystDescription: '**No forma quistes**; la fase diagnóstica e infectante es el **huevo** (**50–60 × 20–30 µm**), recolectado idealmente por la mañana con cinta adhesiva transparente (técnica de Graham) [[13]]. Es **transparente, de cubierta lisa y delgada, y asimétricamente {{planoconvexo|planoconvexo (forma de "D")}}** (un lado aplanado y otro convexo); suele contener una larva parcialmente formada y madura a infectante en solo **4–6 horas** [[13]].',
    schematicKey: 'enterobius',
    images: [
      {
        src: 'assets/cdc/enterobius_egg.jpg',
        label: 'Huevos en cinta adhesiva',
        caption: 'CDC DPDx (Fig. A): Huevos asimétricos (forma de "D") embrionados de Enterobius vermicularis en preparación con cinta de celulosa.',
        refId: 13
      },
      {
        src: 'assets/cdc/enterobius_mf.jpg',
        label: 'Adultos macho y hembra',
        caption: 'CDC DPDx (Fig. E): Ejemplares montados de macho (pequeño, cola curva) y hembra (mayor, cola larga afilada) de E. vermicularis.',
        refId: 13
      }
    ],
    hasMultipleMorphologies: true,
    lifeCycleNote: 'Ciclo directo rápido (huevo embrionado → larva → adultos macho y hembra) sin migración pulmonar [[13]].',
    stages: [
      { name: 'Huevo perianal → Embrionado', size: '50–60 × 20–30 µm', where: 'Pliegues perianales, ropa, manos', desc: 'Depositado por la noche; en 4–6 h contiene larva infectante (autoinfección mano-boca frecuente).' },
      { name: 'Larva rabditiforme', size: 'Microscópica', where: 'Intestino delgado', desc: 'Eclosiona al ingerirse el huevo (o excepcionalmente por retroinfección anal).' },
      { name: 'Adultos macho y hembra', size: '♂ 2–5 mm · ♀ 8–13 mm', where: 'Ciego y colon', desc: 'Maduran en ~1 mes; la hembra grávida migra al ano y muere tras oviponer.' }
    ],
    refs: [13, 18, 19]
  },

  {
    id: 'taenia-solium-adulto',
    index: 14,
    group: 'Cestodo',
    groupKey: 'cestodo',
    name: 'Taenia solium (adulto)',
    subtitle: 'Teniasis intestinal ("solitaria del cerdo")',
    disease: 'Teniasis intestinal humana',
    videoStart: 137.11,
    sizeSummary: 'Adulto: 2–7 m · Escólex: 1–2 mm · Huevo: 30–35 µm',
    dimorphismBadge: 'No presenta (Hermafrodita)',
    dimorphismType: 'none',
    dimorphismDetail: 'Cestodo **{{hermafrodita|hermafrodita (monoico)}}**: cada proglótido maduro contiene órganos reproductores masculinos y femeninos simultáneamente [[14]][[18]].',
    cystStatusBadge: 'No forma quistes (Huevo radiado)',
    cystStatusType: 'egg',
    generalDescription: 'Gusano plano segmentado (cestodo) que parasita exclusivamente el intestino delgado del humano como hospedero definitivo, midiendo de **2 a 7 metros** de longitud con cerca de 1,000 segmentos ({{proglótido|proglótidos}}) [[14]][[18]]. Se fija a la mucosa mediante un **{{escólex|escólex}}** armado (1–2 mm) con 4 ventosas y un **{{rostelo|rostelo}}** con doble corona de ~26 ganchos [[14]].',
    cystTitle: 'Estadio diagnóstico en teniasis: huevo radiado y proglótido grávido',
    cystDescription: 'El estadio adulto **no forma quistes protozoarios** (su fase quística larvaria es el metacestodo/cisticerco, ver sección 15) [[14]]. En heces se eliminan **proglótidos grávidos** (con **7–13 ramas uterinas primarias**, criterio diferenciador frente a *T. saginata* que tiene 12–30) y **huevos esféricos de 30–35 µm** con grueso **{{embrióforo|embrióforo}} pardo estriado radialmente** que encierra una oncosfera con **6 ganchos refringentes** [[14]].',
    schematicKey: 'taenia_adulto',
    images: [
      {
        src: 'assets/cdc/taenia_scolex.jpg',
        label: 'Escólex armado (4 ventosas + ganchos)',
        caption: 'CDC DPDx (Fig. A): Escólex de Taenia solium con cuatro grandes ventosas y rostelo armado con doble fila de ganchos.',
        refId: 14
      },
      {
        src: 'assets/cdc/taenia_proglottid.jpg',
        label: 'Proglótido grávido (Tinta china)',
        caption: 'CDC DPDx (Fig. D): Proglótido de T. solium teñido con tinta china mostrando menos de 13 ramas uterinas primarias.',
        refId: 14
      },
      {
        src: 'assets/cdc/taenia_egg.jpg',
        label: 'Huevos radiados (400×)',
        caption: 'CDC DPDx (Fig. A): Huevos de Taenia sp. (30–35 µm) en montaje húmedo con embrióforo radiado grueso.',
        refId: 14
      }
    ],
    hasMultipleMorphologies: true,
    lifeCycleNote: 'Comprende huevo/oncosfera, metacestodo (cisticerco en cerdo) y adulto estrobilado (humano) [[14]].',
    stages: [
      { name: 'Huevo con oncosfera hexacanta', size: '30–35 µm', where: 'Heces humanas → Ambiente', desc: 'Inmediatamente infectante para cerdos (y accidentalmente para humanos → cisticercosis).' },
      { name: 'Metacestodo (cisticerco)', size: '5–15 mm', where: 'Músculo de cerdo', desc: 'Al ingerirse en carne de cerdo cruda o mal cocida, el escólex se evagina en el intestino humano.' },
      { name: 'Adulto (escólex + cuello + estróbilo)', size: '2–7 m', where: 'Intestino delgado humano', desc: 'Proglótidos inmaduros → maduros (hermafroditas) → grávidos (~50,000 huevos c/u); vive años.' }
    ],
    refs: [14, 18, 19]
  },

  {
    id: 'taenia-solium-metacestodo',
    index: 15,
    group: 'Cestodo',
    groupKey: 'cestodo',
    name: 'Taenia solium (metacestodo)',
    subtitle: 'Cisticerco (Cysticercus cellulosae)',
    disease: 'Cisticercosis humana y Neurocisticercosis (SNC)',
    videoStart: 146.93,
    sizeSummary: 'Cisticerco celuloso: 5–15 mm (hasta 5 cm) · Racemoso: varios cm',
    dimorphismBadge: 'No aplica (Estadio larvario)',
    dimorphismType: 'none',
    dimorphismDetail: 'Fase larvaria asexual tisular ({{metacestodo|metacestodo}}) perteneciente a un cestodo hermafrodita; carece de órganos sexuales [[15]].',
    cystStatusBadge: 'Quiste larvario vesicular (Cisticerco)',
    cystStatusType: 'cyst',
    generalDescription: 'Estadio larvario tisular de *Taenia solium* que se desarrolla en cerdos o accidentalmente en humanos **al ingerir huevos de *T. solium* por vía fecal-oral** (NO por comer carne de cerdo con cisticercos) [[15]][[18]]. La oncosfera atraviesa la mucosa intestinal y se aloja en músculo esquelético, tejido subcutáneo, ojo y sistema nervioso central (causa principal de epilepsia adquirida en zonas endémicas) [[15]].',
    cystTitle: 'Descripción del quiste larvario (metacestodo / cisticerco)',
    cystDescription: 'Es un verdadero **quiste vesicular lleno de líquido claro** que mide típicamente **5–15 mm** (a veces hasta 5 cm) y tarda 60–70 días en madurar [[15]]. Consta de una **pared vesicular translúcida** y una porción parenquimatosa que encierra un **único {{escólex|escólex}} invaginado armado** (4 ventosas + doble corona de ganchos refringentes) conectado por un canal espiral [[15]]. En el espacio subaracnoideo cerebral puede formar la variante **{{racemoso|racemosa}}** multilobulada sin escólex [[15]].',
    schematicKey: 'taenia_metacestodo',
    images: [
      {
        src: 'assets/cdc/cysticercus_muscle.jpg',
        label: 'Cisticerco en músculo (H&E)',
        caption: 'CDC DPDx (Fig. C): Cisticerco de T. solium en músculo porcino (H&E) mostrando el escólex armado (flecha) y canal espiral (puntas).',
        refId: 15
      },
      {
        src: 'assets/cdc/cysticercus_brain.jpg',
        label: 'Cisticerco en cerebro humano (H&E)',
        caption: 'CDC DPDx (Fig. A): Corte de tejido cerebral humano con cisticerco (H&E); se indican el escólex (flecha) y la pared vesicular (puntas).',
        refId: 15
      }
    ],
    hasMultipleMorphologies: true,
    lifeCycleNote: 'Representa la fase tisular del ciclo de T. solium, con variante vesicular típica (celulosa) y racemosa [[15]].',
    stages: [
      { name: 'Huevo ingerido (vía fecal-oral)', size: '30–35 µm', where: 'Agua/alimentos contaminados con heces de portador', desc: 'Mecanismo exacto por el cual el humano se vuelve hospedero intermediario accidental.' },
      { name: 'Oncosfera circulante', size: '~20 µm', where: 'Mucosa intestinal → Torrente sanguíneo', desc: 'Embrión hexacanto que penetra la pared intestinal y migra hacia músculo, ojo o SNC.' },
      { name: 'Cisticerco (celuloso / racemoso)', size: '5–15 mm (o varios cm)', where: 'SNC, músculo, subcutáneo, ojo', desc: 'Vesícula madura en 60–70 días; en el humano es un callejón sin salida biológico.' }
    ],
    refs: [15, 18, 19]
  },

  {
    id: 'fasciola-hepatica',
    index: 16,
    group: 'Trematodo',
    groupKey: 'trematodo',
    name: 'Fasciola hepatica',
    subtitle: 'Duela hepática ("palomilla del hígado")',
    disease: 'Fascioliasis hepática (hepatitis aguda y obstrucción biliar)',
    videoStart: 157.21,
    sizeSummary: 'Adulto: hasta 30 × 13–15 mm · Metacercaria: 200–300 µm · Huevo: 130–150 × 60–90 µm',
    dimorphismBadge: 'No presenta (Hermafrodita)',
    dimorphismType: 'none',
    dimorphismDetail: 'Trematodo digeneo **{{hermafrodita|hermafrodita}}**: un solo gusano posee testículos y ovario ramificados, sin dimorfismo sexual [[16]][[18]].',
    cystStatusBadge: 'Metacercaria enquistada + Huevo',
    cystStatusType: 'both',
    generalDescription: 'Trematodo grande, aplanado y foliáceo (en forma de hoja) que alcanza **hasta 30 mm de largo por 13–15 mm de ancho**, caracterizado por su prominente **{{cono cefálico|cono cefálico}}** anterior [[16]]. Habita los conductos biliares de ganado ovino/bovino y accidentalmente del humano tras consumir berros o plantas acuáticas crudas [[16]][[19]].',
    cystTitle: 'Metacercaria enquistada (fase quística) y huevo operculado',
    cystDescription: 'Su estadio infectante es una verdadera **{{metacercaria|metacercaria}} enquistada** esférica (**200–300 µm**) rodeada de una **pared quística multicapa** muy resistente adherida a vegetación acuática (berros) [[16]][[18]]. En heces se diagnostica mediante sus enormes **huevos {{opérculo|operculados}}** pardo-amarillentos (**130–150 × 60–90 µm**), no embrionados y con un opérculo pequeño en un polo [[16]].',
    schematicKey: 'fasciola',
    images: [
      {
        src: 'assets/cdc/fasciola_egg.jpg',
        label: 'Huevo operculado (400×)',
        caption: 'CDC DPDx (Fig. A): Huevo grande operculado de Fasciola hepatica (130–150 × 60–90 µm) en montaje húmedo a 400×.',
        refId: 16
      },
      {
        src: 'assets/cdc/fasciola_adult.jpg',
        label: 'Adulto foliáceo (Carmín)',
        caption: 'CDC DPDx (Fig. B): Adulto hermafrodita de F. hepatica teñido con carmín; obsérvese el cono cefálico anterior.',
        refId: 16
      }
    ],
    hasMultipleMorphologies: true,
    lifeCycleNote: 'Ciclo digeneo clásico con 6 morfologías sucesivas entre agua dulce, caracol limneido, plantas y mamífero [[16]].',
    stages: [
      { name: 'Huevo operculado', size: '130–150 × 60–90 µm', where: 'Heces → Agua dulce (~2 semanas)', desc: 'Sale sin embrionar; madura en agua dulce formando el miracidio.' },
      { name: 'Miracidio', size: '~130 µm', where: 'Agua dulce → Caracol (Lymnaea/Galba)', desc: 'Larva ciliada nadadora ({{miracidio|miracidio}}) que penetra al caracol intermediario.' },
      { name: 'Esporoquiste → Redia → Cercaria', size: 'Intramolusco', where: 'Caracol limneido', desc: 'Amplificación asexual ({{cercaria|cercaria}} con cola emerge del caracol).' },
      { name: 'Metacercaria enquistada', size: '200–300 µm', where: 'Berros y plantas acuáticas', desc: 'Pierde la cola y secreta pared quística gruesa; fase infectante por ingestión.' },
      { name: 'Juvenil migratorio → Adulto', size: 'Adulto ≤30 × 15 mm', where: 'Duodeno → Parénquima hepático → Vía biliar', desc: 'Atraviesa el hígado y madura en conductos biliares en 3–4 meses.' }
    ],
    refs: [16, 18, 19]
  },

  {
    id: 'paragonimus-mexicanus',
    index: 17,
    group: 'Trematodo',
    groupKey: 'trematodo',
    name: 'Paragonimus mexicanus',
    subtitle: 'Duela pulmonar mexicana (sin. P. peruvianus / P. ecuadoriensis)',
    disease: 'Paragonimiasis pulmonar y extrapulmonar (similar a tuberculosis)',
    videoStart: 167.13,
    sizeSummary: 'Adulto: 7–13 × 4–7.5 mm · Metacercaria: ~890 × 418 µm · Huevo: 65–85 × 40–50 µm',
    dimorphismBadge: 'No presenta (Hermafrodita)',
    dimorphismType: 'none',
    dimorphismDetail: 'Trematodo digeneo **{{hermafrodita|hermafrodita}}** (ovario lobulado y dos testículos ramificados en el mismo organismo); suele alojarse en pares dentro de cápsulas fibrosas pulmonares [[17]][[20]].',
    cystStatusBadge: 'Metacercaria DESNUDA (sin quiste)',
    cystStatusType: 'egg',
    generalDescription: 'Trematodo pulmonar nativo de México, Centroamérica y Sudamérica descrito por Miyazaki e Ishii (1968) [[20]]. El adulto es robusto, rojizo-pardo y con forma de **grano de café** (7–13 × 4–7.5 mm) con tegumento espinoso [[17]][[20]]. El humano se infecta al comer **cangrejos de agua dulce** crudos, en cebiche o mal cocidos [[17]][[20]].',
    cystTitle: 'Clave biológica: metacercaria desnuda (no enquistada) y huevo operculado',
    cystDescription: '**Dato diferencial fundamental:** a diferencia de la especie asiática *P. westermani* (que sí forma metacercarias enquistadas), las **{{metacercaria|metacercarias}} de *Paragonimus mexicanus* son DESNUDAS (carecen de pared quística)** y reptan libres (~890 × 418 µm) en el hepatopáncreas y músculos de cangrejos dulceacuícolas (*Pseudothelphusa*, *Tehuana*) [[20]]. En esputo o heces se diagnostican **huevos pardo-dorados {{opérculo|operculados}}** (**65–85 × 40–50 µm**) con hombros en el opérculo y polo abopercular engrosado [[17]][[20]].',
    schematicKey: 'paragonimus',
    images: [
      {
        src: 'assets/cdc/paragonimus_egg.jpg',
        label: 'Huevo operculado (CDC ref. género)',
        caption: 'CDC DPDx (Fig. A): Huevo operculado de Paragonimus (referencia del género en montaje húmedo; opérculo ancho y polo opuesto engrosado). En P. mexicanus mide 65–85 × 40–50 µm.',
        refId: 17
      },
      {
        src: 'assets/cdc/paragonimus_adult.jpg',
        label: 'Adulto (CDC ref. género, Hematoxilina)',
        caption: 'CDC DPDx (Fig. A): Adulto hermafrodita del género Paragonimus teñido con hematoxilina mostrando aspecto ovoide tipo "grano de café".',
        refId: 17
      }
    ],
    hasMultipleMorphologies: true,
    lifeCycleNote: 'Requiere dos hospederos intermediarios (caracol y cangrejo de agua dulce) y atraviesa 7 estadios morfológicos [[17]][[20]].',
    stages: [
      { name: 'Huevo operculado', size: '65–85 × 40–50 µm', where: 'Esputo / Heces → Agua dulce', desc: 'Eliminado al toser o deglutido en heces; embriona en agua dulce.' },
      { name: 'Miracidio', size: 'Microscópico', where: 'Agua dulce → Caracol (Aroapyrgus)', desc: 'Penetra al primer hospedero intermediario (caracol hidróbido).' },
      { name: 'Esporoquiste → Redia → Cercaria microcerca', size: 'Intramolusco', where: 'Caracol de agua dulce', desc: 'Cercaria de cola muy corta que infecta al segundo hospedero.' },
      { name: 'Metacercaria DESNUDA (sin quiste)', size: '~890 × 418 µm', where: 'Cangrejos dulceacuícolas (Pseudothelphusa)', desc: 'Carece de cubierta quística; activa en hepatopáncreas y músculo del crustáceo.' },
      { name: 'Juvenil migratorio → Adulto pulmonar', size: 'Adulto 7–13 × 4–7.5 mm', where: 'Duodeno → Peritoneo → Diafragma → Pulmones', desc: 'Forma cápsulas fibrosas en parénquima pulmonar (oviposición en 65–90 días).' }
    ],
    refs: [17, 20, 18]
  }
];

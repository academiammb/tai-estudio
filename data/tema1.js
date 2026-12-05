/* Contenido de estudio ORIGINAL — Tema 1 TAI.
 * Estructura alineada al programa oficial y al guion de estudio.
 * Base jurídica: Constitución Española de 1978 (texto oficial).
 * No reproduce material de editoriales comerciales.
 */
window.TAI_TEMA1 = {
  meta: {
    titulo: 'Tema 1 — Constitución Española de 1978',
    enunciado: 'La Constitución Española de 1978. Derechos y deberes fundamentales. Su garantía y suspensión. La Corona: funciones constitucionales del Rey.',
    bloque: 'I · Organización del Estado y Administración electrónica',
    oposicion: 'TAI · Técnico Auxiliar de Informática (AGE)'
  },

  bloques: [
    {
      id: 'b1',
      num: '1',
      titulo: 'La Constitución Española de 1978',
      resumen: 'Concepto, proceso constituyente, características, estructura y preámbulo.',
      secciones: [
        {
          id: 'b1-concepto',
          titulo: '1.1 Concepto',
          html: `
            <p>La Constitución es la <strong>norma jurídica suprema</strong> del ordenamiento. Organiza los poderes del Estado, reconoce derechos y deberes, y fija las reglas básicas de la convivencia política.</p>
            <p>En España, esa norma es la <strong>Constitución de 1978</strong>: vincula a todos los poderes públicos y a los ciudadanos, y prevalece sobre cualquier otra norma.</p>
            <div class="chip-row"><span class="chip">Norma suprema</span><span class="chip">CE 1978</span></div>`
        },
        {
          id: 'b1-historia',
          titulo: '1.2 Proceso constituyente (fechas clave)',
          html: `
            <p>Memoriza el hilo cronológico: es de las zonas más preguntadas.</p>
            <ul class="fecha-list">
              <li><strong>18/11/1976</strong> — Las Cortes franquistas aprueban la Ley para la Reforma Política.</li>
              <li><strong>15/12/1976</strong> — Referéndum que ratifica esa ley.</li>
              <li><strong>15/06/1977</strong> — Primeras elecciones democráticas.</li>
              <li><strong>31/10/1978</strong> — Las Cortes aprueban el texto constitucional.</li>
              <li><strong>06/12/1978</strong> — Referéndum de ratificación popular.</li>
              <li><strong>27/12/1978</strong> — El Rey sanciona y promulga la Constitución.</li>
              <li><strong>29/12/1978</strong> — Publicación en el BOE y <em>entrada en vigor</em>.</li>
            </ul>
            <p><strong>Reformas:</strong> solo dos. <strong>1992</strong> (art. 13.2, sufragio pasivo de extranjeros UE en municipales · Maastricht) y <strong>2011</strong> (art. 135, estabilidad presupuestaria). Ambas por el procedimiento ordinario del art. 167.</p>`
        },
        {
          id: 'b1-caracteristicas',
          titulo: '1.3 Características',
          html: `
            <ul>
              <li><strong>Escrita y codificada</strong> — un solo texto formal.</li>
              <li><strong>Origen democrático</strong> — consenso parlamentario + referéndum.</li>
              <li><strong>Extensa</strong> — 169 artículos (más disposiciones).</li>
              <li><strong>Rígida</strong> — reforma agravada (arts. 167 y 168).</li>
              <li><strong>Normativa / de aplicación directa</strong> — no es mera declaración política.</li>
              <li><strong>Incompleta en desarrollo</strong> — remite a menudo a leyes orgánicas.</li>
            </ul>
            <div class="nota">Truco examen: no confundas “rígida” (difícil de reformar) con “flexible” (tipo británico).</div>`
        },
        {
          id: 'b1-estructura',
          titulo: '1.4 Estructura formal y material',
          html: `
            <p><strong>Formalmente</strong> la CE tiene: Preámbulo + <strong>169 artículos</strong> + 4 disposiciones adicionales + 9 transitorias + 1 derogatoria + 1 final.</p>
            <p>Los artículos se organizan en <strong>Título Preliminar</strong> + <strong>diez Títulos</strong>:</p>
            <ol class="titulos">
              <li><strong>Preliminar</strong> — principios generales</li>
              <li><strong>I</strong> — derechos y deberes fundamentales</li>
              <li><strong>II</strong> — la Corona</li>
              <li><strong>III</strong> — Cortes Generales</li>
              <li><strong>IV</strong> — Gobierno y Administración</li>
              <li><strong>V</strong> — relaciones Gobierno–Cortes</li>
              <li><strong>VI</strong> — Poder Judicial</li>
              <li><strong>VII</strong> — Economía y Hacienda</li>
              <li><strong>VIII</strong> — organización territorial</li>
              <li><strong>IX</strong> — Tribunal Constitucional</li>
              <li><strong>X</strong> — reforma constitucional</li>
            </ol>
            <p><strong>Materialmente:</strong></p>
            <ul>
              <li><strong>Parte dogmática</strong> — Título Preliminar + Título I (valores, principios, derechos).</li>
              <li><strong>Parte orgánica</strong> — Títulos II a X (órganos y funciones del Estado).</li>
            </ul>`
        },
        {
          id: 'b1-preambulo',
          titulo: '1.5 El Preámbulo',
          html: `
            <p>El Preámbulo tiene <strong>valor declarativo</strong> (orienta la interpretación), <strong>no es preceptivo</strong> como los artículos.</p>
            <p>Ideas fuerza: soberanía nacional, justicia, libertad, seguridad, bienestar, convivencia democrática, Estado de Derecho, progreso y cooperación pacífica entre pueblos.</p>`
        }
      ]
    },
    {
      id: 'b2',
      num: '2',
      titulo: 'Principios del Título Preliminar',
      resumen: 'Arts. 1 a 9: Estado, soberanía, unidad/autonomía, lengua, bandera, capital, partidos, sindicatos, FAS y art. 9.3.',
      secciones: [
        {
          id: 'b2-art1',
          titulo: '2.1 Estado, soberanía y forma política (art. 1)',
          html: `
            <ul>
              <li><strong>Art. 1.1</strong> — España se constituye en un <em>Estado social y democrático de Derecho</em>. Valores superiores: <strong>libertad, justicia, igualdad y pluralismo político</strong> (L-J-I-P).</li>
              <li><strong>Art. 1.2</strong> — La soberanía nacional reside en el <strong>pueblo español</strong>.</li>
              <li><strong>Art. 1.3</strong> — Forma política: <strong>Monarquía parlamentaria</strong>.</li>
            </ul>`
        },
        {
          id: 'b2-art2-5',
          titulo: '2.2–2.5 Unidad, lengua, bandera y capital (arts. 2–5)',
          html: `
            <ul>
              <li><strong>Art. 2</strong> — Indisoluble unidad de la Nación española; reconoce y garantiza el derecho a la autonomía de las nacionalidades y regiones; solidaridad entre ellas.</li>
              <li><strong>Art. 3</strong> — El castellano es la lengua oficial del Estado. Las demás lenguas españolas serán también oficiales en las respectivas CCAA según sus Estatutos.</li>
              <li><strong>Art. 4</strong> — Bandera de España; las banderas de las CCAA se reconocen y utilizan junto a la de España en edificios públicos y actos oficiales.</li>
              <li><strong>Art. 5</strong> — La capital del Estado es la villa de <strong>Madrid</strong>.</li>
            </ul>`
        },
        {
          id: 'b2-art6-8',
          titulo: '2.6–2.8 Partidos, sindicatos y FAS (arts. 6–8)',
          html: `
            <ul>
              <li><strong>Art. 6</strong> — Los partidos políticos expresan el pluralismo político; su creación y ejercicio son libres dentro del respeto a la Constitución y a la ley.</li>
              <li><strong>Art. 7</strong> — Sindicatos de trabajadores y asociaciones empresariales contribuyen a la defensa de intereses económicos y sociales.</li>
              <li><strong>Art. 8</strong> — Las Fuerzas Armadas tienen como misión garantizar la soberanía e independencia de España, defender su integridad territorial y el ordenamiento constitucional.</li>
            </ul>`
        },
        {
          id: 'b2-art9',
          titulo: '2.9 Principios del art. 9.3',
          html: `
            <p>El art. 9.3 garantiza los principios de:</p>
            <ol>
              <li>Legalidad</li>
              <li>Jerarquía normativa</li>
              <li>Publicidad de las normas</li>
              <li>Irretroactividad de las disposiciones sancionadoras no favorables o restrictivas de derechos individuales</li>
              <li>Seguridad jurídica</li>
              <li>Responsabilidad</li>
              <li>Interdicción de la arbitrariedad de los poderes públicos</li>
            </ol>
            <div class="nota">No mezcles estos principios con los <em>valores superiores</em> del art. 1.1 (L-J-I-P).</div>`
        }
      ]
    },
    {
      id: 'b3',
      num: '3',
      titulo: 'Derechos y deberes fundamentales',
      resumen: 'Título I: dignidad, españoles/extranjeros, igualdad, libertades, deberes y principios rectores.',
      secciones: [
        {
          id: 'b3-mapa',
          titulo: '3.0 Mapa del Título I',
          html: `
            <p>El Título I (arts. 10–55) se estructura así:</p>
            <ul>
              <li><strong>Art. 10</strong> — dignidad de la persona; interpretación conforme a tratados (art. 10.2).</li>
              <li><strong>Cap. I</strong> (11–13) — españoles y extranjeros.</li>
              <li><strong>Cap. II</strong> (14–38) — derechos y libertades:
                <ul>
                  <li>Art. 14 igualdad</li>
                  <li>Sección 1ª (15–29) derechos fundamentales y libertades públicas</li>
                  <li>Sección 2ª (30–38) derechos y deberes de los ciudadanos</li>
                </ul>
              </li>
              <li><strong>Cap. III</strong> (39–52) — principios rectores de la política social y económica.</li>
              <li><strong>Cap. IV</strong> (53–54) — garantías.</li>
              <li><strong>Cap. V</strong> (55) — suspensión.</li>
            </ul>`
        },
        {
          id: 'b3-cap1',
          titulo: '3.1–3.4 Nacionalidad, mayoría de edad, extranjeros e igualdad',
          html: `
            <ul>
              <li><strong>Art. 11</strong> — nacionalidad española; ningún español de origen podrá ser privado de ella.</li>
              <li><strong>Art. 12</strong> — mayoría de edad a los <strong>18 años</strong>.</li>
              <li><strong>Art. 13</strong> — extranjeros gozan de libertades públicas en los términos de tratados y ley; extradición y asilo.</li>
              <li><strong>Art. 14</strong> — igualdad ante la ley sin discriminación por nacimiento, raza, sexo, religión, opinión o cualquier otra condición.</li>
            </ul>`
        },
        {
          id: 'b3-seccion1',
          titulo: '3.5 Derechos fundamentales y libertades públicas (arts. 15–29)',
          html: `
            <p>Los más preguntados:</p>
            <ul>
              <li><strong>15</strong> — vida e integridad; abolición de la pena de muerte (salvo lo que dispongan leyes penales militares para tiempo de guerra).</li>
              <li><strong>16</strong> — libertad ideológica y religiosa; ninguna confesión tendrá carácter estatal.</li>
              <li><strong>17</strong> — libertad y seguridad; detención preventiva ≤ 72 h; derechos del detenido; habeas corpus.</li>
              <li><strong>18</strong> — honor, intimidad, propia imagen; inviolabilidad del domicilio; secreto de las comunicaciones.</li>
              <li><strong>19</strong> — libre elección de residencia y circulación.</li>
              <li><strong>20</strong> — libertad de expresión e información; sin censura previa.</li>
              <li><strong>21</strong> — reunión pacífica y sin armas.</li>
              <li><strong>22</strong> — asociación.</li>
              <li><strong>23</strong> — participación en asuntos públicos.</li>
              <li><strong>24</strong> — tutela judicial efectiva.</li>
              <li><strong>25</strong> — legalidad penal.</li>
              <li><strong>27</strong> — educación.</li>
              <li><strong>28</strong> — sindicación y huelga.</li>
              <li><strong>29</strong> — petición.</li>
            </ul>`
        },
        {
          id: 'b3-seccion2-cap3',
          titulo: '3.6–3.7 Deberes de los ciudadanos y principios rectores',
          html: `
            <p><strong>Sección 2ª (30–38)</strong> incluye, entre otros: defensa de España (30), tributos (31), matrimonio (32), propiedad (33), fundaciones (34), trabajo (35), colegios profesionales (36), negociación colectiva (37) y libertad de empresa (38).</p>
            <p><strong>Capítulo III (39–52)</strong> — principios rectores: familia, redistribución, pleno empleo, seguridad social, salud, cultura, medio ambiente, patrimonio, vivienda, juventud, discapacidad, tercera edad, consumidores, organizaciones profesionales…</p>
            <div class="nota">Los principios rectores (Cap. III) solo se alegarán ante la jurisdicción ordinaria según lo que dispongan las leyes que los desarrollen (art. 53.3).</div>`
        }
      ]
    },
    {
      id: 'b4',
      num: '4',
      titulo: 'Garantía y suspensión',
      resumen: 'Art. 53 (niveles de protección), otras garantías y art. 55 (suspensión).',
      secciones: [
        {
          id: 'b4-garantias',
          titulo: '4.1 Garantías del art. 53',
          html: `
            <ul>
              <li><strong>53.1</strong> — Los derechos del Cap. II vinculan a todos los poderes públicos. Solo por <em>ley</em> (reserva de ley) puede regularse su ejercicio, respetando su <em>contenido esencial</em>. Tutela: recurso de inconstitucionalidad.</li>
              <li><strong>53.2</strong> — Art. 14 + Sección 1ª (15–29) + objeción de conciencia del 30.2: tutela judicial ordinaria <em>preferente y sumaria</em> + <strong>recurso de amparo</strong> ante el TC.</li>
              <li><strong>53.3</strong> — Principios del Cap. III: reconocimiento, respeto y protección; alegación solo conforme a las leyes que los desarrollen.</li>
            </ul>
            <p><strong>Otras garantías:</strong> Defensor del Pueblo (art. 54), control del TC, tipificación penal de las vulneraciones más graves, etc.</p>`
        },
        {
          id: 'b4-suspension',
          titulo: '4.2 Suspensión (art. 55)',
          html: `
            <p><strong>55.1 — Suspensión general</strong> cuando se declare el estado de <em>excepción</em> o de <em>sitio</em>. Pueden suspenderse, entre otros, arts. 17, 18.2 y 18.3, 19, 20.1.a y d y 20.5, 21, 28.2 y 37.2.</p>
            <p><strong>Importante:</strong> el estado de <em>alarma</em> <strong>no</strong> habilita la suspensión de derechos del 55.1 (solo limitaciones).</p>
            <table class="tabla">
              <thead><tr><th>Estado</th><th>Quién declara</th><th>Notas</th></tr></thead>
              <tbody>
                <tr><td>Excepción</td><td>Gobierno (decreto) previa autorización del Congreso</td><td>Máx. 30 días, prorrogable otros 30</td></tr>
                <tr><td>Sitio</td><td>Congreso por mayoría absoluta, a propuesta del Gobierno</td><td>Duración fijada por el Congreso</td></tr>
              </tbody>
            </table>
            <p><strong>55.2 — Suspensión individual</strong> (bandas armadas / elementos terroristas): puede afectar a arts. 17.2 y 18.2–3, con intervención judicial y control parlamentario. El abuso genera responsabilidad penal.</p>`
        }
      ]
    },
    {
      id: 'b5',
      num: '5',
      titulo: 'La Corona',
      resumen: 'Título II (arts. 56–65): Rey, sucesión, regencia, funciones, refrendo y Casa del Rey.',
      secciones: [
        {
          id: 'b5-rey',
          titulo: '5.1–5.2 El Rey (art. 56)',
          html: `
            <p>El Rey es el <strong>Jefe del Estado</strong>, símbolo de su unidad y permanencia; arbitra y modera el funcionamiento regular de las instituciones; asume la más alta representación del Estado español en las relaciones internacionales.</p>
            <p>Su persona es <strong>inviolable</strong> y no está sujeta a responsabilidad. Sus actos requieren <strong>refrendo</strong> para ser válidos (salvo excepciones del art. 65).</p>
            <p>Título: Rey de España. El heredero tiene el título de <strong>Príncipe o Princesa de Asturias</strong>.</p>`
        },
        {
          id: 'b5-sucesion',
          titulo: '5.3 Sucesión y regencia (arts. 57 y 59)',
          html: `
            <p><strong>Art. 57</strong> — La Corona es hereditaria en los sucesores de S.M. Don Juan Carlos I de Borbón. Orden: primogenitura y representación; preferencia de la línea anterior; dentro del mismo grado, el varón a la mujer; en el mismo sexo, la persona de más edad.</p>
            <p><strong>Art. 59 — Regencia</strong> (siempre en nombre del Rey):</p>
            <ul>
              <li>Rey menor → padre o madre, y en su defecto el pariente mayor de edad más próximo.</li>
              <li>Inhabilitación del Rey → el Príncipe heredero si es mayor de edad; si no, según las reglas anteriores.</li>
            </ul>
            <p>Para ejercer la Regencia hay que ser español y mayor de edad.</p>`
        },
        {
          id: 'b5-funciones',
          titulo: '5.4 Funciones (arts. 62–63)',
          html: `
            <p><strong>Art. 62</strong> (enumera, entre otras): sancionar y promulgar las leyes; convocar y disolver las Cortes y convocar elecciones; convocar a referéndum; proponer candidato a Presidente del Gobierno y nombrarlo / poner fin a sus funciones; nombrar y separar a los miembros del Gobierno; expedir decretos del Consejo de Ministros; conferir empleos y honores; ser informado de los asuntos de Estado y presidir el Consejo de Ministros cuando proceda; mando Supremo de las FAS; derecho de gracia; Alto Patronazgo de las Reales Academias.</p>
            <p><strong>Art. 63</strong> — acredita embajadores; expresa el consentimiento del Estado para obligarse internacionalmente; declara la guerra y hace la paz, previa autorización de las Cortes.</p>`
        },
        {
          id: 'b5-refrendo',
          titulo: '5.5 Refrendo y Casa del Rey (arts. 64–65)',
          html: `
            <p><strong>Art. 64</strong> — Los actos del Rey serán refrendados por el Presidente del Gobierno y, en su caso, por los Ministros competentes. De los actos del Rey será responsable la persona que los refrende. En los supuestos del art. 99, refrenda el Presidente del Congreso.</p>
            <p><strong>Art. 65</strong> — El Rey recibe de los Presupuestos una cantidad global para el sostenimiento de su Familia y Casa, y distribuye libremente. Nombra y releva libremente a los miembros civiles y militares de su Casa. Estos actos <strong>no requieren refrendo</strong>.</p>`
        }
      ]
    }
  ],

  flashcards: [
    { frente: 'Valores superiores del art. 1.1 CE', dorso: 'Libertad, justicia, igualdad y pluralismo político (L-J-I-P).' },
    { frente: '¿Dónde reside la soberanía nacional?', dorso: 'En el pueblo español (art. 1.2 CE).' },
    { frente: 'Forma política del Estado español', dorso: 'Monarquía parlamentaria (art. 1.3 CE).' },
    { frente: 'Capital del Estado (art. 5)', dorso: 'La villa de Madrid.' },
    { frente: 'Principios del art. 9.3 (lista)', dorso: 'Legalidad, jerarquía normativa, publicidad, irretroactividad desfavorable, seguridad jurídica, responsabilidad e interdicción de la arbitrariedad.' },
    { frente: 'Fecha de entrada en vigor de la CE', dorso: '29 de diciembre de 1978 (publicación en el BOE).' },
    { frente: 'Fecha del referéndum constitucional', dorso: '6 de diciembre de 1978.' },
    { frente: '¿Cuántas veces se ha reformado la CE?', dorso: 'Dos: 1992 (art. 13.2) y 2011 (art. 135).' },
    { frente: '¿Cuántos artículos tiene la CE?', dorso: '169 artículos (+ 4 adic., 9 trans., 1 derog., 1 final).' },
    { frente: 'Parte dogmática vs orgánica', dorso: 'Dogmática: Título Preliminar + Título I. Orgánica: Títulos II a X.' },
    { frente: 'Mayoría de edad (art. 12)', dorso: '18 años.' },
    { frente: 'Máximo de detención preventiva (art. 17)', dorso: '72 horas.' },
    { frente: '¿Qué protege el art. 53.2 (amparo)?', dorso: 'Art. 14 + Sección 1ª (15–29) + objeción de conciencia del art. 30.2.' },
    { frente: '¿El estado de alarma suspende derechos del 55.1?', dorso: 'No. Solo excepción y sitio habilitan esa suspensión.' },
    { frente: 'Art. 56 — posición del Rey', dorso: 'Jefe del Estado; símbolo de unidad y permanencia; arbitra y modera; inviolable y no responsable.' },
    { frente: '¿Quién responde de los actos del Rey?', dorso: 'Quien los refrenda (art. 64), salvo excepciones del art. 65.' },
    { frente: 'Título del heredero de la Corona', dorso: 'Príncipe o Princesa de Asturias (art. 57.2).' },
    { frente: 'Lengua oficial del Estado (art. 3)', dorso: 'El castellano. Las demás lenguas españolas son oficiales en sus CCAA según Estatutos.' },
    { frente: 'Art. 24 CE', dorso: 'Tutela judicial efectiva.' },
    { frente: 'Art. 14 CE', dorso: 'Igualdad ante la ley / no discriminación.' }
  ],

  test: [
    {
      pregunta: 'Según el art. 1.1 CE, España se constituye en…',
      opciones: [
        'Un Estado social y democrático de Derecho',
        'Una Monarquía constitucional absoluta',
        'Un Estado confederal',
        'Un Estado liberal de Derecho clásico'
      ],
      correcta: 0,
      explicacion: 'Literalidad del art. 1.1 CE.'
    },
    {
      pregunta: 'Los valores superiores del ordenamiento jurídico son…',
      opciones: [
        'Legalidad, jerarquía, publicidad y seguridad jurídica',
        'Libertad, justicia, igualdad y pluralismo político',
        'Unidad, autonomía y solidaridad',
        'Libertad, igualdad, fraternidad y justicia'
      ],
      correcta: 1,
      explicacion: 'Art. 1.1 — mnemotecnia L-J-I-P. Los del primer distractor son del art. 9.3.'
    },
    {
      pregunta: 'La soberanía nacional reside en…',
      opciones: ['El Rey', 'Las Cortes Generales', 'El pueblo español', 'El Gobierno'],
      correcta: 2,
      explicacion: 'Art. 1.2 CE.'
    },
    {
      pregunta: 'La Constitución entró en vigor el…',
      opciones: ['6 de diciembre de 1978', '27 de diciembre de 1978', '29 de diciembre de 1978', '31 de octubre de 1978'],
      correcta: 2,
      explicacion: 'Publicación en el BOE y entrada en vigor: 29/12/1978.'
    },
    {
      pregunta: '¿Cuál NO es un principio del art. 9.3 CE?',
      opciones: [
        'Jerarquía normativa',
        'Pluralismo político',
        'Seguridad jurídica',
        'Interdicción de la arbitrariedad'
      ],
      correcta: 1,
      explicacion: 'El pluralismo político es valor superior (art. 1.1), no principio del 9.3.'
    },
    {
      pregunta: 'La mayoría de edad se alcanza a los…',
      opciones: ['16 años', '18 años', '21 años', 'La fija cada CCAA'],
      correcta: 1,
      explicacion: 'Art. 12 CE.'
    },
    {
      pregunta: 'El recurso de amparo protege, entre otros…',
      opciones: [
        'Todos los artículos del Título I sin excepción',
        'Solo los principios rectores del Cap. III',
        'El art. 14 y la Sección 1ª del Cap. II (15–29)',
        'Únicamente el art. 10'
      ],
      correcta: 2,
      explicacion: 'Art. 53.2 CE (+ objeción de conciencia del 30.2).'
    },
    {
      pregunta: 'Respecto al estado de alarma…',
      opciones: [
        'Permite suspender los derechos del art. 55.1',
        'No habilita la suspensión del art. 55.1',
        'Solo puede declararlo el Rey sin refrendo',
        'Equivale al estado de sitio'
      ],
      correcta: 1,
      explicacion: 'La suspensión del 55.1 se vincula a excepción y sitio, no a alarma.'
    },
    {
      pregunta: 'Según el art. 56 CE, el Rey…',
      opciones: [
        'Dirige la política interior y exterior',
        'Es Jefe del Estado, arbitra y modera, e inviolable',
        'Responde penalmente de sus actos oficiales',
        'Puede vetar leyes sin refrendo'
      ],
      correcta: 1,
      explicacion: 'Art. 56 CE: Jefe del Estado, símbolo, arbitra y modera; inviolable y no responsable.'
    },
    {
      pregunta: 'De los actos del Rey responde…',
      opciones: [
        'El propio Rey en todo caso',
        'Quien los refrenda (art. 64)',
        'Siempre el Tribunal Constitucional',
        'El Consejo de Estado'
      ],
      correcta: 1,
      explicacion: 'Art. 64 CE. Excepciones de no refrendo en art. 65 (Casa del Rey / presupuesto de la Casa).'
    },
    {
      pregunta: '¿Cuántas reformas ha tenido la CE desde 1978?',
      opciones: ['Ninguna', 'Una', 'Dos', 'Tres'],
      correcta: 2,
      explicacion: '1992 (13.2) y 2011 (135).'
    },
    {
      pregunta: 'La detención preventiva no podrá durar más de…',
      opciones: ['24 horas', '48 horas', '72 horas', '5 días'],
      correcta: 2,
      explicacion: 'Art. 17.2 CE.'
    },
    {
      pregunta: 'El castellano es…',
      opciones: [
        'Lengua oficial solo en Madrid',
        'La lengua oficial del Estado',
        'Cooficial en toda España con el inglés',
        'Una lengua sin rango constitucional'
      ],
      correcta: 1,
      explicacion: 'Art. 3.1 CE.'
    },
    {
      pregunta: 'Los principios rectores del Cap. III…',
      opciones: [
        'Se exigen directamente ante cualquier tribunal como derechos subjetivos plenos',
        'Solo pueden alegarse según lo que digan las leyes que los desarrollen',
        'Están siempre protegidos por amparo',
        'No forman parte de la Constitución'
      ],
      correcta: 1,
      explicacion: 'Art. 53.3 CE.'
    },
    {
      pregunta: 'El Príncipe o Princesa de Asturias es…',
      opciones: [
        'El Presidente del Gobierno',
        'El heredero de la Corona',
        'El Presidente del Congreso',
        'El Defensor del Pueblo'
      ],
      correcta: 1,
      explicacion: 'Art. 57.2 CE.'
    }
  ]
};

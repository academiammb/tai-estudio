/* Tema 1 TAI — material de estudio ORIGINAL (nivel examen).
 * Estructura del programa oficial TAI + guion de estudio.
 * Base: Constitución Española de 1978 (texto oficial).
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
      resumen: 'Concepto, proceso constituyente, características, estructura formal/material y preámbulo.',
      secciones: [
        {
          id: 'b1-concepto',
          titulo: '1.1 Concepto de Constitución',
          html: `
            <p>La Constitución es la <strong>norma jurídica suprema</strong> del ordenamiento. Define la forma política del Estado, organiza los poderes, reconoce derechos y deberes y establece los procedimientos de producción normativa.</p>
            <p>Caracteres esenciales a retener:</p>
            <ul>
              <li><strong>Supremacía</strong>: cualquier norma inferior que la contradiga es inválida.</li>
              <li><strong>Rigidez relativa</strong>: su reforma sigue cauces especiales (arts. 167 y 168).</li>
              <li><strong>Normatividad</strong>: no es un programa político; es Derecho directamente aplicable.</li>
              <li><strong>Fuente de fuentes</strong>: habilita al legislador y delimita al Ejecutivo y al Judicial.</li>
            </ul>
            <div class="nota">En test: si preguntan “¿qué es la CE?”, responde norma suprema + origen democrático + aplicación directa.</div>`
        },
        {
          id: 'b1-historia',
          titulo: '1.2 Proceso constituyente y fechas (imprescindible)',
          html: `
            <p>El constitucionalismo español moderno se asocia a Cádiz (1812), pero el Tema 1 TAI exige el <strong>proceso 1976–1978</strong>:</p>
            <ul class="fecha-list">
              <li><strong>18/11/1976</strong> — Las Cortes franquistas aprueban la <em>Ley para la Reforma Política</em>.</li>
              <li><strong>15/12/1976</strong> — Referéndum que la ratifica (vía legal a la democracia).</li>
              <li><strong>15/06/1977</strong> — Primeras elecciones democráticas; Cortes constituyentes.</li>
              <li><strong>31/10/1978</strong> — Aprobación del texto por Congreso y Senado.</li>
              <li><strong>06/12/1978</strong> — Referéndum de ratificación popular (Día de la Constitución).</li>
              <li><strong>27/12/1978</strong> — El Rey sanciona y promulga.</li>
              <li><strong>29/12/1978</strong> — Publicación en el BOE y <strong>entrada en vigor</strong>.</li>
            </ul>
            <h4>Reformas (solo 2)</h4>
            <ul>
              <li><strong>27/08/1992 — art. 13.2</strong>: sufragio pasivo de extranjeros de la UE en municipales (adaptación a Maastricht). Procedimiento ordinario (art. 167).</li>
              <li><strong>27/09/2011 — art. 135</strong>: estabilidad presupuestaria y prioridad del pago de la deuda. También art. 167.</li>
            </ul>
            <div class="nota">Trampa clásica: mezclar 6/12 (referéndum) con 29/12 (vigor). Memoriza las dos.</div>`
        },
        {
          id: 'b1-caracteristicas',
          titulo: '1.3 Características de la CE 1978',
          html: `
            <ul>
              <li><strong>Escrita</strong> (frente al modelo británico no codificado).</li>
              <li><strong>Codificada</strong>: un único texto formal.</li>
              <li><strong>Origen democrático / consensuada</strong>: pacto entre fuerzas políticas + referéndum.</li>
              <li><strong>Extensa / prolija</strong>: 169 arts. (de las más largas de nuestra historia).</li>
              <li><strong>Rígida</strong>: reforma agravada; no se reforma por ley ordinaria.</li>
              <li><strong>Normativa / de aplicación directa</strong>: derechos y mandatos vinculan desde su vigencia.</li>
              <li><strong>Compromiso ideológico</strong>: fórmulas abiertas que admiten políticas de distinto signo.</li>
              <li><strong>Incompleta en desarrollo</strong>: remite con frecuencia a leyes orgánicas y ordinarias.</li>
              <li><strong>Monárquica parlamentaria</strong> (art. 1.3) y <strong>Estado social y democrático de Derecho</strong> (art. 1.1).</li>
            </ul>
            <div class="chip-row"><span class="chip">Escrita</span><span class="chip">Rígida</span><span class="chip">169 arts.</span><span class="chip">Aplicación directa</span></div>`
        },
        {
          id: 'b1-estructura',
          titulo: '1.4 Estructura formal y material',
          html: `
            <h4>Estructura formal</h4>
            <p>Preámbulo + <strong>169 artículos</strong> + 4 disposiciones adicionales + 9 transitorias + 1 derogatoria + 1 final.</p>
            <p>Artículos = <strong>Título Preliminar</strong> + <strong>diez Títulos numerados</strong>:</p>
            <ol class="titulos">
              <li><strong>Preliminar</strong> — principios generales (arts. 1–9)</li>
              <li><strong>I</strong> — derechos y deberes fundamentales (10–55)</li>
              <li><strong>II</strong> — la Corona (56–65)</li>
              <li><strong>III</strong> — Cortes Generales</li>
              <li><strong>IV</strong> — Gobierno y Administración</li>
              <li><strong>V</strong> — relaciones Gobierno–Cortes</li>
              <li><strong>VI</strong> — Poder Judicial</li>
              <li><strong>VII</strong> — Economía y Hacienda</li>
              <li><strong>VIII</strong> — organización territorial</li>
              <li><strong>IX</strong> — Tribunal Constitucional</li>
              <li><strong>X</strong> — reforma constitucional</li>
            </ol>
            <h4>Estructura material</h4>
            <ul>
              <li><strong>Parte dogmática</strong>: Título Preliminar + Título I (valores, principios, derechos).</li>
              <li><strong>Parte orgánica</strong>: Títulos II a X (órganos del Estado y su funcionamiento).</li>
            </ul>
            <div class="nota">Pregunta frecuente: ¿el Título II (Corona) es dogmático u orgánico? → <strong>orgánico</strong>.</div>`
        },
        {
          id: 'b1-preambulo',
          titulo: '1.5 El Preámbulo',
          html: `
            <p>El Preámbulo es una <strong>exposición de motivos</strong> con <em>valor declarativo</em> (orienta la interpretación). <strong>No es preceptivo</strong> como los artículos: no crea por sí solo derechos exigibles.</p>
            <p>Ideas fuerza a recordar: soberanía nacional; justicia; libertad; seguridad; bienestar; convivencia democrática; Estado de Derecho; progreso cultural y económico; calidad de vida; sociedad democrática avanzada; cooperación pacífica entre pueblos.</p>`
        },
        {
          id: 'b1-reforma',
          titulo: '1.6 Cómo se reforma (mapa rápido arts. 167–168)',
          html: `
            <p>Aunque la reforma detallada cae a menudo en otros temas, aquí importa para entender la <strong>rigidez</strong>:</p>
            <ul>
              <li><strong>Art. 167 (ordinario)</strong>: 3/5 de cada Cámara (o mayoría absoluta del Congreso + 2/3 del Senado en segunda vuelta). Puede haber referéndum si lo piden 1/10 de diputados o senadores. Así se hicieron 1992 y 2011.</li>
              <li><strong>Art. 168 (agravado)</strong>: revisión total o que afecte al Título Preliminar, a la Sección 1ª del Cap. II del Título I (arts. 15–29) o al Título II (Corona). Exige 2/3, disolución, nuevas Cortes, nueva aprobación por 2/3 y referéndum obligatorio.</li>
            </ul>
            <div class="nota">Corona + derechos “duros” (15–29) + Título Preliminar = procedimiento agravado.</div>`
        }
      ]
    },
    {
      id: 'b2',
      num: '2',
      titulo: 'Principios del Título Preliminar (arts. 1–9)',
      resumen: 'Estado, soberanía, unidad/autonomía, lengua, bandera, capital, partidos, sindicatos, FAS y art. 9.',
      secciones: [
        {
          id: 'b2-art1',
          titulo: '2.1 Art. 1 — Estado, soberanía y forma política',
          html: `
            <ul>
              <li><strong>1.1</strong> — España = <em>Estado social y democrático de Derecho</em>. Valores superiores: <strong>libertad, justicia, igualdad y pluralismo político</strong> (L-J-I-P).</li>
              <li><strong>1.2</strong> — Soberanía nacional en el <strong>pueblo español</strong>; de él emanan los poderes del Estado.</li>
              <li><strong>1.3</strong> — Forma política: <strong>Monarquía parlamentaria</strong> (el Rey reina; el Gobierno responde ante el Parlamento).</li>
            </ul>
            <div class="nota">No confundas valores del 1.1 con principios del 9.3.</div>`
        },
        {
          id: 'b2-art2',
          titulo: '2.2 Art. 2 — Unidad, autonomía y solidaridad',
          html: `
            <p>La Constitución se fundamenta en la <strong>indisoluble unidad de la Nación española</strong>, patria común e indivisible de todos los españoles.</p>
            <p>Reconoce y garantiza el derecho a la <strong>autonomía</strong> de las nacionalidades y regiones que la integran, y la <strong>solidaridad</strong> entre todas ellas.</p>
            <div class="chip-row"><span class="chip">Unidad</span><span class="chip">Autonomía</span><span class="chip">Solidaridad</span></div>`
        },
        {
          id: 'b2-art3-5',
          titulo: '2.3–2.5 Lengua, bandera y capital (arts. 3–5)',
          html: `
            <ul>
              <li><strong>Art. 3.1</strong> — El <strong>castellano</strong> es la lengua española oficial del Estado. Todos tienen el deber de conocerla y el derecho a usarla.</li>
              <li><strong>Art. 3.2</strong> — Las demás lenguas españolas serán también oficiales en las respectivas CCAA de acuerdo con sus Estatutos.</li>
              <li><strong>Art. 3.3</strong> — La riqueza de las distintas modalidades lingüísticas es patrimonio cultural objeto de especial respeto y protección.</li>
              <li><strong>Art. 4</strong> — Bandera de España (rojo-gualda-rojo). Las banderas de las CCAA se reconocen y utilizan junto a la de España en edificios públicos y actos oficiales.</li>
              <li><strong>Art. 5</strong> — La capital del Estado es la villa de <strong>Madrid</strong>.</li>
            </ul>`
        },
        {
          id: 'b2-art6-8',
          titulo: '2.6–2.8 Partidos, sindicatos y FAS (arts. 6–8)',
          html: `
            <ul>
              <li><strong>Art. 6</strong> — Los partidos expresan el pluralismo político; concurren a la formación y manifestación de la voluntad popular; son instrumento fundamental para la participación política. Creación y ejercicio libres respetando la Constitución y la ley. Estructura interna y funcionamiento democráticos.</li>
              <li><strong>Art. 7</strong> — Sindicatos de trabajadores y asociaciones empresariales contribuyen a la defensa y promoción de intereses económicos y sociales. Creación y ejercicio libres; estructura y funcionamiento democráticos.</li>
              <li><strong>Art. 8</strong> — Las Fuerzas Armadas (Ejército de Tierra, Armada y Ejército del Aire) tienen como misión garantizar la soberanía e independencia de España, defender su integridad territorial y el ordenamiento constitucional. Una ley orgánica regulará las bases de la organización militar.</li>
            </ul>`
        },
        {
          id: 'b2-art9',
          titulo: '2.9 Art. 9 — Sujeción a la Constitución y principios del 9.3',
          html: `
            <p><strong>9.1</strong> — Ciudadanos y poderes públicos están sujetos a la Constitución y al resto del ordenamiento.</p>
            <p><strong>9.2</strong> — Corresponde a los poderes públicos promover las condiciones para que libertad e igualdad sean reales y efectivas; remover obstáculos; facilitar la participación.</p>
            <p><strong>9.3</strong> garantiza:</p>
            <ol>
              <li>Legalidad</li>
              <li>Jerarquía normativa</li>
              <li>Publicidad de las normas</li>
              <li>Irretroactividad de las disposiciones sancionadoras no favorables o restrictivas de derechos individuales</li>
              <li>Seguridad jurídica</li>
              <li>Responsabilidad</li>
              <li>Interdicción de la arbitrariedad de los poderes públicos</li>
            </ol>
            <div class="nota">Mnemotecnia 9.3: “La Jefa Publica Irrita Seguridad, Responsabilidad e Interdicción” (L-J-P-I-S-R-I).</div>`
        }
      ]
    },
    {
      id: 'b3',
      num: '3',
      titulo: 'Derechos y deberes fundamentales (Título I)',
      resumen: 'Mapa del Título I, Cap. I–III, artículos estrella de examen y niveles de protección.',
      secciones: [
        {
          id: 'b3-mapa',
          titulo: '3.0 Mapa del Título I (arts. 10–55)',
          html: `
            <ul>
              <li><strong>Art. 10</strong> — Dignidad de la persona; derechos inviolables; libre desarrollo de la personalidad. <strong>10.2</strong>: normas sobre derechos fundamentales se interpretan conforme a la DUDH y tratados ratificados por España.</li>
              <li><strong>Cap. I (11–13)</strong> — Españoles y extranjeros.</li>
              <li><strong>Cap. II (14–38)</strong> — Derechos y libertades:
                <ul>
                  <li><strong>Art. 14</strong> igualdad</li>
                  <li><strong>Sección 1ª (15–29)</strong> derechos fundamentales y libertades públicas (máxima protección)</li>
                  <li><strong>Sección 2ª (30–38)</strong> derechos y deberes de los ciudadanos</li>
                </ul>
              </li>
              <li><strong>Cap. III (39–52)</strong> — Principios rectores de la política social y económica.</li>
              <li><strong>Cap. IV (53–54)</strong> — Garantías (+ Defensor del Pueblo).</li>
              <li><strong>Cap. V (55)</strong> — Suspensión.</li>
            </ul>`
        },
        {
          id: 'b3-cap1',
          titulo: '3.1 Cap. I — Nacionalidad, edad, extranjeros, igualdad (11–14)',
          html: `
            <ul>
              <li><strong>Art. 11</strong> — La nacionalidad española se adquiere, conserva y pierde según la ley. Ningún español de origen será privado de su nacionalidad. Se pueden celebrar tratados de doble nacionalidad con países iberoamericanos o con especiales vínculos.</li>
              <li><strong>Art. 12</strong> — Mayores de edad a los <strong>18 años</strong>.</li>
              <li><strong>Art. 13</strong> — Extranjeros gozan de libertades públicas del Título I en los términos de tratados y ley. Extradición solo por delito común (no políticos). Derecho de asilo. (Recuerda la reforma del 13.2 en 1992.)</li>
              <li><strong>Art. 14</strong> — Españoles iguales ante la ley; sin discriminación por nacimiento, raza, sexo, religión, opinión o cualquier otra condición o circunstancia personal o social.</li>
            </ul>`
        },
        {
          id: 'b3-seccion1a',
          titulo: '3.2 Sección 1ª (I) — Vida, ideología, libertad, honor (15–18)',
          html: `
            <ul>
              <li><strong>15</strong> — Derecho a la vida y a la integridad física y moral. Nadie puede ser sometido a tortura ni a penas o tratos inhumanos o degradantes. Abolida la pena de muerte, salvo lo que puedan disponer las leyes penales militares para tiempos de guerra.</li>
              <li><strong>16</strong> — Libertad ideológica, religiosa y de culto. Nadie obligado a declarar sobre ideología, religión o creencias. Ninguna confesión tendrá carácter estatal. Los poderes públicos tendrán en cuenta las creencias y mantendrán relaciones de cooperación con la Iglesia Católica y demás confesiones.</li>
              <li><strong>17</strong> — Derecho a la libertad y a la seguridad.
                <ul>
                  <li>Detención preventiva: solo el tiempo estrictamente necesario; <strong>máximo 72 horas</strong> para poner a disposición judicial.</li>
                  <li>Derechos del detenido: información inmediata de derechos y de las razones; no declarar contra sí; asistencia letrada.</li>
                  <li><strong>Habeas corpus</strong> para producir ante el juez a toda persona detenida ilegalmente (ley orgánica).</li>
                </ul>
              </li>
              <li><strong>18.1</strong> — Honor, intimidad personal y familiar y propia imagen.</li>
              <li><strong>18.2</strong> — Domicilio inviolable: entrada/registro con consentimiento o resolución judicial, salvo flagrante delito.</li>
              <li><strong>18.3</strong> — Secreto de las comunicaciones (postales, telegráficas, telefónicas…), salvo resolución judicial.</li>
              <li><strong>18.4</strong> — Limitación del uso de la informática para garantizar honor, intimidad y pleno ejercicio de derechos.</li>
            </ul>`
        },
        {
          id: 'b3-seccion1b',
          titulo: '3.3 Sección 1ª (II) — Circulación, expresión, reunión… (19–29)',
          html: `
            <ul>
              <li><strong>19</strong> — Elegir libremente residencia y circular por el territorio; entrar y salir de España libremente (límites en ley por seguridad/salud/medios de subsistencia).</li>
              <li><strong>20</strong> — Libertad de expresión e información; producción literaria/artística/científica; libertad de cátedra; comunicar o recibir información veraz. Sin censura previa. Cláusula de conciencia y secreto profesional. Límites: derechos del Título I, preceptos de leyes y protección de la juventud/infancia. Secuestro de publicaciones solo por resolución judicial.</li>
              <li><strong>21</strong> — Reunión pacífica y sin armas; no necesita autorización. En lugares de tránsito público: comunicación previa; solo se podrá prohibir por razones fundadas de alteración del orden con peligro para personas o bienes.</li>
              <li><strong>22</strong> — Asociación; asociaciones ilícitas (delito/paramilitares); disolución o suspensión solo por resolución judicial motivada.</li>
              <li><strong>23</strong> — Participar en asuntos públicos (directamente o por representantes); acceder en condiciones de igualdad a funciones y cargos públicos.</li>
              <li><strong>24</strong> — Tutela judicial efectiva; juez ordinario predeterminado; defensa y asistencia; ser informado; proceso público; pruebas; no declarar contra sí; presunción de inocencia.</li>
              <li><strong>25</strong> — Legalidad penal; penas orientadas a reeducación y reinserción; derechos del condenado.</li>
              <li><strong>27</strong> — Educación; libertad de enseñanza; obligatoriedad y gratuidad de la básica; universidades autónomas en ley orgánica.</li>
              <li><strong>28</strong> — Libertad de sindicación; derecho de huelga (límites para servicios esenciales).</li>
              <li><strong>29</strong> — Derecho de petición individual y colectiva por escrito.</li>
            </ul>
            <div class="nota">Sección 1ª = zona “amparo + preferente y sumaria” (junto al art. 14 y, en su caso, 30.2).</div>`
        },
        {
          id: 'b3-seccion2',
          titulo: '3.4 Sección 2ª — Derechos y deberes de los ciudadanos (30–38)',
          html: `
            <ul>
              <li><strong>30</strong> — Derecho y deber de defender a España; servicio militar / prestación social (según ley); deberes de riesgo; <strong>objeción de conciencia</strong> (30.2) con amparo reforzado.</li>
              <li><strong>31</strong> — Sistema tributario justo inspirado en igualdad y progresividad; no confiscatorio. Gasto público equitativo. Obligaciones fiscales solo por ley.</li>
              <li><strong>32</strong> — Matrimonio en plena igualdad jurídica; disolución regulada por ley.</li>
              <li><strong>33</strong> — Propiedad privada y herencia; función social; expropiación por causa de utilidad pública/interés social con compensación.</li>
              <li><strong>34</strong> — Fundación de interés general.</li>
              <li><strong>35</strong> — Deber de trabajar y derecho al trabajo; libre elección de profesión; promoción; remuneración suficiente; no discriminación por sexo.</li>
              <li><strong>36</strong> — Colegios profesionales (estructura interna democrática).</li>
              <li><strong>37</strong> — Negociación colectiva; medidas de conflicto colectivo.</li>
              <li><strong>38</strong> — Libertad de empresa en el marco de la economía de mercado.</li>
            </ul>`
        },
        {
          id: 'b3-cap3',
          titulo: '3.5 Cap. III — Principios rectores (39–52)',
          html: `
            <p>No son derechos subjetivos “plenos” al estilo de la Sección 1ª. El art. <strong>53.3</strong> manda reconocerlos, respetarlos y protegerlos; solo se alegarán ante la jurisdicción ordinaria <em>de acuerdo con lo que dispongan las leyes que los desarrollen</em>.</p>
            <p>Bloques típicos de examen:</p>
            <ul>
              <li><strong>39</strong> protección de la familia e hijos</li>
              <li><strong>40</strong> progreso social/económico, pleno empleo, formación</li>
              <li><strong>41</strong> Seguridad Social para todos</li>
              <li><strong>43</strong> protección de la salud</li>
              <li><strong>44</strong> cultura e investigación</li>
              <li><strong>45</strong> medio ambiente (derecho a disfrutarlo y deber de conservarlo)</li>
              <li><strong>46</strong> patrimonio histórico, cultural y artístico</li>
              <li><strong>47</strong> vivienda digna y adecuada</li>
              <li><strong>48</strong> juventud</li>
              <li><strong>49</strong> personas con discapacidad</li>
              <li><strong>50</strong> tercera edad</li>
              <li><strong>51</strong> consumidores y usuarios</li>
              <li><strong>52</strong> organizaciones profesionales</li>
            </ul>`
        }
      ]
    },
    {
      id: 'b4',
      num: '4',
      titulo: 'Garantía y suspensión de los derechos',
      resumen: 'Art. 53 (tres niveles), Defensor del Pueblo, art. 55 y estados excepcionales.',
      secciones: [
        {
          id: 'b4-garantias',
          titulo: '4.1 Garantías del art. 53 (mapa de oro)',
          html: `
            <table class="tabla">
              <thead><tr><th>Apartado</th><th>Ámbito</th><th>Protección</th></tr></thead>
              <tbody>
                <tr><td><strong>53.1</strong></td><td>Todo el Cap. II (14–38)</td><td>Vincula a todos los poderes. Solo por <em>ley</em> (reserva). Respeto al <em>contenido esencial</em>. Recurso de inconstitucionalidad.</td></tr>
                <tr><td><strong>53.2</strong></td><td>Art. 14 + Sección 1ª (15–29) + objeción 30.2</td><td>Tutela judicial ordinaria <em>preferente y sumaria</em> + <strong>recurso de amparo</strong> ante el TC.</td></tr>
                <tr><td><strong>53.3</strong></td><td>Cap. III (39–52)</td><td>Reconocimiento, respeto y protección; alegación solo según leyes de desarrollo.</td></tr>
              </tbody>
            </table>
            <p><strong>Otras garantías:</strong> Defensor del Pueblo (art. 54) — alto comisionado de las Cortes para defender derechos del Título I, supervisar la Administración; designación por Cortes; independiente.</p>
            <div class="nota">Si solo puedes memorizar una cosa del tema: la tabla 53.1 / 53.2 / 53.3.</div>`
        },
        {
          id: 'b4-suspension',
          titulo: '4.2 Suspensión (art. 55) y estados',
          html: `
            <h4>55.1 — Suspensión general</h4>
            <p>Cuando se declare el estado de <strong>excepción</strong> o de <strong>sitio</strong> podrán suspenderse derechos de los arts. <strong>17; 18.2 y 18.3; 19; 20.1.a y d y 20.5; 21; 28.2 y 37.2</strong>.</p>
            <p><strong>El estado de alarma NO habilita esta suspensión</strong> (solo puede limitar derechos, no suspender el listado del 55.1).</p>
            <table class="tabla">
              <thead><tr><th>Estado</th><th>Declaración</th><th>Duración típica</th></tr></thead>
              <tbody>
                <tr><td>Alarma</td><td>Gobierno (decreto); prórroga con autorización del Congreso</td><td>15 días iniciales (LO 4/1981)</td></tr>
                <tr><td>Excepción</td><td>Gobierno previa autorización del Congreso</td><td>Máx. 30 días + prórroga 30</td></tr>
                <tr><td>Sitio</td><td>Congreso por mayoría absoluta, a propuesta del Gobierno</td><td>La que fije el Congreso</td></tr>
              </tbody>
            </table>
            <h4>55.2 — Suspensión individual</h4>
            <p>Para investigaciones relativas a la actuación de bandas armadas o elementos terroristas, una ley orgánica podrá determinar la forma y los casos en que, de forma individual y con la necesaria <strong>intervención judicial</strong> y el adecuado <strong>control parlamentario</strong>, puedan suspenderse los derechos de los arts. <strong>17.2</strong> y <strong>18.2 y 18.3</strong>. La utilización injustificada o abusiva genera responsabilidad penal.</p>`
        }
      ]
    },
    {
      id: 'b5',
      num: '5',
      titulo: 'La Corona (Título II, arts. 56–65)',
      resumen: 'Rey, sucesión, regencia, funciones, refrendo y Casa del Rey — epígrafe propio del Tema 1 TAI.',
      secciones: [
        {
          id: 'b5-rey',
          titulo: '5.1 El Rey (art. 56)',
          html: `
            <p>El Rey es el <strong>Jefe del Estado</strong>, símbolo de su unidad y permanencia; arbitra y modera el funcionamiento regular de las instituciones; asume la más alta representación del Estado español en las relaciones internacionales, especialmente con las naciones de su comunidad histórica; ejerce las funciones que le atribuyen expresamente la Constitución y las leyes.</p>
            <p>Su persona es <strong>inviolable</strong> y no está sujeta a responsabilidad. Sus actos serán <strong>refrendados</strong> en la forma del art. 64, sin el cual no tendrán validez (salvo art. 65).</p>
            <p>Título: <strong>Rey de España</strong>; podrá utilizar los demás que correspondan a la Corona.</p>`
        },
        {
          id: 'b5-sucesion',
          titulo: '5.2 Sucesión (art. 57)',
          html: `
            <p>La Corona de España es <strong>hereditaria</strong> en los sucesores de S. M. Don Juan Carlos I de Borbón, legítimo heredero de la dinastía histórica.</p>
            <p>Orden de sucesión: <strong>primogenitura y representación</strong>; preferencia de la línea anterior a las posteriores; en la misma línea, el grado más próximo; en el mismo grado, el <strong>varón a la mujer</strong>; en el mismo sexo, la persona de más edad.</p>
            <p>El heredero tendrá desde el nacimiento (o desde el hecho que le llame) la dignidad de <strong>Príncipe o Princesa de Asturias</strong> y los demás títulos vinculados tradicionalmente al sucesor.</p>
            <p>Si se extinguieran las líneas, las Cortes Generales proveerán a la sucesión en la forma que más convenga a los intereses de España.</p>
            <div class="nota">Preferencia del varón = dato muy preguntado; no lo “modernices” en el examen.</div>`
        },
        {
          id: 'b5-regencia',
          titulo: '5.3 Regencia y tutela (arts. 58–60)',
          html: `
            <ul>
              <li><strong>58</strong> — La Reina consorte o el consorte de la Reina no podrán asumir funciones constitucionales, salvo lo dispuesto para la Regencia.</li>
              <li><strong>59</strong> — Regencia <em>siempre en nombre del Rey</em>.
                <ul>
                  <li>Rey menor: padre o madre y, en su defecto, el pariente mayor de edad más próximo a suceder.</li>
                  <li>Inhabilitación del Rey reconocida por las Cortes: el Príncipe heredero si es mayor; si no, según las reglas anteriores hasta la mayoría.</li>
                  <li>Si no hay a quién corresponda: las Cortes nombran Regencia de una, tres o cinco personas.</li>
                </ul>
                Para ejercerla: ser español y mayor de edad.
              </li>
              <li><strong>60</strong> — Tutela del Rey menor: la persona nombrada en testamento por el Rey difunto (siempre que sea mayor y español); en su defecto, el padre o la madre; en su defecto, la que designen las Cortes. No se pueden acumular regencia y tutela salvo padre/madre/ascendientes directos.</li>
            </ul>`
        },
        {
          id: 'b5-funciones',
          titulo: '5.4 Funciones (arts. 61–63)',
          html: `
            <p><strong>61</strong> — Al ser proclamado ante las Cortes, jura desempeñar fielmente sus funciones, guardar la Constitución y las leyes y respetar los derechos de los ciudadanos y de las CCAA. El Príncipe heredero presta el mismo juramento al alcanzar la mayoría, y también el Regente.</p>
            <p><strong>62</strong> — Corresponde al Rey, entre otras:</p>
            <ol>
              <li>Sancionar y promulgar las leyes</li>
              <li>Convocar y disolver las Cortes y convocar elecciones</li>
              <li>Convocar a referéndum</li>
              <li>Proponer candidato a Presidente del Gobierno y, en su caso, nombrarlo, así como poner fin a sus funciones</li>
              <li>Nombrar y separar a los miembros del Gobierno</li>
              <li>Expedir los decretos acordados en Consejo de Ministros</li>
              <li>Conferir empleos civiles y militares y conceder honores</li>
              <li>Ser informado de los asuntos de Estado y presidir, a estos efectos, las sesiones del Consejo de Ministros cuando lo estime oportuno</li>
              <li>El mando Supremo de las Fuerzas Armadas</li>
              <li>Ejercer el derecho de gracia conforme a la ley (no indultos generales)</li>
              <li>El Alto Patronazgo de las Reales Academias</li>
            </ol>
            <p><strong>63</strong> — Acredita embajadores; expresa el consentimiento del Estado para obligarse internacionalmente por tratados; declara la guerra y hace la paz, previa autorización de las Cortes.</p>`
        },
        {
          id: 'b5-refrendo',
          titulo: '5.5 Refrendo y Casa del Rey (arts. 64–65)',
          html: `
            <p><strong>64.1</strong> — Los actos del Rey serán refrendados por el Presidente del Gobierno y, en su caso, por los Ministros competentes. <strong>64.2</strong> — De los actos del Rey será responsable la persona que los refrende.</p>
            <p>Excepción de refrendo por el Presidente del Congreso: propuestas y nombramiento del Presidente del Gobierno y la disolución prevista en el art. 99.</p>
            <p><strong>65.1</strong> — El Rey recibe de los Presupuestos del Estado una cantidad global para el sostenimiento de su Familia y Casa, y distribuye libremente.</p>
            <p><strong>65.2</strong> — Nombra y releva libremente a los miembros civiles y militares de su Casa.</p>
            <div class="nota">Los actos del art. 65 <strong>no requieren refrendo</strong>. Es la gran excepción de examen.</div>`
        }
      ]
    }
  ],

  flashcards: [
    { frente: 'Valores superiores art. 1.1', dorso: 'Libertad, justicia, igualdad y pluralismo político (L-J-I-P).' },
    { frente: 'Fórmula del art. 1.1 sobre el Estado', dorso: 'Estado social y democrático de Derecho.' },
    { frente: '¿Dónde reside la soberanía? (1.2)', dorso: 'En el pueblo español.' },
    { frente: 'Forma política (1.3)', dorso: 'Monarquía parlamentaria.' },
    { frente: 'Tríada del art. 2', dorso: 'Unidad de la Nación + autonomía + solidaridad.' },
    { frente: 'Lengua oficial del Estado (3.1)', dorso: 'El castellano. Deber de conocerla y derecho a usarla.' },
    { frente: 'Capital del Estado (art. 5)', dorso: 'La villa de Madrid.' },
    { frente: 'Principios del art. 9.3', dorso: 'Legalidad, jerarquía normativa, publicidad, irretroactividad desfavorable, seguridad jurídica, responsabilidad e interdicción de la arbitrariedad.' },
    { frente: 'Fecha entrada en vigor CE', dorso: '29 de diciembre de 1978.' },
    { frente: 'Fecha referéndum constitucional', dorso: '6 de diciembre de 1978.' },
    { frente: 'Aprobación en Cortes', dorso: '31 de octubre de 1978.' },
    { frente: 'Sanción y promulgación real', dorso: '27 de diciembre de 1978.' },
    { frente: '¿Cuántas reformas ha tenido la CE?', dorso: 'Dos: 1992 (art. 13.2) y 2011 (art. 135).' },
    { frente: 'Reforma de 1992', dorso: 'Art. 13.2 — sufragio pasivo UE en municipales (Maastricht), vía art. 167.' },
    { frente: 'Reforma de 2011', dorso: 'Art. 135 — estabilidad presupuestaria / prioridad deuda, vía art. 167.' },
    { frente: '¿Cuántos artículos tiene la CE?', dorso: '169 (+ 4 adic., 9 trans., 1 derog., 1 final).' },
    { frente: 'Parte dogmática', dorso: 'Título Preliminar + Título I.' },
    { frente: 'Parte orgánica', dorso: 'Títulos II a X.' },
    { frente: 'Valor del Preámbulo', dorso: 'Declarativo / orientador; no preceptivo como los artículos.' },
    { frente: 'Mayoría de edad (art. 12)', dorso: '18 años.' },
    { frente: 'Art. 14', dorso: 'Igualdad ante la ley / no discriminación.' },
    { frente: 'Art. 15 — pena de muerte', dorso: 'Abolida, salvo lo que dispongan leyes penales militares para tiempo de guerra.' },
    { frente: 'Máximo detención preventiva (17.2)', dorso: '72 horas.' },
    { frente: '¿Qué es el habeas corpus?', dorso: 'Procedimiento para poner inmediatamente a disposición judicial a quien esté detenido ilegalmente.' },
    { frente: 'Inviolabilidad del domicilio (18.2)', dorso: 'Consentimiento del titular o resolución judicial; excepción: flagrante delito.' },
    { frente: 'Art. 24', dorso: 'Tutela judicial efectiva y garantías procesales.' },
    { frente: '¿Qué protege el art. 53.2?', dorso: 'Art. 14 + Sección 1ª (15–29) + objeción de conciencia del 30.2: preferente y sumaria + amparo.' },
    { frente: 'Art. 53.1 en una frase', dorso: 'Cap. II: reserva de ley + contenido esencial + inconstitucionalidad.' },
    { frente: 'Art. 53.3', dorso: 'Principios rectores: solo alegables según las leyes que los desarrollen.' },
    { frente: '¿Alarma suspende derechos del 55.1?', dorso: 'No. Solo excepción y sitio.' },
    { frente: 'Derechos suspendibles (55.1) — idea', dorso: 'Entre otros: 17, 18.2-3, 19, 20.1 a/d y 20.5, 21, 28.2 y 37.2.' },
    { frente: 'Suspensión individual 55.2', dorso: 'Arts. 17.2 y 18.2-3; terrorismo/bandas armadas; control judicial y parlamentario.' },
    { frente: 'Art. 56 — Rey', dorso: 'Jefe del Estado; símbolo; arbitra y modera; inviolable y no responsable.' },
    { frente: '¿Quién responde de los actos del Rey?', dorso: 'Quien refrenda (art. 64), salvo art. 65.' },
    { frente: 'Excepciones al refrendo (65)', dorso: 'Distribución del presupuesto de la Casa y nombramiento/relevo de su personal.' },
    { frente: 'Título del heredero', dorso: 'Príncipe o Princesa de Asturias.' },
    { frente: 'Orden de sucesión (clave)', dorso: 'Primogenitura y representación; en mismo grado, varón antes que mujer.' },
    { frente: 'Regencia: requisitos', dorso: 'Siempre en nombre del Rey; español y mayor de edad.' },
    { frente: 'Art. 62 — 3 funciones típicas', dorso: 'Sancionar leyes; proponer/nombrar Presidente del Gobierno; mando Supremo FAS.' },
    { frente: 'Art. 63', dorso: 'Embajadores; consentimiento en tratados; guerra y paz con autorización de las Cortes.' },
    { frente: 'Art. 10.2', dorso: 'Interpretación de derechos conforme a DUDH y tratados ratificados.' },
    { frente: 'Art. 8 — misión FAS', dorso: 'Soberanía e independencia; integridad territorial; ordenamiento constitucional.' },
    { frente: 'Procedimiento agravado 168 — ¿cuándo?', dorso: 'Revisión total o afectación a Título Preliminar, arts. 15–29 o Título II (Corona).' },
    { frente: 'Defensor del Pueblo (54)', dorso: 'Alto comisionado de las Cortes; defiende derechos del Título I; supervisa la Administración.' },
    { frente: 'Sección 1ª del Cap. II', dorso: 'Arts. 15 a 29 — derechos fundamentales y libertades públicas.' },
    { frente: 'Cap. III del Título I', dorso: 'Arts. 39 a 52 — principios rectores de la política social y económica.' },
    { frente: 'Art. 16 — confesiones', dorso: 'Ninguna confesión tendrá carácter estatal.' },
    { frente: 'Art. 20 — censura', dorso: 'No puede haber censura previa.' },
    { frente: 'Art. 21 — reunión', dorso: 'Pacífica y sin armas; en tránsito público, comunicación previa.' },
    { frente: 'Art. 47', dorso: 'Derecho a una vivienda digna y adecuada.' }
  ],

  test: [
    { pregunta: 'Según el art. 1.1 CE, España se constituye en…', opciones: ['Un Estado social y democrático de Derecho', 'Una Monarquía absoluta constitucional', 'Un Estado confederal de autonomías', 'Un Estado liberal clásico sin dimensión social'], correcta: 0, explicacion: 'Literalidad del art. 1.1 CE.' },
    { pregunta: 'Los valores superiores del art. 1.1 son…', opciones: ['Legalidad, jerarquía, publicidad y seguridad jurídica', 'Libertad, justicia, igualdad y pluralismo político', 'Unidad, autonomía y solidaridad', 'Libertad, igualdad, fraternidad y seguridad'], correcta: 1, explicacion: 'L-J-I-P. El primer distractor es del art. 9.3.' },
    { pregunta: 'La soberanía nacional reside en…', opciones: ['El Rey', 'Las Cortes Generales', 'El pueblo español', 'El Tribunal Constitucional'], correcta: 2, explicacion: 'Art. 1.2 CE.' },
    { pregunta: 'La forma política del Estado español es…', opciones: ['República parlamentaria', 'Monarquía parlamentaria', 'Monarquía constitucional dualista', 'Estado federal'], correcta: 1, explicacion: 'Art. 1.3 CE.' },
    { pregunta: 'La Constitución entró en vigor el…', opciones: ['6 de diciembre de 1978', '27 de diciembre de 1978', '29 de diciembre de 1978', '31 de octubre de 1978'], correcta: 2, explicacion: 'Publicación BOE y entrada en vigor: 29/12/1978.' },
    { pregunta: 'El referéndum de ratificación de la CE se celebró el…', opciones: ['15 de diciembre de 1976', '15 de junio de 1977', '6 de diciembre de 1978', '29 de diciembre de 1978'], correcta: 2, explicacion: '06/12/1978.' },
    { pregunta: '¿Cuántas veces se ha reformado la CE?', opciones: ['Ninguna', 'Una', 'Dos', 'Tres'], correcta: 2, explicacion: '1992 (13.2) y 2011 (135).' },
    { pregunta: 'La reforma de 1992 afectó al…', opciones: ['Art. 135', 'Art. 13.2', 'Art. 1.1', 'Art. 56'], correcta: 1, explicacion: 'Sufragio pasivo de extranjeros UE en elecciones municipales.' },
    { pregunta: '¿Cuál NO es un principio del art. 9.3?', opciones: ['Jerarquía normativa', 'Pluralismo político', 'Seguridad jurídica', 'Interdicción de la arbitrariedad'], correcta: 1, explicacion: 'Pluralismo político = valor superior (1.1), no principio del 9.3.' },
    { pregunta: 'El art. 2 CE reconoce…', opciones: ['Solo la unidad, sin autonomía', 'Unidad, derecho a la autonomía y solidaridad', 'El derecho de autodeterminación', 'La soberanía de cada CCAA'], correcta: 1, explicacion: 'Indisoluble unidad + autonomía + solidaridad.' },
    { pregunta: 'Según el art. 3, el castellano…', opciones: ['Es cooficial solo en Madrid', 'Es la lengua oficial del Estado', 'Puede sustituirse por inglés en la AGE', 'No tiene deber de conocimiento'], correcta: 1, explicacion: 'Art. 3.1: lengua oficial del Estado; deber de conocerla y derecho a usarla.' },
    { pregunta: 'La capital del Estado es…', opciones: ['Toledo', 'La villa de Madrid', 'Barcelona', 'La que fije una ley orgánica'], correcta: 1, explicacion: 'Art. 5 CE.' },
    { pregunta: 'La mayoría de edad se alcanza a los…', opciones: ['16 años', '18 años', '21 años', 'La fija cada Estatuto'], correcta: 1, explicacion: 'Art. 12 CE.' },
    { pregunta: 'El art. 14 CE proclama…', opciones: ['La libertad de empresa', 'La igualdad ante la ley', 'El derecho de petición', 'La inviolabilidad del domicilio'], correcta: 1, explicacion: 'Igualdad y no discriminación.' },
    { pregunta: 'La detención preventiva no podrá durar más de…', opciones: ['24 h', '48 h', '72 h', '5 días'], correcta: 2, explicacion: 'Art. 17.2 CE.' },
    { pregunta: 'El domicilio es inviolable. Cabe entrar…', opciones: ['Siempre por orden gubernativa', 'Con consentimiento o resolución judicial, salvo flagrante delito', 'Solo con autorización del Defensor del Pueblo', 'Nunca, ni con flagrancia'], correcta: 1, explicacion: 'Art. 18.2 CE.' },
    { pregunta: 'La libertad de expresión del art. 20…', opciones: ['Admite censura previa administrativa', 'No puede restringirse mediante censura previa', 'Solo protege a periodistas colegiados', 'Excluye la libertad de cátedra'], correcta: 1, explicacion: 'Art. 20.2 CE: no puede haber censura previa.' },
    { pregunta: 'El recurso de amparo protege, entre otros…', opciones: ['Todos los arts. del Título I sin excepción', 'Solo el Cap. III', 'El art. 14 y la Sección 1ª (15–29)', 'Únicamente el art. 10'], correcta: 2, explicacion: 'Art. 53.2 (+ objeción 30.2).' },
    { pregunta: 'Los principios rectores del Cap. III…', opciones: ['Son siempre exigibles como derechos subjetivos plenos', 'Solo se alegarán según lo que digan las leyes que los desarrollen', 'Están siempre protegidos por amparo', 'No forman parte de la CE'], correcta: 1, explicacion: 'Art. 53.3 CE.' },
    { pregunta: 'Respecto al estado de alarma…', opciones: ['Permite suspender los derechos del art. 55.1', 'No habilita la suspensión del art. 55.1', 'Solo lo declara el Rey sin refrendo', 'Equivale al estado de sitio'], correcta: 1, explicacion: 'La suspensión del 55.1 se vincula a excepción y sitio.' },
    { pregunta: 'La suspensión individual del art. 55.2 puede afectar a…', opciones: ['Todos los derechos del Título I', 'Arts. 17.2 y 18.2–3', 'Solo al art. 21', 'Arts. 39 a 52'], correcta: 1, explicacion: 'Plazos de detención e inviolabilidad/secreto de comunicaciones, con control judicial y parlamentario.' },
    { pregunta: 'Según el art. 56, el Rey…', opciones: ['Dirige la política interior y exterior', 'Es Jefe del Estado, arbitra y modera, e inviolable', 'Responde penalmente de sus actos oficiales', 'Puede vetar leyes sin refrendo'], correcta: 1, explicacion: 'Art. 56 CE.' },
    { pregunta: 'De los actos del Rey responde…', opciones: ['El propio Rey siempre', 'Quien los refrenda (art. 64)', 'Siempre el TC', 'El Consejo de Estado'], correcta: 1, explicacion: 'Art. 64. Excepción: actos del art. 65.' },
    { pregunta: 'No requieren refrendo los actos del Rey relativos a…', opciones: ['Sancionar leyes', 'Declarar la guerra', 'La Casa del Rey y la distribución de su presupuesto global', 'Convocar elecciones'], correcta: 2, explicacion: 'Art. 65 CE.' },
    { pregunta: 'El heredero de la Corona ostenta el título de…', opciones: ['Príncipe de Gerona exclusivamente', 'Príncipe o Princesa de Asturias', 'Presidente del Senado', 'Alto Patrono de las Academias'], correcta: 1, explicacion: 'Art. 57.2 CE.' },
    { pregunta: 'En la sucesión, a igualdad de grado…', opciones: ['Prefiere la mujer al varón', 'Prefiere el varón a la mujer', 'Decide el Congreso', 'Se sortea'], correcta: 1, explicacion: 'Art. 57.1 CE.' },
    { pregunta: 'Para ejercer la Regencia es preciso…', opciones: ['Ser ministro', 'Ser español y mayor de edad', 'Ser militar', 'Tener autorización del TC'], correcta: 1, explicacion: 'Art. 59.4 CE.' },
    { pregunta: 'El mando Supremo de las FAS corresponde a…', opciones: ['El Ministro de Defensa en exclusiva', 'El Rey (art. 62)', 'El Presidente del Congreso', 'El JEMAD sin refrendo'], correcta: 1, explicacion: 'Art. 62 CE (acto refrendado).' },
    { pregunta: 'La parte dogmática de la CE comprende…', opciones: ['Títulos II a X', 'Título Preliminar + Título I', 'Solo el Preámbulo', 'Solo el Título IX'], correcta: 1, explicacion: 'Dogmática = principios y derechos; orgánica = órganos.' },
    { pregunta: 'El Preámbulo de la CE…', opciones: ['Tiene el mismo valor preceptivo que los artículos', 'Tiene valor declarativo / interpretativo', 'Deroga las leyes preconstitucionales por sí solo', 'Solo se aplica en estado de sitio'], correcta: 1, explicacion: 'Valor declarativo, no preceptivo.' },
    { pregunta: 'Ninguna confesión tendrá carácter estatal. Artículo…', opciones: ['14', '15', '16', '27'], correcta: 2, explicacion: 'Art. 16.3 CE.' },
    { pregunta: 'El art. 24 CE reconoce…', opciones: ['El derecho de petición', 'La tutela judicial efectiva', 'La libertad de empresa', 'El pleno empleo'], correcta: 1, explicacion: 'Tutela judicial efectiva y garantías procesales.' },
    { pregunta: 'Las FAS tienen como misión…', opciones: ['Hacer política exterior', 'Garantizar soberanía e independencia, integridad territorial y ordenamiento constitucional', 'Sustituir a la policía local', 'Convocar referéndums'], correcta: 1, explicacion: 'Art. 8 CE.' },
    { pregunta: 'El procedimiento agravado del art. 168 se exige, entre otros casos, si la reforma afecta a…', opciones: ['Solo al art. 135', 'Al Título II (la Corona)', 'A cualquier ley orgánica', 'Al art. 47'], correcta: 1, explicacion: 'También Título Preliminar y arts. 15–29.' },
    { pregunta: 'Cuántos artículos tiene la Constitución…', opciones: ['150', '169', '175', '200'], correcta: 1, explicacion: '169 artículos.' },
    { pregunta: 'El Defensor del Pueblo se regula en el art…', opciones: ['53', '54', '55', '56'], correcta: 1, explicacion: 'Art. 54 CE.' },
    { pregunta: 'La objeción de conciencia aparece en el art…', opciones: ['14', '16', '30.2', '53.3'], correcta: 2, explicacion: 'Art. 30.2; goza de la protección del 53.2.' },
    { pregunta: 'El secreto de las comunicaciones se recoge en…', opciones: ['Art. 17', 'Art. 18.3', 'Art. 20', 'Art. 24'], correcta: 1, explicacion: 'Art. 18.3 CE.' },
    { pregunta: 'El derecho a una vivienda digna está en…', opciones: ['Art. 33', 'Art. 35', 'Art. 47', 'Art. 53.2'], correcta: 2, explicacion: 'Art. 47 (principio rector).' },
    { pregunta: 'Declarar la guerra y hacer la paz corresponde al Rey…', opciones: ['Sin intervención de nadie', 'Previa autorización de las Cortes (art. 63)', 'Solo con aval del TC', 'Por decreto-ley'], correcta: 1, explicacion: 'Art. 63.3 CE.' }
  ]
};

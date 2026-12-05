/* Chuleta + esquemas + metadatos de bloque para stats */
window.TAI_EXTRAS = {
  chuleta: [
    {
      titulo: 'Art. 1 — Estado y valores',
      rows: [
        ['1.1', 'Estado social y democrático de Derecho · Valores: libertad, justicia, igualdad, pluralismo político (L-J-I-P)'],
        ['1.2', 'Soberanía nacional → pueblo español'],
        ['1.3', 'Forma política → Monarquía parlamentaria']
      ]
    },
    {
      titulo: 'Art. 2 / 3 / 5',
      rows: [
        ['2', 'Unidad de la Nación + autonomía + solidaridad'],
        ['3.1', 'Castellano = lengua oficial del Estado (deber de conocerla / derecho a usarla)'],
        ['5', 'Capital = villa de Madrid']
      ]
    },
    {
      titulo: 'Art. 9.3 — Principios',
      rows: [
        ['9.3', 'Legalidad · Jerarquía normativa · Publicidad · Irretroactividad desfavorable · Seguridad jurídica · Responsabilidad · Interdicción de la arbitrariedad']
      ]
    },
    {
      titulo: 'Fechas CE 1978',
      rows: [
        ['31/10/1978', 'Aprobación en Cortes'],
        ['06/12/1978', 'Referéndum'],
        ['27/12/1978', 'Sanción y promulgación'],
        ['29/12/1978', 'BOE y entrada en vigor'],
        ['1992', 'Reforma art. 13.2 (vía 167)'],
        ['2011', 'Reforma art. 135 (vía 167)']
      ]
    },
    {
      titulo: 'Art. 53 — Niveles de garantía',
      rows: [
        ['53.1', 'Todo Cap. II (14–38): reserva de ley + contenido esencial + inconstitucionalidad'],
        ['53.2', '14 + Sección 1ª (15–29) + 30.2: preferente y sumaria + amparo TC'],
        ['53.3', 'Cap. III (39–52): alegación solo según leyes de desarrollo']
      ]
    },
    {
      titulo: 'Art. 55 — Suspensión',
      rows: [
        ['55.1', 'Excepción/sitio → pueden suspenderse 17; 18.2-3; 19; 20.1 a/d y 20.5; 21; 28.2; 37.2'],
        ['Alarma', 'NO habilita la suspensión del 55.1'],
        ['55.2', 'Individual (terrorismo): 17.2 y 18.2-3 · control judicial y parlamentario']
      ]
    },
    {
      titulo: 'Corona (56–65)',
      rows: [
        ['56', 'Jefe del Estado · arbitra y modera · inviolable / no responsable'],
        ['57', 'Sucesión: primogenitura y representación · en mismo grado, varón a mujer · Príncipe/a de Asturias'],
        ['62', 'Sancionar leyes · proponer/nombrar Presidente · mando FAS · gracia · Academias…'],
        ['64', 'Refrendo → responde quien refrenda'],
        ['65', 'Casa del Rey / presupuesto global → SIN refrendo']
      ]
    },
    {
      titulo: 'Artículos “estrella” Título I',
      rows: [
        ['10.2', 'Interpretación conforme a DUDH y tratados'],
        ['12', 'Mayoría de edad = 18'],
        ['14', 'Igualdad'],
        ['15', 'Vida / integridad · pena de muerte abolida (salvo militares en guerra)'],
        ['16', 'Libertad ideológica/religiosa · ninguna confesión estatal'],
        ['17', 'Libertad/seguridad · ≤72 h · habeas corpus'],
        ['18', 'Honor/intimidad/imagen · domicilio · secreto comunicaciones'],
        ['20', 'Expresión · sin censura previa'],
        ['21', 'Reunión pacífica'],
        ['24', 'Tutela judicial efectiva'],
        ['28', 'Sindicación y huelga'],
        ['47', 'Vivienda digna (principio rector)']
      ]
    }
  ],

  esquemas: [
    {
      id: 'estructura',
      titulo: 'Estructura de la CE',
      html: `
        <div class="schema">
          <div class="schema-node root">Constitución 1978</div>
          <div class="schema-row">
            <div class="schema-node">Preámbulo<br><small>declarativo</small></div>
            <div class="schema-node">169 artículos</div>
            <div class="schema-node">Disposiciones<br><small>4+9+1+1</small></div>
          </div>
          <div class="schema-row">
            <div class="schema-box dog">
              <strong>Parte dogmática</strong>
              <span>Título Preliminar</span>
              <span>Título I (derechos)</span>
            </div>
            <div class="schema-box org">
              <strong>Parte orgánica</strong>
              <span>Títulos II → X</span>
              <span>Corona, Cortes, Gobierno…</span>
            </div>
          </div>
        </div>`
    },
    {
      id: 'titulo1',
      titulo: 'Mapa del Título I',
      html: `
        <div class="schema">
          <div class="schema-node root">Título I · arts. 10–55</div>
          <div class="schema-col">
            <div class="schema-box"><strong>Art. 10</strong><span>Dignidad · 10.2 tratados</span></div>
            <div class="schema-box"><strong>Cap. I · 11–13</strong><span>Españoles y extranjeros</span></div>
            <div class="schema-box hot"><strong>Cap. II · 14–38</strong>
              <span>14 igualdad</span>
              <span>Sec. 1ª 15–29 (máxima protección)</span>
              <span>Sec. 2ª 30–38</span>
            </div>
            <div class="schema-box"><strong>Cap. III · 39–52</strong><span>Principios rectores</span></div>
            <div class="schema-box hot"><strong>Cap. IV · 53–54</strong><span>Garantías + Defensor</span></div>
            <div class="schema-box hot"><strong>Cap. V · 55</strong><span>Suspensión</span></div>
          </div>
        </div>`
    },
    {
      id: 'art53',
      titulo: 'Pirámide art. 53',
      html: `
        <div class="schema pyramid">
          <div class="schema-box hot"><strong>53.2 — Máxima</strong><br>14 + 15–29 + 30.2<br><small>preferente/sumaria + amparo</small></div>
          <div class="schema-box"><strong>53.1 — Cap. II entero</strong><br>reserva de ley + contenido esencial<br><small>+ inconstitucionalidad</small></div>
          <div class="schema-box"><strong>53.3 — Cap. III</strong><br>principios rectores<br><small>según leyes de desarrollo</small></div>
        </div>`
    },
    {
      id: 'corona',
      titulo: 'Corona · flujo rápido',
      html: `
        <div class="schema">
          <div class="schema-node root">Título II · 56–65</div>
          <div class="schema-row">
            <div class="schema-box hot"><strong>56</strong><span>Jefe Estado · inviolable</span></div>
            <div class="schema-box"><strong>57</strong><span>Sucesión · Asturias</span></div>
            <div class="schema-box"><strong>59</strong><span>Regencia</span></div>
          </div>
          <div class="schema-row">
            <div class="schema-box hot"><strong>62–63</strong><span>Funciones / tratados / guerra</span></div>
            <div class="schema-box hot"><strong>64</strong><span>Refrendo → responsabilidad</span></div>
            <div class="schema-box"><strong>65</strong><span>Casa / presupuesto · sin refrendo</span></div>
          </div>
        </div>`
    }
  ],

  /* Tags de bloque para stats del test (por índice de pregunta en DATA.test) */
  testBloques: {
    // se recalcula en app si falta; aquí guía por keywords
    labels: {
      b1: 'Constitución / fechas',
      b2: 'Título Preliminar',
      b3: 'Derechos Título I',
      b4: 'Garantías / suspensión',
      b5: 'Corona'
    }
  }
};

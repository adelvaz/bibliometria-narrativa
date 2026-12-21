# Bibliometría narrativa para sexenios de investigación

Guía y generador para redactar los indicios de relevancia e impacto de las aportaciones presentadas a la evaluación de la actividad investigadora (sexenios), conforme a los criterios de la CNEAI y al baremo de ANECA.

**Acceso:** https://adelvaz.github.io/bibliometria-narrativa/

> **Aviso.** Este es un recurso formativo de elaboración personal, no una fuente oficial. No sustituye a la convocatoria, a la Resolución de criterios de la CNEAI ni al baremo de ANECA, que son los únicos textos vinculantes. Puede contener errores u omisiones y no garantiza ningún resultado en la evaluación. Úselo con precaución y contraste siempre la normativa vigente: el uso de esta información y de los textos generados es responsabilidad exclusiva de cada persona. Este recurso no tiene vinculación con ANECA ni con ninguna institución.

## Contenido

- **Concepto.** Definición de bibliometría narrativa, principios de la bibliometría evaluativa y reglas de redacción.
- **Las cinco narrativas.** Posición, contexto, agentes, audiencia y ciencia abierta.
- **Catálogo de indicadores.** Fichas con qué mide cada indicador, cómo leerlo, sus cautelas y su uso en la narrativa, organizadas según la taxonomía del Apéndice de la Resolución CNEAI; orientaciones según la antigüedad de la aportación y para elegir la fuente única.
- **Baremo y criterios CNEAI.** Dimensiones y pesos, circunstancias reductoras, requisitos generales, aportaciones ordinarias, extraordinarias y preferentes, síntesis por campos y subcampos, y selección de las preguntas frecuentes de ANECA.
- **Errores frecuentes y casos comentados**, con datos simulados.
- **Generador.** Compone el «Breve resumen» y los «Indicios de calidad e impacto» en el orden exigido por la convocatoria, con contador de caracteres y revisión automática de problemas habituales. Los borradores se guardan solo en el navegador de cada persona.

## Novedades de la versión 2.5

- **PlumX junto a Altmetric:** la tarjeta «Atención social» muestra el resumen de PlumX Metrics del DOI y un botón que lleva sus datos (uso, capturas, menciones y redes sociales) a «Menciones y usos no académicos». Las citas de PlumX no se usan, para no mezclar fuentes.
- **Enlaces en cualquier modo:** con un DOI en el formulario aparecen enlaces a las fichas de Altmetric y PlumX; el resumen copiado de PlumX se interpreta igual que la ficha de Altmetric, separando impacto social y uso académico.
- Al mostrar el resumen se envía el DOI a PlumX (Elsevier), como ya ocurre con la insignia de Altmetric.

## Novedades de la versión 2.4

- **Convocatoria 2026 completa:** referencias al BOE de los criterios (12/12/2026) y de la convocatoria (19/12/2026), plazo de solicitud y baremo de 2026, que confirma los pesos 10/60/10/10/10.
- **Preguntas frecuentes de ANECA:** selección de las respuestas que afectan a la redacción de los indicios y al depósito (orden de la defensa, puntos necesarios, sustitutorias, repositorios válidos, fechas de depósito obligatorio, PDF, Campo 0, conflicto editorial y vinculación).
- **Revisión automática:** avisa si el repositorio indicado es ResearchGate, Academia.edu o Dialnet, si el año es posterior a 2026 y si el depósito no es obligatorio por la fecha y la tipología.

## Novedades de las versiones 2.2 y 2.3

- **Modo «Con Dialnet CRIS» (2.3):** tercer modo del formulario. Sus datos se integran en las tarjetas existentes: las citas en «Otras fuentes de citas», los indicadores del medio en «Revista: indexación y métricas», y los enlaces de búsqueda se reducen a las fuentes que faltan.
- **Exportación de Dialnet CRIS:** se puede cargar la exportación de documentos en Excel (.xlsx) de los portales de producción científica Dialnet CRIS. Se lee en el navegador, sin enviarse a ningún servidor.
- **Orden de preferencia:** primero las fuentes abiertas (Crossref, OpenAlex, OpenAIRE, Dimensions, OpenCitations, Semantic Scholar), después la exportación de Dialnet CRIS (Web of Science, Scopus, Dialnet Métricas e indicadores del medio del año de publicación) y, para lo que falte, enlaces de búsqueda.
- **Indicadores del medio:** JIF, JCI, SJR, CiteScore, IDR, Sello FECYT, CIRC y CARHUS Plus, con categoría y posición, redactados en la narrativa; se proponen dos según el campo.
- **Avisos de mezcla de fuentes:** la revisión avisa cuando la citación normalizada procede de otra base que las citas y cuando se usan fuentes distintas en aportaciones diferentes.

## Novedades de la versión 2.0

Añade la importación de datos desde el DOI de la aportación:

- **Crossref:** título, medio, año, tipo documental, autores en orden de firma y financiación.
- **OpenAlex:** afiliaciones y países, lengua, ODS, abstract (como punto de partida, no para copiar), aviso de retractación, citas con exclusión de las autocitas de la persona solicitante, FWCI y percentil normalizado de OpenAlex, citas por año y estado de acceso abierto.
- **Depósito en repositorio:** copias registradas en OpenAlex y, a petición, en OpenAIRE, que también recoge depósitos embargados o solo de metadatos; extracción del Handle.

- **Fuentes alternativas de citas:** Dimensions (Metrics API, uso no comercial; citas, FCR y RCR) y OpenCitations. La fuente elegida en el desplegable del formulario determina las cifras que pasan a la narrativa.
- **Altmetric:** su API exige clave desde noviembre de 2025, así que se muestra su insignia oficial con el desglose de menciones (políticas, patentes, noticias, Wikipedia, lectores) para trasladarlo a mano.
- **Análisis cualitativo de las citas:** países, instituciones, disciplinas y revistas que citan (OpenAlex) y función de la cita, citas influyentes y fragmentos de contexto (Semantic Scholar).
- **Enlaces de búsqueda** por DOI o título en Scopus, Web of Science, Dimensions, The Lens, Dialnet y Google Académico.
- **Revista:** ISSN y enlaces directos a MIAR, SJR, JCR y Dialnet Métricas para consultar la indexación y las métricas del medio, que no pueden importarse.

El generador ofrece dos modos: formulario simple, sin consultar fuentes externas, y formulario con captura de datos. Los indicadores de citación importados proceden solo de OpenAlex; si la defensa se apoya en otra fuente, hay que consultarla directamente. El acceso de cada copia en repositorio puede corregirse a mano.

Al importar se envía a estos servicios (también a Dimensions, OpenCitations y Semantic Scholar; la insignia de Altmetric se carga desde su servidor) el DOI y el identificador público del autor en OpenAlex. El ORCID se compara en el navegador y el texto del formulario no sale de él. La importación requiere conexión y no funciona en la copia descargada.

También corrige la interpretación del dato de Gusenbauer (2024): mide la captura de referencias bibliográficas, no el recuento de citas recibidas.

## Uso local

La aplicación es un único archivo HTML sin dependencias de servidor. Basta con descargar `index.html` y abrirlo en un navegador. Sin conexión, la página funciona igual con las tipografías del sistema.

## Convocatorias cubiertas

| Convocatoria | Normativa de referencia |
| --- | --- |
| 2026 (versiones 2.1 a 2.5) | Resolución de la CNEAI de 4 de diciembre de 2026, BOE-A-2026-26168 (criterios, BOE de 12 de diciembre); Resolución de la Secretaría General de Universidades de 10 de diciembre de 2026, BOE-A-2026-26651 (convocatoria, BOE de 19 de diciembre; plazo del 8 al 29 de enero de 2027); [baremo](https://www.aneca.es/documents/d/guest/baremo_convocatoria_2026_web) y [preguntas frecuentes](https://www.aneca.es/preguntas-frecuentes-sexenios-2026) de ANECA. Novedades: discapacidad igual o superior al 33 % entre los supuestos de conciliación y hasta cinco extraordinarias en el subcampo 6.2; el baremo conserva los pesos de 2025. |
| 2025 (versiones 1.0 y 2.0) | Resolución de la CNEAI de 10 de diciembre de 2025 (criterios); Resolución de 11 de diciembre de 2025, BOE-A-2025-26119 (convocatoria); baremo de ANECA de diciembre de 2025 |

El recurso se actualizará con cada nueva convocatoria. Consulte el historial de versiones del repositorio para conocer los cambios.

## Fuentes principales

- Torres-Salinas, D.; Orduña-Malea, E.; Delgado-Vázquez, Á.; Arroyo-Machado, W. (2024). *Fundamentos de Bibliometría Narrativa*. https://doi.org/10.5281/zenodo.10512837
- Torres-Salinas, D. (2023). Entre métricas y narraciones: definición y aplicaciones de la «Bibliometría Narrativa». https://doi.org/10.5281/zenodo.8399905
- Hicks, D. et al. (2015). The Leiden Manifesto for research metrics. *Nature*, 520, 429–431. https://doi.org/10.1038/520429a
- Normativa de la convocatoria, guías de uso de indicadores y manuales de bibliometría citados en la propia página.

## Autoría y licencia

© 2026– Ángel M. Delgado-Vázquez ([ORCID 0000-0003-2461-8553](https://orcid.org/0000-0003-2461-8553)).

Distribuido bajo licencia [Creative Commons Atribución 4.0 Internacional (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/deed.es). Puede compartir y adaptar el material, también con fines comerciales, siempre que reconozca la autoría, enlace a la licencia e indique si ha realizado cambios.

**Cómo citar:** Delgado-Vázquez, Á. M. (2026–). *Bibliometría narrativa para sexenios de investigación* [recurso web]. https://github.com/adelvaz/bibliometria-narrativa

## Documentación

- [Guía de uso del formulario](https://adelvaz.github.io/bibliometria-narrativa/guia.html), con un flujograma del recorrido.
- [Artículo de presentación](https://adelvaz.github.io/bibliometria-narrativa/articulo.html): *Bibliometría narrativa para sexenios: guía práctica de una herramienta abierta* (3 de diciembre de 2026).

## Valoración y contacto

Si la herramienta le resulta útil, puede valorarla en un [cuestionario anónimo de unos 4 minutos](https://forms.cloud.microsoft/e/aBiss0emcH). Las respuestas orientan las próximas versiones. Contacto: adelvaz@upo.es.

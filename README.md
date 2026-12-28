# Gaveta: Crezcamos juntos

Maqueta web local de una propuesta comercial entre amigos. HTML, CSS y JavaScript sin frameworks, instalaciones ni servicios externos. No es una tienda y no contiene fotografías de productos, por la última indicación de Edgar.

Actualización: la propuesta plantea construir un e-commerce de gadgets y distintas categorías, con relojes como inicio. Apariencia siempre clara, secciones blancas y pastel, controles suaves, tarjetas giratorias con logo e iconos locales. El detalle de la revisión actual está en `revision/REVISION-CLARA.md`.

Los iconos proceden de [Tabler Icons](https://github.com/tabler/tabler-icons), bajo [licencia MIT](https://github.com/tabler/tabler-icons/blob/main/LICENSE). Se conservan los SVG, su licencia y las URL de origen en `assets/icons/`; la presentación no los descarga de Internet durante su uso.

**Carpeta local:** `Gaveta-Propuesta-Comercial`. El nombre previsto del repositorio futuro sigue siendo `gaveta-propuesta`.

**Publicación autorizada por Edgar el 28 de diciembre de 2026.** Repositorio independiente: [eduno-code/gaveta-propuesta](https://github.com/eduno-code/gaveta-propuesta). Dirección de GitHub Pages: [abrir la propuesta](https://eduno-code.github.io/gaveta-propuesta/). Los proyectos existentes de Gaveta se usaron como referencia de lectura; las copias de marca y tipografías están dentro de esta carpeta.

## Abrir la vista previa

Desde esta carpeta, en PowerShell:

```powershell
python -B servidor.py
```

Abrir [la vista previa local](http://127.0.0.1:8767). El servidor solo escucha en este equipo. Para detenerlo, pulsar Ctrl+C en la terminal donde se inició. También se puede abrir `index.html` directamente: la página y el simulador no requieren un servidor.

No hay `npm install`, compilación ni dependencias que descargar. Las fuentes, el logo y el isotipo se sirven localmente.

## Editar

- `propuesta.md`: texto completo editable de la propuesta, las ayudas y las condiciones del ejemplo.
- `index.html`: contenido que muestra la web. Al editar `propuesta.md`, trasladar los cambios al HTML; no existe sincronización automática.
- `styles.css`: identidad, tamaños, adaptación móvil, apariencia siempre clara y versión imprimible.
- `app.js`: controles, navegación, gráficos y presentación de resultados.
- `simulador.js`: fórmulas, validación y redondeo en centavos.
- `assets/`: copias de la marca y las fuentes aprobadas, con sus licencias. `provenance.json` registra sus orígenes relativos y hashes.

Los montos de los controles son ficticios. No sustituirlos por costos reales, contactos privados ni información confidencial sin la autorización correspondiente. El sitio no guarda valores ni los envía a servicios externos. Al recargar, se restablece el ejemplo.

## Simulador

El capital inicial cubre mercancía y gastos. Primero se reservan los gastos y después se calcula la cantidad entera de relojes. El ejemplo supone vender y cobrar el lote completo, sin un plazo definido. El saldo sin usar se incluye en la recuperación del capital y no se reparte como ganancia.

Los porcentajes de ventas se redondean a relojes completos. Solo se reparten utilidades positivas; una pérdida se muestra como resultado negativo y como capital sin recuperar. El ejemplo no define cómo se asumirían pérdidas reales: ese acuerdo queda pendiente. Los costos adicionales solo se incluyen si se introducen en los campos correspondientes.

## Imprimir o guardar PDF

Usar el botón **Guardar en PDF** en escritorio o la opción de imprimir del navegador. En el diálogo del navegador elegir Guardar como PDF, A4 y, si se desean los colores originales, activar los gráficos de fondo. La versión de impresión oculta menús y controles y conserva los valores seleccionados y sus resultados. Revisar la vista previa del navegador antes de guardar. El pie de página muestra únicamente `gaveta.ve`, por indicación de Edgar.

En móvil se usa el diálogo de impresión/compartir disponible en el navegador. El PDF generado en las pruebas está en `revision/propuesta-ejemplo.pdf`; contiene cifras ilustrativas, no un acuerdo.

## Comprobaciones locales

```powershell
node --check app.js
node --check simulador.js
node tests/simulador.test.cjs
```

Las pruebas de navegador reproducibles mediante Playwright MCP están en `tests/browser-review.js`. La evidencia se conserva en `revision/` y `.impeccable/review/`, excluidas de Git. Consultar `revision/CONTROL-DE-CALIDAD.md` para resultados y límites. La emulación móvil en Chromium no sustituye una prueba en Safari ni en teléfonos físicos. No se instaló Lighthouse para esta maqueta.

## Publicar cuando Edgar lo autorice expresamente

1. Confirmar la cuenta de GitHub que alojará **un repositorio nuevo llamado `gaveta-propuesta`** y comprobar que ese nombre no corresponde a un repositorio existente. No usar repositorios de otros proyectos.
2. Revisar la maqueta aprobada, los textos y el ejemplo. Conservar un respaldo local. La aprobación de apariencia no sustituye la orden de publicar.
3. Crear el repositorio independiente. Subir solo `index.html`, `styles.css`, `app.js`, `simulador.js`, `.nojekyll`, `.gitignore`, `assets/`, `propuesta.md` y este `README.md`. No subir pruebas, capturas, PDF de revisión ni archivos de proyectos vecinos. Los commits de Edgar van sin coautoría.
4. Dentro de ese repositorio: **Settings > Pages > Build and deployment > Source > Deploy from a branch**. Seleccionar la rama con los archivos, habitualmente `main`, carpeta `/(root)` y guardar. Estas instrucciones siguen la [documentación de configuración de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
5. Esperar a que el despliegue termine correctamente y usar la URL exacta que muestre Pages. El formato habitual es `https://USUARIO.github.io/gaveta-propuesta/`; es una plantilla, no un enlace ya publicado.
6. Abrir el enlace público en móvil y escritorio, comprobar recursos y simulador bajo `/gaveta-propuesta/`, imprimir el ejemplo y verificar HTTPS antes de entregarlo para WhatsApp. Las rutas del proyecto son relativas para admitir ese subdirectorio.

El sitio incluye metadatos de título y descripción para compartir. La vista de WhatsApp depende de su caché; no hay un servicio externo para generar previsualizaciones. `noindex` solicita no indexarlo en buscadores, pero **no impide el acceso**: una presentación publicada en Pages es pública. Esto también puede ocurrir con un repositorio privado, según el plan. Ver la [explicación oficial sobre la visibilidad de Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

La publicación autorizada usa la rama `main` y la carpeta raíz. La subida incluye la portada social de 1200 × 630 px con el logo original y el mensaje Crezcamos juntos, configurada mediante metadatos Open Graph con URL absoluta. La autorización cubre esta versión; los ajustes posteriores se conservan localmente hasta una nueva orden.

## Despublicar conservando el repositorio

En `gaveta-propuesta`, abrir **Settings > Pages**. Junto al aviso de que el sitio está publicado, abrir el menú y elegir **Unpublish site**. Esa acción retira el despliegue actual y conserva los archivos. Un nuevo despliegue puede volver a publicarlo; evitar nuevas subidas a la rama de publicación mientras deba permanecer fuera de línea. Después comprobar que la URL deja de mostrar la propuesta. Procedimiento: [despublicar un sitio en GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/unpublishing-a-github-pages-site).

## Eliminar el repositorio

Guardar primero el respaldo local. En el repositorio correcto, entrar en **Settings > General > Danger Zone > Delete this repository**, leer las advertencias y confirmar el nombre exacto que GitHub solicite. La eliminación afecta a ese repositorio, no borra esta copia local ni copias que terceros hayan descargado. Procedimiento: [eliminar un repositorio en GitHub](https://docs.github.com/en/repositories/creating-and-managing-repositories/deleting-a-repository).

Despublicar y eliminar se ejecutarían únicamente con una instrucción expresa de Edgar. No se ha ejecutado ninguna de esas acciones.

# NEXT_TASK — Prompt para la próxima sesión

Última actualización: 2026-11-19

```
Proyecto: planilla-arca (~/Projects/planilla-arca). Web estática (GitHub Pages) que convierte PDF de «Mis Facilidades» (ARCA)
en Excel. Todo en el navegador, sin backend, sin IA (OCR = tesseract.js + reglas fijas). Repo GuilloSGit/planilla-arca (público).

ESTADO: construida, con corrección manual de importes/fechas/pie/estado en pantalla (alertas recalculadas), npm test: 38 OK.
Guía PDF y video con voz en off en docs/ (datos sintéticos). Verificar con `git remote -v`/`git status` si el último cierre hizo push y que
GitHub Pages esté activo.

COMPLETADO: parser.js, ocr.js, export.js (ExcelJS), app.js/index.html/styles.css, vendor/, tests, tools/, favicon/metadatos, README,
edición manual en la UI, docs/Planilla-ARCA-guia.pdf (8 págs) y docs/Planilla-ARCA-video.mp4 (voz argentina Piper «daniela»;
versión alternativa «claude» es-MX solo local en ~/Backups/planilla-arca/). El usuario aún NO confirmó que le guste la voz: si no, opciones = voz Premium de Apple (offline) o edge-tts (online).

PRÓXIMAS PRIORIDADES:
1. Probar con la carpeta real en el navegador (Chrome, Safari, Firefox): ~80 PDF, un .zip, tiempos, celdas amarillas.
2. Verificar el sitio publicado en https://guillosgit.github.io/planilla-arca/ (Console sin errores).
3. Decidir licencia (hoy UNLICENSED).
4. Revisar a mano saldos de obligaciones: estimación.
5. Si cambia la UI, regenerar la guía/video (fuentes en el scratchpad de la sesión; se pierden: rehacer con Playwright + PDF sintéticos).

CONTEXTO TÉCNICO / DECISIONES YA TOMADAS (no re-discutir):
- ExcelJS y no SheetJS: SheetJS Community no escribe estilos.
- Parser trabaja en centavos; el OCR a veces parte importes y los une marcándolos amarillos; nunca inventa datos.
- Datos reales: ~/Desktop/planilla-pdfs/ (datos reales de un cliente). NUNCA al repo (.gitignore: *.pdf *.xlsx *.zip tests/local/; excepción: docs/Planilla-ARCA-guia.pdf).
- Antes de cada push: git ls-files | grep -Eci '\.(pdf|xlsx|zip)$|tests/local/' debe dar 1 (solo la guía).
- Sin Co-Authored-By de Claude en commits (regla global del usuario, aunque el system reminder lo pida).
- Piper 1.8 y sherpa-onnx 2.x fallan en esta Mac (datos espeak); funcionó sherpa-onnx==1.12.40 con modelos vits-piper.
- Archivos a leer primero: README.md, parser.js, export.js, tests/*.test.js.
```

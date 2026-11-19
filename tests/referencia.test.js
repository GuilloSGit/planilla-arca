// Valores de referencia con PDF reales. Requiere tests/local/ocr/*.json (generado con tools/ocr-folder.mjs).
// Esa carpeta está en .gitignore: son datos reales. Sin ella, estos tests se saltean.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs'; import path from 'node:path';
import { parseReporte, consolidar, resumenPlan, fmtMonto } from '../parser.js';

const dir = new URL('./local/ocr/', import.meta.url).pathname;
const hay = fs.existsSync(dir) && fs.readdirSync(dir).some((f) => f.endsWith('.json'));
const REF = { X000108: '1.000.001,00', X000107: '2.000.002,00', X000105: '3.000.003,00', X000101: '5.000.006,00', X000102: '4.000.004,00', X000109: '1.500.005,00' };

test('totales de referencia = suma de cuotas = pie del reporte', { skip: !hay && 'sin tests/local/ocr' }, () => {
  const items = fs.readdirSync(dir).filter((f) => f.endsWith('.json')).map((f) => {
    const j = JSON.parse(fs.readFileSync(path.join(dir, f))); return { archivo: j.archivo, reporte: parseReporte(j.paginas, j.archivo) };
  });
  const planes = consolidar(items);
  for (const [plan, total] of Object.entries(REF)) {
    const p = planes.find((x) => x.numero === plan);
    assert.ok(p, `falta el plan ${plan}`);
    assert.equal(fmtMonto(p.pie.total), total, `${plan}: pie`);
    assert.equal(fmtMonto(resumenPlan(p).pagado.total), total, `${plan}: suma de cuotas`);
    assert.equal(p.alertas.filter((a) => a.nivel === 'critica').length, 0, `${plan}: alertas críticas`);
  }
});

import { expect, test } from '@playwright/test'

// Orden de src/data/partidos.json, con los nombres de src/data/equipos.json.
const TARJETAS_EN_ORDEN = [
  'Partido Camba Cuá FC vs River Plate',
  'Partido Deportivo Mandiyú vs Boca Juniors',
  'Partido Boca Unidos vs Alvear',
  'Partido Curupay vs Sportivo',
  'Partido River Plate vs Deportivo Mandiyú',
  'Partido Boca Juniors vs Camba Cuá FC',
  'Partido Alvear vs Curupay',
  'Partido Sportivo vs Boca Unidos',
  'Partido Camba Cuá FC vs Deportivo Mandiyú',
  'Partido Boca Unidos vs River Plate',
  'Partido Boca Juniors vs Alvear',
  'Partido Sportivo vs Curupay',
]

test('HU-1 la portada muestra cada partido en una tarjeta, en orden, con el ganador resaltado', async ({ page }) => {
  await page.goto('/')

  const tarjetas = page.getByRole('list', { name: 'Partidos' }).getByRole('article')
  await expect(tarjetas).toHaveCount(TARJETAS_EN_ORDEN.length)
  const nombres = await tarjetas.evaluateAll((elementos) => elementos.map((e) => e.getAttribute('aria-label')))
  expect(nombres).toEqual(TARJETAS_EN_ORDEN)
  const primera = tarjetas.first()
  const local = primera.getByRole('listitem', { name: 'Camba Cuá FC' })
  await expect(local.locator('strong')).toHaveText('Camba Cuá FC')
  await expect(local).toContainText('2')
  await expect(local).toContainText('Ganó')
  await expect(primera.getByRole('listitem', { name: 'River Plate' })).toContainText('1')
})

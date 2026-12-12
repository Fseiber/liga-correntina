import request from 'supertest'
import { afterEach, describe, expect, it } from 'vitest'
import { app, fixture } from '../src/app.js'

const PARTIDO_NUEVO = {
  fecha: 4,
  local: 'camba-cua',
  visitante: 'boca',
  golesLocal: 2,
  golesVisitante: 0,
}

const BASE_VALIDA = { fecha: 9, local: 'alvear', visitante: 'curupay', golesLocal: 1, golesVisitante: 1 }

const COPIA_FIXTURE = [...fixture]

// Cada test parte de los datos semilla: el alta de CA-1 no debe afectar a otros tests.
afterEach(() => {
  fixture.splice(0, fixture.length, ...COPIA_FIXTURE)
})

describe('POST /partidos', () => {
  it('CA-1: devuelve 201 con el partido creado y un id asignado por el servidor', async () => {
    const res = await request(app).post('/partidos').send(PARTIDO_NUEVO)

    expect(res.status).toBe(201)
    expect(res.body).toMatchObject(PARTIDO_NUEVO)
    expect(res.body.id).toEqual(expect.any(Number))
  })

  it.each([
    ['equipo local inexistente', { ...BASE_VALIDA, local: 'no-existe' }],
    ['equipo visitante inexistente', { ...BASE_VALIDA, visitante: 'no-existe' }],
    ['local y visitante iguales', { ...BASE_VALIDA, visitante: 'alvear' }],
    ['faltan goles', { ...BASE_VALIDA, golesLocal: undefined }],
    ['goles negativos', { ...BASE_VALIDA, golesVisitante: -1 }],
    ['goles no enteros', { ...BASE_VALIDA, golesLocal: 1.5 }],
    ['goles como texto', { ...BASE_VALIDA, golesLocal: '2' }],
    ['jornada 0', { ...BASE_VALIDA, fecha: 0 }],
    ['jornada no entera', { ...BASE_VALIDA, fecha: 2.5 }],
  ])('CA-2: devuelve 400 con error si hay %s', async (_caso, body) => {
    const res = await request(app).post('/partidos').send(body)

    expect(res.status).toBe(400)
    expect(res.body.error).toEqual(expect.any(String))
  })

  it('CA-2: devuelve 400 con error si el body es JSON mal formado', async () => {
    const res = await request(app)
      .post('/partidos')
      .set('Content-Type', 'application/json')
      .send('{"fecha": 1,')

    expect(res.status).toBe(400)
    expect(res.body.error).toEqual(expect.any(String))
  })

  it('CA-3: devuelve 400 si ya existe un partido con la misma jornada, local y visitante', async () => {
    const repetido = { fecha: 1, local: 'camba-cua', visitante: 'river', golesLocal: 0, golesVisitante: 0 }

    const res = await request(app).post('/partidos').send(repetido)

    expect(res.status).toBe(400)
    expect(res.body).toEqual({ error: 'El partido ya existe' })
  })
})

describe('GET /equipos/:id/partidos', () => {
  it('CA-4: devuelve 200 con los partidos de local y visitante ordenados por jornada', async () => {
    fixture.reverse()

    const res = await request(app).get('/equipos/river/partidos')

    expect(res.status).toBe(200)
    expect(res.body.map((p: { id: number; fecha: number }) => [p.id, p.fecha])).toEqual([
      [1, 1],
      [5, 2],
      [10, 3],
    ])
  })

  it('CA-4: devuelve 200 con [] si el equipo existe y no tiene partidos', async () => {
    fixture.splice(0, fixture.length)

    const res = await request(app).get('/equipos/river/partidos')

    expect(res.status).toBe(200)
    expect(res.body).toEqual([])
  })

  it('CA-4: devuelve 404 con error si el equipo no existe', async () => {
    const res = await request(app).get('/equipos/no-existe/partidos')

    expect(res.status).toBe(404)
    expect(res.body.error).toEqual(expect.any(String))
  })
})

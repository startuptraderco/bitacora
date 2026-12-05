# StartupTrader · Bitácora

Registro diario de trading con login y PostgreSQL. Cada usuario anota la fecha y el monto del día, y ve su efectividad, ratio y promedios por semana, mes, año y acumulado.

## Arranque

PostgreSQL tiene que estar en marcha y existir la base `bitacora`:

```bash
createdb bitacora
cd /Users/startuptrader/bitacora
npm install
npm run db:setup
npm run dev
```

Abre [http://localhost:3001](http://localhost:3001).

Copia `.env.example` a `.env.local` si todavía no existe. `DATABASE_URL` apunta a Postgres local y `SESSION_SECRET` firma la cookie de sesión (mínimo 32 caracteres).

La app también crea las tablas sola la primera vez que alguien se registra, si la base ya existe.

## Uso

1. Crear cuenta en `/registro`.
2. Arriba del dashboard, elegir la fecha (viene con el día de hoy) y escribir el monto: `+2000` o `-1000`.
3. Si guardas la misma fecha otra vez, ese día se actualiza.

## Admin

`mauro@startuptrader.co` es admin. En `/admin` puede ver usuarios, su performance (días, verdes/rojos, efectividad, neto) y cambiarles la contraseña.

## Qué calcula el dashboard

Para la semana en curso (lunes a domingo), el mes en curso, el año y el total acumulado:

- Neto
- Días verdes y días rojos
- Efectividad: días verdes / días operados
- Promedio del día verde y promedio del día rojo
- Ratio: promedio del día verde / promedio del día rojo, escrito como `1 a 3`

Debajo, a un lado la lista de días del mes agrupada por semana y al otro el resumen del año mes a mes. Las flechas y los meses del resumen cambian el mes que se lista.

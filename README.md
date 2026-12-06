# ChromaAuto

Sitio web y panel interno del estudio automotriz ChromaAuto. Construido con
Next.js 16, React 19, Tailwind CSS 4 y PostgreSQL.

## Requisitos

- Node.js 22+
- Opcional: una base de datos PostgreSQL (se recomienda Supabase con el pooler
  de transacciones).

## Modo demo (sin base de datos)

Si **no** defines `DATABASE_URL`, la app arranca en modo demo: usa datos de
ejemplo en memoria, no necesita PostgreSQL y funciona directamente en Vercel.

- Acceso al panel: `/admin/login`
- Correo: `admin@chromaauto.com`
- Contraseña: `demo1234`

Los cambios que se hagan en la demo (órdenes, leads, etapas) son efímeros: se
reinician al reiniciar el servidor o al arrancar otra instancia en Vercel. Las
3 órdenes de ejemplo siempre están disponibles.

## Configuración con base de datos

1. Instala dependencias:

   ```bash
   npm install
   ```

2. Copia el archivo de ejemplo y completa la conexión:

   ```bash
   cp .env.example .env.local
   ```

   `DATABASE_URL` debe apuntar al pooler de transacciones de Supabase
   (puerto `6543`) e incluir `?sslmode=require`. Si lo omites, se activa el
   modo demo descrito arriba.

3. Aplica el esquema y siembra las órdenes de demostración:

   ```bash
   npm run db:migrate
   npm run db:seed
   ```

4. Crea el usuario administrador (pide correo, nombre y contraseña):

   ```bash
   npm run db:admin
   ```

   También puedes definir `ADMIN_EMAIL`, `ADMIN_NOMBRE` y `ADMIN_PASSWORD`
   como variables de entorno para ejecutarlo sin preguntas.

5. Inicia el servidor:

   ```bash
   npm run dev
   ```

## Acceso al panel

- Panel: [http://localhost:3000/admin](http://localhost:3000/admin)
- Acceso: [http://localhost:3000/admin/login](http://localhost:3000/admin/login)

Roles:

- `admin`: gestiona órdenes, leads y revisa los eventos de seguridad.
- `operador`: gestiona y valida órdenes, sin acceso a leads ni seguridad.

## Flujo de órdenes

- El operador crea la orden en `/admin/ordenes/nueva`; se genera un código
  único `CA-AAAA-XXXXXX`.
- Al cliente se le comparte la **placa** y el **código**.
- El cliente consulta en `/rastreo` con ambos datos (nunca con uno solo).
- Cada cambio de etapa, técnico, servicios o entrega se guarda en la base de
  datos y queda visible al instante.

## Seguridad

- Contraseñas con scrypt y salt aleatorio; sesiones en base de datos con cookie
  `HttpOnly`, `SameSite=Lax` y `Secure` en producción.
- Límite de solicitudes por IP para login, leads y rastreo.
- Validación y normalización de entradas en el servidor.
- Registro de eventos de seguridad (accesos denegados, fuerza bruta, posibles
  enumeraciones) visible en `/admin/seguridad` para administradores.
- Cabeceras de seguridad, CSP y HSTS configuradas en `next.config.ts`.
- El formulario de contacto y el rastreo ya no guardan datos personales en
  `localStorage`.

## Scripts

```bash
npm run dev        # servidor de desarrollo
npm run build      # build de producción
npm run start      # servidor de producción
npm run lint       # ESLint
npm test           # Vitest
npm run db:migrate # aplica db/schema.sql
npm run db:seed    # siembra data/ordenes-demo.json
npm run db:admin   # crea o actualiza el administrador
```

## Despliegue en Vercel

1. Sube el repositorio e impórtalo en Vercel.
2. Para el modo demo no hace falta configurar variables de entorno: despliega
   y entra con `admin@chromaauto.com` / `demo1234`.
3. Para usar PostgreSQL real, configura `DATABASE_URL` en las variables de
   entorno de Vercel y ejecuta `db:migrate`, `db:seed` y `db:admin` contra la
   base de datos.
4. El sitio fuerza HTTPS en producción y redirige `/admin` al login cuando no
   hay sesión.

## Créditos de imágenes

- **Hero**: “Toyota Corolla 1.6 XLi 2012”, foto de order_242 (Chile),
  [Wikimedia Commons](<https://commons.wikimedia.org/wiki/File:Toyota_Corolla_1.6_XLi_2012_(14046234503).jpg>),
  licencia [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/).
  Recortada para el hero.

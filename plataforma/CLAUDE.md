# CLAUDE.md — Engrana App

Contexto permanente del proyecto. Léelo entero antes de cualquier tarea.
(La app vive en `plataforma/` dentro del repositorio de la web de Engrana; ver README.md.)

## Qué es

Software de gestión comercial por suscripción (SaaS) para pymes de España y del resto de Europa.
Lo vende Engrana (Jaume Moranta Picó, autónomo, Mallorca). Nace de automatizaciones reales que ya
funcionan en una empresa de distribución industrial (registro de llamadas, captación de leads,
reactivación de contactos, seguimiento de correos de clientes, pipeline de ofertas).

## Modelo de negocio (condiciona toda la arquitectura)

- **Una sola aplicación web, multiempresa (multi-tenant).** Cada cliente es una _organización_.
- **Módulos de pago independientes** que se activan sobre la misma cuenta y los mismos datos:
  - `captacion_reactivacion` — captar leads y reactivar contactos dormidos (primer módulo).
  - `pipeline` — oportunidades por fases con recordatorios automáticos (segundo módulo).
  - Futuros: `correos_ia` (lectura y clasificación de correos con IA), `informes`.
- **Un usuario = un login para todo.** Nunca dos cuentas por módulo. Un contacto es un único registro
  compartido entre módulos.
- Precio por **comercial (asiento) y por módulo**, cobro mensual automático. Opcional: cuota de alta única.
- Si un pago falla: reintentos → **7 días de gracia** con aviso → **bloqueo automático** (datos conservados).
  Al pagar, se reactiva solo.
- El dueño (Jaume, rol `superadmin`) tiene un **panel de administración** propio: ve cada venta,
  activa o desactiva módulos con un botón, da pruebas, descuentos, y recibe un aviso en cada venta o impago.
- El código y los flujos corren **siempre en nuestros servidores**. El cliente nunca ve ni recibe código.

## Stack (no cambiar sin preguntar)

- **Next.js (App Router) + TypeScript estricto**, React Server Components donde tenga sentido.
- **Tailwind CSS + shadcn/ui** (componentes copiados al repo) + **TanStack Table** para tablas + **lucide-react** para iconos.
- **Supabase, región UE (Frankfurt, eu-central-1)**: Postgres, Auth, Row Level Security, Storage, Edge Functions, pg_cron.
- **Stripe Billing + Stripe Tax + Customer Portal + webhooks**. Stripe es la fuente de verdad de los pagos.
- **Postmark** (servidor UE si está disponible) para correos transaccionales y, más adelante, entrada de correos.
- **next-intl** para idiomas. Arrancar con `es` y `en`; preparado para `ca`, `fr`, `de`, `it`, `pt`.
- **Zod** para validar toda entrada. **Drizzle no**: SQL de migraciones de Supabase + tipos generados.
- Despliegue en **Netlify** desde GitHub. Gestor de paquetes: **pnpm**.

## Reglas de datos y seguridad

- Toda tabla de negocio lleva `organization_id` y **RLS activado**: un usuario solo ve filas de organizaciones
  de las que es miembro. Nunca desactivar RLS para "que funcione".
- La `service_role` key solo en código de servidor (route handlers, edge functions, webhooks). Jamás en el cliente.
- Secretos solo en variables de entorno (`.env.local`, Netlify, Supabase). Nunca en el código ni en commits.
- Webhooks de Stripe: verificar firma, ser **idempotentes** (guardar `event.id` procesados).
- El acceso a un módulo se decide en el **servidor** (middleware / server components / RLS), no solo ocultando botones.
- Registro de auditoría (`audit_log`) para acciones de admin, cambios de plan, bloqueos y "entrar como cliente".
- RGPD: datos en la UE, exportación de datos de la organización, borrado 90 días después de la baja,
  enlace de baja obligatorio en cualquier correo comercial, guardar origen/consentimiento de cada contacto.

## Diseño: profesional, sobrio, nada de "dibujos animados"

- **Escritorio primero**; móvil responsive para lo esencial (avisos, ficha, llamar, apuntar resultado). PWA instalable.
- Referencias de estilo: Linear, Pipedrive, Attio, Stripe Dashboard.
- Fondo blanco/gris muy claro, texto casi negro, **un único color de acento** (azul acero), grises para todo lo demás.
  Modo oscuro opcional más adelante.
- Tipografía **Inter**, tamaños contenidos (13–14 px en tablas), números tabulares.
- Layout: barra lateral fija con módulos, cabecera con buscador global (**Ctrl/Cmd+K**), contenido en tablas densas
  con filtros, columnas configurables y ficha en panel lateral (sheet) sin cambiar de página.
- **Prohibido**: ilustraciones, emojis en la interfaz, degradados chillones, sombras exageradas, bordes muy redondeados,
  textos de relleno tipo marketing dentro de la app, iconos gigantes.
- Estados vacíos con una frase útil y una acción, sin dibujos. Esqueletos de carga, no spinners a pantalla completa.
- Accesibilidad: contraste AA, foco visible, todo usable con teclado.

## Convenciones

- Código, nombres de tablas y variables en **inglés**; textos de interfaz siempre vía i18n (nunca texto fijo en JSX).
- Moneda EUR, formato de fechas y números según idioma del usuario. Zona horaria por organización.
- Estructura: `app/[locale]/(auth)`, `app/[locale]/(app)/[org]/...`, `app/[locale]/admin/...`, `app/api/...`,
  `components/ui` (shadcn), `components/app`, `lib/` (supabase, stripe, entitlements, i18n), `supabase/migrations`.
- Cada cambio de base de datos = una migración SQL nueva en `supabase/migrations`, con sus políticas RLS.
- Tests: Vitest para lógica (entitlements, webhooks, cálculo de acceso) y Playwright para los flujos clave.
- Antes de dar algo por terminado: `pnpm typecheck`, `pnpm lint`, `pnpm test` en verde.

## Forma de trabajar

- Trabaja por fases pequeñas y entregables. Al acabar cada fase: resumen de lo hecho, cómo probarlo y qué falta.
- Si falta una decisión de negocio (precios, textos legales, nombre del producto), deja un `TODO(jaume):` claro
  y sigue; no te inventes datos fiscales ni legales.
- Pide las claves que necesites (Supabase, Stripe, Postmark) indicando el nombre exacto de la variable de entorno;
  nunca pidas que las pegue en el chat si puede ponerlas en `.env.local`.

## Notas técnicas de la fase 1

- Next.js 16: el middleware se llama `proxy.ts`. `cacheComponents` está desactivado a propósito (app autenticada y dinámica).
  Lee `node_modules/next/dist/docs/` ante cualquier duda de API (ver AGENTS.md).
- Las reglas de acceso existen dos veces y deben coincidir: `lib/entitlements-core.ts` (TS) y las funciones SQL
  `org_access_ok` / `module_row_enabled` / `seat_limit` (migración 0003). Si cambias una, cambia la otra y sus tests.
- Textos: `messages/es.json` y `messages/en.json`; `tests/unit/i18n.test.ts` falla si falta una clave.

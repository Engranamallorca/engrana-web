# Engrana App

SaaS de gestión comercial para pymes (multiempresa, módulos de pago por asiento).
Fase 1: base de la plataforma — cuentas, organizaciones, módulos, cobros con Stripe,
bloqueo por impago, panel de administración y la interfaz base (empresas y contactos).

> Vive en `plataforma/` dentro del repositorio de la web. Es un proyecto independiente
> (su propio `package.json`) y se despliega como un **segundo sitio de Netlify**.

## Stack

Next.js 16 (App Router) · TypeScript estricto · Tailwind 4 + componentes estilo shadcn/ui
(copiados en `components/ui`) · TanStack Table · lucide-react · next-intl (`es`, `en`) · Zod ·
Supabase (Postgres + Auth + RLS + pg_cron) · Stripe Billing/Tax/Portal · Postmark · Web Push · pnpm.

## Estructura

```
app/[locale]/(auth)/…          login, signup, recuperar contraseña, 2FA
app/[locale]/onboarding        crear organización
app/[locale]/invite/[token]    aceptar invitación
app/[locale]/account           perfil, idioma, contraseña, 2FA (accesible aunque esté bloqueada)
app/[locale]/(app)/[org]/…     app del cliente: módulos, empresas, contactos, ajustes, facturación
app/[locale]/admin/…           panel del superadmin
app/api/stripe/webhook         webhook de Stripe (firma + idempotencia)
app/api/cron/reconcile         tarea diaria: bloqueos, reconciliación con Stripe, avisos pendientes
app/api/org/[orgId]/export     exportación RGPD
lib/entitlements*.ts           ÚNICA función que decide el acceso (módulos, asientos, gracia, bloqueo)
lib/billing/                   lógica de Stripe (pura y testeable) + repositorio Supabase
lib/actions/                   Server Actions (Zod + comprobaciones de servidor)
config/pricing.ts              precios (TODO(jaume))
supabase/migrations/           SQL con RLS en todas las tablas
scripts/                       stripe-setup, make-superadmin, test-db
tests/ (Vitest) · e2e/ (Playwright)
```

## Arrancar en local

Requisitos: Node 20.9+ (recomendado 22), pnpm 10, Docker.

```bash
cd plataforma
pnpm install
cp .env.example .env.local
pnpm db:start            # Supabase local (Postgres, Auth, API) + aplica migraciones
```

`supabase start` imprime `ANON_KEY` y `SERVICE_ROLE_KEY`: cópialas en `.env.local`
(`NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`). Rellena también
`CRON_SECRET` y `SUPPORT_MODE_SECRET` (`openssl rand -hex 32`).

```bash
pnpm dev                 # http://localhost:3000
```

1. Regístrate en `/es/signup` (en local no hace falta confirmar el email; los correos
   de Auth se ven en Mailpit: http://127.0.0.1:54324).
2. Hazte superadmin: pon tu email en `SUPERADMIN_EMAIL` y ejecuta `pnpm superadmin`.
3. Panel de administración: `/es/admin`.

Otros comandos: `pnpm db:reset` (recrea la BD), `pnpm db:types` (regenera
`lib/supabase/database.types.ts` tras cambiar migraciones).

## Calidad

```bash
pnpm typecheck && pnpm lint && pnpm test
pnpm test:e2e            # necesita Supabase local; arranca la app si no está en marcha
```

- **Vitest**: entitlements (todos los estados), webhook de Stripe (cada evento e idempotencia),
  reconciliación, métricas del admin, importación y duplicados, avisos, i18n (todas las claves
  existen en `es` y `en`) y **RLS contra Postgres real** (`tests/db`, se ejecutan si existe
  `DATABASE_URL_TEST`; con `supabase start` es `postgresql://postgres:postgres@127.0.0.1:54322/postgres`).
  Sin el stack completo: `./scripts/test-db.sh` levanta solo Postgres en el puerto 54329.
- **Playwright** (`e2e/billing-lifecycle.spec.ts`): registro → organización → compra → módulo
  activo → impago → banner → bloqueo → pago → reactivado. Firma los eventos con
  `STRIPE_WEBHOOK_SECRET` de `.env.local` (no necesita claves reales).
  `e2e/stripe-checkout.spec.ts` hace la compra real en Stripe test con `E2E_STRIPE=1`.

## Supabase en Frankfurt (producción)

1. supabase.com → New project → **Region: Central EU (Frankfurt) — eu-central-1**.
2. Enlaza y sube las migraciones:
   ```bash
   pnpm supabase login
   pnpm supabase link --project-ref <ref>
   pnpm supabase db push
   ```
3. **Auth → URL configuration**: Site URL = `https://app.tu-dominio`; Redirect URLs:
   `https://app.tu-dominio/**`.
4. **Auth → Email templates**: los enlaces deben pasar por la app. Ejemplo (confirmación):
   `{{ .SiteURL }}/api/auth/confirm?token_hash={{ .TokenHash }}&type=email&next=/es/onboarding`;
   enlace mágico: `type=magiclink&next=/es`; recuperación: `type=recovery&next=/es/reset-password`;
   invitación/cambio de email: `type=invite` / `type=email_change`.
5. **Auth → SMTP**: usa Postmark (smtp.postmarkapp.com, usuario y contraseña = Server Token)
   para que los correos de Auth salgan con tu dominio.
6. **Auth → MFA**: activa TOTP. **Auth → Providers**: Google y Azure (Microsoft) cuando quieras
   ofrecerlos; después `AUTH_GOOGLE_ENABLED=true` / `AUTH_MICROSOFT_ENABLED=true`.
7. **Tareas programadas** (migración 0005, ya incluida): `pg_cron` bloquea a diario las cuentas con la
   gracia vencida y llama a `/api/cron/reconcile`. Para esa llamada, guarda en **Vault**
   (SQL editor):
   ```sql
   select vault.create_secret('https://app.tu-dominio', 'app_url');
   select vault.create_secret('<mismo valor que CRON_SECRET>', 'cron_secret');
   ```
8. Superadmin: regístrate en la app y ejecuta en el SQL editor
   `update public.profiles set is_superadmin = true where email = 'tu@email';`

## Stripe

1. **Modo test** primero. Copia `STRIPE_SECRET_KEY` y `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`.
2. Fija los importes en `config/pricing.ts` y crea productos y precios:
   `pnpm stripe:setup` (idempotente; si cambias un importe crea un precio nuevo y mueve el `lookup_key`).
3. **Stripe Tax**: actívalo y registra tus obligaciones (España/OSS) en Dashboard → Tax.
4. **Customer Portal** (Settings → Billing → Customer portal): permitir actualizar método de pago,
   ver facturas, **cambiar cantidades** (asientos) y **cancelar al final del periodo**.
   Si creas una configuración específica, pon su id en `STRIPE_PORTAL_CONFIGURATION_ID`.
5. **Reintentos** (Settings → Billing → Revenue recovery): reintentos inteligentes activados.
   Al primer fallo la app da 7 días de gracia (`BILLING_GRACE_DAYS`) y después bloquea.
6. **Webhook**:
   - Local: `stripe login` y `pnpm stripe:listen`; copia el `whsec_…` a `STRIPE_WEBHOOK_SECRET`.
   - Producción: Developers → Webhooks → endpoint `https://app.tu-dominio/api/stripe/webhook` con
     los eventos `checkout.session.completed`, `customer.subscription.created`,
     `customer.subscription.updated`, `customer.subscription.deleted`, `invoice.paid`,
     `invoice.payment_failed`.
7. Tarjetas de prueba: `4242 4242 4242 4242` (ok), `4000 0000 0000 0341` (falla al cobrar después).

## Netlify

1. Nuevo sitio desde el mismo repositorio de GitHub.
2. **Base directory: `plataforma`** (usa `plataforma/netlify.toml`: `pnpm build`, Node 22).
   La web pública sigue siendo el otro sitio (raíz del repo).
3. Variables de entorno (Site configuration → Environment variables):

| Variable                                                                            | Dónde                                           | Notas                                        |
| ----------------------------------------------------------------------------------- | ----------------------------------------------- | -------------------------------------------- |
| `APP_URL`                                                                           | Netlify                                         | `https://app.tu-dominio`                     |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`                         | Netlify                                         | Supabase → Settings → API                    |
| `SUPABASE_SERVICE_ROLE_KEY`                                                         | Netlify (secreta)                               | Solo servidor                                |
| `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`                                        | Netlify (secretas)                              |                                              |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`, `STRIPE_PORTAL_CONFIGURATION_ID`              | Netlify                                         |                                              |
| `POSTMARK_SERVER_TOKEN` (secreta), `POSTMARK_FROM_EMAIL`, `POSTMARK_MESSAGE_STREAM` | Netlify                                         | Remitente verificado                         |
| `SUPERADMIN_EMAIL`                                                                  | Netlify                                         | Recibe ventas e impagos                      |
| `CRON_SECRET` (secreta)                                                             | Netlify **y** Vault de Supabase (`cron_secret`) | Mismo valor                                  |
| `SUPPORT_MODE_SECRET` (secreta)                                                     | Netlify                                         | Firma del modo soporte                       |
| `NEXT_PUBLIC_VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY` (secreta), `VAPID_SUBJECT`      | Netlify                                         | `pnpm vapid`                                 |
| `BILLING_GRACE_DAYS`                                                                | Netlify                                         | 7 por defecto                                |
| `AUTH_GOOGLE_ENABLED`, `AUTH_MICROSOFT_ENABLED`                                     | Netlify                                         | `true` cuando estén configurados en Supabase |

En Supabase solo van los secretos de Vault (`app_url`, `cron_secret`) y la configuración de Auth/SMTP.

## Reglas que conviene no romper

- Toda tabla de negocio con `organization_id` y RLS. El servidor decide el acceso
  (`lib/org-context.ts`: `requireUsableOrg`, `requireModule`, `requireWritableOrg`) y la BD lo
  vuelve a comprobar (`has_module`, `org_writable`).
- `service_role` solo en `lib/supabase/admin.ts`, usado por webhook, cron y acciones de superadmin.
- Cada cambio de BD = una migración nueva con sus políticas; después `pnpm db:types`.
- Textos de interfaz siempre en `messages/es.json` y `messages/en.json` (el test de i18n lo vigila).

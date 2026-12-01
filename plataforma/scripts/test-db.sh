#!/usr/bin/env bash
# Levanta un Postgres de Supabase en Docker (sin el stack completo) y aplica
# las migraciones. Útil para los tests de RLS si no puedes usar `supabase start`.
#   ./scripts/test-db.sh          → contenedor engrana-test-db en el puerto 54329
#   DATABASE_URL_TEST=postgresql://postgres:postgres@127.0.0.1:54329/postgres pnpm test
set -euo pipefail
cd "$(dirname "$0")/.."

NAME=${TEST_DB_NAME:-engrana-test-db}
PORT=${TEST_DB_PORT:-54329}
IMAGE=${TEST_DB_IMAGE:-supabase/postgres:15.8.1.085}
export PGPASSWORD=postgres

docker rm -f "$NAME" >/dev/null 2>&1 || true
docker run -d --name "$NAME" -e POSTGRES_PASSWORD=postgres -p "$PORT:5432" "$IMAGE" >/dev/null

echo "Esperando a Postgres..."
for _ in $(seq 1 60); do
  if psql -h 127.0.0.1 -p "$PORT" -U postgres -c "select 1" >/dev/null 2>&1; then break; fi
  sleep 1
done
sleep 3

# La imagen de Postgres no trae auth.jwt() (lo crea GoTrue en el stack completo).
psql -h 127.0.0.1 -p "$PORT" -U supabase_admin -d postgres -v ON_ERROR_STOP=1 -q -c "
create or replace function auth.jwt() returns jsonb language sql stable as \$\$
  select coalesce(nullif(current_setting('request.jwt.claim', true), ''),
                  nullif(current_setting('request.jwt.claims', true), ''))::jsonb \$\$;
grant execute on function auth.jwt() to public;"

for f in supabase/migrations/*.sql; do
  echo "→ $f"
  psql -h 127.0.0.1 -p "$PORT" -U postgres -v ON_ERROR_STOP=1 -q -f "$f" >/dev/null
done
echo "Listo: postgresql://postgres:postgres@127.0.0.1:$PORT/postgres"

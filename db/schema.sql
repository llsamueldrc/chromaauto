CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('admin', 'operador')),
  nombre TEXT NOT NULL,
  activo BOOLEAN NOT NULL DEFAULT TRUE,
  creado TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS sessions (
  id UUID PRIMARY KEY,
  token_hash TEXT UNIQUE NOT NULL,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at TIMESTAMPTZ NOT NULL,
  ip TEXT,
  user_agent TEXT,
  creado TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS sessions_user_id_idx ON sessions(user_id);
CREATE INDEX IF NOT EXISTS sessions_expires_at_idx ON sessions(expires_at);

CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY,
  codigo TEXT UNIQUE NOT NULL,
  placa TEXT NOT NULL,
  vehiculo TEXT NOT NULL,
  etapa SMALLINT NOT NULL CHECK (etapa BETWEEN 1 AND 5),
  ingreso DATE NOT NULL,
  entrega_estimada DATE NOT NULL,
  servicios TEXT[] NOT NULL DEFAULT '{}',
  tecnico TEXT NOT NULL,
  creado TIMESTAMPTZ NOT NULL DEFAULT now(),
  actualizado TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS orders_placa_idx ON orders(placa);
CREATE INDEX IF NOT EXISTS orders_etapa_idx ON orders(etapa);

CREATE TABLE IF NOT EXISTS leads (
  id UUID PRIMARY KEY,
  nombre TEXT NOT NULL,
  telefono TEXT NOT NULL,
  correo TEXT,
  sede TEXT NOT NULL,
  vehiculo TEXT,
  mensaje TEXT NOT NULL,
  ip TEXT,
  atendido BOOLEAN NOT NULL DEFAULT FALSE,
  creado TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS leads_creado_idx ON leads(creado DESC);

CREATE TABLE IF NOT EXISTS security_events (
  id BIGSERIAL PRIMARY KEY,
  ts TIMESTAMPTZ NOT NULL DEFAULT now(),
  nivel TEXT NOT NULL,
  tipo TEXT NOT NULL,
  ip TEXT,
  ruta TEXT,
  usuario TEXT,
  detalle JSONB
);

CREATE INDEX IF NOT EXISTS security_events_ts_idx ON security_events(ts DESC);
CREATE INDEX IF NOT EXISTS security_events_tipo_idx ON security_events(tipo, ts DESC);
CREATE INDEX IF NOT EXISTS security_events_ip_idx ON security_events(ip, ts DESC);

CREATE TABLE IF NOT EXISTS rate_limits (
  clave TEXT NOT NULL,
  ventana TIMESTAMPTZ NOT NULL,
  contador INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (clave, ventana)
);

CREATE INDEX IF NOT EXISTS rate_limits_ventana_idx ON rate_limits(ventana);

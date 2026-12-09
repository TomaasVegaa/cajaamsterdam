-- ==========================================================================
-- Amsterdam Love Store — Esquema PostgreSQL + RPC Seguras para Supabase
-- Pegar completo en Supabase -> SQL Editor -> New Query -> Run
-- ==========================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto WITH SCHEMA extensions;
SET search_path TO public, extensions;

-- 1. Tablas
CREATE TABLE IF NOT EXISTS public.branches (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  short_name TEXT NOT NULL,
  address TEXT NOT NULL DEFAULT '',
  color TEXT NOT NULL DEFAULT '#9F1239',
  active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS public.app_users (
  id BIGSERIAL PRIMARY KEY,
  username TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  name TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('owner', 'cashier')),
  branch_id TEXT REFERENCES public.branches(id) ON DELETE SET NULL,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.app_sessions (
  token TEXT PRIMARY KEY,
  user_id BIGINT NOT NULL REFERENCES public.app_users(id) ON DELETE CASCADE,
  expires_at TIMESTAMPTZ NOT NULL DEFAULT (NOW() + INTERVAL '30 days'),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.products (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Accesorios',
  price INTEGER NOT NULL CHECK (price >= 0),
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.cash_registers (
  branch_id TEXT PRIMARY KEY REFERENCES public.branches(id) ON DELETE CASCADE,
  is_open BOOLEAN NOT NULL DEFAULT FALSE,
  open_date DATE,
  opened_at TEXT,
  opened_by TEXT,
  opening_cash INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.movements (
  id BIGSERIAL PRIMARY KEY,
  branch_id TEXT NOT NULL REFERENCES public.branches(id) ON DELETE CASCADE,
  mov_date DATE NOT NULL,
  mov_time TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('ingreso', 'egreso')),
  product_id BIGINT REFERENCES public.products(id) ON DELETE SET NULL,
  product_name TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT '',
  quantity INTEGER NOT NULL DEFAULT 1,
  unit_price INTEGER NOT NULL DEFAULT 0,
  discount_type TEXT NOT NULL DEFAULT 'percent' CHECK (discount_type IN ('percent', 'fixed')),
  discount_value INTEGER NOT NULL DEFAULT 0,
  discount_amount INTEGER NOT NULL DEFAULT 0,
  discount_pct INTEGER NOT NULL DEFAULT 0,
  amount INTEGER NOT NULL DEFAULT 0,
  shipping_amount INTEGER NOT NULL DEFAULT 0,
  payment_method TEXT NOT NULL,
  note TEXT NOT NULL DEFAULT '',
  user_id BIGINT REFERENCES public.app_users(id) ON DELETE SET NULL,
  user_name TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_movements_branch_date ON public.movements(branch_id, mov_date DESC);
CREATE INDEX IF NOT EXISTS idx_movements_date ON public.movements(mov_date DESC);

CREATE TABLE IF NOT EXISTS public.closures (
  id BIGSERIAL PRIMARY KEY,
  closure_date DATE NOT NULL,
  closed_at TEXT NOT NULL,
  branch_id TEXT NOT NULL REFERENCES public.branches(id) ON DELETE CASCADE,
  user_id BIGINT REFERENCES public.app_users(id) ON DELETE SET NULL,
  user_name TEXT NOT NULL,
  opening_cash INTEGER NOT NULL DEFAULT 0,
  cash_in INTEGER NOT NULL DEFAULT 0,
  cash_out INTEGER NOT NULL DEFAULT 0,
  expected_cash INTEGER NOT NULL DEFAULT 0,
  counted_cash INTEGER NOT NULL DEFAULT 0,
  difference INTEGER NOT NULL DEFAULT 0,
  total_sales INTEGER NOT NULL DEFAULT 0,
  total_expenses INTEGER NOT NULL DEFAULT 0,
  net_result INTEGER NOT NULL DEFAULT 0,
  by_payment JSONB NOT NULL DEFAULT '{}'::jsonb,
  notes TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_closures_branch_date ON public.closures(branch_id, closure_date DESC);

-- 2. Seguridad: Activar RLS en todas las tablas (bloquea acceso directo con anon key; todo pasa por RPC)
ALTER TABLE public.branches ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.app_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.app_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cash_registers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.movements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.closures ENABLE ROW LEVEL SECURITY;

-- 3. Datos iniciales (Sucursales, Cajas, Usuarios con clave inicial "1234", Catálogo)
INSERT INTO public.branches (id, name, short_name, address, color) VALUES
('tucuman', 'Casa Central Tucumán', 'Tucumán Centro', 'Laprida 291, San Miguel de Tucumán', '#9F1239'),
('yerba_buena', 'Yerba Buena', 'Yerba Buena', 'Lobo de la Vega 1099, Loc. 4 (Galería Mozart)', '#D97706'),
('santiago', 'Santiago del Estero', 'Santiago', 'Avellaneda 133, 1° Piso Loc. 42 (Plaza Mayor)', '#1D4ED8'),
('online', 'Tienda Online', 'Web / Andreani', 'amsterdamlovestore.com.ar (Tiendanube)', '#047857')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.cash_registers (branch_id, is_open, opening_cash) VALUES
('tucuman', FALSE, 0),
('yerba_buena', FALSE, 0),
('santiago', FALSE, 0),
('online', FALSE, 0)
ON CONFLICT (branch_id) DO NOTHING;

INSERT INTO public.app_users (username, password_hash, name, role, branch_id, active) VALUES
('dueno', crypt('1234', gen_salt('bf')), 'Martín', 'owner', NULL, TRUE),
('cajero_tuc', crypt('1234', gen_salt('bf')), 'Camila', 'cashier', 'tucuman', TRUE),
('cajero_yb', crypt('1234', gen_salt('bf')), 'Lucas', 'cashier', 'yerba_buena', TRUE),
('cajero_sgo', crypt('1234', gen_salt('bf')), 'Sofía', 'cashier', 'santiago', TRUE),
('cajero_web', crypt('1234', gen_salt('bf')), 'Valentina', 'cashier', 'online', TRUE)
ON CONFLICT (username) DO NOTHING;

INSERT INTO public.products (name, category, price)
SELECT v.name, v.category, v.price
FROM (VALUES
  ('Varita Anal Triple Play', 'Juguetes', 29900),
  ('Succionador Clitorial Pro', 'Juguetes', 44500),
  ('Vibrador Bullet Silicona', 'Juguetes', 24900),
  ('Combo Pareja Exploración', 'Juguetes', 58000),
  ('Anillo Vibrador Recargable', 'Juguetes', 19500),
  ('Aceite Labial Efecto Calor Mango', 'Cosmética', 13000),
  ('Perfume Íntimo Inevitable Men VIP 100ml', 'Cosmética', 38500),
  ('Gel Lubricante Neutro 100ml', 'Cosmética', 11500),
  ('Gel Estimulante Efecto Frío/Calor', 'Cosmética', 14200),
  ('Aceite de Masajes Comestible', 'Cosmética', 15900),
  ('Conjunto Encaje Noir Mujer', 'Lencería', 26500),
  ('Arnés Cuerpo Completo', 'Lencería', 22900),
  ('Disfraz Hot Maid', 'Lencería', 31000),
  ('Boxer Erótico Hombre', 'Lencería', 16800),
  ('Esposas Ecocuero con Peluche', 'Cuero / Bondage', 20800),
  ('Antifaz de Cuero', 'Cuero / Bondage', 12000),
  ('Látigo Bondage', 'Cuero / Bondage', 11900),
  ('Vela de Masaje Aromática', 'Accesorios', 13500),
  ('Juego de Cartas Parejas', 'Accesorios', 14800),
  ('Limpiador de Juguetes Antibacterial', 'Accesorios', 12500),
  ('Gift Card Digital $25.000', 'Gift Cards', 25000),
  ('Gift Card Digital $50.000', 'Gift Cards', 50000)
) AS v(name, category, price)
WHERE NOT EXISTS (SELECT 1 FROM public.products LIMIT 1);

-- 4. Helper interno de sesión (no expuesto directamente)
CREATE OR REPLACE FUNCTION public._get_session_user(p_token TEXT)
RETURNS public.app_users
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_user public.app_users;
BEGIN
  IF p_token IS NULL OR length(trim(p_token)) = 0 THEN
    RETURN NULL;
  END IF;

  SELECT u.* INTO v_user
  FROM public.app_sessions s
  JOIN public.app_users u ON u.id = s.user_id
  WHERE s.token = p_token
    AND s.expires_at > NOW()
    AND u.active = TRUE
  LIMIT 1;

  RETURN v_user;
END;
$$;

-- 5. RPC: Login
CREATE OR REPLACE FUNCTION public.rpc_login(p_username TEXT, p_password TEXT)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_user public.app_users;
  v_token TEXT;
BEGIN
  SELECT * INTO v_user
  FROM public.app_users
  WHERE username = lower(trim(COALESCE(p_username, '')))
    AND active = TRUE
  LIMIT 1;

  IF v_user.id IS NULL OR v_user.password_hash <> crypt(COALESCE(p_password, ''), v_user.password_hash) THEN
    RETURN jsonb_build_object('ok', FALSE, 'status', 401, 'error', 'Usuario o contraseña incorrectos.');
  END IF;

  DELETE FROM public.app_sessions WHERE expires_at <= NOW();
  v_token := encode(gen_random_bytes(32), 'hex');
  INSERT INTO public.app_sessions(token, user_id) VALUES (v_token, v_user.id);

  RETURN jsonb_build_object(
    'ok', TRUE,
    'token', v_token,
    'user', jsonb_build_object(
      'id', v_user.id,
      'username', v_user.username,
      'name', v_user.name,
      'role', v_user.role,
      'branchId', v_user.branch_id
    )
  );
END;
$$;

-- 6. RPC: Logout
CREATE OR REPLACE FUNCTION public.rpc_logout(p_token TEXT)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
BEGIN
  DELETE FROM public.app_sessions WHERE token = p_token;
  RETURN jsonb_build_object('ok', TRUE);
END;
$$;

-- 7. RPC: Check session
CREATE OR REPLACE FUNCTION public.rpc_check_session(p_token TEXT)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_user public.app_users;
BEGIN
  v_user := public._get_session_user(p_token);
  IF v_user.id IS NULL THEN
    RETURN jsonb_build_object('ok', TRUE, 'user', NULL);
  END IF;

  RETURN jsonb_build_object(
    'ok', TRUE,
    'user', jsonb_build_object(
      'id', v_user.id,
      'username', v_user.username,
      'name', v_user.name,
      'role', v_user.role,
      'branchId', v_user.branch_id
    )
  );
END;
$$;

-- 8. RPC: Bootstrap (carga sincronizada por rol/sucursal)
CREATE OR REPLACE FUNCTION public.rpc_bootstrap(p_token TEXT)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_user public.app_users;
  v_is_owner BOOLEAN;
  v_today DATE := (NOW() AT TIME ZONE 'America/Argentina/Tucuman')::date;
  v_time TEXT := to_char(NOW() AT TIME ZONE 'America/Argentina/Tucuman', 'HH24:MI');
  v_since DATE := v_today - INTERVAL '90 days';
  v_branches JSONB;
  v_products JSONB;
  v_registers JSONB;
  v_movements JSONB;
  v_closures JSONB;
  v_users JSONB := '[]'::jsonb;
BEGIN
  v_user := public._get_session_user(p_token);
  IF v_user.id IS NULL THEN
    RETURN jsonb_build_object('ok', FALSE, 'status', 401, 'error', 'Sesión expirada.');
  END IF;

  v_is_owner := (v_user.role = 'owner');

  SELECT COALESCE(jsonb_agg(jsonb_build_object(
    'id', b.id, 'name', b.name, 'shortName', b.short_name, 'address', b.address, 'color', b.color
  ) ORDER BY array_position(ARRAY['tucuman','yerba_buena','santiago','online'], b.id), b.name), '[]'::jsonb)
  INTO v_branches
  FROM public.branches b WHERE b.active = TRUE;

  SELECT COALESCE(jsonb_agg(jsonb_build_object(
    'id', p.id, 'name', p.name, 'category', p.category, 'price', p.price
  ) ORDER BY p.id DESC), '[]'::jsonb)
  INTO v_products
  FROM public.products p WHERE p.active = TRUE;

  SELECT COALESCE(jsonb_object_agg(r.branch_id, jsonb_build_object(
    'isOpen', r.is_open,
    'date', COALESCE(to_char(r.open_date, 'YYYY-MM-DD'), to_char(v_today, 'YYYY-MM-DD')),
    'openedAt', r.opened_at,
    'openedBy', r.opened_by,
    'openingCash', r.opening_cash
  )), '{}'::jsonb)
  INTO v_registers
  FROM public.cash_registers r
  WHERE v_is_owner OR r.branch_id = v_user.branch_id;

  SELECT COALESCE(jsonb_agg(sub.obj), '[]'::jsonb)
  INTO v_movements
  FROM (
    SELECT jsonb_build_object(
      'id', m.id,
      'branchId', m.branch_id,
      'date', to_char(m.mov_date, 'YYYY-MM-DD'),
      'time', m.mov_time,
      'type', m.type,
      'productId', m.product_id,
      'productName', m.product_name,
      'category', m.category,
      'quantity', m.quantity,
      'unitPrice', m.unit_price,
      'discountType', m.discount_type,
      'discountValue', m.discount_value,
      'discountAmount', m.discount_amount,
      'discountPct', m.discount_pct,
      'amount', m.amount,
      'shippingAmount', m.shipping_amount,
      'paymentMethod', m.payment_method,
      'note', m.note,
      'user', m.user_name
    ) AS obj
    FROM public.movements m
    WHERE m.mov_date >= v_since
      AND (v_is_owner OR m.branch_id = v_user.branch_id)
    ORDER BY m.mov_date DESC, m.id DESC
    LIMIT 2000
  ) sub;

  SELECT COALESCE(jsonb_agg(sub.obj), '[]'::jsonb)
  INTO v_closures
  FROM (
    SELECT jsonb_build_object(
      'id', c.id,
      'date', to_char(c.closure_date, 'YYYY-MM-DD'),
      'closedAt', c.closed_at,
      'branchId', c.branch_id,
      'user', c.user_name,
      'openingCash', c.opening_cash,
      'cashIn', c.cash_in,
      'cashOut', c.cash_out,
      'expectedCash', c.expected_cash,
      'countedCash', c.counted_cash,
      'difference', c.difference,
      'totalSales', c.total_sales,
      'totalExpenses', c.total_expenses,
      'netResult', c.net_result,
      'byPayment', c.by_payment,
      'notes', c.notes
    ) AS obj
    FROM public.closures c
    WHERE v_is_owner OR c.branch_id = v_user.branch_id
    ORDER BY c.closure_date DESC, c.id DESC
    LIMIT 200
  ) sub;

  IF v_is_owner THEN
    SELECT COALESCE(jsonb_agg(jsonb_build_object(
      'id', u.id, 'username', u.username, 'name', u.name, 'role', u.role, 'branchId', u.branch_id, 'active', u.active
    ) ORDER BY CASE WHEN u.role = 'owner' THEN 0 ELSE 1 END, u.name), '[]'::jsonb)
    INTO v_users
    FROM public.app_users u;
  END IF;

  RETURN jsonb_build_object(
    'ok', TRUE,
    'serverDate', to_char(v_today, 'YYYY-MM-DD'),
    'serverTime', v_time,
    'user', jsonb_build_object(
      'id', v_user.id, 'username', v_user.username, 'name', v_user.name, 'role', v_user.role, 'branchId', v_user.branch_id
    ),
    'branches', v_branches,
    'products', v_products,
    'registers', v_registers,
    'movements', v_movements,
    'closures', v_closures,
    'users', v_users
  );
END;
$$;

-- 9. RPC: Abrir Caja
CREATE OR REPLACE FUNCTION public.rpc_open_register(p_token TEXT, p_branch_id TEXT, p_opening_cash INTEGER)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_user public.app_users;
  v_today DATE := (NOW() AT TIME ZONE 'America/Argentina/Tucuman')::date;
  v_time TEXT := to_char(NOW() AT TIME ZONE 'America/Argentina/Tucuman', 'HH24:MI');
  v_is_open BOOLEAN;
BEGIN
  v_user := public._get_session_user(p_token);
  IF v_user.id IS NULL THEN
    RETURN jsonb_build_object('ok', FALSE, 'status', 401, 'error', 'Sesión expirada.');
  END IF;
  IF v_user.role <> 'owner' AND v_user.branch_id <> p_branch_id THEN
    RETURN jsonb_build_object('ok', FALSE, 'status', 403, 'error', 'Sin permiso en esta sucursal.');
  END IF;

  SELECT is_open INTO v_is_open FROM public.cash_registers WHERE branch_id = p_branch_id FOR UPDATE;
  IF NOT FOUND THEN
    RETURN jsonb_build_object('ok', FALSE, 'status', 404, 'error', 'Sucursal no encontrada.');
  END IF;
  IF v_is_open THEN
    RETURN jsonb_build_object('ok', FALSE, 'status', 409, 'error', 'La caja ya está abierta.');
  END IF;

  UPDATE public.cash_registers
  SET is_open = TRUE, open_date = v_today, opened_at = v_time, opened_by = v_user.name,
      opening_cash = GREATEST(0, COALESCE(p_opening_cash, 0)), updated_at = NOW()
  WHERE branch_id = p_branch_id;

  RETURN jsonb_build_object('ok', TRUE);
END;
$$;

-- 10. RPC: Cerrar Caja / Arqueo
CREATE OR REPLACE FUNCTION public.rpc_close_register(p_token TEXT, p_branch_id TEXT, p_counted_cash INTEGER, p_notes TEXT)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_user public.app_users;
  v_reg public.cash_registers;
  v_time TEXT := to_char(NOW() AT TIME ZONE 'America/Argentina/Tucuman', 'HH24:MI');
  v_cash_in INTEGER := 0;
  v_cash_out INTEGER := 0;
  v_total_sales INTEGER := 0;
  v_total_expenses INTEGER := 0;
  v_expected INTEGER := 0;
  v_counted INTEGER := GREATEST(0, COALESCE(p_counted_cash, 0));
  v_diff INTEGER := 0;
  v_by_pay JSONB;
  v_closure public.closures;
BEGIN
  v_user := public._get_session_user(p_token);
  IF v_user.id IS NULL THEN
    RETURN jsonb_build_object('ok', FALSE, 'status', 401, 'error', 'Sesión expirada.');
  END IF;
  IF v_user.role <> 'owner' AND v_user.branch_id <> p_branch_id THEN
    RETURN jsonb_build_object('ok', FALSE, 'status', 403, 'error', 'Sin permiso en esta sucursal.');
  END IF;

  SELECT * INTO v_reg FROM public.cash_registers WHERE branch_id = p_branch_id FOR UPDATE;
  IF NOT FOUND OR NOT v_reg.is_open THEN
    RETURN jsonb_build_object('ok', FALSE, 'status', 409, 'error', 'La caja no está abierta.');
  END IF;

  SELECT
    COALESCE(SUM(CASE WHEN type = 'ingreso' AND payment_method = 'efectivo' THEN amount ELSE 0 END), 0),
    COALESCE(SUM(CASE WHEN type = 'egreso' AND payment_method = 'efectivo' THEN amount ELSE 0 END), 0),
    COALESCE(SUM(CASE WHEN type = 'ingreso' THEN amount ELSE 0 END), 0),
    COALESCE(SUM(CASE WHEN type = 'egreso' THEN amount ELSE 0 END), 0)
  INTO v_cash_in, v_cash_out, v_total_sales, v_total_expenses
  FROM public.movements
  WHERE branch_id = p_branch_id AND mov_date = v_reg.open_date;

  SELECT COALESCE(jsonb_object_agg(payment_method, total_amt), '{}'::jsonb)
  INTO v_by_pay
  FROM (
    SELECT payment_method, SUM(amount)::INTEGER AS total_amt
    FROM public.movements
    WHERE branch_id = p_branch_id AND mov_date = v_reg.open_date AND type = 'ingreso'
    GROUP BY payment_method
  ) t;

  v_expected := v_reg.opening_cash + v_cash_in - v_cash_out;
  v_diff := v_counted - v_expected;

  INSERT INTO public.closures (
    closure_date, closed_at, branch_id, user_id, user_name,
    opening_cash, cash_in, cash_out, expected_cash, counted_cash,
    difference, total_sales, total_expenses, net_result, by_payment, notes
  ) VALUES (
    v_reg.open_date, v_time, p_branch_id, v_user.id, v_user.name,
    v_reg.opening_cash, v_cash_in, v_cash_out, v_expected, v_counted,
    v_diff, v_total_sales, v_total_expenses, v_total_sales - v_total_expenses,
    v_by_pay, left(COALESCE(trim(p_notes), ''), 255)
  ) RETURNING * INTO v_closure;

  UPDATE public.cash_registers
  SET is_open = FALSE, opened_at = NULL, opened_by = NULL, opening_cash = 0, updated_at = NOW()
  WHERE branch_id = p_branch_id;

  RETURN jsonb_build_object(
    'ok', TRUE,
    'closure', jsonb_build_object(
      'id', v_closure.id,
      'date', to_char(v_closure.closure_date, 'YYYY-MM-DD'),
      'closedAt', v_closure.closed_at,
      'branchId', v_closure.branch_id,
      'user', v_closure.user_name,
      'openingCash', v_closure.opening_cash,
      'cashIn', v_closure.cash_in,
      'cashOut', v_closure.cash_out,
      'expectedCash', v_closure.expected_cash,
      'countedCash', v_closure.counted_cash,
      'difference', v_closure.difference,
      'totalSales', v_closure.total_sales,
      'totalExpenses', v_closure.total_expenses,
      'netResult', v_closure.net_result,
      'byPayment', v_closure.by_payment,
      'notes', v_closure.notes
    )
  );
END;
$$;

-- 11. RPC: Agregar Movimiento
CREATE OR REPLACE FUNCTION public.rpc_add_movement(p_token TEXT, p_payload JSONB)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_user public.app_users;
  v_branch_id TEXT := COALESCE(p_payload->>'branchId', '');
  v_reg public.cash_registers;
  v_time TEXT := to_char(NOW() AT TIME ZONE 'America/Argentina/Tucuman', 'HH24:MI');
  v_type TEXT := CASE WHEN p_payload->>'type' = 'egreso' THEN 'egreso' ELSE 'ingreso' END;
  v_pay TEXT := COALESCE(p_payload->>'paymentMethod', 'efectivo');
  v_amount INTEGER := GREATEST(0, COALESCE((p_payload->>'amount')::INTEGER, 0));
  v_ship INTEGER := GREATEST(0, COALESCE((p_payload->>'shippingAmount')::INTEGER, 0));
  v_prod_id BIGINT := CASE WHEN (p_payload->>'productId') ~ '^[0-9]+$' THEN (p_payload->>'productId')::BIGINT ELSE NULL END;
  v_mov public.movements;
BEGIN
  v_user := public._get_session_user(p_token);
  IF v_user.id IS NULL THEN
    RETURN jsonb_build_object('ok', FALSE, 'status', 401, 'error', 'Sesión expirada.');
  END IF;
  IF v_user.role <> 'owner' AND v_user.branch_id <> v_branch_id THEN
    RETURN jsonb_build_object('ok', FALSE, 'status', 403, 'error', 'Sin permiso en esta sucursal.');
  END IF;
  IF NOT (v_pay = ANY(ARRAY['efectivo','credito','debito','gocuotas','transferencia','modo','pagina','mercadopago'])) THEN
    RETURN jsonb_build_object('ok', FALSE, 'status', 400, 'error', 'Medio de pago inválido.');
  END IF;
  IF v_amount <= 0 AND v_ship <= 0 THEN
    RETURN jsonb_build_object('ok', FALSE, 'status', 400, 'error', 'El monto debe ser mayor a 0.');
  END IF;

  SELECT * INTO v_reg FROM public.cash_registers WHERE branch_id = v_branch_id;
  IF NOT FOUND OR NOT v_reg.is_open THEN
    RETURN jsonb_build_object('ok', FALSE, 'status', 409, 'error', 'La caja está cerrada. Abrila primero.');
  END IF;

  INSERT INTO public.movements (
    branch_id, mov_date, mov_time, type, product_id, product_name, category,
    quantity, unit_price, discount_type, discount_value, discount_amount, discount_pct,
    amount, shipping_amount, payment_method, note, user_id, user_name
  ) VALUES (
    v_branch_id,
    v_reg.open_date,
    v_time,
    v_type,
    v_prod_id,
    left(trim(COALESCE(p_payload->>'productName', 'Venta')), 180),
    left(trim(COALESCE(p_payload->>'category', '')), 80),
    GREATEST(1, COALESCE((p_payload->>'quantity')::INTEGER, 1)),
    GREATEST(0, COALESCE((p_payload->>'unitPrice')::INTEGER, 0)),
    CASE WHEN p_payload->>'discountType' = 'fixed' THEN 'fixed' ELSE 'percent' END,
    GREATEST(0, COALESCE((p_payload->>'discountValue')::INTEGER, 0)),
    GREATEST(0, COALESCE((p_payload->>'discountAmount')::INTEGER, 0)),
    LEAST(100, GREATEST(0, COALESCE((p_payload->>'discountPct')::INTEGER, 0))),
    v_amount,
    v_ship,
    v_pay,
    left(trim(COALESCE(p_payload->>'note', '')), 255),
    v_user.id,
    v_user.name
  ) RETURNING * INTO v_mov;

  RETURN jsonb_build_object('ok', TRUE, 'id', v_mov.id);
END;
$$;

-- 12. RPC: Eliminar Movimiento
CREATE OR REPLACE FUNCTION public.rpc_delete_movement(p_token TEXT, p_mov_id BIGINT)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_user public.app_users;
  v_mov public.movements;
  v_reg public.cash_registers;
BEGIN
  v_user := public._get_session_user(p_token);
  IF v_user.id IS NULL THEN
    RETURN jsonb_build_object('ok', FALSE, 'status', 401, 'error', 'Sesión expirada.');
  END IF;

  SELECT * INTO v_mov FROM public.movements WHERE id = p_mov_id;
  IF NOT FOUND THEN
    RETURN jsonb_build_object('ok', FALSE, 'status', 404, 'error', 'Movimiento no encontrado.');
  END IF;
  IF v_user.role <> 'owner' AND v_user.branch_id <> v_mov.branch_id THEN
    RETURN jsonb_build_object('ok', FALSE, 'status', 403, 'error', 'Sin permiso.');
  END IF;

  SELECT * INTO v_reg FROM public.cash_registers WHERE branch_id = v_mov.branch_id;
  IF NOT FOUND OR NOT v_reg.is_open OR v_reg.open_date <> v_mov.mov_date THEN
    RETURN jsonb_build_object('ok', FALSE, 'status', 409, 'error', 'No se puede borrar un movimiento de caja cerrada.');
  END IF;

  DELETE FROM public.movements WHERE id = p_mov_id;
  RETURN jsonb_build_object('ok', TRUE);
END;
$$;

-- 13. RPC: Agregar Producto (Dueño y Recepcionistas)
CREATE OR REPLACE FUNCTION public.rpc_add_product(p_token TEXT, p_name TEXT, p_category TEXT, p_price INTEGER)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_user public.app_users;
  v_id BIGINT;
BEGIN
  v_user := public._get_session_user(p_token);
  IF v_user.id IS NULL THEN
    RETURN jsonb_build_object('ok', FALSE, 'status', 401, 'error', 'Sesión expirada.');
  END IF;
  IF trim(COALESCE(p_name, '')) = '' OR COALESCE(p_price, 0) <= 0 THEN
    RETURN jsonb_build_object('ok', FALSE, 'status', 400, 'error', 'Nombre y precio válidos requeridos.');
  END IF;

  INSERT INTO public.products(name, category, price)
  VALUES (left(trim(p_name), 160), left(trim(COALESCE(p_category, 'Accesorios')), 60), p_price)
  RETURNING id INTO v_id;

  RETURN jsonb_build_object('ok', TRUE, 'id', v_id);
END;
$$;

-- 14. RPC: Editar Precio de Producto (Solo Dueño)
CREATE OR REPLACE FUNCTION public.rpc_update_product_price(p_token TEXT, p_id BIGINT, p_price INTEGER)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_user public.app_users;
BEGIN
  v_user := public._get_session_user(p_token);
  IF v_user.id IS NULL THEN
    RETURN jsonb_build_object('ok', FALSE, 'status', 401, 'error', 'Sesión expirada.');
  END IF;
  IF v_user.role <> 'owner' THEN
    RETURN jsonb_build_object('ok', FALSE, 'status', 403, 'error', 'Solo el dueño puede editar precios.');
  END IF;
  IF COALESCE(p_price, 0) <= 0 THEN
    RETURN jsonb_build_object('ok', FALSE, 'status', 400, 'error', 'Precio inválido.');
  END IF;

  UPDATE public.products SET price = p_price WHERE id = p_id;
  RETURN jsonb_build_object('ok', TRUE);
END;
$$;

-- 15. RPC: Crear Usuario (Solo Dueño)
CREATE OR REPLACE FUNCTION public.rpc_create_user(
  p_token TEXT, p_username TEXT, p_password TEXT, p_name TEXT, p_role TEXT, p_branch_id TEXT
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_owner public.app_users;
  v_uname TEXT := lower(trim(COALESCE(p_username, '')));
  v_role TEXT := CASE WHEN p_role = 'owner' THEN 'owner' ELSE 'cashier' END;
  v_branch TEXT := CASE WHEN p_role = 'owner' THEN NULL ELSE NULLIF(trim(COALESCE(p_branch_id, '')), '') END;
  v_id BIGINT;
BEGIN
  v_owner := public._get_session_user(p_token);
  IF v_owner.id IS NULL THEN
    RETURN jsonb_build_object('ok', FALSE, 'status', 401, 'error', 'Sesión expirada.');
  END IF;
  IF v_owner.role <> 'owner' THEN
    RETURN jsonb_build_object('ok', FALSE, 'status', 403, 'error', 'Solo el dueño puede crear usuarios.');
  END IF;
  IF v_uname !~ '^[a-z0-9._-]{3,40}$' THEN
    RETURN jsonb_build_object('ok', FALSE, 'status', 400, 'error', 'Usuario inválido (3-40 caracteres).');
  END IF;
  IF length(COALESCE(p_password, '')) < 4 THEN
    RETURN jsonb_build_object('ok', FALSE, 'status', 400, 'error', 'La contraseña debe tener al menos 4 caracteres.');
  END IF;
  IF v_role = 'cashier' AND v_branch IS NULL THEN
    RETURN jsonb_build_object('ok', FALSE, 'status', 400, 'error', 'Seleccioná una sucursal.');
  END IF;
  IF EXISTS (SELECT 1 FROM public.app_users WHERE username = v_uname) THEN
    RETURN jsonb_build_object('ok', FALSE, 'status', 409, 'error', 'Ese usuario ya existe.');
  END IF;

  INSERT INTO public.app_users(username, password_hash, name, role, branch_id, active)
  VALUES (v_uname, crypt(p_password, gen_salt('bf')), left(trim(p_name), 100), v_role, v_branch, TRUE)
  RETURNING id INTO v_id;

  RETURN jsonb_build_object('ok', TRUE, 'id', v_id);
END;
$$;

-- 16. RPC: Editar Usuario (Solo Dueño)
CREATE OR REPLACE FUNCTION public.rpc_update_user(
  p_token TEXT, p_id BIGINT, p_name TEXT, p_role TEXT, p_branch_id TEXT, p_active BOOLEAN, p_password TEXT
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_owner public.app_users;
  v_role TEXT := CASE WHEN p_role = 'owner' THEN 'owner' ELSE 'cashier' END;
  v_branch TEXT := CASE WHEN p_role = 'owner' THEN NULL ELSE NULLIF(trim(COALESCE(p_branch_id, '')), '') END;
BEGIN
  v_owner := public._get_session_user(p_token);
  IF v_owner.id IS NULL THEN
    RETURN jsonb_build_object('ok', FALSE, 'status', 401, 'error', 'Sesión expirada.');
  END IF;
  IF v_owner.role <> 'owner' THEN
    RETURN jsonb_build_object('ok', FALSE, 'status', 403, 'error', 'Solo el dueño puede editar usuarios.');
  END IF;
  IF p_id = v_owner.id AND (NOT COALESCE(p_active, TRUE) OR v_role <> 'owner') THEN
    RETURN jsonb_build_object('ok', FALSE, 'status', 400, 'error', 'No podés desactivar tu propia cuenta.');
  END IF;

  IF COALESCE(p_password, '') <> '' THEN
    IF length(p_password) < 4 THEN
      RETURN jsonb_build_object('ok', FALSE, 'status', 400, 'error', 'Contraseña muy corta (mín. 4).');
    END IF;
    UPDATE public.app_users
    SET name = left(trim(p_name), 100), role = v_role, branch_id = v_branch, active = COALESCE(p_active, TRUE),
        password_hash = crypt(p_password, gen_salt('bf'))
    WHERE id = p_id;
  ELSE
    UPDATE public.app_users
    SET name = left(trim(p_name), 100), role = v_role, branch_id = v_branch, active = COALESCE(p_active, TRUE)
    WHERE id = p_id;
  END IF;

  RETURN jsonb_build_object('ok', TRUE);
END;
$$;

-- Permisos de ejecución para el cliente web (anon) solo sobre las RPC públicas
REVOKE ALL ON FUNCTION public._get_session_user(TEXT) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.rpc_login(TEXT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_logout(TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_check_session(TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_bootstrap(TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_open_register(TEXT, TEXT, INTEGER) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_close_register(TEXT, TEXT, INTEGER, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_add_movement(TEXT, JSONB) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_delete_movement(TEXT, BIGINT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_add_product(TEXT, TEXT, TEXT, INTEGER) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_update_product_price(TEXT, BIGINT, INTEGER) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_create_user(TEXT, TEXT, TEXT, TEXT, TEXT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_update_user(TEXT, BIGINT, TEXT, TEXT, TEXT, BOOLEAN, TEXT) TO anon, authenticated;

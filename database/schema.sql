-- ==========================================================================
-- Amsterdam Love Store — Esquema MySQL / MariaDB (XAMPP y Hostinger)
-- Importar directamente dentro de tu base de datos en phpMyAdmin
-- ==========================================================================

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

CREATE TABLE IF NOT EXISTS branches (
  id VARCHAR(32) NOT NULL,
  name VARCHAR(120) NOT NULL,
  short_name VARCHAR(60) NOT NULL,
  address VARCHAR(180) NOT NULL DEFAULT '',
  color VARCHAR(16) NOT NULL DEFAULT '#9F1239',
  active TINYINT(1) NOT NULL DEFAULT 1,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS users (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  username VARCHAR(60) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  name VARCHAR(100) NOT NULL,
  role ENUM('owner', 'cashier') NOT NULL DEFAULT 'cashier',
  branch_id VARCHAR(32) NULL,
  active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_users_username (username),
  KEY idx_users_branch (branch_id),
  CONSTRAINT fk_users_branch FOREIGN KEY (branch_id) REFERENCES branches (id) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS products (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name VARCHAR(160) NOT NULL,
  category VARCHAR(60) NOT NULL DEFAULT 'Accesorios',
  price INT UNSIGNED NOT NULL DEFAULT 0,
  active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_products_category (category)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS cash_registers (
  branch_id VARCHAR(32) NOT NULL,
  is_open TINYINT(1) NOT NULL DEFAULT 0,
  open_date DATE NULL,
  opened_at VARCHAR(5) NULL,
  opened_by VARCHAR(100) NULL,
  opening_cash INT NOT NULL DEFAULT 0,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (branch_id),
  CONSTRAINT fk_registers_branch FOREIGN KEY (branch_id) REFERENCES branches (id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS movements (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  branch_id VARCHAR(32) NOT NULL,
  mov_date DATE NOT NULL,
  mov_time VARCHAR(5) NOT NULL,
  type ENUM('ingreso', 'egreso') NOT NULL,
  product_id INT UNSIGNED NULL,
  product_name VARCHAR(180) NOT NULL,
  category VARCHAR(80) NOT NULL DEFAULT '',
  quantity INT UNSIGNED NOT NULL DEFAULT 1,
  unit_price INT UNSIGNED NOT NULL DEFAULT 0,
  discount_type ENUM('percent', 'fixed') NOT NULL DEFAULT 'percent',
  discount_value INT UNSIGNED NOT NULL DEFAULT 0,
  discount_amount INT UNSIGNED NOT NULL DEFAULT 0,
  discount_pct TINYINT UNSIGNED NOT NULL DEFAULT 0,
  amount INT UNSIGNED NOT NULL,
  shipping_amount INT UNSIGNED NOT NULL DEFAULT 0,
  payment_method VARCHAR(32) NOT NULL,
  note VARCHAR(255) NOT NULL DEFAULT '',
  user_id INT UNSIGNED NULL,
  user_name VARCHAR(100) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_mov_branch_date (branch_id, mov_date),
  KEY idx_mov_date (mov_date),
  KEY idx_mov_product (product_id),
  CONSTRAINT fk_mov_branch FOREIGN KEY (branch_id) REFERENCES branches (id) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_mov_product FOREIGN KEY (product_id) REFERENCES products (id) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT fk_mov_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS closures (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  closure_date DATE NOT NULL,
  closed_at VARCHAR(5) NOT NULL,
  branch_id VARCHAR(32) NOT NULL,
  user_id INT UNSIGNED NULL,
  user_name VARCHAR(100) NOT NULL,
  opening_cash INT NOT NULL DEFAULT 0,
  cash_in INT NOT NULL DEFAULT 0,
  cash_out INT NOT NULL DEFAULT 0,
  expected_cash INT NOT NULL DEFAULT 0,
  counted_cash INT NOT NULL DEFAULT 0,
  difference INT NOT NULL DEFAULT 0,
  total_sales INT NOT NULL DEFAULT 0,
  total_expenses INT NOT NULL DEFAULT 0,
  net_result INT NOT NULL DEFAULT 0,
  by_payment_json TEXT NULL,
  notes VARCHAR(255) NOT NULL DEFAULT '',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_closures_branch_date (branch_id, closure_date),
  CONSTRAINT fk_closures_branch FOREIGN KEY (branch_id) REFERENCES branches (id) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_closures_user FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

SET FOREIGN_KEY_CHECKS = 1;

-- ==========================================================================
-- Datos iniciales: Sucursales
-- ==========================================================================
INSERT IGNORE INTO branches (id, name, short_name, address, color) VALUES
('tucuman', 'Casa Central Tucumán', 'Tucumán Centro', 'Laprida 291, San Miguel de Tucumán', '#9F1239'),
('yerba_buena', 'Yerba Buena', 'Yerba Buena', 'Lobo de la Vega 1099, Loc. 4 (Galería Mozart)', '#D97706'),
('santiago', 'Santiago del Estero', 'Santiago', 'Avellaneda 133, 1° Piso Loc. 42 (Plaza Mayor)', '#1D4ED8'),
('online', 'Tienda Online', 'Web / Andreani', 'amsterdamlovestore.com.ar (Tiendanube)', '#047857');

INSERT IGNORE INTO cash_registers (branch_id, is_open, opening_cash) VALUES
('tucuman', 0, 0),
('yerba_buena', 0, 0),
('santiago', 0, 0),
('online', 0, 0);

-- ==========================================================================
-- Usuarios iniciales (Contraseña inicial para todos: 1234 — cambiar desde Usuarios)
-- ==========================================================================
INSERT IGNORE INTO users (username, password_hash, name, role, branch_id, active) VALUES
('dueno', '$2y$10$6F5C7p8HOHZQfpWZbk0.c.OUT9CjpzUCqbwZbgNv9/uO6dThhR/WW', 'Martín', 'owner', NULL, 1),
('cajero_tuc', '$2y$10$6F5C7p8HOHZQfpWZbk0.c.OUT9CjpzUCqbwZbgNv9/uO6dThhR/WW', 'Camila', 'cashier', 'tucuman', 1),
('cajero_yb', '$2y$10$6F5C7p8HOHZQfpWZbk0.c.OUT9CjpzUCqbwZbgNv9/uO6dThhR/WW', 'Lucas', 'cashier', 'yerba_buena', 1),
('cajero_sgo', '$2y$10$6F5C7p8HOHZQfpWZbk0.c.OUT9CjpzUCqbwZbgNv9/uO6dThhR/WW', 'Sofía', 'cashier', 'santiago', 1),
('cajero_web', '$2y$10$6F5C7p8HOHZQfpWZbk0.c.OUT9CjpzUCqbwZbgNv9/uO6dThhR/WW', 'Valentina', 'cashier', 'online', 1);

-- ==========================================================================
-- Catálogo inicial de productos (Amsterdam Love Store)
-- ==========================================================================
INSERT INTO products (name, category, price)
SELECT * FROM (
  SELECT 'Varita Anal Triple Play' AS name, 'Juguetes' AS category, 29900 AS price
  UNION ALL SELECT 'Succionador Clitorial Pro', 'Juguetes', 44500
  UNION ALL SELECT 'Vibrador Bullet Silicona', 'Juguetes', 24900
  UNION ALL SELECT 'Combo Pareja Exploración', 'Juguetes', 58000
  UNION ALL SELECT 'Anillo Vibrador Recargable', 'Juguetes', 19500
  UNION ALL SELECT 'Aceite Labial Efecto Calor Mango', 'Cosmética', 13000
  UNION ALL SELECT 'Perfume Íntimo Inevitable Men VIP 100ml', 'Cosmética', 38500
  UNION ALL SELECT 'Gel Lubricante Neutro 100ml', 'Cosmética', 11500
  UNION ALL SELECT 'Gel Estimulante Efecto Frío/Calor', 'Cosmética', 14200
  UNION ALL SELECT 'Aceite de Masajes Comestible', 'Cosmética', 15900
  UNION ALL SELECT 'Conjunto Encaje Noir Mujer', 'Lencería', 26500
  UNION ALL SELECT 'Arnés Cuerpo Completo', 'Lencería', 22900
  UNION ALL SELECT 'Disfraz Hot Maid', 'Lencería', 31000
  UNION ALL SELECT 'Boxer Erótico Hombre', 'Lencería', 16800
  UNION ALL SELECT 'Esposas Ecocuero con Peluche', 'Cuero / Bondage', 20800
  UNION ALL SELECT 'Antifaz de Cuero', 'Cuero / Bondage', 12000
  UNION ALL SELECT 'Látigo Bondage', 'Cuero / Bondage', 11900
  UNION ALL SELECT 'Vela de Masaje Aromática', 'Accesorios', 13500
  UNION ALL SELECT 'Juego de Cartas Parejas', 'Accesorios', 14800
  UNION ALL SELECT 'Limpiador de Juguetes Antibacterial', 'Accesorios', 12500
  UNION ALL SELECT 'Gift Card Digital $25.000', 'Gift Cards', 25000
  UNION ALL SELECT 'Gift Card Digital $50.000', 'Gift Cards', 50000
) AS tmp
WHERE NOT EXISTS (SELECT 1 FROM products LIMIT 1);

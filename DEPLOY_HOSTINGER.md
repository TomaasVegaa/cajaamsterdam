# Subir Amsterdam Caja a Hostinger (PHP + MySQL)

Seguí estos 4 pasos en el panel de **Hostinger (hPanel)** para dejar el sistema online con sincronización entre PC, celular y todas las sucursales:

## 1. Crear la base de datos en Hostinger
1. Entrá a **hPanel → Bases de datos → Administración**.
2. Creá una base de datos MySQL nueva (Hostinger te va a dar un nombre tipo `u123456789_amsterdam`, un usuario `u123456789_admin` y la contraseña que elijas).
3. Guardá esos 3 datos.

## 2. Importar las tablas y datos iniciales
1. En la misma pantalla, hacé clic en **Ingresar a phpMyAdmin** sobre la base recién creada.
2. Arriba entrá a la pestaña **Importar**.
3. Seleccioná el archivo `database/schema.sql` de este proyecto y tocá **Importar**.
4. Listo: se crean las 6 tablas, las 4 sucursales, los 22 productos iniciales y los 5 usuarios base.

## 3. Subir los archivos del proyecto
Podés subirlos por **Administrador de archivos → `public_html`** (o en una subcarpeta como `public_html/caja`), o conectando el repositorio de GitHub desde **Avanzado → GIT** en Hostinger.

Asegurate de subir estas carpetas y archivos:
- `index.html`
- `css/`
- `js/`
- `api/`

## 4. Configurar la conexión a la base de datos
Abrí `api/config.php` en el Administrador de archivos de Hostinger y reemplazá estos valores por los del Paso 1:

```php
define('DB_HOST', 'localhost');
define('DB_NAME', 'u123456789_amsterdam');
define('DB_USER', 'u123456789_admin');
define('DB_PASS', 'TU_CONTRASEÑA_REAL');
```

## Usuarios iniciales (cambiar contraseñas al ingresar)
La contraseña inicial de todos es **`1234`**. Apenas entres como **`dueno`**, andá a la pestaña **Usuarios** y cambiá las contraseñas reales de cada persona:

| Usuario | Rol | Sucursal |
|---|---|---|
| `dueno` | Dueño (acceso total + métricas + usuarios) | Todas |
| `cajero_tuc` | Cajera / Recepcionista | Casa Central Tucumán |
| `cajero_yb` | Cajero / Recepcionista | Yerba Buena |
| `cajero_sgo` | Cajera / Recepcionista | Santiago del Estero |
| `cajero_web` | Operadora | Tienda Online |

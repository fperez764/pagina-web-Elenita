# Elenita Tiwanaku Art — Documentación de Infraestructura y Despliegue

> Guía completa del setup técnico del e-commerce de artesanías en cerámica de La Paz, Bolivia.
> Última actualización: 16 de diciembre de 2026

---

## 1. Resumen del Proyecto

| Elemento | Detalle |
|----------|---------|
| **Marca** | Elenita Tiwanaku Art |
| **Producto** | Miniaturas artesanales de cerámica policromada (buses/trafics de La Paz, aviones Bolivia–Bolivianos Unidos) |
| **Dominio** | `elenitatiwanaku.art` |
| **Repositorio** | `github.com/fperez764/pagina-web-Elenita` |
| **Hosting** | Vercel (plan Hobby, gratuito) |
| **Framework** | Next.js |
| **Base de datos** | Supabase (plan gratuito) |
| **Pasarelas de pago** | PayPal (internacional) + QR transferencia bancaria (Bolivia) |
| **Envíos** | DHL Express (internacional), ECOPOST (económico) |
| **Idiomas** | Español + Inglés |
| **Presupuesto inicial** | ~76 Bs dominio + 500 Bs empaque + 0 Bs hosting |

---

## 2. Arquitectura del Stack

```
┌─────────────────┐      ┌──────────────────┐      ┌─────────────────┐
│   GitHub Repo   │─────▶│     Vercel       │─────▶│  Supabase (DB)  │
│ (código Next.js)│push  │ (build + CDN +   │ API  │ (PostgreSQL +   │
└─────────────────┘      │  SSL automático) │      │  Auth + Storage)│
                         └────────┬─────────┘      └─────────────────┘
                                  │
                                  ▼
                         ┌──────────────────┐
                         │  Porkbun (DNS)   │
                         │ elenitatiwanaku. │
                         │       art        │
                         └──────────────────┘
                                  │
                                  ▼
                         ┌──────────────────┐
                         │  PayPal / QR     │
                         │  (pagos)         │
                         └──────────────────┘
```

---

## 3. Pasos de Configuración (Documentados)

### 3.1 Registro del Dominio en Porkbun

1. Ingresar a [porkbun.com](https://porkbun.com).
2. Buscar `elenitatiwanaku.art`.
3. Verificar disponibilidad (sin guión, versión recomendada).
4. Añadir al carrito → **NO marcar** los upsells:
   - ❌ Alojamiento de correo electrónico ($36/año) → no necesario
   - ❌ Alojamiento web ($2.50/mes) → se usa Vercel gratuito
5. Confirmar que el total sea solo el dominio (~$3.60 USD promo primer año).
6. Pulsa **FIRMAR** → crea cuenta con datos de Bolivia.
7. Pagar con tarjeta internacional o PayPal.
8. **Renovación año 2:** $21.11 USD/año (~146 Bs).

**Nota:** El dominio se registró en Porkbun (no en Wix ni Vercel) para mantenerlo **portable** y evitar ataduras de plataforma.

---

### 3.2 Subida del Código a GitHub

```bash
# En la carpeta del proyecto Next.js local
git init
git add .
git commit -m "Initial commit: Elenita Tiwanaku Art web"
git branch -M main
git remote add origin https://github.com/fperez764/pagina-web-Elenita.git
git push -u origin main
```

> Si GitHub pide autenticación, usar un **Personal Access Token** (no contraseña):
> GitHub → Settings → Developer settings → Personal access tokens → Generate new token.

---

### 3.3 Creación de Cuenta en Vercel

1. Ingresar a [vercel.com](https://vercel.com).
2. Pulsar **Sign Up** → elegir **"Continue with GitHub"** (no email).
3. Autorizar la app de Vercel en GitHub.
4. En la pantalla **"Choose a Plan"**:
   - Seleccionar **"I'm working on personal projects"** (plan **Hobby**, $0).
   - ⚠️ NO seleccionar "commercial projects" (plan Pro, $20/mes).
   - Team Name: `elenita-tihuanaku` (quedó con typo, no afecta al dominio).
5. Pulsar **Continue**.

> **Nota sobre Hobby vs Pro:** Los términos de Vercel Hobby son para uso no comercial. Para validar ventas con stock limitado es aceptable; al escalar, hacer upgrade a Pro desde Settings → Billing.

---

### 3.4 Importación del Proyecto en Vercel

1. En el dashboard, pulsar **"Empezar a construir"** (o ir a `vercel.com/new`).
2. Ignorar la pantalla "Sube a bordo de tu agente" (es para agentes IA).
3. En **"Importar repositorio Git"**:
   - Pulsar **"Instalar"** (caja negra con logo GitHub) para dar acceso a Vercel.
   - En GitHub, confirmar permisos → botón verde **"Install"**.
   - Seleccionar solo el repo `pagina-web-Elenita` (mínimo privilegio).
4. Volver a Vercel → aparece el repo en la lista → pulsar **"Importar"**.

---

### 3.5 Configuración del Proyecto (Pantalla "Nuevo Proyecto")

| Campo | Valor |
|-------|-------|
| Equipo Vercel | `elenita-tihuanaku` (Hobby) |
| Nombre del Proyecto | `pagina-web-elenita` |
| Directorio Raíz | `./` |
| **Preajuste de Aplicación** | ⚠️ Cambiar de `Other` a **`Siguiente.js`** (es Next.js en español) |
| Comando de compilación | `next build` (se llena solo) |
| Directorio de salida | `.next` (se llena solo) |
| Instalar comando | `npm install` (se llena solo) |
| Variables de entorno | Vacío (llenar después con Supabase) |

> ⚠️ **Importante:** Si el preajuste queda en `Other`, Vercel no compila Next.js y el sitio sale en blanco.

Pulsar **Deploy** → espera ~30 segundos.

---

### 3.6 Despliegue Exitoso

Pantalla final: **"Deployed to Production"** en 27 segundos.
- URL temporal: `pagina-web-elenita.vercel.app` ✅
- Ver la plantilla vacía de Next.js ("To get started, edit the page.tsx file") es **normal**: significa que el pipeline funciona pero la tienda aún no tiene código real.

---

### 3.7 Conexión del Dominio en Vercel

1. Ir a **Settings → Domains** del proyecto.
2. Pulsar **"Add Existing"** (NO "Buy", el dominio ya está en Porkbun).
3. Escribir `elenitatiwanaku.art` → **Add Domain**.
4. Confirmar opciones:
   - ☑️ Redirect apex domains to www (recomendado)
   - ⦿ Connect to an environment → Production
5. Vercel añade el dominio y muestra **"Invalid Configuration"** 🔴 (normal, falta DNS).

---

### 3.8 Configuración DNS en Porkbun

#### Borrar registros actuales
En Porkbun → dominio → **DNS**:
- 🗑️ Borrar registro `ALIAS` → `pixie.porkbun.com`
- 🗑️ Borrar registro `CNAME` → `pixie.porkbun.com`

#### Añadir registros de Vercel
Pulsar **"+ Add record"** dos veces:

| Type | Host | Answer / Value | TTL |
|------|------|----------------|-----|
| `A` | `@` | `216.198.79.1` | 600 |
| `CNAME` | `www` | `4dc305c5be3ffcbe.vercel-dns-017.com` | 600 |

> ⚠️ Estos valores son los que Vercel mostró en TU proyecto. Si en el futuro Vercel cambia el IP, repetir este paso.

#### Verificación
1. Volver a Vercel → Domains → pulsar recargar 🔄.
2. Esperar 5–30 minutos (propagación DNS).
3. Estado final: **✓ azul** (check) en las tres filas:
   - `elenitatiwanaku.art` ✓ (308 → www)
   - `www.elenitatiwanaku.art` ✓ (Production)
   - `pagina-web-elenita.vercel.app` ✓ (Production)

> El **check azul** es el indicador de éxito. No hay icono verde adicional. El SSL (🔒) se activa automáticamente.

---

### 3.9 Prueba Final

Abrir en el navegador:
```
https://elenitatiwanaku.art
```
Debe cargar la web con candado 🔒.

---

## 4. Flujo de Trabajo Diario (Desarrollo)

```bash
# 1. Editar código localmente
cd pagina-web-Elenita
npm run dev   # ver en http://localhost:3000

# 2. Cuando esté listo, subir
git add .
git commit -m "feat: agregar catálogo de buses"
git push origin main

# 3. Vercel redespliega automáticamente en ~30s
#    (no hay que tocar Vercel)
```

---

## 5. Variables de Entorno Pendientes (Supabase + PayPal)

En Vercel → Settings → **Environment Variables**, añadir:

| Variable | Valor |
|----------|-------|
| `NEXT_PUBLIC_SUPABASE_URL` | (de Supabase → Project Settings → API) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | (de Supabase → Project Settings → API) |
| `SUPABASE_SERVICE_ROLE_KEY` | (solo servidor, marcar "Sensitive") |
| `PAYPAL_CLIENT_ID` | (de developer.paypal.com) |
| `PAYPAL_SECRET` | (de developer.paypal.com) |

---

## 6. Modelo de Datos (Supabase)

```sql
create table products (
  id uuid primary key default gen_random_uuid(),
  name_es text not null,
  name_en text not null,
  route text,            -- La Paz, Illimani, Uyuni, Morenada, Fiesta
  description_es text,
  description_en text,
  weight_kg numeric,     -- 0.3 a 8
  price_bs numeric,      -- ~180 Bs
  price_usd numeric,     -- ~25 USD
  stock integer default 1,
  images text[],         -- URLs en Supabase Storage
  created_at timestamptz default now()
);

create table orders (
  id uuid primary key default gen_random_uuid(),
  customer_name text,
  customer_email text,
  destination_country text,  -- BO, US, ES, JP, etc.
  total_weight_kg numeric,
  shipping_method text,      -- DHL, ECOPOST
  payment_method text,       -- paypal, qr
  status text default 'pending',
  created_at timestamptz default now()
);
```

---

## 7. Cálculo de Envío (Función Next.js)

```typescript
// lib/shipping.ts
export const DHL_RATES = {
  BO: { base: 0, perKg: 0 },           // local: sin envío internacional
  US: { base: 45, perKg: 12 },         // USD
  EU: { base: 50, perKg: 14 },         // USD
  JP: { base: 60, perKg: 16 },         // USD
} as const;

export const ECOPOST_RATES = {
  US: { base: 15, perKg: 5 },
  EU: { base: 18, perKg: 6 },
  JP: { base: 22, perKg: 7 },
} as const;

export function calculateShipping(
  weightKg: number,
  destination: keyof typeof DHL_RATES,
  method: 'DHL' | 'ECOPOST' = 'DHL'
): number {
  const rates = method === 'DHL' ? DHL_RATES : ECOPOST_RATES;
  const r = rates[destination] ?? { base: 0, perKg: 0 };
  return r.base + r.perKg * weightKg;
}
```

---

## 8. Modelo Matemático de Precio (Derivadas)

### Funciones base
- **Demanda:** Q(p) = a − b·p
- **Costo total:** C = c_prod + c_empaque + envío(w, destino)
- **Beneficio:** π(p) = (p − C) · Q(p) = (p − C)(a − b·p)

### Derivación del precio óptimo
```
π(p) = (p − C)(a − b·p)
π'(p) = (a − b·p) + (p − C)(−b)
π'(p) = a − b·p − b·p + b·C
π'(p) = a + b·C − 2b·p

Igualar a 0:
a + b·C − 2b·p* = 0
p* = (a + b·C) / (2b)
```

### Ejemplo numérico (valores de ejemplo, reemplazar con reales)
- c_prod = 50 Bs, c_empaque = 20 Bs, envío DHL a EE.UU. ≈ 60 USD ≈ 414 Bs
- C_total ≈ 484 Bs
- a = 500, b = 1 → p* = (500 + 484) / 2 = **492 Bs**

> ⚠️ Estos son valores de ejemplo. Al vender el stock actual, reemplazar con costos reales de producción.

---

## 9. Plan Tributario (Bolivia)

- **Reinscripción SIN:** Obtener nuevo NIT (antes estaba en régimen simplificado).
- **Régimen:** Evaluar General vs Simplificado según proyección de ventas.
- **Venta local:** IVA 13% + IT 3% (si aplica).
- **Exportación de artesanías:** Exención/restitución de IVA (verificar con contador y Aduana Nacional).
- **Facturación electrónica:** Obligatoria para régimen General.
- **Compradores internacionales:** No se factura IVA boliviano; el cliente paga aranceles locales al recibir.

> ⚠️ Confirmar con contador y fuentes oficiales: [impuestos.gob.bo](https://www.impuestos.gob.bo) y Aduana Nacional.

---

## 10. Roadmap de Lanzamiento (2 semanas)

| Día | Tarea |
|-----|-------|
| 1–2 | Estructura Next.js + Supabase + i18n ES/EN |
| 3–4 | Catálogo de productos (subir fotos + datos) |
| 5 | Ficha de producto + carrito |
| 6 | Checkout PayPal + QR Bolivia |
| 7 | Cálculo de envío dinámico (función del §7) |
| 8 | Blog "¡Bolivia se mueve!" + storytelling |
| 9 | SEO básico (meta tags, sitemap) |
| 10 | Pruebas de compra (modo sandbox PayPal) |
| 11 | Empaque de stock + registro DHL |
| 12 | Landing de lanzamiento + redes sociales |
| 13 | Reinscripción SIN (RUC) |
| 14 | **GO LIVE** 🚀 |

---

## 11. Problemas Comunes y Soluciones

| Problema | Causa | Solución |
|----------|-------|----------|
| "Invalid Configuration" 🔴 | DNS no propagado | Esperar 5–30 min, recargar en Vercel |
| Sitio en blanco tras deploy | Preajuste quedó en `Other` | Cambiar a `Siguiente.js` (Next.js) |
| Error de build "no package.json" | Repo vacío o solo README | Subir código completo con `git push` |
| Cobro inesperado de $20/mes | Plan Pro activado | Cambiar a Hobby en Settings → Billing |
| Dominio no carga | Registro A/CNAME mal pegado | Revisar Porkbun DNS, borrar duplicados |
| SSL no activo | Esperando verificación DNS | Recargar en Vercel, esperar |

---

## 12. Contacto y Créditos

- **Marca:** Elenita Tiwanaku Art — Hecho en La Paz, Bolivia
- **Desarrollo:** fperez764 (GitHub)
- **Documentación:** Generada con asistencia de IA (Qwen) como ingeniero de prompts
- **Fecha de setup:** 16 de diciembre de 2026

---

## 13. Próximas Fases

- **Fase 2:** Etsy / Amazon Handmade (cuando haya flujo de caja).
- **Fase 3:** Migración a VPS + Docker Compose (Hetzner CX22, ~€5/mes) para control total.
- **Fase 4:** Producción nueva con costos reales → recalibrar modelo de derivadas.
- **Fase 5:** App móvil (PWA con Next.js).

---

> *"¡Bolivia se mueve! Del minibús a la moto, cada viaje cuenta una historia."* 🚌🏔️
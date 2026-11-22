# Kanko Travel — Panel de Administración Sanity Studio (観光)

Este directorio contiene el panel de control (CMS) de **Kanko Travel**, diseñado para que la dueña de la agencia pueda:
- Añadir, editar o eliminar **Paquetes Internacionales** (Japón, Europa, Caribe, etc.).
- Modificar precios, duraciones, fotos, inclusiones y mensajes de WhatsApp.
- Gestionar los **Full Days** (Morrocoy, Isla Larga, Colonia Tovar...).
- Actualizar los slides principales del **Hero Slider**.
- Cambiar números de teléfono, WhatsApp de reservas, redes sociales y datos de la agencia sin tocar una sola línea de código.

---

## 🛠️ Paso 1: Configurar Project ID y Dataset

En la carpeta raíz de la web (`kanko-travel-web/`), crea o edita tu archivo `.env`:

```env
VITE_SANITY_PROJECT_ID=tu_project_id_de_sanity
VITE_SANITY_DATASET=production
VITE_SANITY_API_VERSION=2024-03-01
```

Y en esta carpeta `studio/`, puedes crear un archivo `.env`:

```env
SANITY_STUDIO_PROJECT_ID=tu_project_id_de_sanity
SANITY_STUDIO_DATASET=production
```

---

## 🚀 Paso 2: Ejecutar el Studio Localmente

Desde una terminal en esta carpeta `studio/`:

```bash
# 1. Instalar dependencias del Studio
npm install

# 2. Iniciar el servidor local
npm run dev
```

Se abrirá en `http://localhost:3333` con el panel interactivo en español.

---

## 🌐 Paso 3: Desplegar el Panel en la Nube (Gratis en Sanity)

Para que la dueña pueda acceder desde cualquier lugar sin que tú tengas que encender ningún servidor:

```bash
npx sanity deploy
```

Te pedirá un nombre de subdominio (ej: `kankotravel` o `kanko-viajes`).  
Al finalizar, el panel quedará publicado inmediatamente en:
👉 **`https://kankotravel.sanity.studio`**

---

## 👥 Paso 4: Invitar a la dueña de la página

1. Entra a [sanity.io/manage](https://www.sanity.io/manage).
2. Selecciona tu proyecto de Kanko Travel.
3. Ve a la pestaña **Members** (Miembros) y haz clic en **Invite Member**.
4. Escribe el correo electrónico de la dueña y asígnale el rol de **Editor**.
5. Ella recibirá un enlace por correo para iniciar sesión (con Google o contraseña) directamente en `https://kankotravel.sanity.studio`.

---

## 🔒 Paso 5: Permitir CORS (Crucial para que la web lea los datos)

1. En [sanity.io/manage](https://www.sanity.io/manage), ve a **API** > **CORS Origins**.
2. Haz clic en **Add CORS origin**.
3. Añade:
   - Para desarrollo local: `http://localhost:3000` (con *Allow credentials* marcado).
   - Para la web en producción: tu dominio de producción (ej: `https://kankotravel.com` o tu URL de Vercel/Netlify).

---

## 📦 Paso 6: Migrar los viajes actuales a Sanity (Opcional, 1 clic)

Para que la dueña no empiece con el panel vacío, puedes migrar todos los viajes actuales de Kanko Travel ejecutando en PowerShell:

```powershell
$env:SANITY_STUDIO_PROJECT_ID="tu_project_id"
$env:SANITY_API_TOKEN="tu_token_con_permisos_de_escritura"
node seed.js
```

*(El token se genera en sanity.io/manage > API > Tokens > Add API token con permiso "Editor").*

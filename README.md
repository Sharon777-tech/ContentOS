
# ContentOS Backend Starter (Express)

Este es un backend mínimo con los endpoints (tools) que tu Agente usará.

## Endpoints
- `POST /tools/read_sheet_range` → `{ sheet_id, range }` → `{ rows: [] }` (placeholder)
- `POST /tools/save_brand_dna` → `{ client_id, dna_json }` → `{ ok }`
- `POST /tools/get_brand_dna` → `{ client_id }` → `{ dna_json }`
- `POST /tools/save_asset` → `{ client_id, month, item_json }` → `{ asset_id }`
- `POST /tools/increment_regen_and_check` → `{ asset_id, limit? }` → `{ allowed, count }`
- `POST /tools/is_cycle_open` → `{ client_id, now_iso? }` → `{ open, until }`
- `GET  /tools/list_assets/:client_id` → lista contenidos guardados

> Por ahora usa memoria en RAM (se pierde al reiniciar). Luego puedes conectar una BD.

## Desarrollo local
1. `npm install`
2. `cp .env.example .env`
3. `npm run dev`
4. Abre `http://localhost:3000`

## Despliegue rápido
- **Vercel**: crea un repo en GitHub con estos archivos y usa "Import Project". Build command: *(vacío)*. Output: *(no aplica)*. 
- **Render**: crea un "Web Service" desde GitHub. Start command: `node server.js`. Port: 3000.

## Próximos pasos
- Conectar `read_sheet_range` a Google Sheets.
- Añadir persistencia (DB) y auth.
- Exponer estos endpoints como **tools** al Agente en OpenAI.

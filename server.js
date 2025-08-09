
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json({ limit: '2mb' }));
app.use(morgan('dev'));

// In-memory store for demo. Replace with DB later.
const store = {
  brandDNA: {}, // { client_id: dna_json }
  assets: {},   // { client_id: [{ id, month, item_json, createdAt }] }
  regens: {},   // { asset_id: count }
  cycles: {}    // { client_id: { open: true, until: ISO } }
};

// Health check
app.get('/', (req, res) => {
  res.json({ ok: true, name: "contentos-backend-starter", time: new Date().toISOString() });
});

// ---- Tools (endpoints) ----
// 1) read_sheet_range - placeholder (wire to Google Sheets later)
app.post('/tools/read_sheet_range', async (req, res) => {
  const { sheet_id, range } = req.body || {};
  // Placeholder: returns empty rows until Google Sheets is connected
  res.json({ ok: true, sheet_id, range, rows: [] });
});

// 2) save_brand_dna
app.post('/tools/save_brand_dna', (req, res) => {
  const { client_id, dna_json } = req.body || {};
  if (!client_id || !dna_json) return res.status(400).json({ ok: false, error: "missing client_id or dna_json" });
  store.brandDNA[client_id] = dna_json;
  res.json({ ok: true });
});

// 3) get_brand_dna
app.post('/tools/get_brand_dna', (req, res) => {
  const { client_id } = req.body || {};
  if (!client_id) return res.status(400).json({ ok: false, error: "missing client_id" });
  res.json({ ok: true, dna_json: store.brandDNA[client_id] || null });
});

// 4) save_asset
app.post('/tools/save_asset', (req, res) => {
  const { client_id, month, item_json } = req.body || {};
  if (!client_id || !month || !item_json) return res.status(400).json({ ok: false, error: "missing params" });
  const id = 'asset_' + Math.random().toString(36).slice(2, 10);
  store.assets[client_id] ||= [];
  store.assets[client_id].push({ id, month, item_json, createdAt: new Date().toISOString() });
  res.json({ ok: true, asset_id: id });
});

// 5) increment_regen_and_check
app.post('/tools/increment_regen_and_check', (req, res) => {
  const { asset_id, limit = 3 } = req.body || {};
  if (!asset_id) return res.status(400).json({ ok: false, error: "missing asset_id" });
  const n = (store.regens[asset_id] ||= 0) + 1;
  store.regens[asset_id] = n;
  res.json({ ok: true, allowed: n <= limit, count: n });
});

// 6) is_cycle_open
app.post('/tools/is_cycle_open', (req, res) => {
  const { client_id, now_iso } = req.body || {};
  if (!client_id) return res.status(400).json({ ok: false, error: "missing client_id" });
  const now = now_iso ? new Date(now_iso) : new Date();
  // Simple demo rule: window open 30 days from first seen; refresh after day 26.
  const existing = store.cycles[client_id];
  if (!existing) {
    const until = new Date(now.getTime() + 30*24*60*60*1000).toISOString();
    store.cycles[client_id] = { open: true, until };
  }
  res.json({ ok: true, ...store.cycles[client_id] });
});

// 7) list_assets (helper)
app.get('/tools/list_assets/:client_id', (req, res) => {
  const { client_id } = req.params;
  res.json({ ok: true, assets: store.assets[client_id] || [] });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});

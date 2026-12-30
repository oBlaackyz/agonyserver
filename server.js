const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const ADMIN_USER = process.env.ADMIN_USER || 'admin';
const ADMIN_PASS = process.env.ADMIN_PASS || 'black411';

if (!process.env.DATABASE_URL) {
    console.error('[SERVER] ERRO: DATABASE_URL não configurada.');
    process.exit(1);
}

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }
});

const requireAdminAuth = (req, res, next) => {
    const b64auth = (req.headers.authorization || '').split(' ')[1] || '';
    const [login, password] = Buffer.from(b64auth, 'base64').toString().split(':');
    if (login && password && login === ADMIN_USER && password === ADMIN_PASS) return next();
    res.set('WWW-Authenticate', 'Basic realm="Agony Admin"');
    res.status(401).send('Acesso negado.');
};

const MOD_KEYS = [
    "AGONY-9X4L-P2Q8-7V1M","AGONY-3T7W-K5B9-0J4N","AGONY-6R1Y-H8C2-4F7G","AGONY-2D5F-A9Z3-8B1Q",
    "AGONY-7M3K-4N6W-2E9R","AGONY-1P8S-6T4U-3H5J","AGONY-5G7D-1L9O-6C2V","AGONY-4H2J-8R5Y-1W3Z",
    "AGONY-8Z1C-3M7B-9K4X","AGONY-3V6N-5Q1F-2L8P","AGONY-9W2E-7R4T-5Y1U","AGONY-1K5B-9D2G-8F3M",
    "AGONY-6Q4A-2S7J-4V8C","AGONY-2M9F-6H1X-7Z5N","AGONY-7T3R-8L5K-1B4Q","AGONY-5J1U-4Y6W-9E2A",
    "AGONY-4C8V-1N3P-6T7R","AGONY-8F2X-9Q5M-3K1J","AGONY-3A7K-7W2Z-5U6H","AGONY-1E4Q-5B8C-4D9L",
    "AGONY-2R5T-8M1N-4W6P","AGONY-9A3D-7F2L-5K8V","AGONY-4Q6B-1H9C-3T7M","AGONY-8P2X-6Y4N-1Z9R",
    "AGONY-5L7G-3D8K-2F6U","AGONY-1C4V-9R6A-7N3E","AGONY-7N5K-2B9T-8H1Q","AGONY-3U8M-4E1R-6P5L",
    "AGONY-6Z2T-7V9N-3K1A","AGONY-9H5C-1P6U-4D8M","AGONY-2F7L-5K2X-9Y6B","AGONY-4W1N-8D3M-2V7P",
    "AGONY-8K6U-2A5L-6T9R","AGONY-1M9V-4P7E-3H2K","AGONY-5T3Q-9N1X-8C6V","AGONY-7X8C-6H2P-1A4M",
    "AGONY-3B6L-2R9U-7E1N","AGONY-9E1P-3V8Y-5T4D","AGONY-2Q4U-7M5A-9W1F","AGONY-6D8V-1K4X-2R6H",
    "AGONY-1W2T-5C7B-8N3P","AGONY-4N7R-8A1E-5M2K","AGONY-8Y3L-9D6P-1C7V","AGONY-5C1V-6X4N-3L8T",
    "AGONY-7V9F-2B5R-4U1Y","AGONY-3P6D-4T2H-7A9N","AGONY-9L4X-5W8K-6Q2C","AGONY-2A8N-1Y3V-9H5R",
    "AGONY-6R1M-7E9C-8B4X","AGONY-1T5U-3P6D-2L7V"
];

const PRO_KEYS = [
    "PRO-9X4L-P2Q8-7V1M","PRO-3T7W-K5B9-0J4N","PRO-6R1Y-H8C2-4F7G","PRO-2D5F-A9Z3-8B1Q",
    "PRO-7M3K-4N6W-2E9R","PRO-1P8S-6T4U-3H5J","PRO-5G7D-1L9O-6C2V","PRO-4H2J-8R5Y-1W3Z",
    "PRO-8Z1C-3M7B-9K4X","PRO-3V6N-5Q1F-2L8P","PRO-9W2E-7R4T-5Y1U","PRO-1K5B-9D2G-8F3M",
    "PRO-6Q4A-2S7J-4V8C","PRO-2M9F-6H1X-7Z5N","PRO-7T3R-8L5K-1B4Q","PRO-5J1U-4Y6W-9E2A",
    "PRO-4C8V-1N3P-6T7R","PRO-8F2X-9Q5M-3K1J","PRO-3A7K-7W2Z-5U6H","PRO-1E4Q-5B8C-4D9L",
    "PRO-2R5T-8M1N-4W6P","PRO-9A3D-7F2L-5K8V","PRO-4Q6B-1H9C-3T7M","PRO-8P2X-6Y4N-1Z9R",
    "PRO-5L7G-3D8K-2F6U","PRO-1C4V-9R6A-7N3E","PRO-7N5K-2B9T-8H1Q","PRO-3U8M-4E1R-6P5L",
    "PRO-6Z2T-7V9N-3K1A","PRO-9H5C-1P6U-4D8M","PRO-2F7L-5K2X-9Y6B","PRO-4W1N-8D3M-2V7P",
    "PRO-8K6U-2A5L-6T9R","PRO-1M9V-4P7E-3H2K","PRO-5T3Q-9N1X-8C6V","PRO-7X8C-6H2P-1A4M",
    "PRO-3B6L-2R9U-7E1N","PRO-9E1P-3V8Y-5T4D","PRO-2Q4U-7M5A-9W1F","PRO-6D8V-1K4X-2R6H",
    "PRO-1W2T-5C7B-8N3P","PRO-4N7R-8A1E-5M2K","PRO-8Y3L-9D6P-1C7V","PRO-5C1V-6X4N-3L8T",
    "PRO-7V9F-2B5R-4U1Y","PRO-3P6D-4T2H-7A9N","PRO-9L4X-5W8K-6Q2C","PRO-2A8N-1Y3V-9H5R",
    "PRO-6R1M-7E9C-8B4X","PRO-1T5U-3P6D-2L7V"
];

async function forceInsertKeys() {
    console.log("[SERVER] Forçando inserção de " + MOD_KEYS.length + " chaves MOD...");
    for (const k of MOD_KEYS) {
        await pool.query('INSERT INTO licenses (key) VALUES ($1) ON CONFLICT (key) DO NOTHING', [k]);
    }
    console.log("[SERVER] Forçando inserção de " + PRO_KEYS.length + " chaves PRO...");
    for (const k of PRO_KEYS) {
        await pool.query('INSERT INTO pro_licenses (key) VALUES ($1) ON CONFLICT (key) DO NOTHING', [k]);
    }
}

async function initDb() {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS licenses (
            key TEXT PRIMARY KEY,
            username TEXT,
            hwid TEXT,
            first_login BIGINT,
            last_login BIGINT,
            revoked INTEGER DEFAULT 0
        )
    `);
    await pool.query(`
        CREATE TABLE IF NOT EXISTS pro_licenses (
            key TEXT PRIMARY KEY,
            username TEXT,
            hwid TEXT,
            first_login BIGINT,
            last_login BIGINT,
            revoked INTEGER DEFAULT 0
        )
    `);
    await forceInsertKeys();
    const modCount = await pool.query('SELECT COUNT(*)::int AS c FROM licenses');
    const proCount = await pool.query('SELECT COUNT(*)::int AS c FROM pro_licenses');
    console.log("[SERVER] Postgres conectado com sucesso.");
    console.log("[SERVER] Total de chaves MOD no banco: " + modCount.rows[0].c);
    console.log("[SERVER] Total de chaves PRO no banco: " + proCount.rows[0].c);
}

app.get('/api/admin/force-keys', requireAdminAuth, async (req, res) => {
    try {
        await forceInsertKeys();
        const modCount = await pool.query('SELECT COUNT(*)::int AS c FROM licenses');
        const proCount = await pool.query('SELECT COUNT(*)::int AS c FROM pro_licenses');
        res.json({ message: "Chaves inseridas", modCount: modCount.rows[0].c, proCount: proCount.rows[0].c });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/login', async (req, res) => {
    const { username, key, hwid } = req.body;
    if (!username || !key || !hwid) return res.status(400).json({ error: "Dados incompletos" });
    const now = Date.now();
    try {
        const { rows } = await pool.query('SELECT * FROM licenses WHERE key = $1', [key]);
        const row = rows[0];
        if (!row) return res.status(401).json({ error: "Key inválida" });
        if (row.revoked === 1) return res.status(403).json({ error: "Key revogada" });

        if (row.hwid) {
            if (row.hwid === hwid && row.username === username) {
                await pool.query('UPDATE licenses SET last_login = $1 WHERE key = $2', [now, key]);
                return res.status(200).json({ message: "Login autorizado" });
            }
            return res.status(403).json({ error: "Key em uso em outro dispositivo" });
        }
        await pool.query(
            'UPDATE licenses SET username = $1, hwid = $2, first_login = $3, last_login = $4 WHERE key = $5',
            [username, hwid, now, now, key]
        );
        res.status(200).json({ message: "Key vinculada" });
    } catch (err) {
        res.status(500).json({ error: "Erro no banco" });
    }
});

app.post('/api/pro-login', async (req, res) => {
    const { username, key, hwid } = req.body;
    if (!username || !key || !hwid) return res.status(400).json({ error: "Dados incompletos" });
    const now = Date.now();
    try {
        const { rows } = await pool.query('SELECT * FROM pro_licenses WHERE key = $1', [key]);
        const row = rows[0];
        if (!row) return res.status(401).json({ error: "Chave PRO inválida" });
        if (row.revoked === 1) return res.status(403).json({ error: "Chave PRO revogada" });
        if (row.username && row.username !== username) {
            return res.status(403).json({ error: "Chave PRO pertence a outro usuário" });
        }
        await pool.query(
            'UPDATE pro_licenses SET username = $1, hwid = $2, first_login = COALESCE(first_login, $3), last_login = $4 WHERE key = $5',
            [username, hwid, now, now, key]
        );
        res.status(200).json({ message: "PRO autorizado" });
    } catch (err) {
        res.status(500).json({ error: "Erro ao validar PRO" });
    }
});

app.get('/api/admin/keys', requireAdminAuth, async (req, res) => {
    try {
        const { rows } = await pool.query('SELECT * FROM licenses ORDER BY key ASC');
        res.json(rows);
    } catch (err) {
        console.error("[SERVER] Erro ao listar MOD:", err);
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/admin/reset', requireAdminAuth, async (req, res) => {
    const { key } = req.body;
    try {
        await pool.query('UPDATE licenses SET username = NULL, hwid = NULL, first_login = NULL, last_login = NULL WHERE key = $1', [key]);
        res.json({ message: "Resetada" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/admin/revoke', requireAdminAuth, async (req, res) => {
    const { key, revoked } = req.body;
    try {
        await pool.query('UPDATE licenses SET revoked = $1 WHERE key = $2', [revoked ? 1 : 0, key]);
        res.json({ message: "OK" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/admin/pro-keys', requireAdminAuth, async (req, res) => {
    try {
        const { rows } = await pool.query('SELECT * FROM pro_licenses ORDER BY key ASC');
        res.json(rows);
    } catch (err) {
        console.error("[SERVER] Erro ao listar PRO:", err);
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/admin/pro-reset', requireAdminAuth, async (req, res) => {
    const { key } = req.body;
    try {
        await pool.query('UPDATE pro_licenses SET username = NULL, hwid = NULL, first_login = NULL, last_login = NULL WHERE key = $1', [key]);
        res.json({ message: "PRO resetada" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/admin/pro-revoke', requireAdminAuth, async (req, res) => {
    const { key, revoked } = req.body;
    try {
        await pool.query('UPDATE pro_licenses SET revoked = $1 WHERE key = $2', [revoked ? 1 : 0, key]);
        res.json({ message: "OK" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/admin', requireAdminAuth, (req, res) => {
    res.send(`
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Agony - Admin</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@400;600;700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
:root {
    --bg: #0b0708;
    --panel: #150a0c;
    --panel-2: #1c0f12;
    --line: #3a1217;
    --red: #e4283a;
    --red-dark: #8c1823;
    --red-glow: rgba(228, 40, 58, .35);
    --text: #f3e3e4;
    --muted: #9c7b7e;
    --green: #38d980;
    --amber: #f6b93b;
}
* { box-sizing: border-box; }
body {
    background:
        radial-gradient(1200px 500px at 50% -10%, rgba(228,40,58,.12), transparent 60%),
        var(--bg);
    color: var(--text);
    font-family: 'Inter', sans-serif;
    margin: 0;
    padding: 32px 20px 60px;
    min-height: 100vh;
}
.wrap { max-width: 1040px; margin: 0 auto; }
header { text-align: center; margin-bottom: 28px; }
h1 {
    font-family: 'Chakra Petch', sans-serif;
    font-size: 30px;
    font-weight: 700;
    letter-spacing: 3px;
    text-transform: uppercase;
    margin: 0 0 6px;
    background: linear-gradient(180deg, #ff5a6a, var(--red) 60%, var(--red-dark));
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    text-shadow: 0 0 30px var(--red-glow);
}
.subtitle { color: var(--muted); font-size: 13px; letter-spacing: 1px; text-transform: uppercase; }
#status {
    text-align: center;
    margin: 18px auto 24px;
    padding: 8px 18px;
    display: inline-block;
    width: 100%;
    color: var(--amber);
    font-size: 13px;
    font-weight: 600;
}
.card {
    background: linear-gradient(180deg, var(--panel), var(--panel-2));
    border: 1px solid var(--line);
    border-radius: 14px;
    padding: 20px;
    box-shadow: 0 20px 50px -20px rgba(0,0,0,.7);
}
.toolbar { display: flex; gap: 12px; margin-bottom: 16px; align-items: center; flex-wrap: wrap; }
.search {
    flex: 1;
    min-width: 220px;
    padding: 12px 14px;
    background: #0e0607;
    border: 1px solid var(--line);
    color: var(--text);
    border-radius: 8px;
    font-family: 'Inter', sans-serif;
    font-size: 13px;
    outline: none;
    transition: border-color .15s, box-shadow .15s;
}
.search:focus { border-color: var(--red); box-shadow: 0 0 0 3px var(--red-glow); }
.count-pill {
    font-family: 'Chakra Petch', sans-serif;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: .5px;
    color: var(--muted);
    padding: 10px 14px;
    border: 1px solid var(--line);
    border-radius: 8px;
    white-space: nowrap;
}
.table-scroll { overflow-x: auto; border-radius: 10px; border: 1px solid var(--line); }
table { width: 100%; border-collapse: collapse; min-width: 640px; }
th, td { padding: 13px 14px; text-align: left; font-size: 13px; }
thead th {
    background: #170a0c;
    color: var(--muted);
    font-family: 'Chakra Petch', sans-serif;
    font-size: 11px;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    border-bottom: 1px solid var(--line);
}
tbody tr { border-bottom: 1px solid #241114; transition: background .12s; }
tbody tr:last-child { border-bottom: none; }
tbody tr:hover { background: #201013; }
td strong { font-family: 'Chakra Petch', sans-serif; letter-spacing: .5px; }
.badge {
    padding: 4px 10px;
    border-radius: 999px;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: .5px;
    text-transform: uppercase;
    display: inline-block;
}
.badge-free { background: rgba(56,217,128,.15); color: var(--green); border: 1px solid rgba(56,217,128,.35); }
.badge-used { background: rgba(246,185,59,.15); color: var(--amber); border: 1px solid rgba(246,185,59,.35); }
.badge-revoked { background: rgba(228,40,58,.15); color: #ff6b78; border: 1px solid rgba(228,40,58,.4); }
button {
    padding: 7px 14px;
    cursor: pointer;
    border: none;
    border-radius: 6px;
    font-weight: 600;
    font-size: 11px;
    margin-right: 6px;
    font-family: 'Inter', sans-serif;
    transition: opacity .12s, transform .12s;
}
button:hover { opacity: .85; }
button:active { transform: scale(.97); }
.btn-reset { background: #2563eb; color: #fff; }
.btn-revoke { background: var(--red); color: #fff; }
.btn-unrevoke { background: var(--green); color: #06240f; }
.hwid { font-family: monospace; font-size: 11px; color: var(--muted); }
.empty-row td { text-align: center; color: #ff6b78; padding: 28px; }
</style>
</head>
<body>
<div class="wrap">
    <header>
        <h1>Painel de Licenças</h1>
        <div class="subtitle">Agony &middot; Administração</div>
    </header>
    <div id="status">Carregando...</div>
    <div class="card">
        <div class="toolbar">
            <input type="text" class="search" placeholder="Filtrar por key, usuário ou HWID..." oninput="filterTable(this.value)">
            <div class="count-pill" id="count-pill">0 chaves</div>
        </div>
        <div class="table-scroll">
            <table>
                <thead><tr><th>Key</th><th>Usuário</th><th>HWID</th><th>Status</th><th>Ações</th></tr></thead>
                <tbody id="mod-body"></tbody>
            </table>
        </div>
    </div>
</div>
<script>
function setStatus(msg) { document.getElementById('status').textContent = msg; }

function filterTable(query) {
    document.querySelectorAll('#mod-body tr').forEach(r => {
        r.style.display = r.textContent.toLowerCase().includes(query.toLowerCase()) ? '' : 'none';
    });
}

async function loadMod() {
    try {
        setStatus('Carregando chaves...');
        const res = await fetch('/api/admin/keys');
        if (!res.ok) { setStatus('Erro HTTP ' + res.status); return; }
        const keys = await res.json();
        setStatus('');
        document.getElementById('count-pill').textContent = keys.length + ' chave' + (keys.length === 1 ? '' : 's');
        const tbody = document.getElementById('mod-body');
        tbody.innerHTML = '';
        if (keys.length === 0) {
            tbody.innerHTML = '<tr class="empty-row"><td colspan="5">Banco vazio. Vá em /api/admin/force-keys</td></tr>';
            return;
        }
        keys.forEach(k => {
            const tr = document.createElement('tr');
            let status = k.revoked === 1 ? '<span class="badge badge-revoked">Revogada</span>'
                : k.hwid ? '<span class="badge badge-used">Em uso</span>'
                : '<span class="badge badge-free">Livre</span>';
            tr.innerHTML = '<td><strong>'+k.key+'</strong></td>'+
                '<td>'+(k.username||'-')+'</td>'+
                '<td class="hwid">'+(k.hwid ? k.hwid.substring(0,15)+'...' : '-')+'</td>'+
                '<td>'+status+'</td>'+
                '<td>'+
                '<button class="btn-reset" onclick="resetMod(\\''+k.key+'\\')">Resetar</button>'+
                (k.revoked === 1
                    ? '<button class="btn-unrevoke" onclick="revokeMod(\\''+k.key+'\\',false)">Reativar</button>'
                    : '<button class="btn-revoke" onclick="revokeMod(\\''+k.key+'\\',true)">Revogar</button>')+
                '</td>';
            tbody.appendChild(tr);
        });
    } catch (e) {
        console.error(e);
        setStatus('Erro ao carregar: ' + e.message);
    }
}

async function resetMod(key) {
    if (!confirm('Resetar key: ' + key + '?')) return;
    await fetch('/api/admin/reset', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({key})});
    loadMod();
}
async function revokeMod(key, revoked) {
    await fetch('/api/admin/revoke', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({key,revoked})});
    loadMod();
}

loadMod();
</script>
</body>
</html>
    `);
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, '0.0.0.0', () => {
    console.log('Servidor Agony na porta ' + PORT);
    initDb().catch((err) => console.error('[SERVER] Erro initDb:', err));
});
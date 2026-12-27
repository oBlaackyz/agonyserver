const fs = require('fs');
const path = require('path');
const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const ADMIN_USER = process.env.ADMIN_USER || "admin";
const ADMIN_PASS = process.env.ADMIN_PASS || "black411";

const requireAdminAuth = (req, res, next) => {
    const b64auth = (req.headers.authorization || '').split(' ')[1] || '';
    const [login, password] = Buffer.from(b64auth, 'base64').toString().split(':');
    if (login && password && login === ADMIN_USER && password === ADMIN_PASS) return next();
    res.set('WWW-Authenticate', 'Basic realm="Agony Admin"');
    res.status(401).send('Acesso negado.');
};

// Caminho compatível com Render (sem exigir volume /data)
const dbPath = process.env.DB_PATH || path.join(__dirname, 'agony.db');
fs.mkdirSync(path.dirname(dbPath), { recursive: true });
console.log("[SERVER] Abrindo banco em: " + dbPath);

const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error("[SERVER] ERRO ao abrir banco:", err);
    } else {
        console.log("[SERVER] Banco conectado com sucesso.");
    }
});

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

function forceInsertKeys() {
    console.log("[SERVER] Forçando inserção de " + MOD_KEYS.length + " chaves MOD...");
    MOD_KEYS.forEach(k => {
        db.run("INSERT OR IGNORE INTO licenses (key) VALUES (?)", [k], (err) => {
            if (err) console.error("Erro MOD:", err);
        });
    });
    console.log("[SERVER] Forçando inserção de " + PRO_KEYS.length + " chaves PRO...");
    PRO_KEYS.forEach(k => {
        db.run("INSERT OR IGNORE INTO pro_licenses (key) VALUES (?)", [k], (err) => {
            if (err) console.error("Erro PRO:", err);
        });
    });
}

db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS licenses (
        key TEXT PRIMARY KEY, username TEXT, hwid TEXT,
        first_login INTEGER, last_login INTEGER, revoked INTEGER DEFAULT 0
    )`, (err) => { if (err) console.error("Erro create licenses:", err); });

    db.run(`CREATE TABLE IF NOT EXISTS pro_licenses (
        key TEXT PRIMARY KEY, username TEXT, hwid TEXT,
        first_login INTEGER, last_login INTEGER, revoked INTEGER DEFAULT 0
    )`, (err) => { if (err) console.error("Erro create pro_licenses:", err); });

    forceInsertKeys();

    // Log de confirmação
    db.get("SELECT COUNT(*) as c FROM licenses", (err, row) => {
        if (err) console.error("Erro count licenses:", err);
        else console.log("[SERVER] Total de chaves MOD no banco: " + row.c);
    });
    db.get("SELECT COUNT(*) as c FROM pro_licenses", (err, row) => {
        if (err) console.error("Erro count pro:", err);
        else console.log("[SERVER] Total de chaves PRO no banco: " + row.c);
    });
});

// ============ ENDPOINT PARA FORÇAR CHAVES ============
app.get('/api/admin/force-keys', requireAdminAuth, (req, res) => {
    forceInsertKeys();
    setTimeout(() => {
        db.get("SELECT COUNT(*) as c FROM licenses", (err, row) => {
            const modCount = row ? row.c : -1;
            db.get("SELECT COUNT(*) as c FROM pro_licenses", (err2, row2) => {
                const proCount = row2 ? row2.c : -1;
                res.json({ message: "Chaves inseridas", modCount, proCount });
            });
        });
    }, 500);
});

// ============ LOGIN MOD ============
app.post('/api/login', (req, res) => {
    const { username, key, hwid } = req.body;
    if (!username || !key || !hwid) return res.status(400).json({ error: "Dados incompletos" });
    const now = Date.now();

    db.get("SELECT * FROM licenses WHERE key = ?", [key], (err, row) => {
        if (err) return res.status(500).json({ error: "Erro no banco" });
        if (!row) return res.status(401).json({ error: "Key inválida" });
        if (row.revoked === 1) return res.status(403).json({ error: "Key revogada" });

        if (row.hwid) {
            if (row.hwid === hwid && row.username === username) {
                db.run("UPDATE licenses SET last_login = ? WHERE key = ?", [now, key]);
                return res.status(200).json({ message: "Login autorizado" });
            }
            return res.status(403).json({ error: "Key em uso em outro dispositivo" });
        }
        db.run("UPDATE licenses SET username = ?, hwid = ?, first_login = ?, last_login = ? WHERE key = ?",
            [username, hwid, now, now, key],
            (err) => {
                if (err) return res.status(500).json({ error: "Erro ao vincular key" });
                res.status(200).json({ message: "Key vinculada" });
            });
    });
});

// ============ LOGIN PRO ============
app.post('/api/pro-login', (req, res) => {
    const { username, key, hwid } = req.body;
    if (!username || !key || !hwid) return res.status(400).json({ error: "Dados incompletos" });
    const now = Date.now();

    db.get("SELECT * FROM pro_licenses WHERE key = ?", [key], (err, row) => {
        if (err) return res.status(500).json({ error: "Erro no banco" });
        if (!row) return res.status(401).json({ error: "Chave PRO inválida" });
        if (row.revoked === 1) return res.status(403).json({ error: "Chave PRO revogada" });

        if (row.username && row.username !== username) {
            return res.status(403).json({ error: "Chave PRO pertence a outro usuário" });
        }

        db.run("UPDATE pro_licenses SET username = ?, hwid = ?, first_login = COALESCE(first_login, ?), last_login = ? WHERE key = ?",
            [username, hwid, now, now, key],
            (err) => {
                if (err) return res.status(500).json({ error: "Erro ao validar PRO" });
                res.status(200).json({ message: "PRO autorizado" });
            });
    });
});

// ============ ADMIN MOD ============
app.get('/api/admin/keys', requireAdminAuth, (req, res) => {
    db.all("SELECT * FROM licenses ORDER BY key ASC", [], (err, rows) => {
        if (err) {
            console.error("[SERVER] Erro ao listar MOD:", err);
            return res.status(500).json({ error: err.message });
        }
        console.log("[SERVER] Enviando " + rows.length + " chaves MOD para o admin.");
        res.json(rows);
    });
});

app.post('/api/admin/reset', requireAdminAuth, (req, res) => {
    const { key } = req.body;
    db.run("UPDATE licenses SET username = NULL, hwid = NULL, first_login = NULL, last_login = NULL WHERE key = ?", [key], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "Resetada" });
    });
});

app.post('/api/admin/revoke', requireAdminAuth, (req, res) => {
    const { key, revoked } = req.body;
    db.run("UPDATE licenses SET revoked = ? WHERE key = ?", [revoked ? 1 : 0, key], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "OK" });
    });
});

// ============ ADMIN PRO ============
app.get('/api/admin/pro-keys', requireAdminAuth, (req, res) => {
    db.all("SELECT * FROM pro_licenses ORDER BY key ASC", [], (err, rows) => {
        if (err) {
            console.error("[SERVER] Erro ao listar PRO:", err);
            return res.status(500).json({ error: err.message });
        }
        console.log("[SERVER] Enviando " + rows.length + " chaves PRO para o admin.");
        res.json(rows);
    });
});

app.post('/api/admin/pro-reset', requireAdminAuth, (req, res) => {
    const { key } = req.body;
    db.run("UPDATE pro_licenses SET username = NULL, hwid = NULL, first_login = NULL, last_login = NULL WHERE key = ?", [key], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "PRO resetada" });
    });
});

app.post('/api/admin/pro-revoke', requireAdminAuth, (req, res) => {
    const { key, revoked } = req.body;
    db.run("UPDATE pro_licenses SET revoked = ? WHERE key = ?", [revoked ? 1 : 0, key], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "OK" });
    });
});

// ============ PAINEL ADMIN ============
app.get('/admin', requireAdminAuth, (req, res) => {
    res.send(`
<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<title>Agony - Admin</title>
<style>
body { background:#0f0507; color:#fee2e2; font-family:'Segoe UI',sans-serif; margin:0; padding:20px; }
h1 { color:#dc2626; text-align:center; text-transform:uppercase; letter-spacing:2px; margin-bottom:20px; }
.tabs { display:flex; justify-content:center; margin-bottom:20px; gap:10px; }
.tab { padding:10px 24px; background:#190a0d; border:1px solid #3a1217; cursor:pointer; color:#9c7b7e; font-weight:bold; border-radius:6px; }
.tab.active { background:#7f1d1d; color:#fff; border-color:#dc2626; }
.tab-content { display:none; }
.tab-content.active { display:block; }
table { width:100%; border-collapse:collapse; background:#190a0d; }
th,td { padding:10px; text-align:left; border-bottom:1px solid #3a1217; font-size:13px; }
th { background:#7f1d1d; color:white; }
tr:hover { background:#241114; }
.badge { padding:3px 8px; border-radius:4px; font-size:11px; font-weight:bold; }
.badge-free { background:#4ade80; color:#000; }
.badge-used { background:#fbbf24; color:#000; }
.badge-revoked { background:#ef4444; color:#fff; }
button { padding:5px 10px; cursor:pointer; border:none; border-radius:4px; font-weight:bold; margin-right:4px; font-size:12px; }
.btn-reset { background:#3b82f6; color:white; }
.btn-revoke { background:#dc2626; color:white; }
.btn-unrevoke { background:#4ade80; color:#000; }
button:hover { opacity:0.8; }
.hwid { font-family:monospace; font-size:11px; color:#9c7b7e; }
.search { width:100%; padding:10px; margin-bottom:15px; background:#190a0d; border:1px solid #3a1217; color:#fee2e2; border-radius:6px; box-sizing:border-box; }
#status { text-align:center; padding:10px; color:#fbbf24; }
</style>
</head>
<body>
<h1>Painel de Licenças - Agony</h1>
<div id="status">Carregando...</div>
<div class="tabs">
    <div class="tab active" onclick="switchTab('mod')">Licenças do Mod</div>
    <div class="tab" onclick="switchTab('pro')">Licenças PRO</div>
</div>
<div id="mod" class="tab-content active">
    <input type="text" class="search" placeholder="Filtrar..." oninput="filterTable('mod',this.value)">
    <table>
        <thead><tr><th>Key</th><th>Usuário</th><th>HWID</th><th>Status</th><th>Ações</th></tr></thead>
        <tbody id="mod-body"></tbody>
    </table>
</div>
<div id="pro" class="tab-content">
    <input type="text" class="search" placeholder="Filtrar..." oninput="filterTable('pro',this.value)">
    <table>
        <thead><tr><th>Key</th><th>Usuário</th><th>HWID</th><th>Status</th><th>Ações</th></tr></thead>
        <tbody id="pro-body"></tbody>
    </table>
</div>
<script>
function setStatus(msg) { document.getElementById('status').textContent = msg; }

function switchTab(name) {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab')[name === 'mod' ? 0 : 1].classList.add('active');
    document.getElementById(name).classList.add('active');
    if (name === 'mod') loadMod(); else loadPro();
}

function filterTable(id, query) {
    document.querySelectorAll('#' + id + '-body tr').forEach(r => {
        r.style.display = r.textContent.toLowerCase().includes(query.toLowerCase()) ? '' : 'none';
    });
}

async function loadMod() {
    try {
        setStatus('Carregando chaves MOD...');
        const res = await fetch('/api/admin/keys');
        if (!res.ok) { setStatus('Erro HTTP ' + res.status); return; }
        const keys = await res.json();
        setStatus('MOD: ' + keys.length + ' chaves');
        const tbody = document.getElementById('mod-body');
        tbody.innerHTML = '';
        if (keys.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:#ef4444;">Banco vazio. Vá em /api/admin/force-keys</td></tr>';
            return;
        }
        keys.forEach(k => {
            const tr = document.createElement('tr');
            let status = k.revoked === 1 ? '<span class="badge badge-revoked">REVOGADA</span>'
                : k.hwid ? '<span class="badge badge-used">EM USO</span>'
                : '<span class="badge badge-free">LIVRE</span>';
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
        setStatus('Erro ao carregar MOD: ' + e.message);
    }
}

async function loadPro() {
    try {
        setStatus('Carregando chaves PRO...');
        const res = await fetch('/api/admin/pro-keys');
        if (!res.ok) { setStatus('Erro HTTP ' + res.status); return; }
        const keys = await res.json();
        setStatus('PRO: ' + keys.length + ' chaves');
        const tbody = document.getElementById('pro-body');
        tbody.innerHTML = '';
        if (keys.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:#ef4444;">Banco vazio. Vá em /api/admin/force-keys</td></tr>';
            return;
        }
        keys.forEach(k => {
            const tr = document.createElement('tr');
            let status = k.revoked === 1 ? '<span class="badge badge-revoked">REVOGADA</span>'
                : k.hwid ? '<span class="badge badge-used">EM USO</span>'
                : '<span class="badge badge-free">LIVRE</span>';
            tr.innerHTML = '<td><strong>'+k.key+'</strong></td>'+
                '<td>'+(k.username||'-')+'</td>'+
                '<td class="hwid">'+(k.hwid ? k.hwid.substring(0,15)+'...' : '-')+'</td>'+
                '<td>'+status+'</td>'+
                '<td>'+
                '<button class="btn-reset" onclick="resetPro(\\''+k.key+'\\')">Resetar</button>'+
                (k.revoked === 1
                    ? '<button class="btn-unrevoke" onclick="revokePro(\\''+k.key+'\\',false)">Reativar</button>'
                    : '<button class="btn-revoke" onclick="revokePro(\\''+k.key+'\\',true)">Revogar</button>')+
                '</td>';
            tbody.appendChild(tr);
        });
    } catch (e) {
        console.error(e);
        setStatus('Erro ao carregar PRO: ' + e.message);
    }
}

async function resetMod(key) {
    if (!confirm('Resetar key do mod: ' + key + '?')) return;
    await fetch('/api/admin/reset', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({key})});
    loadMod();
}
async function revokeMod(key, revoked) {
    await fetch('/api/admin/revoke', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({key,revoked})});
    loadMod();
}
async function resetPro(key) {
    if (!confirm('Resetar key PRO: ' + key + '?')) return;
    await fetch('/api/admin/pro-reset', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({key})});
    loadPro();
}
async function revokePro(key, revoked) {
    await fetch('/api/admin/pro-revoke', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({key,revoked})});
    loadPro();
}

loadMod();
</script>
</body>
</html>
    `);
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, "0.0.0.0", () => console.log("Servidor Agony na porta " + PORT));

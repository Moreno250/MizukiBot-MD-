// Atalhos da OrbitalApis (site e key vêm do dono/settings.json: API_KIMORI_URL e APIKEY_KIMORI).
// Lê o settings toda vez (com cache curto), então trocar a key com o setkey já vale sem reiniciar.
const fs = require('fs');
const path = require('path');
const axios = require('axios');
const FormData = require('form-data');

const SETTINGS = path.join(__dirname, '..', 'dono', 'settings.json');
let cache = null;
let cacheAt = 0;

function conf() {
  if (!cache || Date.now() - cacheAt > 10000) {
    try { cache = JSON.parse(fs.readFileSync(SETTINGS, 'utf8')); } catch { cache = cache || {}; }
    cacheAt = Date.now();
  }
  const base = String(cache.API_KIMORI_URL || global.API_KIMORI_URL || 'https://beta-api.orbitalcode.online').replace(/\/+$/, '');
  const key = cache.APIKEY_KIMORI || global.APIKEY_KIMORI || '';
  return { base, key };
}

// orbUrl('/api/canvas/ping', { latencia: 20 }) → link completo com a apikey
function orbUrl(rota, params = {}) {
  const { base, key } = conf();
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) if (v !== undefined && v !== null && v !== '') qs.set(k, String(v));
  qs.set('apikey', key);
  return `${base}${rota.startsWith('/') ? '' : '/'}${rota}?${qs}`;
}

// GET que devolve JSON. Erro da API vira exceção com a mensagem dela.
async function orbJson(rota, params = {}, { timeout = 120000 } = {}) {
  const { data } = await axios.get(orbUrl(rota, params), { timeout, validateStatus: () => true });
  if (!data || data.success === false || data.error) {
    throw new Error((data && (data.message || data.error)) || `OrbitalApis não respondeu (${rota})`);
  }
  return data;
}

// GET que devolve arquivo (imagem, figurinha...) em Buffer.
async function orbBuffer(rota, params = {}, { timeout = 120000 } = {}) {
  const res = await axios.get(orbUrl(rota, params), { responseType: 'arraybuffer', timeout, validateStatus: () => true });
  const type = String(res.headers['content-type'] || '');
  if (res.status >= 400 || type.includes('json')) {
    let msg = `OrbitalApis respondeu ${res.status} (${rota})`;
    try { const j = JSON.parse(Buffer.from(res.data).toString()); msg = j.message || j.error || msg; } catch {}
    throw new Error(msg);
  }
  return Buffer.from(res.data);
}

// Sobe um arquivo e devolve o link público (rota /api/upload/catbox da OrbitalApis).
async function orbUpload(buffer, fileName = 'arquivo.bin') {
  const form = new FormData();
  form.append('file', buffer, { filename: fileName, contentType: 'application/octet-stream' });
  const { data } = await axios.post(orbUrl('/api/upload/catbox'), form, {
    headers: form.getHeaders(), maxBodyLength: Infinity, maxContentLength: Infinity, timeout: 180000, validateStatus: () => true
  });
  if (!data || !data.url) throw new Error((data && (data.message || data.error)) || 'Falha no upload pela OrbitalApis');
  return data.url;
}

// Downloads de rede social pelo downloader universal da OrbitalApis (/api/download/<site>).
// Devolve no formato antigo que os comandos já liam: { success, data: { video, audio, titulo, descricao, medias } }
async function orbSocial(site, url, type = 'video') {
  const d = await orbJson(`/api/download/${site}`, { url, type }, { timeout: 330000 });
  const medias = d.medias || [];
  const visual = medias.find(m => m.type === 'video') || medias.find(m => m.type !== 'audio') || medias[0];
  const audio = medias.find(m => m.type === 'audio');
  return {
    success: true,
    data: {
      video: (type === 'audio' ? (audio || medias[0]) : visual)?.url || null,
      audio: audio?.url || null,
      titulo: d.title || '',
      descricao: d.title || '',
      autor: d.author || '',
      medias
    }
  };
}

module.exports = { orbUrl, orbJson, orbBuffer, orbUpload, orbSocial, orbConf: conf };

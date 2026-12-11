import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const root = process.cwd();
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const checks = [];
function check(label, condition, detail) {
  checks.push({ label, ok: Boolean(condition), detail });
}

const pkg = JSON.parse(read('package.json'));
const server = read('server.js');
const html = read('public/index.html');
const sw = read('public/sw.js');
const manifest = JSON.parse(read('public/manifest.json'));

check('Node.js 20 o superior', Number(String(pkg.engines?.node || '').match(/\d+/)?.[0] || 0) >= 20, 'El proyecto declara Node >=20.');
check('Sesiones protegidas en producción', server.includes("SESSION_SECRET.length < 32") && server.includes('httpOnly: true') && server.includes('secure: IS_PRODUCTION'), 'Se exige secreto robusto y cookie HTTP-only/secure.');
check('Contraseñas con hash', server.includes('bcrypt.hash(password, 12)') && server.includes('bcrypt.compare(password, row.password_hash)'), 'Registro e inicio usan bcrypt.');
check('Límites de solicitudes', server.includes('authLimiter') && server.includes('matchLimiter'), 'Se encontraron limitadores para autenticación y partidas.');
check('Escrituras API protegidas', server.includes("req.get('origin')") && server.includes("req.get('sec-fetch-site') === 'cross-site'") && server.includes('apiWriteLimiter'), 'Las escrituras rechazan orígenes cruzados y tienen límite global.');
check('Progreso diario limitado', server.includes("app.post('/api/daily/progress', requireAuth, matchLimiter"), 'El avance de misiones tiene límite de solicitudes.');
check('API no almacenable', server.includes("Cache-Control', 'no-store, private") && server.includes("Vary', 'Cookie"), 'Las respuestas API evitan cachés compartidas.');
check('Health check de base de datos', server.includes("app.get('/api/health'") && server.includes('SELECT 1'), 'La disponibilidad incluye una consulta a PostgreSQL.');
check('HTML del juego presente', html.includes('name="ssi-build"') && html.includes('id="gameCanvas"'), 'El shell contiene sus marcadores de versión y canvas.');
check('PWA configurada', html.includes('./manifest.json') && html.includes("navigator.serviceWorker.register('./sw.js'"), 'Manifest y Service Worker enlazados.');
check('Manifest con alcance coherente', manifest.scope === './' && manifest.start_url.startsWith('./'), 'start_url y scope son relativos a la app.');
check('Shell offline cacheado', sw.includes("'./index.html'") && sw.includes("'./manifest.json'") && sw.includes('request.mode === \'navigate\''), 'El Service Worker incluye el HTML y navegación offline.');
check('La caché no sustituye el shell por HTML genérico', sw.includes('name="ssi-build"') && sw.includes('id="gameCanvas"'), 'Solo acepta HTML que contiene los marcadores del juego.');
check('Cola offline persistente', html.includes("indexedDB.open('super-smash-island-offline',1)") && html.includes("createObjectStore('events'") && html.includes("createObjectStore('profiles'"), 'La cola de eventos y el perfil local usan IndexedDB.');
check('Respaldo offline del perfil completo', html.includes('gems: Math.max(0, Number(profile.gems) || 0)') && html.includes('streakCycleStartDate:profile.streakCycleStartDate'), 'El perfil local conserva gemas y datos de racha.');
check('Perfil de nube respaldado localmente', html.includes('this.saveOfflineProfile(this.currentUser.username,this.currentUser)'), 'Cada perfil recibido de la nube se respalda en el dispositivo.');
check('Migración de cola offline anterior', html.includes('localStorage.removeItem(legacyKey)') && html.includes('store.put({key:username+\':\'+event.id'), 'Los eventos guardados en la versión anterior se migran a IndexedDB.');
check('No se descartan eventos offline rechazados', html.includes('if(bad.size||(!ok.size&&!bad.size))break;') && html.includes('await this.removeOfflineEvents([...ok])'), 'Solo se eliminan de la cola los eventos confirmados por el servidor.');

let failed = 0;
for (const item of checks) {
  const status = item.ok ? 'OK' : 'FALLO';
  console.log(`[${status}] ${item.label}: ${item.detail}`);
  if (!item.ok) failed++;
}
console.log(`\nResultado: ${checks.length - failed}/${checks.length} comprobaciones estáticas correctas.`);
if (failed) process.exitCode = 1;
else console.log('Nota: esto no sustituye las pruebas manuales de navegador, móvil y multijugador.');

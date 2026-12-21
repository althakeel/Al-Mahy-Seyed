// Run from the repository root with node scripts/migrate-webp.mjs.
// Conversion never deletes originals. Keep the manifest for safe incremental runs.
import fs from 'node:fs';
import path from 'node:path/posix';
import { createHash } from 'node:crypto';
import sharp from 'sharp';

const manifest = 'reports/webp-inventory.json';
const read = f => fs.readFileSync(f, 'utf8');
const hash = data => createHash('sha256').update(data).digest('hex');
const exists = fs.existsSync;
const save = (file, data) => {
  if (!exists(file) || read(file) !== data) fs.writeFileSync(file, data);
};
const excluded = /^(?:\.git|\.next|node_modules|out|dist|build|coverage|reports|\.cache|\.turbo|tmp|temp|backups?|__tests__|test-results|playwright-report)$/i;
function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const file = path.join(dir, entry.name);
    if (entry.isSymbolicLink() || excluded.test(entry.name)) return [];
    return entry.isDirectory() ? walk(file) : [file];
  });
}
const files = walk('.').sort();
const images = files.filter(f => /\.(png|jpe?g)$/i.test(f));
const records = new Map((exists(manifest) ? JSON.parse(read(manifest)) : []).map(r => [r.original, r]));
const duplicates = new Map();
const destinations = new Set();
for (const r of records.values()) {
  if (!r.webpHash) continue;
  if (!exists(r.destination) || hash(fs.readFileSync(r.destination)) !== r.webpHash)
    throw Error('Missing or changed output: ' + r.destination);
  destinations.add(r.destination.toLowerCase());
  if (!r.duplicateOf) duplicates.set(r.sha256, r.original);
}
fs.mkdirSync('reports', {recursive:true});
const rows = () => [...records.values()].sort((a,b) => a.original.localeCompare(b.original, 'en'));
const checkpoint = () => save(manifest, JSON.stringify(rows(), null, 2) + '\n');
const extension = /\.(png|jpe?g)$/i;
for (const original of images) {
  const buffer = fs.readFileSync(original);
  const sha256 = hash(buffer);
  const old = records.get(original);
  if (old?.webpHash) {
    if (old.sha256 !== sha256) throw Error('Changed original: ' + original);
    continue;
  }
  const r = { original, bytes: buffer.length, sha256, destination: original.replace(extension,'.webp'), references:old?.references ?? [] };
  records.set(original,r);
  if (!buffer.length) { r.status = 'Empty; retained'; continue; }
  let m;
  try { m = await sharp(buffer).metadata(); }
  catch { r.status = 'Invalid; retained'; continue; }
  Object.assign(r, { format:m.format, width:m.width, height:m.height, alpha:m.hasAlpha, orientation:m.orientation ?? 1 });
  if (duplicates.has(sha256)) r.duplicateOf = duplicates.get(sha256);
  else duplicates.set(sha256,original);
  if (/^src\/app\/Favicon\.png$/i.test(original) || m.pages > 1) {
    r.status = 'Compatibility; retained';
    continue;
  }
  // Prefer the live PNG over the unused JPEG when they share a basename.
  if (exists(r.destination) || destinations.has(r.destination.toLowerCase()) ||
      (/\.jpe?g$/i.test(original) && exists(original.replace(extension,'.png')))) {
    r.collision = true;
    r.destination = path.join(path.dirname(original), 'from-' + path.extname(original).slice(1).toLowerCase(),path.basename(r.destination));
  }
  if (exists(r.destination) || destinations.has(r.destination.toLowerCase())) throw Error('Collision: '+r.destination);
  const graphic = /\/logos?\/|whatsapp/i.test(original) || (m.format === 'png' && /\/blogs\//.test(original));
  const encode = options => sharp(buffer).autoOrient().webp({effort:5,alphaQuality:100,...options}).toBuffer();
  r.encoding = graphic ? 'lossless' : 'q85';
  let data = await encode(graphic ? {lossless:true} : {quality:85,smartSubsample:true});
  if (data.length > buffer.length) {
    const alt = await encode(graphic ? {lossless:true,effort:6} : {quality:82,smartSubsample:true});
    r.trial = 'initial '+data.length+'; '+(graphic?'effort6':'q82')+' '+alt.length;
    if (alt.length < data.length) {
      data = alt;
      r.encoding = graphic ? 'lossless effort6' : 'q82';
    }
  }
  const out = await sharp(data).metadata();
  const {width,height} = m.autoOrient ?? m;
  if (out.format !== 'webp' || out.width !== width || out.height !== height) throw Error(original);
  // Decode the full file and check opacity values, including fully opaque alpha channels.
  const alpha = src => sharp(src).autoOrient().ensureAlpha().extractChannel('alpha').raw().toBuffer();
  if (!(await alpha(buffer)).equals(await alpha(data))) throw Error('Alpha mismatch: '+original);
  fs.mkdirSync(path.dirname(r.destination),{recursive:true});
  fs.writeFileSync(r.destination,data,{flag:'wx'});
  destinations.add(r.destination.toLowerCase());
  Object.assign(r,{webpBytes:data.length,webpHash:hash(data),saving:r.bytes-data.length,status:'Converted'});
  checkpoint();
}

const logoFiles = new Set(['ClientLogosMarquee.tsx','OurClientsGrid.tsx','existing-client-logo-names.ts']);
const sources = files.filter(f => /\.(?:[cm]?[jt]sx?|s?css|json|webmanifest|html|md)$/i.test(f) &&
  !['scripts/migrate-webp.mjs','package-lock.json','src/lib/image-redirects.json'].includes(f));
function resolve(file, literal) {
  const value = decodeURIComponent(literal.replace(/\\u([\da-f]{4})/gi,(_,hex)=>String.fromCharCode(parseInt(hex,16))));
  if (value.startsWith('@/')) return 'src/'+value.slice(2);
  if (value.startsWith('/')) return 'public'+value;
  if (logoFiles.has(path.basename(file)) && !value.includes('/')) return 'public/assets/logos/'+value;
  return path.join(path.dirname(file),value);
}
for (const file of sources) {
  const text = read(file);
  const changed = text.split('\n').map((line,index) => line.replace(
    /(["'\x60]|\burl\()(\$\{baseUrl\})?([^"'\x60\n]*?\.(?:png|jpe?g))(?=["'\x60?#)]|$)/gi,
    (token, start, base, literal) => {
      if (/^(?:https?:|\/\/|data:)/i.test(literal)) return token;
      const record = records.get(resolve(file,literal));
      if (!record) return token;
      const location = file+':'+(index+1);
      if (!record.references.includes(location)) record.references.push(location);
      if (!record.webpHash) return token;
      const name = literal.replace(extension,'.webp');
      const slash = name.lastIndexOf('/')+1;
      const next = record.collision ? name.slice(0,slash)+path.basename(path.dirname(record.destination))+'/'+name.slice(slash) : name;
      return start+(base ?? '')+next;
    }
  )).join('\n');
  save(file,changed);
}
checkpoint();
const redirects = rows().filter(r=>r.webpHash && r.original.startsWith('public/'))
  .map(r=>[r.original.slice(6),r.destination.slice(6)]);
save('src/lib/image-redirects.json',JSON.stringify(Object.fromEntries(redirects),null,2)+'\n');
const columns = ['original','format','bytes','width','height','orientation','alpha','destination','webpBytes','saving','encoding','trial','collision','duplicateOf','references','status'];
const quote = value => '"'+String(value??'').replaceAll('"','""')+'"';
save('reports/webp-migration.csv','\uFEFF'+columns.join(',')+'\n'+rows().map(r=>columns.map(k=>quote(k==='references'?r.references.join('; '):r[k])).join(',')).join('\n')+'\n');
console.log('Inventory:', records.size, 'converted:',destinations.size,'public redirects:',redirects.length);

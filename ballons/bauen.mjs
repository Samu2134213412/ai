// Verschlüsselt geheim/hinterzimmer.html nach public/extra.js.
// Aufruf: node bauen.mjs figur1-figur2-figur3-figur4
// Figuren: hund schwert blume giraffe maus krone herz raupe (vier verschiedene)
import {readFileSync,writeFileSync} from 'node:fs';
import {pbkdf2Sync,randomBytes,createCipheriv} from 'node:crypto';
const alle=['hund','schwert','blume','giraffe','maus','krone','herz','raupe'],w=process.argv[2]??'',t=w.split('-');
if(t.length!==4||new Set(t).size!==4||t.some(x=>!alle.includes(x))){console.error('Vier verschiedene Figuren angeben: '+alle.join(', '));process.exit(1)}
const dir=new URL('.',import.meta.url),s=randomBytes(16),i=randomBytes(12),n=600000;
const c=createCipheriv('aes-256-gcm',pbkdf2Sync(w,s,n,32,'sha256'),i);
const d=Buffer.concat([c.update(readFileSync(new URL('geheim/hinterzimmer.html',dir))),c.final(),c.getAuthTag()]);
writeFileSync(new URL('public/extra.js',dir),`const EXTRA=${JSON.stringify({n,s:s.toString('base64'),i:i.toString('base64'),d:d.toString('base64')})};\n`);
console.log('public/extra.js geschrieben');

// Verschlüsselt die App-Daten (app-data-JSON) für die Web-Version.
// Aufruf: node verschluesseln.mjs <SCHLUESSEL_BASE64> <eingabe.json> <ausgabe.enc>
// Format: Base64( IV (12 Byte) | Geheimtext | GCM-Tag (16 Byte) ), AES-256-GCM.
import { createCipheriv, randomBytes } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
const [key64, inp, out] = process.argv.slice(2);
const key = Buffer.from(key64, 'base64');
if (key.length !== 32) { console.error('Schlüssel muss 32 Byte (Base64) sein'); process.exit(1); }
const text = readFileSync(inp, 'utf8'); JSON.parse(text);
const iv = randomBytes(12), c = createCipheriv('aes-256-gcm', key, iv);
const enc = Buffer.concat([c.update(text, 'utf8'), c.final()]);
writeFileSync(out, Buffer.concat([iv, enc, c.getAuthTag()]).toString('base64'));
console.log('ok', out, text.length, 'Zeichen');

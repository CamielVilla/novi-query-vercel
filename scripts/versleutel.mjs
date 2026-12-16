// Maakt een nieuwe versleutelde boodschap voor lib/geheim.ts.
// Gebruik: node scripts/versleutel.mjs "jouw-code" "Jouw geheime boodschap"
import {createCipheriv, randomBytes, scryptSync} from "node:crypto";

const [code, boodschap] = process.argv.slice(2);
if (!code || !boodschap) {
    console.error('Gebruik: node scripts/versleutel.mjs "jouw-code" "Jouw geheime boodschap"');
    process.exit(1);
}

const salt = randomBytes(16);
const iv = randomBytes(12);
const sleutel = scryptSync(code, salt, 32);
const cipher = createCipheriv("aes-256-gcm", sleutel, iv);
const data = Buffer.concat([cipher.update(boodschap, "utf8"), cipher.final()]);

console.log("Vervang VERSLEUTELD in lib/geheim.ts door:\n");
console.log(`const VERSLEUTELD = ${JSON.stringify({
    salt: salt.toString("base64"),
    iv: iv.toString("base64"),
    tag: cipher.getAuthTag().toString("base64"),
    data: data.toString("base64"),
}, null, 4)};`);

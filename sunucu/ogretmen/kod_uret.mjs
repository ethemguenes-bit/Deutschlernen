// Bir kişi için erişim kodu üretir: npm run kod -- ayse
// Kodu kişiye ver; sunucuya yalnız özeti (sha256) girer.
import { randomBytes, createHash } from 'node:crypto';
const ad = process.argv[2];
if (!/^[a-z0-9-]{1,20}$/.test(ad || '')) { console.error('Kullanım: npm run kod -- takma-ad   (küçük harf, rakam, tire; gerçek ad yazma)'); process.exit(1); }
const kod = randomBytes(16).toString('hex').match(/.{8}/g).join('-');
console.log(`Kişiye verilecek kod : ${kod}\nKODLAR içine eklenecek: "${ad}":"${createHash('sha256').update(kod).digest('hex')}"`);

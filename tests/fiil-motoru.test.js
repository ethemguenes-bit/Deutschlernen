// Fiil motoru testleri: node tests/fiil-motoru.test.js
const path = require('path');
global.window = globalThis;
require(path.join(__dirname, '../rehber/verben.js'));
require(path.join(__dirname, '../rehber/engine.js'));
const E = globalThis.VERB_ENGINE;
let fail = 0;
const eq = (name, got, exp) => { const ok = JSON.stringify(got) === JSON.stringify(exp); if (!ok) fail++; console.log(`${ok ? '✓' : '✗'} ${name}${ok ? '' : `\n   beklenen ${JSON.stringify(exp)}\n   gelen    ${JSON.stringify(got)}`}`); };
const c = s => E.conjugate(s);

// F01 dönüşlü özet
eq('sich freuen özet', c('sich freuen').stamm, ['freut sich', 'freute sich', 'hat sich gefreut']);
eq('sich(D) vor·stellen özet', c('sich(D) vor·stellen').stamm, ['stellt sich vor', 'stellte sich vor', 'hat sich vorgestellt']);
eq('sich an·ziehen Perfekt ich', c('sich an·ziehen').tenses['Perfekt'][0], 'habe mich angezogen');
// F02 spazieren gehen
eq('spazieren gehen özet', c('spazieren ·gehen[s]').stamm, ['geht spazieren', 'ging spazieren', 'ist spazieren gegangen']);
eq('spazieren gehen Futur', c('spazieren ·gehen[s]').tenses['Futur I'][0], 'werde spazieren gehen');
eq('spazieren gehen kalıp', c('spazieren ·gehen[s]').phrase, true);
eq('Fußball spielen kalıp', [c('Fußball ·spielen').phrase, c('Fußball ·spielen').stamm[2]], [true, 'hat Fußball gespielt']);
eq('an·rufen ayrılabilen (kalıp değil)', c('an·rufen').phrase, false);
// F03 möchten
eq('möchten yalnız Präsens', Object.keys(c('möchten').tenses), ['Präsens']);
eq('möchten Präsens', c('möchten').tenses['Präsens'], ['möchte', 'möchtest', 'möchte', 'möchten', 'möchtet', 'möchten']);
eq('möchten ich werde möchten yok', JSON.stringify(c('möchten').tenses).includes('werde möchten'), false);
// F04–F06, F11 haben/sein anlama göre
eq('frieren haben + iki anlam', [c('frieren').aux, c('frieren').both, c('frieren').auxEx.length], ['h', true, 2]);
eq('aus·ziehen[s] iki anlam', [c('aus·ziehen[s]').aux, c('aus·ziehen[s]').both], ['s', true]);
eq('biegen iki anlam', [c('biegen[s]').stamm[2], c('biegen[s]').both], ['ist gebogen', true]);
eq('fahren iki anlam', c('fahren').both, true);
eq('verfahren fahren notu almaz', c('verfahren').auxEx, null);
// F07 fiil türü
eq('türler', ['bringen', 'denken', 'kennen', 'nennen', 'wissen', 'gehen', 'sein', 'können', 'machen', 'verbringen'].map(x => c(x).kind),
  ['karma', 'karma', 'karma', 'karma', 'karma', 'güçlü', 'düzensiz', 'modal', 'zayıf', 'karma']);
// F08 Futur II
eq('Futur II sich freuen', c('sich freuen').tenses['Futur II'][2], 'wird sich gefreut haben');
eq('Futur II an·kommen', c('an·kommen[s]').tenses['Futur II'][2], 'wird angekommen sein');
// F09 hava fiilleri
eq('regnen yalnız es', [c('regnen').pron, c('regnen').tenses['Perfekt'], c('regnen').tenses['Imperativ'], c('regnen').stamm[2]], [['es'], ['hat geregnet'], undefined, 'es hat geregnet']);
eq('schneien Präsens', c('schneien').tenses['Präsens'], ['schneit']);
// F10 modal Perfekt bağımsız
eq('können Perfekt bağımsız', c('können').tenses['Perfekt'][0], 'habe gekonnt');
console.log(fail ? `\n${fail} test başarısız` : '\nBütün testler geçti');
process.exit(fail ? 1 : 0);

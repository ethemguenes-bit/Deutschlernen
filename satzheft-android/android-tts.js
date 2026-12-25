/* Satzheft Android: WebView'de olmayan speechSynthesis yerine Android TextToSpeech köprüsü. */
(function () {
  if (!window.SatzheftTTS || ('speechSynthesis' in window && window.speechSynthesis && window.speechSynthesis.getVoices)) return;
  var voice = { name: 'Android Deutsch', lang: 'de-DE', localService: true, default: true, voiceURI: 'android-de' };
  var q = [], cur = null, n = 0, map = {};
  function fire(u, type) { var e = { type: type, utterance: u, target: u }; try { if (typeof u['on' + type] === 'function') u['on' + type](e); (u._l[type] || []).forEach(function (f) { f(e); }); } catch (x) {} }
  function next() {
    if (cur || !q.length) { synth.speaking = !!cur; synth.pending = q.length > 0; return; }
    cur = q.shift(); var id = 'u' + (++n); map[id] = cur; synth.speaking = true; synth.pending = q.length > 0;
    window.SatzheftTTS.speak(id, String(cur.text || ''), +cur.rate || 1, +cur.pitch || 1);
  }
  window.__satzTtsEv = function (id, type) {
    var u = map[id]; if (!u) return;
    if (type === 'start') { fire(u, 'start'); return; }
    delete map[id]; if (cur === u) cur = null; fire(u, type === 'error' ? 'error' : 'end'); next();
  };
  function Utt(text) { this.text = text || ''; this.lang = 'de-DE'; this.rate = 1; this.pitch = 1; this.volume = 1; this.voice = null; this._l = {}; }
  Utt.prototype.addEventListener = function (t, f) { (this._l[t] = this._l[t] || []).push(f); };
  Utt.prototype.removeEventListener = function (t, f) { this._l[t] = (this._l[t] || []).filter(function (g) { return g !== f; }); };
  var synth = {
    speaking: false, pending: false, paused: false, onvoiceschanged: null,
    getVoices: function () { return [voice]; },
    speak: function (u) { q.push(u); next(); },
    cancel: function () { var all = q.concat(cur ? [cur] : []); q = []; cur = null; map = {}; window.SatzheftTTS.stop(); synth.speaking = false; synth.pending = false; all.forEach(function (u) { fire(u, 'error'); }); },
    pause: function () {}, resume: function () {},
    addEventListener: function () {}, removeEventListener: function () {}
  };
  window.SpeechSynthesisUtterance = Utt;
  try { Object.defineProperty(window, 'speechSynthesis', { value: synth, configurable: true }); } catch (e) { window.speechSynthesis = synth; }
})();

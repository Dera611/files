firebase.initializeApp(FIREBASE_CONFIG);
const db = firebase.database();
const ready = firebase.auth().signInAnonymously().then(c => c.user); // uid tetap di browser yang sama
const ALPH = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const newCode = () => Array.from({length:5}, () => ALPH[Math.floor(Math.random()*ALPH.length)]).join('');
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const JENIS_SOAL = {total:'Total belanja',kembalian:'Kembalian',diskon:'Diskon persen',potongan:'Potongan rupiah & banding promo',paket:'Beli 2 gratis 1 / paket',berat:'Konversi berat',volume:'Konversi volume',panjang:'Konversi panjang',untungrugi:'Untung & rugi',hargajual:'Menentukan harga jual',pembulatan:'Pembulatan harga',multiuang:'Bayar beberapa pecahan',pecahan:'Pecahan & persen',cerita:'Soal cerita dua langkah'};
const CSS = `body{font:20px/1.4 system-ui,sans-serif;margin:0;padding:16px;background:#fff7e0;color:#1a1a1a}
main{max-width:720px;margin:auto}h1{margin:.2em 0}
input,select,button{font:inherit;padding:14px;border-radius:12px;border:2px solid #333;margin:4px 0;max-width:100%}
input[type=text]{width:100%;box-sizing:border-box}
button{background:#d84315;color:#fff;border-color:#8a2a0b;font-weight:700;cursor:pointer;min-height:52px}
button.alt{background:#fff;color:#1a1a1a}button:focus-visible,input:focus-visible{outline:4px solid #0055cc}
.card{background:#fff;border:2px solid #333;border-radius:16px;padding:16px;margin:12px 0}
.err{color:#b00020;font-weight:700}.big{font-size:3em;letter-spacing:.15em;font-weight:900}
.dot{display:inline-block;width:14px;height:14px;border-radius:50%;background:#bbb;margin-right:8px}.dot.on{background:#1b8a2f}
.av{font-size:2em;border:3px solid transparent;background:#fff;color:inherit;min-height:0;padding:6px 10px}.av.sel{border-color:#0055cc}
.sw{width:44px;height:44px;border-radius:50%;padding:0;min-height:0}.sw.sel{outline:4px solid #0055cc}
label{display:block;margin:6px 0}`;

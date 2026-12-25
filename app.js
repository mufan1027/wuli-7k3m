
const REPORTS = window.REPORTS || {};
const QIMG = window.QIMG || {};
const code = document.getElementById('code');
const hint = document.getElementById('hint');
const box = document.getElementById('report');
const algo = document.getElementById('algo');
function show(c){
  c = String(c).trim();
  if (REPORTS[c]) {
    box.innerHTML = REPORTS[c];
    box.querySelectorAll('img[data-k]').forEach(function(im){ im.src = QIMG[im.getAttribute('data-k')] || ''; });
    box.classList.remove('empty');
    if (algo) algo.style.display = 'none';
    hint.textContent = '';
    code.value = c;
    window.scrollTo(0, 0);
    return true;
  }
  hint.textContent = '没找到考号后四位「' + c + '」的报告（本文件收的是 25、30 班 50 分及以下的 38 人，加上问卷登记的 8 人）。';
  return false;
}
function go(){
  let v = code.value.trim().replace(/\s+/g,'');
  if (!v) return;
  if (v.length > 4) v = v.slice(-4);
  show(v);
}
code.addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
document.getElementById('go').onclick = go;
document.getElementById('prn').onclick = () => window.print();

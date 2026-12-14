const $ = s => document.querySelector(s);
const revisions = document.querySelectorAll('.switch button');
for (const button of revisions) button.onclick = () => {
  const corrected = button.dataset.index === '1';
  revisions.forEach(b => b.setAttribute('aria-pressed', b === button));
  $('#price').textContent = corrected ? '£142.50' : '£142.51';
  $('.result').classList.toggle('ok', corrected);
  $('#status').textContent = corrected ? 'Matched · £342 draft' : 'On hold · +£0.01 per fan';
  $('#reason').textContent = corrected ? '£285 + £57 VAT. Awaiting human review.' : 'Sales needs a corrected purchase order.';
};
const films = document.querySelectorAll('[data-video]');
function play(e,link){
  if(e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  const frame = document.createElement('iframe');
  frame.title = link.querySelector('b').textContent;
  frame.src = 'https://www.youtube-nocookie.com/embed/' + link.dataset.video + '?autoplay=1&rel=0';
  frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
  frame.referrerPolicy='strict-origin-when-cross-origin';
  $('.screen').replaceChildren(frame);
  $('#external').href=link.href;
  films.forEach(f=>f.removeAttribute('aria-current'));
  link.setAttribute('aria-current','true');
  if (innerWidth<=920) $('.screen').scrollIntoView({block:'center'});
}
$('#poster').onclick=e=>play(e,films[0]);
films.forEach(f=>f.onclick=e=>play(e,f));
const inputs=Array.from(document.querySelectorAll('input'));
function calculate(){
  const [volume,minutes,rate]=inputs.map(i=>i.valueAsNumber);
  const hours=volume*minutes/60;
  const annual=hours*rate*12;
  if(inputs.some(i=>!(i.valueAsNumber>=0)) || !Number.isFinite(annual)){
    $('output').textContent='Enter a non-negative number in each field.';
    return;
  }
  const format=n=>n.toLocaleString('en-GB',{maximumFractionDigits:2});
  $('output').innerHTML='<strong>'+format(hours)+' hours</strong> per month <strong>£'+format(annual)+'</strong> annual capacity value';
}
inputs.forEach(i=>i.oninput=calculate);
calculate();

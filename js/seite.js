(function(){
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var taste=function(n,f){n.addEventListener('click',f);n.addEventListener('keydown',function(e){if(e.target===n&&(e.key==='Enter'||e.key===' ')){e.preventDefault();f(e)}})};
// Popups: jedes hat einen eigenen Namen (popup-planung, popup-revision ...)
var offen=null,vorher=null;
function zu(){if(!offen)return;offen.hidden=true;offen=null;if(vorher)vorher.focus({preventScroll:true});if(location.hash)history.replaceState(null,'',location.pathname+location.search)}
function auf(id,von){var p=document.getElementById('popup-'+id);if(!p)return false;zu();offen=p;vorher=von||null;p.hidden=false;p.querySelector('.popup__text').scrollTop=0;p.querySelector('.popup__zu').focus({preventScroll:true});history.replaceState(null,'','#'+id);return true}
$$('[data-popup]').forEach(function(b){taste(b,function(e){e.stopPropagation();auf(b.getAttribute('data-popup'),b)})});
$$('.popup__zu').forEach(function(b){b.addEventListener('click',zu)});
document.addEventListener('click',function(e){if(offen&&!e.target.closest('.popup__karte'))zu()});
document.addEventListener('keydown',function(e){if(!offen)return;if(e.key==='Escape')return zu();if(e.key==='Tab'){var f=$$('button,a[href]',offen),a=f[0],l=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();l.focus()}else if(!e.shiftKey&&document.activeElement===l){e.preventDefault();a.focus()}}});
if(location.hash)auf(location.hash.slice(1).replace(/[^a-z]/g,''));
// Aufklappen: immer eins offen, wie im Original
$$('.et_pb_accordion').forEach(function(k){var it=$$('.et_pb_toggle',k);it.forEach(function(b){taste(b.querySelector('.et_pb_toggle_title'),function(){it.forEach(function(x){var o=x===b;x.classList.toggle('et_pb_toggle_open',o);x.classList.toggle('et_pb_toggle_close',!o);x.querySelector('.et_pb_toggle_title').setAttribute('aria-expanded',o)})})})});
// Mobilmenue
$$('.et_mobile_nav_menu').forEach(function(w){var nav=w.querySelector('.mobile_nav'),q=w.closest('.et_pb_menu').querySelector('ul.et-menu'),bar=w.querySelector('.mobile_menu_bar');
 var ul=q.cloneNode(true);ul.removeAttribute('id');ul.className='et_mobile_menu';ul.style.display='none';nav.appendChild(ul);
 bar.setAttribute('role','button');bar.setAttribute('tabindex','0');bar.setAttribute('aria-label','Menü');bar.setAttribute('aria-expanded','false');
 function schalt(o){nav.classList.toggle('opened',o);nav.classList.toggle('closed',!o);ul.style.display=o?'block':'none';bar.setAttribute('aria-expanded',o)}
 taste(bar,function(e){e.stopPropagation();schalt(!nav.classList.contains('opened'))});ul.addEventListener('click',function(){schalt(false)});document.addEventListener('click',function(e){if(!w.contains(e.target))schalt(false)})});
// Kopfleiste bleibt oben
var kopf=document.querySelector('.et_pb_row_1_tb_header');
function leiste(){kopf.classList.toggle('et_pb_sticky',scrollY>0)}
addEventListener('scroll',leiste,{passive:true});leiste();
// Slider
$$('.et_pb_slider').forEach(function(h){var fo=$$('.et_pb_slide',h),i=0;h.classList.add('laeuft');var pk=[];
 function zeig(n){i=(n+fo.length)%fo.length;fo.forEach(function(f,k){f.classList.toggle('et-pb-active-slide',k===i)});pk.forEach(function(a,k){a.classList.toggle('et-pb-active-control',k===i)})}
 if(fo.length>1){var w=document.createElement('div');w.className='et-pb-slider-arrows';w.innerHTML='<a class="et-pb-arrow-prev" href="#" aria-label="Zurück"><span>Zurück</span></a><a class="et-pb-arrow-next" href="#" aria-label="Weiter"><span>Weiter</span></a>';h.appendChild(w);
  w.children[0].onclick=function(e){e.preventDefault();zeig(i-1)};w.children[1].onclick=function(e){e.preventDefault();zeig(i+1)};
  var c=document.createElement('div');c.className='et-pb-controllers';fo.forEach(function(_,k){var a=document.createElement('a');a.href='#';a.textContent=k+1;a.setAttribute('aria-label','Bild '+(k+1));a.onclick=function(e){e.preventDefault();zeig(k)};c.appendChild(a);pk.push(a)});h.appendChild(c);
  var x0=null;h.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});h.addEventListener('touchend',function(e){if(x0===null)return;var d=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(d)>50)zeig(i+(d<0?1:-1))},{passive:true})}
 zeig(0)});
// Nach oben
var top=document.querySelector('.nach-oben');addEventListener('scroll',function(){top.hidden=scrollY<800},{passive:true});top.addEventListener('click',function(){scrollTo({top:0,behavior:'smooth'})});
// Kontaktformular
var t0=Math.floor(Date.now()/1000);
$$('form.et_pb_contact_form').forEach(function(f){var m=f.closest('.et_pb_contact_form_container').querySelector('.et-pb-contact-message'),kn=f.querySelector('button');
 f.addEventListener('submit',function(e){e.preventDefault();var d=new URLSearchParams(new FormData(f));d.set('t0',t0);
  if(location.protocol==='file:'||/(^localhost|\.github\.io)$/.test(location.hostname)){m.textContent='Vorschau: Das Formular wird hier nicht gesendet.';return}
  kn.disabled=true;fetch('/astro/kontakt.php',{method:'POST',body:d}).then(function(r){return r.json()}).then(function(j){m.textContent=j.text;if(j.ok)f.reset()}).catch(function(){m.textContent='Senden fehlgeschlagen. Bitte schreiben Sie uns an office@arasti.de.'}).then(function(){kn.disabled=false})})});
})();

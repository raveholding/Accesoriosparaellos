/* ===== Frente de tienda editorial (2026-11-29) · se ejecuta dentro de la tienda pública, después de nl_store.js =====
   Inspirado en las plantillas de moda: barra de anuncios, encabezado con menú, portada grande, beneficios,
   categorías en tarjetas, «Los infaltables», banners de promoción, tienda con buscador y filtros, pie completo.
   Sólo reordena y suma presentación: el carrito, los filtros, la ficha, el Club y el pedido por WhatsApp son los de siempre.
   Textos configurables con window.FX (los pone el armado de cada comercio). */
(function(){
'use strict';
var F=Object.assign({
  kicker:'Nueva temporada',
  title:'Tu estilo,<br>en cada detalle',
  sub:'Elegí, sumá al carrito y te confirmamos stock, envío y pago por WhatsApp.',
  cta:'Comprar ahora',cta2:'Lo más vendido',
  best:'Los infaltables',bestSub:'Lo que más se llevan nuestros clientes',
  shop:'Tienda',shopSub:'Buscá por nombre o por el código del video',
  tag:'',ann:null,about:'',pays:['Efectivo','Transferencia','Débito','Crédito','Mercado Pago','QR']
},window.FX||{});
var RM=false;try{RM=window.matchMedia('(prefers-reduced-motion: reduce)').matches;}catch(e){}
function q1(s,r){return (r||document).querySelector(s);}
function qa(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c];});}
function cat(){try{return window.parent.RAVE_API.catalog();}catch(e){return null;}}
function nl(){var c=cat();return (c&&c.nl)||{};}
function info(){return nl().info||{};}
function brand(){var t=q1('#ap-title');return t?t.textContent.trim():((q1('#brand-title')||{}).textContent||'').trim();}
function scrollTo(el){if(!el)return;var y=el.getBoundingClientRect().top+window.pageYOffset-70;window.scrollTo({top:y,behavior:RM?'auto':'smooth'});}
function waHref(txt){var w=String(info().wa||nl().wa||'').replace(/\D/g,'');if(!w)return '';return 'https://wa.me/'+w+(txt?'?text='+encodeURIComponent(txt):'');}
function money(n){return '$ '+Math.round(n).toLocaleString('es-AR');}
var IC={
  truck:'<svg viewBox="0 0 24 24"><path d="M3 6h11v9H3zM14 9h4l3 3v3h-7z"/><circle cx="7" cy="17" r="1.8"/><circle cx="17" cy="17" r="1.8"/></svg>',
  card:'<svg viewBox="0 0 24 24"><rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h4"/></svg>',
  store:'<svg viewBox="0 0 24 24"><path d="M4 9l1.5-4h13L20 9M4 9h16v10H4zM9 19v-5h6v5"/></svg>',
  chat:'<svg viewBox="0 0 24 24"><path d="M4 18.5l1.2-3.6A7.5 7.5 0 1 1 8.6 18z"/><path d="M9 10.5h6M9 13.5h4"/></svg>',
  heart:'<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
  user:'<svg viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>',
  arrow:'<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  pin:'<svg viewBox="0 0 24 24"><path d="M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/></svg>',
  clock:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
  ig:'<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="4.5"/><circle cx="12" cy="12" r="3.6"/><circle cx="17" cy="7" r=".6"/></svg>',
  x:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>'};

/* ---- 0) piezas del menú base que no aplican a este rubro (FX.hide: selectores) ---- */
if(F.hide&&F.hide.length){var hs=document.createElement('style');hs.textContent=F.hide.join(',')+'{display:none!important}';(document.head||document.documentElement).appendChild(hs);}
/* ---- 1) siempre en modo claro: la tienda está diseñada en claro (el menú base arranca en oscuro) ---- */
function light(){var h=document.documentElement;if(h.getAttribute('data-theme')!=='light')h.setAttribute('data-theme','light');}
light();try{new MutationObserver(light).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});}catch(e){}

/* ---- 2) barra de anuncios (rota cada 4,5 s) ---- */
function annMsgs(){if(F.ann&&F.ann.length)return F.ann;var I=info(),d=nl(),L=[];if(F.annExtra)L.push(F.annExtra);
  if(I.ship)L.push(I.ship);if(d.welcome&&d.welcome.code)L.push(d.welcome.txt.replace(/ Ingresá.*$/,'')+' · código '+d.welcome.code);
  if(d.may&&d.may.length)L.push('Compra por mayor: desde '+money(d.may[0].min)+' −'+d.may[0].pct+' %');
  if(I.ship2)L.push(I.ship2+(I.addr?' · '+I.addr:''));if(!L.length)L.push('Pedí por WhatsApp y te confirmamos stock y envío');return L;}
function ensureAnn(head){if(q1('.fx-ann'))return;var L=annMsgs();var a=document.createElement('div');a.className='fx-ann';a.setAttribute('role','region');a.setAttribute('aria-label','Anuncios');
  a.innerHTML='<div class="fx-ann-t" aria-live="polite">'+esc(L[0])+'</div>';head.parentNode.insertBefore(a,head);
  if(L.length>1&&!RM){var i=0,t=q1('.fx-ann-t',a);setInterval(function(){i=(i+1)%L.length;t.classList.add('out');setTimeout(function(){t.textContent=L[i];t.classList.remove('out');},280);},4500);}}

/* ---- 3) encabezado: menú de categorías (computadora) y accesos de favoritos / Club ---- */
function cats(){return qa('.ap-cat[data-c]').map(function(b){return{c:b.getAttribute('data-c'),n:(q1('.ap-cn',b)||b).textContent.trim()};});}
function goCat(c){var b=q1('.ap-cat[data-c="'+c+'"]')||q1('.ap-all');if(b)b.click();}
function ensureNav(head){if(q1('.fx-nav',head))return;var L=cats();if(!L.length)return;
  var n=document.createElement('nav');n.className='fx-nav';n.setAttribute('aria-label','Menú de la tienda');
  n.innerHTML='<button type="button" data-fx="shop">Tienda</button>'+L.slice(0,4).map(function(x){return '<button type="button" data-fxc="'+esc(x.c)+'">'+esc(x.n)+'</button>';}).join('')+(nl().may&&nl().may.length?'<button type="button" data-fx="may">Por mayor</button>':'<button type="button" data-fx="contact">Contacto</button>');
  var hi=q1('.ap-hi',head);head.insertBefore(n,hi);
  if(hi&&!q1('.fx-fav',hi)){var fv=document.createElement('button');fv.type='button';fv.className='ap-ib fx-fav';fv.setAttribute('aria-label','Mis favoritos');fv.title='Mis favoritos';fv.innerHTML=IC.heart;
    var cl=document.createElement('button');cl.type='button';cl.className='ap-ib fx-club';cl.setAttribute('aria-label','Club y mi tarjeta');cl.title='Club y mi tarjeta';cl.innerHTML=IC.user;
    var cb=q1('#ap-c',hi);hi.insertBefore(fv,cb);hi.insertBefore(cl,cb);
    fv.addEventListener('click',function(){var b=q1('.ap-nav [data-k="fav"]');if(b)b.click();});
    cl.addEventListener('click',function(){scrollTo(q1('#club-mini')||q1('.club-block'));});}
  n.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var c=b.getAttribute('data-fxc'),k=b.getAttribute('data-fx');
    if(c){goCat(c);return;}if(k==='shop'){goCat('all');scrollTo(q1('.fx-shop'));}else if(k==='may')scrollTo(q1('.ap-hero')||q1('.nl-may'));else if(k==='contact')scrollTo(q1('.fx-fcols')||q1('footer'));});}

/* ---- 4) portada ---- */
function artFrom(sel,n){var out=[],seen={};qa(sel).some(function(el){var s=q1('svg',el);if(!s)return false;var k=el.getAttribute('data-fam')||s.outerHTML.length;if(seen[k])return false;seen[k]=1;out.push(s.outerHTML);return out.length>=n;});return out;}
function ensureHero(){var h=q1('.fx-hero');if(h){if(!q1('.fx-hv svg',h))paintArt(h);return h;}
  h=document.createElement('section');h.className='fx-hero';h.setAttribute('aria-label','Portada');
  var tag=F.tag||(nl().welcome&&nl().welcome.code?'10 % OFF con '+nl().welcome.code:'');
  h.innerHTML='<div class="fx-hc"><span class="fx-k">'+esc(F.kicker)+'</span><h1>'+F.title+'</h1><p>'+esc(F.sub)+'</p><div class="fx-hb"><button type="button" class="fx-b1" data-go="shop">'+esc(F.cta)+IC.arrow+'</button><button type="button" class="fx-b2" data-go="best">'+esc(F.cta2)+'</button></div></div>'+
    '<div class="fx-hv" aria-hidden="true"><div class="fx-a a1"></div><div class="fx-a a2"></div><div class="fx-a a3"></div>'+(tag?'<span class="fx-tag">'+esc(tag)+'</span>':'')+'</div>';
  h.addEventListener('click',function(e){var b=e.target.closest('[data-go]');if(!b)return;var g=b.getAttribute('data-go');if(g==='shop'){goCat('all');scrollTo(q1('.fx-shop'));}else scrollTo(q1('.ap-best'));});
  paintArt(h);return h;}
function paintArt(h){var A=artFrom('.ap-best .nl-tile, .ap-best [data-fam]',3);if(A.length<3)A=A.concat(artFrom('.ap-cat',3-A.length));
  qa('.fx-a',h).forEach(function(d,i){if(A[i]&&!d.firstChild)d.innerHTML=A[i];});}

/* ---- 5) beneficios (datos reales del comercio cuando están cargados) ---- */
function ensureTrust(){var t=q1('.fx-trust');if(t)return t;var I=info();
  var L=[[IC.truck,I.ship?'Envíos':'Envíos a coordinar',I.ship?I.ship.replace(/^Envíos a domicilio por /,'Por '):'Te avisamos costo y demora'],
    [IC.card,'Medios de pago',I.pay||'Todos los medios de pago'],
    [IC.store,I.ship2?'Retiro en el local':'Compra protegida',I.ship2?(I.addr||'Sin cargo'):'Botón de arrepentimiento'],
    [IC.chat,'Atención por WhatsApp',I.hours?I.hours:'Te respondemos rápido']];
  t=document.createElement('section');t.className='fx-trust';t.setAttribute('aria-label','Beneficios');
  t.innerHTML=L.map(function(x){return '<div class="fx-ti"><span class="fx-tic">'+x[0]+'</span><span><b>'+esc(x[1])+'</b><small>'+esc(x[2])+'</small></span></div>';}).join('');return t;}

/* ---- 6) títulos de sección ---- */
function ensureShopHead(){var s=q1('.fx-shop');if(s)return s;s=document.createElement('div');s.className='fx-shop';s.id='tienda';
  s.innerHTML='<h2>'+esc(F.shop)+'</h2><p>'+esc(F.shopSub)+'</p>';return s;}
function retitle(){var b=q1('.ap-best .ap-sh h3');if(b&&!b.parentNode.classList.contains('fx-sht')){b.textContent=F.best;var w=document.createElement('div');w.className='fx-sht';b.parentNode.insertBefore(w,b);w.appendChild(b);var p=document.createElement('small');p.className='fx-sub';p.textContent=F.bestSub;w.appendChild(p);}
  var c=q1('.ap-cats .ap-sh h3');if(c&&c.textContent!=='Comprá por categoría')c.textContent='Comprá por categoría';}

/* ---- 7) pie completo ---- */
function ensureFoot(){var ft=q1('footer.v3-foot');if(!ft||q1('.fx-fcols',ft))return;var I=info(),L=cats(),b=brand();
  var soc=qa('.v3-soc a',ft).map(function(a){return '<a href="'+esc(a.href)+'" target="_blank" rel="noopener noreferrer">'+esc(a.getAttribute('aria-label')||a.title||a.textContent.trim()||'Red social')+'</a>';}).join('');
  var wa=waHref('¡Hola! Tengo una consulta desde la tienda online.');
  var d=document.createElement('div');d.className='fx-fcols';
  d.innerHTML='<div class="fx-fc fx-fb"><b class="fx-fbn">'+esc(b)+'</b><p>'+esc(F.about||((q1('.brand-sub')||{}).textContent||''))+'</p>'+(I.addr?'<p class="fx-fl">'+IC.pin+'<span>'+esc(I.addr)+(I.city?' · '+esc(I.city):'')+'</span></p>':'')+(I.hours?'<p class="fx-fl">'+IC.clock+'<span>'+esc(I.hours)+'</span></p>':'')+'</div>'+
   '<div class="fx-fc"><h4>Tienda</h4>'+L.map(function(x){return '<button type="button" data-fxc="'+esc(x.c)+'">'+esc(x.n)+'</button>';}).join('')+'<button type="button" data-fx="fav">Mis favoritos</button></div>'+
   '<div class="fx-fc"><h4>Ayuda</h4><button type="button" data-fx="how">Cómo comprar</button><button type="button" data-fx="ship">Envíos y retiro</button><button type="button" data-fx="pay">Medios de pago</button><button type="button" data-fx="legal">Términos, cambios y arrepentimiento</button></div>'+
   '<div class="fx-fc"><h4>Contacto</h4>'+(wa?'<a href="'+esc(wa)+'" target="_blank" rel="noopener noreferrer">WhatsApp</a>':'')+soc+(I.map?'<a href="'+esc(I.map)+'" target="_blank" rel="noopener noreferrer">Cómo llegar</a>':'')+'<button type="button" data-fx="club">Club y mi tarjeta</button></div>'+
   '';
  ft.insertBefore(d,ft.firstChild);fbot(ft,b);
  d.addEventListener('click',function(e){var x=e.target.closest('button');if(!x)return;var c=x.getAttribute('data-fxc'),k=x.getAttribute('data-fx');
    if(c){goCat(c);scrollTo(q1('.fx-shop'));return;}
    if(k==='fav'){var f=q1('.ap-nav [data-k="fav"]');f&&f.click();}else if(k==='club')scrollTo(q1('#club-mini')||q1('.club-block'));
    else if(k==='legal'){var l=qa('.v3-links a, .v3-links button',ft)[0];if(l)l.click();}
    else help(k);});}
/* cierre del pie: © + legales a la izquierda, idioma y acceso del equipo a la derecha, firma del desarrollador aparte (se mueven los mismos botones: no se pierde ninguna función) */
function fbot(ft,b){if(q1('.fx-fbot',ft))return;var bar=document.createElement('div');bar.className='fx-fbot';
  var l=document.createElement('div');l.className='fx-fb1';l.innerHTML='<span>© '+new Date().getFullYear()+' '+esc(b)+'</span>';var lk=q1('.v3-links',ft);if(lk)l.appendChild(lk);
  var r=document.createElement('div');r.className='fx-fb2';var lt=q1('.lang-toggle',ft),tm=q1('#team-access-btn',ft);if(lt)r.appendChild(lt);if(tm){tm.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="9.5" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/></svg>Acceso del equipo';r.appendChild(tm);}
  bar.appendChild(l);bar.appendChild(r);
  var note=qa('p.v3-small',ft).filter(function(p){return !p.hidden&&/impuestos/.test(p.textContent);})[0];if(note){note.classList.add('fx-note');note.textContent='Los precios publicados incluyen impuestos. El envío y el medio de pago se eligen al finalizar la compra.';}
  var dev=document.createElement('div');dev.className='fx-dev';var db=q1('.v3-dev',ft),vb=q1('.v3-vb',ft);
  if(db){db.innerHTML='<span class="fx-dm" aria-hidden="true">VB</span><span>Sitio y sistema por <b>Vincular Business</b></span>';db.setAttribute('aria-label','Desarrollado por Vincular Business · ver más');dev.appendChild(db);}
  if(vb){var as=qa('a',vb);vb.innerHTML='';as.forEach(function(a){vb.appendChild(a);});dev.appendChild(vb);}
  var fc=q1('.fx-fcols',ft);ft.insertBefore(bar,fc?fc.nextSibling:ft.firstChild);if(note)ft.insertBefore(note,bar);ft.appendChild(dev);}
function help(k){var I=info(),may=nl().may||[];var T={how:['Cómo comprar','<ol class="fx-steps"><li><b>Elegí</b> el producto, el color y la cantidad, y tocá «Agregar al carrito».</li><li><b>Tocá «Finalizar compra»</b> en el carrito y completá tus datos.</li><li><b>Elegí la entrega</b>: retiro sin cargo en el local o envío a domicilio o sucursal (lo calculamos con tu código postal).</li><li><b>Pagá</b> con Mercado Pago (tarjetas y cuotas), transferencia con descuento o en efectivo al retirar. Te llega el número de pedido para seguirlo.</li></ol><p>¿Preferís hablar con nosotros? También podés enviar el pedido por WhatsApp desde el carrito.</p>'+(may.length?'<p>¿Comprás para revender? Desde '+money(may[0].min)+' tenés precio por mayor (−'+may[0].pct+' %).</p>':'')],
    ship:['Envíos y retiro','<p>'+esc(I.ship||'Coordinamos el envío por WhatsApp.')+'</p>'+(I.ship2?'<p>'+esc(I.ship2)+(I.addr?': '+esc(I.addr):'')+(I.hours?' · '+esc(I.hours):'')+'.</p>':'')+'<p>El costo de envío se calcula con tu código postal al finalizar la compra.</p>'],
    pay:['Medios de pago','<p>'+esc(I.pay||'Todos los medios de pago')+':</p><p class="fx-fpay in">'+F.pays.map(function(p){return '<i>'+esc(p)+'</i>';}).join('')+'</p><p>Las promociones y el precio por mayor se aplican solos en el carrito.</p>']}[k];
  if(!T)return;var o=document.createElement('div');o.className='fx-ov';o.innerHTML='<div class="fx-md" role="dialog" aria-modal="true" aria-label="'+esc(T[0])+'"><button type="button" class="fx-x" aria-label="Cerrar">'+IC.x+'</button><h3>'+esc(T[0])+'</h3>'+T[1]+'</div>';
  var close=function(){o.remove();document.removeEventListener('keydown',kd);};var kd=function(e){if(e.key==='Escape')close();};
  o.addEventListener('click',function(e){if(e.target===o||e.target.closest('.fx-x'))close();});document.addEventListener('keydown',kd);document.body.appendChild(o);setTimeout(function(){var x=q1('.fx-x',o);x&&x.focus();},30);}

/* ---- 7b) carrito: mismo diseño que el frente, sin miniaturas rotas ni repetidas ----
   · sugerencias «¿Le sumás algo más?»: una por producto (no una por color), sin lo que ya está en el carrito, con su ilustración
   · «Envío a domicilio con seguimiento en vivo» aparece sólo si se elige «Envío local» (era un segundo bloque de envío) */
function tileArt(name){var t=qa('#catalogo-menu .nl-tile, .ap-best .nl-tile').filter(function(x){return x.textContent.indexOf(name)>=0&&q1('svg',x);})[0];return t?q1('svg',t).outerHTML:'';}
var cbusy=false;
function cartPolish(){var cp=q1('#cart-panel');if(!cp||cbusy)return;cbusy=true;
  try{var inCart={};qa('#cart-items .cp-name',cp).forEach(function(n){inCart[n.textContent.replace(/\s*\(.*$/,'').trim()]=1;});
    var seen={};qa('#xsell .xs-it',cp).forEach(function(it){var n=((q1('.xs-n',it)||{}).textContent||'').trim();
      if(!n||seen[n]||inCart[n]){it.hidden=true;return;}seen[n]=1;it.hidden=false;
      var im=q1('img',it);if(im&&!q1('.fx-xa',it)){var a=tileArt(n);if(a){var d=document.createElement('span');d.className='fx-xa';d.innerHTML=a;it.insertBefore(d,im);}}});
    var xs=q1('#xsell',cp);if(xs)xs.hidden=!qa('#xsell .xs-it',cp).some(function(x){return !x.hidden;});
    var m=q1('input[name=sh-m]:checked',cp);cp.classList.toggle('fx-local',!!m&&m.value==='local');
    var rh=q1('#rep-box .sh-h',cp);if(rh&&rh.textContent.indexOf('Seguimiento')<0)rh.textContent='📍 Seguimiento en vivo (opcional)';
    var s3=q1('.nl-steps span:nth-child(3)',cp);if(s3&&/WhatsApp/.test(s3.textContent)&&window.parent&&window.parent.nlChkCreate)s3.textContent='3 · Pago';
    /* resumen del carrito con el MISMO cálculo que el checkout (promos, por mayor y cupón): no hay dos totales distintos */
    var pv=null,PV=window.parent&&window.parent.nlChkPreview;if(PV){var L=qa('#cart-items .cp-item[data-pid]',cp).map(function(it){return{pid:it.getAttribute('data-pid'),qty:parseInt((q1('.cp-qty',it)||{}).textContent,10)||0};}).filter(function(l){return l.qty>0;});
      if(L.length){pv=PV({lines:L,coupon:((q1('#cp-coupon-in',cp)||{}).value||'').trim(),cp:'',ship:'',pay:''});if(pv&&pv.err)pv=null;}
      var cs=q1('.fx-csum',cp);if(!cs){cs=document.createElement('div');cs.className='fx-csum';var bb=q1('.cp-buttons',cp);if(bb)bb.parentNode.insertBefore(cs,bb);}
      cp.classList.toggle('fx-pv',!!pv);var mr=q1('#cp-may-row',cp);if(mr)mr.hidden=!!(pv&&/Precio mayorista/.test(mr.textContent));
      cs.innerHTML=pv?'<div class="fx-sr"><span>Subtotal</span><span>'+money(pv.sub)+'</span></div>'+(pv.promo?'<div class="fx-sr d"><span>'+esc(pv.promoTxt)+'</span><span>−'+money(pv.promo)+'</span></div>':'')+(pv.coupon&&!pv.coupon.err?'<div class="fx-sr d"><span>'+esc(pv.coupon.txt)+'</span><span>−'+money(pv.coupon.v)+'</span></div>':'')+'<div class="fx-sr fx-sm"><span>Envío y medio de pago</span><span>se eligen al finalizar</span></div>':'';}
    /* barra fija del carrito compacta: total + «Finalizar compra»; WhatsApp y vaciar como enlaces */
    var bs=q1('.cp-buttons',cp),tv=q1('#cp-total-val',cp);if(bs){var mt=q1('.fx-btot',bs);if(!mt){mt=document.createElement('div');mt.className='fx-btot';bs.insertBefore(mt,bs.firstChild);}
      mt.innerHTML='<span>Total</span><b>'+(pv?money(pv.total):esc(tv?tv.textContent:''))+'</b>';var lk=q1('.fx-blk',bs);if(!lk){lk=document.createElement('div');lk.className='fx-blk';bs.appendChild(lk);}
      ['#btn-send','#btn-clear'].forEach(function(id){var x=q1(id,bs);if(x&&x.parentNode!==lk)lk.appendChild(x);});var sd=q1('#btn-send',bs);if(sd&&sd.textContent!=='Pedir por WhatsApp')sd.textContent='Pedir por WhatsApp';}
    var cl=q1('#btn-close',cp);if(cl&&cl.textContent!=='Seguir comprando')cl.textContent='Seguir comprando';
    var cnt=q1('#cp-count',cp);if(cnt)cp.classList.toggle('fx-empty',/^0\b/.test(cnt.textContent.trim())||!qa('#cart-items .cp-item',cp).length);
  }catch(e){}
  cbusy=false;}
var ctm=0;function csoon(){clearTimeout(ctm);ctm=setTimeout(cartPolish,30);}
function cartWatch(){var cp=q1('#cart-panel');if(!cp||cp.__fx)return;cp.__fx=1;new MutationObserver(csoon).observe(cp,{childList:true,subtree:true});cp.addEventListener('change',csoon);cartPolish();}

/* ---- 8) orden de la página (idempotente: se vuelve a aplicar si la tienda se redibuja) ---- */
var busy=false;
function after(prev,el){if(prev&&el&&prev.nextElementSibling!==el)prev.parentNode.insertBefore(el,prev.nextSibling);}
function arrange(){if(busy)return;var sh=q1('.sheet'),head=q1('.ap-head'),tb=q1('#toolbar');if(!sh||!head||!tb||!q1('.ap-cats'))return;busy=true;
  try{ensureAnn(head);ensureNav(head);retitle();var wide=window.innerWidth>=900;
    var seq=[head,wide?null:tb,ensureHero(),ensureTrust(),q1('.ap-cats'),q1('.ap-best'),q1('.ap-hero'),q1('.ap-appc'),q1('.nl-tk'),ensureShopHead(),wide?tb:null,q1('.nl-me'),q1('.nl-tools')].filter(Boolean);
    for(var i=1;i<seq.length;i++)after(seq[i-1],seq[i]);
    var cm=q1('#catalogo-menu'),se=q1('#search-empty'),last=seq[seq.length-1];if(se)after(last,se);if(cm)after(se||last,cm);
    var hero=q1('.fx-hero');if(hero&&!q1('.fx-a svg',hero))paintArt(hero);
    ensureFoot();noAge();cartWatch();document.documentElement.classList.add('fx-on');}catch(e){try{console.warn('frente',e);}catch(x){}}
  busy=false;}
var tmr=0;function soon(){clearTimeout(tmr);tmr=setTimeout(arrange,40);}
/* sin venta restringida por edad: no se muestran los avisos de alcohol del menú base */
function footDup(){var fb=q1('footer.v3-foot .v3-fb');var d=fb&&fb.nextElementSibling;if(d&&d.tagName==='DIV'&&!d.className)d.hidden=true;}
function noAge(){footDup();if(!F.noAge)return;qa('footer .v3-small, .foot-legal').forEach(function(p){if(/menores de 18|under 18/i.test(p.textContent))p.hidden=true;});}
try{var mq=window.matchMedia('(min-width:900px)');(mq.addEventListener?mq.addEventListener('change',soon):mq.addListener(soon));}catch(e){}
function start(){arrange();var sh=q1('.sheet');if(sh)new MutationObserver(soon).observe(sh,{childList:true});setTimeout(arrange,600);setTimeout(arrange,1800);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(start,0);});else setTimeout(start,0);
})();

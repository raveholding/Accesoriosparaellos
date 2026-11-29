/* ===== Checkout online de la tienda (2026-11-29) =====
   «Finalizar compra» en el carrito → 1 Tus datos · 2 Entrega (retiro o envío cotizado por código postal) · 3 Pago
   (Mercado Pago, transferencia con descuento o efectivo al retirar) → pedido confirmado con número y seguimiento.
   Los precios, promociones, cupones, envíos y el stock los calcula el sistema (window.parent.nlChk*): la página sólo muestra.
   En la demo el pago con Mercado Pago se simula; en producción el botón abre el checkout oficial de Mercado Pago. */
(function(){
'use strict';
var P=window.parent;
function api(n){return P&&typeof P[n]==='function'?P[n]:null;}
if(!api('nlChkCreate'))return;
function q1(s,r){return (r||document).querySelector(s);}
function qa(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c];});}
function money(n){return '$ '+Math.round(n||0).toLocaleString('es-AR');}
var PROV=['Salta','Jujuy','Tucumán','Catamarca','Santiago del Estero','La Rioja','Córdoba','Buenos Aires','CABA','Santa Fe','Entre Ríos','Corrientes','Misiones','Chaco','Formosa','Mendoza','San Juan','San Luis','La Pampa','Neuquén','Río Negro','Chubut','Santa Cruz','Tierra del Fuego'];
var IC={lock:'<svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="9.5" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/></svg>',
 x:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',back:'<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
 ok:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M7.5 12.5l3 3 6-6.5"/></svg>',copy:'<svg viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg>',
 card:'<svg viewBox="0 0 24 24"><rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h4"/></svg>',bank:'<svg viewBox="0 0 24 24"><path d="M3 10l9-5 9 5M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/></svg>',
 cash:'<svg viewBox="0 0 24 24"><rect x="2.5" y="6.5" width="19" height="11" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6 9.5v5M18 9.5v5"/></svg>',
 store:'<svg viewBox="0 0 24 24"><path d="M4 9l1.5-4h13L20 9M4 9h16v10H4zM9 19v-5h6v5"/></svg>',truck:'<svg viewBox="0 0 24 24"><path d="M3 6h11v9H3zM14 9h4l3 3v3h-7z"/><circle cx="7" cy="17" r="1.8"/><circle cx="17" cy="17" r="1.8"/></svg>',
 box:'<svg viewBox="0 0 24 24"><path d="M3.5 7.5L12 3l8.5 4.5v9L12 21l-8.5-4.5z"/><path d="M3.5 7.5L12 12l8.5-4.5M12 12v9"/></svg>'};
var st=null,box=null,last=null;
function ls(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem('fx-co-'+k)||'null');localStorage.setItem('fx-co-'+k,JSON.stringify(v));}catch(e){return null;}}
function cartLines(){return qa('#cart-items .cp-item[data-pid]').map(function(it){return{pid:it.getAttribute('data-pid'),qty:parseInt((q1('.cp-qty',it)||{}).textContent,10)||0};}).filter(function(l){return l.qty>0;});}
function thumb(pid){if(st&&st.th&&st.th[pid])return st.th[pid];var it=q1('#cart-items .cp-item[data-pid="'+pid+'"] .ap-th svg');var h=it?it.outerHTML:'';if(st&&h){st.th=st.th||{};st.th[pid]=h;}return h;}
function cfg(){return api('nlChkCfg')()||{};}
function preview(){return api('nlChkPreview')({lines:st.lines,coupon:st.coupon,cp:st.cp,ship:st.ship,pay:st.pay});}
function waStore(){var I=(st&&st.cfg.info)||{};return String(I.wa||'').replace(/\D/g,'');}

/* ---- botón en el carrito ---- */
function ensureBtn(){var bs=q1('#cart-panel .cp-buttons');if(!bs||q1('#fx-pay',bs))return;var b=document.createElement('button');b.type='button';b.id='fx-pay';b.className='cp-btn fx-paybtn';
  b.innerHTML=IC.lock+'<span>Finalizar compra</span>';bs.insertBefore(b,bs.firstChild);var w=q1('#btn-send',bs);if(w){w.classList.add('fx-wa2');w.textContent='Pedir por WhatsApp';}
  b.addEventListener('click',open);}
function watch(){var cp=q1('#cart-panel');if(!cp){setTimeout(watch,500);return;}ensureBtn();new MutationObserver(function(){ensureBtn();}).observe(cp,{childList:true,subtree:true});}

/* ---- ventana ---- */
function open(){var L=cartLines();if(!L.length)return;var c=cfg();var b=ls('buyer')||{};
  st={step:1,lines:L,coupon:((q1('#cp-coupon-in')||{}).value||'').trim(),cp:ls('cp')||'',ship:'',pay:'',addr:ls('addr')||{},buyer:{name:b.name||'',email:b.email||'',phone:b.phone||'',dni:''},note:'',cfg:c,order:null,err:''};
  st.th={};L.forEach(function(l){thumb(l.pid);});var p=preview();if(p.coupon&&p.coupon.err){st.couponErr=p.coupon.err;st.coupon='';}
  if(!box){box=document.createElement('div');box.className='fx-co';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-labelledby','fx-co-t');document.body.appendChild(box);
   box.addEventListener('click',onClick);box.addEventListener('input',onInput);box.addEventListener('change',onInput);document.addEventListener('keydown',function(e){if(e.key==='Escape'&&box.classList.contains('on')&&!st.order)close();});}
  last=document.activeElement;box.classList.add('on');document.documentElement.classList.add('fx-co-open');var co=q1('#cart-overlay');if(co)co.style.display='none';render();}
function close(){box.classList.remove('on');document.documentElement.classList.remove('fx-co-open');if(st&&st.order){st=null;}else{var co=q1('#cart-overlay');if(co&&last&&last.id==='fx-pay')co.style.display='';}}
function stepsHTML(){var S=['Tus datos','Entrega','Pago'];var cur=st.order&&st.order.done?4:(typeof st.step==='number'?st.step:3);return '<ol class="fx-cos" aria-label="Pasos de la compra">'+S.map(function(t,i){var n=i+1;return '<li class="'+(n<cur?'done':n===cur?'on':'')+'"'+(n===cur?' aria-current="step"':'')+'><span>'+(n<cur?'✓':n)+'</span>'+t+'</li>';}).join('')+'</ol>';}
function sumHTML(p){if(!p||p.err)return '';var rows='';
  rows+=p.lines.map(function(l){return '<div class="fx-sl"><span class="fx-st">'+thumb(l.pid)+'<i>'+l.qty+'</i></span><span class="fx-sn">'+esc(l.name)+'</span><b>'+money(l.total)+'</b></div>';}).join('');
  var t='<div class="fx-sr"><span>Subtotal</span><span>'+money(p.sub)+'</span></div>';
  if(p.promo)t+='<div class="fx-sr d"><span>'+esc(p.promoTxt||'Promoción')+'</span><span>−'+money(p.promo)+'</span></div>';
  if(p.coupon&&!p.coupon.err)t+='<div class="fx-sr d"><span>'+esc(p.coupon.txt)+'</span><span>−'+money(p.coupon.v)+'</span></div>';
  if(p.tr)t+='<div class="fx-sr d"><span>Pagando con transferencia (−'+p.trPct+' %)</span><span>−'+money(p.tr)+'</span></div>';
  t+='<div class="fx-sr"><span>Envío</span><span>'+(p.shipOpt?(p.ship?money(p.ship):'Gratis'):'A calcular')+'</span></div>';
  return '<h2 class="fx-sh">Resumen del pedido</h2><div class="fx-sls">'+rows+'</div>'+(st.couponErr?'<p class="fx-cerr">'+esc(st.couponErr)+'</p>':'')+t+'<div class="fx-sr tot"><span>Total</span><span>'+money(p.total)+'</span></div>'+
   (st.cfg.mp&&st.cfg.mp.on&&st.cfg.mp.cuotas&&st.cfg.mp.cuotas.on?'<p class="fx-cuo">Hasta '+st.cfg.mp.cuotas.si+' cuotas sin interés de '+money(p.total/st.cfg.mp.cuotas.si)+' con Mercado Pago</p>':'');}
function fld(id,lab,v,extra,full){return '<label class="fx-f'+(full?' full':'')+'" for="fx-'+id+'"><span>'+lab+'</span><input id="fx-'+id+'" data-k="'+id+'" value="'+esc(v||'')+'" '+(extra||'')+'></label>';}
function render(){var p=preview();var brand=st.cfg.brand||((q1('#ap-title')||{}).textContent||'');var body='';
  var done=st.order&&st.order.done;
  if(done)body=doneHTML(p);
  else if(st.step===1)body='<h1 id="fx-co-t">Tus datos</h1><p class="fx-lead">Te avisamos por email y WhatsApp el estado de tu compra.</p><div class="fx-fg">'+
    fld('email','Email',st.buyer.email,'type="email" autocomplete="email" inputmode="email" required',true)+fld('name','Nombre y apellido',st.buyer.name,'autocomplete="name" required',true)+
    fld('phone','Celular (con código de área)',st.buyer.phone,'type="tel" autocomplete="tel" inputmode="tel" placeholder="387 4123456" required')+fld('dni','DNI (opcional)',st.buyer.dni,'inputmode="numeric" autocomplete="off"')+'</div>'+
    '<div class="fx-act"><button type="button" class="fx-b1" data-co="next">Continuar a la entrega</button></div>';
  else if(st.step===2){var o=p.opts||[];var ship=o.filter(function(x){return x.type!=='retiro';});var ret=o.filter(function(x){return x.type==='retiro';});
    body='<h1 id="fx-co-t">Entrega</h1>'+
     (ret.length?'<div class="fx-ops">'+ret.map(optHTML).join('')+'</div>':'')+
     '<div class="fx-cpbox"><label class="fx-f" for="fx-cp"><span>Envío a domicilio o a sucursal · código postal</span><input id="fx-cp" data-k="cp" value="'+esc(st.cp)+'" inputmode="numeric" maxlength="4" placeholder="4400" autocomplete="postal-code"></label><button type="button" class="fx-b2" data-co="quote">Calcular</button></div>'+
     (p.shipErr&&st.cp?'<p class="fx-err" role="alert">'+esc(p.shipErr)+'</p>':'')+(p.freeShip?'<p class="fx-ok">¡Tu compra tiene envío bonificado!</p>':'')+
     (ship.length?'<div class="fx-ops">'+ship.map(optHTML).join('')+'</div>':'');
    var so=p.shipOpt;if(so&&so.type!=='retiro'&&so.id.indexOf('-suc')<0){var a=st.addr;body+='<h3 class="fx-h3">Dirección de entrega</h3><div class="fx-fg">'+fld('street','Calle',a.street,'autocomplete="address-line1"',true)+fld('num','Número',a.num,'inputmode="numeric"')+fld('floor','Piso / depto (opcional)',a.floor,'')+fld('city','Localidad',a.city,'autocomplete="address-level2"')+
      '<label class="fx-f" for="fx-prov"><span>Provincia</span><select id="fx-prov" data-k="prov">'+PROV.map(function(x){return '<option'+((a.prov||'Salta')===x?' selected':'')+'>'+x+'</option>';}).join('')+'</select></label></div>';}
    if(so&&so.id.indexOf('-suc')>=0)body+='<p class="fx-note2">Te avisamos por WhatsApp la sucursal más cercana a tu código postal y el número de seguimiento.</p>';
    body+='<label class="fx-f full" for="fx-note"><span>Notas para el pedido (opcional)</span><input id="fx-note" data-k="note" value="'+esc(st.note)+'" placeholder="Ej.: timbre B, horario de entrega, es para regalo"></label>'+
     '<div class="fx-act"><button type="button" class="fx-bl" data-co="back">Volver</button><button type="button" class="fx-b1" data-co="next"'+(so?'':' disabled')+'>Continuar al pago</button></div>';}
  else if(st.step===3){var c=st.cfg,retiro=p.shipOpt&&p.shipOpt.type==='retiro';var tot=function(m){var s=st.pay;st.pay=m;var x=preview();st.pay=s;return x.total;};var P2=[];
    if(c.mp&&c.mp.on)P2.push(['mp',IC.card,'Mercado Pago','Tarjetas de crédito y débito, dinero en cuenta'+(c.mp.cuotas&&c.mp.cuotas.on?' · hasta '+c.mp.cuotas.max+' cuotas, '+c.mp.cuotas.si+' sin interés':''),money(tot('mp'))]);
    if(c.tr&&c.tr.on)P2.push(['tr',IC.bank,'Transferencia bancaria','−'+c.tr.pct+' % de descuento · te mostramos el alias al confirmar',money(tot('tr'))]);
    if(c.ef&&c.ef.on&&retiro)P2.push(['ef',IC.cash,'Efectivo al retirar','Pagás cuando pasás a buscar tu pedido',money(tot('ef'))]);
    body='<h1 id="fx-co-t">Pago</h1><div class="fx-ops" role="radiogroup" aria-label="Medio de pago">'+P2.map(function(x){return '<label class="fx-op'+(st.pay===x[0]?' on':'')+'"><input type="radio" name="fx-pay" value="'+x[0]+'" data-k="pay"'+(st.pay===x[0]?' checked':'')+'><span class="fx-oi">'+x[1]+'</span><span class="fx-ot"><b>'+esc(x[2])+'</b><small>'+esc(x[3])+'</small></span><span class="fx-op-p">'+x[4]+'</span></label>';}).join('')+'</div>'+
     (st.err?'<p class="fx-err" role="alert">'+esc(st.err)+'</p>':'')+
     '<p class="fx-terms">Al confirmar aceptás los <button type="button" class="fx-lk" data-co="legal">términos y condiciones</button>. Podés arrepentirte de la compra dentro de los 10 días.</p>'+
     '<div class="fx-act"><button type="button" class="fx-bl" data-co="back">Volver</button><button type="button" class="fx-b1" data-co="pay"'+(st.pay?'':' disabled')+'>'+(st.pay==='mp'?'Pagar '+money(p.total):'Confirmar pedido · '+money(p.total))+'</button></div>';}
  else if(st.step==='mp')body=mpHTML();
  else if(st.step==='tr')body=trHTML();
  box.innerHTML='<div class="fx-cow"><div class="fx-coh" role="banner">'+(st.order||st.step===1||typeof st.step!=='number'?'<span></span>':'<button type="button" class="fx-ib" data-co="back" aria-label="Volver">'+IC.back+'</button>')+'<b>'+esc(brand)+'</b><span class="fx-sec">'+IC.lock+'Compra segura</span><button type="button" class="fx-ib" data-co="close" aria-label="Cerrar">'+IC.x+'</button></div>'+
   '<div class="fx-cob"><main class="fx-com">'+stepsHTML()+body+'</main><aside class="fx-coa"><details class="fx-sum"'+(window.innerWidth>=900?' open':'')+'><summary><span>Resumen del pedido</span><b>'+money(st.order?st.order.total:p.total)+'</b></summary>'+sumHTML(p)+'</details></aside></div></div>';
  var f=q1('.fx-com input:not([type=radio]),.fx-com .fx-b1',box);setTimeout(function(){if(f&&st.step===1&&!st.order&&f.tagName==='INPUT')f.focus();else{var h=q1('h1',box);if(h){h.setAttribute('tabindex','-1');h.focus();}}},30);}
function optHTML(x){return '<label class="fx-op'+(st.ship===x.id?' on':'')+'"><input type="radio" name="fx-ship" value="'+esc(x.id)+'" data-k="ship"'+(st.ship===x.id?' checked':'')+'><span class="fx-oi">'+(x.type==='retiro'?IC.store:x.id.indexOf('-suc')>=0?IC.box:IC.truck)+'</span><span class="fx-ot"><b>'+esc(x.n)+'</b><small>'+esc(x.d)+' · '+esc(x.days)+'</small></span><span class="fx-op-p">'+(x.price?money(x.price):'Gratis')+'</span></label>';}
function mpHTML(){var o=st.order,c=st.cfg.mp||{},cu=c.cuotas||{max:1,si:1};var opts=[1,3,6,12].filter(function(n){return n<=cu.max;});
  return '<h1 id="fx-co-t">Pagá con Mercado Pago</h1><p class="fx-lead">Pedido <b>'+esc(o.n)+'</b> · '+money(o.total)+'</p>'+
   (o.rej?'<div class="fx-err" role="alert"><b>El pago fue rechazado.</b> Probá con otra tarjeta, otro medio de Mercado Pago o pagá por transferencia. Tu pedido y el stock siguen reservados.</div>':'')+
   '<div class="fx-mp"><label class="fx-f" for="fx-cuo"><span>Cuotas</span><select id="fx-cuo" data-k="cuo">'+opts.map(function(n){var si=n<=cu.si;return '<option value="'+n+'"'+(st.cuo==n?' selected':'')+'>'+(n===1?'1 pago de '+money(o.total):n+' cuotas de '+money(o.total/n)+(si?' sin interés':' (con interés de la tarjeta)'))+'</option>';}).join('')+'</select></label>'+
   (c.demo!==false?'<p class="fx-demo"><b>Demostración.</b> En la tienda real este botón abre el checkout oficial de Mercado Pago (tarjeta, débito o dinero en cuenta) y el pedido se marca pagado sólo cuando Mercado Pago lo aprueba. Acá podés simular el resultado:</p>':'')+
   '<div class="fx-act col"><button type="button" class="fx-b1" data-co="mp-ok">Simular pago aprobado</button><button type="button" class="fx-b2" data-co="mp-no">Simular pago rechazado</button>'+(st.cfg.tr&&st.cfg.tr.on?'<button type="button" class="fx-bl" data-co="to-tr">Prefiero pagar por transferencia (−'+st.cfg.tr.pct+' %)</button>':'')+'</div></div>';}
function trHTML(){var o=st.order,t=st.cfg.tr||{};var row=function(l,v,k){return '<div class="fx-trr"><span>'+l+'</span><b>'+esc(v)+'</b>'+(k?'<button type="button" class="fx-cp" data-copy="'+esc(v)+'" aria-label="Copiar '+l+'">'+IC.copy+'Copiar</button>':'')+'</div>';};
  return '<h1 id="fx-co-t">Transferí para confirmar</h1><p class="fx-lead">Pedido <b>'+esc(o.n)+'</b>. Tenés '+(t.hs||48)+' h para transferir; reservamos tu stock mientras tanto.</p>'+
   '<div class="fx-tr">'+row('Monto exacto',money(o.total),true)+row('Alias',t.alias,true)+row('CBU / CVU',t.cbu,true)+row('Titular',t.tit)+row('Banco',t.banco)+'</div>'+
   '<label class="fx-f full" for="fx-comp"><span>Comprobante (opcional)</span><input id="fx-comp" type="file" accept="image/*,.pdf" data-k="comp"></label>'+
   '<div class="fx-act col"><button type="button" class="fx-b1" data-co="tr-ok">Ya transferí</button><button type="button" class="fx-bl" data-co="tr-later">Transfiero más tarde</button></div>';}
function doneHTML(p){var o=st.order,b=st.buyer;var msg={pagado:'Tu pago fue aprobado. Ya estamos preparando tu pedido.',a_verificar:'Apenas veamos la transferencia confirmamos tu pedido y te avisamos.',al_retirar:'Te avisamos por WhatsApp cuando esté listo para retirar. Pagás en el local.'}[o.state]||'Recibimos tu pedido.';
  var wa=waStore();var txt='¡Hola! Hice el pedido '+o.n+' en la tienda online por '+money(o.total)+'. Mi nombre es '+b.name+'.';
  return '<div class="fx-done"><span class="fx-dok">'+IC.ok+'</span><h1 id="fx-co-t">¡Gracias, '+esc(b.name.split(' ')[0])+'!</h1><p class="fx-lead">Tu pedido <b>'+esc(o.n)+'</b> quedó registrado.</p><p>'+esc(msg)+'</p>'+
   '<div class="fx-dbox"><div><span>Número de pedido</span><b>'+esc(o.n)+'</b></div><div><span>Total</span><b>'+money(o.total)+'</b></div><div><span>Te escribimos a</span><b>'+esc(b.email)+'</b></div></div>'+
   '<p class="fx-note2">Podés ver el estado cuando quieras en <b>Ayuda → Seguí tu pedido</b> con el número y tu email.</p>'+
   '<div class="fx-act col">'+(wa?'<a class="fx-b2" target="_blank" rel="noopener noreferrer" href="https://wa.me/'+wa+'?text='+encodeURIComponent(txt)+'">Avisar por WhatsApp</a>':'')+'<button type="button" class="fx-b1" data-co="close">Seguir comprando</button></div></div>';}
function sync(){qa('[data-k]',box).forEach(function(el){var k=el.getAttribute('data-k');if(el.type==='radio'){if(el.checked)st[k]=el.value;return;}if(el.type==='file')return;var v=el.value;
  if(['email','name','phone','dni'].indexOf(k)>=0)st.buyer[k]=v.trim();else if(['street','num','floor','city','prov'].indexOf(k)>=0)st.addr[k]=v.trim();else if(k==='cp')st.cp=v.replace(/\D/g,'').slice(0,4);else if(k==='note')st.note=v;else if(k==='cuo')st.cuo=+v;});}
function onInput(e){var el=e.target;var k=el.getAttribute&&el.getAttribute('data-k');if(!k)return;sync();
  if(el.type==='radio'){if(k==='ship'){var p=preview();var so=p.shipOpt;if(so&&so.type!=='retiro'&&st.pay==='ef')st.pay='';}render();}
  else if(k==='cp'&&e.type==='input'&&st.cp.length===4){st.ship='';render();var c=q1('#fx-cp',box);if(c){c.focus();c.setSelectionRange(4,4);}}}
function err(m){var e=q1('.fx-com .fx-err.v',box);if(!e){e=document.createElement('p');e.className='fx-err v';e.setAttribute('role','alert');var a=q1('.fx-com .fx-act',box);a.parentNode.insertBefore(e,a);}e.textContent=m;}
function onClick(e){var c=e.target.closest('[data-co],[data-copy]');if(!c)return;sync();var a=c.getAttribute('data-co');
  if(c.hasAttribute('data-copy')){var v=c.getAttribute('data-copy');try{navigator.clipboard.writeText(v);}catch(x){}c.lastChild.textContent='Copiado';setTimeout(function(){if(c.lastChild)c.lastChild.textContent='Copiar';},1600);return;}
  if(a==='close'){close();return;}
  if(a==='legal'){var l=qa('footer .v3-links button')[0];if(l)l.click();return;}
  if(a==='back'){if(st.step==='mp'||st.step==='tr')return;if(st.step>1){st.step--;render();}else close();return;}
  if(a==='quote'){st.ship='';render();return;}
  if(a==='next'){if(st.step===1){var b=st.buyer;if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(b.email))return err('Revisá el email.');if(b.name.length<3||b.name.indexOf(' ')<0)return err('Escribí tu nombre y apellido.');if(b.phone.replace(/\D/g,'').length<8)return err('Revisá el celular (con código de área).');
      ls('buyer',{name:b.name,email:b.email,phone:b.phone});st.step=2;render();}
    else if(st.step===2){var p=preview();if(!p.shipOpt)return err('Elegí cómo recibir el pedido.');var so=p.shipOpt;if(so.type!=='retiro'&&so.id.indexOf('-suc')<0&&!(st.addr.street&&st.addr.num&&st.addr.city))return err('Completá calle, número y localidad.');
      ls('cp',st.cp);ls('addr',st.addr);st.step=3;render();}
    return;}
  if(a==='pay'){if(!st.pay)return;var r=api('nlChkCreate')({lines:st.lines,coupon:st.coupon,cp:st.cp,ship:st.ship,pay:st.pay,buyer:st.buyer,addr:st.addr,note:st.note});
    if(r.err){st.err=r.err;render();return;}st.err='';st.order={id:r.id,n:r.n,total:r.total,state:r.state};clearCart();
    if(r.pay==='mp'){st.step='mp';st.cuo=1;render();}else if(r.pay==='tr'){st.step='tr';render();}else{st.order.done=1;render();}return;}
  if(a==='mp-ok'||a==='mp-no'){var x=api('nlChkPay')(st.order.id,a==='mp-ok'?'approved':'rejected',st.cuo||1);if(x.err)return err(x.err);
    if(a==='mp-ok'){st.order.state='pagado';st.order.done=1;}else st.order.rej=1;render();return;}
  if(a==='to-tr'){var y=api('nlChkPay')(st.order.id,'to_tr');if(y.err)return err(y.err);st.order.total=y.total;st.order.state='a_verificar';st.pay='tr';st.step='tr';render();return;}
  if(a==='tr-ok'||a==='tr-later'){if(a==='tr-ok'){var fi=q1('#fx-comp',box);api('nlChkPay')(st.order.id,'informed',fi&&fi.files&&fi.files[0]?fi.files[0].name:'');}st.order.state='a_verificar';st.order.done=1;render();return;}}
/* vacía el carrito sin el aviso «Vaciaste el pedido · Deshacer» (el pedido ya está registrado) */
function clearCart(){var c=q1('#btn-clear');if(c)c.click();var hide=function(){qa('body *').forEach(function(e){if(e.children.length<4&&/^Vaciaste el pedido/.test((e.textContent||'').trim())&&getComputedStyle(e).position==='fixed')e.style.display='none';});};hide();setTimeout(hide,60);setTimeout(hide,300);}

/* ---- seguimiento del pedido (Ayuda → Seguí tu pedido) ---- */
function trackOpen(){var o=document.createElement('div');o.className='fx-ov';o.innerHTML='<div class="fx-md" role="dialog" aria-modal="true" aria-labelledby="fx-tk-t"><button type="button" class="fx-x" aria-label="Cerrar">'+IC.x+'</button><h3 id="fx-tk-t">Seguí tu pedido</h3>'+
  '<div class="fx-fg"><label class="fx-f" for="fx-tn"><span>Número de pedido</span><input id="fx-tn" placeholder="W-12" autocomplete="off"></label><label class="fx-f" for="fx-tw"><span>Email o celular de la compra</span><input id="fx-tw" autocomplete="email"></label></div>'+
  '<div class="fx-act"><button type="button" class="fx-b1" id="fx-tgo">Ver estado</button></div><div id="fx-tres" aria-live="polite"></div></div>';
  var close2=function(){o.remove();document.removeEventListener('keydown',kd);};var kd=function(e){if(e.key==='Escape')close2();};document.addEventListener('keydown',kd);
  o.addEventListener('click',function(e){if(e.target===o||e.target.closest('.fx-x'))return close2();if(e.target.closest('#fx-tgo')){var r=api('nlChkStatus')(q1('#fx-tn',o).value,q1('#fx-tw',o).value);var out=q1('#fx-tres',o);
    if(r.err){out.innerHTML='<p class="fx-err">'+esc(r.err)+'</p>';return;}
    out.innerHTML='<div class="fx-trk"><p><b>'+esc(r.n)+'</b> · '+esc(r.state)+' · '+esc(r.pay)+'</p><ol class="fx-tl">'+r.flow.map(function(s,i){return '<li class="'+(i<r.step?'done':i===r.step?'on':'')+'">'+esc(s)+'</li>';}).join('')+'</ol><p>'+esc(r.ship)+(r.track?' · guía '+esc(r.track):'')+' · '+r.items+' producto(s) · '+money(r.total)+'</p></div>';}});
  document.body.appendChild(o);setTimeout(function(){q1('#fx-tn',o).focus();},30);}
function trackLink(){var h=q1('.fx-fcols .fx-fc button[data-fx="how"]');if(!h||q1('[data-fx="track"]'))return;var b=document.createElement('button');b.type='button';b.setAttribute('data-fx','track');b.textContent='Seguí tu pedido';h.after(b);b.addEventListener('click',function(e){e.stopPropagation();trackOpen();});}
function start(){watch();trackLink();setTimeout(trackLink,1500);setTimeout(trackLink,4000);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(start,50);});else setTimeout(start,50);
window.fxCheckout={open:open,track:trackOpen};
})();

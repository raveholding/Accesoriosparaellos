/* ===== 2026-11-29 · Checkout online: la tienda cobra y el pedido entra solo al panel =====
   Como Empretienda / Tiendanube: el cliente completa datos, entrega y pago en la tienda; el pedido nace en
   «Pedidos online y envíos» con el stock online reservado, el envío cotizado por código postal y el estado del pago.
   · Mercado Pago (tarjetas, dinero en cuenta, cuotas): en la demo el pago se SIMULA (aprobado / rechazado).
     En producción: el servidor crea la preferencia de Checkout Pro con el Access Token del comercio y la
     notificación (webhook) confirma el pago. El Access Token nunca va en la página.
   · Transferencia con descuento: alias / CBU del comercio; el pedido queda «a verificar» hasta que el equipo confirma.
   · Efectivo al retirar en el local.
   Funciones públicas (las usa la tienda, mismo documento): nlChkCfg, nlChkPreview, nlChkCreate, nlChkPay, nlChkStatus. */
function urChk(){const T=UR();const d={mp:{on:true,mode:'demo',pk:'',tok:''},tr:{on:true,pct:10,alias:'tienda.ejemplo.mp',cbu:'0000003100000000000001',tit:'Titular de ejemplo',banco:'Banco de ejemplo',hs:48},
  ef:{on:true},cad:{on:true,cp:'440',cost:350000,n:'Cadetería en Salta Capital',days:'en el día o al día siguiente'},mail:true};
 T.chk=Object.assign(d,T.chk||{});['mp','tr','ef','cad'].forEach(k=>{T.chk[k]=Object.assign({},d[k],T.chk[k]||{});});return T.chk;}
const urChkP=c=>Math.round(c)/100;            /* centavos → pesos para la tienda */
function urChkLines(L){return (L||[]).map(l=>({pid:String(l.pid||''),qty:Math.max(0,Math.min(99,Math.round(+l.qty||0)))})).filter(l=>l.pid&&l.qty>0&&prod(l.pid));}
function urChkCoupon(code,base){code=String(code||'').trim().toUpperCase();if(!code)return null;const c=(S.coupons||[]).find(x=>x.active!==false&&String(x.code||'').toUpperCase()===code);
 if(!c)return{err:'El cupón '+code+' no existe o ya no está vigente.'};const d=dkey(now());if((c.from&&d<c.from)||(c.to&&d>c.to))return{err:'El cupón '+code+' no está vigente hoy.'};
 if(c.maxUses&&(c.uses||[]).length>=c.maxUses)return{err:'El cupón '+code+' ya se usó el máximo de veces.'};if(c.min&&base<c.min)return{err:'El cupón '+code+' pide una compra mínima de '+money(c.min)+'.'};
 const v=c.type==='pct'?Math.round(base*Math.min(100,+c.value||0)/100):Math.min(base,Math.round(+c.value||0));return{c,code,v,txt:'Cupón '+code+(c.type==='pct'?' −'+c.value+' %':'')};}
/* opciones de entrega para un código postal (centavos) */
function urChkShip(cp,sub){const T=UR(),K=urChk(),out=[];const I=nlInfo();const free=T.env.free&&sub>=T.env.free;
 if(T.env.retiro!==false)out.push({id:'retiro',n:'Retiro en el local',d:(I.addr||'En el local')+(I.hours?' · '+I.hours:''),price:0,days:'listo en 24 h hábiles',type:'retiro'});
 const d=String(cp||'').replace(/\D/g,'').slice(0,4);if(d.length<4)return{opts:out,need:true};
 if(K.cad.on&&String(K.cad.cp).split(',').some(p=>p.trim()&&d.startsWith(p.trim())))out.push({id:'cad',n:K.cad.n,d:'Entrega a domicilio',price:free?0:K.cad.cost,days:K.cad.days,type:'envio'});
 Object.entries(T.car||{}).forEach(([k,c])=>{if(!c.on||!UR_CAR[k])return;[['dom','a domicilio'],['suc','a sucursal']].forEach(([svc,t])=>{if(!c[svc])return;const q=urQuote(k,d,1,0,svc);if(q.err)return;
  out.push({id:k+'-'+svc,n:UR_CAR[k].n+' '+t,d:svc==='suc'?'Retirás en la sucursal más cercana':'Entrega a domicilio',price:free?0:q.price,days:q.days+' días hábiles',type:'envio'});});});
 if(out.length===(T.env.retiro!==false?1:0))return{opts:out,err:'No encontramos envíos para ese código postal. Probá con 4 dígitos (ej. 4400).'};
 return{opts:out,free:!!free};}
function urChkCalc(f){const lines=urChkLines(f.lines);if(!lines.length)return{err:'Tu carrito está vacío.'};const K=urChk();
 const L=lines.map(l=>{const p=prod(l.pid);return{pid:p.id,name:pfull(p),qty:l.qty,price:p.price,rubro:p.rubro};});
 const sub=L.reduce((a,l)=>a+l.qty*l.price,0);const q=nlPromoCalc(L.map(l=>({pid:l.pid,qty:l.qty,price:l.price,rubro:l.rubro})),'');const promo=q.best?q.best.disc:0;
 const cu=urChkCoupon(f.coupon,sub-promo);const cuv=cu&&!cu.err?cu.v:0;
 const sh=urChkShip(f.cp,sub);const opt=(sh.opts||[]).find(o=>o.id===f.ship)||null;
 const pay=['mp','tr','ef'].includes(f.pay)?f.pay:'';const base=sub-promo-cuv;const trv=pay==='tr'&&K.tr.on?Math.round(base*K.tr.pct/100):0;
 return{L,sub,promo,promoTxt:q.best?q.best.name:'',cu,cuv,trv,opt,sh,pay,ship:opt?opt.price:0,total:Math.max(0,base-trv)+(opt?opt.price:0)};}
window.nlChkCfg=function(){const K=urChk(),T=UR(),I=nlInfo();return{mp:{on:!!K.mp.on,demo:K.mp.mode!=='prod',cuotas:T.pay.cuotas},tr:K.tr.on?{on:true,pct:K.tr.pct,alias:K.tr.alias,cbu:K.tr.cbu,tit:K.tr.tit,banco:K.tr.banco,hs:K.tr.hs}:{on:false},
 ef:{on:!!K.ef.on},retiro:T.env.retiro!==false,free:urChkP(T.env.free||0),info:I,brand:(S.tenant&&S.tenant.name)||''};};
window.nlChkPreview=function(f){try{const r=urChkCalc(f||{});if(r.err)return{err:r.err};
 return{lines:r.L.map(l=>({pid:l.pid,name:l.name,qty:l.qty,price:urChkP(l.price),total:urChkP(l.price*l.qty)})),sub:urChkP(r.sub),promo:urChkP(r.promo),promoTxt:r.promoTxt,
  coupon:r.cu?(r.cu.err?{err:r.cu.err}:{txt:r.cu.txt,v:urChkP(r.cuv)}):null,tr:urChkP(r.trv),trPct:urChk().tr.pct,ship:urChkP(r.ship),shipOpt:r.opt?Object.assign({},r.opt,{price:urChkP(r.opt.price)}):null,
  opts:(r.sh.opts||[]).map(o=>Object.assign({},o,{price:urChkP(o.price)})),shipErr:r.sh.err||'',needCp:!!r.sh.need,freeShip:!!r.sh.free,total:urChkP(r.total)};}catch(e){return{err:'No pudimos calcular el pedido. Probá de nuevo.'};}};
window.nlChkCreate=function(f){try{f=f||{};const b=f.buyer||{};const nm=String(b.name||'').trim().slice(0,80),em=String(b.email||'').trim().slice(0,120),ph=String(b.phone||'').replace(/[^\d+ ]/g,'').slice(0,20);
 if(nm.length<3)return{err:'Completá tu nombre y apellido.'};if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em))return{err:'Revisá el email.'};if(ph.replace(/\D/g,'').length<8)return{err:'Revisá el celular (con código de área).'};
 const r=urChkCalc(f);if(r.err)return{err:r.err};if(!r.opt)return{err:'Elegí cómo recibir el pedido.'};if(!r.pay)return{err:'Elegí cómo pagar.'};
 const K=urChk();if((r.pay==='mp'&&!K.mp.on)||(r.pay==='tr'&&!K.tr.on)||(r.pay==='ef'&&(!K.ef.on||r.opt.type!=='retiro')))return{err:'Ese medio de pago no está disponible para esta entrega.'};
 if(r.cu&&r.cu.err)return{err:r.cu.err};
 const a=f.addr||{};const addr=r.opt.type==='retiro'?'':[a.street,a.num,a.floor].filter(Boolean).join(' ').trim()+(a.city?', '+a.city:'')+(a.prov?', '+a.prov:'')+(f.cp?' (CP '+String(f.cp).replace(/\D/g,'').slice(0,4)+')':'');
 if(r.opt.type!=='retiro'&&r.opt.id.indexOf('-suc')<0&&!(a.street&&a.num&&a.city))return{err:'Completá la dirección de entrega (calle, número y localidad).'};
 const c=nlOrderCreate({lines:r.L.map(l=>({pid:l.pid,qty:l.qty})),name:nm,shipType:r.opt.type==='retiro'?'retiro':'envio',addr:addr||(r.opt.type==='retiro'?'':'Sucursal a confirmar · CP '+f.cp),shipCost:r.opt.price,channel:'web'});
 if(c.err){const m=/para: (.*)\. Traspas/.exec(c.err);return{err:m?'No nos queda stock online suficiente de: '+m[1].replace(/ \(online: (\d+), pedido: \d+\)/g,' (quedan $1)')+'. Bajá la cantidad o escribinos por WhatsApp.':c.err};}
 const o=c.o;o.src='checkout';o.buyer={name:nm,email:em,phone:ph,dni:String(b.dni||'').replace(/\D/g,'').slice(0,11),note:String(f.note||'').slice(0,240)};o.ship.carrier=r.opt.type==='retiro'?'':r.opt.n;o.ship.opt=r.opt.id;o.ship.days=r.opt.days;
 if(r.cu&&!r.cu.err){o.disc+=r.cuv;o.discTxt=(o.discTxt?o.discTxt+' + ':'')+r.cu.txt;r.cu.c.uses=r.cu.c.uses||[];r.cu.c.uses.push({ts:now(),order:o.n,cust:''});}
 if(r.trv){o.disc+=r.trv;o.discTxt=(o.discTxt?o.discTxt+' + ':'')+'Transferencia −'+K.tr.pct+' %';}
 const M={mp:'Mercado Pago',tr:'Transferencia',ef:'Efectivo al retirar'};
 o.pay={state:r.pay==='mp'?'pendiente':(r.pay==='tr'?'a_verificar':'al_retirar'),method:r.pay,link:'',tries:0};
 nlOrderLog(o,'Compra en la tienda online · '+M[r.pay]+' · '+(r.opt.type==='retiro'?'retiro en el local':r.opt.n)+' · contacto '+em+' / '+ph);
 audit('CHECKOUT_TIENDA',o.n+' · '+M[r.pay]+' · '+money(nlOrderTotal(o)));save();
 return{ok:1,id:o.id,n:o.n,total:urChkP(nlOrderTotal(o)),pay:r.pay,state:o.pay.state};}catch(e){return{err:'No pudimos registrar el pedido. Probá de nuevo o escribinos por WhatsApp.'};}};
/* resultado del pago: aprobado / rechazado (Mercado Pago simulado), transferencia informada, cambio de medio */
window.nlChkPay=function(id,act,extra){const o=NL().orders.find(x=>x.id===id);if(!o||o.src!=='checkout')return{err:'Pedido inexistente.'};
 if(act==='approved'){if(o.pay.state==='pagado')return{ok:1,n:o.n,state:'pagado'};o.pay=Object.assign(o.pay,{state:'pagado',method:'mp',ref:'MP-DEMO-'+Math.random().toString(36).slice(2,9).toUpperCase(),cuotas:Math.max(1,Math.min(24,+extra||1))});
  o.state='pagado';const sale=nlOrderSale(o);if(sale){sale.method='qr';}nlOrderLog(o,'Pago aprobado por Mercado Pago (simulado) · '+o.pay.ref+(o.pay.cuotas>1?' · '+o.pay.cuotas+' cuotas':'')+' · se generó la venta online');audit('PEDIDO_PAGADO',o.n+' · Mercado Pago (simulado)');}
 else if(act==='rejected'){o.pay.tries=(o.pay.tries||0)+1;o.pay.state='rechazado';nlOrderLog(o,'Pago rechazado por Mercado Pago (simulado) · intento '+o.pay.tries);}
 else if(act==='retry'){o.pay.state='pendiente';}
 else if(act==='to_tr'){const K=urChk();if(!K.tr.on||o.pay.state==='pagado')return{err:'No disponible.'};const base=o.lines.reduce((a,l)=>a+l.qty*l.price,0)-(o.disc||0);const v=Math.round(base*K.tr.pct/100);
  o.disc+=v;o.discTxt=(o.discTxt?o.discTxt+' + ':'')+'Transferencia −'+K.tr.pct+' %';o.pay={state:'a_verificar',method:'tr',link:'',tries:o.pay.tries||0};nlOrderLog(o,'El cliente cambió a transferencia');}
 else if(act==='informed'){o.pay.informed=now();o.pay.comp=String(extra||'').slice(0,120);nlOrderLog(o,'El cliente avisó que transfirió'+(o.pay.comp?' · comprobante «'+o.pay.comp+'»':''));}
 else return{err:'Acción inválida.'};
 save();return{ok:1,n:o.n,state:o.pay.state,total:urChkP(nlOrderTotal(o))};};
/* seguimiento para el cliente: número de pedido + email o celular */
window.nlChkStatus=function(n,who){n=String(n||'').trim().toUpperCase().replace(/^W(?!-)/,'W-');who=String(who||'').trim().toLowerCase();const o=NL().orders.find(x=>x.n.toUpperCase()===n);
 const ok=o&&o.buyer&&who&&(o.buyer.email.toLowerCase()===who||(who.replace(/\D/g,'').length>=6&&o.buyer.phone.replace(/\D/g,'').endsWith(who.replace(/\D/g,'').slice(-8))));
 if(!ok)return{err:'No encontramos un pedido con esos datos. Revisá el número (ej. W-12) y el email o celular con el que compraste.'};
 const P={pendiente:'Esperando el pago',rechazado:'Pago rechazado',a_verificar:'Transferencia a verificar',al_retirar:'Pagás al retirar',pagado:'Pago aprobado'};
 return{n:o.n,state:NL_OST[o.state]||o.state,step:Math.max(0,NL_FLOW.indexOf(o.state)),flow:NL_FLOW.map(s=>NL_OST[s]),pay:P[o.pay.state]||o.pay.state,total:urChkP(nlOrderTotal(o)),
  ship:o.ship.type==='retiro'?'Retiro en el local':o.ship.carrier,track:o.ship.track||'',items:o.lines.reduce((a,l)=>a+l.qty,0),ts:o.ts};};

/* ---- panel: el tablero muestra cómo pagó cada pedido de la tienda y deja confirmar transferencias y efectivo ---- */
const URCHK_PAY={pendiente:'pago pendiente',rechazado:'pago rechazado',a_verificar:'transferencia a verificar',al_retirar:'paga al retirar',pagado:'pago confirmado'};
nlCardHTML=function(o){const c=o.cust?custById(o.cust):null;const nm=c?custFull(c):o.name;const pm=o.src==='checkout'?{mp:'Mercado Pago',tr:'Transferencia',ef:'Efectivo'}[o.pay.method]||'':'';
 const warn=o.pay.state==='a_verificar'||o.pay.state==='rechazado';
 return `<div class="card" style="margin:.4rem 0;padding:.6rem${warn?';border-color:var(--gold)':''}"><div class="row"><b class="sp">${esc(o.n)}</b>${nlStTag(o.state)}</div><div class="sm">${esc(nm)} · ${o.lines.reduce((a,l)=>a+l.qty,0)} producto(s) · <b>${money(nlOrderTotal(o))}</b></div><div class="sm mut">${o.ship.type==='retiro'?'Retiro en local':esc(o.ship.carrier||'Envío')} · ${o.src==='checkout'?'Tienda online':esc({web:'Web',ig:'Instagram',wa:'WhatsApp'}[o.channel]||o.channel)}${pm?' · '+pm:''} · ${warn?'<b>'+URCHK_PAY[o.pay.state]+'</b>':(URCHK_PAY[o.pay.state]||'pago pendiente')}</div><div style="margin-top:.4rem"><button class="btn sm" data-act="nlOrdOpen" data-id="${o.id}">Abrir</button></div></div>`;};
{const _open=A.nlOrdOpen;A.nlOrdOpen=el=>{_open(el);const o=NL().orders.find(x=>x.id===el.dataset.id);if(!o||o.src!=='checkout')return;const ov=[...document.querySelectorAll('#modal-root .ov')].pop();if(!ov)return;
 const p=ov.querySelector('p.sm');const b=o.buyer||{};const M={mp:'Mercado Pago',tr:'Transferencia',ef:'Efectivo al retirar'}[o.pay.method]||'';
 const box=document.createElement('div');box.className='card';box.style.cssText='margin:.5rem 0;padding:.6rem';
 box.innerHTML=`<div class="row" style="flex-wrap:wrap;gap:.3rem .8rem"><span class="tag">Compra en la tienda online</span><b>${esc(M)}</b><span class="sm">${esc(URCHK_PAY[o.pay.state]||'')}</span>${o.pay.ref?'<span class="sm mut">'+esc(o.pay.ref)+'</span>':''}${o.pay.cuotas>1?'<span class="sm mut">'+o.pay.cuotas+' cuotas</span>':''}</div>
  <div class="sm" style="margin-top:.35rem">${esc(b.name||'')} · <a href="mailto:${esc(b.email||'')}">${esc(b.email||'')}</a> · ${b.phone?`<a target="_blank" rel="noopener noreferrer" href="https://wa.me/${esc(String(b.phone).replace(/\D/g,''))}">${esc(b.phone)}</a>`:''}${b.dni?' · DNI '+esc(b.dni):''}</div>
  ${b.note?'<div class="sm mut">Nota: '+esc(b.note)+'</div>':''}${o.pay.informed?'<div class="sm">El cliente avisó que transfirió'+(o.pay.comp?' · comprobante «'+esc(o.pay.comp)+'»':'')+'.</div>':''}
  ${o.state==='nuevo'&&(o.pay.state==='a_verificar'||o.pay.state==='al_retirar')?`<div class="row" style="gap:.4rem;margin-top:.5rem"><button class="btn gold" data-act="urChkConfirm" data-id="${o.id}">${o.pay.state==='a_verificar'?'Confirmar transferencia recibida':'Cobrado al retirar'}</button></div>`:''}`;
 if(p)p.after(box);else ov.querySelector('.mb,.modal,div')?.prepend(box);
 if(o.pay.method!=='mp'||o.pay.state==='pagado')ov.querySelectorAll('[data-act="nlOrdLink"],[data-act="nlOrdPaid"],[data-act="nlOrdCopy"]').forEach(x=>x.remove());};}
A.urChkConfirm=el=>nlOrdAct(el,o=>{const m=o.pay.method==='tr'?'transferencia':'efectivo';o.pay=Object.assign(o.pay,{state:'pagado'});o.state='pagado';const sale=nlOrderSale(o);
 if(sale){sale.method=m;sale.pays=[{m,a:sale.total,fee:0}];}nlOrderLog(o,(m==='transferencia'?'Transferencia confirmada':'Cobrado en efectivo al retirar')+' · se generó la venta online');audit('PEDIDO_PAGADO',o.n+' · '+m);toast('Pago confirmado · venta online creada');});

/* ---- pantalla «Checkout y cobros online» (Menú y web → Tienda online) ---- */
reg('ur_chk','Checkout y cobros online','card','menu_admin',()=>{const K=urChk(),T=UR();const since=now()-30*864e5;const O=NL().orders.filter(o=>o.src==='checkout'&&o.ts>=since);
 const paid=O.filter(o=>o.pay.state==='pagado');const tot=paid.reduce((a,o)=>a+nlOrderTotal(o),0);const ver=O.filter(o=>o.pay.state==='a_verificar').length;const rej=O.filter(o=>o.pay.state==='rechazado').length;
 const by=m=>O.filter(o=>o.pay.method===m).length;const chk=(k,on,t)=>`<label class="row" style="gap:.5rem"><input type="checkbox" class="ur-chk" ${on?'checked':''} data-chg="urChkSet" data-k="${k}"><b class="sp">${t}</b></label>`;
 const inp=(k,v,lab,w,im)=>`<label class="sm" style="display:block;margin-top:.45rem">${lab}<input value="${esc(v==null?'':v)}" ${im?'inputmode="'+im+'"':''} style="width:${w||'100%'}" data-chg="urChkSet" data-k="${k}"></label>`;
 return urHead('Checkout y cobros online',K.mp.mode==='prod'?'':'COBROS SIMULADOS EN LA DEMO')+
 `<p class="mut sm" style="max-width:820px">Tus clientes compran y pagan en la tienda sin salir de la página: completan sus datos, eligen retiro o envío (cotizado por código postal) y pagan. El pedido entra solo a <a href="#panel/omni">Pedidos online y envíos</a> con el stock online reservado. Sin comisión por venta del sistema: sólo la del medio de pago.</p>`+
 urGrid(urKpi('Compras en la tienda (30 días)',O.length)+urKpi('Cobrado online',money(tot))+urKpi('Transferencias a verificar',ver)+urKpi('Pagos rechazados',rej)+urKpi('Mercado Pago / Transf. / Efectivo',by('mp')+' / '+by('tr')+' / '+by('ef')),200)+
 `<div class="grid g3" style="align-items:start">
 <div class="card"><h3>Mercado Pago</h3>${chk('mp.on',K.mp.on,'Tarjetas, dinero en cuenta y cuotas')}
  <label class="sm" style="display:block;margin-top:.45rem">Modo<select data-chg="urChkSet" data-k="mp.mode"><option value="demo" ${K.mp.mode!=='prod'?'selected':''}>Demo (pago simulado)</option><option value="prod" ${K.mp.mode==='prod'?'selected':''}>Producción (requiere servidor)</option></select></label>
  ${inp('mp.pk',K.mp.pk,'Public key (APP_USR-…)')}
  <p class="sm mut" style="margin-top:.5rem">El <b>Access Token</b> no se carga acá: va guardado en el servidor del comercio (función que crea el pago y recibe la confirmación de Mercado Pago). Cuotas: hasta ${T.pay.cuotas.max}, ${T.pay.cuotas.si} sin interés (se cambian en <a href="#panel/ur_pagos">Cobros y medios de pago</a>).</p></div>
 <div class="card"><h3>Transferencia</h3>${chk('tr.on',K.tr.on,'Pago por transferencia con descuento')}
  ${inp('tr.pct',K.tr.pct,'Descuento por transferencia (%)','90px','numeric')}${inp('tr.alias',K.tr.alias,'Alias')}${inp('tr.cbu',K.tr.cbu,'CBU / CVU','100%','numeric')}${inp('tr.tit',K.tr.tit,'Titular')}${inp('tr.banco',K.tr.banco,'Banco o billetera')}${inp('tr.hs',K.tr.hs,'Plazo para transferir (horas)','90px','numeric')}
  <p class="sm mut" style="margin-top:.5rem">El pedido queda «transferencia a verificar»: al ver el dinero, tocás «Confirmar transferencia recibida» en el pedido.</p></div>
 <div class="card"><h3>Entrega y efectivo</h3>${chk('ef.on',K.ef.on,'Efectivo al retirar en el local')}${chk('retiro',T.env.retiro!==false,'Retiro en el local sin cargo')}
  ${chk('cad.on',K.cad.on,'Cadetería propia')}${inp('cad.n',K.cad.n,'Nombre del servicio')}${inp('cad.cp',K.cad.cp,'Códigos postales (inicio, separados por coma)')}${inp('cad.cost',urChkP(K.cad.cost),'Costo ($)','120px','numeric')}${inp('cad.days',K.cad.days,'Demora')}
  ${inp('free',urChkP(T.env.free||0),'Envío bonificado desde ($, 0 = nunca)','140px','numeric')}
  <p class="sm mut" style="margin-top:.5rem">Andreani y Correo Argentino (a domicilio y a sucursal) se cotizan con las zonas de <a href="#panel/ur_envios">Envíos y tarifas</a>.</p></div></div>
 <div class="card"><h3>Para cobrar de verdad</h3><ol class="sm" style="margin:.3rem 0 0;padding-left:1.2rem;line-height:1.6"><li>El comercio crea su cuenta de Mercado Pago y nos pasa las credenciales de producción (Public key y Access Token).</li><li>Publicamos la función del servidor que crea el pago (Checkout Pro) y recibe la confirmación (notificación / webhook).</li><li>Se pasa el modo a «Producción»: el botón «Pagar» abre Mercado Pago y el pedido se marca pagado solo al aprobarse.</li><li>Transferencia y efectivo funcionan desde el primer día, sin integraciones.</li></ol></div>`;});
A.urChkSet=el=>{const K=urChk(),T=UR();const k=el.dataset.k;const v=el.type==='checkbox'?el.checked:el.value;
 if(k==='retiro'){T.env.retiro=v;}else if(k==='free'){T.env.free=Math.max(0,Math.round(urNum(v,0)*100));}
 else{const [a,b]=k.split('.');let x=v;if(k==='tr.pct')x=Math.max(0,Math.min(50,Math.round(urNum(v,0))));else if(k==='tr.hs')x=Math.max(1,Math.min(240,Math.round(urNum(v,48))));else if(k==='cad.cost')x=Math.max(0,Math.round(urNum(v,0)*100));else if(typeof x==='string')x=x.trim().slice(0,120);K[a][b]=x;}
 audit('CHECKOUT_CFG',k);save();rerender();};

"""Prueba de punta a punta del checkout online: tienda → datos → entrega → pago → pedido en el panel.
Casos: Mercado Pago aprobado (envío a domicilio), Mercado Pago rechazado → transferencia, efectivo al retirar,
seguimiento del pedido y confirmación de la transferencia desde el panel. Uso: python3 fuentes/fx_checkout_test.py [index.html] [CP]"""
import os,sys,json
from playwright.sync_api import sync_playwright
IDX=os.path.abspath(sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(__file__),'..','index.html'));URL='file://'+IDX
CP=sys.argv[2] if len(sys.argv)>2 else '4400'
ok=0;bad=[]
def chk(n,c,x=''):
    global ok
    if c: ok+=1
    else: bad.append(n+' '+str(x)[:200])
def fr(pg): return [f for f in pg.frames if f.url=='about:srcdoc'][0]
def add2(pg,f,n=2):
    for i in range(n):
        f.click(f'.ap-best .nl-tile >> nth={i}');pg.wait_for_timeout(600)
        f.evaluate("(()=>{const b=[...document.querySelectorAll('button')].find(x=>x.offsetParent!==null&&/Agregar al carrito/i.test(x.textContent));b&&b.click()})()");pg.wait_for_timeout(400)
        f.evaluate("document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}))");pg.wait_for_timeout(300)
    f.evaluate("document.querySelector('#ap-c').click()");pg.wait_for_timeout(600)
def datos(f,name='Lucía Pérez',email='lucia@ejemplo.com',phone='387 4123456'):
    f.fill('#fx-email',email);f.fill('#fx-name',name);f.fill('#fx-phone',phone);f.click('[data-co=next]');f.page.wait_for_timeout(250) if hasattr(f,'page') else None
with sync_playwright() as p:
    b=p.chromium.launch()
    for W,H,tag in [(1366,900,'pc'),(390,844,'cel')]:
        ctx=b.new_context(viewport={'width':W,'height':H},reduced_motion='reduce');pg=ctx.new_page();errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)))
        pg.goto(URL+'#menu');pg.wait_for_timeout(3000);f=fr(pg);E=f.evaluate
        # 1) Mercado Pago aprobado, envío a domicilio
        add2(pg,f,2)
        chk(tag+' botón Finalizar compra',E("!!document.querySelector('#fx-pay')&&document.querySelector('#fx-pay').offsetParent!==null"))
        f.click('#fx-pay');pg.wait_for_timeout(400)
        chk(tag+' abre checkout',E("document.querySelector('.fx-co').classList.contains('on')"))
        f.click('[data-co=next]');pg.wait_for_timeout(200)
        chk(tag+' valida email',E("!!document.querySelector('.fx-err.v')"))
        f.fill('#fx-email','lucia@ejemplo.com');f.fill('#fx-name','Lucía Pérez');f.fill('#fx-phone','387 4123456');f.click('[data-co=next]');pg.wait_for_timeout(300)
        chk(tag+' paso entrega',E("document.querySelector('#fx-co-t').textContent")=='Entrega')
        chk(tag+' retiro disponible sin CP',E("!!document.querySelector('input[name=fx-ship][value=retiro]')"))
        f.fill('#fx-cp',CP);pg.wait_for_timeout(500)
        opts=E("[...document.querySelectorAll('input[name=fx-ship]')].map(i=>i.value)")
        chk(tag+' cotiza envíos por CP',len(opts)>=3,opts)
        dom=[o for o in opts if o.endswith('-dom') or o=='cad'][0]
        f.click(f'input[name=fx-ship][value="{dom}"] >> xpath=..');pg.wait_for_timeout(300)
        f.click('[data-co=next]');pg.wait_for_timeout(200)
        chk(tag+' pide dirección',E("!!document.querySelector('.fx-err.v')"))
        f.fill('#fx-street','Belgrano');f.fill('#fx-num','1234');f.fill('#fx-city','Salta');f.click('[data-co=next]');pg.wait_for_timeout(300)
        chk(tag+' paso pago',E("document.querySelector('#fx-co-t').textContent")=='Pago')
        pays=E("[...document.querySelectorAll('input[name=fx-pay]')].map(i=>i.value)")
        chk(tag+' MP y transferencia (sin efectivo con envío)',pays==['mp','tr'],pays)
        f.click('input[name=fx-pay][value=tr] >> xpath=..');pg.wait_for_timeout(250)
        ttr=E("document.querySelector('.fx-sr.tot span:last-child').textContent")
        f.click('input[name=fx-pay][value=mp] >> xpath=..');pg.wait_for_timeout(250)
        tmp=E("document.querySelector('.fx-sr.tot span:last-child').textContent")
        num=lambda s:int(''.join(c for c in s if c.isdigit()) or 0)
        chk(tag+' transferencia más barata',num(ttr)<num(tmp),(ttr,tmp))
        f.click('[data-co=pay]');pg.wait_for_timeout(500)
        chk(tag+' pantalla Mercado Pago',E("document.querySelector('#fx-co-t').textContent").startswith('Pagá con Mercado Pago'))
        chk(tag+' carrito vaciado',E("document.querySelectorAll('#cart-items .cp-item').length")==0)
        f.click('[data-co=mp-ok]');pg.wait_for_timeout(500)
        chk(tag+' confirmación',E("!!document.querySelector('.fx-done')"))
        n1=E("document.querySelector('.fx-dbox b').textContent")
        o1=pg.evaluate(f"(()=>{{const o=S.nl.orders.find(x=>x.n==='{n1}');return o&&{{st:o.state,pay:o.pay.state,m:o.pay.method,src:o.src,ship:o.ship.carrier,addr:o.ship.addr,sale:!!o.sale,em:o.buyer.email}}}})()")
        chk(tag+' pedido pagado en el panel con venta',o1 and o1['st']=='pagado' and o1['pay']=='pagado' and o1['sale'] and o1['src']=='checkout',o1)
        chk(tag+' dirección guardada',o1 and 'Belgrano 1234' in o1['addr'],o1)
        f.click('.fx-done [data-co=close]');pg.wait_for_timeout(300)
        # 2) rechazado → transferencia
        add2(pg,f,1);f.click('#fx-pay');pg.wait_for_timeout(300)
        chk(tag+' recuerda datos',E("document.querySelector('#fx-email').value")=='lucia@ejemplo.com')
        f.click('[data-co=next]');pg.wait_for_timeout(300)
        f.click('input[name=fx-ship][value=retiro] >> xpath=..');pg.wait_for_timeout(200);f.click('[data-co=next]');pg.wait_for_timeout(300)
        pays=E("[...document.querySelectorAll('input[name=fx-pay]')].map(i=>i.value)")
        chk(tag+' efectivo sólo con retiro',pays==['mp','tr','ef'],pays)
        f.click('input[name=fx-pay][value=mp] >> xpath=..');pg.wait_for_timeout(200);f.click('[data-co=pay]');pg.wait_for_timeout(400)
        f.click('[data-co=mp-no]');pg.wait_for_timeout(300)
        chk(tag+' aviso de rechazo',E("/rechazado/.test(document.querySelector('.fx-com').textContent)"))
        f.click('[data-co=to-tr]');pg.wait_for_timeout(300)
        chk(tag+' datos de transferencia',E("!!document.querySelector('.fx-tr')&&/Alias/.test(document.querySelector('.fx-tr').textContent)"))
        f.click('[data-co=tr-ok]');pg.wait_for_timeout(400)
        n2=E("document.querySelector('.fx-dbox b').textContent")
        o2=pg.evaluate(f"(()=>{{const o=S.nl.orders.find(x=>x.n==='{n2}');return o&&{{st:o.state,pay:o.pay.state,m:o.pay.method,inf:!!o.pay.informed,d:o.discTxt}}}})()")
        chk(tag+' transferencia a verificar',o2 and o2['pay']=='a_verificar' and o2['m']=='tr' and o2['inf'] and 'Transferencia' in o2['d'],o2)
        f.click('.fx-done [data-co=close]');pg.wait_for_timeout(300)
        # 3) efectivo al retirar
        add2(pg,f,1);f.click('#fx-pay');pg.wait_for_timeout(300);f.click('[data-co=next]');pg.wait_for_timeout(300)
        f.click('input[name=fx-ship][value=retiro] >> xpath=..');pg.wait_for_timeout(200);f.click('[data-co=next]');pg.wait_for_timeout(300)
        f.click('input[name=fx-pay][value=ef] >> xpath=..');pg.wait_for_timeout(200);f.click('[data-co=pay]');pg.wait_for_timeout(400)
        n3=E("document.querySelector('.fx-dbox b').textContent")
        o3=pg.evaluate(f"(()=>{{const o=S.nl.orders.find(x=>x.n==='{n3}');return o&&o.pay.state}})()")
        chk(tag+' efectivo al retirar',o3=='al_retirar',o3)
        pg.screenshot(path=f'/tmp/co_done_{tag}.png')
        f.click('.fx-done [data-co=close]');pg.wait_for_timeout(300)
        # 4) seguimiento
        f.evaluate("window.fxCheckout.track()");pg.wait_for_timeout(200)
        f.fill('#fx-tn',n1);f.fill('#fx-tw','otra@persona.com');f.click('#fx-tgo');pg.wait_for_timeout(200)
        chk(tag+' seguimiento protegido',E("!!document.querySelector('#fx-tres .fx-err')"))
        f.fill('#fx-tw','lucia@ejemplo.com');f.click('#fx-tgo');pg.wait_for_timeout(200)
        chk(tag+' seguimiento muestra estado',E("/Pagado/.test(document.querySelector('#fx-tres').textContent)"))
        pg.keyboard.press('Escape')
        # 5) panel: confirmar transferencia
        r=pg.evaluate(f"(()=>{{const o=S.nl.orders.find(x=>x.n==='{n2}');const el={{dataset:{{id:o.id}}}};A.urChkConfirm(el);return {{st:o.state,pay:o.pay.state,sale:!!o.sale}};}})()")
        chk(tag+' panel confirma transferencia',r['st']=='pagado' and r['sale'],r)
        chk(tag+' sin errores JS',not errs,errs[:3])
        ctx.close()
    b.close()
print('OK',ok,'FALLAS',bad)

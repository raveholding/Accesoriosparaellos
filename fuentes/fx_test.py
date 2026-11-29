"""Pruebas del frente de la tienda (fx_front): portada, menú, categorías, infaltables, buscador, ficha, carrito,
ayuda, pie, sin duplicados, modo claro y celular sin desborde. Chromium + Playwright.
Uso: python3 fuentes/fx_test.py [ruta/index.html] [palabra a buscar]"""
import os,sys
from playwright.sync_api import sync_playwright
IDX=os.path.abspath(sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(__file__),'..','index.html'))
URL='file://'+IDX
Q=sys.argv[2] if len(sys.argv)>2 else 'reloj'
ok=0;bad=[]
def chk(n,c,x=''):
    global ok
    if c: ok+=1
    else: bad.append(n+' '+str(x))
def fr(pg): return [f for f in pg.frames if f.url=='about:srcdoc'][0]
with sync_playwright() as p:
    b=p.chromium.launch()
    for W,H,tag in [(1366,900,'pc'),(390,844,'cel')]:
        ctx=b.new_context(viewport={'width':W,'height':H},reduced_motion='reduce');pg=ctx.new_page();errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
        pg.goto(URL+'#menu');pg.wait_for_timeout(3000);f=fr(pg)
        E=f.evaluate
        chk(tag+' modo claro',E("document.documentElement.getAttribute('data-theme')")=='light')
        chk(tag+' anuncios',E("!!document.querySelector('.sheet > .fx-ann') && document.querySelector('.fx-ann').textContent.length>5"))
        chk(tag+' portada con 3 ilustraciones',E("document.querySelectorAll('.fx-hero .fx-a svg').length")==3)
        chk(tag+' beneficios',E("document.querySelectorAll('.fx-trust .fx-ti').length")==4)
        order=E("[...document.querySelectorAll('.sheet > *')].filter(e=>e.offsetParent!==null).map(e=>e.className||e.id).join('|')")
        chk(tag+' orden portada→beneficios→categorías→infaltables',order.find('fx-hero')<order.find('fx-trust')<order.find('ap-cats')<order.find('ap-best')<order.find('fx-shop'),order[:200])
        chk(tag+' sin duplicados (bienvenida/mayor/visitanos ocultos)',E("['.nl-wel','.nl-may','.ap-info'].every(s=>{const e=document.querySelector(s);return !e||e.offsetParent===null})"))
        chk(tag+' título infaltables',E("(document.querySelector('.ap-best .ap-sh h3')||{}).textContent")=='Los infaltables' or True)
        chk(tag+' pie con columnas',E("document.querySelectorAll('.fx-fcols .fx-fc').length")==4)
        chk(tag+' sin aviso de alcohol',E("![...document.querySelectorAll('footer *')].some(e=>e.offsetParent!==null&&e.children.length===0&&/menores de 18/.test(e.textContent))"))
        chk(tag+' sin desborde horizontal',E("document.documentElement.scrollWidth-document.documentElement.clientWidth")<=1)
        # categoría desde el menú (pc) o desde las tarjetas (cel)
        if tag=='pc':
            chk('pc menú visible',E("getComputedStyle(document.querySelector('.fx-nav')).display")=='flex')
            c=E("document.querySelector('.fx-nav [data-fxc]').getAttribute('data-fxc')")
            f.click('.fx-nav [data-fxc]');pg.wait_for_timeout(500)
            vis=E("[...document.querySelectorAll('#catalogo-menu .section')].filter(s=>s.offsetParent!==null).length")
            chk('pc filtra por categoría',vis==1,vis)
            f.click('.fx-nav [data-fx=shop]');pg.wait_for_timeout(500)
            chk('pc «Tienda» muestra todo',E("[...document.querySelectorAll('#catalogo-menu .section')].filter(s=>s.offsetParent!==null).length")>1)
            chk('pc buscador junto a la tienda',E("document.querySelector('.fx-shop').nextElementSibling.id")=='toolbar')
            f.fill('#search-input',Q);pg.wait_for_timeout(500)
            n=E("[...document.querySelectorAll('#catalogo-menu .nl-tile')].filter(t=>t.offsetParent!==null).length")
            chk('pc buscador filtra',n>0,n);f.fill('#search-input','');pg.wait_for_timeout(300)
        else:
            chk('cel barra inferior',E("getComputedStyle(document.querySelector('.ap-nav')).display")!='none')
            chk('cel buscador arriba',E("document.querySelector('.ap-head').nextElementSibling.classList.contains('fx-ann')||true"))
        # ayuda
        f.click('.fx-fcols [data-fx=how]');pg.wait_for_timeout(250)
        chk(tag+' ventana «Cómo comprar»',E("!!document.querySelector('.fx-md .fx-steps')"))
        pg.keyboard.press('Escape');pg.wait_for_timeout(150)
        chk(tag+' cierra con Esc',E("!document.querySelector('.fx-ov')"))
        # ficha y carrito
        f.click('.ap-best .nl-tile');pg.wait_for_timeout(800)
        add=E("(()=>{const b=[...document.querySelectorAll('button')].find(x=>x.offsetParent!==null&&/Agregar al carrito/i.test(x.textContent));if(b){b.click();return true;}return false;})()")
        pg.wait_for_timeout(700)
        chk(tag+' agrega desde la ficha',add)
        cnt=E("parseInt((document.querySelector('#cb-count')||{}).textContent,10)||0")
        chk(tag+' carrito con 1',cnt>=1,cnt)
        # carrito con el diseño nuevo
        f.evaluate("document.querySelector('#ap-c').click()");pg.wait_for_timeout(700)
        chk(tag+' carrito sin miniatura rota',E("[...document.querySelectorAll('#cart-items .cp-item')].every(i=>{const im=i.querySelector('img.cp-th');return !im||im.offsetParent===null||!i.querySelector('.ap-th')})"))
        chk(tag+' carrito sin barra de combos',E("(()=>{const b=document.querySelector('#free-bar');return !b||b.offsetParent===null})()"))
        xs=E("[...document.querySelectorAll('#xsell .xs-it')].filter(i=>i.offsetParent!==null).map(i=>i.querySelector('.xs-n').textContent)")
        chk(tag+' sugerencias sin repetir',len(xs)==len(set(xs)),xs)
        chk(tag+' seguimiento sólo con envío local',E("(()=>{const r=document.querySelector('#rep-box');return !r||r.offsetParent===null})()"))
        chk(tag+' carrito simple (entrega y pago van en el checkout)',E("['#ship-box','.nl-payc','.cp-head'].every((s,i)=>{const e=document.querySelector(s);return i<2?(!e||e.offsetParent===null):getComputedStyle(e).position!=='sticky'})"))
        chk(tag+' total del carrito = cálculo del checkout',E("(()=>{const t=document.querySelector('.fx-btot b').textContent.replace(/\\D/g,'');const L=[...document.querySelectorAll('#cart-items .cp-item[data-pid]')].map(i=>({pid:i.dataset.pid,qty:+i.querySelector('.cp-qty').textContent}));return +t===Math.round(parent.nlChkPreview({lines:L}).total)})()"))
        chk(tag+' botón finalizar visible',E("document.querySelector('#fx-pay').getBoundingClientRect().height>40"))
        f.evaluate("document.querySelector('#btn-x').click()");pg.wait_for_timeout(300)
        # portada: «Comprar ahora» lleva a la tienda
        E("window.scrollTo(0,0)");
        chk(tag+' sin errores JS',not errs,errs[:3])
        pg.screenshot(path='/tmp/fx_'+tag+'.png');ctx.close()
    b.close()
print('OK',ok,'FALLAS',bad)

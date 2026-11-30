/* Demo VB · Finanzas y Contabilidad no se muestran en las demos (se habilitan sólo si el cliente las pide):
   fuera de la barra, de la búsqueda, de Módulos y de los avisos. */
(function(){function off(){try{if(typeof SCREENS!=='object'||!SCREENS)return;['finanzas','contable'].forEach(k=>{if(SCREENS[k])SCREENS[k].show=()=>false;});
 if(typeof GI_MODS!=='undefined'&&Array.isArray(GI_MODS))for(let i=GI_MODS.length-1;i>=0;i--){const m=GI_MODS[i];if(m&&(/^(finanzas|contable)$/.test(m.scr||'')||/^(Finanzas|Contabilidad)/.test(m.t||'')))GI_MODS.splice(i,1);}
 if(typeof S==='object'&&S&&S.cfg){S.cfg.fin=Object.assign(S.cfg.fin||{},{on:false});S.cfg.acct=Object.assign(S.cfg.acct||{},{on:false});}
 if(typeof NAV!=='undefined'&&Array.isArray(NAV))for(let i=NAV.length-1;i>=0;i--)if(NAV[i]&&(NAV[i][0]==='finanzas'||NAV[i][0]==='contable'))NAV.splice(i,1);}catch(e){}}
 off();let n=0;const t=setInterval(()=>{off();if(++n>20)clearInterval(t);},300);})();

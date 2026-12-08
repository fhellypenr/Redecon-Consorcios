/* topbar-redecon.js — cabeçalho padrão das ferramentas da Redecon (mesmo visual da Central).
   Uso: logo depois de <body>, incluir
     <script src="topbar-redecon.js" data-pagina="checklist" data-titulo="Painel de Checklist"></script>
   data-pagina: central | processos | checklist | simulacoes (marca o atalho ativo)
   O e-mail do usuário + botão Sair vão em #rc-userbox (preenchido pela página depois do login). */
(function(){
  var s = document.currentScript;
  var pagina = (s && s.dataset.pagina) || '';
  var titulo = (s && s.dataset.titulo) || '';

  var css = ''
    + '.rc-topbar{height:60px;background:#111216;color:#fff;display:flex;align-items:center;gap:18px;padding:0 22px;'
    +   'border-bottom:1px solid #27282f;position:sticky;top:0;z-index:200;font-family:"Segoe UI",Inter,system-ui,-apple-system,Arial,sans-serif;box-sizing:border-box}'
    + '.rc-topbar *{box-sizing:border-box}'
    + '.rc-brand{display:flex;align-items:center;gap:12px;min-width:0;text-decoration:none;color:#fff;flex:0 0 auto}'
    + '.rc-logo{height:32px;width:auto;display:block}'
    + '.rc-sep{width:1px;height:24px;background:#3a3b44}'
    + '.rc-titulo{font-size:15px;font-weight:700;letter-spacing:.1px;white-space:nowrap}'
    + '.rc-nav{display:flex;align-items:center;gap:4px;margin-left:auto;overflow-x:auto;scrollbar-width:none}'
    + '.rc-nav::-webkit-scrollbar{display:none}'
    + '.rc-nav a{color:#c9cad1;text-decoration:none;font-size:13px;font-weight:600;padding:8px 12px;border-radius:8px;white-space:nowrap;transition:background .15s,color .15s}'
    + '.rc-nav a:hover{background:rgba(255,255,255,.08);color:#fff}'
    + '.rc-nav a.on{color:#fff;background:rgba(239,59,22,.16);box-shadow:inset 0 -2px 0 #ef3b16}'
    + '#rc-userbox{flex:0 0 auto}'
    + '#rc-userbox .topbar-user{display:flex;align-items:center;gap:10px;font-size:12.5px;color:#c9cad1;white-space:nowrap}'
    + '#rc-userbox .topbar-user button{background:none;border:1px solid #3a3b44;color:#c9cad1;border-radius:6px;padding:4px 10px;font-size:12px;cursor:pointer;font-family:inherit}'
    + '#rc-userbox .topbar-user button:hover{border-color:#ef3b16;color:#fff}'
    + '@media(max-width:900px){.rc-topbar{padding:0 12px;gap:10px}.rc-logo{height:26px}.rc-sep,.rc-titulo{display:none}.rc-nav a{padding:7px 9px;font-size:12px}#rc-userbox .topbar-user span{display:none}}'
    + '@media(max-width:520px){.rc-nav a.rc-central{display:none}.rc-topbar{gap:6px;padding:0 10px}.rc-logo{height:18px}.rc-nav{gap:0}.rc-nav a{padding:6px 4px;font-size:11px}#rc-userbox .topbar-user button{padding:3px 7px;font-size:11px}}'
    /* modo compacto (opt-in com data-compacto="1"): barra baixa, discreta e que some ao rolar para baixo */
    + '.rc-topbar.rc-compacto{height:40px;padding:0 16px;gap:12px;transition:transform .22s ease}'
    + '.rc-topbar.rc-compacto.rc-oculta{transform:translateY(-100%)}'
    + '.rc-topbar.rc-compacto .rc-logo{height:22px}'
    + '.rc-topbar.rc-compacto .rc-sep{height:16px}'
    + '.rc-topbar.rc-compacto .rc-titulo{font-size:13px;font-weight:600;color:#c9cad1}'
    + '.rc-topbar.rc-compacto .rc-nav a{font-size:12px;padding:5px 10px;border-radius:6px}'
    + '.rc-topbar.rc-compacto #rc-userbox .topbar-user{font-size:12px;gap:8px}'
    + '.rc-topbar.rc-compacto #rc-userbox .topbar-user button{padding:2px 8px;font-size:11.5px}'
    + '@media(max-width:900px){.rc-topbar.rc-compacto{height:38px;padding:0 10px;gap:8px}.rc-topbar.rc-compacto .rc-logo{height:20px}.rc-topbar.rc-compacto .rc-nav a{padding:5px 8px;font-size:11.5px}}'
    + '@media(max-width:520px){.rc-topbar.rc-compacto .rc-logo{height:16px}.rc-topbar.rc-compacto .rc-nav a{padding:5px 4px;font-size:11px}}'
    /* abas da página dentro da barra (data-abas="nav.tabs"): uma linha só, sem barra de abas separada */
    + '.rc-topbar.rc-com-abas .rc-sep,.rc-topbar.rc-com-abas .rc-titulo,.rc-topbar.rc-com-abas .rc-nav a.rc-central{display:none}'
    + '.rc-topbar.rc-com-abas .rc-nav{margin-left:0;flex:0 0 auto}'
    + '.rc-topbar .rc-abas{background:transparent!important;flex:1 1 auto;min-width:0;display:flex!important;flex-wrap:nowrap!important;align-items:stretch;gap:0!important;padding:0!important;align-self:stretch;overflow:hidden}'
    + '.rc-topbar .rc-abas>button{padding:0 11px!important;font-size:12.5px!important;white-space:nowrap;border-bottom:2px solid transparent!important;border-top:2px solid transparent!important}'
    + '.rc-topbar .rc-abas>button.on{border-bottom-color:#ef3b16!important}'
    + '.rc-topbar .rc-abas>button.hide{display:none}'
    + '.rc-topbar .rc-abas>span{align-self:center}'
    + '.rc-topbar .rc-abas .tabs-acoes{margin-left:auto;width:auto!important;padding:0 0 0 10px!important;gap:6px!important;overflow:visible!important;justify-content:flex-end!important;flex-wrap:nowrap}'
    + '.rc-topbar .rc-abas .tabs-acoes .btn{padding:3px 9px!important;font-size:12px!important}'
    /* tela estreita: a barra quebra em duas linhas (abas na de baixo) */
    + '@media(max-width:1500px){.rc-topbar.rc-com-abas{height:auto;min-height:40px;flex-wrap:wrap;row-gap:0}.rc-topbar.rc-com-abas .rc-brand{padding:5px 0}.rc-topbar.rc-com-abas .rc-nav{margin-left:auto}.rc-topbar .rc-abas{order:5;flex:1 0 100%;height:34px;overflow-x:auto;scrollbar-width:none;border-top:1px solid #27282f}}'
    + '@media print{.rc-topbar{display:none!important}}';

  var links = [
    /* ordem do fluxo (05/12/2026): o processo começa no Checklist (aba Processos) e o card do Acompanhamento é criado de lá */
    ['central', 'index.html', 'Central', 'Início', 'rc-central'],
    ['checklist', 'painel-checklist-redecon.html', 'Checklist', 'Começa aqui: processos do cliente, perguntas e checklist'],
    ['processos', 'redecon_processos.html', 'Acompanhamento', 'Etapas de cada processo até a conclusão'],
    ['simulacoes', 'simulacao.html', 'Simulações', 'Simulação de contemplação']
  ];
  var nav = links.map(function(l){
    var cls = [l[4] || '', l[0] === pagina ? 'on' : ''].filter(Boolean).join(' ');
    return '<a href="' + l[1] + '" title="' + l[3] + '"' + (cls ? ' class="' + cls + '"' : '') + (l[0] === pagina ? ' aria-current="page"' : '') + '>' + l[2] + '</a>';
  }).join('');

  var compacto = !!(s && s.dataset.compacto);
  var html = '<header class="rc-topbar' + (compacto ? ' rc-compacto' : '') + '">'
    + '<a class="rc-brand" href="index.html" title="Voltar à Central">'
    +   '<img class="rc-logo" src="img/logo-redecon-branca.png" alt="Redecon Consórcios">'
    +   (titulo ? '<span class="rc-sep" aria-hidden="true"></span><span class="rc-titulo">' + titulo + '</span>' : '')
    + '</a>'
    + '<nav class="rc-nav" aria-label="Ferramentas">' + nav + '</nav>'
    + '<div id="rc-userbox"></div>'
    + '</header>';

  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);
  document.body.insertAdjacentHTML('afterbegin', html);
  /* celular: o logo já leva à Central; o atalho da página aberta fica à vista */
  function mostrarAtivo(){ try{ var nv = document.querySelector('.rc-nav'), on = nv && nv.querySelector('a.on'); if(on && nv.scrollWidth > nv.clientWidth) nv.scrollLeft = Math.max(0, on.offsetLeft - nv.offsetLeft - 8); }catch(e){} }
  mostrarAtivo();
  window.addEventListener('resize', mostrarAtivo);
  /* abas da página dentro da barra: o elemento é movido (não copiado), então ids, eventos e seletores continuam valendo */
  var seletorAbas = s && s.dataset.abas;
  if(seletorAbas){
    var juntarAbas = function(){ try{
      var el = document.querySelector(seletorAbas), h = document.querySelector('.rc-topbar'), nv = h && h.querySelector('.rc-nav');
      if(!el || !h || el.parentNode === h) return;
      el.classList.add('rc-abas'); h.classList.add('rc-com-abas');
      h.insertBefore(el, nv);
    }catch(e){} };
    if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', juntarAbas); else juntarAbas();
  }
  /* compacto: some ao rolar para baixo; volta ao rolar para cima, no topo da página, ao encostar o mouse na borda ou ao focar um item da barra */
  if(compacto){ try{
    var hdr = document.querySelector('.rc-topbar'), lastY = window.pageYOffset || 0, tick = false;
    var mostrar = function(){ hdr.classList.remove('rc-oculta'); };
    window.addEventListener('scroll', function(){
      if(tick) return; tick = true;
      requestAnimationFrame(function(){
        var y = window.pageYOffset || 0, d = y - lastY;
        if(y < 60){ mostrar(); lastY = y; }
        else if(d > 8){ hdr.classList.add('rc-oculta'); lastY = y; }
        else if(d < -8){ mostrar(); lastY = y; }
        tick = false;
      });
    }, {passive:true});
    document.addEventListener('mousemove', function(e){ if(e.clientY < 8) mostrar(); }, {passive:true});
    hdr.addEventListener('focusin', mostrar);
  }catch(e){} }
  try{ var ub = document.getElementById('rc-userbox'); if(ub && window.MutationObserver) new MutationObserver(mostrarAtivo).observe(ub, {childList:true, subtree:true}); }catch(e){}   /* o e-mail e o Sair entram depois do login e apertam o menu */
})();

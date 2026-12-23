/* ============================================================
   Sistema do Amor — Mayara
   Scripts da página (separados do HTML para organizar no Git)
   ============================================================ */

(function(){
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var HEARTS = ["♥","❤","💗","💖","💕"];

  /* ---------- corações flutuando no fundo ---------- */
  var canvas = document.getElementById("hearts-bg");
  var ctx = canvas.getContext("2d");
  var W, H, parts = [];
  function resize(){
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize(); window.addEventListener("resize", resize);
  function spawn(init){
    return {
      x: Math.random()*W,
      y: init ? Math.random()*H : H + 30,
      s: 10 + Math.random()*20,
      v: .25 + Math.random()*.65,
      sway: Math.random()*Math.PI*2,
      swayV: .004 + Math.random()*.01,
      a: .10 + Math.random()*.30,
      hue: 335 + Math.random()*25
    };
  }
  for (var i=0;i<34;i++) parts.push(spawn(true));
  function heartPath(c,x,y,s){
    c.beginPath();
    c.moveTo(x, y + s*0.35);
    c.bezierCurveTo(x, y, x - s*0.55, y - s*0.15, x - s*0.55, y + s*0.28);
    c.bezierCurveTo(x - s*0.55, y + s*0.62, x, y + s*0.85, x, y + s*1.05);
    c.bezierCurveTo(x, y + s*0.85, x + s*0.55, y + s*0.62, x + s*0.55, y + s*0.28);
    c.bezierCurveTo(x + s*0.55, y - s*0.15, x, y, x, y + s*0.35);
    c.closePath();
  }
  function tick(){
    ctx.clearRect(0,0,W,H);
    parts.forEach(function(p,idx){
      p.y -= p.v; p.sway += p.swayV;
      var x = p.x + Math.sin(p.sway)*22;
      ctx.fillStyle = "hsla(" + p.hue + ",95%,72%," + p.a + ")";
      heartPath(ctx, x, p.y, p.s); ctx.fill();
      if (p.y < -40) parts[idx] = spawn(false);
    });
    requestAnimationFrame(tick);
  }
  if (!reduced) tick();

  /* ---------- explosão de corações ---------- */
  function burst(x, y, n){
    if (reduced) return;
    for (var i=0;i<n;i++){
      var el = document.createElement("span");
      el.className = "burst-heart";
      el.textContent = HEARTS[Math.floor(Math.random()*HEARTS.length)];
      var ang = Math.random()*Math.PI*2, dist = 70 + Math.random()*190;
      el.style.left = x + "px"; el.style.top = y + "px";
      el.style.fontSize = (15 + Math.random()*24) + "px";
      el.style.setProperty("--dx", Math.cos(ang)*dist + "px");
      el.style.setProperty("--dy", (Math.sin(ang)*dist - 90) + "px");
      el.style.setProperty("--rot", (Math.random()*260-130) + "deg");
      document.body.appendChild(el);
      (function(node){ setTimeout(function(){ node.remove(); }, 1600); })(el);
    }
  }
  function rain(n){
    if (reduced) return;
    for (var i=0;i<n;i++){
      var el = document.createElement("span");
      el.className = "rain-heart";
      el.textContent = HEARTS[Math.floor(Math.random()*HEARTS.length)];
      el.style.left = Math.random()*100 + "vw";
      el.style.fontSize = (16 + Math.random()*30) + "px";
      el.style.animationDuration = (2.4 + Math.random()*2.4) + "s";
      el.style.animationDelay = (Math.random()*1.4) + "s";
      document.body.appendChild(el);
      (function(node){ setTimeout(function(){ node.remove(); }, 7000); })(el);
    }
  }

  /* ---------- execução: código + medidor ---------- */
  var btnRun = document.getElementById("btn-run");
  var bootStatus = document.getElementById("boot-status");
  var termBody = document.getElementById("term-body");
  var consoleOut = document.getElementById("console-out");
  var meterFill = document.getElementById("meter-fill");
  var meterPct = document.getElementById("meter-pct");
  var meterMsg = document.getElementById("meter-msg");
  var meterWrap = document.getElementById("meter-wrap");
  var meterTrack = document.getElementById("meter-track");
  var running = false;

  var CODE = [
    '<span class="c-kw">const</span> <span class="c-var">amor</span> <span class="c-plain">= {</span>',
    '  <span class="c-var">esposa</span><span class="c-plain">:</span> <span class="c-str">"Mayara Silva"</span><span class="c-plain">,</span>',
    '  <span class="c-var">marido</span><span class="c-plain">:</span> <span class="c-str">"Wally"</span><span class="c-plain">,</span>',
    '  <span class="c-var">nivel</span><span class="c-plain">:</span> <span class="c-num">Infinity</span><span class="c-plain">,</span> <span class="c-com">// ∞ — sem teto</span>',
    '  <span class="c-var">validade</span><span class="c-plain">:</span> <span class="c-str">"para sempre"</span><span class="c-plain">,</span>',
    '  <span class="c-var">condicao</span><span class="c-plain">:</span> <span class="c-str">"nenhuma"</span><span class="c-plain">,</span>',
    '  <span class="c-var">saudadeQuandoLonge</span><span class="c-plain">:</span> <span class="c-num">true</span><span class="c-plain">,</span>',
    '  <span class="c-var">sorrisoDela</span><span class="c-plain">:</span> <span class="c-str">"meu ponto fraco"</span>',
    '<span class="c-plain">};</span>',
    '',
    '<span class="c-kw">function</span> <span class="c-fn">medirAmor</span><span class="c-plain">(</span><span class="c-var">amor</span><span class="c-plain">) {</span>',
    '  <span class="c-kw">return</span> <span class="c-var">amor</span><span class="c-plain">.</span><span class="c-var">nivel</span><span class="c-plain">;</span> <span class="c-com">// boa sorte, sistema…</span>',
    '<span class="c-plain">}</span>',
    '',
    '<span class="c-fn">medirAmor</span><span class="c-plain">(</span><span class="c-var">amor</span><span class="c-plain">);</span>'
  ];
  var LOGS = [
    {t:"▸ inicializando sistema do coração…", cls:"ok"},
    {t:"▸ usuária Mayara autenticada ♥ (acesso total liberado)", cls:"ok"},
    {t:"▸ carregando sentimentos… 100%", cls:"ok"},
    {t:"▸ medindo o amor do Wally…", cls:"warn"}
  ];

  function wait(ms){ return new Promise(function(r){ setTimeout(r, reduced ? Math.min(ms,60) : ms); }); }

  function runMeter(){
    return new Promise(function(resolve){
      var start = null, dur = reduced ? 200 : 2600;
      meterMsg.className = "meter-msg";
      meterMsg.textContent = "status: medindo… segura essa barra, amor.";
      function frame(ts){
        if (!start) start = ts;
        var p = Math.min((ts-start)/dur, 1);
        var eased = 1 - Math.pow(1-p, 2.2);
        var val = Math.round(eased * 187);
        meterFill.style.width = Math.min(val, 100) + "%";
        meterPct.textContent = val + "%";
        if (val >= 100 && val < 130) meterMsg.textContent = "status: passou de 100%?! o sistema não estava preparado para isso…";
        if (val >= 130 && val < 187) meterMsg.textContent = "status: ALERTA — valor muito acima do limite conhecido!!";
        if (p < 1) requestAnimationFrame(frame);
        else {
          meterPct.textContent = "∞%";
          meterMsg.className = "meter-msg err";
          meterMsg.textContent = "✖ ERRO FATAL: o valor excede o limite do sistema. Medição impossível — amor grande demais para caber em número.";
          meterWrap.classList.add("shake");
          meterTrack.classList.add("crack","boom");
          var r = meterTrack.getBoundingClientRect();
          burst(r.right - 30, r.top + r.height/2, 34);
          setTimeout(function(){ meterWrap.classList.remove("shake"); }, 600);
          resolve();
        }
      }
      requestAnimationFrame(frame);
    });
  }

  btnRun.addEventListener("click", function(){
    if (running) return;
    running = true;
    btnRun.disabled = true;
    btnRun.innerHTML = "⏳ Executando… <span class=\"mono\">amor.run()</span>";
    bootStatus.textContent = "executando… preparando o coração.";
    document.getElementById("execucao").scrollIntoView({behavior: reduced ? "auto" : "smooth", block:"start"});

    termBody.innerHTML = "";
    consoleOut.innerHTML = "";
    meterFill.style.width = "0%";
    meterPct.textContent = "0%";
    meterTrack.classList.remove("boom");

    var chain = wait(450);
    CODE.forEach(function(line){
      chain = chain.then(function(){
        var span = document.createElement("span");
        span.className = "ln";
        span.innerHTML = line === "" ? "&nbsp;" : line;
        termBody.appendChild(span);
        requestAnimationFrame(function(){ span.classList.add("on"); });
        return wait(line === "" ? 90 : 210);
      });
    });
    LOGS.forEach(function(log){
      chain = chain.then(function(){
        var span = document.createElement("span");
        span.className = "log " + log.cls;
        span.textContent = log.t;
        consoleOut.appendChild(span);
        requestAnimationFrame(function(){ span.classList.add("on"); });
        return wait(420);
      });
    });
    chain.then(function(){ return runMeter(); })
      .then(function(){ return wait(500); })
      .then(function(){
        var err = document.createElement("span");
        err.className = "log err";
        err.textContent = "✖ RangeError: amor fora do intervalo mensurável (Infinity)";
        consoleOut.appendChild(err);
        requestAnimationFrame(function(){ err.classList.add("on"); });
        return wait(650);
      })
      .then(function(){
        var ok = document.createElement("span");
        ok.className = "log ok";
        ok.textContent = "♥ conclusão do sistema: o Wally ama a Mayara mais do que qualquer número consegue dizer.";
        consoleOut.appendChild(ok);
        requestAnimationFrame(function(){ ok.classList.add("on"); });
        bootStatus.textContent = "sistema executado ♥ resultado: amor infinito, confirmado.";
        btnRun.disabled = false;
        btnRun.innerHTML = "↻ Executar de novo <span class=\"mono\">amor.run()</span>";
        running = false;
        rain(26);
      });
  });

  /* ---------- motivos ---------- */
  var MOTIVOS = [
    {icon:"☺", titulo:"Seu sorriso", texto:"É o primeiro arquivo que o sistema carrega de manhã e o último que ele fecha à noite. Seu sorriso arruma qualquer dia meu."},
    {icon:"♥", titulo:"Seu abraço", texto:"Meu lugar favorito não é um endereço, é um abraço: o seu. É ali que tudo fica bem, sempre."},
    {icon:"♪", titulo:"Sua risada", texto:"A trilha sonora oficial da minha vida. Se eu pudesse, colocava sua risada para tocar em loop infinito."},
    {icon:"★", titulo:"Sua força", texto:"Você enfrenta o mundo de cabeça erguida e ainda sobra carinho para mim. Te admiro mais a cada dia, amor."},
    {icon:"⌂", titulo:"Nossa companhia", texto:"Não importa o programa: se você está do lado, já virou o melhor lugar do mundo. Simples assim."},
    {icon:"∞", titulo:"Você ser você", texto:"Sem filtro, sem versão de teste: é você, do seu jeitinho, que eu escolho todos os dias. E escolheria em todas as vidas."}
  ];
  var grid = document.getElementById("motivos-grid");
  var progress = document.getElementById("motivos-progress");
  var opened = 0;
  MOTIVOS.forEach(function(m, i){
    var b = document.createElement("button");
    b.type = "button"; b.className = "motivo";
    b.setAttribute("aria-expanded","false");
    b.innerHTML = '<span class="idx">motivos[' + i + ']</span>' +
      '<span class="icon" aria-hidden="true">' + m.icon + '</span>' +
      '<h3>' + m.titulo + '</h3>' +
      '<span class="reveal">' + m.texto + '</span>' +
      '<span class="tap">▸ clica para abrir ♥</span>';
    b.addEventListener("click", function(ev){
      if (!b.classList.contains("open")){
        b.classList.add("open");
        b.setAttribute("aria-expanded","true");
        opened++;
        progress.innerHTML = opened >= MOTIVOS.length
          ? "motivos descobertos: <b>" + opened + " de " + MOTIVOS.length + "</b> — lista completa? Não. O sistema avisa: existem infinitos outros, ele só não conseguiu carregar todos ♥"
          : "motivos descobertos: <b>" + opened + " de " + MOTIVOS.length + "</b> — e contando para sempre…";
        burst(ev.clientX, ev.clientY, 12);
      }
    });
    grid.appendChild(b);
  });

  /* ---------- contador te amo ---------- */
  var count = 0;
  var counterNum = document.getElementById("counter-num");
  var counterMsg = document.getElementById("counter-msg");
  var bigHeart = document.getElementById("big-heart");
  var MILESTONES = [
    [1,   "Começou! <b>1 te amo</b> registrado — e isso é só o aquecimento, amor."],
    [10,  "<b>10 te amo!</b> O sistema já percebeu que você gostou do botão… e eu também."],
    [25,  "<b>25!</b> Cada clique seu, um coração meu batendo mais forte. Continua…"],
    [50,  "<b>50 te amo!</b> Metade de cem, e nem arranhou a superfície do que eu sinto."],
    [100, "<b>100 TE AMO!</b> O contador pediu arrego, mas o meu amor nem percebeu."],
    [200, "<b>200!</b> Nesse ritmo, o sistema vai precisar de um servidor só para a gente."],
    [500, "<b>500 te amo!</b> Oficialmente: você é a pessoa mais amada deste sistema. E de todos os outros."],
    [1000,"<b>1.000!</b> Mil vezes te amo — e eu diria mil vezes mais, sem pensar duas vezes. ♥"]
  ];
  bigHeart.addEventListener("click", function(ev){
    count++;
    counterNum.textContent = count.toLocaleString("pt-BR");
    for (var i=0;i<MILESTONES.length;i++){
      if (count === MILESTONES[i][0]) counterMsg.innerHTML = MILESTONES[i][1];
    }
    if (count > 1000 && count % 250 === 0){
      counterMsg.innerHTML = "<b>" + count.toLocaleString("pt-BR") + " te amo!</b> Sem limite, sem pausa, sem fim — igualzinho ao meu amor por você. ♥";
    }
    if (!reduced){
      var r = bigHeart.getBoundingClientRect();
      var el = document.createElement("span");
      el.className = "fly-heart";
      el.textContent = HEARTS[Math.floor(Math.random()*HEARTS.length)];
      el.style.left = (r.left + r.width/2 - 12 + (Math.random()*70-35)) + "px";
      el.style.top = (r.top + 6) + "px";
      el.style.setProperty("--dx", (Math.random()*130-65) + "px");
      el.style.setProperty("--rot", (Math.random()*90-45) + "deg");
      document.body.appendChild(el);
      setTimeout(function(){ el.remove(); }, 1200);
    }
    if (count % 50 === 0) burst(ev.clientX, ev.clientY, 22);
  });

  /* ---------- nossa história: revelar ao rolar + clicar ---------- */
  var tlItems = document.querySelectorAll(".tl-item");
  if ("IntersectionObserver" in window && !reduced) {
    var tlObserver = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          tlObserver.unobserve(entry.target);
        }
      });
    }, {threshold: 0.18, rootMargin: "0px 0px -40px 0px"});
    tlItems.forEach(function(item){ tlObserver.observe(item); });
  } else {
    tlItems.forEach(function(item){ item.classList.add("in"); });
  }
  tlItems.forEach(function(item){
    function celebrate(x, y){
      tlItems.forEach(function(other){ other.classList.remove("active"); });
      item.classList.add("active");
      burst(x, y, item.classList.contains("tl-now") ? 36 : 16);
      if (item.classList.contains("tl-now")) rain(24);
    }
    item.addEventListener("click", function(ev){ celebrate(ev.clientX, ev.clientY); });
    item.addEventListener("keydown", function(ev){
      if (ev.key === "Enter" || ev.key === " ") {
        ev.preventDefault();
        var r = item.getBoundingClientRect();
        celebrate(r.left + r.width/2, r.top + 40);
      }
    });
  });

  /* tempo de execução juntos, desde 30/10/2016 */
  var diasEl = document.getElementById("dias-juntos");
  if (diasEl) {
    var inicio = new Date(2016, 9, 30); /* 30 de outubro de 2016 */
    var hoje = new Date();
    var dias = Math.floor((new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate()) - inicio) / 86400000);
    diasEl.textContent = dias.toLocaleString("pt-BR") + " dias";
  }

  /* ---------- pergunta final: Sim cresce, Não foge ---------- */
  var arena = document.getElementById("ask-arena");
  var btnSim = document.getElementById("btn-sim");
  var btnNao = document.getElementById("btn-nao");
  var taunt = document.getElementById("ask-taunt");
  var dodges = 0;
  var TAUNTS = [
    "opa… o botão “Não” escorregou. tenta de novo? 😏",
    "ih, fugiu de novo! esse botão tem medo da verdade…",
    "o sistema registrou: “Não” não é uma opção válida aqui ♥",
    "repara que o “Sim” está crescendo… é o destino, amor.",
    "desiste do “Não”, ele já desistiu de você kkk",
    "último aviso do sistema: clica no “Sim”, meu amor ♥"
  ];
  function dodge(){
    dodges++;
    var aw = arena.clientWidth, ah = arena.clientHeight;
    var bw = btnNao.offsetWidth, bh = btnNao.offsetHeight;
    var maxX = Math.max(aw - bw, 0), maxY = Math.max(ah - bh, 0);
    var x = Math.random()*maxX, y = Math.random()*maxY;
    btnNao.style.left = x + "px";
    btnNao.style.top = y + "px";
    btnNao.style.transform = "none";
    var scale = Math.min(1 + dodges*0.13, 1.72);
    btnSim.style.transform = "translateX(calc(-100% - 14px)) scale(" + scale + ")";
    taunt.textContent = TAUNTS[Math.min(dodges-1, TAUNTS.length-1)];
    if (dodges >= 6){
      btnNao.textContent = "tá, eu sei… ♥";
      btnNao.style.opacity = ".55";
    }
  }
  btnNao.addEventListener("pointerenter", function(e){ if (e.pointerType === "mouse") dodge(); });
  btnNao.addEventListener("touchstart", function(e){ e.preventDefault(); dodge(); }, {passive:false});
  btnNao.addEventListener("click", function(e){
    e.preventDefault();
    if (dodges >= 6){ sayYes(); } else { dodge(); }
  });

  var finale = document.getElementById("finale");
  var saidYes = false;
  function sayYes(){
    if (saidYes) return;
    saidYes = true;
    taunt.textContent = "✓ resposta registrada: ela sabe. e vai saber para sempre ♥";
    btnSim.textContent = "Eu sei ♥";
    finale.classList.add("show");
    rain(70);
    var r = btnSim.getBoundingClientRect();
    burst(r.left + r.width/2, r.top + r.height/2, 40);
    setTimeout(function(){
      finale.scrollIntoView({behavior: reduced ? "auto" : "smooth", block:"start"});
    }, reduced ? 50 : 650);
  }
  btnSim.addEventListener("click", sayYes);
})();

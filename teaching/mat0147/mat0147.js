// MAT0147 — Cálculo II para Economia: listas de materiais e figuras interativas.
// Sem bibliotecas. Os textos seguem o idioma do site (PT; EN para os demais).
(function(){
  'use strict';

  // =====================================================================
  // 1. MATERIAIS  (para acrescentar um item: ponha o PDF em pdf/ e uma linha aqui)
  // =====================================================================
  var GUIDES = [
    { pt:'Bloco 1 · Vetores, álgebra linear e a geometria de ℝⁿ', en:'Part 1 · Vectors, linear algebra and the geometry of ℝⁿ', items:[
      ['Aula01','1','Por que estudar funções de várias variáveis?','Why study functions of several variables?'],
      ['Aulas02-04','2–4','Vetores, produto interno, retas e planos','Vectors, inner product, lines and planes'],
      ['Aulas05-09','5–9','Sistemas lineares, eliminação de Gauss, matrizes, determinantes e aplicações lineares','Linear systems, Gaussian elimination, matrices, determinants and linear maps'],
      ['Aulas10-11','10–11','Sequências, limites e a geometria de ℝᵐ','Sequences, limits and the geometry of ℝᵐ'],
      ['Aulas12-13','12–13','Funções de ℝᵏ em ℝⁿ e aplicações contínuas','Functions from ℝᵏ to ℝⁿ and continuous maps']
    ]},
    { pt:'Bloco 2 · Funções de várias variáveis e suas derivadas', en:'Part 2 · Functions of several variables and their derivatives', items:[
      ['Aula16','16','Funções, curvas e superfícies','Functions, curves and surfaces'],
      ['Aulas17-21','17–21','Derivadas parciais, plano tangente e diferenciabilidade','Partial derivatives, the tangent plane and differentiability'],
      ['Aulas22-23','22–23','A regra da cadeia','The chain rule'],
      ['Aula24','24','Derivada direcional e gradiente','Directional derivative and gradient']
    ]},
    { pt:'Bloco 3 · Máximos e mínimos sem restrições', en:'Part 3 · Unconstrained maxima and minima', items:[
      ['Aula26','26','Máximos e mínimos: pontos críticos','Maxima and minima: critical points'],
      ['Aula27','27','Máximos e mínimos: a matriz Hessiana','Maxima and minima: the Hessian matrix'],
      ['Aula31','31','O polinômio de Taylor de grau 2 e o teste da segunda derivada','The Taylor polynomial of degree 2 and the second derivative test'],
      ['Aula32','32','Máximos e mínimos globais','Global maxima and minima']
    ]},
    { pt:'Bloco 4 · Função implícita e função inversa', en:'Part 4 · Implicit and inverse functions', items:[
      ['Aula35','35','Teorema da função implícita (1): uma equação','Implicit function theorem (1): one equation'],
      ['Aula36','36','Teorema da função implícita (2): economia, mais variáveis e sistemas','Implicit function theorem (2): economics, more variables and systems'],
      ['Aula37','37','Teorema da função implícita (3): sistemas','Implicit function theorem (3): systems'],
      ['Aula38','38','Teorema da função implícita (4): caso geral','Implicit function theorem (4): the general case'],
      ['Aula39','39','Teorema da função inversa','The inverse function theorem']
    ]},
    { pt:'Bloco 5 · Multiplicadores de Lagrange', en:'Part 5 · Lagrange multipliers', items:[
      ['Aula34','34','Multiplicadores de Lagrange (baby version)','Lagrange multipliers (baby version)'],
      ['Aula40','40','Otimização com restrições: multiplicadores de Lagrange','Constrained optimization: Lagrange multipliers'],
      ['Aula41','41','Lagrange com várias restrições','Lagrange with several constraints'],
      ['Aula42','42','Máximos e mínimos globais com multiplicadores de Lagrange','Global maxima and minima with Lagrange multipliers']
    ]}
  ];
  // [arquivo, rótulo PT, rótulo EN, título PT, título EN]
  var LISTS = [
    ['Lista1','Lista 1','Set 1','Vetores','Vectors'],
    ['Lista2','Lista 2','Set 2','Matrizes e sistemas lineares','Matrices and linear systems'],
    ['Lista3','Lista 3','Set 3','Sequências, série geométrica, conjuntos abertos e fechados, aplicações contínuas','Sequences, geometric series, open and closed sets, continuous maps'],
    ['Bonus','Bônus','Bonus','A teia de aranha','The cobweb'],
    ['Lista4','Lista 4','Set 4','Curvas e superfícies, derivadas parciais, plano tangente e aproximação linear','Curves and surfaces, partial derivatives, tangent plane and linear approximation'],
    ['Lista6','Lista 6','Set 6','Preparação para o simulado e a P2','Preparation for the mock exam and Exam 2'],
    ['Lista7','Lista 7','Set 7','Polinômio de Taylor de grau 2 e máximos e mínimos globais','Taylor polynomial of degree 2 and global maxima and minima'],
    ['Lista8','Lista 8','Set 8','Teorema da função implícita e teorema da função inversa','Implicit and inverse function theorems'],
    ['Lista8b','Lista 8b','Set 8b','Adicional à Lista 8 sobre o teorema da função implícita','Additional problems on the implicit function theorem'],
    ['Lista9','Lista 9','Set 9','Multiplicadores de Lagrange','Lagrange multipliers']
  ];
  var EXAMS = [
    ['SimuladoP1','30/08','30 Aug','Simulado da P1','Mock exam 1'],
    ['P1-A','04/09','4 Sep','Prova 1: vetores, retas e planos, curvas, curvas de nível','Exam 1: vectors, lines and planes, curves, level curves'],
    ['SimuladoP2','16/10','16 Oct','Simulado da P2','Mock exam 2'],
    ['P2-A','19/10','19 Oct','Prova 2: funções de várias variáveis, derivadas parciais, gradiente, plano tangente','Exam 2: functions of several variables, partial derivatives, gradient, tangent plane'],
    ['SimuladoP3','27/11','27 Nov','Simulado da P3','Mock exam 3'],
    ['P3-A','30/11','30 Nov','Prova 3: máximos e mínimos, multiplicadores de Lagrange, função implícita e inversa','Exam 3: maxima and minima, Lagrange multipliers, implicit and inverse functions']
  ];
  var QUIZZES = [
    ['Provinha1','10/08','10 Aug','Provinha 1: vetores, produto escalar, retas','Quiz 1: vectors, dot product, lines'],
    ['Provinha2','17/08','17 Aug','Provinha 2: dependência linear, projeção, sistemas lineares','Quiz 2: linear dependence, projection, linear systems'],
    ['Provinha3','24/08','24 Aug','Provinha 3: determinante, inversa, transformações lineares','Quiz 3: determinant, inverse, linear transformations'],
    ['Provinha4','21/09','21 Sep','Provinha 4: curvas em ℝ³, derivadas parciais, plano tangente','Quiz 4: curves in ℝ³, partial derivatives, tangent plane'],
    ['Abaka','05/10','5 Oct','Jogo ABAKA: regras e problemas','The ABAKA game: rules and problems'],
    ['Provinha5','09/11','9 Nov','Provinha 5: teorema da função implícita','Quiz 5: implicit function theorem'],
    ['Provinha6','23/11','23 Nov','Provinha 6: multiplicadores de Lagrange','Quiz 6: Lagrange multipliers']
  ];
  function pt(){ return window.LANG === 'pt'; }
  function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;'); }
  function row(key, file, title){
    return '<li><span class="k">'+esc(key)+'</span><span class="v"><a href="pdf/'+file+'.pdf">'+esc(title)+'</a></span></li>';
  }
  function fill(id, rows){
    var e = document.getElementById(id);
    if (!e) return;
    var s = '';
    for (var i=0;i<rows.length;i++){ var r = rows[i]; s += row(pt()?r[1]:r[2], r[0], pt()?r[3]:r[4]); }
    e.innerHTML = s;
  }
  function renderMaterials(){
    var g = document.getElementById('guides');
    if (g){
      var s = '';
      for (var i=0;i<GUIDES.length;i++){
        var b = GUIDES[i];
        s += '<h3>'+esc(pt()?b.pt:b.en)+'</h3><ul class="mlist">';
        for (var j=0;j<b.items.length;j++){
          var it = b.items[j], many = it[1].indexOf('–') >= 0;
          var key = pt() ? (many?'Aulas ':'Aula ')+it[1] : (many?'Lectures ':'Lecture ')+it[1];
          s += row(key, it[0], pt()?it[2]:it[3]);
        }
        s += '</ul>';
      }
      g.innerHTML = s;
    }
    fill('lists', LISTS); fill('exams', EXAMS); fill('quizzes', QUIZZES);
  }

  // =====================================================================
  // 2. FERRAMENTAS PARA AS FIGURAS
  // =====================================================================
  function num(v, d){
    var s = v.toFixed(d == null ? 2 : d);
    if (parseFloat(s) === 0) s = (0).toFixed(d == null ? 2 : d);
    return pt() ? s.replace('.', ',') : s;
  }
  function r1(v){ return Math.round(v*10)/10; }
  function clamp(v, a, b){ return Math.max(a, Math.min(b, v)); }
  function $(id){ return document.getElementById(id); }
  function set(id, html){ var e = $(id); if (e) e.innerHTML = html; }

  function Plot(o){ for (var k in o) this[k] = o[k]; }
  Plot.prototype.X = function(x){ return this.l + (x-this.x0)/(this.x1-this.x0)*this.w; };
  Plot.prototype.Y = function(y){ return this.t + this.h - (y-this.y0)/(this.y1-this.y0)*this.h; };
  Plot.prototype.ix = function(px){ return this.x0 + (px-this.l)/this.w*(this.x1-this.x0); };
  Plot.prototype.iy = function(py){ return this.y0 + (this.t+this.h-py)/this.h*(this.y1-this.y0); };
  Plot.prototype.path = function(pts, cls, clip){
    var d = '', pen = false;
    for (var i=0;i<pts.length;i++){
      var x = pts[i][0], y = pts[i][1];
      if (!isFinite(x) || !isFinite(y)){ pen = false; continue; }
      d += (pen?'L':'M') + r1(this.X(x)) + ' ' + r1(this.Y(y));
      pen = true;
    }
    return '<path class="'+cls+'" d="'+d+'"'+(clip?' clip-path="url(#'+clip+')"':'')+'/>';
  };
  // eixos: no canto (quadrante positivo) ou cruzando na origem
  Plot.prototype.axes = function(xl, yl, step, cross){
    var s = '', ax = cross ? this.X(0) : this.l, ay = cross ? this.Y(0) : this.t+this.h, v;
    s += '<path class="ax" d="M'+this.l+' '+ay+'H'+(this.l+this.w)+'M'+ax+' '+(this.t+this.h)+'V'+this.t+'"/>';
    for (v = Math.ceil(this.x0/step)*step; v <= this.x1+1e-9; v += step){
      if (cross && Math.abs(v) < 1e-9) continue;
      s += '<path class="tk" d="M'+r1(this.X(v))+' '+ay+'v5"/><text x="'+r1(this.X(v))+'" y="'+(ay+18)+'" text-anchor="middle">'+v+'</text>';
    }
    for (v = Math.ceil(this.y0/step)*step; v <= this.y1+1e-9; v += step){
      if (Math.abs(v) < 1e-9) continue;
      s += '<path class="tk" d="M'+ax+' '+r1(this.Y(v))+'h-5"/><text x="'+(ax-9)+'" y="'+(r1(this.Y(v))+4)+'" text-anchor="end">'+v+'</text>';
    }
    s += '<text class="lab" x="'+(this.l+this.w-4)+'" y="'+(ay-8)+'" text-anchor="end">'+xl+'</text>';
    s += '<text class="lab" x="'+(ax+9)+'" y="'+(this.t+12)+'">'+yl+'</text>';
    return s;
  };
  function arrow(x1, y1, x2, y2, col){
    var a = Math.atan2(y2-y1, x2-x1), h = 10, w = 0.42;
    var bx = x2 - 0.7*h*Math.cos(a), by = y2 - 0.7*h*Math.sin(a);
    return '<line class="s-'+col+'" x1="'+r1(x1)+'" y1="'+r1(y1)+'" x2="'+r1(bx)+'" y2="'+r1(by)+'"/>'+
      '<polygon class="f-'+col+'" points="'+r1(x2)+','+r1(y2)+' '+
      r1(x2-h*Math.cos(a-w))+','+r1(y2-h*Math.sin(a-w))+' '+r1(x2-h*Math.cos(a+w))+','+r1(y2-h*Math.sin(a+w))+'"/>';
  }
  // prepara o SVG: área de recorte, camada dinâmica e ponto arrastável
  function stage(id, P){
    var svg = document.querySelector('#'+id+' svg');
    if (!svg) return null;
    var NS = 'http://www.w3.org/2000/svg';
    function mk(tag, at, parent){ var e = document.createElementNS(NS, tag); for (var k in at) e.setAttribute(k, at[k]); parent.appendChild(e); return e; }
    var defs = mk('defs', {}, svg), cp = mk('clipPath', {id:id+'-clip'}, defs);
    mk('rect', {x:P.l, y:P.t, width:P.w, height:P.h}, cp);
    var dyn = mk('g', {}, svg);
    var hg = mk('g', {'class':'hg', tabindex:'0', role:'slider', 'aria-label':'point'}, svg);
    mk('circle', {'class':'hit', r:22}, hg);
    mk('circle', {'class':'handle', r:7.5}, hg);
    return { svg:svg, dyn:dyn, hg:hg, clip:id+'-clip',
      place:function(px, py){ hg.setAttribute('transform', 'translate('+r1(px)+' '+r1(py)+')'); } };
  }
  function drag(F, onMove, onKey){
    var on = false;
    F.hg.addEventListener('pointerdown', function(e){ on = true; try{ F.hg.setPointerCapture(e.pointerId); }catch(_){} e.preventDefault(); });
    F.hg.addEventListener('pointermove', function(e){
      if (!on) return;
      var r = F.svg.getBoundingClientRect(), vb = F.svg.viewBox.baseVal;
      onMove((e.clientX-r.left)*vb.width/r.width, (e.clientY-r.top)*vb.height/r.height);
    });
    function off(){ on = false; }
    F.hg.addEventListener('pointerup', off); F.hg.addEventListener('pointercancel', off);
    F.hg.addEventListener('keydown', function(e){
      var k = {ArrowLeft:[-1,0], ArrowRight:[1,0], ArrowUp:[0,1], ArrowDown:[0,-1]}[e.key];
      if (k){ onKey(k[0], k[1]); e.preventDefault(); }
    });
  }
  function range(id, S, key, draw){
    var e = $(id); if (!e) return;
    e.addEventListener('input', function(){ S[key] = parseFloat(e.value); draw(); });
  }
  var redraws = [];

  // =====================================================================
  // 3. FIGURA: o problema do consumidor (Lagrange)
  // =====================================================================
  (function(){
    var P = new Plot({x0:0, x1:14, y0:0, y1:14, l:44, t:14, w:380, h:380});
    var F = stage('figLag', P); if (!F) return;
    var S = {a:0.5, p1:2, p2:1, R:12, s:0.2};
    function U(x, y){ return Math.pow(x, S.a)*Math.pow(y, 1-S.a); }
    function level(c){
      var pts = [];
      for (var i=0;i<=280;i++){
        var x = 0.02 + i*0.05, y = Math.pow(c/Math.pow(x, S.a), 1/(1-S.a));
        pts.push(y > 60 ? [NaN, NaN] : [x, y]);
      }
      return pts;
    }
    function draw(){
      var X0 = S.R/S.p1, Y0 = S.R/S.p2;
      var bx = S.s*X0, by = (1-S.s)*Y0, ox = S.a*X0, oy = (1-S.a)*Y0;
      var Ub = U(bx, by), Uo = U(ox, oy), atOpt = Math.abs(S.s - S.a) < 0.012;
      var s = '<polygon class="f-soft" points="'+P.X(0)+','+P.Y(0)+' '+r1(P.X(X0))+','+P.Y(0)+' '+P.X(0)+','+r1(P.Y(Y0))+'"/>';
      for (var c=2;c<=12;c+=2) s += P.path(level(c), 'lv', F.clip);
      if (!atOpt) s += P.path(level(Ub), 'lv-b', F.clip);
      s += P.path(level(Uo), 's-warm', F.clip);
      s += '<line class="s-acc" x1="'+r1(P.X(X0))+'" y1="'+P.Y(0)+'" x2="'+P.X(0)+'" y2="'+r1(P.Y(Y0))+'" clip-path="url(#'+F.clip+')"/>';
      s += P.axes('x', 'y', 2, false);
      s += '<circle class="dot-o" cx="'+r1(P.X(ox))+'" cy="'+r1(P.Y(oy))+'" r="6"/>';
      // setas no ponto escolhido: gradiente de U e vetor de preços (só as direções)
      var gx = S.a*Ub/bx, gy = (1-S.a)*Ub/by, gn = Math.sqrt(gx*gx+gy*gy), pn = Math.sqrt(S.p1*S.p1+S.p2*S.p2);
      var px = P.X(bx), py = P.Y(by), Lg = 62, Lp = 44;
      s += arrow(px, py, px+Lg*gx/gn, py-Lg*gy/gn, 'warm');
      s += arrow(px, py, px+Lp*S.p1/pn, py-Lp*S.p2/pn, 'acc');
      s += '<text class="t-warm" x="'+r1(px+(Lg+10)*gx/gn)+'" y="'+r1(py-(Lg+10)*gy/gn+4)+'">∇U</text>';
      var sd = (S.p1*gy - S.p2*gx) > 0 ? 1 : -1;   // rótulo do lado oposto ao de ∇U
      s += '<text class="t-acc" text-anchor="middle" x="'+r1(px+Lp*S.p1/pn+sd*14*S.p2/pn)+'" y="'+r1(py-Lp*S.p2/pn+sd*14*S.p1/pn+5)+'">p</text>';
      F.dyn.innerHTML = s;
      F.place(px, py);

      var tms = (S.a/(1-S.a))*(by/bx), pr = S.p1/S.p2;
      set('lag-p1-v', num(S.p1, 1)); set('lag-p2-v', num(S.p2, 1)); set('lag-R-v', num(S.R, 1)); set('lag-a-v', num(S.a, 2));
      set('lag-s-v', '(' + num(bx, 1) + '; ' + num(by, 1) + ')');
      set('lag-U', num(Ub)); set('lag-tms', num(tms)); set('lag-pr', num(pr));
      set('lag-V', num(Uo) + (pt() ? ' em (' : ' at (') + num(ox, 1) + '; ' + num(oy, 1) + ')');
      set('lag-lam', num(Uo/S.R, 3));
      var st = $('lag-status');
      if (st){
        if (atOpt){
          st.className = 'status ok';
          st.innerHTML = pt() ? 'Ótimo: TMS = <i>p</i><sub>1</sub>/<i>p</i><sub>2</sub>, as setas ficam paralelas e a curva de indiferença tangencia a reta.'
                              : 'Optimum: MRS = <i>p</i><sub>1</sub>/<i>p</i><sub>2</sub>, the arrows are parallel and the indifference curve is tangent to the line.';
        } else if (tms > pr){
          st.className = 'status';
          st.innerHTML = pt() ? 'TMS &gt; <i>p</i><sub>1</sub>/<i>p</i><sub>2</sub>: vale a pena trocar bem 2 por bem 1 (mova o ponto para a direita).'
                              : 'MRS &gt; <i>p</i><sub>1</sub>/<i>p</i><sub>2</sub>: it pays to trade good 2 for good 1 (move the point to the right).';
        } else {
          st.className = 'status';
          st.innerHTML = pt() ? 'TMS &lt; <i>p</i><sub>1</sub>/<i>p</i><sub>2</sub>: vale a pena trocar bem 1 por bem 2 (mova o ponto para a esquerda).'
                              : 'MRS &lt; <i>p</i><sub>1</sub>/<i>p</i><sub>2</sub>: it pays to trade good 1 for good 2 (move the point to the left).';
        }
      }
      var sl = $('lag-s'); if (sl && Math.abs(parseFloat(sl.value) - S.s) > 0.004) sl.value = S.s;
    }
    function setS(v){ S.s = clamp(v, 0.03, 0.97); if (Math.abs(S.s - S.a) < 0.012) S.s = S.a; draw(); }
    range('lag-p1', S, 'p1', draw); range('lag-p2', S, 'p2', draw); range('lag-R', S, 'R', draw); range('lag-a', S, 'a', draw);
    var sl = $('lag-s'); if (sl) sl.addEventListener('input', function(){ setS(parseFloat(sl.value)); });
    var go = $('lag-go'); if (go) go.addEventListener('click', function(){ S.s = S.a; draw(); });
    drag(F, function(px, py){
      // projeta o cursor sobre a reta orçamentária
      var X0 = S.R/S.p1, Y0 = S.R/S.p2, x = P.ix(px), y = P.iy(py);
      setS((x*X0 - (y - Y0)*Y0)/(X0*X0 + Y0*Y0));
    }, function(dx, dy){ setS(S.s + 0.01*(dx - dy)); });
    redraws.push(draw); draw();
  })();

  // =====================================================================
  // 4. FIGURA: curvas de nível e gradiente
  // =====================================================================
  (function(){
    var P = new Plot({x0:0, x1:10, y0:0, y1:10, l:44, t:14, w:380, h:380});
    var F = stage('figLev', P); if (!F) return;
    var S = {a:0.5, x:3.5, y:5.5};
    function f(x, y){ return Math.pow(x, S.a)*Math.pow(y, 1-S.a); }
    function level(c){
      var pts = [];
      for (var i=0;i<=250;i++){
        var x = 0.02 + i*0.04, y = Math.pow(c/Math.pow(x, S.a), 1/(1-S.a));
        pts.push(y > 40 ? [NaN, NaN] : [x, y]);
      }
      return pts;
    }
    function draw(){
      var v = f(S.x, S.y), fx = S.a*v/S.x, fy = (1-S.a)*v/S.y;
      var s = '';
      for (var c=1;c<=9;c++) s += P.path(level(c), 'lv', F.clip);
      s += P.path(level(v), 's-acc', F.clip);
      var px = P.X(S.x), py = P.Y(S.y), n = Math.sqrt(fx*fx+fy*fy), k = P.w/10;
      // tangente à curva de nível: direção (f_y, −f_x)
      var T = 95;
      s += '<line class="s-ink dash" x1="'+r1(px-T*fy/n)+'" y1="'+r1(py-T*fx/n)+'" x2="'+r1(px+T*fy/n)+'" y2="'+r1(py+T*fx/n)+'" clip-path="url(#'+F.clip+')"/>';
      var Lg = clamp(n*k*2.2, 26, 120);
      s += arrow(px, py, px+Lg*fx/n, py-Lg*fy/n, 'warm');
      s += '<text class="t-warm" x="'+r1(px+(Lg+8)*fx/n)+'" y="'+r1(py-(Lg+8)*fy/n+4)+'">∇f</text>';
      s += P.axes('x', 'y', 2, false);
      F.dyn.innerHTML = s;
      F.place(px, py);
      set('lev-a-v', num(S.a, 2));
      set('lev-P', '(' + num(S.x, 1) + '; ' + num(S.y, 1) + ')');
      set('lev-f', num(v)); set('lev-fx', num(fx)); set('lev-fy', num(fy)); set('lev-tms', num(fx/fy));
    }
    function move(x, y){ S.x = clamp(x, 0.4, 9.6); S.y = clamp(y, 0.4, 9.6); draw(); }
    range('lev-a', S, 'a', draw);
    drag(F, function(px, py){ move(P.ix(px), P.iy(py)); }, function(dx, dy){ move(S.x + 0.1*dx, S.y + 0.1*dy); });
    redraws.push(draw); draw();
  })();

  // =====================================================================
  // 5. FIGURA: teorema da função implícita,  F(x, y) = y³ − c·y − x = 0
  // =====================================================================
  (function(){
    var P = new Plot({x0:-3, x1:3, y0:-2, y1:2, l:15, t:20, w:450, h:300});
    var F = stage('figTFI', P); if (!F) return;
    var S = {c:1, y:1.2};
    function xof(y){ return y*y*y - S.c*y; }
    function fit(){ S.y = clamp(S.y, -1.9, 1.9); while (Math.abs(xof(S.y)) > 2.85) S.y *= 0.985; }
    function draw(){
      fit();
      var x0 = xof(S.y), Fy = 3*S.y*S.y - S.c, bad = Math.abs(Fy) < 0.12;
      var fold = S.c > 0 ? Math.sqrt(S.c/3) : 0, i, y, pts = [], br = [];
      // ramo que contém o ponto: é o pedaço da curva que é gráfico de y(x)
      var lo = -2, hi = 2;
      if (S.c > 0){ if (S.y > fold) lo = fold; else if (S.y < -fold) hi = -fold; else { lo = -fold; hi = fold; } }
      for (i=0;i<=400;i++){ y = -2 + i*0.01; pts.push([xof(y), y]); if (y >= lo-1e-9 && y <= hi+1e-9) br.push([xof(y), y]); }
      var s = P.axes('x', 'y', 1, true);
      s += P.path(pts, 's-acc', F.clip);
      if (!bad) s += P.path(br, 's-warm', F.clip);
      var px = P.X(x0), py = P.Y(S.y), k = P.w/6;
      if (!bad){
        var hw = 0.38*k;
        s += '<rect class="f-win" x="'+r1(px-hw)+'" y="'+r1(py-hw)+'" width="'+r1(2*hw)+'" height="'+r1(2*hw)+'" clip-path="url(#'+F.clip+')"/>';
      }
      // tangente: vetor (dx/dy, 1) = (F_y, 1)
      var n = Math.sqrt(Fy*Fy + 1), T = 80;
      s += '<line class="s-ink dash" x1="'+r1(px-T*Fy/n)+'" y1="'+r1(py+T/n)+'" x2="'+r1(px+T*Fy/n)+'" y2="'+r1(py-T/n)+'" clip-path="url(#'+F.clip+')"/>';
      if (S.c > 0){
        s += '<circle class="dot-m" cx="'+r1(P.X(xof(fold)))+'" cy="'+r1(P.Y(fold))+'" r="5"/>';
        s += '<circle class="dot-m" cx="'+r1(P.X(xof(-fold)))+'" cy="'+r1(P.Y(-fold))+'" r="5"/>';
      }
      F.dyn.innerHTML = s;
      F.place(px, py);
      set('tfi-c-v', num(S.c, 1)); set('tfi-y-v', num(S.y, 2));
      set('tfi-P', '(' + num(x0) + '; ' + num(S.y) + ')');
      set('tfi-Fx', num(-1, 0)); set('tfi-Fy', num(Fy));
      set('tfi-d', bad ? (pt() ? 'não existe' : 'does not exist') : num(1/Fy));
      var st = $('tfi-status');
      if (st){
        if (bad){
          st.className = 'status warn';
          st.innerHTML = pt() ? '<i>F<sub>y</sub></i> = 0: a tangente é vertical e o teorema não se aplica. Perto deste ponto a curva não é gráfico de uma função <i>y</i>(<i>x</i>).'
                              : '<i>F<sub>y</sub></i> = 0: the tangent is vertical and the theorem does not apply. Near this point the curve is not the graph of a function <i>y</i>(<i>x</i>).';
        } else {
          st.className = 'status ok';
          st.innerHTML = pt() ? '<i>F<sub>y</sub></i> ≠ 0: perto do ponto a curva é o gráfico de uma função <i>y</i>(<i>x</i>) (trecho laranja), com derivada −<i>F<sub>x</sub></i>/<i>F<sub>y</sub></i>.'
                              : '<i>F<sub>y</sub></i> ≠ 0: near the point the curve is the graph of a function <i>y</i>(<i>x</i>) (orange piece), with derivative −<i>F<sub>x</sub></i>/<i>F<sub>y</sub></i>.';
        }
      }
      var sl = $('tfi-y'); if (sl && Math.abs(parseFloat(sl.value) - S.y) > 0.006) sl.value = S.y;
    }
    function setY(v){
      S.y = v;
      // "encaixa" nos pontos de dobra, para ser fácil parar exatamente neles
      if (S.c > 0){ var f = Math.sqrt(S.c/3); if (Math.abs(S.y - f) < 0.035) S.y = f; if (Math.abs(S.y + f) < 0.035) S.y = -f; }
      draw();
    }
    range('tfi-c', S, 'c', draw);
    var sl = $('tfi-y'); if (sl) sl.addEventListener('input', function(){ setY(parseFloat(sl.value)); });
    drag(F, function(px, py){ setY(P.iy(py)); }, function(dx, dy){ setY(S.y + 0.02*(dy !== 0 ? dy : dx)); });
    redraws.push(draw); draw();
  })();

  // =====================================================================
  // 5b. FIGURA 3D: superfície z = x³ + 3xy² − 3x, pontos críticos e teste da 2ª derivada
  //     (gira em qualquer direção, tem zoom; o plano tangente é ordenado junto com a superfície)
  // =====================================================================
  (function(){
    var svg = document.querySelector('#figSurf svg'); if (!svg) return;
    var NS = 'http://www.w3.org/2000/svg';
    function mk(tag, at, parent){ var e = document.createElementNS(NS, tag); for (var k in at) e.setAttribute(k, at[k]); parent.appendChild(e); return e; }
    var gS = mk('g', {}, svg), gO = mk('g', {}, svg);
    var hg = mk('g', {'class':'hg', tabindex:'0', role:'slider', 'aria-label':'point'}, svg);
    mk('circle', {'class':'hit', r:22}, hg); mk('circle', {'class':'handle', r:7.5}, hg);

    var D = Math.PI/180, PHI0 = 45*D, EL0 = 42*D;
    var S = {x:0.55, y:0.65, phi:PHI0, el:EL0, zoom:1, plane:true, grad:true};
    var SC = 100, CX = 240, CY = 176, ZS = 0.36, ZF = -2.6, RM = 1.5;
    var CRIT = [[-1,0,'max'], [1,0,'min'], [0,1,'sad'], [0,-1,'sad']];
    function f(x, y){ return x*x*x + 3*x*y*y - 3*x; }

    // malha da superfície (não muda): coordenadas polares
    var NR = 14, NT = 56, MESH = [], i, j;
    for (i=0;i<=NR;i++){ MESH.push([]);
      for (j=0;j<=NT;j++){ var r = RM*i/NR, th = 2*Math.PI*j/NT, x = r*Math.cos(th), y = r*Math.sin(th); MESH[i].push([x, y, f(x, y)]); } }

    // projeção: gira (phi), inclina (el), aproxima (zoom) e, com zoom, centra no ponto escolhido
    var V = {};
    function view(){
      V.c = Math.cos(S.phi); V.s = Math.sin(S.phi); V.sE = Math.sin(S.el); V.cE = Math.cos(S.el);
      V.k = SC*S.zoom; V.u0 = 0; V.v0 = 0;
      var t = clamp(S.zoom - 1, 0, 1), z = f(S.x, S.y);
      var xr = S.x*V.c - S.y*V.s, yr = S.x*V.s + S.y*V.c;
      V.u0 = t*xr; V.v0 = t*(yr*V.sE + z*ZS*V.cE);
    }
    function pr(x, y, z){
      var xr = x*V.c - y*V.s, yr = x*V.s + y*V.c, zz = z*ZS;
      return [CX + V.k*(xr - V.u0), CY - V.k*(yr*V.sE + zz*V.cE - V.v0), yr*V.cE - zz*V.sE];
    }
    function poly(a){ var s = ''; for (var i=0;i<a.length;i++) s += (i?' ':'') + r1(a[i][0]) + ',' + r1(a[i][1]); return s; }

    var QUADS = [];
    function hidden(P){
      for (var i=0;i<QUADS.length;i++){
        if (QUADS[i][0] > P[2] - 0.12) continue;
        var a = QUADS[i][2], inside = false;
        for (var m=0, n=a.length-1; m<a.length; n=m++){
          if ((a[m][1] > P[1]) !== (a[n][1] > P[1]) && P[0] < (a[n][0]-a[m][0])*(P[1]-a[m][1])/(a[n][1]-a[m][1]) + a[m][0]) inside = !inside;
        }
        if (inside) return true;
      }
      return false;
    }

    // ---------- desenho com three.js (WebGL): interseções exatas entre o plano e a superfície.
    // Sem three.js ou sem WebGL, a figura continua funcionando com o desenho em SVG.
    var GL = null;
    function cssv(n){ return getComputedStyle(document.documentElement).getPropertyValue(n).trim() || '#888888'; }
    function initGL(){
      if (GL || !window.THREE) return;
      try {
        var T = window.THREE, wrap = svg.parentNode, i, j;
        var renderer = new T.WebGLRenderer({antialias:true, alpha:true});
        wrap.insertBefore(renderer.domElement, svg);
        var scene = new T.Scene(), cam = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
        scene.add(new T.AmbientLight(0xffffff, 0.74));
        var sun = new T.DirectionalLight(0xffffff, 0.46); scene.add(sun);
        // superfície
        var nr = 48, nt = 144, pos = [], hs = [], idx = [];
        for (i=0;i<=nr;i++) for (j=0;j<=nt;j++){
          var r = RM*i/nr, th = 2*Math.PI*j/nt, x = r*Math.cos(th), y = r*Math.sin(th), z = f(x, y);
          pos.push(x, y, z*ZS); hs.push(z);
        }
        for (i=0;i<nr;i++) for (j=0;j<nt;j++){ var a = i*(nt+1)+j, b = a+nt+1; idx.push(a, b, b+1, a, b+1, a+1); }
        var geo = new T.BufferGeometry();
        geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
        geo.setAttribute('color', new T.Float32BufferAttribute(new Float32Array(pos.length), 3));
        geo.setIndex(idx); geo.computeVertexNormals();
        scene.add(new T.Mesh(geo, new T.MeshLambertMaterial({vertexColors:true, side:T.DoubleSide, polygonOffset:true, polygonOffsetFactor:1, polygonOffsetUnits:1})));
        // linhas x = const e y = const sobre a superfície, e a borda
        var lp = [], c, k, n = 48;
        function seg(x1, y1, x2, y2){ lp.push(x1, y1, f(x1,y1)*ZS, x2, y2, f(x2,y2)*ZS); }
        for (c=-1.25;c<=1.251;c+=0.25){
          var w = Math.sqrt(RM*RM - c*c);
          for (k=0;k<n;k++){ var t1 = -w + 2*w*k/n, t2 = -w + 2*w*(k+1)/n; seg(c, t1, c, t2); seg(t1, c, t2, c); }
        }
        for (k=0;k<144;k++){ var a1 = 2*Math.PI*k/144, a2 = 2*Math.PI*(k+1)/144; seg(RM*Math.cos(a1), RM*Math.sin(a1), RM*Math.cos(a2), RM*Math.sin(a2)); }
        var lgeo = new T.BufferGeometry(); lgeo.setAttribute('position', new T.Float32BufferAttribute(lp, 3));
        var lmat = new T.LineBasicMaterial({transparent:true, opacity:0.5});
        scene.add(new T.LineSegments(lgeo, lmat));
        // chão e eixos
        var fmat = new T.MeshBasicMaterial({side:T.DoubleSide, transparent:true, opacity:0.9});
        var floor = new T.Mesh(new T.CircleGeometry(RM, 96), fmat); floor.position.z = ZF*ZS; scene.add(floor);
        var ageo = new T.BufferGeometry();
        ageo.setAttribute('position', new T.Float32BufferAttribute([0,0,ZF*ZS+0.002, RM+0.3,0,ZF*ZS+0.002, 0,0,ZF*ZS+0.002, 0,RM+0.3,ZF*ZS+0.002], 3));
        var amat = new T.LineBasicMaterial(); scene.add(new T.LineSegments(ageo, amat));
        // plano tangente
        var pgeo = new T.BufferGeometry();
        pgeo.setAttribute('position', new T.Float32BufferAttribute(new Float32Array(12), 3)); pgeo.setIndex([0,1,2, 0,2,3]);
        var plane = new T.Mesh(pgeo, new T.MeshBasicMaterial({color:0xf2c230, side:T.DoubleSide, transparent:true, opacity:0.9}));
        var edge = new T.LineLoop(pgeo, new T.LineBasicMaterial({color:0x8a6a00}));
        scene.add(plane); scene.add(edge);
        GL = {T:T, renderer:renderer, scene:scene, cam:cam, sun:sun, geo:geo, hs:hs, lmat:lmat, fmat:fmat, amat:amat, pgeo:pgeo, plane:plane, edge:edge, wrap:wrap};
        recolor(); resize();
        if (window.ResizeObserver) new ResizeObserver(resize).observe(wrap); else window.addEventListener('resize', resize);
        // o tema claro/escuro muda as cores
        new MutationObserver(function(){ recolor(); draw(); }).observe(document.documentElement, {attributes:true, attributeFilter:['data-theme']});
        if (window.matchMedia) try { matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function(){ recolor(); draw(); }); } catch(_){}
      } catch(e){ GL = null; }
    }
    function recolor(){
      if (!GL) return;
      var T = GL.T, lo = new T.Color(cssv('--accent')), hi = new T.Color(cssv('--warm')), col = GL.geo.attributes.color, c = new T.Color();
      for (var i=0;i<GL.hs.length;i++){ c.copy(lo).lerp(hi, clamp((GL.hs[i]+2)/4, 0, 1)); col.setXYZ(i, c.r, c.g, c.b); }
      col.needsUpdate = true;
      GL.lmat.color.set(cssv('--surface')); GL.fmat.color.set(cssv('--chip')); GL.amat.color.set(cssv('--muted'));
    }
    function resize(){
      if (!GL) return;
      var w = GL.wrap.getBoundingClientRect().width; if (w < 2) return;
      GL.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      GL.renderer.setSize(w, w*372/480, false);
      draw();
    }
    // a câmera ortográfica reproduz exatamente a projeção pr(), para o SVG por cima coincidir
    function renderGL(x, y, z, fx, fy, hh){
      var T = GL.T, cam = GL.cam, k = V.k;
      var up = new T.Vector3(V.s*V.sE, V.c*V.sE, V.cE), dir = new T.Vector3(V.s*V.cE, V.c*V.cE, -V.sE);
      var tgt = new T.Vector3(V.c, -V.s, 0).multiplyScalar(V.u0).addScaledVector(up, V.v0);
      cam.left = -CX/k; cam.right = (480-CX)/k; cam.top = CY/k; cam.bottom = -(372-CY)/k;
      cam.up.copy(up); cam.position.copy(tgt).addScaledVector(dir, -30); cam.lookAt(tgt); cam.updateProjectionMatrix();
      GL.sun.position.copy(dir).multiplyScalar(-1).addScaledVector(up, 0.9).add(new T.Vector3(V.c, -V.s, 0).multiplyScalar(-0.5));
      var p = GL.pgeo.attributes.position, q = [[-hh,-hh],[hh,-hh],[hh,hh],[-hh,hh]];
      for (var i=0;i<4;i++) p.setXYZ(i, x+q[i][0], y+q[i][1], (z + fx*q[i][0] + fy*q[i][1])*ZS);
      p.needsUpdate = true; GL.pgeo.computeBoundingSphere();
      GL.plane.visible = GL.edge.visible = S.plane;
      GL.fmat.opacity = S.el < 0 ? 0.3 : 0.9;
      GL.renderer.render(GL.scene, cam);
    }
    var loading = false;
    function loadGL(){
      if (GL) return;
      if (window.THREE){ initGL(); draw(); return; }
      if (loading) return; loading = true;
      var sc = document.createElement('script'); sc.src = 'three.min.js';
      sc.onload = function(){ initGL(); draw(); };
      document.head.appendChild(sc);
    }

    function draw(){
      view();
      var x = S.x, y = S.y, z = f(x, y), fx = 3*x*x + 3*y*y - 3, fy = 6*x*y;
      var fxx = 6*x, fxy = 6*y, fyy = 6*x, det = fxx*fyy - fxy*fxy, gn = Math.sqrt(fx*fx + fy*fy);
      var i, j, s = '', q = [], W = [];
      // superfície
      for (i=0;i<=NR;i++){ W.push([]); for (j=0;j<=NT;j++) W[i].push(pr(MESH[i][j][0], MESH[i][j][1], MESH[i][j][2])); }
      for (i=0;i<NR;i++) for (j=0;j<NT;j++){
        var a = W[i][j], b = W[i+1][j], c = W[i+1][j+1], d = W[i][j+1];
        q.push([(a[2]+b[2]+c[2]+d[2])/4, (MESH[i][j][2]+MESH[i+1][j][2]+MESH[i+1][j+1][2]+MESH[i][j+1][2])/4, i ? [a,b,c,d] : [a,b,c], i]);
      }
      QUADS = q.slice();
      // plano tangente em ladrilhos, ordenados junto com a superfície: o que fica atrás dela some
      var hh = 0.62, NP = 12, T = [];
      function tp(u, v){ return pr(x + u, y + v, z + fx*u + fy*v); }
      if (S.plane && !GL){
        for (i=0;i<=NP;i++){ T.push([]); for (j=0;j<=NP;j++) T[i].push(tp(-hh + 2*hh*i/NP, -hh + 2*hh*j/NP)); }
        for (i=0;i<NP;i++) for (j=0;j<NP;j++){
          var e = [T[i][j], T[i+1][j], T[i+1][j+1], T[i][j+1]];
          q.push([(e[0][2]+e[1][2]+e[2][2]+e[3][2])/4, 0, e, -1]);
        }
      }
      q.sort(function(u, v){ return v[0] - u[0]; });
      // chão: atrás de tudo se olhamos de cima; na frente se olhamos de baixo
      var fl = [], o = pr(0,0,ZF), ex = pr(RM+0.3,0,ZF), ey = pr(0,RM+0.3,ZF), floor;
      for (j=0;j<60;j++) fl.push(pr(RM*Math.cos(j*Math.PI/30), RM*Math.sin(j*Math.PI/30), ZF));
      floor = '<polygon class="floor"'+(S.el < 0 ? ' fill-opacity=".45"' : '')+' points="'+poly(fl)+'"/>' +
        '<path class="ax" d="M'+r1(o[0])+' '+r1(o[1])+'L'+r1(ex[0])+' '+r1(ex[1])+'M'+r1(o[0])+' '+r1(o[1])+'L'+r1(ey[0])+' '+r1(ey[1])+'"/>';
      var labs = '<text class="lab" x="'+r1(ex[0])+'" y="'+r1(ex[1]+15)+'" text-anchor="middle">x</text><text class="lab" x="'+r1(ey[0])+'" y="'+r1(ey[1]+15)+'" text-anchor="middle">y</text>';
      if (GL){ q = []; renderGL(x, y, z, fx, fy, hh); }
      else if (S.el >= 0) s += floor;
      for (i=0;i<q.length;i++){
        if (q[i][3] < 0){ s += '<polygon class="tplane" points="'+poly(q[i][2])+'"/>'; continue; }
        var t = Math.round(clamp((q[i][1]+2)/4, 0, 1)*100), col = 'color-mix(in srgb,var(--warm) '+t+'%,var(--accent))';
        s += '<polygon class="mesh" style="fill:'+col+(q[i][3] < 4 ? ';stroke:'+col+';stroke-opacity:1' : '')+'" points="'+poly(q[i][2])+'"/>';
      }
      if (!GL && S.el < 0) s += floor;
      gS.innerHTML = s;

      // por cima: pontos críticos, contorno do plano, gradiente no chão, ponto
      var P = pr(x, y, z), Q = pr(x, y, ZF);
      var NAME = pt() ? {max:'máx', min:'mín', sad:'sela'} : {max:'max', min:'min', sad:'saddle'};
      s = labs;
      for (i=0;i<CRIT.length;i++){
        var cp = pr(CRIT[i][0], CRIT[i][1], f(CRIT[i][0], CRIT[i][1]));
        s += '<g'+(hidden(cp) ? ' opacity=".3"' : '')+'><circle class="crit" cx="'+r1(cp[0])+'" cy="'+r1(cp[1])+'" r="4"/><text class="cl" x="'+r1(cp[0]+8)+'" y="'+r1(cp[1]-7)+'">'+NAME[CRIT[i][2]]+'</text></g>';
      }
      if (S.plane) s += '<polygon class="tplane-out" points="'+poly([tp(-hh,-hh), tp(hh,-hh), tp(hh,hh), tp(-hh,hh)])+'"/>';
      if (S.grad){
        s += '<line class="lv-b" x1="'+r1(P[0])+'" y1="'+r1(P[1])+'" x2="'+r1(Q[0])+'" y2="'+r1(Q[1])+'"/>';
        s += '<circle class="f-warm" cx="'+r1(Q[0])+'" cy="'+r1(Q[1])+'" r="3.5"/>';
        if (gn > 0.05){
          // o gradiente é um vetor do plano (x, y): seta no chão, embaixo do ponto;
          // a segunda seta é a mesma direção levada ao plano tangente (a subida mais íngreme)
          var kg = Math.min(0.3, 0.95/gn), G = pr(x + kg*fx, y + kg*fy, ZF), U = pr(x + kg*fx, y + kg*fy, z + kg*gn*gn);
          s += '<line class="lv-b" x1="'+r1(U[0])+'" y1="'+r1(U[1])+'" x2="'+r1(G[0])+'" y2="'+r1(G[1])+'"/>';
          s += '<line class="halo" x1="'+r1(Q[0])+'" y1="'+r1(Q[1])+'" x2="'+r1(G[0])+'" y2="'+r1(G[1])+'"/>' + arrow(Q[0], Q[1], G[0], G[1], 'grad');
          s += '<line class="halo" x1="'+r1(P[0])+'" y1="'+r1(P[1])+'" x2="'+r1(U[0])+'" y2="'+r1(U[1])+'"/>' + arrow(P[0], P[1], U[0], U[1], 'grad');
          s += '<text class="cl gl" x="'+r1(G[0]+9)+'" y="'+r1(G[1]+5)+'">∇f</text>';
        }
      }
      gO.innerHTML = s;
      hg.setAttribute('transform', 'translate('+r1(P[0])+' '+r1(P[1])+')');
      hg.setAttribute('opacity', hidden(P) ? '.5' : '1');

      set('surf-phi-v', Math.round(S.phi/D) + '°'); set('surf-el-v', Math.round(S.el/D) + '°'); set('surf-zoom-v', num(S.zoom, 1) + '×');
      set('surf-P', '(' + num(x) + '; ' + num(y) + ')');
      set('surf-f', num(z));
      set('surf-g', '(' + num(fx) + '; ' + num(fy) + ')');
      set('surf-H', '<span class="mat"><span>'+num(fxx,1)+'</span><span>'+num(fxy,1)+'</span><span>'+num(fxy,1)+'</span><span>'+num(fyy,1)+'</span></span>');
      set('surf-det', num(det, 1));
      var st = $('surf-status'); if (!st) return;
      if (gn > 0.06){
        st.className = 'status';
        st.innerHTML = pt() ? 'Não é ponto crítico: ∇<i>f</i> ≠ 0 e o plano tangente é inclinado. A função cresce mais rápido na direção de ∇<i>f</i>.'
                            : 'Not a critical point: ∇<i>f</i> ≠ 0 and the tangent plane is tilted. The function grows fastest in the direction of ∇<i>f</i>.';
      } else if (det > 0 && fxx > 0){
        st.className = 'status ok';
        st.innerHTML = pt() ? '<b>Mínimo local.</b> ∇<i>f</i> = 0, det <i>H</i> &gt; 0 e <i>f<sub>xx</sub></i> &gt; 0: a superfície fica acima do plano tangente.'
                            : '<b>Local minimum.</b> ∇<i>f</i> = 0, det <i>H</i> &gt; 0 and <i>f<sub>xx</sub></i> &gt; 0: the surface lies above the tangent plane.';
      } else if (det > 0){
        st.className = 'status ok';
        st.innerHTML = pt() ? '<b>Máximo local.</b> ∇<i>f</i> = 0, det <i>H</i> &gt; 0 e <i>f<sub>xx</sub></i> &lt; 0: a superfície fica abaixo do plano tangente.'
                            : '<b>Local maximum.</b> ∇<i>f</i> = 0, det <i>H</i> &gt; 0 and <i>f<sub>xx</sub></i> &lt; 0: the surface lies below the tangent plane.';
      } else {
        st.className = 'status warn';
        st.innerHTML = pt() ? '<b>Ponto de sela.</b> ∇<i>f</i> = 0 e det <i>H</i> &lt; 0: a superfície sobe numa direção e desce em outra, atravessando o plano tangente.'
                            : '<b>Saddle point.</b> ∇<i>f</i> = 0 and det <i>H</i> &lt; 0: the surface goes up in one direction and down in another, crossing the tangent plane.';
      }
    }
    function sync(){
      var a = $('surf-phi'), b = $('surf-el'), c = $('surf-zoom');
      if (a) a.value = Math.round(S.phi/D); if (b) b.value = Math.round(S.el/D); if (c) c.value = S.zoom;
    }
    function move(x, y){
      var r = Math.sqrt(x*x + y*y), m = RM - 0.06;
      if (r > m){ x *= m/r; y *= m/r; }
      for (var i=0;i<CRIT.length;i++){
        var dx = x - CRIT[i][0], dy = y - CRIT[i][1];
        if (dx*dx + dy*dy < 0.0064){ x = CRIT[i][0]; y = CRIT[i][1]; }
      }
      S.x = x; S.y = y; draw();
    }
    function zoomTo(z){ S.zoom = clamp(z, 0.7, 5); sync(); draw(); }

    // arrastar o ponto: o movimento na tela vira movimento no plano (x, y)
    var on = 0, lx = 0, ly = 0;
    function scale(){ return svg.viewBox.baseVal.width / svg.getBoundingClientRect().width; }
    hg.addEventListener('pointerdown', function(e){ on = 1; lx = e.clientX; ly = e.clientY; try{ hg.setPointerCapture(e.pointerId); }catch(_){} e.preventDefault(); e.stopPropagation(); });
    hg.addEventListener('pointermove', function(e){
      if (on !== 1) return;
      var k = scale()/(SC*S.zoom), se = Math.abs(V.sE) < 0.3 ? (V.sE < 0 ? -0.3 : 0.3) : V.sE;
      var dxr = (e.clientX-lx)*k, dyr = -(e.clientY-ly)*k/se;
      lx = e.clientX; ly = e.clientY;
      move(S.x + dxr*V.c + dyr*V.s, S.y - dxr*V.s + dyr*V.c);
    });
    hg.addEventListener('keydown', function(e){
      var d = {ArrowLeft:[-1,0], ArrowRight:[1,0], ArrowUp:[0,1], ArrowDown:[0,-1]}[e.key];
      if (d){ move(S.x + 0.05*d[0], S.y + 0.05*d[1]); e.preventDefault(); }
    });
    // arrastar o fundo: girar (horizontal) e inclinar (vertical)
    svg.addEventListener('pointerdown', function(e){ if (on) return; on = 2; lx = e.clientX; ly = e.clientY; try{ svg.setPointerCapture(e.pointerId); }catch(_){} });
    svg.addEventListener('pointermove', function(e){
      if (on !== 2) return;
      S.phi -= (e.clientX - lx)*0.01; S.el = clamp(S.el + (e.clientY - ly)*0.008, -80*D, 89*D);
      lx = e.clientX; ly = e.clientY;
      if (S.phi > Math.PI) S.phi -= 2*Math.PI; if (S.phi < -Math.PI) S.phi += 2*Math.PI;
      sync(); draw();
    });
    function off(){ on = 0; }
    svg.addEventListener('pointerup', off); svg.addEventListener('pointercancel', off);
    hg.addEventListener('pointerup', off); hg.addEventListener('pointercancel', off);
    // zoom: Ctrl + rolagem do mouse, ou o gesto de pinça no trackpad
    svg.addEventListener('wheel', function(e){ if (!e.ctrlKey && !e.metaKey) return; e.preventDefault(); zoomTo(S.zoom*Math.exp(-e.deltaY*0.01)); }, {passive:false});

    function slider(id, fn){ var e = $(id); if (e) e.addEventListener('input', function(){ fn(parseFloat(e.value)); draw(); }); }
    slider('surf-phi', function(v){ S.phi = v*D; }); slider('surf-el', function(v){ S.el = v*D; }); slider('surf-zoom', function(v){ S.zoom = v; });
    var cp = $('surf-plane'); if (cp) cp.addEventListener('change', function(){ S.plane = cp.checked; draw(); });
    var cg = $('surf-grad'); if (cg) cg.addEventListener('change', function(){ S.grad = cg.checked; draw(); });
    var sad = 0, bs = document.querySelectorAll('#figSurf [data-go]');
    for (i=0;i<bs.length;i++) (function(b){
      b.addEventListener('click', function(){
        var g = b.getAttribute('data-go');
        if (g === 'max') move(-1, 0); else if (g === 'min') move(1, 0);
        else if (g === 'sad'){ sad = 1 - sad; move(0, sad ? 1 : -1); }
        else if (g === 'any') move(0.55, 0.65);
        else if (g === 'in') zoomTo(S.zoom*1.4); else if (g === 'out') zoomTo(S.zoom/1.4);
        else if (g === 'reset'){ S.phi = PHI0; S.el = EL0; S.zoom = 1; sync(); draw(); }
      });
    })(bs[i]);
    // three.js (0,6 MB) só é carregado quando o Bloco 3 é aberto pela primeira vez
    var blk = svg.closest ? svg.closest('.block') : null, bt = blk ? blk.querySelector('.btitle') : null;
    if (bt) bt.addEventListener('click', loadGL); else loadGL();
    redraws.push(draw); sync(); draw();
  })();

  // =====================================================================
  // 6. FIGURINHAS DOS BLOCOS (desenhos fixos, 140 x 100)
  // =====================================================================
  (function(){
    var AX = '<path class="ax" d="M20 8V85H134"/>';
    function hyp(k, cls){           // (x−20)(85−y) = k
      var d = '', pen = false;
      for (var x = 24; x <= 132; x += 2){
        var y = 85 - k/(x-20);
        if (y < 8){ pen = false; continue; }
        d += (pen?'L':'M') + x + ' ' + r1(y); pen = true;
      }
      return '<path class="'+cls+'" d="'+d+'"/>';
    }
    var ICON = {
      1: function(){   // soma de vetores
        return AX + '<path class="lv-b" d="M82 70L108 22M46 37L108 22"/>' +
          arrow(20,85,82,70,'acc') + arrow(20,85,46,37,'acc') + arrow(20,85,108,22,'warm');
      },
      2: function(){   // curvas de nível e gradiente
        var q = Math.sqrt(1800);
        return AX + hyp(600,'lv') + hyp(3400,'lv') + hyp(1800,'s-acc') +
          arrow(20+q, 85-q, 20+q+24, 85-q-24, 'warm') + '<circle class="f-warm" cx="'+r1(20+q)+'" cy="'+r1(85-q)+'" r="3.5"/>';
      },
      3: function(){   // máximo: curvas de nível fechadas em volta do ponto
        return AX + '<ellipse class="lv" cx="80" cy="46" rx="50" ry="33" transform="rotate(-18 80 46)"/>' +
          '<ellipse class="lv" cx="80" cy="46" rx="35" ry="22" transform="rotate(-18 80 46)"/>' +
          '<ellipse class="s-acc" cx="80" cy="46" rx="19" ry="11" transform="rotate(-18 80 46)"/>' +
          '<circle class="f-warm" cx="80" cy="46" r="4"/>';
      },
      4: function(){   // F(x, y) = 0 e a vizinhança onde ela é gráfico
        var d = '', y, cx = 72, cy = 50, sx = 26, sy = 27;
        for (y = -1.5; y <= 1.501; y += 0.05) d += (d?'L':'M') + r1(cx+sx*(y*y*y-y)) + ' ' + r1(cy-sy*y);
        var y0 = 1.2, px = cx+sx*(y0*y0*y0-y0), py = cy-sy*y0;
        return '<path class="ax" d="M8 50H134M72 6V94"/>' +
          '<rect class="f-win" x="'+r1(px-15)+'" y="'+r1(py-13)+'" width="30" height="26"/>' +
          '<path class="s-acc" d="'+d+'"/>' + '<circle class="f-warm" cx="'+r1(px)+'" cy="'+r1(py)+'" r="4"/>';
      },
      5: function(){   // tangência: restrição e curva de nível
        return AX + '<polygon class="f-soft" points="20,85 112,85 20,22"/>' + hyp(1449,'s-warm') +
          '<path class="s-acc" d="M20 22L112 85"/>' + arrow(66,53.5,66+15,53.5-22,'warm') +
          '<circle class="dot-o" cx="66" cy="53.5" r="4.5"/>';
      }
    };
    var els = document.querySelectorAll('svg.bicon');
    for (var i=0;i<els.length;i++){ var f = ICON[els[i].getAttribute('data-icon')]; if (f) els[i].innerHTML = f(); }
  })();

  // =====================================================================
  // 7. BLOCOS DO CONTEÚDO: abrir e fechar com o +
  // =====================================================================
  (function(){
    var bs = document.querySelectorAll('.block .btitle');
    for (var i=0;i<bs.length;i++) (function(btn){
      btn.addEventListener('click', function(){
        var open = btn.closest('.block').classList.toggle('open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        btn.querySelector('.tw').textContent = open ? '−' : '+';
      });
    })(bs[i]);
    // o link para a figura do consumidor continua funcionando; nada mais a fazer
  })();

  // =====================================================================
  function all(){ renderMaterials(); for (var i=0;i<redraws.length;i++) redraws[i](); }
  document.addEventListener('langchange', all);
  all();
})();

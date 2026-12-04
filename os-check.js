/* 오쓸모 사이트 점검 — 화면 안에서 돌아가는 검사.
   run.mjs 가 넣어 돌리고, 로그인 화면은 크롬(로그인된 탭)에 그대로 붙여 돌려도 됨.
   결과: window.__osCheck = {issues:[...], stats:{...}}  · 문제 자리에 빨간 테두리와 번호를 그림 */
(function () {
  var W = innerWidth, issues = [], seen = new Set();
  function vis(e) {
    if (!e || !e.getClientRects().length) return false;
    var s = getComputedStyle(e);
    if (s.visibility === 'hidden' || s.display === 'none' || +s.opacity === 0) return false;
    var r = e.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  }
  function inHidden(e) { // 화면 밖으로 숨긴 메뉴·레이어
    for (var x = e; x && x !== document.body; x = x.parentElement) {
      var s = getComputedStyle(x);
      if (s.display === 'none' || s.visibility === 'hidden') return true;
      if ((s.position === 'fixed' || s.position === 'absolute') && x.getBoundingClientRect().right <= 0) return true;
    }
    return false;
  }
  function desc(e) {
    var t = (e.innerText || e.value || e.alt || '').replace(/\s+/g, ' ').trim().slice(0, 30);
    var c = (e.className && e.className.toString ? e.className.toString() : '').trim().split(/\s+/).slice(0, 2).join('.');
    return e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (c ? '.' + c : '') + (t ? ' "' + t + '"' : '');
  }
  function add(kind, msg, e, extra) {
    var key = kind + '|' + (e ? desc(e) : msg);
    if (seen.has(key)) return;
    seen.add(key);
    // 일부러 그렇게 둔 것 (pages.json 의 ignore) 은 빼기
    var ig = window.__osIgnore || [], d0 = e ? desc(e) : '';
    for (var k = 0; k < ig.length; k++) if (ig[k].kind === kind && d0.indexOf(ig[k].el || '') >= 0 && (!ig[k].msg || msg.indexOf(ig[k].msg) >= 0)) return;
    var r = e ? e.getBoundingClientRect() : null;
    issues.push({ kind: kind, msg: msg, el: e ? desc(e) : '', extra: extra || '',
      rect: r ? { x: Math.round(r.left + scrollX), y: Math.round(r.top + scrollY), w: Math.round(r.width), h: Math.round(r.height) } : null });
  }
  function rgb(s) { var m = (s || '').match(/rgba?\(([^)]+)\)/); if (!m) return null; var p = m[1].split(',').map(parseFloat); return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }; }
  function lum(c) { return (0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b) / 255; }
  function hsl(c) {
    var r = c.r / 255, g = c.g / 255, b = c.b / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), h = 0, s = 0, l = (mx + mn) / 2;
    if (mx !== mn) { var d = mx - mn; s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn);
      h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; }
    return { h: h, s: s, l: l };
  }
  var bodyBg = rgb(getComputedStyle(document.body).backgroundColor) || { r: 0, g: 0, b: 0, a: 0 };
  var dark = bodyBg.a > 0 ? lum(bodyBg) < 0.3 : true;
  var all = [].slice.call(document.body.querySelectorAll('*')).filter(function (e) { return !/^(SCRIPT|STYLE|NOSCRIPT|BR|svg|path|META|LINK)$/i.test(e.tagName); });
  var shown = all.filter(function (e) { return vis(e) && !inHidden(e); });

  // 1) 가로 넘침
  if (document.documentElement.scrollWidth > W + 1) add('넘침', '페이지가 화면 폭보다 넓어요 (' + document.documentElement.scrollWidth + 'px > ' + W + 'px)', null);
  shown.forEach(function (e) {
    var r = e.getBoundingClientRect();
    if (r.right > W + 2 && r.width < W * 3 && getComputedStyle(e).position !== 'fixed') {
      for (var p = e.parentElement; p; p = p.parentElement) { var o = getComputedStyle(p).overflowX; if (o === 'hidden' || o === 'auto' || o === 'scroll' || o === 'clip') return; }
      add('넘침', '화면 오른쪽 밖으로 나감 (' + Math.round(r.right - W) + 'px)', e);
    }
  });

  // 2) 깨진 그림·영상
  [].slice.call(document.images).forEach(function (i) {
    if (!vis(i) || inHidden(i)) return;
    if (i.complete && i.naturalWidth === 0 && (i.currentSrc || i.src)) add('깨짐', '그림이 안 나옴', i, (i.currentSrc || i.src).replace(/[?#].*/, '').slice(-60));
  });
  [].slice.call(document.querySelectorAll('video')).forEach(function (v) {
    if (!vis(v) || inHidden(v)) return;
    if (v.error || v.networkState === 3) add('깨짐', '영상이 안 나옴', v, (v.currentSrc || '').replace(/[?#].*/, '').slice(-60));
  });

  // 3) 글이 상자 가장자리에 붙음 (배경이나 테두리가 있는 상자 안 글자)
  shown.forEach(function (box) {
    var s = getComputedStyle(box), bg = rgb(s.backgroundColor);
    var hasBox = (bg && bg.a > 0.05 && Math.abs(lum(bg) - lum(bodyBg)) > 0.02) || (parseFloat(s.borderTopWidth) > 0 && parseFloat(s.borderLeftWidth) > 0 && parseFloat(s.borderRightWidth) > 0);
    if (!hasBox) return;
    // 테두리 없이 바로 위 상자와 같은 바탕이면 눈에 상자로 안 보임 → 건너뜀
    if (!(parseFloat(s.borderLeftWidth) > 0)) {
      for (var up = box.parentElement; up; up = up.parentElement) {
        var ub = rgb(getComputedStyle(up).backgroundColor);
        if (ub && ub.a > 0.05) { if (Math.abs(lum(ub) - lum(bg)) < 0.01) return; break; }
      }
    }
    var R = box.getBoundingClientRect();
    if (R.width < 80 || R.height < 30 || R.width > W - 4) return;
    if (/^(INPUT|TEXTAREA|SELECT|BUTTON|IMG|VIDEO|A|LABEL)$/.test(box.tagName)) return;
    var tw = document.createTreeWalker(box, NodeFilter.SHOW_TEXT, null), n, worst = 99;
    while ((n = tw.nextNode())) {
      if (!n.nodeValue.trim()) continue;
      var pe = n.parentElement; if (!vis(pe) || inHidden(pe)) continue;
      var rg = document.createRange(); rg.selectNodeContents(n);
      var rr = rg.getBoundingClientRect(); if (!rr.width) continue;
      var gap = Math.min(rr.left - R.left, R.right - rr.right, rr.top - R.top, R.bottom - rr.bottom);
      if (gap < worst) worst = gap;
    }
    if (worst > -2 && worst < 6) add('여백', '글이 상자 가장자리에 붙음 (' + Math.round(worst) + 'px)', box);
  });

  // 4) 줄 맞춤 — 같은 묶음(폼·상자) 안에서 왼쪽 끝이 조금만(3~24px) 어긋난 것
  [].slice.call(document.querySelectorAll('form, .ec-base-box, fieldset, .xans-member-join, .xans-member-login')).forEach(function (g) {
    if (!vis(g) || inHidden(g)) return;
    var items = [].slice.call(g.querySelectorAll('input:not([type=hidden]), select, textarea, label, strong.term, th, .title, h3, h4')).filter(function (e) { return vis(e) && !inHidden(e); });
    // 들여쓴 목록(ul/ol 안쪽 여백) 안의 줄은 일부러 안쪽에 둔 하위 항목 → 비교에서 뺌
    items = items.filter(function (e) {
      // 가운데 정렬 글(표 머리칸 등)은 시작점이 원래 다름 → 비교에서 뺌
      if (!/^(INPUT|SELECT|TEXTAREA)$/.test(e.tagName) && getComputedStyle(e).textAlign === 'center') return false;
      for (var x = e.parentElement; x && x !== g; x = x.parentElement) {
        if (/^(UL|OL)$/.test(x.tagName)) { var ls = getComputedStyle(x); if (parseFloat(ls.paddingLeft) + parseFloat(ls.marginLeft) >= 3) return false; }
      }
      return true;
    });
    if (items.length < 3) return;
    // 눈에 보이는 시작점: 입력칸은 칸의 왼쪽, 글은 첫 글자 왼쪽
    function startX(e) {
      if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.tagName)) return e.getBoundingClientRect().left;
      var tw = document.createTreeWalker(e, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, null), n;
      while ((n = tw.nextNode())) {
        if (n.nodeType === 1) { if (/^(INPUT|IMG|svg|I)$/i.test(n.tagName) && vis(n)) return n.getBoundingClientRect().left; continue; }
        if (n.nodeValue.trim()) { var rg = document.createRange(); rg.selectNodeContents(n); var rr = rg.getBoundingClientRect(); if (rr.width) return rr.left; }
      }
      var st = getComputedStyle(e); return e.getBoundingClientRect().left + parseFloat(st.paddingLeft) + parseFloat(st.borderLeftWidth);
    }
    // 같은 상자(배경·테두리 있는 가장 가까운 조상) 안에서만 비교
    function boxOf(e) {
      for (var x = e.parentElement; x && x !== g; x = x.parentElement) {
        var s = getComputedStyle(x), b = rgb(s.backgroundColor);
        if ((b && b.a > 0.05) || parseFloat(s.borderLeftWidth) > 0) return x;
      }
      return g;
    }
    var groups = new Map();
    items.forEach(function (e) { var k = boxOf(e); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(e); });
    groups.forEach(function (list) {
      if (list.length < 3) return;
      var lefts = {}, rows = {};
      list.forEach(function (e) {
        var r = e.getBoundingClientRect(), row = Math.round(r.top / 8), x = Math.round(startX(e));
        if (rows[row] === undefined || x < rows[row].left) rows[row] = { left: x, e: e };
      });
      var arr = Object.keys(rows).map(function (k) { return rows[k]; });
      arr.forEach(function (o) { lefts[o.left] = (lefts[o.left] || 0) + 1; });
      var main = +Object.keys(lefts).sort(function (a, b) { return lefts[b] - lefts[a]; })[0];
      if (lefts[main] < 2) return;
      arr.forEach(function (o) { var d = o.left - main; if (Math.abs(d) >= 3 && Math.abs(d) <= 24) add('줄맞춤', '같은 묶음의 다른 줄보다 ' + (d > 0 ? '오른쪽으로 ' : '왼쪽으로 ') + Math.abs(d) + 'px 어긋남', o.e); });
    });
  });

  // 5) 우리 색이 아닌 색 (보라·파랑 기본색) · 기본 체크칸
  shown.forEach(function (e) {
    var s = getComputedStyle(e);
    if (e.tagName === 'INPUT' && /checkbox|radio/.test(e.type)) {
      if (s.appearance !== 'none' && s.webkitAppearance !== 'none' && e.offsetWidth > 2) add('기본색', '브라우저 기본 체크칸/라디오가 그대로 보임', e);
      if (s.filter && s.filter !== 'none' && /invert|hue-rotate/.test(s.filter)) add('기본색', '체크칸 색이 필터로 뒤집힘 (보라색 될 수 있음)', e);
    }
    ['color', 'backgroundColor', 'borderTopColor'].forEach(function (p) {
      if (p === 'borderTopColor' && !(parseFloat(s.borderTopWidth) > 0)) return;
      var c = rgb(s[p]); if (!c || c.a < 0.3) return;
      var h = hsl(c);
      if (h.s > 0.35 && h.l > 0.2 && h.l < 0.85 && h.h >= 215 && h.h <= 320) {
        if (p === 'color' && !(e.childNodes.length && [].some.call(e.childNodes, function (n) { return n.nodeType === 3 && n.nodeValue.trim(); }))) return;
        add('기본색', (p === 'color' ? '글자' : p === 'backgroundColor' ? '바탕' : '테두리') + ' 색이 파랑/보라 (' + s[p] + ')', e);
      }
    });
  });

  // 6) 어두운 화면에 하얀 상자
  if (dark) shown.forEach(function (e) {
    var c = rgb(getComputedStyle(e).backgroundColor); if (!c || c.a < 0.5) return;
    var r = e.getBoundingClientRect();
    if (lum(c) > 0.85 && r.width * r.height > 2500 && !/^(IMG|VIDEO|CANVAS|IFRAME)$/.test(e.tagName)) add('흰상자', '어두운 화면에 밝은 바탕 상자', e, getComputedStyle(e).backgroundColor);
  });

  // 7) 너무 작은 글씨
  shown.forEach(function (e) {
    if (![].some.call(e.childNodes, function (n) { return n.nodeType === 3 && n.nodeValue.trim().length > 1; })) return;
    var f = parseFloat(getComputedStyle(e).fontSize);
    if (f >= 4 && f < 11) add('작은글씨', '글씨가 ' + f + 'px 로 너무 작음', e);
  });

  // 8) 휴대폰에서 누르기 어려운 버튼
  if (W < 600) [].slice.call(document.querySelectorAll('a, button, input[type=submit], input[type=button]')).forEach(function (e) {
    if (!vis(e) || inHidden(e)) return;
    var r = e.getBoundingClientRect();
    if (r.height < 28 && r.width < 28 && (e.innerText || '').trim().length > 0 && r.height > 0) add('작은버튼', '누르는 곳이 작음 (' + Math.round(r.width) + '×' + Math.round(r.height) + ')', e);
  });

  // 표시: 빨간 테두리 + 번호
  var layer = document.createElement('div');
  layer.id = 'os-check-layer';
  layer.style.cssText = 'position:absolute;left:0;top:0;width:0;height:0;z-index:2147483647;pointer-events:none';
  issues.forEach(function (it, i) {
    if (!it.rect) return;
    var b = document.createElement('div');
    b.style.cssText = 'position:absolute;border:2px solid #FF2D55;box-sizing:border-box;left:' + it.rect.x + 'px;top:' + it.rect.y + 'px;width:' + Math.max(it.rect.w, 6) + 'px;height:' + Math.max(it.rect.h, 6) + 'px';
    var n = document.createElement('span');
    n.textContent = i + 1;
    n.style.cssText = 'position:absolute;left:-2px;top:-18px;background:#FF2D55;color:#fff;font:700 11px/16px sans-serif;padding:0 4px;border-radius:3px';
    b.appendChild(n); layer.appendChild(b);
  });
  document.body.appendChild(layer);
  window.__osCheck = { issues: issues, stats: { width: W, elements: shown.length, dark: dark, url: location.href } };
  return window.__osCheck;
})();

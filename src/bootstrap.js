const instances = new Map();
function install() {}
function uninstall() {}
function startup() {
  for (const win of Zotero.getMainWindows()) attach(win);
}
function shutdown() {
  for (const dispose of [...instances.values()]) dispose();
}
function onMainWindowLoad({window}) { attach(window); }
function onMainWindowUnload({window}) { instances.get(window)?.(); }

function attach(w) {
  if (instances.has(w)) return;
  const d = w.document, deck = d.getElementById("tabs-deck");
  if (!deck) return;
  const mark = "data-local-immersive";
  let active = false, tab = null, readers = [], targets = new Set();
  let timer = 0, refreshTimer = 0;
  function style(doc, css) {
    const el = doc.createElementNS("http://www.w3.org/1999/xhtml", "style");
    el.textContent = css;
    (doc.head || doc.documentElement).appendChild(el);
    return el;
  }
  const chrome = style(d, `
    :root[${mark}="hidden"] :is(#titlebar,#zotero-title-bar,#zotero-context-pane,
      #zotero-context-splitter,#zotero-context-pane-sidenav,#zotero-reader-sidebar-pane)
      {display:none!important}
  `);
  const css = `
    :root[${mark}="hidden"] :is(#reader-ui .toolbar,#sidebarContainer,.sidebar-resizer)
      {display:none!important}
    :root[${mark}="hidden"] #split-view {inset:0!important}
  `;
  function show(value) {
    w.clearTimeout(timer); timer=0;
    for (const doc of [d,...readers.map(r=>r.doc)]) {
      try {
        if (value) doc.documentElement.setAttribute(mark,value);
        else doc.documentElement.removeAttribute(mark);
      } catch (_) {}
    }
  }
  function exit() { active=false; show(null); }
  function key(e) {
    if (e.key!=="F11" || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    refresh();
    if (!readers.length) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    if (e.repeat) return;
    if (active) exit();
    else { active=true; show("hidden"); }
  }
  function move(e) {
    if (!active || e.buttons) return;
    const y=e.screenY-w.mozInnerScreenY;
    const hidden=d.documentElement.getAttribute(mark)==="hidden";
    if (hidden) {
      if (y>=0 && y<=7) show("peek");
      return;
    }
    const doc=readers[0]?.doc;
    const bottom=doc?.defaultView?.mozInnerScreenY-w.mozInnerScreenY+
      (doc?.querySelector(".toolbar")?.getBoundingClientRect().bottom||42);
    if (y<=bottom+12) { w.clearTimeout(timer); timer=0; timer=0; }
    else if (!timer) timer=w.setTimeout(()=>{
      timer=0;
      if (active) show("hidden");
    },450);
  }
  function listen(win,add) {
    try {
      const method=add?"addEventListener":"removeEventListener";
      win[method]("keydown",key,true,true);
      win[method]("mousemove",move,true,true);
      win[method]("load",schedule,true);
    } catch (_) {}
  }
  function reset() {
    exit();
    for (const r of readers) { try { r.sheet.remove(); } catch (_) {} }
    readers=[];
  }
  function refresh() {
    const next=d.getElementById(w.Zotero_Tabs.selectedID);
    const docs=[];
    const windows=new Set([w]);
    if (next && w.Zotero_Tabs.selectedType==="reader") {
      for (const b of next.querySelectorAll("browser")) {
        if (!b.getAttribute("src")?.endsWith("/reader/reader.html")) continue;
        if (b.contentWindow) windows.add(b.contentWindow);
        const doc=b.contentDocument;
        const frames=doc?.querySelectorAll('iframe[src*="pdf/web/viewer.html"]');
        if (!frames?.length) continue;
        docs.push(doc);
        for (const frame of frames) if(frame.contentWindow) windows.add(frame.contentWindow);
      }
    }
    if (next!==tab || docs.length!==readers.length || docs.some((doc,j)=>doc!==readers[j].doc)) {
      reset();
      tab=next;
      readers=docs.map(doc=>({doc,sheet:style(doc,css)}));
    }
    for (const win of targets) if (!windows.has(win)) listen(win,false);
    for (const win of windows) if (!targets.has(win)) listen(win,true);
    targets=windows;
  }
  function schedule() {
    w.clearTimeout(refreshTimer);
    refreshTimer=w.setTimeout(refresh,30);
  }
  const observer=new w.MutationObserver(schedule);
  observer.observe(deck,{attributes:true,attributeFilter:["class"],childList:true,subtree:true});
  instances.set(w,()=>{
    observer.disconnect();
    w.clearTimeout(refreshTimer);
    for (const win of targets) listen(win,false);
    reset();
    chrome.remove();
    instances.delete(w);
  });
  refresh();
}

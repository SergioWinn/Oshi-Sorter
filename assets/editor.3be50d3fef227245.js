document.getElementById('sheet').textContent="\n:root{--ink:#211c42;--muted:#625f79;--line:#deddec;--accent:#5835c5;--pale:#f0ecff;--paper:#f6f6fc}\n*{box-sizing:border-box}body{padding:0 clamp(12px,4vw,60px) 50px;margin:auto;max-width:1480px;color:var(--ink);font:16px/1.45 system-ui,\"Segoe UI\",sans-serif;background:var(--paper)}\nbutton,input,a,select,summary{color:inherit;font:600 14px/1.25 inherit;font-family:inherit;font-weight:600;font-size:14px;line-height:1.25;border:1px solid var(--line);padding:11px 15px;border-radius:12px;background:white;min-height:44px;min-width:0;max-width:100%;cursor:pointer;text-decoration:none;overflow-wrap:anywhere;touch-action:manipulation}\na{display:inline-flex;align-items:center;justify-content:center}input,select{cursor:text;font-size:16px;font-weight:450;width:100%}button:disabled{opacity:.42;cursor:default}.main{color:white;background:var(--accent);border-color:transparent;box-shadow:0 3px 8px #4823a31a}\n:focus-visible{outline:3px solid var(--accent);outline-offset:2px}\n@media(hover:hover){button:hover:not(:disabled),a:hover,summary:hover{border-color:var(--accent)}.main:hover:not(:disabled){background:#962940}}\n[hidden]{display:none!important}h1,h2,h3,p{margin:0}p,footer,#status{font-size:14px;color:var(--muted)}p:empty{display:none}\nh1{font-family:\"Trebuchet MS\",system-ui,sans-serif;font-size:clamp(30px,4vw,44px);font-weight:800;line-height:1.12;letter-spacing:-.035em}\nh2{font-size:20px;font-weight:700;line-height:1.25;letter-spacing:-.025em}h3{font-size:17px;line-height:1.3}small{font-size:11px;font-weight:800;letter-spacing:2px;color:var(--accent)}\n.line,header,nav,footer,.head{display:flex;align-items:center;gap:10px;flex-wrap:wrap}\nheader,.head,footer{justify-content:space-between;padding:24px 0 18px}\n#home{max-width:864px;margin:1.5vh auto}#faces{display:flex;align-items:center;padding-right:7px}\n#faces img{width:clamp(40px,6vw,64px);aspect-ratio:5/6;object-fit:cover;border-radius:12px;border:3px solid white;box-shadow:0 3px 8px #3026511c;margin-left:-9px;transform:rotate(5deg)}#faces img:nth-child(2n){transform:rotate(-5deg)}\narticle,details[open]{border:1px solid #e8e6f2;background:white;border-radius:22px;padding:clamp(16px,3vw,30px);box-shadow:0 9px 35px #30265108}\n#filters{display:grid;grid-template-columns:repeat(3,1fr);background:var(--paper);padding:4px;border-radius:14px;margin:10px 0 14px;gap:4px}\n#filters button{background:transparent;border-color:transparent;padding-inline:3px;color:var(--muted)}\n#filters [aria-pressed=true]{background:var(--ink);color:white}\n.genhead{justify-content:space-between;margin:6px 0;gap:0}.genhead div{gap:0}.genhead button{padding:8px;color:var(--accent);border-color:transparent}\n#gens{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:7px}\n#gens button{padding:9px 1px;font-size:13px}#gens span{display:block;font-weight:450;font-size:11px;margin-top:3px}\n#gens [aria-pressed=true]{background:var(--pale);border-color:#977fed;color:#4824a5}\n#gens :disabled{background:#f7f6fb}hr{border:0;border-top:1px solid var(--line);margin:20px 0}\n.fields{display:grid;grid-template-columns:1fr 1fr;gap:12px}.fields label{min-width:0;font-size:13px;font-weight:650}.fields input{margin-top:5px;padding-inline:11px}\n#desc{margin:16px 0 10px;font-size:13px}#count{margin-right:auto;font-size:15px}.actions button{min-height:48px}\n#home>p{font-size:13px;margin:16px 6px;text-align:center}\ndetails{margin-top:12px}details[open]{padding:14px 18px}summary{color:var(--accent)}details[open] summary{padding:6px 0;border:0}details .line{margin-top:10px}#paste,#archive{flex:1;min-width:120px}\n#notice{color:var(--danger);margin-top:8px}\n#drafts{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:10px;margin-bottom:14px}\n#drafts button{display:grid;grid-template-columns:1fr auto;align-items:center;gap:3px 12px;text-align:left;padding:12px 15px}\n#drafts span{grid-column:1;color:var(--muted);font-size:13px;font-weight:500}\n#drafts svg{grid-column:2;grid-row:1/3;width:18px;height:18px}\n\nnav{position:sticky;top:0;z-index:3;background:var(--paper);padding:9px 0;box-shadow:0 5px 8px #30265108}\nnav input{flex:1;max-width:320px}#status{margin-left:auto}#message,.help,#picked,#picker p{margin:12px 0}#picked{color:var(--accent);overflow-wrap:anywhere}\nsection{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:12px}\n.card,#pool button{position:relative;padding:5px;border-radius:14px;user-select:none;-webkit-user-select:none;touch-action:pan-y;scroll-margin:105px;box-shadow:0 2px 5px #30265108}\n.pic{position:relative;background:var(--pale);display:grid;place-items:center;font-size:30px}\n.pic,#pool img{display:grid;aspect-ratio:5/6;border-radius:10px;overflow:hidden;width:100%;object-fit:cover}\n.pic img{position:absolute;width:100%;height:100%;object-fit:cover;pointer-events:none}\n.rank,.diff{position:absolute;top:9px;left:9px;border-radius:7px;background:var(--rank-bg);padding:3px 6px;color:var(--rank-text);font-size:14px;font-weight:750}\n.diff{left:auto;right:9px;background:var(--rise-bg);color:var(--delta-text);font-size:12px}.down{background:var(--fall-bg)}\n.card b,.sub,#pool b,#pool small{display:block;letter-spacing:0}.card b,.sub{text-align:left;padding:0 40px 0 5px}.card b,#pool b{margin-top:7px;font-size:15px;letter-spacing:-.025em}\n.sub,#pool small{font-size:12px;font-weight:500;color:var(--muted);padding-bottom:6px;margin-top:2px}\n.grip{position:absolute;bottom:3px;right:0;width:44px;height:48px;display:grid;place-items:center;font-size:24px;color:var(--grip);touch-action:none;cursor:grab}\n.hit,.target{outline:3px solid var(--accent)}.target:after{content:attr(data-tip);background:var(--target-bg);color:var(--drag-text);position:absolute;left:4px;right:4px;bottom:60px;padding:5px 0;border-radius:6px}\n.drag{opacity:.4}.ghost{position:fixed;z-index:5;background:var(--drag-bg);color:var(--drag-text);border-radius:9px;padding:8px;pointer-events:none;transform:translate(-50%,-150%)}\ndialog{padding:22px;border-radius:20px;width:min(460px,94vw);max-width:94vw;max-height:90dvh;border:0;color:inherit}\ndialog::backdrop{background:#19153390}dialog p{margin:12px 0;overflow-wrap:anywhere}dialog h2{overflow-wrap:anywhere}#pos{width:90px}\n#box label{width:100%}#box button,#shareBox .line button{flex:1;padding-inline:7px}#shareBox .line{margin-top:10px}\n#shareBox .line:first-child{justify-content:space-between;margin:0}#shareBox #closeShare{flex:none}\n\n\n@media(max-width:760px){#gens{grid-template-columns:repeat(3,minmax(0,1fr))}#gens button{padding-block:7px}.actions{display:grid;grid-template-columns:1fr 1.2fr}#count{grid-column:1/-1}header,.head{padding:16px 0}#status{display:none}header .line{gap:5px}nav{gap:6px}button,a{padding-inline:10px}}\n@media(max-width:760px){section{gap:9px;grid-template-columns:repeat(auto-fill,minmax(118px,1fr))}#edit header .line{width:100%}#edit header button{flex:auto}}\n\n@media(max-width:540px){#home{margin-top:0}#faces img:nth-child(n+4){display:none}#faces img{width:36px}#home h1{font-size:28px}#home small{letter-spacing:1px}article{padding:14px}.fields{gap:7px;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr)}.fields input{padding-inline:6px}#gens{gap:5px}#gens button{font-size:12px}.genhead button{font-size:13px;padding-inline:6px}hr{margin:15px 0}.line{gap:6px}}\n@media(max-width:540px){nav button,header button{font-size:13px;padding-inline:8px}nav input{padding-inline:8px}section{grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}#grid:not(.tiers){grid-template-columns:repeat(auto-fill,minmax(min(114px,100%),1fr))}.card,#pool button{padding:3px}.card b,.sub{padding:0 0 0 2px;width:calc(100% - 41px)}.card b,#pool b{font-size:13px}.sub{font-size:11px;margin-bottom:6px}.grip{font-size:22px;bottom:0}.rank,.diff{font-size:12px;top:6px;left:6px;padding:3px 4px}.diff{left:auto;right:6px}.help{font-size:13px}.line{gap:6px}#pool small{font-size:11px}dialog{padding:16px}#edit header .line{display:contents}#edit header{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr)}#edit header button:last-child{grid-column:auto}#edit header h1{font-size:26px}#edit header button{padding:6px}#edit header div:first-child{grid-column:1/2}#edit header small{font-size:10px}}\n\n@media(max-width:369px){section{grid-template-columns:repeat(2,minmax(0,1fr))}.fields{grid-template-columns:1fr}#faces{display:none}#gens button{font-size:13px}#filters button,.actions button{font-size:12px}#picker nav{flex-wrap:wrap}#picker nav input{flex-basis:100%;max-width:100%}#picker nav button{flex:1}}\n@media(max-height:480px){nav{position:static}}\n\n.actions{grid-template-columns:1fr}.actions #count{grid-column:auto}\n\n#board{display:grid;grid-template-columns:minmax(0,1fr) minmax(310px,32%);align-items:start;gap:22px;margin-top:14px}\n#ranking{grid-row:1;min-width:0}#bank{position:sticky;top:76px;grid-column:2;background:white;border:1px solid var(--line);border-radius:18px;padding:15px;scroll-margin-top:76px;min-width:0}\n#board.solo{display:block}.rowTitle{justify-content:space-between;gap:4px}#progress,#remaining{font-size:13px;color:var(--accent);font-weight:650}\n.insert{margin:10px 0;justify-content:space-between;font-size:14px;font-weight:600}\n#slot{width:122px;min-height:40px;padding:8px 10px}\n#pool{grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;overflow:auto;max-height:calc(100dvh - 275px);min-height:0;scrollbar-width:thin;align-content:start;padding:2px}\n#pool button{position:relative;overflow:hidden;padding:3px}#pool button:after{content:'+';position:absolute;right:6px;top:6px;background:var(--accent);color:white;font:600 18px/22px system-ui;width:22px;border-radius:50%}\n#pool b{font-size:13px;margin-top:4px}#pool small{font-size:11px;padding-bottom:3px}\n#placeNote{font-size:13px;margin-bottom:10px;overflow-wrap:anywhere}#empty{border:2px dashed #cbc4e6;border-radius:20px;text-align:center;padding:clamp(25px,6vw,80px) 12px;background:#ffffff75;margin-top:16px}\n#empty p{max-width:340px;margin:6px auto}#empty h3{font-size:17px}\n.sample{display:grid;place-items:center;width:64px;height:78px;margin:0 auto 18px;border-radius:10px;background:var(--pale);color:var(--accent);font-size:24px;font-weight:800;transform:rotate(-7deg);box-shadow:7px 5px 0 #ded6fa}\n#partial{color:var(--accent);font-weight:600}#remove{color:var(--danger)}#jump{display:none}\n#edit nav input{min-width:0}#edit nav{flex-wrap:nowrap}\n@media(max-width:860px) and (orientation:portrait), (max-width:680px){\n#board{display:flex;flex-direction:column;gap:16px;margin-top:8px}#ranking,#bank{width:100%}#bank{position:static;padding:12px}\n#pool{grid-template-columns:repeat(auto-fill,minmax(74px,1fr));max-height:clamp(141px,29dvh,310px)}\n#jump{display:block}#status{display:none}.insert{margin:5px 0}#slot{min-height:38px}#placeNote{margin-bottom:7px}\n#empty{margin-top:9px;padding:16px 10px}.sample{display:none}#empty h3{font-size:17px}\n}\n\n\n\n@media(max-width:540px){#pool{grid-template-columns:repeat(4,minmax(0,1fr));gap:4px}#pool b{font-size:12px}#pool small{font-size:10px}#edit nav button{font-size:12px;padding:6px}#edit nav input{font-size:16px;padding-inline:6px}#edit nav{gap:4px}#find::placeholder{font-size:13px}.actions{grid-template-columns:1fr}#go{width:100%}}\n@media(max-width:359px){#pool{grid-template-columns:repeat(3,minmax(0,1fr))}}\n@media(max-height:480px){#bank{top:4px;padding:8px}#pool{max-height:47dvh}}\n\n\n\n\n@media(min-width:541px){#gens{grid-template-columns:repeat(5,minmax(0,1fr))}}\n#rosterNote{margin-bottom:10px;color:var(--muted)}\n\n#exportBox{width:min(670px,96vw);max-height:94dvh;padding:18px}\n#exportBox .expHead{justify-content:space-between}\n#exportBox #exportOptions{margin:16px 0}\n#imageFormat{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:0 0 14px}\n#imageFormat button{padding:9px 2px;line-height:1.35}\n#imageFormat span{display:block;font-size:12px;font-weight:500;color:var(--muted);font-variant-numeric:tabular-nums}\n#exportBox #imageFormat [aria-pressed=true]{border-color:var(--accent);color:var(--accent);background:var(--pale);box-shadow:inset 0 0 0 1px var(--accent)}\n#exportBox #proof.fixed:not(:empty){max-height:none;display:grid;justify-items:center;background:var(--paper);padding:10px;border-radius:14px}\n#proof.fixed :is(canvas,img){max-height:40dvh;width:auto;max-width:100%;object-fit:contain}\n#presets{gap:6px;margin-bottom:12px}\n#presets button{font-size:13px;padding:8px 11px}\n#rangeLabel,#countLabel{font-size:14px;font-weight:600}\n#rangeText,#cardCount{margin-top:6px;font-variant-numeric:tabular-nums}\n#rowChecks{display:flex;gap:6px;flex-wrap:wrap}\n#rowChecks label{display:flex;gap:7px;align-items:center;border:1px solid var(--line);padding:9px 12px;min-height:44px;border-radius:9px;cursor:pointer;max-width:100%;overflow-wrap:anywhere}\n#rowChecks input{width:18px;height:18px;min-height:0;accent-color:var(--accent);flex:none}\n#rowChecks label:has(:checked),#presets button[aria-pressed=true]{background:var(--pale);color:var(--accent);border-color:var(--accent)}\n#exportSummary{font-size:14px;flex:1}#proof{margin-top:12px;overflow:auto;max-height:44dvh}\n#result #resultGrid{display:block}#resultGrid canvas,#proof canvas{display:block;border-radius:12px;width:100%;height:auto}\n#resultGrid canvas{max-width:940px;margin:auto}\n#result footer{margin-bottom:15px}\n@media(max-width:540px){#exportBox{padding:13px}#presets button{font-size:12px;padding:6px 8px}#proof{max-height:37dvh}}\n\n\n\n\nbody{\n --rank-bg:var(--ink);--rank-text:#fff;\n --rise-bg:#006f57;--fall-bg:#ae2349;--delta-text:#fff;\n --danger:#a32849;--drag-bg:var(--ink);--drag-text:#fff;--drop-ring:#f7ab40;\n --grip:var(--muted);--selected-tier:var(--accent);--target-bg:var(--accent);\n --ink:#29252b;--accent:#b93652;--paper:#fffafb;--pale:#fff0f3;--line:#e3ccd3;--muted:#70616a}\n#gens [aria-pressed=true],#drafts button{background:#fff0f3;color:#8f163d;border-color:#d8839f}\n#filters [aria-pressed=true]{background:#331d35}\n#home .head{background:#29131d;color:white;border-radius:20px;padding:22px;margin:18px 0 12px}\n#home .head small{color:#ffb5cd}#home .head h1{margin-top:4px}\n#mode{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0 18px}\n#mode button{display:flex;align-items:center;gap:12px;text-align:left;padding:13px}\n#mode button[aria-pressed=true]{border-color:var(--accent);background:#fff0f3}\n#mode b{display:block;font-size:16px}#mode span{display:block;font-size:12px;color:var(--muted);font-weight:450;margin-top:4px}\n#mode i{display:grid;gap:4px;width:42px;flex:none}#mode i em{height:9px;border-radius:3px;background:#ff8197}#mode i em:nth-child(2){background:#ffc163;width:80%}#mode i em:last-child{background:#85cfb3;width:62%}\n#mode #numbers i{grid-template-columns:repeat(2,1fr)}#numbers i em{height:17px!important;width:100%!important}\n\n#tierHelp,#tierTools{margin:12px 0}#tierTools select{flex:1;min-width:90px}#tierTools button{padding-inline:10px}\n#grid.tiers,#resultGrid.tiers{display:flex;flex-direction:column;gap:6px}\n.tierRow{display:flex;align-items:stretch;min-height:99px;gap:5px;background:#282337;border-radius:10px;padding:4px;scroll-margin:95px}\n.tierTag{display:flex;align-items:center;justify-content:center;flex:none;font-size:17px;text-align:center;font-weight:800;width:100px;border:0;border-radius:7px;color:#241a2d;overflow-wrap:anywhere;padding:5px}\n.tierRow.active{outline:2px solid var(--selected-tier);outline-offset:1px}\n.slots{flex:1;display:flex;align-items:center;flex-wrap:wrap;gap:4px;min-width:0}\n.slots:empty:before{content:'Taruh member di sini';font-size:13px;color:#cbc4d8;padding-left:10px}\n#result .slots:empty:before{content:'—'}\n.token{position:relative;width:78px;min-width:0;border:0;background:#41394e;color:white;display:block;padding:0;overflow:hidden;border-radius:6px;font-size:12px;font-weight:600;text-align:center;line-height:1.8;user-select:none}\n.token img{width:100%;aspect-ratio:5/6;display:block;object-fit:cover;object-position:center;pointer-events:none}\n#resultGrid .token:not(.tiers .token){width:100%;font-size:14px;line-height:2.2}\n#resultGrid:not(.tiers){grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:8px}\n#resultGrid:not(.tiers) img{aspect-ratio:5/6}\n#result{max-width:1040px;margin:auto}#result h1{overflow-wrap:anywhere}#result footer{justify-content:start}\n#bank #pool button,.token{cursor:grab}#bank #pool button{border:1px solid var(--line)}\n.dropOver{outline:3px solid var(--drop-ring)!important;outline-offset:-2px}\n#tierEdit input{margin:8px 0}#tierEdit .line{margin-top:12px}\n#tierEdit h2{margin-bottom:14px}\n.tierColorTitle{display:flex;justify-content:space-between;align-items:center;margin:6px 0 8px;font-size:14px;font-weight:700}\n#colorName{font-weight:500;color:var(--muted)}\n#tierPalette{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}\n#tierPalette button{padding:0;border:1px solid #0002;border-radius:10px;display:grid;place-items:center}\n#tierPalette button[aria-pressed=true]{box-shadow:inset 0 0 0 2px currentColor}\n#tierPalette button[aria-pressed=true]::after{content:\"\";width:7px;height:14px;border:solid currentColor;border-width:0 3px 3px 0;transform:translateY(-2px) rotate(45deg)}\n#tierPalette button:hover{border-color:currentColor}\n#customTierColor{position:relative;display:flex;align-items:center;justify-content:center;gap:9px;min-height:44px;border:1px solid var(--line);border-radius:12px;margin-top:10px;font-size:14px;font-weight:600}\n#customTierColor:focus-within{outline:3px solid var(--accent);outline-offset:2px}\n#customTierColor:hover{border-color:var(--accent)}\n#colorSample{width:20px;height:20px;border-radius:50%;border:1px solid #0003}\n#tierEdit #tierColor{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0}\n#tierEdit .line button{flex:1;padding-inline:5px}\n#tierEdit #deleteTier{flex:1.35;color:var(--danger,#a21941)}\n#tierHelp{max-width:65ch}#previewLink{color:var(--muted)}\n#tierChoice{margin:10px 0}#tierChoice select{margin-top:6px}\n\n\n@media(max-width:600px){#mode button{padding:10px;align-items:flex-start;flex-direction:column;gap:6px}#mode i{width:32px;height:32px;align-content:center}#mode #numbers i em{height:14px!important}#mode span{font-size:12px;line-height:1.4}#home .head{padding:14px}#home .head h1{font-size:25px}}\n@media(max-width:600px){.tierTag{width:68px;font-size:14px}.token{width:62px;font-size:11px}.tierRow{min-height:80px}#resultGrid:not(.tiers){grid-template-columns:repeat(3,minmax(0,1fr))}}\n\n\n\n.themeTools,.pngActions{display:flex;align-items:center;gap:10px}\n.themeToggle{padding:0;display:inline-grid;place-items:center;min-width:44px;width:44px;height:44px;border-radius:50%;flex:none!important}\n#home .themeToggle{background:#412c4b;border-color:#715578;color:#ffdfec}\n#home .themeToggle:hover{border-color:#ffb6d4}\n\n#edit header .themeToggle{order:3}\n#edit header .line{margin-left:auto}\n\n\n\n.sun,[data-theme=dark] .moon{display:none}\n[data-theme=dark] .sun{display:block}\n\n#proof img{display:block;width:100%;border-radius:12px}\n#copyFeedback{font-weight:600;color:var(--accent);margin:9px 0}\n#copyFeedback:empty{display:none}\n@media(max-width:760px){#edit header .themeToggle{order:0;justify-self:end}#edit header .line{display:flex;grid-column:1/-1;width:100%}}\n\n\n\n\n\n@media(max-width:540px){\n}\n@media(max-width:540px){ #edit header{grid-template-columns:minmax(0,1fr) auto}#edit header .line button{font-size:12px;padding:6px 4px}\n #edit header .line{flex-wrap:wrap}#edit header div:first-child{min-width:0}#home .head{flex-wrap:nowrap}\n .pngActions{width:100%;gap:6px}.pngActions button{flex:1;padding:10px 4px}\n #exportSummary{flex-basis:100%}#proof{max-height:32dvh}\n #tierTools button{font-size:13px;padding-inline:7px}\n}\n@media(max-width:540px){#home .head{flex-wrap:nowrap}\n\n\n\n\n}\n@media(max-width:440px){#home .themeTools #faces{display:none}}\n:root[data-theme=dark]{color-scheme:dark;background:#201d24}\n[data-theme=dark] body{--rank-bg:#29131d;--drag-bg:var(--rank-bg);--target-bg:var(--primary);--danger:#ff9aab;--ink:#faf5f7;--muted:#b9a8ad;--line:#51424d;--paper:#201d24;--pale:#402e39;--accent:#ff9aab;--surface:#2b2630;--control:#352b37;--primary:#b93652}\n[data-theme=dark] :is(article,details[open],dialog,#bank){background:var(--surface);border-color:var(--line)}\n[data-theme=dark] :is(button:not(.main,.tierTag,.token),input,select,a,summary){background:var(--control);border-color:var(--line);color:var(--ink)}\n[data-theme=dark] #home .head{background:#302036;border:1px solid #53354c}\n[data-theme=dark] #filters button{color:var(--muted);background:transparent;border-color:transparent}\n[data-theme=dark] :is(#filters,#gens,#mode) [aria-pressed=true],[data-theme=dark] #drafts button,[data-theme=dark] #rowChecks label:has(:checked){color:#ffe2ee;background:#51273e;border-color:#cc668d}\n[data-theme=dark] #filters [aria-pressed=true]{background:#962940;color:white}\n[data-theme=dark] #gens :disabled{background:#292533}\n[data-theme=dark] .main{background:var(--primary);color:white;border-color:#d85588}\n[data-theme=dark] .main:hover:not(:disabled){background:#c52a66}\n[data-theme=dark] :is(button:not(.tierTag,.main),a,summary):hover:not(:disabled){border-color:var(--accent)}\n\n[data-theme=dark] #pool button:after{background:var(--primary)}\n\n[data-theme=dark] #empty{background:var(--surface);border-color:#5c4b69}\n[data-theme=dark] .sample{box-shadow:6px 4px #513950}\n\n\n\n\n\n\n\n\n[data-theme=dark] #faces img{border-color:#d8c6d6}\n[data-theme=dark] dialog::backdrop{background:#080610bc}\n\n[data-theme=dark] input::placeholder{color:#bcb5ca}\n[data-theme=dark] :focus-visible{outline-color:#ffb0cc}\n#extraRoster{display:flex;align-items:center;gap:10px;margin-top:16px;min-height:44px;cursor:pointer}\n#includeActive{width:20px;height:20px;min-height:0;flex:none;accent-color:var(--accent)}\n#resultTitle,#message,#drafts button,#archiveWarning,#notice,#source{overflow-wrap:anywhere}\n#result header>div:first-child{min-width:0}\n#archive{max-width:100%;min-width:min(140px,100%)}\n@media(max-width:540px){input:not([type=checkbox]),select{font-size:16px}}\n\n.uiIcon{width:1.1em;height:1.1em;vertical-align:-.19em;flex:none}\n#go,#openShare,#undo,#addTier,#setup,#next{display:inline-flex;align-items:center;justify-content:center;gap:6px}\n#go .uiIcon{margin-left:3px}\n#home .head:focus-within .themeToggle:focus-visible{outline-color:#ffb5cd}\n#mode [aria-pressed=true]{box-shadow:inset 0 0 0 1px var(--accent)}\n#mode [aria-pressed=true] b{color:var(--accent)}\n#mode button{position:relative;padding-right:30px}\n#mode [aria-pressed=true]::after{content:\"\";position:absolute;right:15px;top:14px;width:6px;height:11px;border:solid var(--accent);border-width:0 2px 2px 0;transform:rotate(45deg)}\n#mode #numbers i em:last-child{background:#85cfb3}\n#gens button,#progress,#remaining,#status,#exportSummary{font-variant-numeric:tabular-nums}\n#gens button span{font-size:12px}\n#gens button[aria-pressed=false]:not(:disabled){color:var(--muted)}\n#gens button:focus-visible,#pool button:focus-visible{outline-offset:-3px}\n\n#pool button:focus-visible{outline-width:4px}\n#tierChoice:not([hidden]){display:block;margin:10px 0}\n#tierChoice,#insertLine{font-size:14px;font-weight:600}\n#tierHelp,#instructions{max-width:66ch;line-height:1.55;margin:9px 0 14px}\n#pool:has(>button):not(:has(>button:not([hidden]))){display:none}\n#edit nav:has(#noMatch:not(:empty)){flex-wrap:wrap}\n#noMatch{flex:0 0 100%;font-size:14px;font-weight:600;color:var(--accent)}\n#edit:has(#noMatch:not(:empty)) #bank{top:108px;scroll-margin-top:108px}\n@media(max-height:480px){#edit:has(#noMatch:not(:empty)) #bank{top:4px}}\n#exportNames{margin:10px 0 0;padding:0;border:0;background:transparent;box-shadow:none}\n#exportNames summary{font-size:14px;padding:11px 0;border:0;background:transparent;color:var(--accent)}\n#exportList{margin:0;padding:0;list-style:none;max-height:24dvh;overflow:auto}\n#exportList li{padding:7px 4px;font-size:14px;overflow-wrap:anywhere;border-top:1px solid var(--line)}\n#exportList strong{color:var(--accent)}\n#shareBox #partial{font-size:13px;line-height:1.5}\n\n#shareBox hr{margin:16px 0}\n#shareBox #download{font-size:13px}\n#exportBox #presets button[aria-pressed=true]{background:var(--accent);border-color:var(--accent);color:#fff}\n[data-theme=dark] #exportBox #presets button[aria-pressed=true]{color:var(--paper)}\n#exportBox #rowChecks label{display:flex;align-items:center}\n#rangeHelp{margin:8px 0;color:var(--muted)}\n#exportBox input[aria-invalid=true]{border-color:var(--accent)}\n#proof:empty{margin:0}\n#proof[aria-busy=true]:empty{margin-top:14px;min-height:90px;display:grid;place-items:center;background:var(--paper);border-radius:12px;font-size:14px;color:var(--muted)}\n#proof[aria-busy=true]:empty:before{content:'Menyiapkan gambar…'}\n#proof{scrollbar-width:thin}\n#previewFrame{position:relative}\n#previewFrame:has(#photoState:not([hidden])){min-height:132px}\n#photoState{position:absolute;inset:0;display:grid;justify-items:center;align-content:center;gap:10px;text-align:center;padding:12px;background:var(--paper);border-radius:12px}\n#photoMessage{margin:0;color:var(--ink)}\n.rank{padding:2px 5px;font-size:12px;line-height:1.25;border-radius:5px}\n@media(max-width:540px){.rank{font-size:11px;padding:2px 4px}}\n\n\n\n#exportBox #proof:focus-visible{border-radius:12px}\n#archiveWarning,#notice,#message{overflow-wrap:anywhere}\n#shareBox .fields{margin:16px 0 4px}\n#result footer button{color:var(--ink)}\n#result footer .main{color:white}\n#edit footer button{color:var(--ink)}\n\n\n\n\n\n\n\nselect,input[type=color]{cursor:pointer}\ninput::placeholder{color:var(--muted);opacity:1}\ninput{caret-color:var(--accent)}\nbody ::selection{background:var(--accent);color:white}\n[data-theme=dark] body ::selection{color:var(--paper)}\n@media(max-width:540px){\n #mode button{padding:12px 9px}#mode button:after{right:12px}\n #gens{grid-template-columns:repeat(6,minmax(0,1fr));gap:6px}\n #gens button{grid-column:span 2}\n #gens button:nth-child(3n+1):nth-last-child(4),#gens button:nth-child(3n+1):nth-last-child(4)~button{grid-column:span 3}\n #gens button{font-size:13px;min-height:56px}\n}\n@media(max-width:540px){ #edit nav #undo{width:44px;flex:none}#undo span{display:none}\n #edit nav #openShare{gap:4px;padding-inline:9px}\n #edit nav .uiIcon{width:16px;height:16px}\n #edit header .line button{gap:3px}\n #shareBox .line:last-child button{font-size:13px;padding-inline:5px}\n #shareBox p{margin:8px 0;font-size:13px}\n #shareBox .fields{margin:10px 0 4px}\n #shareBox hr{margin:10px 0}\n #tierTools button{flex:auto}\n #presets{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}\n #exportBox #presets button{padding-inline:3px;font-size:12px}\n #presets:has(>button:nth-child(2):last-child){grid-template-columns:repeat(2,minmax(0,1fr))}\n #presets button:nth-child(3n+1):last-child{grid-column:1/-1}\n #exportBox #proof{max-height:36dvh}\n}\n@media(max-width:540px){\n\n\n\n\n\n\n\n\n\n\n\n\n\n}\n@media(max-width:365px){#next .uiIcon,#setup .uiIcon{display:none}}\n\n@media(prefers-reduced-motion:no-preference){\n dialog[open]{animation:arrive .16s cubic-bezier(.2,.8,.2,1)}\n @keyframes arrive{from{opacity:.45;transform:translateY(6px)}}\n}\n\n#mediaMode{display:flex;gap:4px;padding:4px;border-radius:14px;background:var(--paper);margin-top:14px}\n#mediaMode button{flex:1;border-color:transparent;background:transparent;color:var(--muted)}\n#mediaMode [aria-pressed=true]{background:var(--accent);color:white}\n[data-theme=dark] #mediaMode [aria-pressed=true]{color:var(--paper)}\n#mediaMode svg{width:18px;height:18px;vertical-align:-4px;margin-right:6px}\n#moviePanel{margin:12px 0}\n#moviePanel label{display:flex;align-items:center;gap:9px;min-height:44px;margin-bottom:8px;cursor:pointer}\n#musicControls{border:0;padding:0;margin:0;min-width:0}\n#moviePanel #musicOn{width:20px;height:20px;min-height:0;margin:0;accent-color:var(--accent)}\n#songTools{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;margin-bottom:12px}\n#songTools select{width:100%;min-width:0;min-height:44px}\n#listenSong{padding:8px 12px}\n#moviePanel strong{display:block}\n#moviePanel p{margin:5px 0 10px;line-height:1.45}\n#moviePanel progress{width:100%;accent-color:var(--accent);height:10px;display:block;margin-bottom:10px}\n#transport{contain:layout paint;display:grid;grid-template-columns:auto minmax(0,1fr) auto auto;align-items:center;gap:6px}\n#transport button{padding:8px 10px;min-width:58px}\n#transport input{accent-color:var(--accent);padding:0;cursor:pointer;margin:0}\n#transport output{font-variant-numeric:tabular-nums;font-size:14px}\n#moviePanel .nativeChoice{font-size:14px;margin:0}\n#nativeControls{width:20px;min-height:20px;margin:0;accent-color:var(--accent)}\n#moviePanel video{contain:paint;isolation:isolate;transform:translateZ(0);display:block;max-height:50dvh;width:100%;background:#201d24;border-radius:12px;margin-bottom:10px}\n#moviePanel button{flex:1}\n#moviePanel .line{gap:7px}\n#exportBox.movie #proof:not(:empty){display:grid;justify-items:center;max-height:none;background:var(--paper);border-radius:12px;padding:10px}\n#exportBox.movie #proof canvas{max-height:36dvh;max-width:100%;width:auto}\n#movieStatus{font-weight:600;color:var(--accent)}\n.dialogHead{display:flex;align-items:center;justify-content:space-between;gap:12px}\n#tierEdit .dialogHead{margin-bottom:12px}\n#tierEdit .dialogHead h2{margin:0}\ndialog .dialogClose,#box .dialogClose,#shareBox .dialogClose{\n display:grid;place-items:center;flex:0 0 44px;width:44px;height:44px;padding:0;border-radius:50%\n}\n#tierEdit #saveTier{width:100%}\n\n\n\nh1[tabindex=\"-1\"]:focus{outline:none}\n\n\n#credits{max-width:864px;margin:26px auto 0;padding:16px 0 0;border-top:1px solid var(--line);gap:4px 16px}\n#credits a{border:0;background:transparent;color:var(--accent);font-weight:650;padding:0 3px;gap:7px}\n#credits a:hover{text-decoration:underline;text-underline-offset:3px}\n#credits p{display:flex;align-items:center;gap:2px}\n#credits .support{padding:0 15px;background:var(--pale);border-radius:24px}\n@media(max-width:460px){#credits{flex-direction:column;justify-content:center}}\n#gens i{display:block;min-height:55px;border-radius:12px;background:var(--pale)}\n@media(max-width:540px){#gens i{grid-column:span 2;min-height:56px}}\n#rosterNote:empty{display:block;min-height:1.45em}\n#desc:empty{display:block;min-height:1.45em}\nimg[data-photo]{background:var(--pale);color:transparent}\n.pic img[data-photo]{visibility:hidden}\n#faces img[data-photo]{border-color:transparent;background:#51424d}\n#home .fields,#shareBox .fields{grid-template-columns:minmax(0,1fr)}\n\n#heading{overflow-wrap:anywhere;min-width:0}\n#edit header>div:first-child{min-width:0;flex:1 1 280px}\n.titleRow{display:flex;align-items:center;gap:8px}\n#edit header #rename{display:grid;place-items:center;padding:0;flex:0 0 44px;min-width:44px;width:44px;height:44px;border-radius:50%}\n#titleBox input{margin:8px 0 14px}\n#titleBox form{margin-top:14px}\n#titleBox button.main{width:100%}\n#titleBox p{margin:0 0 14px}\n\n\n\n\n\n\n\n\n\n#photoThemes{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0 16px}\n#photoThemes button{display:flex;align-items:center;gap:10px;justify-content:flex-start;text-align:left;padding:8px 12px;min-height:52px;line-height:1.25;background:var(--paper);color:var(--ink)}\n#photoThemes svg{width:26px;height:26px;flex:none;stroke:currentColor;fill:none;stroke-width:1.7;stroke-linejoin:round;stroke-linecap:round}\n#photoThemes [aria-pressed=true]::after{width:7px;height:12px;border:solid currentColor;border-width:0 2px 2px 0;transform:rotate(45deg);flex:none;margin-right:5px}\n#photoThemes [aria-pressed=true]{border-color:var(--accent);box-shadow:inset 0 0 0 1px var(--accent);color:var(--accent);background:var(--pale)}\n#photoThemes [aria-pressed=true]::after{content:'';margin-left:auto}\n@media(max-width:500px){#photoThemes button{padding:8px;gap:6px;font-size:13px}#photoThemes svg{width:21px;height:21px}}\n@media(max-width:350px){#photoThemes{grid-template-columns:1fr}}\n\n.photoBar{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:12px 0}\n.photoBar label{display:flex;align-items:center;gap:10px;font-size:14px;margin:0}\n.photoBar select{width:auto;max-width:100%;margin:0;min-width:0;min-height:44px}\n.photoBar button{min-height:44px}\n@media(max-width:540px){.photoBar label{width:100%}.photoBar select{flex:1}.photoBar button{width:100%}}\n\n\n\n\n\n\n#scope{width:100%;min-height:46px;margin:6px 0 8px}\n.scopeLabel{font-weight:600;color:var(--muted)}\n#rosterNote,#photoTip{line-height:1.45}\n#photoTip{margin:0 0 16px;color:var(--muted)}\n\n#box{padding:clamp(15px,4vw,22px)}\n#box .dialogHead{gap:10px}\n#box h2{margin:0}\n#rankFace{width:48px;height:56px;object-fit:cover;border-radius:10px}\n#rankIdentity{flex:1;min-width:0}\n#box #info{margin:3px 0 0}\n#box #tie{display:flex;align-items:center;gap:12px;text-align:left;padding:14px;width:100%;background:var(--pale);border-color:var(--accent);color:var(--accent);margin-top:18px}\n#tie svg{flex:none}\n#tie span{flex:1}\n#tie b{font-size:16px}\n#tie .tieNote{display:block;color:var(--ink);font-size:14px;font-weight:400;margin-top:4px;line-height:1.4}\n#box #tie:disabled{opacity:1;border-color:var(--line);cursor:default}\n#tie:disabled svg:last-child{display:none}\n#rankActions form{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:8px;margin:18px 0}\n#rankActions label{grid-column:1/-1;font-weight:650;font-size:14px}\n#rankActions #pos{width:100%;text-align:center}\n#rankActions form button{padding-inline:16px}\n#box #splitRank{width:100%;margin-top:8px}\n#rankExtras{border-top:1px solid var(--line);padding-top:12px;display:grid;gap:6px}\n#box #remove{background:transparent;border-color:transparent;color:var(--danger)}\n#box #remove:hover{border-color:currentColor}\n#box #tieBack{margin-top:14px;color:var(--accent);background:transparent;border:0;padding:0}\n#tiePanel h3{margin:6px 0}\n#tiePanel p{margin:5px 0 12px}\n#tieList{margin-top:8px;max-height:min(36dvh,320px);overflow:auto;overscroll-behavior:contain;padding:5px;scroll-padding:5px}\n#box .tieRow{display:flex;align-items:center;gap:10px;text-align:left;padding:8px;width:100%;border:0;background:transparent;border-radius:10px}\n#box .tieRow:hover,#box .tieRow:focus-visible{background:var(--pale)}\n.tieRow img{width:36px;height:43px;border-radius:7px;object-fit:cover}\n.tieRow span{min-width:0;flex:1}\n.tieRow strong{display:block;font-size:15px}\n.tieRow small{display:block;color:var(--muted);letter-spacing:0;font-weight:400;font-size:13px;margin-top:3px}\n.tieRow b{color:var(--accent);font-size:15px}\n\n\n#editorStatus{position:fixed;z-index:10;bottom:16px;left:50%;transform:translateX(-50%);background:var(--ink);color:var(--paper);border-radius:12px;padding:12px 16px;max-width:90%;width:max-content}\n#editorStatus{display:flex;align-items:center;gap:8px}#editorStatus button{flex:none;white-space:nowrap;background:var(--paper);color:var(--ink)}#editorStatus button:focus-visible{outline-color:var(--paper)}\n#editorStatus:empty{display:none}\n\n\n\n@font-face{font-family:Plex;src:url(assets/ibmplexmono.f17f51948d10b67d.woff2);font-weight:500;font-display:swap}\nbody{--focus:#147f86;--control:white;--surface:white;--primary:#b93652;--line:#e3ccd3;--accent:#b93652;--pale:#fff0f3;--ink:#29252b;--paper:#fffafb;--muted:#70616a}\n[data-theme=dark] body{--focus:#48cbd2;--accent:#ff9aab;--primary:#f57587}\n.geist body{font-family:Geist,\"Segoe UI\",sans-serif}\nh1{line-height:1.16;font-family:inherit;font-size:clamp(28px,3vw,40px);font-weight:650;letter-spacing:-.03em}\nh2,h3,#mode b,.card b,#pool b{font-weight:600}\n#home .head,#home .head h1{margin:0}\nhtml body #home .head{padding:16px 0;background:none;color:var(--ink);border:0;border-bottom:1px solid var(--line);border-radius:0;margin-bottom:16px}\n#home h1 span{color:var(--accent)}\nhtml body #home .themeToggle{background:var(--surface);color:var(--accent);border-color:var(--line)}\n#home #faces img{border-radius:8px;border-width:2px}\nhtml body #home article{background:none;border:none;padding:0;box-shadow:none}\nbody :is(button,input,select,summary,a,#filters,#mode button,#gens button,#photoThemes button,#drafts button){border-radius:8px}\nbody :is(input,select){font-size:16px}\nbody :is(article,details[open],.card,#pool button,#bank){border-radius:14px;box-shadow:none}\nbody dialog{border-radius:16px}\nbody :is(button,a,summary){transition:background-color .12s,border-color .12s,color .12s}\nbody :is(.main,.main:hover){box-shadow:none}\n[data-theme=dark] body :is(button.main,#result footer button.main,#edit footer button.main){background:#f57587;color:#29131d;border-color:transparent}\n[data-theme=dark] body button.main:hover:not(:disabled){background:#ff9aab}\nhtml body #filters button[aria-pressed=true]{background:var(--surface);color:var(--accent);border-color:var(--accent)}\nhtml body #filters{background:var(--pale)}\nhtml body :is(#mode,#gens,#photoThemes) button[aria-pressed=true]{background:var(--pale);border-color:var(--accent);color:var(--accent);box-shadow:none}\nhtml body #drafts button{background:var(--surface);color:var(--ink);border-color:var(--line)}\n#drafts button svg,#drafts button:hover{color:var(--accent)}\nhtml body #gens button:hover:not(:disabled),html body #drafts button:hover,html body #home button.themeToggle:hover{border-color:var(--accent)}\n#home :is(#mode,#gens){gap:8px}\n#home #mode{margin:10px 0 22px}\n#home #gens button{padding:8px 1px}\n#home #gens button span{font-size:12px}\n#home #mode span{color:var(--muted)}\n#home #mode button[aria-pressed=true] span{color:var(--ink)}\n#home .genhead{margin-top:14px}\n#home .actions{padding-block:12px;border-top:1px solid var(--line)}\nbody :is(.card,#pool) b{letter-spacing:-.015em}\n\nbody .card .rank{font-variant-numeric:tabular-nums;font-weight:700}\n#edit #progress,#edit #remaining,#exportBox #exportSummary{font:500 13px/1.45 Plex,monospace}\nhtml body #mediaMode{background:transparent;border-radius:0;border-bottom:1px solid var(--line);padding:0;gap:0}\nhtml body #mediaMode button{border-radius:0;border:0;border-bottom:2px solid transparent;color:var(--muted);background:transparent}\nhtml body #mediaMode button[aria-pressed=true]{background:var(--pale);border-color:var(--accent);color:var(--accent)}\n\n\n\n\n\n\nhtml body :focus-visible,#home .head:focus-within .themeToggle:focus-visible{outline-color:var(--focus)}\nbody ::selection{background:var(--accent);color:var(--paper)}\ninput{caret-color:var(--accent)}\n@media(max-width:540px){#home h1{font-size:clamp(23px,6.9vw,28px)}#home #mode button{gap:6px}#home #gens{gap:6px}}\n@media(prefers-reduced-motion:reduce){body :is(button,a,summary){transition:none}}\nhtml[data-theme] body #home .head{background:transparent;border:0;border-bottom:1px solid var(--line)}\nhtml[data-theme] body #home article{background:transparent}\nhtml[data-theme] body #home .themeToggle{border-radius:50%;background:var(--surface);border-color:var(--line);color:var(--accent)}\nhtml[data-theme] #home #gens button[aria-pressed=true]{background:var(--pale);border-color:var(--accent);color:var(--ink)}\nhtml[data-theme] #home #gens button[aria-pressed=true] span{color:var(--accent)}\nhtml[data-theme] #home #mode button[aria-pressed=true]{background:var(--pale);border-color:var(--accent);color:var(--ink)}\nhtml[data-theme] #home #drafts button{background:var(--surface);color:var(--ink);border-color:var(--line)}\nhtml[data-theme] #home .genhead button{background:transparent;color:var(--accent);border-color:transparent}\nhtml[data-theme] #home .genhead button:hover{background:var(--pale)}\nhtml[data-theme] body .main{background:var(--primary)}\nhtml[data-theme=dark] body button.main{color:#29131d}\nhtml[data-theme=light] body .main:hover:not(:disabled){background:#962940}\n#home .fields{margin-top:12px}\n#home #drafts:empty{display:none}\n#home #mode button,#home #photoThemes button,#home #gens button{border-radius:8px}\n\n#edit header small,#result header small{display:none}\n#edit header h1,#result header h1{font-weight:650}\nbody dialog .dialogClose{border-radius:50%}\nbody :is(#edit,#result) .themeToggle{border-radius:50%}\n\n\n\n\n\n@media(min-width:761px){#home .head{min-height:110px}}\n\nhtml[data-theme] #home #filters button[aria-pressed=true]{background:var(--surface);color:var(--accent);border-color:var(--accent)}"
for(const [id,[name,full]] of Object.entries({"51":["Abel"],"65ce68e81dd7aa2c8c0ca660":["Abieza"],"101":["Aby"],"12":["Acha"],"202":["Adel"],"222":["Afa"],"18":["Afiqah"],"7":["Aiko"],"10":["Akicha"],"216":["Alma"],"65ce68ea1dd7aa2c8c0ca6d4":["Althea"],"13":["Alya"],"17":["Amanda"],"209":["Amel"],"65ce68ea1dd7aa2c8c0ca6b2":["Amy"],"21":["Andela"],"237":["Angel"],"65ce68ea1dd7aa2c8c0ca6dc":["Anggi"],"23":["Anggie"],"25":["Anin"],"250":["Ara"],"27":["Ariel"],"5":["Ashel"],"65ce68ec1dd7aa2c8c0ca73c":["Aulia"],"176":["Aurel"],"30":["Auwia"],"181":["Aya"],"34":["Ayana / A-chan"],"38":["Beby"],"65ce68e91dd7aa2c8c0ca67c":["Becky"],"87":["Bri"],"99":["Brielle"],"40":["Caithlyn"],"42":["Callie"],"45":["Cathy"],"239":["Celine"],"248":["Cesen"],"47":["Chalista"],"48":["Chelsea"],"49":["Chika G3"],"249":["Chika G7"],"207":["Chika-chan"],"50":["Chintya"],"53":["Christi"],"65ce68e51dd7aa2c8c0ca59a":["Cia"],"106":["Ciel"],"54":["Cindy G1"],"55":["Cindy G4"],"57":["Cinvia / Yupi"],"58":["Citra"],"65ce68e81dd7aa2c8c0ca664":["Cleo"],"65ce68ea1dd7aa2c8c0ca6e8":["Danessa"],"65ce68e51dd7aa2c8c0ca57c":["Delima"],"62":["Della"],"63":["Delli"],"65":["Dena"],"65ce68e51dd7aa2c8c0ca58e":["Denise"],"151":["Desy"],"149":["Devi"],"69":["Devytha"],"70":["Dey"],"170":["Dhifa"],"71":["Diani"],"74":["Elaine"],"65ce68e81dd7aa2c8c0ca65a":["Ella G6"],"76":["Erichan"],"78":["Erika"],"81":["Eve"],"193":["Farin"],"84":["Farina"],"86":["Febi"],"90":["Fia"],"65ce68e61dd7aa2c8c0ca5d6":["Fira"],"92":["Flora"],"95":["Frieska"],"98":["Gaby"],"102":["Gendis"],"103":["Ghaida"],"198":["Gina"],"11":["Giselle"],"153":["Grace"],"224":["Gracia"],"124":["Hanna"],"109":["Haruka"],"65ce68e71dd7aa2c8c0ca626":["Helma"],"65ce68e91dd7aa2c8c0ca67a":["Icha"],"203":["Ikey"],"210":["Ikha"],"65ce68e81dd7aa2c8c0ca63c":["Imoy"],"117":["Indah G3"],"118":["Indira"],"142":["Indy"],"65ce68e51dd7aa2c8c0ca5b0":["Iris"],"119":["Isha"],"122":["Jeane"],"65ce68ea1dd7aa2c8c0ca6c2":["Jee"],"128":["Jeje"],"65ce68ea1dd7aa2c8c0ca6d8":["Jessica"],"130":["Jesslyn"],"133":["Jinan"],"218":["Julie"],"6a0a2d3c6627cfdb3dfbdafb":["Kanaia"],"65ce68eb1dd7aa2c8c0ca6fa":["Kanya"],"65ce68e91dd7aa2c8c0ca686":["Kariin"],"145":["Kei"],"144":["Keisya"],"68":["Kinal"],"110":["Kyla"],"167":["Lala"],"65ce68e81dd7aa2c8c0ca65c":["Lea"],"147":["Lidya"],"234":["Lintang"],"4":["Lisa"],"312":["Maegan"],"15":["Manda"],"154":["Maura"],"65ce68eb1dd7aa2c8c0ca6f8":["Mega"],"157":["Melati"],"158":["Melody"],"160":["Michelle"],"163":["Milen"],"19":["Mira"],"146":["Moreen"],"65ce68e51dd7aa2c8c0ca57e":["Mova"],"168":["Nabila"],"169":["Nabilah / Ayu-chin"],"172":["Nadila"],"171":["Nadse"],"208":["Nanda"],"228":["Naomi"],"174":["Natalia / Nat"],"65ce68e71dd7aa2c8c0ca60a":["Naura"],"65ce68e81dd7aa2c8c0ca64a":["Ni-Chan"],"177":["Nina"],"180":["Nobi-Chan / Novi"],"179":["Noella"],"56":["Nunu"],"72":["Nyash"],"65ce68e81dd7aa2c8c0ca634":["Ochi"],"184":["Octi"],"35":["Okta"],"65ce68e91dd7aa2c8c0ca68a":["Olive"],"65ce68e71dd7aa2c8c0ca5f0":["Olivia"],"75":["Ori"],"186":["Pamela"],"233":["Panda"],"187":["Pia"],"65ce68e71dd7aa2c8c0ca624":["Pipit"],"190":["Pucchi"],"125":["Rachel"],"65ce68eb1dd7aa2c8c0ca6fe":["Ratu"],"199":["Regie"],"200":["Rena-Chan"],"201":["Reva"],"205":["Rica"],"206":["Rifa"],"65ce68e91dd7aa2c8c0ca694":["Riri"],"213":["Rona / Ayen"],"214":["Ru-chan"],"215":["Saktia / Via"],"217":["Sami"],"65ce68ea1dd7aa2c8c0ca6b8":["Sanda"],"900000001":["Sayaya"],"220":["Sendy"],"83":["Shafa"],"223":["Shalza"],"225":["Shan-Ju / Shania"],"226":["Shani"],"9":["Shasha"],"227":["Shinta"],"229":["Sinka"],"65ce68e81dd7aa2c8c0ca66e":["Sintia"],"93":["Sisca"],"189":["Sisil"],"230":["Sofia"],"232":["Sonia"],"236":["Stefi"],"65ce68e51dd7aa2c8c0ca57a":["Stella"],"238":["Tana"],"20":["Tasya"],"240":["Tata"],"65ce68e91dd7aa2c8c0ca6a4":["Tiara"],"242":["Tya"],"243":["Ume"],"73":["Uty"],"241":["Vanka"],"100":["Vany"],"129":["Ve"],"197":["Viny"],"245":["Violet"],"246":["Vivi"],"247":["Yona"],"32":["Yori"],"212":["Yukka"],"251":["Yuri"],"192":["Zahra"],"3":["Zara"],"252":["Zebi"],"36":["Zee"]}))if(members[id]){members[id][0]=name;if(full)members[id][4]=full}
const aliases={"65ce68e81dd7aa2c8c0ca646":"34","65ce68e91dd7aa2c8c0ca6a8":"38","65ce68ea1dd7aa2c8c0ca6d0":"54","65ce68e81dd7aa2c8c0ca630":"68","65ce68ea1dd7aa2c8c0ca6d2":"72","65ce68e91dd7aa2c8c0ca6ac":"95","65ce68e71dd7aa2c8c0ca61a":"98","65ce68e81dd7aa2c8c0ca632":"103","65ce68eb1dd7aa2c8c0ca6ec":"128","65ce68e61dd7aa2c8c0ca5b8":"129","65ce68e91dd7aa2c8c0ca680":"158","65ce68e61dd7aa2c8c0ca5d8":"169","65ce68e71dd7aa2c8c0ca61c":"200","65ce68e81dd7aa2c8c0ca648":"203","65ce68e91dd7aa2c8c0ca684":"205","65ce68e81dd7aa2c8c0ca636":"220","65ce68eb1dd7aa2c8c0ca6ee":"225","65ce68eb1dd7aa2c8c0ca6f0":"232","65ce68e91dd7aa2c8c0ca67e":"233","65ce68e61dd7aa2c8c0ca5b6":"10","65ce68ea1dd7aa2c8c0ca6ea":"109","65ce68e71dd7aa2c8c0ca61e":"12","65ce68e61dd7aa2c8c0ca5ba":"57","65ce68e71dd7aa2c8c0ca60c":"62","65ce68e91dd7aa2c8c0ca682":"63","65ce68e91dd7aa2c8c0ca6aa":"65","65ce68e51dd7aa2c8c0ca596":"73","65ce68e81dd7aa2c8c0ca638":"83","65ce68e91dd7aa2c8c0ca68e":"124","65ce68e71dd7aa2c8c0ca5f2":"125","65ce68e61dd7aa2c8c0ca5bc":"147","65ce68e81dd7aa2c8c0ca63a":"170","65ce68e91dd7aa2c8c0ca690":"172","65ce68e51dd7aa2c8c0ca598":"174","65ce68e91dd7aa2c8c0ca688":"179","65ce68e81dd7aa2c8c0ca64c":"180","65ce68e71dd7aa2c8c0ca5f4":"184","65ce68e81dd7aa2c8c0ca64e":"189","65ce68e71dd7aa2c8c0ca620":"197","65ce68e71dd7aa2c8c0ca622":"210","65ce68e81dd7aa2c8c0ca63e":"213","65ce68ea1dd7aa2c8c0ca6d6":"215","65ce68e61dd7aa2c8c0ca5da":"228","65ce68e91dd7aa2c8c0ca698":"229","65ce68e81dd7aa2c8c0ca650":"240","65ce68e61dd7aa2c8c0ca5be":"241","65ce68ea1dd7aa2c8c0ca6b6":"247","65ce68e91dd7aa2c8c0ca6a6":"207","65ce68e61dd7aa2c8c0ca5c0":"15","65ce68e91dd7aa2c8c0ca6ae":"21","65ce68e61dd7aa2c8c0ca5dc":"23","65ce68e51dd7aa2c8c0ca580":"25","65ce68e91dd7aa2c8c0ca69a":"35","65ce68eb1dd7aa2c8c0ca6f2":"49","65ce68e51dd7aa2c8c0ca59c":"74","65ce68e61dd7aa2c8c0ca5de":"84","65ce68e81dd7aa2c8c0ca666":"89","65ce68e51dd7aa2c8c0ca582":"93","65ce68e81dd7aa2c8c0ca668":"117","65ce68e91dd7aa2c8c0ca69c":"145","65ce68e51dd7aa2c8c0ca584":"151","65ce68ea1dd7aa2c8c0ca6b0":"153","65ce68e81dd7aa2c8c0ca66a":"160","65ce68e81dd7aa2c8c0ca652":"163","65ce68e51dd7aa2c8c0ca586":"171","65ce68e51dd7aa2c8c0ca59e":"176","65ce68e61dd7aa2c8c0ca5c2":"177","65ce68e71dd7aa2c8c0ca60e":"193","65ce68ea1dd7aa2c8c0ca6ba":"212","65ce68e61dd7aa2c8c0ca5c4":"222","65ce68e71dd7aa2c8c0ca610":"226","65ce68e51dd7aa2c8c0ca5a0":"224","65ce68e51dd7aa2c8c0ca5a2":"230","65ce68e71dd7aa2c8c0ca5f6":"236","65ce68e81dd7aa2c8c0ca640":"237","65ce68e91dd7aa2c8c0ca68c":"242","65ce68eb1dd7aa2c8c0ca6f4":"248","65ce68e71dd7aa2c8c0ca5f8":"252","65ce68e61dd7aa2c8c0ca5e0":"234","65ce68eb1dd7aa2c8c0ca6f6":"4","65ce68e61dd7aa2c8c0ca5c6":"53","65ce68e51dd7aa2c8c0ca588":"55","65ce68e81dd7aa2c8c0ca66c":"90","65ce68e81dd7aa2c8c0ca654":"133","65ce68e51dd7aa2c8c0ca5a4":"149","65ce68ea1dd7aa2c8c0ca6da":"157","65ce68e51dd7aa2c8c0ca58a":"239","65ce68e81dd7aa2c8c0ca642":"251","65ce68e91dd7aa2c8c0ca692":"3","65ce68e71dd7aa2c8c0ca612":"50","65ce68e61dd7aa2c8c0ca5e2":"58","65ce68ea1dd7aa2c8c0ca6b4":"71","65ce68e81dd7aa2c8c0ca656":"75","65ce68e51dd7aa2c8c0ca58c":"81","65ce68e61dd7aa2c8c0ca5e4":"101","65ce68e81dd7aa2c8c0ca644":"110","65ce68ea1dd7aa2c8c0ca6de":"181","65ce68e81dd7aa2c8c0ca658":"190","65ce68ea1dd7aa2c8c0ca6be":"198","65ce68e51dd7aa2c8c0ca5a6":"214","65ce68ea1dd7aa2c8c0ca6e0":"218","65ce68e71dd7aa2c8c0ca5fa":"245","65ce68ea1dd7aa2c8c0ca6e2":"20","65ce68e71dd7aa2c8c0ca5fc":"27","65ce68e71dd7aa2c8c0ca5fe":"78","65ce68e51dd7aa2c8c0ca590":"104","65ce68e61dd7aa2c8c0ca5c8":"106","65ce68e71dd7aa2c8c0ca628":"142","65ce68e51dd7aa2c8c0ca5a8":"208","65ce68ea1dd7aa2c8c0ca6c6":"209","65ce68ea1dd7aa2c8c0ca6bc":"223","65ce68e91dd7aa2c8c0ca696":"7","65ce68e61dd7aa2c8c0ca5ca":"22","65ce68e51dd7aa2c8c0ca592":"32","65ce68ea1dd7aa2c8c0ca6c0":"36","65ce68e71dd7aa2c8c0ca62a":"70","65ce68ea1dd7aa2c8c0ca6e4":"86","65ce68e91dd7aa2c8c0ca670":"87","65ce68e71dd7aa2c8c0ca614":"88","65ce68e91dd7aa2c8c0ca672":"94","65ce68e61dd7aa2c8c0ca5cc":"99","65ce68e91dd7aa2c8c0ca69e":"112","65ce68e61dd7aa2c8c0ca5e6":"127","65ce68e91dd7aa2c8c0ca674":"130","65ce68e51dd7aa2c8c0ca594":"166","65ce68e71dd7aa2c8c0ca600":"167","65ce68e51dd7aa2c8c0ca5aa":"206","65ce68e61dd7aa2c8c0ca5e8":"246","65ce68eb1dd7aa2c8c0ca6fc":"249","65ce68e91dd7aa2c8c0ca6a2":"18","65ce68e71dd7aa2c8c0ca616":"19","65ce68ea1dd7aa2c8c0ca6e6":"56","65ce68e91dd7aa2c8c0ca676":"59","65ce68ea1dd7aa2c8c0ca6c8":"69","65ce68e61dd7aa2c8c0ca5ce":"76","65ce68e91dd7aa2c8c0ca678":"91","65ce68e61dd7aa2c8c0ca5ea":"92","65ce68e71dd7aa2c8c0ca602":"100","65ce68e61dd7aa2c8c0ca5ec":"144","65ce68e61dd7aa2c8c0ca5d0":"148","65ce68e51dd7aa2c8c0ca5ac":"186","65ce68ea1dd7aa2c8c0ca6ca":"201","65ce68e71dd7aa2c8c0ca604":"202","65ce68ea1dd7aa2c8c0ca6cc":"216","65ce68e71dd7aa2c8c0ca606":"243","65ce68e51dd7aa2c8c0ca5ae":"250","65ce68e71dd7aa2c8c0ca62c":"5","65ce68e71dd7aa2c8c0ca5ee":"40","65ce68e81dd7aa2c8c0ca65e":"47","65ce68eb1dd7aa2c8c0ca700":"51","65ce68eb1dd7aa2c8c0ca702":"116","65ce68e71dd7aa2c8c0ca62e":"143","65ce68e91dd7aa2c8c0ca6a0":"152","65ce68e61dd7aa2c8c0ca5b2":"168","65ce68e71dd7aa2c8c0ca608":"192","65ce68e61dd7aa2c8c0ca5d2":"227","65ce68eb1dd7aa2c8c0ca704":"11","65ce68e71dd7aa2c8c0ca618":"17","65ce68e61dd7aa2c8c0ca5d4":"31","65ce68eb1dd7aa2c8c0ca706":"42","65ce68e61dd7aa2c8c0ca5b4":"97","65ce68e81dd7aa2c8c0ca662":"118","65ce68ea1dd7aa2c8c0ca6c4":"131","65ce68ea1dd7aa2c8c0ca6ce":"195","65ce68ec1dd7aa2c8c0ca738":"13","65ce68ec1dd7aa2c8c0ca73a":"26","65ce68ec1dd7aa2c8c0ca73e":"45","65ce68ec1dd7aa2c8c0ca740":"46","65ce68ec1dd7aa2c8c0ca742":"48","65ce68ec1dd7aa2c8c0ca744":"60","65ce68ec1dd7aa2c8c0ca746":"64","65ce68ec1dd7aa2c8c0ca748":"67","65ce68ec1dd7aa2c8c0ca74a":"102","65ce68ec1dd7aa2c8c0ca74c":"105","65ce68ec1dd7aa2c8c0ca74e":"107","65ce68ec1dd7aa2c8c0ca750":"122","65ce68ec1dd7aa2c8c0ca752":"159","65ce68ed1dd7aa2c8c0ca76c":"1","65ce68ed1dd7aa2c8c0ca76e":"2","65ce68ed1dd7aa2c8c0ca770":"9","65ce68ed1dd7aa2c8c0ca772":"33","65ce68ed1dd7aa2c8c0ca774":"44","65ce68ed1dd7aa2c8c0ca776":"96","65ce68ed1dd7aa2c8c0ca778":"114","65ce68ed1dd7aa2c8c0ca77a":"121","65ce68ed1dd7aa2c8c0ca77c":"146","65ce68ed1dd7aa2c8c0ca77e":"161","65ce68ed1dd7aa2c8c0ca780":"175","65ce68ed1dd7aa2c8c0ca782":"178","65ce68ed1dd7aa2c8c0ca784":"185","65ce68ed1dd7aa2c8c0ca786":"199","65ce68ed1dd7aa2c8c0ca788":"204","65ce68ed1dd7aa2c8c0ca78a":"221","65ce68ed1dd7aa2c8c0ca78c":"244","674dfe6cacac1892f8ec1a0f":"28","674dfe6dacac1892f8ec1a10":"30","674dfe6eacac1892f8ec1a11":"39","674dfe6facac1892f8ec1a12":"108","674dfe70acac1892f8ec1a13":"115","674dfe72acac1892f8ec1a14":"120","674dfe72acac1892f8ec1a15":"123","674dfe73acac1892f8ec1a16":"162","674dfe75acac1892f8ec1a17":"182","699622ee30ec9201e3effd1c":"6","699622ef30ec9201e3effd1e":"43","699622f030ec9201e3effd20":"52","699622f030ec9201e3effd22":"82","699622f130ec9201e3effd24":"85","699622f130ec9201e3effd26":"111","699622f230ec9201e3effd28":"312","699622f330ec9201e3effd2a":"155","699622f330ec9201e3effd2c":"194","699622f430ec9201e3effd2e":"196","699622f530ec9201e3effd30":"231","6a0a2ad7bd268e5baeffd673":"187","6a0a2ad7bd268e5baeffd675":"238","6a0a2ad7bd268e5baeffd671":"119","6a0a2ad7bd268e5baeffd672":"154","6a0a2ad7bd268e5baeffd674":"217"}
const canonical=id=>typeof id==='string'&&Object.hasOwn(aliases,id)?aliases[id]:id
function onlyActive(g,t){return g.map(a=>a.filter(onRoster)).filter(a=>t||a.length)}
let groups,selected,drag,data,start,raw,roster=[],baseline=false
function validGroups(g,all,t=null){
 if(!Array.isArray(g)||(t!==null&&(!validLabels(t)||g.length!==t.length))||g.some(a=>!Array.isArray(a)||(!t&&!a.length)||a.some(x=>typeof x!=='string'||!validId(x))))return false
 let flat=g.flat()
 return new Set(flat).size===flat.length&&flat.every(id=>all.includes(id))
}
function available(d,g){
 const extra=d[5]?.waiting
 if(extra!==undefined&&(!Array.isArray(extra)||extra.some(x=>typeof x!=='string'||!validId(x))))throw Error()
 return [...new Set([...g.flat(),...(extra||[])])]
}
const nickname=id=>members[id]?.[0]||'ID '+id
const validId=x=>/^\d{1,10}$/.test(x)||/^[a-f0-9]{24}$/.test(x)
function parse(r){
 if(typeof r!=='string'||!r||r.length>30000)throw Error()
 let d=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(r.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))))
 if(d[0]!==3||!Array.isArray(d[1])||!d[1].length||typeof d[2]!=='string')throw Error()
 let g=d[1].map(a=>(Array.isArray(a)?a:[a]).map(canonical)),ids=g.flat()
 if(Array.isArray(d[5]?.waiting))d[5].waiting=d[5].waiting.map(canonical)
 if(g.some(a=>!a.length)||ids.some(x=>typeof x!=='string'||!validId(x))||new Set(ids).size!==ids.length)throw Error()
 return {d,g}
}
const archiveKey='oshi-months-v1'
function archived(){
 try{
  const a=JSON.parse(localStorage.getItem(archiveKey)??'{}')
  if(a&&typeof a==='object'&&!Array.isArray(a))return a
 }catch{}
 return null
}
function readable(v){
 try{
  const {d,g}=parse(v.raw),t=v.labels??d[5]?.tiers??null
  return typeof v.name==='string'&&v.name.length<=200&&
   (t===null||validLabels(t))&&validGroups(v.groups,available(d,g),t)
 }catch{return false}
}
const modeName=t=>t?'Tier list':'Ranking'
function refreshArchive(){
 const a=archived(),keys=Object.keys(a||{}),list=keys.filter(k=>readable(a[k])).sort((x,y)=>a[y].time-a[x].time)
 $('archiveWarning').textContent=!a?'Arsip tidak bisa dibaca. Gunakan file JSON untuk memindahkan draf.':keys.length!==list.length?'Sebagian arsip tidak bisa dibaca. Data aslinya tetap disimpan.':''
 $('archiveRow').hidden=!list.length
 $('archive').replaceChildren(...list.map(n=>new Option(modeName(a[n].labels)+' · '+a[n].name+' · '+a[n].groups.flat().filter(onRoster).length+' member',n)))
}
let currentDraft=null
const draftType=tier=>tier?'tier':'ranking'
const isTierDraft=v=>!!(v.labels??parse(v.raw).d[5]?.tiers)
function readDrafts(){
 let unreadable=false
 for(const [type,k] of Object.entries(draftKeys)){
  try{
   const saved=localStorage.getItem(k)
   if(saved===null)continue
   const v=JSON.parse(saved)
   if(!readable(v)||draftType(isTierDraft(v))!==type)throw Error()
   drafts.set(type,v)
  }catch{unreadable=true}
 }
 // Keep the original single-slot draft as a fallback for older versions.
 try{
  const old=localStorage.getItem(key)
  if(old){
   const v=JSON.parse(old)
   if(!readable(v))throw Error()
   const type=draftType(isTierDraft(v))
   if(!drafts.has(type)&&localStorage.getItem(draftKeys[type])===null){
    drafts.set(type,v)
    localStorage.setItem(draftKeys[type],old)
   }
  }
 }catch{unreadable=true}
 if(unreadable){$('imports').open=true;$('notice').textContent='Sebagian draf tidak bisa dibaca atau disimpan. Gunakan cadangan JSON jika ada.'}
}
function validLabels(t){return Array.isArray(t)&&t.length>=1&&t.length<=16&&t.every(a=>Array.isArray(a)&&typeof a[0]==='string'&&a[0].trim().length>0&&a[0].length<=24&&typeof a[1]==='string'&&/^#[0-9a-f]{6}$/i.test(a[1]))}
for(const [id,[photo,profile]] of Object.entries({"2":["b91729f6ead0782f.webp","0e527a36eb0b0e49.jpg"],"6":["97042e97907877fc.webp","dd0e6e453cb8c8e1.jpg"],"28":["46be9cddd96fa279.webp","32eff84a498828fb.jpg"],"31":["bd8f34a3cdc488fc.webp","75996fc9c66dc52e.jpg"],"33":["02615e5421f151ec.webp","f35b2a89847b3ace.jpg"],"39":["6f3da71a85ebdbdd.webp","41411c7a444fdb5e.jpg"],"44":["fe0e5b9ebc0983ab.webp","64c81420404355f5.jpg"],"46":["3b7b2653d78358f9.webp","c6674f7ee36d99fa.jpg"],"59":["3992f1cdd6fa3002.webp","028f13af54c94ec7.jpg"],"60":["8065efcd471c6770.webp","42d54966e8359e2d.jpg"],"64":["5d701a5184e50ed3.webp","a651fbb90afc7412.jpg"],"67":["fe7f1b01a2dcd583.webp","0a2c4cf4aa5adf28.jpg"],"82":["55decbfe9e6e083c.webp","cab7c878ca556402.jpg"],"85":["64fe060176d18b29.webp","cdc4cb08fe62fe24.jpg"],"88":["4c7dcd781d8050bc.webp","b6ca471d4e1f85de.jpg"],"89":["23da7544e6995af9.webp","11e7424c99ba8ee0.jpg"],"91":["615699c12b8ebe7e.webp","08b9e218b57739be.jpg"],"94":["9bc66e3d8c2396c1.webp","8abe929272e27621.jpg"],"96":["7a227173f20f07bb.webp","00eb778021c32262.jpg"],"97":["183670e3b13d0eb8.webp","c35ae2ee356497fb.jpg"],"104":["e1e3bab2995f2b30.webp","3299c0e8a8543548.jpg"],"105":["944abe31c0bee0d6.webp","4dda185703461065.jpg"],"107":["97ed8b30af358ddc.webp","1d659e6b4b156048.jpg"],"108":["1e437957cac7b616.webp","8f2b51d5cfe0fc1d.jpg"],"111":["b58cbcab4db1b246.webp","ce9badf83e917cc6.jpg"],"112":["68a3cecc0aed2f95.webp","4b693834c965d23f.jpg"],"114":["454041ab09142b5e.webp","562f7f9147ca31f7.jpg"],"115":["3b8c2f8b5b094a05.webp","1363e59e44ad5fc9.jpg"],"116":["f3b36a8fce0fd74b.webp","5befa53cc51f1aac.jpg"],"120":["d4b22e6753cfc0e3.webp","c81e4a77200ad3ff.jpg"],"121":["4aa7a3878119e70f.webp","4a305f67f6880675.jpg"],"123":["439aec3a2cadb79a.webp","aceb75fd1ed5f8d9.jpg"],"127":["00511f551ad401f7.webp","78e111cb23b6e0b8.jpg"],"131":["7890a4f5a4cb1982.webp","4aff4409ac28d229.jpg"],"143":["f64ae5e681e3ff3c.webp","99dacf790da818d2.jpg"],"148":["583450f4593e980c.webp","c9db7f066ab8cf1f.jpg"],"152":["1a21603e1107857e.webp","68bf141e11975770.jpg"],"155":["cd71703cced88bc4.webp","33e2d189e7ccb237.jpg"],"159":["3af7ee28195bb84e.webp","e3cc59c51d25f270.jpg"],"161":["baa8233a2ff2369f.webp","e8092d685e2a32c4.jpg"],"162":["fa078a532a0c8cc6.webp","1c9e3cca89b2db2c.jpg"],"166":["b7de338ab62877af.webp","964f9322aa05055f.jpg"],"175":["ae51d015e5b4fbcb.webp","c44ce0e272813d16.jpg"],"178":["8789dd47019a188b.webp","a94f8ba776ac92aa.jpg"],"182":["831b902bda4ba5c8.webp","9bc703fe62868363.jpg"],"185":["a787cac9341fc4b2.webp","2c5fed107271915e.jpg"],"194":["fcb6ee40cba4a52a.webp","e1788df5780e35c6.jpg"],"195":["dc76affa6d49c337.webp","a999a1eba1fb9a2f.jpg"],"196":["400ad29292d3b703.webp","39b833a079f99ad1.jpg"],"204":["17ab8b2cd08cc4d1.webp","f24a66ce0a7b738f.jpg"],"221":["37705310d75bd876.webp","a8a9e38ddbccae11.jpg"],"231":["930c5cc5bf864286.webp","c5c28813b1915606.jpg"],"244":["703f6158464098bd.webp","0f8d8f5a1f26359a.jpg"]}))if(members[id]){members[id][1]=photo;profiles[id]=profile}
for(const [key,full] of Object.entries({"1":"Abigail Rachel","2":"Adeline Wijaya","6":"Afera Thalia","22":"Angelina Christy","26":"Anindya Ramadhani","28":"Astrella Virgiananda","31":"Aurellia","33":"Aurhel Alana","39":"Bong Aprilli","43":"Carissa Dini","44":"Catherina Vallencia","46":"Celline Thefani","52":"Christabella Bonita","59":"Cornelia Vanisa","60":"Cynthia Yaputera","64":"Dena Natalia","67":"Desy Natalia","82":"Fahira Putri","85":"Fatimah Azzahra","88":"Febriola Sinambela","89":"Feni Fitriyanti","91":"Fiony Alveria","94":"Freya Jayawardana","96":"Fritzy Rosmerian","97":"Gabriela Abigail Mewengkang","104":"Gita Sekar Andarini","105":"Grace Octaviani","107":"Greesella Adhalia","108":"Hagia Sopia","111":"Heidi Suyangga","112":"Helisma Putri","114":"Hillary Abigail","115":"Humaira Ramadhani","116":"Indah Cahya Nabilla","120":"Jacqueline Immanuela","121":"Jazzlyn Trisha","123":"Jemima Evodie","127":"Jessica Chandra","131":"Jesslyn Elly","143":"Kathrina Irene","148":"Lulu Salsabila","152":"Marsha Lenathea","155":"Maxine Faye","159":"Michelle Alexandra","161":"Michelle Levia","162":"Mikaela Kusjanto","166":"Mutiara Azzahra","175":"Nayla Suji Aurelia","178":"Nina Tutachia","182":"Nur Intan","185":"Oline Manuel","194":"Putry Jazyta","195":"Raisha Syifa Wardhana","196":"Ralyne Van Irwan","204":"Ribka Budiman","221":"Shabilqis Naila","231":"Sona Kalyana","244":"Victoria Kimberly","65ce68e91dd7aa2c8c0ca67a":"Allisa Astri","65ce68e51dd7aa2c8c0ca57e":"Alissa Galliamova","34":"Ayana Shahab","38":"Beby Chaesara Anadila","54":"Cindy Gulla","65ce68e81dd7aa2c8c0ca664":"Cleopatra","65ce68e51dd7aa2c8c0ca57c":"Delima Rizky","68":"Devi Kinal Putri","72":"Diasta Priswarini","65ce68e61dd7aa2c8c0ca5d6":"Fahira","95":"Frieska Anastasia Laksani","98":"Gabriela Margareth Warouw","103":"Ghaida Farisya","65ce68e91dd7aa2c8c0ca67c":"Intania Pratama Ilham","128":"Jessica Vania","129":"Jessica Veranda","158":"Melody Nurramdhani Laksani","169":"Nabilah Ratna Ayu Azalia","65ce68e81dd7aa2c8c0ca634":"Neneng Rosediana","200":"Nozawa Rena","203":"Rezky Wiranti Dhike","205":"Rica Leyona","220":"Sendy Ariani","225":"Shania Junianatha","65ce68ea1dd7aa2c8c0ca6b2":"Siti Gayatri","232":"Sonia Natalia","233":"Sonya Pandarmawan","65ce68e51dd7aa2c8c0ca57a":"Stella Cornelia","10":"Takajo Aki","109":"Nakagawa Haruka","12":"Alicia Chanzia","65ce68ea1dd7aa2c8c0ca6d4":"Althea Callista","65ce68e81dd7aa2c8c0ca64a":"Annisa Athia","57":"Cindy Yuvia","62":"Della Delila","63":"Dellia Erdita","65":"Dena Siti Rohyati","73":"Dwi Putri Bonita","83":"Fakhriyani Shafariyanti","65ce68e91dd7aa2c8c0ca686":"Intar Putri Kariina","124":"Jennifer Hanna","125":"Jennifer Rachel Natasya","147":"Lidya Maulida Djuhandar","170":"Nadhifa Karimah","172":"Nadila Cindi Wantari","174":"Natalia","179":"Noella Sisterina","180":"Novinta Dhini","65ce68e81dd7aa2c8c0ca63c":"Nurhalima Oktavianti","184":"Octi Sevpin","65ce68e91dd7aa2c8c0ca68a":"Olivia Robberecht","189":"Priscillia Sari Dewi","197":"Ratu Vienny Fitrilya","210":"Riskha Fairunissa","213":"Rona Anggreani","215":"Saktia Oktapyani","228":"Shinta Naomi","229":"Sinka Juliani","240":"Thalia","241":"Thalia Ivanka Elizabeth","247":"Viviyona Apriani","207":"Chikano Rina","65ce68e51dd7aa2c8c0ca59a":"Alycia Ferryana","15":"Amanda Dwi Arista","21":"Andela Yuwono","23":"Anggie Putri Kurniasari","25":"Aninditha Rahma Cahyadi","35":"Ayu Safira Oktaviani","49":"Chikita Ravenska Mamesah","74":"Elaine Hartanto","84":"Farina Yogi Devani","93":"Fransisca Saraswati Puspa Dewi","117":"Indah Permata Sari","145":"Kezia Putri Andinta","151":"Maria Genoveva Natalia Desy Purnamasari Gunawan","153":"Martha Graciela","160":"Michelle Christo Kusnadi","163":"Milenia Christien Glory Goenawan","171":"Nadhifa Salsabila","176":"Ni Made Ayu Vania Aurellia","177":"Nina Hamidah","65ce68e71dd7aa2c8c0ca624":"Pipit Ananda","193":"Putri Farin Kartika","212":"Rizka Khalila","222":"Shaffa Nabila","226":"Shani Indira Natio","224":"Shania Gracia","230":"Sofia Meifaliani","236":"Stephanie Pricilla Indarto Putri","237":"Syahfira Angela Nurhaliza","242":"Triarona Kusuma","248":"Yansen Indiani","252":"Zebi Magnolia Fawwaz","234":"Sri Lintang","4":"Adriani Elisabeth","53":"Christi","55":"Cindy Hapsari Maharani Pujiantoro Putri","90":"Fidly Immanda Azzahra","65ce68ea1dd7aa2c8c0ca6d8":"Jessica Berliana Ekawardani","133":"Jinan Safa Safira","149":"Made Devi Ranita Ningtara","65ce68eb1dd7aa2c8c0ca6f8":"Mega Suryani","157":"Melati Putri Rahel Sesilia","239":"Tan Zhi Hui Celine","251":"Zahra Yuriva Dermawan","3":"Adhisty Zara","65ce68ea1dd7aa2c8c0ca6dc":"Anggita Destiana Dewi","50":"Chintya Hanindhitakirana Wirawan","58":"Citra Ayu Pranajaya Wibrado","71":"Diani Amalia Ramadhani","75":"Elizabeth Gloria Setiawan","81":"Eve Antoinette Ichwan","101":"Gabryela Marcelina","110":"Hasyakyla Utami Kusumawardhani","65ce68e71dd7aa2c8c0ca626":"Helma Sonya","181":"Nurhayati","190":"Puti Nadhira Azalia","198":"Regina Angelina","65ce68ea1dd7aa2c8c0ca6b8":"Rissanda Putri Tuarissa","214":"Ruth Damayanti Sitanggang","218":"Sania Julia Montolalu","245":"Violeta Burhan","65ce68e81dd7aa2c8c0ca65a":"Amanda Priscella","20":"Anastasya Narwastu Tety Handuran","27":"Ariella Calista Ichwan","65ce68e51dd7aa2c8c0ca58e":"Denise Caroline","78":"Erika Ebisawa Kuswan","65ce68e81dd7aa2c8c0ca66e":"Erika Sintia","106":"Graciella Ruth Wiranto","65ce68ea1dd7aa2c8c0ca6c2":"Jihan Miftahul Jannah","142":"Kandiya Rafa Maulidita","65ce68e91dd7aa2c8c0ca694":"Putri Cahyaning Anggraini","208":"Rinanda Syahputri","209":"Riska Amelia Putri","223":"Shalza Grasita","900000001":"Saya Kawamoto","7":"Aiko Harumi","32":"Aurel Mayori","36":"Azizi Asadel","65ce68e81dd7aa2c8c0ca65c":"Calista Lea","70":"Dhea Angelia","86":"Febi Komaril","87":"Febrina Diponegoro","99":"Gabriel Angelina","130":"Jesslyn Callista","65ce68eb1dd7aa2c8c0ca6fa":"Kanya Caya","167":"Nabila Fitriana","206":"Rifa Fatmasari","246":"Viona Fadrin","249":"Yessica Tamara","18":"Amanina Afiqah","19":"Amirah Fatin","56":"Cindy Nugroho","69":"Devytha Maharani","76":"Eriena Kartika","92":"Flora Shafiq","100":"Gabriella Stevany","144":"Keisya Ramadhani","65ce68eb1dd7aa2c8c0ca6fe":"Nyimas Ratu Rafa","186":"Pamela Krysanthe","201":"Reva Adriana","202":"Reva Fidela","216":"Salma Annisa","243":"Umega Maulana","250":"Zahra Nur","5":"Adzana Shaliha","40":"Caithlyn Gwyneth","47":"Chalista Ellysia","51":"Christabel Jocelyn","65ce68e51dd7aa2c8c0ca5b0":"Iris Vevina Prasetio","168":"Nabila Gusmarlia","65ce68e71dd7aa2c8c0ca5f0":"Olivia Payten","192":"Putri Elzahra","227":"Shinta Devi","65ce68e91dd7aa2c8c0ca6a4":"Tiara Sasi","65ce68e81dd7aa2c8c0ca660":"Abieza Syabira","65ce68ea1dd7aa2c8c0ca6e8":"Danessa Valerie Hertanto","65ce68e71dd7aa2c8c0ca60a":"Naura Safinatunnajah","11":"Alia Giselle Maharani","17":"Amanda Puspita Sukma Mulyadewi","42":"Callista Alifia Wardhana","118":"Indira Putri Seruni","13":"Alya Amanda","65ce68ec1dd7aa2c8c0ca73c":"Aulia Asyira","45":"Cathleen Nixie","48":"Chelsea Davina","102":"Gendis Mayrannisa","122":"Jeane Victoria","9":"Aisa Maharani Napitupulu","146":"Letycia Moreen","199":"Regina Wilian","30":"Aulia Riza","312":"Maegan Jovanka","187":"Pia Meraleo","238":"Tana Nona","6a0a2d3c6627cfdb3dfbdafb":"Kanaia Asa","119":"Isha Kirana","154":"Maura Nilambari","217":"Sami Maono"}))if(members[key])members[key][4]=full
for(const [key,file] of Object.entries({"65ce68e91dd7aa2c8c0ca67a":"0e399a2601d5fada.webp","65ce68e51dd7aa2c8c0ca57e":"6812e550908810c5.webp","34":"abf323e5aeaf55a5.webp","38":"57af2ab02a81ef7b.webp","54":"fe3d1a15c05a359d.webp","65ce68e81dd7aa2c8c0ca664":"11a0491e98e6ea11.webp","65ce68e51dd7aa2c8c0ca57c":"c9ce7d9ba7f7abb4.webp","68":"d25b17bdee52cde7.webp","72":"80102c786aabe79c.webp","65ce68e61dd7aa2c8c0ca5d6":"5111faf42713871e.webp","95":"d2f01a554e5bae1a.webp","98":"3229d2bd1b372326.jpeg","103":"327ea3098a84d1d5.webp","65ce68e91dd7aa2c8c0ca67c":"9228157b3c0e76ba.webp","128":"ebc6ac9ba1962318.webp","129":"368950de2cbe63a6.jpeg","158":"602f328b5d0ffe39.webp","169":"f757858356a05f24.jpeg","65ce68e81dd7aa2c8c0ca634":"16c80a32edadea73.webp","200":"06b16a8d2ef4b234.webp","203":"01b1e169a300f76b.webp","205":"d84028e0cae423e9.webp","220":"84ee39e5cea1d17a.webp","225":"14aab85ab034c44c.webp","65ce68ea1dd7aa2c8c0ca6b2":"c6e371a995709e74.webp","232":"649384cca896cb5f.webp","233":"1c40dbe7892456ba.webp","65ce68e51dd7aa2c8c0ca57a":"47f3907756b46b1c.webp","10":"ab74c4fccdc5050c.jpeg","109":"89ce10973ffa36e1.jpeg","12":"6450d7b8e145ce39.webp","65ce68ea1dd7aa2c8c0ca6d4":"19cc3efc809f522f.webp","65ce68e81dd7aa2c8c0ca64a":"f72a8d8c6303a411.webp","57":"4271c4fb2ad76bb7.webp","62":"1afa1466132e07a4.webp","63":"b97157cfa3ab08dc.webp","65":"210b5fe103a877cb.webp","73":"2ab09e92af6d441a.webp","83":"0703ea506e055e25.webp","65ce68e91dd7aa2c8c0ca686":"2db7ee64bd46881a.webp","124":"7c15b8a27e108f58.webp","125":"90c66c9414ee9ebe.webp","147":"526145607a47da73.webp","170":"b74c9036ff040ccd.webp","172":"83e24587855eca36.webp","174":"21640a8aac7ce21d.webp","179":"8f8f6193e582ad23.webp","180":"6c712576417c130a.webp","65ce68e81dd7aa2c8c0ca63c":"164430a6e97b9e7b.webp","184":"b4d030c716e84631.webp","65ce68e91dd7aa2c8c0ca68a":"26a199e3e36bdeb0.webp","189":"4d018526bf2569fc.webp","197":"ebeeaf723d5c4159.webp","210":"427a912988862ed6.webp","213":"30fbdf7aed64fa1b.webp","215":"b3d8eb4d6346c9eb.webp","228":"6dd83a2b585974d0.webp","229":"93713f38d68fc7bb.webp","240":"6679c1d881091648.webp","241":"6f5818365b6dfdbd.webp","247":"8aea488084e0a095.webp","207":"3e9bc1dd3cb9e509.jpeg","65ce68e51dd7aa2c8c0ca59a":"8526289751849156.webp","15":"91578fea23228d48.webp","21":"af0162ff3923f7c5.webp","23":"75dd67554c8fe595.webp","25":"bcc49d3314bd86d1.webp","35":"2dec4805d7ea1514.webp","49":"cc9824a3654d73da.webp","74":"0ed258c9d79be402.webp","84":"199d80207154aa31.webp","93":"03ee21525c2f8094.webp","117":"3707acf14040966a.webp","145":"9d8368f2210d8bf2.webp","151":"d021ab1c0b4dcea9.webp","153":"6d35bdc43bde8928.webp","160":"e27116233a076a8f.webp","163":"af690e51834537ad.webp","171":"fe5df46edf5ba56c.webp","176":"9c8faf524f742c03.webp","177":"f87c8f4cb730a18f.webp","65ce68e71dd7aa2c8c0ca624":"a6d9625fbf3a6749.webp","193":"8cd5f28842472427.webp","212":"757b6f2ec16d6f9e.webp","222":"9f9260e6b1d935ca.webp","226":"9c5dc6fb95949af4.webp","224":"ac8db94f3713c607.jpeg","230":"95eaaa8629848ef1.webp","236":"48d8e3e5c151b7ab.webp","237":"b082869cd8de8ab0.webp","242":"65a816fe41b685b5.webp","248":"2ffb22247c286eda.webp","252":"077326fbc997d4f7.webp","234":"f82981f9d745621e.webp","4":"71ffd4af7b660494.webp","53":"a75e090fb7aa9e3c.webp","55":"bd8886f5bd179dfd.webp","90":"b927385aaaabc3d9.webp","65ce68ea1dd7aa2c8c0ca6d8":"82c05dc98782a175.webp","133":"3342e7321f50f923.webp","149":"ed7ac83ef46bbedf.webp","65ce68eb1dd7aa2c8c0ca6f8":"0b04c49ea2b51418.webp","157":"23e5262047dac23a.webp","239":"99a78c9bd09ab8ca.jpeg","251":"8734b1c77b74d6c5.webp","3":"a037ff03366a5755.webp","65ce68ea1dd7aa2c8c0ca6dc":"08bd921077afa452.webp","50":"2f1a53558f0f00fd.webp","58":"5135a6a2b8d7229b.webp","71":"a0a8d828c27c67a5.webp","75":"6eeec0baee32b841.webp","81":"0767e932fffdf487.webp","101":"b759b792c1a21104.webp","110":"edac7b3a26d92269.webp","65ce68e71dd7aa2c8c0ca626":"8937d81e035e353c.webp","181":"aa8437d419a19e03.webp","190":"7dde89b23d2b0f60.webp","198":"aca887bd794479b9.webp","65ce68ea1dd7aa2c8c0ca6b8":"b347a8da8be2185f.webp","214":"25ab0243217afd92.webp","218":"d269d9bd8d65ba9a.webp","245":"efe5eecec7a37c42.webp","65ce68e81dd7aa2c8c0ca65a":"3ce1c9ee68b57268.webp","20":"1a84e3311c17b71e.webp","27":"54f631bd8404e914.webp","65ce68e51dd7aa2c8c0ca58e":"1e784b51c717bdf2.webp","78":"1256a9507eb26726.webp","65ce68e81dd7aa2c8c0ca66e":"e990b8629c961cd0.webp","106":"845615664f711ff7.webp","65ce68ea1dd7aa2c8c0ca6c2":"730ade9d72e6e273.webp","142":"047b61051f7687eb.webp","65ce68e91dd7aa2c8c0ca694":"7494dd7626cd9e7d.webp","208":"9dcbd5fa6340cf96.webp","209":"ee6282accdef683a.webp","223":"3a035f08ac0f34ea.webp","900000001":"a695581eb8ad0895.webp","7":"075d8b6c9c2da6ab.webp","32":"66fd019731f3197a.webp","36":"9f9f8b71fa8386c8.webp","65ce68e81dd7aa2c8c0ca65c":"4b103b8739fcf8b7.webp","70":"479a3364850241d4.webp","86":"787466a459da3664.webp","87":"6f3054983cc205da.webp","99":"bbd188d200a6ee27.webp","130":"1022151dc5315096.webp","65ce68eb1dd7aa2c8c0ca6fa":"579e7e3a85c7136e.webp","167":"e324530f4c364934.webp","206":"43a8bf7d83336d65.webp","246":"c67e666bab41d881.webp","249":"fee6d7f8c11e9aec.webp","18":"606714188176a23b.webp","19":"bdd1ebea1635589b.webp","56":"b214ac54674d3415.webp","69":"55326ce222944b72.webp","76":"548cd950a725d9d3.webp","92":"3d9f6cf6a86ae240.webp","100":"f2863e9ef701f047.webp","144":"6c91c7552eb988a9.webp","65ce68eb1dd7aa2c8c0ca6fe":"7a570b7e02f614cc.webp","186":"524408d7ef1808e4.webp","201":"e152bfb8eaf82dfc.webp","202":"902a3e0761a855d3.webp","216":"2d1a6b3e32f1221b.webp","243":"0b92d6c3748c0742.webp","250":"97bad058240e625f.webp","5":"88591cf507755285.webp","40":"e701abb47c4dc974.webp","47":"0951c28bc4866b39.webp","51":"441683a5a67c1ce4.webp","65ce68e51dd7aa2c8c0ca5b0":"ec3e8064f43c639e.webp","168":"3d4bf0991d73ad72.webp","65ce68e71dd7aa2c8c0ca5f0":"8244d7e00a654c5a.webp","192":"e340a84f1f0eec39.webp","227":"956b274449e210f3.webp","65ce68e91dd7aa2c8c0ca6a4":"3ae98c7faf6621f8.webp","65ce68e81dd7aa2c8c0ca660":"d9140c5d64deef6c.webp","65ce68ea1dd7aa2c8c0ca6e8":"4000a91d10bbf04a.webp","65ce68e71dd7aa2c8c0ca60a":"7753398932fa9f5c.webp","11":"b48e624b7c07e8fd.jpeg","17":"18ab556b4fc206bf.jpeg","42":"eddf254d66f0e232.webp","118":"d7beeb36ede9ff6e.jpeg","13":"0d838d1a2ad02a99.jpeg","65ce68ec1dd7aa2c8c0ca73c":"a98a11bef5da6f31.webp","45":"c089ae1205453f20.jpeg","48":"d31c177bc4222695.jpeg","102":"70ee7b8047c98438.jpeg","122":"1b21282f34aa6566.webp","9":"f0494c42c9a57e64.webp","146":"3b381d6cef5e7d0e.webp","199":"932fe38d0f25ca86.jpeg","30":"e720810e7308a7b3.jpeg","312":"12bb81eee536b6d8.webp","187":"82aac13074ff7dea.jpeg","238":"2cc36b259882b069.jpeg","6a0a2d3c6627cfdb3dfbdafb":"78932451a547e1e1.webp","119":"d49c1210025bb304.png","154":"0b721c15ba5684bf.png","217":"0cd45f5cdbcd1e63.png"}))if(members[key])members[key][1]=file
// Static editor markup is included in this integrity-checked script, never read from a draft.
$('credits').insertAdjacentHTML('beforebegin',`
<dialog id=exportBox aria-labelledby=exportTitle>
<div class="line expHead"><h2 id=exportTitle>Ekspor gambar</h2><button type=button class=dialogClose id=expClose aria-label="Tutup ekspor" title="Tutup"><svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
<div id=mediaMode role=group aria-label="Jenis ekspor">
<button id=asImage aria-pressed=true><svg aria-hidden=true viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8" cy="8" r="1.5"/><path d="m3 18 6-6 4 4 3-3 5 5"/></svg>Gambar</button>
<button id=asMovie aria-pressed=false><svg aria-hidden=true viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="5" width="14" height="14" rx="3"/><path d="m16 10 6-4v12l-6-4z"/></svg>Video</button>
</div>
<div id=exportOptions>
<div id=imageFormat role=group aria-label="Ukuran ekspor">
<button data-format="auto" aria-pressed=true>Otomatis<span>Ikuti isi</span></button>
<button data-format="x" aria-pressed=false>X<span>1200 × 1600</span></button>
<button data-format="story" aria-pressed=false>Story IG<span>1080 × 1920</span></button>
</div>
<div class=line id=presets></div>
<label id=countLabel>Jumlah kartu<input id=cardCount type=number min=1 step=1 inputmode=numeric required aria-describedby=rangeHelp></label>
<label id=rangeLabel>Peringkat pilihan<input id=rangeText placeholder="1-5, 8, 11" autocomplete=off></label>
<p id=rangeHelp></p>
<div id=rowChecks></div></div>
<div class="line expHead"><strong id=exportSummary role=status></strong><div class=pngActions><button class=main id=copyImage disabled>Salin gambar</button><button id=confirmPng disabled>Unduh PNG</button></div></div><p id=copyFeedback role=status aria-live=polite></p>
<div id=moviePanel hidden>
<strong id=movieTitle></strong><p id=movieInfo></p>
<fieldset id=musicControls disabled aria-label="Musik video"><label><input type=checkbox id=musicOn checked>Musik latar</label>
<div id=songTools><select aria-label="Pilih musik latar" id=song><option value=Bintang>Bintang · Idol pop</option><option value=Pijar>Pijar · Elektro pop</option><option value=Senja>Senja · Sinematik</option></select><button type=button id=listenSong>Dengar</button></div>
</fieldset><audio id=audition preload=none hidden></audio>
<video id=moviePlayer playsinline preload=auto hidden aria-label="Pratinjau video" aria-describedby=exportList></video>
<div id=previewControls hidden>
<div id=transport><button type=button id=togglePlayback>Putar</button>
<input type=range id=playhead min=0 max=30 step=0.1 value=0 aria-label="Posisi video">
<output id=playTime aria-hidden=true>0:00</output><button type=button id=expandMovie aria-label="Layar penuh">Penuh</button></div>
<label class=nativeChoice><input type=checkbox id=nativeControls>Kontrol bawaan browser (volume, kecepatan)</label>
</div>
<p id=movieStatus role=status></p><progress id=movieBar max=100 value=0 hidden aria-label="Proses pembuatan video"></progress>
<div class=line><button class=main id=makeMovie disabled>Buat pratinjau video</button><button id=stopMovie hidden>Batal</button><button class=main id=downloadMovie hidden>Unduh video</button></div>
</div>
<details id=exportNames hidden><summary id=exportNamesTitle>Daftar member dalam gambar</summary><ul id=exportList tabindex=0 aria-labelledby=exportNamesTitle></ul></details>
<div id=previewFrame>
<div id=proof role=region aria-label="Pratinjau gambar"></div>
<div id=photoState hidden><p role=status id=photoMessage></p><button type=button id=retryPhotos hidden>Coba lagi</button></div>
</div></dialog>
<main id=result hidden><header><div><small>JKT48 / OSHI SORTER</small><h1 id=resultTitle></h1></div><div class="themeTools"><button id=createOwn>Susun sendiri</button><button type=button class=themeToggle aria-label="Mode gelap" aria-pressed=false><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path class=moon d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10Z"/><g class=sun><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></g></svg></button></div></header>
<p id=resultInfo></p><div class=photoBar><label>Tema foto<select class=photoChoice><option value=kabesha>Kabesha</option><option value=carnival>Smile Carnival</option></select></label></div><section id=resultGrid style="margin-top:18px"></section>
<label id=extraRoster hidden><input type=checkbox id=includeActive><span id=extraText></span></label>
<footer><button class=main id=saveImage>Gambar / video</button><button id=useResult>Gunakan sebagai acuan</button></footer></main>
<dialog id=moveBox aria-labelledby=moveWho><div class=dialogHead><h2 id=moveWho></h2><button type=button class=dialogClose id=stay aria-label="Tutup pilihan tier" title="Tutup"><svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div><p>Pilih tier tujuan</p><select autofocus id=moveDest aria-label="Pilih tier"></select><div class=line style="margin-top:12px"><button class=main id=moveTo>Pindahkan</button><button id=unplace>Keluarkan</button></div></dialog><dialog id=tierEdit aria-labelledby=tierTitle><div class=dialogHead><h2 id=tierTitle>Atur tier</h2><button type=button class=dialogClose id=cancelTier aria-label="Tutup pengaturan tier" title="Tutup"><svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div><label>Nama tier<input autofocus id=tierName maxlength=24></label><div class=tierColorTitle><span id=paletteTitle>Warna tier</span><span id=colorName role=status></span></div>
<div id=tierPalette role=group aria-labelledby=paletteTitle></div>
<label id=customTierColor><span id=colorSample aria-hidden=true></span>Warna kustom<input id=tierColor type=color></label><div class=line><button id=up>Naik</button><button id=down>Turun</button><button id=deleteTier>Hapus tier</button></div><div class=line><button id=saveTier class=main>Simpan</button></div></dialog><main id=edit hidden><header><div><small id=editorMode></small><div class=titleRow><h1 id=heading dir=auto>Oshi Sorter</h1><button id=rename aria-label="Ubah judul" title="Ubah judul"><svg width="18" height="18" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 16 16 4a2.83 2.83 0 0 1 4 4L8 20l-5 1zM14 6l4 4"/></svg></button></div></div><button type=button class=themeToggle aria-label="Mode gelap" aria-pressed=false><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path class=moon d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10Z"/><g class=sun><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></g></svg></button><div class=line><button id=setup><svg class="uiIcon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12H4m7-7-7 7 7 7"/></svg> Beranda</button><button id=keep>Arsipkan</button><button id=next>Buat salinan <svg class="uiIcon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16m-7-7 7 7-7 7"/></svg></button></div></header>
<div class=photoBar><label>Tema foto<select class=photoChoice><option value=kabesha>Kabesha</option><option value=carnival>Smile Carnival</option></select></label><button type=button id=openOlder>Buka link, file, atau arsip</button></div>
<p id=message role=status></p><nav><input type=search id=find placeholder="Cari" aria-label="Cari member"><button id=jump aria-label="Ke daftar member">Member</button><button id=undo aria-label="Urungkan perubahan terakhir" title="Urungkan"><svg class="uiIcon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5 3 11l6 6M3 11h12a6 6 0 0 1 6 6v2"/></svg><span>Urungkan</span></button><span id=status></span><button class=main id=openShare>Bagikan <svg class="uiIcon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3m-5 5 5-5 5 5M4 13v6a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6"/></svg></button><p id=noMatch role=status aria-atomic=true></p></nav>
<div id=board>
<aside id=bank>
<div class="line rowTitle"><h2>Belum masuk</h2><span id=remaining></span></div>
<label id=insertLine class="line insert">Nomor tujuan <input id=slot type=number min=1 inputmode=numeric aria-describedby=placeNote placeholder="Terakhir"></label>
<label id=tierChoice hidden>Masukkan ke tier<select id=dest></select></label><p id=placeNote></p>
<section id=pool aria-label="Member yang belum masuk ranking"></section>

</aside>
<div id=ranking>
<div class="line rowTitle"><h2 id=boardTitle>Ranking kamu</h2><strong id=progress aria-live=polite></strong></div>
<p class=help id=instructions>Tarik ⠿ untuk menggeser. Pilih foto untuk memindahkan member atau membuat peringkat bersama.<span id=relative> Panah dibandingkan dengan <strong id=source></strong>.</span></p>
<p id=tierHelp>Seret foto ke baris, atau pilih tier lalu ketuk foto. Ketuk label tier untuk mengganti nama, warna, dan urutan.</p><div class=line id=tierTools><button id=addTier><svg class="uiIcon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg> Tambah tier</button></div><div id=empty><div class=sample>#1</div><h3>Ranking masih kosong</h3><p>Ketuk foto di daftar member untuk menambahkannya. Nomor bisa diubah kapan saja.</p></div>
<section id=grid></section></div></div><footer><button id=reset>Reset urutan</button><span id=save></span></footer>
<dialog id=titleBox aria-labelledby=titleAction><div class=dialogHead><h2 id=titleAction>Ubah judul</h2><button type=button class=dialogClose id=closeTitle aria-label="Tutup pengaturan judul" title="Tutup"><svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
<form id=titleForm><label>Judul<input id=newTitle dir=auto maxlength=100 required autofocus></label>
<p id=copyNote hidden>Susunan asli akan diarsipkan. Salinan menjadi draf aktif dengan urutan yang sama.</p>
<p id=titleError role=alert></p><button class=main id=applyTitle>Simpan</button></form></dialog>
<dialog id=shareBox aria-labelledby=shareTitle><div class=line><h2 id=shareTitle>Bagikan ranking</h2><button type=button class=dialogClose id=closeShare aria-label="Tutup menu bagikan" title="Tutup"><svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
<div class=fields><label>Judul<input id=label maxlength=100 dir=auto placeholder="Misalnya, Favorit di panggung"></label></div>
<p id=partial></p>
<hr><div class=line><button class=main id=exportPic>Gambar / video</button><button id=download>Simpan draf JSON</button></div></dialog>
<dialog id=box aria-labelledby=who><div class=dialogHead><img alt="" id=rankFace><div id=rankIdentity><h2 id=who></h2><p id=info></p></div><button type=button class=dialogClose id=cancel aria-label="Tutup pengaturan ranking" title="Tutup"><svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div><div id=rankActions>
<button type=button id=tie aria-controls=tiePanel>
<svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2 20v-1a7 6 0 0 1 14 0v1M16 5a3.5 3.5 0 0 1 0 6.5M18 14q4 1 4 6"/></svg>
<span><b>Peringkat bersama</b><span class=tieNote id=tieNote></span></span>
<svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m7 4 6 6-6 6"/></svg>
</button>
<button type=button id=splitRank>Pisahkan ke peringkat berikutnya</button>
<form><label for=pos>Pindah ke peringkat</label><input type=number inputmode=numeric required min=1 step=1 id=pos><button class=main>Pindahkan</button></form>
<div id=rankExtras><button id=insertHere>Sisipkan member sebelum ini</button><button id=remove>Keluarkan dari ranking</button></div>
</div>
<div id=tiePanel hidden>
<button type=button id=tieBack>← Kembali</button>
<h3>Peringkat bersama</h3>
<p id=tieHelp></p>
<input type=search id=tieSearch placeholder="Cari nama atau nomor" aria-label="Cari nama atau nomor peringkat" autocomplete=off>
<div id=tieList></div><p id=tieEmpty role=status hidden>Member tidak ditemukan.</p>
</div></dialog>
</main>
`)
const grid=$('grid'),titleInput=$('label')
for(const btn of document.querySelectorAll('main .themeToggle'))btn.onclick=toggleTheme
applyTheme()
setPhotoStyle(photoStyle)
function headingText(){
 $('heading').textContent=resultName()
}
function loadRank(r,v){
 let {d,g}=parse(r)
 const original=available(d,g),nextLabels=v?.labels??d[5]?.tiers??null
 if(nextLabels!==null&&!validLabels(nextLabels))throw Error()
 if(!original.some(onRoster))throw Error('inactive')
 roster=original.filter(onRoster)
 labels=nextLabels;active=0
 baseline=d[3]!=='local'&&!labels
 raw=r;data=d;start=labels?(validGroups(d[5]?.previous,original,labels)?onlyActive(d[5].previous,labels):labels.map(()=>[])):baseline?onlyActive(g,null):[];groups=start
 setTitle(d[2].slice(0,100))
 if(v&&validGroups(v.groups,original,labels)){groups=onlyActive(v.groups,labels);setTitle(v.name)}
 $('slot').value='';$('pool').scrollTop=0
 $('source').textContent=d[2]||'hasil awal'

 $('find').value='';historyList.length=0
 let unknown=original.length-roster.length
 $('message').textContent=unknown?unknown+' ID tidak dikenali atau ambigu dan tidak ditampilkan.':''
}
function useLink(link){
 try{
 let value=link.trim()
 if(value.includes('#oshi='))value=value.split('#oshi=')[1]
 if(value.startsWith('OS1.'))return preview(unpack(value),value)
 let r=new URL(value).searchParams.get('r').replaceAll(' ','+')
 const {d}=parse(r)
 if(proceed(!!d[5]?.tiers)){loadRank(r);openEditor()}
 }catch(e){$('notice').textContent=e.message==='inactive'?'Hasil ini tidak memuat peserta yang dikenali.':'Link atau kode hasil tidak terbaca. Salin ulang seluruh teks.'}
}
$('openShare').onclick=()=>{sync();showPanel('shareBox')}
function keep(){
 const a=archived(),name=resultName()
 const mode=modeName(labels),scoped=JSON.stringify([mode,name])
 const slot=a&&Object.hasOwn(a,name)&&readable(a[name])&&!!a[name].labels===!!labels?name:scoped
 if(!a||(Object.hasOwn(a,slot)&&!readable(a[slot]))){
  $('message').textContent='Arsip tidak bisa dibaca. Simpan draf lewat Bagikan → Simpan draf JSON.';return false
 }
 if(a[slot]&&(a[slot].raw!==raw||JSON.stringify(a[slot].groups)!==JSON.stringify(groups)||JSON.stringify(a[slot].labels)!==JSON.stringify(labels))&&!confirm('Perbarui arsip '+mode+' '+name+' dengan urutan sekarang?'))return false
 a[slot]={name,groups,labels,raw,time:Date.now()}
 try{localStorage.setItem(archiveKey,JSON.stringify(a));$('message').textContent=name+' sudah tersimpan. Buka lewat Beranda → Buka dari link, file, atau arsip.';return true}
 catch{$('message').textContent='Arsip tidak dapat disimpan. Gunakan Simpan draf JSON untuk mencadangkan ranking.';return false}
}
$('keep').onclick=keep
let copying=false
function editTitle(copy){
 copying=copy
 const input=$('newTitle')
 $('titleAction').textContent=copy?'Buat salinan':'Ubah judul'
 $('applyTitle').textContent=copy?'Buat salinan':'Simpan'
 $('copyNote').hidden=!copy
 $('titleError').textContent=''
 input.value=copy?('Salinan '+resultName()).slice(0,100):resultName()
 showPanel('titleBox',copy)
 input.select()
}
$('next').onclick=()=>editTitle(true)
$('rename').onclick=()=>editTitle(false)
$('titleForm').onsubmit=e=>{
 e.preventDefault()
 const name=$('newTitle').value.trim()
 if(!name||copying&&name===resultName()){
  $('titleError').textContent=name?'Gunakan judul lain untuk salinan.':'Masukkan judul.'
  $('newTitle').focus();return
 }
 if(copying&&!keep()){$('titleError').textContent='Salinan belum dibuat karena susunan asli belum diarsipkan.';return}
 $('titleBox').close()
 if(copying)nextFrom(snapshot(),name)
 else{setTitle(name);sync()}
}
function nextFrom(v,name=v.name){
 const d=v.labels?[3,v.roster,v.name,'local','',{tiers:v.labels,previous:v.groups}]:[3,v.groups,v.name,'previous','',{waiting:v.roster.filter(id=>!v.groups.flat().includes(id))}]
 loadRank(encode(d));setTitle(name);openEditor()
}
function sync(){
headingText()

let name=resultName()
$('shareTitle').textContent=labels?'Bagikan tier list':'Bagikan ranking'
let count=groups.flat().length
$('next').disabled=$('keep').disabled=!count
$('partial').textContent=count===0?'Tambahkan member untuk membagikan hasil.':count<roster.length?'Hanya '+count+' member yang sudah disusun akan dibagikan. Draf JSON menyimpan semua peserta.':''
$('exportPic').disabled=!count
const type=draftType(labels)
currentDraft={groups,name,labels,raw}
drafts.set(type,currentDraft)
try{
 localStorage.setItem(draftKeys[type],JSON.stringify(currentDraft))
 $('save').textContent='Draf '+modeName(labels)+' tersimpan otomatis di browser ini.'
}catch{$('save').textContent='Draf hanya tersimpan sementara. Pilih Bagikan → Simpan draf JSON sebelum menutup halaman.'}

}
function resultName(){return titleInput.value.trim()||modeName(labels)+' saya'}
function setTitle(name){titleInput.value=name.trim()}
function fileTitle(name){
 const safe=name.replace(/[<>:"/\\|?*\x00-\x1f]/g,'_').replace(/[. ]+$/,'')
 let result='',bytes=0
 const encoder=new TextEncoder()
 for(const ch of safe){
  bytes+=encoder.encode(ch).length
  if(bytes>120)break
  result+=ch
 }
 return result||'Oshi Sorter'
}
let restoring=false
function screen(id,state=null){
 const people=id==='edit'?roster:id==='result'?shared?.roster:null
 if(people){
  const panel=$(id).querySelector('.photoBar')
  panel.querySelector('label').hidden=people.every(isAlum)
  let note=panel.querySelector('.alumniNote')
  if(!note){
   note=document.createElement('span');note.className='alumniNote'
   note.textContent='Alumni memakai foto profil.'
   panel.append(note)
  }
  note.hidden=!people.some(isAlum)
 }
 const section=id==='edit'?modeName(labels):id==='result'?'Hasil':'Beranda'
 const hash=id==='edit'?(labels?'#tierlist':'#ranking'):id==='result'?(location.hash.startsWith('#oshi=')?location.hash:'#hasil'):''
 if(!restoring&&hash!==location.hash){
  try{history.pushState(state,'',hash||location.href.split('#')[0])}catch{}
 }
 document.title=section+' · Oshi Sorter'
 if(id==='edit')$('editorMode').textContent='OSHI SORTER　/　'+section.toUpperCase()
 for(let k of ['home','edit','result'])$(k).hidden=id!==k
 const heading=$(id).querySelector('h1')
 heading.tabIndex=-1;heading.focus({preventScroll:true})
 window.scrollTo(0,0)
}
function resumeDraft(type){
 const v=drafts.get(type)
 if(!v)return
 try{
  if(v!==currentDraft)loadRank(v.raw,v)
  openEditor()
 }catch{
  $('imports').open=true
  $('notice').textContent='Draf ini tidak dapat dibuka. Periksa daftar peserta atau buka cadangan JSON.'
 }
}
function proceed(tier){
 const v=drafts.get(draftType(tier))
 return !v||confirm('Ganti draf '+modeName(tier)+' “'+v.name+'”? Draf '+modeName(!tier)+' tetap tersimpan. Untuk mencadangkan draf ini, pilih Batal lalu buka draf dan pilih Bagikan → Simpan draf JSON.')
}
function openEditor(){
 tierMode=!!labels
 $('tiers').setAttribute('aria-pressed',tierMode)
 $('numbers').setAttribute('aria-pressed',!tierMode)
 render();screen('edit')
}
function fresh(order){
 if(!proceed(tierMode))return
 let name=$('name').value.trim()
 loadRank(encode([3,order,'urutan awal','local','',tierMode?{tiers:defaults}:{}]))
 setTitle(name);openEditor()
}
$('openOlder').onclick=()=>{
 update();screen('home')
 $('imports').open=true
 $('imports').querySelector('summary').focus({preventScroll:true})
 $('imports').scrollIntoView({block:'center'})
}
$('download').onclick=()=>{
 const name=resultName()
 const a=document.createElement('a')
 a.download=fileTitle(name)+(labels?'-tier-list':'-ranking')+'.json'
 a.href=URL.createObjectURL(new Blob([JSON.stringify({name,groups,labels,raw})],{type:'application/json'}))
 a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
const defaults=[['S','#ff8999'],['A','#ffb482'],['B','#ffda7e'],['C','#91dfbf'],['D','#9abef9']]
function showPanel(id,target=null){
 if(!restoring){
  try{history.pushState({...history.state,panel:id,target},'')}catch{}
 }
 $(id).showModal()
}
for(const dialog of document.querySelectorAll('dialog')){
 // Let navigation dismiss the dialog, so a second action cannot race a pending Back.
 function dismiss(event){
  event.preventDefault()
  if(history.state?.panel!==dialog.id){dialog.close();return}
  if(dialog.dataset.leaving)return
  dialog.dataset.leaving='true'
  history.back()
 }
 dialog.querySelector('.dialogClose').onclick=dismiss
 dialog.addEventListener('cancel',dismiss)
 dialog.addEventListener('close',()=>{
  delete dialog.dataset.leaving
  if(!dialog.open&&history.state?.panel===dialog.id)history.back()
 })
}
function restoreEditorPanel(panel,target){
 if(panel==='titleBox')return editTitle(target===true)
 if(panel==='shareBox'||panel==='exportBox'){
  if(!$('shareBox').open)$('shareBox').showModal()
  if(panel==='exportBox'&&groups.flat().length)openExport(snapshot())
  else $('exportPic').focus({preventScroll:true})
  return
 }
 if(panel==='tierEdit'&&labels&&Number.isInteger(target)&&labels[target]){
  choose(target);openTierSettings(target);return
 }
 const row=groups.findIndex(g=>g.includes(target))
 if(row>=0){
  if(panel==='box'&&!labels){openRankCard(target);return}
  if(panel==='moveBox'&&labels){openTierMember(target,row);return}
 }
 // A member or tier may have been removed since this history entry was created.
 if(panel)history.replaceState(null,'')
}
function restorePage(){
 const hash=location.hash,{panel,target,resultCode}=history.state||{}
 const type=hash==='#ranking'?'ranking':hash==='#tierlist'?'tier':null
 const editingHere=type&&!$('edit').hidden&&draftType(labels)===type
 const code=hash==='#hasil'?resultCode:null
 const resultHere=!$('result').hidden&&(code||hash)===lastResultKey
 const sharing=$('shareBox').open
 restoring=true
 try{
  for(const el of document.querySelectorAll('dialog[open]')){
   if(el.id==='shareBox'&&editingHere&&(panel==='shareBox'||panel==='exportBox'))continue
   el.close()
  }
  if(type&&drafts.has(type)){
   if(!editingHere)resumeDraft(type)
   if($('edit').hidden||draftType(labels)!==type)return toHome()
   if(panel)restoreEditorPanel(panel,target)
   else if(editingHere&&sharing)$('openShare').focus({preventScroll:true})
  }else if(hash.startsWith('#oshi=')||hash==='#hasil'){
   try{
    if(!resultHere)preview(unpack(code||hash.slice(6)),code)
    if(panel==='exportBox'&&shared.groups.flat().length)openExport(shared)
    else if(resultHere)$('saveImage').focus({preventScroll:true})
   }catch{
    toHome();$('imports').open=true
    $('notice').textContent=hash==='#hasil'?'Hasil tidak tersedia di tab ini. Buka kembali kode atau file aslinya.':'Link rusak atau versinya tidak didukung.'
   }
  }else toHome()
 }finally{restoring=false}
}
function toHome(){
 if(location.hash)try{history.replaceState(null,'',location.href.split('#')[0])}catch{}
 update();screen('home')
}
let lastResultKey=''
for(const select of document.querySelectorAll('.photoChoice'))select.onchange=()=>choosePhotoStyle(select.value)
function rank(id,g=groups){return g.findIndex(a=>a.includes(id))+1}
// Keep existing portrait nodes attached when only their position changes.
function arrange(parent,nodes){
 const wanted=new Set(nodes)
 for(const el of [...parent.children])if(!wanted.has(el))el.remove()
 nodes.forEach((el,i)=>{
  const here=parent.children[i]
  if(here!==el)parent.insertBefore(el,here||null)
 })
}
const medals=['#ffda65','#d7e0ec','#e79c65'],medalInk='#281d24'
function setRankBadge(badge,i,tied){
 const text='#'+(i+1)
 if(badge.textContent!==text){
  badge.textContent=text
  badge.style.backgroundColor=medals[i]||''
  badge.style.color=medals[i]?medalInk:''
 }
 if(tied)badge.setAttribute('aria-label','Peringkat '+(i+1)+' seri')
 else badge.removeAttribute('aria-label')
}
function renderRanks(){
 const cards=new Map([...grid.querySelectorAll('.card')].map(el=>[el.dataset.id,el]))
 const previous=new Map()
 if(baseline)start.forEach((a,i)=>a.forEach(id=>previous.set(id,i+1)))
 const ordered=[]
 groups.forEach((a,i)=>a.forEach(id=>{
  let card=cards.get(id)
  if(!card){
   const [name,,gen,status]=members[id]
   card=document.createElement('button')
   card.className='card';card.dataset.id=id;card.title=name+' · '+status
   card.innerHTML='<span class=pic><img alt="" draggable=false></span><span class=rank></span><b></b><span class=sub></span><span class=grip aria-hidden=true>⠿</span>'
   attachPhoto(card.querySelector('img'),id)
   card.querySelector('.pic').prepend(name[0])
   card.querySelector('b').textContent=name
   card.querySelector('.sub').textContent=labelGen(gen)
  }
  setRankBadge(card.querySelector('.rank'),i,a.length>1)
  const delta=(previous.get(id)??(i+1))-i-1
  let diff=card.querySelector('.diff')
  if(!delta)diff?.remove()
  else{
   if(!diff){diff=document.createElement('span');badge.after(diff)}
   const value=(delta>0?'↑':'↓')+Math.abs(delta)
   if(diff.textContent!==value){
    diff.className=delta<0?'diff down':'diff'
    diff.textContent=value
   }
  }
  ordered.push(card)
 }))
 arrange(grid,ordered)
}
function render(){
for(const hit of grid.querySelectorAll('.hit'))hit.classList.remove('hit')
grid.classList.toggle('tiers',!!labels)
$('boardTitle').textContent=labels?'Tier list kamu':'Ranking kamu'
$('insertLine').hidden=$('placeNote').hidden=!!labels
$('tierChoice').hidden=$('tierHelp').hidden=$('tierTools').hidden=!labels
$('addTier').disabled=labels?.length>=16
$('dest').replaceChildren(...(labels||[]).map(([n],i)=>new Option(n,i)))
$('dest').value=active
if(labels)paint(grid,{labels,groups},true)
else renderRanks()
$('status').textContent=groups.flat().length+' member · '+groups.length+(labels?' tier':' peringkat')
$('undo').disabled=!historyList.length
$('relative').hidden=!baseline
$('reset').textContent=baseline?'Reset urutan':labels?'Kosongkan tier list':'Kosongkan ranking'
$('reset').disabled=!baseline&&!groups.flat().length
$('progress').textContent=groups.flat().length+' dari '+roster.length+' member'
$('empty').hidden=!!labels||!!groups.length
$('instructions').hidden=!!labels||!groups.length
$('slot').value=''
$('find').value=''
showPool();sync()
}
function commit(g,id){
if(JSON.stringify(g)==JSON.stringify(groups))return
historyList.push({groups,labels});groups=g;render();$('find').value=''
if(id){let el=grid.querySelector('[data-id="'+id+'"]');el.scrollIntoView({block:'nearest'});el.focus({preventScroll:true})}
}
$('undo').onclick=()=>{({groups,labels}=historyList.pop());active=0;render()}
$('reset').onclick=()=>{if(confirm(baseline?'Kembalikan urutan ke '+$('source').textContent+'?':'Kembalikan semua member ke daftar yang belum masuk?'))commit(labels?labels.map(()=>[]):start)}
titleInput.oninput=sync
$('find').oninput=()=>{
 let q=$('find').value.trim().toLowerCase()
 for(let c of grid.querySelectorAll('[data-id]'))c.classList.toggle('hit',!!q&&matches(c.dataset.id,q))
 const found=filterPool(q)
 if(q&&innerHeight>480){if(found)$('bank').scrollIntoView({block:'nearest'});else grid.querySelector('.hit')?.scrollIntoView({block:'center'})}
}
function without(id){return groups.map(a=>a.filter(x=>x!=id)).filter(a=>a.length)}
let box=$('box'),pos=$('pos'),skip=false
grid.onclick=e=>{
if(labels)return tierTap(e)
if(skip&&e.detail)return
let c=e.target.closest('.card');if(!c)return
openRankCard(c.dataset.id)
}
function openRankCard(id){
selected=id;$('who').textContent=members[selected]?.[4]||nickname(selected)
$('info').textContent=(members[selected]?.[3]||'')+(baseline&&rank(selected,start)?' · '+$('source').textContent+' #'+rank(selected,start):'')+' · Sekarang #'+rank(selected)
$('insertHere').hidden=groups.flat().length===roster.length
const here=rank(id),peers=groups[here-1].filter(x=>x!==id)
attachPhoto($('rankFace'),id)
$('rankActions').hidden=false
$('tiePanel').hidden=true
$('tieList').replaceChildren()
$('tie').disabled=groups.length<2
$('tieNote').textContent=groups.length>1?'Pilih member untuk berbagi peringkat.':peers.length?'Semua member sudah satu peringkat.':'Tambahkan satu member lagi ke ranking.'
$('splitRank').hidden=!peers.length
if(peers.length)$('info').textContent+=' bersama '+peers.slice(0,2).map(nickname).join(', ')+(peers.length>2?' dan '+(peers.length-2)+' lainnya':'')
pos.max=without(id).length+1
pos.value=here
showPanel('box',id)
box.scrollTop=0
}
function moveRank(number){
 const g=without(selected)
 g.splice(number-1,0,[selected])
 box.close();commit(g,selected)
}
box.querySelector('form').onsubmit=e=>{e.preventDefault();moveRank(pos.valueAsNumber)}
$('splitRank').onclick=()=>moveRank(rank(selected)+1)
$('tie').onclick=()=>{
 $('rankActions').hidden=true
 $('tiePanel').hidden=false
 $('tieSearch').value=''
 $('tieHelp').textContent='Pilih teman satu peringkat untuk '+nickname(selected)+'.'
 showTieOptions()
 box.scrollTop=0
 $('tieBack').focus({preventScroll:true})
}
$('tieBack').onclick=()=>{
 $('tiePanel').hidden=true
 $('rankActions').hidden=false
 $('tie').focus()
}
$('tieSearch').oninput=showTieOptions
function showTieOptions(){
 const list=$('tieList'),q=$('tieSearch').value.trim().toLowerCase()
 const here=rank(selected),alone=groups[here-1].length===1
 const fragment=document.createDocumentFragment()
 groups.forEach((row,i)=>{
  if(i+1===here)return
  const number=i+1-(alone&&i+1>here?1:0)
  for(const id of row){
   if(q&&q!==String(i+1)&&q!=='#'+(i+1)&&!matches(id,q))continue
   const button=document.createElement('button'),img=new Image()
   button.className='tieRow';button.type='button';button.dataset.partner=id
   img.alt='';attachPhoto(img,id)
   const name=document.createElement('span'),title=document.createElement('strong'),desc=document.createElement('small'),badge=document.createElement('b')
   title.textContent=nickname(id)
   desc.textContent=number===i+1?(members[id]?.[4]||members[id]?.[3]||''):'Setelah digabung jadi #'+number
   badge.textContent='#'+(i+1)
   name.append(title,desc);button.append(img,name,badge);fragment.append(button)
  }
 })
 list.replaceChildren(fragment);list.scrollTop=0
 $('tieEmpty').hidden=!!list.childElementCount
}
$('tieList').onclick=e=>{
 const target=e.target.closest('[data-partner]')?.dataset.partner
 if(!target)return
 const g=without(selected),row=g[rank(target,g)-1]
 if(!row)return
 row.push(selected);box.close();commit(g,selected)
}
grid.onpointerdown=e=>{
if(labels||drag||!e.isPrimary)return
skip=false;let c=e.target.closest('.card')
if(!c||e.button||!e.isPrimary||e.pointerType!='mouse'&&!e.target.closest('.grip'))return
drag={c,id:c.dataset.id,x:e.clientX,y:e.clientY,p:e.pointerId};c.setPointerCapture(e.pointerId)
}
function aim(x,y){
let d=drag;d.to?.classList.remove('target');d.to=document.elementFromPoint(x,y)?.closest('.card')
if(!d.to||d.to===d.c)return
let t=d.to.dataset.id,r=rank(t),src=rank(d.id)
d.after=r>src||r===src&&x>d.to.getBoundingClientRect().left+d.to.offsetWidth/2
d.to.dataset.tip=(d.after?'Sesudah #':'Sebelum #')+r;d.to.classList.add('target')
}
function scrollDrag(){
if(!drag?.ghost)return
let {x,y}=drag
if(y<105||y>innerHeight-56){scrollBy(0,y<105?-12:12);aim(x,y)}
requestAnimationFrame(scrollDrag)
}
grid.onpointermove=e=>{
let d=drag;if(!d||e.pointerId!=d.p)return
let x=e.clientX,y=e.clientY
if(!d.ghost){
if(Math.hypot(x-d.x,y-d.y)<6)return
skip=true;d.ghost=document.createElement('div');d.ghost.className='ghost';d.ghost.textContent=nickname(d.id);document.body.append(d.ghost);d.c.classList.add('drag');requestAnimationFrame(scrollDrag)
}
d.x=x;d.y=y;d.ghost.style.left=x+'px';d.ghost.style.top=y+'px';aim(x,y)
}
function cancelDrag(){
 const d=drag
 if(!d)return
 drag=null;skip=false
 d.ghost?.remove();d.c.classList.remove('drag');d.to?.classList.remove('target')
 if(d.c.hasPointerCapture(d.p))d.c.releasePointerCapture(d.p)
}
window.addEventListener('blur',()=>{cancelDrag();clearDrop();draggingId=null})
grid.onlostpointercapture=grid.onpointercancel=e=>{if(drag?.p===e.pointerId)cancelDrag()}
grid.onpointerup=e=>{
let d=drag;if(!d||d.p!==e.pointerId)return
drag=null;if(!d.ghost)return
d.ghost.remove();d.c.classList.remove('drag');d.to?.classList.remove('target')
if(!d.to||d.to===d.c)return
let g=without(d.id);g.splice(rank(d.to.dataset.id,g)-1+Number(d.after),0,[d.id]);commit(g,d.id)
}

function matches(id,q){return (nickname(id)+' '+(members[id]?.[4]||'')).toLowerCase().includes(q)}
function placeNote(){
 let n=Number($('slot').value),a=groups[n-1]
 $('placeNote').textContent=!$('slot').validity.valid?'Pilih nomor 1 sampai '+(groups.length+1)+'.':a?'Sebelum '+a.map(nickname).join(', ')+'. Ketuk foto untuk menyisipkan.':'Ketuk foto untuk mengisi posisi #'+(groups.length+1)+'.'
}
$('slot').oninput=placeNote
// Keep off-screen choices out of the initial mobile download.
const poolPhotos=window.IntersectionObserver?new IntersectionObserver(entries=>{
 for(const {target,isIntersecting} of entries){
  if(!isIntersecting||!target.isConnected)continue
  poolPhotos.unobserve(target)
  attachPhoto(target,target.parentElement.dataset.id)
 }
},{root:$('pool'),rootMargin:'120px 0px'}):null
function showPool(){
 const taken=new Set(groups.flat()),rest=roster.filter(id=>!taken.has(id)).sort((a,b)=>nickname(a).localeCompare(nickname(b),'id'))
 $('remaining').textContent=rest.length+' member'
 $('slot').max=groups.length+1
 $('slot').placeholder='Terakhir'
 $('bank').hidden=$('jump').hidden=!rest.length
 $('board').classList.toggle('solo',!rest.length)
 const pool=$('pool'),needed=new Set(rest)
 for(const el of [...pool.children])if(!needed.has(el.dataset.id)){
  poolPhotos?.unobserve(el.querySelector('img'))
  el.remove()
 }
 rest.forEach((id,i)=>{
  if(pool.children[i]?.dataset.id===id)return
  const [n,,g]=members[id],button=document.createElement('button')
  button.dataset.id=id
  button.setAttribute('aria-label','Tambahkan '+n+' '+labelGen(g))
  const image=new Image(),name=document.createElement('b'),gen=document.createElement('small')
  image.alt='';image.draggable=false
  name.textContent=n;gen.textContent=labelGen(g)
  button.append(image,name,gen)
  pool.insertBefore(button,pool.children[i]||null)
  if(poolPhotos)poolPhotos.observe(image)
  else attachPhoto(image,id)
 })
 filterPool($('find').value.trim().toLowerCase(),false)
 enableDrag()
 placeNote()
}
function filterPool(q,reset=true){
 let found=0
 for(const button of $('pool').children){
  button.hidden=!!q&&!matches(button.dataset.id,q)
  if(!button.hidden)found++
 }
 const placed=grid.querySelectorAll('.hit').length
 $('noMatch').textContent=!q?'':found+placed===0?'Nama tidak ditemukan. Coba kata lain.':placed+' di papan · '+found+' belum masuk'
 if(reset)$('pool').scrollTop=0
 return found
}
$('pool').onclick=e=>{
 let id=e.target.closest('button')?.dataset.id
 if(!id||rank(id))return
 if(labels)return put(id,active)
 if(!$('slot').reportValidity())return
 let n=Number($('slot').value)||groups.length+1,g=groups.slice()
 g.splice(n-1,0,[id])
 commit(g,id)
}
function jumpPool(){
 $('bank').scrollIntoView({block:'start'})
}
$('jump').onclick=jumpPool
$('insertHere').onclick=()=>{
 box.close();$('slot').value=rank(selected);$('find').value='';showPool();jumpPool()
}
$('remove').onclick=()=>{
 box.close();commit(without(selected));jumpPool()
 let c=$('pool').querySelector('[data-id="'+selected+'"]')
 if(c){c.scrollIntoView({block:'nearest'});c.focus({preventScroll:true})}
}
$('setup').onclick=()=>{update();screen('home')}

function ink(c){
 const [r,g,b]=c.slice(1).match(/../g).map(hex=>{
  const x=parseInt(hex,16)/255
  return x<=.04045?x/12.92:((x+.055)/1.055)**2.4
 })
 const light=.2126*r+.7152*g+.0722*b
 return (light+.05)/.05>=1.05/(light+.05)?'#000000':'#ffffff'
}
function token(id,edit,i){
 const el=document.createElement(edit?'button':'div')
 el.className='token';el.dataset.id=id;el.title=nickname(id)
 if(members[id]){let im=new Image();attachPhoto(im,id);im.alt='';im.draggable=false;el.append(im)}
 el.append(nickname(id))
 if(i!=null){let n=document.createElement('span');n.className='rank';setRankBadge(n,i,false);el.append(n)}
 return el
}
function paint(parent,v,edit=false){
 parent.classList.toggle('tiers',!!v.labels)
 const tokens=new Map([...parent.querySelectorAll('.token')].map(el=>[el.dataset.id,el]))
 const rows=[]
 v.groups.forEach((a,i)=>{
  if(!v.labels){for(let id of a)rows.push(token(id,false,i));return}
  const [n,color]=v.labels[i]
  let row=parent.children[i]
  if(!row?.classList.contains('tierRow')){
   row=document.createElement('div')
   row.append(document.createElement(edit?'button':'div'),document.createElement('div'))
   row.dataset.row=i
   row.firstChild.className='tierTag'
   row.lastChild.className='slots'
  }
  const [tag,slots]=row.children
  row.className='tierRow'+(edit&&i===active?' active':'')
  if(tag.textContent!==n){tag.textContent=n;if(edit)tag.title='Atur tier '+n}
  if(tag.dataset.color!==color){
   tag.dataset.color=color;tag.style.backgroundColor=color;tag.style.color=ink(color)
  }
  arrange(slots,a.map(id=>tokens.get(id)||token(id,edit)))
  rows.push(row)
 })
 arrange(parent,rows)
}
function choose(i){
 active=i;$('dest').value=i
 for(let row of grid.children)row.classList.toggle('active',Number(row.dataset.row)===i)
}
$('dest').onchange=()=>choose(+$('dest').value)
function put(id,to,before){
 if(id===before)return
 let g=groups.map(a=>a.filter(x=>x!==id))
 if(to>=0){let k=g[to].indexOf(before);g[to].splice(k<0?g[to].length:k,0,id);active=to}
 commit(g,to>=0?id:undefined)
}
function changeRows(t,g,i){
 historyList.push({labels,groups});labels=t;groups=g;active=Math.min(i,t.length-1);render()
 grid.querySelectorAll('.tierTag')[active]?.focus()
}
$('addTier').onclick=()=>changeRows([...labels,['Tier '+(labels.length+1),'#c8aaff']],[...groups,[]],labels.length)
let editing=0
function tierTap(e){
 let row=e.target.closest('.tierRow');if(!row)return
 let i=+row.dataset.row,id=e.target.closest('.token')?.dataset.id
 if(id)return openTierMember(id,i)
 choose(i)
 if(e.target.closest('.tierTag'))openTierSettings(i)
}
function openTierMember(id,i){
 selected=id;$('moveWho').textContent=nickname(id)
 $('moveDest').replaceChildren(...labels.map(([name],j)=>new Option(name,j)))
 $('moveDest').value=i;showPanel('moveBox',id)
}
function openTierSettings(i){
 editing=i;$('tierName').value=labels[i][0];$('tierColor').value=labels[i][1]
 $('up').disabled=i===0;$('down').disabled=i===labels.length-1;$('deleteTier').disabled=labels.length===1
 syncTierColor();showPanel('tierEdit',i)
}
$('moveTo').onclick=()=>{$('moveBox').close();put(selected,+$('moveDest').value)}
$('unplace').onclick=()=>{$('moveBox').close();put(selected,-1)}
const tierPresets=[['Merah','#ff8999'],['Jingga','#ffb482'],['Kuning','#ffda7e'],['Hijau','#91dfbf'],['Biru','#9abef9'],['Nila','#6666cd'],['Ungu','#c8aaff'],['Putih','#ffffff']]
function syncTierColor(){
 const color=$('tierColor').value
 let name='Kustom'
 for(const button of $('tierPalette').children){
  const selected=button.value===color
  button.setAttribute('aria-pressed',selected)
  if(selected)name=button.title
 }
 $('colorName').textContent=name
 $('colorSample').style.backgroundColor=color
}
for(const [name,color] of tierPresets){
 const button=document.createElement('button')
 button.type='button';button.title=name;button.value=color
 button.setAttribute('aria-label',name)
 button.style.backgroundColor=color;button.style.color=ink(color)
 button.onclick=()=>{$('tierColor').value=color;syncTierColor()}
 $('tierPalette').append(button)
}
$('tierColor').oninput=$('tierColor').onchange=syncTierColor
for(let action of ['up','down','deleteTier','saveTier'])$(action).onclick=()=>{
 let t=labels.slice(),g=groups.slice(),i=editing,j=i+(action==='up'?-1:action==='down'?1:0)
 t[i]=[$('tierName').value.trim()||labels[i][0],$('tierColor').value]
 if(action==='deleteTier'){if(g[i].length&&!confirm('Kembalikan member di tier ini ke daftar?'))return;t.splice(i,1);g.splice(i,1)}
 else if(j!==i){[t[i],t[j]]=[t[j],t[i]];[g[i],g[j]]=[g[j],g[i]]}
 $('tierEdit').close();changeRows(t,g,j)
}
let draggingId=null
function enableDrag(){
 for(let el of document.querySelectorAll('#grid .token,#pool button'))if(el.draggable!==!!labels)el.draggable=!!labels
}
$('board').addEventListener('dragstart',e=>{
 if(!labels)return
 let item=e.target.closest('[data-id]');if(!item)return
 draggingId=item.dataset.id;e.dataTransfer.setData('text/plain',draggingId);e.dataTransfer.effectAllowed='move'
})
function clearDrop(){document.querySelector('.dropOver')?.classList.remove('dropOver')}
$('board').ondragover=e=>{
 if(!labels||!draggingId)return
 clearDrop();let dest=e.target.closest('.tierRow,#bank')
 if(dest){e.preventDefault();dest.classList.add('dropOver')}
}
$('board').ondragend=()=>{clearDrop();draggingId=null}
$('board').ondrop=e=>{
 if(!labels||!draggingId)return
 e.preventDefault();clearDrop()
 let id=draggingId;draggingId=null
 let row=e.target.closest('.tierRow')
 if(row)put(id,Number(row.dataset.row),e.target.closest('.token')?.dataset.id)
 else if(e.target.closest('#bank'))put(id,-1)
}
// OS1 uses permanent indices. Append new IDs without reordering this list.
const dictionary=["1","2","3","4","5","6","7","9","10","11","12","13","14","15","17","18","19","20","21","22","23","25","26","27","28","30","31","32","33","34","35","36","38","39","40","42","43","44","45","46","47","48","49","50","51","52","53","54","55","56","57","58","59","60","62","63","64","65","67","68","69","70","71","72","73","74","75","76","78","81","82","83","84","85","86","87","88","89","90","91","92","93","94","95","96","97","98","99","100","101","102","103","104","105","106","107","108","109","110","111","112","114","115","116","117","118","119","120","121","122","123","124","125","127","128","129","130","131","133","142","143","144","145","146","147","148","149","151","152","153","154","155","157","158","159","160","161","162","163","166","167","168","169","170","171","172","174","175","176","177","178","179","180","181","182","183","184","185","186","187","189","190","192","193","194","195","196","197","198","199","200","201","202","203","204","205","206","207","208","209","210","212","213","214","215","216","217","218","220","221","222","223","224","225","226","227","228","229","230","231","232","233","234","236","237","238","239","240","241","242","243","244","245","246","247","248","249","250","251","252","312","65ce68e81dd7aa2c8c0ca660","65ce68e51dd7aa2c8c0ca57e","65ce68e91dd7aa2c8c0ca67a","65ce68ea1dd7aa2c8c0ca6d4","65ce68e51dd7aa2c8c0ca59a","65ce68e81dd7aa2c8c0ca65a","65ce68ea1dd7aa2c8c0ca6dc","65ce68e81dd7aa2c8c0ca64a","65ce68ec1dd7aa2c8c0ca73c","65ce68e81dd7aa2c8c0ca65c","65ce68e81dd7aa2c8c0ca664","65ce68ea1dd7aa2c8c0ca6e8","65ce68e51dd7aa2c8c0ca58e","65ce68e81dd7aa2c8c0ca66e","65ce68e61dd7aa2c8c0ca5d6","65ce68e71dd7aa2c8c0ca626","65ce68e91dd7aa2c8c0ca67c","65ce68e91dd7aa2c8c0ca686","65ce68e51dd7aa2c8c0ca5b0","65ce68ea1dd7aa2c8c0ca6d8","65ce68ea1dd7aa2c8c0ca6c2","6a0a2d3c6627cfdb3dfbdafb","65ce68eb1dd7aa2c8c0ca6fa","65ce68eb1dd7aa2c8c0ca6f8","65ce68e71dd7aa2c8c0ca60a","65ce68e81dd7aa2c8c0ca634","65ce68e81dd7aa2c8c0ca63c","65ce68eb1dd7aa2c8c0ca6fe","65ce68e71dd7aa2c8c0ca5f0","65ce68e91dd7aa2c8c0ca68a","65ce68e71dd7aa2c8c0ca624","65ce68e91dd7aa2c8c0ca694","65ce68ea1dd7aa2c8c0ca6b8","65ce68ea1dd7aa2c8c0ca6b2","65ce68e91dd7aa2c8c0ca6a4"]
function snapshot(){return {name:resultName(),groups,labels,roster}}
function unpack(code){
 if(!code.startsWith('OS1.')||code.length>24000)throw Error()
 let [name,t,g]=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(code.slice(4).replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))))
 if(typeof name!=='string'||name.length>100||!Array.isArray(g)||g.length>512||(t!==null&&!validLabels(t)))throw Error()
 g=g.map(a=>a.map(i=>Number.isInteger(i)?dictionary[i]:canonical(i)))
 const all=g.flat()
 if(!all.length||all.length>512||!validGroups(g,all,t))throw Error()
 return {name,labels:t,groups:onlyActive(g,t),roster:all.filter(onRoster),fromCode:true}
}
let resultRender=0
function renderResultBoard(v){
 const seq=++resultRender
 if(v.groups.flat().length){
  if(v.groups.flat().some(id=>!portraits.has(photoStyle+id)))$('resultGrid').textContent='Menunggu foto member…'
  buildCanvas(v,exportEntries(v,v.groups.map((_,i)=>i))).then(canvas=>{
   if(shared!==v||seq!==resultRender)return
   canvas.setAttribute('role','img')
   canvas.setAttribute('aria-label',v.groups.map((a,i)=>(v.labels?.[i]?.[0]||'#'+(i+1))+' '+a.map(nickname).join(', ')).join('; '))
   $('resultGrid').replaceChildren(canvas)
  }).catch(()=>{if(shared===v&&seq===resultRender)paint($('resultGrid'),v)})
 }else $('resultInfo').textContent='Hasil ini tidak memuat peserta yang dikenali.'
}
function preview(v,code=null){document.querySelectorAll("dialog[open]").forEach(dialog=>dialog.close())
 shared=v;$('resultTitle').textContent=v.name
 $('createOwn').textContent=v.fromCode?'Susun sendiri':'Kembali ke editor'
 $('resultInfo').textContent=v.groups.flat().length+' member · '+v.groups.length+(v.labels?' tier':' peringkat')
 $('resultGrid').replaceChildren()
 const missing=activeIds.filter(id=>!v.roster.includes(id)).length
 $('extraRoster').hidden=!v.fromCode||missing<=0||!v.roster.length
 $('includeActive').checked=false
 $('extraText').textContent='Tambahkan '+missing+' member aktif lainnya ke daftar pilihan'
 $('saveImage').disabled=$('useResult').disabled=!v.groups.flat().length
 renderResultBoard(v)
 // Keep pasted codes in their own history entries, out of the address bar.
 screen('result',code?{resultCode:code}:null)
 lastResultKey=code||location.hash
}

$('createOwn').onclick=()=>{
 if(!shared.fromCode)return openEditor()
 update();screen('home')
}
$('useResult').onclick=()=>{
 if(!proceed(!!shared.labels))return
 const expand=!$('extraRoster').hidden&&$('includeActive').checked
 nextFrom(expand?{...shared,roster:[...new Set([...shared.roster,...activeIds])]}:shared)
}
// Preserve the parent page when opening a dialog, including an imported result.

const portraits=new Map()
let boardRequest,boardAttempt=0
function requestBoard(){
 if(!boardRequest){
  const suffix=boardAttempt?'?retry='+boardAttempt:''
  boardRequest=import(new URL('./assets/board.fa40ac1a15c1b14d.js'+suffix,document.baseURI)).catch(()=>{
   boardRequest=null
   boardAttempt++
   return null
  })
 }
 return boardRequest
}
$('shareBox').addEventListener('toggle',()=>{if($('shareBox').open)requestBoard()})
async function buildCanvas(v,entries,seq,format,parts){
 await loadGeist()
 const board=await requestBoard()
 if(seq!==undefined&&seq!==expSeq)return
 if(!board)throw Error('Board module')
 return board.buildCanvas(v,entries,seq,format,parts)
}
function exportEntries(v,indices,limit){
 let remaining=limit??Infinity
 return indices.map(i=>{
  const people=v.groups[i].slice(0,remaining)
  remaining-=people.length
  return {i,people}
 })
}
function titleLines(c,text,width,size){
 const title=text.trim()||'Oshi Sorter'
 c.save();c.font='700 '+size+'px Geist,"Segoe UI",system-ui,sans-serif'
 const fits=c.measureText(title).width<=width
 c.restore()
 if(fits)return [title]
 const chars=Array.from(title),mid=Math.ceil(chars.length/2)
 for(let n=0;n<=Math.floor(mid*.4);n++){
  for(const j of [mid-n,mid+n])if(chars[j]===' ')return [chars.slice(0,j).join('').trim(),chars.slice(j+1).join('').trim()]
 }
 return [chars.slice(0,mid).join(''),chars.slice(mid).join('')]
}
let expData,expSeq=0,readyURL,selectedRows,readyBlob
function photoStatus(message='',retry=false){
 $('photoState').hidden=!message
 $('photoMessage').textContent=message
 $('retryPhotos').hidden=!retry
}
$('retryPhotos').onclick=()=>{
 refreshImage()
 $('exportNamesTitle').focus({preventScroll:true})
}
function clearPng(){
 photoStatus()
 videoModule?.clearMovie()
 if(!videoModule){
  $('movieTitle').textContent=$('movieInfo').textContent=$('movieStatus').textContent=''
 }
 if(readyURL)URL.revokeObjectURL(readyURL)
 readyURL=readyBlob=null;$('copyImage').disabled=$('confirmPng').disabled=true;$('copyFeedback').textContent=''
}
function rangeIndices(text,n){
 const set=new Set()
 for(const item of text.split(',')){
  const m=item.trim().match(/^(\d{1,3})(?:\s*[-–—]\s*(\d{1,3}))?$/)
  if(!m)throw Error()
  const a=+m[1],b=+(m[2]||a)
  if(a<1||b<a||b>n)throw Error()
  for(let i=a;i<=b;i++)set.add(i-1)
 }
 return [...set].sort((a,b)=>a-b)
}
// The ranking editor and PNG exporter work without the optional video module.
let videoModule,videoRequest,videoAttempts=0
function requestVideo(){
 if(videoRequest)return videoRequest
 const suffix=videoAttempts?'?retry='+videoAttempts:''
 videoRequest=import(new URL('./assets/video-feedback.77583dc02a17a9d8.js'+suffix,document.baseURI)).then(module=>{
  videoModule=module
  $('musicControls').disabled=false
  return module
 }).catch(()=>{
  videoRequest=null
  videoAttempts++
  throw Error('Video module')
 })
 return videoRequest
}
let movieMode=false
function setMedia(video){
 movieMode=video
 $('exportTitle').textContent=video?'Ekspor video':'Ekspor gambar'
 $('asImage').setAttribute('aria-pressed',!video)
 $('asMovie').setAttribute('aria-pressed',video)
 $('exportBox').classList.toggle('movie',video)
 document.querySelector('.pngActions').hidden=video
 $('moviePanel').hidden=!video
 $('imageFormat').setAttribute('aria-label',video?'Ukuran video':'Ukuran gambar')
 $('exportNamesTitle').textContent=video?'Daftar member dalam video':'Daftar member dalam gambar'
 $('proof').setAttribute('aria-label',video?'Susunan akhir video':'Pratinjau gambar')
}
for(const id of ['asImage','asMovie'])$(id).onclick=()=>{
 if(movieMode===(id==='asMovie'))return
 setMedia(!movieMode);refreshImage()
}
const movieDuration=30
function movieDetails(v,canvas,mixed){
 const {width,height}=canvas
 $('movieTitle').textContent=v.labels?'Tier Reveal':'Ranking Reveal'
 $('movieInfo').textContent=movieDuration+' detik · '+(width+width%2)+' × '+(height+height%2)+' px · '+(mixed?'All Member':photoStyle==='kabesha'?'Kabesha':'Smile Carnival')
}
let exportTimer,imageFormat='auto'
$('imageFormat').onclick=e=>{
 const button=e.target.closest('button[data-format]')
 if(!button||button.dataset.format===imageFormat)return
 imageFormat=button.dataset.format
 for(const item of $('imageFormat').children)item.setAttribute('aria-pressed',item===button)
 $('proof').classList.toggle('fixed',imageFormat!=='auto')
 refreshImage()
}
function refreshImage(event){
 clearTimeout(exportTimer)
 const pending=$('proof').getAttribute('aria-busy')==='true'
 const seq=++expSeq,v=expData
 clearPng()
 $('exportNames').hidden=true
 $('exportList').replaceChildren()
 $('proof').replaceChildren()
 $('proof').setAttribute('aria-busy','false')
 $('rangeText').removeAttribute('aria-invalid')
 const countMode=!v.labels&&!$('countLabel').hidden
 const limit=countMode?$('cardCount').valueAsNumber:undefined
 if(!v.labels)for(const b of $('presets').children)
  b.setAttribute('aria-pressed',countMode?Number(b.dataset.count)===limit:!b.dataset.count)
 if(countMode){
  $('rangeHelp').textContent=''
  $('cardCount').setAttribute('aria-invalid',String(!$('cardCount').validity.valid))
  if(!$('cardCount').validity.valid){
   $('exportSummary').textContent='Masukkan jumlah kartu dari 1 sampai '+$('cardCount').max+'.';return
  }
  selectedRows=[]
  let remaining=limit
  for(let i=0;remaining>0&&i<v.groups.length;i++){
   selectedRows.push(i);remaining-=v.groups[i].length
  }
  $('rangeHelp').textContent=remaining<0?'Batas kartu memotong peringkat seri #'+selectedRows.length+'. Kartu mengikuti urutan di papan.':'Satu kartu per member, sesuai urutan di papan.'
 }else try{
  selectedRows=v.labels?[...$('rowChecks').querySelectorAll('input:checked')].map(el=>+el.value):rangeIndices($('rangeText').value,v.groups.length)
 }catch{$('rangeText').setAttribute('aria-invalid','true');$('exportSummary').textContent=v.groups.length===1?'Masukkan peringkat 1.':'Isi nomor 1 sampai '+v.groups.length+', misalnya 1 atau 1–'+Math.min(3,v.groups.length)+'.';return}
 let n=limit??selectedRows.reduce((s,i)=>s+v.groups[i].length,0)
 if(!n){$('exportSummary').textContent='Pilih setidaknya satu tier berisi member.';return}
 $('exportSummary').textContent=v.labels?selectedRows.length+' tier · '+n+' member':n+' kartu · '+selectedRows.length+' peringkat'
 $('proof').setAttribute('aria-busy','true')
 const run=()=>prepareImage(v,selectedRows,limit,seq)
 if(pending||event?.type==='input')exportTimer=setTimeout(run,110)
 else run()
}
async function prepareImage(v,rows,limit,seq){
 if(seq!==expSeq)return
 try{
  const entries=exportEntries(v,rows,limit)
  const parts=movieMode?[]:null
  const [canvas]=await Promise.all([
   buildCanvas(v,entries,seq,imageFormat,parts),
   parts?requestVideo():null
  ])
  if(seq!==expSeq)return
  photoStatus()
  if(parts){videoModule.setupMovie(v,canvas,parts);return}
  const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'))
  if(seq!==expSeq)return
  if(!blob)throw Error()
  readyBlob=blob;readyURL=URL.createObjectURL(blob);$('copyImage').disabled=$('confirmPng').disabled=false
 }catch(error){
  if(seq===expSeq){
   if(error.message==='Video module'){
    expSeq++
    $('proof').setAttribute('aria-busy','false')
    photoStatus('Fitur video gagal dimuat. Periksa koneksi lalu coba lagi.',true)
   }
   else if(error.message==='Board module')photoStatus('Pratinjau gagal dimuat. Periksa koneksi lalu coba lagi.',true)
   else if(error.message==='Missing portrait')photoStatus('Unduhan foto terhenti. Periksa koneksi lalu coba lagi.',true)
   else{
    photoStatus();$('proof').replaceChildren()
    $('exportSummary').textContent='Gambar gagal dimuat. Coba pilih lebih sedikit member.'
   }
  }
 }
 finally{if(seq===expSeq)$('proof').setAttribute('aria-busy','false')}
}
function openExport(v){
 expData=v
 setMedia(false)
 $('exportNames').open=false
 const n=v.groups.length
 $('rowChecks').replaceChildren();$('presets').replaceChildren()
 $('rangeLabel').hidden=true
 $('countLabel').hidden=$('rangeHelp').hidden=!!v.labels
 $('rowChecks').hidden=!v.labels
 function preset(title,fn){
  const b=document.createElement('button');b.textContent=title
  b.onclick=()=>{fn();refreshImage()};$('presets').append(b)
  return b
 }
 if(v.labels){
  for(const [i,[name,col]] of v.labels.entries()){
   let el=document.createElement('label'),ck=document.createElement('input')
   ck.type='checkbox';ck.checked=true;ck.value=i;ck.onchange=refreshImage
   el.style.borderLeft='6px solid '+col;el.append(ck,name+' ('+v.groups[i].length+')');$('rowChecks').append(el)
  }
  for(let [title,kind] of [['Semua',1],['Hanya yang terisi',2],['Kosongkan',0]])preset(title,()=>{for(const ck of $('rowChecks').querySelectorAll('input'))ck.checked=kind===1||kind===2&&v.groups[+ck.value].length>0})
 }else{
  const total=v.groups.flat().length
  $('cardCount').max=total
  $('rangeText').value=n===1?'1':'1–'+n
  function count(k){
   $('rangeLabel').hidden=true;$('countLabel').hidden=false;$('cardCount').value=k
  }
  count(total)
  for(const k of [3,5,10,16,25,30,48])if(k<total)
   preset(k+' kartu',()=>count(k)).dataset.count=k
  preset('Semua ('+total+')',()=>count(total)).dataset.count=total
  preset('Pilih peringkat',()=>{
   $('rangeLabel').hidden=false;$('countLabel').hidden=true
   $('rangeHelp').textContent='Contoh 1–5, 8, 11. Semua member di peringkat yang sama ikut disertakan.'
  })
 }
 showPanel('exportBox');$('exportBox').scrollTop=0;refreshImage()
}
$('cardCount').oninput=$('rangeText').oninput=refreshImage
$('exportBox').onclose=()=>{if($('exportBox').open)return;clearTimeout(exportTimer);expSeq++;clearPng();$('proof').replaceChildren();$('proof').setAttribute('aria-busy','false')}
$('copyImage').onclick=async()=>{
 const blob=readyBlob,seq=expSeq
 if(!blob)return
 $('copyImage').disabled=true
 $('copyFeedback').textContent='Menyalin gambar…'
 try{
  await navigator.clipboard.write([new ClipboardItem({'image/png':blob})])
  if(seq===expSeq)$('copyFeedback').textContent='Gambar tersalin. Tempel dengan '+(/Mac/.test(navigator.platform)?'⌘V':matchMedia('(pointer:coarse)').matches?'menu Tempel':'Ctrl+V')+'.'
 }catch{
  if(seq!==expSeq)return
  const img=new Image()
  img.alt=$('proof').firstElementChild?.getAttribute('aria-label')||$('proof').firstElementChild?.alt||'Pratinjau gambar pilihan';img.src=readyURL
  $('proof').replaceChildren(img)
  $('copyFeedback').textContent='Browser tidak mengizinkan penyalinan otomatis. Klik kanan atau tekan lama pratinjau, lalu pilih Salin gambar. Kamu juga bisa mengunduh PNG.'
 }finally{if(seq===expSeq)$('copyImage').disabled=false}
}
function downloadMedia(url,extension){
 if(!url)return
 const suffix=!$('countLabel').hidden?'-'+$('cardCount').value+'-kartu':(expData.labels?'-tier-':'-rank-')+selectedRows.map(i=>i+1).join('-').slice(0,110)
 const file=fileTitle(expData.name)+suffix+(imageFormat==='auto'?'':'-'+imageFormat)+'.'+extension
 const a=document.createElement('a')
 a.href=url;a.download=file;document.body.append(a);a.click();a.remove()
}
$('confirmPng').onclick=()=>downloadMedia(readyURL,'png')
$('exportPic').onclick=()=>openExport(snapshot())
$('saveImage').onclick=()=>openExport(shared)

readDrafts();showDrafts();refreshArchive()
// Only mark a fully initialized editor as eligible for recovery.
editorReady=!!($('grid').onclick&&$('pool').onclick&&$('exportPic').onclick&&$('saveImage').onclick)

import{n as r}from"./chunk-BCm2WUo_.js";import{$r as uL,$t as ID,An as Ru,B as bR,Bn as X,Br as qD,Bt as CD,Cn as PD,Cr as jv,D as Hu,Dn as Qu,Dr as mi,Er as lz,Et as $,F as Y0,Fn as Vz,I as YS,Jn as Zz,Jr as sI,Jt as Gr,Kn as Zk,L as Zo,Ln as WD,Lr as oT,Mr as np,Mt as Az,Ot as $k,P as Ur,Pr as nz,Qr as tz,R as Zp,Rn as Wl,Rr as oo,Rt as Bv,T as Ef,Tr as lI,U as bo,Ut as E1,V as bf,Wr as rI,Wt as FD,Xn as _O,Xr as tL,Yt as He,a,ai as xD,at as wp,cn as Ls,cr as e9,dn as MD,dr as eo,ei as ux,er as ate,fr as ge$1,gn as NC,gr as hL,hn as N1,ht as I,j as Qp,jn as Rv,jt as At$1,kn as RD,kr as nI,li as zv,ln as Lv,lr as eI,mt as R$1,n as a$1,nn as JJ,nr as cL,on as LD,ot as zg,pi as w,qn as Zu,qt as Gn,rn as Ju,sn as LO,st as v,t as p,tr as by,ur as eL,wn as Pv,wr as kh,zr as pL,zt as C1}from"./main-UFTAEA3H.js";var at=(()=>{class i{constructor(){this.expanded=!0,this.depth=-1,this._currentDepth=0,this.segments=[]}ngOnChanges(){this.segments=[],this.json=this.decycle(this.json),typeof this.json==`object`?Object.keys(this.json).forEach(e=>{this.segments.push(this.parseKeyValue(e,this.json[e]))}):this.segments.push(this.parseKeyValue(`(${typeof this.json})`,this.json))}isExpandable(e){return e.type===`object`||e.type===`array`}toggle(e){this.isExpandable(e)&&(e.expanded=!e.expanded)}parseKeyValue(e,n){let o={key:e,value:n,type:void 0,description:``+n,expanded:this.isExpanded()};switch(typeof o.value){case`number`:o.type=`number`;break;case`boolean`:o.type=`boolean`;break;case`function`:o.type=`function`;break;case`string`:o.type=`string`,o.description=`"`+o.value+`"`;break;case`undefined`:o.type=`undefined`,o.description=`undefined`;break;case`object`:o.value===null?(o.type=`null`,o.description=`null`):Array.isArray(o.value)?(o.type=`array`,o.description=`Array[`+o.value.length+`] `+JSON.stringify(o.value)):o.value instanceof Date?o.type=`date`:(o.type=`object`,o.description=`Object `+JSON.stringify(o.value))}return o}isExpanded(){return this.expanded&&!(this.depth>-1&&this._currentDepth>=this.depth)}decycle(e){let n=/* @__PURE__ */ new WeakMap;return(function o(l,m){let x,C;return typeof l==`object`&&l!==null&&!(l instanceof Boolean)&&!(l instanceof Date)&&!(l instanceof Number)&&!(l instanceof RegExp)&&!(l instanceof String)?(x=n.get(l),x!==void 0?{$ref:x}:(n.set(l,m),Array.isArray(l)?(C=[],l.forEach(function(M,j){C[j]=o(M,m+`[`+j+`]`)})):(C={},Object.keys(l).forEach(function(M){C[M]=o(l[M],m+`[`+JSON.stringify(M)+`]`)})),C)):l})(e,`$`)}}return i.ɵfac=function(e){return new(e||i)},i.ɵcmp=(function(){let c=x=>[`segment`,x],e=(x,C)=>({"segment-main":!0,expandable:x,expanded:C});function n(x,C){x&1&&Ju(0,`div`,9)}function o(x,C){if(x&1&&(Ru(0,`span`,10),eI(1),Rv()),x&2){let M=LD().$implicit;NC(),jv(M.description)}}function l(x,C){if(x&1&&(Ru(0,`section`,11),Ju(1,`ngx-json-viewer`,12),Rv()),x&2){let M=LD().$implicit,j=LD();NC(),Pv(`json`,M.value)(`expanded`,j.expanded)(`depth`,j.depth)(`_currentDepth`,j._currentDepth+1)}}function m(x,C){if(x&1){let M=lz();Ru(0,`section`,2)(1,`section`,3),np(`click`,function(){let vt=$k(M).$implicit,bt=LD();return Zk(bt.toggle(vt))}),ID(2,n,1,0,`div`,4),Ru(3,`span`,5),eI(4),Rv(),Ru(5,`span`,6),eI(6,`: `),Rv(),ID(7,o,2,1,`span`,7),Rv(),ID(8,l,2,4,`section`,8),Rv()}if(x&2){let M=C.$implicit,j=LD();Pv(`ngClass`,eL(6,c,`segment-type-`+M.type)),NC(),Pv(`ngClass`,tL(8,e,j.isExpandable(M),M.expanded)),NC(),Pv(`ngIf`,j.isExpandable(M)),NC(2),jv(M.key),NC(3),Pv(`ngIf`,!M.expanded||!j.isExpandable(M)),NC(),Pv(`ngIf`,M.expanded&&j.isExpandable(M))}}return Zu({type:i,selectors:[[`ngx-json-viewer`]],inputs:{json:`json`,expanded:`expanded`,depth:`depth`,_currentDepth:`_currentDepth`},standalone:!1,features:[eo],decls:2,vars:1,consts:[[1,`ngx-json-viewer`],[3,`ngClass`,4,`ngFor`,`ngForOf`],[3,`ngClass`],[3,`click`,`ngClass`],[`class`,`toggler`,4,`ngIf`],[1,`segment-key`],[1,`segment-separator`],[`class`,`segment-value`,4,`ngIf`],[`class`,`children`,4,`ngIf`],[1,`toggler`],[1,`segment-value`],[1,`children`],[3,`json`,`expanded`,`depth`,`_currentDepth`]],template:function(C,M){C&1&&(Ru(0,`section`,0),ID(1,m,9,11,`section`,1),Rv()),C&2&&(NC(),Pv(`ngForOf`,M.segments))},dependencies:[E1,oT,C1,i],styles:[`@charset "UTF-8";.ngx-json-viewer[_ngcontent-%COMP%]{font-family:var(--%NS%ngx-json-font-family, monospace);font-size:var(--%NS%ngx-json-font-size, 1em);width:100%;height:100%;overflow:hidden;position:relative}.ngx-json-viewer[_ngcontent-%COMP%]   .segment[_ngcontent-%COMP%]{padding:2px;margin:1px 1px 1px 12px}.ngx-json-viewer[_ngcontent-%COMP%]   .segment[_ngcontent-%COMP%]   .segment-main[_ngcontent-%COMP%]{word-wrap:break-word}.ngx-json-viewer[_ngcontent-%COMP%]   .segment[_ngcontent-%COMP%]   .segment-main[_ngcontent-%COMP%]   .toggler[_ngcontent-%COMP%]{position:absolute;margin-left:-14px;margin-top:3px;font-size:.8em;line-height:1.2em;vertical-align:middle;color:var(--%NS%ngx-json-toggler, #787878)}.ngx-json-viewer[_ngcontent-%COMP%]   .segment[_ngcontent-%COMP%]   .segment-main[_ngcontent-%COMP%]   .toggler[_ngcontent-%COMP%]:after{display:inline-block;content:"\\25ba";transition:transform .1s ease-in}.ngx-json-viewer[_ngcontent-%COMP%]   .segment[_ngcontent-%COMP%]   .segment-main[_ngcontent-%COMP%]   .segment-key[_ngcontent-%COMP%]{color:var(--%NS%ngx-json-key, #4E187C)}.ngx-json-viewer[_ngcontent-%COMP%]   .segment[_ngcontent-%COMP%]   .segment-main[_ngcontent-%COMP%]   .segment-separator[_ngcontent-%COMP%]{color:var(--%NS%ngx-json-separator, #999)}.ngx-json-viewer[_ngcontent-%COMP%]   .segment[_ngcontent-%COMP%]   .segment-main[_ngcontent-%COMP%]   .segment-value[_ngcontent-%COMP%]{color:var(--%NS%ngx-json-value, #000)}.ngx-json-viewer[_ngcontent-%COMP%]   .segment[_ngcontent-%COMP%]   .children[_ngcontent-%COMP%]{margin-left:12px}.ngx-json-viewer[_ngcontent-%COMP%]   .segment-type-string[_ngcontent-%COMP%] > .segment-main[_ngcontent-%COMP%] > .segment-value[_ngcontent-%COMP%]{color:var(--%NS%ngx-json-string, #FF6B6B)}.ngx-json-viewer[_ngcontent-%COMP%]   .segment-type-number[_ngcontent-%COMP%] > .segment-main[_ngcontent-%COMP%] > .segment-value[_ngcontent-%COMP%]{color:var(--%NS%ngx-json-number, #009688)}.ngx-json-viewer[_ngcontent-%COMP%]   .segment-type-boolean[_ngcontent-%COMP%] > .segment-main[_ngcontent-%COMP%] > .segment-value[_ngcontent-%COMP%]{color:var(--%NS%ngx-json-boolean, #B938A4)}.ngx-json-viewer[_ngcontent-%COMP%]   .segment-type-date[_ngcontent-%COMP%] > .segment-main[_ngcontent-%COMP%] > .segment-value[_ngcontent-%COMP%]{color:var(--%NS%ngx-json-date, #05668D)}.ngx-json-viewer[_ngcontent-%COMP%]   .segment-type-array[_ngcontent-%COMP%] > .segment-main[_ngcontent-%COMP%] > .segment-value[_ngcontent-%COMP%]{color:var(--%NS%ngx-json-array, #999)}.ngx-json-viewer[_ngcontent-%COMP%]   .segment-type-object[_ngcontent-%COMP%] > .segment-main[_ngcontent-%COMP%] > .segment-value[_ngcontent-%COMP%]{color:var(--%NS%ngx-json-object, #999)}.ngx-json-viewer[_ngcontent-%COMP%]   .segment-type-function[_ngcontent-%COMP%] > .segment-main[_ngcontent-%COMP%] > .segment-value[_ngcontent-%COMP%]{color:var(--%NS%ngx-json-function, #999)}.ngx-json-viewer[_ngcontent-%COMP%]   .segment-type-null[_ngcontent-%COMP%] > .segment-main[_ngcontent-%COMP%] > .segment-value[_ngcontent-%COMP%]{color:var(--%NS%ngx-json-null, #fff)}.ngx-json-viewer[_ngcontent-%COMP%]   .segment-type-undefined[_ngcontent-%COMP%] > .segment-main[_ngcontent-%COMP%] > .segment-value[_ngcontent-%COMP%]{color:var(--%NS%ngx-json-undefined, #fff)}.ngx-json-viewer[_ngcontent-%COMP%]   .segment-type-null[_ngcontent-%COMP%] > .segment-main[_ngcontent-%COMP%] > .segment-value[_ngcontent-%COMP%]{background-color:var(--%NS%ngx-json-null-bg, red)}.ngx-json-viewer[_ngcontent-%COMP%]   .segment-type-undefined[_ngcontent-%COMP%] > .segment-main[_ngcontent-%COMP%] > .segment-key[_ngcontent-%COMP%]{color:var(--%NS%ngx-json-undefined-key, #999)}.ngx-json-viewer[_ngcontent-%COMP%]   .segment-type-undefined[_ngcontent-%COMP%] > .segment-main[_ngcontent-%COMP%] > .segment-value[_ngcontent-%COMP%]{background-color:var(--%NS%ngx-json-undefined-key, #999)}.ngx-json-viewer[_ngcontent-%COMP%]   .segment-type-object[_ngcontent-%COMP%] > .segment-main[_ngcontent-%COMP%], .ngx-json-viewer[_ngcontent-%COMP%]   .segment-type-array[_ngcontent-%COMP%] > .segment-main[_ngcontent-%COMP%]{white-space:nowrap}.ngx-json-viewer[_ngcontent-%COMP%]   .expanded[_ngcontent-%COMP%] > .toggler[_ngcontent-%COMP%]:after{transform:rotate(90deg)}.ngx-json-viewer[_ngcontent-%COMP%]   .expandable[_ngcontent-%COMP%], .ngx-json-viewer[_ngcontent-%COMP%]   .expandable[_ngcontent-%COMP%] > .toggler[_ngcontent-%COMP%]{cursor:pointer}`],changeDetection:1})})(),i})();var st=(()=>{class i{}return i.ɵfac=function(e){return new(e||i)},i.ɵmod=mi({type:i}),i.ɵinj=Gn({imports:[Wl]}),i})();var me=`ffff`;var ge=`MatchingNwkIdStrict`;function we(i){return(i??[]).flatMap(c=>c.ListOfSettings??[])}function ye(i){return i.filter(c=>c.DataType===`bool`&&c.Name!==ge)}function ie(i){return ue(i,i.current_value!==``?i.current_value:i.default_value)}function ue(i,c){return i.DataType===`bool`?c===!0||c===1||c===`1`:c}function oe(i){return String(i??me).toLowerCase().split(`,`).map(c=>c.trim()).filter(c=>c&&c!==me)}function lt(i){let c=we(i),e=c.filter(l=>l.DataType===`bool`),n=c.find(l=>l.Name===`MatchingNwkId`),o=n?oe(ie(n)).length:0;return{on:ye(c).filter(l=>ie(l)).length,atDefaults:o===0&&e.every(l=>ie(l)===ue(l,l.default_value)),devices:o}}var Ct=i=>({commit:i});var wt=i=>({count:i});var yt=i=>[`/tools`,i];var St=(i,c)=>c.path;function Mt(i,c){if(i&1&&(eI(0,`
      `),Ru(1,`div`,12),eI(2),cL(3,`translate`),Rv(),eI(4,`
      `),Ru(5,`div`,9),eI(6),cL(7,`translate`),Rv(),eI(8,`
    `)),i&2){let e=LD();NC(),Pv(`title`,e.identity.gitBranch),NC(),Bv(`
        `,e.identity.gitBranch||uL(3,3,`dashboard.kpi.plugin.detached`),`
      `),NC(4),jv(pL(7,5,`dashboard.kpi.plugin.commit`,eL(8,Ct,e.identity.commit)))}}function Pt(i,c){if(i&1&&(eI(0,`
      `),Ru(1,`div`,4),eI(2),Rv(),eI(3,`
      `),Ru(4,`div`,13),eI(5),Rv(),eI(6,`
    `)),i&2){let e=LD();NC(2),jv(e.identity?.version||`—`),NC(3),jv(e.identity?.branch)}}function Et(i,c){i&1&&(eI(0),cL(1,`translate`)),i&2&&Bv(`
        `,uL(1,1,`tools.fig.debug.defaults`),`
      `)}function Tt(i,c){if(i&1&&(eI(0),cL(1,`translate`)),i&2){let e=LD();Bv(`
        `,pL(1,1,`tools.fig.debug.devices`,eL(4,wt,e.debug.devices)),`
      `)}}function Ot(i,c){i&1&&(eI(0),cL(1,`translate`)),i&2&&Bv(`
        `,uL(1,1,`tools.debug.devices.all`),`
      `)}function kt(i,c){i&1&&(eI(0,`
        `),Ju(1,`span`,15),cL(2,`translate`),eI(3,`
      `)),i&2&&(NC(),Qu(`aria-label`,uL(2,1,`tools.tabs.newerrors`)))}function Nt(i,c){if(i&1&&(eI(0,`
    `),Ru(1,`a`,14),eI(2),cL(3,`translate`),xD(4,kt,4,3),Rv(),eI(5,`
  `)),i&2){let e=c.$implicit,n=LD();NC(),WD(`active`,n.active===e.path),Pv(`routerLink`,eL(8,yt,e.path)),Qu(`aria-current`,n.active===e.path?`page`:null),NC(),Bv(``,uL(3,6,e.label),`
      `),NC(2),MD(e.path===`error`&&n.newErrors?4:-1)}}var U=(()=>{class i extends p{apiService;headerService;active;plugin;identity;pluginTone=`secondary`;debug=null;newErrors=!1;tabs=[{path:`link`,label:`tools.tabs.data`},{path:`debug`,label:`tools.debug`},{path:`error`,label:`tools.tabs.errors`}];constructor(e,n){super(),this.apiService=e,this.headerService=n}ngOnInit(){this.subs.sink=this.headerService.logError.subscribe(e=>this.newErrors=!!e),this.apiService.getPlugin().subscribe(e=>{this.plugin=e,this.identity=a(e),this.pluginTone=a$1(e)}),this.refreshDebug()}refreshDebug(){this.apiService.getSettingsDebug().subscribe(e=>this.debug=lt(e))}static ɵfac=function(n){return new(n||i)(He(ate),He(R$1))};static ɵcmp=Zu({type:i,selectors:[[`app-tools-tabs`]],inputs:{active:`active`},standalone:!1,features:[CD],decls:69,vars:38,consts:[[`role`,`status`,1,`figures`],[1,`figure`],[1,`figure-label`],[1,`dot`,`dot-secondary`],[1,`figure-value`,`text-truncate`],[`translate`,`tools.fig.certified.detail`,1,`figure-detail`],[`routerLink`,`/tools/debug`,1,`figure`],[1,`dot`],[1,`figure-value`],[1,`figure-detail`],[`routerLink`,`/tools/error`,1,`figure`],[1,`page-tabs`],[1,`figure-value`,`text-truncate`,3,`title`],[1,`figure-detail`,`text-truncate`],[1,`page-tab`,3,`routerLink`],[1,`new-errors`]],template:function(n,o){n&1&&(Ru(0,`div`,0),eI(1,`
  `),Ru(2,`div`,1),eI(3,`
    `),Ru(4,`div`,2),eI(5,`
      `),Ju(6,`span`),eI(7),cL(8,`translate`),Rv(),eI(9,`
    `),xD(10,Mt,9,10)(11,Pt,7,2),Rv(),eI(12,`
  `),Ru(13,`div`,1),eI(14,`
    `),Ru(15,`div`,2),Ju(16,`span`,3),eI(17),cL(18,`translate`),Rv(),eI(19,`
    `),Ru(20,`div`,4),eI(21),Rv(),eI(22,`
    `),Ju(23,`div`,5),eI(24,`
  `),Rv(),eI(25,`
  `),Ru(26,`a`,6),eI(27,`
    `),Ru(28,`div`,2),eI(29,`
      `),Ru(30,`span`,7),eI(31,`
      `),Rv(),eI(32),cL(33,`translate`),Rv(),eI(34,`
    `),Ru(35,`div`,8),eI(36),Rv(),eI(37,`
    `),Ru(38,`div`,9),eI(39,`
      `),xD(40,Et,2,3)(41,Tt,2,6)(42,Ot,2,3),Rv(),eI(43,`
  `),Rv(),eI(44,`
  `),Ru(45,`a`,10),eI(46,`
    `),Ru(47,`div`,2),eI(48,`
      `),Ju(49,`span`,7),eI(50),cL(51,`translate`),Rv(),eI(52,`
    `),Ru(53,`div`,8),eI(54),cL(55,`translate`),Rv(),eI(56,`
    `),Ru(57,`div`,9),eI(58),cL(59,`translate`),Rv(),eI(60,`
  `),Rv(),eI(61,`
`),Rv(),eI(62,`

`),Ru(63,`nav`,11),cL(64,`translate`),eI(65,`
  `),PD(66,Nt,6,10,null,null,St),Rv(),eI(68,`
`)),n&2&&(NC(6),Az(Zz(`dot dot-`,o.pluginTone)),NC(),Bv(``,uL(8,24,`dashboard.kpi.plugin`),`
    `),NC(3),MD(o.identity&&!o.identity.release?10:11),NC(7),jv(uL(18,26,`tools.fig.certified`)),NC(4),jv(o.plugin?.CertifiedDbVersion||`—`),NC(9),WD(`dot-info`,o.debug&&!o.debug.atDefaults)(`dot-secondary`,!o.debug||o.debug.atDefaults),NC(2),Bv(`
      `,uL(33,28,`tools.fig.debug`),`
    `),NC(4),jv(o.debug?o.debug.on:`—`),NC(4),MD(o.debug?.atDefaults?40:o.debug?.devices?41:o.debug?42:-1),NC(5),WD(`figure-warning`,o.newErrors),NC(4),WD(`dot-danger`,o.newErrors)(`dot-success`,!o.newErrors),NC(),Bv(`
      `,uL(51,30,`tools.tabs.errors`),`
    `),NC(4),jv(uL(55,32,o.newErrors?`tools.tabs.newerrors`:`tools.fig.errors.none`)),NC(4),Bv(``,uL(59,34,`tools.fig.errors.detail`),` →`),NC(5),Qu(`aria-label`,uL(64,36,`tools.tabs.label`)),NC(3),RD(o.tabs))},dependencies:[JJ,kh,e9],styles:[`.figures[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.75rem;margin:1rem 0}.figure[_ngcontent-%COMP%]{flex:1 1 9.5rem;min-width:0;padding:.75rem 1rem;color:var(--%NS%bs-body-color);text-decoration:none;background-color:var(--%NS%bs-body-bg);border:1px solid var(--%NS%bs-border-color);border-radius:var(--%NS%bs-border-radius-lg)}button.figure[_ngcontent-%COMP%]{display:flex;flex-direction:column;text-align:start}a.figure[_ngcontent-%COMP%]:hover, button.figure[_ngcontent-%COMP%]:hover, .figure-active[_ngcontent-%COMP%]{border-color:var(--%NS%bs-primary)}.figure-active[_ngcontent-%COMP%]{box-shadow:inset 0 0 0 1px var(--%NS%bs-primary)}.figure-warning[_ngcontent-%COMP%]{background-color:var(--%NS%bs-warning-bg-subtle);border-color:var(--%NS%bs-warning-border-subtle)}.figure-label[_ngcontent-%COMP%]{display:flex;gap:.5rem;align-items:center;font-size:.75rem;font-weight:600;color:var(--%NS%bs-secondary-color);text-transform:uppercase;letter-spacing:.04em}.figure-value[_ngcontent-%COMP%]{margin-top:.25rem;font-size:1.375rem;font-weight:600;line-height:1.2;font-variant-numeric:tabular-nums}.figure-detail[_ngcontent-%COMP%]{min-height:1.2rem;font-size:.8125rem;color:var(--%NS%bs-secondary-color)}.page-tabs[_ngcontent-%COMP%]{display:flex;gap:.25rem;overflow-x:auto;margin-bottom:1.25rem;border-bottom:1px solid var(--%NS%bs-border-color)}.page-tab[_ngcontent-%COMP%]{margin-bottom:-1px;padding:.625rem .875rem;color:var(--%NS%bs-secondary-color);white-space:nowrap;border-bottom:2px solid transparent}.page-tab[_ngcontent-%COMP%]:hover{color:var(--%NS%bs-body-color)}.page-tab.active[_ngcontent-%COMP%]{font-weight:600;color:var(--%NS%bs-body-color);border-bottom-color:var(--%NS%bs-primary)}button.page-tab[_ngcontent-%COMP%]{background:none;border-width:0 0 2px}`,`.page-tab[_ngcontent-%COMP%]{display:inline-flex;gap:.375rem;align-items:center}.new-errors[_ngcontent-%COMP%]{width:.5rem;height:.5rem;background-color:var(--%NS%bs-danger);border-radius:50%}`],changeDetection:1})}return i})();var Pe=i=>({count:i});var It=(i,c)=>({on:i,total:c});var ct=(i,c)=>c.key;var dt=(i,c)=>c.Name;function Dt(i,c){if(i&1){let e=lz();eI(0,`
          `),Ru(1,`button`,20),np(`click`,function(){let o=$k(e).$implicit,l=LD();return Zk(l.applyPreset(o.modules))}),eI(2,`
            `),Ru(3,`b`),eI(4),cL(5,`translate`),Rv(),eI(6,`
            `),Ru(7,`span`,12),eI(8),Rv(),eI(9,`
          `),Rv(),eI(10,`
        `)}if(i&2){let e=c.$implicit,n=LD();NC(4),jv(uL(5,2,`tools.debug.preset.`+e.key)),NC(4),jv(n.presetModules(e.modules))}}function Bt(i,c){if(i&1&&(eI(0),Ru(1,`span`,26),eI(2),Rv(),eI(3,`
              `)),i&2){let e=c.item;Bv(`
                `,e.ZDeviceName||e._NwkId,` `),NC(2),Bv(`· `,e._NwkId)}}function Vt(i,c){if(i&1){let e=lz();eI(0,`
            `),Ru(1,`div`,27),eI(2,`
              `),Ru(3,`input`,28),_O(),lI(`ngModelChange`,function(o){$k(e);let l=LD(3);return Vz(l.values[l.strictMatching],o)||(l.values[l.strictMatching]=o),Zk(o)}),Rv(),eI(4,`
              `),Ju(5,`label`,29),eI(6,`
              `),Ru(7,`small`,30),eI(8),cL(9,`translate`),Ru(10,`span`,25),eI(11),Rv()(),eI(12,`
            `),Rv(),eI(13,`
          `)}if(i&2){let e=LD(3);NC(3),Pv(`disabled`,!e.matching.length),sI(`ngModel`,e.values[e.strictMatching]),LO(),NC(5),Bv(``,uL(9,4,`tools.debug.strict.hint`),`
                `),NC(3),jv(e.strictMatching)}}function zt(i,c){if(i&1){let e=lz();eI(0,`
          `),Ru(1,`div`,21),eI(2,`
            `),Ju(3,`label`,22),eI(4,`
            `),Ru(5,`ng-select`,23),cL(6,`translate`),_O(),np(`ngModelChange`,function(o){$k(e);let l=LD(2);return Zk(l.setMatching(o))}),eI(7,`
              `),ID(8,Bt,4,2,`ng-template`,24),eI(9,`
            `),Rv(),eI(10,`
            `),Ru(11,`small`,12),eI(12),cL(13,`translate`),Ru(14,`span`,25),eI(15,`MatchingNwkId`),Rv()(),eI(16,`
          `),Rv(),eI(17,`
          `),xD(18,Vt,14,6)}if(i&2){let e=LD(2);NC(5),Pv(`items`,e.devices)(`multiple`,!0)(`ngModel`,e.matching)(`placeholder`,uL(6,6,`tools.debug.devices.all`)),LO(),NC(7),Bv(``,uL(13,8,`tools.debug.devices.hint`),` `),NC(6),MD(e.strictMatching in e.values?18:-1)}}function Ft(i,c){i&1&&(eI(0,`
                `),Ju(1,`span`,35),eI(2,`
              `))}function Rt(i,c){if(i&1){let e=lz();eI(0,`
          `),Ru(1,`div`,31),eI(2,`
            `),Ru(3,`label`,32),eI(4),cL(5,`translate`),xD(6,Ft,3,0),Ru(7,`small`,33),eI(8),Rv(),eI(9,`
            `),Rv(),eI(10,`
            `),Ru(11,`input`,34),_O(),lI(`ngModelChange`,function(o){$k(e);let l=LD().$implicit,m=LD();return Vz(m.values[l.Name],o)||(m.values[l.Name]=o),Zk(o)}),Rv(),eI(12,`
          `),Rv(),eI(13,`
        `)}if(i&2){let e=LD().$implicit,n=LD();NC(3),Pv(`for`,`debug-`+e.Name),NC(),Bv(`
              `,uL(5,6,`tools.debug.limit.`+e.Name),`
              `),NC(2),MD(n.restartNeeded(e)?6:-1),NC(2),jv(e.Name),NC(3),Pv(`id`,`debug-`+e.Name),sI(`ngModel`,n.values[e.Name]),LO()}}function At(i,c){if(i&1&&(eI(0,`
        `),xD(1,zt,19,10)(2,Rt,14,8)),i&2){let e=c.$implicit;NC(),MD(e.Name===`MatchingNwkId`?1:2)}}function Wt(i,c){if(i&1&&(eI(0,`
                  `),Ru(1,`small`,33),eI(2),Rv(),eI(3,`
                `)),i&2){let e=LD().$implicit;NC(2),jv(e.Name)}}function $t(i,c){if(i&1){let e=lz();eI(0,`
            `),Ru(1,`div`,37),eI(2,`
              `),Ru(3,`input`,38),_O(),lI(`ngModelChange`,function(o){let l=$k(e).$implicit,m=LD(3);return Vz(m.values[l.Name],o)||(m.values[l.Name]=o),Zk(o)}),Rv(),eI(4,`
              `),Ru(5,`label`,39),eI(6),xD(7,Wt,4,1),Rv(),eI(8,`
            `),Rv(),eI(9,`
          `)}if(i&2){let e=c.$implicit,n=LD(3);NC(),WD(`on`,n.values[e.Name]),NC(2),Pv(`id`,`debug-`+e.Name),sI(`ngModel`,n.values[e.Name]),LO(),NC(2),Pv(`for`,`debug-`+e.Name),NC(),Bv(`
                `,n.label(e),`
                `),NC(),MD(n.label(e)!==e.Name?7:-1)}}function Lt(i,c){if(i&1&&(eI(0,`
        `),Ru(1,`div`,36),eI(2,`
          `),Ru(3,`h3`),eI(4),cL(5,`translate`),Ru(6,`span`,12),eI(7),cL(8,`translate`),Rv(),eI(9,`
          `),Rv(),eI(10,`
          `),PD(11,$t,10,7,null,null,dt),Rv(),eI(13,`
      `)),i&2){let e=LD().$implicit,n=LD();NC(4),Bv(`
            `,uL(5,2,`tools.debug.cat.`+e.key),`
            `),NC(3),jv(pL(8,4,`tools.debug.cat.count`,tL(7,It,n.onIn(e),e.settings.length))),NC(4),RD(n.shown(e))}}function Zt(i,c){if(i&1&&(eI(0,`
      `),xD(1,Lt,14,10)),i&2){let e=c.$implicit,n=LD();NC(),MD(n.shown(e).length?1:-1)}}function Ht(i,c){if(i&1){let e=lz();eI(0,`
      `),Ru(1,`button`,40),np(`click`,function(){$k(e);let o=LD();return Zk(o.discard())}),eI(2),cL(3,`translate`),Rv(),eI(4,`
    `)}i&2&&(NC(2),Bv(`
        `,uL(3,1,`tools.bind.discard`),`
      `))}var Jt=[{key:`options`,modules:[`enablePluginLogging`,`logDeviceUpdate`,`logThreadName`,`ZigpyDefaultLoggingInfo`,`trackTransportError`,`trackZclClustersIn`,`trackZclClustersOut`,`trackZdpClustersIn`,`trackZdpClustersOut`,`showTimeOutMsg`,`enableStructuredDeviceTrace`]},{key:`devices`,modules:[`Pairing`,`DeviceAnnoucement`,`WidgetCreation`,`Widget`,`WidgetUpdate`,`WidgetLevel3`,`WidgetReset`,`DeviceParameter`,`Database`,`Heartbeat`,`ReadAttributes`,`ReadAttributeMaxAttributes`,`WriteAttributes`,`ConfigureReporting`,`Binding`,`BatteryManagement`,`CustomDevicePolling`,`PollControl`,`Groups`,`GreenPower`,`Scene`,`OTA`,`z4dCertifiedDevices`]},{key:`messages`,modules:[`Cluster`,`ZclClusters`,`zclCommand`,`zclDecoder`,`zclDefaultResponse`,`zdpCommand`,`zdpDecoder`,`inRawAPS`,`outRawAPS`,`Command`,`BasicOutput`,`Input`,`IAS`,`IAS_ACE`,`Temperature`,`Humidity`,`Barometer`,`Illuminance`,`Occupancy`,`Electric`,`Flow`,`Thermostats`,`thermoSettings`,`thermoUISettings`,`iasSettings`,`occupancySettings`,`onoffSettings`,`tuyaSettings`]},{key:`radio`,modules:[`Transport`,`Transport8000`,`Transport8002`,`Transport8011`,`Transport8012`,`TransportError`,`TransportFrwder`,`TransportPluginEncoder`,`TransportProto`,`TransportRder`,`TransportSerial`,`TransportTcpip`,`TransportWrter`,`TransportZigpy`,`TransportZigpyStack`,`Zigpy`,`ZigpyZNP`,`ZigpyEZSP`,`ZigpydeCONZ`,`ZigpyBLZ`,`ZigpyZigate`,`ZigpyTopology`,`ZigpyReactTime`,`ZiGateReactTime`,`ThreadCommunication`,`ThreadDomoticz`,`ThreadForwarder`,`ThreadWriter`,`coordinatorCmd`,`zigateCommand`,`PDM`,`PiZigate`,`NXPExtendedErrorCode`,`NetworkEnergy`,`NetworkMap`]},{key:`manufacturers`,modules:[`CasaIA`,`Chameleon`,`Danfoss`,`Enki`,`GammaTroniques`,`Gledopto`,`Heiman`,`Ikea`,`Legrand`,`Livolo`,`Lumi`,`Namron`,`Orvibo`,`Philips`,`Pluzzy`,`Profalux`,`Schneider`,`Sonoff`,`Sunricher`,`Tuya`,`Tuya0601`,`TuyaTS011F`,`ZLinky`,`ZosungIR`]},{key:`plugin`,modules:[`Plugin`,`PluginTools`,`AbstractDz`,`DZapi`,`DNS`,`ListImportedModules`,`Matomo`,`MemoryLeak`,`StopProcess`,`TimeServer`,`WebServer`,`WebUIReactTime`]}];var Qt=[{key:`pairing`,modules:[`Pairing`,`DeviceAnnoucement`,`WidgetCreation`,`Binding`,`ConfigureReporting`]},{key:`update`,modules:[`Heartbeat`,`Input`,`zclDecoder`,`ReadAttributes`,`WidgetUpdate`]},{key:`radio`,modules:[`TransportZigpy`,`Zigpy`,`ZigpyZNP`,`ZigpyEZSP`,`ZigpydeCONZ`,`ZigpyBLZ`]},{key:`ota`,modules:[`OTA`]}];var Gt=[`MatchingNwkId`,`LQIthreshold`,`loggingBackupCount`,`loggingMaxMegaBytes`];var Ut=new Intl.Collator(`en`,{sensitivity:`base`,numeric:!0});var pt=(()=>{class i{apiService;headerService;toastr;translate;tabs;settings=[];categories=[];values={};devices=[];matching=[];search=``;saving=!1;presets=Qt;strictMatching=ge;initial={};defaults={};constructor(e,n,o,l){this.apiService=e,this.headerService=n,this.toastr=o,this.translate=l}ngOnInit(){this.load(),this.apiService.getZDeviceName().subscribe(e=>{this.devices=(e??[]).sort((n,o)=>(n.ZDeviceName||n._NwkId).localeCompare(o.ZDeviceName||o._NwkId))})}get enabled(){return this.categories.flatMap(e=>e.settings.filter(n=>this.values[n.Name]).map(n=>n.Name))}get changes(){return this.settings.map(e=>e.Name).filter(e=>String(this.values[e])!==String(this.initial[e]))}get limits(){return Gt.map(e=>this.settings.find(n=>n.Name===e)).filter(e=>!!e)}shown(e){let n=this.search.trim().toLowerCase();return n?e.settings.filter(o=>o.Name.toLowerCase().includes(n)||this.label(o).toLowerCase().includes(n)):e.settings}onIn(e){return e.settings.filter(n=>this.values[n.Name]).length}label(e){return this.translate.instant(e.Name)}applyPreset(e){e.filter(n=>n in this.values).forEach(n=>this.values[n]=!0)}presetModules(e){return e.filter(n=>n in this.values).join(`, `)}get resettable(){return this.categories.flatMap(e=>e.settings.map(n=>n.Name)).concat(`MatchingNwkId`,ge).filter(e=>e in this.defaults)}get atDefaults(){return this.resettable.every(e=>String(this.values[e])===String(this.defaults[e]))}restoreDefaults(){this.resettable.forEach(e=>this.values[e]=this.defaults[e]),this.matching=oe(this.values.MatchingNwkId)}setMatching(e){this.matching=e??[],this.values.MatchingNwkId=this.matching.length?this.matching.join(`,`):me}restartNeeded(e){return!!e.restart_need}discard(){this.values=w({},this.initial),this.matching=oe(this.values.MatchingNwkId)}save(){let e={};this.changes.forEach(n=>{let o=this.values[n];e[n]={current:typeof o==`boolean`?o?1:0:o}}),this.saving=!0,this.apiService.putSettingsDebug(e).subscribe({next:()=>{this.saving=!1,this.toastr.success(this.translate.instant(`api.global.succes.saved.notify`)),this.load(),this.tabs?.refreshDebug(),this.apiService.getRestartNeeded().subscribe(n=>{n?.RestartNeeded>0&&(this.headerService.setRestart(!0),this.toastr.warning(this.translate.instant(`tools.debug.restart`)))})},error:()=>this.saving=!1})}load(){this.apiService.getSettingsDebug().subscribe(e=>{this.settings=we(e),this.initial={},this.defaults={},this.settings.forEach(m=>{this.initial[m.Name]=ie(m),this.defaults[m.Name]=ue(m,m.default_value)}),this.values=w({},this.initial),this.matching=oe(this.values.MatchingNwkId);let n=ye(this.settings),o=/* @__PURE__ */ new Set;this.categories=Jt.map(m=>{let x=m.modules.map(C=>n.find(M=>M.Name===C)).filter(C=>!!C);return x.forEach(C=>o.add(C.Name)),{key:m.key,settings:x}});let l=n.filter(m=>!o.has(m.Name));this.categories.push({key:`libraries`,settings:l.filter(m=>m.Name.startsWith(`Python/`))}),this.categories.push({key:`other`,settings:l.filter(m=>!m.Name.startsWith(`Python/`))}),this.categories=this.categories.filter(m=>m.settings.length),this.categories.forEach(m=>m.settings.sort((x,C)=>Ut.compare(x.Name,C.Name)))})}static ɵfac=function(n){return new(n||i)(He(ate),He(R$1),He(ux),He(oo))};static ɵcmp=Zu({type:i,selectors:[[`app-debug-settings`]],viewQuery:function(n,o){if(n&1&&FD(U,5),n&2){let l;zv(l=Lv())&&(o.tabs=l.first)}},standalone:!1,decls:75,vars:31,consts:[[`active`,`debug`],[1,`top`],[1,`card`],[1,`card-body`],[`translate`,`tools.debug.presets.title`,1,`card-title`],[`translate`,`tools.debug.presets.hint`,1,`hint`],[1,`presets`],[`translate`,`tools.debug.limits.title`,1,`card-title`],[`translate`,`tools.debug.limits.hint`,1,`hint`],[1,`card`,`modules`],[1,`modules-head`],[`translate`,`tools.debug.modules.title`,1,`card-title`],[1,`hint`],[1,`head-tools`],[`type`,`search`,1,`form-control`,3,`ngModelChange`,`ngModel`,`placeholder`],[`type`,`button`,1,`btn`,`btn-link`,3,`click`,`disabled`],[1,`categories`],[1,`save-bar`],[1,`hint`,`flex-grow-1`],[`type`,`button`,1,`btn`,`btn-primary`,3,`click`,`disabled`],[`type`,`button`,1,`preset`,3,`click`],[1,`field`],[`for`,`debug-devices`,`translate`,`tools.debug.devices`],[`labelForId`,`debug-devices`,`bindLabel`,`ZDeviceName`,`bindValue`,`_NwkId`,3,`ngModelChange`,`items`,`multiple`,`ngModel`,`placeholder`],[`ng-option-tmp`,``],[1,`font-monospace`],[1,`text-body-secondary`],[1,`form-check`,`form-switch`,`strict`],[`type`,`checkbox`,`role`,`switch`,`id`,`debug-strict`,`aria-describedby`,`debug-strict-hint`,1,`form-check-input`,3,`ngModelChange`,`disabled`,`ngModel`],[`for`,`debug-strict`,`translate`,`tools.debug.strict`,1,`form-check-label`],[`id`,`debug-strict-hint`,1,`hint`,`d-block`],[1,`field`,`field-inline`],[3,`for`],[1,`hint`,`d-block`,`font-monospace`],[`type`,`number`,`min`,`0`,1,`form-control`,`narrow`,3,`ngModelChange`,`id`,`ngModel`],[`translate`,`tools.debug.restarttag`,1,`tag`],[1,`category`],[1,`form-check`,`form-switch`,`toggle`],[`type`,`checkbox`,`role`,`switch`,1,`form-check-input`,3,`ngModelChange`,`id`,`ngModel`],[1,`form-check-label`,3,`for`],[`type`,`button`,1,`btn`,`btn-outline-secondary`,3,`click`]],template:function(n,o){n&1&&(Ju(0,`app-tools-tabs`,0),eI(1,`

`),Ru(2,`div`,1),eI(3,`
  `),Ru(4,`section`,2),eI(5,`
    `),Ru(6,`div`,3),eI(7,`
      `),Ju(8,`h2`,4),eI(9,`
      `),Ju(10,`p`,5),eI(11,`
      `),Ru(12,`div`,6),eI(13,`
        `),PD(14,Dt,11,4,null,null,ct),Rv(),eI(16,`
    `),Rv(),eI(17,`
  `),Rv(),eI(18,`

  `),Ru(19,`section`,2),eI(20,`
    `),Ru(21,`div`,3),eI(22,`
      `),Ju(23,`h2`,7),eI(24,`
      `),Ju(25,`p`,8),eI(26,`
      `),PD(27,At,3,1,null,null,dt),Rv(),eI(29,`
  `),Rv(),eI(30,`
`),Rv(),eI(31,`

`),Ru(32,`section`,9),eI(33,`
  `),Ru(34,`div`,10),eI(35,`
    `),Ru(36,`div`),eI(37,`
      `),Ju(38,`h2`,11),eI(39,`
      `),Ru(40,`span`,12),eI(41),cL(42,`translate`),Rv(),eI(43,`
    `),Rv(),eI(44,`
    `),Ru(45,`div`,13),eI(46,`
      `),Ru(47,`input`,14),cL(48,`translate`),cL(49,`translate`),_O(),lI(`ngModelChange`,function(m){return Vz(o.search,m)||(o.search=m),m}),Rv(),eI(50,`
      `),Ru(51,`button`,15),np(`click`,function(){return o.restoreDefaults()}),eI(52),cL(53,`translate`),Rv(),eI(54,`
    `),Rv(),eI(55,`
  `),Rv(),eI(56,`

  `),Ru(57,`div`,16),eI(58,`
    `),PD(59,Zt,2,1,null,null,ct),Rv(),eI(61,`

  `),Ru(62,`div`,17),eI(63,`
    `),Ru(64,`span`,18),eI(65),cL(66,`translate`),Rv(),eI(67,`
    `),xD(68,Ht,5,3),Ru(69,`button`,19),np(`click`,function(){return o.save()}),eI(70),cL(71,`translate`),Rv(),eI(72,`
  `),Rv(),eI(73,`
`),Rv(),eI(74,`
`)),n&2&&(NC(14),RD(o.presets),NC(13),RD(o.limits),NC(14),jv(pL(42,10,`tools.debug.modules.on`,eL(25,Pe,o.enabled.length))),NC(6),sI(`ngModel`,o.search),Pv(`placeholder`,uL(48,13,`tools.debug.search`)),Qu(`aria-label`,uL(49,15,`tools.debug.search`)),LO(),NC(4),Pv(`disabled`,o.atDefaults),NC(),Bv(`
        `,uL(53,17,`tools.debug.defaults`),`
      `),NC(7),RD(o.categories),NC(6),jv(pL(66,19,`tools.debug.changes`,eL(27,Pe,o.changes.length))),NC(3),MD(o.changes.length?68:-1),NC(),Pv(`disabled`,!o.changes.length||o.saving),NC(),Bv(`
      `,pL(71,22,`tools.bind.save`,eL(29,Pe,o.changes.length)),`
    `))},dependencies:[wp,Ef,zg,Zo,bf,bo,YS,Hu,JJ,U,e9],styles:[`.top[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:1.25rem;margin-bottom:1.25rem}.top[_ngcontent-%COMP%] > .card[_ngcontent-%COMP%]{flex:1 1 22rem;min-width:0}.card-title[_ngcontent-%COMP%]{margin-bottom:.25rem;font-size:1rem;font-weight:600}.hint[_ngcontent-%COMP%]{font-size:.8125rem;color:var(--%NS%bs-secondary-color)}.presets[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.75rem}.preset[_ngcontent-%COMP%]{display:flex;flex:1 1 13rem;flex-direction:column;gap:.125rem;align-items:flex-start;min-height:2.75rem;padding:.625rem .75rem;color:var(--%NS%bs-body-color);text-align:left;background:var(--%NS%bs-body-bg);border:1px solid var(--%NS%bs-border-color);border-radius:var(--%NS%bs-border-radius-lg)}.preset[_ngcontent-%COMP%]:hover{border-color:var(--%NS%bs-primary)}.preset[_ngcontent-%COMP%]   b[_ngcontent-%COMP%]{font-size:.875rem}.preset[_ngcontent-%COMP%]   .hint[_ngcontent-%COMP%]{font-size:.75rem}.field[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:.25rem;margin-top:.75rem}.field[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{font-size:.875rem;font-weight:600}.field-inline[_ngcontent-%COMP%]{flex-flow:row wrap;gap:.5rem 1rem;align-items:center;justify-content:space-between}.field-inline[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{flex:1 1 12rem}.strict[_ngcontent-%COMP%]{margin-top:.75rem;font-size:.875rem}.narrow[_ngcontent-%COMP%]{width:7rem}.tag[_ngcontent-%COMP%]{padding:0 .5rem;font-size:.6875rem;font-weight:600;color:var(--%NS%bs-warning-text-emphasis);background-color:var(--%NS%bs-warning-bg-subtle);border-radius:999px}.modules-head[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.75rem 1rem;align-items:center;justify-content:space-between;padding:1rem 1rem .75rem;border-bottom:1px solid var(--%NS%bs-border-color-translucent)}.head-tools[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem;align-items:center}.head-tools[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%]{width:16rem}.categories[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:1rem 1.5rem;padding:1rem}.category[_ngcontent-%COMP%]{flex:1 1 15rem;min-width:0}.category[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{display:flex;gap:.5rem;align-items:baseline;justify-content:space-between;margin-bottom:.375rem;font-size:.875rem;font-weight:600}.category[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]   .hint[_ngcontent-%COMP%]{font-size:.75rem;font-weight:400}.toggle[_ngcontent-%COMP%]{min-height:1.875rem;margin:0;padding:.25rem .5rem .25rem 2.75rem;font-size:.8125rem;border-radius:var(--%NS%bs-border-radius)}.toggle.on[_ngcontent-%COMP%]{background-color:var(--%NS%bs-primary-bg-subtle)}.toggle.on[_ngcontent-%COMP%]   .form-check-label[_ngcontent-%COMP%]{font-weight:600}.save-bar[_ngcontent-%COMP%]{position:sticky;bottom:var(--%NS%z4d-status-bar-height, 0);z-index:1;display:flex;flex-wrap:wrap;gap:.5rem .75rem;align-items:center;padding:.75rem 1rem;background-color:var(--%NS%bs-body-bg);border-top:1px solid var(--%NS%bs-border-color-translucent);border-radius:0 0 var(--%NS%bs-border-radius) var(--%NS%bs-border-radius)}`],changeDetection:1})}return i})();var qt=/* @__PURE__ */ new Set([`password`,`username`,`mode5`,`webusername`,`webpassword`,`network key`,`security_key`]);var mt=`[removed]`;function R(i){if(Array.isArray(i))return i.map(c=>R(c));if(i&&typeof i==`object`){let c={};return Object.keys(i).forEach(e=>{c[e]=qt.has(e.toLowerCase())?mt:R(i[e])}),c}return typeof i==`string`?i.replace(/(\w+:\/\/)[^/@\s]+@/g,`$1${mt}@`):i}function gt(i,c){let e=Number(i?.Duration??0),n=Number(i?.Starttime??0);return e===255?!0:e>0&&c<n+e}var Kt=[`detail`];var Yt=[`clearModal`];var Xt=i=>({date:i});function en(i,c){if(i&1&&(eI(0,`
      `),Ru(1,`option`,11),eI(2),Rv(),eI(3,`
    `)),i&2){let e=c.$implicit;NC(),Pv(`value`,e),NC(),jv(e)}}function tn(i,c){i&1&&(eI(0,`
  `),Ru(1,`section`,12),eI(2,`
    `),Ju(3,`div`,13),eI(4,`
  `),Rv(),eI(5,`
`))}function nn(i,c){if(i&1&&(eI(0),cL(1,`date`),cL(2,`translate`)),i&2){let e=LD(2).$implicit;Bv(`
                `,pL(2,4,`tools.errors.started`,eL(7,Xt,pL(1,1,e.start*1e3,`dd/MM HH:mm`))),`
              `)}}function on(i,c){i&1&&(eI(0),cL(1,`translate`)),i&2&&Bv(`
                `,uL(1,1,`tools.errors.earlier`),`
              `)}function rn(i,c){if(i&1&&(eI(0,`
                  `),Ru(1,`span`,20),eI(2),Rv(),eI(3,`
                `)),i&2){let e=LD().$implicit;NC(2),jv(e.code)}}function an(i,c){if(i&1&&(eI(0,`
                `),Ru(1,`span`,19),eI(2),Rv(),eI(3,`
              `)),i&2){let e=LD().$implicit;NC(2),nI(``,e.device?.name||e.nwkid,` · `,e.nwkid)}}function sn(i,c){if(i&1){let e=lz();eI(0,`
            `),Ru(1,`button`,18),np(`click`,function(){let o=$k(e).$implicit,l=LD(2).$implicit,m=LD(2);return Zk(m.select(l,o))}),eI(2,`
              `),Ru(3,`span`,19),eI(4,`
                `),Ru(5,`span`),eI(6),cL(7,`date`),Rv(),eI(8,`
                `),xD(9,rn,4,1),Rv(),eI(10,`
              `),Ru(11,`b`),eI(12),Rv(),eI(13,`
              `),xD(14,an,4,2),Rv(),eI(15,`
          `)}if(i&2){let e=c.$implicit,n=LD(4);NC(),WD(`active`,n.selected===e),Qu(`aria-current`,n.selected===e?`true`:null),NC(5),nI(``,pL(7,8,e.time*1e3,`dd/MM HH:mm:ss`),` · `,e.module),NC(3),MD(e.code?9:-1),NC(3),jv(e.message),NC(2),MD(e.nwkid?14:-1)}}function ln(i,c){if(i&1&&(eI(0,`
          `),Ru(1,`div`,17),eI(2,`
            `),Ru(3,`b`),eI(4,`
              `),xD(5,nn,3,9)(6,on,2,3),Rv(),eI(7,`
            `),Ru(8,`span`),eI(9),Rv(),eI(10,`
          `),Rv(),eI(11,`
          `),PD(12,sn,16,11,null,null,tz)),i&2){let e=LD().$implicit,n=LD(2);NC(5),MD(e.start?5:6),NC(4),nI(``,e.plugin,` · `,n.shown(e).length),NC(3),RD(n.shown(e))}}function cn(i,c){if(i&1&&(eI(0,`
        `),xD(1,ln,14,3)),i&2){let e=c.$implicit,n=LD(2);NC(),MD(n.shown(e).length?1:-1)}}function dn(i,c){if(i&1&&(eI(0,`
            `),Ru(1,`span`,20),eI(2),Rv(),eI(3,`
          `)),i&2){let e=LD();NC(2),jv(e.code)}}function pn(i,c){if(i&1&&(eI(0,`
                `),Ju(1,`dt`,34),eI(2,`
                `),Ru(3,`dd`),eI(4),Rv(),eI(5,`
              `)),i&2){let e=LD(2);NC(4),jv(e.device.name)}}function mn(i,c){if(i&1&&(eI(0,`
                `),Ju(1,`dt`,35),eI(2,`
                `),Ru(3,`dd`),eI(4),Rv(),eI(5,`
              `)),i&2){let e=LD(2);NC(4),jv(e.device.model)}}function gn(i,c){if(i&1&&(eI(0,`
          `),Ru(1,`div`,24),eI(2,`
            `),Ju(3,`h3`,33),eI(4,`
            `),Ru(5,`dl`,26),eI(6,`
              `),xD(7,pn,6,1),Ru(8,`dt`),eI(9,`NwkId`),Rv(),eI(10,`
              `),Ru(11,`dd`,23),eI(12),Rv(),eI(13,`
              `),xD(14,mn,6,1),Rv(),eI(15,`
          `),Rv(),eI(16,`
        `)),i&2){let e=LD();NC(7),MD(e.device?.name?7:-1),NC(5),jv(e.nwkid),NC(2),MD(e.device?.model?14:-1)}}function un(i,c){if(i&1&&(eI(0,`
          `),Ru(1,`div`,24),eI(2,`
            `),Ju(3,`h3`,36),eI(4,`
            `),Ru(5,`pre`,37),eI(6),Rv(),eI(7,`
          `),Rv(),eI(8,`
        `)),i&2){let e=LD(),n=LD(2);NC(6),jv(n.contextText(e))}}function xn(i,c){if(i&1){let e=lz();eI(0,`
        `),Ru(1,`div`,21),eI(2,`
          `),xD(3,dn,4,1),Ru(4,`h2`),eI(5),Rv(),eI(6,`
          `),Ru(7,`p`,22),eI(8),cL(9,`date`),cL(10,`translate`),cL(11,`translate`),Ru(12,`span`,23),eI(13),Rv(),eI(14,`
          `),Rv(),eI(15,`
        `),Rv(),eI(16,`
        `),xD(17,gn,17,3),Ru(18,`div`,24),eI(19,`
          `),Ju(20,`h3`,25),eI(21,`
          `),Ru(22,`dl`,26),eI(23,`
            `),Ju(24,`dt`,27),eI(25,`
            `),Ru(26,`dd`),eI(27),Rv(),eI(28,`
            `),Ju(29,`dt`,28),eI(30,`
            `),Ru(31,`dd`),eI(32),cL(33,`translate`),Rv(),eI(34,`
            `),Ju(35,`dt`,29),eI(36,`
            `),Ru(37,`dd`),eI(38),Rv(),eI(39,`
            `),Ju(40,`dt`,30),eI(41,`
            `),Ru(42,`dd`),eI(43),Rv(),eI(44,`
          `),Rv(),eI(45,`
        `),Rv(),eI(46,`
        `),xD(47,un,9,1),Ru(48,`div`,31),eI(49,`
          `),Ru(50,`button`,32),np(`click`,function(){$k(e);let o=LD(2);return Zk(o.copyIssue())}),eI(51),cL(52,`translate`),Rv(),eI(53,`
        `),Rv(),eI(54,`
      `)}if(i&2){let e=c,n=LD(2);NC(3),MD(e.code?3:-1),NC(2),jv(e.message),NC(3),rI(`
            `,pL(9,14,e.time*1e3,`dd/MM/yyyy HH:mm:ss`),` · `,uL(10,17,`tools.errors.modulelabel`),`
            `,e.module,` · `,uL(11,19,`tools.errors.thread`),`
            `),NC(5),jv(e.thread),NC(4),MD(e.nwkid?17:-1),NC(10),jv(e.health||`—`),NC(5),jv(uL(33,21,e.pairingOpen?`tools.errors.yes`:`tools.errors.no`)),NC(6),jv(n.selectedSession?.plugin||`—`),NC(5),jv(n.selectedSession?.firmware||`—`),NC(4),MD(e.context?47:-1),NC(4),Bv(`
            `,uL(52,23,`tools.errors.copy`),`
          `)}}function _n(i,c){i&1&&(eI(0,`
        `),Ju(1,`div`,38),eI(2,`
      `))}function fn(i,c){if(i&1&&(eI(0,`
  `),Ru(1,`div`,14),eI(2,`
    `),Ru(3,`nav`,15),cL(4,`translate`),eI(5,`
      `),PD(6,cn,2,1,null,null,tz),Rv(),eI(8,`

    `),Ru(9,`section`,16,1),eI(11,`
      `),xD(12,xn,55,25)(13,_n,3,0),Rv(),eI(14,`
  `),Rv(),eI(15,`
`)),i&2){let e,n=LD();NC(3),Qu(`aria-label`,uL(4,2,`tools.tabs.errors`)),NC(3),RD(n.sessions),NC(6),MD((e=n.selected)?12:13,e)}}function vn(i,c){if(i&1){let e=lz();eI(0,`
  `),Ru(1,`div`,39),eI(2,`
    `),Ju(3,`h4`,40),eI(4,`
    `),Ru(5,`button`,41),np(`click`,function(){let o=$k(e).$implicit;return Zk(o.dismiss(`cross`))}),Rv(),eI(6,`
  `),Rv(),eI(7,`
  `),Ju(8,`div`,42),eI(9,`
  `),Ru(10,`div`,43),eI(11,`
    `),Ru(12,`button`,8),np(`click`,function(){let o=$k(e).$implicit;return Zk(o.dismiss(`cancel`))}),eI(13),cL(14,`translate`),Rv(),eI(15,`
    `),Ru(16,`button`,44),np(`click`,function(){let o=$k(e).$implicit;return Zk(o.close(`clear`))}),eI(17),cL(18,`translate`),Rv(),eI(19,`
  `),Rv(),eI(20,`
`)}i&2&&(NC(13),Bv(`
      `,uL(14,2,`tools.bind.cancel`),`
    `),NC(4),Bv(`
      `,uL(18,4,`tools.errors.clear.confirm`),`
    `))}var ut=(()=>{class i{apiService;clipboard;headerService;modalService;fileSaverService;toastr;translate;detailRef;clearModal;sessions=[];raw=null;loaded=!1;search=``;module=``;selected=null;selectedSession=null;constructor(e,n,o,l,m,x,C){this.apiService=e,this.clipboard=n,this.headerService=o,this.modalService=l,this.fileSaverService=m,this.toastr=x,this.translate=C}ngOnInit(){this.load()}get modules(){return[...new Set(this.sessions.flatMap(e=>e.errors.map(n=>n.module)))].filter(e=>e).sort()}get count(){return this.sessions.reduce((e,n)=>e+n.errors.length,0)}shown(e){let n=this.search.trim().toLowerCase();return e.errors.filter(o=>(!this.module||o.module===this.module)&&(!n||[o.message,o.module,o.nwkid,o.code,o.device?.name,o.device?.model].some(l=>l?.toLowerCase().includes(n))))}select(e,n){this.selected=n,this.selectedSession=e,setTimeout(()=>{let o=this.detailRef?.nativeElement;o&&o.getBoundingClientRect().top>window.innerHeight&&o.scrollIntoView({behavior:`smooth`,block:`start`})})}load(){this.apiService.getLogErrorHistory().subscribe(e=>{this.raw=e,this.sessions=this.parse(e),this.loaded=!0,this.headerService.setError(!1);let n=this.sessions.find(o=>o.errors.length);n&&!this.selected&&this.select(n,n.errors[0])})}download(){let e=new Blob([JSON.stringify(R(this.raw??{}),null,2)],{type:this.fileSaverService.genType(`z4d-errors.json`)});this.fileSaverService.save(e,`z4d-errors.json`)}copyIssue(){let e=this.selected;if(!e)return;let n=this.selectedSession,o=[`**Error**: ${e.message}`,``,`- Time: ${(/* @__PURE__ */ new Date(e.time*1e3)).toISOString()}`,`- Module: ${e.module} (thread ${e.thread})`,e.code?`- Error code: ${e.code}`:null,e.nwkid?`- Device: ${e.nwkid}${e.device?` \xB7 ${e.device.model} \xB7 ${e.device.manufacturer}`:``}`:null,`- Plugin: ${n?.plugin||`?`} \xB7 coordinator firmware ${n?.firmware||`?`}`,`- Plugin health: ${e.health} \xB7 pairing open: ${e.pairingOpen?`yes`:`no`}`,e.context?[``,"```json",JSON.stringify(R(e.context),null,2),"```"].join(`
`):null].filter(l=>l!==null);this.clipboard.copy(o.join(`
`))?this.toastr.success(this.translate.instant(`tools.errors.copied`)):this.toastr.error(this.translate.instant(`tools.copy.failed`))}confirmClear(){this.modalService.open(this.clearModal,{ariaLabelledBy:`clear-title`}).result.then(()=>this.apiService.clearLogErrorHistory().subscribe(()=>{this.toastr.success(this.translate.instant(`tools.errors.cleared`)),this.selected=null,this.load()}),()=>{})}contextText(e){return typeof e.context==`string`?e.context:JSON.stringify(e.context,null,2)}parse(e){if(!e||typeof e!=`object`)return[];let n=o=>Object.keys(o).filter(l=>/^\d+$/.test(l)).map(l=>o[l]).filter(l=>l&&typeof l==`object`);return n(e).map(o=>({start:o.StartTime??null,plugin:o.PluginVersion??``,firmware:[o.FirmwareMajorVersion,o.FirmwareVersion].filter(l=>l).join(` `),errors:n(o).filter(l=>`message`in l).map(l=>this.entry(l)).sort((l,m)=>m.time-l.time)})).filter(o=>o.errors.length).sort((o,l)=>(l.start??l.errors[0].time)-(o.start??o.errors[0].time))}entry(e){let n=e.context??null,o=n&&typeof n==`object`?n[`Error code`]??null:null,l=e.DeviceInfos,m=e.Time??0;return{time:m,module:e.Module??``,thread:e.Thread??``,nwkid:e.nwkid??``,message:String(e.message??``),health:e.PluginHealth??``,pairingOpen:gt(e.PermitToJoin,m),code:o,context:n,device:l?{name:l.ZDeviceName??``,model:l.Model??``,manufacturer:l.Manufacturer??l.MacCapa??``}:null}}static ɵfac=function(n){return new(n||i)(He(ate),He(v),He(R$1),He(Y0),He(I),He(ux),He(oo))};static ɵcmp=Zu({type:i,selectors:[[`app-error`]],viewQuery:function(n,o){if(n&1&&FD(Kt,5)(Yt,5),n&2){let l;zv(l=Lv())&&(o.detailRef=l.first),zv(l=Lv())&&(o.clearModal=l.first)}},standalone:!1,decls:39,vars:26,consts:[[`clearModal`,``],[`detail`,``],[`active`,`error`],[1,`toolbar`],[`type`,`search`,1,`form-control`,`search`,3,`ngModelChange`,`ngModel`,`placeholder`],[1,`form-select`,`module`,3,`ngModelChange`,`ngModel`],[`value`,``],[1,`actions`],[`type`,`button`,1,`btn`,`btn-outline-secondary`,3,`click`],[`type`,`button`,1,`btn`,`btn-outline-secondary`,3,`click`,`disabled`],[`type`,`button`,1,`btn`,`btn-outline-danger`,3,`click`,`disabled`],[3,`value`],[1,`card`],[`translate`,`tools.errors.none`,1,`card-body`,`hint`],[1,`errors-layout`],[1,`card`,`list`],[1,`card`,`detail`],[1,`session`],[`type`,`button`,1,`entry`,3,`click`],[1,`meta`],[1,`code`],[1,`detail-head`],[1,`hint`,`m-0`],[1,`font-monospace`],[1,`detail-section`],[`translate`,`tools.errors.plugin`],[1,`facts`],[`translate`,`tools.errors.health`],[`translate`,`tools.errors.pairing`],[`translate`,`tools.errors.version`],[`translate`,`tools.errors.firmware`],[1,`detail-actions`],[`type`,`button`,1,`btn`,`btn-primary`,3,`click`],[`translate`,`tools.errors.device`],[`translate`,`tools.errors.name`],[`translate`,`admin.provisioning.field.model`],[`translate`,`tools.errors.context`],[1,`context`],[`translate`,`tools.errors.pick`,1,`card-body`,`hint`],[1,`modal-header`],[`id`,`clear-title`,`translate`,`tools.errors.clear.title`,1,`modal-title`],[`type`,`button`,`aria-label`,`Close`,1,`btn-close`,3,`click`],[`translate`,`tools.errors.clear.text`,1,`modal-body`],[1,`modal-footer`],[`type`,`button`,1,`btn`,`btn-danger`,3,`click`]],template:function(n,o){if(n&1){let l=lz();Ju(0,`app-tools-tabs`,2),eI(1,`

`),Ru(2,`div`,3),eI(3,`
  `),Ru(4,`input`,4),cL(5,`translate`),cL(6,`translate`),_O(),lI(`ngModelChange`,function(x){return $k(l),Vz(o.search,x)||(o.search=x),Zk(x)}),Rv(),eI(7,`
  `),Ru(8,`select`,5),cL(9,`translate`),_O(),lI(`ngModelChange`,function(x){return $k(l),Vz(o.module,x)||(o.module=x),Zk(x)}),eI(10,`
    `),Ru(11,`option`,6),eI(12),cL(13,`translate`),Rv(),eI(14,`
    `),PD(15,en,4,2,null,null,nz),Rv(),eI(17,`
  `),Ru(18,`div`,7),eI(19,`
    `),Ru(20,`button`,8),np(`click`,function(){return o.load()}),eI(21),cL(22,`translate`),Rv(),eI(23,`
    `),Ru(24,`button`,9),np(`click`,function(){return o.download()}),eI(25),cL(26,`translate`),Rv(),eI(27,`
    `),Ru(28,`button`,10),np(`click`,function(){return o.confirmClear()}),eI(29),cL(30,`translate`),Rv(),eI(31,`
  `),Rv(),eI(32,`
`),Rv(),eI(33,`

`),xD(34,tn,6,0)(35,fn,16,4),ID(36,vn,21,6,`ng-template`,null,0,hL),eI(38,`
`)}n&2&&(NC(4),sI(`ngModel`,o.search),Pv(`placeholder`,uL(5,12,`tools.errors.search`)),Qu(`aria-label`,uL(6,14,`tools.errors.search`)),LO(),NC(4),sI(`ngModel`,o.module),Qu(`aria-label`,uL(9,16,`tools.errors.module`)),LO(),NC(4),jv(uL(13,18,`tools.errors.allmodules`)),NC(3),RD(o.modules),NC(6),Bv(`
      `,uL(22,20,`tools.data.refresh`),`
    `),NC(3),Pv(`disabled`,!o.count),NC(),Bv(`
      `,uL(26,22,`tools.errors.download`),`
    `),NC(3),Pv(`disabled`,!o.count),NC(),Bv(`
      `,uL(30,24,`tools.errors.clear`),`
    `),NC(5),MD(o.loaded&&!o.count?34:35))},dependencies:[Zp,Qp,wp,Ur,Zo,bo,JJ,U,N1,e9],styles:[`.toolbar[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.625rem;align-items:center;margin-bottom:1rem}.search[_ngcontent-%COMP%]{flex:1 1 16rem;max-width:26rem}.module[_ngcontent-%COMP%]{width:auto;min-width:11rem}.actions[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem;margin-left:auto}.hint[_ngcontent-%COMP%]{font-size:.8125rem;color:var(--%NS%bs-secondary-color)}.errors-layout[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:1.25rem;align-items:flex-start}.list[_ngcontent-%COMP%]{flex:1 1 22rem;max-height:75vh;overflow-y:auto}@media(width>=992px){.list[_ngcontent-%COMP%]{max-width:30rem}}.session[_ngcontent-%COMP%]{position:sticky;top:0;display:flex;gap:.5rem;justify-content:space-between;padding:.5rem .875rem;font-size:.75rem;color:var(--%NS%bs-secondary-color);background-color:var(--%NS%bs-tertiary-bg);border-bottom:1px solid var(--%NS%bs-border-color)}.session[_ngcontent-%COMP%]   b[_ngcontent-%COMP%]{color:var(--%NS%bs-body-color)}.entry[_ngcontent-%COMP%]{display:block;width:100%;padding:.625rem .875rem;color:var(--%NS%bs-body-color);text-align:left;background:var(--%NS%bs-body-bg);border:0;border-bottom:1px solid var(--%NS%bs-border-color-translucent)}.entry[_ngcontent-%COMP%]   b[_ngcontent-%COMP%]{display:block;margin:.125rem 0;font-size:.8125rem;font-weight:600}.entry[_ngcontent-%COMP%]:hover{background-color:var(--%NS%bs-tertiary-bg)}.entry.active[_ngcontent-%COMP%]{background-color:var(--%NS%bs-primary-bg-subtle)}.entry.active[_ngcontent-%COMP%]   b[_ngcontent-%COMP%]{color:var(--%NS%bs-primary-text-emphasis)}.meta[_ngcontent-%COMP%]{display:flex;gap:.5rem;justify-content:space-between;font-size:.75rem;color:var(--%NS%bs-secondary-color)}.code[_ngcontent-%COMP%]{display:inline-block;padding:0 .375rem;font-family:var(--%NS%bs-font-monospace);font-size:.75rem;color:var(--%NS%bs-danger-text-emphasis);background-color:var(--%NS%bs-danger-bg-subtle);border-radius:var(--%NS%bs-border-radius-sm)}.detail[_ngcontent-%COMP%]{flex:999 1 28rem;min-width:0}.detail-head[_ngcontent-%COMP%]{padding:1rem;border-bottom:1px solid var(--%NS%bs-border-color-translucent)}.detail-head[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{margin:.375rem 0 .25rem;font-size:1.125rem;font-weight:600;overflow-wrap:anywhere}.detail-section[_ngcontent-%COMP%]{padding:.875rem 1rem;border-bottom:1px solid var(--%NS%bs-border-color-translucent)}.detail-section[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{margin-bottom:.5rem;font-size:.75rem;font-weight:600;color:var(--%NS%bs-secondary-color);text-transform:uppercase;letter-spacing:.04em}.facts[_ngcontent-%COMP%]{display:grid;grid-template-columns:max-content auto;gap:.25rem 1.25rem;margin:0;font-size:.875rem}.facts[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%]{font-weight:400;color:var(--%NS%bs-secondary-color)}.facts[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%]{margin:0;overflow-wrap:anywhere}.context[_ngcontent-%COMP%]{max-height:16rem;margin:0;padding:.625rem .75rem;overflow:auto;font-size:.78rem;white-space:pre-wrap;background-color:var(--%NS%bs-tertiary-bg);border:1px solid var(--%NS%bs-border-color-translucent);border-radius:var(--%NS%bs-border-radius)}.detail-actions[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem;padding:.875rem 1rem}`],changeDetection:1})}return i})();var bn=[`TimeStamps`,`TimeStamp`,`Stamp`,`Time`,`StartTime`,`LastSeen`,`BatteryUpdateTime`,`TargetTime`,`BatteryPercentage_TimeStamp`,`BatteryVoltage_TimeStamp`,`PairingTime`];function xt(i,c){return bn.includes(i)&&c>0?new N1(`en-US`).transform(Number((c*1e3).toFixed(0)),`dd/MM/yyyy HH:mm:ss`):c}var hn=[`viewer`];var Cn=[`layout`];var Te=(i,c)=>c.key;function wn(i,c){if(i&1){let e=lz();eI(0,`
            `),Ru(1,`label`,15),eI(2,`
              `),Ru(3,`input`,16),np(`change`,function(){let o=$k(e).$implicit,l=LD();return Zk(l.toggleBundle(o.key))}),Rv(),eI(4,`
              `),Ru(5,`span`,17),eI(6),cL(7,`translate`),Rv(),eI(8,`
            `),Rv(),eI(9,`
          `)}if(i&2){let e=c.$implicit,n=LD();NC(3),Pv(`checked`,n.bundleSelected.has(e.key)),NC(3),jv(uL(7,2,`tools.data.`+e.key))}}function yn(i,c){i&1&&(eI(0,`
              `),Ju(1,`span`,18),eI(2,`
            `))}function Sn(i,c){if(i&1){let e=lz();eI(0,`
                  `),Ru(1,`div`,22),eI(2,`
                    `),Ru(3,`div`,23),eI(4,`
                      `),Ru(5,`b`),eI(6),cL(7,`translate`),Rv(),eI(8,`
                      `),Ru(9,`span`,24),eI(10),cL(11,`translate`),Rv(),eI(12,`
                    `),Rv(),eI(13,`
                    `),Ru(14,`div`,25),eI(15,`
                      `),Ru(16,`button`,26),np(`click`,function(){let o=$k(e).$implicit,l=LD(2);return Zk(l.view(o))}),eI(17),cL(18,`translate`),Rv(),eI(19,`
                      `),Ru(20,`button`,26),np(`click`,function(){let o=$k(e).$implicit,l=LD(2);return Zk(l.download(o))}),eI(21),cL(22,`translate`),Rv(),eI(23,`
                    `),Rv(),eI(24,`
                  `),Rv(),eI(25,`
                `)}if(i&2){let e=c.$implicit,n=LD(2);NC(),WD(`active`,n.viewed?.key===e.key),NC(5),jv(uL(7,6,`tools.data.`+e.key)),NC(4),jv(uL(11,8,`tools.data.`+e.key+`.hint`)),NC(7),Bv(`
                        `,uL(18,10,`tools.data.view`),`
                      `),NC(4),Bv(`
                        `,uL(22,12,`tools.data.download`),`
                      `)}}function Mn(i,c){if(i&1){let e=lz();eI(0,`
                  `),Ru(1,`div`,22),eI(2,`
                    `),Ru(3,`div`,23),eI(4,`
                      `),Ju(5,`b`,27),eI(6,`
                      `),Ru(7,`span`,24),eI(8),Rv(),eI(9,`
                    `),Rv(),eI(10,`
                    `),Ru(11,`div`,25),eI(12,`
                      `),Ru(13,`button`,26),np(`click`,function(){$k(e);let o=LD(2);return Zk(o.downloadLog())}),eI(14),cL(15,`translate`),Rv(),eI(16,`
                    `),Rv(),eI(17,`
                  `),Rv(),eI(18,`
                `)}if(i&2){let e=LD(2);NC(8),jv(e.logFile.Filename),NC(6),Bv(`
                        `,uL(15,2,`tools.data.download`),`
                      `)}}function Pn(i,c){if(i&1&&(eI(0,`
            `),Ru(1,`div`,19),eI(2,`
              `),Ru(3,`p`,20),eI(4),cL(5,`translate`),Rv(),eI(6,`
              `),Ru(7,`div`,21),eI(8,`
                `),PD(9,Sn,26,14,null,null,Te),xD(11,Mn,19,4),Rv(),eI(12,`
            `),Rv(),eI(13,`
          `)),i&2){let e=c.$implicit,n=LD();NC(),qD(`flex-basis`,n.groupBasis(e),`rem`),NC(3),jv(uL(5,4,`tools.data.group.`+e.key)),NC(5),RD(e.sources),NC(2),MD(e.key===`plugin`&&n.logFile?11:-1)}}function En(i,c){if(i&1&&(eI(0),cL(1,`date`)),i&2){let e=LD(2);Bv(`
              \xB7 `,pL(1,1,e.readAt,`HH:mm:ss`),`
            `)}}function Tn(i,c){i&1&&(eI(0,`
          `),Ju(1,`span`,37),eI(2,`
        `))}function On(i,c){if(i&1&&(eI(0,`
          `),Ju(1,`ngx-json-viewer`,38),eI(2,`
        `)),i&2){let e=LD(2);NC(),Pv(`json`,e.json)(`expanded`,!1)}}function kn(i,c){if(i&1){let e=lz();eI(0,`
    `),Ru(1,`div`,28),cL(2,`translate`),cL(3,`translate`),np(`pointerdown`,function(o){$k(e);let l=LD();return Zk(l.startResize(o))})(`pointermove`,function(o){$k(e);let l=LD();return Zk(l.resize(o))})(`pointerup`,function(o){$k(e);let l=LD();return Zk(l.endResize(o))})(`pointercancel`,function(o){$k(e);let l=LD();return Zk(l.endResize(o))})(`dblclick`,function(){$k(e);let o=LD();return Zk(o.resetWidth())})(`keydown`,function(o){$k(e);let l=LD();return Zk(l.resizeByKey(o))}),Rv(),eI(4,`
    `),Ru(5,`aside`,29,1),cL(7,`translate`),eI(8,`
      `),Ru(9,`div`,30),eI(10,`
        `),Ru(11,`div`),eI(12,`
          `),Ru(13,`h2`,31),eI(14),cL(15,`translate`),Rv(),eI(16,`
          `),Ru(17,`span`,32),eI(18),xD(19,En,2,4),Rv(),eI(20,`
        `),Rv(),eI(21,`
        `),Ru(22,`button`,33),cL(23,`translate`),np(`click`,function(){$k(e);let o=LD();return Zk(o.close())}),Rv(),eI(24,`
      `),Rv(),eI(25,`
      `),Ru(26,`div`,34),eI(27,`
        `),Ru(28,`button`,35),np(`click`,function(){$k(e);let o=LD();return Zk(o.copy())}),eI(29),cL(30,`translate`),Rv(),eI(31,`
        `),Ru(32,`button`,26),np(`click`,function(){$k(e);let o=LD();return Zk(o.download(o.viewed))}),eI(33),cL(34,`translate`),Rv(),eI(35,`
        `),Ru(36,`button`,35),np(`click`,function(){$k(e);let o=LD();return Zk(o.refresh())}),eI(37),cL(38,`translate`),Rv(),eI(39,`
      `),Rv(),eI(40,`
      `),Ru(41,`div`,36),eI(42,`
        `),xD(43,Tn,3,0)(44,On,3,2),Rv(),eI(45,`
    `),Rv(),eI(46,`
  `)}if(i&2){let e=LD();NC(),Pv(`title`,uL(2,16,`tools.data.resize`)),Qu(`aria-label`,uL(3,18,`tools.data.resize`))(`aria-valuenow`,e.viewerWidth),NC(4),qD(`--%NS%viewer-width`,e.viewerWidth?e.viewerWidth+`px`:null),Qu(`aria-label`,uL(7,20,`tools.data.`+e.viewed.key)),NC(9),jv(uL(15,22,`tools.data.`+e.viewed.key)),NC(4),Bv(`
            GET `,e.viewed.route,`
            `),NC(),MD(e.readAt&&!e.loading?19:-1),NC(3),Qu(`aria-label`,uL(23,24,`tools.data.close`)),NC(6),Pv(`disabled`,e.loading),NC(),Bv(`
          `,uL(30,26,`tools.data.copy`),`
        `),NC(4),Bv(`
          `,uL(34,28,`tools.data.download`),`
        `),NC(3),Pv(`disabled`,e.loading),NC(),Bv(`
          `,uL(38,30,`tools.data.refresh`),`
        `),NC(6),MD(e.loading?43:44)}}var _t=(()=>{class i{apiService;clipboard;headerService;fileSaverService;toastr;translate;viewerRef;layoutRef;logFile=null;groups=[];bundle=[];bundleSelected=/* @__PURE__ */ new Set([`infos`,`plugin-health`,`plugin-stat`,`coordinator`,`settings`,`errors`]);bundling=!1;viewed=null;json=null;readAt=null;loading=!1;viewerWidth=In();dragFrom=null;sources;constructor(e,n,o,l,m,x){this.apiService=e,this.clipboard=n,this.headerService=o,this.fileSaverService=l,this.toastr=m,this.translate=x}ngOnInit(){let e=this.apiService,n=(m,x,C)=>({key:m,route:x,load:C}),o=[n(`infos`,`/plugin`,()=>e.getPlugin()),n(`plugin-health`,`/plugin-health`,()=>e.getPluginhealth()),n(`plugin-stat`,`/plugin-stat`,()=>e.getPluginStats()),n(`settings`,`/setting`,()=>e.getSettings()),n(`domoticz-env`,`/domoticz-env`,()=>e.getDomoticzEnv()),n(`zdevice-raw`,`/zdevice-raw`,()=>e.getRawZDevices()),n(`zdevice-name`,`/zdevice-name`,()=>e.getZDeviceName()),n(`ieee2nwk-raw`,`/ieee2nwk-raw`,()=>e.getIeee2nwkRaw()),n(`zgp-device-raw`,`/zgp-device-raw`,()=>e.getRawZgpDevices()),n(`battery-state`,`/battery-state`,()=>e.getBatteryState()),n(`non-optimized`,`/non-optmize-device-configuration`,()=>this.nonOptimized()),n(`zgroups`,`/zgroup`,()=>e.getZGroups()),n(`zgroup-list-available-device`,`/zgroup-list-available-device`,()=>e.getZGroupDevicesAvalaible()),n(`coordinator`,`/coordinator`,()=>e.getCoordinator()),n(`ota-firmware-available`,`/ota-firmware-available`,()=>e.getOtaFirmwareAvailable()),n(`zlinky`,`/zlinky`,()=>e.getZlinky()),n(`gamma-troniques-ticmeter`,`/gamma-troniques-ticmeter`,()=>e.getGammaTroniqueTicmeter()),n(`chameleon-ticmeter`,`/chameleon-ticmeter`,()=>e.getChameleonTicmeter()),n(`help`,`/help`,()=>e.getHelp()),n(`errors`,`/log-error-history`,()=>e.getLogErrorHistory())];this.sources=Object.fromEntries(o.map(m=>[m.key,m]));let l=(...m)=>m.map(x=>this.sources[x]);this.groups=[{key:`plugin`,sources:l(`infos`,`plugin-health`,`plugin-stat`,`settings`,`domoticz-env`)},{key:`devices`,sources:l(`zdevice-raw`,`zdevice-name`,`zgp-device-raw`,`ieee2nwk-raw`,`battery-state`,`non-optimized`)},{key:`groups`,sources:l(`zgroups`,`zgroup-list-available-device`)},{key:`coordinator`,sources:l(`coordinator`,`ota-firmware-available`)},{key:`manufacturer`,sources:l(`zlinky`,`gamma-troniques-ticmeter`,`chameleon-ticmeter`)},{key:`reference`,sources:l(`help`)}],this.bundle=l(`infos`,`plugin-health`,`plugin-stat`,`coordinator`,`settings`,`errors`,`zdevice-raw`,`zdevice-name`,`zgp-device-raw`,`zgroups`,`battery-state`),this.apiService.getLog().subscribe(m=>this.logFile=m?.URL?m:null),this.apiService.getPlugin().subscribe(m=>{r(m)||this.groups.forEach(x=>x.sources=x.sources.filter(C=>C.key!==`zgp-device-raw`))})}view(e){this.viewed=e,this.json=null,this.loading=!0,setTimeout(()=>{let n=this.viewerRef?.nativeElement;n&&n.getBoundingClientRect().top>window.innerHeight&&n.scrollIntoView({behavior:`smooth`,block:`start`})}),e.load().pipe(Gr(()=>this.loading=!1)).subscribe(n=>{this.json=JSON.parse(JSON.stringify(n??null),xt),this.readAt=/* @__PURE__ */ new Date})}refresh(){this.viewed&&this.view(this.viewed)}close(){this.viewed=null,this.json=null}download(e){e.load().subscribe(n=>this.save(`z4d-${e.key}.json`,R(n)))}copy(){this.clipboard.copy(JSON.stringify(R(this.json),null,2))?this.toastr.success(this.translate.instant(`tools.data.copied`)):this.toastr.error(this.translate.instant(`tools.copy.failed`))}toggleBundle(e){this.bundleSelected.has(e)?this.bundleSelected.delete(e):this.bundleSelected.add(e)}downloadBundle(){let e=this.bundle.filter(n=>this.bundleSelected.has(n.key));e.length&&(this.bundling=!0,Ls(e.map(n=>n.load().pipe(X(()=>ge$1({error:`not available`}))))).pipe(Gr(()=>this.bundling=!1)).subscribe(n=>{let o={exported:(/* @__PURE__ */ new Date()).toISOString(),sources:{}};e.forEach((l,m)=>o.sources[l.route]=R(n[m])),this.bundleSelected.has(`errors`)&&this.headerService.setError(!1),this.save(`z4d-support-${this.stamp()}.json`,o)}))}groupBasis(e){return Math.min(e.sources.length,3)*15}startResize(e){let n=this.viewerRef?.nativeElement;!n||e.button!==0||(e.target.setPointerCapture(e.pointerId),this.dragFrom={x:e.clientX,width:n.getBoundingClientRect().width},e.preventDefault())}resize(e){this.dragFrom&&this.setWidth(this.dragFrom.width-(e.clientX-this.dragFrom.x))}endResize(e){this.dragFrom&&(e.target.releasePointerCapture?.(e.pointerId),this.dragFrom=null,Ee(this.viewerWidth))}resizeByKey(e){let n=e.key===`ArrowLeft`?32:e.key===`ArrowRight`?-32:0,o=this.viewerRef?.nativeElement;n&&o&&(e.preventDefault(),this.setWidth(o.getBoundingClientRect().width+n),Ee(this.viewerWidth))}resetWidth(){this.viewerWidth=null,Ee(null)}setWidth(e){let n=this.layoutRef?.nativeElement.getBoundingClientRect().width??window.innerWidth;this.viewerWidth=Math.round(Math.max(Nn,Math.min(e,n-jn)))}downloadLog(){let e=this.logFile;e&&this.apiService.downloadLog(e.URL).subscribe(n=>this.fileSaverService.save(n.body,e.Filename))}nonOptimized(){return this.apiService.getZDeviceName().pipe($(e=>(e??[]).filter(n=>!n.CertifiedDevice)),At$1(e=>e.length?Ls(e.map(n=>this.apiService.getNonOptimizedDevice(n._NwkId))):ge$1([])))}save(e,n){let o=new Blob([JSON.stringify(n,null,2)],{type:this.fileSaverService.genType(e)});this.fileSaverService.save(o,e)}stamp(){let e=/* @__PURE__ */ new Date,n=o=>String(o).padStart(2,`0`);return`${e.getFullYear()}${n(e.getMonth()+1)}${n(e.getDate())}-${n(e.getHours())}${n(e.getMinutes())}`}static ɵfac=function(n){return new(n||i)(He(ate),He(v),He(R$1),He(I),He(ux),He(oo))};static ɵcmp=Zu({type:i,selectors:[[`app-tools`]],viewQuery:function(n,o){if(n&1&&FD(hn,5)(Cn,5),n&2){let l;zv(l=Lv())&&(o.viewerRef=l.first),zv(l=Lv())&&(o.layoutRef=l.first)}},standalone:!1,decls:49,vars:6,consts:[[`layout`,``],[`viewer`,``],[`active`,`link`],[1,`data-layout`],[1,`data-main`],[1,`card`],[1,`card-body`],[`translate`,`tools.data.bundle.title`,1,`card-title`],[`translate`,`tools.data.bundle.subtitle`,1,`hint`],[1,`bundle`],[1,`bundle-foot`],[`translate`,`tools.data.bundle.redacted`,1,`hint`],[`type`,`button`,1,`btn`,`btn-primary`,3,`click`,`disabled`],[`translate`,`tools.data.views.title`,1,`card-title`],[1,`groups`],[1,`form-check`],[`type`,`checkbox`,1,`form-check-input`,3,`change`,`checked`],[1,`form-check-label`],[`aria-hidden`,`true`,1,`spinner-border`,`spinner-border-sm`,`me-1`],[1,`group`],[1,`section-title`],[1,`sources`],[1,`source`],[1,`source-text`],[1,`hint`],[1,`source-actions`],[`type`,`button`,1,`btn`,`btn-sm`,`btn-outline-secondary`,3,`click`],[`translate`,`tools.data.log`],[`role`,`separator`,`tabindex`,`0`,`aria-orientation`,`vertical`,1,`splitter`,3,`pointerdown`,`pointermove`,`pointerup`,`pointercancel`,`dblclick`,`keydown`,`title`],[1,`card`,`viewer`],[1,`viewer-head`],[1,`card-title`],[1,`hint`,`font-monospace`],[`type`,`button`,1,`btn-close`,3,`click`],[1,`viewer-actions`],[`type`,`button`,1,`btn`,`btn-sm`,`btn-outline-secondary`,3,`click`,`disabled`],[1,`viewer-body`],[`role`,`status`,1,`spinner-border`,`spinner-border-sm`,`text-primary`],[3,`json`,`expanded`]],template:function(n,o){n&1&&(Ju(0,`app-tools-tabs`,2),eI(1,`

`),Ru(2,`div`,3,0),eI(4,`
  `),Ru(5,`div`,4),eI(6,`
    `),Ru(7,`section`,5),eI(8,`
      `),Ru(9,`div`,6),eI(10,`
        `),Ju(11,`h2`,7),eI(12,`
        `),Ju(13,`p`,8),eI(14,`
        `),Ru(15,`div`,9),eI(16,`
          `),PD(17,wn,10,4,null,null,Te),Rv(),eI(19,`
        `),Ru(20,`div`,10),eI(21,`
          `),Ju(22,`span`,11),eI(23,`
          `),Ru(24,`button`,12),np(`click`,function(){return o.downloadBundle()}),eI(25,`
            `),xD(26,yn,3,0),eI(27),cL(28,`translate`),Rv(),eI(29,`
        `),Rv(),eI(30,`
      `),Rv(),eI(31,`
    `),Rv(),eI(32,`

    `),Ru(33,`section`,5),eI(34,`
      `),Ru(35,`div`,6),eI(36,`
        `),Ju(37,`h2`,13),eI(38,`
        `),Ru(39,`div`,14),eI(40,`
          `),PD(41,Pn,14,6,null,null,Te),Rv(),eI(43,`
      `),Rv(),eI(44,`
    `),Rv(),eI(45,`
  `),Rv(),eI(46,`

  `),xD(47,kn,47,32),Rv(),eI(48,`
`)),n&2&&(NC(17),RD(o.bundle),NC(7),Pv(`disabled`,!o.bundleSelected.size||o.bundling),NC(2),MD(o.bundling?26:-1),NC(),Bv(`
            `,uL(28,4,`tools.data.bundle.download`),`
          `),NC(14),RD(o.groups),NC(6),MD(o.viewed?47:-1))},dependencies:[JJ,at,U,N1,e9],styles:[`.data-layout[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:1.25rem;align-items:flex-start}.data-main[_ngcontent-%COMP%]{display:flex;flex:999 1 32rem;flex-direction:column;gap:1.25rem;min-width:0}.card-title[_ngcontent-%COMP%]{margin-bottom:.25rem;font-size:1rem;font-weight:600}.hint[_ngcontent-%COMP%]{display:block;font-size:.8125rem;color:var(--%NS%bs-secondary-color)}.bundle[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.25rem 1rem;margin:.75rem 0;font-size:.875rem}.bundle[_ngcontent-%COMP%]   .form-check[_ngcontent-%COMP%]{flex:0 1 13rem}.bundle-foot[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.75rem;align-items:center;justify-content:space-between}.bundle-foot[_ngcontent-%COMP%]   .hint[_ngcontent-%COMP%]{flex:1 1 16rem}.groups[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:0 1.25rem}.group[_ngcontent-%COMP%]{flex-grow:1;flex-shrink:1;min-width:0}.section-title[_ngcontent-%COMP%]{margin:1rem 0 .5rem;font-size:.75rem;font-weight:600;color:var(--%NS%bs-secondary-color);text-transform:uppercase;letter-spacing:.04em}.sources[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.625rem}.source[_ngcontent-%COMP%]{display:flex;flex:1 1 18rem;gap:.75rem;align-items:center;min-width:0;padding:.625rem .75rem;font-size:.875rem;border:1px solid var(--%NS%bs-border-color);border-radius:var(--%NS%bs-border-radius-lg)}.source.active[_ngcontent-%COMP%]{background-color:var(--%NS%bs-primary-bg-subtle);border-color:var(--%NS%bs-primary)}.source[_ngcontent-%COMP%]   .hint[_ngcontent-%COMP%]{font-size:.75rem}.source-text[_ngcontent-%COMP%]{flex:1 1 auto;min-width:0}.source-actions[_ngcontent-%COMP%]{flex:none}.source-actions[_ngcontent-%COMP%], .viewer-actions[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.375rem}.viewer[_ngcontent-%COMP%]{flex:1 1 22rem;min-width:0}.splitter[_ngcontent-%COMP%]{display:none}@media(width>=992px){.data-layout[_ngcontent-%COMP%]{flex-wrap:nowrap;gap:0}.data-main[_ngcontent-%COMP%]{flex:1 1 0}.splitter[_ngcontent-%COMP%]{display:block;flex:none;align-self:stretch;width:1.25rem;cursor:col-resize;touch-action:none;background:linear-gradient(var(--%NS%bs-border-color),var(--%NS%bs-border-color)) center/2px 100% no-repeat;border-radius:var(--%NS%bs-border-radius);opacity:.6}.splitter[_ngcontent-%COMP%]:hover, .splitter[_ngcontent-%COMP%]:focus-visible{background-image:linear-gradient(var(--%NS%bs-primary),var(--%NS%bs-primary));outline:none;opacity:1}.viewer[_ngcontent-%COMP%]{position:sticky;top:1rem;flex:0 0 var(--%NS%viewer-width, 40%)}}.viewer-head[_ngcontent-%COMP%]{display:flex;gap:.75rem;align-items:flex-start;justify-content:space-between;padding:1rem 1rem .5rem}.viewer-actions[_ngcontent-%COMP%]{padding:0 1rem .75rem;border-bottom:1px solid var(--%NS%bs-border-color-translucent)}.viewer-body[_ngcontent-%COMP%]{max-height:70vh;padding:.75rem 1rem;overflow:auto;font-size:.8125rem}ngx-json-viewer[_ngcontent-%COMP%]{--%NS%ngx-json-key: var(--%NS%z4d-code-key);--%NS%ngx-json-string: var(--%NS%z4d-code-string);--%NS%ngx-json-date: var(--%NS%z4d-code-string);--%NS%ngx-json-number: var(--%NS%z4d-code-number);--%NS%ngx-json-boolean: var(--%NS%z4d-code-boolean);--%NS%ngx-json-null: var(--%NS%z4d-code-muted);--%NS%ngx-json-null-bg: transparent;--%NS%ngx-json-undefined: var(--%NS%z4d-code-muted);--%NS%ngx-json-undefined-key: var(--%NS%z4d-code-muted);--%NS%ngx-json-value: var(--%NS%bs-body-color);--%NS%ngx-json-object: var(--%NS%z4d-code-muted);--%NS%ngx-json-array: var(--%NS%z4d-code-muted);--%NS%ngx-json-function: var(--%NS%z4d-code-muted);--%NS%ngx-json-separator: var(--%NS%z4d-code-muted);--%NS%ngx-json-toggler: var(--%NS%z4d-code-muted)}`],changeDetection:1})}return i})();var Nn=280;var jn=320;var Oe=`z4d.tools.viewerWidth`;function In(){try{let i=parseInt(localStorage.getItem(Oe)??``,10);return i>0?i:null}catch(i){return null}}function Ee(i){try{i?localStorage.setItem(Oe,String(i)):localStorage.removeItem(Oe)}catch(c){}}var Dn=[{path:`debug`,component:pt,data:{title:`debug`}},{path:`link`,component:_t,data:{title:`tools`}},{path:`error`,component:ut,data:{title:`error`}},{path:``,redirectTo:`link`,pathMatch:`full`},{path:`command`,redirectTo:`/admin/command`,pathMatch:`full`},{path:`binding`,redirectTo:`/admin/binding`,pathMatch:`full`},{path:`configure`,redirectTo:`/admin/binding`,pathMatch:`full`}];var ft=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵmod=mi({type:i});static ɵinj=Gn({imports:[by.forChild(Dn),by]})}return i})();var Zi=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵmod=mi({type:i});static ɵinj=Gn({imports:[bR,ft,st]})}return i})();export{Zi as ToolsModule};
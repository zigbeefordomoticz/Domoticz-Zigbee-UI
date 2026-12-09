import{t as r}from"./chunk-CW5n1TkY.js";import{$ as wR,$r as tp,Ar as kD,B as gf,Cr as hi,Dn as Pu,Dr as iT,En as PC,Et as $J,Ft as Bv,Gr as rI,Hr as oz,In as TD,J as qo,Jn as Wl,Kt as GD,M as Wp,Mn as Qz,Mr as lL,Nn as RO,On as Pv,Ot as $u,Pn as Rv,Pt as Br,Q as tD,Qn as YD,Qr as tI,Rn as Tt$1,S as K0,Sn as OO,Sr as ge$1,T as Lu,Ut as Dz,Vr as oI,Wr as qz,Wt as ED,Y as qp,Yn as Xr,Yt as Gn,Zn as Y,Zt as He,ai as y1,ar as Zk,br as eo,ci as zv,dt as R,en as Hz,fi as w,ft as I,gr as dL,hr as cx,ii as xD,ir as ZJ,it as v,jn as Qu,jr as kh,kn as Q_,kr as jv,kt as AD,ln as Kk,lr as aL,mn as Lv,mr as cL,n as a,nn as ID,nr as Yu,nt as yo,on as J_,or as _D,pn as Ls,pr as by,ri as x1,rn as JD,rr as Yz,rt as yp,s as r$1,t as p,ti as w1,v as Hr,w as Lg,wt as $,x as If,xn as OD,zn as UD,zr as nte}from"./main-74FBOS6Q.js";var ot=(()=>{class i{constructor(){this.expanded=!0,this.depth=-1,this._currentDepth=0,this.segments=[]}ngOnChanges(){this.segments=[],this.json=this.decycle(this.json),typeof this.json==`object`?Object.keys(this.json).forEach(e=>{this.segments.push(this.parseKeyValue(e,this.json[e]))}):this.segments.push(this.parseKeyValue(`(${typeof this.json})`,this.json))}isExpandable(e){return e.type===`object`||e.type===`array`}toggle(e){this.isExpandable(e)&&(e.expanded=!e.expanded)}parseKeyValue(e,n){let o={key:e,value:n,type:void 0,description:``+n,expanded:this.isExpanded()};switch(typeof o.value){case`number`:o.type=`number`;break;case`boolean`:o.type=`boolean`;break;case`function`:o.type=`function`;break;case`string`:o.type=`string`,o.description=`"`+o.value+`"`;break;case`undefined`:o.type=`undefined`,o.description=`undefined`;break;case`object`:o.value===null?(o.type=`null`,o.description=`null`):Array.isArray(o.value)?(o.type=`array`,o.description=`Array[`+o.value.length+`] `+JSON.stringify(o.value)):o.value instanceof Date?o.type=`date`:(o.type=`object`,o.description=`Object `+JSON.stringify(o.value))}return o}isExpanded(){return this.expanded&&!(this.depth>-1&&this._currentDepth>=this.depth)}decycle(e){let n=/* @__PURE__ */ new WeakMap;return(function o(l,m){let u,C;return typeof l==`object`&&l!==null&&!(l instanceof Boolean)&&!(l instanceof Date)&&!(l instanceof Number)&&!(l instanceof RegExp)&&!(l instanceof String)?(u=n.get(l),u!==void 0?{$ref:u}:(n.set(l,m),Array.isArray(l)?(C=[],l.forEach(function(M,j){C[j]=o(M,m+`[`+j+`]`)})):(C={},Object.keys(l).forEach(function(M){C[M]=o(l[M],m+`[`+JSON.stringify(M)+`]`)})),C)):l})(e,`$`)}}return i.ɵfac=function(e){return new(e||i)},i.ɵcmp=(function(){let c=u=>[`segment`,u],e=(u,C)=>({"segment-main":!0,expandable:u,expanded:C});function n(u,C){u&1&&Qu(0,`div`,9)}function o(u,C){if(u&1&&(Pu(0,`span`,10),YD(1),Rv()),u&2){let M=OD().$implicit;PC(),jv(M.description)}}function l(u,C){if(u&1&&(Pu(0,`section`,11),Qu(1,`ngx-json-viewer`,12),Rv()),u&2){let M=OD().$implicit,j=OD();PC(),Pv(`json`,M.value)(`expanded`,j.expanded)(`depth`,j.depth)(`_currentDepth`,j._currentDepth+1)}}function m(u,C){if(u&1){let M=oz();Pu(0,`section`,2)(1,`section`,3),tp(`click`,function(){let _t=Zk(M).$implicit,ft=OD();return Kk(ft.toggle(_t))}),ED(2,n,1,0,`div`,4),Pu(3,`span`,5),YD(4),Rv(),Pu(5,`span`,6),YD(6,`: `),Rv(),ED(7,o,2,1,`span`,7),Rv(),ED(8,l,2,4,`section`,8),Rv()}if(u&2){let M=C.$implicit,j=OD();Pv(`ngClass`,Yz(6,c,`segment-type-`+M.type)),PC(),Pv(`ngClass`,Qz(8,e,j.isExpandable(M),M.expanded)),PC(),Pv(`ngIf`,j.isExpandable(M)),PC(2),jv(M.key),PC(3),Pv(`ngIf`,!M.expanded||!j.isExpandable(M)),PC(),Pv(`ngIf`,M.expanded&&j.isExpandable(M))}}return $u({type:i,selectors:[[`ngx-json-viewer`]],inputs:{json:`json`,expanded:`expanded`,depth:`depth`,_currentDepth:`_currentDepth`},standalone:!1,features:[Xr],decls:2,vars:1,consts:[[1,`ngx-json-viewer`],[3,`ngClass`,4,`ngFor`,`ngForOf`],[3,`ngClass`],[3,`click`,`ngClass`],[`class`,`toggler`,4,`ngIf`],[1,`segment-key`],[1,`segment-separator`],[`class`,`segment-value`,4,`ngIf`],[`class`,`children`,4,`ngIf`],[1,`toggler`],[1,`segment-value`],[1,`children`],[3,`json`,`expanded`,`depth`,`_currentDepth`]],template:function(C,M){C&1&&(Pu(0,`section`,0),ED(1,m,9,11,`section`,1),Rv()),C&2&&(PC(),Pv(`ngForOf`,M.segments))},dependencies:[y1,iT,w1,i],styles:[`@charset "UTF-8";.ngx-json-viewer[_ngcontent-%COMP%]{font-family:var(--%NS%ngx-json-font-family, monospace);font-size:var(--%NS%ngx-json-font-size, 1em);width:100%;height:100%;overflow:hidden;position:relative}.ngx-json-viewer[_ngcontent-%COMP%]   .segment[_ngcontent-%COMP%]{padding:2px;margin:1px 1px 1px 12px}.ngx-json-viewer[_ngcontent-%COMP%]   .segment[_ngcontent-%COMP%]   .segment-main[_ngcontent-%COMP%]{word-wrap:break-word}.ngx-json-viewer[_ngcontent-%COMP%]   .segment[_ngcontent-%COMP%]   .segment-main[_ngcontent-%COMP%]   .toggler[_ngcontent-%COMP%]{position:absolute;margin-left:-14px;margin-top:3px;font-size:.8em;line-height:1.2em;vertical-align:middle;color:var(--%NS%ngx-json-toggler, #787878)}.ngx-json-viewer[_ngcontent-%COMP%]   .segment[_ngcontent-%COMP%]   .segment-main[_ngcontent-%COMP%]   .toggler[_ngcontent-%COMP%]:after{display:inline-block;content:"\\25ba";transition:transform .1s ease-in}.ngx-json-viewer[_ngcontent-%COMP%]   .segment[_ngcontent-%COMP%]   .segment-main[_ngcontent-%COMP%]   .segment-key[_ngcontent-%COMP%]{color:var(--%NS%ngx-json-key, #4E187C)}.ngx-json-viewer[_ngcontent-%COMP%]   .segment[_ngcontent-%COMP%]   .segment-main[_ngcontent-%COMP%]   .segment-separator[_ngcontent-%COMP%]{color:var(--%NS%ngx-json-separator, #999)}.ngx-json-viewer[_ngcontent-%COMP%]   .segment[_ngcontent-%COMP%]   .segment-main[_ngcontent-%COMP%]   .segment-value[_ngcontent-%COMP%]{color:var(--%NS%ngx-json-value, #000)}.ngx-json-viewer[_ngcontent-%COMP%]   .segment[_ngcontent-%COMP%]   .children[_ngcontent-%COMP%]{margin-left:12px}.ngx-json-viewer[_ngcontent-%COMP%]   .segment-type-string[_ngcontent-%COMP%] > .segment-main[_ngcontent-%COMP%] > .segment-value[_ngcontent-%COMP%]{color:var(--%NS%ngx-json-string, #FF6B6B)}.ngx-json-viewer[_ngcontent-%COMP%]   .segment-type-number[_ngcontent-%COMP%] > .segment-main[_ngcontent-%COMP%] > .segment-value[_ngcontent-%COMP%]{color:var(--%NS%ngx-json-number, #009688)}.ngx-json-viewer[_ngcontent-%COMP%]   .segment-type-boolean[_ngcontent-%COMP%] > .segment-main[_ngcontent-%COMP%] > .segment-value[_ngcontent-%COMP%]{color:var(--%NS%ngx-json-boolean, #B938A4)}.ngx-json-viewer[_ngcontent-%COMP%]   .segment-type-date[_ngcontent-%COMP%] > .segment-main[_ngcontent-%COMP%] > .segment-value[_ngcontent-%COMP%]{color:var(--%NS%ngx-json-date, #05668D)}.ngx-json-viewer[_ngcontent-%COMP%]   .segment-type-array[_ngcontent-%COMP%] > .segment-main[_ngcontent-%COMP%] > .segment-value[_ngcontent-%COMP%]{color:var(--%NS%ngx-json-array, #999)}.ngx-json-viewer[_ngcontent-%COMP%]   .segment-type-object[_ngcontent-%COMP%] > .segment-main[_ngcontent-%COMP%] > .segment-value[_ngcontent-%COMP%]{color:var(--%NS%ngx-json-object, #999)}.ngx-json-viewer[_ngcontent-%COMP%]   .segment-type-function[_ngcontent-%COMP%] > .segment-main[_ngcontent-%COMP%] > .segment-value[_ngcontent-%COMP%]{color:var(--%NS%ngx-json-function, #999)}.ngx-json-viewer[_ngcontent-%COMP%]   .segment-type-null[_ngcontent-%COMP%] > .segment-main[_ngcontent-%COMP%] > .segment-value[_ngcontent-%COMP%]{color:var(--%NS%ngx-json-null, #fff)}.ngx-json-viewer[_ngcontent-%COMP%]   .segment-type-undefined[_ngcontent-%COMP%] > .segment-main[_ngcontent-%COMP%] > .segment-value[_ngcontent-%COMP%]{color:var(--%NS%ngx-json-undefined, #fff)}.ngx-json-viewer[_ngcontent-%COMP%]   .segment-type-null[_ngcontent-%COMP%] > .segment-main[_ngcontent-%COMP%] > .segment-value[_ngcontent-%COMP%]{background-color:var(--%NS%ngx-json-null-bg, red)}.ngx-json-viewer[_ngcontent-%COMP%]   .segment-type-undefined[_ngcontent-%COMP%] > .segment-main[_ngcontent-%COMP%] > .segment-key[_ngcontent-%COMP%]{color:var(--%NS%ngx-json-undefined-key, #999)}.ngx-json-viewer[_ngcontent-%COMP%]   .segment-type-undefined[_ngcontent-%COMP%] > .segment-main[_ngcontent-%COMP%] > .segment-value[_ngcontent-%COMP%]{background-color:var(--%NS%ngx-json-undefined-key, #999)}.ngx-json-viewer[_ngcontent-%COMP%]   .segment-type-object[_ngcontent-%COMP%] > .segment-main[_ngcontent-%COMP%], .ngx-json-viewer[_ngcontent-%COMP%]   .segment-type-array[_ngcontent-%COMP%] > .segment-main[_ngcontent-%COMP%]{white-space:nowrap}.ngx-json-viewer[_ngcontent-%COMP%]   .expanded[_ngcontent-%COMP%] > .toggler[_ngcontent-%COMP%]:after{transform:rotate(90deg)}.ngx-json-viewer[_ngcontent-%COMP%]   .expandable[_ngcontent-%COMP%], .ngx-json-viewer[_ngcontent-%COMP%]   .expandable[_ngcontent-%COMP%] > .toggler[_ngcontent-%COMP%]{cursor:pointer}`],changeDetection:1})})(),i})();var rt=(()=>{class i{}return i.ɵfac=function(e){return new(e||i)},i.ɵmod=hi({type:i}),i.ɵinj=Gn({imports:[Wl]}),i})();var me=`ffff`;function Ce(i){return(i??[]).flatMap(c=>c.ListOfSettings??[])}function ie(i){return ge(i,i.current_value!==``?i.current_value:i.default_value)}function ge(i,c){return i.DataType===`bool`?c===!0||c===1||c===`1`:c}function oe(i){return String(i??me).toLowerCase().split(`,`).map(c=>c.trim()).filter(c=>c&&c!==me)}function at(i){let c=Ce(i),e=c.filter(l=>l.DataType===`bool`),n=c.find(l=>l.Name===`MatchingNwkId`),o=n?oe(ie(n)).length:0;return{on:e.filter(l=>ie(l)).length,atDefaults:o===0&&e.every(l=>ie(l)===ge(l,l.default_value)),devices:o}}var bt=i=>({commit:i});var ht=i=>({count:i});var Ct=i=>[`/tools`,i];var yt=(i,c)=>c.path;function wt(i,c){if(i&1&&(YD(0,`
      `),Pu(1,`div`,12),YD(2),aL(3,`translate`),Rv(),YD(4,`
      `),Pu(5,`div`,9),YD(6),aL(7,`translate`),Rv(),YD(8,`
    `)),i&2){let e=OD();PC(),Pv(`title`,e.identity.gitBranch),PC(),Bv(`
        `,e.identity.gitBranch||lL(3,3,`dashboard.kpi.plugin.detached`),`
      `),PC(4),jv(cL(7,5,`dashboard.kpi.plugin.commit`,Yz(8,bt,e.identity.commit)))}}function St(i,c){if(i&1&&(YD(0,`
      `),Pu(1,`div`,4),YD(2),Rv(),YD(3,`
      `),Pu(4,`div`,13),YD(5),Rv(),YD(6,`
    `)),i&2){let e=OD();PC(2),jv(e.identity?.version||`—`),PC(3),jv(e.identity?.branch)}}function Mt(i,c){i&1&&(YD(0),aL(1,`translate`)),i&2&&Bv(`
        `,lL(1,1,`tools.fig.debug.defaults`),`
      `)}function Pt(i,c){if(i&1&&(YD(0),aL(1,`translate`)),i&2){let e=OD();Bv(`
        `,cL(1,1,`tools.fig.debug.devices`,Yz(4,ht,e.debug.devices)),`
      `)}}function Et(i,c){i&1&&(YD(0),aL(1,`translate`)),i&2&&Bv(`
        `,lL(1,1,`tools.debug.devices.all`),`
      `)}function Ot(i,c){i&1&&(YD(0,`
        `),Qu(1,`span`,15),aL(2,`translate`),YD(3,`
      `)),i&2&&(PC(),Yu(`aria-label`,lL(2,1,`tools.tabs.newerrors`)))}function Tt(i,c){if(i&1&&(YD(0,`
    `),Pu(1,`a`,14),YD(2),aL(3,`translate`),ID(4,Ot,4,3),Rv(),YD(5,`
  `)),i&2){let e=c.$implicit,n=OD();PC(),GD(`active`,n.active===e.path),Pv(`routerLink`,Yz(8,Ct,e.path)),Yu(`aria-current`,n.active===e.path?`page`:null),PC(),Bv(``,lL(3,6,e.label),`
      `),PC(2),TD(e.path===`error`&&n.newErrors?4:-1)}}var H=(()=>{class i extends p{apiService;headerService;active;plugin;identity;pluginTone=`secondary`;debug=null;newErrors=!1;tabs=[{path:`link`,label:`tools.tabs.data`},{path:`debug`,label:`tools.debug`},{path:`error`,label:`tools.tabs.errors`}];constructor(e,n){super(),this.apiService=e,this.headerService=n}ngOnInit(){this.subs.sink=this.headerService.logError.subscribe(e=>this.newErrors=!!e),this.apiService.getPlugin().subscribe(e=>{this.plugin=e,this.identity=r$1(e),this.pluginTone=a(e)}),this.refreshDebug()}refreshDebug(){this.apiService.getSettingsDebug().subscribe(e=>this.debug=at(e))}static ɵfac=function(n){return new(n||i)(He(nte),He(R))};static ɵcmp=$u({type:i,selectors:[[`app-tools-tabs`]],inputs:{active:`active`},standalone:!1,features:[kD],decls:69,vars:38,consts:[[`role`,`status`,1,`figures`],[1,`figure`],[1,`figure-label`],[1,`dot`,`dot-secondary`],[1,`figure-value`,`text-truncate`],[`translate`,`tools.fig.certified.detail`,1,`figure-detail`],[`routerLink`,`/tools/debug`,1,`figure`],[1,`dot`],[1,`figure-value`],[1,`figure-detail`],[`routerLink`,`/tools/error`,1,`figure`],[1,`page-tabs`],[1,`figure-value`,`text-truncate`,3,`title`],[1,`figure-detail`,`text-truncate`],[1,`page-tab`,3,`routerLink`],[1,`new-errors`]],template:function(n,o){n&1&&(Pu(0,`div`,0),YD(1,`
  `),Pu(2,`div`,1),YD(3,`
    `),Pu(4,`div`,2),YD(5,`
      `),Qu(6,`span`),YD(7),aL(8,`translate`),Rv(),YD(9,`
    `),ID(10,wt,9,10)(11,St,7,2),Rv(),YD(12,`
  `),Pu(13,`div`,1),YD(14,`
    `),Pu(15,`div`,2),Qu(16,`span`,3),YD(17),aL(18,`translate`),Rv(),YD(19,`
    `),Pu(20,`div`,4),YD(21),Rv(),YD(22,`
    `),Qu(23,`div`,5),YD(24,`
  `),Rv(),YD(25,`
  `),Pu(26,`a`,6),YD(27,`
    `),Pu(28,`div`,2),YD(29,`
      `),Pu(30,`span`,7),YD(31,`
      `),Rv(),YD(32),aL(33,`translate`),Rv(),YD(34,`
    `),Pu(35,`div`,8),YD(36),Rv(),YD(37,`
    `),Pu(38,`div`,9),YD(39,`
      `),ID(40,Mt,2,3)(41,Pt,2,6)(42,Et,2,3),Rv(),YD(43,`
  `),Rv(),YD(44,`
  `),Pu(45,`a`,10),YD(46,`
    `),Pu(47,`div`,2),YD(48,`
      `),Qu(49,`span`,7),YD(50),aL(51,`translate`),Rv(),YD(52,`
    `),Pu(53,`div`,8),YD(54),aL(55,`translate`),Rv(),YD(56,`
    `),Pu(57,`div`,9),YD(58),aL(59,`translate`),Rv(),YD(60,`
  `),Rv(),YD(61,`
`),Rv(),YD(62,`

`),Pu(63,`nav`,11),aL(64,`translate`),YD(65,`
  `),AD(66,Tt,6,10,null,null,yt),Rv(),YD(68,`
`)),n&2&&(PC(6),Dz(qz(`dot dot-`,o.pluginTone)),PC(),Bv(``,lL(8,24,`dashboard.kpi.plugin`),`
    `),PC(3),TD(o.identity&&!o.identity.release?10:11),PC(7),jv(lL(18,26,`tools.fig.certified`)),PC(4),jv(o.plugin?.CertifiedDbVersion||`—`),PC(9),GD(`dot-info`,o.debug&&!o.debug.atDefaults)(`dot-secondary`,!o.debug||o.debug.atDefaults),PC(2),Bv(`
      `,lL(33,28,`tools.fig.debug`),`
    `),PC(4),jv(o.debug?o.debug.on:`—`),PC(4),TD(o.debug?.atDefaults?40:o.debug?.devices?41:o.debug?42:-1),PC(5),GD(`figure-warning`,o.newErrors),PC(4),GD(`dot-danger`,o.newErrors)(`dot-success`,!o.newErrors),PC(),Bv(`
      `,lL(51,30,`tools.tabs.errors`),`
    `),PC(4),jv(lL(55,32,o.newErrors?`tools.tabs.newerrors`:`tools.fig.errors.none`)),PC(4),Bv(``,lL(59,34,`tools.fig.errors.detail`),` →`),PC(5),Yu(`aria-label`,lL(64,36,`tools.tabs.label`)),PC(3),xD(o.tabs))},dependencies:[$J,kh,ZJ],styles:[`.figures[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.75rem;margin:1rem 0}.figure[_ngcontent-%COMP%]{flex:1 1 9.5rem;min-width:0;padding:.75rem 1rem;color:var(--%NS%bs-body-color);text-decoration:none;background-color:var(--%NS%bs-body-bg);border:1px solid var(--%NS%bs-border-color);border-radius:var(--%NS%bs-border-radius-lg)}button.figure[_ngcontent-%COMP%]{display:flex;flex-direction:column;text-align:start}a.figure[_ngcontent-%COMP%]:hover, button.figure[_ngcontent-%COMP%]:hover, .figure-active[_ngcontent-%COMP%]{border-color:var(--%NS%bs-primary)}.figure-active[_ngcontent-%COMP%]{box-shadow:inset 0 0 0 1px var(--%NS%bs-primary)}.figure-warning[_ngcontent-%COMP%]{background-color:var(--%NS%bs-warning-bg-subtle);border-color:var(--%NS%bs-warning-border-subtle)}.figure-label[_ngcontent-%COMP%]{display:flex;gap:.5rem;align-items:center;font-size:.75rem;font-weight:600;color:var(--%NS%bs-secondary-color);text-transform:uppercase;letter-spacing:.04em}.figure-value[_ngcontent-%COMP%]{margin-top:.25rem;font-size:1.375rem;font-weight:600;line-height:1.2;font-variant-numeric:tabular-nums}.figure-detail[_ngcontent-%COMP%]{min-height:1.2rem;font-size:.8125rem;color:var(--%NS%bs-secondary-color)}.page-tabs[_ngcontent-%COMP%]{display:flex;gap:.25rem;overflow-x:auto;margin-bottom:1.25rem;border-bottom:1px solid var(--%NS%bs-border-color)}.page-tab[_ngcontent-%COMP%]{margin-bottom:-1px;padding:.625rem .875rem;color:var(--%NS%bs-secondary-color);white-space:nowrap;border-bottom:2px solid transparent}.page-tab[_ngcontent-%COMP%]:hover{color:var(--%NS%bs-body-color)}.page-tab.active[_ngcontent-%COMP%]{font-weight:600;color:var(--%NS%bs-body-color);border-bottom-color:var(--%NS%bs-primary)}button.page-tab[_ngcontent-%COMP%]{background:none;border-width:0 0 2px}`,`.page-tab[_ngcontent-%COMP%]{display:inline-flex;gap:.375rem;align-items:center}.new-errors[_ngcontent-%COMP%]{width:.5rem;height:.5rem;background-color:var(--%NS%bs-danger);border-radius:50%}`],changeDetection:1})}return i})();var Se=i=>({count:i});var Nt=(i,c)=>({on:i,total:c});var st=(i,c)=>c.key;var lt=(i,c)=>c.Name;function jt(i,c){if(i&1){let e=oz();YD(0,`
          `),Pu(1,`button`,20),tp(`click`,function(){let o=Zk(e).$implicit,l=OD();return Kk(l.applyPreset(o.modules))}),YD(2,`
            `),Pu(3,`b`),YD(4),aL(5,`translate`),Rv(),YD(6,`
            `),Pu(7,`span`,12),YD(8),Rv(),YD(9,`
          `),Rv(),YD(10,`
        `)}if(i&2){let e=c.$implicit,n=OD();PC(4),jv(lL(5,2,`tools.debug.preset.`+e.key)),PC(4),jv(n.presetModules(e.modules))}}function It(i,c){if(i&1&&(YD(0),Pu(1,`span`,26),YD(2),Rv(),YD(3,`
              `)),i&2){let e=c.item;Bv(`
                `,e.ZDeviceName||e._NwkId,` `),PC(2),Bv(`· `,e._NwkId)}}function Dt(i,c){if(i&1){let e=oz();YD(0,`
          `),Pu(1,`div`,21),YD(2,`
            `),Qu(3,`label`,22),YD(4,`
            `),Pu(5,`ng-select`,23),aL(6,`translate`),RO(),tp(`ngModelChange`,function(o){Zk(e);let l=OD(2);return Kk(l.setMatching(o))}),YD(7,`
              `),ED(8,It,4,2,`ng-template`,24),YD(9,`
            `),Rv(),YD(10,`
            `),Pu(11,`small`,12),YD(12),aL(13,`translate`),Pu(14,`span`,25),YD(15,`MatchingNwkId`),Rv()(),YD(16,`
          `),Rv(),YD(17,`
        `)}if(i&2){let e=OD(2);PC(5),Pv(`items`,e.devices)(`multiple`,!0)(`ngModel`,e.matching)(`placeholder`,lL(6,5,`tools.debug.devices.all`)),OO(),PC(7),Bv(``,lL(13,7,`tools.debug.devices.hint`),` `)}}function Bt(i,c){i&1&&(YD(0,`
                `),Qu(1,`span`,31),YD(2,`
              `))}function zt(i,c){if(i&1){let e=oz();YD(0,`
          `),Pu(1,`div`,27),YD(2,`
            `),Pu(3,`label`,28),YD(4),aL(5,`translate`),ID(6,Bt,3,0),Pu(7,`small`,29),YD(8),Rv(),YD(9,`
            `),Rv(),YD(10,`
            `),Pu(11,`input`,30),RO(),oI(`ngModelChange`,function(o){Zk(e);let l=OD().$implicit,m=OD();return Hz(m.values[l.Name],o)||(m.values[l.Name]=o),Kk(o)}),Rv(),YD(12,`
          `),Rv(),YD(13,`
        `)}if(i&2){let e=OD().$implicit,n=OD();PC(3),Pv(`for`,`debug-`+e.Name),PC(),Bv(`
              `,lL(5,6,`tools.debug.limit.`+e.Name),`
              `),PC(2),TD(n.restartNeeded(e)?6:-1),PC(2),jv(e.Name),PC(3),Pv(`id`,`debug-`+e.Name),rI(`ngModel`,n.values[e.Name]),OO()}}function Vt(i,c){if(i&1&&(YD(0,`
        `),ID(1,Dt,18,9)(2,zt,14,8)),i&2){let e=c.$implicit;PC(),TD(e.Name===`MatchingNwkId`?1:2)}}function Ft(i,c){if(i&1&&(YD(0,`
                  `),Pu(1,`small`,29),YD(2),Rv(),YD(3,`
                `)),i&2){let e=OD().$implicit;PC(2),jv(e.Name)}}function Rt(i,c){if(i&1){let e=oz();YD(0,`
            `),Pu(1,`div`,33),YD(2,`
              `),Pu(3,`input`,34),RO(),oI(`ngModelChange`,function(o){let l=Zk(e).$implicit,m=OD(3);return Hz(m.values[l.Name],o)||(m.values[l.Name]=o),Kk(o)}),Rv(),YD(4,`
              `),Pu(5,`label`,35),YD(6),ID(7,Ft,4,1),Rv(),YD(8,`
            `),Rv(),YD(9,`
          `)}if(i&2){let e=c.$implicit,n=OD(3);PC(),GD(`on`,n.values[e.Name]),PC(2),Pv(`id`,`debug-`+e.Name),rI(`ngModel`,n.values[e.Name]),OO(),PC(2),Pv(`for`,`debug-`+e.Name),PC(),Bv(`
                `,n.label(e),`
                `),PC(),TD(n.label(e)!==e.Name?7:-1)}}function $t(i,c){if(i&1&&(YD(0,`
        `),Pu(1,`div`,32),YD(2,`
          `),Pu(3,`h3`),YD(4),aL(5,`translate`),Pu(6,`span`,12),YD(7),aL(8,`translate`),Rv(),YD(9,`
          `),Rv(),YD(10,`
          `),AD(11,Rt,10,7,null,null,lt),Rv(),YD(13,`
      `)),i&2){let e=OD().$implicit,n=OD();PC(4),Bv(`
            `,lL(5,2,`tools.debug.cat.`+e.key),`
            `),PC(3),jv(cL(8,4,`tools.debug.cat.count`,Qz(7,Nt,n.onIn(e),e.settings.length))),PC(4),xD(n.shown(e))}}function At(i,c){if(i&1&&(YD(0,`
      `),ID(1,$t,14,10)),i&2){let e=c.$implicit,n=OD();PC(),TD(n.shown(e).length?1:-1)}}function Lt(i,c){if(i&1){let e=oz();YD(0,`
      `),Pu(1,`button`,36),tp(`click`,function(){Zk(e);let o=OD();return Kk(o.discard())}),YD(2),aL(3,`translate`),Rv(),YD(4,`
    `)}i&2&&(PC(2),Bv(`
        `,lL(3,1,`tools.bind.discard`),`
      `))}var Wt=[{key:`options`,modules:[`enablePluginLogging`,`logDeviceUpdate`,`logThreadName`,`ZigpyDefaultLoggingInfo`,`trackTransportError`,`trackZclClustersIn`,`trackZclClustersOut`,`trackZdpClustersIn`,`trackZdpClustersOut`,`showTimeOutMsg`,`enableStructuredDeviceTrace`]},{key:`devices`,modules:[`Pairing`,`DeviceAnnoucement`,`WidgetCreation`,`Widget`,`WidgetUpdate`,`WidgetLevel3`,`WidgetReset`,`DeviceParameter`,`Database`,`Heartbeat`,`ReadAttributes`,`ReadAttributeMaxAttributes`,`WriteAttributes`,`ConfigureReporting`,`Binding`,`BatteryManagement`,`CustomDevicePolling`,`PollControl`,`Groups`,`GreenPower`,`Scene`,`OTA`,`z4dCertifiedDevices`]},{key:`messages`,modules:[`Cluster`,`ZclClusters`,`zclCommand`,`zclDecoder`,`zclDefaultResponse`,`zdpCommand`,`zdpDecoder`,`inRawAPS`,`outRawAPS`,`Command`,`BasicOutput`,`Input`,`IAS`,`IAS_ACE`,`Temperature`,`Humidity`,`Barometer`,`Illuminance`,`Occupancy`,`Electric`,`Flow`,`Thermostats`,`thermoSettings`,`thermoUISettings`,`iasSettings`,`occupancySettings`,`onoffSettings`,`tuyaSettings`]},{key:`radio`,modules:[`Transport`,`Transport8000`,`Transport8002`,`Transport8011`,`Transport8012`,`TransportError`,`TransportFrwder`,`TransportPluginEncoder`,`TransportProto`,`TransportRder`,`TransportSerial`,`TransportTcpip`,`TransportWrter`,`TransportZigpy`,`TransportZigpyStack`,`Zigpy`,`ZigpyZNP`,`ZigpyEZSP`,`ZigpydeCONZ`,`ZigpyBLZ`,`ZigpyZigate`,`ZigpyTopology`,`ZigpyReactTime`,`ZiGateReactTime`,`ThreadCommunication`,`ThreadDomoticz`,`ThreadForwarder`,`ThreadWriter`,`coordinatorCmd`,`zigateCommand`,`PDM`,`PiZigate`,`NXPExtendedErrorCode`,`NetworkEnergy`,`NetworkMap`]},{key:`manufacturers`,modules:[`CasaIA`,`Chameleon`,`Danfoss`,`Enki`,`GammaTroniques`,`Gledopto`,`Heiman`,`Ikea`,`Legrand`,`Livolo`,`Lumi`,`Namron`,`Orvibo`,`Philips`,`Pluzzy`,`Profalux`,`Schneider`,`Sonoff`,`Sunricher`,`Tuya`,`Tuya0601`,`TuyaTS011F`,`ZLinky`,`ZosungIR`]},{key:`plugin`,modules:[`Plugin`,`PluginTools`,`AbstractDz`,`DZapi`,`DNS`,`ListImportedModules`,`Matomo`,`MemoryLeak`,`StopProcess`,`TimeServer`,`WebServer`,`WebUIReactTime`]}];var Zt=[{key:`pairing`,modules:[`Pairing`,`DeviceAnnoucement`,`WidgetCreation`,`Binding`,`ConfigureReporting`]},{key:`update`,modules:[`Heartbeat`,`Input`,`zclDecoder`,`ReadAttributes`,`WidgetUpdate`]},{key:`radio`,modules:[`TransportZigpy`,`Zigpy`,`ZigpyZNP`,`ZigpyEZSP`,`ZigpydeCONZ`,`ZigpyBLZ`]},{key:`ota`,modules:[`OTA`]}];var Jt=[`MatchingNwkId`,`LQIthreshold`,`loggingBackupCount`,`loggingMaxMegaBytes`];var Ht=new Intl.Collator(`en`,{sensitivity:`base`,numeric:!0});var ct=(()=>{class i{apiService;headerService;toastr;translate;tabs;settings=[];categories=[];values={};devices=[];matching=[];search=``;saving=!1;presets=Zt;initial={};defaults={};constructor(e,n,o,l){this.apiService=e,this.headerService=n,this.toastr=o,this.translate=l}ngOnInit(){this.load(),this.apiService.getZDeviceName().subscribe(e=>{this.devices=(e??[]).sort((n,o)=>(n.ZDeviceName||n._NwkId).localeCompare(o.ZDeviceName||o._NwkId))})}get enabled(){return this.categories.flatMap(e=>e.settings.filter(n=>this.values[n.Name]).map(n=>n.Name))}get changes(){return this.settings.map(e=>e.Name).filter(e=>String(this.values[e])!==String(this.initial[e]))}get limits(){return Jt.map(e=>this.settings.find(n=>n.Name===e)).filter(e=>!!e)}shown(e){let n=this.search.trim().toLowerCase();return n?e.settings.filter(o=>o.Name.toLowerCase().includes(n)||this.label(o).toLowerCase().includes(n)):e.settings}onIn(e){return e.settings.filter(n=>this.values[n.Name]).length}label(e){return this.translate.instant(e.Name)}applyPreset(e){e.filter(n=>n in this.values).forEach(n=>this.values[n]=!0)}presetModules(e){return e.filter(n=>n in this.values).join(`, `)}get resettable(){return this.categories.flatMap(e=>e.settings.map(n=>n.Name)).concat(`MatchingNwkId`).filter(e=>e in this.defaults)}get atDefaults(){return this.resettable.every(e=>String(this.values[e])===String(this.defaults[e]))}restoreDefaults(){this.resettable.forEach(e=>this.values[e]=this.defaults[e]),this.matching=oe(this.values.MatchingNwkId)}setMatching(e){this.matching=e??[],this.values.MatchingNwkId=this.matching.length?this.matching.join(`,`):me}restartNeeded(e){return!!e.restart_need}discard(){this.values=w({},this.initial),this.matching=oe(this.values.MatchingNwkId)}save(){let e={};this.changes.forEach(n=>{let o=this.values[n];e[n]={current:typeof o==`boolean`?o?1:0:o}}),this.saving=!0,this.apiService.putSettingsDebug(e).subscribe({next:()=>{this.saving=!1,this.toastr.success(this.translate.instant(`api.global.succes.saved.notify`)),this.load(),this.tabs?.refreshDebug(),this.apiService.getRestartNeeded().subscribe(n=>{n?.RestartNeeded>0&&(this.headerService.setRestart(!0),this.toastr.warning(this.translate.instant(`tools.debug.restart`)))})},error:()=>this.saving=!1})}load(){this.apiService.getSettingsDebug().subscribe(e=>{this.settings=Ce(e),this.initial={},this.defaults={},this.settings.forEach(m=>{this.initial[m.Name]=ie(m),this.defaults[m.Name]=ge(m,m.default_value)}),this.values=w({},this.initial),this.matching=oe(this.values.MatchingNwkId);let n=this.settings.filter(m=>m.DataType===`bool`),o=/* @__PURE__ */ new Set;this.categories=Wt.map(m=>{let u=m.modules.map(C=>n.find(M=>M.Name===C)).filter(C=>!!C);return u.forEach(C=>o.add(C.Name)),{key:m.key,settings:u}});let l=n.filter(m=>!o.has(m.Name));this.categories.push({key:`libraries`,settings:l.filter(m=>m.Name.startsWith(`Python/`))}),this.categories.push({key:`other`,settings:l.filter(m=>!m.Name.startsWith(`Python/`))}),this.categories=this.categories.filter(m=>m.settings.length),this.categories.forEach(m=>m.settings.sort((u,C)=>Ht.compare(u.Name,C.Name)))})}static ɵfac=function(n){return new(n||i)(He(nte),He(R),He(cx),He(eo))};static ɵcmp=$u({type:i,selectors:[[`app-debug-settings`]],viewQuery:function(n,o){if(n&1&&_D(H,5),n&2){let l;zv(l=Lv())&&(o.tabs=l.first)}},standalone:!1,decls:75,vars:31,consts:[[`active`,`debug`],[1,`top`],[1,`card`],[1,`card-body`],[`translate`,`tools.debug.presets.title`,1,`card-title`],[`translate`,`tools.debug.presets.hint`,1,`hint`],[1,`presets`],[`translate`,`tools.debug.limits.title`,1,`card-title`],[`translate`,`tools.debug.limits.hint`,1,`hint`],[1,`card`,`modules`],[1,`modules-head`],[`translate`,`tools.debug.modules.title`,1,`card-title`],[1,`hint`],[1,`head-tools`],[`type`,`search`,1,`form-control`,3,`ngModelChange`,`ngModel`,`placeholder`],[`type`,`button`,1,`btn`,`btn-link`,3,`click`,`disabled`],[1,`categories`],[1,`save-bar`],[1,`hint`,`flex-grow-1`],[`type`,`button`,1,`btn`,`btn-primary`,3,`click`,`disabled`],[`type`,`button`,1,`preset`,3,`click`],[1,`field`],[`for`,`debug-devices`,`translate`,`tools.debug.devices`],[`labelForId`,`debug-devices`,`bindLabel`,`ZDeviceName`,`bindValue`,`_NwkId`,3,`ngModelChange`,`items`,`multiple`,`ngModel`,`placeholder`],[`ng-option-tmp`,``],[1,`font-monospace`],[1,`text-body-secondary`],[1,`field`,`field-inline`],[3,`for`],[1,`hint`,`d-block`,`font-monospace`],[`type`,`number`,`min`,`0`,1,`form-control`,`narrow`,3,`ngModelChange`,`id`,`ngModel`],[`translate`,`tools.debug.restarttag`,1,`tag`],[1,`category`],[1,`form-check`,`form-switch`,`toggle`],[`type`,`checkbox`,`role`,`switch`,1,`form-check-input`,3,`ngModelChange`,`id`,`ngModel`],[1,`form-check-label`,3,`for`],[`type`,`button`,1,`btn`,`btn-outline-secondary`,3,`click`]],template:function(n,o){n&1&&(Qu(0,`app-tools-tabs`,0),YD(1,`

`),Pu(2,`div`,1),YD(3,`
  `),Pu(4,`section`,2),YD(5,`
    `),Pu(6,`div`,3),YD(7,`
      `),Qu(8,`h2`,4),YD(9,`
      `),Qu(10,`p`,5),YD(11,`
      `),Pu(12,`div`,6),YD(13,`
        `),AD(14,jt,11,4,null,null,st),Rv(),YD(16,`
    `),Rv(),YD(17,`
  `),Rv(),YD(18,`

  `),Pu(19,`section`,2),YD(20,`
    `),Pu(21,`div`,3),YD(22,`
      `),Qu(23,`h2`,7),YD(24,`
      `),Qu(25,`p`,8),YD(26,`
      `),AD(27,Vt,3,1,null,null,lt),Rv(),YD(29,`
  `),Rv(),YD(30,`
`),Rv(),YD(31,`

`),Pu(32,`section`,9),YD(33,`
  `),Pu(34,`div`,10),YD(35,`
    `),Pu(36,`div`),YD(37,`
      `),Qu(38,`h2`,11),YD(39,`
      `),Pu(40,`span`,12),YD(41),aL(42,`translate`),Rv(),YD(43,`
    `),Rv(),YD(44,`
    `),Pu(45,`div`,13),YD(46,`
      `),Pu(47,`input`,14),aL(48,`translate`),aL(49,`translate`),RO(),oI(`ngModelChange`,function(m){return Hz(o.search,m)||(o.search=m),m}),Rv(),YD(50,`
      `),Pu(51,`button`,15),tp(`click`,function(){return o.restoreDefaults()}),YD(52),aL(53,`translate`),Rv(),YD(54,`
    `),Rv(),YD(55,`
  `),Rv(),YD(56,`

  `),Pu(57,`div`,16),YD(58,`
    `),AD(59,At,2,1,null,null,st),Rv(),YD(61,`

  `),Pu(62,`div`,17),YD(63,`
    `),Pu(64,`span`,18),YD(65),aL(66,`translate`),Rv(),YD(67,`
    `),ID(68,Lt,5,3),Pu(69,`button`,19),tp(`click`,function(){return o.save()}),YD(70),aL(71,`translate`),Rv(),YD(72,`
  `),Rv(),YD(73,`
`),Rv(),YD(74,`
`)),n&2&&(PC(14),xD(o.presets),PC(13),xD(o.limits),PC(14),jv(cL(42,10,`tools.debug.modules.on`,Yz(25,Se,o.enabled.length))),PC(6),rI(`ngModel`,o.search),Pv(`placeholder`,lL(48,13,`tools.debug.search`)),Yu(`aria-label`,lL(49,15,`tools.debug.search`)),OO(),PC(4),Pv(`disabled`,o.atDefaults),PC(),Bv(`
        `,lL(53,17,`tools.debug.defaults`),`
      `),PC(7),xD(o.categories),PC(6),jv(cL(66,19,`tools.debug.changes`,Yz(27,Se,o.changes.length))),PC(3),TD(o.changes.length?68:-1),PC(),Pv(`disabled`,!o.changes.length||o.saving),PC(),Bv(`
      `,cL(71,22,`tools.bind.save`,Yz(29,Se,o.changes.length)),`
    `))},dependencies:[yp,If,Lg,qo,gf,yo,tD,Lu,$J,H,ZJ],styles:[`.top[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:1.25rem;margin-bottom:1.25rem}.top[_ngcontent-%COMP%] > .card[_ngcontent-%COMP%]{flex:1 1 22rem;min-width:0}.card-title[_ngcontent-%COMP%]{margin-bottom:.25rem;font-size:1rem;font-weight:600}.hint[_ngcontent-%COMP%]{font-size:.8125rem;color:var(--%NS%bs-secondary-color)}.presets[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.75rem}.preset[_ngcontent-%COMP%]{display:flex;flex:1 1 13rem;flex-direction:column;gap:.125rem;align-items:flex-start;min-height:2.75rem;padding:.625rem .75rem;color:var(--%NS%bs-body-color);text-align:left;background:var(--%NS%bs-body-bg);border:1px solid var(--%NS%bs-border-color);border-radius:var(--%NS%bs-border-radius-lg)}.preset[_ngcontent-%COMP%]:hover{border-color:var(--%NS%bs-primary)}.preset[_ngcontent-%COMP%]   b[_ngcontent-%COMP%]{font-size:.875rem}.preset[_ngcontent-%COMP%]   .hint[_ngcontent-%COMP%]{font-size:.75rem}.field[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:.25rem;margin-top:.75rem}.field[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{font-size:.875rem;font-weight:600}.field-inline[_ngcontent-%COMP%]{flex-flow:row wrap;gap:.5rem 1rem;align-items:center;justify-content:space-between}.field-inline[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{flex:1 1 12rem}.narrow[_ngcontent-%COMP%]{width:7rem}.tag[_ngcontent-%COMP%]{padding:0 .5rem;font-size:.6875rem;font-weight:600;color:var(--%NS%bs-warning-text-emphasis);background-color:var(--%NS%bs-warning-bg-subtle);border-radius:999px}.modules-head[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.75rem 1rem;align-items:center;justify-content:space-between;padding:1rem 1rem .75rem;border-bottom:1px solid var(--%NS%bs-border-color-translucent)}.head-tools[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem;align-items:center}.head-tools[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%]{width:16rem}.categories[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:1rem 1.5rem;padding:1rem}.category[_ngcontent-%COMP%]{flex:1 1 15rem;min-width:0}.category[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{display:flex;gap:.5rem;align-items:baseline;justify-content:space-between;margin-bottom:.375rem;font-size:.875rem;font-weight:600}.category[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]   .hint[_ngcontent-%COMP%]{font-size:.75rem;font-weight:400}.toggle[_ngcontent-%COMP%]{min-height:1.875rem;margin:0;padding:.25rem .5rem .25rem 2.75rem;font-size:.8125rem;border-radius:var(--%NS%bs-border-radius)}.toggle.on[_ngcontent-%COMP%]{background-color:var(--%NS%bs-primary-bg-subtle)}.toggle.on[_ngcontent-%COMP%]   .form-check-label[_ngcontent-%COMP%]{font-weight:600}.save-bar[_ngcontent-%COMP%]{position:sticky;bottom:var(--%NS%z4d-status-bar-height, 0);z-index:1;display:flex;flex-wrap:wrap;gap:.5rem .75rem;align-items:center;padding:.75rem 1rem;background-color:var(--%NS%bs-body-bg);border-top:1px solid var(--%NS%bs-border-color-translucent);border-radius:0 0 var(--%NS%bs-border-radius) var(--%NS%bs-border-radius)}`],changeDetection:1})}return i})();var Qt=/* @__PURE__ */ new Set([`password`,`username`,`mode5`,`webusername`,`webpassword`,`network key`,`security_key`]);var dt=`[removed]`;function V(i){if(Array.isArray(i))return i.map(c=>V(c));if(i&&typeof i==`object`){let c={};return Object.keys(i).forEach(e=>{c[e]=Qt.has(e.toLowerCase())?dt:V(i[e])}),c}return typeof i==`string`?i.replace(/(\w+:\/\/)[^/@\s]+@/g,`$1${dt}@`):i}function pt(i,c){let e=Number(i?.Duration??0),n=Number(i?.Starttime??0);return e===255?!0:e>0&&c<n+e}var Ut=[`detail`];var qt=[`clearModal`];var Gt=i=>({date:i});function Kt(i,c){if(i&1&&(YD(0,`
      `),Pu(1,`option`,11),YD(2),Rv(),YD(3,`
    `)),i&2){let e=c.$implicit;PC(),Pv(`value`,e),PC(),jv(e)}}function Yt(i,c){i&1&&(YD(0,`
  `),Pu(1,`section`,12),YD(2,`
    `),Qu(3,`div`,13),YD(4,`
  `),Rv(),YD(5,`
`))}function Xt(i,c){if(i&1&&(YD(0),aL(1,`date`),aL(2,`translate`)),i&2){let e=OD(2).$implicit;Bv(`
                `,cL(2,4,`tools.errors.started`,Yz(7,Gt,cL(1,1,e.start*1e3,`dd/MM HH:mm`))),`
              `)}}function en(i,c){i&1&&(YD(0),aL(1,`translate`)),i&2&&Bv(`
                `,lL(1,1,`tools.errors.earlier`),`
              `)}function tn(i,c){if(i&1&&(YD(0,`
                  `),Pu(1,`span`,20),YD(2),Rv(),YD(3,`
                `)),i&2){let e=OD().$implicit;PC(2),jv(e.code)}}function nn(i,c){if(i&1&&(YD(0,`
                `),Pu(1,`span`,19),YD(2),Rv(),YD(3,`
              `)),i&2){let e=OD().$implicit;PC(2),JD(``,e.device?.name||e.nwkid,` · `,e.nwkid)}}function on(i,c){if(i&1){let e=oz();YD(0,`
            `),Pu(1,`button`,18),tp(`click`,function(){let o=Zk(e).$implicit,l=OD(2).$implicit,m=OD(2);return Kk(m.select(l,o))}),YD(2,`
              `),Pu(3,`span`,19),YD(4,`
                `),Pu(5,`span`),YD(6),aL(7,`date`),Rv(),YD(8,`
                `),ID(9,tn,4,1),Rv(),YD(10,`
              `),Pu(11,`b`),YD(12),Rv(),YD(13,`
              `),ID(14,nn,4,2),Rv(),YD(15,`
          `)}if(i&2){let e=c.$implicit,n=OD(4);PC(),GD(`active`,n.selected===e),Yu(`aria-current`,n.selected===e?`true`:null),PC(5),JD(``,cL(7,8,e.time*1e3,`dd/MM HH:mm:ss`),` · `,e.module),PC(3),TD(e.code?9:-1),PC(3),jv(e.message),PC(2),TD(e.nwkid?14:-1)}}function rn(i,c){if(i&1&&(YD(0,`
          `),Pu(1,`div`,17),YD(2,`
            `),Pu(3,`b`),YD(4,`
              `),ID(5,Xt,3,9)(6,en,2,3),Rv(),YD(7,`
            `),Pu(8,`span`),YD(9),Rv(),YD(10,`
          `),Rv(),YD(11,`
          `),AD(12,on,16,11,null,null,Q_)),i&2){let e=OD().$implicit,n=OD(2);PC(5),TD(e.start?5:6),PC(4),JD(``,e.plugin,` · `,n.shown(e).length),PC(3),xD(n.shown(e))}}function an(i,c){if(i&1&&(YD(0,`
        `),ID(1,rn,14,3)),i&2){let e=c.$implicit,n=OD(2);PC(),TD(n.shown(e).length?1:-1)}}function sn(i,c){if(i&1&&(YD(0,`
            `),Pu(1,`span`,20),YD(2),Rv(),YD(3,`
          `)),i&2){let e=OD();PC(2),jv(e.code)}}function ln(i,c){if(i&1&&(YD(0,`
                `),Qu(1,`dt`,34),YD(2,`
                `),Pu(3,`dd`),YD(4),Rv(),YD(5,`
              `)),i&2){let e=OD(2);PC(4),jv(e.device.name)}}function cn(i,c){if(i&1&&(YD(0,`
                `),Qu(1,`dt`,35),YD(2,`
                `),Pu(3,`dd`),YD(4),Rv(),YD(5,`
              `)),i&2){let e=OD(2);PC(4),jv(e.device.model)}}function dn(i,c){if(i&1&&(YD(0,`
          `),Pu(1,`div`,24),YD(2,`
            `),Qu(3,`h3`,33),YD(4,`
            `),Pu(5,`dl`,26),YD(6,`
              `),ID(7,ln,6,1),Pu(8,`dt`),YD(9,`NwkId`),Rv(),YD(10,`
              `),Pu(11,`dd`,23),YD(12),Rv(),YD(13,`
              `),ID(14,cn,6,1),Rv(),YD(15,`
          `),Rv(),YD(16,`
        `)),i&2){let e=OD();PC(7),TD(e.device?.name?7:-1),PC(5),jv(e.nwkid),PC(2),TD(e.device?.model?14:-1)}}function pn(i,c){if(i&1&&(YD(0,`
          `),Pu(1,`div`,24),YD(2,`
            `),Qu(3,`h3`,36),YD(4,`
            `),Pu(5,`pre`,37),YD(6),Rv(),YD(7,`
          `),Rv(),YD(8,`
        `)),i&2){let e=OD(),n=OD(2);PC(6),jv(n.contextText(e))}}function mn(i,c){if(i&1){let e=oz();YD(0,`
        `),Pu(1,`div`,21),YD(2,`
          `),ID(3,sn,4,1),Pu(4,`h2`),YD(5),Rv(),YD(6,`
          `),Pu(7,`p`,22),YD(8),aL(9,`date`),aL(10,`translate`),aL(11,`translate`),Pu(12,`span`,23),YD(13),Rv(),YD(14,`
          `),Rv(),YD(15,`
        `),Rv(),YD(16,`
        `),ID(17,dn,17,3),Pu(18,`div`,24),YD(19,`
          `),Qu(20,`h3`,25),YD(21,`
          `),Pu(22,`dl`,26),YD(23,`
            `),Qu(24,`dt`,27),YD(25,`
            `),Pu(26,`dd`),YD(27),Rv(),YD(28,`
            `),Qu(29,`dt`,28),YD(30,`
            `),Pu(31,`dd`),YD(32),aL(33,`translate`),Rv(),YD(34,`
            `),Qu(35,`dt`,29),YD(36,`
            `),Pu(37,`dd`),YD(38),Rv(),YD(39,`
            `),Qu(40,`dt`,30),YD(41,`
            `),Pu(42,`dd`),YD(43),Rv(),YD(44,`
          `),Rv(),YD(45,`
        `),Rv(),YD(46,`
        `),ID(47,pn,9,1),Pu(48,`div`,31),YD(49,`
          `),Pu(50,`button`,32),tp(`click`,function(){Zk(e);let o=OD(2);return Kk(o.copyIssue())}),YD(51),aL(52,`translate`),Rv(),YD(53,`
        `),Rv(),YD(54,`
      `)}if(i&2){let e=c,n=OD(2);PC(3),TD(e.code?3:-1),PC(2),jv(e.message),PC(3),tI(`
            `,cL(9,14,e.time*1e3,`dd/MM/yyyy HH:mm:ss`),` · `,lL(10,17,`tools.errors.modulelabel`),`
            `,e.module,` · `,lL(11,19,`tools.errors.thread`),`
            `),PC(5),jv(e.thread),PC(4),TD(e.nwkid?17:-1),PC(10),jv(e.health||`—`),PC(5),jv(lL(33,21,e.pairingOpen?`tools.errors.yes`:`tools.errors.no`)),PC(6),jv(n.selectedSession?.plugin||`—`),PC(5),jv(n.selectedSession?.firmware||`—`),PC(4),TD(e.context?47:-1),PC(4),Bv(`
            `,lL(52,23,`tools.errors.copy`),`
          `)}}function gn(i,c){i&1&&(YD(0,`
        `),Qu(1,`div`,38),YD(2,`
      `))}function un(i,c){if(i&1&&(YD(0,`
  `),Pu(1,`div`,14),YD(2,`
    `),Pu(3,`nav`,15),aL(4,`translate`),YD(5,`
      `),AD(6,an,2,1,null,null,Q_),Rv(),YD(8,`

    `),Pu(9,`section`,16,1),YD(11,`
      `),ID(12,mn,55,25)(13,gn,3,0),Rv(),YD(14,`
  `),Rv(),YD(15,`
`)),i&2){let e,n=OD();PC(3),Yu(`aria-label`,lL(4,2,`tools.tabs.errors`)),PC(3),xD(n.sessions),PC(6),TD((e=n.selected)?12:13,e)}}function xn(i,c){if(i&1){let e=oz();YD(0,`
  `),Pu(1,`div`,39),YD(2,`
    `),Qu(3,`h4`,40),YD(4,`
    `),Pu(5,`button`,41),tp(`click`,function(){let o=Zk(e).$implicit;return Kk(o.dismiss(`cross`))}),Rv(),YD(6,`
  `),Rv(),YD(7,`
  `),Qu(8,`div`,42),YD(9,`
  `),Pu(10,`div`,43),YD(11,`
    `),Pu(12,`button`,8),tp(`click`,function(){let o=Zk(e).$implicit;return Kk(o.dismiss(`cancel`))}),YD(13),aL(14,`translate`),Rv(),YD(15,`
    `),Pu(16,`button`,44),tp(`click`,function(){let o=Zk(e).$implicit;return Kk(o.close(`clear`))}),YD(17),aL(18,`translate`),Rv(),YD(19,`
  `),Rv(),YD(20,`
`)}i&2&&(PC(13),Bv(`
      `,lL(14,2,`tools.bind.cancel`),`
    `),PC(4),Bv(`
      `,lL(18,4,`tools.errors.clear.confirm`),`
    `))}var mt=(()=>{class i{apiService;clipboard;headerService;modalService;fileSaverService;toastr;translate;detailRef;clearModal;sessions=[];raw=null;loaded=!1;search=``;module=``;selected=null;selectedSession=null;constructor(e,n,o,l,m,u,C){this.apiService=e,this.clipboard=n,this.headerService=o,this.modalService=l,this.fileSaverService=m,this.toastr=u,this.translate=C}ngOnInit(){this.load()}get modules(){return[...new Set(this.sessions.flatMap(e=>e.errors.map(n=>n.module)))].filter(e=>e).sort()}get count(){return this.sessions.reduce((e,n)=>e+n.errors.length,0)}shown(e){let n=this.search.trim().toLowerCase();return e.errors.filter(o=>(!this.module||o.module===this.module)&&(!n||[o.message,o.module,o.nwkid,o.code,o.device?.name,o.device?.model].some(l=>l?.toLowerCase().includes(n))))}select(e,n){this.selected=n,this.selectedSession=e,setTimeout(()=>{let o=this.detailRef?.nativeElement;o&&o.getBoundingClientRect().top>window.innerHeight&&o.scrollIntoView({behavior:`smooth`,block:`start`})})}load(){this.apiService.getLogErrorHistory().subscribe(e=>{this.raw=e,this.sessions=this.parse(e),this.loaded=!0,this.headerService.setError(!1);let n=this.sessions.find(o=>o.errors.length);n&&!this.selected&&this.select(n,n.errors[0])})}download(){let e=new Blob([JSON.stringify(V(this.raw??{}),null,2)],{type:this.fileSaverService.genType(`z4d-errors.json`)});this.fileSaverService.save(e,`z4d-errors.json`)}copyIssue(){let e=this.selected,n=this.selectedSession,o=[`**Error**: ${e.message}`,``,`- Time: ${(/* @__PURE__ */ new Date(e.time*1e3)).toISOString()}`,`- Module: ${e.module} (thread ${e.thread})`,e.code?`- Error code: ${e.code}`:null,e.nwkid?`- Device: ${e.nwkid}${e.device?` \xB7 ${e.device.model} \xB7 ${e.device.manufacturer}`:``}`:null,`- Plugin: ${n?.plugin||`?`} \xB7 coordinator firmware ${n?.firmware||`?`}`,`- Plugin health: ${e.health} \xB7 pairing open: ${e.pairingOpen?`yes`:`no`}`,e.context?[``,"```json",JSON.stringify(V(e.context),null,2),"```"].join(`
`):null].filter(l=>l!==null);this.clipboard.copy(o.join(`
`))?this.toastr.success(this.translate.instant(`tools.errors.copied`)):this.toastr.error(this.translate.instant(`tools.copy.failed`))}confirmClear(){this.modalService.open(this.clearModal,{ariaLabelledBy:`clear-title`}).result.then(()=>this.apiService.clearLogErrorHistory().subscribe(()=>{this.toastr.success(this.translate.instant(`tools.errors.cleared`)),this.selected=null,this.load()}),()=>{})}contextText(e){return typeof e.context==`string`?e.context:JSON.stringify(e.context,null,2)}parse(e){if(!e||typeof e!=`object`)return[];let n=o=>Object.keys(o).filter(l=>/^\d+$/.test(l)).map(l=>o[l]).filter(l=>l&&typeof l==`object`);return n(e).map(o=>({start:o.StartTime??null,plugin:o.PluginVersion??``,firmware:[o.FirmwareMajorVersion,o.FirmwareVersion].filter(l=>l).join(` `),errors:n(o).filter(l=>`message`in l).map(l=>this.entry(l)).sort((l,m)=>m.time-l.time)})).filter(o=>o.errors.length).sort((o,l)=>(l.start??l.errors[0].time)-(o.start??o.errors[0].time))}entry(e){let n=e.context??null,o=n&&typeof n==`object`?n[`Error code`]??null:null,l=e.DeviceInfos,m=e.Time??0;return{time:m,module:e.Module??``,thread:e.Thread??``,nwkid:e.nwkid??``,message:String(e.message??``),health:e.PluginHealth??``,pairingOpen:pt(e.PermitToJoin,m),code:o,context:n,device:l?{name:l.ZDeviceName??``,model:l.Model??``,manufacturer:l.Manufacturer??l.MacCapa??``}:null}}static ɵfac=function(n){return new(n||i)(He(nte),He(v),He(R),He(K0),He(I),He(cx),He(eo))};static ɵcmp=$u({type:i,selectors:[[`app-error`]],viewQuery:function(n,o){if(n&1&&_D(Ut,5)(qt,5),n&2){let l;zv(l=Lv())&&(o.detailRef=l.first),zv(l=Lv())&&(o.clearModal=l.first)}},standalone:!1,decls:39,vars:26,consts:[[`clearModal`,``],[`detail`,``],[`active`,`error`],[1,`toolbar`],[`type`,`search`,1,`form-control`,`search`,3,`ngModelChange`,`ngModel`,`placeholder`],[1,`form-select`,`module`,3,`ngModelChange`,`ngModel`],[`value`,``],[1,`actions`],[`type`,`button`,1,`btn`,`btn-outline-secondary`,3,`click`],[`type`,`button`,1,`btn`,`btn-outline-secondary`,3,`click`,`disabled`],[`type`,`button`,1,`btn`,`btn-outline-danger`,3,`click`,`disabled`],[3,`value`],[1,`card`],[`translate`,`tools.errors.none`,1,`card-body`,`hint`],[1,`errors-layout`],[1,`card`,`list`],[1,`card`,`detail`],[1,`session`],[`type`,`button`,1,`entry`,3,`click`],[1,`meta`],[1,`code`],[1,`detail-head`],[1,`hint`,`m-0`],[1,`font-monospace`],[1,`detail-section`],[`translate`,`tools.errors.plugin`],[1,`facts`],[`translate`,`tools.errors.health`],[`translate`,`tools.errors.pairing`],[`translate`,`tools.errors.version`],[`translate`,`tools.errors.firmware`],[1,`detail-actions`],[`type`,`button`,1,`btn`,`btn-primary`,3,`click`],[`translate`,`tools.errors.device`],[`translate`,`tools.errors.name`],[`translate`,`admin.provisioning.field.model`],[`translate`,`tools.errors.context`],[1,`context`],[`translate`,`tools.errors.pick`,1,`card-body`,`hint`],[1,`modal-header`],[`id`,`clear-title`,`translate`,`tools.errors.clear.title`,1,`modal-title`],[`type`,`button`,`aria-label`,`Close`,1,`btn-close`,3,`click`],[`translate`,`tools.errors.clear.text`,1,`modal-body`],[1,`modal-footer`],[`type`,`button`,1,`btn`,`btn-danger`,3,`click`]],template:function(n,o){if(n&1){let l=oz();Qu(0,`app-tools-tabs`,2),YD(1,`

`),Pu(2,`div`,3),YD(3,`
  `),Pu(4,`input`,4),aL(5,`translate`),aL(6,`translate`),RO(),oI(`ngModelChange`,function(u){return Zk(l),Hz(o.search,u)||(o.search=u),Kk(u)}),Rv(),YD(7,`
  `),Pu(8,`select`,5),aL(9,`translate`),RO(),oI(`ngModelChange`,function(u){return Zk(l),Hz(o.module,u)||(o.module=u),Kk(u)}),YD(10,`
    `),Pu(11,`option`,6),YD(12),aL(13,`translate`),Rv(),YD(14,`
    `),AD(15,Kt,4,2,null,null,J_),Rv(),YD(17,`
  `),Pu(18,`div`,7),YD(19,`
    `),Pu(20,`button`,8),tp(`click`,function(){return o.load()}),YD(21),aL(22,`translate`),Rv(),YD(23,`
    `),Pu(24,`button`,9),tp(`click`,function(){return o.download()}),YD(25),aL(26,`translate`),Rv(),YD(27,`
    `),Pu(28,`button`,10),tp(`click`,function(){return o.confirmClear()}),YD(29),aL(30,`translate`),Rv(),YD(31,`
  `),Rv(),YD(32,`
`),Rv(),YD(33,`

`),ID(34,Yt,6,0)(35,un,16,4),ED(36,xn,21,6,`ng-template`,null,0,dL),YD(38,`
`)}n&2&&(PC(4),rI(`ngModel`,o.search),Pv(`placeholder`,lL(5,12,`tools.errors.search`)),Yu(`aria-label`,lL(6,14,`tools.errors.search`)),OO(),PC(4),rI(`ngModel`,o.module),Yu(`aria-label`,lL(9,16,`tools.errors.module`)),OO(),PC(4),jv(lL(13,18,`tools.errors.allmodules`)),PC(3),xD(o.modules),PC(6),Bv(`
      `,lL(22,20,`tools.data.refresh`),`
    `),PC(3),Pv(`disabled`,!o.count),PC(),Bv(`
      `,lL(26,22,`tools.errors.download`),`
    `),PC(3),Pv(`disabled`,!o.count),PC(),Bv(`
      `,lL(30,24,`tools.errors.clear`),`
    `),PC(5),TD(o.loaded&&!o.count?34:35))},dependencies:[Wp,qp,yp,Hr,qo,yo,$J,H,x1,ZJ],styles:[`.toolbar[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.625rem;align-items:center;margin-bottom:1rem}.search[_ngcontent-%COMP%]{flex:1 1 16rem;max-width:26rem}.module[_ngcontent-%COMP%]{width:auto;min-width:11rem}.actions[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem;margin-left:auto}.hint[_ngcontent-%COMP%]{font-size:.8125rem;color:var(--%NS%bs-secondary-color)}.errors-layout[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:1.25rem;align-items:flex-start}.list[_ngcontent-%COMP%]{flex:1 1 22rem;max-height:75vh;overflow-y:auto}@media(width>=992px){.list[_ngcontent-%COMP%]{max-width:30rem}}.session[_ngcontent-%COMP%]{position:sticky;top:0;display:flex;gap:.5rem;justify-content:space-between;padding:.5rem .875rem;font-size:.75rem;color:var(--%NS%bs-secondary-color);background-color:var(--%NS%bs-tertiary-bg);border-bottom:1px solid var(--%NS%bs-border-color)}.session[_ngcontent-%COMP%]   b[_ngcontent-%COMP%]{color:var(--%NS%bs-body-color)}.entry[_ngcontent-%COMP%]{display:block;width:100%;padding:.625rem .875rem;color:var(--%NS%bs-body-color);text-align:left;background:var(--%NS%bs-body-bg);border:0;border-bottom:1px solid var(--%NS%bs-border-color-translucent)}.entry[_ngcontent-%COMP%]   b[_ngcontent-%COMP%]{display:block;margin:.125rem 0;font-size:.8125rem;font-weight:600}.entry[_ngcontent-%COMP%]:hover{background-color:var(--%NS%bs-tertiary-bg)}.entry.active[_ngcontent-%COMP%]{background-color:var(--%NS%bs-primary-bg-subtle)}.entry.active[_ngcontent-%COMP%]   b[_ngcontent-%COMP%]{color:var(--%NS%bs-primary-text-emphasis)}.meta[_ngcontent-%COMP%]{display:flex;gap:.5rem;justify-content:space-between;font-size:.75rem;color:var(--%NS%bs-secondary-color)}.code[_ngcontent-%COMP%]{display:inline-block;padding:0 .375rem;font-family:var(--%NS%bs-font-monospace);font-size:.75rem;color:var(--%NS%bs-danger-text-emphasis);background-color:var(--%NS%bs-danger-bg-subtle);border-radius:var(--%NS%bs-border-radius-sm)}.detail[_ngcontent-%COMP%]{flex:999 1 28rem;min-width:0}.detail-head[_ngcontent-%COMP%]{padding:1rem;border-bottom:1px solid var(--%NS%bs-border-color-translucent)}.detail-head[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{margin:.375rem 0 .25rem;font-size:1.125rem;font-weight:600;overflow-wrap:anywhere}.detail-section[_ngcontent-%COMP%]{padding:.875rem 1rem;border-bottom:1px solid var(--%NS%bs-border-color-translucent)}.detail-section[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{margin-bottom:.5rem;font-size:.75rem;font-weight:600;color:var(--%NS%bs-secondary-color);text-transform:uppercase;letter-spacing:.04em}.facts[_ngcontent-%COMP%]{display:grid;grid-template-columns:max-content auto;gap:.25rem 1.25rem;margin:0;font-size:.875rem}.facts[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%]{font-weight:400;color:var(--%NS%bs-secondary-color)}.facts[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%]{margin:0;overflow-wrap:anywhere}.context[_ngcontent-%COMP%]{max-height:16rem;margin:0;padding:.625rem .75rem;overflow:auto;font-size:.78rem;white-space:pre-wrap;background-color:var(--%NS%bs-tertiary-bg);border:1px solid var(--%NS%bs-border-color-translucent);border-radius:var(--%NS%bs-border-radius)}.detail-actions[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem;padding:.875rem 1rem}`],changeDetection:1})}return i})();var _n=[`TimeStamps`,`TimeStamp`,`Stamp`,`Time`,`StartTime`,`LastSeen`,`BatteryUpdateTime`,`TargetTime`,`BatteryPercentage_TimeStamp`,`BatteryVoltage_TimeStamp`,`PairingTime`];function gt(i,c){return _n.includes(i)&&c>0?new x1(`en-US`).transform(Number((c*1e3).toFixed(0)),`dd/MM/yyyy HH:mm:ss`):c}var fn=[`viewer`];var vn=[`layout`];var Pe=(i,c)=>c.key;function bn(i,c){if(i&1){let e=oz();YD(0,`
            `),Pu(1,`label`,15),YD(2,`
              `),Pu(3,`input`,16),tp(`change`,function(){let o=Zk(e).$implicit,l=OD();return Kk(l.toggleBundle(o.key))}),Rv(),YD(4,`
              `),Pu(5,`span`,17),YD(6),aL(7,`translate`),Rv(),YD(8,`
            `),Rv(),YD(9,`
          `)}if(i&2){let e=c.$implicit,n=OD();PC(3),Pv(`checked`,n.bundleSelected.has(e.key)),PC(3),jv(lL(7,2,`tools.data.`+e.key))}}function hn(i,c){i&1&&(YD(0,`
              `),Qu(1,`span`,18),YD(2,`
            `))}function Cn(i,c){if(i&1){let e=oz();YD(0,`
                  `),Pu(1,`div`,22),YD(2,`
                    `),Pu(3,`div`,23),YD(4,`
                      `),Pu(5,`b`),YD(6),aL(7,`translate`),Rv(),YD(8,`
                      `),Pu(9,`span`,24),YD(10),aL(11,`translate`),Rv(),YD(12,`
                    `),Rv(),YD(13,`
                    `),Pu(14,`div`,25),YD(15,`
                      `),Pu(16,`button`,26),tp(`click`,function(){let o=Zk(e).$implicit,l=OD(2);return Kk(l.view(o))}),YD(17),aL(18,`translate`),Rv(),YD(19,`
                      `),Pu(20,`button`,26),tp(`click`,function(){let o=Zk(e).$implicit,l=OD(2);return Kk(l.download(o))}),YD(21),aL(22,`translate`),Rv(),YD(23,`
                    `),Rv(),YD(24,`
                  `),Rv(),YD(25,`
                `)}if(i&2){let e=c.$implicit,n=OD(2);PC(),GD(`active`,n.viewed?.key===e.key),PC(5),jv(lL(7,6,`tools.data.`+e.key)),PC(4),jv(lL(11,8,`tools.data.`+e.key+`.hint`)),PC(7),Bv(`
                        `,lL(18,10,`tools.data.view`),`
                      `),PC(4),Bv(`
                        `,lL(22,12,`tools.data.download`),`
                      `)}}function yn(i,c){if(i&1){let e=oz();YD(0,`
                  `),Pu(1,`div`,22),YD(2,`
                    `),Pu(3,`div`,23),YD(4,`
                      `),Qu(5,`b`,27),YD(6,`
                      `),Pu(7,`span`,24),YD(8),Rv(),YD(9,`
                    `),Rv(),YD(10,`
                    `),Pu(11,`div`,25),YD(12,`
                      `),Pu(13,`button`,26),tp(`click`,function(){Zk(e);let o=OD(2);return Kk(o.downloadLog())}),YD(14),aL(15,`translate`),Rv(),YD(16,`
                    `),Rv(),YD(17,`
                  `),Rv(),YD(18,`
                `)}if(i&2){let e=OD(2);PC(8),jv(e.logFile.Filename),PC(6),Bv(`
                        `,lL(15,2,`tools.data.download`),`
                      `)}}function wn(i,c){if(i&1&&(YD(0,`
            `),Pu(1,`div`,19),YD(2,`
              `),Pu(3,`p`,20),YD(4),aL(5,`translate`),Rv(),YD(6,`
              `),Pu(7,`div`,21),YD(8,`
                `),AD(9,Cn,26,14,null,null,Pe),ID(11,yn,19,4),Rv(),YD(12,`
            `),Rv(),YD(13,`
          `)),i&2){let e=c.$implicit,n=OD();PC(),UD(`flex-basis`,n.groupBasis(e),`rem`),PC(3),jv(lL(5,4,`tools.data.group.`+e.key)),PC(5),xD(e.sources),PC(2),TD(e.key===`plugin`&&n.logFile?11:-1)}}function Sn(i,c){if(i&1&&(YD(0),aL(1,`date`)),i&2){let e=OD(2);Bv(`
              \xB7 `,cL(1,1,e.readAt,`HH:mm:ss`),`
            `)}}function Mn(i,c){i&1&&(YD(0,`
          `),Qu(1,`span`,37),YD(2,`
        `))}function Pn(i,c){if(i&1&&(YD(0,`
          `),Qu(1,`ngx-json-viewer`,38),YD(2,`
        `)),i&2){let e=OD(2);PC(),Pv(`json`,e.json)(`expanded`,!1)}}function En(i,c){if(i&1){let e=oz();YD(0,`
    `),Pu(1,`div`,28),aL(2,`translate`),aL(3,`translate`),tp(`pointerdown`,function(o){Zk(e);let l=OD();return Kk(l.startResize(o))})(`pointermove`,function(o){Zk(e);let l=OD();return Kk(l.resize(o))})(`pointerup`,function(o){Zk(e);let l=OD();return Kk(l.endResize(o))})(`pointercancel`,function(o){Zk(e);let l=OD();return Kk(l.endResize(o))})(`dblclick`,function(){Zk(e);let o=OD();return Kk(o.resetWidth())})(`keydown`,function(o){Zk(e);let l=OD();return Kk(l.resizeByKey(o))}),Rv(),YD(4,`
    `),Pu(5,`aside`,29,1),aL(7,`translate`),YD(8,`
      `),Pu(9,`div`,30),YD(10,`
        `),Pu(11,`div`),YD(12,`
          `),Pu(13,`h2`,31),YD(14),aL(15,`translate`),Rv(),YD(16,`
          `),Pu(17,`span`,32),YD(18),ID(19,Sn,2,4),Rv(),YD(20,`
        `),Rv(),YD(21,`
        `),Pu(22,`button`,33),aL(23,`translate`),tp(`click`,function(){Zk(e);let o=OD();return Kk(o.close())}),Rv(),YD(24,`
      `),Rv(),YD(25,`
      `),Pu(26,`div`,34),YD(27,`
        `),Pu(28,`button`,35),tp(`click`,function(){Zk(e);let o=OD();return Kk(o.copy())}),YD(29),aL(30,`translate`),Rv(),YD(31,`
        `),Pu(32,`button`,26),tp(`click`,function(){Zk(e);let o=OD();return Kk(o.download(o.viewed))}),YD(33),aL(34,`translate`),Rv(),YD(35,`
        `),Pu(36,`button`,35),tp(`click`,function(){Zk(e);let o=OD();return Kk(o.refresh())}),YD(37),aL(38,`translate`),Rv(),YD(39,`
      `),Rv(),YD(40,`
      `),Pu(41,`div`,36),YD(42,`
        `),ID(43,Mn,3,0)(44,Pn,3,2),Rv(),YD(45,`
    `),Rv(),YD(46,`
  `)}if(i&2){let e=OD();PC(),Pv(`title`,lL(2,16,`tools.data.resize`)),Yu(`aria-label`,lL(3,18,`tools.data.resize`))(`aria-valuenow`,e.viewerWidth),PC(4),UD(`--%NS%viewer-width`,e.viewerWidth?e.viewerWidth+`px`:null),Yu(`aria-label`,lL(7,20,`tools.data.`+e.viewed.key)),PC(9),jv(lL(15,22,`tools.data.`+e.viewed.key)),PC(4),Bv(`
            GET `,e.viewed.route,`
            `),PC(),TD(e.readAt&&!e.loading?19:-1),PC(3),Yu(`aria-label`,lL(23,24,`tools.data.close`)),PC(6),Pv(`disabled`,e.loading),PC(),Bv(`
          `,lL(30,26,`tools.data.copy`),`
        `),PC(4),Bv(`
          `,lL(34,28,`tools.data.download`),`
        `),PC(3),Pv(`disabled`,e.loading),PC(),Bv(`
          `,lL(38,30,`tools.data.refresh`),`
        `),PC(6),TD(e.loading?43:44)}}var ut=(()=>{class i{apiService;clipboard;headerService;fileSaverService;toastr;translate;viewerRef;layoutRef;logFile=null;groups=[];bundle=[];bundleSelected=/* @__PURE__ */ new Set([`infos`,`plugin-health`,`plugin-stat`,`coordinator`,`settings`,`errors`]);bundling=!1;viewed=null;json=null;readAt=null;loading=!1;viewerWidth=kn();dragFrom=null;sources;constructor(e,n,o,l,m,u){this.apiService=e,this.clipboard=n,this.headerService=o,this.fileSaverService=l,this.toastr=m,this.translate=u}ngOnInit(){let e=this.apiService,n=(m,u,C)=>({key:m,route:u,load:C}),o=[n(`infos`,`/plugin`,()=>e.getPlugin()),n(`plugin-health`,`/plugin-health`,()=>e.getPluginhealth()),n(`plugin-stat`,`/plugin-stat`,()=>e.getPluginStats()),n(`settings`,`/setting`,()=>e.getSettings()),n(`domoticz-env`,`/domoticz-env`,()=>e.getDomoticzEnv()),n(`zdevice-raw`,`/zdevice-raw`,()=>e.getRawZDevices()),n(`zdevice-name`,`/zdevice-name`,()=>e.getZDeviceName()),n(`ieee2nwk-raw`,`/ieee2nwk-raw`,()=>e.getIeee2nwkRaw()),n(`zgp-device-raw`,`/zgp-device-raw`,()=>e.getRawZgpDevices()),n(`battery-state`,`/battery-state`,()=>e.getBatteryState()),n(`non-optimized`,`/non-optmize-device-configuration`,()=>this.nonOptimized()),n(`zgroups`,`/zgroup`,()=>e.getZGroups()),n(`zgroup-list-available-device`,`/zgroup-list-available-device`,()=>e.getZGroupDevicesAvalaible()),n(`coordinator`,`/coordinator`,()=>e.getCoordinator()),n(`ota-firmware-available`,`/ota-firmware-available`,()=>e.getOtaFirmwareAvailable()),n(`zlinky`,`/zlinky`,()=>e.getZlinky()),n(`gamma-troniques-ticmeter`,`/gamma-troniques-ticmeter`,()=>e.getGammaTroniqueTicmeter()),n(`chameleon-ticmeter`,`/chameleon-ticmeter`,()=>e.getChameleonTicmeter()),n(`help`,`/help`,()=>e.getHelp()),n(`errors`,`/log-error-history`,()=>e.getLogErrorHistory())];this.sources=Object.fromEntries(o.map(m=>[m.key,m]));let l=(...m)=>m.map(u=>this.sources[u]);this.groups=[{key:`plugin`,sources:l(`infos`,`plugin-health`,`plugin-stat`,`settings`,`domoticz-env`)},{key:`devices`,sources:l(`zdevice-raw`,`zdevice-name`,`zgp-device-raw`,`ieee2nwk-raw`,`battery-state`,`non-optimized`)},{key:`groups`,sources:l(`zgroups`,`zgroup-list-available-device`)},{key:`coordinator`,sources:l(`coordinator`,`ota-firmware-available`)},{key:`manufacturer`,sources:l(`zlinky`,`gamma-troniques-ticmeter`,`chameleon-ticmeter`)},{key:`reference`,sources:l(`help`)}],this.bundle=l(`infos`,`plugin-health`,`plugin-stat`,`coordinator`,`settings`,`errors`,`zdevice-raw`,`zdevice-name`,`zgp-device-raw`,`zgroups`,`battery-state`),this.apiService.getLog().subscribe(m=>this.logFile=m?.URL?m:null),this.apiService.getPlugin().subscribe(m=>{r(m)||this.groups.forEach(u=>u.sources=u.sources.filter(C=>C.key!==`zgp-device-raw`))})}view(e){this.viewed=e,this.json=null,this.loading=!0,setTimeout(()=>{let n=this.viewerRef?.nativeElement;n&&n.getBoundingClientRect().top>window.innerHeight&&n.scrollIntoView({behavior:`smooth`,block:`start`})}),e.load().pipe(Br(()=>this.loading=!1)).subscribe(n=>{this.json=JSON.parse(JSON.stringify(n??null),gt),this.readAt=/* @__PURE__ */ new Date})}refresh(){this.viewed&&this.view(this.viewed)}close(){this.viewed=null,this.json=null}download(e){e.load().subscribe(n=>this.save(`z4d-${e.key}.json`,V(n)))}copy(){this.clipboard.copy(JSON.stringify(V(this.json),null,2))?this.toastr.success(this.translate.instant(`tools.data.copied`)):this.toastr.error(this.translate.instant(`tools.copy.failed`))}toggleBundle(e){this.bundleSelected.has(e)?this.bundleSelected.delete(e):this.bundleSelected.add(e)}downloadBundle(){let e=this.bundle.filter(n=>this.bundleSelected.has(n.key));e.length&&(this.bundling=!0,Ls(e.map(n=>n.load().pipe(Y(()=>ge$1({error:`not available`}))))).pipe(Br(()=>this.bundling=!1)).subscribe(n=>{let o={exported:(/* @__PURE__ */ new Date()).toISOString(),sources:{}};e.forEach((l,m)=>o.sources[l.route]=V(n[m])),this.bundleSelected.has(`errors`)&&this.headerService.setError(!1),this.save(`z4d-support-${this.stamp()}.json`,o)}))}groupBasis(e){return Math.min(e.sources.length,3)*15}startResize(e){let n=this.viewerRef?.nativeElement;!n||e.button!==0||(e.target.setPointerCapture(e.pointerId),this.dragFrom={x:e.clientX,width:n.getBoundingClientRect().width},e.preventDefault())}resize(e){this.dragFrom&&this.setWidth(this.dragFrom.width-(e.clientX-this.dragFrom.x))}endResize(e){this.dragFrom&&(e.target.releasePointerCapture?.(e.pointerId),this.dragFrom=null,Me(this.viewerWidth))}resizeByKey(e){let n=e.key===`ArrowLeft`?32:e.key===`ArrowRight`?-32:0,o=this.viewerRef?.nativeElement;n&&o&&(e.preventDefault(),this.setWidth(o.getBoundingClientRect().width+n),Me(this.viewerWidth))}resetWidth(){this.viewerWidth=null,Me(null)}setWidth(e){let n=this.layoutRef?.nativeElement.getBoundingClientRect().width??window.innerWidth;this.viewerWidth=Math.round(Math.max(On,Math.min(e,n-Tn)))}downloadLog(){let e=this.logFile;this.apiService.downloadLog(e.URL).subscribe(n=>this.fileSaverService.save(n.body,e.Filename))}nonOptimized(){return this.apiService.getZDeviceName().pipe($(e=>(e??[]).filter(n=>!n.CertifiedDevice)),Tt$1(e=>e.length?Ls(e.map(n=>this.apiService.getNonOptimizedDevice(n._NwkId))):ge$1([])))}save(e,n){let o=new Blob([JSON.stringify(n,null,2)],{type:this.fileSaverService.genType(e)});this.fileSaverService.save(o,e)}stamp(){let e=/* @__PURE__ */ new Date,n=o=>String(o).padStart(2,`0`);return`${e.getFullYear()}${n(e.getMonth()+1)}${n(e.getDate())}-${n(e.getHours())}${n(e.getMinutes())}`}static ɵfac=function(n){return new(n||i)(He(nte),He(v),He(R),He(I),He(cx),He(eo))};static ɵcmp=$u({type:i,selectors:[[`app-tools`]],viewQuery:function(n,o){if(n&1&&_D(fn,5)(vn,5),n&2){let l;zv(l=Lv())&&(o.viewerRef=l.first),zv(l=Lv())&&(o.layoutRef=l.first)}},standalone:!1,decls:49,vars:6,consts:[[`layout`,``],[`viewer`,``],[`active`,`link`],[1,`data-layout`],[1,`data-main`],[1,`card`],[1,`card-body`],[`translate`,`tools.data.bundle.title`,1,`card-title`],[`translate`,`tools.data.bundle.subtitle`,1,`hint`],[1,`bundle`],[1,`bundle-foot`],[`translate`,`tools.data.bundle.redacted`,1,`hint`],[`type`,`button`,1,`btn`,`btn-primary`,3,`click`,`disabled`],[`translate`,`tools.data.views.title`,1,`card-title`],[1,`groups`],[1,`form-check`],[`type`,`checkbox`,1,`form-check-input`,3,`change`,`checked`],[1,`form-check-label`],[`aria-hidden`,`true`,1,`spinner-border`,`spinner-border-sm`,`me-1`],[1,`group`],[1,`section-title`],[1,`sources`],[1,`source`],[1,`source-text`],[1,`hint`],[1,`source-actions`],[`type`,`button`,1,`btn`,`btn-sm`,`btn-outline-secondary`,3,`click`],[`translate`,`tools.data.log`],[`role`,`separator`,`tabindex`,`0`,`aria-orientation`,`vertical`,1,`splitter`,3,`pointerdown`,`pointermove`,`pointerup`,`pointercancel`,`dblclick`,`keydown`,`title`],[1,`card`,`viewer`],[1,`viewer-head`],[1,`card-title`],[1,`hint`,`font-monospace`],[`type`,`button`,1,`btn-close`,3,`click`],[1,`viewer-actions`],[`type`,`button`,1,`btn`,`btn-sm`,`btn-outline-secondary`,3,`click`,`disabled`],[1,`viewer-body`],[`role`,`status`,1,`spinner-border`,`spinner-border-sm`,`text-primary`],[3,`json`,`expanded`]],template:function(n,o){n&1&&(Qu(0,`app-tools-tabs`,2),YD(1,`

`),Pu(2,`div`,3,0),YD(4,`
  `),Pu(5,`div`,4),YD(6,`
    `),Pu(7,`section`,5),YD(8,`
      `),Pu(9,`div`,6),YD(10,`
        `),Qu(11,`h2`,7),YD(12,`
        `),Qu(13,`p`,8),YD(14,`
        `),Pu(15,`div`,9),YD(16,`
          `),AD(17,bn,10,4,null,null,Pe),Rv(),YD(19,`
        `),Pu(20,`div`,10),YD(21,`
          `),Qu(22,`span`,11),YD(23,`
          `),Pu(24,`button`,12),tp(`click`,function(){return o.downloadBundle()}),YD(25,`
            `),ID(26,hn,3,0),YD(27),aL(28,`translate`),Rv(),YD(29,`
        `),Rv(),YD(30,`
      `),Rv(),YD(31,`
    `),Rv(),YD(32,`

    `),Pu(33,`section`,5),YD(34,`
      `),Pu(35,`div`,6),YD(36,`
        `),Qu(37,`h2`,13),YD(38,`
        `),Pu(39,`div`,14),YD(40,`
          `),AD(41,wn,14,6,null,null,Pe),Rv(),YD(43,`
      `),Rv(),YD(44,`
    `),Rv(),YD(45,`
  `),Rv(),YD(46,`

  `),ID(47,En,47,32),Rv(),YD(48,`
`)),n&2&&(PC(17),xD(o.bundle),PC(7),Pv(`disabled`,!o.bundleSelected.size||o.bundling),PC(2),TD(o.bundling?26:-1),PC(),Bv(`
            `,lL(28,4,`tools.data.bundle.download`),`
          `),PC(14),xD(o.groups),PC(6),TD(o.viewed?47:-1))},dependencies:[$J,ot,H,x1,ZJ],styles:[`.data-layout[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:1.25rem;align-items:flex-start}.data-main[_ngcontent-%COMP%]{display:flex;flex:999 1 32rem;flex-direction:column;gap:1.25rem;min-width:0}.card-title[_ngcontent-%COMP%]{margin-bottom:.25rem;font-size:1rem;font-weight:600}.hint[_ngcontent-%COMP%]{display:block;font-size:.8125rem;color:var(--%NS%bs-secondary-color)}.bundle[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.25rem 1rem;margin:.75rem 0;font-size:.875rem}.bundle[_ngcontent-%COMP%]   .form-check[_ngcontent-%COMP%]{flex:0 1 13rem}.bundle-foot[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.75rem;align-items:center;justify-content:space-between}.bundle-foot[_ngcontent-%COMP%]   .hint[_ngcontent-%COMP%]{flex:1 1 16rem}.groups[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:0 1.25rem}.group[_ngcontent-%COMP%]{flex-grow:1;flex-shrink:1;min-width:0}.section-title[_ngcontent-%COMP%]{margin:1rem 0 .5rem;font-size:.75rem;font-weight:600;color:var(--%NS%bs-secondary-color);text-transform:uppercase;letter-spacing:.04em}.sources[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.625rem}.source[_ngcontent-%COMP%]{display:flex;flex:1 1 18rem;gap:.75rem;align-items:center;min-width:0;padding:.625rem .75rem;font-size:.875rem;border:1px solid var(--%NS%bs-border-color);border-radius:var(--%NS%bs-border-radius-lg)}.source.active[_ngcontent-%COMP%]{background-color:var(--%NS%bs-primary-bg-subtle);border-color:var(--%NS%bs-primary)}.source[_ngcontent-%COMP%]   .hint[_ngcontent-%COMP%]{font-size:.75rem}.source-text[_ngcontent-%COMP%]{flex:1 1 auto;min-width:0}.source-actions[_ngcontent-%COMP%]{flex:none}.source-actions[_ngcontent-%COMP%], .viewer-actions[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.375rem}.viewer[_ngcontent-%COMP%]{flex:1 1 22rem;min-width:0}.splitter[_ngcontent-%COMP%]{display:none}@media(width>=992px){.data-layout[_ngcontent-%COMP%]{flex-wrap:nowrap;gap:0}.data-main[_ngcontent-%COMP%]{flex:1 1 0}.splitter[_ngcontent-%COMP%]{display:block;flex:none;align-self:stretch;width:1.25rem;cursor:col-resize;touch-action:none;background:linear-gradient(var(--%NS%bs-border-color),var(--%NS%bs-border-color)) center/2px 100% no-repeat;border-radius:var(--%NS%bs-border-radius);opacity:.6}.splitter[_ngcontent-%COMP%]:hover, .splitter[_ngcontent-%COMP%]:focus-visible{background-image:linear-gradient(var(--%NS%bs-primary),var(--%NS%bs-primary));outline:none;opacity:1}.viewer[_ngcontent-%COMP%]{position:sticky;top:1rem;flex:0 0 var(--%NS%viewer-width, 40%)}}.viewer-head[_ngcontent-%COMP%]{display:flex;gap:.75rem;align-items:flex-start;justify-content:space-between;padding:1rem 1rem .5rem}.viewer-actions[_ngcontent-%COMP%]{padding:0 1rem .75rem;border-bottom:1px solid var(--%NS%bs-border-color-translucent)}.viewer-body[_ngcontent-%COMP%]{max-height:70vh;padding:.75rem 1rem;overflow:auto;font-size:.8125rem}ngx-json-viewer[_ngcontent-%COMP%]{--%NS%ngx-json-key: var(--%NS%z4d-code-key);--%NS%ngx-json-string: var(--%NS%z4d-code-string);--%NS%ngx-json-date: var(--%NS%z4d-code-string);--%NS%ngx-json-number: var(--%NS%z4d-code-number);--%NS%ngx-json-boolean: var(--%NS%z4d-code-boolean);--%NS%ngx-json-null: var(--%NS%z4d-code-muted);--%NS%ngx-json-null-bg: transparent;--%NS%ngx-json-undefined: var(--%NS%z4d-code-muted);--%NS%ngx-json-undefined-key: var(--%NS%z4d-code-muted);--%NS%ngx-json-value: var(--%NS%bs-body-color);--%NS%ngx-json-object: var(--%NS%z4d-code-muted);--%NS%ngx-json-array: var(--%NS%z4d-code-muted);--%NS%ngx-json-function: var(--%NS%z4d-code-muted);--%NS%ngx-json-separator: var(--%NS%z4d-code-muted);--%NS%ngx-json-toggler: var(--%NS%z4d-code-muted)}`],changeDetection:1})}return i})();var On=280;var Tn=320;var Ee=`z4d.tools.viewerWidth`;function kn(){try{let i=parseInt(localStorage.getItem(Ee),10);return i>0?i:null}catch(i){return null}}function Me(i){try{i?localStorage.setItem(Ee,String(i)):localStorage.removeItem(Ee)}catch(c){}}var Nn=[{path:`debug`,component:ct,data:{title:`debug`}},{path:`link`,component:ut,data:{title:`tools`}},{path:`error`,component:mt,data:{title:`error`}},{path:``,redirectTo:`link`,pathMatch:`full`},{path:`command`,redirectTo:`/admin/command`,pathMatch:`full`},{path:`binding`,redirectTo:`/admin/binding`,pathMatch:`full`},{path:`configure`,redirectTo:`/admin/binding`,pathMatch:`full`}];var xt=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵmod=hi({type:i});static ɵinj=Gn({imports:[by.forChild(Nn),by]})}return i})();var Ai=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵmod=hi({type:i});static ɵinj=Gn({imports:[wR,xt,rt]})}return i})();export{Ai as ToolsModule};
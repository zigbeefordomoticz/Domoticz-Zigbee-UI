import{t as r}from"./chunk-CW5n1TkY.js";import{$ as tD,$t as HD,Ar as lL,At as AD,C as K0,Cn as QD,Dn as RO,Dr as jr,Dt as $u,E as Lu,En as Qu,Er as iz,Et as $k,Gn as Wl,Hn as WJ,Hr as rI,Ht as DD,In as UD,Jn as X_,Jr as sx,Jt as Fv,Kn as XD,Kr as sL,Mn as TD,N as Wp,Or as jv,Pn as Tt$1,Qn as Y_,Qr as v1,Qt as Gz,S as If,Sn as Pv,T as Lg,Tt as $,Ur as rL,V as gf,Vr as qJ,X as qp,Xn as Xz,Xr as tT,Y as qo,Zn as Y,Zr as tp,Zt as Gn,_n as OD,_r as ete,an as ID,at as v,c as r$1,ci as zv,cn as Kz,dn as MC,dr as b1,ei as vy,et as wR,fi as w,fn as MO,ft as R,gr as eo,hn as ND,hr as eI,ii as wh,it as yp,jn as T1,kn as SD,kr as jz,lr as aL,mn as Mv,n as a,ni as wD,pt as I,qt as Ez,rr as Zk,rt as yo,sn as Kr,sr as _v,t as p,tn as He,tr as Yu,un as Ls,wr as iI,xn as Pu,xr as hi,y as Hr,yr as ge$1}from"./main-GAFCVHWA.js";var ot=(()=>{class i{constructor(){this.expanded=!0,this.depth=-1,this._currentDepth=0,this.segments=[]}ngOnChanges(){this.segments=[],this.json=this.decycle(this.json),typeof this.json==`object`?Object.keys(this.json).forEach(e=>{this.segments.push(this.parseKeyValue(e,this.json[e]))}):this.segments.push(this.parseKeyValue(`(${typeof this.json})`,this.json))}isExpandable(e){return e.type===`object`||e.type===`array`}toggle(e){this.isExpandable(e)&&(e.expanded=!e.expanded)}parseKeyValue(e,n){let o={key:e,value:n,type:void 0,description:``+n,expanded:this.isExpanded()};switch(typeof o.value){case`number`:o.type=`number`;break;case`boolean`:o.type=`boolean`;break;case`function`:o.type=`function`;break;case`string`:o.type=`string`,o.description=`"`+o.value+`"`;break;case`undefined`:o.type=`undefined`,o.description=`undefined`;break;case`object`:o.value===null?(o.type=`null`,o.description=`null`):Array.isArray(o.value)?(o.type=`array`,o.description=`Array[`+o.value.length+`] `+JSON.stringify(o.value)):o.value instanceof Date?o.type=`date`:(o.type=`object`,o.description=`Object `+JSON.stringify(o.value))}return o}isExpanded(){return this.expanded&&!(this.depth>-1&&this._currentDepth>=this.depth)}decycle(e){let n=/* @__PURE__ */ new WeakMap;return(function o(l,m){let u,C;return typeof l==`object`&&l!==null&&!(l instanceof Boolean)&&!(l instanceof Date)&&!(l instanceof Number)&&!(l instanceof RegExp)&&!(l instanceof String)?(u=n.get(l),u!==void 0?{$ref:u}:(n.set(l,m),Array.isArray(l)?(C=[],l.forEach(function(M,j){C[j]=o(M,m+`[`+j+`]`)})):(C={},Object.keys(l).forEach(function(M){C[M]=o(l[M],m+`[`+JSON.stringify(M)+`]`)})),C)):l})(e,`$`)}}return i.ɵfac=function(e){return new(e||i)},i.ɵcmp=(function(){let c=u=>[`segment`,u],e=(u,C)=>({"segment-main":!0,expandable:u,expanded:C});function n(u,C){u&1&&Qu(0,`div`,9)}function o(u,C){if(u&1&&(Pu(0,`span`,10),XD(1),Pv()),u&2){let M=ND().$implicit;MC(),Fv(M.description)}}function l(u,C){if(u&1&&(Pu(0,`section`,11),Qu(1,`ngx-json-viewer`,12),Pv()),u&2){let M=ND().$implicit,j=ND();MC(),Mv(`json`,M.value)(`expanded`,j.expanded)(`depth`,j.depth)(`_currentDepth`,j._currentDepth+1)}}function m(u,C){if(u&1){let M=iz();Pu(0,`section`,2)(1,`section`,3),tp(`click`,function(){let _t=$k(M).$implicit,ft=ND();return Zk(ft.toggle(_t))}),SD(2,n,1,0,`div`,4),Pu(3,`span`,5),XD(4),Pv(),Pu(5,`span`,6),XD(6,`: `),Pv(),SD(7,o,2,1,`span`,7),Pv(),SD(8,l,2,4,`section`,8),Pv()}if(u&2){let M=C.$implicit,j=ND();Mv(`ngClass`,Kz(6,c,`segment-type-`+M.type)),MC(),Mv(`ngClass`,Xz(8,e,j.isExpandable(M),M.expanded)),MC(),Mv(`ngIf`,j.isExpandable(M)),MC(2),Fv(M.key),MC(3),Mv(`ngIf`,!M.expanded||!j.isExpandable(M)),MC(),Mv(`ngIf`,M.expanded&&j.isExpandable(M))}}return $u({type:i,selectors:[[`ngx-json-viewer`]],inputs:{json:`json`,expanded:`expanded`,depth:`depth`,_currentDepth:`_currentDepth`},standalone:!1,features:[Kr],decls:2,vars:1,consts:[[1,`ngx-json-viewer`],[3,`ngClass`,4,`ngFor`,`ngForOf`],[3,`ngClass`],[3,`click`,`ngClass`],[`class`,`toggler`,4,`ngIf`],[1,`segment-key`],[1,`segment-separator`],[`class`,`segment-value`,4,`ngIf`],[`class`,`children`,4,`ngIf`],[1,`toggler`],[1,`segment-value`],[1,`children`],[3,`json`,`expanded`,`depth`,`_currentDepth`]],template:function(C,M){C&1&&(Pu(0,`section`,0),SD(1,m,9,11,`section`,1),Pv()),C&2&&(MC(),Mv(`ngForOf`,M.segments))},dependencies:[v1,tT,b1,i],styles:[`@charset "UTF-8";.ngx-json-viewer[_ngcontent-%COMP%]{font-family:var(--%NS%ngx-json-font-family, monospace);font-size:var(--%NS%ngx-json-font-size, 1em);width:100%;height:100%;overflow:hidden;position:relative}.ngx-json-viewer[_ngcontent-%COMP%]   .segment[_ngcontent-%COMP%]{padding:2px;margin:1px 1px 1px 12px}.ngx-json-viewer[_ngcontent-%COMP%]   .segment[_ngcontent-%COMP%]   .segment-main[_ngcontent-%COMP%]{word-wrap:break-word}.ngx-json-viewer[_ngcontent-%COMP%]   .segment[_ngcontent-%COMP%]   .segment-main[_ngcontent-%COMP%]   .toggler[_ngcontent-%COMP%]{position:absolute;margin-left:-14px;margin-top:3px;font-size:.8em;line-height:1.2em;vertical-align:middle;color:var(--%NS%ngx-json-toggler, #787878)}.ngx-json-viewer[_ngcontent-%COMP%]   .segment[_ngcontent-%COMP%]   .segment-main[_ngcontent-%COMP%]   .toggler[_ngcontent-%COMP%]:after{display:inline-block;content:"\\25ba";transition:transform .1s ease-in}.ngx-json-viewer[_ngcontent-%COMP%]   .segment[_ngcontent-%COMP%]   .segment-main[_ngcontent-%COMP%]   .segment-key[_ngcontent-%COMP%]{color:var(--%NS%ngx-json-key, #4E187C)}.ngx-json-viewer[_ngcontent-%COMP%]   .segment[_ngcontent-%COMP%]   .segment-main[_ngcontent-%COMP%]   .segment-separator[_ngcontent-%COMP%]{color:var(--%NS%ngx-json-separator, #999)}.ngx-json-viewer[_ngcontent-%COMP%]   .segment[_ngcontent-%COMP%]   .segment-main[_ngcontent-%COMP%]   .segment-value[_ngcontent-%COMP%]{color:var(--%NS%ngx-json-value, #000)}.ngx-json-viewer[_ngcontent-%COMP%]   .segment[_ngcontent-%COMP%]   .children[_ngcontent-%COMP%]{margin-left:12px}.ngx-json-viewer[_ngcontent-%COMP%]   .segment-type-string[_ngcontent-%COMP%] > .segment-main[_ngcontent-%COMP%] > .segment-value[_ngcontent-%COMP%]{color:var(--%NS%ngx-json-string, #FF6B6B)}.ngx-json-viewer[_ngcontent-%COMP%]   .segment-type-number[_ngcontent-%COMP%] > .segment-main[_ngcontent-%COMP%] > .segment-value[_ngcontent-%COMP%]{color:var(--%NS%ngx-json-number, #009688)}.ngx-json-viewer[_ngcontent-%COMP%]   .segment-type-boolean[_ngcontent-%COMP%] > .segment-main[_ngcontent-%COMP%] > .segment-value[_ngcontent-%COMP%]{color:var(--%NS%ngx-json-boolean, #B938A4)}.ngx-json-viewer[_ngcontent-%COMP%]   .segment-type-date[_ngcontent-%COMP%] > .segment-main[_ngcontent-%COMP%] > .segment-value[_ngcontent-%COMP%]{color:var(--%NS%ngx-json-date, #05668D)}.ngx-json-viewer[_ngcontent-%COMP%]   .segment-type-array[_ngcontent-%COMP%] > .segment-main[_ngcontent-%COMP%] > .segment-value[_ngcontent-%COMP%]{color:var(--%NS%ngx-json-array, #999)}.ngx-json-viewer[_ngcontent-%COMP%]   .segment-type-object[_ngcontent-%COMP%] > .segment-main[_ngcontent-%COMP%] > .segment-value[_ngcontent-%COMP%]{color:var(--%NS%ngx-json-object, #999)}.ngx-json-viewer[_ngcontent-%COMP%]   .segment-type-function[_ngcontent-%COMP%] > .segment-main[_ngcontent-%COMP%] > .segment-value[_ngcontent-%COMP%]{color:var(--%NS%ngx-json-function, #999)}.ngx-json-viewer[_ngcontent-%COMP%]   .segment-type-null[_ngcontent-%COMP%] > .segment-main[_ngcontent-%COMP%] > .segment-value[_ngcontent-%COMP%]{color:var(--%NS%ngx-json-null, #fff)}.ngx-json-viewer[_ngcontent-%COMP%]   .segment-type-undefined[_ngcontent-%COMP%] > .segment-main[_ngcontent-%COMP%] > .segment-value[_ngcontent-%COMP%]{color:var(--%NS%ngx-json-undefined, #fff)}.ngx-json-viewer[_ngcontent-%COMP%]   .segment-type-null[_ngcontent-%COMP%] > .segment-main[_ngcontent-%COMP%] > .segment-value[_ngcontent-%COMP%]{background-color:var(--%NS%ngx-json-null-bg, red)}.ngx-json-viewer[_ngcontent-%COMP%]   .segment-type-undefined[_ngcontent-%COMP%] > .segment-main[_ngcontent-%COMP%] > .segment-key[_ngcontent-%COMP%]{color:var(--%NS%ngx-json-undefined-key, #999)}.ngx-json-viewer[_ngcontent-%COMP%]   .segment-type-undefined[_ngcontent-%COMP%] > .segment-main[_ngcontent-%COMP%] > .segment-value[_ngcontent-%COMP%]{background-color:var(--%NS%ngx-json-undefined-key, #999)}.ngx-json-viewer[_ngcontent-%COMP%]   .segment-type-object[_ngcontent-%COMP%] > .segment-main[_ngcontent-%COMP%], .ngx-json-viewer[_ngcontent-%COMP%]   .segment-type-array[_ngcontent-%COMP%] > .segment-main[_ngcontent-%COMP%]{white-space:nowrap}.ngx-json-viewer[_ngcontent-%COMP%]   .expanded[_ngcontent-%COMP%] > .toggler[_ngcontent-%COMP%]:after{transform:rotate(90deg)}.ngx-json-viewer[_ngcontent-%COMP%]   .expandable[_ngcontent-%COMP%], .ngx-json-viewer[_ngcontent-%COMP%]   .expandable[_ngcontent-%COMP%] > .toggler[_ngcontent-%COMP%]{cursor:pointer}`],changeDetection:1})})(),i})();var rt=(()=>{class i{}return i.ɵfac=function(e){return new(e||i)},i.ɵmod=hi({type:i}),i.ɵinj=Gn({imports:[Wl]}),i})();var me=`ffff`;function Ce(i){return(i??[]).flatMap(c=>c.ListOfSettings??[])}function ie(i){return ge(i,i.current_value!==``?i.current_value:i.default_value)}function ge(i,c){return i.DataType===`bool`?c===!0||c===1||c===`1`:c}function oe(i){return String(i??me).toLowerCase().split(`,`).map(c=>c.trim()).filter(c=>c&&c!==me)}function at(i){let c=Ce(i),e=c.filter(l=>l.DataType===`bool`),n=c.find(l=>l.Name===`MatchingNwkId`),o=n?oe(ie(n)).length:0;return{on:e.filter(l=>ie(l)).length,atDefaults:o===0&&e.every(l=>ie(l)===ge(l,l.default_value)),devices:o}}var bt=i=>({commit:i});var ht=i=>({count:i});var Ct=i=>[`/tools`,i];var yt=(i,c)=>c.path;function wt(i,c){if(i&1&&(XD(0,`
      `),Pu(1,`div`,12),XD(2),rL(3,`translate`),Pv(),XD(4,`
      `),Pu(5,`div`,9),XD(6),rL(7,`translate`),Pv(),XD(8,`
    `)),i&2){let e=ND();MC(),Mv(`title`,e.identity.gitBranch),MC(),jv(`
        `,e.identity.gitBranch||aL(3,3,`dashboard.kpi.plugin.detached`),`
      `),MC(4),Fv(sL(7,5,`dashboard.kpi.plugin.commit`,Kz(8,bt,e.identity.commit)))}}function St(i,c){if(i&1&&(XD(0,`
      `),Pu(1,`div`,4),XD(2),Pv(),XD(3,`
      `),Pu(4,`div`,13),XD(5),Pv(),XD(6,`
    `)),i&2){let e=ND();MC(2),Fv(e.identity?.version||`—`),MC(3),Fv(e.identity?.branch)}}function Mt(i,c){i&1&&(XD(0),rL(1,`translate`)),i&2&&jv(`
        `,aL(1,1,`tools.fig.debug.defaults`),`
      `)}function Pt(i,c){if(i&1&&(XD(0),rL(1,`translate`)),i&2){let e=ND();jv(`
        `,sL(1,1,`tools.fig.debug.devices`,Kz(4,ht,e.debug.devices)),`
      `)}}function Et(i,c){i&1&&(XD(0),rL(1,`translate`)),i&2&&jv(`
        `,aL(1,1,`tools.debug.devices.all`),`
      `)}function Ot(i,c){i&1&&(XD(0,`
        `),Qu(1,`span`,15),rL(2,`translate`),XD(3,`
      `)),i&2&&(MC(),Yu(`aria-label`,aL(2,1,`tools.tabs.newerrors`)))}function Tt(i,c){if(i&1&&(XD(0,`
    `),Pu(1,`a`,14),XD(2),rL(3,`translate`),DD(4,Ot,4,3),Pv(),XD(5,`
  `)),i&2){let e=c.$implicit,n=ND();MC(),UD(`active`,n.active===e.path),Mv(`routerLink`,Kz(8,Ct,e.path)),Yu(`aria-current`,n.active===e.path?`page`:null),MC(),jv(``,aL(3,6,e.label),`
      `),MC(2),ID(e.path===`error`&&n.newErrors?4:-1)}}var H=(()=>{class i extends p{apiService;headerService;active;plugin;identity;pluginTone=`secondary`;debug=null;newErrors=!1;tabs=[{path:`link`,label:`tools.tabs.data`},{path:`debug`,label:`tools.debug`},{path:`error`,label:`tools.tabs.errors`}];constructor(e,n){super(),this.apiService=e,this.headerService=n}ngOnInit(){this.subs.sink=this.headerService.logError.subscribe(e=>this.newErrors=!!e),this.apiService.getPlugin().subscribe(e=>{this.plugin=e,this.identity=r$1(e),this.pluginTone=a(e)}),this.refreshDebug()}refreshDebug(){this.apiService.getSettingsDebug().subscribe(e=>this.debug=at(e))}static ɵfac=function(n){return new(n||i)(He(ete),He(R))};static ɵcmp=$u({type:i,selectors:[[`app-tools-tabs`]],inputs:{active:`active`},standalone:!1,features:[wD],decls:69,vars:38,consts:[[`role`,`status`,1,`figures`],[1,`figure`],[1,`figure-label`],[1,`dot`,`dot-secondary`],[1,`figure-value`,`text-truncate`],[`translate`,`tools.fig.certified.detail`,1,`figure-detail`],[`routerLink`,`/tools/debug`,1,`figure`],[1,`dot`],[1,`figure-value`],[1,`figure-detail`],[`routerLink`,`/tools/error`,1,`figure`],[1,`page-tabs`],[1,`figure-value`,`text-truncate`,3,`title`],[1,`figure-detail`,`text-truncate`],[1,`page-tab`,3,`routerLink`],[1,`new-errors`]],template:function(n,o){n&1&&(Pu(0,`div`,0),XD(1,`
  `),Pu(2,`div`,1),XD(3,`
    `),Pu(4,`div`,2),XD(5,`
      `),Qu(6,`span`),XD(7),rL(8,`translate`),Pv(),XD(9,`
    `),DD(10,wt,9,10)(11,St,7,2),Pv(),XD(12,`
  `),Pu(13,`div`,1),XD(14,`
    `),Pu(15,`div`,2),Qu(16,`span`,3),XD(17),rL(18,`translate`),Pv(),XD(19,`
    `),Pu(20,`div`,4),XD(21),Pv(),XD(22,`
    `),Qu(23,`div`,5),XD(24,`
  `),Pv(),XD(25,`
  `),Pu(26,`a`,6),XD(27,`
    `),Pu(28,`div`,2),XD(29,`
      `),Pu(30,`span`,7),XD(31,`
      `),Pv(),XD(32),rL(33,`translate`),Pv(),XD(34,`
    `),Pu(35,`div`,8),XD(36),Pv(),XD(37,`
    `),Pu(38,`div`,9),XD(39,`
      `),DD(40,Mt,2,3)(41,Pt,2,6)(42,Et,2,3),Pv(),XD(43,`
  `),Pv(),XD(44,`
  `),Pu(45,`a`,10),XD(46,`
    `),Pu(47,`div`,2),XD(48,`
      `),Qu(49,`span`,7),XD(50),rL(51,`translate`),Pv(),XD(52,`
    `),Pu(53,`div`,8),XD(54),rL(55,`translate`),Pv(),XD(56,`
    `),Pu(57,`div`,9),XD(58),rL(59,`translate`),Pv(),XD(60,`
  `),Pv(),XD(61,`
`),Pv(),XD(62,`

`),Pu(63,`nav`,11),rL(64,`translate`),XD(65,`
  `),TD(66,Tt,6,10,null,null,yt),Pv(),XD(68,`
`)),n&2&&(MC(6),Ez(Gz(`dot dot-`,o.pluginTone)),MC(),jv(``,aL(8,24,`dashboard.kpi.plugin`),`
    `),MC(3),ID(o.identity&&!o.identity.release?10:11),MC(7),Fv(aL(18,26,`tools.fig.certified`)),MC(4),Fv(o.plugin?.CertifiedDbVersion||`—`),MC(9),UD(`dot-info`,o.debug&&!o.debug.atDefaults)(`dot-secondary`,!o.debug||o.debug.atDefaults),MC(2),jv(`
      `,aL(33,28,`tools.fig.debug`),`
    `),MC(4),Fv(o.debug?o.debug.on:`—`),MC(4),ID(o.debug?.atDefaults?40:o.debug?.devices?41:o.debug?42:-1),MC(5),UD(`figure-warning`,o.newErrors),MC(4),UD(`dot-danger`,o.newErrors)(`dot-success`,!o.newErrors),MC(),jv(`
      `,aL(51,30,`tools.tabs.errors`),`
    `),MC(4),Fv(aL(55,32,o.newErrors?`tools.tabs.newerrors`:`tools.fig.errors.none`)),MC(4),jv(``,aL(59,34,`tools.fig.errors.detail`),` →`),MC(5),Yu(`aria-label`,aL(64,36,`tools.tabs.label`)),MC(3),AD(o.tabs))},dependencies:[qJ,wh,WJ],styles:[`.figures[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.75rem;margin:1rem 0}.figure[_ngcontent-%COMP%]{flex:1 1 9.5rem;min-width:0;padding:.75rem 1rem;color:var(--%NS%bs-body-color);text-decoration:none;background-color:var(--%NS%bs-body-bg);border:1px solid var(--%NS%bs-border-color);border-radius:var(--%NS%bs-border-radius-lg)}button.figure[_ngcontent-%COMP%]{display:flex;flex-direction:column;text-align:start}a.figure[_ngcontent-%COMP%]:hover, button.figure[_ngcontent-%COMP%]:hover, .figure-active[_ngcontent-%COMP%]{border-color:var(--%NS%bs-primary)}.figure-active[_ngcontent-%COMP%]{box-shadow:inset 0 0 0 1px var(--%NS%bs-primary)}.figure-warning[_ngcontent-%COMP%]{background-color:var(--%NS%bs-warning-bg-subtle);border-color:var(--%NS%bs-warning-border-subtle)}.figure-label[_ngcontent-%COMP%]{display:flex;gap:.5rem;align-items:center;font-size:.75rem;font-weight:600;color:var(--%NS%bs-secondary-color);text-transform:uppercase;letter-spacing:.04em}.figure-value[_ngcontent-%COMP%]{margin-top:.25rem;font-size:1.375rem;font-weight:600;line-height:1.2;font-variant-numeric:tabular-nums}.figure-detail[_ngcontent-%COMP%]{min-height:1.2rem;font-size:.8125rem;color:var(--%NS%bs-secondary-color)}.page-tabs[_ngcontent-%COMP%]{display:flex;gap:.25rem;overflow-x:auto;margin-bottom:1.25rem;border-bottom:1px solid var(--%NS%bs-border-color)}.page-tab[_ngcontent-%COMP%]{margin-bottom:-1px;padding:.625rem .875rem;color:var(--%NS%bs-secondary-color);white-space:nowrap;border-bottom:2px solid transparent}.page-tab[_ngcontent-%COMP%]:hover{color:var(--%NS%bs-body-color)}.page-tab.active[_ngcontent-%COMP%]{font-weight:600;color:var(--%NS%bs-body-color);border-bottom-color:var(--%NS%bs-primary)}button.page-tab[_ngcontent-%COMP%]{background:none;border-width:0 0 2px}`,`.page-tab[_ngcontent-%COMP%]{display:inline-flex;gap:.375rem;align-items:center}.new-errors[_ngcontent-%COMP%]{width:.5rem;height:.5rem;background-color:var(--%NS%bs-danger);border-radius:50%}`],changeDetection:1})}return i})();var Se=i=>({count:i});var Nt=(i,c)=>({on:i,total:c});var st=(i,c)=>c.key;var lt=(i,c)=>c.Name;function jt(i,c){if(i&1){let e=iz();XD(0,`
          `),Pu(1,`button`,20),tp(`click`,function(){let o=$k(e).$implicit,l=ND();return Zk(l.applyPreset(o.modules))}),XD(2,`
            `),Pu(3,`b`),XD(4),rL(5,`translate`),Pv(),XD(6,`
            `),Pu(7,`span`,12),XD(8),Pv(),XD(9,`
          `),Pv(),XD(10,`
        `)}if(i&2){let e=c.$implicit,n=ND();MC(4),Fv(aL(5,2,`tools.debug.preset.`+e.key)),MC(4),Fv(n.presetModules(e.modules))}}function It(i,c){if(i&1&&(XD(0),Pu(1,`span`,26),XD(2),Pv(),XD(3,`
              `)),i&2){let e=c.item;jv(`
                `,e.ZDeviceName||e._NwkId,` `),MC(2),jv(`· `,e._NwkId)}}function Dt(i,c){if(i&1){let e=iz();XD(0,`
          `),Pu(1,`div`,21),XD(2,`
            `),Qu(3,`label`,22),XD(4,`
            `),Pu(5,`ng-select`,23),rL(6,`translate`),MO(),tp(`ngModelChange`,function(o){$k(e);let l=ND(2);return Zk(l.setMatching(o))}),XD(7,`
              `),SD(8,It,4,2,`ng-template`,24),XD(9,`
            `),Pv(),XD(10,`
            `),Pu(11,`small`,12),XD(12),rL(13,`translate`),Pu(14,`span`,25),XD(15,`MatchingNwkId`),Pv()(),XD(16,`
          `),Pv(),XD(17,`
        `)}if(i&2){let e=ND(2);MC(5),Mv(`items`,e.devices)(`multiple`,!0)(`ngModel`,e.matching)(`placeholder`,aL(6,5,`tools.debug.devices.all`)),RO(),MC(7),jv(``,aL(13,7,`tools.debug.devices.hint`),` `)}}function Bt(i,c){i&1&&(XD(0,`
                `),Qu(1,`span`,31),XD(2,`
              `))}function zt(i,c){if(i&1){let e=iz();XD(0,`
          `),Pu(1,`div`,27),XD(2,`
            `),Pu(3,`label`,28),XD(4),rL(5,`translate`),DD(6,Bt,3,0),Pu(7,`small`,29),XD(8),Pv(),XD(9,`
            `),Pv(),XD(10,`
            `),Pu(11,`input`,30),MO(),rI(`ngModelChange`,function(o){$k(e);let l=ND().$implicit,m=ND();return jz(m.values[l.Name],o)||(m.values[l.Name]=o),Zk(o)}),Pv(),XD(12,`
          `),Pv(),XD(13,`
        `)}if(i&2){let e=ND().$implicit,n=ND();MC(3),Mv(`for`,`debug-`+e.Name),MC(),jv(`
              `,aL(5,6,`tools.debug.limit.`+e.Name),`
              `),MC(2),ID(n.restartNeeded(e)?6:-1),MC(2),Fv(e.Name),MC(3),Mv(`id`,`debug-`+e.Name),iI(`ngModel`,n.values[e.Name]),RO()}}function Vt(i,c){if(i&1&&(XD(0,`
        `),DD(1,Dt,18,9)(2,zt,14,8)),i&2){let e=c.$implicit;MC(),ID(e.Name===`MatchingNwkId`?1:2)}}function Ft(i,c){if(i&1&&(XD(0,`
                  `),Pu(1,`small`,29),XD(2),Pv(),XD(3,`
                `)),i&2){let e=ND().$implicit;MC(2),Fv(e.Name)}}function Rt(i,c){if(i&1){let e=iz();XD(0,`
            `),Pu(1,`div`,33),XD(2,`
              `),Pu(3,`input`,34),MO(),rI(`ngModelChange`,function(o){let l=$k(e).$implicit,m=ND(3);return jz(m.values[l.Name],o)||(m.values[l.Name]=o),Zk(o)}),Pv(),XD(4,`
              `),Pu(5,`label`,35),XD(6),DD(7,Ft,4,1),Pv(),XD(8,`
            `),Pv(),XD(9,`
          `)}if(i&2){let e=c.$implicit,n=ND(3);MC(),UD(`on`,n.values[e.Name]),MC(2),Mv(`id`,`debug-`+e.Name),iI(`ngModel`,n.values[e.Name]),RO(),MC(2),Mv(`for`,`debug-`+e.Name),MC(),jv(`
                `,n.label(e),`
                `),MC(),ID(n.label(e)!==e.Name?7:-1)}}function $t(i,c){if(i&1&&(XD(0,`
        `),Pu(1,`div`,32),XD(2,`
          `),Pu(3,`h3`),XD(4),rL(5,`translate`),Pu(6,`span`,12),XD(7),rL(8,`translate`),Pv(),XD(9,`
          `),Pv(),XD(10,`
          `),TD(11,Rt,10,7,null,null,lt),Pv(),XD(13,`
      `)),i&2){let e=ND().$implicit,n=ND();MC(4),jv(`
            `,aL(5,2,`tools.debug.cat.`+e.key),`
            `),MC(3),Fv(sL(8,4,`tools.debug.cat.count`,Xz(7,Nt,n.onIn(e),e.settings.length))),MC(4),AD(n.shown(e))}}function At(i,c){if(i&1&&(XD(0,`
      `),DD(1,$t,14,10)),i&2){let e=c.$implicit,n=ND();MC(),ID(n.shown(e).length?1:-1)}}function Lt(i,c){if(i&1){let e=iz();XD(0,`
      `),Pu(1,`button`,36),tp(`click`,function(){$k(e);let o=ND();return Zk(o.discard())}),XD(2),rL(3,`translate`),Pv(),XD(4,`
    `)}i&2&&(MC(2),jv(`
        `,aL(3,1,`tools.bind.discard`),`
      `))}var Wt=[{key:`options`,modules:[`enablePluginLogging`,`logDeviceUpdate`,`logThreadName`,`ZigpyDefaultLoggingInfo`,`trackTransportError`,`trackZclClustersIn`,`trackZclClustersOut`,`trackZdpClustersIn`,`trackZdpClustersOut`,`showTimeOutMsg`,`enableStructuredDeviceTrace`]},{key:`devices`,modules:[`Pairing`,`DeviceAnnoucement`,`WidgetCreation`,`Widget`,`WidgetUpdate`,`WidgetLevel3`,`WidgetReset`,`DeviceParameter`,`Database`,`Heartbeat`,`ReadAttributes`,`ReadAttributeMaxAttributes`,`WriteAttributes`,`ConfigureReporting`,`Binding`,`BatteryManagement`,`CustomDevicePolling`,`PollControl`,`Groups`,`GreenPower`,`Scene`,`OTA`,`z4dCertifiedDevices`]},{key:`messages`,modules:[`Cluster`,`ZclClusters`,`zclCommand`,`zclDecoder`,`zclDefaultResponse`,`zdpCommand`,`zdpDecoder`,`inRawAPS`,`outRawAPS`,`Command`,`BasicOutput`,`Input`,`IAS`,`IAS_ACE`,`Temperature`,`Humidity`,`Barometer`,`Illuminance`,`Occupancy`,`Electric`,`Flow`,`Thermostats`,`thermoSettings`,`thermoUISettings`,`iasSettings`,`occupancySettings`,`onoffSettings`,`tuyaSettings`]},{key:`radio`,modules:[`Transport`,`Transport8000`,`Transport8002`,`Transport8011`,`Transport8012`,`TransportError`,`TransportFrwder`,`TransportPluginEncoder`,`TransportProto`,`TransportRder`,`TransportSerial`,`TransportTcpip`,`TransportWrter`,`TransportZigpy`,`TransportZigpyStack`,`Zigpy`,`ZigpyZNP`,`ZigpyEZSP`,`ZigpydeCONZ`,`ZigpyBLZ`,`ZigpyZigate`,`ZigpyTopology`,`ZigpyReactTime`,`ZiGateReactTime`,`ThreadCommunication`,`ThreadDomoticz`,`ThreadForwarder`,`ThreadWriter`,`coordinatorCmd`,`zigateCommand`,`PDM`,`PiZigate`,`NXPExtendedErrorCode`,`NetworkEnergy`,`NetworkMap`]},{key:`manufacturers`,modules:[`CasaIA`,`Chameleon`,`Danfoss`,`Enki`,`GammaTroniques`,`Gledopto`,`Heiman`,`Ikea`,`Legrand`,`Livolo`,`Lumi`,`Namron`,`Orvibo`,`Philips`,`Pluzzy`,`Profalux`,`Schneider`,`Sonoff`,`Sunricher`,`Tuya`,`Tuya0601`,`TuyaTS011F`,`ZLinky`,`ZosungIR`]},{key:`plugin`,modules:[`Plugin`,`PluginTools`,`AbstractDz`,`DZapi`,`DNS`,`ListImportedModules`,`Matomo`,`MemoryLeak`,`StopProcess`,`TimeServer`,`WebServer`,`WebUIReactTime`]}];var Zt=[{key:`pairing`,modules:[`Pairing`,`DeviceAnnoucement`,`WidgetCreation`,`Binding`,`ConfigureReporting`]},{key:`update`,modules:[`Heartbeat`,`Input`,`zclDecoder`,`ReadAttributes`,`WidgetUpdate`]},{key:`radio`,modules:[`TransportZigpy`,`Zigpy`,`ZigpyZNP`,`ZigpyEZSP`,`ZigpydeCONZ`,`ZigpyBLZ`]},{key:`ota`,modules:[`OTA`]}];var Jt=[`MatchingNwkId`,`LQIthreshold`,`loggingBackupCount`,`loggingMaxMegaBytes`];var Ht=new Intl.Collator(`en`,{sensitivity:`base`,numeric:!0});var ct=(()=>{class i{apiService;headerService;toastr;translate;tabs;settings=[];categories=[];values={};devices=[];matching=[];search=``;saving=!1;presets=Zt;initial={};defaults={};constructor(e,n,o,l){this.apiService=e,this.headerService=n,this.toastr=o,this.translate=l}ngOnInit(){this.load(),this.apiService.getZDeviceName().subscribe(e=>{this.devices=(e??[]).sort((n,o)=>(n.ZDeviceName||n._NwkId).localeCompare(o.ZDeviceName||o._NwkId))})}get enabled(){return this.categories.flatMap(e=>e.settings.filter(n=>this.values[n.Name]).map(n=>n.Name))}get changes(){return this.settings.map(e=>e.Name).filter(e=>String(this.values[e])!==String(this.initial[e]))}get limits(){return Jt.map(e=>this.settings.find(n=>n.Name===e)).filter(e=>!!e)}shown(e){let n=this.search.trim().toLowerCase();return n?e.settings.filter(o=>o.Name.toLowerCase().includes(n)||this.label(o).toLowerCase().includes(n)):e.settings}onIn(e){return e.settings.filter(n=>this.values[n.Name]).length}label(e){return this.translate.instant(e.Name)}applyPreset(e){e.filter(n=>n in this.values).forEach(n=>this.values[n]=!0)}presetModules(e){return e.filter(n=>n in this.values).join(`, `)}get resettable(){return this.categories.flatMap(e=>e.settings.map(n=>n.Name)).concat(`MatchingNwkId`).filter(e=>e in this.defaults)}get atDefaults(){return this.resettable.every(e=>String(this.values[e])===String(this.defaults[e]))}restoreDefaults(){this.resettable.forEach(e=>this.values[e]=this.defaults[e]),this.matching=oe(this.values.MatchingNwkId)}setMatching(e){this.matching=e??[],this.values.MatchingNwkId=this.matching.length?this.matching.join(`,`):me}restartNeeded(e){return!!e.restart_need}discard(){this.values=w({},this.initial),this.matching=oe(this.values.MatchingNwkId)}save(){let e={};this.changes.forEach(n=>{let o=this.values[n];e[n]={current:typeof o==`boolean`?o?1:0:o}}),this.saving=!0,this.apiService.putSettingsDebug(e).subscribe({next:()=>{this.saving=!1,this.toastr.success(this.translate.instant(`api.global.succes.saved.notify`)),this.load(),this.tabs?.refreshDebug(),this.apiService.getRestartNeeded().subscribe(n=>{n?.RestartNeeded>0&&(this.headerService.setRestart(!0),this.toastr.warning(this.translate.instant(`tools.debug.restart`)))})},error:()=>this.saving=!1})}load(){this.apiService.getSettingsDebug().subscribe(e=>{this.settings=Ce(e),this.initial={},this.defaults={},this.settings.forEach(m=>{this.initial[m.Name]=ie(m),this.defaults[m.Name]=ge(m,m.default_value)}),this.values=w({},this.initial),this.matching=oe(this.values.MatchingNwkId);let n=this.settings.filter(m=>m.DataType===`bool`),o=/* @__PURE__ */ new Set;this.categories=Wt.map(m=>{let u=m.modules.map(C=>n.find(M=>M.Name===C)).filter(C=>!!C);return u.forEach(C=>o.add(C.Name)),{key:m.key,settings:u}});let l=n.filter(m=>!o.has(m.Name));this.categories.push({key:`libraries`,settings:l.filter(m=>m.Name.startsWith(`Python/`))}),this.categories.push({key:`other`,settings:l.filter(m=>!m.Name.startsWith(`Python/`))}),this.categories=this.categories.filter(m=>m.settings.length),this.categories.forEach(m=>m.settings.sort((u,C)=>Ht.compare(u.Name,C.Name)))})}static ɵfac=function(n){return new(n||i)(He(ete),He(R),He(sx),He(eo))};static ɵcmp=$u({type:i,selectors:[[`app-debug-settings`]],viewQuery:function(n,o){if(n&1&&OD(H,5),n&2){let l;_v(l=zv())&&(o.tabs=l.first)}},standalone:!1,decls:75,vars:31,consts:[[`active`,`debug`],[1,`top`],[1,`card`],[1,`card-body`],[`translate`,`tools.debug.presets.title`,1,`card-title`],[`translate`,`tools.debug.presets.hint`,1,`hint`],[1,`presets`],[`translate`,`tools.debug.limits.title`,1,`card-title`],[`translate`,`tools.debug.limits.hint`,1,`hint`],[1,`card`,`modules`],[1,`modules-head`],[`translate`,`tools.debug.modules.title`,1,`card-title`],[1,`hint`],[1,`head-tools`],[`type`,`search`,1,`form-control`,3,`ngModelChange`,`ngModel`,`placeholder`],[`type`,`button`,1,`btn`,`btn-link`,3,`click`,`disabled`],[1,`categories`],[1,`save-bar`],[1,`hint`,`flex-grow-1`],[`type`,`button`,1,`btn`,`btn-primary`,3,`click`,`disabled`],[`type`,`button`,1,`preset`,3,`click`],[1,`field`],[`for`,`debug-devices`,`translate`,`tools.debug.devices`],[`labelForId`,`debug-devices`,`bindLabel`,`ZDeviceName`,`bindValue`,`_NwkId`,3,`ngModelChange`,`items`,`multiple`,`ngModel`,`placeholder`],[`ng-option-tmp`,``],[1,`font-monospace`],[1,`text-body-secondary`],[1,`field`,`field-inline`],[3,`for`],[1,`hint`,`d-block`,`font-monospace`],[`type`,`number`,`min`,`0`,1,`form-control`,`narrow`,3,`ngModelChange`,`id`,`ngModel`],[`translate`,`tools.debug.restarttag`,1,`tag`],[1,`category`],[1,`form-check`,`form-switch`,`toggle`],[`type`,`checkbox`,`role`,`switch`,1,`form-check-input`,3,`ngModelChange`,`id`,`ngModel`],[1,`form-check-label`,3,`for`],[`type`,`button`,1,`btn`,`btn-outline-secondary`,3,`click`]],template:function(n,o){n&1&&(Qu(0,`app-tools-tabs`,0),XD(1,`

`),Pu(2,`div`,1),XD(3,`
  `),Pu(4,`section`,2),XD(5,`
    `),Pu(6,`div`,3),XD(7,`
      `),Qu(8,`h2`,4),XD(9,`
      `),Qu(10,`p`,5),XD(11,`
      `),Pu(12,`div`,6),XD(13,`
        `),TD(14,jt,11,4,null,null,st),Pv(),XD(16,`
    `),Pv(),XD(17,`
  `),Pv(),XD(18,`

  `),Pu(19,`section`,2),XD(20,`
    `),Pu(21,`div`,3),XD(22,`
      `),Qu(23,`h2`,7),XD(24,`
      `),Qu(25,`p`,8),XD(26,`
      `),TD(27,Vt,3,1,null,null,lt),Pv(),XD(29,`
  `),Pv(),XD(30,`
`),Pv(),XD(31,`

`),Pu(32,`section`,9),XD(33,`
  `),Pu(34,`div`,10),XD(35,`
    `),Pu(36,`div`),XD(37,`
      `),Qu(38,`h2`,11),XD(39,`
      `),Pu(40,`span`,12),XD(41),rL(42,`translate`),Pv(),XD(43,`
    `),Pv(),XD(44,`
    `),Pu(45,`div`,13),XD(46,`
      `),Pu(47,`input`,14),rL(48,`translate`),rL(49,`translate`),MO(),rI(`ngModelChange`,function(m){return jz(o.search,m)||(o.search=m),m}),Pv(),XD(50,`
      `),Pu(51,`button`,15),tp(`click`,function(){return o.restoreDefaults()}),XD(52),rL(53,`translate`),Pv(),XD(54,`
    `),Pv(),XD(55,`
  `),Pv(),XD(56,`

  `),Pu(57,`div`,16),XD(58,`
    `),TD(59,At,2,1,null,null,st),Pv(),XD(61,`

  `),Pu(62,`div`,17),XD(63,`
    `),Pu(64,`span`,18),XD(65),rL(66,`translate`),Pv(),XD(67,`
    `),DD(68,Lt,5,3),Pu(69,`button`,19),tp(`click`,function(){return o.save()}),XD(70),rL(71,`translate`),Pv(),XD(72,`
  `),Pv(),XD(73,`
`),Pv(),XD(74,`
`)),n&2&&(MC(14),AD(o.presets),MC(13),AD(o.limits),MC(14),Fv(sL(42,10,`tools.debug.modules.on`,Kz(25,Se,o.enabled.length))),MC(6),iI(`ngModel`,o.search),Mv(`placeholder`,aL(48,13,`tools.debug.search`)),Yu(`aria-label`,aL(49,15,`tools.debug.search`)),RO(),MC(4),Mv(`disabled`,o.atDefaults),MC(),jv(`
        `,aL(53,17,`tools.debug.defaults`),`
      `),MC(7),AD(o.categories),MC(6),Fv(sL(66,19,`tools.debug.changes`,Kz(27,Se,o.changes.length))),MC(3),ID(o.changes.length?68:-1),MC(),Mv(`disabled`,!o.changes.length||o.saving),MC(),jv(`
      `,sL(71,22,`tools.bind.save`,Kz(29,Se,o.changes.length)),`
    `))},dependencies:[yp,If,Lg,qo,gf,yo,tD,Lu,qJ,H,WJ],styles:[`.top[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:1.25rem;margin-bottom:1.25rem}.top[_ngcontent-%COMP%] > .card[_ngcontent-%COMP%]{flex:1 1 22rem;min-width:0}.card-title[_ngcontent-%COMP%]{margin-bottom:.25rem;font-size:1rem;font-weight:600}.hint[_ngcontent-%COMP%]{font-size:.8125rem;color:var(--%NS%bs-secondary-color)}.presets[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.75rem}.preset[_ngcontent-%COMP%]{display:flex;flex:1 1 13rem;flex-direction:column;gap:.125rem;align-items:flex-start;min-height:2.75rem;padding:.625rem .75rem;color:var(--%NS%bs-body-color);text-align:left;background:var(--%NS%bs-body-bg);border:1px solid var(--%NS%bs-border-color);border-radius:var(--%NS%bs-border-radius-lg)}.preset[_ngcontent-%COMP%]:hover{border-color:var(--%NS%bs-primary)}.preset[_ngcontent-%COMP%]   b[_ngcontent-%COMP%]{font-size:.875rem}.preset[_ngcontent-%COMP%]   .hint[_ngcontent-%COMP%]{font-size:.75rem}.field[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:.25rem;margin-top:.75rem}.field[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{font-size:.875rem;font-weight:600}.field-inline[_ngcontent-%COMP%]{flex-flow:row wrap;gap:.5rem 1rem;align-items:center;justify-content:space-between}.field-inline[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]{flex:1 1 12rem}.narrow[_ngcontent-%COMP%]{width:7rem}.tag[_ngcontent-%COMP%]{padding:0 .5rem;font-size:.6875rem;font-weight:600;color:var(--%NS%bs-warning-text-emphasis);background-color:var(--%NS%bs-warning-bg-subtle);border-radius:999px}.modules-head[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.75rem 1rem;align-items:center;justify-content:space-between;padding:1rem 1rem .75rem;border-bottom:1px solid var(--%NS%bs-border-color-translucent)}.head-tools[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem;align-items:center}.head-tools[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%]{width:16rem}.categories[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:1rem 1.5rem;padding:1rem}.category[_ngcontent-%COMP%]{flex:1 1 15rem;min-width:0}.category[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{display:flex;gap:.5rem;align-items:baseline;justify-content:space-between;margin-bottom:.375rem;font-size:.875rem;font-weight:600}.category[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]   .hint[_ngcontent-%COMP%]{font-size:.75rem;font-weight:400}.toggle[_ngcontent-%COMP%]{min-height:1.875rem;margin:0;padding:.25rem .5rem .25rem 2.75rem;font-size:.8125rem;border-radius:var(--%NS%bs-border-radius)}.toggle.on[_ngcontent-%COMP%]{background-color:var(--%NS%bs-primary-bg-subtle)}.toggle.on[_ngcontent-%COMP%]   .form-check-label[_ngcontent-%COMP%]{font-weight:600}.save-bar[_ngcontent-%COMP%]{position:sticky;bottom:var(--%NS%z4d-status-bar-height, 0);z-index:1;display:flex;flex-wrap:wrap;gap:.5rem .75rem;align-items:center;padding:.75rem 1rem;background-color:var(--%NS%bs-body-bg);border-top:1px solid var(--%NS%bs-border-color-translucent);border-radius:0 0 var(--%NS%bs-border-radius) var(--%NS%bs-border-radius)}`],changeDetection:1})}return i})();var Qt=/* @__PURE__ */ new Set([`password`,`username`,`mode5`,`webusername`,`webpassword`,`network key`,`security_key`]);var dt=`[removed]`;function V(i){if(Array.isArray(i))return i.map(c=>V(c));if(i&&typeof i==`object`){let c={};return Object.keys(i).forEach(e=>{c[e]=Qt.has(e.toLowerCase())?dt:V(i[e])}),c}return typeof i==`string`?i.replace(/(\w+:\/\/)[^/@\s]+@/g,`$1${dt}@`):i}function pt(i,c){let e=Number(i?.Duration??0),n=Number(i?.Starttime??0);return e===255?!0:e>0&&c<n+e}var Ut=[`detail`];var qt=[`clearModal`];var Gt=i=>({date:i});function Kt(i,c){if(i&1&&(XD(0,`
      `),Pu(1,`option`,11),XD(2),Pv(),XD(3,`
    `)),i&2){let e=c.$implicit;MC(),Mv(`value`,e),MC(),Fv(e)}}function Yt(i,c){i&1&&(XD(0,`
  `),Pu(1,`section`,12),XD(2,`
    `),Qu(3,`div`,13),XD(4,`
  `),Pv(),XD(5,`
`))}function Xt(i,c){if(i&1&&(XD(0),rL(1,`date`),rL(2,`translate`)),i&2){let e=ND(2).$implicit;jv(`
                `,sL(2,4,`tools.errors.started`,Kz(7,Gt,sL(1,1,e.start*1e3,`dd/MM HH:mm`))),`
              `)}}function en(i,c){i&1&&(XD(0),rL(1,`translate`)),i&2&&jv(`
                `,aL(1,1,`tools.errors.earlier`),`
              `)}function tn(i,c){if(i&1&&(XD(0,`
                  `),Pu(1,`span`,20),XD(2),Pv(),XD(3,`
                `)),i&2){let e=ND().$implicit;MC(2),Fv(e.code)}}function nn(i,c){if(i&1&&(XD(0,`
                `),Pu(1,`span`,19),XD(2),Pv(),XD(3,`
              `)),i&2){let e=ND().$implicit;MC(2),QD(``,e.device?.name||e.nwkid,` · `,e.nwkid)}}function on(i,c){if(i&1){let e=iz();XD(0,`
            `),Pu(1,`button`,18),tp(`click`,function(){let o=$k(e).$implicit,l=ND(2).$implicit,m=ND(2);return Zk(m.select(l,o))}),XD(2,`
              `),Pu(3,`span`,19),XD(4,`
                `),Pu(5,`span`),XD(6),rL(7,`date`),Pv(),XD(8,`
                `),DD(9,tn,4,1),Pv(),XD(10,`
              `),Pu(11,`b`),XD(12),Pv(),XD(13,`
              `),DD(14,nn,4,2),Pv(),XD(15,`
          `)}if(i&2){let e=c.$implicit,n=ND(4);MC(),UD(`active`,n.selected===e),Yu(`aria-current`,n.selected===e?`true`:null),MC(5),QD(``,sL(7,8,e.time*1e3,`dd/MM HH:mm:ss`),` · `,e.module),MC(3),ID(e.code?9:-1),MC(3),Fv(e.message),MC(2),ID(e.nwkid?14:-1)}}function rn(i,c){if(i&1&&(XD(0,`
          `),Pu(1,`div`,17),XD(2,`
            `),Pu(3,`b`),XD(4,`
              `),DD(5,Xt,3,9)(6,en,2,3),Pv(),XD(7,`
            `),Pu(8,`span`),XD(9),Pv(),XD(10,`
          `),Pv(),XD(11,`
          `),TD(12,on,16,11,null,null,X_)),i&2){let e=ND().$implicit,n=ND(2);MC(5),ID(e.start?5:6),MC(4),QD(``,e.plugin,` · `,n.shown(e).length),MC(3),AD(n.shown(e))}}function an(i,c){if(i&1&&(XD(0,`
        `),DD(1,rn,14,3)),i&2){let e=c.$implicit,n=ND(2);MC(),ID(n.shown(e).length?1:-1)}}function sn(i,c){if(i&1&&(XD(0,`
            `),Pu(1,`span`,20),XD(2),Pv(),XD(3,`
          `)),i&2){let e=ND();MC(2),Fv(e.code)}}function ln(i,c){if(i&1&&(XD(0,`
                `),Qu(1,`dt`,34),XD(2,`
                `),Pu(3,`dd`),XD(4),Pv(),XD(5,`
              `)),i&2){let e=ND(2);MC(4),Fv(e.device.name)}}function cn(i,c){if(i&1&&(XD(0,`
                `),Qu(1,`dt`,35),XD(2,`
                `),Pu(3,`dd`),XD(4),Pv(),XD(5,`
              `)),i&2){let e=ND(2);MC(4),Fv(e.device.model)}}function dn(i,c){if(i&1&&(XD(0,`
          `),Pu(1,`div`,24),XD(2,`
            `),Qu(3,`h3`,33),XD(4,`
            `),Pu(5,`dl`,26),XD(6,`
              `),DD(7,ln,6,1),Pu(8,`dt`),XD(9,`NwkId`),Pv(),XD(10,`
              `),Pu(11,`dd`,23),XD(12),Pv(),XD(13,`
              `),DD(14,cn,6,1),Pv(),XD(15,`
          `),Pv(),XD(16,`
        `)),i&2){let e=ND();MC(7),ID(e.device?.name?7:-1),MC(5),Fv(e.nwkid),MC(2),ID(e.device?.model?14:-1)}}function pn(i,c){if(i&1&&(XD(0,`
          `),Pu(1,`div`,24),XD(2,`
            `),Qu(3,`h3`,36),XD(4,`
            `),Pu(5,`pre`,37),XD(6),Pv(),XD(7,`
          `),Pv(),XD(8,`
        `)),i&2){let e=ND(),n=ND(2);MC(6),Fv(n.contextText(e))}}function mn(i,c){if(i&1){let e=iz();XD(0,`
        `),Pu(1,`div`,21),XD(2,`
          `),DD(3,sn,4,1),Pu(4,`h2`),XD(5),Pv(),XD(6,`
          `),Pu(7,`p`,22),XD(8),rL(9,`date`),rL(10,`translate`),rL(11,`translate`),Pu(12,`span`,23),XD(13),Pv(),XD(14,`
          `),Pv(),XD(15,`
        `),Pv(),XD(16,`
        `),DD(17,dn,17,3),Pu(18,`div`,24),XD(19,`
          `),Qu(20,`h3`,25),XD(21,`
          `),Pu(22,`dl`,26),XD(23,`
            `),Qu(24,`dt`,27),XD(25,`
            `),Pu(26,`dd`),XD(27),Pv(),XD(28,`
            `),Qu(29,`dt`,28),XD(30,`
            `),Pu(31,`dd`),XD(32),rL(33,`translate`),Pv(),XD(34,`
            `),Qu(35,`dt`,29),XD(36,`
            `),Pu(37,`dd`),XD(38),Pv(),XD(39,`
            `),Qu(40,`dt`,30),XD(41,`
            `),Pu(42,`dd`),XD(43),Pv(),XD(44,`
          `),Pv(),XD(45,`
        `),Pv(),XD(46,`
        `),DD(47,pn,9,1),Pu(48,`div`,31),XD(49,`
          `),Pu(50,`button`,32),tp(`click`,function(){$k(e);let o=ND(2);return Zk(o.copyIssue())}),XD(51),rL(52,`translate`),Pv(),XD(53,`
        `),Pv(),XD(54,`
      `)}if(i&2){let e=c,n=ND(2);MC(3),ID(e.code?3:-1),MC(2),Fv(e.message),MC(3),eI(`
            `,sL(9,14,e.time*1e3,`dd/MM/yyyy HH:mm:ss`),` · `,aL(10,17,`tools.errors.modulelabel`),`
            `,e.module,` · `,aL(11,19,`tools.errors.thread`),`
            `),MC(5),Fv(e.thread),MC(4),ID(e.nwkid?17:-1),MC(10),Fv(e.health||`—`),MC(5),Fv(aL(33,21,e.pairingOpen?`tools.errors.yes`:`tools.errors.no`)),MC(6),Fv(n.selectedSession?.plugin||`—`),MC(5),Fv(n.selectedSession?.firmware||`—`),MC(4),ID(e.context?47:-1),MC(4),jv(`
            `,aL(52,23,`tools.errors.copy`),`
          `)}}function gn(i,c){i&1&&(XD(0,`
        `),Qu(1,`div`,38),XD(2,`
      `))}function un(i,c){if(i&1&&(XD(0,`
  `),Pu(1,`div`,14),XD(2,`
    `),Pu(3,`nav`,15),rL(4,`translate`),XD(5,`
      `),TD(6,an,2,1,null,null,X_),Pv(),XD(8,`

    `),Pu(9,`section`,16,1),XD(11,`
      `),DD(12,mn,55,25)(13,gn,3,0),Pv(),XD(14,`
  `),Pv(),XD(15,`
`)),i&2){let e,n=ND();MC(3),Yu(`aria-label`,aL(4,2,`tools.tabs.errors`)),MC(3),AD(n.sessions),MC(6),ID((e=n.selected)?12:13,e)}}function xn(i,c){if(i&1){let e=iz();XD(0,`
  `),Pu(1,`div`,39),XD(2,`
    `),Qu(3,`h4`,40),XD(4,`
    `),Pu(5,`button`,41),tp(`click`,function(){let o=$k(e).$implicit;return Zk(o.dismiss(`cross`))}),Pv(),XD(6,`
  `),Pv(),XD(7,`
  `),Qu(8,`div`,42),XD(9,`
  `),Pu(10,`div`,43),XD(11,`
    `),Pu(12,`button`,8),tp(`click`,function(){let o=$k(e).$implicit;return Zk(o.dismiss(`cancel`))}),XD(13),rL(14,`translate`),Pv(),XD(15,`
    `),Pu(16,`button`,44),tp(`click`,function(){let o=$k(e).$implicit;return Zk(o.close(`clear`))}),XD(17),rL(18,`translate`),Pv(),XD(19,`
  `),Pv(),XD(20,`
`)}i&2&&(MC(13),jv(`
      `,aL(14,2,`tools.bind.cancel`),`
    `),MC(4),jv(`
      `,aL(18,4,`tools.errors.clear.confirm`),`
    `))}var mt=(()=>{class i{apiService;clipboard;headerService;modalService;fileSaverService;toastr;translate;detailRef;clearModal;sessions=[];raw=null;loaded=!1;search=``;module=``;selected=null;selectedSession=null;constructor(e,n,o,l,m,u,C){this.apiService=e,this.clipboard=n,this.headerService=o,this.modalService=l,this.fileSaverService=m,this.toastr=u,this.translate=C}ngOnInit(){this.load()}get modules(){return[...new Set(this.sessions.flatMap(e=>e.errors.map(n=>n.module)))].filter(e=>e).sort()}get count(){return this.sessions.reduce((e,n)=>e+n.errors.length,0)}shown(e){let n=this.search.trim().toLowerCase();return e.errors.filter(o=>(!this.module||o.module===this.module)&&(!n||[o.message,o.module,o.nwkid,o.code,o.device?.name,o.device?.model].some(l=>l?.toLowerCase().includes(n))))}select(e,n){this.selected=n,this.selectedSession=e,setTimeout(()=>{let o=this.detailRef?.nativeElement;o&&o.getBoundingClientRect().top>window.innerHeight&&o.scrollIntoView({behavior:`smooth`,block:`start`})})}load(){this.apiService.getLogErrorHistory().subscribe(e=>{this.raw=e,this.sessions=this.parse(e),this.loaded=!0,this.headerService.setError(!1);let n=this.sessions.find(o=>o.errors.length);n&&!this.selected&&this.select(n,n.errors[0])})}download(){let e=new Blob([JSON.stringify(V(this.raw??{}),null,2)],{type:this.fileSaverService.genType(`z4d-errors.json`)});this.fileSaverService.save(e,`z4d-errors.json`)}copyIssue(){let e=this.selected;if(!e)return;let n=this.selectedSession,o=[`**Error**: ${e.message}`,``,`- Time: ${(/* @__PURE__ */ new Date(e.time*1e3)).toISOString()}`,`- Module: ${e.module} (thread ${e.thread})`,e.code?`- Error code: ${e.code}`:null,e.nwkid?`- Device: ${e.nwkid}${e.device?` \xB7 ${e.device.model} \xB7 ${e.device.manufacturer}`:``}`:null,`- Plugin: ${n?.plugin||`?`} \xB7 coordinator firmware ${n?.firmware||`?`}`,`- Plugin health: ${e.health} \xB7 pairing open: ${e.pairingOpen?`yes`:`no`}`,e.context?[``,"```json",JSON.stringify(V(e.context),null,2),"```"].join(`
`):null].filter(l=>l!==null);this.clipboard.copy(o.join(`
`))?this.toastr.success(this.translate.instant(`tools.errors.copied`)):this.toastr.error(this.translate.instant(`tools.copy.failed`))}confirmClear(){this.modalService.open(this.clearModal,{ariaLabelledBy:`clear-title`}).result.then(()=>this.apiService.clearLogErrorHistory().subscribe(()=>{this.toastr.success(this.translate.instant(`tools.errors.cleared`)),this.selected=null,this.load()}),()=>{})}contextText(e){return typeof e.context==`string`?e.context:JSON.stringify(e.context,null,2)}parse(e){if(!e||typeof e!=`object`)return[];let n=o=>Object.keys(o).filter(l=>/^\d+$/.test(l)).map(l=>o[l]).filter(l=>l&&typeof l==`object`);return n(e).map(o=>({start:o.StartTime??null,plugin:o.PluginVersion??``,firmware:[o.FirmwareMajorVersion,o.FirmwareVersion].filter(l=>l).join(` `),errors:n(o).filter(l=>`message`in l).map(l=>this.entry(l)).sort((l,m)=>m.time-l.time)})).filter(o=>o.errors.length).sort((o,l)=>(l.start??l.errors[0].time)-(o.start??o.errors[0].time))}entry(e){let n=e.context??null,o=n&&typeof n==`object`?n[`Error code`]??null:null,l=e.DeviceInfos,m=e.Time??0;return{time:m,module:e.Module??``,thread:e.Thread??``,nwkid:e.nwkid??``,message:String(e.message??``),health:e.PluginHealth??``,pairingOpen:pt(e.PermitToJoin,m),code:o,context:n,device:l?{name:l.ZDeviceName??``,model:l.Model??``,manufacturer:l.Manufacturer??l.MacCapa??``}:null}}static ɵfac=function(n){return new(n||i)(He(ete),He(v),He(R),He(K0),He(I),He(sx),He(eo))};static ɵcmp=$u({type:i,selectors:[[`app-error`]],viewQuery:function(n,o){if(n&1&&OD(Ut,5)(qt,5),n&2){let l;_v(l=zv())&&(o.detailRef=l.first),_v(l=zv())&&(o.clearModal=l.first)}},standalone:!1,decls:39,vars:26,consts:[[`clearModal`,``],[`detail`,``],[`active`,`error`],[1,`toolbar`],[`type`,`search`,1,`form-control`,`search`,3,`ngModelChange`,`ngModel`,`placeholder`],[1,`form-select`,`module`,3,`ngModelChange`,`ngModel`],[`value`,``],[1,`actions`],[`type`,`button`,1,`btn`,`btn-outline-secondary`,3,`click`],[`type`,`button`,1,`btn`,`btn-outline-secondary`,3,`click`,`disabled`],[`type`,`button`,1,`btn`,`btn-outline-danger`,3,`click`,`disabled`],[3,`value`],[1,`card`],[`translate`,`tools.errors.none`,1,`card-body`,`hint`],[1,`errors-layout`],[1,`card`,`list`],[1,`card`,`detail`],[1,`session`],[`type`,`button`,1,`entry`,3,`click`],[1,`meta`],[1,`code`],[1,`detail-head`],[1,`hint`,`m-0`],[1,`font-monospace`],[1,`detail-section`],[`translate`,`tools.errors.plugin`],[1,`facts`],[`translate`,`tools.errors.health`],[`translate`,`tools.errors.pairing`],[`translate`,`tools.errors.version`],[`translate`,`tools.errors.firmware`],[1,`detail-actions`],[`type`,`button`,1,`btn`,`btn-primary`,3,`click`],[`translate`,`tools.errors.device`],[`translate`,`tools.errors.name`],[`translate`,`admin.provisioning.field.model`],[`translate`,`tools.errors.context`],[1,`context`],[`translate`,`tools.errors.pick`,1,`card-body`,`hint`],[1,`modal-header`],[`id`,`clear-title`,`translate`,`tools.errors.clear.title`,1,`modal-title`],[`type`,`button`,`aria-label`,`Close`,1,`btn-close`,3,`click`],[`translate`,`tools.errors.clear.text`,1,`modal-body`],[1,`modal-footer`],[`type`,`button`,1,`btn`,`btn-danger`,3,`click`]],template:function(n,o){if(n&1){let l=iz();Qu(0,`app-tools-tabs`,2),XD(1,`

`),Pu(2,`div`,3),XD(3,`
  `),Pu(4,`input`,4),rL(5,`translate`),rL(6,`translate`),MO(),rI(`ngModelChange`,function(u){return $k(l),jz(o.search,u)||(o.search=u),Zk(u)}),Pv(),XD(7,`
  `),Pu(8,`select`,5),rL(9,`translate`),MO(),rI(`ngModelChange`,function(u){return $k(l),jz(o.module,u)||(o.module=u),Zk(u)}),XD(10,`
    `),Pu(11,`option`,6),XD(12),rL(13,`translate`),Pv(),XD(14,`
    `),TD(15,Kt,4,2,null,null,Y_),Pv(),XD(17,`
  `),Pu(18,`div`,7),XD(19,`
    `),Pu(20,`button`,8),tp(`click`,function(){return o.load()}),XD(21),rL(22,`translate`),Pv(),XD(23,`
    `),Pu(24,`button`,9),tp(`click`,function(){return o.download()}),XD(25),rL(26,`translate`),Pv(),XD(27,`
    `),Pu(28,`button`,10),tp(`click`,function(){return o.confirmClear()}),XD(29),rL(30,`translate`),Pv(),XD(31,`
  `),Pv(),XD(32,`
`),Pv(),XD(33,`

`),DD(34,Yt,6,0)(35,un,16,4),SD(36,xn,21,6,`ng-template`,null,0,lL),XD(38,`
`)}n&2&&(MC(4),iI(`ngModel`,o.search),Mv(`placeholder`,aL(5,12,`tools.errors.search`)),Yu(`aria-label`,aL(6,14,`tools.errors.search`)),RO(),MC(4),iI(`ngModel`,o.module),Yu(`aria-label`,aL(9,16,`tools.errors.module`)),RO(),MC(4),Fv(aL(13,18,`tools.errors.allmodules`)),MC(3),AD(o.modules),MC(6),jv(`
      `,aL(22,20,`tools.data.refresh`),`
    `),MC(3),Mv(`disabled`,!o.count),MC(),jv(`
      `,aL(26,22,`tools.errors.download`),`
    `),MC(3),Mv(`disabled`,!o.count),MC(),jv(`
      `,aL(30,24,`tools.errors.clear`),`
    `),MC(5),ID(o.loaded&&!o.count?34:35))},dependencies:[Wp,qp,yp,Hr,qo,yo,qJ,H,T1,WJ],styles:[`.toolbar[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.625rem;align-items:center;margin-bottom:1rem}.search[_ngcontent-%COMP%]{flex:1 1 16rem;max-width:26rem}.module[_ngcontent-%COMP%]{width:auto;min-width:11rem}.actions[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem;margin-left:auto}.hint[_ngcontent-%COMP%]{font-size:.8125rem;color:var(--%NS%bs-secondary-color)}.errors-layout[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:1.25rem;align-items:flex-start}.list[_ngcontent-%COMP%]{flex:1 1 22rem;max-height:75vh;overflow-y:auto}@media(width>=992px){.list[_ngcontent-%COMP%]{max-width:30rem}}.session[_ngcontent-%COMP%]{position:sticky;top:0;display:flex;gap:.5rem;justify-content:space-between;padding:.5rem .875rem;font-size:.75rem;color:var(--%NS%bs-secondary-color);background-color:var(--%NS%bs-tertiary-bg);border-bottom:1px solid var(--%NS%bs-border-color)}.session[_ngcontent-%COMP%]   b[_ngcontent-%COMP%]{color:var(--%NS%bs-body-color)}.entry[_ngcontent-%COMP%]{display:block;width:100%;padding:.625rem .875rem;color:var(--%NS%bs-body-color);text-align:left;background:var(--%NS%bs-body-bg);border:0;border-bottom:1px solid var(--%NS%bs-border-color-translucent)}.entry[_ngcontent-%COMP%]   b[_ngcontent-%COMP%]{display:block;margin:.125rem 0;font-size:.8125rem;font-weight:600}.entry[_ngcontent-%COMP%]:hover{background-color:var(--%NS%bs-tertiary-bg)}.entry.active[_ngcontent-%COMP%]{background-color:var(--%NS%bs-primary-bg-subtle)}.entry.active[_ngcontent-%COMP%]   b[_ngcontent-%COMP%]{color:var(--%NS%bs-primary-text-emphasis)}.meta[_ngcontent-%COMP%]{display:flex;gap:.5rem;justify-content:space-between;font-size:.75rem;color:var(--%NS%bs-secondary-color)}.code[_ngcontent-%COMP%]{display:inline-block;padding:0 .375rem;font-family:var(--%NS%bs-font-monospace);font-size:.75rem;color:var(--%NS%bs-danger-text-emphasis);background-color:var(--%NS%bs-danger-bg-subtle);border-radius:var(--%NS%bs-border-radius-sm)}.detail[_ngcontent-%COMP%]{flex:999 1 28rem;min-width:0}.detail-head[_ngcontent-%COMP%]{padding:1rem;border-bottom:1px solid var(--%NS%bs-border-color-translucent)}.detail-head[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{margin:.375rem 0 .25rem;font-size:1.125rem;font-weight:600;overflow-wrap:anywhere}.detail-section[_ngcontent-%COMP%]{padding:.875rem 1rem;border-bottom:1px solid var(--%NS%bs-border-color-translucent)}.detail-section[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{margin-bottom:.5rem;font-size:.75rem;font-weight:600;color:var(--%NS%bs-secondary-color);text-transform:uppercase;letter-spacing:.04em}.facts[_ngcontent-%COMP%]{display:grid;grid-template-columns:max-content auto;gap:.25rem 1.25rem;margin:0;font-size:.875rem}.facts[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%]{font-weight:400;color:var(--%NS%bs-secondary-color)}.facts[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%]{margin:0;overflow-wrap:anywhere}.context[_ngcontent-%COMP%]{max-height:16rem;margin:0;padding:.625rem .75rem;overflow:auto;font-size:.78rem;white-space:pre-wrap;background-color:var(--%NS%bs-tertiary-bg);border:1px solid var(--%NS%bs-border-color-translucent);border-radius:var(--%NS%bs-border-radius)}.detail-actions[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem;padding:.875rem 1rem}`],changeDetection:1})}return i})();var _n=[`TimeStamps`,`TimeStamp`,`Stamp`,`Time`,`StartTime`,`LastSeen`,`BatteryUpdateTime`,`TargetTime`,`BatteryPercentage_TimeStamp`,`BatteryVoltage_TimeStamp`,`PairingTime`];function gt(i,c){return _n.includes(i)&&c>0?new T1(`en-US`).transform(Number((c*1e3).toFixed(0)),`dd/MM/yyyy HH:mm:ss`):c}var fn=[`viewer`];var vn=[`layout`];var Pe=(i,c)=>c.key;function bn(i,c){if(i&1){let e=iz();XD(0,`
            `),Pu(1,`label`,15),XD(2,`
              `),Pu(3,`input`,16),tp(`change`,function(){let o=$k(e).$implicit,l=ND();return Zk(l.toggleBundle(o.key))}),Pv(),XD(4,`
              `),Pu(5,`span`,17),XD(6),rL(7,`translate`),Pv(),XD(8,`
            `),Pv(),XD(9,`
          `)}if(i&2){let e=c.$implicit,n=ND();MC(3),Mv(`checked`,n.bundleSelected.has(e.key)),MC(3),Fv(aL(7,2,`tools.data.`+e.key))}}function hn(i,c){i&1&&(XD(0,`
              `),Qu(1,`span`,18),XD(2,`
            `))}function Cn(i,c){if(i&1){let e=iz();XD(0,`
                  `),Pu(1,`div`,22),XD(2,`
                    `),Pu(3,`div`,23),XD(4,`
                      `),Pu(5,`b`),XD(6),rL(7,`translate`),Pv(),XD(8,`
                      `),Pu(9,`span`,24),XD(10),rL(11,`translate`),Pv(),XD(12,`
                    `),Pv(),XD(13,`
                    `),Pu(14,`div`,25),XD(15,`
                      `),Pu(16,`button`,26),tp(`click`,function(){let o=$k(e).$implicit,l=ND(2);return Zk(l.view(o))}),XD(17),rL(18,`translate`),Pv(),XD(19,`
                      `),Pu(20,`button`,26),tp(`click`,function(){let o=$k(e).$implicit,l=ND(2);return Zk(l.download(o))}),XD(21),rL(22,`translate`),Pv(),XD(23,`
                    `),Pv(),XD(24,`
                  `),Pv(),XD(25,`
                `)}if(i&2){let e=c.$implicit,n=ND(2);MC(),UD(`active`,n.viewed?.key===e.key),MC(5),Fv(aL(7,6,`tools.data.`+e.key)),MC(4),Fv(aL(11,8,`tools.data.`+e.key+`.hint`)),MC(7),jv(`
                        `,aL(18,10,`tools.data.view`),`
                      `),MC(4),jv(`
                        `,aL(22,12,`tools.data.download`),`
                      `)}}function yn(i,c){if(i&1){let e=iz();XD(0,`
                  `),Pu(1,`div`,22),XD(2,`
                    `),Pu(3,`div`,23),XD(4,`
                      `),Qu(5,`b`,27),XD(6,`
                      `),Pu(7,`span`,24),XD(8),Pv(),XD(9,`
                    `),Pv(),XD(10,`
                    `),Pu(11,`div`,25),XD(12,`
                      `),Pu(13,`button`,26),tp(`click`,function(){$k(e);let o=ND(2);return Zk(o.downloadLog())}),XD(14),rL(15,`translate`),Pv(),XD(16,`
                    `),Pv(),XD(17,`
                  `),Pv(),XD(18,`
                `)}if(i&2){let e=ND(2);MC(8),Fv(e.logFile.Filename),MC(6),jv(`
                        `,aL(15,2,`tools.data.download`),`
                      `)}}function wn(i,c){if(i&1&&(XD(0,`
            `),Pu(1,`div`,19),XD(2,`
              `),Pu(3,`p`,20),XD(4),rL(5,`translate`),Pv(),XD(6,`
              `),Pu(7,`div`,21),XD(8,`
                `),TD(9,Cn,26,14,null,null,Pe),DD(11,yn,19,4),Pv(),XD(12,`
            `),Pv(),XD(13,`
          `)),i&2){let e=c.$implicit,n=ND();MC(),HD(`flex-basis`,n.groupBasis(e),`rem`),MC(3),Fv(aL(5,4,`tools.data.group.`+e.key)),MC(5),AD(e.sources),MC(2),ID(e.key===`plugin`&&n.logFile?11:-1)}}function Sn(i,c){if(i&1&&(XD(0),rL(1,`date`)),i&2){let e=ND(2);jv(`
              \xB7 `,sL(1,1,e.readAt,`HH:mm:ss`),`
            `)}}function Mn(i,c){i&1&&(XD(0,`
          `),Qu(1,`span`,37),XD(2,`
        `))}function Pn(i,c){if(i&1&&(XD(0,`
          `),Qu(1,`ngx-json-viewer`,38),XD(2,`
        `)),i&2){let e=ND(2);MC(),Mv(`json`,e.json)(`expanded`,!1)}}function En(i,c){if(i&1){let e=iz();XD(0,`
    `),Pu(1,`div`,28),rL(2,`translate`),rL(3,`translate`),tp(`pointerdown`,function(o){$k(e);let l=ND();return Zk(l.startResize(o))})(`pointermove`,function(o){$k(e);let l=ND();return Zk(l.resize(o))})(`pointerup`,function(o){$k(e);let l=ND();return Zk(l.endResize(o))})(`pointercancel`,function(o){$k(e);let l=ND();return Zk(l.endResize(o))})(`dblclick`,function(){$k(e);let o=ND();return Zk(o.resetWidth())})(`keydown`,function(o){$k(e);let l=ND();return Zk(l.resizeByKey(o))}),Pv(),XD(4,`
    `),Pu(5,`aside`,29,1),rL(7,`translate`),XD(8,`
      `),Pu(9,`div`,30),XD(10,`
        `),Pu(11,`div`),XD(12,`
          `),Pu(13,`h2`,31),XD(14),rL(15,`translate`),Pv(),XD(16,`
          `),Pu(17,`span`,32),XD(18),DD(19,Sn,2,4),Pv(),XD(20,`
        `),Pv(),XD(21,`
        `),Pu(22,`button`,33),rL(23,`translate`),tp(`click`,function(){$k(e);let o=ND();return Zk(o.close())}),Pv(),XD(24,`
      `),Pv(),XD(25,`
      `),Pu(26,`div`,34),XD(27,`
        `),Pu(28,`button`,35),tp(`click`,function(){$k(e);let o=ND();return Zk(o.copy())}),XD(29),rL(30,`translate`),Pv(),XD(31,`
        `),Pu(32,`button`,26),tp(`click`,function(){$k(e);let o=ND();return Zk(o.download(o.viewed))}),XD(33),rL(34,`translate`),Pv(),XD(35,`
        `),Pu(36,`button`,35),tp(`click`,function(){$k(e);let o=ND();return Zk(o.refresh())}),XD(37),rL(38,`translate`),Pv(),XD(39,`
      `),Pv(),XD(40,`
      `),Pu(41,`div`,36),XD(42,`
        `),DD(43,Mn,3,0)(44,Pn,3,2),Pv(),XD(45,`
    `),Pv(),XD(46,`
  `)}if(i&2){let e=ND();MC(),Mv(`title`,aL(2,16,`tools.data.resize`)),Yu(`aria-label`,aL(3,18,`tools.data.resize`))(`aria-valuenow`,e.viewerWidth),MC(4),HD(`--%NS%viewer-width`,e.viewerWidth?e.viewerWidth+`px`:null),Yu(`aria-label`,aL(7,20,`tools.data.`+e.viewed.key)),MC(9),Fv(aL(15,22,`tools.data.`+e.viewed.key)),MC(4),jv(`
            GET `,e.viewed.route,`
            `),MC(),ID(e.readAt&&!e.loading?19:-1),MC(3),Yu(`aria-label`,aL(23,24,`tools.data.close`)),MC(6),Mv(`disabled`,e.loading),MC(),jv(`
          `,aL(30,26,`tools.data.copy`),`
        `),MC(4),jv(`
          `,aL(34,28,`tools.data.download`),`
        `),MC(3),Mv(`disabled`,e.loading),MC(),jv(`
          `,aL(38,30,`tools.data.refresh`),`
        `),MC(6),ID(e.loading?43:44)}}var ut=(()=>{class i{apiService;clipboard;headerService;fileSaverService;toastr;translate;viewerRef;layoutRef;logFile=null;groups=[];bundle=[];bundleSelected=/* @__PURE__ */ new Set([`infos`,`plugin-health`,`plugin-stat`,`coordinator`,`settings`,`errors`]);bundling=!1;viewed=null;json=null;readAt=null;loading=!1;viewerWidth=kn();dragFrom=null;sources;constructor(e,n,o,l,m,u){this.apiService=e,this.clipboard=n,this.headerService=o,this.fileSaverService=l,this.toastr=m,this.translate=u}ngOnInit(){let e=this.apiService,n=(m,u,C)=>({key:m,route:u,load:C}),o=[n(`infos`,`/plugin`,()=>e.getPlugin()),n(`plugin-health`,`/plugin-health`,()=>e.getPluginhealth()),n(`plugin-stat`,`/plugin-stat`,()=>e.getPluginStats()),n(`settings`,`/setting`,()=>e.getSettings()),n(`domoticz-env`,`/domoticz-env`,()=>e.getDomoticzEnv()),n(`zdevice-raw`,`/zdevice-raw`,()=>e.getRawZDevices()),n(`zdevice-name`,`/zdevice-name`,()=>e.getZDeviceName()),n(`ieee2nwk-raw`,`/ieee2nwk-raw`,()=>e.getIeee2nwkRaw()),n(`zgp-device-raw`,`/zgp-device-raw`,()=>e.getRawZgpDevices()),n(`battery-state`,`/battery-state`,()=>e.getBatteryState()),n(`non-optimized`,`/non-optmize-device-configuration`,()=>this.nonOptimized()),n(`zgroups`,`/zgroup`,()=>e.getZGroups()),n(`zgroup-list-available-device`,`/zgroup-list-available-device`,()=>e.getZGroupDevicesAvalaible()),n(`coordinator`,`/coordinator`,()=>e.getCoordinator()),n(`ota-firmware-available`,`/ota-firmware-available`,()=>e.getOtaFirmwareAvailable()),n(`zlinky`,`/zlinky`,()=>e.getZlinky()),n(`gamma-troniques-ticmeter`,`/gamma-troniques-ticmeter`,()=>e.getGammaTroniqueTicmeter()),n(`chameleon-ticmeter`,`/chameleon-ticmeter`,()=>e.getChameleonTicmeter()),n(`help`,`/help`,()=>e.getHelp()),n(`errors`,`/log-error-history`,()=>e.getLogErrorHistory())];this.sources=Object.fromEntries(o.map(m=>[m.key,m]));let l=(...m)=>m.map(u=>this.sources[u]);this.groups=[{key:`plugin`,sources:l(`infos`,`plugin-health`,`plugin-stat`,`settings`,`domoticz-env`)},{key:`devices`,sources:l(`zdevice-raw`,`zdevice-name`,`zgp-device-raw`,`ieee2nwk-raw`,`battery-state`,`non-optimized`)},{key:`groups`,sources:l(`zgroups`,`zgroup-list-available-device`)},{key:`coordinator`,sources:l(`coordinator`,`ota-firmware-available`)},{key:`manufacturer`,sources:l(`zlinky`,`gamma-troniques-ticmeter`,`chameleon-ticmeter`)},{key:`reference`,sources:l(`help`)}],this.bundle=l(`infos`,`plugin-health`,`plugin-stat`,`coordinator`,`settings`,`errors`,`zdevice-raw`,`zdevice-name`,`zgp-device-raw`,`zgroups`,`battery-state`),this.apiService.getLog().subscribe(m=>this.logFile=m?.URL?m:null),this.apiService.getPlugin().subscribe(m=>{r(m)||this.groups.forEach(u=>u.sources=u.sources.filter(C=>C.key!==`zgp-device-raw`))})}view(e){this.viewed=e,this.json=null,this.loading=!0,setTimeout(()=>{let n=this.viewerRef?.nativeElement;n&&n.getBoundingClientRect().top>window.innerHeight&&n.scrollIntoView({behavior:`smooth`,block:`start`})}),e.load().pipe(jr(()=>this.loading=!1)).subscribe(n=>{this.json=JSON.parse(JSON.stringify(n??null),gt),this.readAt=/* @__PURE__ */ new Date})}refresh(){this.viewed&&this.view(this.viewed)}close(){this.viewed=null,this.json=null}download(e){e.load().subscribe(n=>this.save(`z4d-${e.key}.json`,V(n)))}copy(){this.clipboard.copy(JSON.stringify(V(this.json),null,2))?this.toastr.success(this.translate.instant(`tools.data.copied`)):this.toastr.error(this.translate.instant(`tools.copy.failed`))}toggleBundle(e){this.bundleSelected.has(e)?this.bundleSelected.delete(e):this.bundleSelected.add(e)}downloadBundle(){let e=this.bundle.filter(n=>this.bundleSelected.has(n.key));e.length&&(this.bundling=!0,Ls(e.map(n=>n.load().pipe(Y(()=>ge$1({error:`not available`}))))).pipe(jr(()=>this.bundling=!1)).subscribe(n=>{let o={exported:(/* @__PURE__ */ new Date()).toISOString(),sources:{}};e.forEach((l,m)=>o.sources[l.route]=V(n[m])),this.bundleSelected.has(`errors`)&&this.headerService.setError(!1),this.save(`z4d-support-${this.stamp()}.json`,o)}))}groupBasis(e){return Math.min(e.sources.length,3)*15}startResize(e){let n=this.viewerRef?.nativeElement;!n||e.button!==0||(e.target.setPointerCapture(e.pointerId),this.dragFrom={x:e.clientX,width:n.getBoundingClientRect().width},e.preventDefault())}resize(e){this.dragFrom&&this.setWidth(this.dragFrom.width-(e.clientX-this.dragFrom.x))}endResize(e){this.dragFrom&&(e.target.releasePointerCapture?.(e.pointerId),this.dragFrom=null,Me(this.viewerWidth))}resizeByKey(e){let n=e.key===`ArrowLeft`?32:e.key===`ArrowRight`?-32:0,o=this.viewerRef?.nativeElement;n&&o&&(e.preventDefault(),this.setWidth(o.getBoundingClientRect().width+n),Me(this.viewerWidth))}resetWidth(){this.viewerWidth=null,Me(null)}setWidth(e){let n=this.layoutRef?.nativeElement.getBoundingClientRect().width??window.innerWidth;this.viewerWidth=Math.round(Math.max(On,Math.min(e,n-Tn)))}downloadLog(){let e=this.logFile;e&&this.apiService.downloadLog(e.URL).subscribe(n=>this.fileSaverService.save(n.body,e.Filename))}nonOptimized(){return this.apiService.getZDeviceName().pipe($(e=>(e??[]).filter(n=>!n.CertifiedDevice)),Tt$1(e=>e.length?Ls(e.map(n=>this.apiService.getNonOptimizedDevice(n._NwkId))):ge$1([])))}save(e,n){let o=new Blob([JSON.stringify(n,null,2)],{type:this.fileSaverService.genType(e)});this.fileSaverService.save(o,e)}stamp(){let e=/* @__PURE__ */ new Date,n=o=>String(o).padStart(2,`0`);return`${e.getFullYear()}${n(e.getMonth()+1)}${n(e.getDate())}-${n(e.getHours())}${n(e.getMinutes())}`}static ɵfac=function(n){return new(n||i)(He(ete),He(v),He(R),He(I),He(sx),He(eo))};static ɵcmp=$u({type:i,selectors:[[`app-tools`]],viewQuery:function(n,o){if(n&1&&OD(fn,5)(vn,5),n&2){let l;_v(l=zv())&&(o.viewerRef=l.first),_v(l=zv())&&(o.layoutRef=l.first)}},standalone:!1,decls:49,vars:6,consts:[[`layout`,``],[`viewer`,``],[`active`,`link`],[1,`data-layout`],[1,`data-main`],[1,`card`],[1,`card-body`],[`translate`,`tools.data.bundle.title`,1,`card-title`],[`translate`,`tools.data.bundle.subtitle`,1,`hint`],[1,`bundle`],[1,`bundle-foot`],[`translate`,`tools.data.bundle.redacted`,1,`hint`],[`type`,`button`,1,`btn`,`btn-primary`,3,`click`,`disabled`],[`translate`,`tools.data.views.title`,1,`card-title`],[1,`groups`],[1,`form-check`],[`type`,`checkbox`,1,`form-check-input`,3,`change`,`checked`],[1,`form-check-label`],[`aria-hidden`,`true`,1,`spinner-border`,`spinner-border-sm`,`me-1`],[1,`group`],[1,`section-title`],[1,`sources`],[1,`source`],[1,`source-text`],[1,`hint`],[1,`source-actions`],[`type`,`button`,1,`btn`,`btn-sm`,`btn-outline-secondary`,3,`click`],[`translate`,`tools.data.log`],[`role`,`separator`,`tabindex`,`0`,`aria-orientation`,`vertical`,1,`splitter`,3,`pointerdown`,`pointermove`,`pointerup`,`pointercancel`,`dblclick`,`keydown`,`title`],[1,`card`,`viewer`],[1,`viewer-head`],[1,`card-title`],[1,`hint`,`font-monospace`],[`type`,`button`,1,`btn-close`,3,`click`],[1,`viewer-actions`],[`type`,`button`,1,`btn`,`btn-sm`,`btn-outline-secondary`,3,`click`,`disabled`],[1,`viewer-body`],[`role`,`status`,1,`spinner-border`,`spinner-border-sm`,`text-primary`],[3,`json`,`expanded`]],template:function(n,o){n&1&&(Qu(0,`app-tools-tabs`,2),XD(1,`

`),Pu(2,`div`,3,0),XD(4,`
  `),Pu(5,`div`,4),XD(6,`
    `),Pu(7,`section`,5),XD(8,`
      `),Pu(9,`div`,6),XD(10,`
        `),Qu(11,`h2`,7),XD(12,`
        `),Qu(13,`p`,8),XD(14,`
        `),Pu(15,`div`,9),XD(16,`
          `),TD(17,bn,10,4,null,null,Pe),Pv(),XD(19,`
        `),Pu(20,`div`,10),XD(21,`
          `),Qu(22,`span`,11),XD(23,`
          `),Pu(24,`button`,12),tp(`click`,function(){return o.downloadBundle()}),XD(25,`
            `),DD(26,hn,3,0),XD(27),rL(28,`translate`),Pv(),XD(29,`
        `),Pv(),XD(30,`
      `),Pv(),XD(31,`
    `),Pv(),XD(32,`

    `),Pu(33,`section`,5),XD(34,`
      `),Pu(35,`div`,6),XD(36,`
        `),Qu(37,`h2`,13),XD(38,`
        `),Pu(39,`div`,14),XD(40,`
          `),TD(41,wn,14,6,null,null,Pe),Pv(),XD(43,`
      `),Pv(),XD(44,`
    `),Pv(),XD(45,`
  `),Pv(),XD(46,`

  `),DD(47,En,47,32),Pv(),XD(48,`
`)),n&2&&(MC(17),AD(o.bundle),MC(7),Mv(`disabled`,!o.bundleSelected.size||o.bundling),MC(2),ID(o.bundling?26:-1),MC(),jv(`
            `,aL(28,4,`tools.data.bundle.download`),`
          `),MC(14),AD(o.groups),MC(6),ID(o.viewed?47:-1))},dependencies:[qJ,ot,H,T1,WJ],styles:[`.data-layout[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:1.25rem;align-items:flex-start}.data-main[_ngcontent-%COMP%]{display:flex;flex:999 1 32rem;flex-direction:column;gap:1.25rem;min-width:0}.card-title[_ngcontent-%COMP%]{margin-bottom:.25rem;font-size:1rem;font-weight:600}.hint[_ngcontent-%COMP%]{display:block;font-size:.8125rem;color:var(--%NS%bs-secondary-color)}.bundle[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.25rem 1rem;margin:.75rem 0;font-size:.875rem}.bundle[_ngcontent-%COMP%]   .form-check[_ngcontent-%COMP%]{flex:0 1 13rem}.bundle-foot[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.75rem;align-items:center;justify-content:space-between}.bundle-foot[_ngcontent-%COMP%]   .hint[_ngcontent-%COMP%]{flex:1 1 16rem}.groups[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:0 1.25rem}.group[_ngcontent-%COMP%]{flex-grow:1;flex-shrink:1;min-width:0}.section-title[_ngcontent-%COMP%]{margin:1rem 0 .5rem;font-size:.75rem;font-weight:600;color:var(--%NS%bs-secondary-color);text-transform:uppercase;letter-spacing:.04em}.sources[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.625rem}.source[_ngcontent-%COMP%]{display:flex;flex:1 1 18rem;gap:.75rem;align-items:center;min-width:0;padding:.625rem .75rem;font-size:.875rem;border:1px solid var(--%NS%bs-border-color);border-radius:var(--%NS%bs-border-radius-lg)}.source.active[_ngcontent-%COMP%]{background-color:var(--%NS%bs-primary-bg-subtle);border-color:var(--%NS%bs-primary)}.source[_ngcontent-%COMP%]   .hint[_ngcontent-%COMP%]{font-size:.75rem}.source-text[_ngcontent-%COMP%]{flex:1 1 auto;min-width:0}.source-actions[_ngcontent-%COMP%]{flex:none}.source-actions[_ngcontent-%COMP%], .viewer-actions[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.375rem}.viewer[_ngcontent-%COMP%]{flex:1 1 22rem;min-width:0}.splitter[_ngcontent-%COMP%]{display:none}@media(width>=992px){.data-layout[_ngcontent-%COMP%]{flex-wrap:nowrap;gap:0}.data-main[_ngcontent-%COMP%]{flex:1 1 0}.splitter[_ngcontent-%COMP%]{display:block;flex:none;align-self:stretch;width:1.25rem;cursor:col-resize;touch-action:none;background:linear-gradient(var(--%NS%bs-border-color),var(--%NS%bs-border-color)) center/2px 100% no-repeat;border-radius:var(--%NS%bs-border-radius);opacity:.6}.splitter[_ngcontent-%COMP%]:hover, .splitter[_ngcontent-%COMP%]:focus-visible{background-image:linear-gradient(var(--%NS%bs-primary),var(--%NS%bs-primary));outline:none;opacity:1}.viewer[_ngcontent-%COMP%]{position:sticky;top:1rem;flex:0 0 var(--%NS%viewer-width, 40%)}}.viewer-head[_ngcontent-%COMP%]{display:flex;gap:.75rem;align-items:flex-start;justify-content:space-between;padding:1rem 1rem .5rem}.viewer-actions[_ngcontent-%COMP%]{padding:0 1rem .75rem;border-bottom:1px solid var(--%NS%bs-border-color-translucent)}.viewer-body[_ngcontent-%COMP%]{max-height:70vh;padding:.75rem 1rem;overflow:auto;font-size:.8125rem}ngx-json-viewer[_ngcontent-%COMP%]{--%NS%ngx-json-key: var(--%NS%z4d-code-key);--%NS%ngx-json-string: var(--%NS%z4d-code-string);--%NS%ngx-json-date: var(--%NS%z4d-code-string);--%NS%ngx-json-number: var(--%NS%z4d-code-number);--%NS%ngx-json-boolean: var(--%NS%z4d-code-boolean);--%NS%ngx-json-null: var(--%NS%z4d-code-muted);--%NS%ngx-json-null-bg: transparent;--%NS%ngx-json-undefined: var(--%NS%z4d-code-muted);--%NS%ngx-json-undefined-key: var(--%NS%z4d-code-muted);--%NS%ngx-json-value: var(--%NS%bs-body-color);--%NS%ngx-json-object: var(--%NS%z4d-code-muted);--%NS%ngx-json-array: var(--%NS%z4d-code-muted);--%NS%ngx-json-function: var(--%NS%z4d-code-muted);--%NS%ngx-json-separator: var(--%NS%z4d-code-muted);--%NS%ngx-json-toggler: var(--%NS%z4d-code-muted)}`],changeDetection:1})}return i})();var On=280;var Tn=320;var Ee=`z4d.tools.viewerWidth`;function kn(){try{let i=parseInt(localStorage.getItem(Ee)??``,10);return i>0?i:null}catch(i){return null}}function Me(i){try{i?localStorage.setItem(Ee,String(i)):localStorage.removeItem(Ee)}catch(c){}}var Nn=[{path:`debug`,component:ct,data:{title:`debug`}},{path:`link`,component:ut,data:{title:`tools`}},{path:`error`,component:mt,data:{title:`error`}},{path:``,redirectTo:`link`,pathMatch:`full`},{path:`command`,redirectTo:`/admin/command`,pathMatch:`full`},{path:`binding`,redirectTo:`/admin/binding`,pathMatch:`full`},{path:`configure`,redirectTo:`/admin/binding`,pathMatch:`full`}];var xt=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵmod=hi({type:i});static ɵinj=Gn({imports:[vy.forChild(Nn),vy]})}return i})();var Ai=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵmod=hi({type:i});static ɵinj=Gn({imports:[wR,xt,rt]})}return i})();export{Ai as ToolsModule};
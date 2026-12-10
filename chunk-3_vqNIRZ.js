import{t as i}from"./chunk-DQbvI_vU.js";import{$r as vr,$t as HD,A as Nn,Ar as lL,At as AD,C as K0,Cn as QD,Dn as RO,Dt as $u,En as Qu,Er as iz,Et as $k,F as Yt$1,Fr as nn$1,G as m2,Hn as WJ,Hr as rI,Ht as DD,In as UD,It as Bm,J as pD,Jr as sx,Jt as Fv,Kn as XD,Kr as sL,L as bD,Ln as Uz,M as W8,Mn as TD,O as Nc,Or as jv,P as X2,Q as sy,Qt as Gz,Sn as Pv,T as Lg,Tt as $,Ur as rL,Vr as qJ,W as is,Wn as Wi,Y as qo,Z as ry,Zn as Y,Zr as tp,Zt as Gn,_ as sn,_n as OD,_r as ete,an as ID,ci as zv,cn as Kz,d as o,dn as MC,ei as vy,en as HR,et as wR,f as r,fi as w,fn as MO,g as nn,gr as eo,h as Hi,hn as ND,ir as Zz,it as yp,jn as T1,jr as lz,kn as SD,kr as jz,l as i$1,lr as aL,m as u,mn as Mv,ni as wD,nt as yD,pi as x,q as oy,qt as Ez,r as c,rr as Zk,rt as yo,sn as Kr,sr as _v,t as p,tn as He,tr as Yu,tt as wf,u as l,ur as az,w as K8,wr as iI,xn as Pu,xr as hi$1,yr as ge,zr as oz}from"./main-XCM5R5LN.js";var St={True:`true`,False:`false`,None:`null`};var Et={n:`
`,t:`	`,r:`\r`};function kt(i){let c=``,e=0;for(;e<i.length;){let n=i[e];if(n===`'`||n===`"`){let a=``,s=e+1;for(;s<i.length&&i[s]!==n;)i[s]===`\\`&&s+1<i.length?(a+=Et[i[s+1]]??i[s+1],s+=2):a+=i[s++];c+=JSON.stringify(a),e=s+1}else if(/[A-Za-z_]/.test(n)){let a=e;for(;a<i.length&&/\w/.test(i[a]);)a++;let s=i.slice(e,a);c+=St[s]??s,e=a}else n===`,`&&/^\s*[}\]]/.test(i.slice(e+1))||(c+=n),e++}return c}function J(i){let c=String(i??``).trim();if(c===``)return{values:{}};for(let e of[c,kt(c)])try{let n=JSON.parse(e);if(n&&typeof n==`object`&&!Array.isArray(n))return{values:n}}catch(n){}return{error:c}}function ve(i){let c=i.trim();return c!==``&&!isNaN(Number(c))?Number(c):c===`true`||c===`false`?c===`true`:c.startsWith(`{`)||c.startsWith(`[`)?JSON.parse(c):i}function _t(i){return i!==null&&typeof i==`object`?JSON.stringify(i):String(i??``)}var vt=i=>({key:i});var Pt=i=>({count:i});var Nt=(i,c)=>c.key;function Bt(i,c){i&1&&(XD(0,`
    `),Pu(1,`div`,22),XD(2,`
      `),Qu(3,`span`,23),XD(4),rL(5,`translate`),Pv(),XD(6,`
  `)),i&2&&(MC(4),jv(`
      `,aL(5,1,`device.param.pending`),`
    `))}function Tt(i,c){i&1&&(XD(0,`
            `),Pu(1,`div`,34),XD(2),rL(3,`translate`),Pv(),XD(4,`
          `)),i&2&&(MC(2),Fv(aL(3,1,`device.param.field.invalid`)))}function It(i,c){if(i&1){let e=iz();XD(0,`
        `),Pu(1,`div`),XD(2,`
          `),Pu(3,`div`,29),XD(4,`
            `),Pu(5,`label`,30),XD(6),Pv(),XD(7,`
            `),Pu(8,`button`,31),rL(9,`translate`),rL(10,`translate`),tp(`click`,function(){let a=$k(e).$implicit,s=ND(2);return Zk(s.remove(a))}),XD(11,`
              `),Qu(12,`i`,32),XD(13,`
            `),Pv(),XD(14,`
          `),Pv(),XD(15,`
          `),Pu(16,`input`,33),MO(),rI(`ngModelChange`,function(a){let s=$k(e).$implicit;return jz(s.text,a)||(s.text=a),Zk(a)}),tp(`ngModelChange`,function(){let a=$k(e).$implicit,s=ND(2);return Zk(s.checkField(a))}),Pv(),XD(17,`
          `),DD(18,Tt,5,3),Pv(),XD(19,`
      `)}if(i&2){let e=c.$implicit;MC(5),Mv(`for`,`device-param-`+e.key),MC(),Fv(e.key),MC(2),Mv(`title`,sL(9,9,`device.param.remove`,Kz(15,vt,e.key))),Yu(`aria-label`,sL(10,12,`device.param.remove`,Kz(17,vt,e.key))),MC(8),UD(`is-invalid`,e.error),Mv(`id`,`device-param-`+e.key),iI(`ngModel`,e.text),RO(),MC(2),ID(e.error?18:-1)}}function Mt(i,c){i&1&&(XD(0,`
        `),Pu(1,`span`,35),XD(2),rL(3,`translate`),Pv(),XD(4,`
      `)),i&2&&(MC(2),Fv(aL(3,1,`device.param.none`)))}function jt(i,c){if(i&1&&(XD(0,`
          `),Pu(1,`div`,36),XD(2),Pv(),XD(3,`
        `)),i&2){let e=ND(2);MC(2),Fv(e.addError)}}function Ot(i,c){if(i&1){let e=iz();XD(0,`
    `),Pu(1,`div`,24),XD(2,`
      `),TD(3,It,20,19,null,null,Nt,!1,Mt,5,3),Pu(6,`div`),XD(7,`
        `),Pu(8,`label`,25),XD(9),rL(10,`translate`),Pv(),XD(11,`
        `),Pu(12,`div`,26),XD(13,`
          `),Pu(14,`input`,27),rL(15,`translate`),MO(),rI(`ngModelChange`,function(a){$k(e);let s=ND();return jz(s.newKey,a)||(s.newKey=a),Zk(a)}),tp(`ngModelChange`,function(){$k(e);let a=ND();return Zk(a.addError=``)})(`keydown.enter`,function(){$k(e);let a=ND();return Zk(a.add())}),Pv(),XD(16,`
          `),Pu(17,`button`,28),tp(`click`,function(){$k(e);let a=ND();return Zk(a.add())}),XD(18),rL(19,`translate`),Pv(),XD(20,`
        `),Pv(),XD(21,`
        `),DD(22,jt,4,1),Pv(),XD(23,`
    `),Pv(),XD(24,`
  `)}if(i&2){let e=ND();MC(3),AD(e.fields),MC(6),Fv(aL(10,9,`device.param.add.label`)),MC(5),UD(`is-invalid`,e.addError),Mv(`placeholder`,aL(15,11,`device.param.add.placeholder`)),iI(`ngModel`,e.newKey),RO(),MC(3),Mv(`disabled`,!e.newKey.trim()),MC(),jv(`
            `,aL(19,13,`device.param.add.button`),`
          `),MC(4),ID(e.addError?22:-1)}}function Vt(i,c){i&1&&(XD(0,`
        `),Pu(1,`div`,40),XD(2),rL(3,`translate`),Pv(),XD(4,`
      `)),i&2&&(MC(2),Fv(aL(3,1,`device.param.json.unreadable`)))}function Ft(i,c){if(i&1){let e=iz();XD(0,`
    `),Pu(1,`div`,37),XD(2,`
      `),DD(3,Vt,5,3),Pu(4,`textarea`,38),rL(5,`translate`),MO(),rI(`ngModelChange`,function(a){$k(e);let s=ND();return jz(s.jsonText,a)||(s.jsonText=a),Zk(a)}),tp(`ngModelChange`,function(){$k(e);let a=ND();return Zk(a.checkJson())}),Pv(),XD(6,`
      `),Pu(7,`span`,39),XD(8),rL(9,`translate`),Pv(),XD(10,`
    `),Pv(),XD(11,`
  `)}if(i&2){let e=ND();MC(3),ID(e.unreadable?3:-1),MC(),UD(`is-invalid`,e.jsonError),iI(`ngModel`,e.jsonText),Yu(`aria-label`,aL(5,10,`device.param.json.label`)),RO(),MC(3),UD(`text-danger`,e.jsonError)(`text-success`,!e.jsonError),MC(),jv(`
        `,e.jsonError||sL(9,12,`device.param.json.valid`,Kz(15,Pt,e.jsonCount)),`
      `)}}function Lt(i,c){i&1&&(XD(0,`
        `),Qu(1,`span`,41),XD(2,`
      `))}var q=`Disabled`;var ft=(()=>{class i{offcanvas;translate;device;save;enabled=!0;fields=[];tab=`fields`;jsonText=``;jsonError=``;jsonCount=0;newKey=``;addError=``;saving=!1;unreadable=!1;constructor(e,n){this.offcanvas=e,this.translate=n}ngOnInit(){let e=J(this.device.Param);e.values?(this.enabled=!e.values[q],this.fields=this.toFields(e.values)):(this.unreadable=!0,this.tab=`json`,this.jsonText=e.error??``,this.checkJson())}get title(){return this.device.ZDeviceName||this.device.Model||this.device._NwkId}get canSave(){return!this.saving&&(this.tab===`json`?!this.jsonError:!this.fields.some(e=>e.error))}showFields(){if(this.tab===`fields`)return;let e=this.readJson();e&&(this.fields=this.toFields(e),this.tab=`fields`)}showJson(){if(this.tab===`json`)return;let e=this.readFields();e&&(this.jsonText=JSON.stringify(e,null,2),this.jsonError=``,this.jsonCount=Object.keys(e).length,this.tab=`json`)}checkField(e){try{ve(e.text),e.error=!1}catch(n){e.error=!0}}remove(e){this.fields=this.fields.filter(n=>n!==e)}add(){let e=this.newKey.trim();e&&(e===q?this.addError=this.translate.instant(`device.byname.error.notify`):this.fields.some(n=>n.key===e)?this.addError=this.translate.instant(`device.param.add.exists`,{key:e}):(this.fields=[...this.fields,{key:e,text:``,error:!1}],this.newKey=``,this.addError=``))}checkJson(){this.jsonCount=Object.keys(this.readJson()??{}).length}submit(){let e=this.tab===`json`?this.readJson():this.readFields();if(!e||!this.canSave)return;this.saving=!0;let n=JSON.stringify(w({[q]:this.enabled?0:1},e));this.save(n).subscribe({next:()=>this.offcanvas.close(n),error:()=>this.saving=!1})}toFields(e){return Object.keys(e).filter(n=>n!==q).map(n=>({key:n,text:_t(e[n]),error:!1}))}readFields(){if(this.fields.forEach(n=>this.checkField(n)),this.fields.some(n=>n.error))return null;let e={};return this.fields.forEach(n=>e[n.key]=ve(n.text)),e}readJson(){let e;try{e=JSON.parse(this.jsonText)}catch(n){return this.jsonError=this.translate.instant(`device.param.json.invalid`,{error:n.message}),null}return!e||typeof e!=`object`||Array.isArray(e)?(this.jsonError=this.translate.instant(`device.param.json.object`),null):q in e?(this.jsonError=this.translate.instant(`device.byname.error.notify`),null):(this.jsonError=``,e)}static ɵfac=function(n){return new(n||i)(He(is),He(eo))};static ɵcmp=$u({type:i,selectors:[[`app-device-param-editor`]],inputs:{device:`device`,save:`save`},standalone:!1,decls:92,vars:47,consts:[[1,`offcanvas-header`,`border-bottom`,`align-items-start`],[1,`title`],[`id`,`device-param-editor-title`,1,`offcanvas-title`,`h5`,`mb-1`],[1,`text-body-secondary`,`small`,`text-truncate`],[1,`font-monospace`],[`type`,`button`,1,`btn-close`,3,`click`],[1,`offcanvas-body`,`d-flex`,`flex-column`,`gap-3`],[1,`d-flex`,`align-items-center`,`justify-content-between`,`gap-3`,`border`,`rounded`,`p-3`],[`for`,`device-param-enabled`,1,`fw-semibold`,`d-block`],[1,`small`,`text-body-secondary`],[1,`form-check`,`form-switch`,`m-0`],[`type`,`checkbox`,`role`,`switch`,`id`,`device-param-enabled`,1,`form-check-input`,`enabled-switch`,3,`ngModelChange`,`ngModel`],[1,`d-flex`,`align-items-center`,`justify-content-between`,`gap-2`],[1,`fw-semibold`],[`href`,`https://zigbeefordomoticz.github.io/wiki/en-eng/HowTo_Device-parameters`,`target`,`_blank`,1,`small`],[`role`,`tablist`,1,`nav`,`nav-pills`,`nav-fill`,`bg-body-tertiary`,`rounded`,`p-1`,`gap-1`],[`role`,`presentation`,1,`nav-item`],[`type`,`button`,`role`,`tab`,1,`nav-link`,`py-1`,3,`click`],[1,`d-flex`,`flex-wrap`,`align-items-center`,`justify-content-between`,`gap-2`,`border-top`,`bg-body-tertiary`,`px-3`,`py-2`],[1,`d-flex`,`gap-2`],[`type`,`button`,1,`btn`,`btn-outline-secondary`,3,`click`],[`type`,`button`,1,`btn`,`btn-primary`,3,`click`,`disabled`],[`role`,`status`,1,`alert`,`alert-warning`,`d-flex`,`gap-2`,`align-items-start`,`py-2`,`mb-0`,`small`],[`aria-hidden`,`true`,1,`pending-dot`,`mt-1`],[1,`d-flex`,`flex-column`,`gap-3`],[`for`,`device-param-new`,1,`small`,`text-body-secondary`,`mb-1`],[1,`input-group`,`input-group-sm`],[`type`,`text`,`id`,`device-param-new`,1,`form-control`,`font-monospace`,3,`ngModelChange`,`keydown.enter`,`placeholder`,`ngModel`],[`type`,`button`,1,`btn`,`btn-outline-primary`,3,`click`,`disabled`],[1,`d-flex`,`align-items-center`,`gap-2`,`mb-1`],[1,`font-monospace`,`small`,`fw-semibold`,`flex-grow-1`,3,`for`],[`type`,`button`,1,`btn`,`btn-sm`,`btn-link`,`text-body-secondary`,`p-0`,3,`click`,`title`],[`aria-hidden`,`true`,1,`fas`,`fa-xmark`],[`type`,`text`,1,`form-control`,`form-control-sm`,`font-monospace`,3,`ngModelChange`,`id`,`ngModel`],[1,`invalid-feedback`],[1,`text-body-secondary`],[1,`small`,`text-danger`,`mt-1`],[1,`d-flex`,`flex-column`,`gap-2`],[`rows`,`10`,`spellcheck`,`false`,1,`form-control`,`font-monospace`,`json`,3,`ngModelChange`,`ngModel`],[`role`,`status`,1,`small`],[1,`small`,`text-warning-emphasis`],[`aria-hidden`,`true`,1,`spinner-border`,`spinner-border-sm`,`me-1`]],template:function(n,a){n&1&&(Pu(0,`div`,0),XD(1,`
  `),Pu(2,`div`,1),XD(3,`
    `),Pu(4,`h2`,2),XD(5),rL(6,`translate`),Pv(),XD(7,`
    `),Pu(8,`div`,3),XD(9),Pu(10,`span`,4),XD(11),Pv(),XD(12,`
    `),Pv(),XD(13,`
  `),Pv(),XD(14,`
  `),Pu(15,`button`,5),rL(16,`translate`),tp(`click`,function(){return a.offcanvas.dismiss(`cross`)}),Pv(),XD(17,`
`),Pv(),XD(18,`

`),Pu(19,`div`,6),XD(20,`
  `),DD(21,Bt,7,3),Pu(22,`div`,7),XD(23,`
    `),Pu(24,`div`),XD(25,`
      `),Pu(26,`label`,8),XD(27),rL(28,`translate`),Pv(),XD(29,`
      `),Pu(30,`span`,9),XD(31),rL(32,`translate`),Pv(),XD(33,`
    `),Pv(),XD(34,`
    `),Pu(35,`div`,10),XD(36,`
      `),Pu(37,`input`,11),MO(),rI(`ngModelChange`,function(f){return jz(a.enabled,f)||(a.enabled=f),f}),Pv(),XD(38,`
    `),Pv(),XD(39,`
  `),Pv(),XD(40,`

  `),Pu(41,`div`,12),XD(42,`
    `),Pu(43,`span`,13),XD(44),rL(45,`translate`),Pv(),XD(46,`
    `),Pu(47,`a`,14),XD(48),rL(49,`translate`),Pv(),XD(50,`
  `),Pv(),XD(51,`

  `),Pu(52,`ul`,15),XD(53,`
    `),Pu(54,`li`,16),XD(55,`
      `),Pu(56,`button`,17),tp(`click`,function(){return a.showFields()}),XD(57),rL(58,`translate`),Pv(),XD(59,`
    `),Pv(),XD(60,`
    `),Pu(61,`li`,16),XD(62,`
      `),Pu(63,`button`,17),tp(`click`,function(){return a.showJson()}),XD(64),rL(65,`translate`),Pv(),XD(66,`
    `),Pv(),XD(67,`
  `),Pv(),XD(68,`

  `),DD(69,Ot,25,15)(70,Ft,12,17),Pv(),XD(71,`

`),Pu(72,`div`,18),XD(73,`
  `),Pu(74,`span`,9),XD(75),rL(76,`translate`),Pv(),XD(77,`
  `),Pu(78,`div`,19),XD(79,`
    `),Pu(80,`button`,20),tp(`click`,function(){return a.offcanvas.dismiss(`cancel`)}),XD(81),rL(82,`translate`),Pv(),XD(83,`
    `),Pu(84,`button`,21),tp(`click`,function(){return a.submit()}),XD(85,`
      `),DD(86,Lt,3,0),XD(87),rL(88,`translate`),Pv(),XD(89,`
  `),Pv(),XD(90,`
`),Pv(),XD(91,`
`)),n&2&&(MC(5),jv(`
      `,aL(6,25,`device.byname.parameter.alert.title`),`
    `),MC(4),QD(`
      `,a.title,` · `,a.device.Model||`—`,` · `),MC(2),Fv(a.device._NwkId),MC(4),Yu(`aria-label`,aL(16,27,`device.param.close`)),MC(6),ID(a.device.CheckParam?21:-1),MC(6),Fv(aL(28,29,`device.byname.devicename.enabled`)),MC(4),Fv(aL(32,31,a.enabled?`device.param.enabled.on`:`device.param.enabled.off`)),MC(6),iI(`ngModel`,a.enabled),RO(),MC(7),Fv(aL(45,33,`device.param.params`)),MC(4),Fv(aL(49,35,`device.param.help`)),MC(8),UD(`active`,a.tab===`fields`),Yu(`aria-selected`,a.tab===`fields`),MC(),jv(`
        `,aL(58,37,`device.param.tab.fields`),`
      `),MC(6),UD(`active`,a.tab===`json`),Yu(`aria-selected`,a.tab===`json`),MC(),jv(`
        `,aL(65,39,`device.param.tab.json`),`
      `),MC(5),ID(a.tab===`fields`?69:70),MC(6),Fv(aL(76,41,`device.param.footer`)),MC(6),jv(`
      `,aL(82,43,`device.byname.parameter.alert.cancel`),`
    `),MC(3),Mv(`disabled`,!a.canSave),MC(2),ID(a.saving?86:-1),MC(),jv(`
      `,aL(88,45,`device.param.save`),`
    `))},dependencies:[yp,Lg,qo,yo,WJ],styles:[`[_nghost-%COMP%]{display:flex;flex-direction:column;height:100%}.offcanvas-body[_ngcontent-%COMP%]{flex:1}.title[_ngcontent-%COMP%]{min-width:0}.enabled-switch[_ngcontent-%COMP%]{width:2.75rem;height:1.5rem;cursor:pointer}.json[_ngcontent-%COMP%]{min-height:14rem;resize:vertical}.pending-dot[_ngcontent-%COMP%]{display:inline-block;flex:0 0 auto;width:.5rem;height:.5rem;border-radius:50%;background:var(--%NS%bs-orange)}`],changeDetection:1})}return i})();function xe(i){return(i.WidgetList??[]).length===0}var Rt=[`content`];var At=[`nameInput`];var Wt=[`*`];var $t=()=>[`name`,`device._NwkId`,`device.IEEE`,`device.Model`,`device.WidgetList`];var zt=()=>[10,25,50];var Ht=i=>({name:i});var ht=i=>({count:i});var Jt=i=>({time:i});var qt=i=>({status:i});var Gt=(i,c)=>c.filter;var Kt=(i,c)=>c.id;function Qt(i,c){if(i&1){let e=iz();XD(0,`
      `),Pu(1,`button`,14),tp(`click`,function(){let a=$k(e).$implicit,s=ND(2);return Zk(s.toggleFilter(a.filter))}),XD(2,`
        `),Pu(3,`span`,15),Qu(4,`span`),XD(5),Pv(),XD(6,`
        `),Pu(7,`span`,16),XD(8),Pv(),XD(9,`
        `),Pu(10,`span`,17),XD(11),Pv(),XD(12,`
      `),Pv(),XD(13,`
    `)}if(i&2){let e=c.$implicit,n=ND(2);MC(),UD(`figure-active`,n.filter===e.filter&&e.filter!==`all`),Mv(`disabled`,!n.loaded),Yu(`aria-pressed`,n.filter===e.filter),MC(3),Ez(Gz(`dot dot-`,e.tone)),MC(),Fv(e.label),MC(3),Fv(e.value),MC(3),Fv(e.detail)}}function Zt(i,c){if(i&1&&(XD(0,`
  `),Pu(1,`div`,13),rL(2,`translate`),XD(3,`
    `),TD(4,Qt,14,10,null,null,Gt),Pv(),XD(6,`
`)),i&2){let e=ND();MC(),Yu(`aria-label`,aL(2,1,`device.byname.filter.label`)),MC(3),AD(e.figures)}}function Yt(i,c){if(i&1){let e=iz();XD(0,`
                `),Pu(1,`button`,24),tp(`click`,function(){let a=$k(e).$implicit,s=ND(2);return Zk(s.setFilter(a.id))}),XD(2),rL(3,`translate`),Pu(4,`span`,25),XD(5),Pv(),XD(6,`
                `),Pv(),XD(7,`
              `)}if(i&2){let e=c.$implicit,n=ND(2);MC(),UD(`btn-primary`,n.filter===e.id)(`btn-outline-secondary`,n.filter!==e.id),Yu(`aria-pressed`,n.filter===e.id),MC(),jv(`
                  `,aL(3,7,`device.byname.filter.`+e.id),`
                  `),MC(3),Fv(e.count)}}function Ut(i,c){if(i&1){let e=iz();XD(0,`
          `),Pu(1,`div`,18),XD(2,`
            `),Pu(3,`div`,19),rL(4,`translate`),XD(5,`
              `),TD(6,Yt,8,9,null,null,Kt),Pv(),XD(8,`
            `),Pu(9,`div`,20),XD(10,`
              `),Pu(11,`span`,21),Qu(12,`i`,22),Pv(),XD(13,`
              `),Pu(14,`input`,23),rL(15,`translate`),rL(16,`translate`),tp(`input`,function(a){$k(e),ND();let s=lz(17);return Zk(s.filterGlobal(a.target.value,`contains`))}),Pv(),XD(17,`
            `),Pv(),XD(18,`
          `),Pv(),XD(19,`
        `)}if(i&2){let e=ND(),n=lz(17);MC(3),Yu(`aria-label`,aL(4,5,`device.byname.filter.label`)),MC(3),AD(e.filters),MC(8),Mv(`placeholder`,Uz(aL(15,7,`device.byname.search`)))(`value`,n.filters.global==null?null:n.filters.global.value),Yu(`aria-label`,aL(16,9,`device.byname.search`))}}function Xt(i,c){i&1&&(XD(0,`
          `),Pu(1,`tr`),XD(2,`
            `),Pu(3,`th`,26),XD(4),rL(5,`translate`),Qu(6,`p-sortIcon`,27),XD(7,`
            `),Pv(),XD(8,`
            `),Pu(9,`th`,28),XD(10),rL(11,`translate`),Qu(12,`p-sortIcon`,29),XD(13,`
            `),Pv(),XD(14,`
            `),Pu(15,`th`,30),XD(16),rL(17,`translate`),Qu(18,`p-sortIcon`,31),XD(19,`
            `),Pv(),XD(20,`
            `),Pu(21,`th`,32),XD(22),rL(23,`translate`),Qu(24,`p-sortIcon`,33),XD(25,`
            `),Pv(),XD(26,`
            `),Pu(27,`th`,34),XD(28),rL(29,`translate`),Qu(30,`p-sortIcon`,35),XD(31,`
            `),Pv(),XD(32,`
            `),Pu(33,`th`,36),XD(34),rL(35,`translate`),Qu(36,`p-sortIcon`,37),XD(37,`
            `),Pv(),XD(38,`
            `),Pu(39,`th`,38),XD(40),rL(41,`translate`),Qu(42,`p-sortIcon`,39),XD(43,`
            `),Pv(),XD(44,`
          `),Pv(),XD(45,`
        `)),i&2&&(MC(4),jv(`
              `,aL(5,7,`device.byname.devicename.column`)),MC(6),jv(`
              `,aL(11,9,`device.byname.model.column`)),MC(6),jv(`
              `,aL(17,11,`device.byname.address.column`)),MC(6),jv(`
              `,aL(23,13,`device.byname.power.column`)),MC(6),jv(`
              `,aL(29,15,`device.byname.lqi.column`)),MC(6),jv(`
              `,aL(35,17,`device.byname.health.column`)),MC(6),jv(`
              `,aL(41,19,`device.byname.devicename.param`)))}function ei(i,c){if(i&1&&(XD(0,`
                `),Pu(1,`span`,50),XD(2),Pv(),XD(3,`
                `),Qu(4,`span`,51),XD(5,`
              `)),i&2){let e=ND().$implicit;MC(2),Fv(e.name)}}function ti(i,c){if(i&1){let e=iz();XD(0,`
                `),Pu(1,`div`,52),XD(2,`
                  `),Pu(3,`input`,53,2),rL(5,`translate`),MO(),rI(`ngModelChange`,function(a){$k(e);let s=ND(2);return jz(s.nameDraft,a)||(s.nameDraft=a),Zk(a)}),tp(`keydown.enter`,function(){$k(e);let a=ND().$implicit,s=ND();return Zk(s.saveName(a))})(`keydown.escape`,function(){$k(e);let a=ND(2);return Zk(a.cancelEdit())})(`blur`,function(){$k(e);let a=ND(2);return Zk(a.cancelEdit())}),Pv(),XD(6,`
                  `),XD(7,`
                  `),Pu(8,`button`,54),rL(9,`translate`),rL(10,`translate`),tp(`mousedown`,function(a){return a.preventDefault()})(`click`,function(){$k(e);let a=ND().$implicit,s=ND();return Zk(s.saveName(a))}),XD(11,`
                    `),Qu(12,`i`,55),XD(13,`
                  `),Pv(),XD(14,`
                  `),Pu(15,`button`,56),rL(16,`translate`),rL(17,`translate`),tp(`mousedown`,function(a){return a.preventDefault()})(`click`,function(){$k(e);let a=ND(2);return Zk(a.cancelEdit())}),XD(18,`
                    `),Qu(19,`i`,57),XD(20,`
                  `),Pv(),XD(21,`
                `),Pv(),XD(22,`
              `)}if(i&2){let e=ND().$implicit,n=ND();MC(3),iI(`ngModel`,n.nameDraft),Mv(`disabled`,n.saving)(`placeholder`,e.device.Model||e.device._NwkId),Yu(`aria-label`,aL(5,10,`device.byname.devicename.column`)+` `+e.device._NwkId),RO(),MC(5),Mv(`disabled`,n.saving)(`title`,aL(9,12,`device.byname.name.save`)),Yu(`aria-label`,aL(10,14,`device.byname.name.save`)),MC(7),Mv(`disabled`,n.saving)(`title`,aL(16,16,`device.byname.name.cancel`)),Yu(`aria-label`,aL(17,18,`device.byname.name.cancel`))}}function ii(i,c){if(i&1&&(XD(0,`
                    `),Pu(1,`span`,50),XD(2),Pv(),XD(3,`
                  `)),i&2){let e=ND(2).$implicit;MC(2),Fv(e.device.ZDeviceName)}}function ni(i,c){if(i&1&&(XD(0,`
                    `),Pu(1,`span`,60),XD(2),Pv(),XD(3,`
                  `)),i&2){let e=ND(2).$implicit;MC(2),Fv(e.name)}}function ai(i,c){if(i&1){let e=iz();XD(0,`
                `),Pu(1,`button`,58),rL(2,`translate`),rL(3,`translate`),tp(`click`,function(){$k(e);let a=ND().$implicit,s=ND();return Zk(s.startEdit(a))}),XD(4,`
                  `),DD(5,ii,4,1)(6,ni,4,1),Qu(7,`i`,59),XD(8,`
                `),Pv(),XD(9,`
              `)}if(i&2){let e=ND().$implicit;MC(),Mv(`title`,aL(2,3,`device.byname.name.edit`)),Yu(`aria-label`,aL(3,5,`device.byname.name.edit`)+` `+e.name),MC(4),ID(e.device.ZDeviceName?5:6)}}function ri(i,c){i&1&&(XD(0),rL(1,`translate`)),i&2&&jv(`
                  `,aL(1,1,`device.byname.widgets.none`),`
                `)}function oi(i,c){if(i&1&&XD(0),i&2){let e=ND().$implicit;jv(`
                  `,e.device.WidgetList[0],`
                `)}}function li(i,c){if(i&1&&(XD(0),rL(1,`translate`)),i&2){let e=ND().$implicit;QD(`
                  `,sL(1,2,`device.byname.widgets.count`,Kz(5,ht,e.widgetCount)),` \xB7
                  `,e.device.WidgetList[0],`, \u2026
                `)}}function si(i,c){i&1&&(XD(0,`
                  `),Qu(1,`i`,61),XD(2),rL(3,`translate`)),i&2&&(MC(2),jv(``,aL(3,1,`device.byname.greenpower.nowidget`),`
                `))}function ci(i,c){i&1&&(XD(0),rL(1,`translate`)),i&2&&jv(`
                  `,aL(1,1,`device.byname.greenpower.readonly`),`
                `)}function di(i,c){i&1&&(XD(0,`
                  `),Qu(1,`i`,62),XD(2),rL(3,`translate`)),i&2&&(MC(2),jv(``,aL(3,1,`device.byname.optimized`),`
                `))}function mi(i,c){i&1&&(XD(0,`
                  `),Qu(1,`i`,61),XD(2),rL(3,`translate`)),i&2&&(MC(2),jv(``,aL(3,1,`device.byname.notoptimized`),`
                `))}function pi(i,c){i&1&&XD(0,`
                  \u2014
                `)}function ui(i,c){i&1&&(XD(0,`
                  `),Qu(1,`i`,63),XD(2),rL(3,`translate`)),i&2&&(MC(2),jv(``,aL(3,1,`device.byname.power.mains`),`
                `))}function _i(i,c){if(i&1&&(XD(0,`
                  `),Qu(1,`i`,64),XD(2)),i&2){let e=ND().$implicit;MC(2),jv(``,e.battery===null?`—`:e.battery+` %`,`
                `)}}function vi(i,c){if(i&1&&(XD(0,`
                `),Pu(1,`div`,46),XD(2),rL(3,`translate`),Pv(),XD(4,`
              `)),i&2){let e=ND().$implicit;MC(2),QD(`
                  `,aL(3,2,`device.byname.rssi.column`),` `,e.device.RSSI,`
                `)}}function xi(i,c){if(i&1&&(XD(0,`
                  `),Pu(1,`div`,66),XD(2),rL(3,`date`),rL(4,`translate`),Pv(),XD(5,`
                `)),i&2){let e=ND(2).$implicit;MC(2),jv(`
                    `,sL(4,4,`device.byname.greenpower.lastheard`,Kz(7,Jt,sL(3,1,e.device.LastSeen*1e3,`short`))),`
                  `)}}function fi(i,c){if(i&1&&(XD(0,`
                `),Qu(1,`span`,65),XD(2,`
                `),DD(3,xi,6,9)),i&2){let e=ND().$implicit;MC(),Ez(Gz(`badge rounded-pill health-`,e.healthTone)),MC(2),ID(e.device.LastSeen?3:-1)}}function bi(i,c){if(i&1&&(XD(0,`
                `),Pu(1,`span`),XD(2),rL(3,`healthLabel`),rL(4,`translate`),Pv(),XD(5,`
              `)),i&2){let e=ND().$implicit;MC(),Ez(Gz(`badge rounded-pill health-`,e.healthTone)),MC(),Fv(aL(4,6,aL(3,4,e.device.Health)))}}function gi(i,c){if(i&1&&(XD(0,`
                `),Pu(1,`div`,67),XD(2),rL(3,`translate`),Pv(),XD(4,`
              `)),i&2){let e=ND().$implicit;MC(2),jv(`
                  `,sL(3,1,e.statusWarning,Kz(4,qt,e.device.Status)),`
                `)}}function hi(i,c){i&1&&(XD(0,`
                `),Pu(1,`span`,68),XD(2,`—`),Pv(),XD(3,`
              `))}function yi(i,c){i&1&&(XD(0,`
                    `),Qu(1,`span`,71),rL(2,`translate`),XD(3,`
                  `)),i&2&&(MC(),Mv(`title`,aL(2,1,`device.byname.param.pending`)))}function Ci(i,c){if(i&1){let e=iz();XD(0,`
                `),Pu(1,`button`,69),rL(2,`translate`),rL(3,`translate`),tp(`click`,function(){$k(e);let a=ND().$implicit,s=ND();return Zk(s.editParameters(a))}),XD(4,`
                  `),Qu(5,`i`,70),XD(6),rL(7,`translate`),rL(8,`translate`),DD(9,yi,4,3),Pv(),XD(10,`
              `)}if(i&2){let e=ND().$implicit;MC(),Mv(`ngbPopover`,aL(2,4,`device.byname.parameter.popover.text`))(`popoverTitle`,aL(3,6,`device.byname.parameter.popover.title`)),MC(5),jv(`
                  `,e.paramCount===0?aL(7,8,`device.byname.param.none`):sL(8,10,`device.byname.param.count`,Kz(13,ht,e.paramCount)),`
                  `),MC(3),ID(e.device.CheckParam?9:-1)}}function wi(i,c){if(i&1){let e=iz();XD(0,`
          `),XD(1,`
          `),XD(2,`
          `),Pu(3,`tr`,40),rL(4,`translate`),tp(`click`,function(a){let s=$k(e).$implicit,f=ND();return Zk(f.openDetails(a,s))})(`keydown.enter`,function(a){let s=$k(e).$implicit,f=ND();return Zk(f.openDetails(a,s))}),XD(5,`
            `),Pu(6,`td`),XD(7,`
              `),DD(8,ei,6,1)(9,ti,23,20)(10,ai,10,7),Pu(11,`div`,41),XD(12,`
                `),DD(13,ri,2,3)(14,oi,1,1)(15,li,2,7),Pv(),XD(16,`
            `),Pv(),XD(17,`
            `),Pu(18,`td`),XD(19,`
              `),Pu(20,`div`,42),XD(21),Pv(),XD(22,`
              `),Pu(23,`div`,43),XD(24,`
                `),DD(25,si,4,3)(26,ci,2,3)(27,di,4,3)(28,mi,4,3),Pv(),XD(29,`
            `),Pv(),XD(30,`
            `),Pu(31,`td`),XD(32,`
              `),Pu(33,`div`,44),XD(34),Pv(),XD(35,`
              `),Pu(36,`div`,45),XD(37),Pv(),XD(38,`
            `),Pv(),XD(39,`
            `),Pu(40,`td`),XD(41,`
              `),Pu(42,`div`),XD(43,`
                `),DD(44,pi,1,0)(45,ui,4,3)(46,_i,3,1),Pv(),XD(47,`
              `),Pu(48,`div`,46),XD(49),rL(50,`translate`),Pv(),XD(51,`
            `),Pv(),XD(52,`
            `),Pu(53,`td`),XD(54,`
              `),Pu(55,`div`,47),XD(56,`
                `),Pu(57,`span`,48),XD(58,`
                  `),Qu(59,`span`),XD(60,`
                `),Pv(),XD(61,`
                `),Pu(62,`span`,49),XD(63),Pv(),XD(64,`
              `),Pv(),XD(65,`
              `),DD(66,vi,5,4),Pv(),XD(67,`
            `),Pu(68,`td`),XD(69,`
              `),DD(70,fi,4,4)(71,bi,6,8),DD(72,gi,5,6),Pv(),XD(73,`
            `),Pu(74,`td`),XD(75,`
              `),DD(76,hi,4,0)(77,Ci,11,15),Pv(),XD(78,`
          `),Pv(),XD(79,`
        `)}if(i&2){let e=c.$implicit,n=ND();MC(3),Yu(`aria-label`,sL(4,30,`device.details.row.open`,Kz(35,Ht,e.name))),MC(5),ID(e.greenPower?8:n.editingNwkId===e.device._NwkId?9:10),MC(5),ID(e.widgetCount===0?13:e.widgetCount===1?14:15),MC(8),Fv(e.device.Model||`—`),MC(2),UD(`text-success`,e.device.CertifiedDevice&&!e.greenPower)(`text-body-secondary`,e.greenPower&&e.widgetCount>0)(`text-warning-emphasis`,!e.device.CertifiedDevice||e.greenPower&&e.widgetCount===0),MC(2),ID(e.greenPower&&e.widgetCount===0?25:e.greenPower?26:e.device.CertifiedDevice?27:28),MC(9),Fv(e.device._NwkId),MC(3),Fv(e.device.IEEE),MC(5),UD(`text-danger`,e.lowBattery),MC(2),ID(e.greenPower?44:e.mains?45:46),MC(5),jv(`
                `,aL(50,33,e.greenPower?`device.byname.greenpower`:e.router?`device.byname.role.router`:`device.byname.role.enddevice`),`
              `),MC(10),HD(`width`,e.lqi*100/255,`%`),UD(`bg-success`,e.lqi>=100)(`bg-warning`,e.lqi>=40&&e.lqi<100)(`bg-danger`,e.lqi<40),MC(4),Fv(e.device.LQI===``||e.device.LQI===null||e.device.LQI===void 0?`—`:e.lqi),MC(3),ID(n.showRSSI&&e.device.RSSI?66:-1),MC(4),ID(e.greenPower?70:71),MC(2),ID(e.statusWarning?72:-1),MC(4),ID(e.greenPower?76:77)}}function Si(i,c){i&1&&(XD(0,`
          `),Pu(1,`tr`),XD(2,`
            `),Pu(3,`td`,72),XD(4),rL(5,`translate`),Pv(),XD(6,`
          `),Pv(),XD(7,`
        `)),i&2&&(MC(4),jv(`
              `,aL(5,1,`device.byname.filter.empty`),`
            `))}function Ei(i,c){if(i&1){let e=iz();XD(0,`
  `),Pu(1,`div`,73),XD(2,`
    `),Qu(3,`h4`,74),XD(4,`
    `),Pu(5,`button`,75),tp(`click`,function(){let a=$k(e).$implicit;return Zk(a.dismiss(`Cross click`))}),Pv(),XD(6,`
  `),Pv(),XD(7,`
  `),Qu(8,`div`,76),XD(9,`
  `),Pu(10,`div`,77),XD(11,`
    `),Pu(12,`button`,78),tp(`click`,function(){let a=$k(e).$implicit;return Zk(a.close(`erase`))}),Pv(),XD(13,`
    `),Pu(14,`button`,79),tp(`click`,function(){let a=$k(e).$implicit;return Zk(a.dismiss(`cancel`))}),Pv(),XD(15,`
  `),Pv(),XD(16,`
`)}}var ki=new Wi(`DeviceByNameComponent`);var fe={"Not Reachable":0,TimedOut:1,"Not seen last 24hours":1,unknown:2,"":2,Disabled:3,Live:4};var gt=40;var Di=1e3;var Pi=[`lowbattery`,`weaklink`,`greenpower`];var yt=(()=>{class i extends p{apiService;translate;modalService;offcanvas;toastr;cdr;devices;greenPower=[];rows=[];visibleRows=[];figures=[];filters=[];filter=`all`;editingNwkId=null;nameDraft=``;saving=!1;rowToDelete=null;showRSSI=!1;filterTests={all:()=>!0,attention:e=>e.attention,lowbattery:e=>!e.disabled&&e.lowBattery,weaklink:e=>e.weakLink,notoptimized:e=>!e.greenPower&&!e.disabled&&!e.device.CertifiedDevice,disabled:e=>e.disabled,routers:e=>!e.disabled&&e.router,enddevices:e=>!e.disabled&&!e.router&&!e.greenPower,greenpower:e=>e.greenPower};removeConfirm;set nameInput(e){e?.nativeElement.focus(),setTimeout(()=>e?.nativeElement.select())}constructor(e,n,a,s,f,B){super(),this.apiService=e,this.translate=n,this.modalService=a,this.offcanvas=s,this.toastr=f,this.cdr=B}ngOnInit(){this.subs.sink=this.translate.onLangChange.subscribe(()=>{this.figures=this.buildFigures(),this.cdr.markForCheck()})}ngOnChanges(e){if(e.devices||e.greenPower){let n=Array.isArray(this.devices)?this.devices:[],a=Array.isArray(this.greenPower)?this.greenPower:[];this.showRSSI=n.filter(s=>s.RSSI).length>0,this.rows=[...n,...a].map(s=>this.toRow(s)),this.applyFilter()}}setFilter(e){this.filter=e,this.applyFilter()}toggleFilter(e){this.setFilter(this.filter===e?`all`:e)}open(e){this.modalService.open(e,{ariaLabelledBy:`modal-basic-title`}).result.then(()=>this.delete(),()=>{})}openDetails(e,n){let a=e.target;if(e.type===`keydown`?a!==e.currentTarget:a.closest(`button, a, input, .input-group`))return;if(n.greenPower){this.openGreenPowerDetails(n);return}let s=this.modalService.open(Hi,{size:`lg`,scrollable:!0,ariaLabelledBy:`device-details-title`});s.componentInstance.device=n.device,s.componentInstance.canRemove=n.removable,s.componentInstance.healthTone=n.healthTone,Promise.all([s.result,Bm(s.hidden)]).then(([f])=>{f===`parameters`?this.editParameters(n):f===`remove`&&(this.rowToDelete=n.device,this.open(this.removeConfirm))},()=>{})}openGreenPowerDetails(e){let n=this.modalService.open(nn,{size:`lg`,scrollable:!0,ariaLabelledBy:`device-details-title`});n.componentInstance.device=e.device,n.result.then(a=>{a===`remove`&&(this.rowToDelete=e.device,this.open(this.removeConfirm))},()=>{})}editParameters(e){if(e.greenPower)return;let n=e.device,a=this.offcanvas.open(ft,{position:`end`,panelClass:`device-param-panel`,ariaLabelledBy:`device-param-editor-title`});a.componentInstance.device=n,a.componentInstance.save=s=>{let B=!!J(s).values?.Disabled?`Disabled`:n.Health===`Disabled`?`unknown`:n.Health;return this.saveDevice(n,{Param:s,CheckParam:!0,Health:B}).pipe(nn$1(()=>this.toastr.success(this.translate.instant(`device.param.saved`,{name:e.name}))))},a.result.then(()=>{},()=>{})}delete(){let e=this.rowToDelete;if(!e)return;(e.GreenPower?this.apiService.deleteZgpDevice(e.IEEE):this.apiService.deleteZDeviceName(e._NwkId)).subscribe(()=>{this.rows=this.rows.filter(a=>a.device!==e),this.toastr.success(this.translate.instant(`device.details.removed`)),this.rowToDelete=null,this.applyFilter(),this.cdr.markForCheck()})}startEdit(e){e.greenPower||(this.editingNwkId=e.device._NwkId,this.nameDraft=e.device.ZDeviceName??``)}cancelEdit(){this.saving||(this.editingNwkId=null)}saveName(e){let n=this.nameDraft.trim();if(!this.saving){if(n===(e.device.ZDeviceName??``)){this.editingNwkId=null;return}this.saving=!0,this.saveDevice(e.device,{ZDeviceName:n}).subscribe({next:()=>{this.saving=!1,this.editingNwkId=null,this.toastr.success(this.translate.instant(`device.byname.name.saved`,{name:n||e.device._NwkId})),this.cdr.markForCheck()},error:()=>{this.saving=!1,this.cdr.markForCheck()}})}}saveDevice(e,n){return this.apiService.putZDeviceName([w(w({},e),n)]).pipe($(a=>{ki.debug(a),Object.assign(e,n),this.refreshRow(e)}))}refreshRow(e){let n=this.rows.findIndex(a=>a.device===e);n>-1&&(this.rows[n]=this.toRow(e),this.applyFilter(),this.cdr.markForCheck())}applyFilter(){this.filters=Object.keys(this.filterTests).map(e=>({id:e,count:this.rows.filter(this.filterTests[e]).length})).filter(e=>e.count>0||e.id===this.filter||!Pi.includes(e.id)),this.visibleRows=this.rows.filter(this.filterTests[this.filter]),this.figures=this.buildFigures()}get loaded(){return Array.isArray(this.devices)}buildFigures(){let e=(h,le)=>this.translate.instant(h,le),n=h=>this.rows.filter(this.filterTests[h]).length,a=this.rows.filter(h=>!h.greenPower),s=a.filter(h=>!h.disabled),f=l(a.map(h=>h.device)),B=f.enabled-f.live,T=this.rows.length-a.length,F=h=>s.filter(le=>r(le.device)===h).length,G=F(`notreachable`),re=[{label:`device.health.notreachable`,count:G},{label:`device.health.notseen`,count:F(`notseen`)},{label:`device.health.timedout`,count:F(`timedout`)},{label:`device.byname.filter.lowbattery`,count:n(`lowbattery`)},{label:`dashboard.attention.pairing`,count:s.filter(h=>h.statusWarning).length}].filter(h=>h.count>0),be=n(`attention`),ge=n(`lowbattery`),he=n(`weaklink`),oe=n(`notoptimized`),ye=[{filter:`all`,label:e(`dashboard.kpi.devices`),value:f.live+T+` / `+(f.enabled+T),detail:(B===0?e(`dashboard.kpi.devices.all`):e(`dashboard.kpi.devices.notlive`,{count:B}))+(f.disabled?` · `+e(`dashboard.kpi.devices.disabled`,{count:f.disabled}):``)+(T?` · `+e(`dashboard.kpi.devices.greenpower`,{count:T}):``),tone:c(f)},{filter:`attention`,label:e(`device.byname.filter.attention`),value:String(be),detail:re.map(h=>e(h.label)+`: `+h.count).join(` · `),tone:G?`danger`:be?`warning`:`success`},{filter:`lowbattery`,label:e(`device.byname.filter.lowbattery`),value:String(ge),detail:e(`device.byname.fig.lowbattery`,{count:s.filter(h=>h.battery!==null).length,limit:15}),tone:ge?`warning`:`success`},{filter:`weaklink`,label:e(`device.byname.filter.weaklink`),value:String(he),detail:e(`device.byname.fig.weaklink`,{limit:gt}),tone:he?`warning`:`success`},{filter:`notoptimized`,label:e(`dashboard.optimized.title`),value:s.length-oe+` / `+s.length,detail:e(`device.byname.fig.optimized`,{count:oe}),tone:oe?`warning`:`success`}];return this.loaded?ye:ye.map(h=>x(w({},h),{value:`—`,detail:``,tone:`secondary`}))}toRow(e){if(e.GreenPower)return this.toGreenPowerRow(e);let n=Array.isArray(e.MacCapa)?e.MacCapa:[],a=n.includes(`MainPower`),s=e.Battery===``||e.Battery===null||typeof e.Battery==`object`?NaN:Number(e.Battery),f=a||isNaN(s)?null:s,B=f!==null&&f<=15,T=u(e),F=i$1(e),G=fe[e.Health??``]??fe.unknown;return{greenPower:!1,device:e,name:e.ZDeviceName||e.Model||e._NwkId,widgetCount:(e.WidgetList??[]).length,router:n.includes(`FFD`),mains:a,battery:f,lowBattery:B,powerSort:a?Di:f??-1,lqi:Number(e.LQI)||0,healthRank:G,healthTone:bD(e.Health),statusWarning:T,paramCount:this.paramKeys(e.Param).filter(re=>re!==`Disabled`).length,disabled:F,weakLink:r(e)===`live`&&Number(e.LQI)>0&&Number(e.LQI)<gt,attention:!F&&(o(r(e))||B||T!==``),removable:xe(e)}}toGreenPowerRow(e){return{device:e,name:e.Model||e._NwkId,widgetCount:(e.WidgetList??[]).length,router:!1,mains:!1,battery:null,lowBattery:!1,powerSort:-1,lqi:Number(e.LQI)||0,healthRank:fe.unknown,healthTone:bD(``),statusWarning:``,paramCount:0,disabled:!1,weakLink:!1,attention:!1,removable:xe(e),greenPower:!0}}paramKeys(e){let n=J(e);return n.values?Object.keys(n.values):[...String(e??``).matchAll(/['"]([^'"]+)['"]\s*:/g)].map(a=>a[1])}static ɵfac=function(n){return new(n||i)(He(ete),He(eo),He(K0),He(X2),He(sx),He(vr))};static ɵcmp=$u({type:i,selectors:[[`app-device-by-name`]],viewQuery:function(n,a){if(n&1&&OD(Rt,5)(At,5),n&2){let s;_v(s=zv())&&(a.removeConfirm=s.first),_v(s=zv())&&(a.nameInput=s.first)}},inputs:{devices:`devices`,greenPower:`greenPower`},standalone:!1,features:[wD,Kr],ngContentSelectors:Wt,decls:35,vars:21,consts:[[`dt1`,``],[`content`,``],[`nameInput`,``],[1,`card`],[1,`card-header`,`fw-bold`],[1,`card-body`],[1,`card-text`,3,`innerHTML`],[1,`card-text`],[`styleClass`,`p-datatable-sm`,`dataKey`,`device._NwkId`,`responsiveLayout`,`scroll`,`stateStorage`,`local`,`stateKey`,`device-table`,3,`globalFilterFields`,`rowHover`,`showCurrentPageReport`,`currentPageReportTemplate`,`rowsPerPageOptions`,`value`,`rows`,`paginator`,`scrollable`],[`pTemplate`,`caption`],[`pTemplate`,`header`],[`pTemplate`,`body`],[`pTemplate`,`emptymessage`],[`role`,`group`,1,`figures`],[`type`,`button`,1,`figure`,3,`click`,`disabled`],[1,`figure-label`],[1,`figure-value`],[1,`figure-detail`],[1,`d-flex`,`flex-wrap`,`align-items-center`,`gap-2`],[`role`,`group`,1,`d-flex`,`flex-wrap`,`gap-2`],[1,`input-group`,`input-group-sm`,`ms-auto`,`search`],[1,`input-group-text`],[`aria-hidden`,`true`,1,`fas`,`fa-magnifying-glass`],[`type`,`search`,1,`form-control`,3,`input`,`value`,`placeholder`],[`type`,`button`,1,`btn`,`btn-sm`,`rounded-pill`,3,`click`],[1,`ms-1`,`opacity-75`],[`pSortableColumn`,`name`,2,`min-width`,`15rem`],[`field`,`name`],[`pSortableColumn`,`device.Model`,2,`min-width`,`11rem`],[`field`,`device.Model`],[`pSortableColumn`,`device._NwkId`,2,`min-width`,`9rem`],[`field`,`device._NwkId`],[`pSortableColumn`,`powerSort`,2,`min-width`,`7rem`],[`field`,`powerSort`],[`pSortableColumn`,`lqi`,2,`min-width`,`8rem`],[`field`,`lqi`],[`pSortableColumn`,`healthRank`,2,`min-width`,`8rem`],[`field`,`healthRank`],[`pSortableColumn`,`paramCount`,2,`min-width`,`7rem`],[`field`,`paramCount`],[`tabindex`,`0`,1,`device-row`,3,`click`,`keydown.enter`],[1,`small`,`text-body-secondary`,`text-truncate`,`mt-1`],[1,`text-truncate`],[1,`small`],[1,`font-monospace`,`fw-semibold`],[1,`font-monospace`,`small`,`text-body-secondary`],[1,`small`,`text-body-secondary`],[1,`d-flex`,`align-items-center`,`gap-2`],[`aria-hidden`,`true`,1,`lqi-bar`],[1,`tabular`],[1,`fw-semibold`],[`translate`,`device.byname.greenpower`,1,`badge`,`rounded-pill`,`text-bg-info`,`ms-2`],[1,`input-group`,`input-group-sm`],[`type`,`text`,1,`form-control`,3,`ngModelChange`,`keydown.enter`,`keydown.escape`,`blur`,`ngModel`,`disabled`,`placeholder`],[`type`,`button`,1,`btn`,`btn-primary`,3,`mousedown`,`click`,`disabled`,`title`],[`aria-hidden`,`true`,1,`fas`,`fa-check`],[`type`,`button`,1,`btn`,`btn-outline-secondary`,3,`mousedown`,`click`,`disabled`,`title`],[`aria-hidden`,`true`,1,`fas`,`fa-xmark`],[`type`,`button`,1,`btn`,`btn-link`,`p-0`,`name-button`,3,`click`,`title`],[`aria-hidden`,`true`,1,`fas`,`fa-pen`,`ms-2`,`name-pen`],[1,`text-body-secondary`,`fst-italic`],[`aria-hidden`,`true`,1,`fas`,`fa-triangle-exclamation`,`me-1`],[`aria-hidden`,`true`,1,`fas`,`fa-check`,`me-1`],[`aria-hidden`,`true`,1,`fas`,`fa-plug`,`me-1`],[`aria-hidden`,`true`,1,`fas`,`fa-battery-half`,`me-1`],[`translate`,`device.byname.greenpower.notpolled`],[1,`small`,`text-body-secondary`,`mt-1`],[1,`small`,`text-warning-emphasis`,`mt-1`],[1,`text-body-secondary`],[`type`,`button`,`triggers`,`mouseenter:mouseleave`,1,`btn`,`btn-sm`,`btn-outline-secondary`,`text-nowrap`,3,`click`,`ngbPopover`,`popoverTitle`],[`aria-hidden`,`true`,1,`fas`,`fa-sliders`,`me-1`],[1,`pending-dot`,`ms-1`,3,`title`],[`colspan`,`7`,1,`text-center`,`text-body-secondary`,`py-4`],[1,`modal-header`],[`id`,`modal-basic-title`,`translate`,`device.byname.alert.title`,1,`modal-title`],[`type`,`button`,`aria-label`,`Close`,1,`btn-close`,3,`click`],[`translate`,`device.byname.alert.subject`,1,`modal-body`],[1,`modal-footer`],[`type`,`button`,`translate`,`device.byname.alert.delete`,1,`btn`,`btn-primary`,3,`click`],[`type`,`button`,`translate`,`device.byname.alert.cancel`,1,`btn`,`btn-outline-dark`,3,`click`]],template:function(n,a){n&1&&(oz(),DD(0,Zt,7,3),az(1),XD(2,`

`),Pu(3,`div`,3),XD(4,`
  `),Pu(5,`div`,4),XD(6),rL(7,`translate`),Pv(),XD(8,`
  `),Pu(9,`div`,5),XD(10,`
    `),Qu(11,`p`,6),rL(12,`translate`),XD(13,`
    `),Pu(14,`div`,7),XD(15,`
      `),Pu(16,`p-table`,8,0),rL(18,`translate`),XD(19,`
        `),SD(20,Ut,20,11,`ng-template`,9),XD(21,`
        `),SD(22,Xt,46,21,`ng-template`,10),XD(23,`
        `),SD(24,wi,80,37,`ng-template`,11),XD(25,`
        `),SD(26,Si,8,3,`ng-template`,12),XD(27,`
      `),Pv(),XD(28,`
    `),Pv(),XD(29,`
  `),Pv(),XD(30,`
`),Pv(),XD(31,`

`),SD(32,Ei,17,0,`ng-template`,null,1,lL),XD(34,`
`)),n&2&&(ID(!a.loaded||a.rows.length>0?0:-1),MC(6),jv(`
    `,aL(7,13,`device.byname.header`),`
  `),MC(5),Mv(`innerHTML`,aL(12,15,`device.byname.subtitle`),HR),MC(5),Mv(`currentPageReportTemplate`,Uz(aL(18,17,`TOTAL`)))(`globalFilterFields`,Zz(19,$t))(`rowHover`,!0)(`showCurrentPageReport`,!0)(`rowsPerPageOptions`,Zz(20,zt))(`value`,a.visibleRows)(`rows`,25)(`paginator`,!0)(`scrollable`,!0))},dependencies:[yp,qo,yo,m2,qJ,Nc,Yt$1,W8,K8,T1,WJ,yD],styles:[`.figures[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.75rem;margin:1rem 0}.figure[_ngcontent-%COMP%]{flex:1 1 9.5rem;min-width:0;padding:.75rem 1rem;color:var(--%NS%bs-body-color);text-decoration:none;background-color:var(--%NS%bs-body-bg);border:1px solid var(--%NS%bs-border-color);border-radius:var(--%NS%bs-border-radius-lg)}button.figure[_ngcontent-%COMP%]{display:flex;flex-direction:column;text-align:start}a.figure[_ngcontent-%COMP%]:hover, button.figure[_ngcontent-%COMP%]:hover, .figure-active[_ngcontent-%COMP%]{border-color:var(--%NS%bs-primary)}.figure-active[_ngcontent-%COMP%]{box-shadow:inset 0 0 0 1px var(--%NS%bs-primary)}.figure-warning[_ngcontent-%COMP%]{background-color:var(--%NS%bs-warning-bg-subtle);border-color:var(--%NS%bs-warning-border-subtle)}.figure-label[_ngcontent-%COMP%]{display:flex;gap:.5rem;align-items:center;font-size:.75rem;font-weight:600;color:var(--%NS%bs-secondary-color);text-transform:uppercase;letter-spacing:.04em}.figure-value[_ngcontent-%COMP%]{margin-top:.25rem;font-size:1.375rem;font-weight:600;line-height:1.2;font-variant-numeric:tabular-nums}.figure-detail[_ngcontent-%COMP%]{min-height:1.2rem;font-size:.8125rem;color:var(--%NS%bs-secondary-color)}.page-tabs[_ngcontent-%COMP%]{display:flex;gap:.25rem;overflow-x:auto;margin-bottom:1.25rem;border-bottom:1px solid var(--%NS%bs-border-color)}.page-tab[_ngcontent-%COMP%]{margin-bottom:-1px;padding:.625rem .875rem;color:var(--%NS%bs-secondary-color);white-space:nowrap;border-bottom:2px solid transparent}.page-tab[_ngcontent-%COMP%]:hover{color:var(--%NS%bs-body-color)}.page-tab.active[_ngcontent-%COMP%]{font-weight:600;color:var(--%NS%bs-body-color);border-bottom-color:var(--%NS%bs-primary)}button.page-tab[_ngcontent-%COMP%]{background:none;border-width:0 0 2px}`,`.search[_ngcontent-%COMP%]{width:20rem;max-width:100%}.tabular[_ngcontent-%COMP%]{font-variant-numeric:tabular-nums}.lqi-bar[_ngcontent-%COMP%]{display:inline-block;width:3.5rem;height:.375rem;overflow:hidden;border-radius:.1875rem;background:var(--%NS%bs-secondary-bg)}.lqi-bar[_ngcontent-%COMP%] > span[_ngcontent-%COMP%]{display:block;height:100%}.pending-dot[_ngcontent-%COMP%]{display:inline-block;width:.5rem;height:.5rem;border-radius:50%;background:var(--%NS%bs-orange);vertical-align:middle}.name-button[_ngcontent-%COMP%]{max-width:100%;overflow:hidden;color:var(--%NS%bs-body-color);text-align:left;text-decoration:none;text-overflow:ellipsis;white-space:nowrap}.name-button[_ngcontent-%COMP%]   .name-pen[_ngcontent-%COMP%]{font-size:.75rem;color:var(--%NS%bs-secondary-color);opacity:0}.name-button[_ngcontent-%COMP%]:hover   .name-pen[_ngcontent-%COMP%], .name-button[_ngcontent-%COMP%]:focus-visible   .name-pen[_ngcontent-%COMP%]{opacity:1}.device-row[_ngcontent-%COMP%]{cursor:pointer}.device-row[_ngcontent-%COMP%]:focus-visible{outline:2px solid var(--%NS%bs-primary);outline-offset:-2px}`]})}return i})();var Bi=[{path:``,component:(()=>{class i$2{apiService;formBuilder;translate;form;devices;greenPower=[];constructor(e,n,a){this.apiService=e,this.formBuilder=n,this.translate=a}ngOnInit(){this.form=this.formBuilder.group({devices:this.formBuilder.group({}),permit:this.formBuilder.group({})}),this.apiService.getZDeviceName().subscribe(e=>{this.devices=e}),this.apiService.getRawZgpDevices().pipe(Y(()=>ge([]))).subscribe(e=>this.greenPower=(Array.isArray(e)?e:[]).map(i))}static ɵfac=function(n){return new(n||i$2)(He(ete),He(sy),He(eo))};static ɵcmp=$u({type:i$2,selectors:[[`app-device`]],standalone:!1,decls:9,vars:3,consts:[[3,`formGroup`],[3,`devices`,`greenPower`],[`active`,`device`]],template:function(n,a){n&1&&(Pu(0,`form`,0),XD(1,`
  `),XD(2,`
  `),Pu(3,`app-device-by-name`,1),XD(4,`
    `),Qu(5,`app-management-tabs`,2),XD(6,`
  `),Pv(),XD(7,`
`),Pv(),XD(8,`
`)),n&2&&(Mv(`formGroup`,a.form),MC(3),Mv(`devices`,a.devices)(`greenPower`,a.greenPower))},dependencies:[ry,oy,wf,pD,yt],encapsulation:2,changeDetection:1})}return i$2})(),data:{title:`device`}}];var wt=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵmod=hi$1({type:i});static ɵinj=Gn({imports:[vy.forChild(Bi),vy]})}return i})();var On=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵmod=hi$1({type:i});static ɵinj=Gn({imports:[wt,wR,Nn,sn]})}return i})();export{On as DeviceModule};
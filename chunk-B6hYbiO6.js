import{t as i}from"./chunk-DQbvI_vU.js";import{$ as wR,$r as tp,Ar as kD,C as K8,Cr as hi$1,D as Nc,Dn as Pu,En as PC,Et as $J,Ft as Bv,Gr as rI,Hr as oz,I as bD,In as TD,J as qo,K as oy,Kt as GD,Lr as nn$1,Mr as lL,N as X2,Nn as RO,Nr as lz,On as Pv,Ot as $u,P as Yt$1,Pn as Rv,Qn as YD,Qt as Hm,S as K0,Sn as OO,Sr as ge,U as is,Ut as Dz,Vr as oI,W as m2,Wn as Vz,Wr as qz,Wt as ED,X as ry,Xn as Xz,Yn as Xr,Yt as Gn,Z as sy,Zn as Y,Zr as sz,Zt as He,ar as Zk,br as eo,c as i$1,ci as zv,d as r,en as Hz,et as wf,fi as w,g as sn,gr as dL,h as nn,hr as cx,ii as xD,ir as ZJ,j as W8,jn as Qu,k as Nn$1,kr as jv,kt as AD,l,ln as Kk,lr as aL,m as Hi,mn as Lv,mr as cL,nn as ID,nr as Yu,nt as yo,or as _D,p as u,pi as x,pr as by,q as pD,qn as Wi,qt as GR,r as c,ri as x1,rn as JD,rr as Yz,rt as yp,t as p,tt as yD,u as o,vr as dz,w as Lg,wt as $,xn as OD,zn as UD,zr as nte}from"./main-74FBOS6Q.js";var wt={True:`true`,False:`false`,None:`null`};var St={n:`
`,t:`	`,r:`\r`};function Et(i){let c=``,e=0;for(;e<i.length;){let n=i[e];if(n===`'`||n===`"`){let a=``,s=e+1;for(;s<i.length&&i[s]!==n;)i[s]===`\\`&&s+1<i.length?(a+=St[i[s+1]]??i[s+1],s+=2):a+=i[s++];c+=JSON.stringify(a),e=s+1}else if(/[A-Za-z_]/.test(n)){let a=e;for(;a<i.length&&/\w/.test(i[a]);)a++;let s=i.slice(e,a);c+=wt[s]??s,e=a}else n===`,`&&/^\s*[}\]]/.test(i.slice(e+1))||(c+=n),e++}return c}function J(i){let c=String(i??``).trim();if(c===``)return{values:{}};for(let e of[c,Et(c)])try{let n=JSON.parse(e);if(n&&typeof n==`object`&&!Array.isArray(n))return{values:n}}catch(n){}return{error:c}}function ve(i){let c=i.trim();return c!==``&&!isNaN(Number(c))?Number(c):c===`true`||c===`false`?c===`true`:c.startsWith(`{`)||c.startsWith(`[`)?JSON.parse(c):i}function ut(i){return i!==null&&typeof i==`object`?JSON.stringify(i):String(i??``)}var _t=i=>({key:i});var Dt=i=>({count:i});var Pt=(i,c)=>c.key;function Nt(i,c){i&1&&(YD(0,`
    `),Pu(1,`div`,22),YD(2,`
      `),Qu(3,`span`,23),YD(4),aL(5,`translate`),Rv(),YD(6,`
  `)),i&2&&(PC(4),Bv(`
      `,lL(5,1,`device.param.pending`),`
    `))}function Bt(i,c){i&1&&(YD(0,`
            `),Pu(1,`div`,34),YD(2),aL(3,`translate`),Rv(),YD(4,`
          `)),i&2&&(PC(2),jv(lL(3,1,`device.param.field.invalid`)))}function Tt(i,c){if(i&1){let e=oz();YD(0,`
        `),Pu(1,`div`),YD(2,`
          `),Pu(3,`div`,29),YD(4,`
            `),Pu(5,`label`,30),YD(6),Rv(),YD(7,`
            `),Pu(8,`button`,31),aL(9,`translate`),aL(10,`translate`),tp(`click`,function(){let a=Zk(e).$implicit,s=OD(2);return Kk(s.remove(a))}),YD(11,`
              `),Qu(12,`i`,32),YD(13,`
            `),Rv(),YD(14,`
          `),Rv(),YD(15,`
          `),Pu(16,`input`,33),RO(),oI(`ngModelChange`,function(a){let s=Zk(e).$implicit;return Hz(s.text,a)||(s.text=a),Kk(a)}),tp(`ngModelChange`,function(){let a=Zk(e).$implicit,s=OD(2);return Kk(s.checkField(a))}),Rv(),YD(17,`
          `),ID(18,Bt,5,3),Rv(),YD(19,`
      `)}if(i&2){let e=c.$implicit;PC(5),Pv(`for`,`device-param-`+e.key),PC(),jv(e.key),PC(2),Pv(`title`,cL(9,9,`device.param.remove`,Yz(15,_t,e.key))),Yu(`aria-label`,cL(10,12,`device.param.remove`,Yz(17,_t,e.key))),PC(8),GD(`is-invalid`,e.error),Pv(`id`,`device-param-`+e.key),rI(`ngModel`,e.text),OO(),PC(2),TD(e.error?18:-1)}}function It(i,c){i&1&&(YD(0,`
        `),Pu(1,`span`,35),YD(2),aL(3,`translate`),Rv(),YD(4,`
      `)),i&2&&(PC(2),jv(lL(3,1,`device.param.none`)))}function Mt(i,c){if(i&1&&(YD(0,`
          `),Pu(1,`div`,36),YD(2),Rv(),YD(3,`
        `)),i&2){let e=OD(2);PC(2),jv(e.addError)}}function jt(i,c){if(i&1){let e=oz();YD(0,`
    `),Pu(1,`div`,24),YD(2,`
      `),AD(3,Tt,20,19,null,null,Pt,!1,It,5,3),Pu(6,`div`),YD(7,`
        `),Pu(8,`label`,25),YD(9),aL(10,`translate`),Rv(),YD(11,`
        `),Pu(12,`div`,26),YD(13,`
          `),Pu(14,`input`,27),aL(15,`translate`),RO(),oI(`ngModelChange`,function(a){Zk(e);let s=OD();return Hz(s.newKey,a)||(s.newKey=a),Kk(a)}),tp(`ngModelChange`,function(){Zk(e);let a=OD();return Kk(a.addError=``)})(`keydown.enter`,function(){Zk(e);let a=OD();return Kk(a.add())}),Rv(),YD(16,`
          `),Pu(17,`button`,28),tp(`click`,function(){Zk(e);let a=OD();return Kk(a.add())}),YD(18),aL(19,`translate`),Rv(),YD(20,`
        `),Rv(),YD(21,`
        `),ID(22,Mt,4,1),Rv(),YD(23,`
    `),Rv(),YD(24,`
  `)}if(i&2){let e=OD();PC(3),xD(e.fields),PC(6),jv(lL(10,9,`device.param.add.label`)),PC(5),GD(`is-invalid`,e.addError),Pv(`placeholder`,lL(15,11,`device.param.add.placeholder`)),rI(`ngModel`,e.newKey),OO(),PC(3),Pv(`disabled`,!e.newKey.trim()),PC(),Bv(`
            `,lL(19,13,`device.param.add.button`),`
          `),PC(4),TD(e.addError?22:-1)}}function Ot(i,c){i&1&&(YD(0,`
        `),Pu(1,`div`,40),YD(2),aL(3,`translate`),Rv(),YD(4,`
      `)),i&2&&(PC(2),jv(lL(3,1,`device.param.json.unreadable`)))}function Vt(i,c){if(i&1){let e=oz();YD(0,`
    `),Pu(1,`div`,37),YD(2,`
      `),ID(3,Ot,5,3),Pu(4,`textarea`,38),aL(5,`translate`),RO(),oI(`ngModelChange`,function(a){Zk(e);let s=OD();return Hz(s.jsonText,a)||(s.jsonText=a),Kk(a)}),tp(`ngModelChange`,function(){Zk(e);let a=OD();return Kk(a.checkJson())}),Rv(),YD(6,`
      `),Pu(7,`span`,39),YD(8),aL(9,`translate`),Rv(),YD(10,`
    `),Rv(),YD(11,`
  `)}if(i&2){let e=OD();PC(3),TD(e.unreadable?3:-1),PC(),GD(`is-invalid`,e.jsonError),rI(`ngModel`,e.jsonText),Yu(`aria-label`,lL(5,10,`device.param.json.label`)),OO(),PC(3),GD(`text-danger`,e.jsonError)(`text-success`,!e.jsonError),PC(),Bv(`
        `,e.jsonError||cL(9,12,`device.param.json.valid`,Yz(15,Dt,e.jsonCount)),`
      `)}}function Ft(i,c){i&1&&(YD(0,`
        `),Qu(1,`span`,41),YD(2,`
      `))}var q=`Disabled`;var xt=(()=>{class i{offcanvas;translate;device;save;enabled=!0;fields=[];tab=`fields`;jsonText=``;jsonError=``;jsonCount=0;newKey=``;addError=``;saving=!1;unreadable=!1;constructor(e,n){this.offcanvas=e,this.translate=n}ngOnInit(){let e=J(this.device.Param);e.values?(this.enabled=!e.values[q],this.fields=this.toFields(e.values)):(this.unreadable=!0,this.tab=`json`,this.jsonText=e.error,this.checkJson())}get title(){return this.device.ZDeviceName||this.device.Model||this.device._NwkId}get canSave(){return!this.saving&&(this.tab===`json`?!this.jsonError:!this.fields.some(e=>e.error))}showFields(){if(this.tab===`fields`)return;let e=this.readJson();e&&(this.fields=this.toFields(e),this.tab=`fields`)}showJson(){if(this.tab===`json`)return;let e=this.readFields();e&&(this.jsonText=JSON.stringify(e,null,2),this.jsonError=``,this.jsonCount=Object.keys(e).length,this.tab=`json`)}checkField(e){try{ve(e.text),e.error=!1}catch(n){e.error=!0}}remove(e){this.fields=this.fields.filter(n=>n!==e)}add(){let e=this.newKey.trim();e&&(e===q?this.addError=this.translate.instant(`device.byname.error.notify`):this.fields.some(n=>n.key===e)?this.addError=this.translate.instant(`device.param.add.exists`,{key:e}):(this.fields=[...this.fields,{key:e,text:``,error:!1}],this.newKey=``,this.addError=``))}checkJson(){this.jsonCount=Object.keys(this.readJson()??{}).length}submit(){let e=this.tab===`json`?this.readJson():this.readFields();if(!e||!this.canSave)return;this.saving=!0;let n=JSON.stringify(w({[q]:this.enabled?0:1},e));this.save(n).subscribe({next:()=>this.offcanvas.close(n),error:()=>this.saving=!1})}toFields(e){return Object.keys(e).filter(n=>n!==q).map(n=>({key:n,text:ut(e[n]),error:!1}))}readFields(){if(this.fields.forEach(n=>this.checkField(n)),this.fields.some(n=>n.error))return null;let e={};return this.fields.forEach(n=>e[n.key]=ve(n.text)),e}readJson(){let e;try{e=JSON.parse(this.jsonText)}catch(n){return this.jsonError=this.translate.instant(`device.param.json.invalid`,{error:n.message}),null}return!e||typeof e!=`object`||Array.isArray(e)?(this.jsonError=this.translate.instant(`device.param.json.object`),null):q in e?(this.jsonError=this.translate.instant(`device.byname.error.notify`),null):(this.jsonError=``,e)}static ɵfac=function(n){return new(n||i)(He(is),He(eo))};static ɵcmp=$u({type:i,selectors:[[`app-device-param-editor`]],inputs:{device:`device`,save:`save`},standalone:!1,decls:92,vars:47,consts:[[1,`offcanvas-header`,`border-bottom`,`align-items-start`],[1,`title`],[`id`,`device-param-editor-title`,1,`offcanvas-title`,`h5`,`mb-1`],[1,`text-body-secondary`,`small`,`text-truncate`],[1,`font-monospace`],[`type`,`button`,1,`btn-close`,3,`click`],[1,`offcanvas-body`,`d-flex`,`flex-column`,`gap-3`],[1,`d-flex`,`align-items-center`,`justify-content-between`,`gap-3`,`border`,`rounded`,`p-3`],[`for`,`device-param-enabled`,1,`fw-semibold`,`d-block`],[1,`small`,`text-body-secondary`],[1,`form-check`,`form-switch`,`m-0`],[`type`,`checkbox`,`role`,`switch`,`id`,`device-param-enabled`,1,`form-check-input`,`enabled-switch`,3,`ngModelChange`,`ngModel`],[1,`d-flex`,`align-items-center`,`justify-content-between`,`gap-2`],[1,`fw-semibold`],[`href`,`https://zigbeefordomoticz.github.io/wiki/en-eng/HowTo_Device-parameters`,`target`,`_blank`,1,`small`],[`role`,`tablist`,1,`nav`,`nav-pills`,`nav-fill`,`bg-body-tertiary`,`rounded`,`p-1`,`gap-1`],[`role`,`presentation`,1,`nav-item`],[`type`,`button`,`role`,`tab`,1,`nav-link`,`py-1`,3,`click`],[1,`d-flex`,`flex-wrap`,`align-items-center`,`justify-content-between`,`gap-2`,`border-top`,`bg-body-tertiary`,`px-3`,`py-2`],[1,`d-flex`,`gap-2`],[`type`,`button`,1,`btn`,`btn-outline-secondary`,3,`click`],[`type`,`button`,1,`btn`,`btn-primary`,3,`click`,`disabled`],[`role`,`status`,1,`alert`,`alert-warning`,`d-flex`,`gap-2`,`align-items-start`,`py-2`,`mb-0`,`small`],[`aria-hidden`,`true`,1,`pending-dot`,`mt-1`],[1,`d-flex`,`flex-column`,`gap-3`],[`for`,`device-param-new`,1,`small`,`text-body-secondary`,`mb-1`],[1,`input-group`,`input-group-sm`],[`type`,`text`,`id`,`device-param-new`,1,`form-control`,`font-monospace`,3,`ngModelChange`,`keydown.enter`,`placeholder`,`ngModel`],[`type`,`button`,1,`btn`,`btn-outline-primary`,3,`click`,`disabled`],[1,`d-flex`,`align-items-center`,`gap-2`,`mb-1`],[1,`font-monospace`,`small`,`fw-semibold`,`flex-grow-1`,3,`for`],[`type`,`button`,1,`btn`,`btn-sm`,`btn-link`,`text-body-secondary`,`p-0`,3,`click`,`title`],[`aria-hidden`,`true`,1,`fas`,`fa-xmark`],[`type`,`text`,1,`form-control`,`form-control-sm`,`font-monospace`,3,`ngModelChange`,`id`,`ngModel`],[1,`invalid-feedback`],[1,`text-body-secondary`],[1,`small`,`text-danger`,`mt-1`],[1,`d-flex`,`flex-column`,`gap-2`],[`rows`,`10`,`spellcheck`,`false`,1,`form-control`,`font-monospace`,`json`,3,`ngModelChange`,`ngModel`],[`role`,`status`,1,`small`],[1,`small`,`text-warning-emphasis`],[`aria-hidden`,`true`,1,`spinner-border`,`spinner-border-sm`,`me-1`]],template:function(n,a){n&1&&(Pu(0,`div`,0),YD(1,`
  `),Pu(2,`div`,1),YD(3,`
    `),Pu(4,`h2`,2),YD(5),aL(6,`translate`),Rv(),YD(7,`
    `),Pu(8,`div`,3),YD(9),Pu(10,`span`,4),YD(11),Rv(),YD(12,`
    `),Rv(),YD(13,`
  `),Rv(),YD(14,`
  `),Pu(15,`button`,5),aL(16,`translate`),tp(`click`,function(){return a.offcanvas.dismiss(`cross`)}),Rv(),YD(17,`
`),Rv(),YD(18,`

`),Pu(19,`div`,6),YD(20,`
  `),ID(21,Nt,7,3),Pu(22,`div`,7),YD(23,`
    `),Pu(24,`div`),YD(25,`
      `),Pu(26,`label`,8),YD(27),aL(28,`translate`),Rv(),YD(29,`
      `),Pu(30,`span`,9),YD(31),aL(32,`translate`),Rv(),YD(33,`
    `),Rv(),YD(34,`
    `),Pu(35,`div`,10),YD(36,`
      `),Pu(37,`input`,11),RO(),oI(`ngModelChange`,function(f){return Hz(a.enabled,f)||(a.enabled=f),f}),Rv(),YD(38,`
    `),Rv(),YD(39,`
  `),Rv(),YD(40,`

  `),Pu(41,`div`,12),YD(42,`
    `),Pu(43,`span`,13),YD(44),aL(45,`translate`),Rv(),YD(46,`
    `),Pu(47,`a`,14),YD(48),aL(49,`translate`),Rv(),YD(50,`
  `),Rv(),YD(51,`

  `),Pu(52,`ul`,15),YD(53,`
    `),Pu(54,`li`,16),YD(55,`
      `),Pu(56,`button`,17),tp(`click`,function(){return a.showFields()}),YD(57),aL(58,`translate`),Rv(),YD(59,`
    `),Rv(),YD(60,`
    `),Pu(61,`li`,16),YD(62,`
      `),Pu(63,`button`,17),tp(`click`,function(){return a.showJson()}),YD(64),aL(65,`translate`),Rv(),YD(66,`
    `),Rv(),YD(67,`
  `),Rv(),YD(68,`

  `),ID(69,jt,25,15)(70,Vt,12,17),Rv(),YD(71,`

`),Pu(72,`div`,18),YD(73,`
  `),Pu(74,`span`,9),YD(75),aL(76,`translate`),Rv(),YD(77,`
  `),Pu(78,`div`,19),YD(79,`
    `),Pu(80,`button`,20),tp(`click`,function(){return a.offcanvas.dismiss(`cancel`)}),YD(81),aL(82,`translate`),Rv(),YD(83,`
    `),Pu(84,`button`,21),tp(`click`,function(){return a.submit()}),YD(85,`
      `),ID(86,Ft,3,0),YD(87),aL(88,`translate`),Rv(),YD(89,`
  `),Rv(),YD(90,`
`),Rv(),YD(91,`
`)),n&2&&(PC(5),Bv(`
      `,lL(6,25,`device.byname.parameter.alert.title`),`
    `),PC(4),JD(`
      `,a.title,` · `,a.device.Model||`—`,` · `),PC(2),jv(a.device._NwkId),PC(4),Yu(`aria-label`,lL(16,27,`device.param.close`)),PC(6),TD(a.device.CheckParam?21:-1),PC(6),jv(lL(28,29,`device.byname.devicename.enabled`)),PC(4),jv(lL(32,31,a.enabled?`device.param.enabled.on`:`device.param.enabled.off`)),PC(6),rI(`ngModel`,a.enabled),OO(),PC(7),jv(lL(45,33,`device.param.params`)),PC(4),jv(lL(49,35,`device.param.help`)),PC(8),GD(`active`,a.tab===`fields`),Yu(`aria-selected`,a.tab===`fields`),PC(),Bv(`
        `,lL(58,37,`device.param.tab.fields`),`
      `),PC(6),GD(`active`,a.tab===`json`),Yu(`aria-selected`,a.tab===`json`),PC(),Bv(`
        `,lL(65,39,`device.param.tab.json`),`
      `),PC(5),TD(a.tab===`fields`?69:70),PC(6),jv(lL(76,41,`device.param.footer`)),PC(6),Bv(`
      `,lL(82,43,`device.byname.parameter.alert.cancel`),`
    `),PC(3),Pv(`disabled`,!a.canSave),PC(2),TD(a.saving?86:-1),PC(),Bv(`
      `,lL(88,45,`device.param.save`),`
    `))},dependencies:[yp,Lg,qo,yo,ZJ],styles:[`[_nghost-%COMP%]{display:flex;flex-direction:column;height:100%}.offcanvas-body[_ngcontent-%COMP%]{flex:1}.title[_ngcontent-%COMP%]{min-width:0}.enabled-switch[_ngcontent-%COMP%]{width:2.75rem;height:1.5rem;cursor:pointer}.json[_ngcontent-%COMP%]{min-height:14rem;resize:vertical}.pending-dot[_ngcontent-%COMP%]{display:inline-block;flex:0 0 auto;width:.5rem;height:.5rem;border-radius:50%;background:var(--%NS%bs-orange)}`],changeDetection:1})}return i})();function xe(i){return(i.WidgetList??[]).length===0}var Lt=[`content`];var Rt=[`nameInput`];var At=[`*`];var Wt=()=>[`name`,`device._NwkId`,`device.IEEE`,`device.Model`,`device.WidgetList`];var $t=()=>[10,25,50];var zt=i=>({name:i});var gt=i=>({count:i});var Ht=i=>({time:i});var Jt=i=>({status:i});var qt=(i,c)=>c.filter;var Gt=(i,c)=>c.id;function Kt(i,c){if(i&1){let e=oz();YD(0,`
      `),Pu(1,`button`,14),tp(`click`,function(){let a=Zk(e).$implicit,s=OD(2);return Kk(s.toggleFilter(a.filter))}),YD(2,`
        `),Pu(3,`span`,15),Qu(4,`span`),YD(5),Rv(),YD(6,`
        `),Pu(7,`span`,16),YD(8),Rv(),YD(9,`
        `),Pu(10,`span`,17),YD(11),Rv(),YD(12,`
      `),Rv(),YD(13,`
    `)}if(i&2){let e=c.$implicit,n=OD(2);PC(),GD(`figure-active`,n.filter===e.filter&&e.filter!==`all`),Pv(`disabled`,!n.loaded),Yu(`aria-pressed`,n.filter===e.filter),PC(3),Dz(qz(`dot dot-`,e.tone)),PC(),jv(e.label),PC(3),jv(e.value),PC(3),jv(e.detail)}}function Qt(i,c){if(i&1&&(YD(0,`
  `),Pu(1,`div`,13),aL(2,`translate`),YD(3,`
    `),AD(4,Kt,14,10,null,null,qt),Rv(),YD(6,`
`)),i&2){let e=OD();PC(),Yu(`aria-label`,lL(2,1,`device.byname.filter.label`)),PC(3),xD(e.figures)}}function Zt(i,c){if(i&1){let e=oz();YD(0,`
                `),Pu(1,`button`,24),tp(`click`,function(){let a=Zk(e).$implicit,s=OD(2);return Kk(s.setFilter(a.id))}),YD(2),aL(3,`translate`),Pu(4,`span`,25),YD(5),Rv(),YD(6,`
                `),Rv(),YD(7,`
              `)}if(i&2){let e=c.$implicit,n=OD(2);PC(),GD(`btn-primary`,n.filter===e.id)(`btn-outline-secondary`,n.filter!==e.id),Yu(`aria-pressed`,n.filter===e.id),PC(),Bv(`
                  `,lL(3,7,`device.byname.filter.`+e.id),`
                  `),PC(3),jv(e.count)}}function Yt(i,c){if(i&1){let e=oz();YD(0,`
          `),Pu(1,`div`,18),YD(2,`
            `),Pu(3,`div`,19),aL(4,`translate`),YD(5,`
              `),AD(6,Zt,8,9,null,null,Gt),Rv(),YD(8,`
            `),Pu(9,`div`,20),YD(10,`
              `),Pu(11,`span`,21),Qu(12,`i`,22),Rv(),YD(13,`
              `),Pu(14,`input`,23),aL(15,`translate`),aL(16,`translate`),tp(`input`,function(a){Zk(e),OD();let s=dz(17);return Kk(s.filterGlobal(a.target.value,`contains`))}),Rv(),YD(17,`
            `),Rv(),YD(18,`
          `),Rv(),YD(19,`
        `)}if(i&2){let e=OD(),n=dz(17);PC(3),Yu(`aria-label`,lL(4,5,`device.byname.filter.label`)),PC(3),xD(e.filters),PC(8),Pv(`placeholder`,Vz(lL(15,7,`device.byname.search`)))(`value`,n.filters.global==null?null:n.filters.global.value),Yu(`aria-label`,lL(16,9,`device.byname.search`))}}function Ut(i,c){i&1&&(YD(0,`
          `),Pu(1,`tr`),YD(2,`
            `),Pu(3,`th`,26),YD(4),aL(5,`translate`),Qu(6,`p-sortIcon`,27),YD(7,`
            `),Rv(),YD(8,`
            `),Pu(9,`th`,28),YD(10),aL(11,`translate`),Qu(12,`p-sortIcon`,29),YD(13,`
            `),Rv(),YD(14,`
            `),Pu(15,`th`,30),YD(16),aL(17,`translate`),Qu(18,`p-sortIcon`,31),YD(19,`
            `),Rv(),YD(20,`
            `),Pu(21,`th`,32),YD(22),aL(23,`translate`),Qu(24,`p-sortIcon`,33),YD(25,`
            `),Rv(),YD(26,`
            `),Pu(27,`th`,34),YD(28),aL(29,`translate`),Qu(30,`p-sortIcon`,35),YD(31,`
            `),Rv(),YD(32,`
            `),Pu(33,`th`,36),YD(34),aL(35,`translate`),Qu(36,`p-sortIcon`,37),YD(37,`
            `),Rv(),YD(38,`
            `),Pu(39,`th`,38),YD(40),aL(41,`translate`),Qu(42,`p-sortIcon`,39),YD(43,`
            `),Rv(),YD(44,`
          `),Rv(),YD(45,`
        `)),i&2&&(PC(4),Bv(`
              `,lL(5,7,`device.byname.devicename.column`)),PC(6),Bv(`
              `,lL(11,9,`device.byname.model.column`)),PC(6),Bv(`
              `,lL(17,11,`device.byname.address.column`)),PC(6),Bv(`
              `,lL(23,13,`device.byname.power.column`)),PC(6),Bv(`
              `,lL(29,15,`device.byname.lqi.column`)),PC(6),Bv(`
              `,lL(35,17,`device.byname.health.column`)),PC(6),Bv(`
              `,lL(41,19,`device.byname.devicename.param`)))}function Xt(i,c){if(i&1&&(YD(0,`
                `),Pu(1,`span`,50),YD(2),Rv(),YD(3,`
                `),Qu(4,`span`,51),YD(5,`
              `)),i&2){let e=OD().$implicit;PC(2),jv(e.name)}}function ei(i,c){if(i&1){let e=oz();YD(0,`
                `),Pu(1,`div`,52),YD(2,`
                  `),Pu(3,`input`,53,2),aL(5,`translate`),RO(),oI(`ngModelChange`,function(a){Zk(e);let s=OD(2);return Hz(s.nameDraft,a)||(s.nameDraft=a),Kk(a)}),tp(`keydown.enter`,function(){Zk(e);let a=OD().$implicit,s=OD();return Kk(s.saveName(a))})(`keydown.escape`,function(){Zk(e);let a=OD(2);return Kk(a.cancelEdit())})(`blur`,function(){Zk(e);let a=OD(2);return Kk(a.cancelEdit())}),Rv(),YD(6,`
                  `),YD(7,`
                  `),Pu(8,`button`,54),aL(9,`translate`),aL(10,`translate`),tp(`mousedown`,function(a){return a.preventDefault()})(`click`,function(){Zk(e);let a=OD().$implicit,s=OD();return Kk(s.saveName(a))}),YD(11,`
                    `),Qu(12,`i`,55),YD(13,`
                  `),Rv(),YD(14,`
                  `),Pu(15,`button`,56),aL(16,`translate`),aL(17,`translate`),tp(`mousedown`,function(a){return a.preventDefault()})(`click`,function(){Zk(e);let a=OD(2);return Kk(a.cancelEdit())}),YD(18,`
                    `),Qu(19,`i`,57),YD(20,`
                  `),Rv(),YD(21,`
                `),Rv(),YD(22,`
              `)}if(i&2){let e=OD().$implicit,n=OD();PC(3),rI(`ngModel`,n.nameDraft),Pv(`disabled`,n.saving)(`placeholder`,e.device.Model||e.device._NwkId),Yu(`aria-label`,lL(5,10,`device.byname.devicename.column`)+` `+e.device._NwkId),OO(),PC(5),Pv(`disabled`,n.saving)(`title`,lL(9,12,`device.byname.name.save`)),Yu(`aria-label`,lL(10,14,`device.byname.name.save`)),PC(7),Pv(`disabled`,n.saving)(`title`,lL(16,16,`device.byname.name.cancel`)),Yu(`aria-label`,lL(17,18,`device.byname.name.cancel`))}}function ti(i,c){if(i&1&&(YD(0,`
                    `),Pu(1,`span`,50),YD(2),Rv(),YD(3,`
                  `)),i&2){let e=OD(2).$implicit;PC(2),jv(e.device.ZDeviceName)}}function ii(i,c){if(i&1&&(YD(0,`
                    `),Pu(1,`span`,60),YD(2),Rv(),YD(3,`
                  `)),i&2){let e=OD(2).$implicit;PC(2),jv(e.name)}}function ni(i,c){if(i&1){let e=oz();YD(0,`
                `),Pu(1,`button`,58),aL(2,`translate`),aL(3,`translate`),tp(`click`,function(){Zk(e);let a=OD().$implicit,s=OD();return Kk(s.startEdit(a))}),YD(4,`
                  `),ID(5,ti,4,1)(6,ii,4,1),Qu(7,`i`,59),YD(8,`
                `),Rv(),YD(9,`
              `)}if(i&2){let e=OD().$implicit;PC(),Pv(`title`,lL(2,3,`device.byname.name.edit`)),Yu(`aria-label`,lL(3,5,`device.byname.name.edit`)+` `+e.name),PC(4),TD(e.device.ZDeviceName?5:6)}}function ai(i,c){i&1&&(YD(0),aL(1,`translate`)),i&2&&Bv(`
                  `,lL(1,1,`device.byname.widgets.none`),`
                `)}function ri(i,c){if(i&1&&YD(0),i&2){let e=OD().$implicit;Bv(`
                  `,e.device.WidgetList[0],`
                `)}}function oi(i,c){if(i&1&&(YD(0),aL(1,`translate`)),i&2){let e=OD().$implicit;JD(`
                  `,cL(1,2,`device.byname.widgets.count`,Yz(5,gt,e.widgetCount)),` \xB7
                  `,e.device.WidgetList[0],`, \u2026
                `)}}function li(i,c){i&1&&(YD(0,`
                  `),Qu(1,`i`,61),YD(2),aL(3,`translate`)),i&2&&(PC(2),Bv(``,lL(3,1,`device.byname.greenpower.nowidget`),`
                `))}function si(i,c){i&1&&(YD(0),aL(1,`translate`)),i&2&&Bv(`
                  `,lL(1,1,`device.byname.greenpower.readonly`),`
                `)}function ci(i,c){i&1&&(YD(0,`
                  `),Qu(1,`i`,62),YD(2),aL(3,`translate`)),i&2&&(PC(2),Bv(``,lL(3,1,`device.byname.optimized`),`
                `))}function di(i,c){i&1&&(YD(0,`
                  `),Qu(1,`i`,61),YD(2),aL(3,`translate`)),i&2&&(PC(2),Bv(``,lL(3,1,`device.byname.notoptimized`),`
                `))}function mi(i,c){i&1&&YD(0,`
                  \u2014
                `)}function pi(i,c){i&1&&(YD(0,`
                  `),Qu(1,`i`,63),YD(2),aL(3,`translate`)),i&2&&(PC(2),Bv(``,lL(3,1,`device.byname.power.mains`),`
                `))}function ui(i,c){if(i&1&&(YD(0,`
                  `),Qu(1,`i`,64),YD(2)),i&2){let e=OD().$implicit;PC(2),Bv(``,e.battery===null?`—`:e.battery+` %`,`
                `)}}function _i(i,c){if(i&1&&(YD(0,`
                `),Pu(1,`div`,46),YD(2),aL(3,`translate`),Rv(),YD(4,`
              `)),i&2){let e=OD().$implicit;PC(2),JD(`
                  `,lL(3,2,`device.byname.rssi.column`),` `,e.device.RSSI,`
                `)}}function vi(i,c){if(i&1&&(YD(0,`
                  `),Pu(1,`div`,66),YD(2),aL(3,`date`),aL(4,`translate`),Rv(),YD(5,`
                `)),i&2){let e=OD(2).$implicit;PC(2),Bv(`
                    `,cL(4,4,`device.byname.greenpower.lastheard`,Yz(7,Ht,cL(3,1,e.device.LastSeen*1e3,`short`))),`
                  `)}}function xi(i,c){if(i&1&&(YD(0,`
                `),Qu(1,`span`,65),YD(2,`
                `),ID(3,vi,6,9)),i&2){let e=OD().$implicit;PC(),Dz(qz(`badge rounded-pill health-`,e.healthTone)),PC(2),TD(e.device.LastSeen?3:-1)}}function fi(i,c){if(i&1&&(YD(0,`
                `),Pu(1,`span`),YD(2),aL(3,`healthLabel`),aL(4,`translate`),Rv(),YD(5,`
              `)),i&2){let e=OD().$implicit;PC(),Dz(qz(`badge rounded-pill health-`,e.healthTone)),PC(),jv(lL(4,6,lL(3,4,e.device.Health)))}}function bi(i,c){if(i&1&&(YD(0,`
                `),Pu(1,`div`,67),YD(2),aL(3,`translate`),Rv(),YD(4,`
              `)),i&2){let e=OD().$implicit;PC(2),Bv(`
                  `,cL(3,1,e.statusWarning,Yz(4,Jt,e.device.Status)),`
                `)}}function gi(i,c){i&1&&(YD(0,`
                `),Pu(1,`span`,68),YD(2,`—`),Rv(),YD(3,`
              `))}function hi(i,c){i&1&&(YD(0,`
                    `),Qu(1,`span`,71),aL(2,`translate`),YD(3,`
                  `)),i&2&&(PC(),Pv(`title`,lL(2,1,`device.byname.param.pending`)))}function yi(i,c){if(i&1){let e=oz();YD(0,`
                `),Pu(1,`button`,69),aL(2,`translate`),aL(3,`translate`),tp(`click`,function(){Zk(e);let a=OD().$implicit,s=OD();return Kk(s.editParameters(a))}),YD(4,`
                  `),Qu(5,`i`,70),YD(6),aL(7,`translate`),aL(8,`translate`),ID(9,hi,4,3),Rv(),YD(10,`
              `)}if(i&2){let e=OD().$implicit;PC(),Pv(`ngbPopover`,lL(2,4,`device.byname.parameter.popover.text`))(`popoverTitle`,lL(3,6,`device.byname.parameter.popover.title`)),PC(5),Bv(`
                  `,e.paramCount===0?lL(7,8,`device.byname.param.none`):cL(8,10,`device.byname.param.count`,Yz(13,gt,e.paramCount)),`
                  `),PC(3),TD(e.device.CheckParam?9:-1)}}function Ci(i,c){if(i&1){let e=oz();YD(0,`
          `),YD(1,`
          `),YD(2,`
          `),Pu(3,`tr`,40),aL(4,`translate`),tp(`click`,function(a){let s=Zk(e).$implicit,f=OD();return Kk(f.openDetails(a,s))})(`keydown.enter`,function(a){let s=Zk(e).$implicit,f=OD();return Kk(f.openDetails(a,s))}),YD(5,`
            `),Pu(6,`td`),YD(7,`
              `),ID(8,Xt,6,1)(9,ei,23,20)(10,ni,10,7),Pu(11,`div`,41),YD(12,`
                `),ID(13,ai,2,3)(14,ri,1,1)(15,oi,2,7),Rv(),YD(16,`
            `),Rv(),YD(17,`
            `),Pu(18,`td`),YD(19,`
              `),Pu(20,`div`,42),YD(21),Rv(),YD(22,`
              `),Pu(23,`div`,43),YD(24,`
                `),ID(25,li,4,3)(26,si,2,3)(27,ci,4,3)(28,di,4,3),Rv(),YD(29,`
            `),Rv(),YD(30,`
            `),Pu(31,`td`),YD(32,`
              `),Pu(33,`div`,44),YD(34),Rv(),YD(35,`
              `),Pu(36,`div`,45),YD(37),Rv(),YD(38,`
            `),Rv(),YD(39,`
            `),Pu(40,`td`),YD(41,`
              `),Pu(42,`div`),YD(43,`
                `),ID(44,mi,1,0)(45,pi,4,3)(46,ui,3,1),Rv(),YD(47,`
              `),Pu(48,`div`,46),YD(49),aL(50,`translate`),Rv(),YD(51,`
            `),Rv(),YD(52,`
            `),Pu(53,`td`),YD(54,`
              `),Pu(55,`div`,47),YD(56,`
                `),Pu(57,`span`,48),YD(58,`
                  `),Qu(59,`span`),YD(60,`
                `),Rv(),YD(61,`
                `),Pu(62,`span`,49),YD(63),Rv(),YD(64,`
              `),Rv(),YD(65,`
              `),ID(66,_i,5,4),Rv(),YD(67,`
            `),Pu(68,`td`),YD(69,`
              `),ID(70,xi,4,4)(71,fi,6,8),ID(72,bi,5,6),Rv(),YD(73,`
            `),Pu(74,`td`),YD(75,`
              `),ID(76,gi,4,0)(77,yi,11,15),Rv(),YD(78,`
          `),Rv(),YD(79,`
        `)}if(i&2){let e=c.$implicit,n=OD();PC(3),Yu(`aria-label`,cL(4,30,`device.details.row.open`,Yz(35,zt,e.name))),PC(5),TD(e.greenPower?8:n.editingNwkId===e.device._NwkId?9:10),PC(5),TD(e.widgetCount===0?13:e.widgetCount===1?14:15),PC(8),jv(e.device.Model||`—`),PC(2),GD(`text-success`,e.device.CertifiedDevice&&!e.greenPower)(`text-body-secondary`,e.greenPower&&e.widgetCount>0)(`text-warning-emphasis`,!e.device.CertifiedDevice||e.greenPower&&e.widgetCount===0),PC(2),TD(e.greenPower&&e.widgetCount===0?25:e.greenPower?26:e.device.CertifiedDevice?27:28),PC(9),jv(e.device._NwkId),PC(3),jv(e.device.IEEE),PC(5),GD(`text-danger`,e.lowBattery),PC(2),TD(e.greenPower?44:e.mains?45:46),PC(5),Bv(`
                `,lL(50,33,e.greenPower?`device.byname.greenpower`:e.router?`device.byname.role.router`:`device.byname.role.enddevice`),`
              `),PC(10),UD(`width`,e.lqi*100/255,`%`),GD(`bg-success`,e.lqi>=100)(`bg-warning`,e.lqi>=40&&e.lqi<100)(`bg-danger`,e.lqi<40),PC(4),jv(e.device.LQI===``||e.device.LQI===null||e.device.LQI===void 0?`—`:e.lqi),PC(3),TD(n.showRSSI&&e.device.RSSI?66:-1),PC(4),TD(e.greenPower?70:71),PC(2),TD(e.statusWarning?72:-1),PC(4),TD(e.greenPower?76:77)}}function wi(i,c){i&1&&(YD(0,`
          `),Pu(1,`tr`),YD(2,`
            `),Pu(3,`td`,72),YD(4),aL(5,`translate`),Rv(),YD(6,`
          `),Rv(),YD(7,`
        `)),i&2&&(PC(4),Bv(`
              `,lL(5,1,`device.byname.filter.empty`),`
            `))}function Si(i,c){if(i&1){let e=oz();YD(0,`
  `),Pu(1,`div`,73),YD(2,`
    `),Qu(3,`h4`,74),YD(4,`
    `),Pu(5,`button`,75),tp(`click`,function(){let a=Zk(e).$implicit;return Kk(a.dismiss(`Cross click`))}),Rv(),YD(6,`
  `),Rv(),YD(7,`
  `),Qu(8,`div`,76),YD(9,`
  `),Pu(10,`div`,77),YD(11,`
    `),Pu(12,`button`,78),tp(`click`,function(){let a=Zk(e).$implicit;return Kk(a.close(`erase`))}),Rv(),YD(13,`
    `),Pu(14,`button`,79),tp(`click`,function(){let a=Zk(e).$implicit;return Kk(a.dismiss(`cancel`))}),Rv(),YD(15,`
  `),Rv(),YD(16,`
`)}}var Ei=new Wi(`DeviceByNameComponent`);var fe={"Not Reachable":0,TimedOut:1,"Not seen last 24hours":1,unknown:2,"":2,Disabled:3,Live:4};var bt=40;var ki=1e3;var Di=[`lowbattery`,`weaklink`,`greenpower`];var ht=(()=>{class i extends p{apiService;translate;modalService;offcanvas;toastr;devices;greenPower=[];rows=[];visibleRows=[];figures=[];filters=[];filter=`all`;editingNwkId=null;nameDraft=``;saving=!1;rowToDelete;showRSSI=!1;filterTests={all:()=>!0,attention:e=>e.attention,lowbattery:e=>!e.disabled&&e.lowBattery,weaklink:e=>e.weakLink,notoptimized:e=>!e.greenPower&&!e.disabled&&!e.device.CertifiedDevice,disabled:e=>e.disabled,routers:e=>!e.disabled&&e.router,enddevices:e=>!e.disabled&&!e.router&&!e.greenPower,greenpower:e=>e.greenPower};removeConfirm;set nameInput(e){e?.nativeElement.focus(),setTimeout(()=>e?.nativeElement.select())}constructor(e,n,a,s,f){super(),this.apiService=e,this.translate=n,this.modalService=a,this.offcanvas=s,this.toastr=f}ngOnInit(){this.subs.sink=this.translate.onLangChange.subscribe(()=>this.figures=this.buildFigures())}ngOnChanges(e){if(e.devices||e.greenPower){let n=Array.isArray(this.devices)?this.devices:[],a=Array.isArray(this.greenPower)?this.greenPower:[];this.showRSSI=n.filter(s=>s.RSSI).length>0,this.rows=[...n,...a].map(s=>this.toRow(s)),this.applyFilter()}}setFilter(e){this.filter=e,this.applyFilter()}toggleFilter(e){this.setFilter(this.filter===e?`all`:e)}open(e){this.modalService.open(e,{ariaLabelledBy:`modal-basic-title`}).result.then(()=>this.delete(),()=>{})}openDetails(e,n){let a=e.target;if(e.type===`keydown`?a!==e.currentTarget:a.closest(`button, a, input, .input-group`))return;if(n.greenPower){this.openGreenPowerDetails(n);return}let s=this.modalService.open(Hi,{size:`lg`,scrollable:!0,ariaLabelledBy:`device-details-title`});s.componentInstance.device=n.device,s.componentInstance.canRemove=n.removable,s.componentInstance.healthTone=n.healthTone,Promise.all([s.result,Hm(s.hidden)]).then(([f])=>{f===`parameters`?this.editParameters(n):f===`remove`&&(this.rowToDelete=n.device,this.open(this.removeConfirm))},()=>{})}openGreenPowerDetails(e){let n=this.modalService.open(nn,{size:`lg`,scrollable:!0,ariaLabelledBy:`device-details-title`});n.componentInstance.device=e.device,n.result.then(a=>{a===`remove`&&(this.rowToDelete=e.device,this.open(this.removeConfirm))},()=>{})}editParameters(e){if(e.greenPower)return;let n=e.device,a=this.offcanvas.open(xt,{position:`end`,panelClass:`device-param-panel`,ariaLabelledBy:`device-param-editor-title`});a.componentInstance.device=n,a.componentInstance.save=s=>{let B=!!J(s).values?.Disabled?`Disabled`:n.Health===`Disabled`?`unknown`:n.Health;return this.saveDevice(n,{Param:s,CheckParam:!0,Health:B}).pipe(nn$1(()=>this.toastr.success(this.translate.instant(`device.param.saved`,{name:e.name}))))},a.result.then(()=>{},()=>{})}delete(){(this.rowToDelete.GreenPower?this.apiService.deleteZgpDevice(this.rowToDelete.IEEE):this.apiService.deleteZDeviceName(this.rowToDelete._NwkId)).subscribe(()=>{this.rows=this.rows.filter(n=>n.device!==this.rowToDelete),this.toastr.success(this.translate.instant(`device.details.removed`)),this.rowToDelete=null,this.applyFilter()})}startEdit(e){e.greenPower||(this.editingNwkId=e.device._NwkId,this.nameDraft=e.device.ZDeviceName??``)}cancelEdit(){this.saving||(this.editingNwkId=null)}saveName(e){let n=this.nameDraft.trim();if(!this.saving){if(n===(e.device.ZDeviceName??``)){this.editingNwkId=null;return}this.saving=!0,this.saveDevice(e.device,{ZDeviceName:n}).subscribe({next:()=>{this.saving=!1,this.editingNwkId=null,this.toastr.success(this.translate.instant(`device.byname.name.saved`,{name:n||e.device._NwkId}))},error:()=>this.saving=!1})}}saveDevice(e,n){return this.apiService.putZDeviceName([w(w({},e),n)]).pipe($(a=>{Ei.debug(a),Object.assign(e,n),this.refreshRow(e)}))}refreshRow(e){let n=this.rows.findIndex(a=>a.device===e);n>-1&&(this.rows[n]=this.toRow(e),this.applyFilter())}applyFilter(){this.filters=Object.keys(this.filterTests).map(e=>({id:e,count:this.rows.filter(this.filterTests[e]).length})).filter(e=>e.count>0||e.id===this.filter||!Di.includes(e.id)),this.visibleRows=this.rows.filter(this.filterTests[this.filter]),this.figures=this.buildFigures()}get loaded(){return Array.isArray(this.devices)}buildFigures(){let e=(h,le)=>this.translate.instant(h,le),n=h=>this.rows.filter(this.filterTests[h]).length,a=this.rows.filter(h=>!h.greenPower),s=a.filter(h=>!h.disabled),f=l(a.map(h=>h.device)),B=f.enabled-f.live,T=this.rows.length-a.length,F=h=>s.filter(le=>r(le.device)===h).length,G=F(`notreachable`),re=[{label:`device.health.notreachable`,count:G},{label:`device.health.notseen`,count:F(`notseen`)},{label:`device.health.timedout`,count:F(`timedout`)},{label:`device.byname.filter.lowbattery`,count:n(`lowbattery`)},{label:`dashboard.attention.pairing`,count:s.filter(h=>h.statusWarning).length}].filter(h=>h.count>0),be=n(`attention`),ge=n(`lowbattery`),he=n(`weaklink`),oe=n(`notoptimized`),ye=[{filter:`all`,label:e(`dashboard.kpi.devices`),value:f.live+T+` / `+(f.enabled+T),detail:(B===0?e(`dashboard.kpi.devices.all`):e(`dashboard.kpi.devices.notlive`,{count:B}))+(f.disabled?` · `+e(`dashboard.kpi.devices.disabled`,{count:f.disabled}):``)+(T?` · `+e(`dashboard.kpi.devices.greenpower`,{count:T}):``),tone:c(f)},{filter:`attention`,label:e(`device.byname.filter.attention`),value:String(be),detail:re.map(h=>e(h.label)+`: `+h.count).join(` · `),tone:G?`danger`:be?`warning`:`success`},{filter:`lowbattery`,label:e(`device.byname.filter.lowbattery`),value:String(ge),detail:e(`device.byname.fig.lowbattery`,{count:s.filter(h=>h.battery!==null).length,limit:15}),tone:ge?`warning`:`success`},{filter:`weaklink`,label:e(`device.byname.filter.weaklink`),value:String(he),detail:e(`device.byname.fig.weaklink`,{limit:bt}),tone:he?`warning`:`success`},{filter:`notoptimized`,label:e(`dashboard.optimized.title`),value:s.length-oe+` / `+s.length,detail:e(`device.byname.fig.optimized`,{count:oe}),tone:oe?`warning`:`success`}];return this.loaded?ye:ye.map(h=>x(w({},h),{value:`—`,detail:``,tone:`secondary`}))}toRow(e){if(e.GreenPower)return this.toGreenPowerRow(e);let n=Array.isArray(e.MacCapa)?e.MacCapa:[],a=n.includes(`MainPower`),s=e.Battery===``||e.Battery===null||typeof e.Battery==`object`?NaN:Number(e.Battery),f=a||isNaN(s)?null:s,B=f!==null&&f<=15,T=u(e),F=i$1(e),G=fe[e.Health??``]??fe.unknown;return{greenPower:!1,device:e,name:e.ZDeviceName||e.Model||e._NwkId,widgetCount:(e.WidgetList??[]).length,router:n.includes(`FFD`),mains:a,battery:f,lowBattery:B,powerSort:a?ki:f??-1,lqi:Number(e.LQI)||0,healthRank:G,healthTone:bD(e.Health),statusWarning:T,paramCount:this.paramKeys(e.Param).filter(re=>re!==`Disabled`).length,disabled:F,weakLink:r(e)===`live`&&Number(e.LQI)>0&&Number(e.LQI)<bt,attention:!F&&(o(r(e))||B||T!==``),removable:xe(e)}}toGreenPowerRow(e){return{device:e,name:e.Model||e._NwkId,widgetCount:(e.WidgetList??[]).length,router:!1,mains:!1,battery:null,lowBattery:!1,powerSort:-1,lqi:Number(e.LQI)||0,healthRank:fe.unknown,healthTone:bD(``),statusWarning:``,paramCount:0,disabled:!1,weakLink:!1,attention:!1,removable:xe(e),greenPower:!0}}paramKeys(e){let n=J(e);return n.values?Object.keys(n.values):[...String(e??``).matchAll(/['"]([^'"]+)['"]\s*:/g)].map(a=>a[1])}static ɵfac=function(n){return new(n||i)(He(nte),He(eo),He(K0),He(X2),He(cx))};static ɵcmp=$u({type:i,selectors:[[`app-device-by-name`]],viewQuery:function(n,a){if(n&1&&_D(Lt,5)(Rt,5),n&2){let s;zv(s=Lv())&&(a.removeConfirm=s.first),zv(s=Lv())&&(a.nameInput=s.first)}},inputs:{devices:`devices`,greenPower:`greenPower`},standalone:!1,features:[kD,Xr],ngContentSelectors:At,decls:35,vars:21,consts:[[`dt1`,``],[`content`,``],[`nameInput`,``],[1,`card`],[1,`card-header`,`fw-bold`],[1,`card-body`],[1,`card-text`,3,`innerHTML`],[1,`card-text`],[`styleClass`,`p-datatable-sm`,`dataKey`,`device._NwkId`,`responsiveLayout`,`scroll`,`stateStorage`,`local`,`stateKey`,`device-table`,3,`globalFilterFields`,`rowHover`,`showCurrentPageReport`,`currentPageReportTemplate`,`rowsPerPageOptions`,`value`,`rows`,`paginator`,`scrollable`],[`pTemplate`,`caption`],[`pTemplate`,`header`],[`pTemplate`,`body`],[`pTemplate`,`emptymessage`],[`role`,`group`,1,`figures`],[`type`,`button`,1,`figure`,3,`click`,`disabled`],[1,`figure-label`],[1,`figure-value`],[1,`figure-detail`],[1,`d-flex`,`flex-wrap`,`align-items-center`,`gap-2`],[`role`,`group`,1,`d-flex`,`flex-wrap`,`gap-2`],[1,`input-group`,`input-group-sm`,`ms-auto`,`search`],[1,`input-group-text`],[`aria-hidden`,`true`,1,`fas`,`fa-magnifying-glass`],[`type`,`search`,1,`form-control`,3,`input`,`value`,`placeholder`],[`type`,`button`,1,`btn`,`btn-sm`,`rounded-pill`,3,`click`],[1,`ms-1`,`opacity-75`],[`pSortableColumn`,`name`,2,`min-width`,`15rem`],[`field`,`name`],[`pSortableColumn`,`device.Model`,2,`min-width`,`11rem`],[`field`,`device.Model`],[`pSortableColumn`,`device._NwkId`,2,`min-width`,`9rem`],[`field`,`device._NwkId`],[`pSortableColumn`,`powerSort`,2,`min-width`,`7rem`],[`field`,`powerSort`],[`pSortableColumn`,`lqi`,2,`min-width`,`8rem`],[`field`,`lqi`],[`pSortableColumn`,`healthRank`,2,`min-width`,`8rem`],[`field`,`healthRank`],[`pSortableColumn`,`paramCount`,2,`min-width`,`7rem`],[`field`,`paramCount`],[`tabindex`,`0`,1,`device-row`,3,`click`,`keydown.enter`],[1,`small`,`text-body-secondary`,`text-truncate`,`mt-1`],[1,`text-truncate`],[1,`small`],[1,`font-monospace`,`fw-semibold`],[1,`font-monospace`,`small`,`text-body-secondary`],[1,`small`,`text-body-secondary`],[1,`d-flex`,`align-items-center`,`gap-2`],[`aria-hidden`,`true`,1,`lqi-bar`],[1,`tabular`],[1,`fw-semibold`],[`translate`,`device.byname.greenpower`,1,`badge`,`rounded-pill`,`text-bg-info`,`ms-2`],[1,`input-group`,`input-group-sm`],[`type`,`text`,1,`form-control`,3,`ngModelChange`,`keydown.enter`,`keydown.escape`,`blur`,`ngModel`,`disabled`,`placeholder`],[`type`,`button`,1,`btn`,`btn-primary`,3,`mousedown`,`click`,`disabled`,`title`],[`aria-hidden`,`true`,1,`fas`,`fa-check`],[`type`,`button`,1,`btn`,`btn-outline-secondary`,3,`mousedown`,`click`,`disabled`,`title`],[`aria-hidden`,`true`,1,`fas`,`fa-xmark`],[`type`,`button`,1,`btn`,`btn-link`,`p-0`,`name-button`,3,`click`,`title`],[`aria-hidden`,`true`,1,`fas`,`fa-pen`,`ms-2`,`name-pen`],[1,`text-body-secondary`,`fst-italic`],[`aria-hidden`,`true`,1,`fas`,`fa-triangle-exclamation`,`me-1`],[`aria-hidden`,`true`,1,`fas`,`fa-check`,`me-1`],[`aria-hidden`,`true`,1,`fas`,`fa-plug`,`me-1`],[`aria-hidden`,`true`,1,`fas`,`fa-battery-half`,`me-1`],[`translate`,`device.byname.greenpower.notpolled`],[1,`small`,`text-body-secondary`,`mt-1`],[1,`small`,`text-warning-emphasis`,`mt-1`],[1,`text-body-secondary`],[`type`,`button`,`triggers`,`mouseenter:mouseleave`,1,`btn`,`btn-sm`,`btn-outline-secondary`,`text-nowrap`,3,`click`,`ngbPopover`,`popoverTitle`],[`aria-hidden`,`true`,1,`fas`,`fa-sliders`,`me-1`],[1,`pending-dot`,`ms-1`,3,`title`],[`colspan`,`7`,1,`text-center`,`text-body-secondary`,`py-4`],[1,`modal-header`],[`id`,`modal-basic-title`,`translate`,`device.byname.alert.title`,1,`modal-title`],[`type`,`button`,`aria-label`,`Close`,1,`btn-close`,3,`click`],[`translate`,`device.byname.alert.subject`,1,`modal-body`],[1,`modal-footer`],[`type`,`button`,`translate`,`device.byname.alert.delete`,1,`btn`,`btn-primary`,3,`click`],[`type`,`button`,`translate`,`device.byname.alert.cancel`,1,`btn`,`btn-outline-dark`,3,`click`]],template:function(n,a){n&1&&(sz(),ID(0,Qt,7,3),lz(1),YD(2,`

`),Pu(3,`div`,3),YD(4,`
  `),Pu(5,`div`,4),YD(6),aL(7,`translate`),Rv(),YD(8,`
  `),Pu(9,`div`,5),YD(10,`
    `),Qu(11,`p`,6),aL(12,`translate`),YD(13,`
    `),Pu(14,`div`,7),YD(15,`
      `),Pu(16,`p-table`,8,0),aL(18,`translate`),YD(19,`
        `),ED(20,Yt,20,11,`ng-template`,9),YD(21,`
        `),ED(22,Ut,46,21,`ng-template`,10),YD(23,`
        `),ED(24,Ci,80,37,`ng-template`,11),YD(25,`
        `),ED(26,wi,8,3,`ng-template`,12),YD(27,`
      `),Rv(),YD(28,`
    `),Rv(),YD(29,`
  `),Rv(),YD(30,`
`),Rv(),YD(31,`

`),ED(32,Si,17,0,`ng-template`,null,1,dL),YD(34,`
`)),n&2&&(TD(!a.loaded||a.rows.length>0?0:-1),PC(6),Bv(`
    `,lL(7,13,`device.byname.header`),`
  `),PC(5),Pv(`innerHTML`,lL(12,15,`device.byname.subtitle`),GR),PC(5),Pv(`currentPageReportTemplate`,Vz(lL(18,17,`TOTAL`)))(`globalFilterFields`,Xz(19,Wt))(`rowHover`,!0)(`showCurrentPageReport`,!0)(`rowsPerPageOptions`,Xz(20,$t))(`value`,a.visibleRows)(`rows`,25)(`paginator`,!0)(`scrollable`,!0))},dependencies:[yp,qo,yo,m2,$J,Nc,Yt$1,W8,K8,x1,ZJ,yD],styles:[`.figures[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.75rem;margin:1rem 0}.figure[_ngcontent-%COMP%]{flex:1 1 9.5rem;min-width:0;padding:.75rem 1rem;color:var(--%NS%bs-body-color);text-decoration:none;background-color:var(--%NS%bs-body-bg);border:1px solid var(--%NS%bs-border-color);border-radius:var(--%NS%bs-border-radius-lg)}button.figure[_ngcontent-%COMP%]{display:flex;flex-direction:column;text-align:start}a.figure[_ngcontent-%COMP%]:hover, button.figure[_ngcontent-%COMP%]:hover, .figure-active[_ngcontent-%COMP%]{border-color:var(--%NS%bs-primary)}.figure-active[_ngcontent-%COMP%]{box-shadow:inset 0 0 0 1px var(--%NS%bs-primary)}.figure-warning[_ngcontent-%COMP%]{background-color:var(--%NS%bs-warning-bg-subtle);border-color:var(--%NS%bs-warning-border-subtle)}.figure-label[_ngcontent-%COMP%]{display:flex;gap:.5rem;align-items:center;font-size:.75rem;font-weight:600;color:var(--%NS%bs-secondary-color);text-transform:uppercase;letter-spacing:.04em}.figure-value[_ngcontent-%COMP%]{margin-top:.25rem;font-size:1.375rem;font-weight:600;line-height:1.2;font-variant-numeric:tabular-nums}.figure-detail[_ngcontent-%COMP%]{min-height:1.2rem;font-size:.8125rem;color:var(--%NS%bs-secondary-color)}.page-tabs[_ngcontent-%COMP%]{display:flex;gap:.25rem;overflow-x:auto;margin-bottom:1.25rem;border-bottom:1px solid var(--%NS%bs-border-color)}.page-tab[_ngcontent-%COMP%]{margin-bottom:-1px;padding:.625rem .875rem;color:var(--%NS%bs-secondary-color);white-space:nowrap;border-bottom:2px solid transparent}.page-tab[_ngcontent-%COMP%]:hover{color:var(--%NS%bs-body-color)}.page-tab.active[_ngcontent-%COMP%]{font-weight:600;color:var(--%NS%bs-body-color);border-bottom-color:var(--%NS%bs-primary)}button.page-tab[_ngcontent-%COMP%]{background:none;border-width:0 0 2px}`,`.search[_ngcontent-%COMP%]{width:20rem;max-width:100%}.tabular[_ngcontent-%COMP%]{font-variant-numeric:tabular-nums}.lqi-bar[_ngcontent-%COMP%]{display:inline-block;width:3.5rem;height:.375rem;overflow:hidden;border-radius:.1875rem;background:var(--%NS%bs-secondary-bg)}.lqi-bar[_ngcontent-%COMP%] > span[_ngcontent-%COMP%]{display:block;height:100%}.pending-dot[_ngcontent-%COMP%]{display:inline-block;width:.5rem;height:.5rem;border-radius:50%;background:var(--%NS%bs-orange);vertical-align:middle}.name-button[_ngcontent-%COMP%]{max-width:100%;overflow:hidden;color:var(--%NS%bs-body-color);text-align:left;text-decoration:none;text-overflow:ellipsis;white-space:nowrap}.name-button[_ngcontent-%COMP%]   .name-pen[_ngcontent-%COMP%]{font-size:.75rem;color:var(--%NS%bs-secondary-color);opacity:0}.name-button[_ngcontent-%COMP%]:hover   .name-pen[_ngcontent-%COMP%], .name-button[_ngcontent-%COMP%]:focus-visible   .name-pen[_ngcontent-%COMP%]{opacity:1}.device-row[_ngcontent-%COMP%]{cursor:pointer}.device-row[_ngcontent-%COMP%]:focus-visible{outline:2px solid var(--%NS%bs-primary);outline-offset:-2px}`],changeDetection:1})}return i})();var Ni=[{path:``,component:(()=>{class i$2{apiService;formBuilder;translate;form;devices;greenPower=[];constructor(e,n,a){this.apiService=e,this.formBuilder=n,this.translate=a}ngOnInit(){this.form=this.formBuilder.group({devices:this.formBuilder.group({}),permit:this.formBuilder.group({})}),this.apiService.getZDeviceName().subscribe(e=>{this.devices=e}),this.apiService.getRawZgpDevices().pipe(Y(()=>ge([]))).subscribe(e=>this.greenPower=(Array.isArray(e)?e:[]).map(i))}static ɵfac=function(n){return new(n||i$2)(He(nte),He(sy),He(eo))};static ɵcmp=$u({type:i$2,selectors:[[`app-device`]],standalone:!1,decls:9,vars:3,consts:[[3,`formGroup`],[3,`devices`,`greenPower`],[`active`,`device`]],template:function(n,a){n&1&&(Pu(0,`form`,0),YD(1,`
  `),YD(2,`
  `),Pu(3,`app-device-by-name`,1),YD(4,`
    `),Qu(5,`app-management-tabs`,2),YD(6,`
  `),Rv(),YD(7,`
`),Rv(),YD(8,`
`)),n&2&&(Pv(`formGroup`,a.form),PC(3),Pv(`devices`,a.devices)(`greenPower`,a.greenPower))},dependencies:[ry,oy,wf,pD,ht],encapsulation:2,changeDetection:1})}return i$2})(),data:{title:`device`}}];var Ct=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵmod=hi$1({type:i});static ɵinj=Gn({imports:[by.forChild(Ni),by]})}return i})();var Nn=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵmod=hi$1({type:i});static ɵinj=Gn({imports:[Ct,wR,Nn$1,sn]})}return i})();export{Nn as DeviceModule};
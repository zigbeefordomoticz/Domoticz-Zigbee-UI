import{t as i}from"./chunk-DQbvI_vU.js";import{$ as mD,$r as uL,$t as ID,A as Pc,An as Ru,B as bR,Bn as X,Br as qD,Bt as CD,Cn as PD,Cr as jv,Dn as Qu,Dr as mi$1,E as G8,Er as lz,Et as $,F as Y0,Fn as Vz,G as cy,Gn as Zi,J as hD,Jn as Zz,Jr as sI,Kn as Zk,L as Zo,Ln as WD,Lt as Bm,M as Qt$1,Mr as np,Mt as Az,O as If,Ot as $k,Q as ly,Rr as oo,Rt as Bv,Tr as lI,U as bo,Vr as qR,Wt as FD,Xn as _O,Y as ix,Yt as He,Z as kn,_ as bn,ai as xD,at as wp,b as $8,cr as e9,d as i$1,dn as MD,dr as eo,ei as ux,er as ate,f as l,fr as ge,g as u,gn as NC,gr as hL,hn as N1,in as Jz,it as rs,jn as Rv,jr as nn,kn as RD,kr as nI,kt as $z,li as zv,ln as Lv,lr as eI,m as r,mi as x,nn as JJ,nr as cL,nt as py,on as LD,or as dz,ot as zg,p as o,pi as w,qn as Zu,qt as Gn,r as c,ri as wr,rn as Ju,rt as rD,sn as LO,t as p,ti as uz,tr as by,ur as eL,v as en,wn as Pv,y as vn,yr as hz,z as b2,zr as pL}from"./main-UFTAEA3H.js";var St={True:`true`,False:`false`,None:`null`};var Et={n:`
`,t:`	`,r:`\r`};function kt(i){let c=``,e=0;for(;e<i.length;){let n=i[e];if(n===`'`||n===`"`){let a=``,s=e+1;for(;s<i.length&&i[s]!==n;)i[s]===`\\`&&s+1<i.length?(a+=Et[i[s+1]]??i[s+1],s+=2):a+=i[s++];c+=JSON.stringify(a),e=s+1}else if(/[A-Za-z_]/.test(n)){let a=e;for(;a<i.length&&/\w/.test(i[a]);)a++;let s=i.slice(e,a);c+=St[s]??s,e=a}else n===`,`&&/^\s*[}\]]/.test(i.slice(e+1))||(c+=n),e++}return c}function J(i){let c=String(i??``).trim();if(c===``)return{values:{}};for(let e of[c,kt(c)])try{let n=JSON.parse(e);if(n&&typeof n==`object`&&!Array.isArray(n))return{values:n}}catch(n){}return{error:c}}function ve(i){let c=i.trim();return c!==``&&!isNaN(Number(c))?Number(c):c===`true`||c===`false`?c===`true`:c.startsWith(`{`)||c.startsWith(`[`)?JSON.parse(c):i}function _t(i){return i!==null&&typeof i==`object`?JSON.stringify(i):String(i??``)}var vt=i=>({key:i});var Pt=i=>({count:i});var Nt=(i,c)=>c.key;function Bt(i,c){i&1&&(eI(0,`
    `),Ru(1,`div`,22),eI(2,`
      `),Ju(3,`span`,23),eI(4),cL(5,`translate`),Rv(),eI(6,`
  `)),i&2&&(NC(4),Bv(`
      `,uL(5,1,`device.param.pending`),`
    `))}function Tt(i,c){i&1&&(eI(0,`
            `),Ru(1,`div`,34),eI(2),cL(3,`translate`),Rv(),eI(4,`
          `)),i&2&&(NC(2),jv(uL(3,1,`device.param.field.invalid`)))}function It(i,c){if(i&1){let e=lz();eI(0,`
        `),Ru(1,`div`),eI(2,`
          `),Ru(3,`div`,29),eI(4,`
            `),Ru(5,`label`,30),eI(6),Rv(),eI(7,`
            `),Ru(8,`button`,31),cL(9,`translate`),cL(10,`translate`),np(`click`,function(){let a=$k(e).$implicit,s=LD(2);return Zk(s.remove(a))}),eI(11,`
              `),Ju(12,`i`,32),eI(13,`
            `),Rv(),eI(14,`
          `),Rv(),eI(15,`
          `),Ru(16,`input`,33),_O(),lI(`ngModelChange`,function(a){let s=$k(e).$implicit;return Vz(s.text,a)||(s.text=a),Zk(a)}),np(`ngModelChange`,function(){let a=$k(e).$implicit,s=LD(2);return Zk(s.checkField(a))}),Rv(),eI(17,`
          `),xD(18,Tt,5,3),Rv(),eI(19,`
      `)}if(i&2){let e=c.$implicit;NC(5),Pv(`for`,`device-param-`+e.key),NC(),jv(e.key),NC(2),Pv(`title`,pL(9,9,`device.param.remove`,eL(15,vt,e.key))),Qu(`aria-label`,pL(10,12,`device.param.remove`,eL(17,vt,e.key))),NC(8),WD(`is-invalid`,e.error),Pv(`id`,`device-param-`+e.key),sI(`ngModel`,e.text),LO(),NC(2),MD(e.error?18:-1)}}function Mt(i,c){i&1&&(eI(0,`
        `),Ru(1,`span`,35),eI(2),cL(3,`translate`),Rv(),eI(4,`
      `)),i&2&&(NC(2),jv(uL(3,1,`device.param.none`)))}function jt(i,c){if(i&1&&(eI(0,`
          `),Ru(1,`div`,36),eI(2),Rv(),eI(3,`
        `)),i&2){let e=LD(2);NC(2),jv(e.addError)}}function Ot(i,c){if(i&1){let e=lz();eI(0,`
    `),Ru(1,`div`,24),eI(2,`
      `),PD(3,It,20,19,null,null,Nt,!1,Mt,5,3),Ru(6,`div`),eI(7,`
        `),Ru(8,`label`,25),eI(9),cL(10,`translate`),Rv(),eI(11,`
        `),Ru(12,`div`,26),eI(13,`
          `),Ru(14,`input`,27),cL(15,`translate`),_O(),lI(`ngModelChange`,function(a){$k(e);let s=LD();return Vz(s.newKey,a)||(s.newKey=a),Zk(a)}),np(`ngModelChange`,function(){$k(e);let a=LD();return Zk(a.addError=``)})(`keydown.enter`,function(){$k(e);let a=LD();return Zk(a.add())}),Rv(),eI(16,`
          `),Ru(17,`button`,28),np(`click`,function(){$k(e);let a=LD();return Zk(a.add())}),eI(18),cL(19,`translate`),Rv(),eI(20,`
        `),Rv(),eI(21,`
        `),xD(22,jt,4,1),Rv(),eI(23,`
    `),Rv(),eI(24,`
  `)}if(i&2){let e=LD();NC(3),RD(e.fields),NC(6),jv(uL(10,9,`device.param.add.label`)),NC(5),WD(`is-invalid`,e.addError),Pv(`placeholder`,uL(15,11,`device.param.add.placeholder`)),sI(`ngModel`,e.newKey),LO(),NC(3),Pv(`disabled`,!e.newKey.trim()),NC(),Bv(`
            `,uL(19,13,`device.param.add.button`),`
          `),NC(4),MD(e.addError?22:-1)}}function Vt(i,c){i&1&&(eI(0,`
        `),Ru(1,`div`,40),eI(2),cL(3,`translate`),Rv(),eI(4,`
      `)),i&2&&(NC(2),jv(uL(3,1,`device.param.json.unreadable`)))}function Ft(i,c){if(i&1){let e=lz();eI(0,`
    `),Ru(1,`div`,37),eI(2,`
      `),xD(3,Vt,5,3),Ru(4,`textarea`,38),cL(5,`translate`),_O(),lI(`ngModelChange`,function(a){$k(e);let s=LD();return Vz(s.jsonText,a)||(s.jsonText=a),Zk(a)}),np(`ngModelChange`,function(){$k(e);let a=LD();return Zk(a.checkJson())}),Rv(),eI(6,`
      `),Ru(7,`span`,39),eI(8),cL(9,`translate`),Rv(),eI(10,`
    `),Rv(),eI(11,`
  `)}if(i&2){let e=LD();NC(3),MD(e.unreadable?3:-1),NC(),WD(`is-invalid`,e.jsonError),sI(`ngModel`,e.jsonText),Qu(`aria-label`,uL(5,10,`device.param.json.label`)),LO(),NC(3),WD(`text-danger`,e.jsonError)(`text-success`,!e.jsonError),NC(),Bv(`
        `,e.jsonError||pL(9,12,`device.param.json.valid`,eL(15,Pt,e.jsonCount)),`
      `)}}function Lt(i,c){i&1&&(eI(0,`
        `),Ju(1,`span`,41),eI(2,`
      `))}var q=`Disabled`;var ft=(()=>{class i{offcanvas;translate;device;save;enabled=!0;fields=[];tab=`fields`;jsonText=``;jsonError=``;jsonCount=0;newKey=``;addError=``;saving=!1;unreadable=!1;constructor(e,n){this.offcanvas=e,this.translate=n}ngOnInit(){let e=J(this.device.Param);e.values?(this.enabled=!e.values[q],this.fields=this.toFields(e.values)):(this.unreadable=!0,this.tab=`json`,this.jsonText=e.error??``,this.checkJson())}get title(){return this.device.ZDeviceName||this.device.Model||this.device._NwkId}get canSave(){return!this.saving&&(this.tab===`json`?!this.jsonError:!this.fields.some(e=>e.error))}showFields(){if(this.tab===`fields`)return;let e=this.readJson();e&&(this.fields=this.toFields(e),this.tab=`fields`)}showJson(){if(this.tab===`json`)return;let e=this.readFields();e&&(this.jsonText=JSON.stringify(e,null,2),this.jsonError=``,this.jsonCount=Object.keys(e).length,this.tab=`json`)}checkField(e){try{ve(e.text),e.error=!1}catch(n){e.error=!0}}remove(e){this.fields=this.fields.filter(n=>n!==e)}add(){let e=this.newKey.trim();e&&(e===q?this.addError=this.translate.instant(`device.byname.error.notify`):this.fields.some(n=>n.key===e)?this.addError=this.translate.instant(`device.param.add.exists`,{key:e}):(this.fields=[...this.fields,{key:e,text:``,error:!1}],this.newKey=``,this.addError=``))}checkJson(){this.jsonCount=Object.keys(this.readJson()??{}).length}submit(){let e=this.tab===`json`?this.readJson():this.readFields();if(!e||!this.canSave)return;this.saving=!0;let n=JSON.stringify(w({[q]:this.enabled?0:1},e));this.save(n).subscribe({next:()=>this.offcanvas.close(n),error:()=>this.saving=!1})}toFields(e){return Object.keys(e).filter(n=>n!==q).map(n=>({key:n,text:_t(e[n]),error:!1}))}readFields(){if(this.fields.forEach(n=>this.checkField(n)),this.fields.some(n=>n.error))return null;let e={};return this.fields.forEach(n=>e[n.key]=ve(n.text)),e}readJson(){let e;try{e=JSON.parse(this.jsonText)}catch(n){return this.jsonError=this.translate.instant(`device.param.json.invalid`,{error:n.message}),null}return!e||typeof e!=`object`||Array.isArray(e)?(this.jsonError=this.translate.instant(`device.param.json.object`),null):q in e?(this.jsonError=this.translate.instant(`device.byname.error.notify`),null):(this.jsonError=``,e)}static ɵfac=function(n){return new(n||i)(He(rs),He(oo))};static ɵcmp=Zu({type:i,selectors:[[`app-device-param-editor`]],inputs:{device:`device`,save:`save`},standalone:!1,decls:92,vars:47,consts:[[1,`offcanvas-header`,`border-bottom`,`align-items-start`],[1,`title`],[`id`,`device-param-editor-title`,1,`offcanvas-title`,`h5`,`mb-1`],[1,`text-body-secondary`,`small`,`text-truncate`],[1,`font-monospace`],[`type`,`button`,1,`btn-close`,3,`click`],[1,`offcanvas-body`,`d-flex`,`flex-column`,`gap-3`],[1,`d-flex`,`align-items-center`,`justify-content-between`,`gap-3`,`border`,`rounded`,`p-3`],[`for`,`device-param-enabled`,1,`fw-semibold`,`d-block`],[1,`small`,`text-body-secondary`],[1,`form-check`,`form-switch`,`m-0`],[`type`,`checkbox`,`role`,`switch`,`id`,`device-param-enabled`,1,`form-check-input`,`enabled-switch`,3,`ngModelChange`,`ngModel`],[1,`d-flex`,`align-items-center`,`justify-content-between`,`gap-2`],[1,`fw-semibold`],[`href`,`https://zigbeefordomoticz.github.io/wiki/en-eng/HowTo_Device-parameters`,`target`,`_blank`,1,`small`],[`role`,`tablist`,1,`nav`,`nav-pills`,`nav-fill`,`bg-body-tertiary`,`rounded`,`p-1`,`gap-1`],[`role`,`presentation`,1,`nav-item`],[`type`,`button`,`role`,`tab`,1,`nav-link`,`py-1`,3,`click`],[1,`d-flex`,`flex-wrap`,`align-items-center`,`justify-content-between`,`gap-2`,`border-top`,`bg-body-tertiary`,`px-3`,`py-2`],[1,`d-flex`,`gap-2`],[`type`,`button`,1,`btn`,`btn-outline-secondary`,3,`click`],[`type`,`button`,1,`btn`,`btn-primary`,3,`click`,`disabled`],[`role`,`status`,1,`alert`,`alert-warning`,`d-flex`,`gap-2`,`align-items-start`,`py-2`,`mb-0`,`small`],[`aria-hidden`,`true`,1,`pending-dot`,`mt-1`],[1,`d-flex`,`flex-column`,`gap-3`],[`for`,`device-param-new`,1,`small`,`text-body-secondary`,`mb-1`],[1,`input-group`,`input-group-sm`],[`type`,`text`,`id`,`device-param-new`,1,`form-control`,`font-monospace`,3,`ngModelChange`,`keydown.enter`,`placeholder`,`ngModel`],[`type`,`button`,1,`btn`,`btn-outline-primary`,3,`click`,`disabled`],[1,`d-flex`,`align-items-center`,`gap-2`,`mb-1`],[1,`font-monospace`,`small`,`fw-semibold`,`flex-grow-1`,3,`for`],[`type`,`button`,1,`btn`,`btn-sm`,`btn-link`,`text-body-secondary`,`p-0`,3,`click`,`title`],[`aria-hidden`,`true`,1,`fas`,`fa-xmark`],[`type`,`text`,1,`form-control`,`form-control-sm`,`font-monospace`,3,`ngModelChange`,`id`,`ngModel`],[1,`invalid-feedback`],[1,`text-body-secondary`],[1,`small`,`text-danger`,`mt-1`],[1,`d-flex`,`flex-column`,`gap-2`],[`rows`,`10`,`spellcheck`,`false`,1,`form-control`,`font-monospace`,`json`,3,`ngModelChange`,`ngModel`],[`role`,`status`,1,`small`],[1,`small`,`text-warning-emphasis`],[`aria-hidden`,`true`,1,`spinner-border`,`spinner-border-sm`,`me-1`]],template:function(n,a){n&1&&(Ru(0,`div`,0),eI(1,`
  `),Ru(2,`div`,1),eI(3,`
    `),Ru(4,`h2`,2),eI(5),cL(6,`translate`),Rv(),eI(7,`
    `),Ru(8,`div`,3),eI(9),Ru(10,`span`,4),eI(11),Rv(),eI(12,`
    `),Rv(),eI(13,`
  `),Rv(),eI(14,`
  `),Ru(15,`button`,5),cL(16,`translate`),np(`click`,function(){return a.offcanvas.dismiss(`cross`)}),Rv(),eI(17,`
`),Rv(),eI(18,`

`),Ru(19,`div`,6),eI(20,`
  `),xD(21,Bt,7,3),Ru(22,`div`,7),eI(23,`
    `),Ru(24,`div`),eI(25,`
      `),Ru(26,`label`,8),eI(27),cL(28,`translate`),Rv(),eI(29,`
      `),Ru(30,`span`,9),eI(31),cL(32,`translate`),Rv(),eI(33,`
    `),Rv(),eI(34,`
    `),Ru(35,`div`,10),eI(36,`
      `),Ru(37,`input`,11),_O(),lI(`ngModelChange`,function(f){return Vz(a.enabled,f)||(a.enabled=f),f}),Rv(),eI(38,`
    `),Rv(),eI(39,`
  `),Rv(),eI(40,`

  `),Ru(41,`div`,12),eI(42,`
    `),Ru(43,`span`,13),eI(44),cL(45,`translate`),Rv(),eI(46,`
    `),Ru(47,`a`,14),eI(48),cL(49,`translate`),Rv(),eI(50,`
  `),Rv(),eI(51,`

  `),Ru(52,`ul`,15),eI(53,`
    `),Ru(54,`li`,16),eI(55,`
      `),Ru(56,`button`,17),np(`click`,function(){return a.showFields()}),eI(57),cL(58,`translate`),Rv(),eI(59,`
    `),Rv(),eI(60,`
    `),Ru(61,`li`,16),eI(62,`
      `),Ru(63,`button`,17),np(`click`,function(){return a.showJson()}),eI(64),cL(65,`translate`),Rv(),eI(66,`
    `),Rv(),eI(67,`
  `),Rv(),eI(68,`

  `),xD(69,Ot,25,15)(70,Ft,12,17),Rv(),eI(71,`

`),Ru(72,`div`,18),eI(73,`
  `),Ru(74,`span`,9),eI(75),cL(76,`translate`),Rv(),eI(77,`
  `),Ru(78,`div`,19),eI(79,`
    `),Ru(80,`button`,20),np(`click`,function(){return a.offcanvas.dismiss(`cancel`)}),eI(81),cL(82,`translate`),Rv(),eI(83,`
    `),Ru(84,`button`,21),np(`click`,function(){return a.submit()}),eI(85,`
      `),xD(86,Lt,3,0),eI(87),cL(88,`translate`),Rv(),eI(89,`
  `),Rv(),eI(90,`
`),Rv(),eI(91,`
`)),n&2&&(NC(5),Bv(`
      `,uL(6,25,`device.byname.parameter.alert.title`),`
    `),NC(4),nI(`
      `,a.title,` · `,a.device.Model||`—`,` · `),NC(2),jv(a.device._NwkId),NC(4),Qu(`aria-label`,uL(16,27,`device.param.close`)),NC(6),MD(a.device.CheckParam?21:-1),NC(6),jv(uL(28,29,`device.byname.devicename.enabled`)),NC(4),jv(uL(32,31,a.enabled?`device.param.enabled.on`:`device.param.enabled.off`)),NC(6),sI(`ngModel`,a.enabled),LO(),NC(7),jv(uL(45,33,`device.param.params`)),NC(4),jv(uL(49,35,`device.param.help`)),NC(8),WD(`active`,a.tab===`fields`),Qu(`aria-selected`,a.tab===`fields`),NC(),Bv(`
        `,uL(58,37,`device.param.tab.fields`),`
      `),NC(6),WD(`active`,a.tab===`json`),Qu(`aria-selected`,a.tab===`json`),NC(),Bv(`
        `,uL(65,39,`device.param.tab.json`),`
      `),NC(5),MD(a.tab===`fields`?69:70),NC(6),jv(uL(76,41,`device.param.footer`)),NC(6),Bv(`
      `,uL(82,43,`device.byname.parameter.alert.cancel`),`
    `),NC(3),Pv(`disabled`,!a.canSave),NC(2),MD(a.saving?86:-1),NC(),Bv(`
      `,uL(88,45,`device.param.save`),`
    `))},dependencies:[wp,zg,Zo,bo,e9],styles:[`[_nghost-%COMP%]{display:flex;flex-direction:column;height:100%}.offcanvas-body[_ngcontent-%COMP%]{flex:1}.title[_ngcontent-%COMP%]{min-width:0}.enabled-switch[_ngcontent-%COMP%]{width:2.75rem;height:1.5rem;cursor:pointer}.json[_ngcontent-%COMP%]{min-height:14rem;resize:vertical}.pending-dot[_ngcontent-%COMP%]{display:inline-block;flex:0 0 auto;width:.5rem;height:.5rem;border-radius:50%;background:var(--%NS%bs-orange)}`],changeDetection:1})}return i})();function xe(i){return(i.WidgetList??[]).length===0}var Rt=[`content`];var At=[`nameInput`];var Wt=[`*`];var $t=()=>[`name`,`device._NwkId`,`device.IEEE`,`device.Model`,`device.WidgetList`];var zt=()=>[10,25,50];var Ht=i=>({name:i});var ht=i=>({count:i});var Jt=i=>({time:i});var qt=i=>({status:i});var Gt=(i,c)=>c.filter;var Kt=(i,c)=>c.id;function Qt(i,c){if(i&1){let e=lz();eI(0,`
      `),Ru(1,`button`,14),np(`click`,function(){let a=$k(e).$implicit,s=LD(2);return Zk(s.toggleFilter(a.filter))}),eI(2,`
        `),Ru(3,`span`,15),Ju(4,`span`),eI(5),Rv(),eI(6,`
        `),Ru(7,`span`,16),eI(8),Rv(),eI(9,`
        `),Ru(10,`span`,17),eI(11),Rv(),eI(12,`
      `),Rv(),eI(13,`
    `)}if(i&2){let e=c.$implicit,n=LD(2);NC(),WD(`figure-active`,n.filter===e.filter&&e.filter!==`all`),Pv(`disabled`,!n.loaded),Qu(`aria-pressed`,n.filter===e.filter),NC(3),Az(Zz(`dot dot-`,e.tone)),NC(),jv(e.label),NC(3),jv(e.value),NC(3),jv(e.detail)}}function Zt(i,c){if(i&1&&(eI(0,`
  `),Ru(1,`div`,13),cL(2,`translate`),eI(3,`
    `),PD(4,Qt,14,10,null,null,Gt),Rv(),eI(6,`
`)),i&2){let e=LD();NC(),Qu(`aria-label`,uL(2,1,`device.byname.filter.label`)),NC(3),RD(e.figures)}}function Yt(i,c){if(i&1){let e=lz();eI(0,`
                `),Ru(1,`button`,24),np(`click`,function(){let a=$k(e).$implicit,s=LD(2);return Zk(s.setFilter(a.id))}),eI(2),cL(3,`translate`),Ru(4,`span`,25),eI(5),Rv(),eI(6,`
                `),Rv(),eI(7,`
              `)}if(i&2){let e=c.$implicit,n=LD(2);NC(),WD(`btn-primary`,n.filter===e.id)(`btn-outline-secondary`,n.filter!==e.id),Qu(`aria-pressed`,n.filter===e.id),NC(),Bv(`
                  `,uL(3,7,`device.byname.filter.`+e.id),`
                  `),NC(3),jv(e.count)}}function Ut(i,c){if(i&1){let e=lz();eI(0,`
          `),Ru(1,`div`,18),eI(2,`
            `),Ru(3,`div`,19),cL(4,`translate`),eI(5,`
              `),PD(6,Yt,8,9,null,null,Kt),Rv(),eI(8,`
            `),Ru(9,`div`,20),eI(10,`
              `),Ru(11,`span`,21),Ju(12,`i`,22),Rv(),eI(13,`
              `),Ru(14,`input`,23),cL(15,`translate`),cL(16,`translate`),np(`input`,function(a){$k(e),LD();let s=hz(17);return Zk(s.filterGlobal(a.target.value,`contains`))}),Rv(),eI(17,`
            `),Rv(),eI(18,`
          `),Rv(),eI(19,`
        `)}if(i&2){let e=LD(),n=hz(17);NC(3),Qu(`aria-label`,uL(4,5,`device.byname.filter.label`)),NC(3),RD(e.filters),NC(8),Pv(`placeholder`,$z(uL(15,7,`device.byname.search`)))(`value`,n.filters.global==null?null:n.filters.global.value),Qu(`aria-label`,uL(16,9,`device.byname.search`))}}function Xt(i,c){i&1&&(eI(0,`
          `),Ru(1,`tr`),eI(2,`
            `),Ru(3,`th`,26),eI(4),cL(5,`translate`),Ju(6,`p-sortIcon`,27),eI(7,`
            `),Rv(),eI(8,`
            `),Ru(9,`th`,28),eI(10),cL(11,`translate`),Ju(12,`p-sortIcon`,29),eI(13,`
            `),Rv(),eI(14,`
            `),Ru(15,`th`,30),eI(16),cL(17,`translate`),Ju(18,`p-sortIcon`,31),eI(19,`
            `),Rv(),eI(20,`
            `),Ru(21,`th`,32),eI(22),cL(23,`translate`),Ju(24,`p-sortIcon`,33),eI(25,`
            `),Rv(),eI(26,`
            `),Ru(27,`th`,34),eI(28),cL(29,`translate`),Ju(30,`p-sortIcon`,35),eI(31,`
            `),Rv(),eI(32,`
            `),Ru(33,`th`,36),eI(34),cL(35,`translate`),Ju(36,`p-sortIcon`,37),eI(37,`
            `),Rv(),eI(38,`
            `),Ru(39,`th`,38),eI(40),cL(41,`translate`),Ju(42,`p-sortIcon`,39),eI(43,`
            `),Rv(),eI(44,`
          `),Rv(),eI(45,`
        `)),i&2&&(NC(4),Bv(`
              `,uL(5,7,`device.byname.devicename.column`)),NC(6),Bv(`
              `,uL(11,9,`device.byname.model.column`)),NC(6),Bv(`
              `,uL(17,11,`device.byname.address.column`)),NC(6),Bv(`
              `,uL(23,13,`device.byname.power.column`)),NC(6),Bv(`
              `,uL(29,15,`device.byname.lqi.column`)),NC(6),Bv(`
              `,uL(35,17,`device.byname.health.column`)),NC(6),Bv(`
              `,uL(41,19,`device.byname.devicename.param`)))}function ei(i,c){if(i&1&&(eI(0,`
                `),Ru(1,`span`,50),eI(2),Rv(),eI(3,`
                `),Ju(4,`span`,51),eI(5,`
              `)),i&2){let e=LD().$implicit;NC(2),jv(e.name)}}function ti(i,c){if(i&1){let e=lz();eI(0,`
                `),Ru(1,`div`,52),eI(2,`
                  `),Ru(3,`input`,53,2),cL(5,`translate`),_O(),lI(`ngModelChange`,function(a){$k(e);let s=LD(2);return Vz(s.nameDraft,a)||(s.nameDraft=a),Zk(a)}),np(`keydown.enter`,function(){$k(e);let a=LD().$implicit,s=LD();return Zk(s.saveName(a))})(`keydown.escape`,function(){$k(e);let a=LD(2);return Zk(a.cancelEdit())})(`blur`,function(){$k(e);let a=LD(2);return Zk(a.cancelEdit())}),Rv(),eI(6,`
                  `),eI(7,`
                  `),Ru(8,`button`,54),cL(9,`translate`),cL(10,`translate`),np(`mousedown`,function(a){return a.preventDefault()})(`click`,function(){$k(e);let a=LD().$implicit,s=LD();return Zk(s.saveName(a))}),eI(11,`
                    `),Ju(12,`i`,55),eI(13,`
                  `),Rv(),eI(14,`
                  `),Ru(15,`button`,56),cL(16,`translate`),cL(17,`translate`),np(`mousedown`,function(a){return a.preventDefault()})(`click`,function(){$k(e);let a=LD(2);return Zk(a.cancelEdit())}),eI(18,`
                    `),Ju(19,`i`,57),eI(20,`
                  `),Rv(),eI(21,`
                `),Rv(),eI(22,`
              `)}if(i&2){let e=LD().$implicit,n=LD();NC(3),sI(`ngModel`,n.nameDraft),Pv(`disabled`,n.saving)(`placeholder`,e.device.Model||e.device._NwkId),Qu(`aria-label`,uL(5,10,`device.byname.devicename.column`)+` `+e.device._NwkId),LO(),NC(5),Pv(`disabled`,n.saving)(`title`,uL(9,12,`device.byname.name.save`)),Qu(`aria-label`,uL(10,14,`device.byname.name.save`)),NC(7),Pv(`disabled`,n.saving)(`title`,uL(16,16,`device.byname.name.cancel`)),Qu(`aria-label`,uL(17,18,`device.byname.name.cancel`))}}function ii(i,c){if(i&1&&(eI(0,`
                    `),Ru(1,`span`,50),eI(2),Rv(),eI(3,`
                  `)),i&2){let e=LD(2).$implicit;NC(2),jv(e.device.ZDeviceName)}}function ni(i,c){if(i&1&&(eI(0,`
                    `),Ru(1,`span`,60),eI(2),Rv(),eI(3,`
                  `)),i&2){let e=LD(2).$implicit;NC(2),jv(e.name)}}function ai(i,c){if(i&1){let e=lz();eI(0,`
                `),Ru(1,`button`,58),cL(2,`translate`),cL(3,`translate`),np(`click`,function(){$k(e);let a=LD().$implicit,s=LD();return Zk(s.startEdit(a))}),eI(4,`
                  `),xD(5,ii,4,1)(6,ni,4,1),Ju(7,`i`,59),eI(8,`
                `),Rv(),eI(9,`
              `)}if(i&2){let e=LD().$implicit;NC(),Pv(`title`,uL(2,3,`device.byname.name.edit`)),Qu(`aria-label`,uL(3,5,`device.byname.name.edit`)+` `+e.name),NC(4),MD(e.device.ZDeviceName?5:6)}}function ri(i,c){i&1&&(eI(0),cL(1,`translate`)),i&2&&Bv(`
                  `,uL(1,1,`device.byname.widgets.none`),`
                `)}function oi(i,c){if(i&1&&eI(0),i&2){let e=LD().$implicit;Bv(`
                  `,e.device.WidgetList[0],`
                `)}}function li(i,c){if(i&1&&(eI(0),cL(1,`translate`)),i&2){let e=LD().$implicit;nI(`
                  `,pL(1,2,`device.byname.widgets.count`,eL(5,ht,e.widgetCount)),` \xB7
                  `,e.device.WidgetList[0],`, \u2026
                `)}}function si(i,c){i&1&&(eI(0,`
                  `),Ju(1,`i`,61),eI(2),cL(3,`translate`)),i&2&&(NC(2),Bv(``,uL(3,1,`device.byname.greenpower.nowidget`),`
                `))}function ci(i,c){i&1&&(eI(0),cL(1,`translate`)),i&2&&Bv(`
                  `,uL(1,1,`device.byname.greenpower.readonly`),`
                `)}function di(i,c){i&1&&(eI(0,`
                  `),Ju(1,`i`,62),eI(2),cL(3,`translate`)),i&2&&(NC(2),Bv(``,uL(3,1,`device.byname.optimized`),`
                `))}function mi(i,c){i&1&&(eI(0,`
                  `),Ju(1,`i`,61),eI(2),cL(3,`translate`)),i&2&&(NC(2),Bv(``,uL(3,1,`device.byname.notoptimized`),`
                `))}function pi(i,c){i&1&&eI(0,`
                  \u2014
                `)}function ui(i,c){i&1&&(eI(0,`
                  `),Ju(1,`i`,63),eI(2),cL(3,`translate`)),i&2&&(NC(2),Bv(``,uL(3,1,`device.byname.power.mains`),`
                `))}function _i(i,c){if(i&1&&(eI(0,`
                  `),Ju(1,`i`,64),eI(2)),i&2){let e=LD().$implicit;NC(2),Bv(``,e.battery===null?`—`:e.battery+` %`,`
                `)}}function vi(i,c){if(i&1&&(eI(0,`
                `),Ru(1,`div`,46),eI(2),cL(3,`translate`),Rv(),eI(4,`
              `)),i&2){let e=LD().$implicit;NC(2),nI(`
                  `,uL(3,2,`device.byname.rssi.column`),` `,e.device.RSSI,`
                `)}}function xi(i,c){if(i&1&&(eI(0,`
                  `),Ru(1,`div`,66),eI(2),cL(3,`date`),cL(4,`translate`),Rv(),eI(5,`
                `)),i&2){let e=LD(2).$implicit;NC(2),Bv(`
                    `,pL(4,4,`device.byname.greenpower.lastheard`,eL(7,Jt,pL(3,1,e.device.LastSeen*1e3,`short`))),`
                  `)}}function fi(i,c){if(i&1&&(eI(0,`
                `),Ju(1,`span`,65),eI(2,`
                `),xD(3,xi,6,9)),i&2){let e=LD().$implicit;NC(),Az(Zz(`badge rounded-pill health-`,e.healthTone)),NC(2),MD(e.device.LastSeen?3:-1)}}function bi(i,c){if(i&1&&(eI(0,`
                `),Ru(1,`span`),eI(2),cL(3,`healthLabel`),cL(4,`translate`),Rv(),eI(5,`
              `)),i&2){let e=LD().$implicit;NC(),Az(Zz(`badge rounded-pill health-`,e.healthTone)),NC(),jv(uL(4,6,uL(3,4,e.device.Health)))}}function gi(i,c){if(i&1&&(eI(0,`
                `),Ru(1,`div`,67),eI(2),cL(3,`translate`),Rv(),eI(4,`
              `)),i&2){let e=LD().$implicit;NC(2),Bv(`
                  `,pL(3,1,e.statusWarning,eL(4,qt,e.device.Status)),`
                `)}}function hi(i,c){i&1&&(eI(0,`
                `),Ru(1,`span`,68),eI(2,`—`),Rv(),eI(3,`
              `))}function yi(i,c){i&1&&(eI(0,`
                    `),Ju(1,`span`,71),cL(2,`translate`),eI(3,`
                  `)),i&2&&(NC(),Pv(`title`,uL(2,1,`device.byname.param.pending`)))}function Ci(i,c){if(i&1){let e=lz();eI(0,`
                `),Ru(1,`button`,69),cL(2,`translate`),cL(3,`translate`),np(`click`,function(){$k(e);let a=LD().$implicit,s=LD();return Zk(s.editParameters(a))}),eI(4,`
                  `),Ju(5,`i`,70),eI(6),cL(7,`translate`),cL(8,`translate`),xD(9,yi,4,3),Rv(),eI(10,`
              `)}if(i&2){let e=LD().$implicit;NC(),Pv(`ngbPopover`,uL(2,4,`device.byname.parameter.popover.text`))(`popoverTitle`,uL(3,6,`device.byname.parameter.popover.title`)),NC(5),Bv(`
                  `,e.paramCount===0?uL(7,8,`device.byname.param.none`):pL(8,10,`device.byname.param.count`,eL(13,ht,e.paramCount)),`
                  `),NC(3),MD(e.device.CheckParam?9:-1)}}function wi(i,c){if(i&1){let e=lz();eI(0,`
          `),eI(1,`
          `),eI(2,`
          `),Ru(3,`tr`,40),cL(4,`translate`),np(`click`,function(a){let s=$k(e).$implicit,f=LD();return Zk(f.openDetails(a,s))})(`keydown.enter`,function(a){let s=$k(e).$implicit,f=LD();return Zk(f.openDetails(a,s))}),eI(5,`
            `),Ru(6,`td`),eI(7,`
              `),xD(8,ei,6,1)(9,ti,23,20)(10,ai,10,7),Ru(11,`div`,41),eI(12,`
                `),xD(13,ri,2,3)(14,oi,1,1)(15,li,2,7),Rv(),eI(16,`
            `),Rv(),eI(17,`
            `),Ru(18,`td`),eI(19,`
              `),Ru(20,`div`,42),eI(21),Rv(),eI(22,`
              `),Ru(23,`div`,43),eI(24,`
                `),xD(25,si,4,3)(26,ci,2,3)(27,di,4,3)(28,mi,4,3),Rv(),eI(29,`
            `),Rv(),eI(30,`
            `),Ru(31,`td`),eI(32,`
              `),Ru(33,`div`,44),eI(34),Rv(),eI(35,`
              `),Ru(36,`div`,45),eI(37),Rv(),eI(38,`
            `),Rv(),eI(39,`
            `),Ru(40,`td`),eI(41,`
              `),Ru(42,`div`),eI(43,`
                `),xD(44,pi,1,0)(45,ui,4,3)(46,_i,3,1),Rv(),eI(47,`
              `),Ru(48,`div`,46),eI(49),cL(50,`translate`),Rv(),eI(51,`
            `),Rv(),eI(52,`
            `),Ru(53,`td`),eI(54,`
              `),Ru(55,`div`,47),eI(56,`
                `),Ru(57,`span`,48),eI(58,`
                  `),Ju(59,`span`),eI(60,`
                `),Rv(),eI(61,`
                `),Ru(62,`span`,49),eI(63),Rv(),eI(64,`
              `),Rv(),eI(65,`
              `),xD(66,vi,5,4),Rv(),eI(67,`
            `),Ru(68,`td`),eI(69,`
              `),xD(70,fi,4,4)(71,bi,6,8),xD(72,gi,5,6),Rv(),eI(73,`
            `),Ru(74,`td`),eI(75,`
              `),xD(76,hi,4,0)(77,Ci,11,15),Rv(),eI(78,`
          `),Rv(),eI(79,`
        `)}if(i&2){let e=c.$implicit,n=LD();NC(3),Qu(`aria-label`,pL(4,30,`device.details.row.open`,eL(35,Ht,e.name))),NC(5),MD(e.greenPower?8:n.editingNwkId===e.device._NwkId?9:10),NC(5),MD(e.widgetCount===0?13:e.widgetCount===1?14:15),NC(8),jv(e.device.Model||`—`),NC(2),WD(`text-success`,e.device.CertifiedDevice&&!e.greenPower)(`text-body-secondary`,e.greenPower&&e.widgetCount>0)(`text-warning-emphasis`,!e.device.CertifiedDevice||e.greenPower&&e.widgetCount===0),NC(2),MD(e.greenPower&&e.widgetCount===0?25:e.greenPower?26:e.device.CertifiedDevice?27:28),NC(9),jv(e.device._NwkId),NC(3),jv(e.device.IEEE),NC(5),WD(`text-danger`,e.lowBattery),NC(2),MD(e.greenPower?44:e.mains?45:46),NC(5),Bv(`
                `,uL(50,33,e.greenPower?`device.byname.greenpower`:e.router?`device.byname.role.router`:`device.byname.role.enddevice`),`
              `),NC(10),qD(`width`,e.lqi*100/255,`%`),WD(`bg-success`,e.lqi>=100)(`bg-warning`,e.lqi>=40&&e.lqi<100)(`bg-danger`,e.lqi<40),NC(4),jv(e.device.LQI===``||e.device.LQI===null||e.device.LQI===void 0?`—`:e.lqi),NC(3),MD(n.showRSSI&&e.device.RSSI?66:-1),NC(4),MD(e.greenPower?70:71),NC(2),MD(e.statusWarning?72:-1),NC(4),MD(e.greenPower?76:77)}}function Si(i,c){i&1&&(eI(0,`
          `),Ru(1,`tr`),eI(2,`
            `),Ru(3,`td`,72),eI(4),cL(5,`translate`),Rv(),eI(6,`
          `),Rv(),eI(7,`
        `)),i&2&&(NC(4),Bv(`
              `,uL(5,1,`device.byname.filter.empty`),`
            `))}function Ei(i,c){if(i&1){let e=lz();eI(0,`
  `),Ru(1,`div`,73),eI(2,`
    `),Ju(3,`h4`,74),eI(4,`
    `),Ru(5,`button`,75),np(`click`,function(){let a=$k(e).$implicit;return Zk(a.dismiss(`Cross click`))}),Rv(),eI(6,`
  `),Rv(),eI(7,`
  `),Ju(8,`div`,76),eI(9,`
  `),Ru(10,`div`,77),eI(11,`
    `),Ru(12,`button`,78),np(`click`,function(){let a=$k(e).$implicit;return Zk(a.close(`erase`))}),Rv(),eI(13,`
    `),Ru(14,`button`,79),np(`click`,function(){let a=$k(e).$implicit;return Zk(a.dismiss(`cancel`))}),Rv(),eI(15,`
  `),Rv(),eI(16,`
`)}}var ki=new Zi(`DeviceByNameComponent`);var fe={"Not Reachable":0,TimedOut:1,"Not seen last 24hours":1,unknown:2,"":2,Disabled:3,Live:4};var gt=40;var Di=1e3;var Pi=[`lowbattery`,`weaklink`,`greenpower`];var yt=(()=>{class i extends p{apiService;translate;modalService;offcanvas;toastr;cdr;devices;greenPower=[];rows=[];visibleRows=[];figures=[];filters=[];filter=`all`;editingNwkId=null;nameDraft=``;saving=!1;rowToDelete=null;showRSSI=!1;filterTests={all:()=>!0,attention:e=>e.attention,lowbattery:e=>!e.disabled&&e.lowBattery,weaklink:e=>e.weakLink,notoptimized:e=>!e.greenPower&&!e.disabled&&!e.device.CertifiedDevice,disabled:e=>e.disabled,routers:e=>!e.disabled&&e.router,enddevices:e=>!e.disabled&&!e.router&&!e.greenPower,greenpower:e=>e.greenPower};removeConfirm;set nameInput(e){e?.nativeElement.focus(),setTimeout(()=>e?.nativeElement.select())}constructor(e,n,a,s,f,B){super(),this.apiService=e,this.translate=n,this.modalService=a,this.offcanvas=s,this.toastr=f,this.cdr=B}ngOnInit(){this.subs.sink=this.translate.onLangChange.subscribe(()=>{this.figures=this.buildFigures(),this.cdr.markForCheck()})}ngOnChanges(e){if(e.devices||e.greenPower){let n=Array.isArray(this.devices)?this.devices:[],a=Array.isArray(this.greenPower)?this.greenPower:[];this.showRSSI=n.filter(s=>s.RSSI).length>0,this.rows=[...n,...a].map(s=>this.toRow(s)),this.applyFilter()}}setFilter(e){this.filter=e,this.applyFilter()}toggleFilter(e){this.setFilter(this.filter===e?`all`:e)}open(e){this.modalService.open(e,{ariaLabelledBy:`modal-basic-title`}).result.then(()=>this.delete(),()=>{})}openDetails(e,n){let a=e.target;if(e.type===`keydown`?a!==e.currentTarget:a.closest(`button, a, input, .input-group`))return;if(n.greenPower){this.openGreenPowerDetails(n);return}let s=this.modalService.open(en,{size:`lg`,scrollable:!0,ariaLabelledBy:`device-details-title`});s.componentInstance.device=n.device,s.componentInstance.canRemove=n.removable,s.componentInstance.healthTone=n.healthTone,Promise.all([s.result,Bm(s.hidden)]).then(([f])=>{f===`parameters`?this.editParameters(n):f===`remove`&&(this.rowToDelete=n.device,this.open(this.removeConfirm))},()=>{})}openGreenPowerDetails(e){let n=this.modalService.open(vn,{size:`lg`,scrollable:!0,ariaLabelledBy:`device-details-title`});n.componentInstance.device=e.device,n.result.then(a=>{a===`remove`&&(this.rowToDelete=e.device,this.open(this.removeConfirm))},()=>{})}editParameters(e){if(e.greenPower)return;let n=e.device,a=this.offcanvas.open(ft,{position:`end`,panelClass:`device-param-panel`,ariaLabelledBy:`device-param-editor-title`});a.componentInstance.device=n,a.componentInstance.save=s=>{let B=!!J(s).values?.Disabled?`Disabled`:n.Health===`Disabled`?`unknown`:n.Health;return this.saveDevice(n,{Param:s,CheckParam:!0,Health:B}).pipe(nn(()=>this.toastr.success(this.translate.instant(`device.param.saved`,{name:e.name}))))},a.result.then(()=>{},()=>{})}delete(){let e=this.rowToDelete;if(!e)return;(e.GreenPower?this.apiService.deleteZgpDevice(e.IEEE):this.apiService.deleteZDeviceName(e._NwkId)).subscribe(()=>{this.rows=this.rows.filter(a=>a.device!==e),this.toastr.success(this.translate.instant(`device.details.removed`)),this.rowToDelete=null,this.applyFilter(),this.cdr.markForCheck()})}startEdit(e){e.greenPower||(this.editingNwkId=e.device._NwkId,this.nameDraft=e.device.ZDeviceName??``)}cancelEdit(){this.saving||(this.editingNwkId=null)}saveName(e){let n=this.nameDraft.trim();if(!this.saving){if(n===(e.device.ZDeviceName??``)){this.editingNwkId=null;return}this.saving=!0,this.saveDevice(e.device,{ZDeviceName:n}).subscribe({next:()=>{this.saving=!1,this.editingNwkId=null,this.toastr.success(this.translate.instant(`device.byname.name.saved`,{name:n||e.device._NwkId})),this.cdr.markForCheck()},error:()=>{this.saving=!1,this.cdr.markForCheck()}})}}saveDevice(e,n){return this.apiService.putZDeviceName([w(w({},e),n)]).pipe($(a=>{ki.debug(a),Object.assign(e,n),this.refreshRow(e)}))}refreshRow(e){let n=this.rows.findIndex(a=>a.device===e);n>-1&&(this.rows[n]=this.toRow(e),this.applyFilter(),this.cdr.markForCheck())}applyFilter(){this.filters=Object.keys(this.filterTests).map(e=>({id:e,count:this.rows.filter(this.filterTests[e]).length})).filter(e=>e.count>0||e.id===this.filter||!Pi.includes(e.id)),this.visibleRows=this.rows.filter(this.filterTests[this.filter]),this.figures=this.buildFigures()}get loaded(){return Array.isArray(this.devices)}buildFigures(){let e=(h,le)=>this.translate.instant(h,le),n=h=>this.rows.filter(this.filterTests[h]).length,a=this.rows.filter(h=>!h.greenPower),s=a.filter(h=>!h.disabled),f=l(a.map(h=>h.device)),B=f.enabled-f.live,T=this.rows.length-a.length,F=h=>s.filter(le=>r(le.device)===h).length,G=F(`notreachable`),re=[{label:`device.health.notreachable`,count:G},{label:`device.health.notseen`,count:F(`notseen`)},{label:`device.health.timedout`,count:F(`timedout`)},{label:`device.byname.filter.lowbattery`,count:n(`lowbattery`)},{label:`dashboard.attention.pairing`,count:s.filter(h=>h.statusWarning).length}].filter(h=>h.count>0),be=n(`attention`),ge=n(`lowbattery`),he=n(`weaklink`),oe=n(`notoptimized`),ye=[{filter:`all`,label:e(`dashboard.kpi.devices`),value:f.live+T+` / `+(f.enabled+T),detail:(B===0?e(`dashboard.kpi.devices.all`):e(`dashboard.kpi.devices.notlive`,{count:B}))+(f.disabled?` · `+e(`dashboard.kpi.devices.disabled`,{count:f.disabled}):``)+(T?` · `+e(`dashboard.kpi.devices.greenpower`,{count:T}):``),tone:c(f)},{filter:`attention`,label:e(`device.byname.filter.attention`),value:String(be),detail:re.map(h=>e(h.label)+`: `+h.count).join(` · `),tone:G?`danger`:be?`warning`:`success`},{filter:`lowbattery`,label:e(`device.byname.filter.lowbattery`),value:String(ge),detail:e(`device.byname.fig.lowbattery`,{count:s.filter(h=>h.battery!==null).length,limit:15}),tone:ge?`warning`:`success`},{filter:`weaklink`,label:e(`device.byname.filter.weaklink`),value:String(he),detail:e(`device.byname.fig.weaklink`,{limit:gt}),tone:he?`warning`:`success`},{filter:`notoptimized`,label:e(`dashboard.optimized.title`),value:s.length-oe+` / `+s.length,detail:e(`device.byname.fig.optimized`,{count:oe}),tone:oe?`warning`:`success`}];return this.loaded?ye:ye.map(h=>x(w({},h),{value:`—`,detail:``,tone:`secondary`}))}toRow(e){if(e.GreenPower)return this.toGreenPowerRow(e);let n=Array.isArray(e.MacCapa)?e.MacCapa:[],a=n.includes(`MainPower`),s=e.Battery===``||e.Battery===null||typeof e.Battery==`object`?NaN:Number(e.Battery),f=a||isNaN(s)?null:s,B=f!==null&&f<=15,T=u(e),F=i$1(e),G=fe[e.Health??``]??fe.unknown;return{greenPower:!1,device:e,name:e.ZDeviceName||e.Model||e._NwkId,widgetCount:(e.WidgetList??[]).length,router:n.includes(`FFD`),mains:a,battery:f,lowBattery:B,powerSort:a?Di:f??-1,lqi:Number(e.LQI)||0,healthRank:G,healthTone:hD(e.Health),statusWarning:T,paramCount:this.paramKeys(e.Param).filter(re=>re!==`Disabled`).length,disabled:F,weakLink:r(e)===`live`&&Number(e.LQI)>0&&Number(e.LQI)<gt,attention:!F&&(o(r(e))||B||T!==``),removable:xe(e)}}toGreenPowerRow(e){return{device:e,name:e.Model||e._NwkId,widgetCount:(e.WidgetList??[]).length,router:!1,mains:!1,battery:null,lowBattery:!1,powerSort:-1,lqi:Number(e.LQI)||0,healthRank:fe.unknown,healthTone:hD(``),statusWarning:``,paramCount:0,disabled:!1,weakLink:!1,attention:!1,removable:xe(e),greenPower:!0}}paramKeys(e){let n=J(e);return n.values?Object.keys(n.values):[...String(e??``).matchAll(/['"]([^'"]+)['"]\s*:/g)].map(a=>a[1])}static ɵfac=function(n){return new(n||i)(He(ate),He(oo),He(Y0),He(ix),He(ux),He(wr))};static ɵcmp=Zu({type:i,selectors:[[`app-device-by-name`]],viewQuery:function(n,a){if(n&1&&FD(Rt,5)(At,5),n&2){let s;zv(s=Lv())&&(a.removeConfirm=s.first),zv(s=Lv())&&(a.nameInput=s.first)}},inputs:{devices:`devices`,greenPower:`greenPower`},standalone:!1,features:[CD,eo],ngContentSelectors:Wt,decls:35,vars:21,consts:[[`dt1`,``],[`content`,``],[`nameInput`,``],[1,`card`],[1,`card-header`,`fw-bold`],[1,`card-body`],[1,`card-text`,3,`innerHTML`],[1,`card-text`],[`styleClass`,`p-datatable-sm`,`dataKey`,`device._NwkId`,`responsiveLayout`,`scroll`,`stateStorage`,`local`,`stateKey`,`device-table`,3,`globalFilterFields`,`rowHover`,`showCurrentPageReport`,`currentPageReportTemplate`,`rowsPerPageOptions`,`value`,`rows`,`paginator`,`scrollable`],[`pTemplate`,`caption`],[`pTemplate`,`header`],[`pTemplate`,`body`],[`pTemplate`,`emptymessage`],[`role`,`group`,1,`figures`],[`type`,`button`,1,`figure`,3,`click`,`disabled`],[1,`figure-label`],[1,`figure-value`],[1,`figure-detail`],[1,`d-flex`,`flex-wrap`,`align-items-center`,`gap-2`],[`role`,`group`,1,`d-flex`,`flex-wrap`,`gap-2`],[1,`input-group`,`input-group-sm`,`ms-auto`,`search`],[1,`input-group-text`],[`aria-hidden`,`true`,1,`fas`,`fa-magnifying-glass`],[`type`,`search`,1,`form-control`,3,`input`,`value`,`placeholder`],[`type`,`button`,1,`btn`,`btn-sm`,`rounded-pill`,3,`click`],[1,`ms-1`,`opacity-75`],[`pSortableColumn`,`name`,2,`min-width`,`15rem`],[`field`,`name`],[`pSortableColumn`,`device.Model`,2,`min-width`,`11rem`],[`field`,`device.Model`],[`pSortableColumn`,`device._NwkId`,2,`min-width`,`9rem`],[`field`,`device._NwkId`],[`pSortableColumn`,`powerSort`,2,`min-width`,`7rem`],[`field`,`powerSort`],[`pSortableColumn`,`lqi`,2,`min-width`,`8rem`],[`field`,`lqi`],[`pSortableColumn`,`healthRank`,2,`min-width`,`8rem`],[`field`,`healthRank`],[`pSortableColumn`,`paramCount`,2,`min-width`,`7rem`],[`field`,`paramCount`],[`tabindex`,`0`,1,`device-row`,3,`click`,`keydown.enter`],[1,`small`,`text-body-secondary`,`text-truncate`,`mt-1`],[1,`text-truncate`],[1,`small`],[1,`font-monospace`,`fw-semibold`],[1,`font-monospace`,`small`,`text-body-secondary`],[1,`small`,`text-body-secondary`],[1,`d-flex`,`align-items-center`,`gap-2`],[`aria-hidden`,`true`,1,`lqi-bar`],[1,`tabular`],[1,`fw-semibold`],[`translate`,`device.byname.greenpower`,1,`badge`,`rounded-pill`,`text-bg-info`,`ms-2`],[1,`input-group`,`input-group-sm`],[`type`,`text`,1,`form-control`,3,`ngModelChange`,`keydown.enter`,`keydown.escape`,`blur`,`ngModel`,`disabled`,`placeholder`],[`type`,`button`,1,`btn`,`btn-primary`,3,`mousedown`,`click`,`disabled`,`title`],[`aria-hidden`,`true`,1,`fas`,`fa-check`],[`type`,`button`,1,`btn`,`btn-outline-secondary`,3,`mousedown`,`click`,`disabled`,`title`],[`aria-hidden`,`true`,1,`fas`,`fa-xmark`],[`type`,`button`,1,`btn`,`btn-link`,`p-0`,`name-button`,3,`click`,`title`],[`aria-hidden`,`true`,1,`fas`,`fa-pen`,`ms-2`,`name-pen`],[1,`text-body-secondary`,`fst-italic`],[`aria-hidden`,`true`,1,`fas`,`fa-triangle-exclamation`,`me-1`],[`aria-hidden`,`true`,1,`fas`,`fa-check`,`me-1`],[`aria-hidden`,`true`,1,`fas`,`fa-plug`,`me-1`],[`aria-hidden`,`true`,1,`fas`,`fa-battery-half`,`me-1`],[`translate`,`device.byname.greenpower.notpolled`],[1,`small`,`text-body-secondary`,`mt-1`],[1,`small`,`text-warning-emphasis`,`mt-1`],[1,`text-body-secondary`],[`type`,`button`,`triggers`,`mouseenter:mouseleave`,1,`btn`,`btn-sm`,`btn-outline-secondary`,`text-nowrap`,3,`click`,`ngbPopover`,`popoverTitle`],[`aria-hidden`,`true`,1,`fas`,`fa-sliders`,`me-1`],[1,`pending-dot`,`ms-1`,3,`title`],[`colspan`,`7`,1,`text-center`,`text-body-secondary`,`py-4`],[1,`modal-header`],[`id`,`modal-basic-title`,`translate`,`device.byname.alert.title`,1,`modal-title`],[`type`,`button`,`aria-label`,`Close`,1,`btn-close`,3,`click`],[`translate`,`device.byname.alert.subject`,1,`modal-body`],[1,`modal-footer`],[`type`,`button`,`translate`,`device.byname.alert.delete`,1,`btn`,`btn-primary`,3,`click`],[`type`,`button`,`translate`,`device.byname.alert.cancel`,1,`btn`,`btn-outline-dark`,3,`click`]],template:function(n,a){n&1&&(dz(),xD(0,Zt,7,3),uz(1),eI(2,`

`),Ru(3,`div`,3),eI(4,`
  `),Ru(5,`div`,4),eI(6),cL(7,`translate`),Rv(),eI(8,`
  `),Ru(9,`div`,5),eI(10,`
    `),Ju(11,`p`,6),cL(12,`translate`),eI(13,`
    `),Ru(14,`div`,7),eI(15,`
      `),Ru(16,`p-table`,8,0),cL(18,`translate`),eI(19,`
        `),ID(20,Ut,20,11,`ng-template`,9),eI(21,`
        `),ID(22,Xt,46,21,`ng-template`,10),eI(23,`
        `),ID(24,wi,80,37,`ng-template`,11),eI(25,`
        `),ID(26,Si,8,3,`ng-template`,12),eI(27,`
      `),Rv(),eI(28,`
    `),Rv(),eI(29,`
  `),Rv(),eI(30,`
`),Rv(),eI(31,`

`),ID(32,Ei,17,0,`ng-template`,null,1,hL),eI(34,`
`)),n&2&&(MD(!a.loaded||a.rows.length>0?0:-1),NC(6),Bv(`
    `,uL(7,13,`device.byname.header`),`
  `),NC(5),Pv(`innerHTML`,uL(12,15,`device.byname.subtitle`),qR),NC(5),Pv(`currentPageReportTemplate`,$z(uL(18,17,`TOTAL`)))(`globalFilterFields`,Jz(19,$t))(`rowHover`,!0)(`showCurrentPageReport`,!0)(`rowsPerPageOptions`,Jz(20,zt))(`value`,a.visibleRows)(`rows`,25)(`paginator`,!0)(`scrollable`,!0))},dependencies:[wp,Zo,bo,b2,JJ,Pc,Qt$1,$8,G8,N1,e9,mD],styles:[`.figures[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.75rem;margin:1rem 0}.figure[_ngcontent-%COMP%]{flex:1 1 9.5rem;min-width:0;padding:.75rem 1rem;color:var(--%NS%bs-body-color);text-decoration:none;background-color:var(--%NS%bs-body-bg);border:1px solid var(--%NS%bs-border-color);border-radius:var(--%NS%bs-border-radius-lg)}button.figure[_ngcontent-%COMP%]{display:flex;flex-direction:column;text-align:start}a.figure[_ngcontent-%COMP%]:hover, button.figure[_ngcontent-%COMP%]:hover, .figure-active[_ngcontent-%COMP%]{border-color:var(--%NS%bs-primary)}.figure-active[_ngcontent-%COMP%]{box-shadow:inset 0 0 0 1px var(--%NS%bs-primary)}.figure-warning[_ngcontent-%COMP%]{background-color:var(--%NS%bs-warning-bg-subtle);border-color:var(--%NS%bs-warning-border-subtle)}.figure-label[_ngcontent-%COMP%]{display:flex;gap:.5rem;align-items:center;font-size:.75rem;font-weight:600;color:var(--%NS%bs-secondary-color);text-transform:uppercase;letter-spacing:.04em}.figure-value[_ngcontent-%COMP%]{margin-top:.25rem;font-size:1.375rem;font-weight:600;line-height:1.2;font-variant-numeric:tabular-nums}.figure-detail[_ngcontent-%COMP%]{min-height:1.2rem;font-size:.8125rem;color:var(--%NS%bs-secondary-color)}.page-tabs[_ngcontent-%COMP%]{display:flex;gap:.25rem;overflow-x:auto;margin-bottom:1.25rem;border-bottom:1px solid var(--%NS%bs-border-color)}.page-tab[_ngcontent-%COMP%]{margin-bottom:-1px;padding:.625rem .875rem;color:var(--%NS%bs-secondary-color);white-space:nowrap;border-bottom:2px solid transparent}.page-tab[_ngcontent-%COMP%]:hover{color:var(--%NS%bs-body-color)}.page-tab.active[_ngcontent-%COMP%]{font-weight:600;color:var(--%NS%bs-body-color);border-bottom-color:var(--%NS%bs-primary)}button.page-tab[_ngcontent-%COMP%]{background:none;border-width:0 0 2px}`,`.search[_ngcontent-%COMP%]{width:20rem;max-width:100%}.tabular[_ngcontent-%COMP%]{font-variant-numeric:tabular-nums}.lqi-bar[_ngcontent-%COMP%]{display:inline-block;width:3.5rem;height:.375rem;overflow:hidden;border-radius:.1875rem;background:var(--%NS%bs-secondary-bg)}.lqi-bar[_ngcontent-%COMP%] > span[_ngcontent-%COMP%]{display:block;height:100%}.pending-dot[_ngcontent-%COMP%]{display:inline-block;width:.5rem;height:.5rem;border-radius:50%;background:var(--%NS%bs-orange);vertical-align:middle}.name-button[_ngcontent-%COMP%]{max-width:100%;overflow:hidden;color:var(--%NS%bs-body-color);text-align:left;text-decoration:none;text-overflow:ellipsis;white-space:nowrap}.name-button[_ngcontent-%COMP%]   .name-pen[_ngcontent-%COMP%]{font-size:.75rem;color:var(--%NS%bs-secondary-color);opacity:0}.name-button[_ngcontent-%COMP%]:hover   .name-pen[_ngcontent-%COMP%], .name-button[_ngcontent-%COMP%]:focus-visible   .name-pen[_ngcontent-%COMP%]{opacity:1}.device-row[_ngcontent-%COMP%]{cursor:pointer}.device-row[_ngcontent-%COMP%]:focus-visible{outline:2px solid var(--%NS%bs-primary);outline-offset:-2px}`]})}return i})();var Bi=[{path:``,component:(()=>{class i$2{apiService;formBuilder;translate;form;devices;greenPower=[];constructor(e,n,a){this.apiService=e,this.formBuilder=n,this.translate=a}ngOnInit(){this.form=this.formBuilder.group({devices:this.formBuilder.group({}),permit:this.formBuilder.group({})}),this.apiService.getZDeviceName().subscribe(e=>{this.devices=e}),this.apiService.getRawZgpDevices().pipe(X(()=>ge([]))).subscribe(e=>this.greenPower=(Array.isArray(e)?e:[]).map(i))}static ɵfac=function(n){return new(n||i$2)(He(ate),He(py),He(oo))};static ɵcmp=Zu({type:i$2,selectors:[[`app-device`]],standalone:!1,decls:9,vars:3,consts:[[3,`formGroup`],[3,`devices`,`greenPower`],[`active`,`device`]],template:function(n,a){n&1&&(Ru(0,`form`,0),eI(1,`
  `),eI(2,`
  `),Ru(3,`app-device-by-name`,1),eI(4,`
    `),Ju(5,`app-management-tabs`,2),eI(6,`
  `),Rv(),eI(7,`
`),Rv(),eI(8,`
`)),n&2&&(Pv(`formGroup`,a.form),NC(3),Pv(`devices`,a.devices)(`greenPower`,a.greenPower))},dependencies:[cy,ly,If,rD,yt],encapsulation:2,changeDetection:1})}return i$2})(),data:{title:`device`}}];var wt=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵmod=mi$1({type:i});static ɵinj=Gn({imports:[by.forChild(Bi),by]})}return i})();var On=(()=>{class i{static ɵfac=function(n){return new(n||i)};static ɵmod=mi$1({type:i});static ɵinj=Gn({imports:[wt,bR,kn,bn]})}return i})();export{On as DeviceModule};
import{$ as wR,$r as tp,C as K8,Cr as hi,D as Nc,Dn as Pu,En as PC,Ft as Bv,Gr as rI,Hr as oz,In as TD,J as qo,Kt as GD,L as bf,Mn as Qz,Mr as lL,Nn as RO,On as Pv,Ot as $u,P as Yt,Pn as Rv,Q as tD,Qn as YD,Sn as OO,T as Lu,Vr as oI,Wn as Vz,Wt as ED,Xn as Xz,Yn as Xr,Yt as Gn,Zt as He$1,ar as Zk,br as eo,en as Hz,fi as w,hr as cx,ii as xD,ir as ZJ,j as W8,jn as Qu,kr as jv,kt as AD,ln as Kk,lr as aL,mr as cL,nn as ID,nr as Yu,nt as yo,pi as x,pr as by,qr as rn,qt as GR,rr as Yz,rt as yp,vr as dz,w as Lg,xn as OD,zr as nte}from"./main-74FBOS6Q.js";var Q=[`meter`,`contract`,`energy`,`power`,`status`,`other`];var Be=[[`meter`,/^(ADCO|ADSC|ADC0|PRM|VTIC|Identifiant|Version Firmware|Code date|DateCode|SWBuildID|ModeTIC|LINKY_MODE|ModeElec|UpTime|NowRefresh|PROTOCOL)/i],[`energy`,/^(EA[SI]|ERQ|BBR|EJPH|HCH|BASE|Total$)/],[`power`,/^(SINST|SINTS|SMAX|PAPP|IINST|IRMS|IRM$|RMSCurrent|URMS|UMOY|IMAX|CCA|ADPS|ADIR|PMAX)/],[`status`,/^(MOTDETAT|STGE|RELAIS|ORGANE_COUPURE|ContactSec|MSG|DATE|date_time|PPOT)/i],[`contract`,/^(NGTF|OPTARIF|LTARF|PTEC|NTARF|ISOUSC|PREF|PCOUP|DEMAIN|Demain|Aujourdhui|NJOURF|PJOURF|PPOINTE|DPM|FPM|HHPHC|PEJP)/]];function Ve(e){let l=Be.find(([,i])=>i.test(e));return l?l[0]:`other`}function ye(e){if(e==null)return!0;if(typeof e==`number`)return e===0;if(typeof e==`string`){let l=e.trim();return l===``||l===`Unknown`||/^0+(\.0+)?$/.test(l)}return Array.isArray(e)?e.every(ye):typeof e==`object`?Object.keys(e).length===0:!1}function F(e,l,i){return e==null||e===``||e===`Unknown`?`—`:typeof e==`number`?l===`meter`?String(e):new Intl.NumberFormat(i,{maximumFractionDigits:3}).format(e):Array.isArray(e)?e.map(n=>F(n,l,i)).join(`, `):typeof e==`object`?Object.entries(e).map(([n,o])=>`${n}: ${F(o,l,i)}`).join(`, `):String(e)}function Se(e){return e&&typeof e==`object`&&!Array.isArray(e)?Object.entries(e):null}function we(e,l,i){return e.filter(n=>n.key!==``).map((n,o)=>{let m=Ve(n.key),ne=(l(n.key)??n.key).replace(/\s*:\s*$/,``);return{row:{key:n.key,label:ne,value:n.value,group:m,search:`${ne} ${n.key} ${F(n.value,m,i)}`.toLowerCase()},index:o}}).sort((n,o)=>Q.indexOf(n.row.group)-Q.indexOf(o.row.group)||n.index-o.index).map(({row:n})=>n)}function Te(e,l,i){let n=l.toLowerCase().split(/\s+/).filter(Boolean);return e.filter(o=>(!i||!ye(o.value))&&n.every(m=>o.search.includes(m)))}function Ie(e){return Q.map(l=>({group:l,rows:e.filter(i=>i.group===l)})).filter(l=>l.rows.length>0)}function Y(e){return(e??[]).flatMap(l=>Object.entries(l??{}).map(([i,n])=>({key:i,value:n})))}function Ee(e){return{nwkid:e.Nwkid,name:e.ZDeviceName,summary:[{label:`manufacturer.chameleon.numero_contrat`,value:e.Identifiant},{label:`manufacturer.tic.prm`,value:e[`Point de livraison (PDL, PRM)`]},{label:`manufacturer.chameleon.type_contrat`,value:e[`Type de contrat`]},{label:`manufacturer.chameleon.periode_tarifaire`,value:e[`Période tarifaire en cours`]},{label:`manufacturer.tic.tomorrow_period`,value:e[`Période tarifaire demain`]},{label:`manufacturer.chameleon.puissance_max_contrat`,value:e[`Puissance Max contrat`]},{label:`manufacturer.tic.tic_mode`,value:e.TICMode}],parameters:Y(e.Parameters)}}function Me(e){return{nwkid:e.Nwkid,name:e.ZDeviceName,summary:[{label:`manufacturer.gamma.numero_contrat`,value:e.Identifiant},{label:`manufacturer.gamma.type_contrat`,value:e[`Type de contrat`]},{label:`manufacturer.gamma.periode_tarifaire`,value:e[`Période tarifaire en cours`]},{label:`manufacturer.gamma.puissance_max_contrat`,value:e[`Puissance Max contrat`]},{label:`manufacturer.gamma.tic_mode`,value:e.TICMode},{label:`manufacturer.tic.electric_mode`,value:e[`Mode Electrique`]},{label:`manufacturer.gamma.uptime`,value:e.UpTime}],parameters:Y(e.Parameters)}}function Le(e,...l){for(let i of l){let n=e.find(o=>o.key===i);if(n)return n.value}}function Pe(e){let l=Y(e.Parameters),i=(...m)=>Le(l,...m),n=i(`ISOUSC`),o=i(`PREF`)===void 0&&n!==void 0?{label:`manufacturer.tic.subscribed_current`,value:n}:{label:`manufacturer.tic.subscribed_power`,value:i(`PREF`)};return{nwkid:e.Nwkid,name:e.ZDeviceName,summary:[{label:`manufacturer.tic.meter_address`,value:i(`ADSC`,`ADC0`)},{label:`manufacturer.tic.prm`,value:i(`PRM`)},{label:`manufacturer.tic.contract_type`,value:i(`NGTF`,`OPTARIF`)},{label:`manufacturer.tic.current_period`,value:i(`LTARF`,`PTEC`)},{label:`manufacturer.tic.tomorrow_period`,value:i(`STGE: couleur_demain`,`DEMAIN`)},o,{label:`manufacturer.tic.tic_mode`,value:`manufacturer.zlinky.PROTOCOL_LINKY_`+e[`PROTOCOL Linky`],translateValue:!0}],parameters:l}}var Ue=(e,l)=>({shown:e,total:l});var Ge=(e,l)=>l.label;var He=(e,l)=>l.group;var Ze=(e,l)=>l.key;var ze=(e,l)=>l[0];function We(e,l){if(e&1&&(YD(0),Pu(1,`span`,9),YD(2),Rv(),YD(3,`
        `)),e&2){let i=l.item;Bv(`
          `,i.name,` `),PC(2),Bv(`· `,i.nwkid)}}function Ye(e,l){if(e&1){let i=oz();YD(0,`
      `),Pu(1,`ng-select`,7),aL(2,`translate`),RO(),tp(`ngModelChange`,function(o){Zk(i);let m=OD();return Kk(m.select(o))}),YD(3,`
        `),ED(4,We,4,2,`ng-template`,8),YD(5,`
      `),Rv(),YD(6,`
    `)}if(e&2){let i=OD();PC(),Pv(`placeholder`,Vz(lL(2,7,i.prefix+`.placeholder`)))(`items`,i.devices)(`ngModel`,i.selected)(`clearable`,!1)(`searchable`,!0)(`searchFn`,i.searchDevice),OO()}}function Je(e,l){e&1&&(YD(0,`
      `),Pu(1,`p`,9),YD(2),aL(3,`translate`),Rv(),YD(4,`
    `)),e&2&&(PC(2),jv(lL(3,1,`manufacturer.tic.no_device`)))}function Ke(e,l){if(e&1&&(YD(0,`
          `),Pu(1,`div`,11),YD(2,`
            `),Pu(3,`div`,12),YD(4),Rv(),YD(5,`
            `),Pu(6,`div`,13),YD(7),aL(8,`translate`),Rv(),YD(9,`
          `),Rv(),YD(10,`
        `)),e&2){let i=l.$implicit,n=OD(2);PC(4),jv(n.label(i.label)),PC(2),GD(`text-body-secondary`,n.format(i.value)===`—`),PC(),Bv(`
              `,i.translateValue?lL(8,4,i.value+``):n.format(i.value),`
            `)}}function Xe(e,l){e&1&&(YD(0,`
        `),Pu(1,`p`,24),YD(2),aL(3,`translate`),Rv(),YD(4,`
      `)),e&2&&(PC(2),jv(lL(3,1,`manufacturer.tic.no_match`)))}function qe(e,l){if(e&1&&(YD(0,`
                            `),Pu(1,`li`),YD(2,`
                              `),Pu(3,`span`,9),YD(4),Rv(),YD(5),Rv(),YD(6,`
                          `)),e&2){let i=l.$implicit,n=OD(2).$implicit,o=OD(4);PC(4),jv(i[0]),PC(),Bv(` `,o.format(i[1],n.group),`
                            `)}}function Qe(e,l){e&1&&(YD(0,`
                        `),Pu(1,`ul`,34),YD(2,`
                          `),AD(3,qe,7,2,null,null,ze),Rv(),YD(5,`
                      `)),e&2&&(PC(3),xD(l))}function et(e,l){if(e&1&&YD(0),e&2){let i=OD().$implicit,n=OD(4);Bv(`
                        `,n.format(i.value,i.group),`
                      `)}}function tt(e,l){if(e&1&&(YD(0,`
                  `),Pu(1,`tr`),YD(2,`
                    `),Pu(3,`td`),YD(4),Rv(),YD(5,`
                    `),Pu(6,`td`,32)(7,`code`),YD(8),Rv()(),YD(9,`
                    `),Pu(10,`td`,33),YD(11,`
                      `),ID(12,Qe,6,0)(13,et,1,1),Rv(),YD(14,`
                  `),Rv(),YD(15,`
                `)),e&2){let i,n=l.$implicit,o=OD(4);PC(4),jv(n.label),PC(4),jv(n.key),PC(2),GD(`text-body-secondary`,o.format(n.value,n.group)===`—`),PC(2),TD((i=o.entries(n.value))?12:13,i)}}function it(e,l){if(e&1&&(YD(0,`
              `),Pu(1,`tbody`),YD(2,`
                `),Pu(3,`tr`,30),YD(4,`
                  `),Pu(5,`th`,31),YD(6),aL(7,`translate`),Rv(),YD(8,`
                `),Rv(),YD(9,`
                `),AD(10,tt,16,5,null,null,Ze),Rv(),YD(12,`
            `)),e&2){let i=l.$implicit;PC(6),jv(lL(7,1,`manufacturer.tic.group.`+i.group)),PC(4),xD(i.rows)}}function nt(e,l){if(e&1&&(YD(0,`
        `),Pu(1,`div`,25),YD(2,`
          `),Pu(3,`table`,26),YD(4,`
            `),Pu(5,`thead`),YD(6,`
              `),Pu(7,`tr`),YD(8,`
                `),Pu(9,`th`,27),YD(10),aL(11,`translate`),Rv(),YD(12,`
                `),Pu(13,`th`,28),YD(14),aL(15,`translate`),Rv(),YD(16,`
                `),Pu(17,`th`,29),YD(18),aL(19,`translate`),Rv(),YD(20,`
              `),Rv(),YD(21,`
            `),Rv(),YD(22,`
            `),AD(23,it,13,3,null,null,He),Rv(),YD(25,`
        `),Rv(),YD(26,`
      `)),e&2){let i=OD(2);PC(10),jv(lL(11,3,i.prefix+`.key`)),PC(4),jv(lL(15,5,`manufacturer.tic.code`)),PC(4),jv(lL(19,7,i.prefix+`.value`)),PC(5),xD(i.sections)}}function at(e,l){if(e&1){let i=oz();YD(0,`
      `),Pu(1,`div`,10),YD(2,`
        `),Pu(3,`div`,11),YD(4,`
          `),Pu(5,`div`,12),YD(6),Rv(),YD(7,`
          `),Pu(8,`div`,13),YD(9),Pu(10,`span`,14),YD(11),Rv(),YD(12,`
          `),Rv(),YD(13,`
        `),Rv(),YD(14,`
        `),AD(15,Ke,11,6,null,null,Ge),Rv(),YD(17,`

      `),Pu(18,`div`,15),YD(19,`
        `),Pu(20,`div`,16),YD(21,`
          `),Pu(22,`span`,17),Qu(23,`i`,18),Rv(),YD(24,`
          `),Pu(25,`input`,19),aL(26,`translate`),aL(27,`translate`),RO(),oI(`ngModelChange`,function(o){Zk(i);let m=OD();return Hz(m.search,o)||(m.search=o),Kk(o)}),tp(`ngModelChange`,function(){Zk(i);let o=OD();return Kk(o.applyFilter())}),Rv(),YD(28,`
        `),Rv(),YD(29,`
        `),Pu(30,`div`,20),YD(31,`
          `),Pu(32,`input`,21),RO(),tp(`ngModelChange`,function(o){Zk(i);let m=OD();return Kk(m.setHideEmpty(o))}),Rv(),YD(33,`
          `),Pu(34,`label`,22),YD(35),aL(36,`translate`),Rv(),YD(37,`
        `),Rv(),YD(38,`
        `),Pu(39,`span`,23),YD(40),aL(41,`translate`),Rv(),YD(42,`
      `),Rv(),YD(43,`

      `),ID(44,Xe,5,3)(45,nt,27,9)}if(e&2){let i=OD();PC(6),jv(i.label(`manufacturer.tic.device`)),PC(3),Bv(`
            `,i.selected.name,` `),PC(2),Bv(`· `,i.selected.nwkid),PC(4),xD(i.selected.summary),PC(10),Pv(`placeholder`,Vz(lL(26,11,`manufacturer.tic.search`))),rI(`ngModel`,i.search),Yu(`aria-label`,lL(27,13,`manufacturer.tic.search`)),OO(),PC(7),Pv(`ngModel`,i.hideEmpty),OO(),PC(3),jv(lL(36,15,`manufacturer.tic.hide_empty`)),PC(5),Bv(`
          `,cL(41,17,`manufacturer.tic.count`,Qz(20,Ue,i.shown,i.total)),`
        `),PC(4),TD(i.sections.length===0?44:45)}}var Re=`z4d.tic.hideEmpty`;var k=(()=>{class e{translate;devices=null;prefix=``;loading=!1;refresh=new rn;selected=null;search=``;hideEmpty=localStorage.getItem(Re)!==`0`;sections=[];shown=0;total=0;rows=[];langChange;constructor(i){this.translate=i}ngOnInit(){this.langChange=this.translate.onLangChange.subscribe(()=>this.buildRows())}ngOnChanges(i){if(i.devices){let n=this.devices??[];this.selected=n.find(o=>o.nwkid===this.selected?.nwkid)??(n.length===1?n[0]:null),this.buildRows()}}ngOnDestroy(){this.langChange?.unsubscribe()}searchDevice=(i,n)=>`${n.name} ${n.nwkid}`.toLowerCase().includes(i.toLowerCase());select(i){this.selected=i,this.buildRows()}setHideEmpty(i){this.hideEmpty=i,localStorage.setItem(Re,i?`1`:`0`),this.applyFilter()}applyFilter(){let i=Te(this.rows,this.search,this.hideEmpty);this.sections=Ie(i),this.shown=i.length,this.total=this.rows.length}label(i){return this.translate.instant(i).replace(/\s*:\s*$/,``)}format(i,n=`other`){return F(i,n,this.locale)}entries(i){return Se(i)}get locale(){return this.translate.getCurrentLang()||`en-US`}buildRows(){let i=`${this.prefix}.`;this.rows=we(this.selected?.parameters??[],n=>{let o=this.translate.instant(i+n);return o===i+n?null:o},this.locale),this.applyFilter()}static ɵfac=function(n){return new(n||e)(He$1(eo))};static ɵcmp=$u({type:e,selectors:[[`app-tic-meter`]],inputs:{devices:`devices`,prefix:`prefix`,loading:`loading`},outputs:{refresh:`refresh`},standalone:!1,features:[Xr],decls:25,vars:15,consts:[[1,`card`],[1,`card-header`,`d-flex`,`align-items-center`,`gap-2`],[1,`flex-grow-1`],[`type`,`button`,1,`btn`,`btn-sm`,`btn-outline-primary`,3,`click`,`disabled`],[1,`fas`,`fa-sync-alt`],[1,`card-body`],[1,`text-body-secondary`,`mb-3`,3,`innerHTML`],[`bindLabel`,`name`,1,`tic-picker`,`mb-3`,3,`ngModelChange`,`items`,`ngModel`,`clearable`,`searchable`,`searchFn`,`placeholder`],[`ng-option-tmp`,``],[1,`text-body-secondary`],[1,`row`,`row-cols-1`,`row-cols-sm-2`,`row-cols-lg-3`,`row-cols-xxl-4`,`g-3`,`mb-4`],[1,`col`],[1,`tic-summary-label`],[1,`tic-summary-value`],[1,`text-body-secondary`,`fw-normal`],[1,`d-flex`,`flex-wrap`,`align-items-center`,`gap-3`,`mb-2`],[1,`input-group`,`input-group-sm`,`tic-search`],[1,`input-group-text`],[1,`fas`,`fa-search`],[`type`,`search`,1,`form-control`,3,`ngModelChange`,`ngModel`,`placeholder`],[1,`form-check`,`form-switch`,`mb-0`],[`id`,`tic-hide-empty`,`type`,`checkbox`,`role`,`switch`,1,`form-check-input`,3,`ngModelChange`,`ngModel`],[`for`,`tic-hide-empty`,1,`form-check-label`],[1,`ms-auto`,`small`,`text-body-secondary`],[1,`text-body-secondary`,`mt-3`],[1,`table-responsive`],[1,`table`,`table-sm`,`table-hover`,`align-middle`,`tic-table`],[`scope`,`col`],[`scope`,`col`,1,`d-none`,`d-md-table-cell`],[`scope`,`col`,1,`text-end`],[1,`tic-section`],[`scope`,`rowgroup`,`colspan`,`3`],[1,`d-none`,`d-md-table-cell`],[1,`text-end`,`tic-value`],[1,`list-unstyled`,`mb-0`,`small`]],template:function(n,o){n&1&&(Pu(0,`div`,0),YD(1,`
  `),Pu(2,`div`,1),YD(3,`
    `),Pu(4,`span`,2),YD(5),aL(6,`translate`),Rv(),YD(7,`
    `),Pu(8,`button`,3),tp(`click`,function(){return o.refresh.emit()}),YD(9,`
      `),Qu(10,`i`,4),YD(11),aL(12,`translate`),Rv(),YD(13,`
  `),Rv(),YD(14,`
  `),Pu(15,`div`,5),YD(16,`
    `),Qu(17,`p`,6),aL(18,`translate`),YD(19,`

    `),ID(20,Ye,7,9),ID(21,Je,5,3),ID(22,at,46,23),Rv(),YD(23,`
`),Rv(),YD(24,`
`)),n&2&&(PC(5),jv(lL(6,9,o.prefix+`.header`)),PC(3),Pv(`disabled`,o.loading),PC(2),GD(`fa-spin`,o.loading),PC(),Bv(`
      `,lL(12,11,`manufacturer.tic.refresh`),`
    `),PC(6),Pv(`innerHTML`,lL(18,13,o.prefix+`.subtitle`),GR),PC(3),TD(o.devices&&o.devices.length>1?20:-1),PC(),TD(o.devices&&o.devices.length===0?21:-1),PC(),TD(o.selected?22:-1))},dependencies:[yp,Lg,qo,yo,tD,Lu,ZJ],styles:[`.tic-picker[_ngcontent-%COMP%]{max-width:28rem}.tic-search[_ngcontent-%COMP%]{max-width:22rem}.tic-summary-label[_ngcontent-%COMP%]{font-size:.75rem;text-transform:uppercase;letter-spacing:.04em;color:var(--%NS%bs-secondary-color)}.tic-summary-value[_ngcontent-%COMP%]{font-weight:600;overflow-wrap:anywhere}.tic-table[_ngcontent-%COMP%]   .tic-section[_ngcontent-%COMP%]   th[_ngcontent-%COMP%]{padding-top:1rem;font-size:.8rem;text-transform:uppercase;letter-spacing:.04em;color:var(--%NS%bs-secondary-color);background:transparent}.tic-table[_ngcontent-%COMP%]   .tic-value[_ngcontent-%COMP%]{font-variant-numeric:tabular-nums;white-space:nowrap}.tic-table[_ngcontent-%COMP%]   code[_ngcontent-%COMP%]{color:var(--%NS%bs-secondary-color)}`],changeDetection:1})}return e})();var ke=(()=>{class e{apiService;devices=null;loading=!1;constructor(i){this.apiService=i}ngOnInit(){this.load()}load(){this.loading=!0,this.apiService.getZlinky().subscribe({next:i=>{this.devices=(i??[]).map(Pe),this.loading=!1},error:()=>this.loading=!1})}static ɵfac=function(n){return new(n||e)(He$1(nte))};static ɵcmp=$u({type:e,selectors:[[`app-manufacturer-zlinky`]],standalone:!1,decls:2,vars:2,consts:[[`prefix`,`manufacturer.zlinky`,3,`refresh`,`devices`,`loading`]],template:function(n,o){n&1&&(Pu(0,`app-tic-meter`,0),tp(`refresh`,function(){return o.load()}),Rv(),YD(1,`
`)),n&2&&Pv(`devices`,o.devices)(`loading`,o.loading)},dependencies:[k],encapsulation:2,changeDetection:1})}return e})();var J=class{IRCode;NwkId;constructor(l,i){this.IRCode=l,this.NwkId=i}};var rt=/^\d{1,4}$/;function De(e){return(e??[]).map(l=>{let i=l.IRCode===null||l.IRCode===void 0?``:String(l.IRCode);return x(w({},l),{IRCode:i,savedIRCode:i})})}function K(e){return e.IRCode.trim()!==e.savedIRCode}function te(e){return rt.test(e.trim())}function ie(e){let l=e.filter(K);return l.length===0||l.some(i=>!te(i.IRCode))?null:l.map(i=>new J(i.IRCode.trim(),i.NwkId))}var ot=()=>[`NwkId`,`Name`,`IEEE`,`Model`,`IRCode`];var lt=()=>[10,25,50];var ct=e=>({count:e});function st(e,l){if(e&1){let i=oz();YD(0,`
      `),Pu(1,`span`,11),YD(2),aL(3,`translate`),Rv(),YD(4,`
      `),Pu(5,`button`,12),tp(`click`,function(){Zk(i);let o=OD();return Kk(o.discard())}),YD(6),aL(7,`translate`),Rv(),YD(8,`
    `)}if(e&2){let i=OD();PC(2),Bv(`
        `,cL(3,3,`manufacturer.casaia.modified`,Yz(8,ct,i.modifiedCount)),`
      `),PC(3),Pv(`disabled`,i.saving),PC(),Bv(`
        `,lL(7,6,`manufacturer.casaia.discard`),`
      `)}}function dt(e,l){if(e&1){let i=oz();YD(0,`
      `),Pu(1,`div`,13),YD(2,`
        `),Pu(3,`span`,14),Qu(4,`i`,15),Rv(),YD(5,`
        `),Pu(6,`input`,16),aL(7,`translate`),tp(`input`,function(o){Zk(i),OD();let m=dz(26);return Kk(m.filterGlobal(o.target.value,`contains`))}),Rv(),YD(8,`
      `),Rv(),YD(9,`
    `)}e&2&&(PC(6),Pv(`placeholder`,Vz(lL(7,2,`manufacturer.casaia.placeholder`))))}function pt(e,l){e&1&&(YD(0,`
        `),Pu(1,`tr`),YD(2,`
          `),Pu(3,`th`,17),YD(4),aL(5,`translate`),Qu(6,`p-sortIcon`,18),YD(7,`
          `),Rv(),YD(8,`
          `),Pu(9,`th`,19),YD(10),aL(11,`translate`),Qu(12,`p-sortIcon`,20),YD(13,`
          `),Rv(),YD(14,`
          `),Pu(15,`th`,21),YD(16),aL(17,`translate`),Qu(18,`p-sortIcon`,22),YD(19,`
          `),Rv(),YD(20,`
          `),Pu(21,`th`,23),YD(22),aL(23,`translate`),Qu(24,`p-sortIcon`,24),YD(25,`
          `),Rv(),YD(26,`
          `),Pu(27,`th`,25),YD(28),aL(29,`translate`),Rv(),YD(30,`
        `),Rv(),YD(31,`
      `)),e&2&&(PC(4),Bv(`
            `,lL(5,5,`manufacturer.casaia.name`)),PC(6),Bv(`
            `,lL(11,7,`manufacturer.casaia.model`)),PC(6),Bv(`
            `,lL(17,9,`manufacturer.casaia.nwkid`)),PC(6),Bv(`
            `,lL(23,11,`manufacturer.casaia.ieee`)),PC(6),jv(lL(29,13,`manufacturer.casaia.ircode`)))}function mt(e,l){if(e&1){let i=oz();YD(0,`
        `),Pu(1,`tr`),YD(2,`
          `),Pu(3,`td`),YD(4),Rv(),YD(5,`
          `),Pu(6,`td`),YD(7),Rv(),YD(8,`
          `),Pu(9,`td`,26)(10,`code`),YD(11),Rv()(),YD(12,`
          `),Pu(13,`td`,27)(14,`code`),YD(15),Rv()(),YD(16,`
          `),Pu(17,`td`,25),YD(18,`
            `),Pu(19,`input`,28),aL(20,`translate`),RO(),oI(`ngModelChange`,function(o){let m=Zk(i).$implicit;return Hz(m.IRCode,o)||(m.IRCode=o),Kk(o)}),tp(`keydown.enter`,function(){Zk(i);let o=OD();return Kk(o.updateCasaiaDevices())}),Rv(),YD(21,`
            `),Pu(22,`div`,29),YD(23),aL(24,`translate`),Rv(),YD(25,`
          `),Rv(),YD(26,`
        `),Rv(),YD(27,`
      `)}if(e&2){let i=l.$implicit,n=OD();PC(4),jv(i.Name),PC(3),jv(i.Model),PC(4),jv(i.NwkId),PC(4),jv(i.IEEE),PC(4),GD(`casaia-modified`,n.isModified(i))(`is-invalid`,n.isModified(i)&&!n.isValidIRCode(i.IRCode)),rI(`ngModel`,i.IRCode),Yu(`aria-label`,lL(20,11,`manufacturer.casaia.ircode`)+` `+i.Name),OO(),PC(4),jv(lL(24,13,`manufacturer.casaia.ircode_invalid`))}}var Oe=(()=>{class e{apiService;toastr;translate;rows=[];saving=!1;isModified=K;isValidIRCode=te;constructor(i,n,o){this.apiService=i,this.toastr=n,this.translate=o}ngOnInit(){this.getCasaiaDevices()}get modifiedCount(){return this.rows.filter(K).length}get canSave(){return!this.saving&&ie(this.rows)!==null}discard(){this.rows.forEach(i=>i.IRCode=i.savedIRCode)}updateCasaiaDevices(){let i=ie(this.rows);i&&(this.saving=!0,this.apiService.putCasiaIrcode(i).subscribe({next:()=>{this.saving=!1,this.getCasaiaDevices(),this.toastr.success(this.translate.instant(`api.global.succes.saved.notify`))},error:()=>this.saving=!1}))}getCasaiaDevices(){this.apiService.getCasiaDevices().subscribe(i=>this.rows=De(i))}static ɵfac=function(n){return new(n||e)(He$1(nte),He$1(cx),He$1(eo))};static ɵcmp=$u({type:e,selectors:[[`app-manufacturer-casaia`]],standalone:!1,decls:36,vars:29,consts:[[`dt1`,``],[1,`card`],[1,`card-header`,`d-flex`,`flex-wrap`,`align-items-center`,`gap-2`],[1,`flex-grow-1`],[`type`,`button`,1,`btn`,`btn-sm`,`btn-primary`,3,`click`,`disabled`],[1,`card-body`],[1,`mb-1`],[1,`small`,`text-body-secondary`,`mb-3`],[`styleClass`,`p-datatable-sm`,`dataKey`,`NwkId`,3,`globalFilterFields`,`rowHover`,`value`,`rows`,`paginator`,`showCurrentPageReport`,`currentPageReportTemplate`,`rowsPerPageOptions`,`scrollable`],[`pTemplate`,`header`],[`pTemplate`,`body`],[1,`small`,`text-body-secondary`],[`type`,`button`,1,`btn`,`btn-sm`,`btn-outline-secondary`,3,`click`,`disabled`],[1,`input-group`,`input-group-sm`,`casaia-search`,`mb-2`],[1,`input-group-text`],[1,`fas`,`fa-search`],[`type`,`search`,1,`form-control`,3,`input`,`placeholder`],[`pSortableColumn`,`Name`],[`field`,`Name`],[`pSortableColumn`,`Model`],[`field`,`Model`],[`pSortableColumn`,`NwkId`,1,`d-none`,`d-md-table-cell`],[`field`,`NwkId`],[`pSortableColumn`,`IEEE`,1,`d-none`,`d-lg-table-cell`],[`field`,`IEEE`],[1,`casaia-ircode`],[1,`d-none`,`d-md-table-cell`],[1,`d-none`,`d-lg-table-cell`],[`type`,`text`,`inputmode`,`numeric`,`maxlength`,`4`,1,`form-control`,`form-control-sm`,3,`ngModelChange`,`keydown.enter`,`ngModel`],[1,`invalid-feedback`]],template:function(n,o){n&1&&(Pu(0,`div`,1),YD(1,`
  `),Pu(2,`div`,2),YD(3,`
    `),Pu(4,`span`,3),YD(5),aL(6,`translate`),Rv(),YD(7,`
    `),ID(8,st,9,10),Pu(9,`button`,4),tp(`click`,function(){return o.updateCasaiaDevices()}),YD(10),aL(11,`translate`),Rv(),YD(12,`
  `),Rv(),YD(13,`
  `),Pu(14,`div`,5),YD(15,`
    `),Pu(16,`p`,6),YD(17),aL(18,`translate`),Rv(),YD(19,`
    `),Pu(20,`p`,7),YD(21),aL(22,`translate`),Rv(),YD(23,`

    `),ID(24,dt,10,4),Pu(25,`p-table`,8,0),aL(27,`translate`),YD(28,`
      `),ED(29,pt,32,15,`ng-template`,9),YD(30,`
      `),ED(31,mt,28,15,`ng-template`,10),YD(32,`
    `),Rv(),YD(33,`
  `),Rv(),YD(34,`
`),Rv(),YD(35,`
`)),n&2&&(PC(5),jv(lL(6,17,`manufacturer.casaia.header`)),PC(3),TD(o.modifiedCount>0?8:-1),PC(),Pv(`disabled`,!o.canSave),PC(),Bv(`
      `,lL(11,19,`manufacturer.casaia.validate.button`),`
    `),PC(7),jv(lL(18,21,`manufacturer.casaia.subtitle`)),PC(4),jv(lL(22,23,`manufacturer.casaia.ircode_hint`)),PC(3),TD(o.rows.length>10?24:-1),PC(),Pv(`currentPageReportTemplate`,Vz(lL(27,25,`TOTAL`)))(`globalFilterFields`,Xz(27,ot))(`rowHover`,!0)(`value`,o.rows)(`rows`,10)(`paginator`,o.rows.length>10)(`showCurrentPageReport`,!0)(`rowsPerPageOptions`,Xz(28,lt))(`scrollable`,!0))},dependencies:[yp,qo,bf,yo,Nc,Yt,W8,K8,ZJ],styles:[`.casaia-search[_ngcontent-%COMP%]{max-width:22rem}.casaia-ircode[_ngcontent-%COMP%]{width:9rem}.casaia-modified[_ngcontent-%COMP%]:not(.is-invalid){border-color:var(--%NS%bs-primary);box-shadow:inset .25rem 0 0 var(--%NS%bs-primary)}code[_ngcontent-%COMP%]{color:var(--%NS%bs-secondary-color)}`],changeDetection:1})}return e})();var Ne=(()=>{class e{apiService;devices=null;loading=!1;constructor(i){this.apiService=i}ngOnInit(){this.load()}load(){this.loading=!0,this.apiService.getGammaTroniqueTicmeter().subscribe({next:i=>{this.devices=(i??[]).map(Me),this.loading=!1},error:()=>this.loading=!1})}static ɵfac=function(n){return new(n||e)(He$1(nte))};static ɵcmp=$u({type:e,selectors:[[`app-manufacturer-gamma`]],standalone:!1,decls:2,vars:2,consts:[[`prefix`,`manufacturer.gamma`,3,`refresh`,`devices`,`loading`]],template:function(n,o){n&1&&(Pu(0,`app-tic-meter`,0),tp(`refresh`,function(){return o.load()}),Rv(),YD(1,`
`)),n&2&&Pv(`devices`,o.devices)(`loading`,o.loading)},dependencies:[k],encapsulation:2,changeDetection:1})}return e})();var Fe=(()=>{class e{apiService;devices=null;loading=!1;constructor(i){this.apiService=i}ngOnInit(){this.load()}load(){this.loading=!0,this.apiService.getChameleonTicmeter().subscribe({next:i=>{this.devices=(i??[]).map(Ee),this.loading=!1},error:()=>this.loading=!1})}static ɵfac=function(n){return new(n||e)(He$1(nte))};static ɵcmp=$u({type:e,selectors:[[`app-manufacturer-chameleon`]],standalone:!1,decls:2,vars:2,consts:[[`prefix`,`manufacturer.chameleon`,3,`refresh`,`devices`,`loading`]],template:function(n,o){n&1&&(Pu(0,`app-tic-meter`,0),tp(`refresh`,function(){return o.load()}),Rv(),YD(1,`
`)),n&2&&Pv(`devices`,o.devices)(`loading`,o.loading)},dependencies:[k],encapsulation:2,changeDetection:1})}return e})();var ut=[{path:`casaia`,component:Oe,data:{title:`manufacturer.casaia`}},{path:`zlinky`,component:ke,data:{title:`manufacturer.zlinky`}},{path:`gamma`,component:Ne,data:{title:`manufacturer.gamma`}},{path:`chameleon`,component:Fe,data:{title:`manufacturer.chameleon`}}];var Ae=(()=>{class e{static ɵfac=function(n){return new(n||e)};static ɵmod=hi({type:e});static ɵinj=Gn({imports:[by.forChild(ut),by]})}return e})();var pi=(()=>{class e{static ɵfac=function(n){return new(n||e)};static ɵmod=hi({type:e});static ɵinj=Gn({imports:[Ae,wR]})}return e})();export{pi as ManufacturerModule};
import{$r as tp,$t as Fv,An as Qu,Ar as jz,B as Zo,D as L8,Er as iI,F as WS,Fn as TD,Gn as Wk,H as bo,J as hR,Jr as sL,Kt as DD,M as Oc,Mr as lz,Mt as AD,Nn as SD,O as Lg,Or as iz,Ot as $k,R as Yt,Rn as UD,Rr as no,Ur as rI,V as bf,Wr as rL,Xr as sx,Yn as Xz,_n as Mv,ai as xC,an as HR,dn as Kz,dr as aL,er as Yr,hn as MO,ir as ZJ,jn as RO,k as Lu,kt as $u,ln as ID,mi as x,mn as Lv,nn as Gn,nr as Yu,on as He$1,or as Zz,ot as yp,pi as w,qn as XD,qr as rn,si as xv,vn as ND,wn as Pu,wr as hi,x as F8,xr as fy,yr as ete,zn as Uz}from"./main-XLLAG56U.js";var Q=[`meter`,`contract`,`energy`,`power`,`status`,`other`];var Be=[[`meter`,/^(ADCO|ADSC|ADC0|PRM|VTIC|Identifiant|Version Firmware|Code date|DateCode|SWBuildID|ModeTIC|LINKY_MODE|ModeElec|UpTime|NowRefresh|PROTOCOL)/i],[`energy`,/^(EA[SI]|ERQ|BBR|EJPH|HCH|BASE|Total$)/],[`power`,/^(SINST|SINTS|SMAX|PAPP|IINST|IRMS|IRM$|RMSCurrent|URMS|UMOY|IMAX|CCA|ADPS|ADIR|PMAX)/],[`status`,/^(MOTDETAT|STGE|RELAIS|ORGANE_COUPURE|ContactSec|MSG|DATE|date_time|PPOT)/i],[`contract`,/^(NGTF|OPTARIF|LTARF|PTEC|NTARF|ISOUSC|PREF|PCOUP|DEMAIN|Demain|Aujourdhui|NJOURF|PJOURF|PPOINTE|DPM|FPM|HHPHC|PEJP)/]];function Ve(e){let l=Be.find(([,i])=>i.test(e));return l?l[0]:`other`}function ye(e){if(e==null)return!0;if(typeof e==`number`)return e===0;if(typeof e==`string`){let l=e.trim();return l===``||l===`Unknown`||/^0+(\.0+)?$/.test(l)}return Array.isArray(e)?e.every(ye):typeof e==`object`?Object.keys(e).length===0:!1}function F(e,l,i){return e==null||e===``||e===`Unknown`?`—`:typeof e==`number`?l===`meter`?String(e):new Intl.NumberFormat(i,{maximumFractionDigits:3}).format(e):Array.isArray(e)?e.map(n=>F(n,l,i)).join(`, `):typeof e==`object`?Object.entries(e).map(([n,o])=>`${n}: ${F(o,l,i)}`).join(`, `):String(e)}function Se(e){return e&&typeof e==`object`&&!Array.isArray(e)?Object.entries(e):null}function we(e,l,i){return e.filter(n=>n.key!==``).map((n,o)=>{let m=Ve(n.key),ne=(l(n.key)??n.key).replace(/\s*:\s*$/,``);return{row:{key:n.key,label:ne,value:n.value,group:m,search:`${ne} ${n.key} ${F(n.value,m,i)}`.toLowerCase()},index:o}}).sort((n,o)=>Q.indexOf(n.row.group)-Q.indexOf(o.row.group)||n.index-o.index).map(({row:n})=>n)}function Te(e,l,i){let n=l.toLowerCase().split(/\s+/).filter(Boolean);return e.filter(o=>(!i||!ye(o.value))&&n.every(m=>o.search.includes(m)))}function Ie(e){return Q.map(l=>({group:l,rows:e.filter(i=>i.group===l)})).filter(l=>l.rows.length>0)}function Y(e){return(e??[]).flatMap(l=>Object.entries(l??{}).map(([i,n])=>({key:i,value:n})))}function Ee(e){return{nwkid:e.Nwkid,name:e.ZDeviceName,summary:[{label:`manufacturer.chameleon.numero_contrat`,value:e.Identifiant},{label:`manufacturer.tic.prm`,value:e[`Point de livraison (PDL, PRM)`]},{label:`manufacturer.chameleon.type_contrat`,value:e[`Type de contrat`]},{label:`manufacturer.chameleon.periode_tarifaire`,value:e[`Période tarifaire en cours`]},{label:`manufacturer.tic.tomorrow_period`,value:e[`Période tarifaire demain`]},{label:`manufacturer.chameleon.puissance_max_contrat`,value:e[`Puissance Max contrat`]},{label:`manufacturer.tic.tic_mode`,value:e.TICMode}],parameters:Y(e.Parameters)}}function Me(e){return{nwkid:e.Nwkid,name:e.ZDeviceName,summary:[{label:`manufacturer.gamma.numero_contrat`,value:e.Identifiant},{label:`manufacturer.gamma.type_contrat`,value:e[`Type de contrat`]},{label:`manufacturer.gamma.periode_tarifaire`,value:e[`Période tarifaire en cours`]},{label:`manufacturer.gamma.puissance_max_contrat`,value:e[`Puissance Max contrat`]},{label:`manufacturer.gamma.tic_mode`,value:e.TICMode},{label:`manufacturer.tic.electric_mode`,value:e[`Mode Electrique`]},{label:`manufacturer.gamma.uptime`,value:e.UpTime}],parameters:Y(e.Parameters)}}function Le(e,...l){for(let i of l){let n=e.find(o=>o.key===i);if(n)return n.value}}function Pe(e){let l=Y(e.Parameters),i=(...m)=>Le(l,...m),n=i(`ISOUSC`),o=i(`PREF`)===void 0&&n!==void 0?{label:`manufacturer.tic.subscribed_current`,value:n}:{label:`manufacturer.tic.subscribed_power`,value:i(`PREF`)};return{nwkid:e.Nwkid,name:e.ZDeviceName,summary:[{label:`manufacturer.tic.meter_address`,value:i(`ADSC`,`ADC0`)},{label:`manufacturer.tic.prm`,value:i(`PRM`)},{label:`manufacturer.tic.contract_type`,value:i(`NGTF`,`OPTARIF`)},{label:`manufacturer.tic.current_period`,value:i(`LTARF`,`PTEC`)},{label:`manufacturer.tic.tomorrow_period`,value:i(`STGE: couleur_demain`,`DEMAIN`)},o,{label:`manufacturer.tic.tic_mode`,value:`manufacturer.zlinky.PROTOCOL_LINKY_`+e[`PROTOCOL Linky`],translateValue:!0}],parameters:l}}var Ue=(e,l)=>({shown:e,total:l});var Ge=(e,l)=>l.label;var He=(e,l)=>l.group;var Ze=(e,l)=>l.key;var ze=(e,l)=>l[0];function We(e,l){if(e&1&&(XD(0),Pu(1,`span`,9),XD(2),Mv(),XD(3,`
        `)),e&2){let i=l.item;Fv(`
          `,i.name,` `),xC(2),Fv(`· `,i.nwkid)}}function Ye(e,l){if(e&1){let i=iz();XD(0,`
      `),Pu(1,`ng-select`,7),rL(2,`translate`),MO(),tp(`ngModelChange`,function(o){Wk(i);let m=ND();return $k(m.select(o))}),XD(3,`
        `),SD(4,We,4,2,`ng-template`,8),XD(5,`
      `),Mv(),XD(6,`
    `)}if(e&2){let i=ND();xC(),xv(`placeholder`,Uz(aL(2,7,i.prefix+`.placeholder`)))(`items`,i.devices)(`ngModel`,i.selected)(`clearable`,!1)(`searchable`,!0)(`searchFn`,i.searchDevice),RO()}}function Je(e,l){e&1&&(XD(0,`
      `),Pu(1,`p`,9),XD(2),rL(3,`translate`),Mv(),XD(4,`
    `)),e&2&&(xC(2),Lv(aL(3,1,`manufacturer.tic.no_device`)))}function Ke(e,l){if(e&1&&(XD(0,`
          `),Pu(1,`div`,11),XD(2,`
            `),Pu(3,`div`,12),XD(4),Mv(),XD(5,`
            `),Pu(6,`div`,13),XD(7),rL(8,`translate`),Mv(),XD(9,`
          `),Mv(),XD(10,`
        `)),e&2){let i=l.$implicit,n=ND(2);xC(4),Lv(n.label(i.label)),xC(2),UD(`text-body-secondary`,n.format(i.value)===`—`),xC(),Fv(`
              `,i.translateValue?aL(8,4,i.value+``):n.format(i.value),`
            `)}}function Xe(e,l){e&1&&(XD(0,`
        `),Pu(1,`p`,24),XD(2),rL(3,`translate`),Mv(),XD(4,`
      `)),e&2&&(xC(2),Lv(aL(3,1,`manufacturer.tic.no_match`)))}function qe(e,l){if(e&1&&(XD(0,`
                            `),Pu(1,`li`),XD(2,`
                              `),Pu(3,`span`,9),XD(4),Mv(),XD(5),Mv(),XD(6,`
                          `)),e&2){let i=l.$implicit,n=ND(2).$implicit,o=ND(4);xC(4),Lv(i[0]),xC(),Fv(` `,o.format(i[1],n.group),`
                            `)}}function Qe(e,l){e&1&&(XD(0,`
                        `),Pu(1,`ul`,34),XD(2,`
                          `),TD(3,qe,7,2,null,null,ze),Mv(),XD(5,`
                      `)),e&2&&(xC(3),AD(l))}function et(e,l){if(e&1&&XD(0),e&2){let i=ND().$implicit,n=ND(4);Fv(`
                        `,n.format(i.value,i.group),`
                      `)}}function tt(e,l){if(e&1&&(XD(0,`
                  `),Pu(1,`tr`),XD(2,`
                    `),Pu(3,`td`),XD(4),Mv(),XD(5,`
                    `),Pu(6,`td`,32)(7,`code`),XD(8),Mv()(),XD(9,`
                    `),Pu(10,`td`,33),XD(11,`
                      `),DD(12,Qe,6,0)(13,et,1,1),Mv(),XD(14,`
                  `),Mv(),XD(15,`
                `)),e&2){let i,n=l.$implicit,o=ND(4);xC(4),Lv(n.label),xC(4),Lv(n.key),xC(2),UD(`text-body-secondary`,o.format(n.value,n.group)===`—`),xC(2),ID((i=o.entries(n.value))?12:13,i)}}function it(e,l){if(e&1&&(XD(0,`
              `),Pu(1,`tbody`),XD(2,`
                `),Pu(3,`tr`,30),XD(4,`
                  `),Pu(5,`th`,31),XD(6),rL(7,`translate`),Mv(),XD(8,`
                `),Mv(),XD(9,`
                `),TD(10,tt,16,5,null,null,Ze),Mv(),XD(12,`
            `)),e&2){let i=l.$implicit;xC(6),Lv(aL(7,1,`manufacturer.tic.group.`+i.group)),xC(4),AD(i.rows)}}function nt(e,l){if(e&1&&(XD(0,`
        `),Pu(1,`div`,25),XD(2,`
          `),Pu(3,`table`,26),XD(4,`
            `),Pu(5,`thead`),XD(6,`
              `),Pu(7,`tr`),XD(8,`
                `),Pu(9,`th`,27),XD(10),rL(11,`translate`),Mv(),XD(12,`
                `),Pu(13,`th`,28),XD(14),rL(15,`translate`),Mv(),XD(16,`
                `),Pu(17,`th`,29),XD(18),rL(19,`translate`),Mv(),XD(20,`
              `),Mv(),XD(21,`
            `),Mv(),XD(22,`
            `),TD(23,it,13,3,null,null,He),Mv(),XD(25,`
        `),Mv(),XD(26,`
      `)),e&2){let i=ND(2);xC(10),Lv(aL(11,3,i.prefix+`.key`)),xC(4),Lv(aL(15,5,`manufacturer.tic.code`)),xC(4),Lv(aL(19,7,i.prefix+`.value`)),xC(5),AD(i.sections)}}function at(e,l){if(e&1){let i=iz();XD(0,`
      `),Pu(1,`div`,10),XD(2,`
        `),Pu(3,`div`,11),XD(4,`
          `),Pu(5,`div`,12),XD(6),Mv(),XD(7,`
          `),Pu(8,`div`,13),XD(9),Pu(10,`span`,14),XD(11),Mv(),XD(12,`
          `),Mv(),XD(13,`
        `),Mv(),XD(14,`
        `),TD(15,Ke,11,6,null,null,Ge),Mv(),XD(17,`

      `),Pu(18,`div`,15),XD(19,`
        `),Pu(20,`div`,16),XD(21,`
          `),Pu(22,`span`,17),Qu(23,`i`,18),Mv(),XD(24,`
          `),Pu(25,`input`,19),rL(26,`translate`),rL(27,`translate`),MO(),rI(`ngModelChange`,function(o){Wk(i);let m=ND();return jz(m.search,o)||(m.search=o),$k(o)}),tp(`ngModelChange`,function(){Wk(i);let o=ND();return $k(o.applyFilter())}),Mv(),XD(28,`
        `),Mv(),XD(29,`
        `),Pu(30,`div`,20),XD(31,`
          `),Pu(32,`input`,21),MO(),tp(`ngModelChange`,function(o){Wk(i);let m=ND();return $k(m.setHideEmpty(o))}),Mv(),XD(33,`
          `),Pu(34,`label`,22),XD(35),rL(36,`translate`),Mv(),XD(37,`
        `),Mv(),XD(38,`
        `),Pu(39,`span`,23),XD(40),rL(41,`translate`),Mv(),XD(42,`
      `),Mv(),XD(43,`

      `),DD(44,Xe,5,3)(45,nt,27,9)}if(e&2){let i=ND();xC(6),Lv(i.label(`manufacturer.tic.device`)),xC(3),Fv(`
            `,i.selected.name,` `),xC(2),Fv(`· `,i.selected.nwkid),xC(4),AD(i.selected.summary),xC(10),xv(`placeholder`,Uz(aL(26,11,`manufacturer.tic.search`))),iI(`ngModel`,i.search),Yu(`aria-label`,aL(27,13,`manufacturer.tic.search`)),RO(),xC(7),xv(`ngModel`,i.hideEmpty),RO(),xC(3),Lv(aL(36,15,`manufacturer.tic.hide_empty`)),xC(5),Fv(`
          `,sL(41,17,`manufacturer.tic.count`,Xz(20,Ue,i.shown,i.total)),`
        `),xC(4),ID(i.sections.length===0?44:45)}}var Re=`z4d.tic.hideEmpty`;var k=(()=>{class e{translate;devices=null;prefix=``;loading=!1;refresh=new rn;selected=null;search=``;hideEmpty=localStorage.getItem(Re)!==`0`;sections=[];shown=0;total=0;rows=[];langChange;constructor(i){this.translate=i}ngOnInit(){this.langChange=this.translate.onLangChange.subscribe(()=>this.buildRows())}ngOnChanges(i){if(i.devices){let n=this.devices??[];this.selected=n.find(o=>o.nwkid===this.selected?.nwkid)??(n.length===1?n[0]:null),this.buildRows()}}ngOnDestroy(){this.langChange?.unsubscribe()}searchDevice=(i,n)=>`${n.name} ${n.nwkid}`.toLowerCase().includes(i.toLowerCase());select(i){this.selected=i,this.buildRows()}setHideEmpty(i){this.hideEmpty=i,localStorage.setItem(Re,i?`1`:`0`),this.applyFilter()}applyFilter(){let i=Te(this.rows,this.search,this.hideEmpty);this.sections=Ie(i),this.shown=i.length,this.total=this.rows.length}label(i){return this.translate.instant(i).replace(/\s*:\s*$/,``)}format(i,n=`other`){return F(i,n,this.locale)}entries(i){return Se(i)}get locale(){return this.translate.getCurrentLang()||`en-US`}buildRows(){let i=`${this.prefix}.`;this.rows=we(this.selected?.parameters??[],n=>{let o=this.translate.instant(i+n);return o===i+n?null:o},this.locale),this.applyFilter()}static ɵfac=function(n){return new(n||e)(He$1(no))};static ɵcmp=$u({type:e,selectors:[[`app-tic-meter`]],inputs:{devices:`devices`,prefix:`prefix`,loading:`loading`},outputs:{refresh:`refresh`},standalone:!1,features:[Yr],decls:25,vars:15,consts:[[1,`card`],[1,`card-header`,`d-flex`,`align-items-center`,`gap-2`],[1,`flex-grow-1`],[`type`,`button`,1,`btn`,`btn-sm`,`btn-outline-primary`,3,`click`,`disabled`],[1,`fas`,`fa-sync-alt`],[1,`card-body`],[1,`text-body-secondary`,`mb-3`,3,`innerHTML`],[`bindLabel`,`name`,1,`tic-picker`,`mb-3`,3,`ngModelChange`,`items`,`ngModel`,`clearable`,`searchable`,`searchFn`,`placeholder`],[`ng-option-tmp`,``],[1,`text-body-secondary`],[1,`row`,`row-cols-1`,`row-cols-sm-2`,`row-cols-lg-3`,`row-cols-xxl-4`,`g-3`,`mb-4`],[1,`col`],[1,`tic-summary-label`],[1,`tic-summary-value`],[1,`text-body-secondary`,`fw-normal`],[1,`d-flex`,`flex-wrap`,`align-items-center`,`gap-3`,`mb-2`],[1,`input-group`,`input-group-sm`,`tic-search`],[1,`input-group-text`],[1,`fas`,`fa-search`],[`type`,`search`,1,`form-control`,3,`ngModelChange`,`ngModel`,`placeholder`],[1,`form-check`,`form-switch`,`mb-0`],[`id`,`tic-hide-empty`,`type`,`checkbox`,`role`,`switch`,1,`form-check-input`,3,`ngModelChange`,`ngModel`],[`for`,`tic-hide-empty`,1,`form-check-label`],[1,`ms-auto`,`small`,`text-body-secondary`],[1,`text-body-secondary`,`mt-3`],[1,`table-responsive`],[1,`table`,`table-sm`,`table-hover`,`align-middle`,`tic-table`],[`scope`,`col`],[`scope`,`col`,1,`d-none`,`d-md-table-cell`],[`scope`,`col`,1,`text-end`],[1,`tic-section`],[`scope`,`rowgroup`,`colspan`,`3`],[1,`d-none`,`d-md-table-cell`],[1,`text-end`,`tic-value`],[1,`list-unstyled`,`mb-0`,`small`]],template:function(n,o){n&1&&(Pu(0,`div`,0),XD(1,`
  `),Pu(2,`div`,1),XD(3,`
    `),Pu(4,`span`,2),XD(5),rL(6,`translate`),Mv(),XD(7,`
    `),Pu(8,`button`,3),tp(`click`,function(){return o.refresh.emit()}),XD(9,`
      `),Qu(10,`i`,4),XD(11),rL(12,`translate`),Mv(),XD(13,`
  `),Mv(),XD(14,`
  `),Pu(15,`div`,5),XD(16,`
    `),Qu(17,`p`,6),rL(18,`translate`),XD(19,`

    `),DD(20,Ye,7,9),DD(21,Je,5,3),DD(22,at,46,23),Mv(),XD(23,`
`),Mv(),XD(24,`
`)),n&2&&(xC(5),Lv(aL(6,9,o.prefix+`.header`)),xC(3),xv(`disabled`,o.loading),xC(2),UD(`fa-spin`,o.loading),xC(),Fv(`
      `,aL(12,11,`manufacturer.tic.refresh`),`
    `),xC(6),xv(`innerHTML`,aL(18,13,o.prefix+`.subtitle`),HR),xC(3),ID(o.devices&&o.devices.length>1?20:-1),xC(),ID(o.devices&&o.devices.length===0?21:-1),xC(),ID(o.selected?22:-1))},dependencies:[yp,Lg,Zo,bo,WS,Lu,ZJ],styles:[`.tic-picker[_ngcontent-%COMP%]{max-width:28rem}.tic-search[_ngcontent-%COMP%]{max-width:22rem}.tic-summary-label[_ngcontent-%COMP%]{font-size:.75rem;text-transform:uppercase;letter-spacing:.04em;color:var(--%NS%bs-secondary-color)}.tic-summary-value[_ngcontent-%COMP%]{font-weight:600;overflow-wrap:anywhere}.tic-table[_ngcontent-%COMP%]   .tic-section[_ngcontent-%COMP%]   th[_ngcontent-%COMP%]{padding-top:1rem;font-size:.8rem;text-transform:uppercase;letter-spacing:.04em;color:var(--%NS%bs-secondary-color);background:transparent}.tic-table[_ngcontent-%COMP%]   .tic-value[_ngcontent-%COMP%]{font-variant-numeric:tabular-nums;white-space:nowrap}.tic-table[_ngcontent-%COMP%]   code[_ngcontent-%COMP%]{color:var(--%NS%bs-secondary-color)}`],changeDetection:1})}return e})();var ke=(()=>{class e{apiService;devices=null;loading=!1;constructor(i){this.apiService=i}ngOnInit(){this.load()}load(){this.loading=!0,this.apiService.getZlinky().subscribe({next:i=>{this.devices=(i??[]).map(Pe),this.loading=!1},error:()=>this.loading=!1})}static ɵfac=function(n){return new(n||e)(He$1(ete))};static ɵcmp=$u({type:e,selectors:[[`app-manufacturer-zlinky`]],standalone:!1,decls:2,vars:2,consts:[[`prefix`,`manufacturer.zlinky`,3,`refresh`,`devices`,`loading`]],template:function(n,o){n&1&&(Pu(0,`app-tic-meter`,0),tp(`refresh`,function(){return o.load()}),Mv(),XD(1,`
`)),n&2&&xv(`devices`,o.devices)(`loading`,o.loading)},dependencies:[k],encapsulation:2,changeDetection:1})}return e})();var J=class{IRCode;NwkId;constructor(l,i){this.IRCode=l,this.NwkId=i}};var rt=/^\d{1,4}$/;function De(e){return(e??[]).map(l=>{let i=l.IRCode===null||l.IRCode===void 0?``:String(l.IRCode);return x(w({},l),{IRCode:i,savedIRCode:i})})}function K(e){return e.IRCode.trim()!==e.savedIRCode}function te(e){return rt.test(e.trim())}function ie(e){let l=e.filter(K);return l.length===0||l.some(i=>!te(i.IRCode))?null:l.map(i=>new J(i.IRCode.trim(),i.NwkId))}var ot=()=>[`NwkId`,`Name`,`IEEE`,`Model`,`IRCode`];var lt=()=>[10,25,50];var ct=e=>({count:e});function st(e,l){if(e&1){let i=iz();XD(0,`
      `),Pu(1,`span`,11),XD(2),rL(3,`translate`),Mv(),XD(4,`
      `),Pu(5,`button`,12),tp(`click`,function(){Wk(i);let o=ND();return $k(o.discard())}),XD(6),rL(7,`translate`),Mv(),XD(8,`
    `)}if(e&2){let i=ND();xC(2),Fv(`
        `,sL(3,3,`manufacturer.casaia.modified`,Kz(8,ct,i.modifiedCount)),`
      `),xC(3),xv(`disabled`,i.saving),xC(),Fv(`
        `,aL(7,6,`manufacturer.casaia.discard`),`
      `)}}function dt(e,l){if(e&1){let i=iz();XD(0,`
      `),Pu(1,`div`,13),XD(2,`
        `),Pu(3,`span`,14),Qu(4,`i`,15),Mv(),XD(5,`
        `),Pu(6,`input`,16),rL(7,`translate`),tp(`input`,function(o){Wk(i),ND();let m=lz(26);return $k(m.filterGlobal(o.target.value,`contains`))}),Mv(),XD(8,`
      `),Mv(),XD(9,`
    `)}e&2&&(xC(6),xv(`placeholder`,Uz(aL(7,2,`manufacturer.casaia.placeholder`))))}function pt(e,l){e&1&&(XD(0,`
        `),Pu(1,`tr`),XD(2,`
          `),Pu(3,`th`,17),XD(4),rL(5,`translate`),Qu(6,`p-sortIcon`,18),XD(7,`
          `),Mv(),XD(8,`
          `),Pu(9,`th`,19),XD(10),rL(11,`translate`),Qu(12,`p-sortIcon`,20),XD(13,`
          `),Mv(),XD(14,`
          `),Pu(15,`th`,21),XD(16),rL(17,`translate`),Qu(18,`p-sortIcon`,22),XD(19,`
          `),Mv(),XD(20,`
          `),Pu(21,`th`,23),XD(22),rL(23,`translate`),Qu(24,`p-sortIcon`,24),XD(25,`
          `),Mv(),XD(26,`
          `),Pu(27,`th`,25),XD(28),rL(29,`translate`),Mv(),XD(30,`
        `),Mv(),XD(31,`
      `)),e&2&&(xC(4),Fv(`
            `,aL(5,5,`manufacturer.casaia.name`)),xC(6),Fv(`
            `,aL(11,7,`manufacturer.casaia.model`)),xC(6),Fv(`
            `,aL(17,9,`manufacturer.casaia.nwkid`)),xC(6),Fv(`
            `,aL(23,11,`manufacturer.casaia.ieee`)),xC(6),Lv(aL(29,13,`manufacturer.casaia.ircode`)))}function mt(e,l){if(e&1){let i=iz();XD(0,`
        `),Pu(1,`tr`),XD(2,`
          `),Pu(3,`td`),XD(4),Mv(),XD(5,`
          `),Pu(6,`td`),XD(7),Mv(),XD(8,`
          `),Pu(9,`td`,26)(10,`code`),XD(11),Mv()(),XD(12,`
          `),Pu(13,`td`,27)(14,`code`),XD(15),Mv()(),XD(16,`
          `),Pu(17,`td`,25),XD(18,`
            `),Pu(19,`input`,28),rL(20,`translate`),MO(),rI(`ngModelChange`,function(o){let m=Wk(i).$implicit;return jz(m.IRCode,o)||(m.IRCode=o),$k(o)}),tp(`keydown.enter`,function(){Wk(i);let o=ND();return $k(o.updateCasaiaDevices())}),Mv(),XD(21,`
            `),Pu(22,`div`,29),XD(23),rL(24,`translate`),Mv(),XD(25,`
          `),Mv(),XD(26,`
        `),Mv(),XD(27,`
      `)}if(e&2){let i=l.$implicit,n=ND();xC(4),Lv(i.Name),xC(3),Lv(i.Model),xC(4),Lv(i.NwkId),xC(4),Lv(i.IEEE),xC(4),UD(`casaia-modified`,n.isModified(i))(`is-invalid`,n.isModified(i)&&!n.isValidIRCode(i.IRCode)),iI(`ngModel`,i.IRCode),Yu(`aria-label`,aL(20,11,`manufacturer.casaia.ircode`)+` `+i.Name),RO(),xC(4),Lv(aL(24,13,`manufacturer.casaia.ircode_invalid`))}}var Oe=(()=>{class e{apiService;toastr;translate;rows=[];saving=!1;isModified=K;isValidIRCode=te;constructor(i,n,o){this.apiService=i,this.toastr=n,this.translate=o}ngOnInit(){this.getCasaiaDevices()}get modifiedCount(){return this.rows.filter(K).length}get canSave(){return!this.saving&&ie(this.rows)!==null}discard(){this.rows.forEach(i=>i.IRCode=i.savedIRCode)}updateCasaiaDevices(){let i=ie(this.rows);i&&(this.saving=!0,this.apiService.putCasiaIrcode(i).subscribe({next:()=>{this.saving=!1,this.getCasaiaDevices(),this.toastr.success(this.translate.instant(`api.global.succes.saved.notify`))},error:()=>this.saving=!1}))}getCasaiaDevices(){this.apiService.getCasiaDevices().subscribe(i=>this.rows=De(i))}static ɵfac=function(n){return new(n||e)(He$1(ete),He$1(sx),He$1(no))};static ɵcmp=$u({type:e,selectors:[[`app-manufacturer-casaia`]],standalone:!1,decls:36,vars:29,consts:[[`dt1`,``],[1,`card`],[1,`card-header`,`d-flex`,`flex-wrap`,`align-items-center`,`gap-2`],[1,`flex-grow-1`],[`type`,`button`,1,`btn`,`btn-sm`,`btn-primary`,3,`click`,`disabled`],[1,`card-body`],[1,`mb-1`],[1,`small`,`text-body-secondary`,`mb-3`],[`styleClass`,`p-datatable-sm`,`dataKey`,`NwkId`,3,`globalFilterFields`,`rowHover`,`value`,`rows`,`paginator`,`showCurrentPageReport`,`currentPageReportTemplate`,`rowsPerPageOptions`,`scrollable`],[`pTemplate`,`header`],[`pTemplate`,`body`],[1,`small`,`text-body-secondary`],[`type`,`button`,1,`btn`,`btn-sm`,`btn-outline-secondary`,3,`click`,`disabled`],[1,`input-group`,`input-group-sm`,`casaia-search`,`mb-2`],[1,`input-group-text`],[1,`fas`,`fa-search`],[`type`,`search`,1,`form-control`,3,`input`,`placeholder`],[`pSortableColumn`,`Name`],[`field`,`Name`],[`pSortableColumn`,`Model`],[`field`,`Model`],[`pSortableColumn`,`NwkId`,1,`d-none`,`d-md-table-cell`],[`field`,`NwkId`],[`pSortableColumn`,`IEEE`,1,`d-none`,`d-lg-table-cell`],[`field`,`IEEE`],[1,`casaia-ircode`],[1,`d-none`,`d-md-table-cell`],[1,`d-none`,`d-lg-table-cell`],[`type`,`text`,`inputmode`,`numeric`,`maxlength`,`4`,1,`form-control`,`form-control-sm`,3,`ngModelChange`,`keydown.enter`,`ngModel`],[1,`invalid-feedback`]],template:function(n,o){n&1&&(Pu(0,`div`,1),XD(1,`
  `),Pu(2,`div`,2),XD(3,`
    `),Pu(4,`span`,3),XD(5),rL(6,`translate`),Mv(),XD(7,`
    `),DD(8,st,9,10),Pu(9,`button`,4),tp(`click`,function(){return o.updateCasaiaDevices()}),XD(10),rL(11,`translate`),Mv(),XD(12,`
  `),Mv(),XD(13,`
  `),Pu(14,`div`,5),XD(15,`
    `),Pu(16,`p`,6),XD(17),rL(18,`translate`),Mv(),XD(19,`
    `),Pu(20,`p`,7),XD(21),rL(22,`translate`),Mv(),XD(23,`

    `),DD(24,dt,10,4),Pu(25,`p-table`,8,0),rL(27,`translate`),XD(28,`
      `),SD(29,pt,32,15,`ng-template`,9),XD(30,`
      `),SD(31,mt,28,15,`ng-template`,10),XD(32,`
    `),Mv(),XD(33,`
  `),Mv(),XD(34,`
`),Mv(),XD(35,`
`)),n&2&&(xC(5),Lv(aL(6,17,`manufacturer.casaia.header`)),xC(3),ID(o.modifiedCount>0?8:-1),xC(),xv(`disabled`,!o.canSave),xC(),Fv(`
      `,aL(11,19,`manufacturer.casaia.validate.button`),`
    `),xC(7),Lv(aL(18,21,`manufacturer.casaia.subtitle`)),xC(4),Lv(aL(22,23,`manufacturer.casaia.ircode_hint`)),xC(3),ID(o.rows.length>10?24:-1),xC(),xv(`currentPageReportTemplate`,Uz(aL(27,25,`TOTAL`)))(`globalFilterFields`,Zz(27,ot))(`rowHover`,!0)(`value`,o.rows)(`rows`,10)(`paginator`,o.rows.length>10)(`showCurrentPageReport`,!0)(`rowsPerPageOptions`,Zz(28,lt))(`scrollable`,!0))},dependencies:[yp,Zo,bf,bo,Oc,Yt,F8,L8,ZJ],styles:[`.casaia-search[_ngcontent-%COMP%]{max-width:22rem}.casaia-ircode[_ngcontent-%COMP%]{width:9rem}.casaia-modified[_ngcontent-%COMP%]:not(.is-invalid){border-color:var(--%NS%bs-primary);box-shadow:inset .25rem 0 0 var(--%NS%bs-primary)}code[_ngcontent-%COMP%]{color:var(--%NS%bs-secondary-color)}`],changeDetection:1})}return e})();var Ne=(()=>{class e{apiService;devices=null;loading=!1;constructor(i){this.apiService=i}ngOnInit(){this.load()}load(){this.loading=!0,this.apiService.getGammaTroniqueTicmeter().subscribe({next:i=>{this.devices=(i??[]).map(Me),this.loading=!1},error:()=>this.loading=!1})}static ɵfac=function(n){return new(n||e)(He$1(ete))};static ɵcmp=$u({type:e,selectors:[[`app-manufacturer-gamma`]],standalone:!1,decls:2,vars:2,consts:[[`prefix`,`manufacturer.gamma`,3,`refresh`,`devices`,`loading`]],template:function(n,o){n&1&&(Pu(0,`app-tic-meter`,0),tp(`refresh`,function(){return o.load()}),Mv(),XD(1,`
`)),n&2&&xv(`devices`,o.devices)(`loading`,o.loading)},dependencies:[k],encapsulation:2,changeDetection:1})}return e})();var Fe=(()=>{class e{apiService;devices=null;loading=!1;constructor(i){this.apiService=i}ngOnInit(){this.load()}load(){this.loading=!0,this.apiService.getChameleonTicmeter().subscribe({next:i=>{this.devices=(i??[]).map(Ee),this.loading=!1},error:()=>this.loading=!1})}static ɵfac=function(n){return new(n||e)(He$1(ete))};static ɵcmp=$u({type:e,selectors:[[`app-manufacturer-chameleon`]],standalone:!1,decls:2,vars:2,consts:[[`prefix`,`manufacturer.chameleon`,3,`refresh`,`devices`,`loading`]],template:function(n,o){n&1&&(Pu(0,`app-tic-meter`,0),tp(`refresh`,function(){return o.load()}),Mv(),XD(1,`
`)),n&2&&xv(`devices`,o.devices)(`loading`,o.loading)},dependencies:[k],encapsulation:2,changeDetection:1})}return e})();var ut=[{path:`casaia`,component:Oe,data:{title:`manufacturer.casaia`}},{path:`zlinky`,component:ke,data:{title:`manufacturer.zlinky`}},{path:`gamma`,component:Ne,data:{title:`manufacturer.gamma`}},{path:`chameleon`,component:Fe,data:{title:`manufacturer.chameleon`}}];var Ae=(()=>{class e{static ɵfac=function(n){return new(n||e)};static ɵmod=hi({type:e});static ɵinj=Gn({imports:[fy.forChild(ut),fy]})}return e})();var pi=(()=>{class e{static ɵfac=function(n){return new(n||e)};static ɵmod=hi({type:e});static ɵinj=Gn({imports:[Ae,hR]})}return e})();export{pi as ManufacturerModule};
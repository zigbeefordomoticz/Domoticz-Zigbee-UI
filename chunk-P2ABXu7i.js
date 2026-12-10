import{$ as tD,At as AD,Dn as RO,Dt as $u,E as Lu,En as Qu,Er as iz,Et as $k,F as Yt,Gr as rn,Hn as WJ,Hr as rI,Ht as DD,In as UD,Jr as sx,Jt as Fv,Kn as XD,Kr as sL,Ln as Uz,M as W8,Mn as TD,O as Nc,Or as jv,R as bf,Sn as Pv,T as Lg,Ur as rL,Xn as Xz,Y as qo,Zr as tp,Zt as Gn,_r as ete,an as ID,cn as Kz,dn as MC,ei as vy,en as HR,et as wR,fi as w,fn as MO,gr as eo,hn as ND,ir as Zz,it as yp,jr as lz,kn as SD,kr as jz,lr as aL,mn as Mv,pi as x,rr as Zk,rt as yo,sn as Kr,tn as He$1,tr as Yu,w as K8,wr as iI,xn as Pu,xr as hi}from"./main-URA37WGX.js";var Q=[`meter`,`contract`,`energy`,`power`,`status`,`other`];var Be=[[`meter`,/^(ADCO|ADSC|ADC0|PRM|VTIC|Identifiant|Version Firmware|Code date|DateCode|SWBuildID|ModeTIC|LINKY_MODE|ModeElec|UpTime|NowRefresh|PROTOCOL)/i],[`energy`,/^(EA[SI]|ERQ|BBR|EJPH|HCH|BASE|Total$)/],[`power`,/^(SINST|SINTS|SMAX|PAPP|IINST|IRMS|IRM$|RMSCurrent|URMS|UMOY|IMAX|CCA|ADPS|ADIR|PMAX)/],[`status`,/^(MOTDETAT|STGE|RELAIS|ORGANE_COUPURE|ContactSec|MSG|DATE|date_time|PPOT)/i],[`contract`,/^(NGTF|OPTARIF|LTARF|PTEC|NTARF|ISOUSC|PREF|PCOUP|DEMAIN|Demain|Aujourdhui|NJOURF|PJOURF|PPOINTE|DPM|FPM|HHPHC|PEJP)/]];function Ve(e){let l=Be.find(([,i])=>i.test(e));return l?l[0]:`other`}function ye(e){if(e==null)return!0;if(typeof e==`number`)return e===0;if(typeof e==`string`){let l=e.trim();return l===``||l===`Unknown`||/^0+(\.0+)?$/.test(l)}return Array.isArray(e)?e.every(ye):typeof e==`object`?Object.keys(e).length===0:!1}function F(e,l,i){return e==null||e===``||e===`Unknown`?`—`:typeof e==`number`?l===`meter`?String(e):new Intl.NumberFormat(i,{maximumFractionDigits:3}).format(e):Array.isArray(e)?e.map(n=>F(n,l,i)).join(`, `):typeof e==`object`?Object.entries(e).map(([n,o])=>`${n}: ${F(o,l,i)}`).join(`, `):String(e)}function Se(e){return e&&typeof e==`object`&&!Array.isArray(e)?Object.entries(e):null}function we(e,l,i){return e.filter(n=>n.key!==``).map((n,o)=>{let m=Ve(n.key),ne=(l(n.key)??n.key).replace(/\s*:\s*$/,``);return{row:{key:n.key,label:ne,value:n.value,group:m,search:`${ne} ${n.key} ${F(n.value,m,i)}`.toLowerCase()},index:o}}).sort((n,o)=>Q.indexOf(n.row.group)-Q.indexOf(o.row.group)||n.index-o.index).map(({row:n})=>n)}function Te(e,l,i){let n=l.toLowerCase().split(/\s+/).filter(Boolean);return e.filter(o=>(!i||!ye(o.value))&&n.every(m=>o.search.includes(m)))}function Ie(e){return Q.map(l=>({group:l,rows:e.filter(i=>i.group===l)})).filter(l=>l.rows.length>0)}function Y(e){return(e??[]).flatMap(l=>Object.entries(l??{}).map(([i,n])=>({key:i,value:n})))}function Ee(e){return{nwkid:e.Nwkid,name:e.ZDeviceName,summary:[{label:`manufacturer.chameleon.numero_contrat`,value:e.Identifiant},{label:`manufacturer.tic.prm`,value:e[`Point de livraison (PDL, PRM)`]},{label:`manufacturer.chameleon.type_contrat`,value:e[`Type de contrat`]},{label:`manufacturer.chameleon.periode_tarifaire`,value:e[`Période tarifaire en cours`]},{label:`manufacturer.tic.tomorrow_period`,value:e[`Période tarifaire demain`]},{label:`manufacturer.chameleon.puissance_max_contrat`,value:e[`Puissance Max contrat`]},{label:`manufacturer.tic.tic_mode`,value:e.TICMode}],parameters:Y(e.Parameters)}}function Me(e){return{nwkid:e.Nwkid,name:e.ZDeviceName,summary:[{label:`manufacturer.gamma.numero_contrat`,value:e.Identifiant},{label:`manufacturer.gamma.type_contrat`,value:e[`Type de contrat`]},{label:`manufacturer.gamma.periode_tarifaire`,value:e[`Période tarifaire en cours`]},{label:`manufacturer.gamma.puissance_max_contrat`,value:e[`Puissance Max contrat`]},{label:`manufacturer.gamma.tic_mode`,value:e.TICMode},{label:`manufacturer.tic.electric_mode`,value:e[`Mode Electrique`]},{label:`manufacturer.gamma.uptime`,value:e.UpTime}],parameters:Y(e.Parameters)}}function Le(e,...l){for(let i of l){let n=e.find(o=>o.key===i);if(n)return n.value}}function Pe(e){let l=Y(e.Parameters),i=(...m)=>Le(l,...m),n=i(`ISOUSC`),o=i(`PREF`)===void 0&&n!==void 0?{label:`manufacturer.tic.subscribed_current`,value:n}:{label:`manufacturer.tic.subscribed_power`,value:i(`PREF`)};return{nwkid:e.Nwkid,name:e.ZDeviceName,summary:[{label:`manufacturer.tic.meter_address`,value:i(`ADSC`,`ADC0`)},{label:`manufacturer.tic.prm`,value:i(`PRM`)},{label:`manufacturer.tic.contract_type`,value:i(`NGTF`,`OPTARIF`)},{label:`manufacturer.tic.current_period`,value:i(`LTARF`,`PTEC`)},{label:`manufacturer.tic.tomorrow_period`,value:i(`STGE: couleur_demain`,`DEMAIN`)},o,{label:`manufacturer.tic.tic_mode`,value:`manufacturer.zlinky.PROTOCOL_LINKY_`+e[`PROTOCOL Linky`],translateValue:!0}],parameters:l}}var Ue=(e,l)=>({shown:e,total:l});var Ge=(e,l)=>l.label;var He=(e,l)=>l.group;var Ze=(e,l)=>l.key;var ze=(e,l)=>l[0];function We(e,l){if(e&1&&(XD(0),Pu(1,`span`,9),XD(2),Pv(),XD(3,`
        `)),e&2){let i=l.item;jv(`
          `,i.name,` `),MC(2),jv(`· `,i.nwkid)}}function Ye(e,l){if(e&1){let i=iz();XD(0,`
      `),Pu(1,`ng-select`,7),rL(2,`translate`),MO(),tp(`ngModelChange`,function(o){$k(i);let m=ND();return Zk(m.select(o))}),XD(3,`
        `),SD(4,We,4,2,`ng-template`,8),XD(5,`
      `),Pv(),XD(6,`
    `)}if(e&2){let i=ND();MC(),Mv(`placeholder`,Uz(aL(2,7,i.prefix+`.placeholder`)))(`items`,i.devices)(`ngModel`,i.selected)(`clearable`,!1)(`searchable`,!0)(`searchFn`,i.searchDevice),RO()}}function Je(e,l){e&1&&(XD(0,`
      `),Pu(1,`p`,9),XD(2),rL(3,`translate`),Pv(),XD(4,`
    `)),e&2&&(MC(2),Fv(aL(3,1,`manufacturer.tic.no_device`)))}function Ke(e,l){if(e&1&&(XD(0,`
          `),Pu(1,`div`,11),XD(2,`
            `),Pu(3,`div`,12),XD(4),Pv(),XD(5,`
            `),Pu(6,`div`,13),XD(7),rL(8,`translate`),Pv(),XD(9,`
          `),Pv(),XD(10,`
        `)),e&2){let i=l.$implicit,n=ND(2);MC(4),Fv(n.label(i.label)),MC(2),UD(`text-body-secondary`,n.format(i.value)===`—`),MC(),jv(`
              `,i.translateValue?aL(8,4,i.value+``):n.format(i.value),`
            `)}}function Xe(e,l){e&1&&(XD(0,`
        `),Pu(1,`p`,24),XD(2),rL(3,`translate`),Pv(),XD(4,`
      `)),e&2&&(MC(2),Fv(aL(3,1,`manufacturer.tic.no_match`)))}function qe(e,l){if(e&1&&(XD(0,`
                            `),Pu(1,`li`),XD(2,`
                              `),Pu(3,`span`,9),XD(4),Pv(),XD(5),Pv(),XD(6,`
                          `)),e&2){let i=l.$implicit,n=ND(2).$implicit,o=ND(4);MC(4),Fv(i[0]),MC(),jv(` `,o.format(i[1],n.group),`
                            `)}}function Qe(e,l){e&1&&(XD(0,`
                        `),Pu(1,`ul`,34),XD(2,`
                          `),TD(3,qe,7,2,null,null,ze),Pv(),XD(5,`
                      `)),e&2&&(MC(3),AD(l))}function et(e,l){if(e&1&&XD(0),e&2){let i=ND().$implicit,n=ND(4);jv(`
                        `,n.format(i.value,i.group),`
                      `)}}function tt(e,l){if(e&1&&(XD(0,`
                  `),Pu(1,`tr`),XD(2,`
                    `),Pu(3,`td`),XD(4),Pv(),XD(5,`
                    `),Pu(6,`td`,32)(7,`code`),XD(8),Pv()(),XD(9,`
                    `),Pu(10,`td`,33),XD(11,`
                      `),DD(12,Qe,6,0)(13,et,1,1),Pv(),XD(14,`
                  `),Pv(),XD(15,`
                `)),e&2){let i,n=l.$implicit,o=ND(4);MC(4),Fv(n.label),MC(4),Fv(n.key),MC(2),UD(`text-body-secondary`,o.format(n.value,n.group)===`—`),MC(2),ID((i=o.entries(n.value))?12:13,i)}}function it(e,l){if(e&1&&(XD(0,`
              `),Pu(1,`tbody`),XD(2,`
                `),Pu(3,`tr`,30),XD(4,`
                  `),Pu(5,`th`,31),XD(6),rL(7,`translate`),Pv(),XD(8,`
                `),Pv(),XD(9,`
                `),TD(10,tt,16,5,null,null,Ze),Pv(),XD(12,`
            `)),e&2){let i=l.$implicit;MC(6),Fv(aL(7,1,`manufacturer.tic.group.`+i.group)),MC(4),AD(i.rows)}}function nt(e,l){if(e&1&&(XD(0,`
        `),Pu(1,`div`,25),XD(2,`
          `),Pu(3,`table`,26),XD(4,`
            `),Pu(5,`thead`),XD(6,`
              `),Pu(7,`tr`),XD(8,`
                `),Pu(9,`th`,27),XD(10),rL(11,`translate`),Pv(),XD(12,`
                `),Pu(13,`th`,28),XD(14),rL(15,`translate`),Pv(),XD(16,`
                `),Pu(17,`th`,29),XD(18),rL(19,`translate`),Pv(),XD(20,`
              `),Pv(),XD(21,`
            `),Pv(),XD(22,`
            `),TD(23,it,13,3,null,null,He),Pv(),XD(25,`
        `),Pv(),XD(26,`
      `)),e&2){let i=ND(2);MC(10),Fv(aL(11,3,i.prefix+`.key`)),MC(4),Fv(aL(15,5,`manufacturer.tic.code`)),MC(4),Fv(aL(19,7,i.prefix+`.value`)),MC(5),AD(i.sections)}}function at(e,l){if(e&1){let i=iz();XD(0,`
      `),Pu(1,`div`,10),XD(2,`
        `),Pu(3,`div`,11),XD(4,`
          `),Pu(5,`div`,12),XD(6),Pv(),XD(7,`
          `),Pu(8,`div`,13),XD(9),Pu(10,`span`,14),XD(11),Pv(),XD(12,`
          `),Pv(),XD(13,`
        `),Pv(),XD(14,`
        `),TD(15,Ke,11,6,null,null,Ge),Pv(),XD(17,`

      `),Pu(18,`div`,15),XD(19,`
        `),Pu(20,`div`,16),XD(21,`
          `),Pu(22,`span`,17),Qu(23,`i`,18),Pv(),XD(24,`
          `),Pu(25,`input`,19),rL(26,`translate`),rL(27,`translate`),MO(),rI(`ngModelChange`,function(o){$k(i);let m=ND();return jz(m.search,o)||(m.search=o),Zk(o)}),tp(`ngModelChange`,function(){$k(i);let o=ND();return Zk(o.applyFilter())}),Pv(),XD(28,`
        `),Pv(),XD(29,`
        `),Pu(30,`div`,20),XD(31,`
          `),Pu(32,`input`,21),MO(),tp(`ngModelChange`,function(o){$k(i);let m=ND();return Zk(m.setHideEmpty(o))}),Pv(),XD(33,`
          `),Pu(34,`label`,22),XD(35),rL(36,`translate`),Pv(),XD(37,`
        `),Pv(),XD(38,`
        `),Pu(39,`span`,23),XD(40),rL(41,`translate`),Pv(),XD(42,`
      `),Pv(),XD(43,`

      `),DD(44,Xe,5,3)(45,nt,27,9)}if(e&2){let i=ND();MC(6),Fv(i.label(`manufacturer.tic.device`)),MC(3),jv(`
            `,i.selected.name,` `),MC(2),jv(`· `,i.selected.nwkid),MC(4),AD(i.selected.summary),MC(10),Mv(`placeholder`,Uz(aL(26,11,`manufacturer.tic.search`))),iI(`ngModel`,i.search),Yu(`aria-label`,aL(27,13,`manufacturer.tic.search`)),RO(),MC(7),Mv(`ngModel`,i.hideEmpty),RO(),MC(3),Fv(aL(36,15,`manufacturer.tic.hide_empty`)),MC(5),jv(`
          `,sL(41,17,`manufacturer.tic.count`,Xz(20,Ue,i.shown,i.total)),`
        `),MC(4),ID(i.sections.length===0?44:45)}}var Re=`z4d.tic.hideEmpty`;var k=(()=>{class e{translate;devices=null;prefix=``;loading=!1;refresh=new rn;selected=null;search=``;hideEmpty=localStorage.getItem(Re)!==`0`;sections=[];shown=0;total=0;rows=[];langChange;constructor(i){this.translate=i}ngOnInit(){this.langChange=this.translate.onLangChange.subscribe(()=>this.buildRows())}ngOnChanges(i){if(i.devices){let n=this.devices??[];this.selected=n.find(o=>o.nwkid===this.selected?.nwkid)??(n.length===1?n[0]:null),this.buildRows()}}ngOnDestroy(){this.langChange?.unsubscribe()}searchDevice=(i,n)=>`${n.name} ${n.nwkid}`.toLowerCase().includes(i.toLowerCase());select(i){this.selected=i,this.buildRows()}setHideEmpty(i){this.hideEmpty=i,localStorage.setItem(Re,i?`1`:`0`),this.applyFilter()}applyFilter(){let i=Te(this.rows,this.search,this.hideEmpty);this.sections=Ie(i),this.shown=i.length,this.total=this.rows.length}label(i){return this.translate.instant(i).replace(/\s*:\s*$/,``)}format(i,n=`other`){return F(i,n,this.locale)}entries(i){return Se(i)}get locale(){return this.translate.getCurrentLang()||`en-US`}buildRows(){let i=`${this.prefix}.`;this.rows=we(this.selected?.parameters??[],n=>{let o=this.translate.instant(i+n);return o===i+n?null:o},this.locale),this.applyFilter()}static ɵfac=function(n){return new(n||e)(He$1(eo))};static ɵcmp=$u({type:e,selectors:[[`app-tic-meter`]],inputs:{devices:`devices`,prefix:`prefix`,loading:`loading`},outputs:{refresh:`refresh`},standalone:!1,features:[Kr],decls:25,vars:15,consts:[[1,`card`],[1,`card-header`,`d-flex`,`align-items-center`,`gap-2`],[1,`flex-grow-1`],[`type`,`button`,1,`btn`,`btn-sm`,`btn-outline-primary`,3,`click`,`disabled`],[1,`fas`,`fa-sync-alt`],[1,`card-body`],[1,`text-body-secondary`,`mb-3`,3,`innerHTML`],[`bindLabel`,`name`,1,`tic-picker`,`mb-3`,3,`ngModelChange`,`items`,`ngModel`,`clearable`,`searchable`,`searchFn`,`placeholder`],[`ng-option-tmp`,``],[1,`text-body-secondary`],[1,`row`,`row-cols-1`,`row-cols-sm-2`,`row-cols-lg-3`,`row-cols-xxl-4`,`g-3`,`mb-4`],[1,`col`],[1,`tic-summary-label`],[1,`tic-summary-value`],[1,`text-body-secondary`,`fw-normal`],[1,`d-flex`,`flex-wrap`,`align-items-center`,`gap-3`,`mb-2`],[1,`input-group`,`input-group-sm`,`tic-search`],[1,`input-group-text`],[1,`fas`,`fa-search`],[`type`,`search`,1,`form-control`,3,`ngModelChange`,`ngModel`,`placeholder`],[1,`form-check`,`form-switch`,`mb-0`],[`id`,`tic-hide-empty`,`type`,`checkbox`,`role`,`switch`,1,`form-check-input`,3,`ngModelChange`,`ngModel`],[`for`,`tic-hide-empty`,1,`form-check-label`],[1,`ms-auto`,`small`,`text-body-secondary`],[1,`text-body-secondary`,`mt-3`],[1,`table-responsive`],[1,`table`,`table-sm`,`table-hover`,`align-middle`,`tic-table`],[`scope`,`col`],[`scope`,`col`,1,`d-none`,`d-md-table-cell`],[`scope`,`col`,1,`text-end`],[1,`tic-section`],[`scope`,`rowgroup`,`colspan`,`3`],[1,`d-none`,`d-md-table-cell`],[1,`text-end`,`tic-value`],[1,`list-unstyled`,`mb-0`,`small`]],template:function(n,o){n&1&&(Pu(0,`div`,0),XD(1,`
  `),Pu(2,`div`,1),XD(3,`
    `),Pu(4,`span`,2),XD(5),rL(6,`translate`),Pv(),XD(7,`
    `),Pu(8,`button`,3),tp(`click`,function(){return o.refresh.emit()}),XD(9,`
      `),Qu(10,`i`,4),XD(11),rL(12,`translate`),Pv(),XD(13,`
  `),Pv(),XD(14,`
  `),Pu(15,`div`,5),XD(16,`
    `),Qu(17,`p`,6),rL(18,`translate`),XD(19,`

    `),DD(20,Ye,7,9),DD(21,Je,5,3),DD(22,at,46,23),Pv(),XD(23,`
`),Pv(),XD(24,`
`)),n&2&&(MC(5),Fv(aL(6,9,o.prefix+`.header`)),MC(3),Mv(`disabled`,o.loading),MC(2),UD(`fa-spin`,o.loading),MC(),jv(`
      `,aL(12,11,`manufacturer.tic.refresh`),`
    `),MC(6),Mv(`innerHTML`,aL(18,13,o.prefix+`.subtitle`),HR),MC(3),ID(o.devices&&o.devices.length>1?20:-1),MC(),ID(o.devices&&o.devices.length===0?21:-1),MC(),ID(o.selected?22:-1))},dependencies:[yp,Lg,qo,yo,tD,Lu,WJ],styles:[`.tic-picker[_ngcontent-%COMP%]{max-width:28rem}.tic-search[_ngcontent-%COMP%]{max-width:22rem}.tic-summary-label[_ngcontent-%COMP%]{font-size:.75rem;text-transform:uppercase;letter-spacing:.04em;color:var(--%NS%bs-secondary-color)}.tic-summary-value[_ngcontent-%COMP%]{font-weight:600;overflow-wrap:anywhere}.tic-table[_ngcontent-%COMP%]   .tic-section[_ngcontent-%COMP%]   th[_ngcontent-%COMP%]{padding-top:1rem;font-size:.8rem;text-transform:uppercase;letter-spacing:.04em;color:var(--%NS%bs-secondary-color);background:transparent}.tic-table[_ngcontent-%COMP%]   .tic-value[_ngcontent-%COMP%]{font-variant-numeric:tabular-nums;white-space:nowrap}.tic-table[_ngcontent-%COMP%]   code[_ngcontent-%COMP%]{color:var(--%NS%bs-secondary-color)}`],changeDetection:1})}return e})();var ke=(()=>{class e{apiService;devices=null;loading=!1;constructor(i){this.apiService=i}ngOnInit(){this.load()}load(){this.loading=!0,this.apiService.getZlinky().subscribe({next:i=>{this.devices=(i??[]).map(Pe),this.loading=!1},error:()=>this.loading=!1})}static ɵfac=function(n){return new(n||e)(He$1(ete))};static ɵcmp=$u({type:e,selectors:[[`app-manufacturer-zlinky`]],standalone:!1,decls:2,vars:2,consts:[[`prefix`,`manufacturer.zlinky`,3,`refresh`,`devices`,`loading`]],template:function(n,o){n&1&&(Pu(0,`app-tic-meter`,0),tp(`refresh`,function(){return o.load()}),Pv(),XD(1,`
`)),n&2&&Mv(`devices`,o.devices)(`loading`,o.loading)},dependencies:[k],encapsulation:2,changeDetection:1})}return e})();var J=class{IRCode;NwkId;constructor(l,i){this.IRCode=l,this.NwkId=i}};var rt=/^\d{1,4}$/;function De(e){return(e??[]).map(l=>{let i=l.IRCode===null||l.IRCode===void 0?``:String(l.IRCode);return x(w({},l),{IRCode:i,savedIRCode:i})})}function K(e){return e.IRCode.trim()!==e.savedIRCode}function te(e){return rt.test(e.trim())}function ie(e){let l=e.filter(K);return l.length===0||l.some(i=>!te(i.IRCode))?null:l.map(i=>new J(i.IRCode.trim(),i.NwkId))}var ot=()=>[`NwkId`,`Name`,`IEEE`,`Model`,`IRCode`];var lt=()=>[10,25,50];var ct=e=>({count:e});function st(e,l){if(e&1){let i=iz();XD(0,`
      `),Pu(1,`span`,11),XD(2),rL(3,`translate`),Pv(),XD(4,`
      `),Pu(5,`button`,12),tp(`click`,function(){$k(i);let o=ND();return Zk(o.discard())}),XD(6),rL(7,`translate`),Pv(),XD(8,`
    `)}if(e&2){let i=ND();MC(2),jv(`
        `,sL(3,3,`manufacturer.casaia.modified`,Kz(8,ct,i.modifiedCount)),`
      `),MC(3),Mv(`disabled`,i.saving),MC(),jv(`
        `,aL(7,6,`manufacturer.casaia.discard`),`
      `)}}function dt(e,l){if(e&1){let i=iz();XD(0,`
      `),Pu(1,`div`,13),XD(2,`
        `),Pu(3,`span`,14),Qu(4,`i`,15),Pv(),XD(5,`
        `),Pu(6,`input`,16),rL(7,`translate`),tp(`input`,function(o){$k(i),ND();let m=lz(26);return Zk(m.filterGlobal(o.target.value,`contains`))}),Pv(),XD(8,`
      `),Pv(),XD(9,`
    `)}e&2&&(MC(6),Mv(`placeholder`,Uz(aL(7,2,`manufacturer.casaia.placeholder`))))}function pt(e,l){e&1&&(XD(0,`
        `),Pu(1,`tr`),XD(2,`
          `),Pu(3,`th`,17),XD(4),rL(5,`translate`),Qu(6,`p-sortIcon`,18),XD(7,`
          `),Pv(),XD(8,`
          `),Pu(9,`th`,19),XD(10),rL(11,`translate`),Qu(12,`p-sortIcon`,20),XD(13,`
          `),Pv(),XD(14,`
          `),Pu(15,`th`,21),XD(16),rL(17,`translate`),Qu(18,`p-sortIcon`,22),XD(19,`
          `),Pv(),XD(20,`
          `),Pu(21,`th`,23),XD(22),rL(23,`translate`),Qu(24,`p-sortIcon`,24),XD(25,`
          `),Pv(),XD(26,`
          `),Pu(27,`th`,25),XD(28),rL(29,`translate`),Pv(),XD(30,`
        `),Pv(),XD(31,`
      `)),e&2&&(MC(4),jv(`
            `,aL(5,5,`manufacturer.casaia.name`)),MC(6),jv(`
            `,aL(11,7,`manufacturer.casaia.model`)),MC(6),jv(`
            `,aL(17,9,`manufacturer.casaia.nwkid`)),MC(6),jv(`
            `,aL(23,11,`manufacturer.casaia.ieee`)),MC(6),Fv(aL(29,13,`manufacturer.casaia.ircode`)))}function mt(e,l){if(e&1){let i=iz();XD(0,`
        `),Pu(1,`tr`),XD(2,`
          `),Pu(3,`td`),XD(4),Pv(),XD(5,`
          `),Pu(6,`td`),XD(7),Pv(),XD(8,`
          `),Pu(9,`td`,26)(10,`code`),XD(11),Pv()(),XD(12,`
          `),Pu(13,`td`,27)(14,`code`),XD(15),Pv()(),XD(16,`
          `),Pu(17,`td`,25),XD(18,`
            `),Pu(19,`input`,28),rL(20,`translate`),MO(),rI(`ngModelChange`,function(o){let m=$k(i).$implicit;return jz(m.IRCode,o)||(m.IRCode=o),Zk(o)}),tp(`keydown.enter`,function(){$k(i);let o=ND();return Zk(o.updateCasaiaDevices())}),Pv(),XD(21,`
            `),Pu(22,`div`,29),XD(23),rL(24,`translate`),Pv(),XD(25,`
          `),Pv(),XD(26,`
        `),Pv(),XD(27,`
      `)}if(e&2){let i=l.$implicit,n=ND();MC(4),Fv(i.Name),MC(3),Fv(i.Model),MC(4),Fv(i.NwkId),MC(4),Fv(i.IEEE),MC(4),UD(`casaia-modified`,n.isModified(i))(`is-invalid`,n.isModified(i)&&!n.isValidIRCode(i.IRCode)),iI(`ngModel`,i.IRCode),Yu(`aria-label`,aL(20,11,`manufacturer.casaia.ircode`)+` `+i.Name),RO(),MC(4),Fv(aL(24,13,`manufacturer.casaia.ircode_invalid`))}}var Oe=(()=>{class e{apiService;toastr;translate;rows=[];saving=!1;isModified=K;isValidIRCode=te;constructor(i,n,o){this.apiService=i,this.toastr=n,this.translate=o}ngOnInit(){this.getCasaiaDevices()}get modifiedCount(){return this.rows.filter(K).length}get canSave(){return!this.saving&&ie(this.rows)!==null}discard(){this.rows.forEach(i=>i.IRCode=i.savedIRCode)}updateCasaiaDevices(){let i=ie(this.rows);i&&(this.saving=!0,this.apiService.putCasiaIrcode(i).subscribe({next:()=>{this.saving=!1,this.getCasaiaDevices(),this.toastr.success(this.translate.instant(`api.global.succes.saved.notify`))},error:()=>this.saving=!1}))}getCasaiaDevices(){this.apiService.getCasiaDevices().subscribe(i=>this.rows=De(i))}static ɵfac=function(n){return new(n||e)(He$1(ete),He$1(sx),He$1(eo))};static ɵcmp=$u({type:e,selectors:[[`app-manufacturer-casaia`]],standalone:!1,decls:36,vars:29,consts:[[`dt1`,``],[1,`card`],[1,`card-header`,`d-flex`,`flex-wrap`,`align-items-center`,`gap-2`],[1,`flex-grow-1`],[`type`,`button`,1,`btn`,`btn-sm`,`btn-primary`,3,`click`,`disabled`],[1,`card-body`],[1,`mb-1`],[1,`small`,`text-body-secondary`,`mb-3`],[`styleClass`,`p-datatable-sm`,`dataKey`,`NwkId`,3,`globalFilterFields`,`rowHover`,`value`,`rows`,`paginator`,`showCurrentPageReport`,`currentPageReportTemplate`,`rowsPerPageOptions`,`scrollable`],[`pTemplate`,`header`],[`pTemplate`,`body`],[1,`small`,`text-body-secondary`],[`type`,`button`,1,`btn`,`btn-sm`,`btn-outline-secondary`,3,`click`,`disabled`],[1,`input-group`,`input-group-sm`,`casaia-search`,`mb-2`],[1,`input-group-text`],[1,`fas`,`fa-search`],[`type`,`search`,1,`form-control`,3,`input`,`placeholder`],[`pSortableColumn`,`Name`],[`field`,`Name`],[`pSortableColumn`,`Model`],[`field`,`Model`],[`pSortableColumn`,`NwkId`,1,`d-none`,`d-md-table-cell`],[`field`,`NwkId`],[`pSortableColumn`,`IEEE`,1,`d-none`,`d-lg-table-cell`],[`field`,`IEEE`],[1,`casaia-ircode`],[1,`d-none`,`d-md-table-cell`],[1,`d-none`,`d-lg-table-cell`],[`type`,`text`,`inputmode`,`numeric`,`maxlength`,`4`,1,`form-control`,`form-control-sm`,3,`ngModelChange`,`keydown.enter`,`ngModel`],[1,`invalid-feedback`]],template:function(n,o){n&1&&(Pu(0,`div`,1),XD(1,`
  `),Pu(2,`div`,2),XD(3,`
    `),Pu(4,`span`,3),XD(5),rL(6,`translate`),Pv(),XD(7,`
    `),DD(8,st,9,10),Pu(9,`button`,4),tp(`click`,function(){return o.updateCasaiaDevices()}),XD(10),rL(11,`translate`),Pv(),XD(12,`
  `),Pv(),XD(13,`
  `),Pu(14,`div`,5),XD(15,`
    `),Pu(16,`p`,6),XD(17),rL(18,`translate`),Pv(),XD(19,`
    `),Pu(20,`p`,7),XD(21),rL(22,`translate`),Pv(),XD(23,`

    `),DD(24,dt,10,4),Pu(25,`p-table`,8,0),rL(27,`translate`),XD(28,`
      `),SD(29,pt,32,15,`ng-template`,9),XD(30,`
      `),SD(31,mt,28,15,`ng-template`,10),XD(32,`
    `),Pv(),XD(33,`
  `),Pv(),XD(34,`
`),Pv(),XD(35,`
`)),n&2&&(MC(5),Fv(aL(6,17,`manufacturer.casaia.header`)),MC(3),ID(o.modifiedCount>0?8:-1),MC(),Mv(`disabled`,!o.canSave),MC(),jv(`
      `,aL(11,19,`manufacturer.casaia.validate.button`),`
    `),MC(7),Fv(aL(18,21,`manufacturer.casaia.subtitle`)),MC(4),Fv(aL(22,23,`manufacturer.casaia.ircode_hint`)),MC(3),ID(o.rows.length>10?24:-1),MC(),Mv(`currentPageReportTemplate`,Uz(aL(27,25,`TOTAL`)))(`globalFilterFields`,Zz(27,ot))(`rowHover`,!0)(`value`,o.rows)(`rows`,10)(`paginator`,o.rows.length>10)(`showCurrentPageReport`,!0)(`rowsPerPageOptions`,Zz(28,lt))(`scrollable`,!0))},dependencies:[yp,qo,bf,yo,Nc,Yt,W8,K8,WJ],styles:[`.casaia-search[_ngcontent-%COMP%]{max-width:22rem}.casaia-ircode[_ngcontent-%COMP%]{width:9rem}.casaia-modified[_ngcontent-%COMP%]:not(.is-invalid){border-color:var(--%NS%bs-primary);box-shadow:inset .25rem 0 0 var(--%NS%bs-primary)}code[_ngcontent-%COMP%]{color:var(--%NS%bs-secondary-color)}`],changeDetection:1})}return e})();var Ne=(()=>{class e{apiService;devices=null;loading=!1;constructor(i){this.apiService=i}ngOnInit(){this.load()}load(){this.loading=!0,this.apiService.getGammaTroniqueTicmeter().subscribe({next:i=>{this.devices=(i??[]).map(Me),this.loading=!1},error:()=>this.loading=!1})}static ɵfac=function(n){return new(n||e)(He$1(ete))};static ɵcmp=$u({type:e,selectors:[[`app-manufacturer-gamma`]],standalone:!1,decls:2,vars:2,consts:[[`prefix`,`manufacturer.gamma`,3,`refresh`,`devices`,`loading`]],template:function(n,o){n&1&&(Pu(0,`app-tic-meter`,0),tp(`refresh`,function(){return o.load()}),Pv(),XD(1,`
`)),n&2&&Mv(`devices`,o.devices)(`loading`,o.loading)},dependencies:[k],encapsulation:2,changeDetection:1})}return e})();var Fe=(()=>{class e{apiService;devices=null;loading=!1;constructor(i){this.apiService=i}ngOnInit(){this.load()}load(){this.loading=!0,this.apiService.getChameleonTicmeter().subscribe({next:i=>{this.devices=(i??[]).map(Ee),this.loading=!1},error:()=>this.loading=!1})}static ɵfac=function(n){return new(n||e)(He$1(ete))};static ɵcmp=$u({type:e,selectors:[[`app-manufacturer-chameleon`]],standalone:!1,decls:2,vars:2,consts:[[`prefix`,`manufacturer.chameleon`,3,`refresh`,`devices`,`loading`]],template:function(n,o){n&1&&(Pu(0,`app-tic-meter`,0),tp(`refresh`,function(){return o.load()}),Pv(),XD(1,`
`)),n&2&&Mv(`devices`,o.devices)(`loading`,o.loading)},dependencies:[k],encapsulation:2,changeDetection:1})}return e})();var ut=[{path:`casaia`,component:Oe,data:{title:`manufacturer.casaia`}},{path:`zlinky`,component:ke,data:{title:`manufacturer.zlinky`}},{path:`gamma`,component:Ne,data:{title:`manufacturer.gamma`}},{path:`chameleon`,component:Fe,data:{title:`manufacturer.chameleon`}}];var Ae=(()=>{class e{static ɵfac=function(n){return new(n||e)};static ɵmod=hi({type:e});static ɵinj=Gn({imports:[vy.forChild(ut),vy]})}return e})();var pi=(()=>{class e{static ɵfac=function(n){return new(n||e)};static ɵmod=hi({type:e});static ɵinj=Gn({imports:[Ae,wR]})}return e})();export{pi as ManufacturerModule};
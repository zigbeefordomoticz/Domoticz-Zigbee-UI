import{$r as uL,$t as ID,A as Pc,An as Ru,B as bR,Bt as CD,C as Cf,Cn as PD,Cr as jv,D as Hu,Dn as Qu,Dr as mi$1,E as G8,Er as lz,Fn as Vz,I as YS,Jr as sI,Kn as Zk,Kr as rn,L as Zo,Ln as WD,M as Qt$1,Mr as np,Ot as $k,P as Ur,Pn as Vt$1,Pr as nz,Qr as tz,R as Zp,Rr as oo,Rt as Bv,Tr as lI,U as bo,Vr as qR,Wt as FD,Xn as _O,Xr as tL,Yt as He,_r as hn,ai as xD,at as wp,b as $8,cr as e9,dn as MD,dr as eo,ei as ux,er as ate,gn as NC,hn as N1,in as Jz,j as Qp,jn as Rv,kn as RD,kr as nI,kt as $z,li as zv,ln as Lv,lr as eI,mi as x,nn as JJ,nr as cL,on as LD,ot as zg,pi as w,pn as Mi,qn as Zu,qt as Gn,rn as Ju,sn as LO,t as p,tr as by,ur as eL,wn as Pv,yr as hz,zr as pL}from"./main-UFTAEA3H.js";var le=[`meter`,`contract`,`energy`,`power`,`status`,`other`];var mt=[[`meter`,/^(ADCO|ADSC|ADC0|PRM|VTIC|Identifiant|Version Firmware|Code date|DateCode|SWBuildID|ModeTIC|LINKY_MODE|ModeElec|UpTime|NowRefresh|PROTOCOL)/i],[`energy`,/^(EA[SI]|ERQ|BBR|EJPH|HCH|BASE|Total$)/],[`power`,/^(SINST|SINTS|SMAX|PAPP|IINST|IRMS|IRM$|RMSCurrent|URMS|UMOY|IMAX|CCA|ADPS|ADIR|PMAX)/],[`status`,/^(MOTDETAT|STGE|RELAIS|ORGANE_COUPURE|ContactSec|MSG|DATE|date_time|PPOT)/i],[`contract`,/^(NGTF|OPTARIF|LTARF|PTEC|NTARF|ISOUSC|PREF|PCOUP|DEMAIN|Demain|Aujourdhui|NJOURF|PJOURF|PPOINTE|DPM|FPM|HHPHC|PEJP)/]];function pt(t){let a=mt.find(([,e])=>e.test(t));return a?a[0]:`other`}function We(t){if(t==null)return!0;if(typeof t==`number`)return t===0;if(typeof t==`string`){let a=t.trim();return a===``||a===`Unknown`||/^0+(\.0+)?$/.test(a)}return Array.isArray(t)?t.every(We):typeof t==`object`?Object.keys(t).length===0:!1}function z(t,a,e){return t==null||t===``||t===`Unknown`?`—`:typeof t==`number`?a===`meter`?String(t):new Intl.NumberFormat(e,{maximumFractionDigits:3}).format(t):Array.isArray(t)?t.map(n=>z(n,a,e)).join(`, `):typeof t==`object`?Object.entries(t).map(([n,r])=>`${n}: ${z(r,a,e)}`).join(`, `):String(t)}function ze(t){return t&&typeof t==`object`&&!Array.isArray(t)?Object.entries(t):null}function qe(t,a,e){return t.filter(n=>n.key!==``).map((n,r)=>{let s=pt(n.key),V=(a(n.key)??n.key).replace(/\s*:\s*$/,``);return{row:{key:n.key,label:V,value:n.value,group:s,search:`${V} ${n.key} ${z(n.value,s,e)}`.toLowerCase()},index:r}}).sort((n,r)=>le.indexOf(n.row.group)-le.indexOf(r.row.group)||n.index-r.index).map(({row:n})=>n)}function Ye(t,a,e){let n=a.toLowerCase().split(/\s+/).filter(Boolean);return t.filter(r=>(!e||!We(r.value))&&n.every(s=>r.search.includes(s)))}function Ke(t){return le.map(a=>({group:a,rows:t.filter(e=>e.group===a)})).filter(a=>a.rows.length>0)}function J(t){return(t??[]).flatMap(a=>Object.entries(a??{}).map(([e,n])=>({key:e,value:n})))}function Ze(t){return{nwkid:t.Nwkid,name:t.ZDeviceName,summary:[{label:`manufacturer.chameleon.numero_contrat`,value:t.Identifiant},{label:`manufacturer.tic.prm`,value:t[`Point de livraison (PDL, PRM)`]},{label:`manufacturer.chameleon.type_contrat`,value:t[`Type de contrat`]},{label:`manufacturer.chameleon.periode_tarifaire`,value:t[`Période tarifaire en cours`]},{label:`manufacturer.tic.tomorrow_period`,value:t[`Période tarifaire demain`]},{label:`manufacturer.chameleon.puissance_max_contrat`,value:t[`Puissance Max contrat`]},{label:`manufacturer.tic.tic_mode`,value:t.TICMode}],parameters:J(t.Parameters)}}function Qe(t){return{nwkid:t.Nwkid,name:t.ZDeviceName,summary:[{label:`manufacturer.gamma.numero_contrat`,value:t.Identifiant},{label:`manufacturer.gamma.type_contrat`,value:t[`Type de contrat`]},{label:`manufacturer.gamma.periode_tarifaire`,value:t[`Période tarifaire en cours`]},{label:`manufacturer.gamma.puissance_max_contrat`,value:t[`Puissance Max contrat`]},{label:`manufacturer.gamma.tic_mode`,value:t.TICMode},{label:`manufacturer.tic.electric_mode`,value:t[`Mode Electrique`]},{label:`manufacturer.gamma.uptime`,value:t.UpTime}],parameters:J(t.Parameters)}}function ut(t,...a){for(let e of a){let n=t.find(r=>r.key===e);if(n)return n.value}}function Je(t){let a=J(t.Parameters),e=(...s)=>ut(a,...s),n=e(`ISOUSC`),r=e(`PREF`)===void 0&&n!==void 0?{label:`manufacturer.tic.subscribed_current`,value:n}:{label:`manufacturer.tic.subscribed_power`,value:e(`PREF`)};return{nwkid:t.Nwkid,name:t.ZDeviceName,summary:[{label:`manufacturer.tic.meter_address`,value:e(`ADSC`,`ADC0`)},{label:`manufacturer.tic.prm`,value:e(`PRM`)},{label:`manufacturer.tic.contract_type`,value:e(`NGTF`,`OPTARIF`)},{label:`manufacturer.tic.current_period`,value:e(`LTARF`,`PTEC`)},{label:`manufacturer.tic.tomorrow_period`,value:e(`STGE: couleur_demain`,`DEMAIN`)},r,{label:`manufacturer.tic.tic_mode`,value:`manufacturer.zlinky.PROTOCOL_LINKY_`+t[`PROTOCOL Linky`],translateValue:!0}],parameters:a}}var ft=(t,a)=>({shown:t,total:a});var _t=(t,a)=>a.label;var xt=(t,a)=>a.group;var Ct=(t,a)=>a.key;var gt=(t,a)=>a[0];function ht(t,a){if(t&1&&(eI(0),Ru(1,`span`,9),eI(2),Rv(),eI(3,`
        `)),t&2){let e=a.item;Bv(`
          `,e.name,` `),NC(2),Bv(`· `,e.nwkid)}}function vt(t,a){if(t&1){let e=lz();eI(0,`
      `),Ru(1,`ng-select`,7),cL(2,`translate`),_O(),np(`ngModelChange`,function(r){$k(e);let s=LD();return Zk(s.select(r))}),eI(3,`
        `),ID(4,ht,4,2,`ng-template`,8),eI(5,`
      `),Rv(),eI(6,`
    `)}if(t&2){let e=LD();NC(),Pv(`placeholder`,$z(uL(2,7,e.prefix+`.placeholder`)))(`items`,e.devices)(`ngModel`,e.selected)(`clearable`,!1)(`searchable`,!0)(`searchFn`,e.searchDevice),LO()}}function bt(t,a){t&1&&(eI(0,`
      `),Ru(1,`p`,9),eI(2),cL(3,`translate`),Rv(),eI(4,`
    `)),t&2&&(NC(2),jv(uL(3,1,`manufacturer.tic.no_device`)))}function yt(t,a){if(t&1&&(eI(0,`
          `),Ru(1,`div`,11),eI(2,`
            `),Ru(3,`div`,12),eI(4),Rv(),eI(5,`
            `),Ru(6,`div`,13),eI(7),cL(8,`translate`),Rv(),eI(9,`
          `),Rv(),eI(10,`
        `)),t&2){let e=a.$implicit,n=LD(2);NC(4),jv(n.label(e.label)),NC(2),WD(`text-body-secondary`,n.format(e.value)===`—`),NC(),Bv(`
              `,e.translateValue?uL(8,4,e.value+``):n.format(e.value),`
            `)}}function wt(t,a){t&1&&(eI(0,`
        `),Ru(1,`p`,24),eI(2),cL(3,`translate`),Rv(),eI(4,`
      `)),t&2&&(NC(2),jv(uL(3,1,`manufacturer.tic.no_match`)))}function St(t,a){if(t&1&&(eI(0,`
                            `),Ru(1,`li`),eI(2,`
                              `),Ru(3,`span`,9),eI(4),Rv(),eI(5),Rv(),eI(6,`
                          `)),t&2){let e=a.$implicit,n=LD(2).$implicit,r=LD(4);NC(4),jv(e[0]),NC(),Bv(` `,r.format(e[1],n.group),`
                            `)}}function Et(t,a){t&1&&(eI(0,`
                        `),Ru(1,`ul`,34),eI(2,`
                          `),PD(3,St,7,2,null,null,gt),Rv(),eI(5,`
                      `)),t&2&&(NC(3),RD(a))}function It(t,a){if(t&1&&eI(0),t&2){let e=LD().$implicit,n=LD(4);Bv(`
                        `,n.format(e.value,e.group),`
                      `)}}function Mt(t,a){if(t&1&&(eI(0,`
                  `),Ru(1,`tr`),eI(2,`
                    `),Ru(3,`td`),eI(4),Rv(),eI(5,`
                    `),Ru(6,`td`,32)(7,`code`),eI(8),Rv()(),eI(9,`
                    `),Ru(10,`td`,33),eI(11,`
                      `),xD(12,Et,6,0)(13,It,1,1),Rv(),eI(14,`
                  `),Rv(),eI(15,`
                `)),t&2){let e,n=a.$implicit,r=LD(4);NC(4),jv(n.label),NC(4),jv(n.key),NC(2),WD(`text-body-secondary`,r.format(n.value,n.group)===`—`),NC(2),MD((e=r.entries(n.value))?12:13,e)}}function Tt(t,a){if(t&1&&(eI(0,`
              `),Ru(1,`tbody`),eI(2,`
                `),Ru(3,`tr`,30),eI(4,`
                  `),Ru(5,`th`,31),eI(6),cL(7,`translate`),Rv(),eI(8,`
                `),Rv(),eI(9,`
                `),PD(10,Mt,16,5,null,null,Ct),Rv(),eI(12,`
            `)),t&2){let e=a.$implicit;NC(6),jv(uL(7,1,`manufacturer.tic.group.`+e.group)),NC(4),RD(e.rows)}}function Pt(t,a){if(t&1&&(eI(0,`
        `),Ru(1,`div`,25),eI(2,`
          `),Ru(3,`table`,26),eI(4,`
            `),Ru(5,`thead`),eI(6,`
              `),Ru(7,`tr`),eI(8,`
                `),Ru(9,`th`,27),eI(10),cL(11,`translate`),Rv(),eI(12,`
                `),Ru(13,`th`,28),eI(14),cL(15,`translate`),Rv(),eI(16,`
                `),Ru(17,`th`,29),eI(18),cL(19,`translate`),Rv(),eI(20,`
              `),Rv(),eI(21,`
            `),Rv(),eI(22,`
            `),PD(23,Tt,13,3,null,null,xt),Rv(),eI(25,`
        `),Rv(),eI(26,`
      `)),t&2){let e=LD(2);NC(10),jv(uL(11,3,e.prefix+`.key`)),NC(4),jv(uL(15,5,`manufacturer.tic.code`)),NC(4),jv(uL(19,7,e.prefix+`.value`)),NC(5),RD(e.sections)}}function Ot(t,a){if(t&1){let e=lz();eI(0,`
      `),Ru(1,`div`,10),eI(2,`
        `),Ru(3,`div`,11),eI(4,`
          `),Ru(5,`div`,12),eI(6),Rv(),eI(7,`
          `),Ru(8,`div`,13),eI(9),Ru(10,`span`,14),eI(11),Rv(),eI(12,`
          `),Rv(),eI(13,`
        `),Rv(),eI(14,`
        `),PD(15,yt,11,6,null,null,_t),Rv(),eI(17,`

      `),Ru(18,`div`,15),eI(19,`
        `),Ru(20,`div`,16),eI(21,`
          `),Ru(22,`span`,17),Ju(23,`i`,18),Rv(),eI(24,`
          `),Ru(25,`input`,19),cL(26,`translate`),cL(27,`translate`),_O(),lI(`ngModelChange`,function(r){$k(e);let s=LD();return Vz(s.search,r)||(s.search=r),Zk(r)}),np(`ngModelChange`,function(){$k(e);let r=LD();return Zk(r.applyFilter())}),Rv(),eI(28,`
        `),Rv(),eI(29,`
        `),Ru(30,`div`,20),eI(31,`
          `),Ru(32,`input`,21),_O(),np(`ngModelChange`,function(r){$k(e);let s=LD();return Zk(s.setHideEmpty(r))}),Rv(),eI(33,`
          `),Ru(34,`label`,22),eI(35),cL(36,`translate`),Rv(),eI(37,`
        `),Rv(),eI(38,`
        `),Ru(39,`span`,23),eI(40),cL(41,`translate`),Rv(),eI(42,`
      `),Rv(),eI(43,`

      `),xD(44,wt,5,3)(45,Pt,27,9)}if(t&2){let e=LD();NC(6),jv(e.label(`manufacturer.tic.device`)),NC(3),Bv(`
            `,e.selected.name,` `),NC(2),Bv(`· `,e.selected.nwkid),NC(4),RD(e.selected.summary),NC(10),Pv(`placeholder`,$z(uL(26,11,`manufacturer.tic.search`))),sI(`ngModel`,e.search),Qu(`aria-label`,uL(27,13,`manufacturer.tic.search`)),LO(),NC(7),Pv(`ngModel`,e.hideEmpty),LO(),NC(3),jv(uL(36,15,`manufacturer.tic.hide_empty`)),NC(5),Bv(`
          `,pL(41,17,`manufacturer.tic.count`,tL(20,ft,e.shown,e.total)),`
        `),NC(4),MD(e.sections.length===0?44:45)}}var Xe=`z4d.tic.hideEmpty`;var G=(()=>{class t{translate;devices=null;prefix=``;loading=!1;refresh=new rn;selected=null;search=``;hideEmpty=localStorage.getItem(Xe)!==`0`;sections=[];shown=0;total=0;rows=[];langChange;constructor(e){this.translate=e}ngOnInit(){this.langChange=this.translate.onLangChange.subscribe(()=>this.buildRows())}ngOnChanges(e){if(e.devices){let n=this.devices??[];this.selected=n.find(r=>r.nwkid===this.selected?.nwkid)??(n.length===1?n[0]:null),this.buildRows()}}ngOnDestroy(){this.langChange?.unsubscribe()}searchDevice=(e,n)=>`${n.name} ${n.nwkid}`.toLowerCase().includes(e.toLowerCase());select(e){this.selected=e,this.buildRows()}setHideEmpty(e){this.hideEmpty=e,localStorage.setItem(Xe,e?`1`:`0`),this.applyFilter()}applyFilter(){let e=Ye(this.rows,this.search,this.hideEmpty);this.sections=Ke(e),this.shown=e.length,this.total=this.rows.length}label(e){return this.translate.instant(e).replace(/\s*:\s*$/,``)}format(e,n=`other`){return z(e,n,this.locale)}entries(e){return ze(e)}get locale(){return this.translate.getCurrentLang()||`en-US`}buildRows(){let e=`${this.prefix}.`;this.rows=qe(this.selected?.parameters??[],n=>{let r=this.translate.instant(e+n);return r===e+n?null:r},this.locale),this.applyFilter()}static ɵfac=function(n){return new(n||t)(He(oo))};static ɵcmp=Zu({type:t,selectors:[[`app-tic-meter`]],inputs:{devices:`devices`,prefix:`prefix`,loading:`loading`},outputs:{refresh:`refresh`},standalone:!1,features:[eo],decls:25,vars:15,consts:[[1,`card`],[1,`card-header`,`d-flex`,`align-items-center`,`gap-2`],[1,`flex-grow-1`],[`type`,`button`,1,`btn`,`btn-sm`,`btn-outline-primary`,3,`click`,`disabled`],[1,`fas`,`fa-sync-alt`],[1,`card-body`],[1,`text-body-secondary`,`mb-3`,3,`innerHTML`],[`bindLabel`,`name`,1,`tic-picker`,`mb-3`,3,`ngModelChange`,`items`,`ngModel`,`clearable`,`searchable`,`searchFn`,`placeholder`],[`ng-option-tmp`,``],[1,`text-body-secondary`],[1,`row`,`row-cols-1`,`row-cols-sm-2`,`row-cols-lg-3`,`row-cols-xxl-4`,`g-3`,`mb-4`],[1,`col`],[1,`tic-summary-label`],[1,`tic-summary-value`],[1,`text-body-secondary`,`fw-normal`],[1,`d-flex`,`flex-wrap`,`align-items-center`,`gap-3`,`mb-2`],[1,`input-group`,`input-group-sm`,`tic-search`],[1,`input-group-text`],[1,`fas`,`fa-search`],[`type`,`search`,1,`form-control`,3,`ngModelChange`,`ngModel`,`placeholder`],[1,`form-check`,`form-switch`,`mb-0`],[`id`,`tic-hide-empty`,`type`,`checkbox`,`role`,`switch`,1,`form-check-input`,3,`ngModelChange`,`ngModel`],[`for`,`tic-hide-empty`,1,`form-check-label`],[1,`ms-auto`,`small`,`text-body-secondary`],[1,`text-body-secondary`,`mt-3`],[1,`table-responsive`],[1,`table`,`table-sm`,`table-hover`,`align-middle`,`tic-table`],[`scope`,`col`],[`scope`,`col`,1,`d-none`,`d-md-table-cell`],[`scope`,`col`,1,`text-end`],[1,`tic-section`],[`scope`,`rowgroup`,`colspan`,`3`],[1,`d-none`,`d-md-table-cell`],[1,`text-end`,`tic-value`],[1,`list-unstyled`,`mb-0`,`small`]],template:function(n,r){n&1&&(Ru(0,`div`,0),eI(1,`
  `),Ru(2,`div`,1),eI(3,`
    `),Ru(4,`span`,2),eI(5),cL(6,`translate`),Rv(),eI(7,`
    `),Ru(8,`button`,3),np(`click`,function(){return r.refresh.emit()}),eI(9,`
      `),Ju(10,`i`,4),eI(11),cL(12,`translate`),Rv(),eI(13,`
  `),Rv(),eI(14,`
  `),Ru(15,`div`,5),eI(16,`
    `),Ju(17,`p`,6),cL(18,`translate`),eI(19,`

    `),xD(20,vt,7,9),xD(21,bt,5,3),xD(22,Ot,46,23),Rv(),eI(23,`
`),Rv(),eI(24,`
`)),n&2&&(NC(5),jv(uL(6,9,r.prefix+`.header`)),NC(3),Pv(`disabled`,r.loading),NC(2),WD(`fa-spin`,r.loading),NC(),Bv(`
      `,uL(12,11,`manufacturer.tic.refresh`),`
    `),NC(6),Pv(`innerHTML`,uL(18,13,r.prefix+`.subtitle`),qR),NC(3),MD(r.devices&&r.devices.length>1?20:-1),NC(),MD(r.devices&&r.devices.length===0?21:-1),NC(),MD(r.selected?22:-1))},dependencies:[wp,zg,Zo,bo,YS,Hu,e9],styles:[`.tic-picker[_ngcontent-%COMP%]{max-width:28rem}.tic-search[_ngcontent-%COMP%]{max-width:22rem}.tic-summary-label[_ngcontent-%COMP%]{font-size:.75rem;text-transform:uppercase;letter-spacing:.04em;color:var(--%NS%bs-secondary-color)}.tic-summary-value[_ngcontent-%COMP%]{font-weight:600;overflow-wrap:anywhere}.tic-table[_ngcontent-%COMP%]   .tic-section[_ngcontent-%COMP%]   th[_ngcontent-%COMP%]{padding-top:1rem;font-size:.8rem;text-transform:uppercase;letter-spacing:.04em;color:var(--%NS%bs-secondary-color);background:transparent}.tic-table[_ngcontent-%COMP%]   .tic-value[_ngcontent-%COMP%]{font-variant-numeric:tabular-nums;white-space:nowrap}.tic-table[_ngcontent-%COMP%]   code[_ngcontent-%COMP%]{color:var(--%NS%bs-secondary-color)}`],changeDetection:1})}return t})();var it=(()=>{class t{apiService;devices=null;loading=!1;constructor(e){this.apiService=e}ngOnInit(){this.load()}load(){this.loading=!0,this.apiService.getZlinky().subscribe({next:e=>{this.devices=(e??[]).map(Je),this.loading=!1},error:()=>this.loading=!1})}static ɵfac=function(n){return new(n||t)(He(ate))};static ɵcmp=Zu({type:t,selectors:[[`app-manufacturer-zlinky`]],standalone:!1,decls:2,vars:2,consts:[[`prefix`,`manufacturer.zlinky`,3,`refresh`,`devices`,`loading`]],template:function(n,r){n&1&&(Ru(0,`app-tic-meter`,0),np(`refresh`,function(){return r.load()}),Rv(),eI(1,`
`)),n&2&&Pv(`devices`,r.devices)(`loading`,r.loading)},dependencies:[G],encapsulation:2,changeDetection:1})}return t})();var X=class{IRCode;NwkId;constructor(a,e){this.IRCode=a,this.NwkId=e}};var kt=/^\d{1,4}$/;function nt(t){return(t??[]).map(a=>{let e=a.IRCode===null||a.IRCode===void 0?``:String(a.IRCode);return x(w({},a),{IRCode:e,savedIRCode:e})})}function ee(t){return t.IRCode.trim()!==t.savedIRCode}function se(t){return kt.test(t.trim())}function de(t){let a=t.filter(ee);return a.length===0||a.some(e=>!se(e.IRCode))?null:a.map(e=>new X(e.IRCode.trim(),e.NwkId))}function te(t,a){return a-(t.TimeStamp??a)}function me(t,a){if(!t||t.Request!==`start`)return`idle`;switch(t.Status){case`refused`:return`refused`;case`completed`:return t.Codes?.length?`found`:`nothing`;case`accepted`:return te(t,a)>30?`noanswer`:`listening`;default:return te(t,a)>10?`noanswer`:`waiting`}}function pe(t,a){if(!t?.Action)return`idle`;if(t.Status===`saved`)return`saved`;if(t.Status===`requested`&&te(t,a)>10)return`noanswer`;if(t.Action===`save`&&t.Status===`accepted`&&te(t,a)<=10)return`waiting`;switch(t.Search){case`running`:case`paused`:case`ended`:return t.Search;case`exited`:return`idle`;default:return t.Status===`refused`?`refused`:`waiting`}}function ue(t){return t===`waiting`||t===`listening`}var Nt={idle:[`start`],saved:[`start`],refused:[`start`,`cancel`],running:[`stop`,`cancel`],paused:[`resume`,`previous`,`next`,`save`,`cancel`],ended:[`start`,`previous`,`next`,`save`,`cancel`],waiting:[`stop`,`cancel`],noanswer:[`start`,`stop`,`resume`,`previous`,`next`,`save`,`cancel`]};function at(t,a){return Nt[t].includes(a)}function fe(t){let a=t.trim();if(a)return/^\d{1,4}$/.test(a)?Number(a):null}function _e(t,a){let e=t.split(/[\s,;]+/).filter(n=>n);if(e.length)return e.length<=a&&e.every(n=>/^\d{1,4}$/.test(n))?e.map(Number):null}function rt(t){let a=`manufacturer.casaia.ir.${t.Tool}.title`;return t.Event===`request`?[a,`manufacturer.casaia.ir.action.${t.Action}`]:t.Event===`result`?[a,`manufacturer.casaia.ir.state.${t.Codes?.length?`found`:`nothing`}`]:[a,`manufacturer.casaia.ir.state.${t.Event}`]}var Rt=[`terminal`];var xe=t=>({code:t});var Dt=t=>({most:t});var Ft=(t,a)=>a.IEEE;var At=(t,a)=>a.Seq;function Vt(t,a){if(t&1&&(eI(0,`
            `),Ru(1,`option`,16),eI(2),Rv(),eI(3,`
          `)),t&2){let e=a.$implicit;NC(),Pv(`value`,e.IEEE),NC(),nI(``,e.Name||e.NwkId,` · `,e.Model)}}function Bt(t,a){if(t&1&&(eI(0,`
              `),Ru(1,`span`,17),eI(2),cL(3,`translate`),Rv(),eI(4,`
            `)),t&2){let e=LD(2);NC(),WD(`text-bg-primary`,e.listening)(`text-bg-success`,e.pairing===`found`)(`text-bg-danger`,e.pairing===`refused`)(`text-bg-warning`,e.pairing===`nothing`||e.pairing===`noanswer`)(`text-bg-secondary`,e.pairing===`idle`),NC(),Bv(`
                `,uL(3,11,`manufacturer.casaia.ir.state.`+e.pairing),`
              `)}}function Lt(t,a){if(t&1){let e=lz();eI(0,`
                  `),Ru(1,`button`,23),np(`click`,function(){let r=$k(e).$implicit,s=LD(4);return Zk(s.use(r))}),eI(2),cL(3,`translate`),Rv(),eI(4,`
                `)}if(t&2){let e=a.$implicit;NC(2),Bv(`
                    `,pL(3,1,`manufacturer.casaia.ir.use`,eL(4,xe,e)),`
                  `)}}function $t(t,a){if(t&1&&(eI(0,`
              `),Ru(1,`div`,19),eI(2,`
                `),PD(3,Lt,5,6,null,null,tz),Rv(),eI(5,`
              `),Ju(6,`p`,22),eI(7,`
            `)),t&2){let e=LD();NC(3),RD(e.Codes)}}function jt(t,a){if(t&1){let e=lz();eI(0,`
            `),Ju(1,`p`,18),eI(2,`
            `),Ru(3,`div`,19),eI(4,`
              `),Ru(5,`button`,20),np(`click`,function(){$k(e);let r=LD(2);return Zk(r.pair(`start`))}),eI(6),cL(7,`translate`),Rv(),eI(8,`
              `),Ru(9,`button`,21),np(`click`,function(){$k(e);let r=LD(2);return Zk(r.pair(`stop`))}),eI(10),cL(11,`translate`),Rv(),eI(12,`
            `),Rv(),eI(13,`
            `),xD(14,$t,8,0)}if(t&2){let e=LD(2);NC(5),Pv(`disabled`,e.sending||e.listening||e.searching),NC(),Bv(`
                `,uL(7,5,`manufacturer.casaia.ir.action.start`),`
              `),NC(3),Pv(`disabled`,e.sending||!(e.listening||e.pairing===`noanswer`)),NC(),Bv(`
                `,uL(11,7,`manufacturer.casaia.ir.action.stop`),`
              `),NC(4),MD(a.Codes?.length?14:-1)}}function Ut(t,a){t&1&&(eI(0,`
            `),Ju(1,`p`,24),eI(2,`
          `))}function Gt(t,a){if(t&1&&(eI(0,`
              `),Ru(1,`span`,17),eI(2),cL(3,`translate`),Rv(),eI(4,`
            `)),t&2){let e=LD(2);NC(),WD(`text-bg-primary`,e.search===`waiting`||e.search===`running`)(`text-bg-success`,e.search===`saved`)(`text-bg-danger`,e.search===`refused`)(`text-bg-warning`,e.search===`paused`||e.search===`ended`||e.search===`noanswer`)(`text-bg-secondary`,e.search===`idle`),NC(),Bv(`
                `,pL(3,11,`manufacturer.casaia.ir.state.`+e.search,eL(14,xe,a.Code)),`
              `)}}function Ht(t,a){t&1&&(eI(0,`
                `),Ju(1,`p`,29),eI(2,`
              `))}function Wt(t,a){if(t&1){let e=lz();eI(0,`
              `),Ru(1,`div`,26),eI(2,`
                `),Ju(3,`label`,27),eI(4,`
                `),Ru(5,`input`,28),cL(6,`translate`),_O(),lI(`ngModelChange`,function(r){$k(e);let s=LD(3);return Vz(s.from,r)||(s.from=r),Zk(r)}),Rv(),eI(7,`
              `),Rv(),eI(8,`
              `),xD(9,Ht,3,0)}if(t&2){let e=LD(3);NC(5),WD(`is-invalid`,!e.validFrom),Pv(`placeholder`,uL(6,5,`manufacturer.casaia.ir.from.placeholder`+(e.device?.CodeList?`.last`:``))),sI(`ngModel`,e.from),LO(),NC(4),MD(e.device?.CodeList?9:-1)}}function zt(t,a){if(t&1){let e=lz();eI(0,`
              `),Ru(1,`div`,26),eI(2,`
                `),Ju(3,`label`,30),eI(4,`
                `),Ru(5,`input`,31),cL(6,`translate`),_O(),lI(`ngModelChange`,function(r){$k(e);let s=LD(3);return Vz(s.only,r)||(s.only=r),Zk(r)}),Rv(),eI(7,`
              `),Rv(),eI(8,`
              `),Ru(9,`p`,32),eI(10),cL(11,`translate`),Rv(),eI(12,`
            `)}if(t&2){let e=LD(3);NC(5),WD(`is-invalid`,!e.validOnly),Pv(`placeholder`,uL(6,5,`manufacturer.casaia.ir.only.placeholder`)),sI(`ngModel`,e.only),LO(),NC(5),jv(pL(11,7,`manufacturer.casaia.ir.only.hint`,eL(10,Dt,e.device?.CodeList)))}}function qt(t,a){t&1&&(eI(0,`
              `),Ju(1,`p`,33),eI(2,`
            `))}function Yt(t,a){if(t&1){let e=lz();eI(0,`
                `),Ru(1,`button`,34),np(`click`,function(){let r=$k(e).$implicit,s=LD(3);return Zk(s.runSearch(r))}),eI(2),cL(3,`translate`),Rv(),eI(4,`
              `)}if(t&2){let e=a.$implicit,n=LD(3);NC(),WD(`btn-success`,e===`start`)(`btn-primary`,e===`save`)(`btn-outline-secondary`,e!==`start`&&e!==`save`),Pv(`disabled`,!n.enabled(e)),NC(),Bv(`
                  `,uL(3,8,`manufacturer.casaia.ir.action.`+e),`
                `)}}function Kt(t,a){t&1&&(eI(0,`
              `),Ju(1,`p`,35),eI(2,`
            `))}function Zt(t,a){if(t&1&&(eI(0,`
            `),Ju(1,`p`,25),eI(2,`
            `),xD(3,Wt,10,7),xD(4,zt,13,12),xD(5,qt,3,0),Ru(6,`div`,19),eI(7,`
              `),PD(8,Yt,5,10,null,null,nz),Rv(),eI(10,`
            `),xD(11,Kt,3,0)),t&2){let e=LD(2);NC(3),MD(e.device?.StartCode?3:-1),NC(),MD(e.device?.CodeList?4:-1),NC(),MD(e.showsCode?5:-1),NC(3),RD(e.searchActions),NC(3),MD(e.search===`noanswer`?11:-1)}}function Qt(t,a){t&1&&(eI(0,`
            `),Ju(1,`p`,24),eI(2,`
          `))}function Jt(t,a){t&1&&(eI(0,`
          `),Ru(1,`div`,36),eI(2),cL(3,`translate`),Rv(),eI(4,`
        `)),t&2&&(NC(2),jv(uL(3,1,`manufacturer.casaia.ir.log.empty`)))}function Xt(t,a){if(t&1&&(eI(0),cL(1,`translate`)),t&2){let e=a.$implicit,n=a.$index,r=a.$count,s=LD().$implicit;nI(`
                `,pL(1,2,e,eL(5,xe,s.Code)),``,n===r-1?``:` · `,`
              `)}}function ei(t,a){if(t&1&&eI(0),t&2){let e=LD().$implicit;Bv(`
                (`,e.Code,`)
              `)}}function ti(t,a){if(t&1&&eI(0),t&2){let e=LD().$implicit;Bv(`
                (`,e.Codes.join(`, `),`)
              `)}}function ii(t,a){if(t&1&&(eI(0,`
              `),Ru(1,`span`,41),eI(2),Rv(),eI(3,`
            `)),t&2){let e=LD().$implicit;NC(2),jv(e.Payload)}}function ni(t,a){if(t&1&&(eI(0,`
          `),Ru(1,`div`,37),eI(2,`
            `),Ru(3,`span`,38),eI(4),cL(5,`date`),Rv(),eI(6,`
            `),Ru(7,`span`,39),eI(8),Rv(),eI(9,`
            `),Ru(10,`span`,40),eI(11),PD(12,Xt,2,7,null,null,nz),xD(14,ei,1,1),xD(15,ti,1,1),Rv(),eI(16,`
            `),xD(17,ii,4,1),Rv(),eI(18,`
        `)),t&2){let e=a.$implicit,n=LD(2);NC(),WD(`line-window`,e.Event===`request`)(`line-step`,e.Event===`saved`||e.Event===`result`&&e.Codes?.length)(`line-refused`,e.Event===`refused`||e.Event===`not-saved`),NC(3),jv(pL(5,12,e.Time*1e3,`HH:mm:ss`)),NC(4),jv(e.NwkId),NC(3),Bv(``,e.Event===`request`?`→`:`←`,`
              `),NC(),RD(n.eventKeys(e)),NC(2),MD(e.Event===`request`&&e.Code?14:-1),NC(),MD(e.Codes?.length?15:-1),NC(2),MD(e.Payload?17:-1)}}function ai(t,a){if(t&1){let e=lz();eI(0,`
  `),Ru(1,`section`,1),eI(2,`
    `),Ru(3,`div`,2),eI(4,`
      `),Ju(5,`h2`,3),eI(6,`
      `),Ju(7,`p`,4),eI(8,`
      `),Ru(9,`div`,5),eI(10,`
        `),Ju(11,`label`,6),eI(12,`
        `),Ru(13,`select`,7),_O(),np(`ngModelChange`,function(r){$k(e);let s=LD();return Zk(s.picked=r)}),eI(14,`
          `),PD(15,Vt,4,3,null,null,Ft),Rv(),eI(17,`
      `),Rv(),eI(18,`

      `),Ru(19,`div`,8),eI(20,`
        `),Ru(21,`div`,9),eI(22,`
          `),Ru(23,`div`,10),eI(24,`
            `),Ju(25,`h3`,11),eI(26,`
            `),xD(27,Bt,5,13),Rv(),eI(28,`
          `),xD(29,jt,15,9)(30,Ut,3,0),Rv(),eI(31,`

        `),Ru(32,`div`,9),eI(33,`
          `),Ru(34,`div`,10),eI(35,`
            `),Ju(36,`h3`,12),eI(37,`
            `),xD(38,Gt,5,16),Rv(),eI(39,`
          `),xD(40,Zt,12,4)(41,Qt,3,0),Rv(),eI(42,`
      `),Rv(),eI(43,`
    `),Rv(),eI(44,`
  `),Rv(),eI(45,`

  `),Ru(46,`section`,1),eI(47,`
    `),Ru(48,`div`,2),eI(49,`
      `),Ju(50,`h2`,13),eI(51,`
      `),Ju(52,`p`,14),eI(53,`
      `),Ru(54,`div`,15,0),eI(56,`
        `),xD(57,Jt,5,3),PD(58,ni,19,15,null,null,At),Rv(),eI(60,`
    `),Rv(),eI(61,`
  `),Rv(),eI(62,`
`)}if(t&2){let e,n,r=LD();NC(13),Pv(`ngModel`,a.IEEE),LO(),NC(2),RD(r.controllers),NC(12),MD(r.device?.Pairing?27:-1),NC(2),MD((e=r.device?.Pairing)?29:30,e),NC(9),MD((n=r.device?.Search)?38:-1,n),NC(2),MD(r.device?.Search?40:41),NC(17),MD(r.log.length===0?57:-1),NC(),RD(r.log)}}var ri=2e3;var oi=5;var li=200;var ot=(()=>{class t extends p{apiService;rows=[];useCode=new rn;saved=new rn;terminal;searchActions=[`start`,`stop`,`resume`,`previous`,`next`,`save`,`cancel`];eventKeys=rt;feed=null;log=[];picked=null;from=``;only=``;sending=!1;since=0;ticks=0;constructor(e){super(),this.apiService=e}ngOnInit(){let e=hn(0,ri).pipe(Vt$1(()=>this.busy||this.ticks++%oi===0),Mi(()=>this.apiService.getCasaiaIrFeed(this.since))).subscribe(n=>{n?this.receive(n):this.feed||e.unsubscribe()});this.subs.sink=e}get controllers(){return this.rows.filter(e=>this.feed?.Devices[e.IEEE])}get controller(){return this.controllers.find(e=>e.IEEE===this.picked)??this.controllers[0]}get device(){return this.controller&&this.feed?.Devices[this.controller.IEEE]}get pairing(){return me(this.device?.Pairing,this.feed?.Now??0)}get search(){return pe(this.device?.Search,this.feed?.Now??0)}get listening(){return ue(this.pairing)}get searching(){return[`waiting`,`running`,`paused`].includes(this.search)}get validFrom(){return!this.device?.StartCode||fe(this.from)!==null}get showsCode(){return this.controller?.Model===`AC201A`}get validOnly(){return!this.device?.CodeList||_e(this.only,this.device.CodeList)!==null}enabled(e){return!this.sending&&!this.listening&&at(this.search,e)&&(e!==`start`||this.validFrom&&this.validOnly)}pair(e){this.controller&&this.send(this.apiService.putCasaiaPairing(this.controller.NwkId,e))}runSearch(e){if(!this.controller||!this.enabled(e))return;let n=e===`start`&&this.device?.StartCode?fe(this.from):void 0,r=e===`start`?_e(this.only,this.device?.CodeList??0):void 0;this.send(this.apiService.putCasaiaSearch(this.controller.NwkId,e,{code:r?void 0:n??void 0,codes:r??void 0}))}use(e){this.controller&&this.useCode.emit({ieee:this.controller.IEEE,code:e})}get busy(){return Object.values(this.feed?.Devices??{}).some(e=>ue(me(e.Pairing,this.feed?.Now??0))||[`waiting`,`running`,`paused`].includes(pe(e.Search,this.feed?.Now??0)))}send(e){this.sending=!0,this.subs.sink=e.pipe(Mi(()=>this.apiService.getCasaiaIrFeed(this.since))).subscribe({next:n=>{this.sending=!1,n&&this.receive(n)},error:()=>this.sending=!1})}receive(e){let n=this.feed===null;e.Seq<this.since&&(this.since=0,this.log=[]),this.feed=e;let r=e.Events.filter(s=>s.Seq>this.since);r.length&&(this.since=r[r.length-1].Seq,this.log=[...this.log,...r].slice(-li),n||r.filter(s=>s.Event===`saved`&&s.Code).forEach(s=>this.saved.emit({ieee:s.IEEE,code:s.Code??``})),setTimeout(()=>{let s=this.terminal?.nativeElement;s&&(s.scrollTop=s.scrollHeight)}))}static ɵfac=function(n){return new(n||t)(He(ate))};static ɵcmp=Zu({type:t,selectors:[[`app-casaia-ir`]],viewQuery:function(n,r){if(n&1&&FD(Rt,5),n&2){let s;zv(s=Lv())&&(r.terminal=s.first)}},inputs:{rows:`rows`},outputs:{useCode:`useCode`,saved:`saved`},standalone:!1,features:[CD],decls:1,vars:1,consts:[[`terminal`,``],[1,`card`,`mt-3`],[1,`card-body`],[`translate`,`manufacturer.casaia.ir.title`,1,`card-title`],[`translate`,`manufacturer.casaia.ir.subtitle`,1,`hint`],[1,`controller`],[`for`,`casaia-controller`,`translate`,`manufacturer.casaia.ir.controller`],[`id`,`casaia-controller`,1,`form-select`,`form-select-sm`,3,`ngModelChange`,`ngModel`],[1,`tools`],[1,`tool`],[1,`tool-head`],[`translate`,`manufacturer.casaia.ir.pairing.title`],[`translate`,`manufacturer.casaia.ir.search.title`],[`translate`,`manufacturer.casaia.ir.log.title`,1,`card-title`],[`translate`,`manufacturer.casaia.ir.log.subtitle`,1,`hint`],[`role`,`log`,`aria-live`,`polite`,1,`terminal`,`font-monospace`],[3,`value`],[`aria-live`,`polite`,1,`badge`,`rounded-pill`],[`translate`,`manufacturer.casaia.ir.pairing.hint`,1,`hint`],[1,`actions`],[`type`,`button`,1,`btn`,`btn-sm`,`btn-success`,3,`click`,`disabled`],[`type`,`button`,1,`btn`,`btn-sm`,`btn-outline-secondary`,3,`click`,`disabled`],[`translate`,`manufacturer.casaia.ir.use.hint`,1,`hint`,`mt-2`],[`type`,`button`,1,`btn`,`btn-sm`,`btn-outline-primary`,3,`click`],[`translate`,`manufacturer.casaia.ir.unsupported`,1,`hint`],[`translate`,`manufacturer.casaia.ir.search.hint`,1,`hint`],[1,`from`],[`for`,`casaia-from`,`translate`,`manufacturer.casaia.ir.from`],[`id`,`casaia-from`,`type`,`text`,`inputmode`,`numeric`,`maxlength`,`4`,1,`form-control`,`form-control-sm`,3,`ngModelChange`,`placeholder`,`ngModel`],[`translate`,`manufacturer.casaia.ir.from.last`,1,`hint`,`mt-1`],[`for`,`casaia-only`,`translate`,`manufacturer.casaia.ir.only`],[`id`,`casaia-only`,`type`,`text`,1,`form-control`,`form-control-sm`,`only`,3,`ngModelChange`,`placeholder`,`ngModel`],[1,`hint`,`mt-1`],[`translate`,`manufacturer.casaia.ir.display`,1,`hint`,`display`,`mt-2`],[`type`,`button`,1,`btn`,`btn-sm`,3,`click`,`disabled`],[`translate`,`manufacturer.casaia.ir.noanswer.hint`,1,`hint`,`mt-2`],[1,`line`,`muted`],[1,`line`],[1,`time`],[1,`src`],[1,`text`],[1,`muted`]],template:function(n,r){if(n&1&&xD(0,ai,63,6),n&2){let s;MD((s=r.controller)?0:-1,s)}},dependencies:[Zp,Qp,wp,Ur,Zo,Cf,bo,JJ,N1,e9],styles:[`.provisioning-row[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:1.25rem;align-items:flex-start;margin-bottom:1.25rem}.pair-card[_ngcontent-%COMP%]{flex:1 1 20rem;max-width:28rem}.feed-card[_ngcontent-%COMP%]{flex:999 1 28rem;min-width:0}.card-title[_ngcontent-%COMP%]{margin-bottom:.25rem;font-size:1rem;font-weight:600}.hint[_ngcontent-%COMP%]{display:block;font-size:.8125rem;color:var(--%NS%bs-secondary-color)}.modes[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:.625rem;margin-top:1rem}.mode[_ngcontent-%COMP%]{display:flex;gap:.625rem;align-items:flex-start;padding:.75rem;cursor:pointer;border:1px solid var(--%NS%bs-border-color);border-radius:var(--%NS%bs-border-radius-lg)}.mode[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]{flex:none;margin-top:.2rem}.mode.selected[_ngcontent-%COMP%]{background-color:var(--%NS%bs-primary-bg-subtle);border-color:var(--%NS%bs-primary)}.pair-state[_ngcontent-%COMP%]{margin-top:1rem;padding-top:.875rem;border-top:1px solid var(--%NS%bs-border-color-translucent)}.timer[_ngcontent-%COMP%]{margin:.375rem 0 .5rem;font-size:2.5rem;font-weight:600;font-variant-numeric:tabular-nums;line-height:1}.progress[_ngcontent-%COMP%]{height:.375rem}.actions[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.875rem}.empty[_ngcontent-%COMP%]{margin:1rem 0 0;color:var(--%NS%bs-secondary-color)}.joined[_ngcontent-%COMP%]{margin-top:.75rem;padding:.75rem .875rem;border:1px solid var(--%NS%bs-border-color);border-radius:var(--%NS%bs-border-radius-lg)}.joined.waiting[_ngcontent-%COMP%]{display:flex;gap:.5rem;align-items:center;font-weight:600}.joined-head[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem .75rem;align-items:center;justify-content:space-between;margin-bottom:.375rem}.facts[_ngcontent-%COMP%]{display:grid;grid-template-columns:max-content auto;gap:.125rem .875rem;margin:0;font-size:.8125rem}.facts[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%]{font-weight:400;color:var(--%NS%bs-secondary-color)}.facts[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%]{margin:0;overflow-wrap:anywhere}.cluster[_ngcontent-%COMP%]{display:inline-block;margin:.125rem .25rem .125rem 0;padding:0 .375rem;font-size:.75rem;background-color:var(--%NS%bs-tertiary-bg);border:1px solid var(--%NS%bs-border-color);border-radius:var(--%NS%bs-border-radius-sm)}.device-select[_ngcontent-%COMP%]{max-width:30rem;margin:.75rem 0 .25rem}.action-row[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.75rem;align-items:center;justify-content:space-between;padding:.75rem 0;border-top:1px solid var(--%NS%bs-border-color-translucent)}.action-row[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]{flex:1 1 18rem}.action-row[_ngcontent-%COMP%]:last-child{padding-bottom:0}`,`.terminal[_ngcontent-%COMP%]{height:22rem;margin-top:.75rem;padding:.75rem 1rem;overflow-y:auto;font-size:.8125rem;line-height:1.5;color:#d4d4d4;background-color:#0b0b0b;border-radius:var(--%NS%bs-border-radius-lg)}.line[_ngcontent-%COMP%]{overflow-wrap:anywhere}.line[_ngcontent-%COMP%] > span[_ngcontent-%COMP%] + span[_ngcontent-%COMP%]{margin-left:.75rem}.time[_ngcontent-%COMP%]{color:#7a7a7a}.src[_ngcontent-%COMP%]{color:#4fc1ff}.text[_ngcontent-%COMP%]{color:#e6e6e6}.line-window[_ngcontent-%COMP%]   .text[_ngcontent-%COMP%]{color:#c586c0}.line-step[_ngcontent-%COMP%]   .text[_ngcontent-%COMP%]{font-weight:600;color:#6adc6a}.muted[_ngcontent-%COMP%]{color:#8a8a8a}.hint-line[_ngcontent-%COMP%]{padding-left:5.25rem;color:#e5c07b}.type-list[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:.625rem;max-height:19rem;padding-right:.25rem;overflow-y:auto;overscroll-behavior:contain}`,`.controller[_ngcontent-%COMP%], .from[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem;align-items:center;margin-top:.875rem;font-size:.875rem}.controller[_ngcontent-%COMP%]   select[_ngcontent-%COMP%]{width:auto;max-width:100%}.from[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]{width:7rem}.from[_ngcontent-%COMP%]   .only[_ngcontent-%COMP%]{flex:1 1 10rem;width:auto;max-width:22rem}.tools[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:1rem;margin-top:1rem}.tool[_ngcontent-%COMP%]{flex:1 1 20rem;min-width:0;padding:.75rem .875rem;border:1px solid var(--%NS%bs-border-color);border-radius:var(--%NS%bs-border-radius-lg)}.tool-head[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem;align-items:center;justify-content:space-between;margin-bottom:.375rem}.tool-head[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{margin:0;font-size:.9375rem;font-weight:600}.terminal[_ngcontent-%COMP%]{height:16rem}.line-refused[_ngcontent-%COMP%]   .text[_ngcontent-%COMP%]{color:#f48771}`],changeDetection:1})}return t})();var si=()=>[`NwkId`,`Name`,`IEEE`,`Model`,`IRCode`];var di=()=>[10,25,50];var mi=t=>({count:t});function pi(t,a){if(t&1){let e=lz();eI(0,`
      `),Ru(1,`span`,12),eI(2),cL(3,`translate`),Rv(),eI(4,`
      `),Ru(5,`button`,13),np(`click`,function(){$k(e);let r=LD();return Zk(r.discard())}),eI(6),cL(7,`translate`),Rv(),eI(8,`
    `)}if(t&2){let e=LD();NC(2),Bv(`
        `,pL(3,3,`manufacturer.casaia.modified`,eL(8,mi,e.modifiedCount)),`
      `),NC(3),Pv(`disabled`,e.saving),NC(),Bv(`
        `,uL(7,6,`manufacturer.casaia.discard`),`
      `)}}function ui(t,a){if(t&1){let e=lz();eI(0,`
      `),Ru(1,`div`,14),eI(2,`
        `),Ru(3,`span`,15),Ju(4,`i`,16),Rv(),eI(5,`
        `),Ru(6,`input`,17),cL(7,`translate`),np(`input`,function(r){$k(e),LD();let s=hz(26);return Zk(s.filterGlobal(r.target.value,`contains`))}),Rv(),eI(8,`
      `),Rv(),eI(9,`
    `)}t&2&&(NC(6),Pv(`placeholder`,$z(uL(7,2,`manufacturer.casaia.placeholder`))))}function fi(t,a){t&1&&(eI(0,`
        `),Ru(1,`tr`),eI(2,`
          `),Ru(3,`th`,18),eI(4),cL(5,`translate`),Ju(6,`p-sortIcon`,19),eI(7,`
          `),Rv(),eI(8,`
          `),Ru(9,`th`,20),eI(10),cL(11,`translate`),Ju(12,`p-sortIcon`,21),eI(13,`
          `),Rv(),eI(14,`
          `),Ru(15,`th`,22),eI(16),cL(17,`translate`),Ju(18,`p-sortIcon`,23),eI(19,`
          `),Rv(),eI(20,`
          `),Ru(21,`th`,24),eI(22),cL(23,`translate`),Ju(24,`p-sortIcon`,25),eI(25,`
          `),Rv(),eI(26,`
          `),Ru(27,`th`,26),eI(28),cL(29,`translate`),Rv(),eI(30,`
        `),Rv(),eI(31,`
      `)),t&2&&(NC(4),Bv(`
            `,uL(5,5,`manufacturer.casaia.name`)),NC(6),Bv(`
            `,uL(11,7,`manufacturer.casaia.model`)),NC(6),Bv(`
            `,uL(17,9,`manufacturer.casaia.nwkid`)),NC(6),Bv(`
            `,uL(23,11,`manufacturer.casaia.ieee`)),NC(6),jv(uL(29,13,`manufacturer.casaia.ircode`)))}function _i(t,a){if(t&1){let e=lz();eI(0,`
        `),Ru(1,`tr`),eI(2,`
          `),Ru(3,`td`),eI(4),Rv(),eI(5,`
          `),Ru(6,`td`),eI(7),Rv(),eI(8,`
          `),Ru(9,`td`,27),eI(10,`
            `),Ru(11,`code`),eI(12),Rv(),eI(13,`
          `),Rv(),eI(14,`
          `),Ru(15,`td`,28),eI(16,`
            `),Ru(17,`code`),eI(18),Rv(),eI(19,`
          `),Rv(),eI(20,`
          `),Ru(21,`td`,26),eI(22,`
            `),Ru(23,`input`,29),cL(24,`translate`),_O(),lI(`ngModelChange`,function(r){let s=$k(e).$implicit;return Vz(s.IRCode,r)||(s.IRCode=r),Zk(r)}),np(`keydown.enter`,function(){$k(e);let r=LD();return Zk(r.updateCasaiaDevices())}),Rv(),eI(25,`
            `),Ru(26,`div`,30),eI(27),cL(28,`translate`),Rv(),eI(29,`
          `),Rv(),eI(30,`
        `),Rv(),eI(31,`
      `)}if(t&2){let e=a.$implicit,n=LD();NC(4),jv(e.Name),NC(3),jv(e.Model),NC(5),jv(e.NwkId),NC(6),jv(e.IEEE),NC(5),WD(`casaia-modified`,n.isModified(e))(`is-invalid`,n.isModified(e)&&!n.isValidIRCode(e.IRCode)),sI(`ngModel`,e.IRCode),Qu(`aria-label`,uL(24,11,`manufacturer.casaia.ircode`)+` `+e.Name),LO(),NC(4),jv(uL(28,13,`manufacturer.casaia.ircode_invalid`))}}var lt=(()=>{class t{apiService;toastr;translate;rows=[];saving=!1;isModified=ee;isValidIRCode=se;constructor(e,n,r){this.apiService=e,this.toastr=n,this.translate=r}ngOnInit(){this.getCasaiaDevices()}get modifiedCount(){return this.rows.filter(ee).length}get canSave(){return!this.saving&&de(this.rows)!==null}discard(){this.rows.forEach(e=>e.IRCode=e.savedIRCode)}updateCasaiaDevices(){let e=de(this.rows);e&&(this.saving=!0,this.apiService.putCasiaIrcode(e).subscribe({next:()=>{this.saving=!1,this.getCasaiaDevices(),this.toastr.success(this.translate.instant(`api.global.succes.saved.notify`))},error:()=>this.saving=!1}))}useCode(e){let n=this.rows.find(r=>r.IEEE===e.ieee);n&&(n.IRCode=e.code)}codeSaved(e){let n=this.rows.find(r=>r.IEEE===e.ieee);n&&(n.IRCode=n.savedIRCode=e.code)}getCasaiaDevices(){this.apiService.getCasiaDevices().subscribe(e=>this.rows=nt(e))}static ɵfac=function(n){return new(n||t)(He(ate),He(ux),He(oo))};static ɵcmp=Zu({type:t,selectors:[[`app-manufacturer-casaia`]],standalone:!1,decls:38,vars:30,consts:[[`dt1`,``],[1,`card`],[1,`card-header`,`d-flex`,`flex-wrap`,`align-items-center`,`gap-2`],[1,`flex-grow-1`],[`type`,`button`,1,`btn`,`btn-sm`,`btn-primary`,3,`click`,`disabled`],[1,`card-body`],[1,`mb-1`],[1,`small`,`text-body-secondary`,`mb-3`],[`styleClass`,`p-datatable-sm`,`dataKey`,`NwkId`,3,`globalFilterFields`,`rowHover`,`value`,`rows`,`paginator`,`showCurrentPageReport`,`currentPageReportTemplate`,`rowsPerPageOptions`,`scrollable`],[`pTemplate`,`header`],[`pTemplate`,`body`],[3,`useCode`,`saved`,`rows`],[1,`small`,`text-body-secondary`],[`type`,`button`,1,`btn`,`btn-sm`,`btn-outline-secondary`,3,`click`,`disabled`],[1,`input-group`,`input-group-sm`,`casaia-search`,`mb-2`],[1,`input-group-text`],[1,`fas`,`fa-search`],[`type`,`search`,1,`form-control`,3,`input`,`placeholder`],[`pSortableColumn`,`Name`],[`field`,`Name`],[`pSortableColumn`,`Model`],[`field`,`Model`],[`pSortableColumn`,`NwkId`,1,`d-none`,`d-md-table-cell`],[`field`,`NwkId`],[`pSortableColumn`,`IEEE`,1,`d-none`,`d-lg-table-cell`],[`field`,`IEEE`],[1,`casaia-ircode`],[1,`d-none`,`d-md-table-cell`],[1,`d-none`,`d-lg-table-cell`],[`type`,`text`,`inputmode`,`numeric`,`maxlength`,`4`,1,`form-control`,`form-control-sm`,3,`ngModelChange`,`keydown.enter`,`ngModel`],[1,`invalid-feedback`]],template:function(n,r){n&1&&(Ru(0,`div`,1),eI(1,`
  `),Ru(2,`div`,2),eI(3,`
    `),Ru(4,`span`,3),eI(5),cL(6,`translate`),Rv(),eI(7,`
    `),xD(8,pi,9,10),Ru(9,`button`,4),np(`click`,function(){return r.updateCasaiaDevices()}),eI(10),cL(11,`translate`),Rv(),eI(12,`
  `),Rv(),eI(13,`
  `),Ru(14,`div`,5),eI(15,`
    `),Ru(16,`p`,6),eI(17),cL(18,`translate`),Rv(),eI(19,`
    `),Ru(20,`p`,7),eI(21),cL(22,`translate`),Rv(),eI(23,`

    `),xD(24,ui,10,4),Ru(25,`p-table`,8,0),cL(27,`translate`),eI(28,`
      `),ID(29,fi,32,15,`ng-template`,9),eI(30,`
      `),ID(31,_i,32,15,`ng-template`,10),eI(32,`
    `),Rv(),eI(33,`
  `),Rv(),eI(34,`
`),Rv(),eI(35,`

`),Ru(36,`app-casaia-ir`,11),np(`useCode`,function(V){return r.useCode(V)})(`saved`,function(V){return r.codeSaved(V)}),Rv(),eI(37,`
`)),n&2&&(NC(5),jv(uL(6,18,`manufacturer.casaia.header`)),NC(3),MD(r.modifiedCount>0?8:-1),NC(),Pv(`disabled`,!r.canSave),NC(),Bv(`
      `,uL(11,20,`manufacturer.casaia.validate.button`),`
    `),NC(7),jv(uL(18,22,`manufacturer.casaia.subtitle`)),NC(4),jv(uL(22,24,`manufacturer.casaia.ircode_hint`)),NC(3),MD(r.rows.length>10?24:-1),NC(),Pv(`currentPageReportTemplate`,$z(uL(27,26,`TOTAL`)))(`globalFilterFields`,Jz(28,si))(`rowHover`,!0)(`value`,r.rows)(`rows`,10)(`paginator`,r.rows.length>10)(`showCurrentPageReport`,!0)(`rowsPerPageOptions`,Jz(29,di))(`scrollable`,!0),NC(11),Pv(`rows`,r.rows))},dependencies:[wp,Zo,Cf,bo,Pc,Qt$1,$8,G8,ot,e9],styles:[`.casaia-search[_ngcontent-%COMP%]{max-width:22rem}.casaia-ircode[_ngcontent-%COMP%]{width:9rem}.casaia-modified[_ngcontent-%COMP%]:not(.is-invalid){border-color:var(--%NS%bs-primary);box-shadow:inset .25rem 0 0 var(--%NS%bs-primary)}code[_ngcontent-%COMP%]{color:var(--%NS%bs-secondary-color)}`],changeDetection:1})}return t})();var ct=(()=>{class t{apiService;devices=null;loading=!1;constructor(e){this.apiService=e}ngOnInit(){this.load()}load(){this.loading=!0,this.apiService.getGammaTroniqueTicmeter().subscribe({next:e=>{this.devices=(e??[]).map(Qe),this.loading=!1},error:()=>this.loading=!1})}static ɵfac=function(n){return new(n||t)(He(ate))};static ɵcmp=Zu({type:t,selectors:[[`app-manufacturer-gamma`]],standalone:!1,decls:2,vars:2,consts:[[`prefix`,`manufacturer.gamma`,3,`refresh`,`devices`,`loading`]],template:function(n,r){n&1&&(Ru(0,`app-tic-meter`,0),np(`refresh`,function(){return r.load()}),Rv(),eI(1,`
`)),n&2&&Pv(`devices`,r.devices)(`loading`,r.loading)},dependencies:[G],encapsulation:2,changeDetection:1})}return t})();var st=(()=>{class t{apiService;devices=null;loading=!1;constructor(e){this.apiService=e}ngOnInit(){this.load()}load(){this.loading=!0,this.apiService.getChameleonTicmeter().subscribe({next:e=>{this.devices=(e??[]).map(Ze),this.loading=!1},error:()=>this.loading=!1})}static ɵfac=function(n){return new(n||t)(He(ate))};static ɵcmp=Zu({type:t,selectors:[[`app-manufacturer-chameleon`]],standalone:!1,decls:2,vars:2,consts:[[`prefix`,`manufacturer.chameleon`,3,`refresh`,`devices`,`loading`]],template:function(n,r){n&1&&(Ru(0,`app-tic-meter`,0),np(`refresh`,function(){return r.load()}),Rv(),eI(1,`
`)),n&2&&Pv(`devices`,r.devices)(`loading`,r.loading)},dependencies:[G],encapsulation:2,changeDetection:1})}return t})();var xi=[{path:`casaia`,component:lt,data:{title:`manufacturer.casaia`}},{path:`zlinky`,component:it,data:{title:`manufacturer.zlinky`}},{path:`gamma`,component:ct,data:{title:`manufacturer.gamma`}},{path:`chameleon`,component:st,data:{title:`manufacturer.chameleon`}}];var dt=(()=>{class t{static ɵfac=function(n){return new(n||t)};static ɵmod=mi$1({type:t});static ɵinj=Gn({imports:[by.forChild(xi),by]})}return t})();var On=(()=>{class t{static ɵfac=function(n){return new(n||t)};static ɵmod=mi$1({type:t});static ɵinj=Gn({imports:[dt,bR]})}return t})();export{On as ManufacturerModule};
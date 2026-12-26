import{n as r,t as o}from"./chunk-BCm2WUo_.js";import{$r as uL,$t as ID,An as Ru,At as Ar$1,B as bR,Bn as X,Br as qD,Bt as CD,Cn as PD,Cr as jv,D as Hu,Dn as Qu,Dr as mi$1,Er as lz,Et as $,F as Y0,Fn as Vz,Fr as oI,G as cy,Gr as re,H as bl$1,Hr as qz,I as YS,In as W0,Jn as Zz,Jr as sI,Jt as Gr$1,Kn as Zk,L as Zo$1,Ln as WD,Mr as np,Mt as Az,N as Rf,O as If,Or as mn$1,Ot as $k,P as Ur$1,Pn as Vt,Pr as nz,Q as ly,Qn as _v,Qr as tz,Qt as I1,R as Zp,Rr as oo$1,Rt as Bv,S as Af,T as Ef,Tr as lI,U as bo$1,Un as Yt,Ut as E1,V as bf,Vr as qR,W as cD,Wr as rI,Wt as FD,Xn as _O,Xr as tL,Yn as _0,Yt as He$1,_r as hn$1,_t as p$1,a,ai as xD,ar as de,at as wp,bn as O1,br as iI,cn as Ls,cr as e9,dn as MD,dr as eo$1,ei as ux,en as Id,er as ate,fr as ge,gn as NC,gr as hL,gt as o$1,hn as N1,i as t,in as Jz,ir as dI,j as Qp,jn as Rv,jr as nn$1,jt as At,k as Of,kn as RD,kr as nI,kt as $z,l as m,li as zv,ln as Lv,lr as eI,mi as x,mt as R,n as a$1,nn as JJ,nr as cL,nt as py,oi as xi$1,on as LD,or as dz,ot as zg,pi as w,pn as Mi$1,q as ff,qn as Zu,qt as Gn,rn as Ju,s as d,sn as LO,t as p,ti as uz,tn as JE,tr as by,tt as ph,u,un as M1,ur as eL,vt as s,wn as Pv,wr as kh,x as $u,yr as hz,zn as Wz,zr as pL}from"./main-UFTAEA3H.js";import{t as i}from"./chunk-DQbvI_vU.js";var Ie=255;var Ze=240;var He=(()=>{class i{apiService;seconds$=new Yt(null);ticker=null;constructor(t){this.apiService=t}refresh(){return this.apiService.getPermitToJoin().pipe($(t=>t?.PermitToJoin??0),nn$1(t=>this.set(t)))}set(t){this.seconds$.next(t),this.counting(t)&&!this.ticker&&(this.ticker=_0(1e3).subscribe(()=>{let o=this.seconds$.value;this.counting(o)?this.seconds$.next(o-1):(this.ticker?.unsubscribe(),this.ticker=null)}))}counting(t){return t!==null&&t>0&&t!==Ie}static ɵfac=function(o){return new(o||i)(de(ate))};static ɵprov=re({token:i,factory:i.ɵfac,providedIn:`root`})}return i})();function he(i){let d=Math.max(0,i??0);return Math.floor(d/60)+`:`+String(d%60).padStart(2,`0`)}var Ii=[`tabBar`];var ki=()=>({action:`pairing`});var Mi=i=>({commit:i});var Oi=i=>({time:i});var Ni=()=>({action:`group`});var Bi=()=>({action:`plugin`});var Fi=i=>({action:i});var Vi=i=>[`/admin`,i];var Ai=(i,d)=>d.action;var Di=(i,d)=>d.path;function Ri(i,d){if(i&1&&(eI(0,`
      `),Ru(1,`div`,12),eI(2),Rv(),eI(3,`
      `),Ru(4,`div`,5),eI(5),Rv(),eI(6,`
    `)),i&2){let t=LD();NC(2),jv(t.identity?.version||`—`),NC(3),jv(t.identity?.branch)}}function Li(i,d){if(i&1&&(eI(0,`
      `),Ru(1,`div`,4),eI(2),cL(3,`translate`),Rv(),eI(4,`
      `),Ru(5,`div`,8),eI(6),cL(7,`translate`),Rv(),eI(8,`
    `)),i&2){let t=LD();NC(),Pv(`title`,t.identity.gitBranch),NC(),Bv(`
        `,t.identity.gitBranch||uL(3,3,`dashboard.kpi.plugin.detached`),`
      `),NC(4),jv(pL(7,5,`dashboard.kpi.plugin.commit`,eL(8,Mi,t.identity.commit)))}}function ji(i,d){i&1&&(eI(0,`
      `),Ru(1,`div`,7),eI(2,`—`),Rv(),eI(3,`
    `))}function Wi(i,d){i&1&&(eI(0,`
      `),Ju(1,`div`,13),eI(2,`
      `),Ju(3,`div`,14),eI(4,`
    `))}function zi(i,d){if(i&1&&(eI(0,`
      `),Ju(1,`div`,13),eI(2,`
      `),Ru(3,`div`,8),eI(4),cL(5,`translate`),Rv(),eI(6,`
    `)),i&2){let t=LD();NC(4),jv(pL(5,1,`admin.status.pairing.left`,eL(4,Oi,t.pairingLeft)))}}function Gi(i,d){i&1&&(eI(0,`
      `),Ju(1,`div`,15),eI(2,`
      `),Ru(3,`div`,8),eI(4),cL(5,`translate`),Rv(),eI(6,`
    `)),i&2&&(NC(4),Bv(``,uL(5,1,`admin.pairing`),` →`))}function $i(i,d){if(i&1&&(eI(0,`
    `),Ru(1,`a`,16),eI(2,`
      `),Ru(3,`div`,3),Ju(4,`span`,17),eI(5),cL(6,`translate`),Rv(),eI(7,`
      `),Ru(8,`div`,12),eI(9),Rv(),eI(10,`
      `),Ru(11,`div`,5),eI(12),Rv(),eI(13,`
    `),Rv(),eI(14,`
  `)),i&2){let t=LD();NC(5),jv(uL(6,3,`admin.status.ota`)),NC(4),jv(t.otaProgress||`…`),NC(3),jv(t.otaDevice)}}function qi(i,d){i&1&&(eI(0,`
    `),Ru(1,`a`,9),eI(2,`
      `),Ru(3,`div`,3),Ju(4,`span`,17),eI(5),cL(6,`translate`),Rv(),eI(7,`
      `),Ju(8,`div`,18),eI(9,`
      `),Ju(10,`div`,19),eI(11,`
    `),Rv(),eI(12,`
  `)),i&2&&(NC(),Pv(`queryParams`,Jz(4,Ni)),NC(4),jv(uL(6,2,`admin.group`)))}function Zi(i,d){i&1&&(eI(0,`
    `),Ru(1,`a`,20),eI(2,`
      `),Ru(3,`div`,3),Ju(4,`span`,21),eI(5),cL(6,`translate`),Rv(),eI(7,`
      `),Ju(8,`div`,22),eI(9,`
      `),Ru(10,`div`,8),eI(11),cL(12,`translate`),Rv(),eI(13,`
    `),Rv(),eI(14,`
  `)),i&2&&(NC(),Pv(`queryParams`,Jz(7,Bi)),NC(4),jv(uL(6,3,`admin.status.restart`)),NC(6),Bv(``,uL(12,5,`admin.plugin`),` →`))}function Hi(i,d){if(i&1&&(eI(0,`
    `),Ru(1,`a`,23),eI(2),cL(3,`translate`),Rv(),eI(4,`
  `)),i&2){let t=d.$implicit,o=LD();NC(),WD(`active`,o.active===t.action),Pv(`queryParams`,eL(7,Fi,t.action)),Qu(`aria-current`,o.active===t.action?`page`:null),NC(),jv(uL(3,5,t.label))}}function Ui(i,d){if(i&1&&(eI(0,`
    `),Ru(1,`a`,24),eI(2),cL(3,`translate`),Rv(),eI(4,`
  `)),i&2){let t=d.$implicit,o=LD();NC(),WD(`active`,o.active===t.path),Pv(`routerLink`,eL(7,Vi,t.path)),Qu(`aria-current`,o.active===t.path?`page`:null),NC(),jv(uL(3,5,t.label))}}var me=(()=>{class i extends p{apiService;pairingState;active;tabBar;plugin;identity;pluginTone=`secondary`;coordinatorTone=`secondary`;coordinator;channel=null;permitToJoin=null;otaDevice=null;otaProgress=null;groupScan=!1;restartNeeded=0;tabs=[{action:`plugin`,label:`admin.plugin`},{action:`pairing`,label:`admin.pairing`},{action:`group`,label:`admin.group`},{action:`coordinator`,label:`admin.coordinator`}];pages=[{path:`firmware`,label:`admin.firmware`},{path:`command`,label:`tools.command`},{path:`binding`,label:`tools.tabs.bindrep`}];constructor(t,o){super(),this.apiService=t,this.pairingState=o}ngOnInit(){this.apiService.getPlugin().subscribe(t=>{this.plugin=t,this.identity=a(t),this.pluginTone=a$1(t)}),this.apiService.getCoordinator().subscribe(t=>{this.coordinator=t,this.channel=d(t)}),this.subs.sink=this.pairingState.seconds$.subscribe(t=>this.permitToJoin=t),this.pairingState.refresh().subscribe(),this.apiService.getPluginhealth().subscribe(t$1=>{this.coordinatorTone=t(t$1);let o=s(t$1);this.otaDevice=o.map(n=>n.nwkid).join(`, `)||null,this.otaProgress=o.map(n=>n.progress).join(`, `),this.groupScan=t$1?.GroupStatus===`scan`}),this.apiService.getRestartNeeded().subscribe(t=>this.restartNeeded=t?.RestartNeeded??0)}ngOnChanges(){this.showActiveTab()}ngAfterViewInit(){this.showActiveTab()}showActiveTab(){setTimeout(()=>{let t=this.tabBar?.nativeElement,o=t?.querySelector(`.active`);if(t&&o){let n=o.getBoundingClientRect().left-t.getBoundingClientRect().left;t.scrollLeft+=n-(t.clientWidth-o.clientWidth)/2}})}get radio(){return this.plugin?this.plugin.Zigpy?Ji[this.plugin.Mode1]||this.plugin.Mode1||`zigpy`:`ZiGate`:``}get coordinatorBoard(){return u(this.coordinator,this.plugin)||`—`}get coordinatorName(){return m(this.coordinator,this.plugin)||`—`}get firmware(){return this.plugin?.CoordinatorFirmwareVersion||this.plugin?.FirmwareVersion||`—`}get megahertz(){return this.channel===null?null:2405+5*(this.channel-11)}get pairingOpen(){return(this.permitToJoin??0)>0}get pairingPermanent(){return this.permitToJoin===Ie}get pairingLeft(){return he(this.permitToJoin)}static ɵfac=function(o){return new(o||i)(He$1(ate),He$1(He))};static ɵcmp=Zu({type:i,selectors:[[`app-admin-tabs`]],viewQuery:function(o,n){if(o&1&&FD(Ii,5),o&2){let s;zv(s=Lv())&&(n.tabBar=s.first)}},inputs:{active:`active`},standalone:!1,features:[CD,eo$1],decls:79,vars:48,consts:[[`tabBar`,``],[`role`,`status`,1,`figures`],[1,`figure`],[1,`figure-label`],[1,`figure-value`,`text-truncate`,3,`title`],[1,`figure-detail`,`text-truncate`],[`translate`,`admin.status.firmware.detail`,1,`figure-detail`],[1,`figure-value`],[1,`figure-detail`],[`routerLink`,`/admin`,1,`figure`,3,`queryParams`],[1,`dot`],[1,`page-tabs`],[1,`figure-value`,`text-truncate`],[`translate`,`admin.status.pairing.open`,1,`figure-value`],[`translate`,`admin.status.pairing.permanent`,1,`figure-detail`],[`translate`,`admin.status.pairing.closed`,1,`figure-value`],[`routerLink`,`/admin/firmware`,1,`figure`],[1,`dot`,`dot-info`],[`translate`,`admin.status.scanning`,1,`figure-value`,`text-truncate`],[`translate`,`admin.status.groupscan`,1,`figure-detail`],[`routerLink`,`/admin`,1,`figure`,`figure-warning`,3,`queryParams`],[1,`dot`,`dot-warning`],[`translate`,`admin.status.restart.value`,1,`figure-value`],[`routerLink`,`/admin`,1,`page-tab`,3,`queryParams`],[1,`page-tab`,3,`routerLink`]],template:function(o,n){o&1&&(Ru(0,`div`,1),eI(1,`
  `),Ru(2,`div`,2),eI(3,`
    `),Ru(4,`div`,3),Ju(5,`span`),eI(6),cL(7,`translate`),Rv(),eI(8,`
    `),xD(9,Ri,7,2)(10,Li,9,10)(11,ji,4,0),Rv(),eI(12,`
  `),Ru(13,`div`,2),eI(14,`
    `),Ru(15,`div`,3),Ju(16,`span`),eI(17),cL(18,`translate`),Rv(),eI(19,`
    `),Ru(20,`div`,4),eI(21),Rv(),eI(22,`
    `),Ru(23,`div`,5),eI(24),Rv(),eI(25,`
  `),Rv(),eI(26,`
  `),Ru(27,`div`,2),eI(28,`
    `),Ru(29,`div`,3),Ju(30,`span`),eI(31),cL(32,`translate`),Rv(),eI(33,`
    `),Ru(34,`div`,4),eI(35),Rv(),eI(36,`
    `),Ju(37,`div`,6),eI(38,`
  `),Rv(),eI(39,`
  `),Ru(40,`div`,2),eI(41,`
    `),Ru(42,`div`,3),Ju(43,`span`),eI(44),cL(45,`translate`),Rv(),eI(46,`
    `),Ru(47,`div`,7),eI(48),Rv(),eI(49,`
    `),Ru(50,`div`,8),eI(51),Rv(),eI(52,`
  `),Rv(),eI(53,`
  `),Ru(54,`a`,9),eI(55,`
    `),Ru(56,`div`,3),eI(57,`
      `),Ju(58,`span`,10),eI(59),cL(60,`translate`),Rv(),eI(61,`
    `),xD(62,Wi,5,0)(63,zi,7,6)(64,Gi,7,3),Rv(),eI(65,`
  `),xD(66,$i,15,5),xD(67,qi,13,5),xD(68,Zi,15,8),Rv(),eI(69,`

`),Ru(70,`nav`,11,0),cL(72,`translate`),eI(73,`
  `),PD(74,Hi,5,9,null,null,Ai),PD(76,Ui,5,9,null,null,Di),Rv(),eI(78,`
`)),o&2&&(NC(5),Az(Zz(`dot dot-`,n.pluginTone)),NC(),jv(uL(7,35,`dashboard.kpi.plugin`)),NC(3),MD(n.identity?.release?9:n.identity?10:11),NC(7),Az(Zz(`dot dot-`,n.coordinatorTone)),NC(),jv(uL(18,37,`admin.status.radio`)),NC(3),Pv(`title`,n.coordinatorName),NC(),jv(n.coordinatorBoard),NC(3),jv(n.radio),NC(6),Az(Zz(`dot dot-`,n.coordinatorTone)),NC(),jv(uL(32,39,`admin.status.firmware`)),NC(3),Pv(`title`,n.firmware),NC(),jv(n.firmware),NC(8),Az(Zz(`dot dot-`,n.coordinatorTone)),NC(),jv(uL(45,41,`admin.status.channel`)),NC(4),jv(n.channel??`—`),NC(3),jv(n.channel!==null?n.megahertz+` MHz`:``),NC(3),Pv(`queryParams`,Jz(47,ki)),NC(4),WD(`dot-success`,n.pairingOpen)(`dot-secondary`,!n.pairingOpen),NC(),Bv(`
      `,uL(60,43,`admin.status.pairing`),`
    `),NC(3),MD(n.pairingPermanent?62:n.pairingOpen?63:64),NC(4),MD(n.otaDevice?66:-1),NC(),MD(n.groupScan?67:-1),NC(),MD(n.restartNeeded>0?68:-1),NC(2),Qu(`aria-label`,uL(72,45,`admin.tabs.label`)),NC(4),RD(n.tabs),NC(2),RD(n.pages))},dependencies:[kh,JJ,e9],styles:[`.figures[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.75rem;margin:1rem 0}.figure[_ngcontent-%COMP%]{flex:1 1 9.5rem;min-width:0;padding:.75rem 1rem;color:var(--%NS%bs-body-color);text-decoration:none;background-color:var(--%NS%bs-body-bg);border:1px solid var(--%NS%bs-border-color);border-radius:var(--%NS%bs-border-radius-lg)}button.figure[_ngcontent-%COMP%]{display:flex;flex-direction:column;text-align:start}a.figure[_ngcontent-%COMP%]:hover, button.figure[_ngcontent-%COMP%]:hover, .figure-active[_ngcontent-%COMP%]{border-color:var(--%NS%bs-primary)}.figure-active[_ngcontent-%COMP%]{box-shadow:inset 0 0 0 1px var(--%NS%bs-primary)}.figure-warning[_ngcontent-%COMP%]{background-color:var(--%NS%bs-warning-bg-subtle);border-color:var(--%NS%bs-warning-border-subtle)}.figure-label[_ngcontent-%COMP%]{display:flex;gap:.5rem;align-items:center;font-size:.75rem;font-weight:600;color:var(--%NS%bs-secondary-color);text-transform:uppercase;letter-spacing:.04em}.figure-value[_ngcontent-%COMP%]{margin-top:.25rem;font-size:1.375rem;font-weight:600;line-height:1.2;font-variant-numeric:tabular-nums}.figure-detail[_ngcontent-%COMP%]{min-height:1.2rem;font-size:.8125rem;color:var(--%NS%bs-secondary-color)}.page-tabs[_ngcontent-%COMP%]{display:flex;gap:.25rem;overflow-x:auto;margin-bottom:1.25rem;border-bottom:1px solid var(--%NS%bs-border-color)}.page-tab[_ngcontent-%COMP%]{margin-bottom:-1px;padding:.625rem .875rem;color:var(--%NS%bs-secondary-color);white-space:nowrap;border-bottom:2px solid transparent}.page-tab[_ngcontent-%COMP%]:hover{color:var(--%NS%bs-body-color)}.page-tab.active[_ngcontent-%COMP%]{font-weight:600;color:var(--%NS%bs-body-color);border-bottom-color:var(--%NS%bs-primary)}button.page-tab[_ngcontent-%COMP%]{background:none;border-width:0 0 2px}`],changeDetection:1})}return i})();var Ji={ZigpyZNP:`Texas Instruments · zigpy-znp`,ZigpyEZSP:`Silicon Labs · bellows`,ZigpydeCONZ:`deCONZ · zigpy-deconz`,ZigpyBLZ:`Bouffalo Lab · zigpy-blz`};function Qi(i,d){if(i&1&&(eI(0,`
          `),Ju(1,`dt`,19),eI(2,`
          `),Ru(3,`dd`),eI(4),Rv(),eI(5,`
        `)),i&2){let t=LD();NC(4),jv(t.identity.version||`—`)}}function Yi(i,d){i&1&&(eI(0),cL(1,`translate`)),i&2&&Bv(`
            `,uL(1,1,`dashboard.kpi.plugin.detached`),`
          `)}function Ki(i,d){if(i&1&&eI(0),i&2){let t=LD();Bv(`
            `,t.identity?.branch||`—`,`
          `)}}function Xi(i,d){if(i&1&&(eI(0,`
          `),Ju(1,`dt`,20),eI(2,`
          `),Ru(3,`dd`,21),eI(4),Rv(),eI(5,`
        `)),i&2){let t=LD();NC(4),jv(t.identity.commit)}}function en(i,d){i&1&&(eI(0,`
                `),Ju(1,`span`,22),eI(2,`
              `))}function tn(i,d){i&1&&(eI(0,`
                `),Ju(1,`span`,23),eI(2,`
              `))}function nn(i,d){i&1&&(eI(0,`
                `),Ju(1,`span`,24),eI(2,`
              `))}function on(i,d){i&1&&(eI(0,`
                `),Ju(1,`span`,25),eI(2,`
              `))}function an(i,d){if(i&1&&(eI(0,`
        `),Ru(1,`pre`,26),eI(2),Rv(),eI(3,`
      `)),i&2){let t=LD();NC(2),jv(t.output)}}function rn(i,d){if(i&1){let t=lz();eI(0,`
          `),Ru(1,`button`,27),np(`click`,function(){$k(t);let n=LD();return Zk(n.upgrade())}),eI(2),cL(3,`translate`),Rv(),eI(4,`
          `),Ru(5,`button`,28),np(`click`,function(){$k(t);let n=LD(),s=hz(87);return Zk(n.confirmRestart(s))}),eI(6),cL(7,`translate`),Rv(),eI(8,`
        `)}i&2&&(NC(2),Bv(`
            `,uL(3,2,`admin.plugin.upgrade.again`),`
          `),NC(4),Bv(`
            `,uL(7,4,`admin.plugin.restart.now`),`
          `))}function ln(i,d){i&1&&(eI(0,`
              `),Ju(1,`span`,30),eI(2,`
            `))}function dn(i,d){if(i&1){let t=lz();eI(0,`
          `),Ru(1,`button`,29),np(`click`,function(){$k(t);let n=LD();return Zk(n.upgrade())}),eI(2,`
            `),xD(3,ln,3,0),eI(4),cL(5,`translate`),Rv(),eI(6,`
        `)}if(i&2){let t=LD();NC(),Pv(`disabled`,t.state===`running`),NC(2),MD(t.state===`running`?3:-1),NC(),Bv(`
            `,uL(5,3,`admin.plugin.upgrade.button`),`
          `)}}function sn(i,d){if(i&1){let t=lz();eI(0,`
  `),Ru(1,`div`,31),eI(2,`
    `),Ju(3,`h4`,32),eI(4,`
    `),Ru(5,`button`,33),np(`click`,function(){let n=$k(t).$implicit;return Zk(n.dismiss(`cross`))}),Rv(),eI(6,`
  `),Rv(),eI(7,`
  `),Ju(8,`div`,34),eI(9,`
  `),Ru(10,`div`,35),eI(11,`
    `),Ru(12,`button`,36),np(`click`,function(){let n=$k(t).$implicit;return Zk(n.dismiss(`cancel`))}),Rv(),eI(13,`
    `),Ru(14,`button`,37),np(`click`,function(){let n=$k(t).$implicit;return Zk(n.close(`restart`))}),Rv(),eI(15,`
  `),Rv(),eI(16,`
`)}}var Xt=(()=>{class i{apiService;headerService;modalService;toastr;translate;plugin;identity;state=`idle`;output=``;constructor(t,o,n,s,x){this.apiService=t,this.headerService=o,this.modalService=n,this.toastr=s,this.translate=x}ngOnInit(){this.apiService.getPlugin().subscribe(t=>{this.plugin=t,this.identity=a(t)})}upgrade(){this.state=`running`,this.output=``,this.apiService.getUpgradePlugin().pipe(Gr$1(()=>{this.state===`running`&&(this.state=`failed`)})).subscribe(t=>{this.output=t?.result??``,t?.ReturnCode===0?(this.state=`done`,this.toastr.success(this.translate.instant(`admin.plugin.update.success`)),this.headerService.setRestart(!0)):(this.state=`failed`,this.toastr.error(this.translate.instant(`admin.plugin.update.error`)))})}confirmRestart(t){this.modalService.open(t,{ariaLabelledBy:`restart-title`}).result.then(()=>this.restart(),()=>{})}restart(){this.apiService.getReloadPlugin().subscribe(()=>{this.toastr.success(this.translate.instant(`admin.plugin.reload.notify`)),this.headerService.setRestart(!1)})}static ɵfac=function(o){return new(o||i)(He$1(ate),He$1(R),He$1(Y0),He$1(ux),He$1(oo$1))};static ɵcmp=Zu({type:i,selectors:[[`app-admin-plugin`]],standalone:!1,decls:89,vars:18,consts:[[`restartModal`,``],[1,`plugin-grid`],[1,`card`],[1,`card-body`],[`translate`,`admin.plugin.upgrade.title`,1,`card-title`],[`translate`,`admin.plugin.upgrade.subtitle`,1,`hint`],[1,`facts`],[`translate`,`admin.plugin.branch`],[`translate`,`admin.plugin.certified`],[1,`steps`],[1,`step-number`],[`translate`,`admin.plugin.step.upgrade`],[`translate`,`admin.plugin.step.restart`],[`translate`,`admin.plugin.step.restart.hint`,1,`hint`],[1,`actions`],[`translate`,`admin.plugin.restart.title`,1,`card-title`],[1,`action-row`],[`translate`,`admin.plugin.restart.hint`,1,`hint`],[`type`,`button`,1,`btn`,`btn-outline-danger`,3,`click`],[`translate`,`admin.plugin.installed`],[`translate`,`admin.plugin.commit`],[1,`font-monospace`],[`translate`,`admin.plugin.step.upgrade.running`,1,`hint`],[`translate`,`admin.plugin.step.upgrade.done`,1,`hint`],[`translate`,`admin.plugin.step.upgrade.failed`,1,`hint`,`text-danger-emphasis`],[`translate`,`admin.plugin.step.upgrade.hint`,1,`hint`],[1,`console`],[`type`,`button`,1,`btn`,`btn-outline-secondary`,3,`click`],[`type`,`button`,1,`btn`,`btn-primary`,3,`click`],[`type`,`button`,1,`btn`,`btn-primary`,3,`click`,`disabled`],[`aria-hidden`,`true`,1,`spinner-border`,`spinner-border-sm`,`me-1`],[1,`modal-header`],[`id`,`restart-title`,`translate`,`admin.plugin.reload.alert.title`,1,`modal-title`],[`type`,`button`,`aria-label`,`Close`,1,`btn-close`,3,`click`],[`translate`,`admin.plugin.restart.hint`,1,`modal-body`],[1,`modal-footer`],[`type`,`button`,`translate`,`admin.plugin.reload.alert.cancel`,1,`btn`,`btn-outline-secondary`,3,`click`],[`type`,`button`,`translate`,`admin.plugin.reload.alert.erase`,1,`btn`,`btn-danger`,3,`click`]],template:function(o,n){if(o&1){let s=lz();Ru(0,`div`,1),eI(1,`
  `),Ru(2,`section`,2),eI(3,`
    `),Ru(4,`div`,3),eI(5,`
      `),Ju(6,`h2`,4),eI(7,`
      `),Ju(8,`p`,5),eI(9,`

      `),Ru(10,`dl`,6),eI(11,`
        `),eI(12,`
        `),xD(13,Qi,6,1),Ju(14,`dt`,7),eI(15,`
        `),Ru(16,`dd`),eI(17,`
          `),xD(18,Yi,2,3)(19,Ki,1,1),Rv(),eI(20,`
        `),xD(21,Xi,6,1),Ju(22,`dt`,8),eI(23,`
        `),Ru(24,`dd`),eI(25),Rv(),eI(26,`
      `),Rv(),eI(27,`

      `),Ru(28,`ol`,9),eI(29,`
        `),Ru(30,`li`),eI(31,`
          `),Ru(32,`span`,10),eI(33,`1`),Rv(),eI(34,`
          `),Ru(35,`div`),eI(36,`
            `),Ju(37,`b`,11),eI(38,`
            `),xD(39,en,3,0)(40,tn,3,0)(41,nn,3,0)(42,on,3,0),eI(43,`
          `),Rv(),eI(44,`
        `),Rv(),eI(45,`
        `),Ru(46,`li`),eI(47,`
          `),Ru(48,`span`,10),eI(49,`2`),Rv(),eI(50,`
          `),Ru(51,`div`),eI(52,`
            `),Ju(53,`b`,12),eI(54,`
            `),Ju(55,`span`,13),eI(56,`
          `),Rv(),eI(57,`
        `),Rv(),eI(58,`
      `),Rv(),eI(59,`

      `),xD(60,an,4,1),Ru(61,`div`,14),eI(62,`
        `),xD(63,rn,9,6)(64,dn,7,5),Rv(),eI(65,`
    `),Rv(),eI(66,`
  `),Rv(),eI(67,`

  `),Ru(68,`section`,2),eI(69,`
    `),Ru(70,`div`,3),eI(71,`
      `),Ju(72,`h2`,15),eI(73,`
      `),Ru(74,`div`,16),eI(75,`
        `),Ju(76,`span`,17),eI(77,`
        `),Ru(78,`button`,18),np(`click`,function(){$k(s);let y=hz(87);return Zk(n.confirmRestart(y))}),eI(79),cL(80,`translate`),Rv(),eI(81,`
      `),Rv(),eI(82,`
    `),Rv(),eI(83,`
  `),Rv(),eI(84,`
`),Rv(),eI(85,`

`),ID(86,sn,17,0,`ng-template`,null,0,hL),eI(88,`
`)}if(o&2){let s;NC(13),MD(n.identity?.release?13:-1),NC(5),MD(n.identity&&!n.identity.release&&!n.identity.gitBranch?18:19),NC(3),MD(n.identity?.commit?21:-1),NC(4),jv(n.plugin?.CertifiedDbVersion||`—`),NC(7),WD(`step-now`,n.state===`idle`||n.state===`running`)(`step-done`,n.state===`done`)(`step-failed`,n.state===`failed`),NC(7),MD((s=n.state)===`running`?39:s===`done`?40:s===`failed`?41:42),NC(9),WD(`step-now`,n.state===`done`),NC(12),MD(n.output?60:-1),NC(3),MD(n.state===`done`?63:64),NC(16),Bv(`
          `,uL(80,16,`admin.plugin.restart.button`),`
        `)}},dependencies:[JJ,e9],styles:[`.plugin-grid[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:1.25rem;align-items:flex-start}.plugin-grid[_ngcontent-%COMP%] > .card[_ngcontent-%COMP%]{flex:1 1 22rem;min-width:0}.card-title[_ngcontent-%COMP%]{margin-bottom:.25rem;font-size:1rem;font-weight:600}.hint[_ngcontent-%COMP%]{display:block;font-size:.8125rem;color:var(--%NS%bs-secondary-color)}.facts[_ngcontent-%COMP%]{display:grid;grid-template-columns:max-content auto;gap:.375rem 1.25rem;margin:1rem 0}.facts[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%]{font-weight:400;color:var(--%NS%bs-secondary-color)}.facts[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%]{margin:0;overflow-wrap:anywhere}.steps[_ngcontent-%COMP%]{margin:0 0 1rem;padding:0;list-style:none}.steps[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]{display:flex;gap:.75rem;align-items:flex-start;padding:.625rem 0;border-top:1px solid var(--%NS%bs-border-color-translucent)}.steps[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:first-child{border-top:0}.step-number[_ngcontent-%COMP%]{display:inline-flex;flex:none;align-items:center;justify-content:center;width:1.625rem;height:1.625rem;font-size:.8125rem;font-weight:600;color:var(--%NS%bs-secondary-color);background-color:var(--%NS%bs-secondary-bg);border-radius:50%}.step-now[_ngcontent-%COMP%]{color:#fff;background-color:var(--%NS%bs-primary)}.step-done[_ngcontent-%COMP%]{color:#fff;background-color:var(--%NS%bs-success)}.step-failed[_ngcontent-%COMP%]{color:#fff;background-color:var(--%NS%bs-danger)}.console[_ngcontent-%COMP%]{max-height:18rem;margin:0 0 1rem;padding:.75rem .875rem;overflow:auto;font-size:.78rem;color:#d7dae0;white-space:pre-wrap;background-color:#16181d;border-radius:var(--%NS%bs-border-radius)}.actions[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem;justify-content:flex-end}.action-row[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.75rem;align-items:center;justify-content:space-between;margin-top:.5rem}.action-row[_ngcontent-%COMP%]   .hint[_ngcontent-%COMP%]{flex:1 1 14rem}`],changeDetection:1})}return i})();var mn=i=>({ep:i});var pn=(i,d)=>d.nwkId;var _n=(i,d)=>d.Ep;var xn=(i,d)=>d.ClusterId;function un(i,d){if(i&1&&(eI(0),Ru(1,`span`,28),eI(2),Rv(),eI(3,`
            `)),i&2){let t=d.item;Bv(`
              `,t.ZDeviceName,` `),NC(2),Bv(`· `,t._NwkId)}}function gn(i,d){if(i&1){let t=lz();eI(0,`
          `),Ru(1,`ng-select`,27),cL(2,`translate`),cL(3,`translate`),_O(),lI(`ngModelChange`,function(n){$k(t);let s=LD();return Vz(s.router,n)||(s.router=n),Zk(n)}),eI(4,`
            `),ID(5,un,4,2,`ng-template`,21),eI(6,`
          `),Rv(),eI(7,`
        `)}if(i&2){let t=LD();NC(),Pv(`items`,t.routers),sI(`ngModel`,t.router),Pv(`searchable`,!0)(`clearable`,!1)(`placeholder`,uL(2,6,`admin.provisioning.router.placeholder`)),Qu(`aria-label`,uL(3,8,`admin.provisioning.router.placeholder`)),LO()}}function fn(i,d){if(i&1&&(eI(0,`
            `),Ru(1,`div`,32),eI(2),Rv(),eI(3,`
            `),Ru(4,`div`,33),eI(5,`
              `),Ju(6,`div`,34),eI(7,`
            `),Rv(),eI(8,`
          `)),i&2){let t=LD(2);NC(2),jv(t.left),NC(2),Qu(`aria-valuenow`,t.progress),NC(2),qD(`width`,t.progress,`%`)}}function Cn(i,d){if(i&1){let t=lz();eI(0,`
              `),Ru(1,`button`,35),np(`click`,function(){$k(t);let n=LD(2);return Zk(n.extend())}),eI(2),cL(3,`translate`),Rv(),eI(4,`
            `)}if(i&2){let t=LD(2);NC(),Pv(`disabled`,!t.canOpen),NC(),Bv(`
                `,uL(3,2,`admin.provisioning.extend.button`),`
              `)}}function vn(i,d){if(i&1){let t=lz();eI(0,`
          `),Ru(1,`span`,29),eI(2),cL(3,`translate`),Rv(),eI(4,`
          `),xD(5,fn,9,4),Ru(6,`div`,30),eI(7,`
            `),Ru(8,`button`,31),np(`click`,function(){$k(t);let n=LD();return Zk(n.stop())}),eI(9),cL(10,`translate`),Rv(),eI(11,`
            `),xD(12,Cn,5,4),Rv(),eI(13,`
        `)}if(i&2){let t=LD();NC(2),Bv(`
            `,uL(3,4,t.permanent?`admin.provisioning.state.permanent`:`admin.provisioning.state.open`),`
          `),NC(3),MD(t.permanent?-1:5),NC(4),Bv(`
              `,uL(10,6,`admin.provisioning.stop.button`),`
            `),NC(3),MD(t.permanent?-1:12)}}function hn(i,d){if(i&1){let t=lz();eI(0,`
          `),Ju(1,`span`,36),eI(2,`
          `),Ru(3,`div`,30),eI(4,`
            `),Ru(5,`button`,35),np(`click`,function(){$k(t);let n=LD();return Zk(n.openPairing())}),eI(6),cL(7,`translate`),Rv(),eI(8,`
          `),Rv(),eI(9,`
        `)}if(i&2){let t=LD();NC(5),Pv(`disabled`,!t.canOpen),NC(),Bv(`
              `,uL(7,2,`admin.provisioning.open.button`),`
            `)}}function bn(i,d){i&1&&(eI(0,`
        `),Ru(1,`div`,37),eI(2,`
          `),Ju(3,`span`,38),eI(4,`
          `),Ju(5,`span`,39),eI(6,`
        `),Rv(),eI(7,`
      `))}function wn(i,d){i&1&&(eI(0,`
        `),Ju(1,`p`,40),eI(2,`
      `))}function Sn(i,d){if(i&1&&(eI(0,`
                `),Ru(1,`b`),eI(2),Rv(),eI(3,`
                `),Ru(4,`span`,44),eI(5),Rv(),eI(6,`
              `)),i&2){let t=LD().$implicit;NC(2),jv(d),NC(3),Bv(` · `,t.nwkId)}}function yn(i,d){if(i&1&&(eI(0,`
                `),Ru(1,`b`,45),eI(2),Rv(),eI(3,`
              `)),i&2){let t=LD().$implicit;NC(2),jv(t.nwkId)}}function En(i,d){i&1&&(eI(0,`
                `),Ju(1,`span`,46),eI(2,`
              `))}function Tn(i,d){if(i&1&&(eI(0,`
            `),Ru(1,`p`,47),eI(2),cL(3,`translate`),Rv(),eI(4,`
          `)),i&2){let t=LD().$implicit,o=LD();NC(2),jv(uL(3,1,o.hintOf(t)))}}function Pn(i,d){if(i&1&&(eI(0,`
                `),Ju(1,`dt`,50),eI(2,`
                `),Ru(3,`dd`),eI(4),Rv(),eI(5,`
              `)),i&2){let t=LD();NC(4),jv(t.Model)}}function In(i,d){if(i&1&&eI(0),i&2){let t=LD(2);nI(`
                    \xB7 `,t.ZDeviceID,` `,t.ZDeviceIDDesc,`
                  `)}}function kn(i,d){if(i&1&&(eI(0,`
                `),Ju(1,`dt`,51),eI(2,`
                `),Ru(3,`dd`),eI(4),xD(5,In,1,2),Rv(),eI(6,`
              `)),i&2){let t=LD();NC(4),nI(`
                  `,t.ProfileId,` `,t.ProfileIdDesc,`
                  `),NC(),MD(t.ZDeviceID?5:-1)}}function Mn(i,d){if(i&1&&(eI(0,`
                    `),Ru(1,`span`,52),eI(2),Rv(),eI(3,`
                  `)),i&2){let t=d.$implicit;NC(2),nI(``,t.ClusterId,` `,t.ClusterDesc)}}function On(i,d){if(i&1&&(eI(0,`
                `),Ru(1,`dt`),eI(2),cL(3,`translate`),Rv(),eI(4,`
                `),Ru(5,`dd`),eI(6,`
                  `),PD(7,Mn,4,2,null,null,xn),Rv(),eI(9,`
              `)),i&2){let t=d.$implicit;NC(2),jv(pL(3,1,`admin.provisioning.field.endpoint`,eL(4,mn,t.Ep))),NC(5),RD(t.Clusters)}}function Nn(i,d){if(i&1&&(eI(0,`
                `),Ju(1,`dt`,53),eI(2,`
                `),Ru(3,`dd`),eI(4),Rv(),eI(5,`
              `)),i&2){let t=LD(2).$implicit,o=LD();NC(4),jv(o.widgetsOf(t).join(`, `))}}function Bn(i,d){if(i&1&&(eI(0,`
            `),Ru(1,`dl`,48),eI(2,`
              `),xD(3,Pn,6,1),Ru(4,`dt`),eI(5,`IEEE`),Rv(),eI(6,`
              `),Ru(7,`dd`,45),eI(8),Rv(),eI(9,`
              `),Ju(10,`dt`,49),eI(11,`
              `),Ru(12,`dd`),eI(13),cL(14,`translate`),Rv(),eI(15,`
              `),xD(16,kn,7,3),PD(17,On,10,6,null,null,_n),xD(19,Nn,6,1),Rv(),eI(20,`
          `)),i&2){let t=d,o=LD().$implicit,n=LD();NC(3),MD(t.Model?3:-1),NC(5),jv(t.IEEE),NC(5),jv(uL(14,5,`admin.provisioning.certified.`+n.certified(t.PluginCertified))),NC(3),MD(t.ProfileId?16:-1),NC(),RD(t.Ep),NC(2),MD(n.widgetsOf(o).length?19:-1)}}function Fn(i,d){if(i&1&&(eI(0,`
        `),Ru(1,`div`,41),eI(2,`
          `),Ru(3,`div`,42),eI(4,`
            `),Ru(5,`div`),eI(6,`
              `),xD(7,Sn,7,2)(8,yn,4,1),xD(9,En,3,0),Rv(),eI(10,`
            `),Ru(11,`span`,43),eI(12),cL(13,`translate`),Rv(),eI(14,`
          `),Rv(),eI(15,`
          `),xD(16,Tn,5,3),xD(17,Bn,21,7),Rv(),eI(18,`
      `)),i&2){let t,o,n=d.$implicit,s=LD();NC(7),MD((t=s.titleOf(n))?7:8,t),NC(2),MD(n.greenPower?9:-1),NC(2),WD(`text-bg-primary`,n.status===`joining`)(`text-bg-success`,n.status===`inDB`)(`text-bg-danger`,n.status===`Failed`)(`text-bg-warning`,n.status===`Unexpected`),NC(),Bv(`
              `,uL(13,13,`admin.provisioning.status.`+n.status),`
            `),NC(4),MD(n.status!==`inDB`?16:-1),NC(),MD((o=n.hardware)?17:-1,o)}}function Vn(i,d){if(i&1&&(eI(0,`
            `),Ru(1,`span`,28),eI(2),Rv(),eI(3,`
          `)),i&2){let t=LD(2).item;NC(2),Bv(`· `,t._NwkId)}}function An(i,d){if(i&1&&(eI(0,`
          `),xD(1,Vn,4,1),Ju(2,`span`,54),eI(3,`
        `)),i&2){let t=LD().item;NC(),MD(t.ZDeviceName!==t._NwkId?1:-1)}}function Dn(i,d){if(i&1&&(eI(0,`
          `),Ru(1,`span`,28),eI(2),Rv(),eI(3,`
        `)),i&2){let t=LD().item;NC(2),nI(`· `,t._NwkId,``,t.Model?` · `+t.Model:``)}}function Rn(i,d){if(i&1&&(eI(0),xD(1,An,4,1)(2,Dn,4,2)),i&2){let t=d.item;Bv(`
        `,t.ZDeviceName,`
        `),NC(),MD(t.GreenPower?1:2)}}function Ln(i,d){if(i&1&&(eI(0,`
          `),Ru(1,`span`,28),eI(2),Rv(),eI(3,`
        `)),i&2){let t=LD().item;NC(2),Bv(`· `,t._NwkId)}}function jn(i,d){if(i&1&&(eI(0),xD(1,Ln,4,1)),i&2){let t=d.item;Bv(`
        `,t.ZDeviceName,`
        `),NC(),MD(t.GreenPower&&t.ZDeviceName!==t._NwkId?1:-1)}}function Wn(i,d){if(i&1){let t=lz();eI(0,`
      `),Ru(1,`div`,23),eI(2,`
        `),Ru(3,`div`),eI(4,`
          `),Ju(5,`b`,55),eI(6,`
          `),Ju(7,`span`,56),eI(8,`
        `),Rv(),eI(9,`
        `),Ru(10,`button`,26),np(`click`,function(){$k(t);let n=LD();return Zk(n.fullReset())}),eI(11),cL(12,`translate`),Rv(),eI(13,`
      `),Rv(),eI(14,`
    `)}if(i&2){let t=LD();NC(10),Pv(`disabled`,!t.device),NC(),Bv(`
          `,uL(12,2,`admin.fullreset.button`),`
        `)}}var zn=5e3;var ei=(()=>{class i$1 extends p{apiService;pairingState;toastr;translate;mode=`all`;routers=[];router=null;seconds=null;joined=[];devices=[];greenPower=[];paired=[];device=null;polling=null;constructor(t,o,n,s){super(),this.apiService=t,this.pairingState=o,this.toastr=n,this.translate=s}ngOnInit(){this.subs.sink=this.pairingState.seconds$.subscribe(t=>this.seconds=t),this.pairingState.refresh().subscribe(t=>{t>0&&this.startPolling()}),this.apiService.getZDevices(!0).subscribe(t=>{this.routers=t.filter(o=>o.LogicalType===`Router`||o.LogicalType===`Coordinator`)}),this.loadDevices()}ngOnDestroy(){this.polling?.unsubscribe(),super.ngOnDestroy()}get open(){return(this.seconds??0)>0}get permanent(){return this.seconds===Ie}get left(){return he(this.seconds)}get progress(){return Math.min(100,Math.round((this.seconds??0)*100/Ze))}get canOpen(){return this.mode===`all`||!!this.router}get greenPowerDevice(){return this.greenPower.find(t=>t._NwkId===this.device)}openPairing(){this.mode===`all`?this.apiService.getNewHardware(!0).subscribe(()=>{this.joined=[],this.opened()}):this.extend()}extend(){this.apiService.putPermitToJoin(this.permitToJoin(Ze)).subscribe(()=>this.opened())}stop(){this.apiService.putPermitToJoin(this.permitToJoin(0)).subscribe(()=>{this.toastr.success(this.translate.instant(`admin.permittojoin.stop.notify`)),this.pairingState.refresh().subscribe()})}fullReset(){this.device&&this.apiService.putPairingFullReset(this.device).subscribe(()=>this.toastr.success(this.translate.instant(`admin.fullreset.notify`)))}recreateWidgets(){let t=this.greenPowerDevice,o=this.device,n=t?this.apiService.putRecreateGreenPowerWidgets(t.IEEE):o?this.apiService.putRecreateWidgets(o):null;n&&n.subscribe(()=>this.toastr.success(this.translate.instant(`admin.recreate.notify`)))}searchDevice(t,o){let n=t.toLowerCase();return[o.ZDeviceName,o._NwkId,o.Model].some(s=>s?.toLowerCase().includes(n))}deviceOf(t){return this.devices.find(o=>o._NwkId===t)}titleOf(t){return(t.greenPower?void 0:this.deviceOf(t.nwkId)?.ZDeviceName)||t.hardware?.Model}widgetsOf(t){return(t.greenPower?t.hardware?.WidgetList:this.deviceOf(t.nwkId)?.WidgetList)??[]}hintOf(t){return`admin.provisioning.hint.`+(t.greenPower?`gp.`:``)+t.status}certified(t){return t===`yes`?`yes`:t===`no`?`no`:`unknown`}permitToJoin(t){let o={PermitToJoin:t};return this.mode===`router`&&this.router&&(o.Router=this.router),o}opened(){this.toastr.success(this.translate.instant(`admin.permittojoin.4min.notify`)),this.pairingState.set(Ze),this.startPolling()}startPolling(){this.polling||(this.polling=hn$1(0,zn).pipe(Mi$1(()=>this.apiService.getReceiveNewHardware())).subscribe(t=>{this.receive(t),this.pairingState.refresh().subscribe(()=>{!this.open&&!this.joined.some(o=>o.status===`joining`)&&(this.polling?.unsubscribe(),this.polling=null)})}))}receive(t){let o=!1;for(let n of t?.NewDevices??[]){let s=n.ProvisionStatus||`joining`,x=this.joined.find(y=>y.nwkId===n.NwkId);x?(x.status=s,x.hardware=n.ProvisionStatus?n:x.hardware,x.greenPower=x.greenPower||!!n.GreenPower):this.joined.unshift({nwkId:n.NwkId,status:s,hardware:n.ProvisionStatus?n:void 0,greenPower:!!n.GreenPower}),o=o||!!n.ProvisionStatus}o&&this.loadDevices()}loadDevices(){this.apiService.getZDeviceName().subscribe(t=>{this.devices=t??[],this.listPaired()}),this.apiService.getRawZgpDevices().pipe(X(()=>ge([]))).subscribe(t=>{this.greenPower=(Array.isArray(t)?t:[]).map(i),this.listPaired()})}listPaired(){this.paired=[...this.devices,...this.greenPower.map(t=>x(w({},t),{ZDeviceName:t.Model||t._NwkId}))]}static ɵfac=function(o){return new(o||i$1)(He$1(ate),He$1(He),He$1(ux),He$1(oo$1))};static ɵcmp=Zu({type:i$1,selectors:[[`app-admin-provisioning`]],standalone:!1,features:[CD],decls:95,vars:27,consts:[[1,`provisioning-row`],[1,`card`,`pair-card`],[1,`card-body`],[`translate`,`admin.provisioning.pair.title`,1,`card-title`],[`translate`,`admin.provisioning.pair.subtitle`,1,`hint`],[`role`,`radiogroup`,1,`modes`],[1,`mode`],[`type`,`radio`,`name`,`pairing-mode`,`value`,`all`,1,`form-check-input`,3,`ngModelChange`,`ngModel`],[`translate`,`admin.provisioning.mode.all`],[`translate`,`admin.provisioning.mode.all.hint`,1,`hint`],[`type`,`radio`,`name`,`pairing-mode`,`value`,`router`,1,`form-check-input`,3,`ngModelChange`,`ngModel`],[`translate`,`admin.provisioning.mode.router`],[`translate`,`admin.provisioning.mode.router.hint`,1,`hint`],[1,`pair-state`],[1,`card`,`feed-card`],[`translate`,`admin.provisioning.joined.title`,1,`card-title`],[`translate`,`admin.provisioning.joined.subtitle`,1,`hint`],[1,`card`],[`translate`,`admin.provisioning.paired.title`,1,`card-title`],[`translate`,`admin.provisioning.paired.subtitle`,1,`hint`],[`bindLabel`,`ZDeviceName`,`bindValue`,`_NwkId`,1,`device-select`,3,`ngModelChange`,`items`,`ngModel`,`searchable`,`searchFn`,`placeholder`],[`ng-option-tmp`,``],[`ng-label-tmp`,``],[1,`action-row`],[`translate`,`admin.provisioning.recreate.title`],[`translate`,`admin.provisioning.recreate.hint`,1,`hint`],[`type`,`button`,1,`btn`,`btn-outline-secondary`,3,`click`,`disabled`],[`bindLabel`,`ZDeviceName`,`bindValue`,`_NwkId`,3,`ngModelChange`,`items`,`ngModel`,`searchable`,`clearable`,`placeholder`],[1,`text-body-secondary`],[1,`badge`,`rounded-pill`,`text-bg-success`],[1,`actions`],[`type`,`button`,1,`btn`,`btn-outline-secondary`,3,`click`],[`aria-live`,`polite`,1,`timer`],[`role`,`progressbar`,`aria-valuemin`,`0`,`aria-valuemax`,`100`,1,`progress`],[1,`progress-bar`,`bg-success`],[`type`,`button`,1,`btn`,`btn-success`,3,`click`,`disabled`],[`translate`,`admin.provisioning.state.closed`,1,`badge`,`rounded-pill`,`text-bg-light`,`border`],[1,`joined`,`waiting`],[`aria-hidden`,`true`,1,`spinner-grow`,`spinner-grow-sm`,`text-primary`],[`translate`,`admin.provisioning.joined.waiting`],[`translate`,`admin.provisioning.joined.empty`,1,`empty`],[1,`joined`],[1,`joined-head`],[1,`badge`,`rounded-pill`],[1,`font-monospace`,`text-body-secondary`],[1,`font-monospace`],[`translate`,`admin.provisioning.greenpower`,1,`badge`,`rounded-pill`,`text-bg-info`,`ms-2`],[1,`hint`,`mb-1`],[1,`facts`],[`translate`,`admin.provisioning.field.certified`],[`translate`,`admin.provisioning.field.model`],[`translate`,`admin.provisioning.field.type`],[1,`cluster`],[`translate`,`admin.provisioning.field.widgets`],[`translate`,`device.byname.greenpower`,1,`badge`,`rounded-pill`,`text-bg-info`,`ms-2`],[`translate`,`admin.provisioning.reset.title`],[`translate`,`admin.provisioning.reset.hint`,1,`hint`]],template:function(o,n){o&1&&(Ru(0,`div`,0),eI(1,`
  `),Ru(2,`section`,1),eI(3,`
    `),Ru(4,`div`,2),eI(5,`
      `),Ju(6,`h2`,3),eI(7,`
      `),Ju(8,`p`,4),eI(9,`

      `),Ru(10,`div`,5),cL(11,`translate`),eI(12,`
        `),Ru(13,`label`,6),eI(14,`
          `),Ru(15,`input`,7),_O(),lI(`ngModelChange`,function(x){return Vz(n.mode,x)||(n.mode=x),x}),Rv(),eI(16,`
          `),Ru(17,`span`),eI(18,`
            `),Ju(19,`b`,8),eI(20,`
            `),Ju(21,`span`,9),eI(22,`
          `),Rv(),eI(23,`
        `),Rv(),eI(24,`
        `),Ru(25,`label`,6),eI(26,`
          `),Ru(27,`input`,10),_O(),lI(`ngModelChange`,function(x){return Vz(n.mode,x)||(n.mode=x),x}),Rv(),eI(28,`
          `),Ru(29,`span`),eI(30,`
            `),Ju(31,`b`,11),eI(32,`
            `),Ju(33,`span`,12),eI(34,`
          `),Rv(),eI(35,`
        `),Rv(),eI(36,`
        `),xD(37,gn,8,10),Rv(),eI(38,`

      `),Ru(39,`div`,13),eI(40,`
        `),xD(41,vn,14,8)(42,hn,10,4),Rv(),eI(43,`
    `),Rv(),eI(44,`
  `),Rv(),eI(45,`

  `),Ru(46,`section`,14),eI(47,`
    `),Ru(48,`div`,2),eI(49,`
      `),Ju(50,`h2`,15),eI(51,`
      `),Ju(52,`p`,16),eI(53,`

      `),xD(54,bn,8,0)(55,wn,3,0),PD(56,Fn,19,15,null,null,pn),Rv(),eI(58,`
  `),Rv(),eI(59,`
`),Rv(),eI(60,`

`),Ru(61,`section`,17),eI(62,`
  `),Ru(63,`div`,2),eI(64,`
    `),Ju(65,`h2`,18),eI(66,`
    `),Ju(67,`p`,19),eI(68,`
    `),Ru(69,`ng-select`,20),cL(70,`translate`),cL(71,`translate`),_O(),lI(`ngModelChange`,function(x){return Vz(n.device,x)||(n.device=x),x}),eI(72,`
      `),ID(73,Rn,3,2,`ng-template`,21),eI(74,`
      `),ID(75,jn,2,2,`ng-template`,22),eI(76,`
    `),Rv(),eI(77,`

    `),xD(78,Wn,15,4),Ru(79,`div`,23),eI(80,`
      `),Ru(81,`div`),eI(82,`
        `),Ju(83,`b`,24),eI(84,`
        `),Ju(85,`span`,25),eI(86,`
      `),Rv(),eI(87,`
      `),Ru(88,`button`,26),np(`click`,function(){return n.recreateWidgets()}),eI(89),cL(90,`translate`),Rv(),eI(91,`
    `),Rv(),eI(92,`
  `),Rv(),eI(93,`
`),Rv(),eI(94,`
`)),o&2&&(NC(10),Qu(`aria-label`,uL(11,19,`admin.provisioning.pair.title`)),NC(3),WD(`selected`,n.mode===`all`),NC(2),sI(`ngModel`,n.mode),LO(),NC(10),WD(`selected`,n.mode===`router`),NC(2),sI(`ngModel`,n.mode),LO(),NC(10),MD(n.mode===`router`?37:-1),NC(4),MD(n.open?41:42),NC(13),MD(n.open?54:n.joined.length===0?55:-1),NC(2),RD(n.joined),NC(13),Pv(`items`,n.paired),sI(`ngModel`,n.device),Pv(`searchable`,!0)(`searchFn`,n.searchDevice)(`placeholder`,uL(70,21,`admin.provisioning.paired.placeholder`)),Qu(`aria-label`,uL(71,23,`admin.provisioning.paired.placeholder`)),LO(),NC(9),MD(n.greenPowerDevice?-1:78),NC(10),Pv(`disabled`,!n.device),NC(),Bv(`
        `,uL(90,25,`admin.recreate.button`),`
      `))},dependencies:[wp,Of,Zo$1,bo$1,YS,Hu,$u,JJ,e9],styles:[`.provisioning-row[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:1.25rem;align-items:flex-start;margin-bottom:1.25rem}.pair-card[_ngcontent-%COMP%]{flex:1 1 20rem;max-width:28rem}.feed-card[_ngcontent-%COMP%]{flex:999 1 28rem;min-width:0}.card-title[_ngcontent-%COMP%]{margin-bottom:.25rem;font-size:1rem;font-weight:600}.hint[_ngcontent-%COMP%]{display:block;font-size:.8125rem;color:var(--%NS%bs-secondary-color)}.modes[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:.625rem;margin-top:1rem}.mode[_ngcontent-%COMP%]{display:flex;gap:.625rem;align-items:flex-start;padding:.75rem;cursor:pointer;border:1px solid var(--%NS%bs-border-color);border-radius:var(--%NS%bs-border-radius-lg)}.mode[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]{flex:none;margin-top:.2rem}.mode.selected[_ngcontent-%COMP%]{background-color:var(--%NS%bs-primary-bg-subtle);border-color:var(--%NS%bs-primary)}.pair-state[_ngcontent-%COMP%]{margin-top:1rem;padding-top:.875rem;border-top:1px solid var(--%NS%bs-border-color-translucent)}.timer[_ngcontent-%COMP%]{margin:.375rem 0 .5rem;font-size:2.5rem;font-weight:600;font-variant-numeric:tabular-nums;line-height:1}.progress[_ngcontent-%COMP%]{height:.375rem}.actions[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.875rem}.empty[_ngcontent-%COMP%]{margin:1rem 0 0;color:var(--%NS%bs-secondary-color)}.joined[_ngcontent-%COMP%]{margin-top:.75rem;padding:.75rem .875rem;border:1px solid var(--%NS%bs-border-color);border-radius:var(--%NS%bs-border-radius-lg)}.joined.waiting[_ngcontent-%COMP%]{display:flex;gap:.5rem;align-items:center;font-weight:600}.joined-head[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem .75rem;align-items:center;justify-content:space-between;margin-bottom:.375rem}.facts[_ngcontent-%COMP%]{display:grid;grid-template-columns:max-content auto;gap:.125rem .875rem;margin:0;font-size:.8125rem}.facts[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%]{font-weight:400;color:var(--%NS%bs-secondary-color)}.facts[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%]{margin:0;overflow-wrap:anywhere}.cluster[_ngcontent-%COMP%]{display:inline-block;margin:.125rem .25rem .125rem 0;padding:0 .375rem;font-size:.75rem;background-color:var(--%NS%bs-tertiary-bg);border:1px solid var(--%NS%bs-border-color);border-radius:var(--%NS%bs-border-radius-sm)}.device-select[_ngcontent-%COMP%]{max-width:30rem;margin:.75rem 0 .25rem}.action-row[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.75rem;align-items:center;justify-content:space-between;padding:.75rem 0;border-top:1px solid var(--%NS%bs-border-color-translucent)}.action-row[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]{flex:1 1 18rem}.action-row[_ngcontent-%COMP%]:last-child{padding-bottom:0}`],changeDetection:1})}return i$1})();var $n=[`terminal`];var qn=i=>({type:i});var Zn=i=>({channel:i});var Hn=(i,d)=>({command:i,model:d});var Un=i=>({nwk:i});var Jn=(i,d)=>d.ieee;var Qn=(i,d)=>d.Seq;var Yn=(i,d)=>d.Name;function Kn(i,d){i&1&&(eI(0,`
        `),Ru(1,`div`,19),eI(2),cL(3,`translate`),Ru(4,`a`,20),eI(5),cL(6,`translate`),Rv(),eI(7,`
        `),Rv(),eI(8,`
      `)),i&2&&(NC(2),Bv(`
          `,uL(3,2,`admin.gp.proxy.note`),`
          `),NC(3),jv(uL(6,4,`admin.gp.proxy.link`)))}function Xn(i,d){if(i&1){let t=lz();eI(0,`
              `),Ru(1,`label`,7),eI(2,`
                `),Ru(3,`input`,8),_O(),lI(`ngModelChange`,function(n){$k(t);let s=LD(2);return Vz(s.model,n)||(s.model=n),Zk(n)}),Rv(),eI(4,`
                `),Ru(5,`span`),eI(6,`
                  `),Ru(7,`b`),eI(8),Rv(),eI(9,`
                  `),Ru(10,`span`,22),eI(11),Rv(),eI(12,`
                `),Rv(),eI(13,`
              `),Rv(),eI(14,`
            `)}if(i&2){let t=d.$implicit,o=LD(2);NC(),WD(`selected`,o.model===t.Name),NC(2),Pv(`value`,t.Name),sI(`ngModel`,o.model),Pv(`disabled`,o.open),LO(),NC(5),jv(o.typeLabel(t)),NC(3),jv(o.typeHint(t))}}function eo(i,d){if(i&1&&(eI(0,`
          `),Ru(1,`div`,21),eI(2,`
            `),PD(3,Xn,15,7,null,null,Yn),Rv(),eI(5,`
        `)),i&2){let t=LD();NC(3),RD(t.models)}}function to(i,d){if(i&1){let t=lz();eI(0,`
          `),Ju(1,`span`,23),eI(2,`
          `),Ru(3,`div`,24),eI(4),Rv(),eI(5,`
          `),Ru(6,`div`,25),eI(7,`
            `),Ju(8,`div`,26),eI(9,`
          `),Rv(),eI(10,`
          `),Ru(11,`p`,27),eI(12),cL(13,`translate`),Rv(),eI(14,`
          `),Ru(15,`div`,28),eI(16,`
            `),Ru(17,`button`,29),np(`click`,function(){$k(t);let n=LD();return Zk(n.stop())}),eI(18),cL(19,`translate`),Rv(),eI(20,`
          `),Rv(),eI(21,`
        `)}if(i&2){let t=LD();NC(4),jv(t.left),NC(2),Qu(`aria-valuenow`,t.progress),NC(2),qD(`width`,t.progress,`%`),NC(4),jv(pL(13,6,`admin.gp.state.type`,eL(11,qn,t.pairingAs))),NC(6),Bv(`
              `,uL(19,9,`admin.provisioning.stop.button`),`
            `)}}function io(i,d){i&1&&(eI(0,`
            `),Ju(1,`p`,32),eI(2,`
          `))}function no(i,d){if(i&1){let t=lz();eI(0,`
          `),Ju(1,`span`,30),eI(2,`
          `),Ru(3,`div`,28),eI(4,`
            `),Ru(5,`button`,31),np(`click`,function(){$k(t);let n=LD();return Zk(n.openPairing())}),eI(6),cL(7,`translate`),Rv(),eI(8,`
          `),Rv(),eI(9,`
          `),xD(10,io,3,0)}if(i&2){let t=LD();NC(5),Pv(`disabled`,!t.feed||!t.typePicked),NC(),Bv(`
              `,uL(7,3,`admin.provisioning.open.button`),`
            `),NC(4),MD(t.typePicked?-1:10)}}function oo(i,d){if(i&1&&(eI(0,`
          `),Ru(1,`p`,27),eI(2),cL(3,`translate`),Rv(),eI(4,`
        `)),i&2){let t=LD();NC(2),jv(pL(3,1,`admin.provisioning.gp.channel`,eL(4,Zn,t.feed.Channel)))}}function ao(i,d){i&1&&(eI(0,`
        `),Ru(1,`div`,33),eI(2,`
          `),Ju(3,`span`,34),eI(4,`
          `),Ju(5,`span`,35),eI(6,`
        `),Rv(),eI(7,`
      `))}function ro(i,d){i&1&&(eI(0,`
        `),Ju(1,`p`,36),eI(2,`
      `))}function lo(i,d){i&1&&(eI(0,`
            `),Ru(1,`p`,41),eI(2),cL(3,`translate`),Rv(),eI(4,`
          `)),i&2&&(NC(2),jv(uL(3,1,d)))}function so(i,d){if(i&1&&(eI(0,`
                `),Ju(1,`dt`,45),eI(2,`
                `),Ru(3,`dd`),eI(4),Rv(),eI(5,`
              `)),i&2){let t=LD();NC(4),jv(t.WidgetList.join(`, `))}}function co(i,d){if(i&1&&(eI(0,`
            `),Ru(1,`dl`,42),eI(2,`
              `),Ru(3,`dt`),eI(4,`IEEE`),Rv(),eI(5,`
              `),Ru(6,`dd`,43),eI(7),Rv(),eI(8,`
              `),Ju(9,`dt`,44),eI(10,`
              `),Ru(11,`dd`),eI(12),Rv(),eI(13,`
              `),xD(14,so,6,1),Rv(),eI(15,`
          `)),i&2){let t=d,o=LD(2);NC(7),jv(t.IEEE),NC(5),Bv(`Green Power · `,o.deviceType(t)),NC(2),MD(t.WidgetList?.length?14:-1)}}function mo(i,d){if(i&1&&(eI(0,`
        `),Ru(1,`div`,37),eI(2,`
          `),Ru(3,`div`,38),eI(4,`
            `),Ru(5,`div`),eI(6,`
              `),Ru(7,`b`),eI(8),Rv(),eI(9,`
              `),Ru(10,`span`,39),eI(11),Rv(),eI(12,`
            `),Rv(),eI(13,`
            `),Ru(14,`span`,40),eI(15),cL(16,`translate`),Rv(),eI(17,`
          `),Rv(),eI(18,`
          `),xD(19,lo,5,3),xD(20,co,16,3),Rv(),eI(21,`
      `)),i&2){let t,o,n=d.$implicit,s=LD();NC(8),jv(n.record?.Model||n.srcId),NC(3),Bv(` · `,n.srcId),NC(3),WD(`text-bg-primary`,n.status===`joining`)(`text-bg-success`,n.status===`inDB`)(`text-bg-warning`,n.status===`Unexpected`)(`text-bg-secondary`,n.status===`removed`),NC(),Bv(`
              `,uL(16,13,n.status===`removed`?`admin.gp.status.removed`:`admin.provisioning.status.`+n.status),`
            `),NC(4),MD((t=s.statusHint(n))?19:-1,t),NC(),MD((o=n.record)?20:-1,o)}}function po(i,d){i&1&&(eI(0,`
        `),Ru(1,`div`,46),eI(2),cL(3,`translate`),Rv(),eI(4,`
      `)),i&2&&(NC(2),jv(uL(3,1,`admin.provisioning.gp.empty`)))}function _o(i,d){if(i&1&&(eI(0,`
            `),Ru(1,`span`,50),eI(2),Rv(),eI(3,`
          `)),i&2){let t=LD().$implicit;NC(2),jv(t.SrcId)}}function xo(i,d){if(i&1&&(eI(0,`
            `),Ru(1,`span`,51),eI(2),Rv(),eI(3,`
          `)),i&2){let t=LD().$implicit;NC(2),Bv(``,t.Rssi,` dBm`)}}function uo(i,d){if(i&1&&(eI(0,`
            `),Ru(1,`span`,51),eI(2),cL(3,`translate`),Rv(),eI(4,`
          `)),i&2){let t=LD().$implicit;NC(2),jv(pL(3,1,`admin.provisioning.gp.via`,eL(4,Un,t.Proxy)))}}function go(i,d){if(i&1&&(eI(0,`
            `),Ru(1,`div`,52),eI(2),cL(3,`translate`),Rv(),eI(4,`
          `)),i&2){let t=LD().$implicit;NC(2),Bv(`→ `,uL(3,1,`admin.provisioning.gp.hint.`+t.Hint))}}function fo(i,d){if(i&1&&(eI(0,`
        `),Ru(1,`div`,47),eI(2,`
          `),Ru(3,`span`,48),eI(4),cL(5,`date`),Rv(),eI(6,`
          `),xD(7,_o,4,1),Ru(8,`span`,49),eI(9),cL(10,`translate`),Rv(),eI(11,`
          `),xD(12,xo,4,1),xD(13,uo,5,6),xD(14,go,5,3),Rv(),eI(15,`
      `)),i&2){let t=d.$implicit,o=LD();NC(),WD(`line-window`,t.Event===`window`)(`line-step`,t.Event!==`heard`&&t.Event!==`window`),NC(3),jv(pL(5,10,t.Time*1e3,`HH:mm:ss`)),NC(3),MD(t.SrcId?7:-1),NC(2),jv(pL(10,13,o.eventText(t),tL(16,Hn,t.CommandName,t.Model))),NC(3),MD(t.Rssi!==null&&t.Rssi!==void 0?12:-1),NC(),MD(t.Proxy?13:-1),NC(),MD(t.Hint?14:-1)}}var Co=2e3;var vo=5;var ho=200;var ti=240;var bo={commissioned:`joining`,widgets:`inDB`,"no-widget":`Unexpected`,removed:`removed`};var ii=(()=>{class i extends p{apiService;toastr;translate;needsProxy=!1;terminal;models=[];model=void 0;feed=null;log=[];joined=[];since=0;ticks=0;firstSeq=null;constructor(t,o,n){super(),this.apiService=t,this.toastr=o,this.translate=n}ngOnInit(){this.apiService.getZgpModels().subscribe(t=>{this.models=t??[]}),this.subs.sink=hn$1(0,Co).pipe(Vt(()=>this.open||this.ticks++%vo===0),Mi$1(()=>this.apiService.getZgpPairing(this.since))).subscribe(t=>{t&&this.receive(t)})}get open(){return this.feed?.Window?.State===`opened`}get left(){return he(this.feed?.Window?.Remaining??0)}get progress(){return Math.min(100,Math.round((this.feed?.Window?.Remaining??0)*100/ti))}get pairingAs(){let t=this.feed?.Model,o=this.models.find(n=>n.Name===t);return o?this.typeLabel(o):this.translate.instant(`admin.gp.type.auto`)}get typePicked(){return this.model!==void 0}openPairing(){this.typePicked&&this.apiService.putZgpPairing(ti,this.model??null).subscribe(()=>{this.toastr.success(this.translate.instant(`admin.gp.opened.notify`)),this.refresh()})}stop(){this.apiService.putZgpPairing(0,null).subscribe(()=>{this.toastr.success(this.translate.instant(`admin.gp.closed.notify`)),this.refresh()})}typeLabel(t){let o=`admin.gp.type.`+t.Name,n=this.translate.instant(o);return n===o?t.Description:n}typeHint(t){let o=`admin.gp.type.`+t.Name+`.hint`,n=this.translate.instant(o);return n===o?t.Widgets.join(`, `):n}eventText(t){switch(t.Event){case`heard`:return t.Encrypted?`admin.provisioning.gp.event.heard.encrypted`:`admin.provisioning.gp.event.heard`;case`window`:return`admin.provisioning.gp.event.window.`+t.State;case`commissioned`:return`admin.provisioning.gp.event.commissioned`+(t.Again?`.again`:``);default:return`admin.provisioning.gp.event.`+t.Event}}deviceType(t){let o=t?.device_id;return typeof o==`number`?`0x`+o.toString(16).padStart(2,`0`):`—`}statusHint(t){return t.status===`removed`||t.status===`inDB`?null:`admin.provisioning.hint.gp.`+t.status}refresh(){this.apiService.getZgpPairing(this.since).subscribe(t=>t&&this.receive(t))}receive(t){if(t.Seq<this.since){this.since=0,this.firstSeq=0;return}this.firstSeq===null&&(this.firstSeq=t.Seq),this.feed=t,t.Events.length&&(this.log=[...this.log,...t.Events].slice(-ho),this.since=t.Seq,t.Events.filter(o=>o.Seq>(this.firstSeq??0)).forEach(o=>this.track(o)),setTimeout(()=>{let o=this.terminal?.nativeElement;o&&(o.scrollTop=o.scrollHeight)}))}track(t){let o=bo[t.Event],n=t.IEEE;if(!o||!n)return;let s=this.joined.find(y=>y.ieee===n);s||(s={ieee:n,srcId:t.SrcId,status:o},this.joined.unshift(s));let x=s;x.status=o,(o===`inDB`||o===`Unexpected`)&&this.apiService.getRawZgpDevice(n).subscribe(y=>x.record=y?.IEEE?y:void 0)}static ɵfac=function(o){return new(o||i)(He$1(ate),He$1(ux),He$1(oo$1))};static ɵcmp=Zu({type:i,selectors:[[`app-admin-green-power`]],viewQuery:function(o,n){if(o&1&&FD($n,5),o&2){let s;zv(s=Lv())&&(n.terminal=s.first)}},inputs:{needsProxy:`needsProxy`},standalone:!1,features:[CD],decls:68,vars:14,consts:[[`terminal`,``],[1,`provisioning-row`],[1,`card`,`pair-card`],[1,`card-body`],[`translate`,`admin.gp.pair.title`,1,`card-title`],[`translate`,`admin.gp.pair.subtitle`,1,`hint`],[`role`,`radiogroup`,1,`modes`],[1,`mode`],[`type`,`radio`,`name`,`gp-type`,1,`form-check-input`,3,`ngModelChange`,`value`,`ngModel`,`disabled`],[`translate`,`admin.gp.type.auto`],[`translate`,`admin.gp.type.auto.hint`,1,`hint`],[1,`pair-state`],[1,`card`,`feed-card`],[`translate`,`admin.provisioning.joined.title`,1,`card-title`],[`translate`,`admin.gp.joined.subtitle`,1,`hint`],[1,`card`],[`translate`,`admin.gp.log.title`,1,`card-title`],[`translate`,`admin.provisioning.gp.subtitle`,1,`hint`],[`role`,`log`,`aria-live`,`polite`,1,`terminal`,`font-monospace`],[`role`,`note`,1,`alert`,`alert-info`,`small`],[`href`,`https://zigbeefordomoticz.github.io/wiki/en-eng/HowTo_Pair-Green-Power-device#with-a-texas-instruments-z-stack-coordinator`,`target`,`_blank`,`rel`,`noopener`],[1,`type-list`],[1,`hint`],[`translate`,`admin.provisioning.gp.window.opened`,1,`badge`,`rounded-pill`,`text-bg-success`],[`aria-live`,`polite`,1,`timer`],[`role`,`progressbar`,`aria-valuemin`,`0`,`aria-valuemax`,`100`,1,`progress`],[1,`progress-bar`,`bg-success`],[1,`hint`,`mt-2`],[1,`actions`],[`type`,`button`,1,`btn`,`btn-outline-secondary`,3,`click`],[`translate`,`admin.provisioning.gp.window.closed`,1,`badge`,`rounded-pill`,`text-bg-light`,`border`],[`type`,`button`,1,`btn`,`btn-success`,3,`click`,`disabled`],[`translate`,`admin.gp.type.choose`,1,`hint`,`mt-2`],[1,`joined`,`waiting`],[`aria-hidden`,`true`,1,`spinner-grow`,`spinner-grow-sm`,`text-primary`],[`translate`,`admin.provisioning.joined.waiting`],[`translate`,`admin.provisioning.joined.empty`,1,`empty`],[1,`joined`],[1,`joined-head`],[1,`font-monospace`,`text-body-secondary`],[1,`badge`,`rounded-pill`],[1,`hint`,`mb-1`],[1,`facts`],[1,`font-monospace`],[`translate`,`admin.provisioning.field.type`],[`translate`,`admin.provisioning.field.widgets`],[1,`line`,`muted`],[1,`line`],[1,`time`],[1,`text`],[1,`src`],[1,`muted`],[1,`hint-line`]],template:function(o,n){if(o&1){let s=lz();Ru(0,`div`,1),eI(1,`
  `),Ru(2,`section`,2),eI(3,`
    `),Ru(4,`div`,3),eI(5,`
      `),Ju(6,`h2`,4),eI(7,`
      `),Ju(8,`p`,5),eI(9,`
      `),xD(10,Kn,9,6),Ru(11,`div`,6),cL(12,`translate`),eI(13,`
        `),Ru(14,`label`,7),eI(15,`
          `),Ru(16,`input`,8),_O(),lI(`ngModelChange`,function(y){return $k(s),Vz(n.model,y)||(n.model=y),Zk(y)}),Rv(),eI(17,`
          `),Ru(18,`span`),eI(19,`
            `),Ju(20,`b`,9),eI(21,`
            `),Ju(22,`span`,10),eI(23,`
          `),Rv(),eI(24,`
        `),Rv(),eI(25,`
        `),xD(26,eo,6,0),Rv(),eI(27,`

      `),Ru(28,`div`,11),eI(29,`
        `),xD(30,to,22,13)(31,no,11,5),xD(32,oo,5,6),Rv(),eI(33,`
    `),Rv(),eI(34,`
  `),Rv(),eI(35,`

  `),Ru(36,`section`,12),eI(37,`
    `),Ru(38,`div`,3),eI(39,`
      `),Ju(40,`h2`,13),eI(41,`
      `),Ju(42,`p`,14),eI(43,`

      `),xD(44,ao,8,0)(45,ro,3,0),PD(46,mo,22,15,null,null,Jn),Rv(),eI(48,`
  `),Rv(),eI(49,`
`),Rv(),eI(50,`

`),Ru(51,`section`,15),eI(52,`
  `),Ru(53,`div`,3),eI(54,`
    `),Ju(55,`h2`,16),eI(56,`
    `),Ju(57,`p`,17),eI(58,`
    `),Ru(59,`div`,18,0),eI(61,`
      `),xD(62,po,5,3),PD(63,fo,16,19,null,null,Qn),Rv(),eI(65,`
  `),Rv(),eI(66,`
`),Rv(),eI(67,`
`)}o&2&&(NC(10),MD(n.needsProxy?10:-1),NC(),Qu(`aria-label`,uL(12,12,`admin.gp.type.title`)),NC(3),WD(`selected`,n.model===null),NC(2),Pv(`value`,null),sI(`ngModel`,n.model),Pv(`disabled`,n.open),LO(),NC(10),MD(n.models.length?26:-1),NC(4),MD(n.open?30:31),NC(2),MD(n.feed?.Channel?32:-1),NC(12),MD(n.open?44:n.joined.length===0?45:-1),NC(2),RD(n.joined),NC(16),MD(n.log.length===0?62:-1),NC(),RD(n.log))},dependencies:[wp,Of,Zo$1,bo$1,JJ,N1,e9],styles:[`.provisioning-row[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:1.25rem;align-items:flex-start;margin-bottom:1.25rem}.pair-card[_ngcontent-%COMP%]{flex:1 1 20rem;max-width:28rem}.feed-card[_ngcontent-%COMP%]{flex:999 1 28rem;min-width:0}.card-title[_ngcontent-%COMP%]{margin-bottom:.25rem;font-size:1rem;font-weight:600}.hint[_ngcontent-%COMP%]{display:block;font-size:.8125rem;color:var(--%NS%bs-secondary-color)}.modes[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:.625rem;margin-top:1rem}.mode[_ngcontent-%COMP%]{display:flex;gap:.625rem;align-items:flex-start;padding:.75rem;cursor:pointer;border:1px solid var(--%NS%bs-border-color);border-radius:var(--%NS%bs-border-radius-lg)}.mode[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]{flex:none;margin-top:.2rem}.mode.selected[_ngcontent-%COMP%]{background-color:var(--%NS%bs-primary-bg-subtle);border-color:var(--%NS%bs-primary)}.pair-state[_ngcontent-%COMP%]{margin-top:1rem;padding-top:.875rem;border-top:1px solid var(--%NS%bs-border-color-translucent)}.timer[_ngcontent-%COMP%]{margin:.375rem 0 .5rem;font-size:2.5rem;font-weight:600;font-variant-numeric:tabular-nums;line-height:1}.progress[_ngcontent-%COMP%]{height:.375rem}.actions[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.875rem}.empty[_ngcontent-%COMP%]{margin:1rem 0 0;color:var(--%NS%bs-secondary-color)}.joined[_ngcontent-%COMP%]{margin-top:.75rem;padding:.75rem .875rem;border:1px solid var(--%NS%bs-border-color);border-radius:var(--%NS%bs-border-radius-lg)}.joined.waiting[_ngcontent-%COMP%]{display:flex;gap:.5rem;align-items:center;font-weight:600}.joined-head[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem .75rem;align-items:center;justify-content:space-between;margin-bottom:.375rem}.facts[_ngcontent-%COMP%]{display:grid;grid-template-columns:max-content auto;gap:.125rem .875rem;margin:0;font-size:.8125rem}.facts[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%]{font-weight:400;color:var(--%NS%bs-secondary-color)}.facts[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%]{margin:0;overflow-wrap:anywhere}.cluster[_ngcontent-%COMP%]{display:inline-block;margin:.125rem .25rem .125rem 0;padding:0 .375rem;font-size:.75rem;background-color:var(--%NS%bs-tertiary-bg);border:1px solid var(--%NS%bs-border-color);border-radius:var(--%NS%bs-border-radius-sm)}.device-select[_ngcontent-%COMP%]{max-width:30rem;margin:.75rem 0 .25rem}.action-row[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.75rem;align-items:center;justify-content:space-between;padding:.75rem 0;border-top:1px solid var(--%NS%bs-border-color-translucent)}.action-row[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]{flex:1 1 18rem}.action-row[_ngcontent-%COMP%]:last-child{padding-bottom:0}`,`.terminal[_ngcontent-%COMP%]{height:22rem;margin-top:.75rem;padding:.75rem 1rem;overflow-y:auto;font-size:.8125rem;line-height:1.5;color:#d4d4d4;background-color:#0b0b0b;border-radius:var(--%NS%bs-border-radius-lg)}.line[_ngcontent-%COMP%]{overflow-wrap:anywhere}.line[_ngcontent-%COMP%] > span[_ngcontent-%COMP%] + span[_ngcontent-%COMP%]{margin-left:.75rem}.time[_ngcontent-%COMP%]{color:#7a7a7a}.src[_ngcontent-%COMP%]{color:#4fc1ff}.text[_ngcontent-%COMP%]{color:#e6e6e6}.line-window[_ngcontent-%COMP%]   .text[_ngcontent-%COMP%]{color:#c586c0}.line-step[_ngcontent-%COMP%]   .text[_ngcontent-%COMP%]{font-weight:600;color:#6adc6a}.muted[_ngcontent-%COMP%]{color:#8a8a8a}.hint-line[_ngcontent-%COMP%]{padding-left:5.25rem;color:#e5c07b}.type-list[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:.625rem;max-height:19rem;padding-right:.25rem;overflow-y:auto;overscroll-behavior:contain}`],changeDetection:1})}return i})();var So=i=>({count:i});var yo=()=>[`all`,`nogroup`,`selected`];var Eo=(i,d)=>d.nwkId;var To=(i,d)=>d._ID+d.Ep;function Po(i,d){i&1&&(eI(0,`
  `),Ru(1,`div`,0),eI(2,`
    `),Ju(3,`b`,1),eI(4,`
    `),Ju(5,`div`,2),eI(6,`
  `),Rv(),eI(7,`
`))}function Io(i,d){i&1&&(eI(0,`
  `),Ru(1,`div`,3),eI(2,`
    `),Ru(3,`div`),eI(4,`
      `),Ju(5,`b`,4),eI(6,`
      `),Ju(7,`div`,5),eI(8,`
    `),Rv(),eI(9,`
    `),Ru(10,`a`,6),eI(11),cL(12,`translate`),Rv(),eI(13,`
  `),Rv(),eI(14,`
`)),i&2&&(NC(11),jv(uL(12,1,`admin.groups.off.link`)))}function ko(i,d){if(i&1){let t=lz();eI(0,`
          `),Ru(1,`button`,29),np(`click`,function(){let n=$k(t).$implicit,s=LD(2);return Zk(s.filter=n)}),eI(2),cL(3,`translate`),Rv(),eI(4,`
        `)}if(i&2){let t=d.$implicit,o=LD(2);NC(),WD(`active`,o.filter===t),Qu(`aria-pressed`,o.filter===t),NC(),Bv(`
            `,uL(3,4,`admin.groups.filter.`+t),`
          `)}}function Mo(i,d){i&1&&(eI(0,`
        `),Ru(1,`span`,30),eI(2,`
          `),Ju(3,`span`,31),eI(4),cL(5,`translate`),Rv(),eI(6,`
      `)),i&2&&(NC(4),Bv(`
          `,uL(5,1,`admin.groups.scanning`),`
        `))}function Oo(i,d){if(i&1&&(eI(0,`
                  `),Ru(1,`span`,36),eI(2),Rv(),eI(3,`
                `)),i&2){let t=LD().$implicit;NC(2),jv(t.model)}}function No(i,d){if(i&1&&(eI(0,`
                  `),Ru(1,`span`,36),eI(2),Rv(),eI(3,`
                `)),i&2){let t=d.$implicit;NC(2),nI(``,t.Name,` · ep `,t.Ep)}}function Bo(i,d){if(i&1&&(eI(0,`
                  `),Ru(1,`span`,37),eI(2),Rv(),eI(3,`
                `)),i&2){let t=d.$implicit;NC(2),jv(t)}}function Fo(i,d){i&1&&(eI(0,`
                  `),Ju(1,`span`,38),eI(2,`
                `))}function Vo(i,d){if(i&1){let t=lz();eI(0,`
            `),Ru(1,`tr`,32),np(`click`,function(){let n=$k(t).$implicit,s=LD(2);return Zk(s.toggle(n.nwkId))}),eI(2,`
              `),Ru(3,`td`,21),eI(4,`
                `),Ru(5,`input`,33),np(`click`,function(n){return n.stopPropagation()})(`change`,function(){let n=$k(t).$implicit,s=LD(2);return Zk(s.toggle(n.nwkId))}),Rv(),eI(6,`
              `),Rv(),eI(7,`
              `),Ru(8,`td`),eI(9,`
                `),Ru(10,`b`),eI(11),Rv(),eI(12,`
                `),xD(13,Oo,4,1),Rv(),eI(14,`
              `),Ru(15,`td`,34),eI(16),Rv(),eI(17,`
              `),Ru(18,`td`,35),eI(19,`
                `),PD(20,No,4,2,null,null,To),Rv(),eI(22,`
              `),Ru(23,`td`),eI(24,`
                `),PD(25,Bo,4,1,null,null,nz,!1,Fo,3,0),Rv(),eI(28,`
              `),Ru(29,`td`,35),eI(30,`
                `),Ru(31,`span`,36),eI(32),cL(33,`date`),Rv(),eI(34,`
              `),Rv(),eI(35,`
            `),Rv(),eI(36,`
          `)}if(i&2){let t=d.$implicit,o=LD(2);NC(),WD(`selected`,o.selected.has(t.nwkId)),NC(4),Pv(`checked`,o.selected.has(t.nwkId)),Qu(`aria-label`,t.name),NC(6),jv(t.name),NC(2),MD(t.model?13:-1),NC(3),jv(t.nwkId),NC(4),RD(t.widgets),NC(5),RD(t.groups),NC(7),jv(t.asked?pL(33,9,t.asked,`HH:mm`):`—`)}}function Ao(i,d){i&1&&(eI(0,`
              `),Ru(1,`tr`),eI(2,`
                `),Ju(3,`td`,39),eI(4,`
              `),Rv(),eI(5,`
            `))}function Do(i,d){if(i&1&&(eI(0,`
            `),xD(1,Ao,6,0)),i&2){let t=LD(2);NC(),MD(t.loaded?1:-1)}}function Ro(i,d){if(i&1){let t=lz();eI(0,`
  `),Ru(1,`section`,7),eI(2,`
    `),Ru(3,`div`,8),eI(4,`
      `),Ru(5,`div`),eI(6,`
        `),Ju(7,`h2`,9),eI(8,`
        `),Ru(9,`p`,10),eI(10),cL(11,`translate`),Ru(12,`a`,11),eI(13),cL(14,`translate`),Rv(),eI(15,`
        `),Rv(),eI(16,`
      `),Rv(),eI(17,`
      `),Ru(18,`div`,12),eI(19,`
        `),Ru(20,`button`,13),np(`click`,function(){$k(t);let n=LD();return Zk(n.scanAll())}),eI(21),cL(22,`translate`),Rv(),eI(23,`
        `),Ru(24,`button`,14),np(`click`,function(){$k(t);let n=LD();return Zk(n.scanSelected())}),eI(25),cL(26,`translate`),Rv(),eI(27,`
      `),Rv(),eI(28,`
    `),Rv(),eI(29,`

    `),Ru(30,`div`,15),eI(31,`
      `),Ru(32,`input`,16),cL(33,`translate`),cL(34,`translate`),_O(),lI(`ngModelChange`,function(n){$k(t);let s=LD();return Vz(s.search,n)||(s.search=n),Zk(n)}),Rv(),eI(35,`
      `),Ru(36,`div`,17),eI(37,`
        `),PD(38,ko,5,6,null,null,nz),Rv(),eI(40,`
      `),xD(41,Mo,7,3),Ru(42,`button`,18),np(`click`,function(){$k(t);let n=LD();return Zk(n.refresh())}),eI(43),cL(44,`translate`),Rv(),eI(45,`
    `),Rv(),eI(46,`

    `),Ru(47,`div`,19),eI(48,`
      `),Ru(49,`table`,20),eI(50,`
        `),Ru(51,`thead`),eI(52,`
          `),Ru(53,`tr`),eI(54,`
            `),Ru(55,`th`,21),eI(56,`
              `),Ru(57,`input`,22),cL(58,`translate`),np(`change`,function(){$k(t);let n=LD();return Zk(n.toggleShown())}),Rv(),eI(59,`
            `),Rv(),eI(60,`
            `),Ju(61,`th`,23),eI(62,`
            `),Ju(63,`th`,24),eI(64,`
            `),Ju(65,`th`,25),eI(66,`
            `),Ju(67,`th`,26),eI(68,`
            `),Ju(69,`th`,27),eI(70,`
          `),Rv(),eI(71,`
        `),Rv(),eI(72,`
        `),Ru(73,`tbody`),eI(74,`
          `),PD(75,Vo,37,12,null,null,Eo,!1,Do,2,1),Rv(),eI(78,`
      `),Rv(),eI(79,`
    `),Rv(),eI(80,`
    `),Ju(81,`p`,28),eI(82,`
  `),Rv(),eI(83,`
`)}if(i&2){let t=LD();NC(10),Bv(`
          `,uL(11,14,`admin.groups.subtitle`),`
          `),NC(3),jv(uL(14,16,`admin.groups.subtitle.link`)),NC(7),Pv(`disabled`,!t.rows.length),NC(),Bv(`
          `,uL(22,18,`admin.groups.scan.all`),`
        `),NC(3),Pv(`disabled`,!t.selected.size),NC(),Bv(`
          `,pL(26,20,`admin.groups.scan.selected`,eL(31,So,t.selected.size)),`
        `),NC(7),sI(`ngModel`,t.search),Pv(`placeholder`,uL(33,23,`admin.groups.search`)),Qu(`aria-label`,uL(34,25,`admin.groups.search`)),LO(),NC(6),RD(Jz(33,yo)),NC(3),MD(t.scanning?41:-1),NC(2),Bv(`
        `,uL(44,27,`admin.groups.refresh`),`
      `),NC(14),Pv(`checked`,t.allShownSelected),Qu(`aria-label`,uL(58,29,`admin.groups.select.all`)),NC(18),RD(t.shown)}}var ni=5e3;var Lo=`0000`;var oi=(()=>{class i extends p{apiService;headerService;toastr;translate;rows=[];loaded=!1;enabled=!0;starting=!1;scanning=!1;selected=/* @__PURE__ */ new Set;search=``;filter=`all`;polling=null;constructor(t,o,n,s){super(),this.apiService=t,this.headerService=o,this.toastr=n,this.translate=s}ngOnInit(){this.apiService.getPluginhealth().subscribe(t=>{this.starting=t?.GroupStatus===`Starting`,this.enabled=t?.GroupStatus!==void 0&&!this.starting,this.scanning=t?.GroupStatus===`scan`,this.enabled?(this.load(),this.scanning&&this.follow()):this.loaded=!0})}ngOnDestroy(){this.polling?.unsubscribe(),super.ngOnDestroy()}get shown(){let t=this.search.trim().toLowerCase();return this.rows.filter(o=>this.filter===`nogroup`&&o.groups.length>0||this.filter===`selected`&&!this.selected.has(o.nwkId)?!1:!t||[o.name,o.model,o.nwkId].some(n=>n?.toLowerCase().includes(t)))}get allShownSelected(){let t=this.shown;return t.length>0&&t.every(o=>this.selected.has(o.nwkId))}toggle(t){this.selected.has(t)?this.selected.delete(t):this.selected.add(t)}toggleShown(){let t=!this.allShownSelected;this.shown.forEach(o=>t?this.selected.add(o.nwkId):this.selected.delete(o.nwkId))}scanAll(){this.apiService.getRescanGroup().subscribe(()=>{this.started(this.rows.map(t=>t.nwkId)),this.apiService.getRestartNeeded().subscribe(t=>{t?.RestartNeeded===1&&this.headerService.setRestart(!0)})})}scanSelected(){let t=[...this.selected];this.apiService.putScanDeviceForGrp(t).subscribe(()=>this.started(t))}refresh(){this.apiService.getZGroups().subscribe(t=>this.applyGroups(t))}started(t){this.toastr.success(this.translate.instant(`api.global.succes.scanlaunched.notify`));let o=/* @__PURE__ */ new Date;this.rows.filter(n=>t.includes(n.nwkId)).forEach(n=>n.asked=o),this.scanning=!0,this.follow()}follow(){this.polling||(this.polling=hn$1(ni,ni).pipe(Mi$1(()=>this.apiService.getPluginhealth())).subscribe(t=>{this.scanning=t?.GroupStatus===`scan`,this.scanning||(this.polling?.unsubscribe(),this.polling=null,this.refresh())}))}load(){Ls([this.apiService.getZGroupDevicesAvalaible(),this.apiService.getZDeviceName(),this.apiService.getZGroups()]).subscribe(([t,o,n])=>{this.rows=(t??[]).filter(s=>s._NwkId!==Lo).map(s=>{let x=(o??[]).find(y=>y._NwkId===s._NwkId);return{nwkId:s._NwkId,name:x?.ZDeviceName||s.WidgetList?.[0]?.ZDeviceName||s._NwkId,model:x?.Model||``,widgets:s.WidgetList??[],groups:[]}}).sort((s,x)=>s.name.localeCompare(x.name)),this.applyGroups(n),this.loaded=!0})}applyGroups(t){let o=Array.isArray(t)?t:[];this.rows.forEach(n=>{n.groups=o.filter(s=>(s.Devices??[]).some(x=>x._NwkId===n.nwkId)).map(s=>s.GroupName||s._GroupId)})}static ɵfac=function(o){return new(o||i)(He$1(ate),He$1(R),He$1(ux),He$1(oo$1))};static ɵcmp=Zu({type:i,selectors:[[`app-admin-groups`]],standalone:!1,features:[CD],decls:3,vars:1,consts:[[`role`,`status`,1,`alert`,`alert-info`],[`translate`,`admin.groups.starting.title`],[`translate`,`admin.groups.starting.text`],[`role`,`status`,1,`alert`,`alert-warning`,`d-flex`,`flex-wrap`,`gap-2`,`align-items-center`,`justify-content-between`],[`translate`,`admin.groups.off.title`],[`translate`,`admin.groups.off.text`],[`routerLink`,`/settings`,1,`btn`,`btn-outline-dark`],[1,`card`],[1,`card-header-row`],[`translate`,`admin.groups.title`,1,`card-title`],[1,`hint`],[`routerLink`,`/group`],[1,`actions`],[`type`,`button`,1,`btn`,`btn-outline-secondary`,3,`click`,`disabled`],[`type`,`button`,1,`btn`,`btn-primary`,3,`click`,`disabled`],[1,`toolbar`],[`type`,`search`,1,`form-control`,`search`,3,`ngModelChange`,`ngModel`,`placeholder`],[`role`,`group`,1,`chips`],[`type`,`button`,1,`btn`,`btn-sm`,`btn-link`,`ms-auto`,3,`click`],[1,`table-responsive`],[1,`table`,`table-hover`,`align-middle`,`mb-0`],[1,`check`],[`type`,`checkbox`,1,`form-check-input`,3,`change`,`checked`],[`translate`,`admin.groups.col.device`],[`translate`,`admin.groups.col.nwkid`],[`translate`,`admin.groups.col.widgets`,1,`d-none`,`d-md-table-cell`],[`translate`,`admin.groups.col.member`],[`translate`,`admin.groups.col.asked`,1,`d-none`,`d-md-table-cell`],[`translate`,`admin.groups.hint`,1,`hint`,`foot`],[`type`,`button`,1,`chip`,3,`click`],[`role`,`status`,1,`scan-state`],[`aria-hidden`,`true`,1,`spinner-border`,`spinner-border-sm`,`text-primary`],[3,`click`],[`type`,`checkbox`,1,`form-check-input`,3,`click`,`change`,`checked`],[1,`font-monospace`],[1,`d-none`,`d-md-table-cell`],[1,`sub`],[1,`group`],[`translate`,`admin.groups.nogroup`,1,`sub`],[`colspan`,`6`,`translate`,`admin.groups.empty`,1,`py-3`,`text-body-secondary`]],template:function(o,n){o&1&&xD(0,Po,8,0)(1,Io,15,3)(2,Ro,84,34),o&2&&MD(n.starting?0:n.enabled?2:1)},dependencies:[kh,wp,Zo$1,bo$1,JJ,N1,e9],styles:[`.card-header-row[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.75rem 1rem;align-items:center;justify-content:space-between;padding:1rem;border-bottom:1px solid var(--%NS%bs-border-color-translucent)}.card-title[_ngcontent-%COMP%]{margin-bottom:.25rem;font-size:1rem;font-weight:600}.hint[_ngcontent-%COMP%]{margin:0;font-size:.8125rem;color:var(--%NS%bs-secondary-color)}.actions[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem}.toolbar[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.625rem 1rem;align-items:center;padding:.75rem 1rem;border-bottom:1px solid var(--%NS%bs-border-color-translucent)}.search[_ngcontent-%COMP%]{flex:1 1 16rem;max-width:24rem}.chips[_ngcontent-%COMP%]{display:inline-flex;flex-wrap:wrap;gap:.375rem}.chip[_ngcontent-%COMP%]{min-height:2rem;padding:.25rem .75rem;font-size:.8125rem;color:var(--%NS%bs-body-color);background-color:var(--%NS%bs-body-bg);border:1px solid var(--%NS%bs-border-color);border-radius:999px}.chip.active[_ngcontent-%COMP%]{color:var(--%NS%bs-body-bg);background-color:var(--%NS%bs-emphasis-color);border-color:var(--%NS%bs-emphasis-color)}.scan-state[_ngcontent-%COMP%]{display:inline-flex;gap:.375rem;align-items:center;font-size:.8125rem}th[_ngcontent-%COMP%]{font-size:.75rem;font-weight:600;color:var(--%NS%bs-secondary-color);text-transform:uppercase;letter-spacing:.04em;white-space:nowrap}td[_ngcontent-%COMP%], th[_ngcontent-%COMP%]{padding:.5rem .75rem}tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]{cursor:pointer}tr.selected[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]{background-color:var(--%NS%bs-primary-bg-subtle)}.check[_ngcontent-%COMP%]{width:2.5rem}.sub[_ngcontent-%COMP%]{display:block;font-size:.75rem;color:var(--%NS%bs-secondary-color)}.group[_ngcontent-%COMP%]{display:inline-block;margin:.0625rem .25rem .0625rem 0;padding:0 .375rem;font-size:.75rem;background-color:var(--%NS%bs-tertiary-bg);border:1px solid var(--%NS%bs-border-color);border-radius:var(--%NS%bs-border-radius-sm)}.foot[_ngcontent-%COMP%]{padding:.75rem 1rem}`],changeDetection:1})}return i})();var we=i=>({channel:i});var Wo=(i,d)=>({date:i,count:d});var zo=()=>({view:`interference`});var ai=(i,d)=>d.channel;var Go=(i,d)=>d.start;function $o(i,d){if(i&1){let t=lz();eI(0,`
      `),Ru(1,`section`,4),eI(2,`
        `),Ru(3,`div`,5),eI(4,`
          `),Ju(5,`h2`,26),eI(6,`
          `),Ru(7,`div`,27),eI(8,`
            `),Ju(9,`span`,28),eI(10,`
            `),Ru(11,`button`,29),np(`click`,function(){$k(t);let n=LD();return Zk(n.softReset())}),eI(12),cL(13,`translate`),Rv(),eI(14,`
          `),Rv(),eI(15,`
        `),Rv(),eI(16,`
      `),Rv(),eI(17,`
    `)}i&2&&(NC(12),Bv(`
              `,uL(13,1,`admin.coord.reset.button`),`
            `))}function qo(i,d){if(i&1&&(eI(0,`
            `),Ru(1,`div`,33),eI(2,`
              `),Ru(3,`span`,34),eI(4),Rv(),eI(5,`
              `),Ju(6,`div`,35),eI(7,`
            `),Rv(),eI(8,`
          `)),i&2){let t=d.$implicit,o=LD(2);NC(4),jv(t.level??``),NC(2),qD(`height`,t.height,`%`),WD(`current`,t.channel===o.channel)(`selected`,t.channel===o.selected)}}function Zo(i,d){if(i&1&&(eI(0,`
        `),Ru(1,`p`,30),eI(2),cL(3,`date`),cL(4,`translate`),Rv(),eI(5,`
        `),_v(6,31),eI(7,`
        `),Ru(8,`div`,32),eI(9,`
          `),PD(10,qo,9,7,null,null,ai),Rv(),eI(12,`
      `)),i&2){let t=LD(),o=hz(96);NC(2),Bv(`
          `,pL(4,5,`admin.coord.channel.energy`,tL(8,Wo,t.scanTime===null?null:pL(3,2,t.scanTime*1e3,`dd/MM/yyyy HH:mm`),t.scanRouters)),`
        `),NC(4),Pv(`ngTemplateOutlet`,o),NC(4),RD(t.bars)}}function Ho(i,d){if(i&1&&(eI(0,`
        `),Ru(1,`p`,30),eI(2),cL(3,`translate`),Ru(4,`a`,36),eI(5),cL(6,`translate`),cL(7,`translate`),Rv(),eI(8,`
        `),Rv(),eI(9,`
        `),_v(10,31),eI(11,`
      `)),i&2){LD();let t=hz(96);NC(2),Bv(`
          `,uL(3,5,`admin.coord.channel.noscan`),`
          `),NC(2),Pv(`queryParams`,Jz(11,zo)),NC(),nI(``,uL(6,7,`network`),` › `,uL(7,9,`network.energy`)),NC(5),Pv(`ngTemplateOutlet`,t)}}function Uo(i,d){if(i&1){let t=lz();eI(0,`
          `),Ru(1,`button`,37),np(`click`,function(){let n=$k(t).$implicit,s=LD();return Zk(s.select(n.channel))}),eI(2),Rv(),eI(3,`
        `)}if(i&2){let t=d.$implicit,o=LD();NC(),WD(`current`,t.channel===o.channel)(`selected`,t.channel===o.selected)(`clear`,o.wifi.isClear(t.channel)),Pv(`title`,o.levelLabel(t))(`disabled`,t.channel===o.channel),Qu(`aria-pressed`,t.channel===o.selected)(`aria-label`,o.levelLabel(t)),NC(),Bv(`
            `,t.channel,`
          `)}}function Jo(i,d){if(i&1&&(eI(0,`
          `),Ru(1,`span`),Ju(2,`i`,38),eI(3),cL(4,`translate`),Rv(),eI(5,`
        `)),i&2){let t=LD();NC(3),jv(pL(4,1,`admin.coord.channel.selected`,eL(4,we,t.selected)))}}function Qo(i,d){if(i&1){let t=lz();eI(0,`
          `),Ru(1,`button`,29),np(`click`,function(){$k(t);let n=LD();return Zk(n.selected=null)}),eI(2),cL(3,`translate`),Rv(),eI(4,`
        `)}i&2&&(NC(2),Bv(`
            `,uL(3,1,`admin.coord.channel.cancel`),`
          `))}function Yo(i,d){if(i&1&&(eI(0),cL(1,`translate`)),i&2){let t=LD().$implicit;Bv(`
            `,pL(1,1,t.mine?`wifi.overlap.band.mine`:`wifi.overlap.wifi`,eL(4,we,t.channel)),`
          `)}}function Ko(i,d){if(i&1&&(eI(0,`
        `),Ru(1,`span`),eI(2,`
          `),xD(3,Yo,2,6),Rv(),eI(4,`
      `)),i&2){let t=d.$implicit;NC(),qD(`flex`,t.span+` `+t.span+` `+(t.span-1)*.375+`rem`),WD(`wifi-band`,t.channel!==null)(`mine`,t.mine),NC(2),MD(t.channel!==null?3:-1)}}function Xo(i,d){if(i&1&&(eI(0,`
    `),Ru(1,`div`,39),eI(2,`
      `),PD(3,Ko,5,7,null,null,Go),Rv(),eI(5,`
  `)),i&2){let t=d.$implicit;NC(3),RD(t)}}function ea(i,d){if(i&1&&(eI(0,`
  `),PD(1,Xo,6,0,null,null,tz)),i&2){let t=LD();NC(),RD(t.wifi.rows)}}function ta(i,d){if(i&1){let t=lz();eI(0,`
  `),Ru(1,`div`,40),eI(2,`
    `),Ru(3,`h4`,41),eI(4),cL(5,`translate`),Rv(),eI(6,`
    `),Ru(7,`button`,42),np(`click`,function(){let n=$k(t).$implicit;return Zk(n.dismiss(`cross`))}),Rv(),eI(8,`
  `),Rv(),eI(9,`
  `),Ju(10,`div`,43),eI(11,`
  `),Ru(12,`div`,44),eI(13,`
    `),Ru(14,`button`,45),np(`click`,function(){let n=$k(t).$implicit;return Zk(n.dismiss(`cancel`))}),Rv(),eI(15,`
    `),Ru(16,`button`,46),np(`click`,function(){let n=$k(t).$implicit;return Zk(n.close(`change`))}),eI(17),cL(18,`translate`),Rv(),eI(19,`
  `),Rv(),eI(20,`
`)}if(i&2){let t=LD();NC(4),Bv(`
      `,pL(5,2,`admin.coord.channel.confirm.title`,eL(8,we,t.selected)),`
    `),NC(13),Bv(`
      `,pL(18,5,`admin.coord.channel.button`,eL(10,we,t.selected)),`
    `)}}var it=Array.from({length:16},(i,d)=>11+d);var ri=(()=>{class i{apiService;modalService;toastr;translate;wifi;plugin;coordinator;channel=null;selected=null;bars=it.map(t=>({channel:t,level:null,height:0}));scanTime=null;scanRouters=0;constructor(t,o,n,s,x){this.apiService=t,this.modalService=o,this.toastr=n,this.translate=s,this.wifi=x}get coordinatorName(){return m(this.coordinator,this.plugin)||`—`}ngOnInit(){this.apiService.getPlugin().subscribe(t=>this.plugin=t),this.apiService.getCoordinator().subscribe(t=>{this.coordinator=t,this.channel=d(t)}),this.apiService.getNwkStats().pipe(At(t=>{let o=(t??[]).map(Number).filter(n=>!isNaN(n)).sort((n,s)=>s-n)[0];return o===void 0?ge(null):(this.scanTime=o,this.apiService.getNwkStatsByTimeStamp(String(o)))}),X(()=>ge(null))).subscribe(t=>this.applyEnergy(t))}get hasEnergy(){return this.bars.some(t=>t.level!==null)}get canSoftReset(){return this.plugin!==void 0&&!this.plugin.Zigpy}select(t){this.selected=t===this.channel?null:t}confirmChannel(t){this.modalService.open(t,{ariaLabelledBy:`channel-title`}).result.then(()=>this.changeChannel(),()=>{})}softReset(){this.apiService.getSwReset().subscribe(()=>this.toastr.success(this.translate.instant(`admin.coordinator.swreset.notify`)))}levelLabel(t){return t.level===null?String(t.channel):this.translate.instant(`admin.coord.channel.level`,{channel:t.channel,level:t.level})}changeChannel(){let t=this.selected;t!==null&&this.apiService.putChangeChannel(t).subscribe(()=>{this.toastr.success(this.translate.instant(`admin.coordinator.switchchannel.notify`)),this.selected=null})}applyEnergy(t){let o=Array.isArray(t)?t.filter(x=>Array.isArray(x?.Channels)):[];if(this.scanRouters=o.length,!o.length)return;let n=it.map(x=>{let y=o.map(R=>R.Channels.find(G=>Number(G.Channel)===x)?.Level).filter(R=>R!=null).map(Number);return y.length?Math.round(y.reduce((R,G)=>R+G,0)/y.length):null}),s=Math.max(1,...n.filter(x=>x!==null));this.bars=it.map((x,y)=>({channel:x,level:n[y],height:n[y]===null?0:Math.max(4,Math.round(n[y]*100/s))}))}static ɵfac=function(o){return new(o||i)(He$1(ate),He$1(Y0),He$1(ux),He$1(oo$1),He$1(ph))};static ɵcmp=Zu({type:i,selectors:[[`app-admin-coordinator`]],standalone:!1,decls:101,vars:32,consts:[[`wifiBands`,``],[`channelModal`,``],[1,`coordinator-row`],[1,`side`],[1,`card`],[1,`card-body`],[`translate`,`admin.coord.info.title`,1,`card-title`],[1,`facts`],[`translate`,`admin.coord.radio`],[`translate`,`admin.coord.firmware`],[`translate`,`admin.coord.ieee`],[1,`font-monospace`],[`translate`,`admin.coord.nwkid`],[`translate`,`admin.coord.channel`],[`translate`,`admin.coord.panid`],[`translate`,`admin.coord.extpanid`],[1,`card`,`channel-card`],[`translate`,`admin.coord.channel.title`,1,`card-title`],[`role`,`group`,1,`channels`],[1,`legend`],[1,`swatch`,`current`],[3,`current`,`selected`],[`role`,`note`,1,`alert`,`alert-warning`,`small`,`mt-3`,`mb-3`],[`translate`,`admin.coord.channel.warning.title`],[1,`actions`],[`type`,`button`,1,`btn`,`btn-primary`,3,`click`,`disabled`],[`translate`,`admin.coord.reset.title`,1,`card-title`],[1,`action-row`],[`translate`,`admin.coord.reset.hint`,1,`hint`],[`type`,`button`,1,`btn`,`btn-outline-secondary`,3,`click`],[1,`hint`],[3,`ngTemplateOutlet`],[`aria-hidden`,`true`,1,`chart`],[1,`column`],[1,`value`],[1,`bar`],[`routerLink`,`/network`,3,`queryParams`],[`type`,`button`,1,`channel`,3,`click`,`title`,`disabled`],[1,`swatch`,`selected`],[1,`wifi-bands`],[1,`modal-header`],[`id`,`channel-title`,1,`modal-title`],[`type`,`button`,`aria-label`,`Close`,1,`btn-close`,3,`click`],[`translate`,`admin.coord.channel.warning`,1,`modal-body`],[1,`modal-footer`],[`type`,`button`,`translate`,`admin.coord.channel.cancel`,1,`btn`,`btn-outline-secondary`,3,`click`],[`type`,`button`,1,`btn`,`btn-primary`,3,`click`]],template:function(o,n){if(o&1){let s=lz();Ru(0,`div`,2),eI(1,`
  `),Ru(2,`div`,3),eI(3,`
    `),Ru(4,`section`,4),eI(5,`
      `),Ru(6,`div`,5),eI(7,`
        `),Ju(8,`h2`,6),eI(9,`
        `),Ru(10,`dl`,7),eI(11,`
          `),Ju(12,`dt`,8),eI(13,`
          `),Ru(14,`dd`),eI(15),Rv(),eI(16,`
          `),Ju(17,`dt`,9),eI(18,`
          `),Ru(19,`dd`),eI(20),Rv(),eI(21,`
          `),Ju(22,`dt`,10),eI(23,`
          `),Ru(24,`dd`,11),eI(25),Rv(),eI(26,`
          `),Ju(27,`dt`,12),eI(28,`
          `),Ru(29,`dd`,11),eI(30),Rv(),eI(31,`
          `),Ju(32,`dt`,13),eI(33,`
          `),Ru(34,`dd`),eI(35),Rv(),eI(36,`
          `),Ju(37,`dt`,14),eI(38,`
          `),Ru(39,`dd`,11),eI(40),Rv(),eI(41,`
          `),Ju(42,`dt`,15),eI(43,`
          `),Ru(44,`dd`,11),eI(45),Rv(),eI(46,`
        `),Rv(),eI(47,`
      `),Rv(),eI(48,`
    `),Rv(),eI(49,`

    `),xD(50,$o,18,3),Rv(),eI(51,`

  `),Ru(52,`section`,16),eI(53,`
    `),Ru(54,`div`,5),eI(55,`
      `),Ju(56,`h2`,17),eI(57,`
      `),xD(58,Zo,13,11)(59,Ho,12,12),Ru(60,`div`,18),cL(61,`translate`),eI(62,`
        `),PD(63,Uo,4,11,null,null,ai),Rv(),eI(65,`

      `),Ru(66,`div`,19),eI(67,`
        `),Ru(68,`span`),Ju(69,`i`,20),eI(70),cL(71,`translate`),Rv(),eI(72,`
        `),xD(73,Jo,6,6),Rv(),eI(74,`

      `),Ju(75,`app-wifi-overlap`,21),eI(76,`

      `),Ru(77,`div`,22),eI(78,`
        `),Ju(79,`b`,23),eI(80),cL(81,`translate`),Rv(),eI(82,`

      `),Ru(83,`div`,24),eI(84,`
        `),xD(85,Qo,5,3),Ru(86,`button`,25),np(`click`,function(){$k(s);let y=hz(99);return Zk(n.confirmChannel(y))}),eI(87),cL(88,`translate`),Rv(),eI(89,`
      `),Rv(),eI(90,`
    `),Rv(),eI(91,`
  `),Rv(),eI(92,`
`),Rv(),eI(93,`

`),eI(94,`
`),ID(95,ea,3,0,`ng-template`,null,0,hL),eI(97,`

`),ID(98,ta,21,12,`ng-template`,null,1,hL),eI(100,`
`)}o&2&&(NC(15),jv(n.coordinatorName),NC(5),jv(n.plugin?.CoordinatorFirmwareVersion||n.coordinator?.[`Display Firmware Version`]||`—`),NC(5),jv(n.coordinator?.IEEE||`—`),NC(5),jv(n.coordinator?.[`Short Address`]||`—`),NC(5),jv(n.channel??`—`),NC(5),jv(n.coordinator?.PANID||`—`),NC(5),jv(n.coordinator?.[`Extended PANID`]||`—`),NC(5),MD(n.canSoftReset?50:-1),NC(8),MD(n.hasEnergy?58:59),NC(2),Qu(`aria-label`,uL(61,18,`admin.coord.channel.title`)),NC(3),RD(n.bars),NC(7),jv(pL(71,20,`admin.coord.channel.current`,eL(28,we,n.channel??`—`))),NC(3),MD(n.selected?73:-1),NC(2),Pv(`current`,n.channel)(`selected`,n.selected),NC(5),Bv(`
        `,uL(81,23,`admin.coord.channel.warning`),`
      `),NC(5),MD(n.selected?85:-1),NC(),Pv(`disabled`,!n.selected),NC(),Bv(`
          `,pL(88,25,`admin.coord.channel.button`,eL(30,we,n.selected??`…`)),`
        `))},dependencies:[kh,I1,JJ,cD,N1,e9],styles:[`.coordinator-row[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:1.25rem;align-items:flex-start}.side[_ngcontent-%COMP%]{display:flex;flex:1 1 23rem;flex-direction:column;gap:1.25rem;max-width:26rem}.channel-card[_ngcontent-%COMP%]{flex:999 1 30rem;min-width:0}.card-title[_ngcontent-%COMP%]{margin-bottom:.25rem;font-size:1rem;font-weight:600}.hint[_ngcontent-%COMP%]{display:block;font-size:.8125rem;color:var(--%NS%bs-secondary-color)}.facts[_ngcontent-%COMP%]{display:grid;grid-template-columns:max-content auto;gap:.375rem 1.25rem;margin:.75rem 0 0}.facts[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%]{font-weight:400;color:var(--%NS%bs-secondary-color)}.facts[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%]{margin:0;overflow-wrap:anywhere}.action-row[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.75rem;align-items:center;justify-content:space-between;margin-top:.5rem}.action-row[_ngcontent-%COMP%]   .hint[_ngcontent-%COMP%]{flex:1 1 12rem}.chart[_ngcontent-%COMP%], .channels[_ngcontent-%COMP%]{display:flex;gap:.375rem}.column[_ngcontent-%COMP%], .channel[_ngcontent-%COMP%]{flex:1 1 0;min-width:0}.wifi-bands[_ngcontent-%COMP%]{display:flex;gap:.375rem;margin-top:1rem;padding:0 .125rem}.wifi-bands[_ngcontent-%COMP%] > span[_ngcontent-%COMP%]{min-width:0}.wifi-bands[_ngcontent-%COMP%] + .wifi-bands[_ngcontent-%COMP%]{margin-top:.25rem}.wifi-band[_ngcontent-%COMP%]{padding:.375rem .25rem;overflow:hidden;font-size:.8125rem;color:var(--%NS%bs-body-color);text-align:center;white-space:nowrap;text-overflow:ellipsis;background-color:var(--%NS%bs-secondary-bg);border-radius:var(--%NS%bs-border-radius-sm)}.wifi-band.mine[_ngcontent-%COMP%]{font-weight:600;color:var(--%NS%bs-warning-text-emphasis);background-color:var(--%NS%bs-warning-bg-subtle)}.chart[_ngcontent-%COMP%]{align-items:flex-end;height:9rem;margin-top:.5rem;padding:0 .125rem;border-bottom:1px solid var(--%NS%bs-border-color)}.column[_ngcontent-%COMP%]{display:flex;flex-direction:column;justify-content:flex-end;height:100%}.value[_ngcontent-%COMP%]{font-size:.625rem;color:var(--%NS%bs-secondary-color);text-align:center}.bar[_ngcontent-%COMP%]{background-color:var(--%NS%bs-primary-border-subtle);border-radius:3px 3px 0 0}.bar.current[_ngcontent-%COMP%]{background-color:var(--%NS%bs-emphasis-color)}.bar.selected[_ngcontent-%COMP%]{background-color:var(--%NS%bs-primary)}.channels[_ngcontent-%COMP%]{margin-top:.375rem;padding:0 .125rem}.channel[_ngcontent-%COMP%]{min-height:2.25rem;padding:0;font-size:.8125rem;color:var(--%NS%bs-body-color);background:none;border:1px solid transparent;border-radius:var(--%NS%bs-border-radius-sm)}.channel[_ngcontent-%COMP%]:hover:not(:disabled){border-color:var(--%NS%bs-border-color)}.channel.clear[_ngcontent-%COMP%]{color:var(--%NS%bs-success-text-emphasis);background-color:var(--%NS%bs-success-bg-subtle)}.channel.current[_ngcontent-%COMP%]{font-weight:700;opacity:1}.channel.selected[_ngcontent-%COMP%]{font-weight:700;color:var(--%NS%bs-primary-text-emphasis);background-color:var(--%NS%bs-primary-bg-subtle);border:2px solid var(--%NS%bs-primary)}.legend[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem 1rem;margin:.75rem 0 1rem;font-size:.75rem;color:var(--%NS%bs-secondary-color)}.swatch[_ngcontent-%COMP%]{display:inline-block;width:.75rem;height:.75rem;margin-right:.375rem;vertical-align:-.125rem;border-radius:3px}.swatch.current[_ngcontent-%COMP%]{background-color:var(--%NS%bs-emphasis-color)}.swatch.selected[_ngcontent-%COMP%]{background-color:var(--%NS%bs-primary)}.actions[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem;justify-content:flex-end}`],changeDetection:1})}return i})();var na=()=>({action:`pairing`});var oa=()=>({action:`pairing`,pairing:`greenpower`});function aa(i,d){if(i&1&&(eI(0,`
      `),Ru(1,`ul`,1),cL(2,`translate`),eI(3,`
        `),Ru(4,`li`,2),eI(5,`
          `),Ru(6,`a`,3),eI(7),cL(8,`translate`),Rv(),eI(9,`
        `),Rv(),eI(10,`
        `),Ru(11,`li`,2),eI(12,`
          `),Ru(13,`a`,3),eI(14),cL(15,`translate`),Rv(),eI(16,`
        `),Rv(),eI(17,`
      `),Rv(),eI(18,`
    `)),i&2){let t=LD(2);NC(),Qu(`aria-label`,uL(2,11,`admin.provisioning.tabs.label`)),NC(5),WD(`active`,t.pairing!==`greenpower`),Pv(`queryParams`,Jz(17,na)),Qu(`aria-current`,t.pairing!==`greenpower`?`page`:null),NC(),jv(uL(8,13,`admin.provisioning.tab.zigbee`)),NC(6),WD(`active`,t.pairing===`greenpower`),Pv(`queryParams`,Jz(18,oa)),Qu(`aria-current`,t.pairing===`greenpower`?`page`:null),NC(),jv(uL(15,15,`admin.provisioning.tab.greenpower`))}}function ra(i,d){if(i&1&&(eI(0,`
      `),Ju(1,`app-admin-green-power`,4),eI(2,`
    `)),i&2){let t=LD(2);NC(),Pv(`needsProxy`,t.greenPowerNeedsProxy)}}function la(i,d){i&1&&(eI(0,`
      `),Ju(1,`app-admin-provisioning`),eI(2,`
    `))}function da(i,d){if(i&1&&(eI(0,`
    `),eI(1,`
    `),xD(2,aa,19,19),xD(3,ra,3,1)(4,la,3,0)),i&2){let t=LD();NC(2),MD(t.greenPowerSupported?2:-1),NC(),MD(t.pairing===`greenpower`&&t.greenPowerSupported?3:t.pairing!==`greenpower`||t.greenPowerSupported===!1?4:-1)}}function sa(i,d){i&1&&(eI(0,`
    `),Ju(1,`app-admin-groups`),eI(2,`
  `))}function ca(i,d){i&1&&(eI(0,`
    `),Ju(1,`app-admin-coordinator`),eI(2,`
  `))}function ma(i,d){i&1&&(eI(0,`
    `),Ju(1,`app-admin-plugin`),eI(2,`
  `))}var li=(()=>{class i extends p{activatedRoute;apiService;action=`plugin`;pairing=`zigbee`;greenPowerSupported=null;greenPowerNeedsProxy=!1;constructor(t,o){super(),this.activatedRoute=t,this.apiService=o}ngOnInit(){this.subs.sink=this.activatedRoute.queryParamMap.subscribe(t=>{this.action=t.get(`action`)||`plugin`,this.pairing=t.get(`pairing`)||`zigbee`}),this.subs.sink=this.apiService.getPlugin().subscribe({next:t=>{this.greenPowerSupported=r(t),this.greenPowerNeedsProxy=o(t)},error:()=>this.greenPowerSupported=!1})}static ɵfac=function(o){return new(o||i)(He$1(Ar$1),He$1(ate))};static ɵcmp=Zu({type:i,selectors:[[`app-admin`]],standalone:!1,features:[CD],decls:7,vars:2,consts:[[3,`active`],[1,`nav`,`nav-pills`,`pairing-tabs`],[1,`nav-item`],[`routerLink`,`/admin`,1,`nav-link`,3,`queryParams`],[3,`needsProxy`]],template:function(o,n){if(o&1&&(Ju(0,`app-admin-tabs`,0),eI(1,`

`),xD(2,da,5,2)(3,sa,3,0)(4,ca,3,0)(5,ma,3,0),eI(6,`
`)),o&2){let s;Pv(`active`,n.action),NC(2),MD((s=n.action)===`pairing`?2:s===`group`?3:s===`coordinator`?4:5)}},dependencies:[kh,me,Xt,ei,ii,oi,ri,e9],styles:[`.pairing-tabs[_ngcontent-%COMP%]{margin-bottom:1.25rem}`],changeDetection:1})}return i})();var pa=[`panel`];var _a=(i,d)=>({date:i,status:d});var xa=i=>({date:i});var di=i=>({target:i});var pi=i=>({type:i});var ua=(i,d)=>({report:i,record:d,field:`MinInterval`});var ga=(i,d)=>({report:i,record:d,field:`MaxInterval`});var _i=i=>({status:i});var fa=(i,d)=>({report:i,record:d,field:`Change`});var xi=i=>({value:i});var Ca=i=>({count:i});var va=(i,d)=>d._NwkId;var ha=(i,d)=>d.ep+d.id;var ba=(i,d)=>d.attribute;var wa=(i,d)=>d.Attribute;var Sa=(i,d)=>d.NwkId+d.Ep;function ya(i,d){if(i&1&&eI(0),i&2){let t=LD().$implicit;Bv(`
              \xB7 `,t.Model,`
            `)}}function Ea(i,d){if(i&1){let t=lz();eI(0,`
        `),Ru(1,`button`,8),np(`click`,function(){let n=$k(t).$implicit,s=LD();return Zk(s.select(n))}),eI(2,`
          `),Ru(3,`b`),eI(4),Rv(),eI(5,`
          `),Ru(6,`span`,9)(7,`span`,10),eI(8),Rv(),eI(9,`
            `),xD(10,ya,1,1),Rv(),eI(11,`
        `),Rv(),eI(12,`
      `)}if(i&2){let t=d.$implicit,o=LD();NC(),WD(`active`,o.device?._NwkId===t._NwkId),Qu(`aria-current`,o.device?._NwkId===t._NwkId?`true`:null),NC(3),jv(t.ZDeviceName||t._NwkId),NC(4),jv(t._NwkId),NC(2),MD(t.Model?10:-1)}}function Ta(i,d){i&1&&(eI(0,`
      `),Ju(1,`div`,11),eI(2,`
    `))}function Pa(i,d){if(i&1&&(eI(0),cL(1,`date`),cL(2,`translate`)),i&2){let t=LD(2);Bv(`
              `,pL(2,4,`tools.bind.table.read`,tL(7,_a,pL(1,1,t.table.TimeStamp*1e3,`dd/MM/yyyy HH:mm`),t.table.Status)),`
            `)}}function Ia(i,d){i&1&&(eI(0),cL(1,`translate`)),i&2&&Bv(`
              `,uL(1,1,`tools.bind.table.none`),`
            `)}function ka(i,d){if(i&1&&(eI(0),cL(1,`date`),cL(2,`translate`)),i&2){let t=LD(3);Bv(`
                `,pL(2,4,`tools.bind.read.date`,eL(7,xa,pL(1,1,t.read.TimeStamp*1e3,`dd/MM/yyyy HH:mm`))),`
              `)}}function Ma(i,d){i&1&&(eI(0),cL(1,`translate`)),i&2&&Bv(`
                `,uL(1,1,`tools.bind.read.none`),`
              `)}function Oa(i,d){if(i&1&&(eI(0,`
              \xB7
              `),xD(1,ka,3,9)(2,Ma,2,3)),i&2){let t=LD(2);NC(),MD(t.read?.TimeStamp?1:2)}}function Na(i,d){if(i&1){let t=lz();eI(0,`
            `),Ru(1,`button`,14),np(`click`,function(){$k(t);let n=LD(2);return Zk(n.requestReporting())}),eI(2),cL(3,`translate`),Rv(),eI(4,`
            `),Ru(5,`button`,14),np(`click`,function(){$k(t);let n=LD(2);return Zk(n.sendReporting())}),eI(6),cL(7,`translate`),Rv(),eI(8,`
          `)}i&2&&(NC(2),Bv(`
              `,uL(3,2,`tools.bind.read.request`),`
            `),NC(4),Bv(`
              `,uL(7,4,`tools.bind.report.send`),`
            `))}function Ba(i,d){i&1&&(eI(0,`
        `),Ru(1,`div`,15),Ju(2,`span`,16),Rv(),eI(3,`
      `))}function Fa(i,d){i&1&&(eI(0,`
        `),Ju(1,`p`,17),eI(2,`
      `))}function Va(i,d){i&1&&(eI(0,`
                  `),Ju(1,`th`,22),eI(2,`
                  `),Ju(3,`th`,23),eI(4,`
                  `),Ju(5,`th`,24),eI(6,`
                `))}function Aa(i,d){if(i&1&&eI(0),i&2){let t=LD().$implicit;Bv(`
                            \xB7 ep `,t.ep,`
                          `)}}function Da(i,d){if(i&1){let t=lz();eI(0,`
                            `),Ru(1,`button`,28),cL(2,`translate`),cL(3,`translate`),np(`click`,function(){$k(t);let n=LD().$implicit,s=LD().$implicit,x=LD(3);return Zk(x.unbind(s,n))}),eI(4,`
                              \xD7
                            `),Rv(),eI(5,`
                          `)}if(i&2){let t=LD().$implicit;NC(),Pv(`title`,pL(2,2,`tools.bind.unbind`,eL(8,di,t.label))),Qu(`aria-label`,pL(3,5,`tools.bind.unbind`,eL(10,di,t.label)))}}function Ra(i,d){if(i&1&&(eI(0,`
                        `),Ru(1,`span`,27),eI(2),xD(3,Aa,1,1),xD(4,Da,6,12),Rv(),eI(5,`
                      `)),i&2){let t=d.$implicit;NC(2),Bv(`
                          `,t.label,`
                          `),NC(),MD(t.ep?3:-1),NC(),MD(t.destIeee?4:-1)}}function La(i,d){if(i&1){let t=lz();eI(0,`
                        `),Ru(1,`button`,29),np(`click`,function(){$k(t);let n=LD().$implicit,s=LD(3);return Zk(s.startBind(n))}),eI(2),cL(3,`translate`),Rv(),eI(4,`
                      `)}i&2&&(NC(2),Bv(`
                          + `,uL(3,1,`tools.bind.bind`),`
                        `))}function ja(i,d){if(i&1&&(eI(0,`
                            `),Ru(1,`option`,35),eI(2),Rv(),eI(3,`
                          `)),i&2){let t=d.$implicit;NC(),Pv(`ngValue`,t),NC(),iI(`
                              `,t.ZDeviceName||t.NwkId,` · ep `,t.Ep,` · `,t.NwkId,`
                            `)}}function Wa(i,d){if(i&1){let t=lz();eI(0,`
                      `),Ru(1,`div`,30),eI(2,`
                        `),Ru(3,`label`,31),eI(4),cL(5,`translate`),Rv(),eI(6,`
                        `),Ru(7,`select`,32),_O(),lI(`ngModelChange`,function(n){$k(t);let s=LD(4);return Vz(s.target,n)||(s.target=n),Zk(n)}),eI(8,`
                          `),Ru(9,`option`,33),eI(10),cL(11,`translate`),Rv(),eI(12,`
                          `),PD(13,ja,4,4,null,null,Sa),Rv(),eI(15,`
                        `),Ru(16,`button`,34),np(`click`,function(){$k(t);let n=LD(4);return Zk(n.bind())}),eI(17),cL(18,`translate`),Rv(),eI(19,`
                        `),Ru(20,`button`,29),np(`click`,function(){$k(t);let n=LD(4);return Zk(n.adding=null)}),eI(21),cL(22,`translate`),Rv(),eI(23,`
                      `),Rv(),eI(24,`
                    `)}if(i&2){let t=LD().$implicit,o=LD(3);NC(3),Pv(`for`,`bind-target-`+t.ep+t.id),NC(),jv(uL(5,9,`tools.bind.to`)),NC(3),Pv(`id`,`bind-target-`+t.ep+t.id),sI(`ngModel`,o.target),LO(),NC(2),Pv(`ngValue`,null),NC(),jv(uL(11,11,`tools.bind.choose`)),NC(3),RD(o.targets),NC(3),Pv(`disabled`,!o.target),NC(),Bv(`
                          `,uL(18,13,`tools.bind.bind`),`
                        `),NC(4),Bv(`
                          `,uL(22,15,`tools.bind.cancel`),`
                        `)}}function za(i,d){if(i&1&&(eI(0,`
                        `),Ru(1,`span`,9),eI(2),cL(3,`translate`),Rv(),eI(4,`
                      `)),i&2){LD();let t=Wz(1),o=LD(4);NC(2),jv(pL(3,1,o.readProblem(t),eL(4,_i,t.Status)))}}function Ga(i,d){i&1&&_v(0)}function $a(i,d){i&1&&_v(0)}function qa(i,d){i&1&&_v(0)}function Za(i,d){if(i&1){let t=lz();eI(0,`
                        `),Ru(1,`input`,38),cL(2,`translate`),np(`change`,function(n){$k(t);let s=LD().$implicit,x=LD(4);return Zk(x.setValue(s,`Change`,n.target.value))}),Rv(),eI(3,`
                        `),ID(4,qa,1,0,`ng-container`,39),eI(5,`
                      `)}if(i&2){let t=LD().$implicit,o=Wz(1),n=LD().$implicit,s=LD(3),x=hz(25);NC(),Pv(`value`,s.value(t,`Change`)),Qu(`aria-label`,uL(2,4,`tools.bind.col.change`)+` `+n.id+`/`+t.attribute),NC(3),Pv(`ngTemplateOutlet`,x)(`ngTemplateOutletContext`,tL(6,fa,t,o))}}function Ha(i,d){i&1&&(eI(0,`
                        `),Ru(1,`span`,9),eI(2,`—`),Rv(),eI(3,`
                      `))}function Ua(i,d){if(i&1){let t=lz();eI(0,`
                  `),dI(1),eI(2,`
                  `),Ru(3,`tr`,36),eI(4,`
                    `),Ru(5,`td`,37),eI(6,`
                      `),Ru(7,`span`,10),eI(8),Rv(),eI(9,`
                    `),Rv(),eI(10,`
                    `),Ru(11,`td`),eI(12,`
                      `),Ru(13,`span`,9),eI(14),cL(15,`translate`),Rv(),eI(16,`
                      `),xD(17,za,5,6),Rv(),eI(18,`
                    `),Ru(19,`td`),eI(20,`
                      `),Ru(21,`input`,38),cL(22,`translate`),np(`change`,function(n){let s=$k(t).$implicit,x=LD(4);return Zk(x.setValue(s,`MinInterval`,n.target.value))}),Rv(),eI(23,`
                      `),ID(24,Ga,1,0,`ng-container`,39),eI(25,`
                    `),Rv(),eI(26,`
                    `),Ru(27,`td`),eI(28,`
                      `),Ru(29,`input`,38),cL(30,`translate`),np(`change`,function(n){let s=$k(t).$implicit,x=LD(4);return Zk(x.setValue(s,`MaxInterval`,n.target.value))}),Rv(),eI(31,`
                      `),ID(32,$a,1,0,`ng-container`,39),eI(33,`
                    `),Rv(),eI(34,`
                    `),Ru(35,`td`),eI(36,`
                      `),xD(37,Za,6,9)(38,Ha,4,0),Rv(),eI(39,`
                  `),Rv(),eI(40,`
                `)}if(i&2){let t=d.$implicit,o=LD().$implicit,n=LD(3),s=hz(25);NC();let x=qz(n.deviceRecord(o,t.attribute));NC(2),WD(`changed`,n.changed(t)),NC(5),jv(t.attribute),NC(6),jv(pL(15,19,`tools.bind.type`,eL(26,pi,t.info.DataType))),NC(3),MD(x&&!n.reads(x)?17:-1),NC(4),WD(`is-invalid`,!n.reportValid(t)),Pv(`value`,n.value(t,`MinInterval`)),Qu(`aria-label`,uL(22,22,`tools.bind.col.min`)+` `+o.id+`/`+t.attribute),NC(3),Pv(`ngTemplateOutlet`,s)(`ngTemplateOutletContext`,tL(28,ua,t,x)),NC(5),WD(`is-invalid`,!n.reportValid(t)),Pv(`value`,n.value(t,`MaxInterval`)),Qu(`aria-label`,uL(30,24,`tools.bind.col.max`)+` `+o.id+`/`+t.attribute),NC(3),Pv(`ngTemplateOutlet`,s)(`ngTemplateOutletContext`,tL(31,ga,t,x)),NC(5),MD(n.changeEditable(t)?37:38)}}function Ja(i,d){if(i&1&&(eI(0,`
                        `),Ru(1,`span`,9),eI(2),cL(3,`translate`),Rv(),eI(4,`
                      `)),i&2){let t=LD().$implicit;NC(2),jv(pL(3,1,`tools.bind.type`,eL(4,pi,t.DataType)))}}function Qa(i,d){if(i&1&&(eI(0,`
                        `),Ru(1,`span`,9),eI(2),cL(3,`translate`),Rv(),eI(4,`
                      `)),i&2){let t=LD().$implicit,o=LD(4);NC(2),jv(pL(3,1,o.readProblem(t),eL(4,_i,t.Status)))}}function Ya(i,d){if(i&1&&(eI(0,`
                        `),Ru(1,`td`),eI(2,`
                          `),Ru(3,`span`,9),eI(4),cL(5,`translate`),Rv(),eI(6,`
                        `),Rv(),eI(7,`
                      `)),i&2){let t=d.$implicit,o=LD(2).$implicit,n=LD(4);NC(4),jv(pL(5,1,`tools.bind.read.value`,eL(4,xi,n.deviceValue(o,t))))}}function Ka(i,d){if(i&1&&(eI(0,`
                      `),PD(1,Ya,8,6,null,null,nz)),i&2){let t=LD(5);NC(),RD(t.readFields)}}function Xa(i,d){if(i&1&&(eI(0,`
                  `),Ru(1,`tr`,36),eI(2,`
                    `),Ru(3,`td`,37),eI(4,`
                      `),Ru(5,`span`,10),eI(6),Rv(),eI(7,`
                    `),Rv(),eI(8,`
                    `),Ru(9,`td`),eI(10,`
                      `),xD(11,Ja,5,6)(12,Qa,5,6),Rv(),eI(13,`
                    `),xD(14,Ka,3,0),Rv(),eI(15,`
                `)),i&2){let t=d.$implicit,o=LD(4);NC(6),jv(t.Attribute),NC(3),Qu(`colspan`,o.reads(t)?1:4),NC(2),MD(o.reads(t)?11:12),NC(3),MD(o.reads(t)?14:-1)}}function er(i,d){if(i&1&&(eI(0,`
                `),Ru(1,`tr`,25),eI(2,`
                  `),Ru(3,`td`),eI(4,`
                    `),Ru(5,`b`,10),eI(6),Rv(),eI(7),Ru(8,`span`,9),eI(9),Rv(),eI(10,`
                  `),Rv(),eI(11,`
                  `),Ru(12,`td`),eI(13,`
                    `),Ru(14,`div`,26),eI(15,`
                      `),PD(16,Ra,6,3,null,null,tz),xD(18,La,5,3),Rv(),eI(19,`
                    `),xD(20,Wa,25,17),Rv(),eI(21,`
                `),Rv(),eI(22,`
                `),PD(23,Ua,41,34,null,null,ba),PD(25,Xa,16,4,null,null,wa)),i&2){let t=d.$implicit,o=LD(3);NC(6),jv(t.id),NC(),Bv(` `,t.name,`
                    `),NC(2),Bv(`ep `,t.ep),NC(3),Qu(`colspan`,o.zigpy?4:1),NC(4),RD(t.bindings),NC(2),MD(o.adding!==t?18:-1),NC(2),MD(o.adding===t?20:-1),NC(3),RD(t.reports),NC(2),RD(t.deviceOnly)}}function tr(i,d){if(i&1&&(eI(0,`
        `),Ru(1,`div`,18),eI(2,`
          `),Ru(3,`table`,19),eI(4,`
            `),Ru(5,`thead`),eI(6,`
              `),Ru(7,`tr`),eI(8,`
                `),Ju(9,`th`,20),eI(10,`
                `),Ju(11,`th`,21),eI(12,`
                `),xD(13,Va,7,0),Rv(),eI(14,`
            `),Rv(),eI(15,`
            `),Ru(16,`tbody`),eI(17,`
              `),PD(18,er,27,6,null,null,ha),Rv(),eI(20,`
          `),Rv(),eI(21,`
        `),Rv(),eI(22,`
      `)),i&2){let t=LD(2);NC(13),MD(t.zigpy?13:-1),NC(5),RD(t.rows)}}function ir(i,d){if(i&1){let t=lz();eI(0,`
            `),Ru(1,`button`,14),np(`click`,function(){$k(t);let n=LD(3);return Zk(n.discard())}),eI(2),cL(3,`translate`),Rv(),eI(4,`
          `)}i&2&&(NC(2),Bv(`
              `,uL(3,1,`tools.bind.discard`),`
            `))}function nr(i,d){if(i&1){let t=lz();eI(0,`
        `),Ru(1,`div`,40),eI(2,`
          `),Ru(3,`button`,41),np(`click`,function(){$k(t);let n=LD(2);return Zk(n.resetReporting())}),eI(4),cL(5,`translate`),Rv(),eI(6,`
          `),Ju(7,`span`,42),eI(8,`
          `),xD(9,ir,5,3),Ru(10,`button`,43),np(`click`,function(){$k(t);let n=LD(2);return Zk(n.saveReporting())}),eI(11),cL(12,`translate`),Rv(),eI(13,`
        `),Rv(),eI(14,`
      `)}if(i&2){let t=LD(2);NC(4),Bv(`
            `,uL(5,4,`tools.bind.report.defaults`),`
          `),NC(5),MD(t.changes?9:-1),NC(),Pv(`disabled`,!t.changes||!t.valid),NC(),Bv(`
            `,pL(12,6,`tools.bind.save`,eL(9,Ca,t.changes)),`
          `)}}function or(i,d){i&1&&(eI(0,`
        `),Ju(1,`p`,44),eI(2,`
      `))}function ar(i,d){if(i&1){let t=lz();eI(0,`
      `),Ru(1,`div`,12),eI(2,`
        `),Ru(3,`div`),eI(4,`
          `),Ru(5,`h2`),eI(6),Rv(),eI(7,`
          `),Ru(8,`span`,9),eI(9,`
            `),Ru(10,`span`,10),eI(11),Rv(),eI(12,` \xB7
            `),xD(13,Pa,3,10)(14,Ia,2,3),xD(15,Oa,3,1),Rv(),eI(16,`
        `),Rv(),eI(17,`
        `),Ru(18,`div`,13),eI(19,`
          `),Ru(20,`button`,14),np(`click`,function(){$k(t);let n=LD();return Zk(n.requestTable())}),eI(21),cL(22,`translate`),Rv(),eI(23,`
          `),xD(24,Na,9,6),Rv(),eI(25,`
      `),Rv(),eI(26,`

      `),xD(27,Ba,4,0)(28,Fa,3,0)(29,tr,23,1),xD(30,nr,15,11)(31,or,3,0)}if(i&2){let t=LD();NC(6),jv(t.device.ZDeviceName||t.device._NwkId),NC(5),jv(t.device._NwkId),NC(2),MD(t.table?13:14),NC(2),MD(t.zigpy?15:-1),NC(6),Bv(`
            `,uL(22,8,`tools.bind.table.request`),`
          `),NC(3),MD(t.zigpy?24:-1),NC(3),MD(t.loading?27:t.rows.length?29:28),NC(3),MD(t.zigpy&&t.reporting?.length?30:t.zigpy?-1:31)}}function rr(i,d){if(i&1&&(eI(0,`
    `),Ru(1,`span`,45),cL(2,`translate`),eI(3),cL(4,`translate`),Rv(),eI(5,`
  `)),i&2){let t=LD(),o=t.report,n=t.record,s=t.field,x=LD();NC(),WD(`differs`,x.differs(o,n,s)),Pv(`title`,x.differs(o,n,s)?uL(2,4,`tools.bind.read.differs`):``),NC(2),Bv(`
      `,pL(4,6,`tools.bind.read.value`,eL(9,xi,x.deviceValue(n,s))),`
    `)}}function lr(i,d){if(i&1&&(eI(0,`
  `),xD(1,rr,6,11)),i&2){let t=d.record,o=LD();NC(),MD(o.reads(t)?1:-1)}}var nt={10:1,20:2,21:4,22:6,23:8,24:10,25:12,26:14,27:16,28:2,29:4,"2a":6,"2b":8,"2c":10,"2d":12,"2e":14,"2f":16,38:4,39:8,"3a":16,e0:8,e1:8,e2:8};var si=65535;var ci=`00`;var mi=`8b`;var ui=(()=>{class i{apiService;toastr;translate;panelRef;readFields=[`MinInterval`,`MaxInterval`,`Change`];plugin;devices=[];search=``;device=null;rows=[];table=null;reporting=null;read=null;bindable=/* @__PURE__ */ new Set;coordinatorIeee=null;loading=!1;adding=null;targets=[];target=null;constructor(t,o,n){this.apiService=t,this.toastr=o,this.translate=n}ngOnInit(){this.apiService.getPlugin().subscribe(t=>this.plugin=t),this.apiService.getCoordinator().subscribe(t=>this.coordinatorIeee=t?.IEEE??null),this.apiService.getBindLSTcluster().subscribe(t=>this.bindable=new Set((t??[]).map(o=>o.ClusterId))),this.apiService.getZDevices().subscribe(t=>{this.devices=(t??[]).filter(o=>o._NwkId!==`0000`&&o.LogicalType!==`Coordinator`).sort((o,n)=>(o.ZDeviceName||o._NwkId).localeCompare(n.ZDeviceName||n._NwkId))})}get shown(){let t=this.search.trim().toLowerCase();return t?this.devices.filter(o=>[o.ZDeviceName,o._NwkId,o.Model].some(n=>n?.toLowerCase().includes(t))):this.devices}get zigpy(){return!!this.plugin?.Zigpy}get changes(){return this.rows.reduce((t,o)=>t+o.reports.filter(n=>this.changed(n)).length,0)}get valid(){return this.rows.every(t=>t.reports.every(o=>this.reportValid(o)))}select(t){this.device=t,this.adding=null,this.table=null,this.reporting=null,this.read=null,this.rows=[],this.loading=!0,this.readTable(),this.zigpy&&(this.apiService.getConfigureReporting(t._NwkId).subscribe(o=>{this.reporting=Array.isArray(o)?o:[],this.build()}),this.readReporting()),this.build(),setTimeout(()=>{let o=this.panelRef?.nativeElement;o&&o.getBoundingClientRect().top>window.innerHeight&&o.scrollIntoView({behavior:`smooth`,block:`start`})})}requestTable(){let t=this.device?._NwkId;t&&this.apiService.getBindingTableRequest(t).subscribe(()=>{this.toastr.success(this.translate.instant(`tools.bind.table.asked`)),hn$1(3e3,5e3).pipe(mn$1(3)).subscribe({next:()=>{this.device?._NwkId===t&&this.readTable()}})})}requestReporting(){let t=this.device?._NwkId;t&&this.apiService.putReportingRead(t).subscribe(()=>{this.toastr.success(this.translate.instant(`tools.bind.read.asked`)),hn$1(3e3,5e3).pipe(mn$1(3)).subscribe({next:()=>{this.device?._NwkId===t&&this.readReporting()}})})}startBind(t){this.adding=t,this.target=null,this.targets=[],this.apiService.getBindLSTdevice(t.id).subscribe(o=>{this.targets=(o??[]).filter(n=>n.NwkId!==this.device?._NwkId)})}bind(){let t=this.adding;!t||!this.device||!this.target||this.apiService.putBinding({sourceIeee:this.device.IEEE,sourceEp:t.ep,destIeee:this.target.IEEE,destEp:this.target.Ep,cluster:t.id}).subscribe(()=>{this.toastr.success(this.translate.instant(`tools.bind.bound`)),this.adding=null})}unbind(t,o){!this.device||!o.destIeee||this.apiService.putUnBinding({sourceIeee:this.device.IEEE,sourceEp:t.ep,destIeee:o.destIeee,destEp:o.ep,cluster:t.id}).subscribe(()=>{this.toastr.success(this.translate.instant(`tools.bind.unbound`)),t.bindings=t.bindings.filter(n=>n!==o)})}value(t,o){let n=t.info[o],s=parseInt(n,16);return isNaN(s)?``:String(s)}setValue(t,o,n){let s=Number(n);if(n===``||!Number.isInteger(s)||s<0){t.info[o]=`invalid`;return}if(o===`Change`){let x=nt[t.info.DataType.toLowerCase()]??0;t.info.Change=x?s.toString(16).toUpperCase().padStart(x,`0`):s.toString(16)}else t.info[o]=s.toString(16).toUpperCase()}changeEditable(t){return(nt[t.info.DataType?.toLowerCase()]??0)>1}changed(t){return[`MinInterval`,`MaxInterval`,`Change`].some(o=>!Object.is(parseInt(t.info[o],16),parseInt(t.original[o],16))||t.info[o]===`invalid`)}reportValid(t){let o=parseInt(t.info.MinInterval,16),n=parseInt(t.info.MaxInterval,16),s=parseInt(t.info.Change,16),x=nt[t.info.DataType?.toLowerCase()]??0,y=x?16**x-1:1/0;return!isNaN(o)&&!isNaN(n)&&o<=si&&n<=si&&(isNaN(s)?!this.changeEditable(t):s<=(x===1?1:y))}saveReporting(){let t=this.device?._NwkId;t&&this.apiService.putConfigureReporting(t,this.reporting??[]).subscribe(()=>{this.toastr.success(this.translate.instant(`api.global.succes.saved.notify`)),this.rows.forEach(o=>o.reports.forEach(n=>n.original=w({},n.info))),this.sendReporting(t)})}discard(){this.rows.forEach(t=>t.reports.forEach(o=>Object.assign(o.info,o.original)))}sendReporting(t=this.device?._NwkId){t&&this.apiService.getTriggerConfigureReporting(t).subscribe(()=>this.toastr.success(this.translate.instant(`tools.bind.report.sent`)))}resetReporting(){let t=this.device;t&&this.apiService.deleteConfigureReporting(t._NwkId).subscribe(()=>{this.toastr.success(this.translate.instant(`tools.bind.report.reset`)),this.select(t)})}deviceRecord(t,o){return this.read?.Records.find(n=>n.Ep===t.ep&&n.ClusterId===t.id&&n.Attribute===o)}reads(t){return t?.Status===ci}readProblem(t){return t.Status===mi?`tools.bind.read.notconfigured`:`tools.bind.read.status`}deviceValue(t,o){let n=parseInt(t[o]??``,16);return isNaN(n)?`—`:String(n)}differs(t,o,n){return parseInt(t.original[n]??``,16)!==parseInt(o[n]??``,16)}readReporting(){let t=this.device?._NwkId;t&&this.apiService.getReportingRead(t).subscribe(o=>{this.device?._NwkId===t&&(this.read=Array.isArray(o?.Records)?o:null,this.build())})}readTable(){let t=this.device?._NwkId;t&&this.apiService.getBindingTable(t).subscribe(o=>{this.device?._NwkId===t&&(this.table=o&&typeof o==`object`&&Array.isArray(o.Devices)?o:null,this.loading=!1,this.build())})}build(){if(!this.device)return;let t=new Map(this.rows.flatMap(x=>x.reports).map(x=>[x.info,x.original])),o=[],n=(x,y,R=``)=>{let G=o.find(re=>re.ep===x&&re.id===y);return G||(G={ep:x,id:y,name:R,bindings:[],reports:[],deviceOnly:[]},o.push(G)),R&&!G.name&&(G.name=R),G};(this.device.Ep??[]).forEach(x=>(x.ClusterList??[]).forEach(y=>{let[R,G]=Object.entries(y)[0]??[];R&&this.bindable.has(R)&&n(x.Ep,R,G)}));let s=/* @__PURE__ */ new Set;(this.table?.Devices??[]).forEach(x=>{let y=Object.values(x)[0];if(!y?.Cluster)return;let R=JSON.stringify(y);s.has(R)||(s.add(R),n(y.sourceEp,y.Cluster).bindings.push(this.describe(y)))}),(this.reporting??[]).forEach(x=>{let R=o.find(G=>G.id===x.ClusterId)??n(this.device?.Ep?.[0]?.Ep??`01`,x.ClusterId);(x.Attributes??[]).forEach(G=>{let re=G.Infos?.[0];re&&R.reports.push({attribute:G.Attribute,info:re,original:t.get(re)??w({},re)})})}),(this.read?.Records??[]).forEach(x=>{if(x.Status!==ci&&x.Status!==mi)return;let y=n(x.Ep,x.ClusterId);y.reports.some(R=>R.attribute===x.Attribute)||y.deviceOnly.push(x)}),this.rows=o.filter(x=>this.bindable.has(x.id)||x.bindings.length||x.reports.length||x.deviceOnly.length).sort((x,y)=>x.ep.localeCompare(y.ep)||x.id.localeCompare(y.id))}describe(t){if(t.targetGroupId)return{label:this.translate.instant(`tools.bind.group`,{id:t.targetGroupId}),ep:``,destIeee:null};let o=this.devices.find(x=>x._NwkId===t.targetNwkId||x.IEEE===t.targetIEEE);return{label:t.targetNwkId===`0000`||!!t.targetIEEE&&t.targetIEEE===this.coordinatorIeee?.toLowerCase()?this.translate.instant(`tools.bind.coordinator`):t.targetNickName||o?.ZDeviceName||t.targetNwkId||t.targetIEEE,ep:t.targetEp??``,destIeee:t.targetIEEE??o?.IEEE??null}}static ɵfac=function(o){return new(o||i)(He$1(ate),He$1(ux),He$1(oo$1))};static ɵcmp=Zu({type:i,selectors:[[`app-binding`]],viewQuery:function(o,n){if(o&1&&FD(pa,5),o&2){let s;zv(s=Lv())&&(n.panelRef=s.first)}},standalone:!1,decls:27,vars:11,consts:[[`panel`,``],[`onDevice`,``],[`active`,`binding`],[1,`bind-layout`],[1,`card`,`device-list`],[`type`,`search`,1,`form-control`,`mb-2`,3,`ngModelChange`,`ngModel`,`placeholder`],[1,`devices`],[1,`card`,`main`],[`type`,`button`,1,`device`,3,`click`],[1,`sub`],[1,`font-monospace`],[`translate`,`tools.bind.pick`,1,`card-body`,`hint`],[1,`device-head`],[1,`head-actions`],[`type`,`button`,1,`btn`,`btn-outline-secondary`,3,`click`],[1,`p-3`],[`role`,`status`,1,`spinner-border`,`spinner-border-sm`,`text-primary`],[`translate`,`tools.bind.empty`,1,`hint`,`p-3`,`m-0`],[1,`table-responsive`],[1,`table`,`align-middle`,`mb-0`],[`translate`,`tools.bind.col.cluster`],[`translate`,`tools.bind.col.bound`],[`translate`,`tools.bind.col.min`],[`translate`,`tools.bind.col.max`],[`translate`,`tools.bind.col.change`],[1,`cluster`],[1,`bindings`],[1,`binding`],[`type`,`button`,1,`unbind`,3,`click`,`title`],[`type`,`button`,1,`btn`,`btn-sm`,`btn-outline-secondary`,3,`click`],[1,`add`],[1,`small`,3,`for`],[1,`form-select`,`form-select-sm`,3,`ngModelChange`,`id`,`ngModel`],[`disabled`,``,3,`ngValue`],[`type`,`button`,1,`btn`,`btn-sm`,`btn-primary`,3,`click`,`disabled`],[3,`ngValue`],[1,`report`],[1,`attr`],[1,`form-control`,`form-control-sm`,`cell`,3,`change`,`value`],[4,`ngTemplateOutlet`,`ngTemplateOutletContext`],[1,`foot`],[`type`,`button`,1,`btn`,`btn-outline-danger`,3,`click`],[`translate`,`tools.bind.report.hint`,1,`hint`,`flex-grow-1`],[`type`,`button`,1,`btn`,`btn-primary`,3,`click`,`disabled`],[`translate`,`tools.bind.report.zigpyonly`,1,`hint`,`p-3`,`m-0`],[1,`sub`,3,`title`]],template:function(o,n){if(o&1){let s=lz();Ju(0,`app-admin-tabs`,2),eI(1,`

`),Ru(2,`div`,3),eI(3,`
  `),Ru(4,`nav`,4),cL(5,`translate`),eI(6,`
    `),Ru(7,`input`,5),cL(8,`translate`),cL(9,`translate`),_O(),lI(`ngModelChange`,function(y){return $k(s),Vz(n.search,y)||(n.search=y),Zk(y)}),Rv(),eI(10,`
    `),Ru(11,`div`,6),eI(12,`
      `),PD(13,Ea,13,6,null,null,va),Rv(),eI(15,`
  `),Rv(),eI(16,`

  `),Ru(17,`section`,7,0),eI(19,`
    `),xD(20,Ta,3,0)(21,ar,32,10),Rv(),eI(22,`
`),Rv(),eI(23,`

`),ID(24,lr,2,1,`ng-template`,null,1,hL),eI(26,`
`)}o&2&&(NC(4),Qu(`aria-label`,uL(5,5,`tools.cmd.devices`)),NC(3),sI(`ngModel`,n.search),Pv(`placeholder`,uL(8,7,`tools.cmd.search`)),Qu(`aria-label`,uL(9,9,`tools.cmd.search`)),LO(),NC(6),RD(n.shown),NC(7),MD(n.device?21:20))},dependencies:[I1,Zp,Qp,wp,Ur$1,Zo$1,bo$1,JJ,me,N1,e9],styles:[`.bind-layout[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:1.25rem;align-items:flex-start}.device-list[_ngcontent-%COMP%]{flex:1 1 16rem;padding:.625rem}@media(width>=768px){.device-list[_ngcontent-%COMP%]{max-width:19rem}}.devices[_ngcontent-%COMP%]{max-height:70vh;overflow-y:auto}.device[_ngcontent-%COMP%]{display:block;width:100%;min-height:2.75rem;padding:.5rem .625rem;color:var(--%NS%bs-body-color);text-align:left;background:none;border:0;border-radius:var(--%NS%bs-border-radius)}.device[_ngcontent-%COMP%]   b[_ngcontent-%COMP%]{display:block;font-size:.8125rem;font-weight:600}.device[_ngcontent-%COMP%]:hover{background-color:var(--%NS%bs-tertiary-bg)}.device.active[_ngcontent-%COMP%]{background-color:var(--%NS%bs-primary-bg-subtle)}.device.active[_ngcontent-%COMP%]   b[_ngcontent-%COMP%]{color:var(--%NS%bs-primary-text-emphasis)}.sub[_ngcontent-%COMP%]{display:block;font-size:.75rem;color:var(--%NS%bs-secondary-color)}.hint[_ngcontent-%COMP%]{font-size:.8125rem;color:var(--%NS%bs-secondary-color)}.main[_ngcontent-%COMP%]{flex:999 1 34rem;min-width:0}.device-head[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.75rem 1.25rem;align-items:center;justify-content:space-between;padding:.875rem 1rem;border-bottom:1px solid var(--%NS%bs-border-color-translucent)}.device-head[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{margin:0;font-size:1.125rem;font-weight:600}.head-actions[_ngcontent-%COMP%], .bindings[_ngcontent-%COMP%], .add[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.375rem;align-items:center}th[_ngcontent-%COMP%]{font-size:.75rem;font-weight:600;color:var(--%NS%bs-secondary-color);text-transform:uppercase;letter-spacing:.04em;white-space:nowrap}td[_ngcontent-%COMP%], th[_ngcontent-%COMP%]{padding:.4375rem .75rem;font-size:.8125rem}tr.cluster[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]{background-color:var(--%NS%bs-tertiary-bg);border-top:1px solid var(--%NS%bs-border-color)}tr.report.changed[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]{background-color:var(--%NS%bs-primary-bg-subtle)}.attr[_ngcontent-%COMP%]{padding-left:1.75rem}.binding[_ngcontent-%COMP%]{display:inline-flex;gap:.25rem;align-items:center;padding:.0625rem .25rem .0625rem .5rem;font-size:.75rem;color:var(--%NS%bs-success-text-emphasis);background-color:var(--%NS%bs-success-bg-subtle);border-radius:var(--%NS%bs-border-radius-sm)}.unbind[_ngcontent-%COMP%]{min-width:1.5rem;min-height:1.5rem;padding:0;color:inherit;background:none;border:0}.add[_ngcontent-%COMP%]{margin-top:.375rem}.add[_ngcontent-%COMP%]   .form-select[_ngcontent-%COMP%]{width:auto;max-width:22rem}.cell[_ngcontent-%COMP%]{width:5.5rem;font-family:var(--%NS%bs-font-monospace)}.sub.differs[_ngcontent-%COMP%]{font-weight:600;color:var(--%NS%bs-warning-text-emphasis)}.foot[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem .75rem;align-items:center;padding:.75rem 1rem;border-top:1px solid var(--%NS%bs-border-color-translucent)}`],changeDetection:1})}return i})();function dr(i,d){i&1&&(eI(0,`
                `),Ju(1,`div`,13),eI(2,`
              `))}function sr(i,d){i&1&&(eI(0,`
                `),Ju(1,`div`,13),eI(2,`
              `))}var gi=(()=>{class i{toastr;apiService;formBuilder;translate;form;constructor(t,o,n,s){this.toastr=t,this.apiService=o,this.formBuilder=n,this.translate=s}ngOnInit(){this.form=this.formBuilder.group({Command:[null,bl$1.required],payload:[null]})}putCommand(){this.apiService.putCommandRaw(this.form.value).subscribe(()=>{this.toastr.success(this.translate.instant(`api.global.succes.commandsent.notify`))})}static ɵfac=function(o){return new(o||i)(He$1(ux),He$1(ate),He$1(py),He$1(oo$1))};static ɵcmp=Zu({type:i,selectors:[[`app-raw-command`]],standalone:!1,decls:48,vars:15,consts:[[3,`formGroup`],[1,`card`,`h-100`],[`translate`,`tools.rawcommand-zigate.title`,1,`card-header`,`fw-bold`],[1,`card-body`],[1,`card-text`,3,`innerHTML`],[1,`card-text`],[1,`row`],[1,`col-sm-6`],[`type`,`text`,`formControlName`,`Command`,1,`w-100`,`form-control`,3,`placeholder`],[1,`row`,`mt-2`],[`type`,`text`,`formControlName`,`payload`,1,`w-100`,`form-control`,3,`placeholder`],[1,`card-footer`,`d-flex`,`justify-content-end`],[`translate`,`tools.rawcommand-zigate.button.send`,1,`btn`,`btn-primary`,3,`click`,`disabled`],[`translate`,`tools.rawcommand-zigate.error`]],template:function(o,n){o&1&&(Ru(0,`form`,0),eI(1,`
  `),Ru(2,`div`,1),eI(3,`
    `),Ju(4,`div`,2),eI(5,`
    `),Ru(6,`div`,3),eI(7,`
      `),Ju(8,`p`,4),cL(9,`translate`),eI(10,`
      `),Ru(11,`div`,5),eI(12,`
        `),Ru(13,`div`,6),eI(14,`
          `),Ru(15,`div`,7),eI(16,`
            `),Ru(17,`div`),eI(18,`
              `),Ru(19,`input`,8),cL(20,`translate`),_O(),Rv(),eI(21,`
              `),xD(22,dr,3,0),Rv(),eI(23,`
          `),Rv(),eI(24,`
        `),Rv(),eI(25,`
        `),Ru(26,`div`,9),eI(27,`
          `),Ru(28,`div`,7),eI(29,`
            `),Ru(30,`div`),eI(31,`
              `),Ru(32,`input`,10),cL(33,`translate`),_O(),Rv(),eI(34,`
              `),xD(35,sr,3,0),Rv(),eI(36,`
          `),Rv(),eI(37,`
        `),Rv(),eI(38,`
      `),Rv(),eI(39,`
    `),Rv(),eI(40,`
    `),Ru(41,`div`,11),eI(42,`
      `),Ru(43,`button`,12),np(`click`,function(){return n.putCommand()}),Rv(),eI(44,`
    `),Rv(),eI(45,`
  `),Rv(),eI(46,`
`),Rv(),eI(47,`
`)),o&2&&(Pv(`formGroup`,n.form),NC(8),Pv(`innerHTML`,uL(9,9,`tools.rawcommand-zigate.subtitle`),qR),NC(11),Pv(`placeholder`,$z(uL(20,11,`tools.rawcommand-zigate.command`))),LO(),NC(3),MD(n.form.controls.Command.dirty&&!n.form.controls.Command.valid?22:-1),NC(10),Pv(`placeholder`,$z(uL(33,13,`tools.rawcommand-zigate.payload`))),LO(),NC(3),MD(n.form.controls.payload.dirty&&!n.form.controls.payload.valid?35:-1),NC(8),Pv(`disabled`,!n.form.valid))},dependencies:[cy,wp,Zo$1,ly,If,Af,JJ,e9],encapsulation:2,changeDetection:1})}return i})();var mr=[`panel`];var pr=(i,d)=>d._NwkId;var _r=(i,d)=>d.time;var fi=(i,d)=>d.value;function xr(i,d){if(i&1&&eI(0),i&2){let t=LD().$implicit;Bv(`
              \xB7 `,t.Model,`
            `)}}function ur(i,d){i&1&&(eI(0),cL(1,`translate`)),i&2&&Bv(`
              \xB7 `,uL(1,1,`tools.cmd.enddevice`),`
            `)}function gr(i,d){if(i&1){let t=lz();eI(0,`
        `),Ru(1,`button`,10),np(`click`,function(){let n=$k(t).$implicit,s=LD();return Zk(s.select(n))}),eI(2,`
          `),Ru(3,`b`),eI(4),Rv(),eI(5,`
          `),Ru(6,`span`,11),eI(7,`
            `),Ru(8,`span`,12),eI(9),Rv(),eI(10,`
            `),xD(11,xr,1,1),xD(12,ur,2,3),Rv(),eI(13,`
        `),Rv(),eI(14,`
      `)}if(i&2){let t=d.$implicit,o=LD();NC(),WD(`active`,o.device?._NwkId===t._NwkId),Qu(`aria-current`,o.device?._NwkId===t._NwkId?`true`:null),NC(3),jv(t.ZDeviceName||t._NwkId),NC(5),jv(t._NwkId),NC(2),MD(t.Model?11:-1),NC(),MD(t.LogicalType!==`Router`?12:-1)}}function fr(i,d){i&1&&(eI(0,`
      `),Ru(1,`section`,7),eI(2,`
        `),Ju(3,`div`,13),eI(4,`
      `),Rv(),eI(5,`
    `))}function Cr(i,d){if(i&1&&eI(0),i&2){let t=LD(2);Bv(`
                \xB7 `,t.device.Model,`
              `)}}function vr(i,d){i&1&&(eI(0,`
          `),Ru(1,`div`,15),Ju(2,`span`,16),Rv(),eI(3,`
        `))}function hr(i,d){i&1&&(eI(0,`
          `),Ju(1,`div`,17),eI(2,`
        `))}function br(i,d){if(i&1){let t=lz();eI(0,`
                `),Ru(1,`div`,15),eI(2,`
                  `),Ru(3,`div`,19),eI(4),cL(5,`translate`),Ru(6,`span`,11),eI(7),Rv(),eI(8,`
                  `),Rv(),eI(9,`
                  `),Ru(10,`div`,20),eI(11,`
                    `),Ru(12,`button`,21),np(`click`,function(){let n=$k(t).$implicit,s=LD(4);return Zk(s.send(`On`,n))}),eI(13),cL(14,`translate`),Rv(),eI(15,`
                    `),Ru(16,`button`,21),np(`click`,function(){let n=$k(t).$implicit,s=LD(4);return Zk(s.send(`Off`,n))}),eI(17),cL(18,`translate`),Rv(),eI(19,`
                    `),Ru(20,`button`,21),np(`click`,function(){let n=$k(t).$implicit,s=LD(4);return Zk(s.send(`Toggle`,n))}),eI(21),cL(22,`translate`),Rv(),eI(23,`
                  `),Rv(),eI(24,`
                `),Rv(),eI(25,`
              `)}if(i&2){let t=d.$implicit;NC(4),Bv(`
                    `,uL(5,5,`tools.cmd.power`)),NC(3),jv(t),NC(6),Bv(`
                      `,uL(14,7,`tools.cmd.on`),`
                    `),NC(4),Bv(`
                      `,uL(18,9,`tools.cmd.off`),`
                    `),NC(4),Bv(`
                      `,uL(22,11,`tools.cmd.toggle`),`
                    `)}}function wr(i,d){if(i&1){let t=lz();eI(0,`
                `),Ru(1,`div`,15),eI(2,`
                  `),Ru(3,`label`,22),eI(4),cL(5,`translate`),Ru(6,`span`,11),eI(7,`SetLevel · %`),Rv()(),eI(8,`
                  `),Ru(9,`div`,20),eI(10,`
                    `),Ru(11,`input`,23),_O(),lI(`ngModelChange`,function(n){$k(t);let s=LD(4);return Vz(s.level,n)||(s.level=n),Zk(n)}),Rv(),eI(12,`
                    `),Ru(13,`span`,24),eI(14),Rv(),eI(15,`
                    `),Ru(16,`button`,25),np(`click`,function(){$k(t);let n=LD(4);return Zk(n.send(`SetLevel`,`LvlControl`,+n.level))}),eI(17),cL(18,`translate`),Rv(),eI(19,`
                  `),Rv(),eI(20,`
                `),Rv(),eI(21,`
              `)}if(i&2){let t=LD(4);NC(4),jv(uL(5,4,`tools.cmd.level`)),NC(7),sI(`ngModel`,t.level),LO(),NC(3),Bv(``,t.level,` %`),NC(3),Bv(`
                      `,uL(18,6,`tools.cmd.send`),`
                    `)}}function Sr(i,d){if(i&1){let t=lz();eI(0,`
                `),Ru(1,`div`,15),eI(2,`
                  `),Ru(3,`div`,19),eI(4),cL(5,`translate`),Ru(6,`span`,11),eI(7,`WindowCovering`),Rv(),eI(8,`
                  `),Rv(),eI(9,`
                  `),Ru(10,`div`,20),eI(11,`
                    `),Ru(12,`button`,21),np(`click`,function(){$k(t);let n=LD(4);return Zk(n.send(`On`,`WindowCovering`))}),eI(13),cL(14,`translate`),Rv(),eI(15,`
                    `),Ru(16,`button`,21),np(`click`,function(){$k(t);let n=LD(4);return Zk(n.send(`Off`,`WindowCovering`))}),eI(17),cL(18,`translate`),Rv(),eI(19,`
                    `),Ru(20,`button`,21),np(`click`,function(){$k(t);let n=LD(4);return Zk(n.send(`Stop`,`WindowCovering`))}),eI(21),cL(22,`translate`),Rv(),eI(23,`
                  `),Rv(),eI(24,`
                `),Rv(),eI(25,`
                `),Ru(26,`div`,15),eI(27,`
                  `),Ru(28,`label`,26),eI(29),cL(30,`translate`),Ru(31,`span`,11),eI(32,`SetLevel · %`),Rv()(),eI(33,`
                  `),Ru(34,`div`,20),eI(35,`
                    `),Ru(36,`input`,27),_O(),lI(`ngModelChange`,function(n){$k(t);let s=LD(4);return Vz(s.cover,n)||(s.cover=n),Zk(n)}),Rv(),eI(37,`
                    `),Ru(38,`span`,24),eI(39),Rv(),eI(40,`
                    `),Ru(41,`button`,25),np(`click`,function(){$k(t);let n=LD(4);return Zk(n.send(`SetLevel`,`WindowCovering`,+n.cover))}),eI(42),cL(43,`translate`),Rv(),eI(44,`
                  `),Rv(),eI(45,`
                `),Rv(),eI(46,`
              `)}if(i&2){let t=LD(4);NC(4),Bv(`
                    `,uL(5,8,`tools.cmd.cover`)),NC(9),Bv(`
                      `,uL(14,10,`tools.cmd.open`),`
                    `),NC(4),Bv(`
                      `,uL(18,12,`tools.cmd.close`),`
                    `),NC(4),Bv(`
                      `,uL(22,14,`tools.cmd.stop`),`
                    `),NC(8),jv(uL(30,16,`tools.cmd.coverlevel`)),NC(7),sI(`ngModel`,t.cover),LO(),NC(3),Bv(``,t.cover,` %`),NC(3),Bv(`
                      `,uL(43,18,`tools.cmd.send`),`
                    `)}}function yr(i,d){if(i&1){let t=lz();eI(0,`
                `),Ru(1,`div`,15),eI(2,`
                  `),Ru(3,`label`,28),eI(4),cL(5,`translate`),Ru(6,`span`,11),eI(7,`SetPoint · °C`),Rv()(),eI(8,`
                  `),Ru(9,`div`,20),eI(10,`
                    `),Ru(11,`input`,29),_O(),lI(`ngModelChange`,function(n){$k(t);let s=LD(4);return Vz(s.setpoint,n)||(s.setpoint=n),Zk(n)}),Rv(),eI(12,`
                    `),Ru(13,`span`,24),eI(14,`°C`),Rv(),eI(15,`
                    `),Ru(16,`button`,25),np(`click`,function(){$k(t);let n=LD(4);return Zk(n.send(`SetPoint`,`ThermoSetpoint`,+n.setpoint))}),eI(17),cL(18,`translate`),Rv(),eI(19,`
                  `),Rv(),eI(20,`
                `),Rv(),eI(21,`
              `)}if(i&2){let t=LD(4);NC(4),jv(uL(5,3,`tools.cmd.setpoint`)),NC(7),sI(`ngModel`,t.setpoint),LO(),NC(6),Bv(`
                      `,uL(18,5,`tools.cmd.send`),`
                    `)}}function Er(i,d){if(i&1){let t=lz();eI(0,`
                `),Ru(1,`div`,15),eI(2,`
                  `),Ru(3,`label`,30),eI(4),cL(5,`translate`),Ru(6,`span`,11),eI(7),Rv()(),eI(8,`
                  `),Ru(9,`div`,20),eI(10,`
                    `),Ru(11,`input`,31),_O(),lI(`ngModelChange`,function(n){$k(t);let s=LD(4);return Vz(s.color,n)||(s.color=n),Zk(n)}),Rv(),eI(12,`
                    `),Ru(13,`input`,32),cL(14,`translate`),_O(),lI(`ngModelChange`,function(n){$k(t);let s=LD(4);return Vz(s.brightness,n)||(s.brightness=n),Zk(n)}),Rv(),eI(15,`
                    `),Ru(16,`span`,24),eI(17),Rv(),eI(18,`
                    `),Ru(19,`button`,25),np(`click`,function(){let n=$k(t).$implicit,s=LD(4);return Zk(s.sendColor(n))}),eI(20),cL(21,`translate`),Rv(),eI(22,`
                  `),Rv(),eI(23,`
                `),Rv(),eI(24,`
              `)}if(i&2){let t=d.$implicit,o=LD(4);NC(3),Pv(`for`,`cmd-color-`+t),NC(),jv(uL(5,9,`tools.cmd.colour`)),NC(3),jv(t),NC(4),Pv(`id`,`cmd-color-`+t),sI(`ngModel`,o.color),LO(),NC(2),sI(`ngModel`,o.brightness),Qu(`aria-label`,uL(14,11,`tools.cmd.brightness`)),LO(),NC(4),Bv(``,o.brightness,` %`),NC(3),Bv(`
                      `,uL(21,13,`tools.cmd.send`),`
                    `)}}function Tr(i,d){if(i&1&&(eI(0,`
                        `),Ru(1,`option`,35),eI(2),cL(3,`translate`),Rv(),eI(4,`
                      `)),i&2){let t=d.$implicit;NC(),Pv(`ngValue`,t.value),NC(),jv(uL(3,2,t.label))}}function Pr(i,d){if(i&1){let t=lz();eI(0,`
                `),Ru(1,`div`,15),eI(2,`
                  `),Ru(3,`label`,33),eI(4),cL(5,`translate`),Ru(6,`span`,11),eI(7,`PowerStateAfterOffOn`),Rv()(),eI(8,`
                  `),Ru(9,`div`,20),eI(10,`
                    `),Ru(11,`select`,34),_O(),lI(`ngModelChange`,function(n){$k(t);let s=LD(4);return Vz(s.powerOn,n)||(s.powerOn=n),Zk(n)}),eI(12,`
                      `),PD(13,Tr,5,4,null,null,fi),Rv(),eI(15,`
                    `),Ru(16,`button`,25),np(`click`,function(){$k(t);let n=LD(4);return Zk(n.send(`PowerStateAfterOffOn`,null,n.powerOn))}),eI(17),cL(18,`translate`),Rv(),eI(19,`
                  `),Rv(),eI(20,`
                `),Rv(),eI(21,`
              `)}if(i&2){let t=LD(4);NC(4),jv(uL(5,3,`tools.cmd.poweron`)),NC(7),sI(`ngModel`,t.powerOn),LO(),NC(2),RD(t.powerOnModes),NC(4),Bv(`
                      `,uL(18,5,`tools.cmd.send`),`
                    `)}}function Ir(i,d){if(i&1){let t=lz();eI(0,`
            `),Ru(1,`details`,18),np(`toggle`,function(n){$k(t);let s=LD(3);return Zk(s.toggled(`commands`,n))}),eI(2,`
              `),Ru(3,`summary`),eI(4),cL(5,`translate`),Rv(),eI(6,`
              `),PD(7,br,26,13,null,null,nz),xD(9,wr,22,8),xD(10,Sr,47,20),xD(11,yr,22,7),PD(12,Er,25,15,null,null,nz),xD(14,Pr,22,7),Rv(),eI(15,`
          `)}if(i&2){let t=LD(3);NC(),Pv(`open`,!t.collapsed.commands),NC(3),jv(uL(5,6,`tools.cmd.section.commands`)),NC(3),RD(t.switchTypes),NC(2),MD(t.hasType(`LvlControl`)?9:-1),NC(),MD(t.hasType(`WindowCovering`)?10:-1),NC(),MD(t.hasType(`ThermoSetpoint`)?11:-1),NC(),RD(t.colorTypes),NC(2),MD(t.has(`PowerStateAfterOffOn`)?14:-1)}}function kr(i,d){if(i&1){let t=lz();eI(0,`
                    `),Ru(1,`button`,21),np(`click`,function(){$k(t);let n=LD(4);return Zk(n.send(`Identify`,null))}),eI(2),cL(3,`translate`),Rv(),eI(4,`
                  `)}i&2&&(NC(2),Bv(`
                      `,uL(3,1,`tools.cmd.identify.button`),`
                    `))}function Mr(i,d){if(i&1&&(eI(0,`
                        `),Ru(1,`option`,35),eI(2),cL(3,`translate`),Rv(),eI(4,`
                      `)),i&2){let t=d.$implicit;NC(),Pv(`ngValue`,t.value),NC(),jv(uL(3,2,t.label))}}function Or(i,d){if(i&1){let t=lz();eI(0,`
                    `),Ru(1,`select`,37),_O(),lI(`ngModelChange`,function(n){$k(t);let s=LD(4);return Vz(s.effect,n)||(s.effect=n),Zk(n)}),eI(2,`
                      `),PD(3,Mr,5,4,null,null,fi),Rv(),eI(5,`
                    `),Ru(6,`button`,25),np(`click`,function(){$k(t);let n=LD(4);return Zk(n.send(`IdentifyEffect`,null,n.effect))}),eI(7),cL(8,`translate`),Rv(),eI(9,`
                  `)}if(i&2){let t=LD(4);NC(),sI(`ngModel`,t.effect),LO(),NC(2),RD(t.effects),NC(4),Bv(`
                      `,uL(8,2,`tools.cmd.send`),`
                    `)}}function Nr(i,d){if(i&1){let t=lz();eI(0,`
            `),Ru(1,`details`,18),np(`toggle`,function(n){$k(t);let s=LD(3);return Zk(s.toggled(`identify`,n))}),eI(2,`
              `),Ru(3,`summary`),eI(4),cL(5,`translate`),Rv(),eI(6,`
              `),Ru(7,`div`,15),eI(8,`
                `),Ru(9,`label`,36),eI(10),cL(11,`translate`),Rv(),eI(12,`
                `),Ru(13,`div`,20),eI(14,`
                  `),xD(15,kr,5,3),xD(16,Or,10,4),Rv(),eI(17,`
              `),Rv(),eI(18,`
            `),Rv(),eI(19,`
          `)}if(i&2){let t=LD(3);NC(),Pv(`open`,!t.collapsed.identify),NC(3),jv(uL(5,5,`tools.cmd.identify`)),NC(6),jv(uL(11,7,`tools.cmd.identify`)),NC(5),MD(t.has(`Identify`)?15:-1),NC(),MD(t.has(`IdentifyEffect`)?16:-1)}}function Br(i,d){if(i&1&&(eI(0,`
          `),xD(1,Ir,16,8),xD(2,Nr,20,9)),i&2){let t=LD(2);NC(),MD(t.hasDeviceCommands?1:-1),NC(),MD(t.has(`Identify`)||t.has(`IdentifyEffect`)?2:-1)}}function Fr(i,d){if(i&1){let t=lz();eI(0,`
                `),Ru(1,`input`,61),cL(2,`translate`),cL(3,`translate`),_O(),lI(`ngModelChange`,function(n){$k(t);let s=LD(3);return Vz(s.raw.group,n)||(s.raw.group=n),Zk(n)}),Rv(),eI(4,`
              `)}if(i&2){let t=LD(3);NC(),sI(`ngModel`,t.raw.group),Pv(`placeholder`,uL(2,3,`tools.cmd.raw.groupid`)),Qu(`aria-label`,uL(3,5,`tools.cmd.raw.groupid`)),LO()}}function Vr(i,d){if(i&1){let t=lz();eI(0,`
          `),Ru(1,`div`,38),eI(2,`
            `),Ru(3,`h3`,39),eI(4),cL(5,`translate`),Rv(),eI(6,`
            `),Ju(7,`p`,40),eI(8,`
            `),Ru(9,`div`,41),eI(10,`
              `),Ru(11,`div`),eI(12,`
                `),Ju(13,`label`,42),eI(14,`
                `),Ru(15,`input`,43),_O(),lI(`ngModelChange`,function(n){$k(t);let s=LD(2);return Vz(s.raw.ProfileId,n)||(s.raw.ProfileId=n),Zk(n)}),Rv(),eI(16,`
              `),Rv(),eI(17,`
              `),Ru(18,`div`),eI(19,`
                `),Ju(20,`label`,44),eI(21,`
                `),Ru(22,`input`,45),_O(),lI(`ngModelChange`,function(n){$k(t);let s=LD(2);return Vz(s.raw.ClusterId,n)||(s.raw.ClusterId=n),Zk(n)}),Rv(),eI(23,`
              `),Rv(),eI(24,`
              `),Ru(25,`div`),eI(26,`
                `),Ju(27,`label`,46),eI(28,`
                `),Ru(29,`input`,47),_O(),lI(`ngModelChange`,function(n){$k(t);let s=LD(2);return Vz(s.raw.SourceEp,n)||(s.raw.SourceEp=n),Zk(n)}),Rv(),eI(30,`
              `),Rv(),eI(31,`
              `),Ru(32,`div`),eI(33,`
                `),Ju(34,`label`,48),eI(35,`
                `),Ru(36,`input`,49),_O(),lI(`ngModelChange`,function(n){$k(t);let s=LD(2);return Vz(s.raw.TargetEp,n)||(s.raw.TargetEp=n),Zk(n)}),Rv(),eI(37,`
              `),Rv(),eI(38,`
              `),Ru(39,`div`),eI(40,`
                `),Ju(41,`label`,50),eI(42,`
                `),Ru(43,`input`,51),_O(),lI(`ngModelChange`,function(n){$k(t);let s=LD(2);return Vz(s.raw.Sqn,n)||(s.raw.Sqn=n),Zk(n)}),Rv(),eI(44,`
              `),Rv(),eI(45,`
            `),Rv(),eI(46,`
            `),Ru(47,`div`,52),eI(48,`
              `),Ru(49,`div`,53),eI(50,`
                `),Ru(51,`input`,54),_O(),lI(`ngModelChange`,function(n){$k(t);let s=LD(2);return Vz(s.raw.GroupAddressFlag,n)||(s.raw.GroupAddressFlag=n),Zk(n)}),Rv(),eI(52,`
                `),Ju(53,`label`,55),eI(54,`
              `),Rv(),eI(55,`
              `),xD(56,Fr,5,7),Ru(57,`div`,53),eI(58,`
                `),Ru(59,`input`,56),_O(),lI(`ngModelChange`,function(n){$k(t);let s=LD(2);return Vz(s.raw.AckMode,n)||(s.raw.AckMode=n),Zk(n)}),Rv(),eI(60,`
                `),Ju(61,`label`,57),eI(62,`
              `),Rv(),eI(63,`
            `),Rv(),eI(64,`
            `),Ru(65,`div`,58),eI(66,`
              `),Ru(67,`input`,59),cL(68,`translate`),cL(69,`translate`),_O(),lI(`ngModelChange`,function(n){$k(t);let s=LD(2);return Vz(s.raw.Payload,n)||(s.raw.Payload=n),Zk(n)}),Rv(),eI(70,`
              `),Ru(71,`button`,60),np(`click`,function(){$k(t);let n=LD(2);return Zk(n.sendRaw())}),eI(72),cL(73,`translate`),Rv(),eI(74,`
            `),Rv(),eI(75,`
          `),Rv(),eI(76,`
        `)}if(i&2){let t=LD(2);NC(4),jv(uL(5,14,`tools.cmd.raw.title`)),NC(11),sI(`ngModel`,t.raw.ProfileId),LO(),NC(7),sI(`ngModel`,t.raw.ClusterId),LO(),NC(7),sI(`ngModel`,t.raw.SourceEp),LO(),NC(7),sI(`ngModel`,t.raw.TargetEp),LO(),NC(7),sI(`ngModel`,t.raw.Sqn),LO(),NC(8),sI(`ngModel`,t.raw.GroupAddressFlag),LO(),NC(5),MD(t.raw.GroupAddressFlag?56:-1),NC(3),sI(`ngModel`,t.raw.AckMode),LO(),NC(8),sI(`ngModel`,t.raw.Payload),Pv(`placeholder`,uL(68,16,`tools.cmd.raw.payload`)),Qu(`aria-label`,uL(69,18,`tools.cmd.raw.payload`)),LO(),NC(4),Pv(`disabled`,!t.rawValid),NC(),Bv(`
                `,uL(73,20,`tools.cmd.raw.send`),`
              `)}}function Ar(i,d){if(i&1&&(eI(0,`
      `),Ru(1,`section`,7,0),eI(3,`
        `),Ru(4,`div`,14),eI(5,`
          `),Ru(6,`div`),eI(7,`
            `),Ru(8,`h2`),eI(9),Rv(),eI(10,`
            `),Ru(11,`span`,11)(12,`span`,12),eI(13),Rv(),eI(14,`
              `),xD(15,Cr,1,1),Rv(),eI(16,`
          `),Rv(),eI(17,`
        `),Rv(),eI(18,`

        `),xD(19,vr,4,0)(20,hr,3,0)(21,Br,3,2),xD(22,Vr,77,22),Rv(),eI(23,`
    `)),i&2){let t=LD();NC(9),jv(t.device.ZDeviceName||t.device._NwkId),NC(4),jv(t.device._NwkId),NC(2),MD(t.device.Model?15:-1),NC(4),MD(t.capabilities?t.noCommand?20:21:19),NC(3),MD(t.plugin?.Zigpy?22:-1)}}function Dr(i,d){if(i&1&&(eI(0,`
        `),Ru(1,`div`,62),eI(2,`
          `),Ru(3,`span`,12),eI(4),cL(5,`date`),Rv(),eI(6,`
          `),Ru(7,`span`),eI(8),Rv(),eI(9,`
          `),Ru(10,`span`,12),eI(11),Rv(),eI(12,`
          `),Ru(13,`span`,63),eI(14),cL(15,`translate`),Rv(),eI(16,`
        `),Rv(),eI(17,`
      `)),i&2){let t=d.$implicit;NC(4),jv(pL(5,8,t.time,`HH:mm:ss`)),NC(4),jv(t.device),NC(3),jv(t.text),NC(2),WD(`text-bg-success`,t.ok)(`text-bg-danger`,!t.ok),NC(),Bv(`
            `,uL(15,11,t.ok?`tools.cmd.log.sent`:`tools.cmd.log.failed`),`
          `)}}function Rr(i,d){i&1&&(eI(0,`
        `),Ju(1,`p`,64),eI(2,`
      `))}function Lr(i,d){i&1&&(eI(0,`
      `),Ju(1,`app-raw-command`),eI(2,`
    `))}var jr=[`Switch`,`LivoloSWL`,`LivoloSWR`];var Wr=[`ColorControlRGBWW`,`ColorControlWW`,`ColorControlRGB`];var Ci=(()=>{class i{apiService;toastr;translate;panelRef;plugin;devices=[];search=``;device=null;capabilities=null;sent=[];level=50;cover=50;setpoint=20;color=`#ffd9a0`;brightness=80;effect=`00`;powerOn=`01`;collapsed=zr();raw={ProfileId:`0104`,ClusterId:`0006`,SourceEp:`01`,TargetEp:`01`,Sqn:`55`,Payload:``,GroupAddressFlag:!1,AckMode:!1,group:``};effects=[{value:`00`,label:`tools.cmd.effect.blink`},{value:`01`,label:`tools.cmd.effect.breathe`},{value:`02`,label:`tools.cmd.effect.okay`},{value:`0b`,label:`tools.cmd.effect.channel`},{value:`fe`,label:`tools.cmd.effect.finish`},{value:`ff`,label:`tools.cmd.effect.stop`}];powerOnModes=[{value:`00`,label:`tools.cmd.poweron.off`},{value:`01`,label:`tools.cmd.poweron.on`},{value:`02`,label:`tools.cmd.poweron.toggle`},{value:`ff`,label:`tools.cmd.poweron.previous`}];constructor(t,o,n){this.apiService=t,this.toastr=o,this.translate=n}ngOnInit(){this.apiService.getPlugin().subscribe(t=>this.plugin=t),this.apiService.getZDevices().subscribe(t=>{this.devices=(t??[]).filter(o=>o._NwkId!==`0000`&&o.LogicalType!==`Coordinator`).sort((o,n)=>+(n.LogicalType===`Router`)-+(o.LogicalType===`Router`)||(o.ZDeviceName||o._NwkId).localeCompare(n.ZDeviceName||n._NwkId))})}get shown(){let t=this.search.trim().toLowerCase();return t?this.devices.filter(o=>[o.ZDeviceName,o._NwkId,o.Model].some(n=>n?.toLowerCase().includes(t))):this.devices}get switchTypes(){return this.types.filter(t=>jr.includes(t))}get colorTypes(){return this.types.filter(t=>Wr.includes(t))}hasType(t){return this.types.includes(t)}get hasDeviceCommands(){return this.switchTypes.length>0||this.colorTypes.length>0||[`LvlControl`,`WindowCovering`,`ThermoSetpoint`].some(t=>this.hasType(t))||this.has(`PowerStateAfterOffOn`)}toggled(t,o){let n=!o.target.open;if(this.collapsed[t]!==n){this.collapsed=x(w({},this.collapsed),{[t]:n});try{localStorage.setItem(vi,JSON.stringify(this.collapsed))}catch(s){}}}get noCommand(){return!!this.capabilities&&!this.capabilities.Capabilities?.length}has(t){return(this.capabilities?.Capabilities??[]).some(o=>o.actuator===t)}select(t){this.device=t,this.capabilities=null,this.raw.TargetEp=t.Ep?.[0]?.Ep??`01`,setTimeout(()=>{let o=this.panelRef?.nativeElement;o&&o.getBoundingClientRect().top>window.innerHeight&&o.scrollIntoView({behavior:`smooth`,block:`start`})}),this.apiService.getDevCap(t._NwkId).subscribe(o=>this.capabilities=o)}send(t,o,n=null,s=null){if(!this.device)return;let x={NwkId:this.device._NwkId,Command:t,Value:typeof n==`number`?Math.round(n).toString(16):n,Color:s};x.Type=o;let y=[t,o,n!==null?String(n):null,s].filter(R=>R).join(` · `);this.track(this.apiService.putDevCommand(x),y)}sendColor(t){let o=this.color.replace(`#`,``),[n,s,x]=[0,2,4].map(y=>parseInt(o.slice(y,y+2),16));this.send(`SetColor`,t,this.brightness,`rgb(${n},${s},${x})`)}sendRaw(){if(!this.device)return;let t={TargetAddr:this.raw.GroupAddressFlag?this.raw.group:this.device._NwkId,GroupAddressFlag:this.raw.GroupAddressFlag,AckMode:this.raw.AckMode,ProfileId:this.raw.ProfileId,ClusterId:this.raw.ClusterId,SourceEp:this.raw.SourceEp,TargetEp:this.raw.TargetEp,Sqn:this.raw.Sqn,Payload:this.raw.Payload},o=`raw ${t.ProfileId} / ${t.ClusterId} \xB7 ${t.TargetAddr} ep ${t.TargetEp} \xB7 ${t.Payload}`;this.track(this.apiService.putCommandRawZigpy(t),o)}get rawValid(){let t=o=>/^[0-9A-Fa-f]+$/.test(o??``);return[`ProfileId`,`ClusterId`,`SourceEp`,`TargetEp`,`Sqn`,`Payload`].every(o=>t(this.raw[o]))&&(!this.raw.GroupAddressFlag||t(this.raw.group))}get types(){return this.capabilities?.Types??[]}track(t,o){let n={time:/* @__PURE__ */ new Date,device:this.device?this.device.ZDeviceName||this.device._NwkId:``,text:o,ok:!0};t.subscribe({next:()=>{this.sent.unshift(n),this.toastr.success(this.translate.instant(`api.global.succes.commandsent.notify`))},error:()=>this.sent.unshift(x(w({},n),{ok:!1}))})}static ɵfac=function(o){return new(o||i)(He$1(ate),He$1(ux),He$1(oo$1))};static ɵcmp=Zu({type:i,selectors:[[`app-command`]],viewQuery:function(o,n){if(o&1&&FD(mr,5),o&2){let s;zv(s=Lv())&&(n.panelRef=s.first)}},standalone:!1,decls:35,vars:13,consts:[[`panel`,``],[`active`,`command`],[1,`command-layout`],[1,`card`,`device-list`],[`type`,`search`,1,`form-control`,`mb-2`,3,`ngModelChange`,`ngModel`,`placeholder`],[1,`devices`],[1,`main`],[1,`card`],[1,`card-body`,`pb-2`],[`translate`,`tools.cmd.log.title`,1,`card-title`],[`type`,`button`,1,`device`,3,`click`],[1,`sub`],[1,`font-monospace`],[`translate`,`tools.cmd.pick`,1,`card-body`,`hint`],[1,`device-head`],[1,`row-cap`],[`role`,`status`,1,`spinner-border`,`spinner-border-sm`,`text-primary`],[`translate`,`tools.cmd.none`,1,`row-cap`,`hint`],[1,`section`,3,`toggle`,`open`],[1,`cap-label`],[1,`cap-controls`],[`type`,`button`,1,`btn`,`btn-outline-secondary`,3,`click`],[`for`,`cmd-level`,1,`cap-label`],[`id`,`cmd-level`,`type`,`range`,`min`,`0`,`max`,`100`,1,`form-range`,3,`ngModelChange`,`ngModel`],[1,`value`],[`type`,`button`,1,`btn`,`btn-primary`,3,`click`],[`for`,`cmd-cover`,1,`cap-label`],[`id`,`cmd-cover`,`type`,`range`,`min`,`0`,`max`,`100`,1,`form-range`,3,`ngModelChange`,`ngModel`],[`for`,`cmd-setpoint`,1,`cap-label`],[`id`,`cmd-setpoint`,`type`,`number`,`min`,`5`,`max`,`35`,1,`form-control`,`narrow`,3,`ngModelChange`,`ngModel`],[1,`cap-label`,3,`for`],[`type`,`color`,1,`form-control`,`form-control-color`,3,`ngModelChange`,`id`,`ngModel`],[`type`,`range`,`min`,`0`,`max`,`100`,1,`form-range`,3,`ngModelChange`,`ngModel`],[`for`,`cmd-poweron`,1,`cap-label`],[`id`,`cmd-poweron`,1,`form-select`,`narrow-select`,3,`ngModelChange`,`ngModel`],[3,`ngValue`],[`for`,`cmd-effect`,1,`cap-label`],[`id`,`cmd-effect`,1,`form-select`,`narrow-select`,3,`ngModelChange`,`ngModel`],[1,`raw`],[1,`section-title`],[`translate`,`tools.cmd.raw.hint`,1,`hint`,`px-3`],[1,`raw-grid`],[`for`,`raw-profile`,`translate`,`tools.cmd.raw.profile`,1,`form-label`],[`id`,`raw-profile`,1,`form-control`,`font-monospace`,3,`ngModelChange`,`ngModel`],[`for`,`raw-cluster`,`translate`,`tools.cmd.raw.cluster`,1,`form-label`],[`id`,`raw-cluster`,1,`form-control`,`font-monospace`,3,`ngModelChange`,`ngModel`],[`for`,`raw-src`,`translate`,`tools.cmd.raw.sourceep`,1,`form-label`],[`id`,`raw-src`,1,`form-control`,`font-monospace`,3,`ngModelChange`,`ngModel`],[`for`,`raw-tgt`,`translate`,`tools.cmd.raw.targetep`,1,`form-label`],[`id`,`raw-tgt`,1,`form-control`,`font-monospace`,3,`ngModelChange`,`ngModel`],[`for`,`raw-sqn`,`translate`,`tools.cmd.raw.sqn`,1,`form-label`],[`id`,`raw-sqn`,1,`form-control`,`font-monospace`,3,`ngModelChange`,`ngModel`],[1,`raw-options`],[1,`form-check`,`form-switch`],[`type`,`checkbox`,`id`,`raw-group`,1,`form-check-input`,3,`ngModelChange`,`ngModel`],[`for`,`raw-group`,`translate`,`tools.cmd.raw.togroup`,1,`form-check-label`],[`type`,`checkbox`,`id`,`raw-ack`,1,`form-check-input`,3,`ngModelChange`,`ngModel`],[`for`,`raw-ack`,`translate`,`tools.cmd.raw.ack`,1,`form-check-label`],[1,`raw-send`],[1,`form-control`,`font-monospace`,3,`ngModelChange`,`ngModel`,`placeholder`],[`type`,`button`,1,`btn`,`btn-primary`,3,`click`,`disabled`],[1,`form-control`,`font-monospace`,`narrow`,3,`ngModelChange`,`ngModel`,`placeholder`],[1,`log-row`],[1,`badge`,`rounded-pill`],[`translate`,`tools.cmd.log.empty`,1,`hint`,`px-3`,`pb-3`]],template:function(o,n){o&1&&(Ju(0,`app-admin-tabs`,1),eI(1,`

`),Ru(2,`div`,2),eI(3,`
  `),Ru(4,`nav`,3),cL(5,`translate`),eI(6,`
    `),Ru(7,`input`,4),cL(8,`translate`),cL(9,`translate`),_O(),lI(`ngModelChange`,function(x){return Vz(n.search,x)||(n.search=x),x}),Rv(),eI(10,`
    `),Ru(11,`div`,5),eI(12,`
      `),PD(13,gr,15,7,null,null,pr),Rv(),eI(15,`
  `),Rv(),eI(16,`

  `),Ru(17,`div`,6),eI(18,`
    `),xD(19,fr,6,0)(20,Ar,24,5),Ru(21,`section`,7),eI(22,`
      `),Ru(23,`div`,8),eI(24,`
        `),Ju(25,`h2`,9),eI(26,`
      `),Rv(),eI(27,`
      `),PD(28,Dr,18,13,null,null,_r,!1,Rr,3,0),Rv(),eI(31,`

    `),xD(32,Lr,3,0),Rv(),eI(33,`
`),Rv(),eI(34,`
`)),o&2&&(NC(4),Qu(`aria-label`,uL(5,7,`tools.cmd.devices`)),NC(3),sI(`ngModel`,n.search),Pv(`placeholder`,uL(8,9,`tools.cmd.search`)),Qu(`aria-label`,uL(9,11,`tools.cmd.search`)),LO(),NC(6),RD(n.shown),NC(6),MD(n.device?20:19),NC(9),RD(n.sent),NC(4),MD(n.plugin&&!n.plugin.Zigpy?32:-1))},dependencies:[Zp,Qp,wp,Ef,Rf,zg,Ur$1,Zo$1,bf,ff,bo$1,JJ,me,gi,N1,e9],styles:[`.command-layout[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:1.25rem;align-items:flex-start}.device-list[_ngcontent-%COMP%]{flex:1 1 16rem;padding:.625rem}@media(width>=768px){.device-list[_ngcontent-%COMP%]{max-width:19rem}}.devices[_ngcontent-%COMP%]{max-height:70vh;overflow-y:auto}.device[_ngcontent-%COMP%]{display:block;width:100%;min-height:2.75rem;padding:.5rem .625rem;color:var(--%NS%bs-body-color);text-align:left;background:none;border:0;border-radius:var(--%NS%bs-border-radius)}.device[_ngcontent-%COMP%]   b[_ngcontent-%COMP%]{display:block;font-size:.8125rem;font-weight:600}.device[_ngcontent-%COMP%]:hover{background-color:var(--%NS%bs-tertiary-bg)}.device.active[_ngcontent-%COMP%]{background-color:var(--%NS%bs-primary-bg-subtle)}.device.active[_ngcontent-%COMP%]   b[_ngcontent-%COMP%]{color:var(--%NS%bs-primary-text-emphasis)}.sub[_ngcontent-%COMP%]{display:block;font-size:.75rem;color:var(--%NS%bs-secondary-color)}.hint[_ngcontent-%COMP%]{font-size:.8125rem;color:var(--%NS%bs-secondary-color)}.main[_ngcontent-%COMP%]{display:flex;flex:999 1 32rem;flex-direction:column;gap:1.25rem;min-width:0}.card-title[_ngcontent-%COMP%]{margin:0;font-size:1rem;font-weight:600}.device-head[_ngcontent-%COMP%]{padding:.875rem 1rem;border-bottom:1px solid var(--%NS%bs-border-color-translucent)}.device-head[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{margin:0;font-size:1.125rem;font-weight:600}.row-cap[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem 1.25rem;align-items:center;padding:.75rem 1rem;border-top:1px solid var(--%NS%bs-border-color-translucent)}.row-cap[_ngcontent-%COMP%]:first-of-type{border-top:0}.cap-label[_ngcontent-%COMP%]{flex:0 0 10rem;margin:0;font-size:.875rem;font-weight:600}.cap-label[_ngcontent-%COMP%]   .sub[_ngcontent-%COMP%]{font-weight:400}.cap-controls[_ngcontent-%COMP%]{display:flex;flex:1 1 18rem;flex-wrap:wrap;gap:.5rem .75rem;align-items:center;min-width:0}.cap-controls[_ngcontent-%COMP%]   .form-range[_ngcontent-%COMP%]{flex:1 1 10rem}.value[_ngcontent-%COMP%]{min-width:3rem;font-size:.875rem;font-variant-numeric:tabular-nums}.narrow[_ngcontent-%COMP%]{width:7rem}.narrow-select[_ngcontent-%COMP%]{width:auto;min-width:10rem}.section[_ngcontent-%COMP%]{border-bottom:1px solid var(--%NS%bs-border-color-translucent)}.section[_ngcontent-%COMP%]   summary[_ngcontent-%COMP%]{padding:.75rem 1rem;font-size:.875rem;font-weight:600;cursor:pointer}.section[open][_ngcontent-%COMP%]   summary[_ngcontent-%COMP%]{padding-bottom:.25rem}.section-title[_ngcontent-%COMP%]{margin:0;padding:.75rem 1rem .25rem;font-size:.875rem;font-weight:600}.raw-grid[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.75rem;padding:0 1rem .75rem}.raw-grid[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]{flex:1 1 7rem}.raw-grid[_ngcontent-%COMP%]   .form-label[_ngcontent-%COMP%]{margin-bottom:.25rem;font-size:.75rem;font-weight:600}.raw-options[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem 1.5rem;align-items:center;padding:0 1rem .75rem;font-size:.875rem}.raw-options[_ngcontent-%COMP%]   .form-check[_ngcontent-%COMP%]{margin:0}.raw-send[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem;padding:0 1rem 1rem}.raw-send[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%]{flex:1 1 16rem}.log-row[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.25rem .875rem;align-items:center;padding:.5rem 1rem;font-size:.8125rem;border-top:1px solid var(--%NS%bs-border-color-translucent)}`],changeDetection:1})}return i})();var vi=`z4d.tools.command.collapsed`;function zr(){try{let i=JSON.parse(localStorage.getItem(vi)??`{}`);return{commands:i?.commands===!0,identify:i?.identify===!0}}catch(i){return{commands:!1,identify:!1}}}var Gr=[`*`];var Je=(()=>{class i{static ɵfac=function(o){return new(o||i)};static ɵcmp=Zu({type:i,selectors:[[`app-firmware-warning`]],standalone:!1,ngContentSelectors:Gr,decls:14,vars:0,consts:[[`role`,`alert`,1,`alert`,`alert-danger`,`firmware-warning`,`d-flex`,`gap-3`],[`aria-hidden`,`true`,1,`fas`,`fa-exclamation-triangle`,`fa-2x`,`flex-shrink-0`],[1,`flex-grow-1`],[`translate`,`admin.firmware.warning.title`,1,`h5`,`alert-heading`,`fw-bold`,`mb-2`],[`translate`,`admin.firmware.warning.text`,1,`mb-2`]],template:function(o,n){o&1&&(dz(),Ru(0,`div`,0),eI(1,`
  `),Ju(2,`i`,1),eI(3,`
  `),Ru(4,`div`,2),eI(5,`
    `),Ju(6,`h2`,3),eI(7,`
    `),Ju(8,`p`,4),eI(9,`
    `),uz(10),eI(11,`
  `),Rv(),eI(12,`
`),Rv(),eI(13,`
`))},dependencies:[JJ],styles:[`.firmware-warning[_ngcontent-%COMP%]{border-width:2px;border-color:var(--%NS%bs-danger)}`],changeDetection:1})}return i})();var $r=i=>({file:i});var ot=i=>({count:i});var qr=(i,d)=>({active:i,queued:d});var wi=i=>({time:i});var Zr=(i,d)=>d.IEEE;var Hr=(i,d)=>d.FileName;var Qe=(i,d)=>d.Nwkid;var Ur=(i,d)=>d.IEEE+d.EndTime;function Jr(i,d){if(i&1){let t=lz();eI(0,`
            `),Ru(1,`button`,18),np(`click`,function(){let n=$k(t).$implicit,s=LD();return Zk(s.selectBrand(n))}),eI(2),Ru(3,`span`,19),eI(4),Rv(),eI(5,`
            `),Rv(),eI(6,`
          `)}if(i&2){let t=d.$implicit,o=LD();NC(),WD(`active`,t===o.selectedBrand),NC(),Bv(`
              `,t,`
              `),NC(2),jv(o.firmwaresByBrand[t].length)}}function Qr(i,d){i&1&&(eI(0,`
            `),Ju(1,`div`,20),eI(2,`
          `))}function Yr(i,d){if(i&1&&(eI(0,`
          `),Ru(1,`span`,21),eI(2),Rv(),eI(3,`
        `)),i&2){let t=LD();NC(2),Bv(` (`,t.selectedBrand,`)`)}}function Kr(i,d){if(i&1){let t=lz();eI(0,`
              `),Ru(1,`button`,22),np(`click`,function(){let n=$k(t).$implicit,s=LD(2);return Zk(s.selectFirmware(n))}),eI(2,`
                `),Ru(3,`div`,23),eI(4),Rv(),eI(5,`
                `),Ru(6,`div`,24),eI(7),cL(8,`translate`),cL(9,`uppercase`),cL(10,`translate`),cL(11,`uppercase`),Rv(),eI(12,`
                `),Ru(13,`div`,25),eI(14),Rv(),eI(15,`
              `),Rv(),eI(16,`
            `)}if(i&2){let t=d.$implicit,o=LD(2);NC(),WD(`active`,t===o.selectedFirmware),NC(3),jv(t.FileName),NC(3),rI(`
                  `,uL(8,11,`admin.firmware.imagetype`),` 0x`,uL(9,13,t.ImageType),` \xB7
                  `,uL(10,15,`admin.firmware.version`),` 0x`,uL(11,17,t.Version),`
                `),NC(7),rI(`
                  App `,t.ApplicationRelease,`.`,t.ApplicationBuild,` \xB7 Stack
                  `,t.StackRelease,`.`,t.StackBuild,`
                `)}}function Xr(i,d){if(i&1&&(eI(0,`
          `),Ru(1,`div`,10),eI(2,`
            `),PD(3,Kr,17,19,null,null,Hr),Rv(),eI(5,`
        `)),i&2){let t=LD();NC(3),RD(t.firmwaresByBrand[t.selectedBrand])}}function el(i,d){i&1&&(eI(0,`
          `),Ju(1,`p`,26),eI(2,`
        `))}function tl(i,d){if(i&1&&(eI(0,`
          `),Ru(1,`span`,21),eI(2),cL(3,`uppercase`),cL(4,`uppercase`),Rv(),eI(5,`
        `)),i&2){let t=LD();NC(2),nI(`
            (0x`,uL(3,2,t.selectedFirmware.ManufCode),` / 0x`,uL(4,4,t.selectedFirmware.ImageType),`)`)}}function il(i,d){i&1&&(eI(0,`
          `),Ju(1,`p`,27),eI(2,`
        `))}function nl(i,d){i&1&&(eI(0,`
          `),Ru(1,`p`,28),Ju(2,`i`,29),Rv(),eI(3,`
        `))}function ol(i,d){if(i&1&&(eI(0,`
                      `),Ru(1,`span`,35),eI(2),Rv(),eI(3,`
                    `)),i&2){let t=LD().$implicit;NC(2),Bv(`0x`,t.currentVersion)}}function al(i,d){i&1&&(eI(0,`
                        `),Ju(1,`span`,36),eI(2,`
                      `))}function rl(i,d){i&1&&(eI(0,`
                        `),Ju(1,`span`,37),eI(2,`
                      `))}function ll(i,d){i&1&&(eI(0,`
                        `),Ju(1,`span`,38),eI(2,`
                      `))}function dl(i,d){if(i&1&&(eI(0,`
                          `),Ru(1,`span`,40),eI(2),cL(3,`translate`),Rv(),eI(4,`
                        `)),i&2){let t=LD(2).$implicit;NC(2),jv(pL(3,1,`admin.firmware.device.otherfile`,eL(4,$r,t.request?.FileName)))}}function sl(i,d){if(i&1&&(eI(0,`
                        `),Ru(1,`span`,39),eI(2),cL(3,`translate`),Rv(),eI(4,`
                        `),xD(5,dl,5,6)),i&2){let t=LD().$implicit,o=LD(2);NC(2),jv(uL(3,2,`admin.firmware.state.`+t.request?.State)),NC(3),MD(t.request?.FileName!==o.selectedFirmware.FileName?5:-1)}}function cl(i,d){i&1&&(eI(0,`
                        `),Ju(1,`span`,41),eI(2,`
                      `))}function ml(i,d){if(i&1){let t=lz();eI(0,`
              `),Ru(1,`label`,30),eI(2,`
                `),Ru(3,`input`,31),np(`change`,function(){let n=$k(t).$implicit,s=LD(2);return Zk(s.toggle(n))}),Rv(),eI(4,`
                `),Ru(5,`span`,32),eI(6,`
                  `),Ru(7,`span`,33),eI(8),Ru(9,`span`,25),eI(10),Rv(),eI(11,`
                  `),Rv(),eI(12,`
                  `),Ru(13,`span`,34),eI(14,`
                    `),xD(15,ol,4,1),xD(16,al,3,0)(17,rl,3,0)(18,ll,3,0)(19,sl,6,4)(20,cl,3,0),eI(21,`
                  `),Rv(),eI(22,`
                `),Rv(),eI(23,`
              `),Rv(),eI(24,`
            `)}if(i&2){let t,o=d.$implicit,n=LD(2);NC(),WD(`list-group-item-action`,n.selectable(o))(`text-muted`,!n.selectable(o)&&!n.selected.has(o.Nwkid)),NC(2),Pv(`checked`,n.selected.has(o.Nwkid))(`disabled`,!n.selectable(o)&&!n.selected.has(o.Nwkid)),NC(5),Bv(`
                    `,o.DeviceName||o.Nwkid,`
                    `),NC(2),nI(``,o.Nwkid,`/`,o.Ep),NC(5),MD(o.currentVersion?15:-1),NC(),MD((t=o.status)===`update`?16:t===`uptodate`?17:t===`newer`?18:t===`busy`?19:20)}}function pl(i,d){i&1&&(eI(0,`
              `),Ju(1,`p`,42),eI(2,`
            `))}function _l(i,d){if(i&1&&(eI(0,`
                  `),Ru(1,`div`,45),eI(2),cL(3,`translate`),Rv(),eI(4,`
                `)),i&2){let t=d.$implicit;NC(2),oI(`
                    `,t.DeviceName||t.Nwkid,` `,t.Nwkid,`/`,t.Ep,` \xB7
                    `,uL(3,5,`admin.firmware.imagetype`),` `,t.imageTypes,`
                  `)}}function xl(i,d){if(i&1&&(eI(0,`
                `),PD(1,_l,5,7,null,null,Qe)),i&2){let t=LD(3);NC(),RD(t.otherDevices)}}function ul(i,d){if(i&1){let t=lz();eI(0,`
              `),Ru(1,`button`,43),np(`click`,function(){$k(t);let n=LD(2);return Zk(n.showOtherDevices=!n.showOtherDevices)}),eI(2,`
                `),Ju(3,`i`,44),eI(4),cL(5,`translate`),Rv(),eI(6,`
              `),xD(7,xl,3,0)}if(i&2){let t=LD(2);NC(3),Pv(`ngClass`,t.showOtherDevices?`fa-caret-down`:`fa-caret-right`),NC(),Bv(`
                `,pL(5,3,`admin.firmware.device.other`,eL(6,ot,t.otherDevices.length)),`
              `),NC(3),MD(t.showOtherDevices?7:-1)}}function gl(i,d){if(i&1&&(eI(0,`
                  `),Ru(1,`div`,45),eI(2),Rv(),eI(3,`
                `)),i&2){let t=d.$implicit;NC(2),iI(`
                    `,t.DeviceName||t.Nwkid,` `,t.Nwkid,`/`,t.Ep,`
                  `)}}function fl(i,d){if(i&1&&(eI(0,`
                `),PD(1,gl,4,3,null,null,Qe)),i&2){let t=LD(3);NC(),RD(t.excludedDevices)}}function Cl(i,d){if(i&1){let t=lz();eI(0,`
              `),Ru(1,`button`,43),np(`click`,function(){$k(t);let n=LD(2);return Zk(n.showExcludedDevices=!n.showExcludedDevices)}),eI(2,`
                `),Ju(3,`i`,44),eI(4),cL(5,`translate`),Rv(),eI(6,`
              `),xD(7,fl,3,0)}if(i&2){let t=LD(2);NC(3),Pv(`ngClass`,t.showExcludedDevices?`fa-caret-down`:`fa-caret-right`),NC(),Bv(`
                `,pL(5,3,`admin.firmware.device.excluded`,eL(6,ot,t.excludedDevices.length)),`
              `),NC(3),MD(t.showExcludedDevices?7:-1)}}function vl(i,d){if(i&1&&(eI(0,`
          `),Ru(1,`div`,10),eI(2,`
            `),PD(3,ml,25,11,null,null,Qe,!1,pl,3,0),xD(6,ul,8,8),xD(7,Cl,8,8),Rv(),eI(8,`
        `)),i&2){let t=LD();NC(3),RD(t.devices),NC(3),MD(t.otherDevices.length?6:-1),NC(),MD(t.excludedDevices.length?7:-1)}}function hl(i,d){if(i&1){let t=lz();eI(0,`
        `),Ru(1,`div`,46),eI(2,`
          `),Ru(3,`div`,47),eI(4,`
            `),Ru(5,`input`,48),np(`change`,function(n){$k(t);let s=LD();return Zk(s.setForce(n.target.checked))}),Rv(),eI(6,`
            `),Ju(7,`label`,49),eI(8,`
          `),Rv(),eI(9,`
          `),Ru(10,`button`,50),np(`click`,function(){$k(t);let n=LD(),s=hz(93);return Zk(n.open(s))}),eI(11),cL(12,`translate`),Rv(),eI(13,`
        `),Rv(),eI(14,`
      `)}if(i&2){let t=LD();NC(5),Pv(`checked`,t.force),NC(5),Pv(`disabled`,t.selected.size===0),NC(),Bv(`
            `,pL(12,3,`admin.firmware.button.update.selected`,eL(6,ot,t.selected.size)),`
          `)}}function bl(i,d){if(i&1&&(eI(0,`
          `),Ru(1,`span`,51),eI(2),cL(3,`translate`),Rv(),eI(4,`
        `)),i&2){let t=LD();NC(2),jv(pL(3,1,`admin.firmware.transfers.summary`,tL(4,qr,t.activeCount,t.queuedCount)))}}function wl(i,d){if(i&1&&(eI(0,`
                  `),Ru(1,`span`,61),eI(2),cL(3,`date`),cL(4,`translate`),Rv(),eI(5,`
                `)),i&2){let t=LD().$implicit;NC(2),jv(pL(4,4,`admin.firmware.transfers.since`,eL(7,wi,pL(3,1,t.QueuedTime*1e3,`HH:mm`))))}}function Sl(i,d){if(i&1&&(eI(0),cL(1,`number`),cL(2,`translate`)),i&2){let t=LD(3).$implicit,o=LD();nI(`
                      \xB7 `,pL(1,2,d,`1.0-0`),` B/s \xB7
                      `,pL(2,5,`admin.firmware.transfers.left`,eL(8,wi,o.duration(o.timeLeft(t)))),`
                    `)}}function yl(i,d){if(i&1&&(eI(0,`
                  `),Ru(1,`div`,59),eI(2),xD(3,Sl,3,10),Rv(),eI(4,`
                `)),i&2){let t,o=LD(2).$implicit,n=LD();NC(2),iI(`
                    `,n.percent(o),` % · `,n.kilobytes(o.Offset),` / `,n.kilobytes(o.Size),` KB
                    `),NC(),MD((t=o.State===`Transfer`&&n.speed(o))?3:-1,t)}}function El(i,d){if(i&1&&(eI(0,`
                  `),Ru(1,`div`,59),eI(2),Rv(),eI(3,`
                `)),i&2){let t=LD(2).$implicit,o=LD();NC(2),Bv(``,o.percent(t),` %`)}}function Tl(i,d){if(i&1&&(eI(0,`
                `),Ru(1,`div`,62),eI(2,`
                  `),Ju(3,`div`,63),eI(4,`
                `),Rv(),eI(5,`
                `),xD(6,yl,5,4)(7,El,4,1)),i&2){let t=LD().$implicit,o=LD();NC(),Qu(`aria-valuenow`,o.percent(t)),NC(2),qD(`width`,o.percent(t),`%`),WD(`bg-danger`,t.State===`Stalled`),NC(3),MD(t.Size?6:7)}}function Pl(i,d){if(i&1){let t=lz();eI(0,`
            `),Ru(1,`div`,52),np(`click`,function(){let n=$k(t).$implicit,s=LD();return Zk(s.showRequest(n))})(`keydown.enter`,function(){let n=$k(t).$implicit,s=LD();return Zk(s.showRequest(n))}),eI(2,`
              `),Ru(3,`div`,53),eI(4,`
                `),Ru(5,`span`,54),eI(6),Rv(),eI(7,`
                `),Ru(8,`span`,55),eI(9,`
                  `),Ru(10,`span`,25),eI(11),Rv(),eI(12,`
                  `),Ru(13,`button`,56),cL(14,`translate`),cL(15,`translate`),np(`click`,function(n){let s=$k(t).$implicit,x=LD(),y=hz(96);return n.stopPropagation(),Zk(x.cancel(s,y))}),eI(16,`
                    `),Ju(17,`i`,57),eI(18,`
                  `),Rv(),eI(19,`
                `),Rv(),eI(20,`
              `),Rv(),eI(21,`
              `),Ru(22,`div`,58),eI(23),Rv(),eI(24,`
              `),Ru(25,`div`,59),eI(26,`
                `),Ru(27,`span`,60),eI(28),cL(29,`translate`),Rv(),eI(30,`
                `),xD(31,wl,6,9),Rv(),eI(32,`
              `),xD(33,Tl,8,6),Rv(),eI(34,`
          `)}if(i&2){let t=d.$implicit,o=LD();NC(),WD(`list-group-item-primary`,o.isSelectedFirmware(t)),NC(5),jv(t.Name),NC(5),jv(t.NwkId),NC(2),Pv(`title`,uL(14,11,`admin.firmware.cancel.button`)),Qu(`aria-label`,uL(15,13,`admin.firmware.cancel.button`)),NC(10),jv(t.FileName),NC(4),Pv(`ngClass`,o.stateClass(t)),NC(),jv(uL(29,15,`admin.firmware.state.`+t.State)),NC(3),MD(t.State===`Queued`||t.State===`Waiting`||t.State===`Stalled`?31:-1),NC(2),MD(t.State===`Transfer`||t.State===`Stalled`?33:-1)}}function Il(i,d){if(i&1&&(eI(0,`
            `),Ru(1,`div`,64),eI(2),Rv(),eI(3,`
          `)),i&2){let t=LD();NC(2),nI(``,t.legacyDevice,` `,t.legacyProgress)}}function kl(i,d){i&1&&(eI(0,`
            `),Ju(1,`p`,65),eI(2,`
          `))}function Ml(i,d){if(i&1&&(eI(0,`
              `),Ru(1,`div`,64),eI(2,`
                `),Ru(3,`div`,67),eI(4,`
                  `),Ru(5,`span`,54),eI(6),Rv(),eI(7,`
                  `),Ru(8,`span`,68),eI(9),Rv(),eI(10,`
                `),Rv(),eI(11,`
                `),Ru(12,`div`,69),eI(13),cL(14,`date`),Rv(),eI(15,`
              `),Rv(),eI(16,`
            `)),i&2){let t=d.$implicit,o=LD(2);NC(),WD(`list-group-item-primary`,o.isSelectedFirmware(t)),NC(5),jv(t.Name),NC(2),Pv(`ngClass`,o.outcomeClass(t)),NC(),jv(o.outcome(t)),NC(4),nI(`
                  `,t.EndTime===void 0?null:pL(14,7,t.EndTime*1e3,`dd/MM HH:mm`),` \xB7
                  `,t.FileName,`
                `)}}function Ol(i,d){if(i&1&&(eI(0,`
          `),Ju(1,`div`,66),eI(2,`
          `),Ru(3,`div`,10),eI(4,`
            `),PD(5,Ml,17,10,null,null,Ur),Rv(),eI(7,`
        `)),i&2){let t=LD();NC(5),RD(t.finished)}}function Nl(i,d){i&1&&(eI(0,`
        `),Ju(1,`div`,79),eI(2,`
      `))}function Bl(i,d){if(i&1&&(eI(0,`
          `),Ru(1,`li`),eI(2),Rv(),eI(3,`
        `)),i&2){let t=d.$implicit;NC(2),nI(``,t.DeviceName||t.Nwkid,` - Nwkid : `,t.Nwkid)}}function Fl(i,d){if(i&1){let t=lz();eI(0,`
    `),Ru(1,`div`,70),eI(2,`
      `),Ju(3,`h4`,71),eI(4,`
      `),Ru(5,`button`,72),np(`click`,function(){let n=$k(t).$implicit;return Zk(n.dismiss(`Cross click`))}),Rv(),eI(6,`
    `),Rv(),eI(7,`
    `),Ru(8,`div`,73),eI(9,`
      `),Ru(10,`div`),eI(11),cL(12,`translate`),Rv(),eI(13,`
      `),Ru(14,`div`,74),eI(15),cL(16,`translate`),Rv(),eI(17,`
      `),xD(18,Nl,3,0),Ru(19,`div`,74),eI(20),cL(21,`translate`),Rv(),eI(22,`
      `),Ru(23,`ul`,75),eI(24,`
        `),PD(25,Bl,4,2,null,null,Qe),Rv(),eI(27,`
    `),Rv(),eI(28,`
    `),Ru(29,`div`,76),eI(30,`
      `),Ru(31,`button`,77),np(`click`,function(){let n=$k(t).$implicit;return Zk(n.close(`ok`))}),Rv(),eI(32,`
      `),Ru(33,`button`,78),np(`click`,function(){let n=$k(t).$implicit;return Zk(n.dismiss(`cancel`))}),Rv(),eI(34,`
    `),Rv(),eI(35,`
  `)}if(i&2){let t=LD();NC(11),nI(``,uL(12,6,`admin.firmware.alert.brand`),` `,t.selectedBrand),NC(4),nI(``,uL(16,8,`admin.firmware.alert.filename`),` `,t.selectedFirmware?.FileName),NC(3),MD(t.force?18:-1),NC(2),jv(uL(21,10,`admin.firmware.alert.list.devices`)),NC(5),RD(t.devicesModal)}}function Vl(i,d){i&1&&(eI(0,`
        `),Ju(1,`div`,84),eI(2,`
      `))}function Al(i,d){if(i&1){let t=lz();eI(0,`
    `),Ru(1,`div`,70),eI(2,`
      `),Ju(3,`h4`,80),eI(4,`
      `),Ru(5,`button`,72),np(`click`,function(){let n=$k(t).$implicit;return Zk(n.dismiss(`Cross click`))}),Rv(),eI(6,`
    `),Rv(),eI(7,`
    `),Ru(8,`div`,73),eI(9,`
      `),Ru(10,`div`),eI(11),Rv(),eI(12,`
      `),Ru(13,`div`,74),eI(14),cL(15,`translate`),Rv(),eI(16,`
      `),xD(17,Vl,3,0),Ju(18,`div`,81),eI(19,`
    `),Rv(),eI(20,`
    `),Ru(21,`div`,76),eI(22,`
      `),Ru(23,`button`,82),np(`click`,function(){let n=$k(t).$implicit;return Zk(n.close(`ok`))}),Rv(),eI(24,`
      `),Ru(25,`button`,83),np(`click`,function(){let n=$k(t).$implicit;return Zk(n.dismiss(`cancel`))}),Rv(),eI(26,`
    `),Rv(),eI(27,`
  `)}if(i&2){let t=LD();NC(11),nI(``,t.requestToCancel?.Name,` - Nwkid : `,t.requestToCancel?.NwkId),NC(3),nI(``,uL(15,5,`admin.firmware.alert.filename`),` `,t.requestToCancel?.FileName),NC(3),MD(t.requestToCancel?.State===`Transfer`?17:-1)}}var Dl=5e3;var bi=3e4;var Rl=[`Success`,`Failed`,`Aborted`,`More`,`Timeout`,`Dropped`,`Not needed`,`Cancelled`];var Si=(()=>{class i extends p{apiService;translate;toastr;modalService;firmwaresByBrand={};brands=[];selectedBrand=``;selectedFirmware=null;devices=null;otherDevices=[];showOtherDevices=!1;excludedDevices=[];showExcludedDevices=!1;selected=/* @__PURE__ */ new Set;force=!1;requests=[];finished=[];legacyDevice=``;legacyProgress=``;clockOffset=0;devicesModal=[];requestToCancel=null;constructor(t,o,n,s){super(),this.apiService=t,this.translate=o,this.toastr=n,this.modalService=s}ngOnInit(){this.subs.sink=this.apiService.getOtaFirmware().subscribe(t=>{this.firmwaresByBrand=t[0]??{},this.brands=Object.keys(this.firmwaresByBrand).sort((o,n)=>o.localeCompare(n))}),this.subs.sink=xi$1(()=>this.apiService.getPluginhealth()).pipe(nn$1(t=>this.setTransfers(t)),W0({delay:()=>hn$1(this.busy?Dl:bi)}),Id({delay:bi})).subscribe()}get busy(){return this.requests.length>0||!!this.legacyDevice}get activeCount(){return this.requests.filter(t=>t.Status===`Active`).length}get queuedCount(){return this.requests.length-this.activeCount}get selectedDevices(){return(this.devices??[]).filter(t=>this.selected.has(t.Nwkid))}selectBrand(t){t!==this.selectedBrand&&(this.selectedBrand=t,this.selectedFirmware=null,this.clearDevices())}selectFirmware(t){t!==this.selectedFirmware&&(this.selectedFirmware=t,this.clearDevices(),this.subs.sink=this.apiService.getDeviceByOtaFirmware(t.ManufCode).subscribe(o=>{if(t!==this.selectedFirmware)return;let n=x=>x.ExcludedFiles?.includes(t.FileName);this.excludedDevices=(o??[]).filter(n);let s=(o??[]).filter(x=>!n(x)).map(x=>this.withStatus(x,t));this.devices=s.filter(x=>x.status!==`other`),this.otherDevices=s.filter(x=>x.status===`other`)}))}showRequest(t){for(let o of this.brands){let n=this.firmwaresByBrand[o].find(s=>s.FileName===t.FileName);if(n){this.selectBrand(o),this.selectFirmware(n);return}}}selectable(t){switch(t.status){case`update`:case`unknown`:return!0;case`uptodate`:case`newer`:return this.force;default:return!1}}toggle(t){this.selected.has(t.Nwkid)?this.selected.delete(t.Nwkid):this.selectable(t)&&this.selected.add(t.Nwkid)}setForce(t){this.force=t,this.selectedDevices.filter(o=>!this.selectable(o)).forEach(o=>this.selected.delete(o.Nwkid))}open(t){this.devicesModal=this.selectedDevices,this.modalService.open(t,{ariaLabelledBy:`modal-basic-title`}).result.then(()=>this.updateFirmware(),()=>{})}updateFirmware(){let t=this.selectedFirmware;if(!t)return;let o=this.devicesModal.map(n=>({Brand:this.selectedBrand,Ep:n.Ep,FileName:t.FileName,NwkId:n.Nwkid,ForceUpdate:this.force}));this.apiService.putOtaFirmware(o).subscribe(n=>{this.reportResults(n),this.selected.clear(),this.subs.sink=this.apiService.getPluginhealth().subscribe(s=>this.setTransfers(s))})}cancel(t,o){this.requestToCancel=t,this.modalService.open(o,{ariaLabelledBy:`modal-cancel-title`}).result.then(()=>this.cancelFirmware(t),()=>{})}isSelectedFirmware(t){return!!this.selectedFirmware&&t.FileName===this.selectedFirmware.FileName}percent(t){if(t.Size!==void 0&&t.Size>0&&t.Offset!==void 0)return Math.min(100,Math.round(t.Offset/t.Size*100));let o=parseInt(t.Progress,10);return isNaN(o)?0:o}speed(t){if(!t.StartTime||t.Offset===void 0)return null;let o=this.pluginNow()-t.StartTime,n=t.Offset-(t.StartOffset??0);return o>0&&n>0?n/o:null}timeLeft(t){let o=this.speed(t);return o&&t.Size!==void 0&&t.Offset!==void 0?(t.Size-t.Offset)/o:null}kilobytes(t){return((t??0)/1024).toFixed(1)}duration(t){if(t===null)return``;let o=Math.max(1,Math.round(t/60));return o<60?`${o} min`:`${Math.floor(o/60)} h ${o%60} min`}outcome(t){return Rl.includes(t.Progress)?this.translate.instant(`admin.firmware.outcome.`+t.Progress):t.Progress}outcomeClass(t){switch(t.Progress){case`Success`:return`text-bg-success`;case`Not needed`:case`Cancelled`:return`text-bg-secondary`;default:return`text-bg-danger`}}stateClass(t){switch(t.State){case`Transfer`:return`text-bg-primary`;case`Notifying`:return`text-bg-info`;case`Waiting`:return`text-bg-warning`;case`Stalled`:return`text-bg-danger`;default:return`text-bg-secondary`}}pluginNow(){return Date.now()/1e3+this.clockOffset}clearDevices(){this.devices=null,this.otherDevices=[],this.showOtherDevices=!1,this.excludedDevices=[],this.showExcludedDevices=!1,this.selected.clear()}setTransfers(t){this.requests=t?.OTAupdateRequests??[],this.finished=t?.OTAupdateFinished??[];let o=t&&!(`OTAupdateRequests`in t);this.legacyDevice=o?t.OTAupdateDevice:null,this.legacyProgress=o?t.OTAupdateProgress:null,t?.OTAupdateTime&&(this.clockOffset=t.OTAupdateTime-Date.now()/1e3);let n=this.selectedFirmware;this.devices&&n&&(this.devices=this.devices.map(s=>this.withStatus(s,n)),this.devices.filter(s=>!this.selectable(s)).forEach(s=>this.selected.delete(s.Nwkid)))}withStatus(t,o){let n=this.queriedImages(t),s=n.map(Se=>`0x`+Se.ImageType).join(`, `),x$1=n.find(Se=>this.isImageOf(Se,o));if(n.length&&!x$1)return x(w({},t),{status:`other`,imageTypes:s});let y=x$1?.CurrentFileVersion,R=this.requests.find(Se=>Se.NwkId===t.Nwkid);if(R)return x(w({},t),{status:`busy`,request:R,currentVersion:y,imageTypes:s});if(!y)return x(w({},t),{status:`unknown`,imageTypes:s});let G=parseInt(y,16),re=parseInt(o.Version,16),Pi=G<re?`update`:G===re?`uptodate`:`newer`;return x(w({},t),{status:Pi,currentVersion:y,imageTypes:s})}queriedImages(t){return t.Images?.length?t.Images:t.ImageType?[{ImageType:t.ImageType,ManufCode:``,CurrentFileVersion:t.CurrentFileVersion}]:[]}isImageOf(t,o){return parseInt(t.ImageType,16)!==parseInt(o.ImageType,16)?!1:!t.ManufCode||parseInt(t.ManufCode,16)===parseInt(o.ManufCode,16)}cancelFirmware(t){this.apiService.deleteOtaFirmware(t.NwkId).subscribe(o=>{(o?.Results??[]).forEach(n=>{let s=t.Name||n.NwkId;n.Status===`Cancelled`?this.toastr.success(this.translate.instant(`admin.firmware.result.cancelled`,{name:s})):this.toastr.warning(n.Reason,this.translate.instant(`admin.firmware.result.notcancelled`,{name:s}))}),this.subs.sink=this.apiService.getPluginhealth().subscribe(n=>this.setTransfers(n))})}reportResults(t){if(!t?.Results){this.toastr.success(this.translate.instant(`admin.firmware.notify`));return}t.Results.forEach(o=>{let s=this.devicesModal.find(x=>x.Nwkid===o.NwkId)?.DeviceName||o.NwkId;o.Status===`Queued`?this.toastr.success(this.translate.instant(`admin.firmware.result.queued`,{name:s})):this.toastr.warning(o.Reason,this.translate.instant(`admin.firmware.result.rejected`,{name:s}))})}static ɵfac=function(o){return new(o||i)(He$1(ate),He$1(oo$1),He$1(ux),He$1(Y0))};static ɵcmp=Zu({type:i,selectors:[[`app-firmware`]],standalone:!1,features:[CD],decls:99,vars:17,consts:[[`content`,``],[`cancelContent`,``],[`active`,`firmware`],[`routerLink`,`/admin/firmware/updates`,`translate`,`admin.firmware.updates.link`],[1,`row`,`g-3`],[1,`col-12`,`col-md-6`,`col-xl-2`],[1,`card`,`h-100`,`firmware-column`],[`translate`,`admin.firmware.column.brands`,1,`card-header`,`fw-bold`],[1,`card-body`,`p-0`],[1,`card-text`,`small`,`px-3`,`pt-2`,3,`innerHTML`],[1,`list-group`,`list-group-flush`],[1,`col-12`,`col-md-6`,`col-xl-3`],[1,`card-header`,`fw-bold`],[`translate`,`admin.firmware.column.firmware`],[1,`col-12`,`col-md-6`,`col-xl-4`],[`translate`,`admin.firmware.column.devices`],[1,`card-header`,`fw-bold`,`d-flex`,`justify-content-between`,`align-items-center`],[`translate`,`admin.firmware.column.transfers`],[`type`,`button`,1,`list-group-item`,`list-group-item-action`,`d-flex`,`justify-content-between`,`align-items-center`,3,`click`],[1,`badge`,`rounded-pill`,`text-bg-light`],[`translate`,`admin.firmware.nofirmware`,1,`list-group-item`,`text-muted`],[1,`fw-normal`],[`type`,`button`,1,`list-group-item`,`list-group-item-action`,3,`click`],[1,`text-break`,`small`,`fw-semibold`],[1,`small`],[1,`small`,`opacity-75`],[`translate`,`admin.firmware.select.brand`,1,`text-muted`,`p-3`,`mb-0`],[`translate`,`admin.firmware.select.firmware`,1,`text-muted`,`p-3`,`mb-0`],[1,`text-muted`,`p-3`,`mb-0`],[1,`fa`,`fa-spinner`,`fa-spin`],[1,`list-group-item`,`d-flex`,`gap-2`,`align-items-start`],[`type`,`checkbox`,1,`form-check-input`,`flex-shrink-0`,`mt-1`,3,`change`,`checked`,`disabled`],[1,`flex-grow-1`],[1,`d-block`],[1,`d-block`,`small`],[1,`me-1`],[`translate`,`admin.firmware.device.update`,1,`badge`,`text-bg-success`],[`translate`,`admin.firmware.device.uptodate`,1,`badge`,`text-bg-secondary`],[`translate`,`admin.firmware.device.newer`,1,`badge`,`text-bg-warning`],[1,`badge`,`text-bg-primary`],[1,`ms-1`,`text-break`],[`translate`,`admin.firmware.device.unknown`,1,`badge`,`text-bg-light`,`border`],[`translate`,`admin.firmware.nodevice`,1,`text-muted`,`p-3`,`mb-0`],[`type`,`button`,1,`list-group-item`,`list-group-item-action`,`small`,`text-muted`,3,`click`],[1,`fa`,`me-1`,3,`ngClass`],[1,`list-group-item`,`small`,`text-muted`],[1,`card-footer`,`d-flex`,`justify-content-between`,`align-items-center`,`text-body`],[1,`form-check`,`mb-0`],[`type`,`checkbox`,`id`,`force`,1,`form-check-input`,3,`change`,`checked`],[`for`,`force`,`translate`,`admin.firmware.force`,1,`form-check-label`],[1,`btn`,`btn-primary`,3,`click`,`disabled`],[1,`fw-normal`,`small`],[`role`,`button`,`tabindex`,`0`,1,`list-group-item`,`list-group-item-action`,3,`click`,`keydown.enter`],[1,`d-flex`,`justify-content-between`,`align-items-start`],[1,`text-truncate`],[1,`d-flex`,`align-items-center`,`ms-2`],[`type`,`button`,1,`btn`,`btn-sm`,`btn-link`,`text-danger`,`p-0`,`ms-2`,3,`click`,`title`],[1,`fa`,`fa-xmark`],[1,`small`,`text-truncate`,`opacity-75`],[1,`small`,`mt-1`],[1,`badge`,3,`ngClass`],[1,`ms-1`],[`role`,`progressbar`,`aria-valuemin`,`0`,`aria-valuemax`,`100`,1,`progress`,`mt-1`],[1,`progress-bar`],[1,`list-group-item`,`small`],[`translate`,`admin.firmware.transfers.empty`,1,`text-muted`,`p-3`,`mb-0`],[`translate`,`admin.firmware.transfers.finished`,1,`small`,`fw-bold`,`px-3`,`pt-3`,`pb-1`],[1,`d-flex`,`justify-content-between`],[1,`badge`,`ms-2`,3,`ngClass`],[1,`text-truncate`,`opacity-75`],[1,`modal-header`],[`id`,`modal-basic-title`,`translate`,`admin.firmware.confirm.title`,1,`modal-title`],[`type`,`button`,`aria-label`,`Close`,1,`btn-close`,3,`click`],[1,`modal-body`],[1,`mt-2`],[1,`mb-0`],[1,`modal-footer`],[`type`,`button`,`translate`,`admin.firmware.alert.ok`,1,`btn`,`btn-primary`,3,`click`],[`type`,`button`,`translate`,`admin.firmware.alert.cancel`,1,`btn`,`btn-outline-dark`,3,`click`],[`translate`,`admin.firmware.force`,1,`mt-2`,`text-warning`],[`id`,`modal-cancel-title`,`translate`,`admin.firmware.cancel.title`,1,`modal-title`],[`translate`,`admin.firmware.cancel.again`,1,`mt-2`,`small`,`text-muted`],[`type`,`button`,`translate`,`admin.firmware.cancel.ok`,1,`btn`,`btn-danger`,3,`click`],[`type`,`button`,`translate`,`admin.firmware.cancel.keep`,1,`btn`,`btn-outline-dark`,3,`click`],[`translate`,`admin.firmware.cancel.transfer`,1,`mt-2`]],template:function(o,n){o&1&&(Ju(0,`app-admin-tabs`,2),eI(1,`

`),Ru(2,`app-firmware-warning`),eI(3,`
  `),Ju(4,`a`,3),eI(5,`
`),Rv(),eI(6,`

`),Ru(7,`div`,4),eI(8,`
  `),eI(9,`
  `),Ru(10,`div`,5),eI(11,`
    `),Ru(12,`div`,6),eI(13,`
      `),Ju(14,`div`,7),eI(15,`
      `),Ru(16,`div`,8),eI(17,`
        `),Ju(18,`p`,9),cL(19,`translate`),eI(20,`
        `),Ru(21,`div`,10),eI(22,`
          `),PD(23,Jr,7,4,null,null,nz,!1,Qr,3,0),Rv(),eI(26,`
      `),Rv(),eI(27,`
    `),Rv(),eI(28,`
  `),Rv(),eI(29,`

  `),eI(30,`
  `),Ru(31,`div`,11),eI(32,`
    `),Ru(33,`div`,6),eI(34,`
      `),Ru(35,`div`,12),eI(36,`
        `),Ju(37,`span`,13),eI(38,`
        `),xD(39,Yr,4,1),Rv(),eI(40,`
      `),Ru(41,`div`,8),eI(42,`
        `),xD(43,Xr,6,0)(44,el,3,0),Rv(),eI(45,`
    `),Rv(),eI(46,`
  `),Rv(),eI(47,`

  `),eI(48,`
  `),Ru(49,`div`,14),eI(50,`
    `),Ru(51,`div`,6),eI(52,`
      `),Ru(53,`div`,12),eI(54,`
        `),Ju(55,`span`,15),eI(56,`
        `),xD(57,tl,6,6),Rv(),eI(58,`
      `),Ru(59,`div`,8),eI(60,`
        `),xD(61,il,3,0)(62,nl,4,0)(63,vl,9,3),Rv(),eI(64,`
      `),xD(65,hl,15,8),Rv(),eI(66,`
  `),Rv(),eI(67,`

  `),eI(68,`
  `),Ru(69,`div`,11),eI(70,`
    `),Ru(71,`div`,6),eI(72,`
      `),Ru(73,`div`,16),eI(74,`
        `),Ju(75,`span`,17),eI(76,`
        `),xD(77,bl,5,7),Rv(),eI(78,`
      `),Ru(79,`div`,8),eI(80,`
        `),Ru(81,`div`,10),eI(82,`
          `),PD(83,Pl,35,17,null,null,Zr),xD(85,Il,4,2),xD(86,kl,3,0),Rv(),eI(87,`
        `),xD(88,Ol,8,0),Rv(),eI(89,`
    `),Rv(),eI(90,`
  `),Rv(),eI(91,`

  `),ID(92,Fl,36,12,`ng-template`,null,0,hL),eI(94,`

  `),ID(95,Al,28,7,`ng-template`,null,1,hL),eI(97,`
`),Rv(),eI(98,`
`)),o&2&&(NC(18),Pv(`innerHTML`,uL(19,15,`admin.firmware.subtitle`),qR),NC(5),RD(n.brands),NC(16),MD(n.selectedBrand?39:-1),NC(4),MD(n.selectedBrand?43:44),NC(14),MD(n.selectedFirmware?57:-1),NC(4),MD(n.selectedFirmware?n.devices?63:62:61),NC(4),MD(n.selectedFirmware?65:-1),NC(4),WD(`order-first`,n.busy)(`order-md-0`,n.busy),NC(8),MD(n.requests.length?77:-1),NC(6),RD(n.requests),NC(2),MD(n.legacyDevice?85:-1),NC(),MD(!n.requests.length&&!n.legacyDevice?86:-1),NC(2),MD(n.finished.length?88:-1))},dependencies:[kh,E1,JJ,me,Je,M1,O1,N1,e9],styles:[`@media(width>=768px){.firmware-column[_ngcontent-%COMP%]{max-height:calc(100vh - 10rem)}.firmware-column[_ngcontent-%COMP%]   .card-body[_ngcontent-%COMP%]{min-height:0;overflow-y:auto}}`],changeDetection:1})}return i})();var Ll=(i,d)=>d.nwkid+d.type;function jl(i,d){i&1&&(eI(0,`
      `),Ru(1,`p`,11),Ju(2,`i`,12),Rv(),eI(3,`
    `))}function Wl(i,d){i&1&&(eI(0,`
      `),Ju(1,`p`,13),eI(2,`
    `))}function zl(i,d){if(i&1&&(eI(0,`
                      `),Ru(1,`a`,30),Ju(2,`i`,31),eI(3),cL(4,`translate`),Rv(),eI(5,`
                    `)),i&2){let t=LD(2).$implicit;NC(),Pv(`href`,t.url,JE)(`title`,t.url),NC(2),jv(uL(4,3,`admin.firmware.updates.download`))}}function Gl(i,d){i&1&&(eI(0,`
                      `),Ru(1,`button`,32),cL(2,`translate`),eI(3,`
                        `),Ju(4,`i`,31),eI(5),cL(6,`translate`),Rv(),eI(7,`
                    `)),i&2&&(NC(),Pv(`title`,uL(2,2,`admin.firmware.updates.accept.first`)),NC(4),Bv(``,uL(6,4,`admin.firmware.updates.download`),`
                      `))}function $l(i,d){if(i&1&&(eI(0,`
                    `),xD(1,zl,6,5)(2,Gl,8,6),Ru(3,`div`,29),eI(4),Rv(),eI(5,`
                  `)),i&2){let t=LD().$implicit,o=LD(2);NC(),MD(o.accepted?1:2),NC(3),jv(t.file)}}function ql(i,d){i&1&&(eI(0,`
                    `),Ju(1,`span`,33),eI(2,`
                  `))}function Zl(i,d){if(i&1&&(eI(0,`
              `),Ru(1,`tr`),eI(2,`
                `),Ru(3,`td`),eI(4,`
                  `),Ru(5,`div`,22),eI(6),Rv(),eI(7,`
                  `),Ru(8,`div`,23),eI(9,`
                    `),Ru(10,`span`,24),eI(11),Rv(),eI(12),Rv(),eI(13,`
                `),Rv(),eI(14,`
                `),Ru(15,`td`,25),eI(16),Rv(),eI(17,`
                `),Ru(18,`td`,26),eI(19),Rv(),eI(20,`
                `),Ru(21,`td`,27),eI(22),Rv(),eI(23,`
                `),Ru(24,`td`,28),eI(25),Rv(),eI(26,`
                `),Ru(27,`td`),eI(28,`
                  `),xD(29,$l,6,2)(30,ql,3,0),Rv(),eI(31,`
              `),Rv(),eI(32,`
            `)),i&2){let t=d.$implicit;NC(6),jv(t.name),NC(5),Bv(``,t.manufacturer,` · `),NC(),nI(``,t.model,` · `,t.nwkid,`
                  `),NC(4),jv(t.manufacturer),NC(3),jv(t.type),NC(3),jv(t.installed),NC(3),jv(t.newest),NC(4),MD(t.url?29:30)}}function Hl(i,d){if(i&1&&(eI(0,`
      `),Ru(1,`div`,14),eI(2,`
        `),Ru(3,`table`,15),eI(4,`
          `),Ru(5,`thead`),eI(6,`
            `),Ru(7,`tr`),eI(8,`
              `),Ju(9,`th`,16),eI(10,`
              `),Ju(11,`th`,17),eI(12,`
              `),Ju(13,`th`,18),eI(14,`
              `),Ju(15,`th`,19),eI(16,`
              `),Ju(17,`th`,20),eI(18,`
              `),Ju(19,`th`,21),eI(20,`
            `),Rv(),eI(21,`
          `),Rv(),eI(22,`
          `),Ru(23,`tbody`),eI(24,`
            `),PD(25,Zl,33,9,null,null,Ll),Rv(),eI(27,`
        `),Rv(),eI(28,`
      `),Rv(),eI(29,`
    `)),i&2){let t=LD();NC(25),RD(t.rows)}}function yi(i){return/^\d+$/.test(i??``)?`0x`+Number(i).toString(16).toUpperCase().padStart(8,`0`):i||`—`}function Ul(i){let d=typeof i==`number`?i:/^\d+$/.test(String(i))?Number(i):NaN;return Number.isNaN(d)?String(i):`0x`+d.toString(16).toUpperCase().padStart(4,`0`)}var Ei=(()=>{class i extends p{apiService;rows=[];loading=!0;accepted=!1;constructor(t){super(),this.apiService=t}ngOnInit(){this.subs.sink=this.apiService.getOtaFirmwareAvailable().subscribe({next:t=>{this.rows=o$1(t).map(o=>this.row(o)).sort((o,n)=>o.manufacturer.localeCompare(n.manufacturer)||o.name.localeCompare(n.name)),this.loading=!1},error:()=>this.loading=!1})}row(t){let o=p$1(t.url)?t.url:void 0;return{name:t.zdevicename||t.nwkid,nwkid:t.nwkid,model:t.model&&t.model!==`Unknown`?t.model:`—`,manufacturer:t.manufacturername&&t.manufacturername!==`Unknown`?t.manufacturername:`—`,type:Ul(t.fwtype),installed:yi(t.currentversion),newest:yi(t.newestversion),url:o,file:o?decodeURIComponent(o.split(`?`)[0].split(`/`).pop()||``):void 0}}static ɵfac=function(o){return new(o||i)(He$1(ate))};static ɵcmp=Zu({type:i,selectors:[[`app-firmware-updates`]],standalone:!1,features:[CD],decls:33,vars:5,consts:[[`active`,`firmware`],[`translate`,`admin.firmware.updates`,1,`h4`,`mb-1`],[`translate`,`admin.firmware.updates.subtitle`,1,`text-muted`,`mb-3`],[1,`form-check`],[`type`,`checkbox`,`id`,`firmware-accept`,1,`form-check-input`,3,`ngModelChange`,`ngModel`],[`for`,`firmware-accept`,`translate`,`admin.firmware.warning.accept`,1,`form-check-label`,`fw-bold`],[1,`card`,`mb-3`],[`translate`,`admin.firmware.updates.howto.title`,1,`card-header`,`fw-bold`],[1,`card-body`,`small`,3,`innerHTML`],[1,`card`],[1,`card-body`,`p-0`],[1,`text-muted`,`p-3`,`mb-0`],[`aria-hidden`,`true`,1,`fas`,`fa-spinner`,`fa-spin`,`me-2`],[`translate`,`admin.firmware.updates.none`,1,`text-muted`,`p-3`,`mb-0`],[1,`table-responsive`],[1,`table`,`table-sm`,`table-hover`,`align-middle`,`mb-0`],[`scope`,`col`,`translate`,`admin.firmware.updates.col.device`],[`scope`,`col`,`translate`,`admin.firmware.updates.col.manufacturer`,1,`d-none`,`d-lg-table-cell`],[`scope`,`col`,`translate`,`admin.firmware.updates.col.type`,1,`d-none`,`d-md-table-cell`],[`scope`,`col`,`translate`,`admin.firmware.updates.col.installed`,1,`d-none`,`d-sm-table-cell`],[`scope`,`col`,`translate`,`admin.firmware.updates.col.newest`],[`scope`,`col`,`translate`,`admin.firmware.updates.col.download`],[1,`fw-semibold`],[1,`small`,`text-muted`],[1,`d-lg-none`],[1,`d-none`,`d-lg-table-cell`],[1,`font-monospace`,`d-none`,`d-md-table-cell`],[1,`font-monospace`,`d-none`,`d-sm-table-cell`],[1,`font-monospace`,`fw-semibold`],[1,`small`,`text-muted`,`text-break`,`file-name`],[`target`,`_blank`,`rel`,`noopener noreferrer`,1,`btn`,`btn-sm`,`btn-outline-primary`,3,`href`,`title`],[`aria-hidden`,`true`,1,`fas`,`fa-download`,`me-1`],[`type`,`button`,`disabled`,``,1,`btn`,`btn-sm`,`btn-outline-secondary`,3,`title`],[`translate`,`admin.firmware.updates.nourl`,1,`text-muted`,`small`]],template:function(o,n){o&1&&(Ju(0,`app-admin-tabs`,0),eI(1,`

`),Ju(2,`h1`,1),eI(3,`
`),Ju(4,`p`,2),eI(5,`

`),Ru(6,`app-firmware-warning`),eI(7,`
  `),Ru(8,`div`,3),eI(9,`
    `),Ru(10,`input`,4),_O(),lI(`ngModelChange`,function(x){return Vz(n.accepted,x)||(n.accepted=x),x}),Rv(),eI(11,`
    `),Ju(12,`label`,5),eI(13,`
  `),Rv(),eI(14,`
`),Rv(),eI(15,`

`),Ru(16,`div`,6),eI(17,`
  `),Ju(18,`div`,7),eI(19,`
  `),Ju(20,`div`,8),cL(21,`translate`),eI(22,`
`),Rv(),eI(23,`

`),Ru(24,`div`,9),eI(25,`
  `),Ru(26,`div`,10),eI(27,`
    `),xD(28,jl,4,0)(29,Wl,3,0)(30,Hl,30,0),Rv(),eI(31,`
`),Rv(),eI(32,`
`)),o&2&&(NC(10),sI(`ngModel`,n.accepted),LO(),NC(10),Pv(`innerHTML`,uL(21,3,`admin.firmware.updates.howto`),qR),NC(8),MD(n.loading?28:n.rows.length?30:29))},dependencies:[zg,Zo$1,bo$1,JJ,me,Je,e9],styles:[`.file-name[_ngcontent-%COMP%]{max-width:22rem}`],changeDetection:1})}return i})();var Jl=[{path:``,component:li,data:{title:`admin`}},{path:`firmware`,component:Si,data:{title:`admin.firmware`}},{path:`command`,component:Ci,data:{title:`tools.command`}},{path:`binding`,component:ui,data:{title:`tools.tabs.bindrep`}},{path:`firmware/updates`,component:Ei,data:{title:`admin.firmware.updates`}}];var Ti=(()=>{class i{static ɵfac=function(o){return new(o||i)};static ɵmod=mi$1({type:i});static ɵinj=Gn({imports:[by.forChild(Jl),by]})}return i})();var xs=(()=>{class i{static ɵfac=function(o){return new(o||i)};static ɵmod=mi$1({type:i});static ɵinj=Gn({imports:[Ti,bR]})}return i})();export{xs as AdminModule};
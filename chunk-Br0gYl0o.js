import{$ as mD,$r as uL,An as Ru,Ar as nL,B as bR,Bn as X,Bt as CD,C as Cf,Cn as PD,Cr as jv,Dn as Qu,Dr as mi$1,Er as lz,Et as $,Fn as Vz,Ft as Be,J as hD,Jn as Zz,Jr as sI,Kn as Zk,Kr as rn$1,L as Zo,Ln as WD,Mr as np,Mt as Az,Ot as $k,Rr as oo,Rt as Bv,T as Ef,Tr as lI,U as bo,V as bf,Xn as _O,Xr as tL,Yt as He,Z as kn$1,_r as hn$1,ai as xD,at as wp,cn as Ls,cr as e9,dn as MD,dr as eo,ei as ux,er as ate,fr as ge$1,gn as NC,h as s,hn as N1,in as Jz,jn as Rv,jt as At$1,kn as RD,kr as nI,lr as eI,mi as x,mt as R$1,nn as JJ,nr as cL,on as LD,ot as zg,p as o,pi as w,pn as Mi$1,q as ff,qn as Zu,qt as Gn$1,rn as Ju,rt as rD,sn as LO,t as p,tr as by,ur as eL,wn as Pv,wr as kh,zr as pL}from"./main-UFTAEA3H.js";var Ee=`z4d.group.folded.`;var xt=[`NAME_REQUIRED`,`NAME_INVALID`,`NAME_DUPLICATE`,`TRANSITION_INVALID`,`COMMENT_INVALID`,`MEMBERS_INVALID`,`GROUP_NOT_FOUND`,`SCENE_NOT_FOUND`,`GROUP_NOT_ALLOWED`,`NO_CAPABLE_MEMBER`,`SCENE_ID_EXHAUSTED`,`SCENE_ID_INVALID`,`SCENE_ID_IN_USE`,`SCENE_ID_CHECK_RUNNING`,`COORDINATOR_BUSY`];function xe(n){try{return localStorage.getItem(Ee+n)===`1`}catch(d){return!1}}function ge(n,d){try{d?localStorage.setItem(Ee+n,`1`):localStorage.removeItem(Ee+n)}catch(t){}}function re(n){return n.synced<n.native}function Ce(n){return n.members.some(d=>d.status===`pending`)}function fe(n){return Ce(n)?`secondary`:re(n)?`warning`:`success`}function he(n){return!!n.scan?.running||n.scenes.some(Ce)}function le(n,d){let t=n?.error?.error;return xt.includes(t)?d.instant(`group.scenes.error.`+t):n?.status+` `+n?.statusText}function R(n,d){return`${n}-${d}`}function be(n,d){let t=d.get(R(n.ieee,n.endpoint));return t?.widgets.join(` · `)||n.name||t?.deviceName||n.ieee}function gt(n,d){return this.key(d)}function Ct(n,d){if(n&1){let t=lz();eI(0,`
        `),Ru(1,`label`,3),eI(2,`
          `),Ru(3,`input`,4),np(`change`,function(){let l=$k(t).$implicit,m=LD(2);return Zk(m.toggle(l))}),Rv(),eI(4,`
          `),Ru(5,`span`,5),eI(6),Ru(7,`span`,6),eI(8),Rv(),eI(9,`
          `),Rv(),eI(10,`
        `),Rv(),eI(11,`
      `)}if(n&2){let t=d.$implicit,o=LD(2);NC(3),Pv(`checked`,!o.leftOut.has(o.key(t))),NC(3),Bv(`
            `,o.label(t),`
            `),NC(2),jv(t.endpoint)}}function ft(n,d){if(n&1&&(eI(0,`
      `),Ru(1,`span`,7),eI(2),Rv(),eI(3,`
    `)),n&2){let t=LD(2);NC(2),jv(t.hint)}}function ht(n,d){if(n&1&&(eI(0,`
  `),Ru(1,`fieldset`,0),eI(2,`
    `),Ru(3,`legend`,1),eI(4),cL(5,`translate`),Rv(),eI(6,`
    `),Ru(7,`div`,2),eI(8,`
      `),PD(9,Ct,12,3,null,null,gt,!0),Rv(),eI(11,`
    `),xD(12,ft,4,1),Rv(),eI(13,`
`)),n&2){let t=LD();NC(4),jv(uL(5,2,`group.scenes.devices`)),NC(5),RD(t.devices),NC(3),MD(t.hint?12:-1)}}var Qe=(()=>{class n{devices=[];leftOut=/* @__PURE__ */ new Set;endpoints=/* @__PURE__ */ new Map;hint=``;key(t){return R(t.ieee,t.endpoint)}label(t){return be(t,this.endpoints)}toggle(t){let o=this.key(t);this.leftOut.delete(o)||this.leftOut.add(o)}static ɵfac=function(o){return new(o||n)};static ɵcmp=Zu({type:n,selectors:[[`app-scene-device-picker`]],inputs:{devices:`devices`,leftOut:`leftOut`,endpoints:`endpoints`,hint:`hint`},standalone:!1,decls:1,vars:1,consts:[[1,`scene-devices`],[1,`form-label`,`small`,`mb-1`],[1,`scene-device-list`],[1,`form-check`,`mb-0`],[`type`,`checkbox`,1,`form-check-input`,3,`change`,`checked`],[1,`form-check-label`],[1,`hint`,`font-monospace`],[1,`hint`]],template:function(o,l){o&1&&xD(0,ht,14,4),o&2&&MD(l.devices.length>1?0:-1)},dependencies:[e9],styles:[`.hint[_ngcontent-%COMP%]{display:block;font-size:.8125rem;font-weight:400;color:var(--%NS%bs-secondary-color)}.card-title[_ngcontent-%COMP%]{font-size:1rem;font-weight:600}.group-layout[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:1rem;align-items:flex-start}.group-list[_ngcontent-%COMP%]{flex:1 1 18rem;max-width:100%;overflow:hidden}.group-editor[_ngcontent-%COMP%]{flex:999 1 34rem;min-width:0}.list-head[_ngcontent-%COMP%]{display:flex;gap:.5rem;align-items:center;justify-content:space-between;padding:.75rem 1rem;border-bottom:1px solid var(--%NS%bs-border-color-translucent)}.list-search[_ngcontent-%COMP%]{padding:.625rem 1rem;border-bottom:1px solid var(--%NS%bs-border-color-translucent)}.group-item[_ngcontent-%COMP%]{display:flex;gap:.75rem;align-items:center;justify-content:space-between;width:100%;padding:.625rem 1rem;font:inherit;color:var(--%NS%bs-body-color);text-align:left;background:none;border:0;border-bottom:1px solid var(--%NS%bs-border-color-translucent)}.group-item[_ngcontent-%COMP%]:hover{background-color:var(--%NS%bs-tertiary-bg)}.group-item.active[_ngcontent-%COMP%]{background-color:var(--%NS%bs-primary-bg-subtle);box-shadow:inset 3px 0 0 var(--%NS%bs-primary)}.min-w-0[_ngcontent-%COMP%]{min-width:0}.editor-head[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.75rem 1rem;align-items:flex-end;padding:1rem;border-bottom:1px solid var(--%NS%bs-border-color-translucent)}.editor-head[_ngcontent-%COMP%]   .name-input[_ngcontent-%COMP%]{max-width:24rem}.facts[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem 2.5rem;margin:0;padding:.75rem 1rem;border-bottom:1px solid var(--%NS%bs-border-color-translucent)}.facts[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%]{font-size:.75rem;font-weight:400;color:var(--%NS%bs-secondary-color)}.facts[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%]{margin:0;font-weight:600}.editor-section[_ngcontent-%COMP%]{padding:1rem;border-bottom:1px solid var(--%NS%bs-border-color-translucent)}.section-title[_ngcontent-%COMP%]{display:flex;gap:.5rem;align-items:baseline;justify-content:space-between;margin-bottom:.5rem}.section-title.folded[_ngcontent-%COMP%]{margin-bottom:0}.section-toggle[_ngcontent-%COMP%]{display:inline-flex;gap:.5rem;align-items:baseline;padding:0;font:inherit;color:inherit;cursor:pointer;background:none;border:0}.section-toggle[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{width:.75rem;font-size:.75rem;color:var(--%NS%bs-secondary-color)}.scene-devices[_ngcontent-%COMP%]{flex:1 1 100%;min-width:0;margin:0}.scene-device-list[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.25rem 1.25rem}.scene-device-list[_ngcontent-%COMP%]   .hint[_ngcontent-%COMP%]{display:inline}`],changeDetection:1})}return n})();var Ie=n=>({date:n});var et=(n,d)=>d.ieee+d.endpoint;function St(n,d){if(n&1&&(eI(0),cL(1,`date`),cL(2,`translate`)),n&2){let t=LD();Bv(`
    `,pL(2,4,`group.scenes.info.recalled`,eL(7,Ie,pL(1,1,t.scene.lastRecalled*1e3,`dd/MM/yyyy HH:mm`))),`
  `)}}function wt(n,d){n&1&&(eI(0),cL(1,`translate`)),n&2&&Bv(`
    `,uL(1,1,`group.scenes.info.neverrecalled`),`
  `)}function yt(n,d){n&1&&(eI(0,`
              `),Ru(1,`span`,9),eI(2),cL(3,`translate`),Rv(),eI(4,`
            `)),n&2&&(NC(2),jv(uL(3,1,`group.scenes.status.direct`)))}function Et(n,d){if(n&1&&(eI(0,`
              `),Ru(1,`span`,10),eI(2),Rv(),eI(3,`
            `)),n&2){let t=LD().$implicit,o=LD();NC(2),jv(o.problem(t))}}function It(n,d){if(n&1&&(eI(0,`
              `),Ru(1,`span`),eI(2),cL(3,`translate`),Rv(),eI(4,`
            `)),n&2){let t=LD().$implicit;NC(),Az(Zz(`badge rounded-pill health-`,t.status===`synced`?`success`:`secondary`)),NC(),Bv(`
                `,uL(3,4,`group.scenes.status.`+t.status),`
              `)}}function Mt(n,d){if(n&1&&(eI(0),cL(1,`date`)),n&2){let t=LD().$implicit;Bv(`
              `,pL(1,1,t.lastCheck*1e3,`dd/MM HH:mm`),`
            `)}}function kt(n,d){if(n&1&&eI(0),n&2){let t=d;nI(`
              `,t.used,` / `,t.total??`?`,`
            `)}}function Ot(n,d){if(n&1&&(eI(0,`
              `),Ru(1,`span`),eI(2),cL(3,`healthLabel`),cL(4,`translate`),Rv(),eI(5,`
            `)),n&2){let t=d,o=LD(2);NC(),Az(Zz(`badge rounded-pill health-`,o.healthTone(t))),NC(),jv(uL(4,6,uL(3,4,t)))}}function Tt(n,d){if(n&1&&(eI(0,`
        `),Ru(1,`tr`),eI(2,`
          `),Ru(3,`td`),eI(4),Rv(),eI(5,`
          `),Ru(6,`td`),eI(7),Ru(8,`span`,4),eI(9),Rv(),eI(10,`
          `),Rv(),eI(11,`
          `),Ru(12,`td`,5),eI(13),Rv(),eI(14,`
          `),Ru(15,`td`,6),eI(16),Rv(),eI(17,`
          `),Ru(18,`td`),eI(19,`
            `),xD(20,yt,5,3)(21,Et,4,1)(22,It,5,6),Rv(),eI(23,`
          `),Ru(24,`td`,7),eI(25,`
            `),xD(26,Mt,2,4),Rv(),eI(27,`
          `),Ru(28,`td`,8),cL(29,`translate`),eI(30,`
            `),xD(31,kt,1,2),Rv(),eI(32,`
          `),Ru(33,`td`),eI(34,`
            `),xD(35,Ot,6,8),Rv(),eI(36,`
        `),Rv(),eI(37,`
      `)),n&2){let t,o,l=d.$implicit,m=LD();NC(4),jv(m.label(l)),NC(3),Bv(`
            `,m.endpoint(l)?.model||l.name,`
            `),NC(2),jv(l.nwkId),NC(4),jv(l.endpoint),NC(3),jv(m.state(l)),NC(4),MD(l.capability===`fallback`?20:l.status===`failed`?21:22),NC(6),MD(l.lastCheck?26:-1),NC(2),Pv(`title`,uL(29,10,`group.scenes.slots.hint`)),NC(3),MD((t=l.sceneSlots)?31:-1,t),NC(4),MD((o=m.endpoint(l)?.health)?35:-1,o)}}function Nt(n,d){if(n&1&&(eI(0,`
              `),Ru(1,`span`),eI(2),cL(3,`healthLabel`),cL(4,`translate`),Rv(),eI(5,`
            `)),n&2){let t=d,o=LD(2);NC(),Az(Zz(`badge rounded-pill health-`,o.healthTone(t))),NC(),jv(uL(4,6,uL(3,4,t)))}}function Pt(n,d){if(n&1&&(eI(0,`
        `),Ru(1,`tr`),eI(2,`
          `),Ru(3,`td`),eI(4),Rv(),eI(5,`
          `),Ru(6,`td`),eI(7),Rv(),eI(8,`
          `),Ru(9,`td`,5),eI(10),Rv(),eI(11,`
          `),Ru(12,`td`,11),eI(13,`
            `),Ru(14,`span`,9),eI(15),cL(16,`translate`),Rv(),eI(17,`
          `),Rv(),eI(18,`
          `),Ru(19,`td`),eI(20,`
            `),xD(21,Nt,6,8),Rv(),eI(22,`
        `),Rv(),eI(23,`
      `)),n&2){let t,o=d.$implicit,l=LD();NC(4),jv(l.label(o)),NC(3),jv(l.endpoint(o)?.model||o.name),NC(3),jv(o.endpoint),NC(5),jv(uL(16,5,`group.scenes.missing`)),NC(6),MD((t=l.endpoint(o)?.health)?21:-1,t)}}function Gt(n,d){n&1&&(eI(0,`
  `),Ru(1,`p`,12),eI(2),cL(3,`translate`),Rv(),eI(4,`
`)),n&2&&(NC(2),jv(uL(3,1,`group.scenes.state.hint`)))}var Bt=[`timeout`,`interrupted`,`absent`,`89`];var Se=(()=>{class n{translate;scene;endpoints=/* @__PURE__ */ new Map;showHint=!0;healthTone=hD;constructor(t){this.translate=t}endpoint(t){return this.endpoints.get(R(t.ieee,t.endpoint))}label(t){return be(t,this.endpoints)}problem(t){return t.status!==`failed`?null:Bt.includes(t.error??``)?this.translate.instant(`group.scenes.failed.`+t.error):this.translate.instant(`group.scenes.failed.code`,{code:t.error})}state(t){let o=t.snapshot;return o&&(o.lift!==void 0||o.tilt!==void 0)?this.position(o):!o||o.onOff===null&&o.level===null?this.translate.instant(t.capability===`fallback`?`group.scenes.direct.unknown`:`group.scenes.state.unknown`):o.onOff===0?this.translate.instant(`group.scenes.direct.off`):o.level===null?this.translate.instant(`group.scenes.direct.on`):this.translate.instant(`group.scenes.direct.level`,{percent:Math.round(o.level*100/254)})}position(t){return[t.lift!==void 0?[`group.scenes.direct.lift`,t.lift]:null,t.tilt!==void 0?[`group.scenes.direct.tilt`,t.tilt]:null].filter(m=>m!==null).map(([m,S])=>this.translate.instant(m,{percent:S})).join(` · `)}static ɵfac=function(o){return new(o||n)(He(oo))};static ɵcmp=Zu({type:n,selectors:[[`app-scene-members`]],inputs:{scene:`scene`,endpoints:`endpoints`,showHint:`showHint`},standalone:!1,decls:62,vars:47,consts:[[1,`hint`,`mb-1`],[1,`table-responsive`],[1,`table`,`table-sm`,`align-middle`,`mb-1`],[3,`title`],[1,`hint`,`font-monospace`],[1,`font-monospace`],[1,`state`],[1,`text-nowrap`],[1,`text-nowrap`,3,`title`],[1,`hint`],[1,`badge`,`rounded-pill`,`health-warning`],[`colspan`,`4`],[1,`hint`,`mb-0`]],template:function(o,l){o&1&&(Ru(0,`p`,0),eI(1),cL(2,`date`),cL(3,`translate`),cL(4,`date`),cL(5,`translate`),xD(6,St,3,9)(7,wt,2,3),Rv(),eI(8,`

`),Ru(9,`div`,1),eI(10,`
  `),Ru(11,`table`,2),eI(12,`
    `),Ru(13,`thead`),eI(14,`
      `),Ru(15,`tr`),eI(16,`
        `),Ru(17,`th`),eI(18),cL(19,`translate`),Rv(),eI(20,`
        `),Ru(21,`th`),eI(22),cL(23,`translate`),Rv(),eI(24,`
        `),Ru(25,`th`),eI(26),cL(27,`translate`),Rv(),eI(28,`
        `),Ru(29,`th`),eI(30),cL(31,`translate`),Rv(),eI(32,`
        `),Ru(33,`th`),eI(34),cL(35,`translate`),Rv(),eI(36,`
        `),Ru(37,`th`),eI(38),cL(39,`translate`),Rv(),eI(40,`
        `),Ru(41,`th`,3),cL(42,`translate`),eI(43),cL(44,`translate`),Rv(),eI(45,`
        `),Ru(46,`th`),eI(47),cL(48,`translate`),Rv(),eI(49,`
      `),Rv(),eI(50,`
    `),Rv(),eI(51,`
    `),Ru(52,`tbody`),eI(53,`
      `),PD(54,Tt,38,12,null,null,et),PD(56,Pt,24,7,null,null,et),Rv(),eI(58,`
  `),Rv(),eI(59,`
`),Rv(),eI(60,`
`),xD(61,Gt,5,3)),o&2&&(NC(),nI(`
  `,pL(3,16,l.scene.discovered?`group.scenes.info.found`:`group.scenes.info.created`,eL(43,Ie,pL(2,13,l.scene.createdAt*1e3,`dd/MM/yyyy HH:mm`))),`
  \xB7
  `,pL(5,22,`group.scenes.info.changed`,eL(45,Ie,pL(4,19,l.scene.updatedAt*1e3,`dd/MM/yyyy HH:mm`))),`
  \xB7
  `),NC(5),MD(l.scene.lastRecalled?6:7),NC(12),jv(uL(19,25,`group.page.col.widget`)),NC(4),jv(uL(23,27,`group.page.col.device`)),NC(4),jv(uL(27,29,`group.page.col.ep`)),NC(4),jv(uL(31,31,`group.scenes.col.state`)),NC(4),jv(uL(35,33,`group.scenes.col.status`)),NC(4),jv(uL(39,35,`group.scenes.col.check`)),NC(3),Pv(`title`,uL(42,37,`group.scenes.slots.hint`)),NC(2),jv(uL(44,39,`group.scenes.col.slots`)),NC(4),jv(uL(48,41,`group.page.col.health`)),NC(7),RD(l.scene.members),NC(2),RD(l.scene.missing),NC(5),MD(l.showHint?61:-1))},dependencies:[N1,e9,mD],styles:[`.hint[_ngcontent-%COMP%]{display:block;font-size:.8125rem;font-weight:400;color:var(--%NS%bs-secondary-color)}.state[_ngcontent-%COMP%]:first-letter{text-transform:uppercase}table[_ngcontent-%COMP%], td[_ngcontent-%COMP%], th[_ngcontent-%COMP%]{background-color:transparent}`],changeDetection:1})}return n})();var Oe=n=>({count:n});var Te=n=>({name:n});var Vt=(n,d)=>({found:n,members:d});var at=n=>({names:n});var Ft=(n,d)=>({id:n,name:d});var Dt=(n,d,t)=>({id:n,name:d,reason:t});var At=n=>({id:n});var Lt=(n,d)=>d.sceneId;function Rt(n,d){n&1&&(eI(0,`
                `),Ju(1,`i`,9),eI(2,`
              `))}function Wt(n,d){if(n&1){let t=lz();eI(0,`
            `),Ru(1,`button`,8),cL(2,`translate`),np(`click`,function(){$k(t);let l=LD(3);return Zk(l.scan())}),eI(3,`
              `),xD(4,Rt,3,0),eI(5),cL(6,`translate`),Rv(),eI(7,`
          `)}if(n&2){let t=LD(3);NC(),Pv(`title`,uL(2,4,`group.scenes.scan.hint`))(`disabled`,t.busy||t.scanning),NC(3),MD(t.scanning?4:-1),NC(),Bv(`
              `,uL(6,6,t.scanning?`group.scenes.scan.running`:`group.scenes.scan`),`
            `)}}function jt(n,d){if(n&1&&(eI(0,`
        `),Ru(1,`span`,6),eI(2,`
          `),Ru(3,`span`,7),eI(4),cL(5,`translate`),Rv(),eI(6,`
          `),xD(7,Wt,8,8),Rv(),eI(8,`
      `)),n&2){let t=LD(2);NC(4),jv(pL(5,2,`group.scenes.count`,eL(5,Oe,t.view.scenes.length))),NC(3),MD(t.view.capable?7:-1)}}function Ht(n,d){n&1&&(eI(0,`
        `),Ru(1,`p`,10),eI(2),cL(3,`translate`),Rv(),eI(4,`
      `)),n&2&&(NC(2),jv(uL(3,1,`group.scenes.restart`)))}function zt(n,d){n&1&&(eI(0,`
        `),Ru(1,`p`,10),Ju(2,`i`,11),eI(3),cL(4,`translate`),Rv(),eI(5,`
      `)),n&2&&(NC(3),jv(uL(4,1,`group.page.loading`)))}function $t(n,d){if(n&1&&(eI(0,`
        `),Ru(1,`p`,10),eI(2),cL(3,`translate`),Rv(),eI(4,`
      `)),n&2){let t=LD(2);NC(2),jv(pL(3,1,`group.scenes.notcapable`,eL(4,Te,t.view.groupName)))}}function Ut(n,d){if(n&1&&(eI(0),cL(1,`translate`)),n&2){let t=LD(4);Bv(`
              `,pL(1,1,`group.scenes.scan.noanswer`,eL(4,at,t.view.scan.noAnswer.join(`, `))),`
            `)}}function qt(n,d){if(n&1&&(eI(0,`
          `),Ru(1,`p`,12),eI(2),cL(3,`translate`),xD(4,Ut,2,6),Rv(),eI(5,`
        `)),n&2){let t=LD(3);NC(2),Bv(`
            `,pL(3,2,`group.scenes.scan.result`,tL(5,Vt,t.view.scan.found,t.view.scan.members)),`
            `),NC(2),MD(t.view.scan.noAnswer.length?4:-1)}}function Kt(n,d){if(n&1&&(eI(0,`
          `),Ru(1,`p`,12),eI(2,`
            `),Ju(3,`i`,9),eI(4),cL(5,`translate`),Rv(),eI(6,`
        `)),n&2){let t=LD(3);NC(4),Bv(`
            `,pL(5,1,`group.scenes.check.running`,tL(4,Ft,t.view.scan?.capture?.sceneId,t.view.scan?.capture?.name)),`
          `)}}function Zt(n,d){if(n&1&&(eI(0,`
          `),Ru(1,`div`,13),eI(2),cL(3,`translate`),Rv(),eI(4,`
        `)),n&2){let t=LD(3);NC(2),Bv(`
            `,pL(3,1,`group.scenes.check.refused`,nL(4,Dt,t.view.scan?.capture?.sceneId,t.view.scan?.capture?.name,t.refusal)),`
          `)}}function Xt(n,d){n&1&&(eI(0,`
                        `),Ru(1,`span`,7),eI(2),cL(3,`translate`),Rv(),eI(4,`
                      `)),n&2&&(NC(2),jv(uL(3,1,`group.scenes.discovered`)))}function Jt(n,d){if(n&1&&(eI(0,`
                        `),Ru(1,`span`,25),eI(2),Rv(),eI(3,`
                      `)),n&2){let t=LD().$implicit;NC(2),jv(t.comment)}}function Yt(n,d){n&1&&(eI(0),cL(1,`translate`)),n&2&&Bv(`
                        `,uL(1,1,`group.scenes.transition.unknown`),`
                      `)}function Qt(n,d){if(n&1&&(eI(0),cL(1,`translate`)),n&2){let t=LD().$implicit;Bv(`
                        `,pL(1,1,`group.scenes.seconds`,eL(4,Oe,t.transitionTime)),`
                      `)}}function en(n,d){if(n&1&&(eI(0,`
                        `),Ru(1,`span`,7),eI(2),cL(3,`translate`),Rv(),eI(4,`
                      `)),n&2){let t=LD().$implicit;NC(2),jv(pL(3,1,`group.scenes.missing.short`,eL(4,Oe,t.missing.length)))}}function tn(n,d){if(n&1){let t=lz();eI(0,`
                          `),Ru(1,`button`,23),np(`click`,function(){$k(t);let l=LD().$implicit,m=LD(4);return Zk(m.retry(l))}),eI(2),cL(3,`translate`),Rv(),eI(4,`
                        `)}if(n&2){let t=LD(5);NC(),Pv(`disabled`,t.busy),NC(),Bv(`
                            `,uL(3,2,`group.scenes.retry`),`
                          `)}}function nn(n,d){if(n&1){let t=lz();eI(0,`
                    `),Ru(1,`tr`),eI(2,`
                      `),Ru(3,`td`,26),eI(4,`
                        `),Ru(5,`div`,27),eI(6,`
                          `),Ru(7,`input`,28),cL(8,`translate`),_O(),lI(`ngModelChange`,function(l){$k(t);let m=LD(5);return Vz(m.editing.name,l)||(m.editing.name=l),Zk(l)}),Rv(),eI(9,`
                          `),Ru(10,`input`,29),cL(11,`translate`),cL(12,`translate`),_O(),lI(`ngModelChange`,function(l){$k(t);let m=LD(5);return Vz(m.editing.comment,l)||(m.editing.comment=l),Zk(l)}),Rv(),eI(13,`
                          `),Ju(14,`app-scene-device-picker`,30),cL(15,`translate`),eI(16,`
                          `),Ru(17,`span`,31),eI(18,`
                            `),Ru(19,`button`,32),np(`click`,function(){$k(t);let l=LD(5);return Zk(l.closeForms())}),eI(20),cL(21,`translate`),Rv(),eI(22,`
                            `),Ru(23,`button`,33),np(`click`,function(){$k(t);let l=LD(5);return Zk(l.edit())}),eI(24),cL(25,`translate`),Rv(),eI(26,`
                          `),Rv(),eI(27,`
                        `),Rv(),eI(28,`
                      `),Rv(),eI(29,`
                    `),Rv(),eI(30,`
                  `)}if(n&2){let t=LD(5);NC(7),sI(`ngModel`,t.editing.name),Pv(`maxlength`,t.maxNameLength),Qu(`aria-label`,uL(8,14,`group.scenes.new.name`)),LO(),NC(3),sI(`ngModel`,t.editing.comment),Pv(`maxlength`,t.maxCommentLength)(`placeholder`,uL(11,16,`group.scenes.comment`)),Qu(`aria-label`,uL(12,18,`group.scenes.comment`)),LO(),NC(4),Pv(`devices`,t.editing.scene.members)(`leftOut`,t.editing.leftOut)(`endpoints`,t.endpoints)(`hint`,uL(15,20,`group.scenes.devices.out`)),NC(6),Bv(`
                              `,uL(21,22,`group.page.cancel`),`
                            `),NC(3),Pv(`disabled`,t.busy||!t.editing.name.trim()||!t.hasNative(t.editing.scene.members,t.editing.leftOut)),NC(),Bv(`
                              `,uL(25,24,`group.scenes.save`),`
                            `)}}function on(n,d){if(n&1){let t=lz();eI(0,`
                    `),Ru(1,`tr`),eI(2,`
                      `),Ru(3,`td`,26),eI(4,`
                        `),Ru(5,`div`,34),eI(6,`
                          `),Ru(7,`span`),eI(8),cL(9,`translate`),Rv(),eI(10,`
                          `),Ru(11,`label`,35),eI(12),cL(13,`translate`),Ru(14,`input`,36),_O(),lI(`ngModelChange`,function(l){$k(t);let m=LD(5);return Vz(m.recapturing.transition,l)||(m.recapturing.transition=l),Zk(l)}),Rv(),eI(15,`
                          `),Rv(),eI(16,`
                          `),Ju(17,`app-scene-device-picker`,30),cL(18,`translate`),eI(19,`
                          `),Ru(20,`span`,31),eI(21,`
                            `),Ru(22,`button`,32),np(`click`,function(){$k(t);let l=LD(5);return Zk(l.closeForms())}),eI(23),cL(24,`translate`),Rv(),eI(25,`
                            `),Ru(26,`button`,33),np(`click`,function(){$k(t);let l=LD(5);return Zk(l.recapture())}),eI(27),cL(28,`translate`),Rv(),eI(29,`
                          `),Rv(),eI(30,`
                        `),Rv(),eI(31,`
                      `),Rv(),eI(32,`
                    `),Rv(),eI(33,`
                  `)}if(n&2){let t=LD().$implicit,o=LD(4);NC(8),jv(pL(9,11,`group.scenes.recapture.confirm`,eL(22,Te,t.name))),NC(4),Bv(`
                            `,uL(13,14,`group.scenes.new.transition`),`
                            `),NC(2),Pv(`max`,o.maxTransition),sI(`ngModel`,o.recapturing.transition),LO(),NC(3),Pv(`devices`,o.view.members)(`leftOut`,o.recapturing.leftOut)(`endpoints`,o.endpoints)(`hint`,uL(18,16,`group.scenes.devices.out`)),NC(6),Bv(`
                              `,uL(24,18,`group.page.cancel`),`
                            `),NC(3),Pv(`disabled`,o.busy||!o.validTransition(o.recapturing.transition)||!o.hasNative(o.view.members,o.recapturing.leftOut)),NC(),Bv(`
                              `,uL(28,20,`group.scenes.recapture.yes`),`
                            `)}}function an(n,d){if(n&1){let t=lz();eI(0,`
                    `),Ru(1,`tr`),eI(2,`
                      `),Ru(3,`td`,26),eI(4,`
                        `),Ru(5,`div`,37),eI(6,`
                          `),Ru(7,`span`),eI(8),cL(9,`translate`),Rv(),eI(10,`
                          `),Ru(11,`span`,31),eI(12,`
                            `),Ru(13,`button`,32),np(`click`,function(){$k(t);let l=LD(5);return Zk(l.closeForms())}),eI(14),cL(15,`translate`),Rv(),eI(16,`
                            `),Ru(17,`button`,38),np(`click`,function(){$k(t);let l=LD(5);return Zk(l.delete())}),eI(18),cL(19,`translate`),Rv(),eI(20,`
                          `),Rv(),eI(21,`
                        `),Rv(),eI(22,`
                      `),Rv(),eI(23,`
                    `),Rv(),eI(24,`
                  `)}if(n&2){let t=LD().$implicit,o=LD(4);NC(8),jv(pL(9,4,`group.scenes.delete.confirm`,eL(11,Te,t.name))),NC(6),Bv(`
                              `,uL(15,7,`group.page.cancel`),`
                            `),NC(3),Pv(`disabled`,o.busy),NC(),Bv(`
                              `,uL(19,9,`group.scenes.delete.yes`),`
                            `)}}function rn(n,d){if(n&1&&(eI(0,`
                    `),Ru(1,`tr`,39),eI(2,`
                      `),Ru(3,`td`,26),eI(4,`
                        `),Ju(5,`app-scene-members`,40),eI(6,`
                      `),Rv(),eI(7,`
                    `),Rv(),eI(8,`
                  `)),n&2){let t=LD().$implicit,o=LD(4);NC(5),Pv(`scene`,t)(`endpoints`,o.endpoints)}}function ln(n,d){if(n&1){let t=lz();eI(0,`
                  `),Ru(1,`tr`,17),eI(2,`
                    `),Ru(3,`td`),eI(4,`
                      `),Ru(5,`button`,18),np(`click`,function(){let l=$k(t).$implicit,m=LD(4);return Zk(m.toggle(l))}),eI(6,`
                        `),Ju(7,`i`,19),eI(8,`
                        `),Ru(9,`b`),eI(10),Rv(),eI(11,`
                      `),Rv(),eI(12,`
                      `),Ru(13,`span`,20),eI(14),cL(15,`translate`),Rv(),eI(16,`
                      `),xD(17,Xt,5,3),xD(18,Jt,4,1),Rv(),eI(19,`
                    `),Ru(20,`td`),eI(21,`
                      `),xD(22,Yt,2,3)(23,Qt,2,6),Rv(),eI(24,`
                    `),Ru(25,`td`),eI(26,`
                      `),Ru(27,`span`),eI(28),Rv(),eI(29,`
                      `),xD(30,en,5,6),Rv(),eI(31,`
                    `),Ru(32,`td`),eI(33,`
                      `),Ru(34,`div`,21),eI(35,`
                        `),Ru(36,`button`,22),np(`click`,function(){let l=$k(t).$implicit,m=LD(4);return Zk(m.recall(l))}),eI(37),cL(38,`translate`),Rv(),eI(39,`
                        `),Ru(40,`button`,23),np(`click`,function(){let l=$k(t).$implicit,m=LD(4);return Zk(m.startRecapture(l))}),eI(41),cL(42,`translate`),Rv(),eI(43,`
                        `),xD(44,tn,5,4),Ru(45,`button`,23),np(`click`,function(){let l=$k(t).$implicit,m=LD(4);return Zk(m.startEdit(l))}),eI(46),cL(47,`translate`),Rv(),eI(48,`
                        `),Ru(49,`button`,24),np(`click`,function(){let l=$k(t).$implicit,m=LD(4);return Zk(m.startDelete(l))}),eI(50),cL(51,`translate`),Rv(),eI(52,`
                      `),Rv(),eI(53,`
                    `),Rv(),eI(54,`
                  `),Rv(),eI(55,`

                  `),xD(56,nn,31,26),xD(57,on,34,24),xD(58,an,25,13),xD(59,rn,9,2)}if(n&2){let t=d.$implicit,o=LD(4);NC(),Pv(`id`,`scene-`+t.sceneId),NC(4),Qu(`aria-expanded`,o.expanded.has(t.sceneId)),NC(2),WD(`fa-chevron-right`,!o.expanded.has(t.sceneId))(`fa-chevron-down`,o.expanded.has(t.sceneId)),NC(3),jv(t.name),NC(4),jv(pL(15,30,`group.scenes.id`,eL(41,At,t.sceneId))),NC(3),MD(t.discovered?17:-1),NC(),MD(t.comment?18:-1),NC(4),MD(t.transitionTime===null?22:23),NC(5),Az(Zz(`badge rounded-pill health-`,o.tone(t))),NC(),nI(`
                        `,t.synced,` / `,t.native,`
                      `),NC(2),MD(t.missing.length?30:-1),NC(6),Pv(`disabled`,o.busy),NC(),Bv(`
                          `,uL(38,33,`group.scenes.test`),`
                        `),NC(3),Pv(`disabled`,o.busy),NC(),Bv(`
                          `,uL(42,35,`group.scenes.recapture`),`
                        `),NC(3),MD(o.hasFailed(t)?44:-1),NC(),Pv(`disabled`,o.busy),NC(),Bv(`
                          `,uL(47,37,`group.scenes.edit`),`
                        `),NC(3),Pv(`disabled`,o.busy),NC(),Bv(`
                          `,uL(51,39,`group.scenes.delete`),`
                        `),NC(6),MD(o.editing?.scene.sceneId===t.sceneId?56:-1),NC(),MD(o.recapturing?.sceneId===t.sceneId?57:-1),NC(),MD(o.deleting===t.sceneId?58:-1),NC(),MD(o.expanded.has(t.sceneId)?59:-1)}}function sn(n,d){if(n&1&&(eI(0,`
          `),Ru(1,`div`,14),eI(2,`
            `),Ru(3,`table`,15),eI(4,`
              `),Ru(5,`thead`),eI(6,`
                `),Ru(7,`tr`),eI(8,`
                  `),Ru(9,`th`),eI(10),cL(11,`translate`),Rv(),eI(12,`
                  `),Ru(13,`th`),eI(14),cL(15,`translate`),Rv(),eI(16,`
                  `),Ru(17,`th`),eI(18),cL(19,`translate`),Rv(),eI(20,`
                  `),Ru(21,`th`),eI(22,`
                    `),Ru(23,`span`,16),eI(24),cL(25,`translate`),Rv(),eI(26,`
                  `),Rv(),eI(27,`
                `),Rv(),eI(28,`
              `),Rv(),eI(29,`
              `),Ru(30,`tbody`),eI(31,`
                `),PD(32,ln,60,43,null,null,Lt),Rv(),eI(34,`
            `),Rv(),eI(35,`
          `),Rv(),eI(36,`
        `)),n&2){let t=LD(3);NC(10),jv(uL(11,4,`group.scenes.col.scene`)),NC(4),jv(uL(15,6,`group.scenes.col.transition`)),NC(4),jv(uL(19,8,`group.scenes.col.lights`)),NC(6),jv(uL(25,10,`group.scenes.col.actions`)),NC(8),RD(t.view.scenes)}}function dn(n,d){n&1&&(eI(0,`
          `),Ru(1,`p`,10),eI(2),cL(3,`translate`),Rv(),eI(4,`
        `)),n&2&&(NC(2),jv(uL(3,1,`group.scenes.none`)))}function cn(n,d){if(n&1&&(eI(0,`
          `),Ru(1,`p`,41),eI(2),cL(3,`translate`),Rv(),eI(4,`
        `)),n&2){let t=LD(3);NC(2),Bv(`
            `,pL(3,1,`group.scenes.directmembers`,eL(4,at,t.directMembers.join(`, `))),`
          `)}}function pn(n,d){if(n&1){let t=lz();eI(0,`
          `),Ru(1,`div`,42),eI(2,`
            `),Ru(3,`h3`,2),eI(4),cL(5,`translate`),Rv(),eI(6,`
            `),Ru(7,`span`,7),eI(8),cL(9,`translate`),Rv(),eI(10,`
            `),Ju(11,`app-scene-device-picker`,43),eI(12,`
            `),Ru(13,`div`,44),eI(14,`
              `),Ru(15,`div`,45),eI(16,`
                `),Ru(17,`label`,46),eI(18),cL(19,`translate`),Rv(),eI(20,`
                `),Ru(21,`input`,47),_O(),lI(`ngModelChange`,function(l){$k(t);let m=LD(3);return Vz(m.newName,l)||(m.newName=l),Zk(l)}),Rv(),eI(22,`
              `),Rv(),eI(23,`
              `),Ru(24,`div`,48),eI(25,`
                `),Ru(26,`label`,49),eI(27),cL(28,`translate`),Rv(),eI(29,`
                `),Ru(30,`input`,50),_O(),lI(`ngModelChange`,function(l){$k(t);let m=LD(3);return Vz(m.newSceneId,l)||(m.newSceneId=l),Zk(l)}),Rv(),eI(31,`
              `),Rv(),eI(32,`
              `),Ru(33,`div`,51),eI(34,`
                `),Ru(35,`label`,52),eI(36),cL(37,`translate`),Rv(),eI(38,`
                `),Ru(39,`input`,53),_O(),lI(`ngModelChange`,function(l){$k(t);let m=LD(3);return Vz(m.newTransition,l)||(m.newTransition=l),Zk(l)}),Rv(),eI(40,`
              `),Rv(),eI(41,`
              `),Ru(42,`div`,54),eI(43,`
                `),Ru(44,`label`,55),eI(45),cL(46,`translate`),Rv(),eI(47,`
                `),Ru(48,`input`,56),_O(),lI(`ngModelChange`,function(l){$k(t);let m=LD(3);return Vz(m.newComment,l)||(m.newComment=l),Zk(l)}),Rv(),eI(49,`
              `),Rv(),eI(50,`
              `),Ru(51,`button`,33),np(`click`,function(){$k(t);let l=LD(3);return Zk(l.create())}),eI(52),cL(53,`translate`),Rv(),eI(54,`
            `),Rv(),eI(55,`
            `),Ru(56,`span`,57),eI(57),cL(58,`translate`),cL(59,`translate`),Rv(),eI(60,`
          `),Rv(),eI(61,`
        `)}if(n&2){let t=LD(3);NC(4),jv(uL(5,22,`group.scenes.new`)),NC(4),jv(uL(9,24,`group.scenes.new.hint`)),NC(3),Pv(`devices`,t.view.members)(`leftOut`,t.newLeftOut)(`endpoints`,t.endpoints),NC(7),jv(uL(19,26,`group.scenes.new.name`)),NC(3),sI(`ngModel`,t.newName),Pv(`maxlength`,t.maxNameLength),LO(),NC(6),jv(uL(28,28,`group.scenes.new.id`)),NC(3),WD(`is-invalid`,!t.validSceneId),sI(`ngModel`,t.newSceneId),LO(),NC(6),jv(uL(37,30,`group.scenes.new.transition`)),NC(3),Pv(`max`,t.maxTransition),sI(`ngModel`,t.newTransition),LO(),NC(6),jv(uL(46,32,`group.scenes.comment`)),NC(3),sI(`ngModel`,t.newComment),Pv(`maxlength`,t.maxCommentLength),LO(),NC(3),Pv(`disabled`,t.busy||t.checking||!t.canCreate),NC(),Bv(`
                `,uL(53,34,`group.scenes.new.capture`),`
              `),NC(5),nI(`
              `,uL(58,36,`group.scenes.new.id`),`: `,uL(59,38,`group.scenes.new.id.hint`),`
            `)}}function mn(n,d){if(n&1&&(eI(0,`
        `),xD(1,qt,6,8),xD(2,Kt,7,7)(3,Zt,5,8),xD(4,sn,37,12)(5,dn,5,3),xD(6,cn,5,6),xD(7,pn,62,40)),n&2){let t=LD(2);NC(),MD(t.view.scan&&!t.view.scan.running?1:-1),NC(),MD(t.checking?2:t.refusal?3:-1),NC(2),MD(t.view.scenes.length?4:5),NC(2),MD(t.directMembers.length?6:-1),NC(),MD(t.view.capable?7:-1)}}function _n(n,d){if(n&1){let t=lz();eI(0,`
  `),Ru(1,`div`,0),eI(2,`
    `),Ru(3,`div`,1),eI(4,`
      `),Ru(5,`h2`,2),eI(6,`
        `),Ru(7,`button`,3),np(`click`,function(){$k(t);let l=LD();return Zk(l.toggleCollapsed())}),eI(8,`
          `),Ju(9,`i`,4),eI(10),cL(11,`translate`),Rv(),eI(12,`
      `),Rv(),eI(13,`
      `),xD(14,jt,9,7),Rv(),eI(15,`

    `),Ru(16,`div`,5),eI(17,`
      `),xD(18,Ht,5,3)(19,zt,6,3)(20,$t,5,6)(21,mn,8,5),Rv(),eI(22,`
  `),Rv(),eI(23,`
`)}if(n&2){let t=LD();NC(3),WD(`folded`,t.collapsed),NC(4),Qu(`aria-expanded`,!t.collapsed),NC(2),WD(`fa-chevron-right`,t.collapsed)(`fa-chevron-down`,!t.collapsed),NC(),Bv(`
          `,uL(11,11,`group.scenes.title`),`
        `),NC(4),MD(t.view?14:-1),NC(2),Pv(`hidden`,t.collapsed),NC(2),MD(t.restartNeeded?18:t.view?!t.view.capable&&!t.view.scenes.length?20:21:19)}}var Me=1;var nt=65534;var un=200;var xn=32;var gn=/^[0-9a-f]{1,2}$/i;var it=`scenes`;var rt=(()=>{class n extends p{apiService;toastr;translate;groupId;revision;enabled=!1;endpoints=/* @__PURE__ */ new Map;focusScene=null;changed=new rn$1;maxNameLength=xn;maxCommentLength=un;maxTransition=nt;tone=fe;collapsed=xe(it);restartNeeded=!1;view=null;busy=!1;newName=``;newTransition=Me;newSceneId=``;newComment=``;newLeftOut=/* @__PURE__ */ new Set;expanded=/* @__PURE__ */ new Set;editing=null;recapturing=null;deleting=null;reads=new Be;poll=null;scrollTo=null;constructor(t,o,l){super(),this.apiService=t,this.toastr=o,this.translate=l}ngOnInit(){this.subs.sink=this.reads.pipe(At$1(t=>this.apiService.getGroupScenes(t).pipe($(o=>({id:t,view:o})),X(o=>ge$1({id:t,error:o}))))).subscribe(t=>this.onRead(t)),this.read()}ngOnChanges(t){t.groupId&&(this.view=null,this.closeForms(),this.expanded.clear(),this.newLeftOut=/* @__PURE__ */ new Set),(t.groupId||t.focusScene)&&this.focusScene?.groupId===this.groupId&&(this.collapsed=!1,this.expanded.add(this.focusScene.sceneId),this.scrollTo=this.focusScene.sceneId),this.read()}ngOnDestroy(){this.poll?.unsubscribe(),super.ngOnDestroy()}toggleCollapsed(){this.collapsed=!this.collapsed,ge(it,this.collapsed)}get scanning(){return!!this.view?.scan?.running}get checking(){return this.view?.scan?.capture?.state===`waiting`}get refusal(){let t=this.view?.scan?.capture;return t?.state===`refused`?le({error:{error:t.error}},this.translate):null}get directMembers(){return(this.view?.members||[]).filter(t=>t.capability===`fallback`).map(t=>t.name)}hasFailed(t){return t.members.some(o=>o.status===`failed`)}toggle(t){this.expanded.delete(t.sceneId)||this.expanded.add(t.sceneId)}get canCreate(){return!!this.view&&!!this.newName.trim()&&this.validTransition(this.newTransition)&&this.validSceneId&&this.hasNative(this.view.members,this.newLeftOut)}get validSceneId(){return!this.newSceneId.trim()||gn.test(this.newSceneId.trim())}hasNative(t,o){return t.some(l=>l.capability===`native`&&!o.has(R(l.ieee,l.endpoint)))}validTransition(t){return Number.isInteger(t)&&t>=0&&t<=nt}scan(){this.act(this.apiService.scanGroupScenes(this.groupId))}create(){let t=this.view;if(!t||!this.canCreate)return;let o=this.newSceneId.trim().toLowerCase().padStart(2,`0`),l=w({name:this.newName.trim(),transitionTime:this.newTransition,comment:this.newComment.trim(),members:this.kept(t.members,this.newLeftOut)},this.newSceneId.trim()?{sceneId:o}:{});this.act(this.apiService.createScene(this.groupId,l),()=>{this.newName=``,this.newTransition=Me,this.newSceneId=``,this.newComment=``,this.newLeftOut=/* @__PURE__ */ new Set})}recall(t){this.act(this.apiService.recallScene(this.groupId,t.sceneId),()=>this.toastr.success(this.translate.instant(`group.scenes.recalled`,{name:t.name})))}retry(t){this.act(this.apiService.retryScene(this.groupId,t.sceneId))}startRecapture(t){this.closeForms(),this.recapturing={sceneId:t.sceneId,transition:t.transitionTime??Me,leftOut:new Set(t.missing.map(o=>R(o.ieee,o.endpoint)))}}recapture(){if(!this.recapturing||!this.view)return;let{sceneId:t,transition:o,leftOut:l}=this.recapturing,m=this.kept(this.view.members,l);this.act(this.apiService.captureScene(this.groupId,t,{transitionTime:o,members:m}),()=>{this.recapturing=null})}startEdit(t){this.closeForms(),this.editing={scene:t,name:t.name,comment:t.comment,leftOut:/* @__PURE__ */ new Set}}edit(){if(!this.editing)return;let{scene:t,name:o,comment:l,leftOut:m}=this.editing,S={name:o.trim(),comment:l.trim(),members:this.kept(t.members,m)};this.act(this.apiService.editScene(this.groupId,t.sceneId,S),()=>{this.editing=null})}startDelete(t){this.closeForms(),this.deleting=t.sceneId}delete(){let t=this.deleting;t!==null&&this.act(this.apiService.deleteScene(this.groupId,t),()=>{this.deleting=null})}closeForms(){this.editing=null,this.recapturing=null,this.deleting=null}kept(t,o){return t.map(l=>R(l.ieee,l.endpoint)).filter(l=>!o.has(l))}act(t,o){this.busy=!0,this.subs.sink=t.subscribe({next:()=>{this.busy=!1,o?.(),this.read(),this.changed.emit()},error:l=>{this.busy=!1,this.showError(l)}})}read(){this.enabled&&this.groupId&&(this.poll?.unsubscribe(),this.poll=null,this.reads.next(this.groupId))}onRead({id:t,view:o,error:l}){if(t===this.groupId){if(l){this.view=null,l.error?.error===`SCENES_DISABLED`?this.restartNeeded=!0:this.showError(l);return}if(this.restartNeeded=!1,this.view=o??null,this.scrollTo){let m=this.scrollTo;this.scrollTo=null,setTimeout(()=>document.getElementById(`scene-`+m)?.scrollIntoView({block:`center`}))}o&&he(o)&&(this.poll=hn$1(2e3).subscribe(()=>this.read()))}}showError(t){this.toastr.error(le(t,this.translate),this.translate.instant(`api.global.error.notify`))}static ɵfac=function(o){return new(o||n)(He(ate),He(ux),He(oo))};static ɵcmp=Zu({type:n,selectors:[[`app-group-scenes`]],inputs:{groupId:`groupId`,revision:`revision`,enabled:`enabled`,endpoints:`endpoints`,focusScene:`focusScene`},outputs:{changed:`changed`},standalone:!1,features:[CD,eo],decls:1,vars:1,consts:[[1,`editor-section`],[1,`section-title`],[1,`card-title`,`mb-0`],[`type`,`button`,`aria-controls`,`group-scenes`,1,`section-toggle`,3,`click`],[`aria-hidden`,`true`,1,`fa`],[`id`,`group-scenes`,3,`hidden`],[1,`title-side`],[1,`hint`],[`type`,`button`,1,`btn`,`btn-outline-secondary`,`btn-sm`,3,`click`,`title`,`disabled`],[`aria-hidden`,`true`,1,`fa`,`fa-sync`,`fa-spin`,`me-1`],[1,`hint`,`mb-0`],[1,`fa`,`fa-sync`,`fa-spin`,`me-2`],[`role`,`status`,1,`hint`],[`role`,`alert`,1,`alert`,`alert-warning`,`py-2`],[1,`table-responsive`],[1,`table`,`table-sm`,`align-middle`,`mb-0`],[1,`visually-hidden`],[3,`id`],[`type`,`button`,1,`btn`,`btn-link`,`btn-sm`,`p-0`,`text-start`,`text-reset`,`text-decoration-none`,3,`click`],[`aria-hidden`,`true`,1,`fa`,`me-1`],[1,`hint`,`font-monospace`],[1,`scene-actions`],[`type`,`button`,1,`btn`,`btn-outline-primary`,`btn-sm`,3,`click`,`disabled`],[`type`,`button`,1,`btn`,`btn-outline-secondary`,`btn-sm`,3,`click`,`disabled`],[`type`,`button`,1,`btn`,`btn-outline-danger`,`btn-sm`,3,`click`,`disabled`],[1,`hint`,`scene-comment`],[`colspan`,`4`],[1,`confirm-row`],[`type`,`text`,1,`form-control`,`form-control-sm`,`w-auto`,`flex-grow-1`,3,`ngModelChange`,`ngModel`,`maxlength`],[`type`,`text`,1,`form-control`,`form-control-sm`,`w-auto`,`flex-grow-1`,3,`ngModelChange`,`ngModel`,`maxlength`,`placeholder`],[3,`devices`,`leftOut`,`endpoints`,`hint`],[1,`d-flex`,`gap-2`],[`type`,`button`,1,`btn`,`btn-outline-secondary`,`btn-sm`,3,`click`],[`type`,`button`,1,`btn`,`btn-primary`,`btn-sm`,3,`click`,`disabled`],[`role`,`alertdialog`,1,`confirm-row`],[1,`d-flex`,`gap-2`,`align-items-center`,`mb-0`],[`type`,`number`,`min`,`0`,`step`,`1`,1,`form-control`,`form-control-sm`,`transition-field`,3,`ngModelChange`,`max`,`ngModel`],[`role`,`alertdialog`,1,`confirm-row`,`danger`],[`type`,`button`,1,`btn`,`btn-danger`,`btn-sm`,3,`click`,`disabled`],[1,`scene-detail`],[3,`scene`,`endpoints`],[1,`hint`,`mt-2`,`mb-0`],[1,`new-scene`],[1,`new-scene-devices`,3,`devices`,`leftOut`,`endpoints`],[1,`new-scene-fields`],[1,`name`],[`for`,`sceneName`,1,`form-label`,`small`,`mb-1`],[`id`,`sceneName`,`type`,`text`,1,`form-control`,`form-control-sm`,3,`ngModelChange`,`ngModel`,`maxlength`],[1,`scene-id`],[`for`,`sceneId`,1,`form-label`,`small`,`mb-1`],[`id`,`sceneId`,`type`,`text`,`autocomplete`,`off`,`maxlength`,`2`,1,`form-control`,`form-control-sm`,`font-monospace`,3,`ngModelChange`,`ngModel`],[1,`transition`],[`for`,`sceneTransition`,1,`form-label`,`small`,`mb-1`],[`id`,`sceneTransition`,`type`,`number`,`min`,`0`,`step`,`1`,1,`form-control`,`form-control-sm`,3,`ngModelChange`,`max`,`ngModel`],[1,`comment`],[`for`,`sceneComment`,1,`form-label`,`small`,`mb-1`],[`id`,`sceneComment`,`type`,`text`,1,`form-control`,`form-control-sm`,3,`ngModelChange`,`ngModel`,`maxlength`],[1,`hint`,`mt-1`]],template:function(o,l){o&1&&xD(0,_n,24,13),o&2&&MD(l.enabled?0:-1)},dependencies:[wp,Ef,Zo,Cf,bf,ff,bo,Qe,Se,e9],styles:[`.hint[_ngcontent-%COMP%]{display:block;font-size:.8125rem;font-weight:400;color:var(--%NS%bs-secondary-color)}.card-title[_ngcontent-%COMP%]{font-size:1rem;font-weight:600}.group-layout[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:1rem;align-items:flex-start}.group-list[_ngcontent-%COMP%]{flex:1 1 18rem;max-width:100%;overflow:hidden}.group-editor[_ngcontent-%COMP%]{flex:999 1 34rem;min-width:0}.list-head[_ngcontent-%COMP%]{display:flex;gap:.5rem;align-items:center;justify-content:space-between;padding:.75rem 1rem;border-bottom:1px solid var(--%NS%bs-border-color-translucent)}.list-search[_ngcontent-%COMP%]{padding:.625rem 1rem;border-bottom:1px solid var(--%NS%bs-border-color-translucent)}.group-item[_ngcontent-%COMP%]{display:flex;gap:.75rem;align-items:center;justify-content:space-between;width:100%;padding:.625rem 1rem;font:inherit;color:var(--%NS%bs-body-color);text-align:left;background:none;border:0;border-bottom:1px solid var(--%NS%bs-border-color-translucent)}.group-item[_ngcontent-%COMP%]:hover{background-color:var(--%NS%bs-tertiary-bg)}.group-item.active[_ngcontent-%COMP%]{background-color:var(--%NS%bs-primary-bg-subtle);box-shadow:inset 3px 0 0 var(--%NS%bs-primary)}.min-w-0[_ngcontent-%COMP%]{min-width:0}.editor-head[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.75rem 1rem;align-items:flex-end;padding:1rem;border-bottom:1px solid var(--%NS%bs-border-color-translucent)}.editor-head[_ngcontent-%COMP%]   .name-input[_ngcontent-%COMP%]{max-width:24rem}.facts[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem 2.5rem;margin:0;padding:.75rem 1rem;border-bottom:1px solid var(--%NS%bs-border-color-translucent)}.facts[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%]{font-size:.75rem;font-weight:400;color:var(--%NS%bs-secondary-color)}.facts[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%]{margin:0;font-weight:600}.editor-section[_ngcontent-%COMP%]{padding:1rem;border-bottom:1px solid var(--%NS%bs-border-color-translucent)}.section-title[_ngcontent-%COMP%]{display:flex;gap:.5rem;align-items:baseline;justify-content:space-between;margin-bottom:.5rem}.section-title.folded[_ngcontent-%COMP%]{margin-bottom:0}.section-toggle[_ngcontent-%COMP%]{display:inline-flex;gap:.5rem;align-items:baseline;padding:0;font:inherit;color:inherit;cursor:pointer;background:none;border:0}.section-toggle[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{width:.75rem;font-size:.75rem;color:var(--%NS%bs-secondary-color)}.title-side[_ngcontent-%COMP%]{display:flex;gap:.75rem;align-items:center}.scene-actions[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.25rem;justify-content:flex-end}.scene-detail[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]{background-color:var(--%NS%bs-tertiary-bg)}.confirm-row[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem 1rem;align-items:center;justify-content:space-between;margin-top:.5rem;padding:.625rem .875rem;font-size:.875rem;background-color:var(--%NS%bs-warning-bg-subtle);border:1px solid var(--%NS%bs-warning-border-subtle);border-radius:var(--%NS%bs-border-radius)}.confirm-row.danger[_ngcontent-%COMP%]{background-color:var(--%NS%bs-danger-bg-subtle);border-color:var(--%NS%bs-danger-border-subtle)}.transition-field[_ngcontent-%COMP%]{width:5.5rem}.new-scene[_ngcontent-%COMP%]{margin-top:.75rem;padding-top:.75rem;border-top:1px solid var(--%NS%bs-border-color-translucent)}app-scene-device-picker[_ngcontent-%COMP%]{flex:1 1 100%;min-width:0}app-scene-device-picker.new-scene-devices[_ngcontent-%COMP%]{display:block;margin-top:.5rem}.new-scene-fields[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem .75rem;align-items:flex-end;margin-top:.5rem}.new-scene-fields[_ngcontent-%COMP%]   .name[_ngcontent-%COMP%], .new-scene-fields[_ngcontent-%COMP%]   .comment[_ngcontent-%COMP%]{flex:1 1 12rem}.new-scene-fields[_ngcontent-%COMP%]   .scene-id[_ngcontent-%COMP%]{flex:0 0 9rem}.new-scene-fields[_ngcontent-%COMP%]   .transition[_ngcontent-%COMP%]{flex:0 0 7rem}`],changeDetection:1})}return n})();var Ne=n=>({count:n});var fn=n=>({id:n});var hn=(n,d)=>d.key;var bn=(n,d)=>d.group.groupId;function vn(n,d){n&1&&(eI(0,`
      `),Ru(1,`p`,7),eI(2),cL(3,`translate`),Rv(),eI(4,`
    `)),n&2&&(NC(2),jv(uL(3,1,`group.scenes.overview.none`)))}function Sn(n,d){n&1&&(eI(0,`
      `),Ru(1,`p`,7),eI(2),cL(3,`translate`),Rv(),eI(4,`
    `)),n&2&&(NC(2),jv(uL(3,1,`group.scenes.overview.nomatch`)))}function wn(n,d){if(n&1){let t=lz();eI(0,`
        `),Ru(1,`li`),eI(2,`
          `),Ru(3,`button`,8),np(`click`,function(){let l=$k(t).$implicit,m=LD();return Zk(m.selectedKey=l.key)}),eI(4,`
            `),Ru(5,`span`,9),eI(6,`
              `),Ru(7,`b`,10),eI(8),Rv(),eI(9,`
              `),Ru(10,`span`,11),eI(11),cL(12,`translate`),Rv(),eI(13,`
            `),Rv(),eI(14,`
            `),Ru(15,`span`),eI(16),Rv(),eI(17,`
          `),Rv(),eI(18,`
        `),Rv(),eI(19,`
      `)}if(n&2){let t=d.$implicit,o=LD();NC(3),WD(`active`,o.selected?.key===t.key),Qu(`aria-current`,o.selected?.key===t.key?`true`:null),NC(5),jv(t.name),NC(3),nI(`
                `,o.groupNames(t),` \xB7
                `,pL(12,11,`group.scenes.overview.devices`,eL(14,Ne,t.devices)),`
              `),NC(4),Az(Zz(`badge rounded-pill health-`,t.tone)),NC(),nI(``,t.synced,` / `,t.native)}}function yn(n,d){if(n&1){let t=lz();eI(0,`
          `),Ru(1,`button`,16),np(`click`,function(){$k(t);let l=LD(),m=LD();return Zk(m.recallEverywhere(l))}),eI(2),cL(3,`translate`),Rv(),eI(4,`
        `)}if(n&2){let t=LD(),o=LD();NC(),Pv(`disabled`,o.busy),NC(),Bv(`
            `,pL(3,2,`group.scenes.overview.testall`,eL(5,Ne,t.scenes.length)),`
          `)}}function En(n,d){n&1&&(eI(0),cL(1,`translate`)),n&2&&Bv(`
                  `,uL(1,1,`group.scenes.transition.unknown`),`
                `)}function In(n,d){if(n&1&&(eI(0),cL(1,`translate`)),n&2){let t=LD().$implicit;Bv(`
                  `,pL(1,1,`group.scenes.seconds`,eL(4,Ne,t.scene.transitionTime)),`
                `)}}function Mn(n,d){n&1&&(eI(0),cL(1,`translate`)),n&2&&Bv(`
                  \xB7 `,uL(1,1,`group.scenes.discovered`),`
                `)}function kn(n,d){if(n&1&&eI(0),n&2){let t=LD().$implicit;Bv(`
                  \xB7 `,t.scene.comment,`
                `)}}function On(n,d){if(n&1){let t=lz();eI(0,`
        `),Ru(1,`div`,17),eI(2,`
          `),Ru(3,`div`,18),eI(4,`
            `),Ru(5,`span`,9),eI(6,`
              `),Ru(7,`b`,10),eI(8),Rv(),eI(9,`
              `),Ru(10,`span`,11),eI(11,`
                `),Ru(12,`span`,19),eI(13),Rv(),eI(14,` \xB7
                `),Ru(15,`span`,19),eI(16),cL(17,`translate`),Rv(),eI(18),cL(19,`translate`),xD(20,En,2,3)(21,In,2,6),xD(22,Mn,2,3),xD(23,kn,1,1),Rv(),eI(24,`
            `),Rv(),eI(25,`
            `),Ru(26,`span`,20),eI(27,`
              `),Ru(28,`span`),eI(29),Rv(),eI(30,`
              `),Ru(31,`button`,21),np(`click`,function(){let l=$k(t).$implicit,m=LD(2);return Zk(m.recall(l.scene))}),eI(32),cL(33,`translate`),Rv(),eI(34,`
              `),Ru(35,`button`,22),np(`click`,function(){let l=$k(t).$implicit,m=LD(2);return Zk(m.openScene.emit({groupId:l.group.groupId,sceneId:l.scene.sceneId}))}),eI(36),cL(37,`translate`),Rv(),eI(38,`
            `),Rv(),eI(39,`
          `),Rv(),eI(40,`
          `),Ju(41,`app-scene-members`,23),eI(42,`
        `),Rv(),eI(43,`
      `)}if(n&2){let t=d.$implicit,o=LD(2);NC(8),jv(t.group.groupName),NC(5),jv(t.group.groupId),NC(3),jv(pL(17,18,`group.scenes.id`,eL(27,fn,t.scene.sceneId))),NC(2),Bv(`
                \xB7
                `,uL(19,21,`group.scenes.col.transition`),`
                `),NC(2),MD(t.scene.transitionTime===null?20:21),NC(2),MD(t.scene.discovered?22:-1),NC(),MD(t.scene.comment?23:-1),NC(5),Az(Zz(`badge rounded-pill health-`,o.tone(t.scene))),NC(),nI(`
                `,t.scene.synced,` / `,t.scene.native,`
              `),NC(2),Pv(`disabled`,o.busy),NC(),Bv(`
                `,uL(33,23,`group.scenes.test`),`
              `),NC(4),Bv(`
                `,uL(37,25,`group.scenes.overview.open`),`
              `),NC(5),Pv(`scene`,t.scene)(`endpoints`,o.endpoints)(`showHint`,!1)}}function Tn(n,d){if(n&1&&(eI(0,`
    `),Ru(1,`section`,12),eI(2,`
      `),Ru(3,`div`,13),eI(4,`
        `),Ru(5,`h2`,14),eI(6),Rv(),eI(7,`
        `),xD(8,yn,5,7),Rv(),eI(9,`

      `),PD(10,On,44,29,null,null,bn),Ru(12,`p`,15),eI(13),cL(14,`translate`),Rv(),eI(15,`
    `),Rv(),eI(16,`
  `)),n&2){let t=d;NC(6),jv(t.name),NC(2),MD(t.scenes.length>1?8:-1),NC(2),RD(t.scenes),NC(3),jv(uL(14,3,`group.scenes.state.hint`))}}var lt=(()=>{class n extends p{apiService;toastr;translate;groups=[];endpoints=/* @__PURE__ */ new Map;changed=new rn$1;openScene=new rn$1;entries=[];search=``;selectedKey=null;busy=!1;tone=fe;constructor(t,o,l){super(),this.apiService=t,this.toastr=o,this.translate=l}ngOnChanges(){this.entries=this.toEntries()}get filteredEntries(){let t=this.search.trim().toLowerCase();return t?this.entries.filter(o=>this.matches(o,t)):this.entries}get selected(){let t=this.filteredEntries;return t.find(o=>o.key===this.selectedKey)??t[0]??null}groupNames(t){return t.scenes.map(({group:o})=>o.groupName).join(`, `)}recall(t){this.recallAll([t],t.name)}recallEverywhere(t){this.recallAll(t.scenes.map(({scene:o})=>o),t.name)}recallAll(t,o){this.busy=!0,this.subs.sink=Ls(t.map(l=>this.apiService.recallScene(l.groupId,l.sceneId))).subscribe({next:()=>{this.busy=!1,this.toastr.success(this.translate.instant(`group.scenes.recalled`,{name:o})),this.changed.emit()},error:l=>{this.busy=!1,this.toastr.error(le(l,this.translate),this.translate.instant(`api.global.error.notify`)),this.changed.emit()}})}toEntries(){let t=/* @__PURE__ */ new Map;return(this.groups||[]).forEach(o=>o.scenes.forEach(l=>{let m=l.name.toLowerCase(),S=t.get(m)??{key:m,name:l.name,scenes:[],devices:0,synced:0,native:0,tone:`success`};S.scenes.push({group:o,scene:l}),S.devices+=l.members.length,S.synced+=l.synced,S.native+=l.native,t.set(m,S)})),[...t.values()].map(o=>x(w({},o),{tone:this.entryTone(o)})).sort((o,l)=>o.name.localeCompare(l.name))}entryTone(t){let o=t.scenes.map(({scene:l})=>l);return o.some(Ce)?`secondary`:o.some(re)?`warning`:`success`}matches(t,o){return t.scenes.some(({group:l,scene:m})=>{let S=m.members.flatMap(k=>this.endpoints.get(R(k.ieee,k.endpoint))?.widgets??[]);return[m.name,l.groupName,l.groupId,...m.members.map(k=>k.name),...S].some(k=>(k||``).toLowerCase().includes(o))})}static ɵfac=function(o){return new(o||n)(He(ate),He(ux),He(oo))};static ɵcmp=Zu({type:n,selectors:[[`app-scenes-overview`]],inputs:{groups:`groups`,endpoints:`endpoints`},outputs:{changed:`changed`,openScene:`openScene`},standalone:!1,features:[CD,eo],decls:29,vars:15,consts:[[1,`group-layout`],[1,`card`,`group-list`],[1,`list-head`],[1,`card-title`,`mb-0`],[1,`list-search`],[`type`,`search`,1,`form-control`,`form-control-sm`,3,`ngModelChange`,`ngModel`,`placeholder`],[1,`list-unstyled`,`mb-0`],[1,`hint`,`p-3`,`mb-0`],[`type`,`button`,1,`group-item`,3,`click`],[1,`min-w-0`],[1,`d-block`,`text-break`],[1,`hint`],[1,`card`,`group-editor`],[1,`editor-head`],[1,`card-title`,`mb-0`,`flex-grow-1`,`text-break`],[1,`hint`,`state-hint`],[`type`,`button`,1,`btn`,`btn-primary`,`btn-sm`,3,`click`,`disabled`],[1,`editor-section`],[1,`section-title`],[1,`font-monospace`],[1,`title-side`],[`type`,`button`,1,`btn`,`btn-outline-primary`,`btn-sm`,3,`click`,`disabled`],[`type`,`button`,1,`btn`,`btn-outline-secondary`,`btn-sm`,3,`click`],[3,`scene`,`endpoints`,`showHint`]],template:function(o,l){if(o&1&&(Ru(0,`div`,0),eI(1,`
  `),Ru(2,`aside`,1),cL(3,`translate`),eI(4,`
    `),Ru(5,`div`,2),eI(6,`
      `),Ru(7,`h2`,3),eI(8),cL(9,`translate`),Rv(),eI(10,`
    `),Rv(),eI(11,`
    `),Ru(12,`div`,4),eI(13,`
      `),Ru(14,`input`,5),cL(15,`translate`),cL(16,`translate`),_O(),lI(`ngModelChange`,function(S){return Vz(l.search,S)||(l.search=S),S}),Rv(),eI(17,`
    `),Rv(),eI(18,`
    `),xD(19,vn,5,3)(20,Sn,5,3),Ru(21,`ul`,6),eI(22,`
      `),PD(23,wn,20,16,null,null,hn),Rv(),eI(25,`
  `),Rv(),eI(26,`

  `),xD(27,Tn,17,5),Rv(),eI(28,`
`)),o&2){let m;NC(2),Qu(`aria-label`,uL(3,7,`group.scenes.title`)),NC(6),jv(uL(9,9,`group.scenes.title`)),NC(6),sI(`ngModel`,l.search),Pv(`placeholder`,uL(15,11,`group.scenes.overview.search`)),Qu(`aria-label`,uL(16,13,`group.scenes.overview.search`)),LO(),NC(5),MD(l.entries.length?l.filteredEntries.length?-1:20:19),NC(4),RD(l.filteredEntries),NC(4),MD((m=l.selected)?27:-1,m)}},dependencies:[wp,Zo,bo,Se,e9],styles:[`.hint[_ngcontent-%COMP%]{display:block;font-size:.8125rem;font-weight:400;color:var(--%NS%bs-secondary-color)}.card-title[_ngcontent-%COMP%]{font-size:1rem;font-weight:600}.group-layout[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:1rem;align-items:flex-start}.group-list[_ngcontent-%COMP%]{flex:1 1 18rem;max-width:100%;overflow:hidden}.group-editor[_ngcontent-%COMP%]{flex:999 1 34rem;min-width:0}.list-head[_ngcontent-%COMP%]{display:flex;gap:.5rem;align-items:center;justify-content:space-between;padding:.75rem 1rem;border-bottom:1px solid var(--%NS%bs-border-color-translucent)}.list-search[_ngcontent-%COMP%]{padding:.625rem 1rem;border-bottom:1px solid var(--%NS%bs-border-color-translucent)}.group-item[_ngcontent-%COMP%]{display:flex;gap:.75rem;align-items:center;justify-content:space-between;width:100%;padding:.625rem 1rem;font:inherit;color:var(--%NS%bs-body-color);text-align:left;background:none;border:0;border-bottom:1px solid var(--%NS%bs-border-color-translucent)}.group-item[_ngcontent-%COMP%]:hover{background-color:var(--%NS%bs-tertiary-bg)}.group-item.active[_ngcontent-%COMP%]{background-color:var(--%NS%bs-primary-bg-subtle);box-shadow:inset 3px 0 0 var(--%NS%bs-primary)}.min-w-0[_ngcontent-%COMP%]{min-width:0}.editor-head[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.75rem 1rem;align-items:flex-end;padding:1rem;border-bottom:1px solid var(--%NS%bs-border-color-translucent)}.editor-head[_ngcontent-%COMP%]   .name-input[_ngcontent-%COMP%]{max-width:24rem}.facts[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem 2.5rem;margin:0;padding:.75rem 1rem;border-bottom:1px solid var(--%NS%bs-border-color-translucent)}.facts[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%]{font-size:.75rem;font-weight:400;color:var(--%NS%bs-secondary-color)}.facts[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%]{margin:0;font-weight:600}.editor-section[_ngcontent-%COMP%]{padding:1rem;border-bottom:1px solid var(--%NS%bs-border-color-translucent)}.section-title[_ngcontent-%COMP%]{display:flex;gap:.5rem;align-items:baseline;justify-content:space-between;margin-bottom:.5rem}.section-title.folded[_ngcontent-%COMP%]{margin-bottom:0}.section-toggle[_ngcontent-%COMP%]{display:inline-flex;gap:.5rem;align-items:baseline;padding:0;font:inherit;color:inherit;cursor:pointer;background:none;border:0}.section-toggle[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{width:.75rem;font-size:.75rem;color:var(--%NS%bs-secondary-color)}.title-side[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem;align-items:center;justify-content:flex-end}.state-hint[_ngcontent-%COMP%]{margin:0;padding:.75rem 1rem}`],changeDetection:1})}return n})();var Pn=()=>({action:`group`});var U=n=>({count:n});var Gn=n=>({free:n});var ct=n=>({name:n});var Bn=(n,d)=>d.group._GroupId;var pt=(n,d)=>d.key;function Vn(n,d){if(n&1&&(eI(0),cL(1,`translate`)),n&2){let t=LD(2);Bv(`
          `,pL(1,1,`group.page.fig.groups.coordinator`,eL(4,U,t.groupsWithCoordinator)),`
        `)}}function Fn(n,d){if(n&1&&(eI(0),cL(1,`translate`)),n&2){let t=LD(3);Bv(`
            \xB7 `,pL(1,1,`group.page.fig.scenes.attention`,eL(4,U,t.scenesToCheck)),`
          `)}}function Dn(n,d){if(n&1&&(eI(0,`
      `),Ru(1,`div`,5),eI(2,`
        `),Ru(3,`div`,6),eI(4,`
          `),Ju(5,`span`),eI(6),cL(7,`translate`),Rv(),eI(8,`
        `),Ru(9,`div`,8),eI(10),Rv(),eI(11,`
        `),Ru(12,`div`,9),eI(13),cL(14,`translate`),xD(15,Fn,2,6),Rv(),eI(16,`
      `),Rv(),eI(17,`
    `)),n&2){let t=LD(2);NC(5),Az(Zz(`dot dot-`,t.scenesToCheck?`warning`:`secondary`)),NC(),Bv(``,uL(7,7,`group.page.fig.scenes`),`
        `),NC(4),jv(t.sceneCount),NC(3),Bv(`
          `,pL(14,9,`group.page.fig.scenes.detail`,eL(12,U,t.groupsWithScenes)),`
          `),NC(2),MD(t.scenesToCheck?15:-1)}}function An(n,d){if(n&1&&(eI(0),cL(1,`translate`)),n&2){let t=LD(2);Bv(`
          `,pL(1,1,`group.page.fig.devices.detail`,eL(4,Gn,t.groupableNotInAGroup)),`
        `)}}function Ln(n,d){if(n&1&&(eI(0),cL(1,`translate`)),n&2){let t=LD(2);Bv(`
          `,uL(1,1,t.groupsNeedingAttention?`group.page.fig.attention.some`:`group.page.fig.attention.none`),`
        `)}}function Rn(n,d){if(n&1){let t=lz();eI(0,`
  `),Ru(1,`div`,4),eI(2,`
    `),Ru(3,`div`,5),eI(4,`
      `),Ru(5,`div`,6),Ju(6,`span`,7),eI(7),cL(8,`translate`),Rv(),eI(9,`
      `),Ru(10,`div`,8),eI(11),Rv(),eI(12,`
      `),Ru(13,`div`,9),eI(14,`
        `),xD(15,Vn,2,6),Rv(),eI(16,`
    `),Rv(),eI(17,`
    `),xD(18,Dn,18,14),Ru(19,`div`,5),eI(20,`
      `),Ru(21,`div`,6),Ju(22,`span`,7),eI(23),cL(24,`translate`),Rv(),eI(25,`
      `),Ru(26,`div`,8),eI(27),Rv(),eI(28,`
      `),Ru(29,`div`,9),eI(30,`
        `),xD(31,An,2,6),Rv(),eI(32,`
    `),Rv(),eI(33,`
    `),Ru(34,`div`,5),eI(35,`
      `),Ru(36,`div`,6),eI(37,`
        `),Ju(38,`span`),eI(39),cL(40,`translate`),Rv(),eI(41,`
      `),Ru(42,`div`,8),eI(43),Rv(),eI(44,`
      `),Ru(45,`div`,9),eI(46,`
        `),xD(47,Ln,2,3),Rv(),eI(48,`
    `),Rv(),eI(49,`
    `),Ru(50,`div`,5),eI(51,`
      `),Ru(52,`div`,6),eI(53,`
        `),Ju(54,`span`),eI(55),cL(56,`translate`),Rv(),eI(57,`
      `),Ru(58,`div`,8),eI(59),cL(60,`translate`),Rv(),eI(61,`
      `),Ru(62,`div`,10),eI(63,`
        `),Ru(64,`button`,11),np(`click`,function(){$k(t);let l=LD();return Zk(l.scanGroups())}),eI(65),cL(66,`translate`),Rv(),eI(67,`
        `),Ru(68,`a`,12),eI(69),cL(70,`translate`),Rv(),eI(71,`
      `),Rv(),eI(72,`
    `),Rv(),eI(73,`
  `),Rv(),eI(74,`
`)}if(n&2){let t=LD();NC(7),jv(uL(8,24,`group.page.fig.groups`)),NC(4),jv(t.loaded?t.rows.length:`—`),NC(4),MD(t.loaded?15:-1),NC(3),MD(t.sceneGroups?18:-1),NC(5),jv(uL(24,26,`group.page.fig.devices`)),NC(4),jv(t.loaded?t.devicesInAGroup:`—`),NC(4),MD(t.loaded?31:-1),NC(3),WD(`figure-warning`,t.groupsNeedingAttention>0),NC(4),Az(Zz(`dot dot-`,t.loaded?t.groupsNeedingAttention?`warning`:`success`:`secondary`)),NC(),Bv(``,uL(40,28,`group.page.fig.attention`),`
      `),NC(4),jv(t.loaded?t.groupsNeedingAttention:`—`),NC(4),MD(t.loaded?47:-1),NC(7),Az(Zz(`dot dot-`,t.scanStatus===`scan`?`info`:`secondary`)),NC(),Bv(``,uL(56,30,`group.page.fig.scan`),`
      `),NC(4),Bv(`
        `,uL(60,32,t.scanStatus===`scan`?`group.page.fig.scan.running`:`group.page.fig.scan.ready`),`
      `),NC(5),Pv(`disabled`,t.scanStatus===`scan`),NC(),Bv(`
          `,uL(66,34,`admin.groups.scan.all`),`
        `),NC(3),Pv(`queryParams`,Jz(38,Pn)),NC(),Bv(``,uL(70,36,`group.page.fig.scan.link`),` →`)}}function Wn(n,d){n&1&&(eI(0,`
  `),Ru(1,`div`,13),eI(2,`
    `),Ju(3,`b`,14),eI(4,`
    `),Ju(5,`div`,15),eI(6,`
  `),Rv(),eI(7,`
`))}function jn(n,d){n&1&&(eI(0,`
  `),Ru(1,`div`,16),eI(2,`
    `),Ru(3,`div`),eI(4,`
      `),Ju(5,`b`,17),eI(6,`
      `),Ju(7,`div`,18),eI(8,`
    `),Rv(),eI(9,`
    `),Ru(10,`a`,19),eI(11),cL(12,`translate`),Rv(),eI(13,`
  `),Rv(),eI(14,`
`)),n&2&&(NC(11),jv(uL(12,1,`admin.groups.off.link`)))}function Hn(n,d){n&1&&(eI(0,`
          `),Ru(1,`div`,23),eI(2),cL(3,`translate`),Rv(),eI(4,`
        `)),n&2&&(NC(2),jv(uL(3,1,`group.reloadplugin.alert.subject`)))}function zn(n,d){if(n&1){let t=lz();eI(0,`
    `),Ru(1,`div`,20),eI(2,`
      `),Ju(3,`i`,21),eI(4,`
      `),Ru(5,`div`),eI(6),cL(7,`translate`),xD(8,Hn,5,3),Rv(),eI(9,`
      `),Ru(10,`button`,22),cL(11,`translate`),np(`click`,function(){$k(t);let l=LD(2);return Zk(l.sent=!1)}),Rv(),eI(12,`
    `),Rv(),eI(13,`
  `)}if(n&2){let t=LD(2);NC(6),Bv(`
        `,uL(7,3,`group.page.sent`),`
        `),NC(2),MD(t.restartNeeded?8:-1),NC(2),Qu(`aria-label`,uL(11,5,`group.reloadplugin.alert.cancel`))}}function $n(n,d){if(n&1){let t=lz();eI(0,`
    `),Ru(1,`div`,24),cL(2,`translate`),eI(3,`
      `),Ru(4,`button`,25),np(`click`,function(){$k(t);let l=LD(2);return Zk(l.showGroups())}),eI(5),cL(6,`translate`),Rv(),eI(7,`
      `),Ru(8,`button`,25),np(`click`,function(){$k(t);let l=LD(2);return Zk(l.showScenes())}),eI(9),cL(10,`translate`),Rv(),eI(11,`
    `),Rv(),eI(12,`
  `)}if(n&2){let t=LD(2);NC(),Qu(`aria-label`,uL(2,13,`group.page.view`)),NC(3),WD(`btn-primary`,!t.byScene)(`btn-outline-primary`,t.byScene),Qu(`aria-pressed`,!t.byScene),NC(),Bv(`
        `,uL(6,15,`group.page.view.groups`),`
      `),NC(3),WD(`btn-primary`,t.byScene)(`btn-outline-primary`,!t.byScene),Qu(`aria-pressed`,t.byScene),NC(),Bv(`
        `,uL(10,17,`group.page.view.scenes`),`
      `)}}function Un(n,d){if(n&1){let t=lz();eI(0,`
    `),Ru(1,`app-scenes-overview`,26),np(`changed`,function(){$k(t);let l=LD(2);return Zk(l.readScenes())})(`openScene`,function(l){$k(t);let m=LD(2);return Zk(m.openScene(l))}),Rv(),eI(2,`
  `)}if(n&2){let t=LD(2);NC(),Pv(`groups`,t.sceneGroups)(`endpoints`,t.endpoints)}}function qn(n,d){n&1&&(eI(0,`
          `),Ru(1,`p`,37),Ju(2,`i`,38),eI(3),cL(4,`translate`),Rv(),eI(5,`
        `)),n&2&&(NC(3),jv(uL(4,1,`group.page.loading`)))}function Kn(n,d){n&1&&(eI(0,`
          `),Ru(1,`p`,37),eI(2),cL(3,`translate`),Rv(),eI(4,`
        `)),n&2&&(NC(2),jv(uL(3,1,`group.page.none`)))}function Zn(n,d){if(n&1&&(eI(0,`
            `),Ru(1,`li`),eI(2,`
              `),Ru(3,`button`,39),eI(4,`
                `),Ru(5,`span`),eI(6,`
                  `),Ru(7,`b`),eI(8),cL(9,`translate`),Rv(),eI(10,`
                  `),Ru(11,`span`,40),eI(12),cL(13,`translate`),Rv(),eI(14,`
                `),Rv(),eI(15,`
              `),Rv(),eI(16,`
            `),Rv(),eI(17,`
          `)),n&2){let t=LD(3);NC(8),jv(t.draft.name.trim()||uL(9,2,`group.page.newname`)),NC(4),jv(uL(13,4,`group.page.facts.new`))}}function Xn(n,d){n&1&&(eI(0),cL(1,`translate`)),n&2&&Bv(`
                      \xB7 `,pL(1,1,`group.page.scenes.count`,eL(4,U,d)),`
                    `)}function Jn(n,d){n&1&&(eI(0),cL(1,`translate`)),n&2&&Bv(`
                      \xB7 `,uL(1,1,`group.page.coordinator.short`),`
                    `)}function Yn(n,d){if(n&1&&(eI(0,`
                  `),Ru(1,`span`,45),eI(2),cL(3,`translate`),Rv(),eI(4,`
                `)),n&2){let t=LD().$implicit;NC(2),jv(pL(3,1,`group.page.pill.down`,eL(4,U,t.down)))}}function Qn(n,d){n&1&&(eI(0,`
                  `),Ru(1,`span`,46),eI(2),cL(3,`translate`),Rv(),eI(4,`
                `)),n&2&&(NC(2),jv(uL(3,1,`group.page.pill.ok`)))}function ei(n,d){n&1&&(eI(0,`
                  `),Ru(1,`span`,47),eI(2),cL(3,`translate`),Rv(),eI(4,`
                `)),n&2&&(NC(2),jv(uL(3,1,`group.page.pill.empty`)))}function ti(n,d){if(n&1){let t=lz();eI(0,`
            `),Ru(1,`li`),eI(2,`
              `),Ru(3,`button`,41),np(`click`,function(){let l=$k(t).$implicit,m=LD(3);return Zk(m.select(l.group._GroupId))}),eI(4,`
                `),Ru(5,`span`,42),eI(6,`
                  `),Ru(7,`b`,43),eI(8),Rv(),eI(9,`
                  `),Ru(10,`span`,40),eI(11,`
                    `),Ru(12,`span`,44),eI(13),Rv(),eI(14),cL(15,`translate`),xD(16,Xn,2,6),xD(17,Jn,2,3),Rv(),eI(18,`
                `),Rv(),eI(19,`
                `),xD(20,Yn,5,6)(21,Qn,5,3)(22,ei,5,3),Rv(),eI(23,`
            `),Rv(),eI(24,`
          `)}if(n&2){let t,o=d.$implicit,l=LD(3);NC(3),WD(`active`,l.draft?.id===o.group._GroupId),Qu(`aria-current`,l.draft?.id===o.group._GroupId?`true`:null),NC(5),jv(o.group.GroupName),NC(5),jv(o.group._GroupId),NC(),Bv(` \xB7
                    `,pL(15,9,`group.page.members.count`,eL(12,U,o.members.length)),`
                    `),NC(2),MD((t=l.sceneCountOf(o.group._GroupId))?16:-1,t),NC(),MD(o.coordinator?17:-1),NC(3),MD(o.down?20:o.members.length?21:22)}}function ni(n,d){if(n&1){let t=lz();eI(0,`
          `),Ru(1,`div`,48),eI(2,`
            `),Ru(3,`span`),eI(4),cL(5,`translate`),cL(6,`translate`),Rv(),eI(7,`
            `),Ru(8,`span`,49),eI(9,`
              `),Ru(10,`button`,50),np(`click`,function(){$k(t);let l=LD(3);return Zk(l.pendingSelect=null)}),eI(11),cL(12,`translate`),Rv(),eI(13,`
              `),Ru(14,`button`,51),np(`click`,function(){$k(t);let l=LD(3);return Zk(l.confirmSwitch())}),eI(15),cL(16,`translate`),Rv(),eI(17,`
            `),Rv(),eI(18,`
          `),Rv(),eI(19,`
        `)}if(n&2){let t=LD(3);NC(4),jv(pL(6,5,`group.page.switch.confirm`,eL(12,ct,t.draft?.name||uL(5,3,`group.page.newname`)))),NC(7),Bv(`
                `,uL(12,8,`group.page.switch.keep`),`
              `),NC(4),Bv(`
                `,uL(16,10,`group.page.discard`),`
              `)}}function ii(n,d){n&1&&(eI(0,`
          `),Ru(1,`p`,52),eI(2),cL(3,`translate`),Rv(),eI(4,`
        `)),n&2&&(NC(2),jv(uL(3,1,`group.page.select`)))}function oi(n,d){if(n&1&&(eI(0,`
              `),Ru(1,`span`,70),eI(2),cL(3,`translate`),Rv(),eI(4,`
            `)),n&2){let t=LD(4);NC(2),jv(pL(3,1,`group.page.unsaved`,eL(4,U,t.changes)))}}function ai(n,d){if(n&1&&eI(0),n&2){let t=LD(4);Bv(`
                  `,t.draft.id,`
                `)}}function ri(n,d){if(n&1){let t=lz();eI(0,`
                  `),Ru(1,`input`,71),cL(2,`translate`),_O(),lI(`ngModelChange`,function(l){$k(t);let m=LD(4);return Vz(m.draft.requestedId,l)||(m.draft.requestedId=l),Zk(l)}),Rv(),eI(3,`
                `)}if(n&2){let t=LD(4);NC(),WD(`is-invalid`,t.requestedIdProblem),Pv(`placeholder`,uL(2,4,`group.page.facts.new`)),sI(`ngModel`,t.draft.requestedId),LO()}}function li(n,d){if(n&1&&(eI(0,`
              `),Ru(1,`div`),eI(2,`
                `),Ru(3,`dt`),eI(4),cL(5,`translate`),Rv(),eI(6,`
                `),Ru(7,`dd`),eI(8),Rv(),eI(9,`
              `),Rv(),eI(10,`
            `)),n&2){let t=LD(4);NC(4),jv(uL(5,2,`group.page.facts.widget`)),NC(4),jv(t.selectedRow.group.WidgetStyle||t.selectedRow.group.Cluster)}}function si(n,d){if(n&1&&(eI(0,`
            `),Ru(1,`p`,72),eI(2),cL(3,`translate`),Rv(),eI(4,`
          `)),n&2){let t=LD(4);NC(),WD(`text-danger`,t.requestedIdProblem),NC(),Bv(`
              `,uL(3,3,t.requestedIdProblem||`group.page.id.hint`),`
            `)}}function di(n,d){if(n&1){let t=lz();eI(0,`
                  `),Ru(1,`button`,73),np(`click`,function(){$k(t);let l=LD(4);return Zk(l.toggleMembers())}),eI(2,`
                    `),Ju(3,`i`,74),eI(4),cL(5,`translate`),Rv(),eI(6,`
                `)}if(n&2){let t=LD(4);NC(),Qu(`aria-expanded`,!t.membersHidden),NC(2),WD(`fa-chevron-right`,t.membersHidden)(`fa-chevron-down`,!t.membersHidden),NC(),Bv(`
                    `,uL(5,6,`group.page.members`),`
                  `)}}function ci(n,d){n&1&&(eI(0),cL(1,`translate`)),n&2&&Bv(`
                  `,uL(1,1,`group.page.members`),`
                `)}function pi(n,d){if(n&1&&(eI(0,`
                              `),Ru(1,`span`,40),eI(2),cL(3,`translate`),Rv(),eI(4,`
                            `)),n&2){let t=LD().$implicit;NC(2),jv(uL(3,1,`group.page.`+t.status))}}function mi(n,d){n&1&&(eI(0,`
                              `),Ru(1,`span`,40),eI(2),cL(3,`translate`),Rv(),eI(4,`
                            `)),n&2&&(NC(2),jv(uL(3,1,`group.page.notgroupable`)))}function _i(n,d){if(n&1&&(eI(0,`
                              `),Ru(1,`span`),eI(2),cL(3,`healthLabel`),cL(4,`translate`),Rv(),eI(5,`
                            `)),n&2){let t=LD().$implicit,o=LD(5);NC(),Az(Zz(`badge rounded-pill health-`,o.healthTone(t.health))),NC(),jv(uL(4,6,uL(3,4,t.health)))}}function ui(n,d){if(n&1){let t=lz();eI(0,`
                        `),Ru(1,`tr`),eI(2,`
                          `),Ru(3,`td`),eI(4,`
                            `),Ru(5,`span`),eI(6),Rv(),eI(7,`
                            `),xD(8,pi,5,3)(9,mi,5,3),Rv(),eI(10,`
                          `),Ru(11,`td`),eI(12),Ru(13,`span`,78),eI(14),Rv(),eI(15,`
                          `),Rv(),eI(16,`
                          `),Ru(17,`td`,44),eI(18),Rv(),eI(19,`
                          `),Ru(20,`td`),eI(21,`
                            `),xD(22,_i,6,8),Rv(),eI(23,`
                          `),Ru(24,`td`,79),eI(25,`
                            `),Ru(26,`button`,50),np(`click`,function(){let l=$k(t).$implicit,m=LD(5);return Zk(m.toggleRemove(l))}),eI(27),cL(28,`translate`),Rv(),eI(29,`
                          `),Rv(),eI(30,`
                        `),Rv(),eI(31,`
                      `)}if(n&2){let t=d.$implicit;NC(),WD(`added`,t.status===`added`)(`removed`,t.status===`removed`),NC(4),WD(`text-decoration-line-through`,t.status===`removed`),NC(),jv(t.widgets.length?t.widgets.join(` · `):t.deviceName),NC(2),MD(t.status!==`kept`?8:t.groupable?-1:9),NC(4),Bv(`
                            `,t.model||t.deviceName,`
                            `),NC(2),jv(t.nwkId),NC(4),jv(t.ep),NC(4),MD(t.health?22:-1),NC(5),Bv(`
                              `,uL(28,13,t.status===`kept`?`group.page.remove`:`group.page.undo`),`
                            `)}}function xi(n,d){if(n&1&&(eI(0,`
                `),Ru(1,`div`,75),eI(2,`
                  `),Ru(3,`table`,76),eI(4,`
                    `),Ru(5,`thead`),eI(6,`
                      `),Ru(7,`tr`),eI(8,`
                        `),Ru(9,`th`),eI(10),cL(11,`translate`),Rv(),eI(12,`
                        `),Ru(13,`th`),eI(14),cL(15,`translate`),Rv(),eI(16,`
                        `),Ru(17,`th`),eI(18),cL(19,`translate`),Rv(),eI(20,`
                        `),Ru(21,`th`),eI(22),cL(23,`translate`),Rv(),eI(24,`
                        `),Ru(25,`th`),eI(26,`
                          `),Ru(27,`span`,77),eI(28),cL(29,`translate`),Rv(),eI(30,`
                        `),Rv(),eI(31,`
                      `),Rv(),eI(32,`
                    `),Rv(),eI(33,`
                    `),Ru(34,`tbody`),eI(35,`
                      `),PD(36,ui,32,15,null,null,pt),Rv(),eI(38,`
                  `),Rv(),eI(39,`
                `),Rv(),eI(40,`
              `)),n&2){let t=LD(4);NC(10),jv(uL(11,5,`group.page.col.widget`)),NC(4),jv(uL(15,7,`group.page.col.device`)),NC(4),jv(uL(19,9,`group.page.col.ep`)),NC(4),jv(uL(23,11,`group.page.col.health`)),NC(6),jv(uL(29,13,`group.page.remove`)),NC(8),RD(t.draft.members)}}function gi(n,d){n&1&&(eI(0,`
                `),Ru(1,`p`,80),eI(2),cL(3,`translate`),Rv(),eI(4,`
              `)),n&2&&(NC(2),jv(uL(3,1,`group.page.members.none`)))}function Ci(n,d){if(n&1){let t=lz();eI(0,`
                      `),eI(1,`
                      `),Ru(2,`li`,82),np(`mousedown`,function(l){return l.preventDefault()})(`mouseenter`,function(){let l=$k(t).$index,m=LD(5);return Zk(m.addActive=l)})(`click`,function(){let l=$k(t).$implicit,m=LD(5);return Zk(m.add(l))}),eI(3,`
                        `),Ju(4,`i`,83),eI(5,`
                        `),Ru(6,`span`),eI(7,`
                          `),Ru(8,`b`),eI(9),Rv(),eI(10,`
                          `),Ru(11,`span`,40),eI(12),Ru(13,`span`,44),eI(14),Rv(),eI(15,`
                          `),Rv(),eI(16,`
                        `),Rv(),eI(17,`
                      `),Rv(),eI(18,`
                    `)}if(n&2){let t=d.$implicit,o=d.$index,l=LD(5);NC(2),WD(`active`,o===l.addActive),Pv(`id`,`group-add-`+o),Qu(`aria-selected`,o===l.addActive),NC(7),jv(l.addLabel(t)),NC(3),Bv(`
                            `,t.model||t.deviceName,` \xB7
                            `),NC(2),nI(``,t.nwkId,` / `,t.ep)}}function fi(n,d){if(n&1&&(eI(0,`
                      `),Ru(1,`li`,84),eI(2),cL(3,`translate`),Rv(),eI(4,`
                    `)),n&2){let t=LD(5);NC(2),Bv(`
                        `,uL(3,1,t.addSearch.trim()?`group.page.add.none`:`group.page.add.empty`),`
                      `)}}function hi(n,d){if(n&1&&(eI(0,`
                  `),Ru(1,`ul`,81),eI(2,`
                    `),PD(3,Ci,19,8,null,null,pt,!1,fi,5,3),Rv(),eI(6,`
                `)),n&2){let t=LD(4);NC(3),RD(t.candidates)}}function bi(n,d){if(n&1){let t=lz();eI(0,`
            `),Ru(1,`app-group-scenes`,85),np(`changed`,function(){$k(t);let l=LD(4);return Zk(l.readScenes())}),Rv(),eI(2,`
          `)}if(n&2){let t=LD(4);NC(),Pv(`groupId`,t.draft.id)(`revision`,t.rows)(`enabled`,t.scenesEnabled)(`endpoints`,t.endpoints)(`focusScene`,t.focusScene)}}function vi(n,d){if(n&1){let t=lz();eI(0,`
            `),Ru(1,`div`,86),eI(2,`
              `),Ru(3,`span`),eI(4),cL(5,`translate`),Rv(),eI(6,`
              `),Ru(7,`span`,49),eI(8,`
                `),Ru(9,`button`,50),np(`click`,function(){$k(t);let l=LD(4);return Zk(l.confirmDelete=!1)}),eI(10),cL(11,`translate`),Rv(),eI(12,`
                `),Ru(13,`button`,87),np(`click`,function(){$k(t);let l=LD(4);return Zk(l.delete())}),eI(14),cL(15,`translate`),Rv(),eI(16,`
              `),Rv(),eI(17,`
            `),Rv(),eI(18,`
          `)}if(n&2){let t=LD(4);NC(4),jv(pL(5,4,`group.page.delete.confirm`,eL(11,ct,t.selectedRow==null?null:t.selectedRow.group.GroupName))),NC(6),Bv(`
                  `,uL(11,7,`group.page.cancel`),`
                `),NC(3),Pv(`disabled`,t.saving),NC(),Bv(`
                  `,uL(15,9,`group.page.delete.yes`),`
                `)}}function Si(n,d){if(n&1){let t=lz();eI(0,`
              `),Ru(1,`button`,88),np(`click`,function(){$k(t);let l=LD(4);return Zk(l.confirmDelete=!0)}),eI(2),cL(3,`translate`),Rv(),eI(4,`
            `)}n&2&&(NC(2),Bv(`
                `,uL(3,1,`group.page.delete`),`
              `))}function wi(n,d){n&1&&(eI(0,`
              `),Ru(1,`span`,89),eI(2),cL(3,`translate`),Rv(),eI(4,`
            `)),n&2&&(NC(2),jv(uL(3,1,`group.page.invalid`)))}function yi(n,d){n&1&&(eI(0,`
                `),Ju(1,`span`,90),eI(2,`
              `))}function Ei(n,d){if(n&1){let t=lz();eI(0,`
          `),Ru(1,`div`,53),eI(2,`
            `),Ru(3,`div`,54),eI(4,`
              `),Ru(5,`label`,55),eI(6),cL(7,`translate`),Rv(),eI(8,`
              `),Ru(9,`input`,56),_O(),lI(`ngModelChange`,function(l){$k(t);let m=LD(3);return Vz(m.draft.name,l)||(m.draft.name=l),Zk(l)}),Rv(),eI(10,`
            `),Rv(),eI(11,`
            `),xD(12,oi,5,6),Rv(),eI(13,`

          `),Ru(14,`dl`,57),eI(15,`
            `),Ru(16,`div`),eI(17,`
              `),Ru(18,`dt`),eI(19,`
                `),Ru(20,`label`,58),eI(21),cL(22,`translate`),Rv(),eI(23,`
              `),Rv(),eI(24,`
              `),Ru(25,`dd`,44),eI(26,`
                `),xD(27,ai,1,1)(28,ri,4,6),Rv(),eI(29,`
            `),Rv(),eI(30,`
            `),xD(31,li,11,4),Rv(),eI(32,`

          `),xD(33,si,5,5),Ru(34,`div`,59),eI(35,`
            `),Ru(36,`div`,60),eI(37,`
              `),Ru(38,`input`,61),_O(),lI(`ngModelChange`,function(l){$k(t);let m=LD(3);return Vz(m.draft.coordinator,l)||(m.draft.coordinator=l),Zk(l)}),Rv(),eI(39,`
              `),Ru(40,`label`,62),eI(41),cL(42,`translate`),Rv(),eI(43,`
            `),Rv(),eI(44,`
            `),Ru(45,`span`,40),eI(46),cL(47,`translate`),Rv(),eI(48,`
          `),Rv(),eI(49,`

          `),Ru(50,`div`,59),eI(51,`
            `),Ru(52,`div`,63),eI(53,`
              `),Ru(54,`h2`,30),eI(55,`
                `),xD(56,di,7,8)(57,ci,2,3),Rv(),eI(58,`
              `),Ru(59,`span`,40),eI(60),cL(61,`translate`),Rv(),eI(62,`
            `),Rv(),eI(63,`
            `),Ru(64,`div`,64),eI(65,`
              `),xD(66,xi,41,15)(67,gi,5,3),Ru(68,`div`,65),eI(69,`
                `),Ru(70,`input`,66),cL(71,`translate`),cL(72,`translate`),_O(),lI(`ngModelChange`,function(l){$k(t);let m=LD(3);return Vz(m.addSearch,l)||(m.addSearch=l),Zk(l)}),np(`ngModelChange`,function(){$k(t);let l=LD(3);return Zk(l.onAddSearch())})(`focus`,function(){$k(t);let l=LD(3);return Zk(l.openAdd())})(`click`,function(){$k(t);let l=LD(3);return Zk(l.addOpen=!0)})(`blur`,function(){$k(t);let l=LD(3);return Zk(l.addOpen=!1)})(`keydown`,function(l){$k(t);let m=LD(3);return Zk(m.onAddKey(l))}),Rv(),eI(73,`
                `),xD(74,hi,7,1),Ru(75,`span`,40),eI(76),cL(77,`translate`),Rv(),eI(78,`
              `),Rv(),eI(79,`
            `),Rv(),eI(80,`
          `),Rv(),eI(81,`

          `),xD(82,bi,3,5),xD(83,vi,19,13),Ru(84,`div`,67),eI(85,`
            `),xD(86,Si,5,3),xD(87,wi,5,3),Ru(88,`button`,68),np(`click`,function(){$k(t);let l=LD(3);return Zk(l.discard())}),eI(89),cL(90,`translate`),Rv(),eI(91,`
            `),Ru(92,`button`,69),np(`click`,function(){$k(t);let l=LD(3);return Zk(l.save())}),eI(93,`
              `),xD(94,yi,3,0),eI(95),cL(96,`translate`),Rv(),eI(97,`
          `),Rv(),eI(98,`
        `)}if(n&2){let t=LD(3);NC(6),jv(uL(7,32,`group.page.name`)),NC(3),sI(`ngModel`,t.draft.name),LO(),NC(3),MD(t.changes?12:-1),NC(9),jv(uL(22,34,`group.page.facts.id`)),NC(6),MD(t.draft.id?27:28),NC(4),MD(t.selectedRow?.group.WidgetStyle||t.selectedRow?.group.Cluster?31:-1),NC(2),MD(t.draft.id?-1:33),NC(5),sI(`ngModel`,t.draft.coordinator),LO(),NC(3),jv(uL(42,36,`group.page.coord.title`)),NC(5),jv(uL(47,38,`group.page.coord.text`)),NC(6),WD(`folded`,t.membersHidden),NC(4),MD(t.draft.id?56:57),NC(4),jv(pL(61,40,`group.page.members.after`,eL(53,U,t.membersAfterSave))),NC(4),Pv(`hidden`,t.membersHidden),NC(2),MD(t.draft.members.length?66:67),NC(4),sI(`ngModel`,t.addSearch),Pv(`placeholder`,uL(71,43,`group.page.add`)),Qu(`aria-expanded`,t.addOpen)(`aria-activedescendant`,t.addOpen&&t.candidates.length?`group-add-`+t.addActive:null)(`aria-label`,uL(72,45,`group.page.add`)),LO(),NC(4),MD(t.addOpen?74:-1),NC(2),jv(uL(77,47,`group.page.add.hint`)),NC(6),MD(t.draft.id?82:-1),NC(),MD(t.confirmDelete?83:-1),NC(3),MD(t.draft.id?86:-1),NC(),MD(!t.valid&&t.changes?87:-1),NC(),Pv(`disabled`,!t.changes||t.saving),NC(),Bv(`
              `,uL(90,49,`group.page.discard`),`
            `),NC(3),Pv(`disabled`,!t.changes||!t.valid||t.saving),NC(2),MD(t.saving?94:-1),NC(),Bv(`
              `,uL(96,51,`group.page.save`),`
            `)}}function Ii(n,d){if(n&1){let t=lz();eI(0,`
    `),Ru(1,`div`,27),eI(2,`
      `),Ru(3,`aside`,28),cL(4,`translate`),eI(5,`
        `),Ru(6,`div`,29),eI(7,`
          `),Ru(8,`h2`,30),eI(9),cL(10,`translate`),Rv(),eI(11,`
          `),Ru(12,`button`,31),np(`click`,function(){$k(t);let l=LD(2);return Zk(l.select(`new`))}),eI(13,`
            `),Ju(14,`i`,32),eI(15),cL(16,`translate`),Rv(),eI(17,`
        `),Rv(),eI(18,`
        `),Ru(19,`div`,33),eI(20,`
          `),Ru(21,`input`,34),cL(22,`translate`),cL(23,`translate`),_O(),lI(`ngModelChange`,function(l){$k(t);let m=LD(2);return Vz(m.search,l)||(m.search=l),Zk(l)}),Rv(),eI(24,`
        `),Rv(),eI(25,`
        `),xD(26,qn,6,3)(27,Kn,5,3),Ru(28,`ul`,35),eI(29,`
          `),xD(30,Zn,18,6),PD(31,ti,25,14,null,null,Bn),Rv(),eI(33,`
      `),Rv(),eI(34,`

      `),Ru(35,`section`,36),eI(36,`
        `),xD(37,ni,20,14),xD(38,ii,5,3)(39,Ei,99,55),Rv(),eI(40,`
    `),Rv(),eI(41,`
  `)}if(n&2){let t=LD(2);NC(3),Qu(`aria-label`,uL(4,10,`group.page.list`)),NC(6),jv(uL(10,12,`group.page.list`)),NC(6),Bv(``,uL(16,14,`group.page.new`),`
          `),NC(6),sI(`ngModel`,t.search),Pv(`placeholder`,uL(22,16,`group.page.search`)),Qu(`aria-label`,uL(23,18,`group.page.search`)),LO(),NC(5),MD(t.loaded?t.rows.length?-1:27:26),NC(4),MD(t.draft&&!t.draft.id?30:-1),NC(),RD(t.filteredRows),NC(6),MD(t.pendingSelect?37:-1),NC(),MD(t.draft?39:38)}}function Mi(n,d){if(n&1&&(eI(0,`
  `),xD(1,zn,14,7),xD(2,$n,13,19),xD(3,Un,3,2)(4,Ii,42,20)),n&2){let t=LD();NC(),MD(t.sent?1:-1),NC(),MD(t.sceneGroups?2:-1),NC(),MD(t.byScene&&t.sceneGroups?3:4)}}var ki=`enableNativeScenes`;var st=`members`;var Oi=/^[0-9a-f]{1,4}$/i;var Ti=65527;var Ni={GROUP_ID_INVALID:`group.page.id.invalid`,GROUP_ID_RESERVED:`group.page.id.reserved`,GROUP_ID_IN_USE:`group.page.id.inuse`};var Pi=[0,3e3,8e3];var dt=5e3;var mt=(()=>{class n extends p{apiService;headerService;toastr;translate;enabled=!0;starting=!1;loaded=!1;scanStatus=null;scenesEnabled=!1;sceneGroups=null;byScene=!1;focusScene=null;endpoints=/* @__PURE__ */ new Map;membersCollapsed=xe(st);healthTone=hD;rows=[];groupable=/* @__PURE__ */ new Map;coordinatorNwkId=`0000`;coordinatorIeee=``;search=``;addSearch=``;addOpen=!1;addActive=0;selectedId=null;draft=null;pendingSelect=null;confirmDelete=!1;saving=!1;sent=!1;restartNeeded=!1;devices=/* @__PURE__ */ new Map;scanPoll=null;sceneRead=null;scenePoll=null;constructor(t,o,l,m){super(),this.apiService=t,this.headerService=o,this.toastr=l,this.translate=m}ngOnInit(){this.apiService.getPluginhealth().subscribe(t=>{this.starting=t?.GroupStatus===`Starting`,this.enabled=t?.GroupStatus!==void 0&&!this.starting,this.scanStatus=t?.GroupStatus??null,this.enabled?(this.load(),this.scanStatus===`scan`&&this.followScan(),this.readScenesSetting()):this.loaded=!0})}scanGroups(){this.apiService.getRescanGroup().subscribe(()=>{this.toastr.success(this.translate.instant(`api.global.succes.scanlaunched.notify`)),this.scanStatus=`scan`,this.followScan(),this.apiService.getRestartNeeded().subscribe(t=>{t?.RestartNeeded===1&&this.headerService.setRestart(!0)})})}followScan(){this.scanPoll?.unsubscribe(),this.scanPoll=hn$1(dt,dt).pipe(Mi$1(()=>this.apiService.getPluginhealth())).subscribe(t=>{this.scanStatus=t?.GroupStatus??null,this.scanStatus!==`scan`&&(this.scanPoll?.unsubscribe(),this.scanPoll=null,this.load())}),this.subs.sink=this.scanPoll}readScenesSetting(){this.subs.sink=this.apiService.getSettings().subscribe(t=>{let o=(t||[]).flatMap(l=>l.ListOfSettings||[]).find(l=>l.Name===ki);this.scenesEnabled=!!o&&![`0`,`false`].includes(String(o.current_value))&&!!o.current_value,this.readScenes()})}readScenes(){this.scenesEnabled&&(this.scenePoll?.unsubscribe(),this.sceneRead?.unsubscribe(),this.sceneRead=this.apiService.getAllScenes().subscribe({next:t=>{this.sceneGroups=t||[],this.sceneGroups.some(he)&&(this.scenePoll=hn$1(2e3).subscribe(()=>this.readScenes()),this.subs.sink=this.scenePoll)},error:t=>{t?.error?.error===`SCENES_DISABLED`&&(this.sceneGroups=null,this.byScene=!1)}}),this.subs.sink=this.sceneRead)}showGroups(){this.byScene=!1,this.focusScene=null}showScenes(){this.byScene=!0,this.readScenes()}openScene(t){this.focusScene=t,this.byScene=!1,this.select(t.groupId)}sceneCountOf(t){return this.sceneGroups?.find(o=>o.groupId===t)?.scenes.length??0}get sceneCount(){return(this.sceneGroups||[]).reduce((t,o)=>t+o.scenes.length,0)}get groupsWithScenes(){return(this.sceneGroups||[]).filter(t=>t.scenes.length).length}get scenesToCheck(){return(this.sceneGroups||[]).flatMap(t=>t.scenes).filter(re).length}get devicesInAGroup(){return new Set(this.rows.flatMap(t=>t.members.map(o=>o.nwkId))).size}get groupableNotInAGroup(){let t=new Set(this.rows.flatMap(o=>o.members.map(l=>l.nwkId)));return new Set([...this.groupable.values()].map(o=>o.nwkId).filter(o=>!t.has(o))).size}get groupsWithCoordinator(){return this.rows.filter(t=>t.coordinator).length}get groupsNeedingAttention(){return this.rows.filter(t=>t.down>0).length}get filteredRows(){let t=this.search.trim().toLowerCase();return t?this.rows.filter(o=>o.group.GroupName.toLowerCase().includes(t)||o.group._GroupId.toLowerCase().includes(t)||o.members.some(l=>this.matches(l,t))):this.rows}select(t){if(this.draft&&this.changes>0&&t!==(this.draft.id??`new`)){this.pendingSelect=t;return}this.open(t)}confirmSwitch(){let t=this.pendingSelect;this.pendingSelect=null,this.open(t)}get selectedRow(){return this.rows.find(t=>t.group._GroupId===this.draft?.id)}get changes(){return this.draft?this.draft.members.filter(t=>t.status!==`kept`).length+(this.draft.name.trim()!==this.draft.baseName?1:0)+(this.draft.coordinator!==this.draft.baseCoordinator?1:0):0}get membersHidden(){return this.membersCollapsed&&!!this.draft?.id}toggleMembers(){this.membersCollapsed=!this.membersCollapsed,ge(st,this.membersCollapsed)}get membersAfterSave(){return this.draft?this.draft.members.filter(t=>t.status!==`removed`).length:0}get valid(){return!!this.draft&&!!this.draft.name.trim()&&!this.requestedIdProblem&&(this.membersAfterSave>0||this.draft.coordinator)}get requestedId(){let t=this.draft?.requestedId.trim().toLowerCase();return t?t.padStart(4,`0`):null}get requestedIdProblem(){let t=this.requestedId;return t?Oi.test(t)?parseInt(t,16)===0||parseInt(t,16)>Ti?`group.page.id.reserved`:this.rows.some(o=>o.group._GroupId===t)?`group.page.id.inuse`:null:`group.page.id.invalid`:null}get candidates(){if(!this.draft)return[];let t=this.addSearch.trim().toLowerCase(),o=new Set(this.draft.members.map(l=>l.key));return[...this.groupable.values()].filter(l=>!o.has(l.key)&&(!t||this.matches(l,t))).sort((l,m)=>this.addLabel(l).localeCompare(this.addLabel(m))||l.key.localeCompare(m.key))}addLabel(t){return t.widgets.join(` · `)||t.deviceName||t.nwkId}openAdd(){this.addOpen=!0,this.addActive=0}onAddSearch(){this.addOpen=!0,this.addActive=0}onAddKey(t){let o=this.addOpen?this.candidates.length:0;switch(t.key){case`ArrowDown`:case`ArrowUp`:if(t.preventDefault(),!this.addOpen){this.openAdd();return}o&&(this.addActive=(this.addActive+(t.key===`ArrowDown`?1:o-1))%o,this.showActive());break;case`Enter`:o&&(t.preventDefault(),this.add(this.candidates[Math.min(this.addActive,o-1)]));break;case`Escape`:this.addOpen&&(t.preventDefault(),this.addOpen=!1)}}toggleRemove(t){let o=this.draft;o&&(t.status===`added`?o.members=o.members.filter(l=>l!==t):t.status=t.status===`removed`?`kept`:`removed`)}add(t){this.draft&&(this.draft.members.push(x(w({},t),{status:`added`})),this.addSearch=``,this.addActive=Math.min(this.addActive,Math.max(this.candidates.length-1,0)))}showActive(){setTimeout(()=>document.getElementById(`group-add-`+this.addActive)?.scrollIntoView({block:`nearest`}))}discard(){this.open(this.draft?.id??null)}save(){let t=this.draft;if(!t||!this.valid||this.saving)return;let o=t.id?this.rows.map(l=>l.group._GroupId===t.id?this.payloadOfDraft(t):this.payloadOf(l)):[this.payloadOfDraft(t)];this.send(o,t.id??this.requestedId,t.name.trim())}delete(){let t=this.draft?.id;!t||this.saving||(this.confirmDelete=!1,this.send(this.rows.filter(o=>o.group._GroupId!==t).map(o=>this.payloadOf(o)),t,null))}load(t=this.draft?.id??null,o=null){this.subs.sink=Ls({available:this.apiService.getZGroupDevicesAvalaible().pipe(X(()=>ge$1([]))),groups:this.apiService.getZGroups().pipe(X(()=>ge$1([]))),devices:this.apiService.getZDevices().pipe(X(()=>ge$1([])))}).subscribe(({available:l,groups:m,devices:S})=>{this.devices=new Map((S||[]).map(O=>[O._NwkId,O])),this.readGroupable(l||[]),this.rows=(Array.isArray(m)?m:[]).map(O=>this.toRow(O)).sort((O,ut)=>O.group._GroupId.localeCompare(ut.group._GroupId)),this.endpoints=new Map([...this.rows.flatMap(O=>O.members),...this.groupable.values()].map(O=>[R(O.ieee,O.ep),O])),this.loaded=!0,this.readScenes();let Ge=(o?[...this.rows].reverse().find(O=>O.group.GroupName===o)?.group._GroupId:null)??t;(!this.draft||this.changes===0)&&this.open(this.rows.some(O=>O.group._GroupId===Ge)?Ge:this.rows[0]?.group._GroupId??null)})}send(t,o,l){this.saving=!0;let m=!!this.requestedId;(m?this.apiService.createZGroupWithId(t):this.apiService.putZGroups(t)).subscribe({next:()=>{this.saving=!1,this.sent=!0,this.toastr.success(this.translate.instant(`api.global.succes.saved.notify`)),this.apiService.getRestartNeeded().subscribe(S=>{this.restartNeeded=S?.RestartNeeded>0,this.restartNeeded&&this.headerService.setRestart(!0)}),this.draft=null,Pi.forEach(S=>{this.subs.sink=hn$1(S).subscribe(()=>this.load(o,l&&!o?l:null))})},error:S=>{if(this.saving=!1,m){let k=Ni[S?.error?.error];this.toastr.error(k?this.translate.instant(k):S?.status+` `+S?.statusText,this.translate.instant(`api.global.error.notify`))}}})}open(t){if(this.focusScene?.groupId!==t&&(this.focusScene=null),this.confirmDelete=!1,this.addSearch=``,t===`new`){this.draft={id:null,requestedId:``,name:``,coordinator:!1,members:[],baseName:``,baseCoordinator:!1};return}let o=this.rows.find(l=>l.group._GroupId===t);this.draft=o?{id:o.group._GroupId,requestedId:``,name:o.group.GroupName,coordinator:o.coordinator,members:o.members.map(l=>x(w({},l),{status:`kept`})),baseName:o.group.GroupName,baseCoordinator:o.coordinator}:null}readGroupable(t){this.groupable=/* @__PURE__ */ new Map,t.forEach((o,l)=>{if(l===0||o._NwkId===`0000`){this.coordinatorNwkId=o._NwkId||`0000`,this.coordinatorIeee=o.WidgetList?.[0]?.IEEE??``;return}(o.WidgetList||[]).forEach(m=>{let S=Pe(o._NwkId,m.Ep),k=this.groupable.get(S)??this.endpoint(o._NwkId,m.Ep,m.IEEE,!0);m.Name&&!k.widgets.includes(m.Name)&&k.widgets.push(m.Name),this.groupable.set(S,k)})})}toRow(t){let o$1=[],l=!1;return(t.Devices||[]).forEach(m=>{if(m._NwkId===this.coordinatorNwkId||m._NwkId===`0000`){l=!0;return}let S=Pe(m._NwkId,m.Ep);o$1.some(k=>k.key===S)||o$1.push(this.groupable.get(S)??this.endpoint(m._NwkId,m.Ep,m.IEEE,!1))}),{group:t,members:o$1,coordinator:l,down:o$1.filter(m=>o(s(m.health))).length}}endpoint(t,o,l,m){let S=this.devices.get(t);return{key:Pe(t,o),nwkId:t,ep:o,ieee:l||S?.IEEE||``,widgets:[],deviceName:S?.ZDeviceName||t,model:S?.Model||``,health:S?.Health??``,groupable:m}}payloadOf(t){return{_GroupId:t.group._GroupId,GroupName:t.group.GroupName,coordinatorInside:t.coordinator,devicesSelected:(t.group.Devices||[]).map(o=>({_NwkId:o._NwkId,Ep:o.Ep,IEEE:o.IEEE}))}}payloadOfDraft(t){let o=t.members.filter(l=>l.status!==`removed`).map(l=>({_NwkId:l.nwkId,Ep:l.ep,IEEE:l.ieee}));if(t.coordinator){let l=(this.selectedRow?.group.Devices||[]).find(m=>m._NwkId===this.coordinatorNwkId||m._NwkId===`0000`);o.push({_NwkId:l?._NwkId??this.coordinatorNwkId,Ep:l?.Ep??`01`,IEEE:l?.IEEE||this.coordinatorIeee})}return x(w(w({},t.id?{_GroupId:t.id}:{}),this.requestedId?{requestedGroupId:this.requestedId}:{}),{GroupName:t.name.trim(),coordinatorInside:t.coordinator,devicesSelected:o})}matches(t,o){return[t.deviceName,t.model,t.nwkId,...t.widgets].some(l=>(l||``).toLowerCase().includes(o))}static ɵfac=function(o){return new(o||n)(He(ate),He(R$1),He(ux),He(oo))};static ɵcmp=Zu({type:n,selectors:[[`app-group`]],standalone:!1,features:[CD],decls:17,vars:8,consts:[[`active`,`group`],[1,`page-head`],[1,`lead-text`],[`href`,`https://zigbeefordomoticz.github.io/wiki/en-eng/WebUI_Management#group-management`,`target`,`_blank`],[`role`,`status`,1,`figures`],[1,`figure`],[1,`figure-label`],[1,`dot`,`dot-secondary`],[1,`figure-value`],[1,`figure-detail`],[1,`figure-detail`,`figure-actions`],[`type`,`button`,1,`btn`,`btn-outline-primary`,`btn-sm`,3,`click`,`disabled`],[`routerLink`,`/admin`,3,`queryParams`],[`role`,`status`,1,`alert`,`alert-info`],[`translate`,`admin.groups.starting.title`],[`translate`,`admin.groups.starting.text`],[`role`,`status`,1,`alert`,`alert-warning`,`d-flex`,`flex-wrap`,`gap-2`,`align-items-center`,`justify-content-between`],[`translate`,`admin.groups.off.title`],[`translate`,`admin.groups.off.text`],[`routerLink`,`/settings`,1,`btn`,`btn-outline-dark`],[`role`,`status`,1,`alert`,`alert-info`,`d-flex`,`gap-2`,`align-items-start`],[`aria-hidden`,`true`,1,`fa`,`fa-circle-info`,`mt-1`],[`type`,`button`,1,`btn-close`,`ms-auto`,3,`click`],[1,`fw-semibold`,`mt-1`],[`role`,`group`,1,`btn-group`,`btn-group-sm`,`view-switch`],[`type`,`button`,1,`btn`,3,`click`],[3,`changed`,`openScene`,`groups`,`endpoints`],[1,`group-layout`],[1,`card`,`group-list`],[1,`list-head`],[1,`card-title`,`mb-0`],[`type`,`button`,1,`btn`,`btn-primary`,`btn-sm`,3,`click`],[`aria-hidden`,`true`,1,`fa`,`fa-plus`,`me-1`],[1,`list-search`],[`type`,`search`,1,`form-control`,`form-control-sm`,3,`ngModelChange`,`ngModel`,`placeholder`],[1,`list-unstyled`,`mb-0`],[1,`card`,`group-editor`],[1,`hint`,`p-3`,`mb-0`],[1,`fa`,`fa-sync`,`fa-spin`,`me-2`],[`type`,`button`,`aria-current`,`true`,1,`group-item`,`active`],[1,`hint`],[`type`,`button`,1,`group-item`,3,`click`],[1,`min-w-0`],[1,`d-block`,`text-break`],[1,`font-monospace`],[1,`badge`,`rounded-pill`,`health-warning`],[1,`badge`,`rounded-pill`,`health-success`],[1,`badge`,`rounded-pill`,`health-secondary`],[`role`,`alertdialog`,`aria-live`,`polite`,1,`confirm-row`],[1,`d-flex`,`gap-2`],[`type`,`button`,1,`btn`,`btn-outline-secondary`,`btn-sm`,3,`click`],[`type`,`button`,1,`btn`,`btn-danger`,`btn-sm`,3,`click`],[1,`hint`,`p-4`,`mb-0`],[1,`editor-head`],[1,`flex-grow-1`],[`for`,`groupName`,1,`form-label`,`fw-semibold`,`small`,`mb-1`],[`id`,`groupName`,`type`,`text`,`maxlength`,`64`,1,`form-control`,`name-input`,3,`ngModelChange`,`ngModel`],[1,`facts`],[`for`,`groupId`],[1,`editor-section`],[1,`form-check`,`form-switch`],[`id`,`coordinatorMember`,`type`,`checkbox`,`role`,`switch`,1,`form-check-input`,3,`ngModelChange`,`ngModel`],[`for`,`coordinatorMember`,1,`form-check-label`,`fw-semibold`],[1,`section-title`],[`id`,`group-members`,3,`hidden`],[1,`add-member`],[`type`,`search`,`role`,`combobox`,`autocomplete`,`off`,`aria-autocomplete`,`list`,`aria-controls`,`group-add-list`,1,`form-control`,`form-control-sm`,3,`ngModelChange`,`focus`,`click`,`blur`,`keydown`,`ngModel`,`placeholder`],[1,`editor-actions`],[`type`,`button`,1,`btn`,`btn-outline-secondary`,3,`click`,`disabled`],[`type`,`button`,1,`btn`,`btn-primary`,3,`click`,`disabled`],[1,`badge`,`rounded-pill`,`text-bg-primary`],[`id`,`groupId`,`type`,`text`,`autocomplete`,`off`,`maxlength`,`4`,1,`form-control`,`form-control-sm`,`font-monospace`,`group-id`,3,`ngModelChange`,`placeholder`,`ngModel`],[1,`hint`,`group-id-hint`],[`type`,`button`,`aria-controls`,`group-members`,1,`section-toggle`,3,`click`],[`aria-hidden`,`true`,1,`fa`],[1,`table-responsive`],[1,`table`,`table-sm`,`align-middle`,`mb-0`],[1,`visually-hidden`],[1,`hint`,`font-monospace`],[1,`text-end`],[1,`hint`,`mb-0`],[`id`,`group-add-list`,`role`,`listbox`,1,`candidates`,`list-unstyled`,`mb-0`],[`role`,`option`,1,`candidate`,3,`mousedown`,`mouseenter`,`click`,`id`],[`aria-hidden`,`true`,1,`fa`,`fa-plus`],[1,`hint`,`px-2`,`py-1`],[3,`changed`,`groupId`,`revision`,`enabled`,`endpoints`,`focusScene`],[`role`,`alertdialog`,1,`confirm-row`,`danger`],[`type`,`button`,1,`btn`,`btn-danger`,`btn-sm`,3,`click`,`disabled`],[`type`,`button`,1,`btn`,`btn-outline-danger`,`me-auto`,3,`click`],[1,`hint`,`me-auto`],[`aria-hidden`,`true`,1,`spinner-border`,`spinner-border-sm`,`me-1`]],template:function(o,l){o&1&&(xD(0,Rn,75,39),Ju(1,`app-management-tabs`,0),eI(2,`

`),Ru(3,`div`,1),eI(4,`
  `),Ru(5,`p`,2),eI(6),cL(7,`translate`),Rv(),eI(8,`
  `),Ru(9,`a`,3),eI(10),cL(11,`translate`),Rv(),eI(12,`
`),Rv(),eI(13,`

`),xD(14,Wn,8,0)(15,jn,15,3)(16,Mi,5,3)),o&2&&(MD(!l.starting&&l.enabled?0:-1),NC(6),jv(uL(7,4,`group.page.lead`)),NC(4),jv(uL(11,6,`group.page.help`)),NC(4),MD(l.starting?14:l.enabled?16:15))},dependencies:[kh,wp,zg,Zo,Cf,bo,JJ,rD,rt,lt,e9,mD],styles:[`.hint[_ngcontent-%COMP%]{display:block;font-size:.8125rem;font-weight:400;color:var(--%NS%bs-secondary-color)}.card-title[_ngcontent-%COMP%]{font-size:1rem;font-weight:600}.group-layout[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:1rem;align-items:flex-start}.group-list[_ngcontent-%COMP%]{flex:1 1 18rem;max-width:100%;overflow:hidden}.group-editor[_ngcontent-%COMP%]{flex:999 1 34rem;min-width:0}.list-head[_ngcontent-%COMP%]{display:flex;gap:.5rem;align-items:center;justify-content:space-between;padding:.75rem 1rem;border-bottom:1px solid var(--%NS%bs-border-color-translucent)}.list-search[_ngcontent-%COMP%]{padding:.625rem 1rem;border-bottom:1px solid var(--%NS%bs-border-color-translucent)}.group-item[_ngcontent-%COMP%]{display:flex;gap:.75rem;align-items:center;justify-content:space-between;width:100%;padding:.625rem 1rem;font:inherit;color:var(--%NS%bs-body-color);text-align:left;background:none;border:0;border-bottom:1px solid var(--%NS%bs-border-color-translucent)}.group-item[_ngcontent-%COMP%]:hover{background-color:var(--%NS%bs-tertiary-bg)}.group-item.active[_ngcontent-%COMP%]{background-color:var(--%NS%bs-primary-bg-subtle);box-shadow:inset 3px 0 0 var(--%NS%bs-primary)}.min-w-0[_ngcontent-%COMP%]{min-width:0}.editor-head[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.75rem 1rem;align-items:flex-end;padding:1rem;border-bottom:1px solid var(--%NS%bs-border-color-translucent)}.editor-head[_ngcontent-%COMP%]   .name-input[_ngcontent-%COMP%]{max-width:24rem}.facts[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem 2.5rem;margin:0;padding:.75rem 1rem;border-bottom:1px solid var(--%NS%bs-border-color-translucent)}.facts[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%]{font-size:.75rem;font-weight:400;color:var(--%NS%bs-secondary-color)}.facts[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%]{margin:0;font-weight:600}.editor-section[_ngcontent-%COMP%]{padding:1rem;border-bottom:1px solid var(--%NS%bs-border-color-translucent)}.section-title[_ngcontent-%COMP%]{display:flex;gap:.5rem;align-items:baseline;justify-content:space-between;margin-bottom:.5rem}.section-title.folded[_ngcontent-%COMP%]{margin-bottom:0}.section-toggle[_ngcontent-%COMP%]{display:inline-flex;gap:.5rem;align-items:baseline;padding:0;font:inherit;color:inherit;cursor:pointer;background:none;border:0}.section-toggle[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{width:.75rem;font-size:.75rem;color:var(--%NS%bs-secondary-color)}.page-head[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem 1.5rem;align-items:flex-end;justify-content:space-between;margin:0 0 1rem}.page-head[_ngcontent-%COMP%]   .lead-text[_ngcontent-%COMP%]{max-width:48rem;margin:0;color:var(--%NS%bs-secondary-color)}.group-id[_ngcontent-%COMP%]{width:13rem}.group-id-hint[_ngcontent-%COMP%]{margin:0;padding:.5rem 1rem;border-bottom:1px solid var(--%NS%bs-border-color-translucent)}.view-switch[_ngcontent-%COMP%]{margin-bottom:.75rem}.figures[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.75rem;margin:1rem 0}.figure[_ngcontent-%COMP%]{flex:1 1 9.5rem;min-width:0;padding:.75rem 1rem;color:var(--%NS%bs-body-color);text-decoration:none;background-color:var(--%NS%bs-body-bg);border:1px solid var(--%NS%bs-border-color);border-radius:var(--%NS%bs-border-radius-lg)}a.figure[_ngcontent-%COMP%]:hover{border-color:var(--%NS%bs-primary)}.figure-actions[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem;align-items:center;margin-top:.25rem}.figure-warning[_ngcontent-%COMP%]{background-color:var(--%NS%bs-warning-bg-subtle);border-color:var(--%NS%bs-warning-border-subtle)}.figure-label[_ngcontent-%COMP%]{display:flex;gap:.5rem;align-items:center;font-size:.75rem;font-weight:600;color:var(--%NS%bs-secondary-color);text-transform:uppercase;letter-spacing:.04em}.figure-value[_ngcontent-%COMP%]{margin-top:.25rem;font-size:1.375rem;font-weight:600;line-height:1.2;font-variant-numeric:tabular-nums}.figure-detail[_ngcontent-%COMP%]{min-height:1.2rem;font-size:.8125rem;color:var(--%NS%bs-secondary-color)}tr.added[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]{background-color:var(--%NS%bs-success-bg-subtle)}tr.removed[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]{color:var(--%NS%bs-secondary-color);background-color:var(--%NS%bs-danger-bg-subtle)}.add-member[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:.375rem;max-width:32rem;margin-top:.875rem}.candidates[_ngcontent-%COMP%]{max-height:15.5rem;overflow-y:auto;border:1px solid var(--%NS%bs-border-color);border-radius:var(--%NS%bs-border-radius)}.candidate[_ngcontent-%COMP%]{display:flex;gap:.625rem;align-items:center;width:100%;padding:.375rem .625rem;font:inherit;color:var(--%NS%bs-body-color);text-align:left;background:none;border:0;cursor:pointer;border-bottom:1px solid var(--%NS%bs-border-color-translucent)}.candidate.active[_ngcontent-%COMP%]{background-color:var(--%NS%bs-tertiary-bg)}.candidate[_ngcontent-%COMP%]:last-child{border-bottom:0}.candidate[_ngcontent-%COMP%]   i[_ngcontent-%COMP%]{color:var(--%NS%bs-success)}.confirm-row[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem 1rem;align-items:center;justify-content:space-between;margin:1rem 1rem 0;padding:.625rem .875rem;font-size:.875rem;background-color:var(--%NS%bs-warning-bg-subtle);border:1px solid var(--%NS%bs-warning-border-subtle);border-radius:var(--%NS%bs-border-radius)}.confirm-row.danger[_ngcontent-%COMP%]{background-color:var(--%NS%bs-danger-bg-subtle);border-color:var(--%NS%bs-danger-border-subtle)}.editor-actions[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem;align-items:center;justify-content:flex-end;padding:.75rem 1rem;background-color:var(--%NS%bs-tertiary-bg);border-radius:0 0 var(--%NS%bs-border-radius-lg) var(--%NS%bs-border-radius-lg)}`],changeDetection:1})}return n})();function Pe(n,d){return`${n}/${d}`}var Gi=[{path:``,component:mt,data:{title:`group`}}];var _t=(()=>{class n{static ɵfac=function(o){return new(o||n)};static ɵmod=mi$1({type:n});static ɵinj=Gn$1({imports:[by.forChild(Gi),by]})}return n})();var zo=(()=>{class n{static ɵfac=function(o){return new(o||n)};static ɵmod=mi$1({type:n});static ɵinj=Gn$1({imports:[_t,bR,kn$1]})}return n})();export{zo as GroupModule};
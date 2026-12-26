import{$r as uL,$t as ID,An as Ru,B as bR,Cn as PD,Cr as jv,Dn as Qu,Dr as mi,Er as lz,F as Y0,Fn as Vz,Jr as sI,Kn as Zk,L as Zo,Ln as WD,Mr as np,Ot as $k,P as Ur,R as Zp,Rr as oo,Rt as Bv,T as Ef,Tr as lI,U as bo,Vr as qR,Wt as FD,Xn as _O,Xr as tL,Yt as He,ai as xD,at as wp,cr as e9,dn as MD,ei as ux,er as ate,gn as NC,gr as hL,in as Jz,j as Qp,jn as Rv,kn as RD,kr as nI,li as zv,ln as Lv,lr as eI,mt as R,nn as JJ,nr as cL,on as LD,ot as zg,pi as w,qn as Zu,qt as Gn,rn as Ju,sn as LO,tr as by,ur as eL,wn as Pv,wr as kh,zr as pL}from"./main-UFTAEA3H.js";var Pt=[`contentRestart`];var Ot=[`contentReset`];var Nt=[`contentErase`];var Et=[`contentDanger`];var Vt=()=>({action:`plugin`});var z=o=>({count:o});var It=(o,s)=>({count:o,term:s});var Bt=o=>({value:o});var Dt=(o,s)=>s._Theme;var Rt=(o,s)=>s.theme;var Mt=(o,s)=>s.id;var $t=(o,s)=>s.setting.Name;var zt=(o,s)=>s.label;var kt=(o,s)=>s.row.setting.Name;function Lt(o,s){if(o&1&&(eI(0),cL(1,`translate`)),o&2){let t=LD();Bv(`
          `,pL(1,1,`settings.fig.sections`,eL(4,z,t.visibleThemes.length)),`
        `)}}function Wt(o,s){o&1&&eI(0,`
          \u2014
        `)}function jt(o,s){if(o&1&&(eI(0),cL(1,`translate`)),o&2){let t=LD();Bv(`
          `,uL(1,1,t.restartNeeded>0?`settings.fig.pending.needed`:`settings.fig.pending.none`),`
        `)}}function Gt(o,s){o&1&&(eI(0,`
          `),Ru(1,`span`,28),eI(2),Rv(),eI(3,`
        `)),o&2&&(NC(2),jv(s))}function At(o,s){if(o&1){let t=lz();eI(0,`
      `),Ru(1,`button`,26),np(`click`,function(){let i=$k(t).$implicit,d=LD();return Zk(d.selectTheme(i._Theme))}),eI(2,`
        `),Ju(3,`span`,27),cL(4,`translate`),eI(5,`
        `),xD(6,Gt,4,1),Rv(),eI(7,`
    `)}if(o&2){let t,n=s.$implicit,i=LD();NC(),WD(`active`,!i.filtering&&i.theme===n._Theme),Qu(`aria-current`,!i.filtering&&i.theme===n._Theme?`true`:null),NC(2),Pv(`innerHTML`,uL(4,5,`setting.header.`+n._Theme),qR),NC(3),MD((t=i.changedIn(n._Theme))?6:-1,t)}}function Ht(o,s){if(o&1&&(eI(0),cL(1,`translate`)),o&2){let t=LD(2);Bv(`
          `,pL(1,1,t.matchCount?`settings.page.results`:`settings.page.noresult`,tL(4,It,t.matchCount,t.search.trim())),`
        `)}}function Qt(o,s){if(o&1&&(eI(0),cL(1,`translate`)),o&2){let t=LD(2);Bv(`
          `,pL(1,1,t.matchCount?`settings.page.filter.results`:`settings.page.filter.none`,eL(4,z,t.matchCount)),`
        `)}}function qt(o,s){if(o&1){let t=lz();eI(0,`
    `),Ru(1,`div`,29),eI(2,`
      `),Ru(3,`h2`),eI(4,`
        `),xD(5,Ht,2,7)(6,Qt,2,6),Rv(),eI(7,`
      `),Ru(8,`button`,30),np(`click`,function(){$k(t);let i=LD();return Zk(i.clearFilters())}),eI(9),cL(10,`translate`),Rv(),eI(11,`
    `),Rv(),eI(12,`
  `)}if(o&2){let t=LD();NC(5),MD(t.search.trim()?5:6),NC(4),Bv(`
        `,uL(10,2,`settings.page.filter.clear`),`
      `)}}function Ut(o,s){if(o&1&&(eI(0,`
          `),Ju(1,`p`,35),cL(2,`translate`),eI(3,`
        `)),o&2){let t=LD().$implicit;NC(),Pv(`innerHTML`,uL(2,1,`setting.subtitle.`+t.theme),qR)}}function Kt(o,s){if(o&1){let t=lz();eI(0,`
              `),Ru(1,`button`,38),np(`click`,function(){let i=$k(t).$implicit,d=LD(3);return Zk(d.goTo(i))}),eI(2),Rv(),eI(3,`
            `)}if(o&2){let t=s.$implicit,n=LD(3);NC(),WD(`index-danger`,t.danger),NC(),Bv(`
                `,n.groupLabel(t),`
              `)}}function Xt(o,s){if(o&1&&(eI(0,`
          `),Ru(1,`nav`,36),cL(2,`translate`),eI(3,`
            `),Ru(4,`span`,37),eI(5),cL(6,`translate`),Rv(),eI(7,`
            `),PD(8,Kt,4,3,null,null,Mt),Rv(),eI(10,`
        `)),o&2){let t=LD().$implicit;NC(),Qu(`aria-label`,uL(2,2,`settings.page.index`)),NC(4),jv(uL(6,4,`settings.page.index`)),NC(3),RD(t.cards)}}function Yt(o,s){o&1&&(eI(0,`
                  `),Ju(1,`p`,41),eI(2,`
                `))}function Jt(o,s){if(o&1&&(eI(0,`
              `),Ru(1,`div`,40),eI(2,`
                `),Ru(3,`h3`),eI(4),Rv(),eI(5,`
                `),xD(6,Yt,3,0),Rv(),eI(7,`
            `)),o&2){let t=LD().$implicit,n=LD(2);NC(4),jv(n.groupLabel(t)),NC(2),MD(t.danger?6:-1)}}function Zt(o,s){if(o&1){let t=lz();eI(0,`
              `),Ru(1,`div`,42),eI(2,`
                `),Ru(3,`span`),eI(4),cL(5,`translate`),Rv(),eI(6,`
                `),Ru(7,`button`,43),np(`click`,function(){$k(t);let i=LD().$implicit,d=LD(2);return Zk(d.toggle(i))}),eI(8),cL(9,`translate`),Rv(),eI(10,`
              `),Rv(),eI(11,`
            `)}if(o&2){let t=LD().$implicit;NC(4),jv(pL(5,2,`settings.page.danger.count`,eL(7,z,t.rows.length))),NC(4),Bv(`
                  `,uL(9,5,`settings.page.card.show`),`
                `)}}function te(o,s){o&1&&(eI(0,`
                  `),Ru(1,`div`,49),eI(2),Rv(),eI(3,`
                `)),o&2&&(NC(2),jv(s))}function ee(o,s){if(o&1&&(eI(0,`
                        `),Ru(1,`span`,50),eI(2),Rv(),eI(3,`
                      `)),o&2){let t=LD().$implicit;NC(2),jv(t.setting.Name)}}function ne(o,s){o&1&&(eI(0,`
                        `),Ju(1,`span`,51),eI(2,`
                      `))}function ie(o,s){o&1&&(eI(0,`
                        `),Ju(1,`span`,52),eI(2,`
                      `))}function oe(o,s){o&1&&(eI(0,`
                        `),Ru(1,`span`,53),eI(2),cL(3,`translate`),Rv(),eI(4,`
                      `)),o&2&&(NC(2),jv(uL(3,1,`settings.page.badge.restart.`+s)))}function re(o,s){o&1&&(eI(0,`
                        `),Ru(1,`span`,54),eI(2),Rv(),eI(3,`
                      `)),o&2&&(NC(2),jv(s))}function ae(o,s){if(o&1){let t=lz();eI(0,`
                        `),Ru(1,`div`,55),eI(2,`
                          `),Ru(3,`input`,56),_O(),lI(`ngModelChange`,function(i){$k(t);let d=LD().$implicit,m=LD(4);return Vz(m.values[d.setting.Name],i)||(m.values[d.setting.Name]=i),Zk(i)}),Rv(),eI(4,`
                        `),Rv(),eI(5,`
                      `)}if(o&2){let t=LD().$implicit,n=LD(4);NC(3),Pv(`id`,`setting-`+t.setting.Name),sI(`ngModel`,n.values[t.setting.Name]),LO()}}function le(o,s){if(o&1&&(eI(0,`
                            `),Ru(1,`option`,58),eI(2),Rv(),eI(3,`
                          `)),o&2){let t=s.$implicit;NC(),Pv(`ngValue`,t.value),NC(),jv(t.label)}}function se(o,s){if(o&1){let t=lz();eI(0,`
                        `),Ru(1,`select`,57),_O(),lI(`ngModelChange`,function(i){$k(t);let d=LD().$implicit,m=LD(4);return Vz(m.values[d.setting.Name],i)||(m.values[d.setting.Name]=i),Zk(i)}),eI(2,`
                          `),PD(3,le,4,2,null,null,zt),Rv(),eI(5,`
                      `)}if(o&2){let t=LD().$implicit,n=LD(4);NC(),Pv(`id`,`setting-`+t.setting.Name),sI(`ngModel`,n.values[t.setting.Name]),LO(),NC(2),RD(t.options)}}function ce(o,s){if(o&1){let t=lz();eI(0,`
                        `),Ru(1,`input`,59),_O(),lI(`ngModelChange`,function(i){$k(t);let d=LD().$implicit,m=LD(4);return Vz(m.values[d.setting.Name],i)||(m.values[d.setting.Name]=i),Zk(i)}),Rv(),eI(2,`
                      `)}if(o&2){let t=LD().$implicit,n=LD(4);NC(),WD(`is-invalid`,!n.isValid(t)),Pv(`id`,`setting-`+t.setting.Name),sI(`ngModel`,n.values[t.setting.Name]),LO()}}function de(o,s){if(o&1){let t=lz();eI(0,`
                        `),Ru(1,`input`,60),_O(),lI(`ngModelChange`,function(i){$k(t);let d=LD().$implicit,m=LD(4);return Vz(m.values[d.setting.Name],i)||(m.values[d.setting.Name]=i),Zk(i)}),Rv(),eI(2,`
                      `)}if(o&2){let t=LD().$implicit,n=LD(4);NC(),Pv(`id`,`setting-`+t.setting.Name)(`title`,n.values[t.setting.Name]||``),sI(`ngModel`,n.values[t.setting.Name]),LO()}}function me(o,s){if(o&1){let t=lz();eI(0,`
                        `),Ru(1,`input`,61),_O(),lI(`ngModelChange`,function(i){$k(t);let d=LD().$implicit,m=LD(4);return Vz(m.values[d.setting.Name],i)||(m.values[d.setting.Name]=i),Zk(i)}),Rv(),eI(2,`
                      `)}if(o&2){let t=LD().$implicit,n=LD(4);NC(),WD(`is-invalid`,!n.isValid(t)),Pv(`id`,`setting-`+t.setting.Name)(`title`,n.values[t.setting.Name]||``),sI(`ngModel`,n.values[t.setting.Name]),LO()}}function pe(o,s){o&1&&(eI(0,`
                              `),Ru(1,`span`,64),eI(2),Rv(),eI(3,`
                            `)),o&2&&(NC(2),jv(s))}function _e(o,s){if(o&1){let t=lz();eI(0,`
                          `),Ru(1,`div`,62),eI(2,`
                            `),Ru(3,`input`,63),_O(),lI(`ngModelChange`,function(i){$k(t);let d=LD(2).$implicit,m=LD(4);return Vz(m.values[d.setting.Name],i)||(m.values[d.setting.Name]=i),Zk(i)}),Rv(),eI(4,`
                            `),xD(5,pe,4,1),Rv(),eI(6,`
                        `)}if(o&2){let t,n=LD(2).$implicit,i=LD(4);NC(3),WD(`is-invalid`,!i.isValid(n)),Pv(`id`,`setting-`+n.setting.Name),sI(`ngModel`,i.values[n.setting.Name]),Qu(`min`,n.setting.Min??null)(`max`,n.setting.Max??null)(`step`,i.step(n.setting)),LO(),NC(2),MD((t=i.unit(n.setting))?5:-1,t)}}function ge(o,s){if(o&1){let t=lz();eI(0,`
                          `),Ru(1,`input`,65),_O(),lI(`ngModelChange`,function(i){$k(t);let d=LD(2).$implicit,m=LD(4);return Vz(m.values[d.setting.Name],i)||(m.values[d.setting.Name]=i),Zk(i)}),Rv(),eI(2,`
                        `)}if(o&2){let t=LD(2).$implicit,n=LD(4);NC(),Pv(`id`,`setting-`+t.setting.Name),sI(`ngModel`,n.values[t.setting.Name]),LO()}}function ue(o,s){if(o&1&&(eI(0,`
                        `),xD(1,_e,7,8)(2,ge,3,2)),o&2){let t=LD().$implicit,n=LD(4);NC(),MD(n.numeric(t.setting)?1:2)}}function xe(o,s){o&1&&(eI(0,`
                      `),Ju(1,`small`,66),eI(2,`
                    `))}function fe(o,s){if(o&1){let t=lz();eI(0,`
                      `),Ru(1,`small`,67),eI(2),cL(3,`translate`),Ru(4,`button`,68),np(`click`,function(){$k(t);let i=LD().$implicit,d=LD(4);return Zk(d.resetToDefault(i))}),eI(5),cL(6,`translate`),Rv(),eI(7,`
                      `),Rv(),eI(8,`
                    `)}if(o&2){let t=LD().$implicit,n=LD(4);NC(2),Bv(`
                        `,pL(3,2,`settings.page.default`,eL(7,Bt,n.display(t,t.setting.default_value))),` \xB7
                        `),NC(3),Bv(`
                          `,uL(6,5,`settings.page.reset`),`
                        `)}}function Ce(o,s){if(o&1&&(eI(0,`
                `),xD(1,te,4,1),Ru(2,`div`,44),eI(3,`
                  `),Ru(4,`div`,45),eI(5,`
                    `),Ru(6,`label`,46),eI(7),Rv(),eI(8,`
                    `),Ru(9,`div`,47),eI(10,`
                      `),xD(11,ee,4,1),xD(12,ne,3,0),xD(13,ie,3,0),xD(14,oe,5,3),xD(15,re,4,1),Rv(),eI(16,`
                  `),Rv(),eI(17,`
                  `),Ru(18,`div`,48),eI(19,`
                    `),xD(20,ae,6,2)(21,se,6,2)(22,ce,3,4)(23,de,3,3)(24,me,3,5)(25,ue,3,1),eI(26,`
                    `),xD(27,xe,3,0)(28,fe,9,9),Rv(),eI(29,`
                `),Rv(),eI(30,`
              `)),o&2){let t,n,i,d,m=s.$implicit,T=s.$index,Q=LD(2).$implicit,P=LD(2);NC(),MD((t=P.subGroup(Q,T))?1:-1,t),NC(),WD(`changed`,P.changed(m))(`item-wide`,m.setting.DataType===`path`||m.setting.DataType===`url`),NC(4),Pv(`for`,`setting-`+m.setting.Name)(`title`,m.setting.Name),NC(),jv(P.label(m)),NC(4),MD(P.search.trim()?11:-1),NC(),MD(P.mode===`all`&&m.setting.Advanced?12:-1),NC(),MD(m.setting.OneShot?13:-1),NC(),MD((n=P.level(m.setting))?14:-1,n),NC(),MD((i=P.range(m.setting))?15:-1,i),NC(5),MD((d=m.setting.DataType)===`bool`?20:d===`list`?21:d===`hex`?22:d===`path`?23:d===`url`?24:25),NC(7),MD(P.isValid(m)?P.differsFromDefault(m)?28:-1:27)}}function he(o,s){if(o&1&&(eI(0,`
                    `),Ru(1,`span`,71),eI(2),cL(3,`translate`),Rv(),eI(4,`
                  `)),o&2){let t=LD(3).$implicit;NC(2),jv(pL(3,1,`settings.page.card.folded`,eL(4,z,t.folded.length)))}}function be(o,s){if(o&1){let t=lz();eI(0,`
                `),Ru(1,`div`,69),eI(2,`
                  `),xD(3,he,5,6),Ru(4,`button`,70),np(`click`,function(){$k(t);let i=LD(2).$implicit,d=LD(2);return Zk(d.toggle(i))}),eI(5),cL(6,`translate`),Rv(),eI(7,`
                `),Rv(),eI(8,`
              `)}if(o&2){let t=LD(2).$implicit;NC(),WD(`card-foot-only`,!t.rows.length),NC(2),MD(t.rows.length?-1:3),NC(2),Bv(`
                    `,pL(6,4,t.rows.length?`settings.page.card.more`:`settings.page.card.show`,eL(7,z,t.folded.length)),`
                  `)}}function ve(o,s){if(o&1){let t=lz();eI(0,`
                `),Ru(1,`div`,69),eI(2,`
                  `),Ru(3,`button`,70),np(`click`,function(){$k(t);let i=LD(2).$implicit,d=LD(2);return Zk(d.toggle(i))}),eI(4),cL(5,`translate`),Rv(),eI(6,`
                `),Rv(),eI(7,`
              `)}if(o&2){let t=LD(2).$implicit;NC(4),Bv(`
                    `,uL(5,1,t.danger?`settings.page.card.hide`:`settings.page.card.less`),`
                  `)}}function Se(o,s){if(o&1&&(eI(0,`
              `),PD(1,Ce,31,15,null,null,$t),xD(3,be,9,9)(4,ve,8,3)),o&2){let t=LD().$implicit,n=LD(2);NC(),RD(t.rows),NC(2),MD(t.folded.length?3:n.isOpen(t)&&!n.filtering&&(t.danger||n.mode===`essentials`)?4:-1)}}function we(o,s){if(o&1&&(eI(0,`
          `),Ru(1,`div`,39),eI(2,`
            `),xD(3,Jt,8,2),xD(4,Zt,12,9)(5,Se,5,1),Rv(),eI(6,`
        `)),o&2){let t=s.$implicit,n=LD(2);NC(),WD(`danger`,t.danger),Pv(`id`,t.id),NC(2),MD(t.group||t.danger?3:-1),NC(),MD(n.isFolded(t)?4:5)}}function ye(o,s){if(o&1&&(eI(0,`
    `),Ru(1,`section`,31),eI(2,`
      `),Ru(3,`header`,32),eI(4,`
        `),Ju(5,`h2`,33),cL(6,`translate`),eI(7,`
        `),xD(8,Ut,4,3),xD(9,Xt,11,6),Rv(),eI(10,`

      `),Ru(11,`div`,34),eI(12,`
        `),PD(13,we,7,5,null,null,Mt),Rv(),eI(15,`
    `),Rv(),eI(16,`
  `)),o&2){let t=s.$implicit,n=LD();NC(),Qu(`aria-labelledby`,`block-`+t.theme),NC(4),Pv(`id`,`block-`+t.theme)(`innerHTML`,uL(6,5,`setting.header.`+t.theme),qR),NC(3),MD(n.filtering?-1:8),NC(),MD(n.showIndex(t)?9:-1),NC(4),RD(t.cards)}}function Me(o,s){if(o&1&&(eI(0,`
          `),Ru(1,`div`,80),eI(2,`
            `),Ru(3,`span`),eI(4),Rv(),eI(5,`
            `),Ru(6,`span`,81),eI(7,`
              `),Ru(8,`span`,82),eI(9),Rv(),eI(10,`
              \u2192
              `),Ru(11,`b`),eI(12),Rv(),eI(13,`
            `),Rv(),eI(14,`
          `),Rv(),eI(15,`
        `)),o&2){let t=s.$implicit,n=LD(3);NC(4),jv(n.label(t.row)),NC(5),jv(n.display(t.row,t.from)),NC(3),jv(n.display(t.row,t.to))}}function ke(o,s){if(o&1&&(eI(0,`
      `),Ru(1,`div`,79),eI(2,`
        `),PD(3,Me,16,3,null,null,kt),Rv(),eI(5,`
    `)),o&2){let t=LD(2);NC(3),RD(t.changes)}}function Fe(o,s){if(o&1&&(eI(0,`
          `),Ru(1,`span`,83),eI(2),cL(3,`translate`),Rv(),eI(4,`
        `)),o&2){let t=LD(2);NC(2),jv(uL(3,1,`settings.page.review.impact.`+t.impact))}}function Te(o,s){if(o&1&&(eI(0,`
          `),Ru(1,`span`,84),eI(2),cL(3,`translate`),Rv(),eI(4,`
        `)),o&2){let t=LD(2);NC(2),jv(pL(3,1,`settings.page.bar.restart`,eL(4,z,t.restartChanges)))}}function Pe(o,s){if(o&1){let t=lz();eI(0,`
  `),Ru(1,`div`,72),cL(2,`translate`),eI(3,`
    `),xD(4,ke,6,0),Ru(5,`div`,73),eI(6,`
      `),Ru(7,`div`,74),eI(8,`
        `),Ru(9,`b`),eI(10),cL(11,`translate`),Rv(),eI(12,`
        `),xD(13,Fe,5,3)(14,Te,5,6),Rv(),eI(15,`
      `),Ru(16,`div`,75),eI(17,`
        `),Ru(18,`button`,76),np(`click`,function(){$k(t);let i=LD();return Zk(i.reviewOpen=!i.reviewOpen)}),eI(19),cL(20,`translate`),Rv(),eI(21,`
        `),Ru(22,`button`,77),np(`click`,function(){$k(t);let i=LD();return Zk(i.discard())}),eI(23),cL(24,`translate`),Rv(),eI(25,`
        `),Ru(26,`button`,78),np(`click`,function(){$k(t);let i=LD();return Zk(i.save())}),eI(27),cL(28,`translate`),Rv(),eI(29,`
      `),Rv(),eI(30,`
    `),Rv(),eI(31,`
  `),Rv(),eI(32,`
`)}if(o&2){let t=LD();NC(),Qu(`aria-label`,uL(2,9,`settings.page.review.label`)),NC(3),MD(t.reviewOpen?4:-1),NC(6),jv(pL(11,11,`settings.page.bar.changes`,eL(21,z,t.changes.length))),NC(3),MD(t.impact>1?13:t.restartChanges?14:-1),NC(5),Qu(`aria-expanded`,t.reviewOpen),NC(),Bv(`
          `,uL(20,14,t.reviewOpen?`settings.page.bar.hide`:`settings.page.bar.review`),`
        `),NC(4),Bv(`
          `,uL(24,16,`settings.page.discard`),`
        `),NC(3),Pv(`disabled`,!t.valid||t.saving),NC(),Bv(`
          `,pL(28,18,`settings.page.save`,eL(23,z,t.changes.length)),`
        `)}}function Oe(o,s){if(o&1&&(eI(0,`
        `),Ru(1,`li`),eI(2),Ru(3,`span`,82),eI(4),Rv(),eI(5,` \u2192
          `),Ru(6,`b`),eI(7),Rv(),eI(8,`
        `),Rv(),eI(9,`
      `)),o&2){let t=s.$implicit,n=LD(2);NC(2),Bv(`
          `,n.label(t.row),`: `),NC(2),jv(n.display(t.row,t.from)),NC(3),jv(n.display(t.row,t.to))}}function Ne(o,s){if(o&1){let t=lz();eI(0,`
  `),Ru(1,`div`,85),eI(2,`
    `),Ju(3,`h4`,86),eI(4,`
    `),Ru(5,`button`,87),np(`click`,function(){let i=$k(t).$implicit;return Zk(i.dismiss(`Cross click`))}),Rv(),eI(6,`
  `),Rv(),eI(7,`
  `),Ru(8,`div`,88),eI(9,`
    `),Ju(10,`p`,89),eI(11,`
    `),Ru(12,`ul`,90),eI(13,`
      `),PD(14,Oe,10,3,null,null,kt),Rv(),eI(16,`
  `),Rv(),eI(17,`
  `),Ru(18,`div`,91),eI(19,`
    `),Ru(20,`button`,92),np(`click`,function(){let i=$k(t).$implicit;return Zk(i.dismiss(`cancel`))}),Rv(),eI(21,`
    `),Ru(22,`button`,93),np(`click`,function(){let i=$k(t).$implicit;return Zk(i.close(!0))}),Rv(),eI(23,`
  `),Rv(),eI(24,`
`)}if(o&2){let t=LD();NC(14),RD(t.dangerChanges)}}function Ee(o,s){if(o&1){let t=lz();eI(0,`
  `),Ru(1,`div`,85),eI(2,`
    `),Ju(3,`h4`,94),eI(4,`
    `),Ru(5,`button`,87),np(`click`,function(){let i=$k(t).$implicit;return Zk(i.dismiss(`Cross click`))}),Rv(),eI(6,`
  `),Rv(),eI(7,`
  `),Ju(8,`div`,95),eI(9,`
  `),Ru(10,`div`,91),eI(11,`
    `),Ru(12,`button`,96),np(`click`,function(){let i=$k(t).$implicit;return Zk(i.dismiss(`cancel`))}),Rv(),eI(13,`
  `),Rv(),eI(14,`
`)}}function Ve(o,s){if(o&1){let t=lz();eI(0,`
  `),Ru(1,`div`,85),eI(2,`
    `),Ju(3,`h4`,97),eI(4,`
    `),Ru(5,`button`,87),np(`click`,function(){let i=$k(t).$implicit;return Zk(i.dismiss(`Cross click`))}),Rv(),eI(6,`
  `),Rv(),eI(7,`
  `),Ju(8,`div`,98),eI(9,`
  `),Ru(10,`div`,91),eI(11,`
    `),Ru(12,`button`,99),np(`click`,function(){let i=$k(t).$implicit;return Zk(i.dismiss(`cancel`))}),Rv(),eI(13,`
  `),Rv(),eI(14,`
`)}}function Ie(o,s){if(o&1){let t=lz();eI(0,`
  `),Ru(1,`div`,85),eI(2,`
    `),Ju(3,`h4`,100),eI(4,`
    `),Ru(5,`button`,87),np(`click`,function(){let i=$k(t).$implicit;return Zk(i.dismiss(`Cross click`))}),Rv(),eI(6,`
  `),Rv(),eI(7,`
  `),Ju(8,`div`,101),eI(9,`
  `),Ru(10,`div`,91),eI(11,`
    `),Ru(12,`button`,102),np(`click`,function(){let i=$k(t).$implicit;return Zk(i.dismiss(`cancel`))}),Rv(),eI(13,`
  `),Rv(),eI(14,`
`)}}var St=[`Internet`,`Domoticz`,`Features`,`DevicePing`,`GroupState`,`Membership`,`Remotes`,`Backup`,`Topology`,`Radio`,`GreenPower`,`ManufacturerQuirks`,`Diagnostics`,`FirmwareUpdates`,`Repositories`,`PairingPace`,`ManufacturerModes`,`WebInterface`,`MotionSelectors`,`WidgetsLogging`,`Health`,`ReportingBinding`,`OneTimeResets`,`Coordinator`,`GroupTransitions`,`Storage`,`Folders`,`HTTPS`,`Experimental`];var Be=4;var wt=`z4d.settings.mode`;var De=[{path:``,component:(()=>{class o{apiService;headerService;modalService;toastr;translate;contentRestart;contentReset;contentErase;contentDanger;themes=[];rows=[];theme=null;search=``;mode=`essentials`;onlyChanged=!1;onlyRestart=!1;values={};saving=!1;reviewOpen=!1;loaded=!1;restartNeeded=null;opened=/* @__PURE__ */ new Set;initial={};constructor(t,n,i,d,m){this.apiService=t,this.headerService=n,this.modalService=i,this.toastr=d,this.translate=m}ngOnInit(){try{let t=localStorage.getItem(wt);(t===`all`||t===`essentials`)&&(this.mode=t)}catch(t){}this.load(),this.readRestartNeeded()}get filtering(){return!!this.search.trim()||this.onlyChanged||this.onlyRestart}get visibleThemes(){return this.themes.filter(t=>this.rows.some(n=>n.theme===t._Theme&&this.isShown(n)))}get blocks(){if(!this.filtering)return this.theme?[{theme:this.theme,cards:this.cards(this.theme,this.rowsOf(this.theme),!1)}]:[];let t=this.search.trim().toLowerCase(),n=this.rows.filter(i=>this.isShown(i)&&(!this.onlyChanged||this.differsFromDefault(i)||this.changed(i))&&(!this.onlyRestart||this.level(i.setting)>0)&&(!t||i.setting.Name.toLowerCase().includes(t)||this.label(i).toLowerCase().includes(t)));return this.themes.map(i=>({theme:i._Theme,rows:n.filter(d=>d.theme===i._Theme)})).filter(i=>i.rows.length).map(i=>({theme:i.theme,cards:this.cards(i.theme,i.rows,!0)}))}get matchCount(){return this.blocks.reduce((t,n)=>t+n.cards.reduce((i,d)=>i+d.rows.length,0),0)}get changedFromDefault(){return this.rows.filter(t=>this.isShown(t)&&this.differsFromDefault(t)).length}get shownCount(){return this.rows.filter(t=>this.isShown(t)).length}get restartCount(){return this.rows.filter(t=>this.isShown(t)&&this.level(t.setting)>0).length}get changes(){return this.rows.filter(t=>this.changed(t)).map(t=>({row:t,from:this.initial[t.setting.Name],to:this.values[t.setting.Name]}))}get restartChanges(){return this.changes.filter(t=>this.level(t.row.setting)>0).length}get impact(){return Math.max(0,...this.changes.map(t=>this.level(t.row.setting)))}get dangerChanges(){return this.changes.filter(t=>t.row.setting.Danger)}get valid(){return this.changes.every(t=>this.isValid(t.row))}setMode(t){this.mode=t;try{localStorage.setItem(wt,t)}catch(n){}}selectTheme(t){this.theme=t,this.search=``,this.onlyChanged=!1,this.onlyRestart=!1}clearFilters(){this.search=``,this.onlyChanged=!1,this.onlyRestart=!1}changedIn(t){return this.rows.filter(n=>n.theme===t&&this.changed(n)).length}showIndex(t){return!this.filtering&&t.cards.length>=Be}goTo(t){document.getElementById(t.id)?.scrollIntoView({behavior:`smooth`,block:`start`})}toggle(t){this.opened.has(t.id)?this.opened.delete(t.id):this.opened.add(t.id)}isOpen(t){return this.opened.has(t.id)}isFolded(t){return t.danger&&!this.filtering&&!this.isOpen(t)&&!t.rows.some(n=>this.changed(n))}groupLabel(t){if(t.danger)return this.translate.instant(`settings.page.danger.title`);let n=`settings.group.`+t.group,i=this.translate.instant(n);return i===n?t.group??``:i}subGroup(t,n){if(!t.danger)return null;let i=new Set(t.rows.map(Q=>Q.setting.Group??``)),d=t.rows[n].setting.Group;if(i.size<2||!d||n>0&&t.rows[n-1].setting.Group===d)return null;let m=`settings.group.`+d,T=this.translate.instant(m);return T===m?d:T}unit(t){if(!t.Unit)return``;let n=`settings.unit.`+t.Unit,i=this.translate.instant(n);return i===n?t.Unit:i}numeric(t){return t.DataType===`int`||t.DataType===`float`}step(t){return t.Step??(t.DataType===`float`?`any`:1)}range(t){let n=this.unit(t);return t.Min!==void 0&&t.Max!==void 0?this.translate.instant(`settings.page.range`,{min:t.Min,max:t.Max,unit:n}):``}changed(t){return String(this.values[t.setting.Name])!==String(this.initial[t.setting.Name])}differsFromDefault(t){return t.setting.DataType!==`path`&&String(this.values[t.setting.Name])!==String(this.normalize(t.setting,t.setting.default_value))}resetToDefault(t){this.values[t.setting.Name]=this.normalize(t.setting,t.setting.default_value)}allToDefaults(){this.rows.filter(t=>t.setting.DataType!==`path`).forEach(t=>this.resetToDefault(t))}discard(){this.values=w({},this.initial),this.reviewOpen=!1}isValid(t){let n=this.values[t.setting.Name],i=t.setting;switch(i.DataType){case`int`:case`float`:{if(n==null||n===``||isNaN(Number(n)))return!1;let d=Number(n);return(i.DataType===`float`||Number.isInteger(d))&&(i.Min===void 0||d>=i.Min)&&(i.Max===void 0||d<=i.Max)}case`hex`:return/^[0-9A-Fa-f]+$/.test(String(n??``));case`url`:return/^https?:\/\/\S+$/.test(String(n??``));case`list`:return n!=null;default:return!0}}level(t){let n=t.restart_need;return n===!0?1:Number(n)||0}label(t){return this.translate.instant(t.setting.Name)}display(t,n){if(t.setting.DataType===`bool`)return this.translate.instant(n?`settings.page.on`:`settings.page.off`);if(t.setting.DataType===`list`)return t.options.find(d=>String(d.value)===String(n))?.label??String(n);if(n===``||n===null||n===void 0)return`—`;let i=this.unit(t.setting);return i?`${n} ${i}`:String(n)}save(){if(this.dangerChanges.length){this.modalService.open(this.contentDanger,{ariaLabelledBy:`modal-danger-title`}).result.then(t=>{t&&this.send()},()=>{});return}this.send()}send(){let t={};this.changes.forEach(n=>{let i=n.to;t[n.row.setting.Name]={current:typeof i==`boolean`?i?1:0:i}}),this.saving=!0,this.apiService.putSettings(t).subscribe({next:()=>{this.saving=!1,this.reviewOpen=!1,this.toastr.success(this.translate.instant(`api.global.succes.saved.notify`)),this.load(),this.readRestartNeeded(n=>this.askRestart(n))},error:()=>this.saving=!1})}readRestartNeeded(t){this.apiService.getRestartNeeded().subscribe(n=>{let i=n?.RestartNeeded??0;this.restartNeeded=i,t?.(i)})}askRestart(t){t===1?(this.headerService.setRestart(!0),this.modalService.open(this.contentRestart,{ariaLabelledBy:`modal-basic-title`})):t===2?this.modalService.open(this.contentReset,{ariaLabelledBy:`modal-basic-title`}):t===3&&this.modalService.open(this.contentErase,{ariaLabelledBy:`modal-basic-title`})}load(){this.apiService.getSettings().subscribe(t=>{this.themes=[...t??[]].sort((n,i)=>n._Order-i._Order),this.rows=[],this.initial={},this.themes.forEach(n=>n.ListOfSettings.forEach(i=>{this.rows.push({setting:i,theme:n._Theme,options:this.options(i)});let d=i.current_value!==``?i.current_value:i.default_value;this.initial[i.Name]=this.normalize(i,d)})),this.values=w({},this.initial),this.loaded=!0,(!this.theme||!this.visibleThemes.some(n=>n._Theme===this.theme))&&(this.theme=this.visibleThemes[0]?._Theme??null)})}rowsOf(t){return this.rows.filter(n=>n.theme===t&&this.isShown(n))}isShown(t){let n=t.setting.DependsOn;return!n||this.changed(t)||!(n in this.values)?!0:!!this.values[n]}cards(t,n,i){let d=/* @__PURE__ */ new Map,m=[];n.forEach(y=>{if(y.setting.Danger){m.push(y);return}let k=y.setting.Group??``;d.set(k,[...d.get(k)??[],y])});let T=y=>{let k=St.indexOf(y);return k<0?St.length:k},P=[...d.keys()].sort((y,k)=>T(y)-T(k)||y.localeCompare(k)).map(y=>{let k=`card-${t}-${y||`all`}`,L=this.sort(d.get(y)??[]),Z=i||this.mode===`all`||this.opened.has(k)?L:L.filter(q=>!q.setting.Advanced||this.changed(q));return{id:k,group:y||null,danger:!1,rows:Z,folded:L.filter(q=>!Z.includes(q))}});if(m.length){let y=[...m].sort((k,L)=>T(k.setting.Group??``)-T(L.setting.Group??``)||k.setting.Name.localeCompare(L.setting.Name));P.push({id:`card-${t}-danger`,group:null,danger:!0,rows:y,folded:[]})}return P}sort(t){return[...t].sort((n,i)=>Number(n.setting.Advanced)-Number(i.setting.Advanced))}options(t){return t.DataType===`list`?(t.list??[]).map(n=>({label:Object.keys(n)[0],value:Object.values(n)[0]})):[]}normalize(t,n){switch(t.DataType){case`bool`:return n===!0||n===1||n===`1`||n===`true`;case`int`:case`float`:return n===``||n===null||n===void 0?n:Number(n);case`list`:{let i=this.options(t).find(d=>String(d.value)===String(n));return i?i.value:n}default:return n==null?``:String(n)}}static ɵfac=function(n){return new(n||o)(He(ate),He(R),He(Y0),He(ux),He(oo))};static ɵcmp=Zu({type:o,selectors:[[`app-settings`]],viewQuery:function(n,i){if(n&1&&FD(Pt,5)(Ot,5)(Nt,5)(Et,5),n&2){let d;zv(d=Lv())&&(i.contentRestart=d.first),zv(d=Lv())&&(i.contentReset=d.first),zv(d=Lv())&&(i.contentErase=d.first),zv(d=Lv())&&(i.contentDanger=d.first)}},standalone:!1,decls:122,vars:73,consts:[[`contentDanger`,``],[`contentRestart`,``],[`contentReset`,``],[`contentErase`,``],[1,`settings-page`],[`role`,`group`,1,`figures`],[`type`,`button`,1,`figure`,3,`click`],[1,`figure-label`],[1,`dot`,`dot-secondary`],[1,`figure-value`],[1,`figure-detail`],[1,`dot`],[`translate`,`settings.fig.changed`,1,`figure-detail`],[`translate`,`settings.fig.restart`,1,`figure-detail`],[`routerLink`,`/admin`,1,`figure`,3,`queryParams`],[1,`page-tabs`],[1,`settings-head`],[`type`,`search`,1,`form-control`,`search`,3,`ngModelChange`,`ngModel`,`placeholder`],[`role`,`group`,1,`btn-group`,`mode`],[`type`,`radio`,`name`,`settings-mode`,`id`,`settings-mode-essentials`,1,`btn-check`,3,`change`,`checked`],[`for`,`settings-mode-essentials`,`translate`,`settings.page.mode.essentials`,1,`btn`,`btn-outline-primary`],[`type`,`radio`,`name`,`settings-mode`,`id`,`settings-mode-all`,1,`btn-check`,3,`change`,`checked`],[`for`,`settings-mode-all`,`translate`,`settings.page.mode.all`,1,`btn`,`btn-outline-primary`],[1,`head-links`],[`target`,`_blank`,`rel`,`noopener`,`href`,`https://zigbeefordomoticz.github.io/wiki/en-eng/WebUI_Settings`],[`type`,`button`,1,`btn`,`btn-link`,`p-0`,`align-baseline`,3,`click`,`title`],[`type`,`button`,1,`page-tab`,3,`click`],[3,`innerHTML`],[1,`count`],[1,`results-head`],[`type`,`button`,1,`btn`,`btn-link`,`btn-sm`,`p-0`,3,`click`],[1,`block`],[1,`block-head`],[3,`id`,`innerHTML`],[1,`cards`],[1,`hint`,3,`innerHTML`],[1,`index`],[1,`index-label`],[`type`,`button`,1,`index-link`,3,`click`],[1,`setting-card`,3,`id`],[1,`card-head`],[`translate`,`settings.page.danger.hint`,1,`hint`],[1,`card-folded`],[`type`,`button`,1,`btn`,`btn-outline-danger`,`btn-sm`,3,`click`],[1,`item`],[1,`item-text`],[1,`item-label`,3,`for`,`title`],[1,`item-meta`],[1,`item-control`],[1,`sub-group`],[1,`name`],[`translate`,`settings.page.badge.advanced`,1,`tag`],[`translate`,`settings.page.badge.oneshot`,1,`tag`,`tag-once`],[1,`tag`,`tag-restart`],[1,`range`],[1,`form-check`,`form-switch`,`m-0`],[`type`,`checkbox`,`role`,`switch`,1,`form-check-input`,3,`ngModelChange`,`id`,`ngModel`],[1,`form-select`,3,`ngModelChange`,`id`,`ngModel`],[3,`ngValue`],[`type`,`text`,`spellcheck`,`false`,1,`form-control`,`narrow`,`font-monospace`,3,`ngModelChange`,`id`,`ngModel`],[`type`,`text`,`spellcheck`,`false`,1,`form-control`,`wide`,`font-monospace`,3,`ngModelChange`,`id`,`title`,`ngModel`],[`type`,`url`,`spellcheck`,`false`,1,`form-control`,`wide`,`font-monospace`,3,`ngModelChange`,`id`,`title`,`ngModel`],[1,`input-group`,`number`],[`type`,`number`,`inputmode`,`decimal`,1,`form-control`,3,`ngModelChange`,`id`,`ngModel`],[1,`input-group-text`],[`type`,`text`,1,`form-control`,`wide`,3,`ngModelChange`,`id`,`ngModel`],[`translate`,`settings.page.invalid`,1,`text-danger`],[1,`default`],[`type`,`button`,1,`btn`,`btn-link`,`btn-sm`,`p-0`,`align-baseline`,3,`click`],[1,`card-foot`],[`type`,`button`,1,`btn`,`btn-link`,`p-0`,3,`click`],[1,`hint`,`m-0`],[`role`,`region`,1,`save-bar`],[1,`save-bar-main`],[1,`summary`],[1,`bar-actions`],[`type`,`button`,1,`btn`,`btn-link`,3,`click`],[`type`,`button`,1,`btn`,`btn-outline-secondary`,3,`click`],[`type`,`button`,1,`btn`,`btn-primary`,3,`click`,`disabled`],[1,`review-list`],[1,`review-item`],[1,`review-values`],[1,`old`],[1,`impact`,`impact-high`],[1,`impact`],[1,`modal-header`],[`id`,`modal-danger-title`,`translate`,`settings.page.danger.confirm.title`,1,`modal-title`],[`type`,`button`,`aria-label`,`Close`,1,`btn-close`,3,`click`],[1,`modal-body`],[`translate`,`settings.page.danger.confirm.subject`],[1,`mb-0`],[1,`modal-footer`],[`type`,`button`,`translate`,`settings.page.danger.confirm.cancel`,1,`btn`,`btn-outline-dark`,3,`click`],[`type`,`button`,`translate`,`settings.page.danger.confirm.save`,1,`btn`,`btn-danger`,3,`click`],[`id`,`modal-basic-title`,`translate`,`setting.reloadplugin.alert.title`,1,`modal-title`],[`translate`,`setting.reloadplugin.alert.subject`,1,`modal-body`],[`type`,`button`,`translate`,`setting.reloadplugin.alert.cancel`,1,`btn`,`btn-outline-dark`,3,`click`],[`id`,`modal-basic-title`,`translate`,`setting.resetplugin.alert.title`,1,`modal-title`],[`translate`,`setting.resetplugin.alert.subject`,1,`modal-body`],[`type`,`button`,`translate`,`setting.resetplugin.alert.cancel`,1,`btn`,`btn-outline-dark`,3,`click`],[`id`,`modal-basic-title`,`translate`,`setting.eraseplugin.alert.title`,1,`modal-title`],[`translate`,`setting.eraseplugin.alert.subject`,1,`modal-body`],[`type`,`button`,`translate`,`setting.eraseplugin.alert.cancel`,1,`btn`,`btn-outline-dark`,3,`click`]],template:function(n,i){if(n&1){let d=lz();Ru(0,`div`,4),eI(1,`
  `),Ru(2,`div`,5),cL(3,`translate`),eI(4,`
    `),Ru(5,`button`,6),np(`click`,function(){return i.clearFilters()}),eI(6,`
      `),Ru(7,`span`,7),Ju(8,`span`,8),eI(9),cL(10,`translate`),Rv(),eI(11,`
      `),Ru(12,`span`,9),eI(13),Rv(),eI(14,`
      `),Ru(15,`span`,10),eI(16,`
        `),xD(17,Lt,2,6),Rv(),eI(18,`
    `),Rv(),eI(19,`
    `),Ru(20,`button`,6),np(`click`,function(){return i.onlyChanged=!i.onlyChanged}),eI(21,`
      `),Ru(22,`span`,7),eI(23,`
        `),Ju(24,`span`,11),eI(25),cL(26,`translate`),Rv(),eI(27,`
      `),Ru(28,`span`,9),eI(29),Rv(),eI(30,`
      `),Ju(31,`span`,12),eI(32,`
    `),Rv(),eI(33,`
    `),Ru(34,`button`,6),np(`click`,function(){return i.onlyRestart=!i.onlyRestart}),eI(35,`
      `),Ru(36,`span`,7),eI(37,`
        `),Ju(38,`span`,8),eI(39),cL(40,`translate`),Rv(),eI(41,`
      `),Ru(42,`span`,9),eI(43),Rv(),eI(44,`
      `),Ju(45,`span`,13),eI(46,`
    `),Rv(),eI(47,`
    `),Ru(48,`a`,14),eI(49,`
      `),Ru(50,`div`,7),eI(51,`
        `),Ju(52,`span`,11),eI(53),cL(54,`translate`),Rv(),eI(55,`
      `),Ru(56,`div`,9),eI(57,`
        `),xD(58,Wt,1,0)(59,jt,2,3),Rv(),eI(60,`
      `),Ru(61,`div`,10),eI(62),cL(63,`translate`),cL(64,`translate`),Rv(),eI(65,`
    `),Rv(),eI(66,`
  `),Rv(),eI(67,`

  `),Ru(68,`nav`,15),cL(69,`translate`),eI(70,`
    `),PD(71,At,8,7,null,null,Dt),Rv(),eI(73,`

  `),Ru(74,`div`,16),eI(75,`
    `),Ru(76,`input`,17),cL(77,`translate`),cL(78,`translate`),_O(),lI(`ngModelChange`,function(T){return $k(d),Vz(i.search,T)||(i.search=T),Zk(T)}),Rv(),eI(79,`

    `),Ru(80,`div`,18),cL(81,`translate`),eI(82,`
      `),Ru(83,`input`,19),np(`change`,function(){return i.setMode(`essentials`)}),Rv(),eI(84,`
      `),Ju(85,`label`,20),eI(86,`
      `),Ru(87,`input`,21),np(`change`,function(){return i.setMode(`all`)}),Rv(),eI(88,`
      `),Ju(89,`label`,22),eI(90,`
    `),Rv(),eI(91,`

    `),Ru(92,`div`,23),eI(93,`
      `),Ru(94,`a`,24),eI(95),cL(96,`translate`),Rv(),eI(97,`
      `),Ru(98,`button`,25),cL(99,`translate`),np(`click`,function(){return i.allToDefaults()}),eI(100),cL(101,`translate`),Rv(),eI(102,`
    `),Rv(),eI(103,`
  `),Rv(),eI(104,`

  `),xD(105,qt,13,4),PD(106,ye,17,7,null,null,Rt),Rv(),eI(108,`

`),xD(109,Pe,33,25),ID(110,Ne,25,0,`ng-template`,null,0,hL),eI(112,`

`),ID(113,Ee,15,0,`ng-template`,null,1,hL),eI(115,`

`),ID(116,Ve,15,0,`ng-template`,null,2,hL),eI(118,`

`),ID(119,Ie,15,0,`ng-template`,null,3,hL),eI(121,`
`)}n&2&&(WD(`with-bar`,i.changes.length),NC(2),Qu(`aria-label`,uL(3,44,`settings.page.filter.label`)),NC(3),Qu(`aria-pressed`,!i.filtering),NC(4),jv(uL(10,46,`settings`)),NC(4),jv(i.loaded?i.shownCount:`—`),NC(4),MD(i.loaded?17:-1),NC(3),WD(`figure-active`,i.onlyChanged),Qu(`aria-pressed`,i.onlyChanged),NC(4),WD(`dot-info`,i.changedFromDefault)(`dot-secondary`,!i.changedFromDefault),NC(),Bv(`
        `,uL(26,48,`settings.page.filter.changed`),`
      `),NC(4),jv(i.loaded?i.changedFromDefault:`—`),NC(5),WD(`figure-active`,i.onlyRestart),Qu(`aria-pressed`,i.onlyRestart),NC(5),Bv(``,uL(40,50,`settings.page.filter.restart`),`
      `),NC(4),jv(i.loaded?i.restartCount:`—`),NC(5),WD(`figure-warning`,(i.restartNeeded??0)>0),Pv(`queryParams`,Jz(72,Vt)),NC(4),WD(`dot-warning`,(i.restartNeeded??0)>0)(`dot-secondary`,!((i.restartNeeded??0)>0)),NC(),Bv(`
        `,uL(54,52,`settings.fig.pending`),`
      `),NC(5),MD(i.restartNeeded===null?58:59),NC(4),nI(``,uL(63,54,`admin`),` › `,uL(64,56,`admin.plugin`),` →`),NC(6),Qu(`aria-label`,uL(69,58,`settings.page.themes`)),NC(3),RD(i.visibleThemes),NC(5),sI(`ngModel`,i.search),Pv(`placeholder`,uL(77,60,`settings.page.search`)),Qu(`aria-label`,uL(78,62,`settings.page.search`)),LO(),NC(4),Qu(`aria-label`,uL(81,64,`settings.page.mode.label`)),NC(3),Pv(`checked`,i.mode===`essentials`),NC(4),Pv(`checked`,i.mode===`all`),NC(8),jv(uL(96,66,`settings.page.wiki`)),NC(3),Pv(`title`,uL(99,68,`settings.page.defaults.hint`)),NC(2),Bv(`
        `,uL(101,70,`settings.page.defaults`),`
      `),NC(5),MD(i.filtering?105:-1),NC(),RD(i.blocks),NC(3),MD(i.changes.length?109:-1))},dependencies:[kh,Zp,Qp,wp,Ef,zg,Ur,Zo,bo,JJ,e9],styles:[`.figures[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.75rem;margin:1rem 0}.figure[_ngcontent-%COMP%]{flex:1 1 9.5rem;min-width:0;padding:.75rem 1rem;color:var(--%NS%bs-body-color);text-decoration:none;background-color:var(--%NS%bs-body-bg);border:1px solid var(--%NS%bs-border-color);border-radius:var(--%NS%bs-border-radius-lg)}button.figure[_ngcontent-%COMP%]{display:flex;flex-direction:column;text-align:start}a.figure[_ngcontent-%COMP%]:hover, button.figure[_ngcontent-%COMP%]:hover, .figure-active[_ngcontent-%COMP%]{border-color:var(--%NS%bs-primary)}.figure-active[_ngcontent-%COMP%]{box-shadow:inset 0 0 0 1px var(--%NS%bs-primary)}.figure-warning[_ngcontent-%COMP%]{background-color:var(--%NS%bs-warning-bg-subtle);border-color:var(--%NS%bs-warning-border-subtle)}.figure-label[_ngcontent-%COMP%]{display:flex;gap:.5rem;align-items:center;font-size:.75rem;font-weight:600;color:var(--%NS%bs-secondary-color);text-transform:uppercase;letter-spacing:.04em}.figure-value[_ngcontent-%COMP%]{margin-top:.25rem;font-size:1.375rem;font-weight:600;line-height:1.2;font-variant-numeric:tabular-nums}.figure-detail[_ngcontent-%COMP%]{min-height:1.2rem;font-size:.8125rem;color:var(--%NS%bs-secondary-color)}.page-tabs[_ngcontent-%COMP%]{display:flex;gap:.25rem;overflow-x:auto;margin-bottom:1.25rem;border-bottom:1px solid var(--%NS%bs-border-color)}.page-tab[_ngcontent-%COMP%]{margin-bottom:-1px;padding:.625rem .875rem;color:var(--%NS%bs-secondary-color);white-space:nowrap;border-bottom:2px solid transparent}.page-tab[_ngcontent-%COMP%]:hover{color:var(--%NS%bs-body-color)}.page-tab.active[_ngcontent-%COMP%]{font-weight:600;color:var(--%NS%bs-body-color);border-bottom-color:var(--%NS%bs-primary)}button.page-tab[_ngcontent-%COMP%]{background:none;border-width:0 0 2px}`,`[_nghost-%COMP%]{display:block}.settings-head[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.75rem 1rem;align-items:center;margin:0 0 .75rem;font-size:.875rem}.search[_ngcontent-%COMP%]{flex:1 1 16rem;max-width:26rem}.mode[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%]{font-size:.875rem}.count[_ngcontent-%COMP%]{flex:none;padding:0 .4375rem;font-size:.6875rem;font-weight:600;color:#fff;background-color:var(--%NS%bs-primary);border-radius:999px}.head-links[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.25rem 1rem;align-items:baseline;margin-left:auto}.head-links[_ngcontent-%COMP%]   .btn-link[_ngcontent-%COMP%]{font-size:.875rem}@media(width>=992px){.page-tabs[_ngcontent-%COMP%]{flex-wrap:wrap}}.page-tab[_ngcontent-%COMP%]   .count[_ngcontent-%COMP%]{margin-left:.375rem}.results-head[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem 1rem;align-items:baseline;margin-bottom:.75rem}.results-head[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{margin:0;font-size:1.125rem;font-weight:600}.block[_ngcontent-%COMP%]{margin-bottom:1.5rem}@media(width>=1200px){.cards[_ngcontent-%COMP%]{column-gap:1rem;column-count:2}.cards[_ngcontent-%COMP%]   .setting-card[_ngcontent-%COMP%]{display:inline-block;width:100%;break-inside:avoid}}.block-head[_ngcontent-%COMP%]{margin-bottom:.75rem}.block-head[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{margin:0;font-size:1.25rem;font-weight:600}.hint[_ngcontent-%COMP%]{margin:.25rem 0 0;font-size:.875rem;color:var(--%NS%bs-secondary-color)}.index[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.25rem .75rem;align-items:baseline;margin-top:.625rem;font-size:.8125rem}.index-label[_ngcontent-%COMP%]{color:var(--%NS%bs-secondary-color)}.index-link[_ngcontent-%COMP%]{padding:0;color:var(--%NS%bs-link-color);background:none;border:0}.index-link[_ngcontent-%COMP%]:hover{text-decoration:underline}.index-link.index-danger[_ngcontent-%COMP%]{color:var(--%NS%bs-danger-text-emphasis)}.setting-card[_ngcontent-%COMP%]{margin-bottom:.875rem;scroll-margin-top:4.5rem;background-color:var(--%NS%bs-body-bg);border:1px solid var(--%NS%bs-border-color);border-radius:var(--%NS%bs-border-radius-lg)}.setting-card.danger[_ngcontent-%COMP%]{border-color:var(--%NS%bs-danger-border-subtle);border-left:4px solid var(--%NS%bs-danger)}.card-head[_ngcontent-%COMP%]{padding:.875rem 1rem .375rem}.card-head[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{margin:0;font-size:1rem;font-weight:600}.card-folded[_ngcontent-%COMP%], .card-foot[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem 1rem;align-items:center;justify-content:space-between;padding:.625rem 1rem .75rem;font-size:.875rem}.card-foot[_ngcontent-%COMP%]{border-top:1px solid var(--%NS%bs-border-color-translucent)}.card-foot.card-foot-only[_ngcontent-%COMP%]{border-top:0}.card-foot[_ngcontent-%COMP%]   .btn-link[_ngcontent-%COMP%]{font-size:.875rem}.card-folded[_ngcontent-%COMP%]{color:var(--%NS%bs-danger-text-emphasis)}.sub-group[_ngcontent-%COMP%]{padding:.75rem 1rem .25rem;font-size:.75rem;font-weight:600;color:var(--%NS%bs-secondary-color);text-transform:uppercase;letter-spacing:.03em;border-top:1px solid var(--%NS%bs-border-color-translucent)}.item[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem 1.25rem;align-items:center;justify-content:space-between;padding:.75rem 1rem;border-top:1px solid var(--%NS%bs-border-color-translucent)}.item.changed[_ngcontent-%COMP%]{background-color:var(--%NS%bs-primary-bg-subtle)}.card-head[_ngcontent-%COMP%] + .item[_ngcontent-%COMP%], .sub-group[_ngcontent-%COMP%] + .item[_ngcontent-%COMP%]{border-top:0}.item-text[_ngcontent-%COMP%]{flex:1 1 12rem;min-width:0}.item-label[_ngcontent-%COMP%]{font-size:.9375rem;line-height:1.4}.item-meta[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.25rem .5rem;align-items:center;margin-top:.25rem}.item-meta[_ngcontent-%COMP%]:empty{display:none}.name[_ngcontent-%COMP%]{font-family:var(--%NS%bs-font-monospace);font-size:.75rem;color:var(--%NS%bs-secondary-color)}.range[_ngcontent-%COMP%]{font-size:.75rem;color:var(--%NS%bs-secondary-color)}.tag[_ngcontent-%COMP%]{padding:0 .5rem;font-size:.6875rem;font-weight:600;color:var(--%NS%bs-secondary-color);background-color:var(--%NS%bs-secondary-bg);border-radius:999px}.tag-restart[_ngcontent-%COMP%]{color:var(--%NS%bs-warning-text-emphasis);background-color:var(--%NS%bs-warning-bg-subtle)}.tag-once[_ngcontent-%COMP%]{color:var(--%NS%bs-info-text-emphasis);background-color:var(--%NS%bs-info-bg-subtle)}.item-control[_ngcontent-%COMP%]{display:flex;flex:0 1 auto;flex-direction:column;gap:.25rem;align-items:flex-end;min-width:0;max-width:100%;margin-left:auto}.item-control[_ngcontent-%COMP%]   .form-switch[_ngcontent-%COMP%]{min-height:1.75rem;padding-left:0}.item-control[_ngcontent-%COMP%]   .form-switch[_ngcontent-%COMP%]   .form-check-input[_ngcontent-%COMP%]{width:2.75rem;height:1.5rem;margin:0;cursor:pointer}.item-control[_ngcontent-%COMP%]   .form-select[_ngcontent-%COMP%]{width:16rem;max-width:100%}.item-control[_ngcontent-%COMP%]   .wide[_ngcontent-%COMP%]{width:100%}.number[_ngcontent-%COMP%]{flex-wrap:nowrap;width:auto}.number[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%]{width:7.5rem;flex:none;text-align:right}.narrow[_ngcontent-%COMP%]{width:8rem}.default[_ngcontent-%COMP%]{font-size:.75rem;color:var(--%NS%bs-secondary-color);text-align:right}.item-wide[_ngcontent-%COMP%]   .item-text[_ngcontent-%COMP%], .item-wide[_ngcontent-%COMP%]   .item-control[_ngcontent-%COMP%]{flex-basis:100%}.item-wide[_ngcontent-%COMP%]   .item-control[_ngcontent-%COMP%]{align-items:stretch}.item-wide[_ngcontent-%COMP%]   .wide[_ngcontent-%COMP%]{font-size:.875rem}.item-wide[_ngcontent-%COMP%]   .default[_ngcontent-%COMP%]{overflow-wrap:anywhere}.settings-page.with-bar[_ngcontent-%COMP%]{padding-bottom:1rem}.save-bar[_ngcontent-%COMP%]{position:sticky;bottom:var(--%NS%z4d-status-bar-height, 0);z-index:10;margin:0 -1rem;background-color:var(--%NS%bs-body-bg);border-top:1px solid var(--%NS%bs-border-color);box-shadow:0 -.25rem .75rem #00000014}.save-bar-main[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem .75rem;align-items:center;padding:.75rem 1rem}.summary[_ngcontent-%COMP%]{display:flex;flex:1 1 14rem;max-width:100%;flex-direction:column;min-width:0;font-size:.875rem}.bar-actions[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem;justify-content:flex-end;margin-left:auto}.impact[_ngcontent-%COMP%]{font-size:.8125rem;color:var(--%NS%bs-warning-text-emphasis)}.impact.impact-high[_ngcontent-%COMP%]{color:var(--%NS%bs-danger-text-emphasis)}.review-list[_ngcontent-%COMP%]{max-height:40vh;overflow-y:auto;border-bottom:1px solid var(--%NS%bs-border-color-translucent)}.review-item[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.25rem 1rem;justify-content:space-between;padding:.5rem 1rem;font-size:.8125rem;overflow-wrap:anywhere}.review-item[_ngcontent-%COMP%] + .review-item[_ngcontent-%COMP%]{border-top:1px solid var(--%NS%bs-border-color-translucent)}.old[_ngcontent-%COMP%]{color:var(--%NS%bs-secondary-color);text-decoration:line-through}`],changeDetection:1})}return o})(),data:{title:`settings`}}];var Tt=(()=>{class o{static ɵfac=function(n){return new(n||o)};static ɵmod=mi({type:o});static ɵinj=Gn({imports:[by.forChild(De),by]})}return o})();var on=(()=>{class o{static ɵfac=function(n){return new(n||o)};static ɵmod=mi({type:o});static ɵinj=Gn({imports:[Tt,bR]})}return o})();export{on as SettingsModule};
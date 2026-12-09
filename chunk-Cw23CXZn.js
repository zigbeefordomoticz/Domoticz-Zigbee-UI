import{$ as wR,$r as tp,Cr as hi,Dn as Pu,En as PC,Et as $J,Ft as Bv,Gr as rI,Hr as oz,In as TD,J as qo,Kt as GD,M as Wp,Mn as Qz,Mr as lL,Nn as RO,On as Pv,Ot as $u,Pn as Rv,Qn as YD,S as K0,Sn as OO,Vr as oI,Wt as ED,Xn as Xz,Y as qp,Yt as Gn,Zt as He,ar as Zk,br as eo,ci as zv,dt as R,en as Hz,fi as w,gr as dL,hr as cx,ii as xD,ir as ZJ,jn as Qu,jr as kh,kr as jv,kt as AD,ln as Kk,lr as aL,mn as Lv,mr as cL,nn as ID,nr as Yu,nt as yo,or as _D,pr as by,qt as GR,rn as JD,rr as Yz,rt as yp,v as Hr,w as Lg,x as If,xn as OD,zr as nte}from"./main-74FBOS6Q.js";var Pt=[`contentRestart`];var Ot=[`contentReset`];var Nt=[`contentErase`];var Et=[`contentDanger`];var Vt=()=>({action:`plugin`});var z=o=>({count:o});var It=(o,s)=>({count:o,term:s});var Bt=o=>({value:o});var Dt=(o,s)=>s._Theme;var Rt=(o,s)=>s.theme;var Mt=(o,s)=>s.id;var $t=(o,s)=>s.setting.Name;var zt=(o,s)=>s.label;var kt=(o,s)=>s.row.setting.Name;function Lt(o,s){if(o&1&&(YD(0),aL(1,`translate`)),o&2){let t=OD();Bv(`
          `,cL(1,1,`settings.fig.sections`,Yz(4,z,t.visibleThemes.length)),`
        `)}}function Wt(o,s){o&1&&YD(0,`
          \u2014
        `)}function jt(o,s){if(o&1&&(YD(0),aL(1,`translate`)),o&2){let t=OD();Bv(`
          `,lL(1,1,t.restartNeeded>0?`settings.fig.pending.needed`:`settings.fig.pending.none`),`
        `)}}function Gt(o,s){o&1&&(YD(0,`
          `),Pu(1,`span`,28),YD(2),Rv(),YD(3,`
        `)),o&2&&(PC(2),jv(s))}function At(o,s){if(o&1){let t=oz();YD(0,`
      `),Pu(1,`button`,26),tp(`click`,function(){let i=Zk(t).$implicit,d=OD();return Kk(d.selectTheme(i._Theme))}),YD(2,`
        `),Qu(3,`span`,27),aL(4,`translate`),YD(5,`
        `),ID(6,Gt,4,1),Rv(),YD(7,`
    `)}if(o&2){let t,n=s.$implicit,i=OD();PC(),GD(`active`,!i.filtering&&i.theme===n._Theme),Yu(`aria-current`,!i.filtering&&i.theme===n._Theme?`true`:null),PC(2),Pv(`innerHTML`,lL(4,5,`setting.header.`+n._Theme),GR),PC(3),TD((t=i.changedIn(n._Theme))?6:-1,t)}}function Ht(o,s){if(o&1&&(YD(0),aL(1,`translate`)),o&2){let t=OD(2);Bv(`
          `,cL(1,1,t.matchCount?`settings.page.results`:`settings.page.noresult`,Qz(4,It,t.matchCount,t.search.trim())),`
        `)}}function Qt(o,s){if(o&1&&(YD(0),aL(1,`translate`)),o&2){let t=OD(2);Bv(`
          `,cL(1,1,t.matchCount?`settings.page.filter.results`:`settings.page.filter.none`,Yz(4,z,t.matchCount)),`
        `)}}function qt(o,s){if(o&1){let t=oz();YD(0,`
    `),Pu(1,`div`,29),YD(2,`
      `),Pu(3,`h2`),YD(4,`
        `),ID(5,Ht,2,7)(6,Qt,2,6),Rv(),YD(7,`
      `),Pu(8,`button`,30),tp(`click`,function(){Zk(t);let i=OD();return Kk(i.clearFilters())}),YD(9),aL(10,`translate`),Rv(),YD(11,`
    `),Rv(),YD(12,`
  `)}if(o&2){let t=OD();PC(5),TD(t.search.trim()?5:6),PC(4),Bv(`
        `,lL(10,2,`settings.page.filter.clear`),`
      `)}}function Ut(o,s){if(o&1&&(YD(0,`
          `),Qu(1,`p`,35),aL(2,`translate`),YD(3,`
        `)),o&2){let t=OD().$implicit;PC(),Pv(`innerHTML`,lL(2,1,`setting.subtitle.`+t.theme),GR)}}function Kt(o,s){if(o&1){let t=oz();YD(0,`
              `),Pu(1,`button`,38),tp(`click`,function(){let i=Zk(t).$implicit,d=OD(3);return Kk(d.goTo(i))}),YD(2),Rv(),YD(3,`
            `)}if(o&2){let t=s.$implicit,n=OD(3);PC(),GD(`index-danger`,t.danger),PC(),Bv(`
                `,n.groupLabel(t),`
              `)}}function Xt(o,s){if(o&1&&(YD(0,`
          `),Pu(1,`nav`,36),aL(2,`translate`),YD(3,`
            `),Pu(4,`span`,37),YD(5),aL(6,`translate`),Rv(),YD(7,`
            `),AD(8,Kt,4,3,null,null,Mt),Rv(),YD(10,`
        `)),o&2){let t=OD().$implicit;PC(),Yu(`aria-label`,lL(2,2,`settings.page.index`)),PC(4),jv(lL(6,4,`settings.page.index`)),PC(3),xD(t.cards)}}function Yt(o,s){o&1&&(YD(0,`
                  `),Qu(1,`p`,41),YD(2,`
                `))}function Jt(o,s){if(o&1&&(YD(0,`
              `),Pu(1,`div`,40),YD(2,`
                `),Pu(3,`h3`),YD(4),Rv(),YD(5,`
                `),ID(6,Yt,3,0),Rv(),YD(7,`
            `)),o&2){let t=OD().$implicit,n=OD(2);PC(4),jv(n.groupLabel(t)),PC(2),TD(t.danger?6:-1)}}function Zt(o,s){if(o&1){let t=oz();YD(0,`
              `),Pu(1,`div`,42),YD(2,`
                `),Pu(3,`span`),YD(4),aL(5,`translate`),Rv(),YD(6,`
                `),Pu(7,`button`,43),tp(`click`,function(){Zk(t);let i=OD().$implicit,d=OD(2);return Kk(d.toggle(i))}),YD(8),aL(9,`translate`),Rv(),YD(10,`
              `),Rv(),YD(11,`
            `)}if(o&2){let t=OD().$implicit;PC(4),jv(cL(5,2,`settings.page.danger.count`,Yz(7,z,t.rows.length))),PC(4),Bv(`
                  `,lL(9,5,`settings.page.card.show`),`
                `)}}function te(o,s){o&1&&(YD(0,`
                  `),Pu(1,`div`,49),YD(2),Rv(),YD(3,`
                `)),o&2&&(PC(2),jv(s))}function ee(o,s){if(o&1&&(YD(0,`
                        `),Pu(1,`span`,50),YD(2),Rv(),YD(3,`
                      `)),o&2){let t=OD().$implicit;PC(2),jv(t.setting.Name)}}function ne(o,s){o&1&&(YD(0,`
                        `),Qu(1,`span`,51),YD(2,`
                      `))}function ie(o,s){o&1&&(YD(0,`
                        `),Qu(1,`span`,52),YD(2,`
                      `))}function oe(o,s){o&1&&(YD(0,`
                        `),Pu(1,`span`,53),YD(2),aL(3,`translate`),Rv(),YD(4,`
                      `)),o&2&&(PC(2),jv(lL(3,1,`settings.page.badge.restart.`+s)))}function re(o,s){o&1&&(YD(0,`
                        `),Pu(1,`span`,54),YD(2),Rv(),YD(3,`
                      `)),o&2&&(PC(2),jv(s))}function ae(o,s){if(o&1){let t=oz();YD(0,`
                        `),Pu(1,`div`,55),YD(2,`
                          `),Pu(3,`input`,56),RO(),oI(`ngModelChange`,function(i){Zk(t);let d=OD().$implicit,m=OD(4);return Hz(m.values[d.setting.Name],i)||(m.values[d.setting.Name]=i),Kk(i)}),Rv(),YD(4,`
                        `),Rv(),YD(5,`
                      `)}if(o&2){let t=OD().$implicit,n=OD(4);PC(3),Pv(`id`,`setting-`+t.setting.Name),rI(`ngModel`,n.values[t.setting.Name]),OO()}}function le(o,s){if(o&1&&(YD(0,`
                            `),Pu(1,`option`,58),YD(2),Rv(),YD(3,`
                          `)),o&2){let t=s.$implicit;PC(),Pv(`ngValue`,t.value),PC(),jv(t.label)}}function se(o,s){if(o&1){let t=oz();YD(0,`
                        `),Pu(1,`select`,57),RO(),oI(`ngModelChange`,function(i){Zk(t);let d=OD().$implicit,m=OD(4);return Hz(m.values[d.setting.Name],i)||(m.values[d.setting.Name]=i),Kk(i)}),YD(2,`
                          `),AD(3,le,4,2,null,null,zt),Rv(),YD(5,`
                      `)}if(o&2){let t=OD().$implicit,n=OD(4);PC(),Pv(`id`,`setting-`+t.setting.Name),rI(`ngModel`,n.values[t.setting.Name]),OO(),PC(2),xD(t.options)}}function ce(o,s){if(o&1){let t=oz();YD(0,`
                        `),Pu(1,`input`,59),RO(),oI(`ngModelChange`,function(i){Zk(t);let d=OD().$implicit,m=OD(4);return Hz(m.values[d.setting.Name],i)||(m.values[d.setting.Name]=i),Kk(i)}),Rv(),YD(2,`
                      `)}if(o&2){let t=OD().$implicit,n=OD(4);PC(),GD(`is-invalid`,!n.isValid(t)),Pv(`id`,`setting-`+t.setting.Name),rI(`ngModel`,n.values[t.setting.Name]),OO()}}function de(o,s){if(o&1){let t=oz();YD(0,`
                        `),Pu(1,`input`,60),RO(),oI(`ngModelChange`,function(i){Zk(t);let d=OD().$implicit,m=OD(4);return Hz(m.values[d.setting.Name],i)||(m.values[d.setting.Name]=i),Kk(i)}),Rv(),YD(2,`
                      `)}if(o&2){let t=OD().$implicit,n=OD(4);PC(),Pv(`id`,`setting-`+t.setting.Name)(`title`,n.values[t.setting.Name]||``),rI(`ngModel`,n.values[t.setting.Name]),OO()}}function me(o,s){if(o&1){let t=oz();YD(0,`
                        `),Pu(1,`input`,61),RO(),oI(`ngModelChange`,function(i){Zk(t);let d=OD().$implicit,m=OD(4);return Hz(m.values[d.setting.Name],i)||(m.values[d.setting.Name]=i),Kk(i)}),Rv(),YD(2,`
                      `)}if(o&2){let t=OD().$implicit,n=OD(4);PC(),GD(`is-invalid`,!n.isValid(t)),Pv(`id`,`setting-`+t.setting.Name)(`title`,n.values[t.setting.Name]||``),rI(`ngModel`,n.values[t.setting.Name]),OO()}}function pe(o,s){o&1&&(YD(0,`
                              `),Pu(1,`span`,64),YD(2),Rv(),YD(3,`
                            `)),o&2&&(PC(2),jv(s))}function _e(o,s){if(o&1){let t=oz();YD(0,`
                          `),Pu(1,`div`,62),YD(2,`
                            `),Pu(3,`input`,63),RO(),oI(`ngModelChange`,function(i){Zk(t);let d=OD(2).$implicit,m=OD(4);return Hz(m.values[d.setting.Name],i)||(m.values[d.setting.Name]=i),Kk(i)}),Rv(),YD(4,`
                            `),ID(5,pe,4,1),Rv(),YD(6,`
                        `)}if(o&2){let t,n=OD(2).$implicit,i=OD(4);PC(3),GD(`is-invalid`,!i.isValid(n)),Pv(`id`,`setting-`+n.setting.Name),rI(`ngModel`,i.values[n.setting.Name]),Yu(`min`,n.setting.Min??null)(`max`,n.setting.Max??null)(`step`,i.step(n.setting)),OO(),PC(2),TD((t=i.unit(n.setting))?5:-1,t)}}function ge(o,s){if(o&1){let t=oz();YD(0,`
                          `),Pu(1,`input`,65),RO(),oI(`ngModelChange`,function(i){Zk(t);let d=OD(2).$implicit,m=OD(4);return Hz(m.values[d.setting.Name],i)||(m.values[d.setting.Name]=i),Kk(i)}),Rv(),YD(2,`
                        `)}if(o&2){let t=OD(2).$implicit,n=OD(4);PC(),Pv(`id`,`setting-`+t.setting.Name),rI(`ngModel`,n.values[t.setting.Name]),OO()}}function ue(o,s){if(o&1&&(YD(0,`
                        `),ID(1,_e,7,8)(2,ge,3,2)),o&2){let t=OD().$implicit,n=OD(4);PC(),TD(n.numeric(t.setting)?1:2)}}function xe(o,s){o&1&&(YD(0,`
                      `),Qu(1,`small`,66),YD(2,`
                    `))}function fe(o,s){if(o&1){let t=oz();YD(0,`
                      `),Pu(1,`small`,67),YD(2),aL(3,`translate`),Pu(4,`button`,68),tp(`click`,function(){Zk(t);let i=OD().$implicit,d=OD(4);return Kk(d.resetToDefault(i))}),YD(5),aL(6,`translate`),Rv(),YD(7,`
                      `),Rv(),YD(8,`
                    `)}if(o&2){let t=OD().$implicit,n=OD(4);PC(2),Bv(`
                        `,cL(3,2,`settings.page.default`,Yz(7,Bt,n.display(t,t.setting.default_value))),` \xB7
                        `),PC(3),Bv(`
                          `,lL(6,5,`settings.page.reset`),`
                        `)}}function Ce(o,s){if(o&1&&(YD(0,`
                `),ID(1,te,4,1),Pu(2,`div`,44),YD(3,`
                  `),Pu(4,`div`,45),YD(5,`
                    `),Pu(6,`label`,46),YD(7),Rv(),YD(8,`
                    `),Pu(9,`div`,47),YD(10,`
                      `),ID(11,ee,4,1),ID(12,ne,3,0),ID(13,ie,3,0),ID(14,oe,5,3),ID(15,re,4,1),Rv(),YD(16,`
                  `),Rv(),YD(17,`
                  `),Pu(18,`div`,48),YD(19,`
                    `),ID(20,ae,6,2)(21,se,6,2)(22,ce,3,4)(23,de,3,3)(24,me,3,5)(25,ue,3,1),YD(26,`
                    `),ID(27,xe,3,0)(28,fe,9,9),Rv(),YD(29,`
                `),Rv(),YD(30,`
              `)),o&2){let t,n,i,d,m=s.$implicit,T=s.$index,Q=OD(2).$implicit,P=OD(2);PC(),TD((t=P.subGroup(Q,T))?1:-1,t),PC(),GD(`changed`,P.changed(m))(`item-wide`,m.setting.DataType===`path`||m.setting.DataType===`url`),PC(4),Pv(`for`,`setting-`+m.setting.Name)(`title`,m.setting.Name),PC(),jv(P.label(m)),PC(4),TD(P.search.trim()?11:-1),PC(),TD(P.mode===`all`&&m.setting.Advanced?12:-1),PC(),TD(m.setting.OneShot?13:-1),PC(),TD((n=P.level(m.setting))?14:-1,n),PC(),TD((i=P.range(m.setting))?15:-1,i),PC(5),TD((d=m.setting.DataType)===`bool`?20:d===`list`?21:d===`hex`?22:d===`path`?23:d===`url`?24:25),PC(7),TD(P.isValid(m)?P.differsFromDefault(m)?28:-1:27)}}function he(o,s){if(o&1&&(YD(0,`
                    `),Pu(1,`span`,71),YD(2),aL(3,`translate`),Rv(),YD(4,`
                  `)),o&2){let t=OD(3).$implicit;PC(2),jv(cL(3,1,`settings.page.card.folded`,Yz(4,z,t.folded.length)))}}function be(o,s){if(o&1){let t=oz();YD(0,`
                `),Pu(1,`div`,69),YD(2,`
                  `),ID(3,he,5,6),Pu(4,`button`,70),tp(`click`,function(){Zk(t);let i=OD(2).$implicit,d=OD(2);return Kk(d.toggle(i))}),YD(5),aL(6,`translate`),Rv(),YD(7,`
                `),Rv(),YD(8,`
              `)}if(o&2){let t=OD(2).$implicit;PC(),GD(`card-foot-only`,!t.rows.length),PC(2),TD(t.rows.length?-1:3),PC(2),Bv(`
                    `,cL(6,4,t.rows.length?`settings.page.card.more`:`settings.page.card.show`,Yz(7,z,t.folded.length)),`
                  `)}}function ve(o,s){if(o&1){let t=oz();YD(0,`
                `),Pu(1,`div`,69),YD(2,`
                  `),Pu(3,`button`,70),tp(`click`,function(){Zk(t);let i=OD(2).$implicit,d=OD(2);return Kk(d.toggle(i))}),YD(4),aL(5,`translate`),Rv(),YD(6,`
                `),Rv(),YD(7,`
              `)}if(o&2){let t=OD(2).$implicit;PC(4),Bv(`
                    `,lL(5,1,t.danger?`settings.page.card.hide`:`settings.page.card.less`),`
                  `)}}function Se(o,s){if(o&1&&(YD(0,`
              `),AD(1,Ce,31,15,null,null,$t),ID(3,be,9,9)(4,ve,8,3)),o&2){let t=OD().$implicit,n=OD(2);PC(),xD(t.rows),PC(2),TD(t.folded.length?3:n.isOpen(t)&&!n.filtering&&(t.danger||n.mode===`essentials`)?4:-1)}}function we(o,s){if(o&1&&(YD(0,`
          `),Pu(1,`div`,39),YD(2,`
            `),ID(3,Jt,8,2),ID(4,Zt,12,9)(5,Se,5,1),Rv(),YD(6,`
        `)),o&2){let t=s.$implicit,n=OD(2);PC(),GD(`danger`,t.danger),Pv(`id`,t.id),PC(2),TD(t.group||t.danger?3:-1),PC(),TD(n.isFolded(t)?4:5)}}function ye(o,s){if(o&1&&(YD(0,`
    `),Pu(1,`section`,31),YD(2,`
      `),Pu(3,`header`,32),YD(4,`
        `),Qu(5,`h2`,33),aL(6,`translate`),YD(7,`
        `),ID(8,Ut,4,3),ID(9,Xt,11,6),Rv(),YD(10,`

      `),Pu(11,`div`,34),YD(12,`
        `),AD(13,we,7,5,null,null,Mt),Rv(),YD(15,`
    `),Rv(),YD(16,`
  `)),o&2){let t=s.$implicit,n=OD();PC(),Yu(`aria-labelledby`,`block-`+t.theme),PC(4),Pv(`id`,`block-`+t.theme)(`innerHTML`,lL(6,5,`setting.header.`+t.theme),GR),PC(3),TD(n.filtering?-1:8),PC(),TD(n.showIndex(t)?9:-1),PC(4),xD(t.cards)}}function Me(o,s){if(o&1&&(YD(0,`
          `),Pu(1,`div`,80),YD(2,`
            `),Pu(3,`span`),YD(4),Rv(),YD(5,`
            `),Pu(6,`span`,81),YD(7,`
              `),Pu(8,`span`,82),YD(9),Rv(),YD(10,`
              \u2192
              `),Pu(11,`b`),YD(12),Rv(),YD(13,`
            `),Rv(),YD(14,`
          `),Rv(),YD(15,`
        `)),o&2){let t=s.$implicit,n=OD(3);PC(4),jv(n.label(t.row)),PC(5),jv(n.display(t.row,t.from)),PC(3),jv(n.display(t.row,t.to))}}function ke(o,s){if(o&1&&(YD(0,`
      `),Pu(1,`div`,79),YD(2,`
        `),AD(3,Me,16,3,null,null,kt),Rv(),YD(5,`
    `)),o&2){let t=OD(2);PC(3),xD(t.changes)}}function Fe(o,s){if(o&1&&(YD(0,`
          `),Pu(1,`span`,83),YD(2),aL(3,`translate`),Rv(),YD(4,`
        `)),o&2){let t=OD(2);PC(2),jv(lL(3,1,`settings.page.review.impact.`+t.impact))}}function Te(o,s){if(o&1&&(YD(0,`
          `),Pu(1,`span`,84),YD(2),aL(3,`translate`),Rv(),YD(4,`
        `)),o&2){let t=OD(2);PC(2),jv(cL(3,1,`settings.page.bar.restart`,Yz(4,z,t.restartChanges)))}}function Pe(o,s){if(o&1){let t=oz();YD(0,`
  `),Pu(1,`div`,72),aL(2,`translate`),YD(3,`
    `),ID(4,ke,6,0),Pu(5,`div`,73),YD(6,`
      `),Pu(7,`div`,74),YD(8,`
        `),Pu(9,`b`),YD(10),aL(11,`translate`),Rv(),YD(12,`
        `),ID(13,Fe,5,3)(14,Te,5,6),Rv(),YD(15,`
      `),Pu(16,`div`,75),YD(17,`
        `),Pu(18,`button`,76),tp(`click`,function(){Zk(t);let i=OD();return Kk(i.reviewOpen=!i.reviewOpen)}),YD(19),aL(20,`translate`),Rv(),YD(21,`
        `),Pu(22,`button`,77),tp(`click`,function(){Zk(t);let i=OD();return Kk(i.discard())}),YD(23),aL(24,`translate`),Rv(),YD(25,`
        `),Pu(26,`button`,78),tp(`click`,function(){Zk(t);let i=OD();return Kk(i.save())}),YD(27),aL(28,`translate`),Rv(),YD(29,`
      `),Rv(),YD(30,`
    `),Rv(),YD(31,`
  `),Rv(),YD(32,`
`)}if(o&2){let t=OD();PC(),Yu(`aria-label`,lL(2,9,`settings.page.review.label`)),PC(3),TD(t.reviewOpen?4:-1),PC(6),jv(cL(11,11,`settings.page.bar.changes`,Yz(21,z,t.changes.length))),PC(3),TD(t.impact>1?13:t.restartChanges?14:-1),PC(5),Yu(`aria-expanded`,t.reviewOpen),PC(),Bv(`
          `,lL(20,14,t.reviewOpen?`settings.page.bar.hide`:`settings.page.bar.review`),`
        `),PC(4),Bv(`
          `,lL(24,16,`settings.page.discard`),`
        `),PC(3),Pv(`disabled`,!t.valid||t.saving),PC(),Bv(`
          `,cL(28,18,`settings.page.save`,Yz(23,z,t.changes.length)),`
        `)}}function Oe(o,s){if(o&1&&(YD(0,`
        `),Pu(1,`li`),YD(2),Pu(3,`span`,82),YD(4),Rv(),YD(5,` \u2192
          `),Pu(6,`b`),YD(7),Rv(),YD(8,`
        `),Rv(),YD(9,`
      `)),o&2){let t=s.$implicit,n=OD(2);PC(2),Bv(`
          `,n.label(t.row),`: `),PC(2),jv(n.display(t.row,t.from)),PC(3),jv(n.display(t.row,t.to))}}function Ne(o,s){if(o&1){let t=oz();YD(0,`
  `),Pu(1,`div`,85),YD(2,`
    `),Qu(3,`h4`,86),YD(4,`
    `),Pu(5,`button`,87),tp(`click`,function(){let i=Zk(t).$implicit;return Kk(i.dismiss(`Cross click`))}),Rv(),YD(6,`
  `),Rv(),YD(7,`
  `),Pu(8,`div`,88),YD(9,`
    `),Qu(10,`p`,89),YD(11,`
    `),Pu(12,`ul`,90),YD(13,`
      `),AD(14,Oe,10,3,null,null,kt),Rv(),YD(16,`
  `),Rv(),YD(17,`
  `),Pu(18,`div`,91),YD(19,`
    `),Pu(20,`button`,92),tp(`click`,function(){let i=Zk(t).$implicit;return Kk(i.dismiss(`cancel`))}),Rv(),YD(21,`
    `),Pu(22,`button`,93),tp(`click`,function(){let i=Zk(t).$implicit;return Kk(i.close(!0))}),Rv(),YD(23,`
  `),Rv(),YD(24,`
`)}if(o&2){let t=OD();PC(14),xD(t.dangerChanges)}}function Ee(o,s){if(o&1){let t=oz();YD(0,`
  `),Pu(1,`div`,85),YD(2,`
    `),Qu(3,`h4`,94),YD(4,`
    `),Pu(5,`button`,87),tp(`click`,function(){let i=Zk(t).$implicit;return Kk(i.dismiss(`Cross click`))}),Rv(),YD(6,`
  `),Rv(),YD(7,`
  `),Qu(8,`div`,95),YD(9,`
  `),Pu(10,`div`,91),YD(11,`
    `),Pu(12,`button`,96),tp(`click`,function(){let i=Zk(t).$implicit;return Kk(i.dismiss(`cancel`))}),Rv(),YD(13,`
  `),Rv(),YD(14,`
`)}}function Ve(o,s){if(o&1){let t=oz();YD(0,`
  `),Pu(1,`div`,85),YD(2,`
    `),Qu(3,`h4`,97),YD(4,`
    `),Pu(5,`button`,87),tp(`click`,function(){let i=Zk(t).$implicit;return Kk(i.dismiss(`Cross click`))}),Rv(),YD(6,`
  `),Rv(),YD(7,`
  `),Qu(8,`div`,98),YD(9,`
  `),Pu(10,`div`,91),YD(11,`
    `),Pu(12,`button`,99),tp(`click`,function(){let i=Zk(t).$implicit;return Kk(i.dismiss(`cancel`))}),Rv(),YD(13,`
  `),Rv(),YD(14,`
`)}}function Ie(o,s){if(o&1){let t=oz();YD(0,`
  `),Pu(1,`div`,85),YD(2,`
    `),Qu(3,`h4`,100),YD(4,`
    `),Pu(5,`button`,87),tp(`click`,function(){let i=Zk(t).$implicit;return Kk(i.dismiss(`Cross click`))}),Rv(),YD(6,`
  `),Rv(),YD(7,`
  `),Qu(8,`div`,101),YD(9,`
  `),Pu(10,`div`,91),YD(11,`
    `),Pu(12,`button`,102),tp(`click`,function(){let i=Zk(t).$implicit;return Kk(i.dismiss(`cancel`))}),Rv(),YD(13,`
  `),Rv(),YD(14,`
`)}}var St=[`Internet`,`Domoticz`,`Features`,`DevicePing`,`GroupState`,`Membership`,`Remotes`,`Backup`,`Topology`,`Radio`,`GreenPower`,`ManufacturerQuirks`,`Diagnostics`,`FirmwareUpdates`,`Repositories`,`PairingPace`,`ManufacturerModes`,`WebInterface`,`MotionSelectors`,`WidgetsLogging`,`Health`,`ReportingBinding`,`OneTimeResets`,`Coordinator`,`GroupTransitions`,`Storage`,`Folders`,`HTTPS`,`Experimental`];var Be=4;var wt=`z4d.settings.mode`;var De=[{path:``,component:(()=>{class o{apiService;headerService;modalService;toastr;translate;contentRestart;contentReset;contentErase;contentDanger;themes=[];rows=[];theme=null;search=``;mode=`essentials`;onlyChanged=!1;onlyRestart=!1;values={};saving=!1;reviewOpen=!1;loaded=!1;restartNeeded=null;opened=/* @__PURE__ */ new Set;initial={};constructor(t,n,i,d,m){this.apiService=t,this.headerService=n,this.modalService=i,this.toastr=d,this.translate=m}ngOnInit(){try{let t=localStorage.getItem(wt);(t===`all`||t===`essentials`)&&(this.mode=t)}catch(t){}this.load(),this.readRestartNeeded()}get filtering(){return!!this.search.trim()||this.onlyChanged||this.onlyRestart}get visibleThemes(){return this.themes.filter(t=>this.rows.some(n=>n.theme===t._Theme&&this.isShown(n)))}get blocks(){if(!this.filtering)return this.theme?[{theme:this.theme,cards:this.cards(this.theme,this.rowsOf(this.theme),!1)}]:[];let t=this.search.trim().toLowerCase(),n=this.rows.filter(i=>this.isShown(i)&&(!this.onlyChanged||this.differsFromDefault(i)||this.changed(i))&&(!this.onlyRestart||this.level(i.setting)>0)&&(!t||i.setting.Name.toLowerCase().includes(t)||this.label(i).toLowerCase().includes(t)));return this.themes.map(i=>({theme:i._Theme,rows:n.filter(d=>d.theme===i._Theme)})).filter(i=>i.rows.length).map(i=>({theme:i.theme,cards:this.cards(i.theme,i.rows,!0)}))}get matchCount(){return this.blocks.reduce((t,n)=>t+n.cards.reduce((i,d)=>i+d.rows.length,0),0)}get changedFromDefault(){return this.rows.filter(t=>this.isShown(t)&&this.differsFromDefault(t)).length}get shownCount(){return this.rows.filter(t=>this.isShown(t)).length}get restartCount(){return this.rows.filter(t=>this.isShown(t)&&this.level(t.setting)>0).length}get changes(){return this.rows.filter(t=>this.changed(t)).map(t=>({row:t,from:this.initial[t.setting.Name],to:this.values[t.setting.Name]}))}get restartChanges(){return this.changes.filter(t=>this.level(t.row.setting)>0).length}get impact(){return Math.max(0,...this.changes.map(t=>this.level(t.row.setting)))}get dangerChanges(){return this.changes.filter(t=>t.row.setting.Danger)}get valid(){return this.changes.every(t=>this.isValid(t.row))}setMode(t){this.mode=t;try{localStorage.setItem(wt,t)}catch(n){}}selectTheme(t){this.theme=t,this.search=``,this.onlyChanged=!1,this.onlyRestart=!1}clearFilters(){this.search=``,this.onlyChanged=!1,this.onlyRestart=!1}changedIn(t){return this.rows.filter(n=>n.theme===t&&this.changed(n)).length}showIndex(t){return!this.filtering&&t.cards.length>=Be}goTo(t){document.getElementById(t.id)?.scrollIntoView({behavior:`smooth`,block:`start`})}toggle(t){this.opened.has(t.id)?this.opened.delete(t.id):this.opened.add(t.id)}isOpen(t){return this.opened.has(t.id)}isFolded(t){return t.danger&&!this.filtering&&!this.isOpen(t)&&!t.rows.some(n=>this.changed(n))}groupLabel(t){if(t.danger)return this.translate.instant(`settings.page.danger.title`);let n=`settings.group.`+t.group,i=this.translate.instant(n);return i===n?t.group:i}subGroup(t,n){if(!t.danger)return null;let i=new Set(t.rows.map(Q=>Q.setting.Group??``)),d=t.rows[n].setting.Group;if(i.size<2||!d||n>0&&t.rows[n-1].setting.Group===d)return null;let m=`settings.group.`+d,T=this.translate.instant(m);return T===m?d:T}unit(t){if(!t.Unit)return``;let n=`settings.unit.`+t.Unit,i=this.translate.instant(n);return i===n?t.Unit:i}numeric(t){return t.DataType===`int`||t.DataType===`float`}step(t){return t.Step??(t.DataType===`float`?`any`:1)}range(t){let n=this.unit(t);return t.Min!==void 0&&t.Max!==void 0?this.translate.instant(`settings.page.range`,{min:t.Min,max:t.Max,unit:n}):``}changed(t){return String(this.values[t.setting.Name])!==String(this.initial[t.setting.Name])}differsFromDefault(t){return t.setting.DataType!==`path`&&String(this.values[t.setting.Name])!==String(this.normalize(t.setting,t.setting.default_value))}resetToDefault(t){this.values[t.setting.Name]=this.normalize(t.setting,t.setting.default_value)}allToDefaults(){this.rows.filter(t=>t.setting.DataType!==`path`).forEach(t=>this.resetToDefault(t))}discard(){this.values=w({},this.initial),this.reviewOpen=!1}isValid(t){let n=this.values[t.setting.Name],i=t.setting;switch(i.DataType){case`int`:case`float`:{if(n==null||n===``||isNaN(Number(n)))return!1;let d=Number(n);return(i.DataType===`float`||Number.isInteger(d))&&(i.Min===void 0||d>=i.Min)&&(i.Max===void 0||d<=i.Max)}case`hex`:return/^[0-9A-Fa-f]+$/.test(String(n??``));case`url`:return/^https?:\/\/\S+$/.test(String(n??``));case`list`:return n!=null;default:return!0}}level(t){let n=t.restart_need;return n===!0?1:Number(n)||0}label(t){return this.translate.instant(t.setting.Name)}display(t,n){if(t.setting.DataType===`bool`)return this.translate.instant(n?`settings.page.on`:`settings.page.off`);if(t.setting.DataType===`list`)return t.options.find(d=>String(d.value)===String(n))?.label??String(n);if(n===``||n===null||n===void 0)return`—`;let i=this.unit(t.setting);return i?`${n} ${i}`:String(n)}save(){if(this.dangerChanges.length){this.modalService.open(this.contentDanger,{ariaLabelledBy:`modal-danger-title`}).result.then(t=>{t&&this.send()},()=>{});return}this.send()}send(){let t={};this.changes.forEach(n=>{let i=n.to;t[n.row.setting.Name]={current:typeof i==`boolean`?i?1:0:i}}),this.saving=!0,this.apiService.putSettings(t).subscribe({next:()=>{this.saving=!1,this.reviewOpen=!1,this.toastr.success(this.translate.instant(`api.global.succes.saved.notify`)),this.load(),this.readRestartNeeded(n=>this.askRestart(n))},error:()=>this.saving=!1})}readRestartNeeded(t){this.apiService.getRestartNeeded().subscribe(n=>{this.restartNeeded=n?.RestartNeeded??0,t?.(this.restartNeeded)})}askRestart(t){t===1?(this.headerService.setRestart(!0),this.modalService.open(this.contentRestart,{ariaLabelledBy:`modal-basic-title`})):t===2?this.modalService.open(this.contentReset,{ariaLabelledBy:`modal-basic-title`}):t===3&&this.modalService.open(this.contentErase,{ariaLabelledBy:`modal-basic-title`})}load(){this.apiService.getSettings().subscribe(t=>{this.themes=[...t??[]].sort((n,i)=>n._Order-i._Order),this.rows=[],this.initial={},this.themes.forEach(n=>n.ListOfSettings.forEach(i=>{this.rows.push({setting:i,theme:n._Theme,options:this.options(i)});let d=i.current_value!==``?i.current_value:i.default_value;this.initial[i.Name]=this.normalize(i,d)})),this.values=w({},this.initial),this.loaded=!0,(!this.theme||!this.visibleThemes.some(n=>n._Theme===this.theme))&&(this.theme=this.visibleThemes[0]?._Theme??null)})}rowsOf(t){return this.rows.filter(n=>n.theme===t&&this.isShown(n))}isShown(t){let n=t.setting.DependsOn;return!n||this.changed(t)||!(n in this.values)?!0:!!this.values[n]}cards(t,n,i){let d=/* @__PURE__ */ new Map,m=[];n.forEach(y=>{if(y.setting.Danger){m.push(y);return}let k=y.setting.Group??``;d.set(k,[...d.get(k)??[],y])});let T=y=>{let k=St.indexOf(y);return k<0?St.length:k},P=[...d.keys()].sort((y,k)=>T(y)-T(k)||y.localeCompare(k)).map(y=>{let k=`card-${t}-${y||`all`}`,L=this.sort(d.get(y)),Z=i||this.mode===`all`||this.opened.has(k)?L:L.filter(q=>!q.setting.Advanced||this.changed(q));return{id:k,group:y||null,danger:!1,rows:Z,folded:L.filter(q=>!Z.includes(q))}});if(m.length){let y=[...m].sort((k,L)=>T(k.setting.Group??``)-T(L.setting.Group??``)||k.setting.Name.localeCompare(L.setting.Name));P.push({id:`card-${t}-danger`,group:null,danger:!0,rows:y,folded:[]})}return P}sort(t){return[...t].sort((n,i)=>Number(n.setting.Advanced)-Number(i.setting.Advanced))}options(t){return t.DataType===`list`?(t.list??[]).map(n=>({label:Object.keys(n)[0],value:Object.values(n)[0]})):[]}normalize(t,n){switch(t.DataType){case`bool`:return n===!0||n===1||n===`1`||n===`true`;case`int`:case`float`:return n===``||n===null||n===void 0?n:Number(n);case`list`:{let i=this.options(t).find(d=>String(d.value)===String(n));return i?i.value:n}default:return n==null?``:String(n)}}static ɵfac=function(n){return new(n||o)(He(nte),He(R),He(K0),He(cx),He(eo))};static ɵcmp=$u({type:o,selectors:[[`app-settings`]],viewQuery:function(n,i){if(n&1&&_D(Pt,5)(Ot,5)(Nt,5)(Et,5),n&2){let d;zv(d=Lv())&&(i.contentRestart=d.first),zv(d=Lv())&&(i.contentReset=d.first),zv(d=Lv())&&(i.contentErase=d.first),zv(d=Lv())&&(i.contentDanger=d.first)}},standalone:!1,decls:122,vars:73,consts:[[`contentDanger`,``],[`contentRestart`,``],[`contentReset`,``],[`contentErase`,``],[1,`settings-page`],[`role`,`group`,1,`figures`],[`type`,`button`,1,`figure`,3,`click`],[1,`figure-label`],[1,`dot`,`dot-secondary`],[1,`figure-value`],[1,`figure-detail`],[1,`dot`],[`translate`,`settings.fig.changed`,1,`figure-detail`],[`translate`,`settings.fig.restart`,1,`figure-detail`],[`routerLink`,`/admin`,1,`figure`,3,`queryParams`],[1,`page-tabs`],[1,`settings-head`],[`type`,`search`,1,`form-control`,`search`,3,`ngModelChange`,`ngModel`,`placeholder`],[`role`,`group`,1,`btn-group`,`mode`],[`type`,`radio`,`name`,`settings-mode`,`id`,`settings-mode-essentials`,1,`btn-check`,3,`change`,`checked`],[`for`,`settings-mode-essentials`,`translate`,`settings.page.mode.essentials`,1,`btn`,`btn-outline-primary`],[`type`,`radio`,`name`,`settings-mode`,`id`,`settings-mode-all`,1,`btn-check`,3,`change`,`checked`],[`for`,`settings-mode-all`,`translate`,`settings.page.mode.all`,1,`btn`,`btn-outline-primary`],[1,`head-links`],[`target`,`_blank`,`rel`,`noopener`,`href`,`https://zigbeefordomoticz.github.io/wiki/en-eng/WebUI_Settings`],[`type`,`button`,1,`btn`,`btn-link`,`p-0`,`align-baseline`,3,`click`,`title`],[`type`,`button`,1,`page-tab`,3,`click`],[3,`innerHTML`],[1,`count`],[1,`results-head`],[`type`,`button`,1,`btn`,`btn-link`,`btn-sm`,`p-0`,3,`click`],[1,`block`],[1,`block-head`],[3,`id`,`innerHTML`],[1,`cards`],[1,`hint`,3,`innerHTML`],[1,`index`],[1,`index-label`],[`type`,`button`,1,`index-link`,3,`click`],[1,`setting-card`,3,`id`],[1,`card-head`],[`translate`,`settings.page.danger.hint`,1,`hint`],[1,`card-folded`],[`type`,`button`,1,`btn`,`btn-outline-danger`,`btn-sm`,3,`click`],[1,`item`],[1,`item-text`],[1,`item-label`,3,`for`,`title`],[1,`item-meta`],[1,`item-control`],[1,`sub-group`],[1,`name`],[`translate`,`settings.page.badge.advanced`,1,`tag`],[`translate`,`settings.page.badge.oneshot`,1,`tag`,`tag-once`],[1,`tag`,`tag-restart`],[1,`range`],[1,`form-check`,`form-switch`,`m-0`],[`type`,`checkbox`,`role`,`switch`,1,`form-check-input`,3,`ngModelChange`,`id`,`ngModel`],[1,`form-select`,3,`ngModelChange`,`id`,`ngModel`],[3,`ngValue`],[`type`,`text`,`spellcheck`,`false`,1,`form-control`,`narrow`,`font-monospace`,3,`ngModelChange`,`id`,`ngModel`],[`type`,`text`,`spellcheck`,`false`,1,`form-control`,`wide`,`font-monospace`,3,`ngModelChange`,`id`,`title`,`ngModel`],[`type`,`url`,`spellcheck`,`false`,1,`form-control`,`wide`,`font-monospace`,3,`ngModelChange`,`id`,`title`,`ngModel`],[1,`input-group`,`number`],[`type`,`number`,`inputmode`,`decimal`,1,`form-control`,3,`ngModelChange`,`id`,`ngModel`],[1,`input-group-text`],[`type`,`text`,1,`form-control`,`wide`,3,`ngModelChange`,`id`,`ngModel`],[`translate`,`settings.page.invalid`,1,`text-danger`],[1,`default`],[`type`,`button`,1,`btn`,`btn-link`,`btn-sm`,`p-0`,`align-baseline`,3,`click`],[1,`card-foot`],[`type`,`button`,1,`btn`,`btn-link`,`p-0`,3,`click`],[1,`hint`,`m-0`],[`role`,`region`,1,`save-bar`],[1,`save-bar-main`],[1,`summary`],[1,`bar-actions`],[`type`,`button`,1,`btn`,`btn-link`,3,`click`],[`type`,`button`,1,`btn`,`btn-outline-secondary`,3,`click`],[`type`,`button`,1,`btn`,`btn-primary`,3,`click`,`disabled`],[1,`review-list`],[1,`review-item`],[1,`review-values`],[1,`old`],[1,`impact`,`impact-high`],[1,`impact`],[1,`modal-header`],[`id`,`modal-danger-title`,`translate`,`settings.page.danger.confirm.title`,1,`modal-title`],[`type`,`button`,`aria-label`,`Close`,1,`btn-close`,3,`click`],[1,`modal-body`],[`translate`,`settings.page.danger.confirm.subject`],[1,`mb-0`],[1,`modal-footer`],[`type`,`button`,`translate`,`settings.page.danger.confirm.cancel`,1,`btn`,`btn-outline-dark`,3,`click`],[`type`,`button`,`translate`,`settings.page.danger.confirm.save`,1,`btn`,`btn-danger`,3,`click`],[`id`,`modal-basic-title`,`translate`,`setting.reloadplugin.alert.title`,1,`modal-title`],[`translate`,`setting.reloadplugin.alert.subject`,1,`modal-body`],[`type`,`button`,`translate`,`setting.reloadplugin.alert.cancel`,1,`btn`,`btn-outline-dark`,3,`click`],[`id`,`modal-basic-title`,`translate`,`setting.resetplugin.alert.title`,1,`modal-title`],[`translate`,`setting.resetplugin.alert.subject`,1,`modal-body`],[`type`,`button`,`translate`,`setting.resetplugin.alert.cancel`,1,`btn`,`btn-outline-dark`,3,`click`],[`id`,`modal-basic-title`,`translate`,`setting.eraseplugin.alert.title`,1,`modal-title`],[`translate`,`setting.eraseplugin.alert.subject`,1,`modal-body`],[`type`,`button`,`translate`,`setting.eraseplugin.alert.cancel`,1,`btn`,`btn-outline-dark`,3,`click`]],template:function(n,i){if(n&1){let d=oz();Pu(0,`div`,4),YD(1,`
  `),Pu(2,`div`,5),aL(3,`translate`),YD(4,`
    `),Pu(5,`button`,6),tp(`click`,function(){return i.clearFilters()}),YD(6,`
      `),Pu(7,`span`,7),Qu(8,`span`,8),YD(9),aL(10,`translate`),Rv(),YD(11,`
      `),Pu(12,`span`,9),YD(13),Rv(),YD(14,`
      `),Pu(15,`span`,10),YD(16,`
        `),ID(17,Lt,2,6),Rv(),YD(18,`
    `),Rv(),YD(19,`
    `),Pu(20,`button`,6),tp(`click`,function(){return i.onlyChanged=!i.onlyChanged}),YD(21,`
      `),Pu(22,`span`,7),YD(23,`
        `),Qu(24,`span`,11),YD(25),aL(26,`translate`),Rv(),YD(27,`
      `),Pu(28,`span`,9),YD(29),Rv(),YD(30,`
      `),Qu(31,`span`,12),YD(32,`
    `),Rv(),YD(33,`
    `),Pu(34,`button`,6),tp(`click`,function(){return i.onlyRestart=!i.onlyRestart}),YD(35,`
      `),Pu(36,`span`,7),YD(37,`
        `),Qu(38,`span`,8),YD(39),aL(40,`translate`),Rv(),YD(41,`
      `),Pu(42,`span`,9),YD(43),Rv(),YD(44,`
      `),Qu(45,`span`,13),YD(46,`
    `),Rv(),YD(47,`
    `),Pu(48,`a`,14),YD(49,`
      `),Pu(50,`div`,7),YD(51,`
        `),Qu(52,`span`,11),YD(53),aL(54,`translate`),Rv(),YD(55,`
      `),Pu(56,`div`,9),YD(57,`
        `),ID(58,Wt,1,0)(59,jt,2,3),Rv(),YD(60,`
      `),Pu(61,`div`,10),YD(62),aL(63,`translate`),aL(64,`translate`),Rv(),YD(65,`
    `),Rv(),YD(66,`
  `),Rv(),YD(67,`

  `),Pu(68,`nav`,15),aL(69,`translate`),YD(70,`
    `),AD(71,At,8,7,null,null,Dt),Rv(),YD(73,`

  `),Pu(74,`div`,16),YD(75,`
    `),Pu(76,`input`,17),aL(77,`translate`),aL(78,`translate`),RO(),oI(`ngModelChange`,function(T){return Zk(d),Hz(i.search,T)||(i.search=T),Kk(T)}),Rv(),YD(79,`

    `),Pu(80,`div`,18),aL(81,`translate`),YD(82,`
      `),Pu(83,`input`,19),tp(`change`,function(){return i.setMode(`essentials`)}),Rv(),YD(84,`
      `),Qu(85,`label`,20),YD(86,`
      `),Pu(87,`input`,21),tp(`change`,function(){return i.setMode(`all`)}),Rv(),YD(88,`
      `),Qu(89,`label`,22),YD(90,`
    `),Rv(),YD(91,`

    `),Pu(92,`div`,23),YD(93,`
      `),Pu(94,`a`,24),YD(95),aL(96,`translate`),Rv(),YD(97,`
      `),Pu(98,`button`,25),aL(99,`translate`),tp(`click`,function(){return i.allToDefaults()}),YD(100),aL(101,`translate`),Rv(),YD(102,`
    `),Rv(),YD(103,`
  `),Rv(),YD(104,`

  `),ID(105,qt,13,4),AD(106,ye,17,7,null,null,Rt),Rv(),YD(108,`

`),ID(109,Pe,33,25),ED(110,Ne,25,0,`ng-template`,null,0,dL),YD(112,`

`),ED(113,Ee,15,0,`ng-template`,null,1,dL),YD(115,`

`),ED(116,Ve,15,0,`ng-template`,null,2,dL),YD(118,`

`),ED(119,Ie,15,0,`ng-template`,null,3,dL),YD(121,`
`)}n&2&&(GD(`with-bar`,i.changes.length),PC(2),Yu(`aria-label`,lL(3,44,`settings.page.filter.label`)),PC(3),Yu(`aria-pressed`,!i.filtering),PC(4),jv(lL(10,46,`settings`)),PC(4),jv(i.loaded?i.shownCount:`—`),PC(4),TD(i.loaded?17:-1),PC(3),GD(`figure-active`,i.onlyChanged),Yu(`aria-pressed`,i.onlyChanged),PC(4),GD(`dot-info`,i.changedFromDefault)(`dot-secondary`,!i.changedFromDefault),PC(),Bv(`
        `,lL(26,48,`settings.page.filter.changed`),`
      `),PC(4),jv(i.loaded?i.changedFromDefault:`—`),PC(5),GD(`figure-active`,i.onlyRestart),Yu(`aria-pressed`,i.onlyRestart),PC(5),Bv(``,lL(40,50,`settings.page.filter.restart`),`
      `),PC(4),jv(i.loaded?i.restartCount:`—`),PC(5),GD(`figure-warning`,i.restartNeeded>0),Pv(`queryParams`,Xz(72,Vt)),PC(4),GD(`dot-warning`,i.restartNeeded>0)(`dot-secondary`,!(i.restartNeeded>0)),PC(),Bv(`
        `,lL(54,52,`settings.fig.pending`),`
      `),PC(5),TD(i.restartNeeded===null?58:59),PC(4),JD(``,lL(63,54,`admin`),` › `,lL(64,56,`admin.plugin`),` →`),PC(6),Yu(`aria-label`,lL(69,58,`settings.page.themes`)),PC(3),xD(i.visibleThemes),PC(5),rI(`ngModel`,i.search),Pv(`placeholder`,lL(77,60,`settings.page.search`)),Yu(`aria-label`,lL(78,62,`settings.page.search`)),OO(),PC(4),Yu(`aria-label`,lL(81,64,`settings.page.mode.label`)),PC(3),Pv(`checked`,i.mode===`essentials`),PC(4),Pv(`checked`,i.mode===`all`),PC(8),jv(lL(96,66,`settings.page.wiki`)),PC(3),Pv(`title`,lL(99,68,`settings.page.defaults.hint`)),PC(2),Bv(`
        `,lL(101,70,`settings.page.defaults`),`
      `),PC(5),TD(i.filtering?105:-1),PC(),xD(i.blocks),PC(3),TD(i.changes.length?109:-1))},dependencies:[kh,Wp,qp,yp,If,Lg,Hr,qo,yo,$J,ZJ],styles:[`.figures[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.75rem;margin:1rem 0}.figure[_ngcontent-%COMP%]{flex:1 1 9.5rem;min-width:0;padding:.75rem 1rem;color:var(--%NS%bs-body-color);text-decoration:none;background-color:var(--%NS%bs-body-bg);border:1px solid var(--%NS%bs-border-color);border-radius:var(--%NS%bs-border-radius-lg)}button.figure[_ngcontent-%COMP%]{display:flex;flex-direction:column;text-align:start}a.figure[_ngcontent-%COMP%]:hover, button.figure[_ngcontent-%COMP%]:hover, .figure-active[_ngcontent-%COMP%]{border-color:var(--%NS%bs-primary)}.figure-active[_ngcontent-%COMP%]{box-shadow:inset 0 0 0 1px var(--%NS%bs-primary)}.figure-warning[_ngcontent-%COMP%]{background-color:var(--%NS%bs-warning-bg-subtle);border-color:var(--%NS%bs-warning-border-subtle)}.figure-label[_ngcontent-%COMP%]{display:flex;gap:.5rem;align-items:center;font-size:.75rem;font-weight:600;color:var(--%NS%bs-secondary-color);text-transform:uppercase;letter-spacing:.04em}.figure-value[_ngcontent-%COMP%]{margin-top:.25rem;font-size:1.375rem;font-weight:600;line-height:1.2;font-variant-numeric:tabular-nums}.figure-detail[_ngcontent-%COMP%]{min-height:1.2rem;font-size:.8125rem;color:var(--%NS%bs-secondary-color)}.page-tabs[_ngcontent-%COMP%]{display:flex;gap:.25rem;overflow-x:auto;margin-bottom:1.25rem;border-bottom:1px solid var(--%NS%bs-border-color)}.page-tab[_ngcontent-%COMP%]{margin-bottom:-1px;padding:.625rem .875rem;color:var(--%NS%bs-secondary-color);white-space:nowrap;border-bottom:2px solid transparent}.page-tab[_ngcontent-%COMP%]:hover{color:var(--%NS%bs-body-color)}.page-tab.active[_ngcontent-%COMP%]{font-weight:600;color:var(--%NS%bs-body-color);border-bottom-color:var(--%NS%bs-primary)}button.page-tab[_ngcontent-%COMP%]{background:none;border-width:0 0 2px}`,`[_nghost-%COMP%]{display:block}.settings-head[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.75rem 1rem;align-items:center;margin:0 0 .75rem;font-size:.875rem}.search[_ngcontent-%COMP%]{flex:1 1 16rem;max-width:26rem}.mode[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%]{font-size:.875rem}.count[_ngcontent-%COMP%]{flex:none;padding:0 .4375rem;font-size:.6875rem;font-weight:600;color:#fff;background-color:var(--%NS%bs-primary);border-radius:999px}.head-links[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.25rem 1rem;align-items:baseline;margin-left:auto}.head-links[_ngcontent-%COMP%]   .btn-link[_ngcontent-%COMP%]{font-size:.875rem}@media(width>=992px){.page-tabs[_ngcontent-%COMP%]{flex-wrap:wrap}}.page-tab[_ngcontent-%COMP%]   .count[_ngcontent-%COMP%]{margin-left:.375rem}.results-head[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem 1rem;align-items:baseline;margin-bottom:.75rem}.results-head[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{margin:0;font-size:1.125rem;font-weight:600}.block[_ngcontent-%COMP%]{margin-bottom:1.5rem}@media(width>=1200px){.cards[_ngcontent-%COMP%]{column-gap:1rem;column-count:2}.cards[_ngcontent-%COMP%]   .setting-card[_ngcontent-%COMP%]{display:inline-block;width:100%;break-inside:avoid}}.block-head[_ngcontent-%COMP%]{margin-bottom:.75rem}.block-head[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{margin:0;font-size:1.25rem;font-weight:600}.hint[_ngcontent-%COMP%]{margin:.25rem 0 0;font-size:.875rem;color:var(--%NS%bs-secondary-color)}.index[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.25rem .75rem;align-items:baseline;margin-top:.625rem;font-size:.8125rem}.index-label[_ngcontent-%COMP%]{color:var(--%NS%bs-secondary-color)}.index-link[_ngcontent-%COMP%]{padding:0;color:var(--%NS%bs-link-color);background:none;border:0}.index-link[_ngcontent-%COMP%]:hover{text-decoration:underline}.index-link.index-danger[_ngcontent-%COMP%]{color:var(--%NS%bs-danger-text-emphasis)}.setting-card[_ngcontent-%COMP%]{margin-bottom:.875rem;scroll-margin-top:4.5rem;background-color:var(--%NS%bs-body-bg);border:1px solid var(--%NS%bs-border-color);border-radius:var(--%NS%bs-border-radius-lg)}.setting-card.danger[_ngcontent-%COMP%]{border-color:var(--%NS%bs-danger-border-subtle);border-left:4px solid var(--%NS%bs-danger)}.card-head[_ngcontent-%COMP%]{padding:.875rem 1rem .375rem}.card-head[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{margin:0;font-size:1rem;font-weight:600}.card-folded[_ngcontent-%COMP%], .card-foot[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem 1rem;align-items:center;justify-content:space-between;padding:.625rem 1rem .75rem;font-size:.875rem}.card-foot[_ngcontent-%COMP%]{border-top:1px solid var(--%NS%bs-border-color-translucent)}.card-foot.card-foot-only[_ngcontent-%COMP%]{border-top:0}.card-foot[_ngcontent-%COMP%]   .btn-link[_ngcontent-%COMP%]{font-size:.875rem}.card-folded[_ngcontent-%COMP%]{color:var(--%NS%bs-danger-text-emphasis)}.sub-group[_ngcontent-%COMP%]{padding:.75rem 1rem .25rem;font-size:.75rem;font-weight:600;color:var(--%NS%bs-secondary-color);text-transform:uppercase;letter-spacing:.03em;border-top:1px solid var(--%NS%bs-border-color-translucent)}.item[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem 1.25rem;align-items:center;justify-content:space-between;padding:.75rem 1rem;border-top:1px solid var(--%NS%bs-border-color-translucent)}.item.changed[_ngcontent-%COMP%]{background-color:var(--%NS%bs-primary-bg-subtle)}.card-head[_ngcontent-%COMP%] + .item[_ngcontent-%COMP%], .sub-group[_ngcontent-%COMP%] + .item[_ngcontent-%COMP%]{border-top:0}.item-text[_ngcontent-%COMP%]{flex:1 1 12rem;min-width:0}.item-label[_ngcontent-%COMP%]{font-size:.9375rem;line-height:1.4}.item-meta[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.25rem .5rem;align-items:center;margin-top:.25rem}.item-meta[_ngcontent-%COMP%]:empty{display:none}.name[_ngcontent-%COMP%]{font-family:var(--%NS%bs-font-monospace);font-size:.75rem;color:var(--%NS%bs-secondary-color)}.range[_ngcontent-%COMP%]{font-size:.75rem;color:var(--%NS%bs-secondary-color)}.tag[_ngcontent-%COMP%]{padding:0 .5rem;font-size:.6875rem;font-weight:600;color:var(--%NS%bs-secondary-color);background-color:var(--%NS%bs-secondary-bg);border-radius:999px}.tag-restart[_ngcontent-%COMP%]{color:var(--%NS%bs-warning-text-emphasis);background-color:var(--%NS%bs-warning-bg-subtle)}.tag-once[_ngcontent-%COMP%]{color:var(--%NS%bs-info-text-emphasis);background-color:var(--%NS%bs-info-bg-subtle)}.item-control[_ngcontent-%COMP%]{display:flex;flex:0 1 auto;flex-direction:column;gap:.25rem;align-items:flex-end;min-width:0;max-width:100%;margin-left:auto}.item-control[_ngcontent-%COMP%]   .form-switch[_ngcontent-%COMP%]{min-height:1.75rem;padding-left:0}.item-control[_ngcontent-%COMP%]   .form-switch[_ngcontent-%COMP%]   .form-check-input[_ngcontent-%COMP%]{width:2.75rem;height:1.5rem;margin:0;cursor:pointer}.item-control[_ngcontent-%COMP%]   .form-select[_ngcontent-%COMP%]{width:16rem;max-width:100%}.item-control[_ngcontent-%COMP%]   .wide[_ngcontent-%COMP%]{width:100%}.number[_ngcontent-%COMP%]{flex-wrap:nowrap;width:auto}.number[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%]{width:7.5rem;flex:none;text-align:right}.narrow[_ngcontent-%COMP%]{width:8rem}.default[_ngcontent-%COMP%]{font-size:.75rem;color:var(--%NS%bs-secondary-color);text-align:right}.item-wide[_ngcontent-%COMP%]   .item-text[_ngcontent-%COMP%], .item-wide[_ngcontent-%COMP%]   .item-control[_ngcontent-%COMP%]{flex-basis:100%}.item-wide[_ngcontent-%COMP%]   .item-control[_ngcontent-%COMP%]{align-items:stretch}.item-wide[_ngcontent-%COMP%]   .wide[_ngcontent-%COMP%]{font-size:.875rem}.item-wide[_ngcontent-%COMP%]   .default[_ngcontent-%COMP%]{overflow-wrap:anywhere}.settings-page.with-bar[_ngcontent-%COMP%]{padding-bottom:1rem}.save-bar[_ngcontent-%COMP%]{position:sticky;bottom:var(--%NS%z4d-status-bar-height, 0);z-index:10;margin:0 -1rem;background-color:var(--%NS%bs-body-bg);border-top:1px solid var(--%NS%bs-border-color);box-shadow:0 -.25rem .75rem #00000014}.save-bar-main[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem .75rem;align-items:center;padding:.75rem 1rem}.summary[_ngcontent-%COMP%]{display:flex;flex:1 1 14rem;max-width:100%;flex-direction:column;min-width:0;font-size:.875rem}.bar-actions[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem;justify-content:flex-end;margin-left:auto}.impact[_ngcontent-%COMP%]{font-size:.8125rem;color:var(--%NS%bs-warning-text-emphasis)}.impact.impact-high[_ngcontent-%COMP%]{color:var(--%NS%bs-danger-text-emphasis)}.review-list[_ngcontent-%COMP%]{max-height:40vh;overflow-y:auto;border-bottom:1px solid var(--%NS%bs-border-color-translucent)}.review-item[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.25rem 1rem;justify-content:space-between;padding:.5rem 1rem;font-size:.8125rem;overflow-wrap:anywhere}.review-item[_ngcontent-%COMP%] + .review-item[_ngcontent-%COMP%]{border-top:1px solid var(--%NS%bs-border-color-translucent)}.old[_ngcontent-%COMP%]{color:var(--%NS%bs-secondary-color);text-decoration:line-through}`],changeDetection:1})}return o})(),data:{title:`settings`}}];var Tt=(()=>{class o{static ɵfac=function(n){return new(n||o)};static ɵmod=hi({type:o});static ɵinj=Gn({imports:[by.forChild(De),by]})}return o})();var on=(()=>{class o{static ɵfac=function(n){return new(n||o)};static ɵmod=hi({type:o});static ɵinj=Gn({imports:[Tt,wR]})}return o})();export{on as SettingsModule};
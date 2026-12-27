import{l as le,b,W as w,L as a,g as l,G as y,d as e,j as I,an as d,F as m,X as v,ap as D,f as S,E as z,_ as re,aq as ie,I as ue,aC as ce,k as ne,A as Q,aE as de,aA as he}from"./index-Bt8d-T_I.js";/* empty css                        *//* empty css                          */import{S as W,n as A,c as pe,f as me,e as ye,s as ge,a as ve,b as se,d as fe}from"./ascensionOverlayStore-DW64eaP_.js";import{A as be}from"./AscensionPageHero-CquV8sNd.js";import"./AscensionPyramid-BxI8ueU_.js";/* empty css                        *//* empty css                            */const ke=`[common]
# Reuse an inherited/ModEngine3 console when available. Otherwise the DLL
# attaches to its parent console or creates one as a last resort.
console=false

# Font filename under the data directory.
# An empty value uses the embedded Latin font.
font=""

# Base font size in pixels.
font_size=20
# Runtime multiplier for the loaded font. Hot reloads while the game is open.
# Accepted range is 0.25 to 4.0.
font_scale=1

# Supported character sets
#  enUS, frFR, deDE, esES, esAR, itIT, ptBr -> Latin
#  jaJP -> Japanese
#  koKR -> Korean
#  plPL -> Latin with extra characters used by Polish
#  ruRU -> Cyrillic
#  thTH -> Thai
#  zhCN, zhTW -> CJK
# An empty value uses the English (US) character set.
charset=""

# Boss data locale. An empty value uses engus.
language=""

[input]
# Key to toggle the expanded overlay.
toggle_full_mode="="
# Key to show only the outstanding checks. Press again to go back.
toggle_open_checks="0"
# Key to send a mouse click to the overlay.
click_action="-"

[style]
text_color=[242,232,207,255]
check_mark_color=[210,169,79,255]
bg_color=[7,6,4,245]
border_color=[184,137,47,210]
button_color=[142,107,43,220]
button_hover_color=[184,137,47,235]
button_press_color=[226,198,127,245]
node_color=[24,20,13,235]
node_hover_color=[55,43,22,240]
node_press_color=[91,68,28,245]
scroll_bg_color=[12,10,7,220]
scroll_color=[112,91,48,210]
scroll_hover_color=[171,132,58,235]
scroll_press_color=[210,169,79,245]
border_width=1
rounding=6
panel_pos=[-10,10]
panel_dim=[0.30, 0.92]

# Scorecard and check list colors, as [red, green, blue, opacity] from 0 to 255.
# Remove a line to use its default.
[colors]
title=[230,199,127,255]
column=[142,113,57,255]
checks=[242,232,207,255]
# The IGT row, and the finished time that replaces it.
time=[111,220,140,255]
finished_time=[245,200,76,255]
shards=[255,138,61,255]
great_runes=[197,144,240,255]
deaths=[255,90,90,255]
check_text=[255,245,219,255]
player_mark=[219,173,79,255]
teammate_mark=[133,189,245,255]
# Opacity of finished checks in the check list, from 0.1 to 1 (not dimmed).
done_opacity=0.38

# Torrent's whistle, shown while he can be called in Stone Coffin Fissure and in
# the Bayle, Romina, Scadutree Avatar and Metyr arenas.
[torrent]
# true keeps it in the circle of the game's HUD, in the top left corner.
# false puts its center at position, as fractions of the screen's width and height.
in_hud=true
position=[0.05, 0.05]
# Size as a fraction of the screen's height, from 0.02 to 0.25.
size=0.066

[boss]
# data filename for boss list, which is located in \`data/<language>\` folder
data_file="bosses.json"

[overlay]
# Optional fixed compact-mode width in pixels. Remove this setting to size the
# compact window from its current text content.
closed_width=320
# Optional fixed compact-mode height in pixels. Remove this setting to size the
# compact window from its current content.
closed_height=190
# Fractions of the scorecard width for the Metric and You columns. Team uses the rest.
scorecard_column_shares=[0.24, 0.32]
# how to display the text on the overlay
# display text = "IGT: {igt}$nBosses: {kills}/{total}$nGreat Runes: {runes}$nShards: {shards}$nDeaths: {deaths}"
#  $n = newline
#  {kills} = current kill count
#  {total} = total boss count
#  {deaths}= Death count in current game
#  {igt}   = In-game time
#  {shards}= Number of messmer's kindling shards acquired
#  {runes} = Number of great runes acquired
#  {player_shards} = Unique configured shard flags found by this player
#  {team_shards} = Combined unique shard flags found by either teammate
#  {player_great_runes} = Unique configured great rune flags found by this player
#  {team_great_runes} = Combined unique great rune flags found by either teammate
#  {teammate_igt} = Teammate's latest or frozen finish IGT
#  {combined_igt} = Sum of both frozen finish IGTs; unavailable until both finish
display_text = "IGT: {igt}$nBosses: {kills}/{total}$nGreat Runes: {runes}$nDeaths: {deaths}"

[notices]
# Position uses screen fractions. [0.5, 0.10] anchors popups at top center.
position=[0.5, 0.10]
font_scale=2.6
text_color=[255, 225, 154, 255]
# The fourth value now controls the text shadow opacity on the transparent banners.
background_color=[13, 10, 6, 225]
midra_seconds=5
# Set to 0 to disable the centered A after personal shard pickups.
shard_popup_seconds=4
midra_text="Midra Manse Grace Unlocked"
# The team notice takes over the same scorecard row after the final-boss shard goal.
sealing_tree_text="Team can burn the Sealing Tree"
team_shards_text="Team shard goal reached"

[timer]
# Regular: elapsed IGT
# Timer: countdown from timer_minutes
# Prep: elapsed IGT offset by prep_minutes
# PrepTimer: preparation countdown followed by timer_minutes countdown
mode="Regular"
prep_minutes=2
timer_minutes=0

[victory]
# None: victory tracking is disabled.
# Checklist: complete after every boss in the selected [boss].data_file.
# BossIds: complete after every ID in boss_ids, whether or not listed in the checklist.
# OneBoss: complete after boss_id, whether or not listed in the checklist.
mode="None"

# BossIds example:
# mode="BossIds"
# boss_ids=[10000800,19000800]

# OneBoss example, Radagon and Elden Beast:
# mode="OneBoss"
# boss_id=19000800
`,oe="/assets/MENU_Knowledge_03821-Dbnu6jFy.png",_e="/assets/MENU_Knowledge_00013-mK7KXSCh.png",we={class:"overlay-preview"},Se=["aria-label"],Te={key:0},Oe={class:"faint"},Ce={class:"legend"},$e=["src"],Ie={class:"region"},Re={class:"check-name"},xe=["src"],Ee=["src"],Me=.22,Ne=.54,ae="#f5dc9c",Ae=le({__name:"AscensionOverlayPreview",props:{settings:{},view:{}},emits:["moveTorrent"],setup(te,{emit:J}){const h=te,V=J,g={width:1920,height:1080},Y={x:.0876,y:.0511},G=[{name:"Ancient Ruins of Rauh",checks:[{name:"[32] Divine Beast Dancing Lion",mine:!0,teammate:!1,shard:!0},{name:"[32] Romina, Saint of the Bud",mine:!1,teammate:!0,needsBoth:!0}]},{name:"Gravesite Plain",checks:[{name:"[23] Ghostflame Dragon",mine:!1,teammate:!1},{name:"[21] Blackgaol Knight",mine:!1,teammate:!0},{name:"[25] Chief Bloodfiend",mine:!0,teammate:!0},{name:"[26] Rellana, Twin Moon Knight",mine:!1,teammate:!0,shard:!0}]}],M=n=>n.mine||n.teammate&&!n.needsBoth,X=b(()=>G.map(({name:n,checks:t})=>{const u=t.filter(p=>!M(p));return h.view==="outstanding"?{name:`${n} (${u.length} outstanding)`,checks:u}:{name:`${n} (${t.length-u.length}/${t.length})`,checks:t}})),k=G.flatMap(n=>n.checks).filter(n=>!M(n)).length,i=[{label:"IGT",you:"00:45:54",team:"01:30:02",color:"time"},{label:"Checks",you:"8",team:"15/58",color:"checks"},{label:"Shards",you:"3",team:"5/17",color:"shards"},{label:"Deaths",you:"4",team:"11",color:"deaths"}],q=[{label:"IGT",you:"02:42:34",team:"05:18:09",color:"time",yourColor:"finishedTime"},{label:"Checks",you:"14",team:"31/58",color:"checks"},{label:"Shards",you:"9",team:"17/17",color:"shards"},{label:"Deaths",you:"12",team:"27",color:"deaths"}],f=b(()=>h.view==="finished");function R(n,t){return`${n}${Math.round(t*255).toString(16).padStart(2,"0")}`}const x=b(()=>{const{colors:n,numbers:t}=h.settings;return{"--text-scale":t.textScale,"--done-opacity":t.doneOpacity,"--done-mark-opacity":Math.min(1,t.doneOpacity+Me),"--player-mark":n.playerMark,"--teammate-mark":n.teammateMark,background:R(n.background,t.backgroundOpacity),border:`${t.borderWidth}px solid ${R(n.border,t.borderOpacity)}`,borderRadius:`${t.rounding}px`,color:n.checkText}}),B=b(()=>({width:`${W.width*h.settings.numbers.textScale}px`,height:`${W.height*h.settings.numbers.textScale}px`})),T=b(()=>({"--text-scale":h.settings.numbers.textScale*h.settings.numbers.popupScale,color:h.settings.colors.popup})),O=b(()=>{const{corner:n,numbers:t}=h.settings,u=h.view==="checks"||h.view==="outstanding",p=u?g.width*t.listWidth:W.width*t.textScale,_=u?g.height*t.listHeight:W.height*t.textScale,$=(N,F,E,j)=>{const K=Math.max(0,E-F);return Math.max(0,Math.min(j?K-N:N,K))/E*100};return{left:`${$(t.marginX,p,g.width,n.endsWith("right"))}%`,top:`${$(t.marginY,_,g.height,n.startsWith("bottom"))}%`,width:`${p/g.width*100}%`,height:`${_/g.height*100}%`,background:R(h.settings.colors.background,t.backgroundOpacity),borderColor:h.settings.colors.border}}),L=b(()=>({left:`${h.settings.numbers.popupX*100}%`,top:`${h.settings.numbers.popupY*100}%`,background:h.settings.colors.popup})),P=b(()=>{const{numbers:n,torrentInHud:t}=h.settings,u=n.torrentSize,p=u*g.height/g.width,_=(F,E)=>Math.min(1-E/2,Math.max(E/2,F)),$=t?Y.x*g.height/g.width:_(n.torrentX,p),N=t?Y.y:_(n.torrentY,u);return{left:`${$*100}%`,top:`${N*100}%`,width:`${p*100}%`,height:`${u*100}%`}}),C=w(!1);function H(n){if(!C.value)return;const t=n.currentTarget.getBoundingClientRect(),u=(p,_,$)=>Math.min(1,Math.max(0,(p-_)/$));V("moveTorrent",u(n.clientX,t.left,t.width),u(n.clientY,t.top,t.height))}function U(n){h.view!=="torrent"||n.button!==0||(n.preventDefault(),n.currentTarget.setPointerCapture(n.pointerId),C.value=!0,H(n))}return(n,t)=>(a(),l("div",we,[n.view!=="torrent"?(a(),l("div",{key:0,class:"scene close-up",role:"img","aria-label":`Preview of the ${n.view}`},[n.view==="popup"?(a(),l("div",{key:0,class:"popup",style:y(T.value)},[t[2]||(t[2]=e("b",null,"Midra Manse",-1)),e("small",{style:y({"--text-scale":n.settings.numbers.textScale*Math.max(n.settings.numbers.popupScale*Ne,.85)})},"GRACE UNLOCKED",4)],4)):n.view==="scorecard"||f.value?(a(),l("div",{key:1,class:"panel",style:y([x.value,B.value])},[e("div",{class:"card-title",style:y({color:f.value?ae:n.settings.colors.title})},[t[3]||(t[3]=e("svg",{viewBox:"0 0 100 100","aria-hidden":"true"},[e("path",{d:"M50 2 98 98H74L50 26 26 98H2Z"})],-1)),I(" "+d(f.value?"Victory · Seed 15":"Seed 15"),1),t[4]||(t[4]=e("i",null,null,-1))],4),e("div",{class:"card-row columns",style:y({color:n.settings.colors.column})},t[5]||(t[5]=[e("span",null,null,-1),e("span",null,"You",-1),e("span",null,"Team",-1)]),4),(a(!0),l(m,null,v(f.value?q:i,u=>(a(),l("div",{key:u.label,class:"card-row"},[e("span",{style:y({color:n.settings.colors[u.yourColor??u.color]})},d(u.label),5),e("span",{style:y({color:n.settings.colors[u.yourColor??u.color]})},d(u.you),5),e("span",{style:y({color:n.settings.colors[u.color]})},d(u.team),5)]))),128)),f.value?(a(),l("div",{key:0,class:"card-status",style:y({color:ae})},t[6]||(t[6]=[e("span",null,"Ascended",-1),e("span",null,"Partner still climbing",-1)]),4)):(a(),l("div",{key:1,class:"card-status",style:y({color:n.settings.colors.column})},t[7]||(t[7]=[e("span",null,"Sealing Tree",-1),e("span",null,"5 / 7 shards",-1)]),4))],4)):(a(),l("div",{key:2,class:"panel list",style:y(x.value)},[n.view==="outstanding"?(a(),l("div",Te,[I("OUTSTANDING CHECKS ("+d(D(k))+") ",1),e("span",Oe,d(n.settings.keys.outstanding)+" to close",1)])):S("",!0),e("div",Ce,[t[9]||(t[9]=e("i",{class:"mark mine filled"},null,-1)),t[10]||(t[10]=e("span",{class:"faint"},"You",-1)),t[11]||(t[11]=e("i",{class:"mark teammate filled"},null,-1)),t[12]||(t[12]=e("span",{class:"faint"},"Teammate",-1)),n.view==="checks"?(a(),l(m,{key:0},[e("img",{src:D(oe),alt:""},null,8,$e),t[8]||(t[8]=e("span",{class:"faint"},"Shard",-1))],64)):S("",!0)]),(a(!0),l(m,null,v(X.value,u=>(a(),l(m,{key:u.name},[e("div",Ie,[t[13]||(t[13]=e("i",{class:"arrow"},null,-1)),I(d(u.name),1)]),(a(!0),l(m,null,v(u.checks,p=>(a(),l("div",{key:p.name,class:z(["check",{done:M(p)}])},[e("i",{class:z(["mark mine",{filled:p.mine}])},null,2),e("i",{class:z(["mark teammate",{filled:p.teammate}])},null,2),e("span",Re,d(p.name),1),p.shard&&M(p)?(a(),l("img",{key:0,src:D(oe),alt:""},null,8,xe)):S("",!0)],2))),128))],64))),128))],4))],8,Se)):S("",!0),e("figure",null,[e("div",{class:z(["scene placement",{"is-movable":n.view==="torrent","is-dragging":C.value}]),"aria-hidden":"true",onPointerdown:U,onPointermove:H,onPointerup:t[0]||(t[0]=u=>C.value=!1),onPointercancel:t[1]||(t[1]=u=>C.value=!1)},[n.view==="torrent"?(a(),l(m,{key:0},[t[14]||(t[14]=e("svg",{class:"hud",viewBox:"0 0 1920 1080"},[e("path",{d:"M75 13h39l28 28v39l-28 28H75L47 80V41Z"}),e("path",{d:"M150 38h330M150 56h210M150 74h270"})],-1)),e("img",{class:"torrent",src:D(_e),alt:"",draggable:"false",style:y(P.value)},null,12,Ee)],64)):S("",!0),n.view==="popup"?(a(),l("i",{key:1,class:"popup-spot",style:y(L.value)},null,4)):(a(),l("i",{key:2,class:"window",style:y(O.value)},null,4))],34),e("figcaption",null,d(n.view==="torrent"?"Drag the whistle to where you want it on your screen. The ring only shows here, and the box is your scorecard.":"Where it sits on a 1920 × 1080 screen."),1)])]))}}),De=re(Ae,[["__scopeId","data-v-65238bd7"]]),Be={class:"ascension-page cast-page overlay-page"},Le={key:0,class:"cast-alert error",role:"alert"},Pe={key:1,class:"cast-alert success",role:"status"},He={key:2,class:"state"},Ue={key:3,class:"editor"},Fe={class:"cast-card preview-card"},Ke={class:"tabs",role:"group","aria-label":"Preview"},Ye=["aria-pressed","onClick"],Ge={class:"controls"},ze={class:"cast-card actions"},We={class:"button-row"},Je=["disabled"],Ve=["disabled"],Xe={class:"corners",role:"group","aria-label":"Screen corner"},qe=["aria-pressed","onClick"],je=["value","onInput"],Ze=["onFocusin"],Qe={key:0,class:"colors"},et=["onUpdate:modelValue"],tt=["value","onInput"],nt={key:1,class:"cast-hint"},st={class:"corners",role:"group","aria-label":"Torrent icon position"},ot=["aria-pressed","onClick"],at=["value","onInput"],lt={class:"cast-card"},rt=["value","onChange"],it=["value"],ut=3e4,ee="ascension-overlay-draft",ct=le({__name:"AscensionOverlay",setup(te){const J=[{id:"scorecard",label:"Scorecard"},{id:"finished",label:"Finished"},{id:"checks",label:"Check list"},{id:"outstanding",label:"Outstanding"},{id:"popup",label:"Pop-up"},{id:"torrent",label:"Torrent"}],h=[{title:"Window",view:"scorecard",colors:[{key:"background",label:"Background"},{key:"border",label:"Border"}],sliders:[{key:"backgroundOpacity",label:"Background opacity",unit:"percent"},{key:"borderOpacity",label:"Border opacity",unit:"percent"},{key:"borderWidth",label:"Border thickness",unit:"pixels"},{key:"rounding",label:"Rounded corners",unit:"pixels"},{key:"textScale",label:"Text and scorecard size",unit:"percent"}]},{title:"Scorecard colors",view:"scorecard",colors:[{key:"title",label:"Seed name"},{key:"column",label:"You / Team"},{key:"checks",label:"Checks"},{key:"time",label:"Time"},{key:"finishedTime",label:"Finished time"},{key:"shards",label:"Shards"},{key:"greatRunes",label:"Great Runes, if used"},{key:"deaths",label:"Deaths"}]},{title:"Check list",view:"checks",colors:[{key:"checkText",label:"Text"},{key:"playerMark",label:"Your check"},{key:"teammateMark",label:"Teammate dot"}],sliders:[{key:"doneOpacity",label:"Finished checks",unit:"percent"},{key:"listWidth",label:"List width",unit:"percent"},{key:"listHeight",label:"List height",unit:"percent"}],hint:"Lower the finished checks to dim them more. Width and height are a share of your screen."},{title:"Pop-ups",view:"popup",colors:[{key:"popup",label:"Title"}],sliders:[{key:"popupScale",label:"Midra title size",unit:"times"},{key:"popupX",label:"Across the screen",unit:"percent"},{key:"popupY",label:"Down the screen",unit:"percent"},{key:"popupSeconds",label:"Shard pop-up time",unit:"seconds"}],hint:"Set the shard pop-up time to 0 to turn it off."}],V=[{key:"marginX",label:"Distance from the side",unit:"pixels"},{key:"marginY",label:"Distance from top or bottom",unit:"pixels"}],g={key:"torrentSize",label:"Size",unit:"relative"},Y=[{key:"torrentX",label:"Across the screen",unit:"percent"},{key:"torrentY",label:"Down the screen",unit:"percent"}],G=[{inHud:!0,label:"In the game's HUD circle"},{inHud:!1,label:"My own spot"}],M=[{id:"top-left",label:"Top left"},{id:"top-right",label:"Top right"},{id:"bottom-left",label:"Bottom left"},{id:"bottom-right",label:"Bottom right"}],X=[{id:"list",label:"Open or close the check list"},{id:"outstanding",label:"Show outstanding checks"},{id:"click",label:"Click at the mouse pointer"}],k=ie(),i=w(A()),q=b(()=>i.value.torrentInHud?[g]:[...Y,g]),f=w("scorecard"),R=w(!0),x=w(!1),B=w(!1),T=w(null),O=w(null),L=w(JSON.stringify(i.value)),P=b(()=>JSON.stringify(i.value)!==L.value),C=b(()=>JSON.stringify(i.value)===JSON.stringify(A()));function H(r){return typeof r=="object"&&r&&"message"in r?String(r.message):"The request could not be completed."}function U({key:r,unit:o}){const s=i.value.numbers[r];return o==="relative"?`${Math.round(s/se[r].default*100)}%`:o==="percent"?`${Math.round(s*100)}%`:o==="times"?`${s.toFixed(1)}×`:`${s}${o==="pixels"?" px":" s"}`}function n(r){const{min:o,max:s,step:c}=se[r];return{min:o,max:s,step:c}}function t(r,o){i.value.numbers[r]=Number(o.target.value)}function u(r,o){i.value.torrentInHud=!1,i.value.numbers.torrentX=Number(r.toFixed(3)),i.value.numbers.torrentY=Number(o.toFixed(3))}function p(r,o){fe(i.value,r,o.target.value)}function _(){try{const r=sessionStorage.getItem(ee);return sessionStorage.removeItem(ee),r?A(JSON.parse(r)):null}catch{return null}}function $(){P.value&&sessionStorage.setItem(ee,JSON.stringify(i.value)),k.signIn("/Ascension/Overlay")}async function N(r,o){const s=k.user.value?.id;if(s){x.value=!0,T.value=null,O.value=null;try{await r(s),L.value=JSON.stringify(i.value),O.value=o}catch(c){T.value=H(c)}finally{x.value=!1}}}function F(){N(r=>C.value?ye(r):ge(r,i.value),"Saved. Seeds you download from now on use this look.")}function E(){i.value=A(),O.value=null}function j(){const r=URL.createObjectURL(new Blob([pe(ke,i.value)],{type:"application/toml"})),o=document.createElement("a");o.href=r,o.download="overlay_config.toml",o.click(),setTimeout(()=>URL.revokeObjectURL(r),ut)}async function K(r){R.value=!0,B.value=!1,T.value=null,O.value=null;const o=_();try{const s=r?await me(r):null;if(r!==k.user.value?.id)return;r?(L.value=JSON.stringify(s??A()),i.value=o??s??A(),B.value=!0):o&&(i.value=o)}catch(s){o&&(i.value=o),T.value=`Your saved look could not be loaded, so saving is off. ${H(s)}`}finally{R.value=!1}}return ue(async()=>{await k.initialize(),await K(k.user.value?.id),ce(()=>k.user.value?.id,r=>{K(r)})}),(r,o)=>(a(),l("main",Be,[ne(be,{title:"Overlay",description:"Make the in-game overlay your own. Save your look and every seed you download comes with it."}),T.value?(a(),l("p",Le,d(T.value),1)):S("",!0),O.value?(a(),l("p",Pe,d(O.value),1)):S("",!0),R.value?(a(),l("section",He,"Loading…")):(a(),l("div",Ue,[e("aside",Fe,[e("div",Ke,[(a(),l(m,null,v(J,s=>e("button",{key:s.id,type:"button","aria-pressed":f.value===s.id,onClick:c=>f.value=s.id},d(s.label),9,Ye)),64))]),ne(De,{settings:i.value,view:f.value,onMoveTorrent:u},null,8,["settings","view"]),o[2]||(o[2]=e("p",{class:"cast-hint"},"A close copy with sample progress. The game may look slightly different.",-1))]),e("div",Ge,[e("section",ze,[e("div",We,[D(k).isAuthenticated.value?(a(),l("button",{key:0,type:"button",class:"primary",disabled:x.value||!B.value||!P.value,onClick:F},d(x.value?"Saving…":P.value?"Save my look":"Saved"),9,Je)):(a(),l("button",{key:1,type:"button",class:"primary",onClick:$},"Sign in with Twitch to save")),e("button",{type:"button",class:"ghost",onClick:j},"Download settings file"),e("button",{type:"button",class:"ghost",disabled:C.value,onClick:E},"Reset to default",8,Ve)]),o[3]||(o[3]=e("p",{class:"cast-hint"},[e("b",null,"Already have a seed installed?"),I(" Download the settings file and put it in that seed's "),e("b",null,"Ascension"),I(" folder, replacing "),e("b",null,"overlay_config.toml"),I(". The game picks it up within a second.")],-1)),o[4]||(o[4]=e("p",{class:"cast-hint"},"Text and check colors and the Torrent icon need the newest overlay, so download your seed again if they don't change in the game. Everything here is cosmetic: it can't change checks, goals or your time.",-1))]),e("section",{class:"cast-card",onFocusin:o[0]||(o[0]=s=>f.value="scorecard")},[o[5]||(o[5]=e("h2",null,"Position",-1)),e("div",Xe,[(a(),l(m,null,v(M,s=>e("button",{key:s.id,type:"button","aria-pressed":i.value.corner===s.id,onClick:c=>i.value.corner=s.id},d(s.label),9,qe)),64))]),(a(),l(m,null,v(V,s=>e("label",{key:s.key,class:"slider"},[e("span",null,d(s.label),1),e("output",null,d(U(s)),1),e("input",Q({type:"range"},{ref_for:!0},n(s.key),{value:i.value.numbers[s.key],onInput:c=>t(s.key,c)}),null,16,je)])),64))],32),(a(),l(m,null,v(h,s=>e("section",{key:s.title,class:"cast-card",onFocusin:c=>f.value=s.view},[e("h2",null,d(s.title),1),s.colors?(a(),l("div",Qe,[(a(!0),l(m,null,v(s.colors,c=>(a(),l("label",{key:c.key},[de(e("input",{"onUpdate:modelValue":Z=>i.value.colors[c.key]=Z,type:"color"},null,8,et),[[he,i.value.colors[c.key]]]),e("span",null,d(c.label),1)]))),128))])):S("",!0),(a(!0),l(m,null,v(s.sliders,c=>(a(),l("label",{key:c.key,class:"slider"},[e("span",null,d(c.label),1),e("output",null,d(U(c)),1),e("input",Q({type:"range"},{ref_for:!0},n(c.key),{value:i.value.numbers[c.key],onInput:Z=>t(c.key,Z)}),null,16,tt)]))),128)),s.hint?(a(),l("p",nt,d(s.hint),1)):S("",!0)],40,Ze)),64)),e("section",{class:"cast-card",onFocusin:o[1]||(o[1]=s=>f.value="torrent")},[o[6]||(o[6]=e("h2",null,"Torrent icon",-1)),e("div",st,[(a(),l(m,null,v(G,s=>e("button",{key:s.label,type:"button","aria-pressed":i.value.torrentInHud===s.inHud,onClick:c=>i.value.torrentInHud=s.inHud},d(s.label),9,ot)),64))]),(a(!0),l(m,null,v(q.value,s=>(a(),l("label",{key:s.key,class:"slider"},[e("span",null,d(s.label),1),e("output",null,d(U(s)),1),e("input",Q({type:"range"},{ref_for:!0},n(s.key),{value:i.value.numbers[s.key],onInput:c=>t(s.key,c)}),null,16,at)]))),128)),o[7]||(o[7]=e("p",{class:"cast-hint"},[I("Shows when you can ride Torrent in the Stone Coffin Fissure or the Bayle, Romina, Scadutree Avatar and Metyr arenas. You can also drag it in the "),e("b",null,"Torrent"),I(" preview.")],-1))],32),e("section",lt,[o[8]||(o[8]=e("h2",null,"Keys",-1)),(a(),l(m,null,v(X,s=>e("label",{key:s.id,class:"key"},[e("span",null,d(s.label),1),e("select",{value:i.value.keys[s.id],onChange:c=>p(s.id,c)},[(a(!0),l(m,null,v(D(ve),c=>(a(),l("option",{key:c,value:c},d(c),9,it))),128))],40,rt)])),64)),o[9]||(o[9]=e("p",{class:"cast-hint"},"Picking a key another action uses swaps the two. Avoid keys you use in the game.",-1))])])]))]))}}),bt=re(ct,[["__scopeId","data-v-0fa0c404"]]);export{bt as default};

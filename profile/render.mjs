import fs from 'node:fs';
import sharp from 'sharp';
import subsetFont from 'subset-font';
import * as si from 'simple-icons';
const cfg=JSON.parse(fs.readFileSync('profile/config.json'));
const font=fs.readFileSync('node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2');
const sample=!fs.existsSync('profile/data/github.json');
const data=sample?{commits:120,prs:8,issues:3,stars:5,repos:19,total:180,langs:{'C#':50,TypeScript:30,HTML:12,Kotlin:8},
 days:Array.from({length:365},(_,i)=>[new Date(Date.UTC(2026,0,1+i)).toISOString().slice(0,10),(i*7919%11)%5])}:JSON.parse(fs.readFileSync('profile/data/github.json'));
const themes={light:{bg:'#FBF3EC',bd:'#EAD3CC',tx:'#1E0B0C',sub:'#7A5E5A',sq:['#F1E2DD','#F7C6BF','#F08A80','#E1141A','#9A0B10']},
 dark:{bg:'#140A0B',bd:'#2E1A1C',tx:'#FBF3EC',sub:'#A98F8B',sq:['#24100F','#5A0D12','#9A1218','#E1141A','#FF5A5E']}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const R=(x,y,w,h,fill,d,cls='p')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(w,h)/6}" fill="${fill}"${d==null?'':` class="${cls}" style="animation-delay:${d.toFixed(2)}s"`}/>`;
const T=(x,y,s,fill,size=20,extra='')=>`<text x="${x}" y="${y}" fill="${fill}" font-size="${size}" ${extra}>${esc(s)}</text>`;
const G=(body,d)=>`<g class="p" style="animation-delay:${d.toFixed(2)}s">${body}</g>`;
const note=(w,t)=>sample?T(w-24,32,'Sample data',t.sub,16,'text-anchor="end"'):'';
const icon=(name,x,y,s,fill)=>{const slug={Java:'Openjdk','ASP.NET Core':'Dotnet','EF Core':'Dotnet'}[name]||name[0]+name.slice(1).toLowerCase();
 const i=si['si'+slug];return i?`<path transform="translate(${x} ${y}) scale(${s/24})" d="${i.path}" fill="${fill}"/>`
 :T(x+s/2,y+s*.75,{'C#':'C#','SQL Server':'SQL',SignalR:'SR',LinkedIn:'in'}[name]||name.slice(0,2),fill,s*.6,'text-anchor="middle"')};
async function card(file,theme,w,h,body){
 const t=themes[theme];
 const chars=[...body.matchAll(/<text[^>]*>([^<]*)</g)].map(m=>m[1].replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"')).join('')||' ';
 const f=(await subsetFont(font,chars,{targetFormat:'woff2'})).toString('base64');
 fs.writeFileSync(`profile/cards/${file}-${theme}.svg`,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><style>@font-face{font-family:J;src:url(data:font/woff2;base64,${f}) format('woff2')}text{font-family:J,monospace}
.p{animation:p 12s infinite both;transform-box:fill-box;transform-origin:center}@keyframes p{0%{opacity:0;transform:scale(.3)}5%,90%{opacity:1;transform:none}96%,100%{opacity:0}}
.o{opacity:0;animation:o 12s infinite both}@keyframes o{0%,8%{opacity:1}20%,100%{opacity:0}}
.s{animation:s 12s infinite both}@keyframes s{0%,22%{transform:translateX(0);opacity:0}24%{opacity:.25}40%{transform:translateX(820px);opacity:0}100%{opacity:0}}
@media(prefers-reduced-motion:reduce){*{animation:none!important}.o,.s{opacity:0}}</style><rect x="1" y="1" width="${w-2}" height="${h-2}" rx="14" fill="${t.bg}" stroke="${t.bd}" stroke-width="2"/>${body}</svg>`);
}
const L={A:'ehhvhhh',B:'uhhuhhu',C:'ehggghe',D:'uhhhhhu',E:'vgguggv',F:'vgguggg',G:'ehgnhhe',H:'hhhvhhh',I:'e44444e',J:'72222ic',K:'hikokih',L:'ggggggv',M:'hrllhhh',N:'hpljhhh',O:'ehhhhhe',P:'uhhuggg',Q:'ehhhlid',R:'uhhukih',S:'fgge11u',T:'v444444',U:'hhhhhhe',V:'hhhhha4',W:'hhhllla',X:'hha4ahh',Y:'hha4444',Z:'v1248gv'};
const {data:px}=await sharp('profile/avatar.jpg').extract({left:100,top:0,width:400,height:400}).resize(40,40).removeAlpha().raw().toBuffer({resolveWithObject:true});
const shades={light:['#F7D8D2','#F7C6BF','#F3A79E','#F08A80','#E1141A','#B80F14','#7A060A'],dark:['#3A0D10','#5A0D12','#7A0F15','#9A1218','#E1141A','#FF5A5E','#FFA3A6']};
fs.mkdirSync('profile/cards',{recursive:true});
for(const theme of ['light','dark']){
 const t=themes[theme];
 let b='';
 for(let y=0;y<40;y++)for(let x=0;x<40;x++){const [r,g,bl]=px.subarray((y*40+x)*3,(y*40+x)*3+3);
  const bg=bl>r+50&&bl>g+20,lum=Math.min(1,(.3*r+.59*g+.11*bl)/240);
  const i=Math.min(6,Math.floor((theme==='light'?1-lum:lum)*7));
  b+=R(30+x*9,30+y*9,8,8,bg?t.sq[0]:shades[theme][i],(x+y)*.025);}
 const name=cfg.name.toUpperCase().slice(0,8),cols=name.length*6-1,c=Math.floor(780/(cols+2)),ox=440+c,oy=60;
 const on=new Set();[...name].forEach((ch,k)=>[...(L[ch]||'0000000')].forEach((v,y)=>{for(let x=0;x<5;x++)if(parseInt(v,32)>>(4-x)&1)on.add(`${k*6+x},${y}`)}));
 for(let y=-1;y<8;y++)for(let x=-1;x<=cols;x++){const X=ox+x*c,Y=oy+(y+1)*c,rnd=t.sq[Math.abs((x*31+y*17+x*y*7)%4)];
  b+=R(X,Y,c-3,c-3,t.sq[0])+`<g class="o">${R(X,Y,c-3,c-3,rnd)}</g>`;
  if(on.has(`${x},${y}`))b+=R(X,Y,c-3,c-3,t.sq[3],1+x*.05);}
 b+=`<rect class="s" x="${ox-40}" y="${oy}" width="40" height="${c*9}" fill="#fff" opacity="0"/>`+T(ox-c,300,cfg.role,t.tx,23)+T(ox-c,340,cfg.location,t.sub,20);
 await card('header',theme,1280,420,b);
 b=T(32,42,'$ git log --graph',t.sub)+R(46,70,4,(cfg.about.length-1)*52,t.sq[2],.2);
 cfg.about.forEach(([msg,date],i)=>{const y=70+i*52;let h=0;for(const ch of msg)h=(h*31+ch.charCodeAt(0))>>>0;
  b+=G(R(40,y-8,16,16,t.sq[3])+T(80,y+6,h.toString(16).padStart(7,'0').slice(0,7),t.sq[3],19)+T(184,y+6,(i?'':'(HEAD -> main) ')+msg,t.tx,19)+T(1248,y+6,date,t.sub,17,'text-anchor="end"'),.4+i*.5)});
 await card('about',theme,1280,110+(cfg.about.length-1)*52,b);
 b='';cfg.stack.slice(0,16).forEach((n,i)=>{const x=26+(i%8)*155,y=24+Math.floor(i/8)*130;
  b+=G(R(x,y,143,116,t.sq[0])+icon(n,x+49,y+18,44,t.sq[3])+T(x+71,y+96,n,t.tx,15,'text-anchor="middle"'),i*.12)});
 await card('stack',theme,1280,24+Math.ceil(Math.min(16,cfg.stack.length)/8)*130+10,b);
 b=T(24,32,'Activity, last 12 months',t.tx,18)+note(630,t);
 [['commits',data.commits],['PRs',data.prs],['issues',data.issues],['stars',data.stars],['repos',data.repos]].forEach(([k,v],i)=>{
  const n=v?Math.max(1,Math.min(11,Math.round(Math.log2(v+1)*1.3))):0,x=50+i*115;
  for(let j=0;j<n;j++)b+=R(x,292-j*19,70,16,t.sq[1+Math.min(3,Math.floor(j/2))],i*.2+j*.1);
  b+=T(x+35,304-n*19,v,t.tx,22,'text-anchor="middle"')+T(x+35,338,k,t.sub,16,'text-anchor="middle"')});
 await card('stats',theme,630,360,b);
 const all=Object.entries(data.langs).sort((a,z)=>z[1]-a[1]),sum=all.reduce((a,l)=>a+l[1],0)||1;
 const top=all.slice(0,4);if(all.length>4)top.push(['Other',all.slice(4).reduce((a,l)=>a+l[1],0)]);
 const parts=top.map(([n,v])=>({n,pct:v/sum*100,k:Math.floor(v/sum*100)}));
 let left=all.length?100-parts.reduce((a,p)=>a+p.k,0):0;[...parts].sort((a,z)=>(z.pct-z.k)-(a.pct-a.k)).forEach(p=>{if(left-->0)p.k++});
 const lc=[t.sq[4],t.sq[3],t.sq[2],t.sq[1],t.sub],cells=parts.flatMap((p,i)=>Array(p.k).fill(lc[i]));
 b=T(24,32,'Languages',t.tx,18)+note(630,t);
 for(let i=0;i<100;i++)b+=R(24+(i%10)*29,52+Math.floor(i/10)*29,26,26,cells[i]||t.sq[0],i*.03);
 parts.forEach((p,i)=>b+=R(340,66+i*44,18,18,lc[i])+T(370,81+i*44,`${p.n} ${p.pct.toFixed(1)}%`,t.tx,18));
 await card('languages',theme,630,360,b);
 const days=data.days;let best=[0,0],run=0;days.forEach(([,n],i)=>{run=n?run+1:0;if(run>best[0])best=[run,i]});
 let end=days.length-1;if(!days[end]?.[1])end--;let cur=0;while(end-cur>=0&&days[end-cur][1])cur++;
 const first=new Date(days[0][0]).getUTCDay(),max=Math.max(1,...days.map(d=>d[1])),start=best[1]-best[0]+1;
 b=T(24,32,'Contribution streak',t.tx,18)+note(1280,t);
 days.forEach(([,n],i)=>{const k=i+first,x=24+Math.floor(k/7)*17,y=56+(k%7)*17;
  b+=R(x,y,14,14,t.sq[n?Math.ceil(n/max*4):0]);
  if(best[0]&&i>=start&&i<=best[1])b+=R(x,y,14,14,theme==='dark'?'#FFD0D2':'#4A0306',.8+(i-start)*Math.min(.2,5/best[0]))});
 const span=(a,z)=>a<=z?`${days[a][0]} to ${days[z][0]}`:'no active days';
 [['Total',data.total,'last 12 months'],['Current streak',cur+' days',cur?span(end-cur+1,end):span(1,0)],['Longest streak',best[0]+' days',best[0]?span(start,best[1]):span(1,0)]]
  .forEach(([k,v,s],i)=>b+=T(960,70+i*62,`${k}: ${v}`,t.tx,19)+T(960,92+i*62,s,t.sub,14));
 await card('streak',theme,1280,250,b);
 await card('projects',theme,1280,80,[0,1,2,3].map(i=>R(28+i*26,30,20,20,t.sq[i+1],i*.2)).join('')+T(148,49,'Projects',t.tx,26));
 for(const [i,[n,,desc,lang,tags]] of cfg.projects.entries()){
  const lines=[''];for(const word of desc.split(' ')){if((lines.at(-1)+word).length>50)lines.push('');lines[lines.length-1]+=word+' '}
  b=G(T(28,48,n,t.tx,26),.2)+lines.map((l,j)=>G(T(28,88+j*26,l.trim(),t.sub,18),.5+j*.2)).join('')+G(R(28,160,14,14,t.sq[3])+T(50,173,lang,t.tx,16)+T(602,173,tags.join(' / '),t.sub,15,'text-anchor="end"'),1);
  await card('project-'+(i+1),theme,630,200,b);}
 for(const [n] of cfg.links)await card('link-'+n.toLowerCase(),theme,300,90,G(icon(n,60,29,32,t.sq[3])+T(108,53,n,t.tx,22),.2));
 b=T(28,44,'$ git push origin main',t.tx,20);for(let i=0;i<60;i++)b+=R(28+i*20.4,62,16,16,t.sq[1+Math.floor(i/15)],.5+i*.07);
 b+=G(T(28,108,'Everything up-to-date',t.sub,18),5);
 await card('footer',theme,1280,130,b);
}
const pic=(f,alt,w)=>`<picture><source media="(prefers-color-scheme: dark)" srcset="profile/cards/${f}-dark.svg"><img src="profile/cards/${f}-light.svg" alt="${esc(alt)}" width="${w}"></picture>`;
const link=(u,x)=>`<a href="${esc(u)}">${x}</a>`;
const P=cfg.projects.map(([n,u,d],i)=>link(u,pic('project-'+(i+1),`${n}: ${d}`,'49%')));
fs.writeFileSync('README.md',[pic('header',`${cfg.name}, ${cfg.role}`,'100%'),pic('about','About: '+cfg.about.map(a=>a[0]).join('; '),'100%'),pic('stack','Stack: '+cfg.stack.join(', '),'100%'),
 pic('stats','GitHub activity','49%')+' '+pic('languages','Languages used','49%'),pic('streak','Contribution streak','100%'),pic('projects','Projects','100%'),P.slice(0,2).join(' '),P.slice(2).join(' '),
 cfg.links.map(([n,u])=>link(u,pic('link-'+n.toLowerCase(),n,'18%'))).join(' '),pic('footer','Everything up-to-date','100%')].map(s=>`<p align="center">${s}</p>`).join('\n')+'\n');

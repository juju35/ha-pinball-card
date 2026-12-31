export function arcade(dark,alt=false){
const ink='#201d46', pink='#ff5188', blue='#52eae5', sun='#ffbf48';
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const cabinet=(x,y,c,pin)=>`<g transform="translate(${x} ${y})">
<ellipse cx="22" cy="69" rx="29" ry="3" fill="#14132a" opacity=".36"/>
<path fill="#161632" d="M4 0h34l6 5v18l-4 9 5 5v30l-7 3H4Z"/>
<path fill="${c}" d="M2 0h34v12l-4 14 7 9v35H1V35l4-9-3-14Z"/>
<path fill="${ink}" d="M4 2h30v10l-4 14 7 10v32H3V36l4-10-3-14Z"/>
<rect x="6" y="3" width="26" height="7" rx="1" fill="${c}"/>
<path stroke="${ink}" stroke-width="2" d="M9 5h4m-4 3h7m2-3h10m-9 3h5"/>
<rect x="8" y="13" width="21" height="15" rx="2" fill="#0b1434"/>
${repeat(10,i=>`<rect x="${10+i%5*3.6}" y="${15+Math.floor(i/5)*4}" width="2.4" height="2" fill="${[sun,pink,blue][i%3]}"/>`)}
<path d="M15 26l3-4 3 4" fill="white"/>
${pin?`<path fill="#443066" stroke="${c}" d="M7 29h23l6 16H1Z"/><path fill="none" stroke="${sun}" d="M5 41l7-9 10 5 6-5 4 9M6 42l8 2m6 0 9-2"/><circle cx="17" cy="33" r="2" fill="white"/><path d="M3 47h34v16H3Z" fill="#292443"/><path d="M6 50h26v19H6Z" fill="#191936"/>`:`<path d="M7 29h23l6 7H3Z" fill="#665084"/><path stroke="white" d="M10 33v-5"/><circle cx="10" cy="28" r="2" fill="${pink}"/><circle cx="24" cy="33" r="2" fill="${sun}"/><circle cx="30" cy="33" r="2" fill="${blue}"/><path d="M4 39h32M6 63l27-19M6 56l18-13" stroke="${c}" opacity=".55"/>`}
<rect x="15" y="48" width="9" height="11" rx="1" fill="#131327" stroke="#797090"/><path stroke="${pink}" d="M18 50v4m3-4v4"/></g>`;
return `<svg xmlns="http://www.w3.org/2000/svg" class="scene" viewBox="0 0 420 90" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
<defs><linearGradient id="sky"><stop stop-color="${dark?'#201939':'#f6efff'}"/><stop offset="1" stop-color="${dark?'#492061':'#c3b0fc'}"/></linearGradient></defs>
<path fill="url(#sky)" d="M0 0h420v90H0z"/>
<circle cx="322" cy="39" r="32" fill="${dark?pink:sun}"/>
${repeat(6,i=>`<path d="M288 ${36+i*5}h70" stroke="${dark?'#492061':'#c3b0fc'}" stroke-width="${1+i/2}"/>`)}
${repeat(26,i=>`<path d="M${170+i*10} 62v-${7+i*19%29}h9V62" fill="${dark?'#231938':'#917bc8'}"/>`)}
<path d="M145 63h275v27H145z" fill="${dark?'#191530':'#8071b1'}"/>
<g stroke="${dark?'#aa56c9':'#e3ceff'}" stroke-width=".6">${repeat(16,i=>`<path d="M${220+i*13} 63l${(i-8)*11} 22"/>`)}<path d="M190 68h230M178 75h242"/></g>
${alt?cabinet(258,12,pink,true)+cabinet(312,6,sun,false)+cabinet(364,12,blue,true):cabinet(350,11,blue,false)+cabinet(283,9,pink,true)}
<path fill="${ink}" d="M0 84h420v6H0z"/><path stroke="${pink}" d="M0 84h420"/>
</svg>`;
}

/* Extra Christmas looks. c = [background, text, quiet text, title, section heading].
   art = [left drawing, right drawing], band = strip across the top, snow = flakes. Original artwork.
   photo = free photos from Unsplash (unsplash.com/license), loaded from Unsplash. */
var XMAS=(function(){
function svg(b){return '<svg viewBox="0 0 160 140" aria-hidden="true">'+b+'</svg>';}
function pine(x,y,s,f,cap){var o='<g transform="translate('+x+' '+y+') scale('+s+')"><path fill="#4a3325" d="M-4 0h8v12h-8z"/><path fill="'+f+'" d="M0-78l17 28h-8l15 24h-10L30 0h-60l16-26h-10l15-24h-8z"/>';
  return o+(cap?'<path fill="#eef5fb" d="M0-78l9 15q-5 4-9 0-4 4-9 0zM-15-50h30l4 6q-6 5-11 1-4 5-9 0-5 4-9 0-5 4-9-1zM-20-26h40l5 7q-7 5-12 1-6 5-12 0-6 5-13 0-6 4-12-1z"/>':'')+'</g>';}
var drift='<path fill="#eef5fb" d="M0 128q40-14 80-5t80-3v20H0z"/>';
var snowman=svg(drift+
 '<path d="M44 78L18 58M22 61l-9 1M23 62l-3-9M112 78l27-17M134 64l9 2M133 65l4-9" stroke="#7a5638" stroke-width="3.500" stroke-linecap="round" fill="none"/>'+
 '<circle cx="78" cy="104" r="30" fill="#fff"/><circle cx="78" cy="70" r="22" fill="#fff"/><circle cx="78" cy="40" r="17" fill="#fff"/>'+
 '<path d="M60 128a30 30 0 0 0 36 0 32 32 0 0 0 10-15q-20 14-46 15z" fill="#d6e4f1"/>'+
 '<path d="M61 53q17 9 34 0l2 8q-19 9-38 0z" fill="#c8323c"/><path d="M88 58l12 26-9 3-9-26z" fill="#a92630"/><path d="M91 87l9-3 1 4-9 3z" fill="#f3d9a4"/>'+
 '<rect x="58" y="22" width="40" height="5" rx="2" fill="#20242c"/><path d="M65 2h26v21H65z" fill="#20242c"/><path d="M65 16h26v6H65z" fill="#c8323c"/>'+
 '<circle cx="72" cy="37" r="2.300" fill="#20242c"/><circle cx="85" cy="37" r="2.300" fill="#20242c"/><path d="M79 41l17 4-17 3z" fill="#f08a34"/><path d="M70 47q6 5 12 3" stroke="#20242c" stroke-width="1.800" fill="none" stroke-linecap="round"/>'+
 '<circle cx="78" cy="70" r="2.500" fill="#20242c"/><circle cx="78" cy="80" r="2.500" fill="#20242c"/><circle cx="78" cy="99" r="2.500" fill="#20242c"/>');
var pines=svg(pine(38,122,.95,'#1f5a4c',1)+pine(122,122,.8,'#1f5a4c',1)+pine(80,126,1.250,'#2a7360',1)+drift);
function bulbs(){var o='',c=['#ff5a5f','#ffd166','#5ad1a0','#6cb8ff'],p=[[80,30],[70,48],[90,52],[62,68],[82,72],[98,78],[54,92],[72,96],[92,100],[110,98],[60,112],[84,116],[106,114]],i;
  for(i=0;i<p.length;i++)o+='<circle class="tw'+(i%2)+'" cx="'+p[i][0]+'" cy="'+p[i][1]+'" r="3.400" fill="'+c[i%4]+'"/>';return o;}
var tree=svg('<path fill="#5b3b25" d="M74 120h12v14H74z"/><path fill="#1f6b48" d="M80 10l24 36H93l23 34h-13l25 42H32l25-42H44l23-34H56z"/><path fill="#ffd166" d="M80 0l3.500 8 8.500.7-6.500 5.600 2 8.400-7.500-4.500-7.500 4.500 2-8.400L68 8.700l8.500-.7z"/>'+bulbs());
var gifts=svg('<path fill="#c8414b" d="M20 72h62v60H20z"/><path fill="#a8323c" d="M16 62h70v14H16z"/><path fill="#ffe3a3" d="M46 62h10v70H46z"/><path fill="none" stroke="#ffe3a3" stroke-width="5" d="M51 61q-22-6-15-17t15 17q7-28 16-17t-16 17"/>'+
 '<path fill="#3a86c8" d="M92 90h50v42H92z"/><path fill="#2d6da6" d="M89 82h56v11H89z"/><path fill="#fff" d="M113 82h8v50h-8z"/><path fill="none" stroke="#fff" stroke-width="4" d="M117 81q-17-4-12-13t12 13q5-22 12-13t-12 13"/>');
var ice='fill="none" stroke="#fff7ee" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';
var man=svg('<g fill="#c07a3e"><circle cx="80" cy="32" r="23"/><path d="M66 50h28q6 4 10 6l20-6q10 0 10 9t-9 11l-23 5q0 12 4 22l13 23q3 10-6 13t-14-5L80 108l-9 20q-5 8-14 5t-6-13l13-23q4-10 4-22l-23-5q-9-2-9-11t10-9l20 6q4-2 0-6z"/></g>'+
 '<path '+ice+' d="M30 54q5 5 2 11M130 54q-5 5-2 11M51 118q7-1 11 5M109 118q-7-1-11 5M70 40q10 8 20 0"/><circle cx="72" cy="28" r="3" fill="#3a2114"/><circle cx="88" cy="28" r="3" fill="#3a2114"/><path fill="#e0525c" d="M80 57l-11-6v12zM80 57l11-6v12z"/><circle cx="80" cy="74" r="3.500" fill="#7fd0a4"/><circle cx="80" cy="87" r="3.500" fill="#e0525c"/>');
var house=svg('<path fill="#b06c34" d="M34 66h92v64H34z"/><path fill="#8a4f22" d="M80 14l62 56H18z"/><path '+ice+' d="M18 70q6 9 12 0 6 9 12 0 7 9 13 0 6 9 13 0 6 9 12 0 6 9 12 0 7 9 13 0 6 9 13 0 6 9 14 0L80 14z"/>'+
 '<path fill="#e0525c" d="M70 98q0-10 10-10t10 10v32H70z"/><path '+ice+' d="M70 130V98q0-10 10-10t10 10v32M42 92h18v16H42zM51 92v16M42 100h18M100 92h18v16h-18zM109 92v16M100 100h18"/><circle cx="80" cy="50" r="7" fill="#ffd166"/><circle cx="58" cy="60" r="4" fill="#7fd0a4"/><circle cx="102" cy="60" r="4" fill="#e0525c"/><path fill="#fff7ee" d="M14 128h132v8H14z"/>');
function cane(t){return '<g transform="'+t+'"><path d="M0 60V-18a17 17 0 0 1 34 0v8" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round"/><path d="M0 60V-18a17 17 0 0 1 34 0v8" fill="none" stroke="#e2343f" stroke-width="13" stroke-dasharray="8 11"/></g>';}
var canes=svg(cane('translate(56 74) rotate(20)')+cane('translate(104 74) scale(-1 1) rotate(20)')+'<path fill="#2f8a57" d="M80 104q-26-20-34-4t34 4q26-20 34-4t-34 4z"/><path fill="#247046" d="M78 102l-16 28 10-3 8-16 8 16 10 3-16-28z"/><circle cx="80" cy="103" r="6.500" fill="#ffd166"/>');
function mint(x,y,r){var o='<g transform="translate('+x+' '+y+') scale('+r+')"><path fill="#ffe1e3" d="M-19 0l-16-11v22zM19 0l16-11v22z"/><circle r="20" fill="#fff"/>',i;for(i=0;i<6;i++)o+='<path fill="#e2343f" transform="rotate('+i*60+')" d="M0 0q2-11 9-17.800A20 20 0 0 0-1-20Q-4-9 0 0z"/>';return o+'<circle r="20" fill="none" stroke="#fff" stroke-width="2"/></g>';}
var mints=svg(mint(54,48,1.150)+mint(110,92,1.350)+mint(48,112,.75));
var roof=svg('<path fill="#343d80" d="M0 104l66-40 94 56v20H0z"/><path fill="#7c3f3a" d="M88 40h30v58l-30-18z"/><path stroke="#5b2b28" stroke-width="2" d="M88 52h30M88 64h30M88 76h30M103 40v12M96 52v12M110 52v12M103 64v12"/><path fill="#eef5fb" d="M84 34h38v9q-6 5-10 0-5 6-10 0-5 5-9 0-5 4-9 0zM0 100l66-40 94 56v7L66 69 0 109z"/><path fill="#c8323c" d="M92 34q-2-19 10-22 13 2 12 22z"/><path fill="#c8323c" d="M96 15q6-11 18-6l5 6-9 4z"/><circle cx="120" cy="16" r="4" fill="#fff"/><rect x="90" y="27" width="26" height="7" rx="3.500" fill="#fff"/>');
var moon=svg('<circle cx="86" cy="66" r="56" fill="#f8edc6"/><circle cx="66" cy="46" r="8" fill="#ecdcab"/><circle cx="112" cy="92" r="11" fill="#ecdcab"/><circle cx="104" cy="34" r="5" fill="#ecdcab"/>'+
 '<g fill="#1a1f4a" stroke="#1a1f4a" stroke-linecap="round" stroke-linejoin="round"><path stroke-width="1" d="M94 62h30q6-2 6-12l5 1q1 21-12 23H100q-8-2-6-12z"/><path fill="none" stroke-width="2.500" d="M92 80h38q7-1 7-7M102 74v6M120 74v6"/><circle cx="108" cy="50" r="5"/><path stroke-width="1" d="M100 63q0-9 8-9t9 9zM106 46q2-7 9-3zM118 61q-1-14 8-11 5 5 2 11z"/>'+
 '<path fill="none" stroke-width="1.200" d="M94 66L22 74"/><g><path stroke-width="1" d="M52 66h19q4 1 3 6-1 4-5 4H56q-6 0-6-5l-6-8-6 1 1-4 7-3q4 1 5 5z"/><path fill="none" stroke-width="2" d="M55 75l-7 9M59 76l-3 11M69 75l6 9M72 73l8 6M45 57l-1-8M44 53l-5-3M47 57l5-7M50 53l5 0"/></g></g><circle cx="38" cy="62" r="2.300" fill="#ff5a5f"/>');
var u=function(s,w,h){return 'url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'">'+s+'</svg>')+'") repeat-x top left';};
function string(a){var c=['#ff5a5f','#ffd166','#5ad1a0','#6cb8ff'],o='',i;if(!a)o='<path d="M0 4q60 18 120 0t120 0" fill="none" stroke="#3f6b54" stroke-width="2"/>'.replace('t120 0','q60 18 120 0');
  for(i=a;i<8;i+=2){var x=15+i*30,y=[8.500,12.500,12.500,8.500][i%4];o+='<rect x="'+(x-2.500)+'" y="'+y+'" width="5" height="4" fill="#3f6b54"/><ellipse cx="'+x+'" cy="'+(y+10)+'" rx="4.500" ry="7" fill="'+c[(i+(i>3?1:0))%4]+'"/>';}return u(o,240,32);}
return {
 'xmas-snowman':{name:'Christmas: Snowman',c:['#16325c','#ffffff','#cfdef0','#ffffff','#9fd3ff'],art:[snowman,pines],snow:70},
 'xmas-cabin':{name:'Christmas: Winter cabin (photo)',c:['#0e1526','#fdf6e9','#dfdccf','#ffcf86','#ffb866'],snow:45,
  photo:'https://images.unsplash.com/photo-1515095182805-4367ad159fde',credit:'Ezra Jeffrey-Comeau',pos:'58% 92%',zoom:'165% auto',w:62},
 'xmas-family':{name:'Christmas: Family cabin fireplace',own:1,c:['#190c06','#fff4e2','#e8d5bd','#ffcb80','#ffb05c'],snow:0,photo:'cabin',pos:'50% 50%',zoom:'cover',w:48,r:.5087,tall:1},
 'xmas-outside':{name:'Christmas: Family cabin at night',own:1,c:['#0a1020','#fdf5e6','#dcd8cc','#ffcf86','#ffb866'],snow:40,photo:'outside',pos:'50% 50%',zoom:'cover',w:48,r:.5743,ph:78},
 'xmas-painted':{name:'Christmas: Family cabin painting',own:1,c:['#101a33','#fff6e4','#e4dcc8','#ffd58c','#f6b45e'],snow:0,photo:'painted',pos:'50% 50%',zoom:'cover',w:48,r:.5743,ph:78},
 'xmas-northwoods':{name:'Christmas: Northwoods loon (photo)',c:['#17120a','#fbf4e4','#ddd3be','#f0cf8e','#e3b565'],snow:0,fine:1,frame:'#8d7340',
  photo:'https://images.unsplash.com/photo-1599227294320-6de91c96396d',credit:'Ray Hennessy',pos:'50% 60%',zoom:'cover',w:51},
 'xmas-lights':{name:'Christmas: String lights',c:['#1d1a2e','#fdf7ea','#d0cade','#ffd166','#7fe0b4'],art:[gifts,tree],snow:0,band:[string(0),string(1)],bandH:32},
 'xmas-gingerbread':{name:'Christmas: Gingerbread',c:['#4a2a18','#fff7ee','#ecd3bb','#fff7ee','#ffb3b8'],art:[man,house],snow:0,band:[u('<path fill="#fff7ee" d="M0 0h120v10q-4 8-10 2-6-4-10 4-2 12-10 12t-9-12q-4-8-10-2-6 8-12 0-5-6-10 2-2 8-9 8t-8-10q-4-6-10 0-6 6-12 0z"/>',120,30)],bandH:30},
 'xmas-candycane':{name:'Christmas: Candy cane',c:['#8c1622','#ffffff','#ffdfe1','#ffffff','#ffd9a8'],art:[canes,mints],snow:0,band:['repeating-linear-gradient(135deg,#fff 0,#fff 12px,#e2343f 12px,#e2343f 24px)'],bandH:12},
 'xmas-santa':{name:'Christmas: Santa’s sleigh',c:['#1a1f4a','#fdf9ee','#ccd0ee','#f8edc6','#ff9c9c'],art:[roof,moon],snow:45}};
})();
var BASELOOKS={classic:['#f7f2e9','#2b2520','#6b6057','#2b2520','#87602a'],christmas:['#0f2a1f','#f6efe2','#d3c9b4','#d4af5f','#f0808a'],thanksgiving:['#3a2114','#f8ecd9','#dcc6a8','#eba95a','#eba95a'],football:['#17301c','#f5f3ea','#cbd3c4','#ffffff','#e9b872'],bbq:['#fff6e6','#33231a','#6d584a','#a82a1c','#a82a1c'],newyear:['#12131c','#f4f0e6','#c4c0b4','#e3c46f','#e3c46f'],valentine:['#3b101d','#fbeaec','#e2c0c6','#ffb3c0','#ffb3c0'],spring:['#f6f8ec','#2c3527','#5c6853','#3f6b3a','#a14568'],halloween:['#1a1320','#f5ecdf','#cbbfd0','#ff9a3c','#ff9a3c'],birthday:['#fff8f2','#2f2738','#655b70','#7a3fa0','#c03a63'],vikings:['#35176b','#ffffff','#d9cdef','#ffc62f','#ffc62f'],wild:['#0f3b2c','#f3ead6','#cfc8b2','#ffffff','#eab54d']};
var LOOKICON={classic:'\uD83C\uDF7D\uFE0F',christmas:'\uD83C\uDF84',thanksgiving:'\uD83E\uDD83',football:'\uD83C\uDFC8',bbq:'\uD83C\uDF54',newyear:'\uD83E\uDD42',valentine:'\u2764\uFE0F',spring:'\uD83C\uDF37',halloween:'\uD83C\uDF83',birthday:'\uD83C\uDF82',vikings:'\uD83D\uDC9C',wild:'\uD83C\uDF32'};
/* colors for the bar that names your menu: the look's own, or its accent when the look is light */
function barColors(k){var c=(XMAS[k]||{}).c||BASELOOKS[k]||BASELOOKS.classic,n=parseInt(c[0].slice(1),16);return ((n>>16)*.3+((n>>8)&255)*.59+(n&255)*.11)>150?[c[4],'#ffffff','#ffffff']:[c[0],c[3],c[2]];}

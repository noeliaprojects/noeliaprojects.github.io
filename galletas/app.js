{
// ---------- Recetas. Ingrediente: [cantidad, unidad, nombre]. 'E' = edulcorante (g de azúcar a los que equivale)
const E=n=>[n,'E','edulcorante líquido'];
const R=[
{id:'coco-choco',n:'Coco y chocolate tipo Cuétara',t:['Coco','Chocolate'],c:165,m:'12-14',s:28,u:'',q:'galleta cubierta cacao virutas de coco Cuétara',
 i:[[90,'g','mantequilla blanda'],[40,'g','dextrosa'],E(30),[1,'','yema de huevo'],[170,'g','harina'],[15,'g','coco rallado fino'],[10,'g','leche en polvo'],[0.5,'cdta','levadura química'],[1,'pizca','sal']],
 x:['Cobertura',[[45,'g','aceite de coco'],[25,'g','cacao puro'],[30,'g','dextrosa molida muy fina'],[30,'g','coco rallado para espolvorear']]],
 p:[['bate','Bate','Hasta que quede cremoso, unos 2 minutos.',[0,1,2,3]],['mezcla','Añade lo seco','Echa primero la harina y luego el resto. Amasa lo justo para unirlo.',[4,5,6,7,8]],['frio','Enfría','Forma un disco, envuélvelo y déjalo 30 minutos en la nevera.'],['corta','Estira y corta','Deja la masa fina, a 3-4 mm, entre dos papeles de horno. Corta círculos de 5 cm, mejor con borde ondulado.'],['rejilla','Marca la rejilla','Presiona líneas cruzadas con un tenedor en una cara, sin atravesar la masa. Esa cara será la de abajo.'],['horno','Hornea','Con la rejilla hacia arriba, hasta que el borde esté dorado. Deja enfriar del todo.'],['funde','Funde la cobertura','Funde el aceite a fuego suave. Fuera del fuego, añade el cacao y la dextrosa y mezcla sin grumos.',[9,10,11]],['cubre','Cubre solo la cara lisa','Dales la vuelta. Pon la cobertura con una cucharita, solo por arriba. Si está muy líquida, espera a que espese.'],['nieve','Echa el coco','Espolvorea enseguida, antes de que cuaje.',[12]],['frio','Deja cuajar','30 minutos en la nevera. Guárdalas en frío.']],
 k:'No eches edulcorante líquido en la cobertura: lleva agua y puede apelmazarla.'},
{id:'mantequilla',n:'Galletas de mantequilla',t:['Fáciles'],c:170,m:'14-16',s:22,q:'galletas de mantequilla shortbread',
 i:[[125,'g','mantequilla blanda'],E(60),[1,'','yema de huevo'],[200,'g','harina'],[1,'pizca','sal']],
 p:[['bate','Bate','Hasta que quede cremoso.',[0,1,2]],['mezcla','Añade la harina','Mezcla lo justo. Si se desmiga, añade leche a cucharaditas.',[3,4]],['frio','Enfría','30 minutos en la nevera.'],['bolas','Haz bolas y aplasta','Bolas de unos 15 g. Aplástalas a 1 cm y pínchalas con un tenedor.'],['horno','Hornea','Sácalas con el borde dorado aunque el centro siga claro.']],k:'Variante de naranja: añade la ralladura de 1 naranja con la mantequilla.'},
{id:'medias-lunas',n:'Medias lunas de almendra',t:['Frutos secos'],c:170,m:'12-14',s:26,q:'vanillekipferl',
 i:[[110,'g','mantequilla blanda'],E(50),[1,'','yema de huevo'],[150,'g','harina'],[50,'g','almendra molida'],[30,'g','dextrosa para espolvorear']],
 p:[['bate','Bate','Hasta que quede cremoso.',[0,1,2]],['mezcla','Añade harina y almendra','Amasa lo justo.',[3,4]],['frio','Enfría','30 minutos en la nevera.'],['luna','Da forma','Haz cilindros cortos de unos 12 g y cúrvalos.'],['horno','Hornea','Hasta que las puntas se doren.'],['nieve','Espolvorea','Espera 5 minutos para que no se rompan y añade la dextrosa.',[5]]],k:'Manéjalas con cuidado en caliente: son muy frágiles.'},
{id:'speculoos',n:'Especiadas tipo speculoos',t:['Especias'],c:170,m:'12-14',s:24,q:'galletas speculoos',
 i:[[110,'g','mantequilla blanda'],E(70),[1,'','yema de huevo'],[15,'ml','leche'],[200,'g','harina'],[2,'cdtas','canela'],[0.5,'cdta','jengibre molido'],[1,'pizca','clavo molido']],
 p:[['bate','Bate','Hasta que quede cremoso.',[0,1,2,3]],['mezcla','Añade harina y especias','Mezcla antes las especias con la harina.',[4,5,6,7]],['frio','Enfría','30 minutos en la nevera.'],['corta','Estira y corta','A 5 mm, en rectángulos. También puedes hacer bolas y aplastarlas.'],['horno','Hornea','Crujen al enfriarse.']],k:'Al día siguiente saben más a especias.'},
{id:'nevadas',n:'Bolitas nevadas',t:['Frutos secos','Fáciles'],c:170,m:'14-16',s:24,q:'snowball cookies nueces',
 i:[[115,'g','mantequilla blanda'],E(50),[150,'g','harina'],[75,'g','nueces muy picadas'],[40,'g','dextrosa para rebozar']],
 p:[['bate','Bate','Hasta que quede cremoso.',[0,1]],['mezcla','Añade harina y nueces','Amasa lo justo.',[2,3]],['frio','Enfría','30 minutos en la nevera.'],['bolas','Haz bolas','De unos 14 g. Estas no se aplastan.'],['horno','Hornea','Hasta que se dore la base.'],['nieve','Reboza','Cuando estén frías, pásalas por la dextrosa.',[4]]],k:'Si rebozas en caliente, la dextrosa se derrite.'},
{id:'cacao',n:'Galletas de cacao',t:['Chocolate','Fáciles'],c:170,m:'10-12',s:24,q:'galletas sablé de cacao',
 i:[[125,'g','mantequilla blanda'],E(80),[1,'','yema de huevo'],[20,'ml','leche'],[170,'g','harina'],[30,'g','cacao puro']],
 p:[['bate','Bate','Hasta que quede cremoso.',[0,1,2,3]],['mezcla','Añade harina y cacao','Tamiza el cacao para que no haga grumos.',[4,5]],['frio','Enfría','30 minutos en la nevera.'],['bolas','Haz bolas y aplasta','De unos 15 g, a 1 cm de grosor.'],['horno','Hornea','Guíate por el tacto: borde firme y centro algo blando.']],k:'Con ralladura de naranja quedan especialmente bien.'},
{id:'queso-canela',n:'Queso crema y canela',t:['Especias','Fáciles'],c:170,m:'14-16',s:25,q:'snickerdoodle queso crema',
 i:[[100,'g','mantequilla blanda'],[100,'g','queso crema'],E(60),[170,'g','harina'],[1,'pizca','sal'],[2,'cdtas','canela para rebozar'],[30,'g','dextrosa para rebozar']],
 p:[['bate','Bate','Hasta que no queden grumos de queso.',[0,1,2]],['mezcla','Añade la harina','La masa queda blanda.',[3,4]],['frio','Enfría','30 minutos en la nevera.'],['bolas','Haz bolas, reboza y aplasta','Mezcla la canela y la dextrosa y pasa las bolas por encima.',[5,6]],['horno','Hornea','Hasta que se dore el borde.']],k:'Mira que el queso crema no lleve azúcar ni jarabes.'},
{id:'coco-clasicas',n:'Coco clásicas',t:['Coco','Fáciles'],c:180,m:'12-14',s:32,q:'galletas de coco caseras',
 i:[[100,'g','mantequilla blanda'],E(100),[2,'','huevos'],[250,'g','harina'],[100,'g','coco rallado'],[35,'g','almendra molida'],[2,'cdtas','levadura química']],
 p:[['bate','Bate','Añade los huevos de uno en uno.',[0,1,2]],['mezcla','Añade lo seco','Mezcla hasta que no se vea harina.',[3,4,5,6]],['frio','Enfría','30 minutos en la nevera.'],['bolas','Haz bolas y aplasta','De unos 18 g.'],['horno','Hornea','Hasta que se dore el borde.']],k:'Con 1 cucharadita de canela en la masa también quedan bien.'},
{id:'coquitos',n:'Coquitos sin harina',t:['Coco','Fáciles'],c:170,m:'12-15',s:18,q:'coquitos de coco horneados',
 i:[[2,'','claras de huevo'],E(50),[150,'g','coco rallado'],[50,'g','almendra molida']],
 p:[['bate','Bate un poco las claras','Solo hasta que espumen.',[0,1]],['mezcla','Añade coco y almendra','Deja reposar 10 minutos para que el coco absorba la humedad.',[2,3]],['bolas','Forma montoncitos','Aprieta bien con las manos húmedas.'],['horno','Hornea','Hasta que se doren las puntas.']],k:'No necesitan nevera. Si se abren al formarlos, añade un poco más de clara.'},
{id:'jengibre',n:'Muñecos de jengibre',t:['Especias'],c:175,m:'10-12',s:20,q:'muñecos de jengibre galletas',
 i:[[140,'g','mantequilla blanda'],E(110),[1,'','huevo'],[30,'ml','leche'],[270,'g','harina'],[40,'g','almendra molida'],[2,'cdtas','jengibre molido'],[1,'cdta','canela'],[1,'pizca','nuez moscada'],[1,'cdta','levadura química'],[1,'pizca','sal'],[1,'cdta','cacao puro, para el color']],
 x:['Para decorar',[[100,'g','dextrosa molida muy fina'],[2,'cdtas','agua']]],
 p:[['bate','Bate','Hasta que quede cremoso.',[0,1,2,3]],['mezcla','Añade lo seco','Mezcla antes las especias con la harina y amasa lo justo.',[4,5,6,7,8,9,10,11]],['frio','Enfría','1 hora como mínimo.'],['corta','Estira y corta','A 5 mm, entre dos papeles de horno.'],['horno','Hornea','Salen blandos y endurecen al enfriarse.'],['nieve','Decora','Añade el agua poco a poco hasta que puedas dibujar. Hazlo con los muñecos fríos.',[12,13]]],k:'El glaseado de dextrosa queda menos blanco y firme que el normal.'},
{id:'limon',n:'Rellenas de limón',t:['Cítricas','Rellenas'],c:170,m:'10-12',s:14,u:'dobles',q:'galletas sándwich crema de limón',
 i:[[110,'g','mantequilla blanda'],E(60),[1,'','yema de huevo'],[10,'ml','leche'],[1,'','limón, la ralladura'],[180,'g','harina'],[20,'g','maicena'],[30,'g','almendra molida'],[1,'pizca','sal']],
 x:['Relleno',[[60,'g','mantequilla blanda'],[90,'g','dextrosa molida muy fina'],[0.5,'','limón, la ralladura'],[1,'cdta','zumo de limón']]],
 p:[['bate','Bate','Hasta que quede cremoso.',[0,1,2,3,4]],['mezcla','Añade lo seco','Amasa lo justo.',[5,6,7,8]],['frio','Enfría','30 minutos en la nevera.'],['corta','Estira y corta','A 3 mm. Corta círculos de 5 cm en número par y pínchalos.'],['horno','Hornea','Deja enfriar del todo antes de rellenar.'],['bate','Bate el relleno','Bate la mantequilla 3 minutos. Añade la dextrosa poco a poco, luego la ralladura y, al final, el zumo.',[9,10,11,12]],['rellena','Rellena y tapa','Una cucharadita en el centro, tapa y aprieta un poco.'],['frio','Deja cuajar','1 hora en la nevera.']],k:'Puedes cambiar el limón por naranja, o añadir 20 g de coco al relleno.'},
{id:'negras',n:'Tipo Oreo',t:['Chocolate','Rellenas'],c:165,m:'12-14',s:20,u:'dobles',q:'galletas oreo caseras',
 i:[[110,'g','mantequilla blanda'],[50,'g','dextrosa'],E(50),[1,'','yema de huevo'],[15,'ml','leche'],[140,'g','harina'],[45,'g','cacao puro alcalinizado'],[3,'g','sal'],[0.5,'cdta','levadura química']],
 x:['Relleno',[[60,'g','mantequilla blanda'],[100,'g','dextrosa molida muy fina'],[0.5,'cdta','vainilla sin azúcar'],[1,'pizca','sal']]],
 p:[['bate','Bate','Hasta que quede cremoso.',[0,1,2,3,4]],['mezcla','Añade lo seco','Tamiza el cacao y amasa lo justo.',[5,6,7,8]],['frio','Enfría','1 hora en la nevera.'],['corta','Estira y corta','A 3 mm. Corta círculos de 4-5 cm en número par.'],['horno','Hornea','No verás si se queman: sácalas con el borde firme. Deja enfriar del todo.'],['bate','Bate el relleno','Primero la mantequilla, luego la dextrosa poco a poco y al final el resto.',[9,10,11,12]],['rellena','Rellena y tapa','Una cucharadita en el centro, tapa y aprieta un poco.'],['frio','Deja cuajar','1 hora en la nevera.']],k:'Si al enfriarse siguen blandas, dales 5 minutos más a 140 ºC antes de rellenar.'},
{id:'avellana',n:'Avellana y canela',t:['Frutos secos','Especias'],c:160,m:'15',s:30,q:'galletas de avellana y canela',
 i:[[100,'g','queso crema'],[100,'g','mantequilla blanda'],E(50),[150,'g','harina'],[60,'g','avellana molida'],[4,'g','canela'],[1,'pizca','sal']],
 p:[['bate','Bate','Hasta que no queden grumos.',[0,1,2]],['mezcla','Añade lo seco','Amasa a mano lo justo.',[3,4,5,6]],['frio','Enfría','1 hora como mínimo.'],['corta','Estira y corta','A 5 mm, y pincha el centro con un tenedor.'],['horno','Hornea','Hasta que se doren.']],k:'Adaptada de una receta de Directo al Paladar.'},
{id:'crujientes',n:'Crujientes de queso crema',t:['Fáciles'],c:165,m:'9-12',s:35,q:'galletas crujientes de queso crema',
 i:[[110,'g','mantequilla blanda'],[85,'g','queso crema'],[130,'g','dextrosa'],[140,'g','harina'],[2,'g','sal']],
 p:[['bate','Bate 5 minutos','Hasta que blanquee y coja volumen.',[0,1,2]],['mezcla','Añade la harina','La masa queda blanda.',[3,4]],['bolas','Pon montoncitos','Con dos cucharillas, separados 3 cm. No hace falta aplastar.'],['horno','Hornea','Vigila desde el minuto 9: la dextrosa se dora antes.']],k:'Aquí el edulcorante líquido solo no sirve: la dextrosa da cuerpo. Adaptada de Directo al Paladar.'},
{id:'limon-simple',n:'Sencillas de limón',t:['Cítricas','Fáciles'],c:180,m:'15',s:10,q:'galletas de limón caseras',
 i:[[160,'g','harina'],[5,'g','levadura química'],[1,'','limón, la ralladura'],[1,'pizca','sal'],[60,'ml','leche'],[40,'ml','aceite de girasol'],[1,'cdta','vainilla sin azúcar'],E(50)],
 p:[['mezcla','Mezcla lo seco','En un bol grande.',[0,1,2,3]],['bate','Añade los líquidos','Mezcla hasta tener una masa lisa y déjala reposar 10 minutos.',[4,5,6,7]],['corta','Estira y corta','Con rodillo y un cortador o un vaso.'],['horno','Hornea','Sobre papel de horno.']],k:'No llevan mantequilla ni huevo. Adaptada de Directo al Paladar.'}
];
// ---------- Dibujos
const DOUGH={'coco-choco':'#e0a75a',speculoos:'#b0703a',cacao:'#5a3023',jengibre:'#a8622e',negras:'#2e1c1a',avellana:'#b98450'},dough=r=>DOUGH[r.id]||'#ecc27c';
const BG={'coco-choco':'#e9574f',mantequilla:'#f6c445','medias-lunas':'#7fb4c9',speculoos:'#f0b08a',nevadas:'#4c7f9c',cacao:'#f3a7a0','queso-canela':'#f2c9a0','coco-clasicas':'#6fb7b0',coquitos:'#f08f6d',jengibre:'#c93a3f',limon:'#8fc6dc',negras:'#e8b7c8',avellana:'#e6c77c',crujientes:'#d98aa0','limon-simple':'#f4d63f'};
let seed=1;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const spots=(x,y,r,n,f)=>{let s='';for(let i=0;i<n;i++){const a=rnd()*6.28,d=Math.sqrt(rnd())*r*.86;s+=f(x+Math.cos(a)*d,y+Math.sin(a)*d*.92)}return s};
const flake=(x,y)=>`<rect x="${x-5}" y="${y-1.3}" width="10" height="2.8" rx="1.2" fill="#fffaf0" transform="rotate(${rnd()*180} ${x} ${y})"/>`;
const dot=(c,r=1.6)=>(x,y)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const disc=(x,y,r,c,e='')=>`<ellipse cx="${x+5}" cy="${y+9}" rx="${r}" ry="${r*.94}" fill="#0003"/><circle cx="${x}" cy="${y+4}" r="${r}" fill="${c}"/><circle cx="${x}" cy="${y+4}" r="${r}" fill="#0003"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x-r*.08}" cy="${y-r*.1}" r="${r*.84}" fill="#fff2"/>${e}`;
const scal=(x,y,r,c)=>{let s='';for(let i=0;i<22;i++){const a=i*6.283/22;s+=`<circle cx="${x+Math.cos(a)*r*.93}" cy="${y+Math.sin(a)*r*.93}" r="${r*.135}" fill="${c}"/>`}return `<ellipse cx="${x+6}" cy="${y+10}" rx="${r*1.04}" ry="${r}" fill="#0003"/>${s}<circle cx="${x}" cy="${y}" r="${r*.96}" fill="${c}"/>`};
const grid=(x,y,r)=>{let s='';for(let k=-3;k<=3;k++){const o=k*r*.24,h=Math.sqrt(Math.max(0,(r*.8)**2-o*o));s+=`M${x+o} ${y-h}V${y+h}M${x-h} ${y+o}H${x+h}`}return `<path d="${s}" stroke="#a8692c" stroke-width="3" transform="rotate(45 ${x} ${y})"/>`};
const sand=(x,y,r,c,f)=>`<ellipse cx="${x+5}" cy="${y+26}" rx="${r*1.03}" ry="${r*.5}" fill="#0003"/><ellipse cx="${x}" cy="${y+19}" rx="${r}" ry="${r*.5}" fill="${c}"/><ellipse cx="${x}" cy="${y+12}" rx="${r*.95}" ry="${r*.48}" fill="${f}"/><ellipse cx="${x}" cy="${y+3}" rx="${r}" ry="${r*.5}" fill="${c}"/><ellipse cx="${x}" cy="${y+3}" rx="${r}" ry="${r*.5}" fill="#0003"/><ellipse cx="${x}" cy="${y-2}" rx="${r}" ry="${r*.5}" fill="${c}"/><ellipse cx="${x}" cy="${y-3}" rx="${r*.74}" ry="${r*.35}" fill="none" stroke="#fff4" stroke-width="3" stroke-dasharray="5 6"/>`;
const moon=(x,y,a,s=1)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M-44 18Q-46-32 0-34Q46-32 44 18Q40 30 30 20Q24-6 0-7Q-24-6-30 20Q-40 30-44 18Z" fill="#0003" transform="translate(4 8)"/><path d="M-44 18Q-46-32 0-34Q46-32 44 18Q40 30 30 20Q24-6 0-7Q-24-6-30 20Q-40 30-44 18Z" fill="#edc887"/><path d="M-36 6Q-34-26 0-27Q34-26 36 6Q24-16 0-17Q-24-16-36 6Z" fill="#fff" opacity=".85"/></g>`;
const man=(x,y,s,a=0)=>{const b='<circle cy="-42" r="22"/><path d="M0-22V26M-38-8H38M-5 18L-22 52M5 18L22 52" stroke-width="27" stroke-linecap="round" fill="none"/>';return `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><g transform="translate(4 7)" fill="#0003" stroke="none"><circle cy="-42" r="22"/></g><g fill="#a8622e" stroke="#a8622e">${b}</g><g fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round"><path d="M-8-37Q0-29 8-37M-44-14l4 6-4 6M44-14l-4 6 4 6M-30 48l12 6M30 48l-12 6"/></g><g fill="#fff"><circle cx="-8" cy="-47" r="3"/><circle cx="8" cy="-47" r="3"/><circle cy="-8" r="4"/><circle cy="8" r="4"/></g></g>`};
const ball=(x,y,r,c)=>`<ellipse cx="${x+4}" cy="${y+r*.75}" rx="${r}" ry="${r*.45}" fill="#0003"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><path d="M${x-r} ${y}A${r} ${r} 0 0 0 ${x+r} ${y}Q${x} ${y+r*.7} ${x-r} ${y}Z" fill="#0002"/>`;
const A={
'coco-choco':()=>scal(96,122,58,'#dda356')+grid(96,122,58)+scal(206,92,72,'#dda356')+'<circle cx="206" cy="92" r="66" fill="#4a2419"/><path d="M152 70Q166 38 204 34" stroke="#fff3" stroke-width="7" fill="none" stroke-linecap="round"/>'+spots(206,92,66,75,flake),
mantequilla:()=>[[90,70],[180,62],[245,120],[140,135]].map(([x,y])=>disc(x,y,42,'#efc67f',[-12,0,12].map(d=>dot('#b98038',2.6)(x+d,y-8)+dot('#b98038',2.6)(x+d,y+8)).join(''))).join(''),
'medias-lunas':()=>moon(90,75,-15,1.05)+moon(220,70,20,1.05)+moon(155,145,4,1.1),
speculoos:()=>[[80,60,-8],[175,68,5],[125,135,3],[235,130,-6]].map(([x,y,a])=>`<g transform="translate(${x} ${y}) rotate(${a})"><rect x="-38" y="-22" width="86" height="58" rx="8" fill="#0003"/><rect x="-43" y="-29" width="86" height="58" rx="8" fill="#b0703a"/><rect x="-35" y="-21" width="70" height="42" rx="5" fill="none" stroke="#80481f" stroke-width="3"/><path d="M0-15V15M-13-8L13 8M13-8L-13 8" stroke="#80481f" stroke-width="3.4" stroke-linecap="round"/></g>`).join(''),
nevadas:()=>[[85,118],[150,124],[216,116],[118,78],[186,76]].map(([x,y])=>ball(x,y,37,'#f7f3ee')+spots(x,y,33,9,dot('#d9c3a0',2))).join(''),
cacao:()=>[[90,72],[182,62],[242,124],[142,136]].map(([x,y])=>disc(x,y,43,'#5a3023',`<path d="M${x-18} ${y-4}l12 6 8-10 14 9M${x-6} ${y+18}l10-7" stroke="#351710" stroke-width="2.6" fill="none"/>`)).join(''),
'queso-canela':()=>[[95,75],[190,68],[238,130],[140,138]].map(([x,y])=>disc(x,y,43,'#eabf80',spots(x,y,40,45,dot('#a3592a',1.9)))).join(''),
'coco-clasicas':()=>[[90,72],[184,64],[240,126],[142,136]].map(([x,y])=>disc(x,y,43,'#e6b465',spots(x,y,39,24,flake))).join(''),
coquitos:()=>[[92,120],[168,124],[238,116],[130,72],[204,70]].map(([x,y])=>`<ellipse cx="${x+4}" cy="${y+28}" rx="37" ry="13" fill="#0003"/><path d="M${x-36} ${y+26}Q${x-30} ${y-10} ${x} ${y-36}Q${x+30} ${y-10} ${x+36} ${y+26}Q${x} ${y+38} ${x-36} ${y+26}Z" fill="#f4dfb3"/><path d="M${x-17} ${y-17}Q${x-8} ${y-30} ${x} ${y-36}Q${x+8} ${y-30} ${x+17} ${y-17}Q${x} ${y-10} ${x-17} ${y-17}Z" fill="#c67d35"/>`+spots(x,y+10,24,18,flake)).join(''),
jengibre:()=>man(88,112,1.05,-8)+man(230,112,1.05,8)+man(160,104,1.25),
limon:()=>sand(100,66,56,'#ecc47a','#ffe24d')+sand(218,78,56,'#ecc47a','#ffe24d')+sand(152,132,60,'#ecc47a','#ffe24d'),
negras:()=>sand(100,66,56,'#2e1c1a','#fffaf2')+sand(218,78,56,'#2e1c1a','#fffaf2')+sand(152,132,60,'#2e1c1a','#fffaf2'),
avellana:()=>[[92,74],[184,66],[238,128],[142,136]].map(([x,y])=>disc(x,y,42,'#b98450',spots(x,y,38,22,dot('#7a4a22',2))+`<path d="M${x-9} ${y+3}Q${x-9} ${y-12} ${x} ${y-13}Q${x+9} ${y-12} ${x+9} ${y+3}Q${x} ${y+14} ${x-9} ${y+3}Z" fill="#7a431c"/>`)).join(''),
crujientes:()=>[[95,78],[190,70],[232,132],[138,140]].map(([x,y])=>disc(x,y,46,'#c98438',`<circle cx="${x}" cy="${y}" r="36" fill="#e9b661"/><circle cx="${x}" cy="${y}" r="24" fill="#f3cf86"/>`+spots(x,y,34,14,dot('#c98438',1.8)))).join(''),
'limon-simple':()=>[[90,76],[176,64]].map(([x,y])=>disc(x,y,44,'#f0cd86',spots(x,y,38,22,(a,b)=>`<path d="M${a} ${b}q4-5 7 0" stroke="#d9a300" stroke-width="2.4" fill="none"/>`))).join('')+'<ellipse cx="226" cy="146" rx="46" ry="34" fill="#0003"/><circle cx="220" cy="134" r="42" fill="#f0b400"/><circle cx="220" cy="134" r="37" fill="#fff6c9"/><g fill="#ffd93b">'+[0,60,120,180,240,300].map(a=>`<path d="M220 130L208 104Q220 95 232 104Z" transform="rotate(${a} 220 134)"/>`).join('')+'</g>'};
const hero=r=>{seed=r.id.length*97+r.c;return `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Dibujo de ${r.n}"><rect width="320" height="200" fill="${BG[r.id]}"/><ellipse cx="166" cy="112" rx="152" ry="96" fill="#0002"/><ellipse cx="160" cy="102" rx="150" ry="94" fill="#fff"/><ellipse cx="160" cy="102" rx="124" ry="76" fill="#f1ece8"/>${A[r.id]()}</svg>`};
// Pasos
const bowl=(c,x)=>`<ellipse cx="160" cy="166" rx="84" ry="9" fill="#0002"/><path d="M70 84H250Q244 164 160 164Q76 164 70 84Z" fill="#fff"/><path d="M250 84Q244 164 160 164Q210 150 222 84Z" fill="#0001"/><ellipse cx="160" cy="84" rx="90" ry="22" fill="#e4dcd8"/><ellipse cx="160" cy="88" rx="76" ry="15" fill="${c}"/>${x}`;
const tray=x=>`<rect x="42" y="38" width="244" height="130" rx="12" fill="#0002"/><rect x="36" y="30" width="248" height="130" rx="12" fill="#75808a"/><rect x="47" y="40" width="226" height="110" rx="5" fill="#fffaf1"/>${x}`;
const P=[[92,70],[160,70],[228,70],[92,120],[160,120],[228,120]];
const S={
bate:(r,c)=>bowl(c,'<path d="M128 87Q160 76 192 87Q170 98 140 93" stroke="#fff8" stroke-width="4" fill="none"/><path d="M176 84L226 18" stroke="#8a4a2b" stroke-width="10" stroke-linecap="round"/><g fill="none" stroke="#69747d" stroke-width="3"><path d="M190 64Q160 60 156 92Q176 98 198 70Z"/><path d="M190 64Q170 72 168 94Q186 86 198 70"/></g>'),
mezcla:(r,c)=>bowl(c,'<path d="M104 88Q112 62 138 72Q160 54 176 76Q200 70 208 90Q160 106 104 88Z" fill="#fff"/><path d="M188 88L240 22" stroke="#a9622f" stroke-width="11" stroke-linecap="round"/><g fill="#fff"><circle cx="122" cy="46" r="3"/><circle cx="142" cy="34" r="3"/><circle cx="112" cy="28" r="3"/><circle cx="158" cy="48" r="3"/></g>'),
frio:(r,c)=>`<rect x="92" y="18" width="136" height="154" rx="12" fill="#dfeef5"/><rect x="102" y="28" width="116" height="134" rx="6" fill="#9cc9dc"/><path d="M102 72H218M102 120H218" stroke="#fff" stroke-width="5"/><ellipse cx="160" cy="110" rx="40" ry="11" fill="#0002"/><path d="M120 106Q122 86 160 86Q198 86 200 106Q160 120 120 106Z" fill="${c}"/><rect x="118" y="134" width="22" height="26" rx="4" fill="#fff"/><rect x="148" y="140" width="50" height="20" rx="4" fill="#f6c445"/><path d="M160 36V62M149 42L171 56M171 42L149 56" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`,
bolas:(r,c)=>tray(P.map(([x,y])=>ball(x,y,17,c)).join('')),
luna:(r,c)=>tray(P.slice(0,6).map(([x,y],i)=>moon(x,y,i%2?12:-12,.55)).join('')),
corta:(r,c)=>`<path d="M44 108Q40 66 100 62Q190 50 262 68Q292 90 276 128Q220 160 110 154Q54 150 44 108Z" fill="#0002" transform="translate(4 7)"/><path d="M44 108Q40 66 100 62Q190 50 262 68Q292 90 276 128Q220 160 110 154Q54 150 44 108Z" fill="${c}"/>${r.id=='jengibre'?man(110,116,.55)+man(176,116,.55):[[96,108],[156,110]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="24" fill="#0002"/><circle cx="${x}" cy="${y}" r="24" fill="none" stroke="#fff9" stroke-width="3"/>`).join('')}<circle cx="226" cy="108" r="28" fill="none" stroke="#69747d" stroke-width="6"/><g transform="rotate(-6 160 36)"><rect x="76" y="20" width="168" height="34" rx="10" fill="#c98a4f"/><rect x="76" y="40" width="168" height="14" rx="7" fill="#0002"/><rect x="38" y="30" width="36" height="14" rx="7" fill="#8a4a2b"/><rect x="246" y="30" width="36" height="14" rx="7" fill="#8a4a2b"/></g>`,
rejilla:()=>scal(134,100,62,'#e0a75a')+grid(134,100,62)+'<g stroke="#69747d" stroke-linecap="round" fill="none"><path d="M214 84L296 34" stroke-width="10"/><path d="M214 84L176 92M214 84L182 106M214 84L170 78" stroke-width="5"/></g>',
horno:r=>`<rect x="66" y="14" width="188" height="160" rx="12" fill="#4c555c"/><rect x="76" y="22" width="168" height="26" rx="6" fill="#2b3136"/><text x="160" y="42" text-anchor="middle" font-family="Gabarito,sans-serif" font-weight="800" font-size="20" fill="#ffb347">${r.c} ºC</text><rect x="82" y="66" width="156" height="94" rx="8" fill="#ff9a3c"/><rect x="82" y="66" width="156" height="40" rx="8" fill="#ffc46b"/><path d="M88 132H232" stroke="#2b3136" stroke-width="5"/>${[112,144,176,208].map(x=>`<ellipse cx="${x}" cy="125" rx="14" ry="6" fill="${dough(r)}"/>`).join('')}<rect x="96" y="54" width="128" height="7" rx="3.5" fill="#dfe4e7"/>`,
funde:()=>'<ellipse cx="146" cy="160" rx="84" ry="10" fill="#0002"/><path d="M226 100L300 84" stroke="#2b3136" stroke-width="13" stroke-linecap="round"/><path d="M66 84H228V138Q228 160 206 160H88Q66 160 66 138Z" fill="#8c98a1"/><ellipse cx="147" cy="84" rx="81" ry="22" fill="#69747d"/><ellipse cx="147" cy="88" rx="70" ry="16" fill="#4a2419"/><path d="M104 86Q140 76 182 88" stroke="#fff4" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M110 50q10-12 0-24M150 46q10-12 0-24M190 50q10-12 0-24" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>',
cubre:()=>scal(140,108,62,'#e0a75a')+'<path d="M84 110Q82 56 140 52Q196 54 196 104Q190 128 168 120Q150 140 130 124Q98 134 84 110Z" fill="#4a2419"/><path d="M172 70Q178 50 190 48" stroke="#4a2419" stroke-width="10"/><path d="M204 40L290 14" stroke="#8c98a1" stroke-width="9" stroke-linecap="round"/><ellipse cx="196" cy="44" rx="24" ry="14" fill="#8c98a1" transform="rotate(-16 196 44)"/><ellipse cx="195" cy="42" rx="18" ry="9" fill="#4a2419" transform="rotate(-16 195 42)"/>',
nieve:r=>{const k=r.id=='coco-choco';return (k?scal(160,120,52,'#e0a75a')+'<circle cx="160" cy="120" r="47" fill="#4a2419"/>':r.id=='jengibre'?man(160,112,1):r.id=='medias-lunas'?moon(160,126,0,1.2):ball(160,122,42,'#f7f3ee'))+(r.id=='jengibre'?'':(k?spots(160,120,46,34,flake):'')+Array.from({length:26},()=>(k?flake:dot('#fff',2.6))(96+rnd()*128,14+rnd()*62)).join(''))},
rellena:r=>{const c=dough(r),f=r.id=='negras'?'#fffaf2':'#ffe24d';return `<ellipse cx="166" cy="158" rx="84" ry="14" fill="#0002"/><ellipse cx="160" cy="140" rx="78" ry="26" fill="${c}"/><ellipse cx="160" cy="134" rx="78" ry="26" fill="#0002"/><ellipse cx="160" cy="130" rx="78" ry="26" fill="${c}"/><path d="M108 122Q116 96 160 94Q204 96 212 122Q160 146 108 122Z" fill="${f}"/><ellipse cx="160" cy="50" rx="78" ry="26" fill="${c}"/><ellipse cx="160" cy="50" rx="78" ry="26" fill="#0002"/><ellipse cx="160" cy="44" rx="78" ry="26" fill="${c}"/><path d="M160 74V90M152 83L160 91L168 83" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>`}};
const step=(r,k,i)=>{seed=99+i;return `<svg viewBox="0 0 320 188" role="img" aria-label="Dibujo del paso"><rect width="320" height="188" fill="${BG[r.id]}"/>${S[k](r,dough(r))}</svg>`};
// ---------- Estado
const $=q=>document.querySelector(q),ls={get(k,d){try{return JSON.parse(localStorage.getItem('galletas:'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('galletas:'+k,JSON.stringify(v))}catch{}}};
let tag='Todas',mult=1,eq=ls.get('eq',10),photos={},db=null;
const num=n=>{const f={.25:'¼',.5:'½',.75:'¾'},w=Math.floor(n),d=n-w;return f[d]?(w||'')+f[d]:String(Math.round(n*10)/10).replace('.',',')};
// Piezas que no se pueden partir a ojo: si no sale un número entero, se pasan a gramos
const EGG=[[/^yemas?/,18,'yema'],[/^claras?/,33,'clara'],[/^huevos?/,50,'huevo batido']];
const egg=([q,u,n])=>{const g=u==''&&EGG.find(e=>e[0].test(n)),v=q*mult;return g&&Math.abs(v-Math.round(v))>.12||g&&v<.88?g:null};
const amt=x=>{const [q,u,n]=x,v=q*mult,g=egg(x);
 if(g)return `${Math.max(1,Math.round(v*g[1]))} g`;
 if(u=='E')return `${num(Math.max(.5,Math.round(v/eq*2)/2))} ml`;
 if(u=='pizca')return '1 pizca';
 if(u=='g'||u=='ml')return `${num(v<10?Math.max(.5,Math.round(v*2)/2):Math.round(v))} ${u}`;
 const c=Math.max(.25,Math.round(v*4)/4);
 if(u.startsWith('cdta'))return `${num(c)} ${c>1?'cdtas':'cdta'}`;
 return num(/^lim/.test(n)?c:Math.round(v))};
const nom=x=>{const g=egg(x);if(g)return `${g[2]} (1 ${g[2].split(' ')[0]} son unos ${g[1]} g)`;
 if(x[1]==''&&EGG.some(e=>e[0].test(x[2]))){const n=Math.round(x[0]*mult),s=x[2].replace(/^(yema|clara|huevo)s?/,(_,w)=>w+(n>1?'s':''));return s}return x[2]};
const cant=r=>ls.get('n-'+r.id,r.s),setN=(r,v)=>{v=Math.round(v);if(v>=1&&v<=300)ls.set('n-'+r.id,v)};
// ---------- Ingredientes
const K=[['aceite de coco',/aceite de coco/],['aceite de girasol',/girasol/],['leche en polvo',/leche en polvo/],['nuez moscada',/moscada/],['edulcorante líquido',/edulcorante/],['mantequilla',/mantequilla/],['queso crema',/queso/],['dextrosa',/dextrosa/],['huevos',/huevo/],['harina',/harina/],['maicena',/maicena/],['almendra molida',/almendra/],['avellana molida',/avellana/],['nueces',/nueces/],['coco rallado',/coco/],['cacao puro',/cacao/],['leche',/leche/],['levadura química',/levadura/],['canela',/canela/],['jengibre molido',/jengibre/],['clavo molido',/clavo/],['vainilla sin azúcar',/vainilla/],['limón',/lim[oó]n/]];
const ORD=['mantequilla','harina','edulcorante líquido','huevos','dextrosa','leche','levadura química','almendra molida','coco rallado','cacao puro','queso crema','canela','limón','vainilla sin azúcar','jengibre molido','nueces','avellana molida','maicena','aceite de coco','aceite de girasol','leche en polvo','nuez moscada','clavo molido'];
const OPT={'coco-choco':['leche en polvo'],speculoos:['clavo molido'],'medias-lunas':['dextrosa'],jengibre:['dextrosa','cacao puro','nuez moscada']};
const BASE=ORD.slice(0,4);
const need=r=>[...new Set(all(r).map(x=>K.find(k=>k[1].test(x[2]))?.[0]).filter(Boolean))];
const miss=(r,have)=>{const m=need(r).filter(k=>!have.includes(k)),o=OPT[r.id]||[];return{req:ORD.filter(k=>m.includes(k)&&!o.includes(k)),opt:ORD.filter(k=>m.includes(k)&&o.includes(k))}};
let have=ls.get('tengo',[]).filter(k=>ORD.includes(k)),favs=ls.get('favs',[]).filter(id=>R.some(r=>r.id==id));
const lista=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' y '+a.at(-1);
const heart=r=>`<button class="fav" data-f="${r.id}" aria-pressed="${favs.includes(r.id)}" aria-label="Favorita: ${r.n}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5C5 15.5 2.5 12 2.5 8.3A4.8 4.8 0 0 1 12 6.6a4.8 4.8 0 0 1 9.5 1.7c0 3.7-2.5 7.2-9.5 12.2Z"/></svg></button>`;
const chipsI=()=>ORD.map(k=>`<button data-h="${k}" aria-pressed="${have.includes(k)}">${k[0].toUpperCase()+k.slice(1)}</button>`).join('')+(have.length?'<button class="link" data-clear>Borrar todo</button>':'');
const all=r=>r.i.concat(r.x?r.x[1]:[]);
const pic=(r,k,draw)=>{const id=photos[r.id+'_'+k];return id?`<img src="${id}" alt="Tu foto">`:draw};
const btn=(r,k)=>!db?'':photos[r.id+'_'+k]?`<button data-del="${k}">Quitar foto</button>`:`<label>Añadir mi foto<input type="file" accept="image/*" data-up="${k}" id="f-${k}"></label>`;
function home(){
 const tags=['Todas',...new Set(R.flatMap(r=>r.t))];
 $('#have').innerHTML=chipsI();$('#pn').textContent=have.length?`${have.length} marcados`:'Marcar';
 $('#chips').innerHTML=tags.map(t=>`<button aria-pressed="${t==tag}" data-t="${t}">${t}</button>`).join('');
 const L=R.filter(r=>(tag=='Todas'||r.t.includes(tag))&&(!have.length||!miss(r,have).req.length)),st=$('#st');
 st.hidden=!have.length;st.innerHTML=L.length?`Puedes hacer ${L.length} con lo que has marcado.`:'Con lo marcado todavía no sale ninguna. <a href="#ideas" style="color:var(--acc)">Mira qué te falta</a>';
 $('#grid').innerHTML=L.map(r=>{const o=have.length?miss(r,have).opt:[];return `<div class="card"><a href="#${r.id}"><div class="pic">${pic(r,'final',hero(r))}</div><h2>${r.n}</h2><p>${r.c} ºC, ${r.m} min. Salen ${cant(r)} ${r.u||''}${o.length?`<br>Puedes hacerla sin ${lista(o)}.`:''}</p></a>${heart(r)}</div>`}).join('');
}
const row=(r,t)=>`<li><a href="#${r.id}"><span class="mini">${pic(r,'final',hero(r))}</span><span>${r.n}${t?`<small>${t}</small>`:''}</span></a></li>`;
function ideas(){
 const H=have.length?have:BASE,G={};
 R.forEach(r=>{const m=miss(r,H),k=m.req.join('|');(G[k]??={req:m.req,l:[]}).l.push([r,m.opt])});
 const g=Object.values(G).sort((a,b)=>a.req.length-b.req.length||b.l.length-a.l.length),ya=g.find(x=>!x.req.length);
 const rows=x=>`<ul class="rows">${x.l.map(([r,o])=>row(r,o.length?`${lista(o)}: opcional`:'')).join('')}</ul>`;
 const op=$('#pan2')?.open??false;
 $('#sug').innerHTML=`<h1 class="vh">Con lo que tengo</h1><p class="lead">${have.length?`Tienes ${lista(ORD.filter(k=>have.includes(k)))}.`:`No has marcado nada, así que parto de la base que más se repite: ${lista(BASE)}.`}</p>
 <details class="pan" id="pan2" ${op?'open':''}><summary>Cambiar ingredientes<span>${have.length||'Marcar'}</span></summary><div class="chips">${chipsI()}</div></details>
 <section class="grp"><h2>Con estos ingredientes puedes hacer</h2><div class="sug">${ya?rows(ya):'Todavía ninguna. Mira abajo qué te falta.'}</div></section>`
 +[[1,1,'Si añades una cosa más'],[2,2,'Si añades dos cosas'],[3,99,'Si añades tres o más']].map(([a,b,t])=>{const l=g.filter(x=>x.req.length>=a&&x.req.length<=b);return l.length?`<section class="grp"><h2>${t}</h2>${l.map(x=>`<div class="sug"><b>+ ${lista(x.req)}</b>${rows(x)}<button class="link" data-add="${x.req.join('|')}">Ya lo tengo</button></div>`).join('')}</section>`:''}).join('');
}
function favoritas(){
 $('#favs').innerHTML=`<h1 class="vh">Favoritas</h1><p class="lead">${favs.length?'Ponlas en el orden en que quieres hacerlas y elige cuántas. Si vas a hacer varias el mismo día, el plan te las organiza.</p><a class="big" href="#plan">Hacerlas a la vez</a><p hidden>':'Toca el corazón de una galleta y aparecerá aquí, para ordenarlas y decidir cuántas haces.'}</p><ol id="favl">${favs.map((id,i)=>{const r=R.find(r=>r.id==id);return `<li><a class="r1" href="#${id}"><span class="pos">${i+1}</span><span class="mini">${pic(r,'final',hero(r))}</span><span>${r.n}</span></a><div class="ctl"><div><button class="sq" data-mv="${i},-1" ${i?'':'disabled'} aria-label="Subir ${r.n}">↑</button><button class="sq" data-mv="${i},1" ${i<favs.length-1?'':'disabled'} aria-label="Bajar ${r.n}">↓</button></div><div><button class="sq" data-n="${id},-1" aria-label="Menos">−</button><input type="number" inputmode="numeric" min="1" max="300" id="q-${id}" data-q="${id}" value="${cant(r)}" aria-label="Cuántas ${r.n}"><button class="sq" data-n="${id},1" aria-label="Más">+</button></div><button class="link" data-f="${id}">Quitar</button></div></li>`}).join('')}</ol>${favs.length?'':'<p><a href="#todas" style="color:var(--acc);font-weight:600">Ver las galletas</a></p>'}`;
}
function one(r){
 mult=cant(r)/r.s;const N=cant(r);
 const I=all(r),done=ls.get('ok-'+r.id,[]),li=(x,i)=>`<li><label><input type="checkbox" data-i="${i}" id="i${i}" ${done.includes(i)?'checked':''}><b>${amt(x)}</b><span>${nom(x)}</span></label></li>`;
 $('#one').innerHTML=`<div class="top"><div class="card"><div class="pic">${pic(r,'final',hero(r))}</div>${heart(r)}</div><div class="txt"><a class="back" href="#${view}">Volver</a><h1>${r.n}</h1><div class="facts"><div><b>${r.c} ºC</b><span>horno</span></div><div><b>${r.m} min</b><span>tiempo</span></div><div><b>${N}</b><span>${r.u?'galletas '+r.u:'galletas'}</span></div></div><div class="ph"><a href="https://www.google.com/search?udm=2&q=${encodeURIComponent(r.q)}" target="_blank" rel="noopener">Ver fotos reales</a>${btn(r,'final')}</div></div></div>
 <div class="in"><div class="cols"><section><h2>Ingredientes</h2><div class="seg" role="group" aria-label="Cuántas galletas quieres hacer"><div class="qty">Quiero hacer <button class="sq" data-n="${r.id},-1" aria-label="Una menos">−</button><input type="number" inputmode="numeric" min="1" max="300" id="qty" data-q="${r.id}" value="${N}" aria-label="Número de galletas"><button class="sq" data-n="${r.id},1" aria-label="Una más">+</button></div>${[...new Set([10,15,20,30,r.s])].sort((a,b)=>a-b).map(v=>`<button data-set="${r.id},${v}" aria-pressed="${v==N}">${v}</button>`).join('')}${I.some(x=>x[1]=='E')?`<label for="eq">1 ml de mi edulcorante equivale a <input id="eq" type="number" inputmode="decimal" min="1" max="200" value="${eq}"> g de azúcar. Míralo en tu bote.</label>`:''}</div>
 <ul class="ing">${r.i.map(li).join('')}</ul>${r.x?`<h3>${r.x[0]}</h3><ul class="ing">${r.x[1].map((x,i)=>li(x,i+r.i.length)).join('')}</ul>`:''}<div class="tip"><b>Ojo:</b> ${r.k}</div></section>
 <section><h2>Cómo se hace</h2><ol class="steps">${r.p.map(([k,t,d,a],i)=>`<li>${pic(r,'p'+i,step(r,k,i))}<div class="b"><h3>${i+1}. ${t}</h3>${a?`<ol class="add">${a.map(j=>`<li>${amt(I[j])} ${/^\d|½/.test(amt(I[j]))&&(I[j][1]||egg(I[j]))?'de ':''}${nom(I[j])}</li>`).join('')}</ol>`:''}<p>${k=='horno'?`<b>${r.c} ºC, ${r.m} minutos.</b> `:''}${d}</p><div class="ph">${btn(r,'p'+i)}</div></div></li>`).join('')}</ol><p>Cantidades adaptadas y sin probar: hornea 2 o 3 de muestra antes de la tanda entera.</p></section></div></div>`;
}
let last=null,view='todas';
// ---------- Plan para hacer varias a la vez
let skip=ls.get('hoyno',[]),hecho=new Set(ls.get('plan',[]));
const KEY=n=>K.find(k=>k[1].test(n))?.[0]??(/^sal/.test(n)?'sal':n);
const FASE=[['mantequilla','queso crema','aceite de girasol','dextrosa','edulcorante líquido'],['huevos','leche','vainilla sin azúcar','limón'],['harina','maicena','leche en polvo','levadura química','sal','almendra molida','avellana molida','nueces','coco rallado','canela','jengibre molido','nuez moscada','clavo molido','cacao puro']];
const CLARO=['mantequilla','crujientes','queso-canela','limon-simple','limon','medias-lunas','nevadas','avellana','coco-choco','coco-clasicas','coquitos','speculoos','jengibre','cacao','negras'];
const COL=['#b3202c','#1f6f8b','#8a5a00','#5b3a8c','#2f6b3a','#a33d74','#3c4a56','#b04a12'];
const REPOSO={coquitos:10,'limon-simple':10,crujientes:0};
const espera=r=>REPOSO[r.id]??(/1 hora/.test(r.p[2][2])?60:30);
const conM=(r,f)=>{const m=mult;mult=cant(r)/r.s;const v=f();mult=m;return v};
const piezas=r=>cant(r)*(r.u?2:1),bandejas=r=>Math.ceil(piezas(r)/16),maxMin=r=>+r.m.split('-').at(-1);
const cortar=r=>r.p.findIndex(p=>p[0]=='horno');
function ordenHorno(l){const out=[];let t=null;
 for(const w of [...new Set(l.map(espera))].sort((a,b)=>a-b)){const g=l.filter(r=>espera(r)==w).sort((a,b)=>a.c-b.c);if(t!==null&&Math.abs(g.at(-1).c-t)<Math.abs(g[0].c-t))g.reverse();out.push(...g);t=out.at(-1).c}return out}
function totales(l){const T={};let ye=0,cl=0,en=0,zu=0;
 l.forEach(r=>{const m=cant(r)/r.s;all(r).forEach(([q,u,n])=>{if(n=='agua')return;const v=q*m;if(/^yema/.test(n))ye+=v;else if(/^clara/.test(n))cl+=v;else if(/^huevo/.test(n))en+=v;const k=KEY(n);if(k=='limón'&&u)return;const U=u=='E'?'ml':u.startsWith('cdta')?'cdtas':u;((T[k]??={})[U]??=0);T[k][U]+=u=='E'?v/eq:v})});
 const up=v=>Math.ceil(v-.12);
 return [...ORD,'sal'].filter(k=>T[k]).map(k=>{let s;
  if(k=='huevos'){const p=[en&&`${up(en)} ${up(en)>1?'enteros':'entero'}`,ye&&`la yema de ${up(ye)}`,cl&&`la clara de ${up(cl)}`].filter(Boolean);const c=up(en)+Math.max(up(ye),up(cl));return `<li><b>${c}</b> ${c>1?'huevos':'huevo'}: ${lista(p)}</li>`}
  else if(k=='limón')s=up(T[k][''])||1;
  else s=Object.entries(T[k]).sort(a=>a[0]=='g'?-1:1).map(([u,v])=>u=='pizca'?'1 pizca':u=='cdtas'?`${num(Math.max(.25,Math.round(v*4)/4))} ${v>1?'cdtas':'cdta'}`:`${num(v<10?Math.max(.5,Math.round(v*2)/2):Math.round(v))} ${u}`).join(' + ');
  return `<li><b>${s}</b> ${k=='limón'&&s>1?'limones':k}</li>`}).join('')}
const tk=(k,x,c='')=>`<label class="tk ${c}"><input type="checkbox" data-p="${k}" ${hecho.has(k)?'checked':''}>${x}</label>`;
function plan(){
 const F=favs.map(id=>R.find(r=>r.id==id)),L=F.filter(r=>!skip.includes(r.id)),top='<h1 class="vh">Plan para hacerlas a la vez</h1>';
 if(!F.length){$('#plan').innerHTML=top+'<p class="lead">Marca con el corazón las galletas que quieras hacer y aquí te saldrá el orden: qué echar en cada bol, qué va a la nevera y qué entra antes al horno.</p><a class="big" href="#todas">Elegir galletas</a>';return}
 const hoy=`<p class="lead">Un bol por masa. Vas ingrediente a ingrediente y lo repartes en todos los boles antes de pasar al siguiente.</p><h2 style="font-size:21px;margin-top:18px">Hoy hago</h2><div class="chips" style="padding-block:10px 0">${F.map(r=>`<button data-hoy="${r.id}" aria-pressed="${!skip.includes(r.id)}">${r.n} (${cant(r)})</button>`).join('')}</div>`;
 if(!L.length){$('#plan').innerHTML=top+hoy+'<p class="state" style="margin-top:16px">Marca al menos una.</p>';return}
 const B=[...L].sort((a,b)=>CLARO.indexOf(a.id)-CLARO.indexOf(b.id)),nb=r=>B.indexOf(r)+1;
 const bo=r=>`<span class="bo" style="background:${COL[(nb(r)-1)%COL.length]}" aria-label="Bol ${nb(r)}">${nb(r)}</span>`;
 const id=(r,s)=>`${r.id}.${cant(r)}.${s}`,masa=r=>[...r.p[0][3],...r.p[1][3]];
 const ronda=k=>{const f=B.flatMap(r=>masa(r).filter(i=>KEY(r.i[i][2])==k).map(i=>[r,i]));if(!f.length)return'';
  return `<div class="sug"><div class="hd">${k[0].toUpperCase()+k.slice(1)}${f.length>1?`<span>${f.length} boles</span>`:''}</div>${f.map(([r,i])=>conM(r,()=>{const x=r.i[i],g=egg(x),d=k=='huevos'?(g?g[2]:nom(x)):k=='limón'?'ralladura':/blanda|color/.test(x[2])||k==x[2]?'':x[2].includes('alcalinizado')?'alcalinizado':'';return tk(id(r,i),`${bo(r)}<span>${r.n}</span><b>${amt(x)}${k=='limón'?' limón':''}${d?`<br><small>${d}</small>`:''}</b>`)})).join('')}</div>`};
 const fase=i=>`<div class="duo">${FASE[i].map(ronda).join('')}</div>`;
 const firma=B.map(r=>r.id+cant(r)).join('_');
 const act=(k,t,d)=>`<div class="act">${tk(firma+'.'+k,`<span><b style="display:block;margin:0;text-align:left;font:800 20px/1.2 Gabarito,sans-serif">${t}</b>${d}</span>`)}</div>`;
 const has=s=>L.some(r=>r.id==s),usa=(k)=>B.filter(r=>masa(r).some(i=>KEY(r.i[i][2])==k));
 const O=ordenHorno(L),W=[...L].filter(r=>espera(r)>=30).sort((a,b)=>espera(b)-espera(a)),C=L.filter(r=>espera(r)<30);
 const paso=(r,j)=>conM(r,()=>{const[k,t,d,a]=r.p[j],I=all(r);return tk(id(r,'p'+j),`<span><strong>${t}</strong>${a?`<small><strong>${a.map(q=>`${amt(I[q])} ${/^\d|[¼½¾]/.test(amt(I[q]))&&(I[q][1]||egg(I[q]))?'de ':''}${nom(I[q])}`).join(' + ')}</strong></small>`:''}<small>${d}</small></span>`,'st')});
 let t=null;const horno=O.map((r,n)=>{const h=cortar(r),ini=r.p[2][0]=='frio'?3:2,b=bandejas(r);
  const aviso=t===null?`Precalienta a ${r.c} ºC`:r.c==t?`Sigue a ${r.c} ºC, no toques el horno`:`${r.c>t?'Sube':'Baja'} el horno a ${r.c} ºC`;t=r.c;
  return `<div class="sug"><div class="hd"><div>${n+1}. ${r.n}</div>${bo(r)}</div><p><b>${aviso}.</b></p>${Array.from({length:h-ini},(_,j)=>paso(r,ini+j)).join('')}${tk(id(r,'p'+h),`<span><strong>Hornea ${r.m} minutos</strong><small>${piezas(r)} piezas, ${b==1?'1 bandeja':`unas ${b} bandejas`}. ${r.p[h][2]}</small></span>`,'st')}</div>`}).join('');
 const fin=O.filter(r=>r.p.length>cortar(r)+1),pr=r=>r.id=='medias-lunas'?0:r.p.at(-1)[0]=='frio'?1:2;fin.sort((a,b)=>pr(a)-pr(b));
 const claras=B.some(r=>r.i.some(x=>/^yema/.test(x[2])))&&!has('coquitos');
 const N=O.reduce((s,r)=>s+bandejas(r),0),M=O.reduce((s,r)=>s+bandejas(r)*maxMin(r),0);
 $('#plan').innerHTML=top+hoy+`<div class="prog"><span id="pg"></span><button class="link" data-replan>Empezar de cero</button></div>
 <h2 class="ph2">1. Prepara</h2><p>Saca todo esto. Es el total de las ${L.length>1?L.length+' galletas':'galletas'}, con rellenos y adornos.</p><div class="sug"><ul class="tot">${totales(L)}</ul></div>
 ${act('a0',`Pon ${B.length} ${B.length>1?'boles en fila':'bol'}`,`${B.map(r=>`${nb(r)}: ${r.n}`).join('. ')}.${usa('mantequilla').length?' Saca la mantequilla un rato antes para que esté blanda.':''}${claras?' Guarda las claras que sobren: te sirven para hacer coquitos.':''}`)}
 <h2 class="ph2">2. Grasas y dulce</h2><p>Pon cada bol en la báscula, échale lo suyo y pasa al siguiente.</p>${fase(0)}
 ${usa('mantequilla').length?act('a1','Bate los boles por orden',`Van de más claro a más oscuro, así no hace falta lavar las varillas entre uno y otro.${has('crujientes')?` El ${nb(R.find(r=>r.id=='crujientes'))} necesita 5 minutos, hasta que blanquee.`:''}${usa('mantequilla').length<B.length?` Deja para luego el ${lista(B.filter(r=>!usa('mantequilla').includes(r)).map(r=>String(nb(r))))}: todavía no hay nada que batir.`:''}`):''}
 ${[1].map(i=>FASE[1].some(k=>usa(k).length)?`<h2 class="ph2">3. Huevos y líquidos</h2><p>Solo en los boles que salen aquí.</p>${fase(1)}${act('a2','Vuelve a batir esos boles',`Hasta que quede todo unido.${has('coquitos')?` En el ${nb(R.find(r=>r.id=='coquitos'))}, con las varillas limpias y solo hasta que las claras espumen.`:''}`)}`:'').join('')}
 <h2 class="ph2">4. Secos</h2><p>Échalos sin remover todavía. Primero los que se repiten; las especias y el cacao van al final porque manchan.</p>${fase(2)}
 ${act('a3','Mezcla cada bol una sola vez','Lo justo para que no se vea harina, otra vez del 1 en adelante. Limpia la cuchara solo si pasas de uno oscuro a uno claro.')}
 <h2 class="ph2">5. Reposo</h2><div class="sug">${W.map(r=>tk(id(r,'w'),`${bo(r)}<span>${r.n}</span><b>${espera(r)==60?'1 hora':'30 min'}</b>`)).join('')}${C.map(r=>tk(id(r,'w'),`${bo(r)}<span>${r.n}</span><b>${espera(r)?'10 min, fuera':'sin reposo'}</b>`)).join('')}</div>
 <p style="margin:10px 0 0">${W.length?'Mete primero en la nevera las de arriba. ':''}${C.length&&W.length?'Mientras enfrían, hornea las que no necesitan nevera.':'Mientras, friega los boles y prepara las bandejas.'} Precalienta el horno 15 minutos antes de la primera.</p>
 <h2 class="ph2">6. Forma y hornea</h2><p>Primero las que antes están listas y, entre ellas, con temperaturas seguidas. Son unas ${N} ${N>1?'bandejas':'bandeja'} y hasta ${M} minutos de horno, contando 16 piezas por bandeja y una cada vez.</p><div class="duo">${horno}</div>
 ${fin.length?`<h2 class="ph2">7. Termina</h2><p>${fin[0].id=='medias-lunas'&&fin.length>1?'Las medias lunas van primero, aún templadas. El resto':fin[0].id=='medias-lunas'?'Hazlo con las galletas aún templadas. Lo demás':'Hazlo'} con las galletas frías${fin.some(r=>pr(r)==1)?', empezando por las que tienen que cuajar en la nevera':''}.</p><div class="duo">${fin.map(r=>`<div class="sug"><div class="hd"><div>${r.n}</div>${bo(r)}</div>${r.p.slice(cortar(r)+1).map((_,j)=>paso(r,cortar(r)+1+j)).join('')}</div>`).join('')}</div>`:''}`;
 avance();
}
function avance(){const a=[...document.querySelectorAll('#plan [data-p]')],n=a.filter(x=>x.checked).length,e=$('#pg');if(e)e.textContent=n==a.length?'Todo hecho':`${n} de ${a.length} pasos hechos`}
const VW={plan:['#plan',plan],todas:['#home',home],ideas:['#sug',ideas],favoritas:['#favs',favoritas]};
function draw(){const h=location.hash.slice(1),r=R.find(r=>r.id==h);if(!r)view=VW[h]?h:'todas';
 for(const k in VW)$(VW[k][0]).hidden=!!r||k!=view;$('#one').hidden=!r;r?one(r):VW[view][1]();
 document.querySelectorAll('#tabs a').forEach(a=>a.hash=='#'+view?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 const k=r?r.id:view;if(last!==null&&k!==last)scrollTo(0,0);last=k}
// Redibuja sin perder el foco del botón pulsado
const keep=(b,f)=>{const a=b&&[...b.attributes].find(a=>a.name.startsWith('data-'));f();draw();if(a)document.querySelector(`main:not([hidden]) [${a.name}="${CSS.escape(a.value)}"]`)?.focus({preventScroll:true})};
const cur=()=>R.find(r=>'#'+r.id==location.hash);
let tm;const say=t=>{const m=$('#msg');m.textContent=t;m.hidden=false;clearTimeout(tm);tm=setTimeout(()=>m.hidden=true,2500)};
addEventListener('hashchange',draw);
addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.t){tag=b.dataset.t;home()}
 const d=b.dataset,rr=s=>R.find(r=>r.id==s);
 if(d.f)keep(b,()=>{const on=favs.includes(d.f);favs=on?favs.filter(x=>x!=d.f):[...favs,d.f];ls.set('favs',favs);say(on?'Quitada de favoritas':'Añadida a favoritas')});
 if(d.h)keep(b,()=>{have=have.includes(d.h)?have.filter(x=>x!=d.h):[...have,d.h];ls.set('tengo',have)});
 if(d.hoy)keep(b,()=>{skip=skip.includes(d.hoy)?skip.filter(x=>x!=d.hoy):[...skip,d.hoy];ls.set('hoyno',skip)});
 if(d.replan!==undefined){hecho.clear();ls.set('plan',[]);draw();say('Plan desmarcado')}
 if(d.clear!==undefined)keep(null,()=>{have=[];ls.set('tengo',have)});
 if(d.add)keep(null,()=>{have=[...new Set([...(have.length?have:BASE),...d.add.split('|')])];ls.set('tengo',have);say('Añadido a tus ingredientes')});
 if(d.mv){const[i,s]=d.mv.split(',').map(Number),id=favs[i];keep(null,()=>{[favs[i],favs[i+s]]=[favs[i+s],favs[i]];ls.set('favs',favs)});const p=favs.indexOf(id);($(`[data-mv="${p},${s}"]:enabled`)||$(`[data-mv="${p},${-s}"]`))?.focus({preventScroll:true})}
 if(d.n){const[id,s]=d.n.split(',');keep(b,()=>setN(rr(id),cant(rr(id))+ +s))}
 if(d.set){const[id,v]=d.set.split(',');keep(b,()=>setN(rr(id),+v))}
 if(b.dataset.del){const key=cur().id+'_'+b.dataset.del;try{await tx('readwrite',s=>s.delete(key));URL.revokeObjectURL(photos[key]);delete photos[key];draw();say('Foto quitada')}catch{say('No se ha podido quitar la foto. Prueba otra vez.')}}});
addEventListener('change',async e=>{const t=e.target;if(t.dataset.p){t.checked?hecho.add(t.dataset.p):hecho.delete(t.dataset.p);ls.set('plan',[...hecho]);return avance()}if(t.dataset.q){setN(R.find(r=>r.id==t.dataset.q),+t.value);return draw()}const r=cur();if(!r)return;
 if(t.id=='eq'){const v=parseFloat(t.value);if(v>=1&&v<=200){eq=v;ls.set('eq',v)}one(r)}
 if(t.dataset.i!==undefined){const s=new Set(ls.get('ok-'+r.id,[]));t.checked?s.add(+t.dataset.i):s.delete(+t.dataset.i);ls.set('ok-'+r.id,[...s])}
 if(t.dataset.up&&t.files[0]){const f=t.files[0],key=r.id+'_'+t.dataset.up;if(!f.type.startsWith('image/'))return say('Elige una imagen.');
  try{const im=await createImageBitmap(f),k=Math.min(1,1400/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);const bl=await new Promise(o=>c.toBlob(o,'image/jpeg',.82)),_=await tx('readwrite',s=>s.put(bl,key));photos[key]=URL.createObjectURL(bl);navigator.storage?.persist?.();draw();say('Foto guardada en este móvil')}catch{say('No se ha podido guardar la foto. Prueba con otra.')}}});
draw();
// Fotos: se guardan solo en este dispositivo (IndexedDB)
function tx(mode,f){return new Promise((ok,no)=>{const t=db.transaction('fotos',mode),q=f(t.objectStore('fotos'));t.oncomplete=()=>ok(q.result);t.onerror=t.onabort=()=>no(t.error)})}
try{const o=indexedDB.open('galletas',1);o.onupgradeneeded=()=>o.result.createObjectStore('fotos');o.onsuccess=async()=>{db=o.result;try{const ks=await tx('readonly',s=>s.getAllKeys()),vs=await tx('readonly',s=>s.getAll());ks.forEach((k,i)=>photos[k]=URL.createObjectURL(vs[i]))}catch{}draw()}}catch{}
// Instalación
let ask=null;const inst=$('#inst'),how=$('#how');
if(matchMedia('(display-mode: standalone)').matches||navigator.standalone)inst.hidden=true;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e});
addEventListener('appinstalled',()=>{inst.hidden=true;how.hidden=true;say('App instalada')});
inst.addEventListener('click',async()=>{if(ask){ask.prompt();await ask.userChoice;ask=null;return}
 how.hidden=!how.hidden;how.textContent=/iPhone|iPad/.test(navigator.userAgent)?'En Safari, toca Compartir y luego "Añadir a pantalla de inicio".':'Abre esta página en Chrome, toca el menú de los tres puntos y elige "Instalar aplicación" o "Añadir a pantalla de inicio".'});
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
}

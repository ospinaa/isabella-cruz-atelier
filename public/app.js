{
/* ===== Configuración de la tienda ===== */
const TIENDA = {
  whatsapp: "573136871669",   // Número con indicativo, sin espacios ni +
  nombre: "Isabella Cruz Atelier",
  hoja: "1dbxrc7HkjyKxx-mJvkEtD6Vn7sRHPraEm1qR0aoG7_s",   // Hoja de Google con los productos
  pestana: "Productos"
};
/* Copia de respaldo de la hoja: se usa si la hoja no responde. */
const RESPALDO = "Prenda,Color,Categoría,Precio,Descripción,Talla S,Talla M,Talla L,Talla única,¿Se puede confeccionar?,Visible en la página,Nuevo,Línea o colección,Fotos,Encuadre de la foto,Tono del color (opcional),Estado en la página\nVestido Brisa,Blanco,Vestidos,\"$190,000\",\"Vestido largo de escote en V, mangas amplias abullonadas y cintura recogida. Fresco y luminoso.\",0,0,0,,Sí,Sí,No,,\"ai/brisa-1.jpg, ai/brisa-2.jpg, ai/brisa-3.jpg, ai/brisa-4.jpg\",,#f3efe6,Bajo pedido\nEnterizo Alba,Terracota,Enterizos,\"$200,000\",\"Enterizo de escote en V, mangas amplias y pierna ancha que alarga la silueta.\",0,0,0,,Sí,Sí,No,,\"ai/alba-1.jpg, ai/alba-2.jpg, ai/alba-3.jpg, ai/alba-4.jpg\",,#b4532a,Bajo pedido\nPantalón Clásico Almar,Azul Almar,Pantalones,\"$170,000\",\"Tiro alto, pinzas al frente y pierna amplia. Combínalo con el Fajón Almar llevado como top.\",0,0,0,,Sí,Sí,No,Almar,\"ai/pantalon-almar-1.jpg, ai/pantalon-almar-2.jpg, ai/pantalon-almar-3.jpg, ai/pantalon-almar-4.jpg\",,#2d3f73,Bajo pedido\nVestido Angela,Estampado terracota,Vestidos,\"$300,000\",\"Vestido largo estampado de cuello halter y caída recta, lleno de color.\",0,0,0,,Sí,Sí,No,,\"ai/angela-1.jpg, ai/angela-2.jpg, ai/angela-3.jpg, ai/angela-4.jpg\",,#a2402a,Bajo pedido\nBlusa Palma,Negro,Blusas y tops,\"$150,000\",Blusa strapless con frunces y bajo en volante con ribete bordado.,0,0,0,,Sí,Sí,No,,\"ai/blusa-palma-1.jpg, ai/blusa-palma-2.jpg, ai/blusa-palma-3.jpg, ai/blusa-palma-4.jpg\",,#1d1a18,Bajo pedido\nVestido Danna,Verde oliva,Vestidos,\"$260,000\",\"Pensado para habitar la comodidad sin perder la sutileza. Tirantes finos, escote en V y falda larga con volante. Un infaltable en tonos tierra.\",0,0,0,,Sí,Sí,No,Tierra Viva,\"ai/danna-1.jpg, ai/danna-2.jpg, ai/danna-3.jpg, ai/danna-4.jpg\",,#5f5b2b,Bajo pedido\nFalda Elizabeth,Estampado terracota,Faldas,\"$180,000\",\"Falda larga estampada en tonos terracota y vino, de caída recta.\",0,0,0,,Sí,Sí,No,,\"ai/falda-elizabeth-1.jpg, ai/falda-elizabeth-2.jpg, ai/falda-elizabeth-3.jpg, ai/falda-elizabeth-4.jpg\",,#8f3326,Bajo pedido\nVestido Katia,Vino y estampado,Vestidos,\"$310,000\",Corpiño vino de tirantes y falda larga estampada: un vestido para ocasiones especiales.,0,0,0,,Sí,Sí,No,,\"ai/katia-1.jpg, ai/katia-2.jpg, ai/katia-3.jpg, ai/katia-4.jpg\",,#6e1f2a,Bajo pedido\nVestido Jacqueline,Estampado terracota,Vestidos,\"$230,000\",Vestido midi estampado de escote en V y mangas amplias. Se ve con el Fajón Café.,0,0,0,,Sí,Sí,No,,\"ai/jacqueline-1.jpg, ai/jacqueline-2.jpg, ai/jacqueline-3.jpg, ai/jacqueline-4.jpg\",,#c0703f,Bajo pedido\nVestido Raíces,Estampado salvia,Vestidos,\"$220,000\",Vestido cruzado de manga corta con estampado en verde salvia y crema.,0,0,0,,Sí,Sí,No,,\"ai/raices-1.jpg, ai/raices-2.jpg, ai/raices-3.jpg, ai/raices-4.jpg\",,#a9ab84,Bajo pedido\nVestido Solana,Estampado verde,Vestidos,\"$195,000\",Vestido largo de tirantes con estampado verde y corte recto.,0,0,0,,Sí,No,No,,cat/solana.jpg,,#8c9a5b,Bajo pedido\nVestido Palma,Negro y estampado palma,Vestidos,\"$196,000\",Un homenaje a la feminidad que fluye con naturalidad: la sobriedad del negro se encuentra con motivos botánicos en tonos terracota.,0,0,0,,Sí,Sí,No,,\"ai/vestido-palma-1.jpg, ai/vestido-palma-2.jpg, ai/vestido-palma-3.jpg, ai/vestido-palma-4.jpg\",,#b23b2a,Bajo pedido\nBlusa Pacific Azul,Azul noche,Blusas y tops,\"$190,000\",\"Blusa de escote cruzado en V y mangas amplias, en un azul profundo.\",0,0,0,,Sí,Sí,No,,\"ai/pacific-azul-1.jpg, ai/pacific-azul-2.jpg, ai/pacific-azul-3.jpg, ai/pacific-azul-4.jpg\",,#1f2b4a,Bajo pedido\nTop Camel,Camel,Blusas y tops,\"$150,000\",\"Top de tirantes con ribete bordado, fácil de combinar con faldas y pantalones.\",0,0,0,,Sí,Sí,No,,\"ai/top-camel-1.jpg, ai/top-camel-2.jpg, ai/top-camel-3.jpg, ai/top-camel-4.jpg\",,#b48a5a,Bajo pedido\nBlusa Karo,Estampado verde,Blusas y tops,\"$185,000\",Blusa estampada en verde y crema de mangas amplias. Se ve con el Cinturón Hoja.,0,0,0,,Sí,No,No,,\"cat/karo.jpg, n/karo2.jpg\",,#6f7a3c,Bajo pedido\nCinturón Hoja,Mostaza,Fajones y cinturones,\"$70,000\",Cinturón en forma de hoja que marca la cintura y le da un toque de color a tu look.,,,,0,Sí,Sí,No,,\"ai/cinturon-hoja-1.jpg, ai/cinturon-hoja-2.jpg, ai/cinturon-hoja-3.jpg, ai/cinturon-hoja-4.jpg\",,#c99a2e,Bajo pedido\nPantalón Bruma,Rojo vino,Pantalones,\"$188,000\",\"Tiro alto, pinzas y pierna amplia en un rojo vino intenso.\",0,0,0,,Sí,Sí,No,,\"ai/pantalon-bruma-1.jpg, ai/pantalon-bruma-2.jpg, ai/pantalon-bruma-3.jpg, ai/pantalon-bruma-4.jpg\",,#7c1426,Bajo pedido\nVestido Aura,Rojo terracota,Vestidos,\"$220,000\",\"Vestido corto de mangas abullonadas, aberturas en la cintura y ribete bordado.\",0,0,0,,Sí,Sí,No,,\"ai/aura-1.jpg, ai/aura-2.jpg, ai/aura-3.jpg, ai/aura-4.jpg\",,#a3352b,Bajo pedido\nVestido Sonia,Terracota,Vestidos,\"$230,000\",Hombros descubiertos y mangas amplias que caen con movimiento. Se lleva suelto o con el Fajón Blanco.,0,0,0,,Sí,Sí,No,,\"ai/sonia-1.jpg, ai/sonia-2.jpg, ai/sonia-3.jpg, ai/sonia-4.jpg\",,#b4532a,Bajo pedido\nVestido Vane,Chocolate,Vestidos,\"$240,000\",Vestido largo de tirantes con pechera bordada y caída amplia.,0,0,0,,Sí,Sí,No,,\"ai/vane-1.jpg, ai/vane-2.jpg, ai/vane-3.jpg, ai/vane-4.jpg\",,#4a2a1e,Bajo pedido\nBlusa Helena,Chocolate,Blusas y tops,\"$120,000\",Mangas globo y hombros caídos: una blusa hecha para ser protagonista.,0,0,0,,Sí,Sí,No,,\"ai/blusa-helena-1.jpg, ai/blusa-helena-2.jpg, ai/blusa-helena-3.jpg, ai/blusa-helena-4.jpg\",,#4a2a1e,Bajo pedido\nPantalón Clásico Negro,Negro,Pantalones,\"$170,000\",\"Tiro alto, pinzas y pierna amplia. Un básico que combina con todo.\",0,0,0,,Sí,Sí,No,,\"ai/pantalon-negro-1.jpg, ai/pantalon-negro-2.jpg, ai/pantalon-negro-3.jpg, ai/pantalon-negro-4.jpg\",,#1d1a18,Bajo pedido\nVestido Terra Blanco,Blanco,Vestidos,\"$195,000\",Vestido largo de tirantes finos con volante en el bajo.,0,0,0,,Sí,Sí,No,,\"ai/terra-blanco-1.jpg, ai/terra-blanco-2.jpg, ai/terra-blanco-3.jpg, ai/terra-blanco-4.jpg\",,#f3efe6,Bajo pedido\nVestido Bohemia,Negro,Vestidos,\"$190,000\",Vestido largo de manga larga con abertura en la cintura y lazo.,0,0,0,,Sí,Sí,No,,\"ai/bohemia-1.jpg, ai/bohemia-2.jpg, ai/bohemia-3.jpg, ai/bohemia-4.jpg\",,#1d1a18,Bajo pedido\nVestido Dalia,Estampado tierra,Vestidos,\"$210,000\",Vestido largo strapless con estampado floral en tonos tierra.,0,0,0,,Sí,No,No,,cat/dalia.jpg,,#8a5a45,Bajo pedido\nBlusa Arena,Blanco,Blusas y tops,\"$160,000\",Blusa asimétrica de un solo hombro con manga abullonada.,0,0,0,,Sí,Sí,No,,\"ai/blusa-arena-1.jpg, ai/blusa-arena-2.jpg, ai/blusa-arena-3.jpg, ai/blusa-arena-4.jpg\",,#f3efe6,Bajo pedido\nVestido Carmenza,Estampado verde,Vestidos,\"$300,000\",Vestido largo estampado en verde oliva con capa de gasa.,0,0,0,,Sí,Sí,No,,\"ai/carmenza-1.jpg, ai/carmenza-2.jpg, ai/carmenza-3.jpg, ai/carmenza-4.jpg\",,#7d8240,Bajo pedido\nVestido Andrea,Terracota,Vestidos,\"$180,000\",Vestido corto de un solo hombro con lazo a la cintura. En terracota o estampado.,0,0,0,,Sí,No,No,,cat/andrea-terracota.jpg,,#b4532a,Bajo pedido\nVestido Andrea,Estampado,Vestidos,\"$180,000\",Vestido corto de un solo hombro con lazo a la cintura. En terracota o estampado.,0,0,0,,Sí,No,No,,cat/andrea-estampado.jpg,,#a8774c,Bajo pedido\nVestido Kayla,Vino con estampado,Vestidos,\"$325,000\",Corpiño estampado con tirantes de ribete y falda larga vino con abertura.,0,0,0,,Sí,Sí,No,,\"ai/kayla-1.jpg, ai/kayla-2.jpg, ai/kayla-3.jpg, ai/kayla-4.jpg\",,#6a1d27,Bajo pedido\nFalda Ketty,Estampado verde,Faldas,\"$210,000\",\"Falda midi estampada en verde y crema, con abertura al frente.\",0,0,0,,Sí,Sí,No,,\"ai/falda-ketty-1.jpg, ai/falda-ketty-2.jpg, ai/falda-ketty-3.jpg, ai/falda-ketty-4.jpg\",,#7d8240,Bajo pedido\nVestido Soledad,Chocolate y terracota,Vestidos,\"$200,000\",\"Corpiño estampado, falda larga con volante y lazo en contraste.\",0,0,0,,Sí,Sí,No,,\"ai/soledad-1.jpg, ai/soledad-2.jpg, ai/soledad-3.jpg, ai/soledad-4.jpg\",,#5a3020,Bajo pedido\nPantalón Martina,Marfil,Pantalones,\"$170,000\",\"Tiro alto, pierna amplia y pinzas al frente. Combínalo con la Blusa Helena.\",0,0,0,,Sí,Sí,No,,\"ai/pantalon-martina-1.jpg, ai/pantalon-martina-2.jpg, ai/pantalon-martina-3.jpg, ai/pantalon-martina-4.jpg\",,#ece5d6,Bajo pedido\nPantalón Amara,Estampado rojo,Pantalones,\"$180,000\",Pantalón amplio estampado en rojo y crema.,0,0,0,,Sí,No,No,,cat/amara.jpg,Centro,#b8402f,Bajo pedido\nFajón,Carmesí,Fajones y cinturones,\"$85,000\",\"Marca la cintura y transforma cualquier vestido; algunos también se llevan como top. Elige tu color: Carmesí, Tierra Viva, Almar, Café o Blanco.\",,,,0,Sí,Sí,No,,\"ai/fajon-carmesi-1.jpg, ai/fajon-carmesi-2.jpg, ai/fajon-carmesi-3.jpg, ai/fajon-carmesi-4.jpg\",,#a3202a,Bajo pedido\nFajón,Tierra Viva,Fajones y cinturones,\"$85,000\",\"Marca la cintura y transforma cualquier vestido; algunos también se llevan como top. Elige tu color: Carmesí, Tierra Viva, Almar, Café o Blanco.\",,,,0,Sí,Sí,No,,\"ai/fajon-tierra-viva-1.jpg, ai/fajon-tierra-viva-2.jpg, ai/fajon-tierra-viva-3.jpg, ai/fajon-tierra-viva-4.jpg\",,#d0632a,Bajo pedido\nFajón,Almar,Fajones y cinturones,\"$85,000\",\"Marca la cintura y transforma cualquier vestido; algunos también se llevan como top. Elige tu color: Carmesí, Tierra Viva, Almar, Café o Blanco.\",,,,0,Sí,Sí,No,,\"ai/fajon-almar-1.jpg, ai/fajon-almar-2.jpg, ai/fajon-almar-3.jpg, ai/fajon-almar-4.jpg\",,#2d3f73,Bajo pedido\nFajón,Café,Fajones y cinturones,\"$85,000\",\"Marca la cintura y transforma cualquier vestido; algunos también se llevan como top. Elige tu color: Carmesí, Tierra Viva, Almar, Café o Blanco.\",,,,0,Sí,Sí,No,,\"ai/fajon-cafe-1.jpg, ai/fajon-cafe-2.jpg, ai/fajon-cafe-3.jpg, ai/fajon-cafe-4.jpg\",,#4a2a1e,Bajo pedido\nFajón,Blanco,Fajones y cinturones,\"$85,000\",\"Marca la cintura y transforma cualquier vestido; algunos también se llevan como top. Elige tu color: Carmesí, Tierra Viva, Almar, Café o Blanco.\",,,,0,Sí,Sí,No,,\"ai/fajon-blanco-1.jpg, ai/fajon-blanco-2.jpg, ai/fajon-blanco-3.jpg, ai/fajon-blanco-4.jpg\",,#f3efe6,Bajo pedido";
const TALLAS = [["S","84–88","66–70","90–94"],["M","88–94","70–76","94–100"],["L","94–100","76–82","100–106"]];
const ORDEN_TALLAS = ["S","M","L","Única"];
const TONOS = {negro:"#1d1a18",blanco:"#f3efe6",hueso:"#f1ece2",marfil:"#ece5d6",crema:"#ece2cc",beige:"#d9c6a5",arena:"#d8c3a0",camel:"#b48a5a",
  cafe:"#4a2a1e",chocolate:"#4a2a1e",terracota:"#b4532a",naranja:"#d0632a",mostaza:"#c99a2e",amarillo:"#d9b23a",rojo:"#a3302a",vino:"#6e1f2a",
  carmesi:"#a3202a",rosado:"#d9a3a0",rosa:"#d9a3a0",oliva:"#5f5b2b",verde:"#6f7a3c",salvia:"#a9ab84",azul:"#2d3f73",gris:"#8d8a85",estampado:"#a8774c"};
/* ====================================== */

const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const cop=n=>"$"+Math.round(n).toLocaleString("es-CO").replace(/,/g,".");
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const norm=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[¿?]/g,"").trim();
const slug=s=>norm(s).replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const waLink=t=>"https://wa.me/"+(TIENDA.whatsapp||"")+"?text="+encodeURIComponent(t);
const reduce=()=>matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth";
let PRODUCTOS=[];
const byId=id=>PRODUCTOS.find(p=>p.id===id);

/* --- leer la hoja --- */
function leerCSV(t){
  const out=[];let row=[],f="",q=false;
  for(let i=0;i<t.length;i++){const c=t[i];
    if(q){if(c==='"'){if(t[i+1]==='"'){f+='"';i++}else q=false}else f+=c}
    else if(c==='"')q=true;else if(c===","){row.push(f);f=""}
    else if(c==="\n"||c==="\r"){if(c==="\r"&&t[i+1]==="\n")i++;row.push(f);out.push(row);row=[];f=""}
    else f+=c}
  if(f!==""||row.length){row.push(f);out.push(row)}
  return out;
}
function foto(x){
  x=x.trim();if(!x)return null;
  const m=x.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=)([\w-]{20,})/)||x.match(/[?&]id=([\w-]{20,})/);
  if(m)return "https://lh3.googleusercontent.com/d/"+m[1]+"=w1200";
  if(/^https:\/\//.test(x))return x;
  return "img/"+x.replace(/^\/?(img\/)?/,"").replace(/\.(jpe?g|png)$/i,".webp");
}
const sm=x=>/^img\/.*\.webp$/.test(x)?x.replace(/\.webp$/,"-sm.webp"):x.replace(/=w1200$/,"=w640");
const ENCUADRE={arriba:"50% 15%",centro:"50% 55%",abajo:"50% 78%"};
function construir(csv){
  const filas=leerCSV(csv);if(filas.length<2)return[];
  const H=filas.shift().map(norm);
  const col=(...k)=>H.findIndex(h=>k.some(x=>h===x||h.startsWith(x)));
  const I={prenda:col("prenda"),color:H.indexOf("color"),cat:col("categoria"),precio:col("precio"),desc:col("descripcion"),
    S:col("talla s"),M:col("talla m"),L:col("talla l"),"Única":col("talla unica"),conf:col("se puede confeccionar","confeccion"),
    vis:col("visible"),nuevo:col("nuevo"),linea:col("linea"),fotos:col("fotos"),enc:col("encuadre"),tono:col("tono")};
  if(I.prenda<0)return[];
  const v=(r,k)=>I[k]>=0?String(r[I[k]]??"").trim():"";
  const si=x=>norm(x)==="si";
  const mapa=new Map();
  for(const r of filas){
    const nombre=v(r,"prenda");if(!nombre)continue;
    if(norm(v(r,"vis"))==="no")continue;
    const id=slug(nombre);let p=mapa.get(id);
    if(!p){p={id,nombre,cat:v(r,"cat")||"Vestidos",precio:+(v(r,"precio").replace(/[^\d]/g,""))||0,desc:v(r,"desc"),colec:v(r,"linea"),
      nuevo:si(v(r,"nuevo")),pos:ENCUADRE[norm(v(r,"enc"))]||"50% 30%",imgs:[],colores:[],tallas:[]};mapa.set(id,p)}
    const fs=v(r,"fotos").split(",").map(foto).filter(Boolean);
    const cn=v(r,"color")||"Único";
    const stock={};
    for(const t of ORDEN_TALLAS){const x=v(r,t);if(x!==""){stock[t]=parseInt(x.replace(/[^\d]/g,""))||0;if(!p.tallas.includes(t))p.tallas.push(t)}}
    if(!Object.keys(stock).length){stock["Única"]=0;if(!p.tallas.includes("Única"))p.tallas.push("Única")}
    const tono=v(r,"tono");const clave=Object.keys(TONOS).find(k=>norm(cn).includes(k));
    p.colores.push({n:cn,h:/^#[0-9a-f]{3,8}$/i.test(tono)?tono:(clave?TONOS[clave]:"#b9ab9c"),img:fs.length?p.imgs.length:null,stock,conf:si(v(r,"conf"))});
    p.imgs.push(...fs);
  }
  const ps=[...mapa.values()];
  ps.forEach(p=>{p.tallas.sort((a,b)=>ORDEN_TALLAS.indexOf(a)-ORDEN_TALLAS.indexOf(b));if(!p.imgs.length)p.imgs.push("img/cat/atelier.webp")});
  return ps;
}
/* disponibilidad: "lista", "pedido", "agotada" o null si la talla no existe en ese color */
const estado=(c,t)=>{if(!c||!(t in c.stock))return null;return c.stock[t]>0?"lista":c.conf?"pedido":"agotada"};
const agotado=p=>p.colores.every(c=>Object.keys(c.stock).every(t=>estado(c,t)==="agotada"));
const ESTADO_TXT={lista:"Lista para enviar",pedido:"Bajo pedido",agotada:"Agotada"};
const ESTADO_LARGO={
  lista:"Lista para enviar. Llega en 2 días hábiles en Cali y en 5 al resto de Colombia.",
  pedido:"Bajo pedido: la hacemos para ti en 2 a 3 días hábiles. Ese tiempo no se suma al de envío.",
  agotada:"Agotada en esta talla."};

let bag=[];try{bag=JSON.parse(localStorage.getItem("ica-bag")||"[]")}catch(e){bag=[]}
/* el bolso guardado se revisa: solo entradas con forma correcta y cantidades sensatas */
if(!Array.isArray(bag))bag=[];
bag=bag.filter(i=>i&&typeof i==="object"&&typeof i.id==="string"&&typeof i.color==="string"&&typeof i.talla==="string"&&Number.isInteger(i.qty)&&i.qty>0&&i.qty<=50);
const save=()=>{try{localStorage.setItem("ica-bag",JSON.stringify(bag))}catch(e){}};
const colorDe=(p,n)=>p.colores.find(c=>c.n===n);

$("#sizeRows").innerHTML=TALLAS.map(r=>"<tr>"+r.map(c=>"<td>"+c+"</td>").join("")+"</tr>").join("");
$("#fab").href=waLink("Hola Isabella Cruz Atelier, quiero más información sobre sus prendas.");
$("#waFoot").href=$("#fab").href;$("#waVisit").href=$("#fab").href;
{const st=$("#strip"),mv=d=>st.scrollBy({left:d*st.clientWidth*.8,behavior:reduce()});$("#lPrev").addEventListener("click",()=>mv(-1));$("#lNext").addEventListener("click",()=>mv(1));st.addEventListener("keydown",e=>{if(e.key==="ArrowRight")mv(1);if(e.key==="ArrowLeft")mv(-1)})}

/* tienda */
const CATS=["Todo","Vestidos","Blusas y tops","Pantalones","Faldas","Enterizos","Fajones y cinturones"];
const coincide=(p,f)=>f==="Todo"||p.cat===f;
const POR_PAGINA=12;
let filtro="Todo",busca="",mostrarN=POR_PAGINA,listo=false;
function chips(){
  const extra=[...new Set(PRODUCTOS.map(p=>p.cat))].filter(c=>!CATS.includes(c));
  const cats=[...CATS,...extra].filter(c=>c==="Todo"||PRODUCTOS.some(p=>p.cat===c));
  $("#chips").innerHTML=cats.map(c=>`<button class="chip" data-cat="${esc(c)}" aria-pressed="${c===filtro}">${esc(c)} <span class="n">${PRODUCTOS.filter(p=>coincide(p,c)).length}</span></button>`).join("");
}
function render(){
  if(!listo){$("#grid").innerHTML=`<p class="empty">Cargando prendas…</p>`;return}
  let l=PRODUCTOS.filter(p=>coincide(p,filtro)&&(!busca||norm(p.nombre+" "+p.cat+" "+p.colores.map(c=>c.n).join(" ")).includes(norm(busca))));
  const s=$("#sort").value; if(s==="asc")l=[...l].sort((a,b)=>a.precio-b.precio); if(s==="desc")l=[...l].sort((a,b)=>b.precio-a.precio);
  const total=l.length; l=l.slice(0,mostrarN);
  $("#grid").innerHTML=l.length?l.map(p=>{const ag=agotado(p);const tag=ag?"Agotada":p.nuevo?"Nuevo":p.colec;return `<article class="card${ag?" sold":""}" data-id="${p.id}" tabindex="0" aria-label="${esc(p.nombre)}">
    <div class="ph">${tag?`<span class="tag${ag?" out":p.nuevo?" new":""}">${esc(tag)}</span>`:""}${p.imgs.slice(0,matchMedia("(hover:hover)").matches?2:1).map(i=>`<img src="${esc(sm(i))}" alt="${esc(p.nombre)}" loading="lazy" style="object-position:${p.pos}">`).join("")}<button class="quick" data-id="${p.id}">Ver prenda</button></div>
    <h3>${esc(p.nombre)}</h3>
    <div class="meta"><span>${esc(p.colores.length>1?p.colores.length+" colores":p.colores[0].n)}</span><span class="dots">${p.colores.map(c=>`<i class="dot" style="background:${c.h}" title="${esc(c.n)}"></i>`).join("")}</span></div>
    <div class="price">${cop(p.precio)}</div></article>`}).join(""):`<p class="empty">No encontramos prendas con esa búsqueda. Prueba con otra palabra o escríbenos por WhatsApp.</p>`;
  $("#more").hidden=total<=mostrarN;
  $("#more").textContent=`Ver más prendas (${total-mostrarN})`;
  $("#shown").textContent=total?`Mostrando ${l.length} de ${total} prendas`:"";
  $$(".chip").forEach(b=>b.setAttribute("aria-pressed",b.dataset.cat===filtro));
}
$("#more").addEventListener("click",()=>{mostrarN+=POR_PAGINA;render()});
$("#q").addEventListener("input",e=>{busca=e.target.value.trim();mostrarN=POR_PAGINA;render()});
function ir(cat){filtro=cat==="Todo"||PRODUCTOS.some(p=>p.cat===cat)?cat:"Todo";mostrarN=POR_PAGINA;render();$("#tienda").scrollIntoView({behavior:reduce()})}
$("#chips").addEventListener("click",e=>{const b=e.target.closest(".chip");if(b){filtro=b.dataset.cat;mostrarN=POR_PAGINA;render()}});
$("#sort").addEventListener("change",render);
$$("[data-go]").forEach(b=>b.addEventListener("click",e=>{e.preventDefault();ir(b.dataset.go)}));
$("#grid").addEventListener("click",e=>{const c=e.target.closest("[data-id]");if(c)abrir(c.dataset.id)});
$("#grid").addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.matches(".card"))abrir(e.target.dataset.id)});

/* capas */
let lastFocus=null;
function mostrar(el){lastFocus=document.activeElement;$("#scrim").classList.add("on");el.classList.add("on");document.body.style.overflow="hidden";setTimeout(()=>el.querySelector("[data-close]")?.focus(),50)}
function cerrar(){$("#modal").classList.remove("on");$("#drawer").classList.remove("on");$("#scrim").classList.remove("on");document.body.style.overflow="";lastFocus?.focus?.()}
$("#scrim").addEventListener("click",cerrar);
document.addEventListener("click",e=>{if(e.target.closest("[data-close]"))cerrar()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")cerrar();if($("#modal").classList.contains("on")&&(e.key==="ArrowRight"||e.key==="ArrowLeft"))mover(e.key==="ArrowRight"?1:-1)});
$("#menuBtn").addEventListener("click",()=>{const o=$("#nav").classList.toggle("open");$("#menuBtn").setAttribute("aria-expanded",o)});
$("#nav").addEventListener("click",e=>{if(e.target.closest("a")){$("#nav").classList.remove("open");$("#menuBtn").setAttribute("aria-expanded","false")}});

/* ficha de producto */
let cur=null,sel={};
function tallasFicha(){
  const c=colorDe(cur,sel.color);
  if(c&&!sel.talla){const ok=cur.tallas.filter(t=>estado(c,t)&&estado(c,t)!=="agotada");if(ok.length===1&&Object.keys(c.stock).length===1)sel.talla=ok[0]}
  $("#mSizes").innerHTML=cur.tallas.map(t=>{
    const e=c?estado(c,t):(cur.colores.some(x=>estado(x,t)&&estado(x,t)!=="agotada")?"":"agotada");
    if(c&&e===null)return"";
    const off=e==="agotada";
    return `<button class="opt sz${off?" off":""}${e==="pedido"?" bp":""}" data-t="${t}" aria-pressed="${sel.talla===t}" ${off?'disabled aria-disabled="true"':""} title="${e?ESTADO_TXT[e]:""}">${t}</button>`}).join("");
  const todo=agotado(cur);
  const e=c&&sel.talla?estado(c,sel.talla):null;
  $("#mEstado").textContent=todo?"Esta prenda está agotada por ahora. Escríbenos por WhatsApp si quieres que te avisemos cuando vuelva.":e?ESTADO_LARGO[e]:(c?(cur.tallas.some(t=>estado(c,t)==="pedido")?"Elige tu talla. Las que tienen punto verde se hacen bajo pedido.":"Elige tu talla para ver la disponibilidad."):"Elige un color para ver las tallas.");
  $("#mEstado").className="estado"+(e?" "+e:"");
  $("#addBtn").disabled=todo||e==="agotada";
  $("#addBtn").textContent=todo?"Agotada":"Agregar al bolso";
}
function abrir(id){
  const p=byId(id);if(!p)return;cur=p;
  sel={color:p.colores.length===1?p.colores[0].n:"",talla:"",qty:1};
  $("#track").innerHTML=p.imgs.map((i,k)=>`<img src="${esc(i)}" alt="${esc(p.nombre)}, foto ${k+1}" style="object-position:${p.pos}">`).join("");
  $("#track").scrollLeft=0;
  $("#pip").innerHTML=p.imgs.length>1?p.imgs.map((_,k)=>`<i class="${k?"":"on"}"></i>`).join(""):"";
  $("#gPrev").hidden=$("#gNext").hidden=p.imgs.length<2;
  $("#mCol").textContent=(p.colec?"Línea "+p.colec+" · ":"")+p.cat;$("#mName").textContent=p.nombre;$("#mPrice").textContent=cop(p.precio);$("#mDesc").textContent=p.desc;
  $("#mColors").innerHTML=p.colores.map(c=>{const off=Object.keys(c.stock).every(t=>estado(c,t)==="agotada");return `<button class="opt${off?" off":""}" data-c="${esc(c.n)}" aria-pressed="${sel.color===c.n}" ${off?'disabled aria-disabled="true" title="Agotado"':""}><i class="dot" style="background:${c.h}"></i>${esc(c.n)}</button>`}).join("");
  $("#mColorName").textContent=sel.color||"elige uno";$("#mFit").checked=false;$("#qVal").textContent="1";$("#mMsg").textContent="";
  tallasFicha();
  mostrar($("#modal"));
}
function mover(d){const t=$("#track");t.scrollTo({left:t.scrollLeft+d*t.clientWidth,behavior:"smooth"})}
$("#gPrev").addEventListener("click",()=>mover(-1));$("#gNext").addEventListener("click",()=>mover(1));
$("#track").addEventListener("scroll",()=>{const t=$("#track"),k=Math.round(t.scrollLeft/t.clientWidth);$$("#pip i").forEach((i,j)=>i.classList.toggle("on",j===k))});
$("#mColors").addEventListener("click",e=>{const b=e.target.closest(".opt");if(!b||b.disabled)return;sel.color=b.dataset.c;$$("#mColors .opt").forEach(x=>x.setAttribute("aria-pressed",x===b));$("#mColorName").textContent=sel.color;
  const c=colorDe(cur,sel.color);if(sel.talla&&(!estado(c,sel.talla)||estado(c,sel.talla)==="agotada"))sel.talla="";
  if(c&&c.img!=null){const t=$("#track");t.scrollTo({left:c.img*t.clientWidth,behavior:"smooth"})}
  tallasFicha()});
$("#mSizes").addEventListener("click",e=>{const b=e.target.closest(".opt");if(!b||b.disabled)return;sel.talla=b.dataset.t;$("#mMsg").textContent="";tallasFicha()});
$("#qMinus").addEventListener("click",()=>{sel.qty=Math.max(1,sel.qty-1);$("#qVal").textContent=sel.qty});
$("#qPlus").addEventListener("click",()=>{const c=colorDe(cur,sel.color);const max=c&&sel.talla&&!c.conf?Math.max(1,c.stock[sel.talla]||1):9;sel.qty=Math.min(max,sel.qty+1);$("#qVal").textContent=sel.qty});
$("#addBtn").addEventListener("click",()=>{
  if(!sel.color){$("#mMsg").textContent="Elige un color.";return}
  if(!sel.talla){$("#mMsg").textContent="Elige tu talla.";return}
  const fit=$("#mFit").checked, k=[cur.id,sel.color,sel.talla,fit].join("|"), ex=bag.find(i=>i.k===k);
  if(ex)ex.qty=Math.min(9,ex.qty+sel.qty);else bag.push({k,id:cur.id,color:sel.color,talla:sel.talla,fit,qty:sel.qty});
  save();pintarBolso();cerrar();toast(cur.nombre+" está en tu bolso");
});

/* bolso y pedido */
let paso="bolso";
const total=()=>bag.reduce((s,i)=>s+byId(i.id).precio*i.qty,0);
const estadoItem=i=>{const p=byId(i.id);return estado(colorDe(p,i.color),i.talla)};
function pintarBolso(){
  const n=bag.reduce((s,i)=>s+i.qty,0);$("#count").textContent=n;$("#count").dataset.n=n;
  if(paso==="datos")return pintarDatos();
  if(!bag.length){$("#db").innerHTML=`<div class="done"><p>Tu bolso está vacío.</p></div>`;$("#df").innerHTML=`<button class="btn full" data-close>Seguir viendo prendas</button>`;return}
  const hayAgotadas=bag.some(i=>estadoItem(i)==="agotada");
  $("#db").innerHTML=bag.map((i,x)=>{const p=byId(i.id);const c=colorDe(p,i.color);const e=estadoItem(i);return `<div class="li"><img src="${esc(sm(p.imgs[c&&c.img!=null?c.img:0]))}" alt="" style="object-position:${p.pos}"><div>
    <b>${esc(p.nombre)}</b><small>${esc(i.color)} · Talla ${esc(i.talla)}${i.fit?" · Ajustes a la medida":""}</small>
    <small class="est ${e}">${e==="agotada"?"Se agotó: quítala del bolso":ESTADO_TXT[e]||""}</small>
    <div class="row"><div class="qty"><button data-q="${x}" data-d="-1" aria-label="Menos">−</button><output>${i.qty}</output><button data-q="${x}" data-d="1" aria-label="Más">+</button></div><span class="price">${cop(p.precio*i.qty)}</span></div>
    <button class="rm" data-rm="${x}">Quitar</button></div></div>`}).join("");
  $("#df").innerHTML=`<div class="tot"><span>Subtotal</span><b>${cop(total())}</b></div><p class="small" style="margin:0">Envío en Cali: 2 días hábiles. Resto de Colombia: 5 días hábiles. El costo se confirma por WhatsApp según tu ciudad.</p>${hayAgotadas?`<p class="msg" style="margin:0">Una prenda de tu bolso se agotó. Quítala para seguir.</p>`:""}<button class="btn full" id="toDatos" ${hayAgotadas?"disabled":""}>Finalizar pedido</button>`;
}
function pintarDatos(){
  $("#db").innerHTML=`<form class="form" id="fPedido" novalidate>
    <label>Nombre completo<input name="nombre" autocomplete="name" required></label>
    <label>Celular<input name="cel" type="tel" inputmode="tel" autocomplete="tel" required></label>
    <div><div style="font-size:14.5px;margin-bottom:5px">Entrega</div><div class="seg">
      <label><input type="radio" name="ent" value="Envío a domicilio" checked> Envío a domicilio</label>
      <label><input type="radio" name="ent" value="Recoger en Casa Oasis, Cali"> Recoger en Casa Oasis</label></div></div>
    <label class="envio">Ciudad<input name="ciudad" autocomplete="address-level2"></label>
    <label class="envio">Dirección<input name="dir" autocomplete="street-address"></label>
    <label>Notas (opcional)<textarea name="notas" placeholder="Fecha en que la necesitas, medidas, preguntas…"></textarea></label>
    <div class="msg" id="fMsg" role="status"></div></form>`;
  $("#df").innerHTML=`<div class="tot"><span>Subtotal</span><b>${cop(total())}</b></div><button class="btn full" type="submit" form="fPedido">Preparar pedido para WhatsApp</button><button class="rm" id="toBolso">Volver al bolso</button>`;
  const f=$("#fPedido");
  const envio=()=>$$(".envio").forEach(l=>l.hidden=f.ent.value!=="Envío a domicilio");
  f.addEventListener("change",envio);envio();
  f.addEventListener("submit",e=>{e.preventDefault();
    const d=Object.fromEntries(new FormData(f));
    if(!d.nombre.trim()||!d.cel.trim()){$("#fMsg").textContent="Escribe tu nombre y celular.";return}
    if(d.ent==="Envío a domicilio"&&(!d.ciudad.trim()||!d.dir.trim())){$("#fMsg").textContent="Escribe tu ciudad y dirección para el envío.";return}
    pintarListo(d)});
}
function pintarListo(d){
  const ref="IC-"+Date.now().toString(36).slice(-5).toUpperCase();
  const lineas=bag.map(i=>{const p=byId(i.id);return `- ${p.nombre} | ${i.color} | Talla ${i.talla} | x${i.qty} | ${cop(p.precio*i.qty)} | ${ESTADO_TXT[estadoItem(i)]||""}${i.fit?"\n  (Con ajustes a la medida)":""}`}).join("\n");
  const t=`Hola ${TIENDA.nombre}, quiero hacer este pedido (${ref}):\n\n${lineas}\n\nSubtotal: ${cop(total())} (envío por confirmar)\n\nNombre: ${d.nombre}\nCelular: ${d.cel}\nEntrega: ${d.ent}${d.ent==="Envío a domicilio"?` - ${d.ciudad}, ${d.dir}`:""}${d.notas.trim()?`\nNotas: ${d.notas}`:""}\n\nQuedo pendiente del link de pago.`;
  paso="listo";
  $("#db").innerHTML=`<div class="done"><h3>Tu pedido está listo</h3><p style="margin:0">Envíalo por WhatsApp: te confirmamos disponibilidad y costo del envío, y te mandamos el link de pago seguro de Bold. Tu pedido no queda hecho hasta que lo envíes.</p><pre id="txt"></pre></div>`;
  $("#txt").textContent=t;
  $("#df").innerHTML=`<a class="btn full" href="${waLink(t)}" target="_blank" rel="noopener" id="sendWa">Abrir WhatsApp con mi pedido</a><button class="btn ghost full" style="color:var(--ink)" id="cpy">Copiar pedido</button><button class="rm" id="toBolso">Volver al bolso</button>`;
  $("#cpy").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(t);toast("Pedido copiado")}catch(e){toast("No se pudo copiar; selecciona el texto")}});
  $("#sendWa").addEventListener("click",()=>{setTimeout(()=>{$("#db").querySelector(".done p").textContent="Si WhatsApp se abrió con tu pedido, solo falta presionar enviar allá. Te respondemos pronto.";if(!$("#vaciar")){const b=document.createElement("button");b.className="rm";b.id="vaciar";b.textContent="Ya lo envié: vaciar mi bolso";$("#df").append(b)}},300)});
}
$("#drawer").addEventListener("click",e=>{
  const q=e.target.closest("[data-q]"),r=e.target.closest("[data-rm]");
  if(q){const i=bag[q.dataset.q];i.qty=Math.max(1,Math.min(9,i.qty+ +q.dataset.d));save();pintarBolso()}
  if(r){bag.splice(+r.dataset.rm,1);save();pintarBolso()}
  if(e.target.closest("#toDatos")&&!e.target.closest("#toDatos").disabled){paso="datos";pintarDatos()}
  if(e.target.closest("#toBolso")){paso="bolso";pintarBolso()}
  if(e.target.closest("#vaciar")){bag=[];save();paso="bolso";pintarBolso();toast("¡Gracias por tu pedido!")}
});
$("#bagBtn").addEventListener("click",()=>{if(paso==="listo")paso="bolso";pintarBolso();mostrar($("#drawer"))});
let tt;function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>t.classList.remove("on"),2200)}

/* arranque: lee la hoja de Google; si no responde, usa la copia de respaldo */
async function iniciar(){
  render();
  let csv=null;
  if(TIENDA.hoja){
    try{
      const ctl=new AbortController();const to=setTimeout(()=>ctl.abort(),7000);
      const r=await fetch(`https://docs.google.com/spreadsheets/d/${TIENDA.hoja}/gviz/tq?tqx=out:csv&headers=1&sheet=${encodeURIComponent(TIENDA.pestana)}&t=${Date.now()}`,{signal:ctl.signal,cache:"no-store"});
      clearTimeout(to);
      if(r.ok){const t=await r.text();if(norm(t.slice(0,80)).includes("prenda"))csv=t}
    }catch(e){}
  }
  let ps=csv?construir(csv):[];
  if(!ps.length)ps=construir(RESPALDO);
  PRODUCTOS=ps;
  bag=bag.filter(i=>{const p=byId(i.id);return p&&colorDe(p,i.color)&&p.tallas.includes(i.talla)});save();
  listo=true;chips();render();pintarBolso();
}
iniciar();
}

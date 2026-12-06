/* Ubah bagian ini kalau jadwal atau data berubah */
var CONFIG={jadwal:"Jadwal & lokasi menyusul",waAdmin:"628810257551375",
stikers:["Karakter A","Karakter B","Karakter C","Karakter D"],
paket:[
 {id:"santai",nama:"Paket Santai",harga:5000,isi:["Tiket","Gratis 1 stiker (bebas pilih)"],stiker:1,jajan:false},
 {id:"manis",nama:"Paket Manis",harga:7000,isi:["Tiket","Piscok atau es teh (bebas pilih)","Gratis 2 stiker (bebas pilih)"],stiker:2,jajan:true},
 {id:"sultan",nama:"Paket Sultan",harga:10000,isi:["Tiket","Piscok + es teh","Gratis semua stiker karakter"],stiker:99,jajan:false}
]};
var $=function(i){return document.getElementById(i)},rp=function(n){return "Rp"+n.toLocaleString("id-ID")};
$("jadwal").textContent=CONFIG.jadwal;
var cur=CONFIG.paket[0];

CONFIG.paket.forEach(function(p){
 var li=p.isi.map(function(x){return "<li>"+x+"</li>"}).join("");
 var body="<h3>"+p.nama+"</h3><div class='price'>"+rp(p.harga)+"</div><ul>"+li+"</ul>";
 $("pkGrid").insertAdjacentHTML("beforeend","<div class='card"+(p.id=="sultan"?" sultan":"")+"'>"+body+"</div>");
 $("pkPick").insertAdjacentHTML("beforeend","<label><input type='radio' name='pk' value='"+p.id+"'"+(p.id==cur.id?" checked":"")+"><div class='card"+(p.id=="sultan"?" sultan":"")+"'>"+body+"</div></label>");
});
$("snack").innerHTML=["Piscok","Es teh"].map(function(s,i){return "<label><input type='radio' name='sn' value='"+s+"'"+(i?"":" checked")+"><span>"+s+"</span></label>"}).join("");
$("stk").innerHTML=CONFIG.stikers.map(function(s){return "<label><input type='checkbox' name='st' value='"+s+"'><span>"+s+"</span></label>"}).join("");

function qty(){return Math.max(1,Math.min(20,parseInt($("qty").value)||1))}
function limit(){return cur.stiker*qty()}
function checked(n){return Array.prototype.slice.call(document.querySelectorAll("input[name="+n+"]:checked"))}
function refresh(){
 var all=cur.stiker>=99;
 $("snackBox").classList.toggle("hidden",!cur.jajan);
 $("stkBox").classList.toggle("hidden",all);
 var boxes=document.querySelectorAll("input[name=st]");
 if(all){boxes.forEach(function(b){b.checked=true})}
 else{var L=limit(),c=checked("st");while(c.length>L){c.pop().checked=false}
  $("stkHint").textContent="Pilih "+L+" stiker ("+c.length+" terpilih).";}
 $("tot").textContent=rp(cur.harga*qty());
 $("totLbl").textContent="Total ("+qty()+" × "+cur.nama+")";
}
document.querySelectorAll("input[name=pk]").forEach(function(r){r.addEventListener("change",function(){
 cur=CONFIG.paket.filter(function(p){return p.id==r.value})[0];
 document.querySelectorAll("input[name=st]").forEach(function(b){b.checked=false});refresh()})});
$("qty").addEventListener("input",refresh);
document.querySelectorAll("input[name=st]").forEach(function(b){b.addEventListener("change",function(){
 if(checked("st").length>limit()){b.checked=false}refresh()})});
refresh();

$("f").addEventListener("submit",function(e){
 e.preventDefault();
 var nama=$("nama").value.trim(),wa=$("wa").value.replace(/[\s-]/g,""),st=checked("st").map(function(x){return x.value});
 var err="";
 if(!nama)err="Isi namamu dulu.";
 else if(!/^(\+62|62|0)8\d{7,12}$/.test(wa))err="Nomor WhatsApp belum benar. Contoh: 081234567890.";
 else if(cur.stiker<99&&st.length<limit())err="Pilih "+limit()+" stiker untuk paket ini ("+st.length+" terpilih).";
 $("err").textContent=err;if(err)return;
 var q=qty(),total=cur.harga*q,sn=cur.jajan?checked("sn")[0].value:null;
 var kode="BAP-"+Math.random().toString(36).slice(2,7).toUpperCase();
 var rows=[["Nama",nama],["WhatsApp",wa],["Paket",q+" × "+cur.nama]];
 if(sn)rows.push(["Jajan",sn]);
 rows.push(["Stiker",cur.stiker>=99?"Semua karakter":st.join(", ")],["Total",rp(total)]);
 $("oCode").textContent="Kode pesanan "+kode;
 $("oDl").innerHTML=rows.map(function(r){var d=document.createElement("div");d.style.display="contents";
  var a=document.createElement("dt"),b=document.createElement("dd");a.textContent=r[0];b.textContent=r[1];d.append(a,b);return d.outerHTML}).join("");
 var msg="Halo Atmakala Pictures, saya mau pesan tiket Bawa Aku Pergi.\nKode: "+kode+"\n"+rows.map(function(r){return r[0]+": "+r[1]}).join("\n")+"\nBukti bayar QRIS saya lampirkan.";
 $("waBtn").href="https://wa.me/"+CONFIG.waAdmin+"?text="+encodeURIComponent(msg);
 $("f").classList.add("hidden");$("pay").classList.remove("hidden");$("pay").scrollIntoView({behavior:"smooth"});
});
$("back").addEventListener("click",function(){$("pay").classList.add("hidden");$("f").classList.remove("hidden")});

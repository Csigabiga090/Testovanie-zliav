javascript:(()=>{ 
const parse=s=>Number(s.replace(/\s/g,'').replace(',','.').replace(/[^\d.]/g,''));
const sale=parse(prompt("Zadaj zľavnenú cenu (€):"));
const original=parse(prompt("Zadaj pôvodnú cenu (€):"));
const declared=parse(prompt("Zadaj deklarovanú zľavu (%):"));

if(!Number.isFinite(sale)||!Number.isFinite(original)||!Number.isFinite(declared)||sale<=0||original<=0||declared<0||declared>100){
alert("CHYBA: Zadané hodnoty nie sú platné!");
return;
}

const actual=(original-sale)/original*100;
const difference=Math.abs(actual-declared);
const expected=original*(1-declared/100);

let result;
if(sale>original){
result="PODOZRIVÉ: Zľavnená cena je vyššia ako pôvodná!";
}else if(difference<=0.5){
result="OK: Zľava je vypočítaná správne.";
}else{
result="VAROVANIE: Zľava nesedí!";
}

alert(
"VÝSLEDOK TESTOVANIA\n\n"+
"Pôvodná cena: "+original.toFixed(2)+" €\n"+
"Zľavnená cena: "+sale.toFixed(2)+" €\n"+
"Deklarovaná zľava: "+declared+" %\n"+
"Skutočná zľava: "+actual.toFixed(2)+" %\n"+
"Rozdiel: "+difference.toFixed(2)+" percentuálneho bodu\n"+
"Očakávaná cena: "+expected.toFixed(2)+" €\n\n"+
result
);
})();
let nrs = [1,2]
let tot= 0

for (nm of nrs){
    tot = nm+tot
    console.log(nm);    
}
console.log(`total ${tot} / repeticoes ${nrs.length} media = ${tot/nrs.length}`);

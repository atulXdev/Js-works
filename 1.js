var hindi=90;
var english=89;
var sst=86;
var science=98;
var math=100;
var total=hindi+english+math+science+sst;
console.log(total)
var per=(total/600)*100;
console.log(per)

if (per>=90){
    console.log("Grade A");
}
else if(per>=80 && per<=89){
    console.log("Grade B");
}
else if(per>=70 && per<=79){
    console.log("Grade C");
}
else if(per>=60 && per<=69){
    console.log("Grade C");
}

else{
    console.log("fail");
}
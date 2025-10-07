var units=245;

if(units<=100){
    var bill=units*5;
}

else if(units<=300){
    var bill=100*5+ (units-100)*7;
}

else{
    var bill=100*5 + 200*7 + (units-300)*100;
}

console.log("your bill is  " + bill);
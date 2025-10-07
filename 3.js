var income=1100000;

if(income<=250000){
    console.log("Not eligible for tax");
}

else if(income>=250001 && income<=500000){
    var tax = (income)*0.05;
}

else if(income>=500001 && income<=1000000){
    var tax =(income)*0.2;
}

else{
    var tax =(income)*0.3;
}

console.log("you are having this tax based on your income:  " +tax);
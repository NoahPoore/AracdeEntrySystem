 // 1
 
 let age = 17;
 let day = "Tuesday";
 hasMembership = true;

 // 2
 switch(day){

case "Tuesday":
basePrice = 12
break;
case "Wendsday":
basePrice = 12
break;
case "Thursday":
basePrice = 12
break;
case "Friday":
basePrice = 15
break;
case "Saturday":
basePrice = 18
break;
case "Sunday":
basePrice = 18
break;
case "Monday":
basePrice = 12
break;
 }


 //3

 let ageDiscount = 0.0;

 if (age <= 10) {
     ageDiscount = 0.5;
 } else if (age <= 12 ) {
    ageDiscount = 0.25;
 } else if (age >= 60) {
    ageDiscount = 0.3;
 } else ageDiscount = 0.0

 //4

 let membershipeDiscount = true;
 // If membershipDiscount is true discount is 2(2$)otherwise 0
 let discount = membershipeDiscount ? 2 : 0;
 console.log(discount); // 2 [2, 3]

 //5
 let finalPrice = basePrice - membershipeDiscount
 if (finalPrice < 0) {
    finalPrice = 0;
 }

 //6
 console.log("---Receipt---");
 console.log(`Base Price: $${basePrice.toFixed(2)}`);
console.log(`Membership Discount: ${membershipDiscount}% (${membershipDiscountDecimal})`);
console.log(`Age Discount: ${ageDiscountPercent}% (${ageDiscountDecimal})`);
console.log(`Final Price: $${finalPrice.toFixed(2)}`);
console.log("---------------");

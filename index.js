// q1)
// let purchaseItem=8500;

// let shoppingAmount=Number(prompt("Enter an amount"));

// let discount;



// if(shoppingAmount>=10000){  
//     let discountPercentage=20;
//     discount=shoppingAmount*(discountPercentage/100);
//     let finalAmount=shoppingAmount-discount;

//     console.log(shoppingAmount);
//     console.log(discount);
//     console.log(finalAmount);
// }else if(shoppingAmount>=5000){
//     let discountPercentage=10;
//      discount=shoppingAmount*(discountPercentage/100);
//     let finalAmount=shoppingAmount-discount;

//     console.log(shoppingAmount);
//     console.log(discount);
//     console.log(finalAmount);
// }else{
//     console.log("No Discount");
// }

// q2
// let units=Number(prompt("how many units have been consumed"));
// let bill;

// if(units <= 100){
//     bill=units*10;
// }else if(units <= 200){
//     bill=(100*10)+((units-100)*15);
// }else if(units > 200){
//     bill=(100*10) + (100*15) + ((units-200)*20);
// }
// console.log(bill);

// q3
// let English=Number(prompt("Enter marks"));
// let Mathematics=Number(prompt("Enter marks"));
// let ComputerScience=Number(prompt("Enter marks"));

// let obtainedMarks=English + Mathematics + ComputerScience;

// let total=300;

// let percentage=obtainedMarks/total*100;

// if(percentage>90){
//     console.log(A+);
// }else if(percentage>80){
//     console.log(A);
// }else if(percentage>70){
//     console.log(B);
// }else if(percentage>60){
//     console.log(c);
// }else if(percentage>50){
//     console.log(D);
// }else if(percentage < 50){
//     console.log(you have to improve one course);
// }

// q4
// let balance=50000;
 
// let withDraw=Number(prompt("Enter a withdraw amount"));

// if (withDraw >  balance){
//     console.log("Insufficient Balance");
// }else if(withDraw <= 0){
//     console.log("Invalid Amount");
// }else if(withDraw % 500 ===0){
//     console.log("allow the transaction")
// }else{
//     console.log("Please enter an amount in multiple of 500");
// }


// q5
// let userBill=Number(prompt("Enter the user bill"));
// let membershipCard=prompt("do you have a membership card");
// let discount;
// let discountPercentage;
// let finalAmount;

// if(userBill < 2000){
//     discount=0;
// }if(userBill > 5000){
//     discount=15;
//     discountPercentage=userBill * discount/100;
//     finalAmount=userBill-discountPercentage;  
// }else if(membershipCard === "yes"){
//     discount=5;
//     discountPercentage=finalAmount * discount/100;
//     finalAmount=userBill-discountPercentage;  
// }

// console.log(finalAmount);

// q6
// let customerAge=Number(prompt("what is your age"));

// let dayofWeek=prompt("what is the day of week");

// let discount;

// let ticketPrice=0;

// let childrenTicketPrice=300;

// let adultsTicketPrice=600;

// let seniorCitizenTicketPrice=400;

// let finalPrice;

// if(customerAge < 5){
//     discount=0;
//     ticketPrice=0;
//     finalPrice = ticketPrice - discount;
//     console.log(finalPrice);
// }
// if(customerAge >= 5 && customerAge < 12){
//      discount=0;
//     ticketPrice = 300;
//     finalPrice = ticketPrice - discount;
//     console.log(finalPrice);
// }else if(customerAge >= 12 && customerAge <= 59){
//     discount=0;
//     ticketPrice = 600;
//     finalPrice = ticketPrice - discount;
//     console.log(finalPrice);
// }else if(customerAge>=60){
//     discount=0;
//     ticketPrice = 400;
//     finalPrice = ticketPrice - discount;
//     console.log(finalPrice);
// }
// if(dayofWeek==="wednesday"){
//     discount=20;
//     discount=ticketPrice*discount/100;
//     finalPrice = ticketPrice - discount;
//     console.log(finalPrice);
// }

// q7
// let userData=Number(prompt("Enter the data form the user"));
 

// if(userData <= 5){
//     console.log("basic package");
//     console.log("5 GB");
//     console.log("300 Rs");
// }else if(userData > 5 && userData <= 15){
//     console.log("Standard Package");
//     console.log("15 GB");
//     console.log("600 Rs");
// }else if(userData > 15 && userData <= 30){
//     console.log("premium package");
//     console.log("30 GB");
//     console.log("1000 Rs");
// }else if(userData > 30){
//     console.log("No available package")
// }

// q8
// let employeeSalary=Number(prompt("Enter a employee salary"));

// let yearsOfExperience=Number(prompt("enter an years of experience"));

// let bonusPercentage;

// let bonusAmount;

// let finalAmount;

// if(employeeSalary < 30000){
//     console.log("No Bonus");
// }else if(yearsOfExperience >= 5){
//     bonusPercentage=20;

//     bonusAmount=employeeSalary * bonusPercentage / 100 ;

//     finalAmount=employeeSalary+bonusAmount;

//     console.log(bonusAmount);

//     console.log(finalAmount);
// }else if(yearsOfExperience >= 3 && yearsOfExperience <= 4){
//    bonusPercentage=10;

//     bonusAmount=employeeSalary * bonusPercentage / 100 ;

//     finalAmount=employeeSalary+bonusAmount;

//     console.log(bonusAmount);

//     console.log(finalAmount);
// }else if(yearsOfExperience < 3){
//     bonusPercentage=5;

//     bonusAmount=employeeSalary * bonusPercentage / 100 ;

//     finalAmount=employeeSalary+bonusAmount;

//     console.log(bonusAmount);

//     console.log(finalAmount);
// }

// q9
// let orderAmount=Number(prompt("the order amount is"));

// let customerCity=prompt("enter a city");

// let deliveryCharges;

// let finalDelivery;

// let finalAmount;

// if(orderAmount > 5000){
//     deliveryCharges=0;
// }else if(orderAmount>=2000 && orderAmount <= 5000){
//     deliveryCharges=150;
// }else if(orderAmount < 2000){
//     deliveryCharges=250;
// }

// if(customerCity === "karachi"){
//     finalDelivery=deliveryCharges-50;

//     if(finalAmount<0){
//         finalDelivery=0;
//     }
// }else{
//     finalDelivery=deliveryCharges;
// }

// finalAmount=orderAmount + finalDelivery;

// console.log(deliveryCharges);
// console.log(finalDelivery);
// console.log(finalAmount);

// q10

// let userAge=Number(prompt("enter the age of user"));

// let userMonthSalary=Number(prompt("enter a salary"));

// let userJobExperience=Number(prompt("enter you experience"));

// if(userAge >= 21 && userMonthSalary >= 50000 && userJobExperience >= 2 ){
//     console.log("you are eligible");
// }else if(userMonthSalary > 100000){
//     console.log(" Eligible for Rs. 1,000,000 loan.")
// }else if(userMonthSalary >= 50000 && userMonthSalary <= 100000){
//     console.log("eligible for rs 5000000 loan");
// }else{
//     console.log("rejection");
// }

// q11
// let mobilePhoneCost=45000;

// let sellMobilePhone=52000;

// let totalProfit = sellMobilePhone - mobilePhoneCost;

// let profitPercentage = totalProfit/mobilePhoneCost*100;

// console.log(totalprofit);

// console.log(profitPercentage);

// q12
// let money=5000;

// let food=25;

// let transport=15;

// let foodExpense=money*food/100;

// let transportExpense=money*transport/100;

// let totalExpense=foodExpense + transportExpense;

// let remainingAmount=money-totalExpense;

// console.log(foodExpense);
// console.log(transportExpense);
// console.log(remainingAmount);

// q13
// let distance=180;

// let time=3;

// let speed=distance/time;

// console.log(speed);

// q14
// let personAge=25;

// let userAgeNumber=Number(prompt("enter an user age"));

// let futureAge=userAgeNumber+15;

// console.log(futureAge);

// q15
// let product=100;
// let hour=1;

// for(hour=1; hour<=7; hour++){
//     product=product-5;
// }
// console.log("product");

// q16
// let user=Number(prompt("enter any number"));

// if(user>0){
//     console.log("the given number is positive");
// }else if(user<0){
//     console.log("the number is negative");
// }else if(user===0){
//     console.log("the number is zero");
// }

const canteenname="campus canteen";
function explorevariables(){
    var fooditem="Biryani";
    let quantity=2;
    const price=150;
    function calculatebill(){
        let total=price*quantity;
        console.log("total bill:",total);
    }
    if(true){
        let discount=20;
        const gst=5;
        console.log("discount:",discount);
        console.log("gst:",gst);
    }
    function displayfood(){
        console.log("food item:",fooditem)
    }
    displayfood();
    calculatebill();
    console.log("canteen:",canteenname);
    console.log("quantity:",quantity);
    document.getElementById("variableoutput").innerText=
       "canteen:"+canteenname+"|food :"+ fooditem+"|quantity :"+ quantity +"|price :₹"+price;
}
document.getElementById("variablebtn").addEventListener("click", explorevariables);

//2.fuction declaration

function calculateTotal(price,quantity){
    return price*quantity;
}
document.getElementById("declarationbtn").addEventListener("click",function(){
    let total=calculateTotal(100,2);
    document.getElementById("functionOutput").innerText=
    "function declaration : total price=₹" + total;
});
//function expression 

const calculategst=function(amount){
    return amount*0.05;
};
document.getElementById("expressionbtn").addEventListener("click",function(){
    let gst=calculategst(500);
    document.getElementById("functionOutput").innerText=
    "function expression : gst=₹ "+gst; 
});
// 3. Arrow Function
const calculateDiscount = (amount) => amount * 0.10;

document.getElementById("arrowbtn")
.addEventListener("click", function() {
    let discount = calculateDiscount(500);
    document.getElementById("functionOutput").innerText =
        "Arrow Function: Discount = ₹" + discount;
});
// 4. Anonymous Function
document.getElementById("anonymousbtn")
.addEventListener("click", function() {
    document.getElementById("functionOutput").innerText =
        "Anonymous Function: Button clicked successfully!";
});
// 5. IIFE
document.getElementById("iifebtn")
.addEventListener("click", function() {
    (function() {
        document.getElementById("functionOutput").innerText =
            "IIFE: Canteen Application Initialized!";
    })();
});


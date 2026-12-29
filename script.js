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

//mouse events
let mousebutton=document.getElementById("mousebtn");
mousebutton.addEventListener("click",function(){
    document.getElementById("eventoutput").innerText=
    "mouse click event occured!";
});
mousebutton.addEventListener("mouseover",function(){
    mousebutton.style.backgroundColor="purple";
});
mousebutton.addEventListener("mouseout",function(){
    mousebutton.style.backgroundColor="#80609A";
});
//keyboard events
document.getElementById("searchinput").addEventListener("keyup",function(event){
    document.getElementById("keyoutput").innerText=
    "you pressed: "+ event.key;
});

//form events
document.getElementById("demoform").addEventListener("submit",function(event){
    event.preventDefault();
    let name=document.getElementById("studentname").value;
    document.getElementById("eventoutput").innerText=
    "form submitted successfully ! welcome " + name;
});

//1.inline event
function inlineEvent(){
    document.getElementById("triggerOutput").innerText=
    "inline event executed successfully!:";
}
//2.dom property event
document.getElementById("domBtn").onclick=function(){
    document.getElementById("triggerOutput").innerText=
    "DOM property event executed";

};
// 3. Add Event Listener
function listenerMessage() {
    document.getElementById("triggerOutput").innerText =
        "Event listener added successfully!";
}
document.getElementById("addListenerBtn")
.addEventListener("click", listenerMessage);

// 4. Remove Event Listener
document.getElementById("removeListenerBtn")
.addEventListener("click", function() {
    document.getElementById("addListenerBtn")
    .removeEventListener("click", listenerMessage);

    document.getElementById("triggerOutput").innerText =
        "Event listener removed!";
});

// 5. Programmatic Event Trigger
document.getElementById("triggerBtn")
.addEventListener("click", function() {
    document.getElementById("addListenerBtn").click();
});

// 6. Custom Event
document.getElementById("customBtn")
.addEventListener("click", function() {
    let customEvent = new CustomEvent("canteenEvent");

    document.dispatchEvent(customEvent);
});

document.addEventListener("canteenEvent", function() {
    document.getElementById("triggerOutput").innerText =
        "Custom event generated successfully!";
});

//1.alert box
document.getElementById("alertBtn").addEventListener("click",function()
{alert("welcome to campus canteen !");
});

// 2. Confirm Box
document.getElementById("confirmBtn")
.addEventListener("click", function() {

    let answer = confirm("Do you want to place your order?");

    if (answer) {
        alert("Your order is confirmed!");
    } else {
        alert("Order cancelled!");
    }
});
//prompt box
document.getElementById("promptBtn")
.addEventListener("click", function() {

    let name = prompt("Please enter your name:");

    if (name !== null && name.trim() !== "") {
        document.getElementById("popupOutput").innerText =
            "Welcome to Campus Canteen, " + name + "!";
    } else {
        document.getElementById("popupOutput").innerText =
            "Please enter a valid name.";
    }
});


//shopping cart
let cart = [];

function addToCart(name, price) {

    let item = cart.find(food => food.name === name);

    if (item) {
        item.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }
    displayCart();
}


// display cart
function displayCart() {

    let cartHTML = "";
    let total = 0;

    cart.forEach(function(item) {

        let subtotal = item.price * item.quantity;
        total += subtotal;

        cartHTML += `
            <div>
                <p>${item.name}</p>
                <p>Price: ₹${item.price}</p>
                <p>Quantity: ${item.quantity}</p>
                <p>Subtotal: ₹${subtotal}</p>
            </div>
        `;
    });
    document.getElementById("cart").innerHTML =
        cartHTML || "Your cart is empty.";

    document.getElementById("bill").innerText =
        "Total: ₹" + total;
}
//typewriter animation

const typingElement = document.getElementById("canteentyping");
if (typingElement && typeof Typewriter !== "undefined") {
    const typewriter = new Typewriter(typingElement, {
        loop: true,
        delay: 70
    });
    typewriter
        .typeString("Order Your Favourite Food!").pauseFor(1500).deleteAll()
        .typeString("Enjoy Fresh and Tasty Food!").pauseFor(1500).deleteAll()
        .typeString("Welcome to Campus Canteen!") .pauseFor(1500) .start();
}
//aos animation
if(typeof AOS!=="underfined"){
    AOS.init({
        duration:1000,
        delay:200,
        once:true
    });
}
//vanilla tilt animation
if(typeof VanillaTilt !=="undefined"){
    VanillaTilt.init(
        document.querySelectorAll(".food-card"),{
            max:15,
            speed:400,glare:true,"max-glare":0.3
        }
    );

}
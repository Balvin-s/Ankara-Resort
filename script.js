// =============================
// FreshBite Online Ordering System
// =============================

let cart = [];

const foodData = [
    {
        id:1,
        name:"Cheese Pizza",
        price:12.99
    },
    {
        id:2,
        name:"Classic Burger",
        price:9.99
    },
    {
        id:3,
        name:"Healthy Salad",
        price:8.50
    }
];

const buttons=document.querySelectorAll(".card button");

buttons.forEach((button,index)=>{

    button.addEventListener("click",()=>{

        addToCart(foodData[index]);

    });

});


function addToCart(food){

    const existing=cart.find(item=>item.id===food.id);

    if(existing){

        existing.quantity++;

    }

    else{

        cart.push({

            ...food,

            quantity:1

        });

    }

    updateCart();

}


function updateCart(){

    const cartItems=document.getElementById("cart-items");

    const total=document.getElementById("cart-total");

    const count=document.getElementById("cart-count");

    cartItems.innerHTML="";

    let grandTotal=0;

    let totalItems=0;

    cart.forEach(item=>{

        grandTotal+=item.price*item.quantity;

        totalItems+=item.quantity;

        const div=document.createElement("div");

        div.className="cart-item";

        div.innerHTML=`

        <h4>${item.name}</h4>

        <p>$${item.price.toFixed(2)}</p>

        <button onclick="decrease(${item.id})">-</button>

        <span>${item.quantity}</span>

        <button onclick="increase(${item.id})">+</button>

        <button onclick="removeItem(${item.id})">Remove</button>

        `;

        cartItems.appendChild(div);

    });

    total.innerHTML="$"+grandTotal.toFixed(2);

    count.innerHTML=totalItems;

}


function increase(id){

    cart.forEach(item=>{

        if(item.id===id){

            item.quantity++;

        }

    });

    updateCart();

}


function decrease(id){

    cart.forEach(item=>{

        if(item.id===id){

            item.quantity--;

        }

    });

    cart=cart.filter(item=>item.quantity>0);

    updateCart();

}


function removeItem(id){

    cart=cart.filter(item=>item.id!==id);

    updateCart();

}


function checkout(){

    if(cart.length===0){

        alert("Your cart is empty.");

        return;

    }

    const customer=document.getElementById("customer-name").value;

    const address=document.getElementById("delivery-address").value;

    if(customer===""){

        alert("Enter your name.");

        return;

    }

    if(address===""){

        alert("Enter delivery address.");

        return;

    }

    let total=0;

    let summary="";

    cart.forEach(item=>{

        total+=item.price*item.quantity;

        summary+=`${item.quantity} x ${item.name}\n`;

    });

    const orderNumber=Math.floor(Math.random()*900000)+100000;

    alert(

`ORDER SUCCESSFUL

Order No: ${orderNumber}

Customer:
${customer}

Delivery Address:
${address}

----------------------

${summary}

----------------------

Total:
$${total.toFixed(2)}

Thank you for ordering from FreshBite!`

    );

    cart=[];

    document.getElementById("customer-name").value="";

    document.getElementById("delivery-address").value="";

    updateCart();

}


window.increase=increase;
window.decrease=decrease;
window.removeItem=removeItem;
window.checkout=checkout;
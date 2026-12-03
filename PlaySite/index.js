const mainDiv = document.querySelector('.mainDiv');
const body = document.body;

const header = document.createElement('h1');
header.innerText = "$" + Number(75);
mainDiv.append(header);
const mainInput = document.createElement('input');
mainDiv.append(mainInput);
const mainButton = document.createElement('button');
mainButton.innerText = "Click to update the heading!";
mainDiv.append(mainButton);
mainButton.addEventListener('click', () => {
    header.innerText = mainInput.value;
})

const testArray = [
    {
        dollar: "$",
        value: 75
    },
    {
        dollar: "$",
        value: 400
    },
    {
        dollar: "$",
        value: 350
    },
    {
        dollar: "$",
        value: 700
    },
    {
        dollar: "$",
        value: 1250
    }
];
function closure() {
    let sum = 0;
    
    return function () {
        testArray.forEach(item => {
            const { dollar, value } = item;
    
            sum += value
            console.log(sum)
            console.log(dollar + Number(value))
            return sum
        });
    }
}
const test = closure();
test()

const Jeeves = document.querySelector('.Jeeves');
const JeevesDiv = document.querySelector('.JeevesDiv');

Jeeves.addEventListener('click', () => {
JeevesDiv.classList.toggle('hidden')    
})

const addToCart = () => {
    const cart = [];
    return (object = "Test") => {
        console.log("OuterFunction")
        cart.push(object);
        console.log(cart)
        return cart
    }
}

const closureCart = addToCart();
const addToCartButton = document.createElement('button');
addToCartButton.innerText = "AddToCart";
body.append(addToCartButton);
const cart = document.createElement("p");
// body.append(cart);

addToCartButton.addEventListener('click', () => {
    console.log("clicked");
       
        cart.innerText = closureCart('blue')
        body.append(cart)
    })
    // cart.innerText = closureCart()
    // console.log(closureCart())
const buttonDiv = document.querySelector('.buttonDiv');
buttonDiv.addEventListener('click', (e) => {
    console.log(e.target.id)
    const { id } = e.target;
    console.log(id)
    closureCart(id).forEach((items) => {
        
        body.append(cart)
        cart.style.width = "50vw";
        cart.style.height = "50vh";
        cart.style.overflow = "hidden"
        cart.style.overflowWrap = "anywhere"
    })
})

const stallName = "Mama Akos Kitchen";
const price = 25;
let qty = 2;

const subtotal = price * qty;

qty = 3;

console.log(stallName, price, qty);
console.log(typeof price);
console.log(subtotal);

console.log(`You ordered ${qty} plate.`);
console.log(`${qty} plates cost GH₵${price * qty}`);

console.log(typeof stallName);
const isOpen = true;
console.log(typeof isOpen)

console.log(subtotal > 50);
console.log(subtotal === 50);
console.log(subtotal >= 50 && qty < 5)
console.log(subtotal > 100 || qty === 3);
console.log(!isOpen);

let deliveryFee = 10;

if (subtotal > 100) {
    deliveryFee = 0;
} else if (subtotal > 50) {
    deliveryFee = 5;
} else {
    deliveryFee = 10;
}

console.log(deliveryFee);
const total = subtotal + deliveryFee;

console.log(`Your total is GH₵${total}`);
for (let i = 1; i <= 3; i++) {
    console.log(`Order number ${i}`);
}
function calculateTotal(subtotal) {
    let delivery = 10;

    if (subtotal >= 100) {
        delivery = 0;
    } else if (subtotal >= 50) {
        delivery = 5;
    }

    return subtotal + delivery;
}

console.log(calculateTotal(75));
console.log(calculateTotal(25));
console.log(calculateTotal(125));



const formatCedis = (amount) => {
    return `GH₵${amount.toFixed(2)}`;
};

console.log(formatCedis(total));

const foods = ["Jollof", "Waakye", "Banku"];

console.log(foods);

console.log(foods[0]);
console.log(foods[1]);
console.log(foods[2]);
console.log(foods.length);
foods.push("Fried Rice");
console.log(foods);
foods.splice(2, 1);
console.log(foods);

const food = {
    name: "Jollof",
    price: 25
};
console.log(food.name);
console.log(food.price);

const secondFood = {
    name: "Waakye",
    price: 20

};
console.log(secondFood.name)
console.log(secondFood.price)

console.log(`I want ${food.name} for ${food.price}`);

const menu = [
    { id: 1, name: "Jollof", price: 25 },
    { id: 2, name: "Waakye", price: 20 },
    { id: 3, name: "Banku", price: 30 },
];

let order = [];

console.log(menu[0].name);

menu[1].price = 22;

console.log(menu[1]);

for (const item of order) {
    console.log(`${item.name}: ${formatCedis(item.price)}`);
}
console.log(order);

const foodNames = menu.map((item) => item.name);

console.log(foodNames);

const budgetFoods = menu.filter((item) => item.price <= 25);

console.log(budgetFoods);

const banku = menu.find((item) => item.id === 3);

console.log(banku);

const orderSubtotal = order.reduce((sum, item) => sum + item.price,0);

console.log(orderSubtotal);

console.log(formatCedis(calculateTotal(orderSubtotal)));

const { name: dishName, price: dishPrice } = menu[0];

console.log(dishName, dishPrice);

function addToOrder(item) {
    order = [...order, item];
}

console.log(order);

const welcome = (customer = "friend") => `Welcome, ${customer}!`;

console.log(welcome());
console.log(welcome("Akos"));

console.log(menu.find((item) => item.id === 9)?.name);
const title = document.querySelector("#stall-name");
const menuEl = document.querySelector("#menu");
const orderEl = document.querySelector("#order");
const totalEl = document.querySelector("#total");
title.textContent = stallName;
totalEl.textContent = formatCedis(0);

function renderMenu() {
    menuEl.innerHTML = "";

    for (const item of menu) {
        const li = document.createElement("li");

        li.textContent = `${item.name} - ${formatCedis(item.price)} `;

        const btn = document.createElement("button");
        btn.textContent = "Add";
        btn.dataset.id = item.id;

        li.append(btn);
        menuEl.append(li);
    }
}

renderMenu();

function renderOrder() {
    orderEl.innerHTML = "";

    for (const item of order) {
        const li = document.createElement("li");
        li.textContent = item.name;
        orderEl.append(li);
    }

    const subtotal = order.reduce((sum, i) => sum + i.price, 0);

    totalEl.textContent = formatCedis(
        order.length ? calculateTotal(subtotal) : 0
    );
}

menuEl.addEventListener("click", (event) => {
    if (!event.target.matches("button")) return;

    const id = Number(event.target.dataset.id);
    const item = menu.find((i) => i.id === id);

    addToOrder(item);
    renderOrder();
});
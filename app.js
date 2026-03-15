//** DOM VARIABLES */
const categories = document.getElementById("categories");
const products = document.getElementById("products");
const beauty = document.getElementById("beauty");
const laptops = document.getElementById("laptops");
const fragrances = document.getElementById("fragrances");
const groceries = document.getElementById("groceries");
const kitchen = document.getElementById("kitchen");
const mens = document.getElementById("mens");
const home = document.getElementById("home");
const shoes = document.getElementById("shoes");
const mobile = document.getElementById("mobile");
const motorcycle = document.getElementById("motorcycle");
const skin = document.getElementById("skin");
const watches = document.getElementById("watches");
const smartphones = document.getElementById("smartphones");
const sport = document.getElementById("sport");
const sunglasses = document.getElementById("sunglasses");
const tablet = document.getElementById("tablet");
const tops = document.getElementById("tops");
const vehicle = document.getElementById("vehicle");
const bags = document.getElementById("bags");
const dresses = document.getElementById("dresses");
const jewellery = document.getElementById("jewellery");
const women_shoes = document.getElementById("women_shoes");
const women_watches = document.getElementById("women_watches");
const API = "https://dummyjson.com";
//** DOM VARIABLES */

//** LOGICAL FUNCTIONS */
function getCategories() {
    fetch(API + "/products/category-list",{
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        },
    })

    .then((res) => res.json())
    .then((data) => {
        console.log(data);
        for (let i = 0; i < data.length; i++) {
                const a = document.createElement("a");
                a.innerText = data[i];
                a.classList.add("capitalize");
                categories.appendChild(a);
        }
    })
}

function getProducts(){
    fetch(API + "/products",{
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }

    })

    .then((res) => res.json())
    .then((data) => {
        console.log(data);
        for (let i = 0; i < data.products.length; i++) {
            const product = data.products[i];
            products.innerHTML += `
                <div class="min-w-[270px]">
                <img src="${product.images[0]}" alt="">
                <h1 class="text-[16px] font-medium mt-[16px]">${product.title}</h1>
                <div class="flex items-center gap-[12px]">
                   <h2 class="text-[12px] font-medium text-[#DB4444]">$${product.price}</h2>
                   <h3 class="text-[12px] font-normal line-through text-[#A9A9A9]">$160</h3>
                </div>
                <img src="./images/star.svg" alt="">
                </div>
            `
        }
    })
}

function getBeauty(){
    fetch(API + "/products/category/beauty",{
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    })

    .then((res) => res.json())
    .then((data) => {
        console.log(data);
        for (let i = 0; i < data.products.length; i++) {
            const product = data.products[i];
            beauty.innerHTML += `
                <div class="min-w-[270px]">
                <img src="${product.images[0]}" alt="">
                <h1 class="text-[16px] font-medium mt-[16px]">${product.title}</h1>
                <div class="flex items-center gap-[12px]">
                   <h2 class="text-[12px] font-medium text-[#DB4444]">$${product.price}</h2>
                   <h3 class="text-[12px] font-normal line-through text-[#A9A9A9]">$160</h3>
                </div>
                <img src="./images/star.svg" alt="">
                </div>
            `
        }
    })
}

function getFragrances(){
    fetch(API + "/products/category/fragrances",{
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    })

    .then((res) => res.json())
    .then((data) => {
        console.log(data);
        for (let i = 0; i < data.products.length; i++) {
            const product = data.products[i];
            fragrances.innerHTML += `
                <div class="min-w-[270px]">
                <img src="${product.images[0]}" alt="">
                <h1 class="text-[16px] font-medium mt-[16px]">${product.title}</h1>
                <div class="flex items-center gap-[12px]">
                   <h2 class="text-[12px] font-medium text-[#DB4444]">$${product.price}</h2>
                   <h3 class="text-[12px] font-normal line-through text-[#A9A9A9]">$160</h3>
                </div>
                <img src="./images/star.svg" alt="">
                </div>
            `
        }
    })
}

function getGroceries(){
    fetch(API + "/products/category/groceries",{
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    })

    .then((res) => res.json())
    .then((data) => {
        console.log(data);
        for (let i = 0; i < data.products.length; i++) {
            const product = data.products[i];
            groceries.innerHTML += `
                <div class="min-w-[270px]">
                <img src="${product.images[0]}" alt="">
                <h1 class="text-[16px] font-medium mt-[16px]">${product.title}</h1>
                <div class="flex items-center gap-[12px]">
                   <h2 class="text-[12px] font-medium text-[#DB4444]">$${product.price}</h2>
                   <h3 class="text-[12px] font-normal line-through text-[#A9A9A9]">$160</h3>
                </div>
                <img src="./images/star.svg" alt="">
                </div>
            `
        }
    })
}

function getHome(){
    fetch(API + "/products/category/home-decoration",{
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    })

    .then((res) => res.json())
    .then((data) => {
        console.log(data);
        for (let i = 0; i < data.products.length; i++) {
            const product = data.products[i];
            home.innerHTML += `
                <div class="min-w-[270px]">
                <img src="${product.images[0]}" alt="">
                <h1 class="text-[16px] font-medium mt-[16px]">${product.title}</h1>
                <div class="flex items-center gap-[12px]">
                   <h2 class="text-[12px] font-medium text-[#DB4444]">$${product.price}</h2>
                   <h3 class="text-[12px] font-normal line-through text-[#A9A9A9]">$160</h3>
                </div>
                <img src="./images/star.svg" alt="">
                </div>
            `
        }
    })
}

function getKitchen(){
    fetch(API + "/products/category/kitchen-accessories",{
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    })

    .then((res) => res.json())
    .then((data) => {
        console.log(data);
        for (let i = 0; i < data.products.length; i++) {
            const product = data.products[i];
            kitchen.innerHTML += `
                <div class="min-w-[270px]">
                <img src="${product.images[0]}" alt="">
                <h1 class="text-[16px] font-medium mt-[16px]">${product.title}</h1>
                <div class="flex items-center gap-[12px]">
                   <h2 class="text-[12px] font-medium text-[#DB4444]">$${product.price}</h2>
                   <h3 class="text-[12px] font-normal line-through text-[#A9A9A9]">$160</h3>
                </div>
                <img src="./images/star.svg" alt="">
                </div>
            `
        }
    })
}

function getLaptops(){
    fetch(API + "/products/category/laptops",{
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    })

    .then((res) => res.json())
    .then((data) => {
        console.log(data);
        for (let i = 0; i < data.products.length; i++) {
            const product = data.products[i];
            laptops.innerHTML += `
                <div class="min-w-[270px]">
                <img src="${product.images[0]}" alt="">
                <h1 class="text-[16px] font-medium mt-[16px]">${product.title}</h1>
                <div class="flex items-center gap-[12px]">
                   <h2 class="text-[12px] font-medium text-[#DB4444]">$${product.price}</h2>
                   <h3 class="text-[12px] font-normal line-through text-[#A9A9A9]">$160</h3>
                </div>
                <img src="./images/star.svg" alt="">
                </div>
            `
        }
    })
}

function getMens(){
    fetch(API + "/products/category/mens-shirts",{
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    })

    .then((res) => res.json())
    .then((data) => {
        console.log(data);
        for (let i = 0; i < data.products.length; i++) {
            const product = data.products[i];
            mens.innerHTML += `
                <div class="min-w-[270px]">
                <img src="${product.images[0]}" alt="">
                <h1 class="text-[16px] font-medium mt-[16px]">${product.title}</h1>
                <div class="flex items-center gap-[12px]">
                   <h2 class="text-[12px] font-medium text-[#DB4444]">$${product.price}</h2>
                   <h3 class="text-[12px] font-normal line-through text-[#A9A9A9]">$160</h3>
                </div>
                <img src="./images/star.svg" alt="">
                </div>
            `
        }
    })
}

function getShoes(){
    fetch(API + "/products/category/mens-shoes",{
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    })

    .then((res) => res.json())
    .then((data) => {
        console.log(data);
        for (let i = 0; i < data.products.length; i++) {
            const product = data.products[i];
            shoes.innerHTML += `
                <div class="min-w-[270px]">
                <img src="${product.images[0]}" alt="">
                <h1 class="text-[16px] font-medium mt-[16px]">${product.title}</h1>
                <div class="flex items-center gap-[12px]">
                   <h2 class="text-[12px] font-medium text-[#DB4444]">$${product.price}</h2>
                   <h3 class="text-[12px] font-normal line-through text-[#A9A9A9]">$160</h3>
                </div>
                <img src="./images/star.svg" alt="">
                </div>
            `
        }
    })
}

function getWatches(){
    fetch(API + "/products/category/mens-watches",{
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    })

    .then((res) => res.json())
    .then((data) => {
        console.log(data);
        for (let i = 0; i < data.products.length; i++) {
            const product = data.products[i];
            watches.innerHTML += `
                <div class="min-w-[270px]">
                <img src="${product.images[0]}" alt="">
                <h1 class="text-[16px] font-medium mt-[16px]">${product.title}</h1>
                <div class="flex items-center gap-[12px]">
                   <h2 class="text-[12px] font-medium text-[#DB4444]">$${product.price}</h2>
                   <h3 class="text-[12px] font-normal line-through text-[#A9A9A9]">$160</h3>
                </div>
                <img src="./images/star.svg" alt="">
                </div>
            `
        }
    })
}

function getMobile(){
    fetch(API + "/products/category/mobile-accessories",{
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    })

    .then((res) => res.json())
    .then((data) => {
        console.log(data);
        for (let i = 0; i < data.products.length; i++) {
            const product = data.products[i];
            mobile.innerHTML += `
                <div class="min-w-[270px]">
                <img src="${product.images[0]}" alt="">
                <h1 class="text-[16px] font-medium mt-[16px]">${product.title}</h1>
                <div class="flex items-center gap-[12px]">
                   <h2 class="text-[12px] font-medium text-[#DB4444]">$${product.price}</h2>
                   <h3 class="text-[12px] font-normal line-through text-[#A9A9A9]">$160</h3>
                </div>
                <img src="./images/star.svg" alt="">
                </div>
            `
        }
    })
}

function getMotorcycle(){
    fetch(API + "/products/category/motorcycle",{
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    })

    .then((res) => res.json())
    .then((data) => {
        console.log(data);
        for (let i = 0; i < data.products.length; i++) {
            const product = data.products[i];
            motorcycle.innerHTML += `
                <div class="min-w-[270px]">
                <img src="${product.images[0]}" alt="">
                <h1 class="text-[16px] font-medium mt-[16px]">${product.title}</h1>
                <div class="flex items-center gap-[12px]">
                   <h2 class="text-[12px] font-medium text-[#DB4444]">$${product.price}</h2>
                   <h3 class="text-[12px] font-normal line-through text-[#A9A9A9]">$160</h3>
                </div>
                <img src="./images/star.svg" alt="">
                </div>
            `
        }
    })
}

function getSkin(){
    fetch(API + "/products/category/skin-care",{
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    })

    .then((res) => res.json())
    .then((data) => {
        console.log(data);
        for (let i = 0; i < data.products.length; i++) {
            const product = data.products[i];
            skin.innerHTML += `
                <div class="min-w-[270px]">
                <img src="${product.images[0]}" alt="">
                <h1 class="text-[16px] font-medium mt-[16px]">${product.title}</h1>
                <div class="flex items-center gap-[12px]">
                   <h2 class="text-[12px] font-medium text-[#DB4444]">$${product.price}</h2>
                   <h3 class="text-[12px] font-normal line-through text-[#A9A9A9]">$160</h3>
                </div>
                <img src="./images/star.svg" alt="">
                </div>
            `
        }
    })
}

function getSmartphones(){
    fetch(API + "/products/category/smartphones",{
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    })

    .then((res) => res.json())
    .then((data) => {
        console.log(data);
        for (let i = 0; i < data.products.length; i++) {
            const product = data.products[i];
            smartphones.innerHTML += `
                <div class="min-w-[270px]">
                <img src="${product.images[0]}" alt="">
                <h1 class="text-[16px] font-medium mt-[16px]">${product.title}</h1>
                <div class="flex items-center gap-[12px]">
                   <h2 class="text-[12px] font-medium text-[#DB4444]">$${product.price}</h2>
                   <h3 class="text-[12px] font-normal line-through text-[#A9A9A9]">$160</h3>
                </div>
                <img src="./images/star.svg" alt="">
                </div>
            `
        }
    })
}

function getSport(){
    fetch(API + "/products/category/sports-accessories",{
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    })

    .then((res) => res.json())
    .then((data) => {
        console.log(data);
        for (let i = 0; i < data.products.length; i++) {
            const product = data.products[i];
            sport.innerHTML += `
                <div class="min-w-[270px]">
                <img src="${product.images[0]}" alt="">
                <h1 class="text-[16px] font-medium mt-[16px]">${product.title}</h1>
                <div class="flex items-center gap-[12px]">
                   <h2 class="text-[12px] font-medium text-[#DB4444]">$${product.price}</h2>
                   <h3 class="text-[12px] font-normal line-through text-[#A9A9A9]">$160</h3>
                </div>
                <img src="./images/star.svg" alt="">
                </div>
            `
        }
    })
}

function getSunglasses(){
    fetch(API + "/products/category/sunglasses",{
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    })

    .then((res) => res.json())
    .then((data) => {
        console.log(data);
        for (let i = 0; i < data.products.length; i++) {
            const product = data.products[i];
            sunglasses.innerHTML += `
                <div class="min-w-[270px]">
                <img src="${product.images[0]}" alt="">
                <h1 class="text-[16px] font-medium mt-[16px]">${product.title}</h1>
                <div class="flex items-center gap-[12px]">
                   <h2 class="text-[12px] font-medium text-[#DB4444]">$${product.price}</h2>
                   <h3 class="text-[12px] font-normal line-through text-[#A9A9A9]">$160</h3>
                </div>
                <img src="./images/star.svg" alt="">
                </div>
            `
        }
    })
}

function getTablets(){
    fetch(API + "/products/category/tablets",{
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    })

    .then((res) => res.json())
    .then((data) => {
        console.log(data);
        for (let i = 0; i < data.products.length; i++) {
            const product = data.products[i];
            tablet.innerHTML += `
                <div class="min-w-[270px]">
                <img src="${product.images[0]}" alt="">
                <h1 class="text-[16px] font-medium mt-[16px]">${product.title}</h1>
                <div class="flex items-center gap-[12px]">
                   <h2 class="text-[12px] font-medium text-[#DB4444]">$${product.price}</h2>
                   <h3 class="text-[12px] font-normal line-through text-[#A9A9A9]">$160</h3>
                </div>
                <img src="./images/star.svg" alt="">
                </div>
            `
        }
    })
}

function getTops(){
    fetch(API + "/products/category/tops",{
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    })

    .then((res) => res.json())
    .then((data) => {
        console.log(data);
        for (let i = 0; i < data.products.length; i++) {
            const product = data.products[i];
            tops.innerHTML += `
                <div class="min-w-[270px]">
                <img src="${product.images[0]}" alt="">
                <h1 class="text-[16px] font-medium mt-[16px]">${product.title}</h1>
                <div class="flex items-center gap-[12px]">
                   <h2 class="text-[12px] font-medium text-[#DB4444]">$${product.price}</h2>
                   <h3 class="text-[12px] font-normal line-through text-[#A9A9A9]">$160</h3>
                </div>
                <img src="./images/star.svg" alt="">
                </div>
            `
        }
    })
}

function getVehicle(){
    fetch(API + "/products/category/vehicle",{
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    })

    .then((res) => res.json())
    .then((data) => {
        console.log(data);
        for (let i = 0; i < data.products.length; i++) {
            const product = data.products[i];
            vehicle.innerHTML += `
                <div class="min-w-[270px]">
                <img src="${product.images[0]}" alt="">
                <h1 class="text-[16px] font-medium mt-[16px]">${product.title}</h1>
                <div class="flex items-center gap-[12px]">
                   <h2 class="text-[12px] font-medium text-[#DB4444]">$${product.price}</h2>
                   <h3 class="text-[12px] font-normal line-through text-[#A9A9A9]">$160</h3>
                </div>
                <img src="./images/star.svg" alt="">
                </div>
            `
        }
    })
}

function getBags(){
    fetch(API + "/products/category/womens-bags",{
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    })

    .then((res) => res.json())
    .then((data) => {
        console.log(data);
        for (let i = 0; i < data.products.length; i++) {
            const product = data.products[i];
            bags.innerHTML += `
                <div class="min-w-[270px]">
                <img src="${product.images[0]}" alt="">
                <h1 class="text-[16px] font-medium mt-[16px]">${product.title}</h1>
                <div class="flex items-center gap-[12px]">
                   <h2 class="text-[12px] font-medium text-[#DB4444]">$${product.price}</h2>
                   <h3 class="text-[12px] font-normal line-through text-[#A9A9A9]">$160</h3>
                </div>
                <img src="./images/star.svg" alt="">
                </div>
            `
        }
    })
}

function getDresses(){
    fetch(API + "/products/category/womens-dresses",{
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    })

    .then((res) => res.json())
    .then((data) => {
        console.log(data);
        for (let i = 0; i < data.products.length; i++) {
            const product = data.products[i];
            dresses.innerHTML += `
                <div class="min-w-[270px]">
                <img src="${product.images[0]}" alt="">
                <h1 class="text-[16px] font-medium mt-[16px]">${product.title}</h1>
                <div class="flex items-center gap-[12px]">
                   <h2 class="text-[12px] font-medium text-[#DB4444]">$${product.price}</h2>
                   <h3 class="text-[12px] font-normal line-through text-[#A9A9A9]">$160</h3>
                </div>
                <img src="./images/star.svg" alt="">
                </div>
            `
        }
    })
}

function getJewellery(){
    fetch(API + "/products/category/womens-jewellery",{
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    })

    .then((res) => res.json())
    .then((data) => {
        console.log(data);
        for (let i = 0; i < data.products.length; i++) {
            const product = data.products[i];
            jewellery.innerHTML += `
                <div class="min-w-[270px]">
                <img src="${product.images[0]}" alt="">
                <h1 class="text-[16px] font-medium mt-[16px]">${product.title}</h1>
                <div class="flex items-center gap-[12px]">
                   <h2 class="text-[12px] font-medium text-[#DB4444]">$${product.price}</h2>
                   <h3 class="text-[12px] font-normal line-through text-[#A9A9A9]">$160</h3>
                </div>
                <img src="./images/star.svg" alt="">
                </div>
            `
        }
    })
}

function getWomen(){
    fetch(API + "/products/category/womens-shoes",{
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    })

    .then((res) => res.json())
    .then((data) => {
        console.log(data);
        for (let i = 0; i < data.products.length; i++) {
            const product = data.products[i];
            women_shoes.innerHTML += `
                <div class="min-w-[270px]">
                <img src="${product.images[0]}" alt="">
                <h1 class="text-[16px] font-medium mt-[16px]">${product.title}</h1>
                <div class="flex items-center gap-[12px]">
                   <h2 class="text-[12px] font-medium text-[#DB4444]">$${product.price}</h2>
                   <h3 class="text-[12px] font-normal line-through text-[#A9A9A9]">$160</h3>
                </div>
                <img src="./images/star.svg" alt="">
                </div>
            `
        }
    })
}

function getWomenWatches(){
    fetch(API + "/products/category/womens-watches",{
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    })

    .then((res) => res.json())
    .then((data) => {
        console.log(data);
        for (let i = 0; i < data.products.length; i++) {
            const product = data.products[i];
            women_watches.innerHTML += `
                <div class="min-w-[270px]">
                <img src="${product.images[0]}" alt="">
                <h1 class="text-[16px] font-medium mt-[16px]">${product.title}</h1>
                <div class="flex items-center gap-[12px]">
                   <h2 class="text-[12px] font-medium text-[#DB4444]">$${product.price}</h2>
                   <h3 class="text-[12px] font-normal line-through text-[#A9A9A9]">$160</h3>
                </div>
                <img src="./images/star.svg" alt="">
                </div>
            `
        }
    })
}

function init() {
    getCategories();
    getProducts();
    getVehicle();
    getDresses();
    getBags();
    getWomen();
    getWomenWatches()
    getJewellery();
    getSunglasses();
    getLaptops();
    getBeauty();
    getHome();
    getKitchen();
    getGroceries();
    getFragrances();
    getLaptops();
    getMens();
    getShoes();
    getWatches();
    getMobile();
    getMotorcycle();
    getSkin();
    getSport();
    getTablets();
    getSmartphones();
    getTops();
}

init();
//** LOGICAL FUNCTIONS */
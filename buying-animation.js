const phoneToBuyOrange = document.querySelector(".phone-to-buy-orange");
const phoneToBuyGreen = document.querySelector(".phone-to-buy-green");
const buyBtnOrange = document.querySelector(".buy-btn-orange");
const buyBtnGreen = document.querySelector(".buy-btn-green");
const basket = document.querySelector("#basket");
const count = document.querySelector("#count");
const basketOverview = document.querySelector(".basket-overview");
const totSum = document.querySelector(".totsum")
const basketList = document.querySelector(".basket-list")
const closeBasket = document.querySelector(".close-basket");

const keyframesScale = [
    { transform: "scale(1.4)" },
    { transform: "scale(1.0)" },
];

const settings = {
    duration: 500,
    fill: "forwards"
};

let totalSum = 0;

function addToBasket(phone, nameClass) {
    basketList.innerHTML += `
        <li class="bought">
            <p class="${nameClass}">${phone.dataset.name}</p>
            <p>NOK ${phone.dataset.price},-</p>
        </li>
    `;

    count.animate(keyframesScale, settings);
    showBasketOverview();

    totalSum += Number(phone.dataset.price);
    totSum.innerHTML = `Total NOK:<br> ${totalSum},-`;

    count.innerHTML = basketList.children.length;
}

function showBasketOverview() {
    basketOverview.style.animation = "comeDown 1s forwards";
    basketOverview.style.visibility = "visible";
    basketOverview.style.position = "fixed";
}

function hideBasketOverview() {
    basketOverview.style.animation = "getUp 1s forwards";
}

// Skjul handlekurven først når getUp-animasjonen er ferdig, ellers synes den aldri
basketOverview.addEventListener("animationend", (event) => {
    if (event.animationName === "getUp") {
        basketOverview.style.visibility = "hidden";
    }
});

buyBtnOrange.addEventListener("click", () => addToBasket(phoneToBuyOrange, "bought-name-orange"));
buyBtnGreen.addEventListener("click", () => addToBasket(phoneToBuyGreen, "bought-name-green"));
basket.addEventListener("click", showBasketOverview);
closeBasket.addEventListener("click", hideBasketOverview);
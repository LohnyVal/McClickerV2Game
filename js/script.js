let clicks = Number(localStorage.getItem("clicks")) || 0;
let money = Number(localStorage.getItem("money")) || 0;
let autoClicks = Number(localStorage.getItem("autoClicks")) || 0;

let upgradePrice = Number(localStorage.getItem("upgradePrice")) || 120;
let upgradePriceSecond = Number(localStorage.getItem("upgradePriceSecond")) || 300;
let upgradePriceThird = Number(localStorage.getItem("upgradePriceThird")) || 1000;
let upgradePriceFourth = Number(localStorage.getItem("upgradePriceFourth")) || 2000;

let maxClicks = Number(localStorage.getItem("maxClick")) || 120;
let inventoryLevel = Number(localStorage.getItem("inventoryLevel")) || 1;
let inventoryUpgradePrice = Number(localStorage.getItem("upgradeInventoryUpgradeButton")) || 150;
let inventoryUpgradePriceSecound = Number(localStorage.getItem("upgradeInventoryUpgradeButtonSecound")) || 300;
let inventoryUpgradePriceThird= Number(localStorage.getItem("upgradeInventoryUpgradeButtonThird")) || 300;



let moreClick = Number(localStorage.getItem("click-upgrade-price")) || 50;
let moreClick2 = Number(localStorage.getItem("click-upgrade-price-secound")) || 100;
let moreClick3 = Number(localStorage.getItem("click-upgrade-price-third")) || 150;

let clickPower = Number(localStorage.getItem("clickPower")) || 1;





const game = document.getElementById("game");
const sellAmount = 1;

const bodyImage = document.getElementById("bodyImage");
const chokesText = document.getElementById("chokes");
const moneyText = document.getElementById("money");
const burger = document.getElementById("burger");
const mainburger = document.getElementById("mainburger");

const upgradePriceText = document.getElementById("upgrade-price");
const upgradePriceSecondText = document.getElementById("upgrade-price-second");
const upgradePriceThirdText = document.getElementById("upgrade-price-third");

const sellBtn = document.getElementById("sellBtn");

const upgradeBtn = document.getElementById("upgradeButton");
const upgradeBtnSecond = document.getElementById("upgradeButtonSecond");
const upgradeBtnThird = document.getElementById("upgradeButtonThird");

const resetBtn = document.getElementById("resetBtn");

const inventoryUpgradeButton = document.getElementById("inventoryUpgradeButton");
const inventoryUpgradePriceText = document.getElementById("inventory-upgrade-price");
const inventoryUpgradeButtonSecound = document.getElementById("inventoryUpgradeButtonSecound");
const inventoryUpgradePriceTextSecound = document.getElementById("inventory-upgrade-price-secound");
const inventoryUpgradeButtonThird = document.getElementById("inventoryUpgradeButtonThird");
const inventoryUpgradePriceTextThird = document.getElementById("inventory-upgrade-price-third"); 

 
const moreClickButton = document.getElementById("moreClicks");
const moreClickButton2 = document.getElementById("moreClicks2");
const moreClicksButton3 = document.getElementById("moreClicks3");

const moreClickPriceText = document.getElementById("click-upgrade-price");
const moreClickPriceText2 = document.getElementById("click-upgrade-price-secound");
const moreClickPriceText3 = document.getElementById("click-upgrade-price-third");


const popup = document.getElementById("sellChosenChokes");
const closeSell = document.getElementById("closeSell");
const confirmSell = document.getElementById("confirmSell");
const sellInput = document.getElementById("sellInput");

const audioInventoryFull = new Audio("./audio/fail.wav");
audioInventoryFull.volume = 0.5;

const audioClick = new Audio("./audio/clickSoundOfme.mp3");
audioClick.volume = 0.2;

const audioSell = new Audio("./audio/sellSound.mp3");
audioSell.volume = 0.5;

const audioUpgrade = new Audio("./audio/upgradeSound.mp3");
audioUpgrade.volume = 0.5;


const defaultImage = "./img/bodies/bodies014.png";
const pictureChange = [ // Jeg kunne gjort det samme med knappene! Kune lagde et array med objecter som definerte kanppende slik at jeg kunne opdatere og legge til så mange jeg ville uten at jeg manuelt måtte legge inn så mye for hånd. 
  { img: "./img/bodies/bodies013.png" },
  { img: "./img/bodies/bodies012.png" },
  { img: "./img/bodies/bodies011.png" },
  { img: "./img/bodies/bodies010.png" },
  { img: "./img/bodies/bodies009.png" },
  { img: "./img/bodies/bodies008.png" },
  { img: "./img/bodies/bodies007.png" },
  { img: "./img/bodies/bodies006.png" },
  { img: "./img/bodies/bodies005.png" },
  { img: "./img/bodies/bodies004.png" },
  { img: "./img/bodies/bodies003.png" },
  { img: "./img/bodies/bodies002.png" }
];

document.addEventListener("DOMContentLoaded", () => {
  updateUI();
});

document.addEventListener("keydown", (e) => {
  if ((e.code === "Space" || e.code === "Enter") && !e.repeat) {
    e.preventDefault();
    clickAnimation();
    addFallingParts();
    incrementScore();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.code === "Backspace") resetGame();
});

document.addEventListener("keydown", (e) => {
  if (e.code === "KeyS") sellChokes();
});

burger.addEventListener("click", () => {
  clickAnimation();
  addFallingParts();
  incrementScore();
});

upgradeBtn.addEventListener("click", buyUpgrade);
upgradeBtnSecond.addEventListener("click", buyUpgradeSecond);
upgradeBtnThird.addEventListener("click", buyUpgradeThird);
resetBtn.addEventListener("click", resetGame);
inventoryUpgradeButton.addEventListener("click", addInventorySpace);
inventoryUpgradeButtonSecound.addEventListener("click", addInventorySpaceSecound);
inventoryUpgradeButtonThird.addEventListener("click", addInventorySpaceThird);
moreClickButton.addEventListener("click", moreClickUpgrade);
moreClickButton2.addEventListener("click", moreClickUpgrade2);
moreClicksButton3.addEventListener("click", moreClickUpgrade3);


function sellChokes() {
  popup.classList.remove("hidden");
  game.classList.add("blurred");
}

sellBtn.addEventListener("click", () => {
  sellChokes();
});

closeSell.addEventListener("click", () => {
  popup.classList.add("hidden");
  game.classList.remove("blurred");
});

confirmSell.addEventListener("click", () => {
  let amount = Number(sellInput.value);
  if (isNaN(amount) || amount <= 0){
    return;
  } 
  if (amount > clicks){
    amount = Math.floor(clicks);
  } 

  clicks -= amount;
  money += amount * sellAmount;

  audioSell.currentTime = 0;
  audioSell.play();

  sellInput.value = "";
  popup.classList.add("hidden");
  game.classList.remove("blurred");

  save();
  updateUI();
});

function optionButton(xButton) {
  xButton.classList.toggle("change");
  document.querySelector(".showOptions").classList.toggle("visible");
  document.getElementById("mainburger").classList.toggle("hidden");

}

function clickAnimation() {
  burger.style.transform = "scale(1.1)";
  setTimeout(() => {
    burger.style.transform = "scale(1)";
  }, 100);
}

function incrementScore() {
  if (clicks >= maxClicks) {
    audioInventoryFull.currentTime = 0;
    audioInventoryFull.play();
    showSellMessage();
    return;
  }
  clicks += clickPower;

  if(clicks > maxClicks){
    clicks = maxClicks;
  }
  audioClick.currentTime = 0;
  audioClick.play();
  save();
  updateUI();
}


function moreClickUpgrade(){
  if (money < moreClick){
    return;
  }

  money -= moreClick;
  clickPower += 1;

  moreClick = Math.ceil(moreClick * 1.3);

  audioUpgrade.play();
  save();
  updateUI();
}

function moreClickUpgrade2(){
  if (money < moreClick2){
    return;
  
  } 

  money -= moreClick2;
  clickPower += 5;

  moreClick2 = Math.ceil(moreClick2 * 1.3);

  audioUpgrade.play();
  save();
  updateUI();
}

function moreClickUpgrade3(){
  if (money < moreClick3){
    return;
  } 

  money -= moreClick3;
  clickPower += 10;

  moreClick3 = Math.ceil(moreClick3 * 1.3);

  audioUpgrade.play();
  save();
  updateUI();
}

function buyUpgrade() {
  if (money < upgradePrice){
    return;
  } 
  money -= upgradePrice;
  autoClicks++;
  upgradePrice = Math.ceil(upgradePrice * 1.3);
  audioUpgrade.play();
  save();
  updateUI();
}

function buyUpgradeSecond() {
  if (money < upgradePriceSecond){
    return;
  } 
  money -= upgradePriceSecond;
  autoClicks += 5;
  upgradePriceSecond = Math.ceil(upgradePriceSecond * 1.3);
  audioUpgrade.play();
  save();
  updateUI();
}

function buyUpgradeThird() {
  if (money < upgradePriceThird){
    return;
  } 
  money -= upgradePriceThird;
  autoClicks += 20;
  upgradePriceThird = Math.ceil(upgradePriceThird * 1.3);
  audioUpgrade.play();
  save();
  updateUI();
}

function buyUpgradeFourth() {
  if (money < upgradePriceFourth){
    return;
  } 
  money -= upgradePriceFourth;
  autoClicks += 40;
  upgradePriceFourth = Math.ceil(upgradePriceFourth * 1.3);
  audioUpgrade.play();
  save();
  updateUI();
}

function addInventorySpace() {
  if (money < inventoryUpgradePrice){
    return;
  } 
  money -= inventoryUpgradePrice;
  inventoryLevel++;
  maxClicks += 10;
  inventoryUpgradePrice = Math.ceil(inventoryUpgradePrice * 1.2);
  audioUpgrade.play();
  save();
  updateUI();
}

function addInventorySpaceSecound() {
  if (money < inventoryUpgradePriceSecound){
    return;
  } 
  money -= inventoryUpgradePriceSecound;
  inventoryLevel++;
  maxClicks += 20;
  inventoryUpgradePriceSecound = Math.ceil(inventoryUpgradePriceSecound * 1.2);
  audioUpgrade.play();
  save();
  updateUI();
}


function addInventorySpaceThird(){
  if (money < inventoryUpgradePriceThird){
    return;
  } 
  money -= inventoryUpgradePriceThird;
  inventoryLevel++;
  maxClicks += 30;
  inventoryUpgradePriceThird = Math.ceil(inventoryUpgradePriceThird * 1.2);
  audioUpgrade.play();
  save();
  updateUI();
}

function resetGame() {
  clicks = 0;
  clickPower = 1;
  money = 0;
  autoClicks = 0;
  upgradePrice = 120;
  upgradePriceSecond = 300;
  upgradePriceThird = 1000;
  upgradePriceFourth = 2000;
  inventoryLevel = 1;
  inventoryUpgradePrice = 150;
  inventoryUpgradePriceSecound = 300;
  inventoryUpgradePriceThird = 300;
  maxClicks = 120;
  moreClick = 50;
  moreClick2 = 100;
  moreClick3 = 150;

  removeSellMessage();  
  save();
  updateUI();
}

function updateBodyImage() {
  if (clicks === 0) {
    bodyImage.src = defaultImage;
    return;
  }
  const bodies = Math.min(Math.floor((clicks / maxClicks) * pictureChange.length), pictureChange.length - 1);
  bodyImage.src = pictureChange[bodies].img;
}

function showSellMessage() {
  if (document.querySelector(".sellMessage")){
    return;
  }
  const message = document.createElement("p");
  message.className = "sellMessage";
  message.textContent = "Inventory full! Sell your chokes!";
  mainburger.appendChild(message);
}

function removeSellMessage() {
  const message = document.querySelector(".sellMessage");
  if (message) message.remove();
}

function updateUI() {
  chokesText.textContent = `Chokes: ${clicks.toFixed(0)} / ${maxClicks} (x ${clickPower})`;
  moneyText.textContent = `Money: ${money.toFixed(0)}$`;
  upgradePriceText.textContent = upgradePrice;
  upgradePriceSecondText.textContent = upgradePriceSecond;
  upgradePriceThirdText.textContent = upgradePriceThird;
  inventoryUpgradePriceText.textContent = inventoryUpgradePrice;
  inventoryUpgradePriceTextSecound.textContent = inventoryUpgradePriceSecound;
  moreClickPriceText.textContent = moreClick;
  moreClickPriceText2.textContent = moreClick2;
  moreClickPriceText3.textContent = moreClick3;

  updateBodyImage();

  if (clicks >= maxClicks) {
    burger.style.pointerEvents = "none";
    burger.style.opacity = 0.6;
    burger.style.filter = "grayscale(100%)";
    showSellMessage();
  } else {
    burger.style.pointerEvents = "auto";
    burger.style.opacity = 1;
    burger.style.filter = "none";
    removeSellMessage();
  }

  upgradeBtn.style.opacity = money >= upgradePrice ? "1" : "0.4";
  upgradeBtnSecond.style.opacity = money >= upgradePriceSecond ? "1" : "0.4";
  upgradeBtnThird.style.opacity = money >= upgradePriceThird ? "1" : "0.4";
  inventoryUpgradeButton.style.opacity = money >= inventoryUpgradePrice ? "1" : "0.4";
  inventoryUpgradeButtonSecound.style.opacity = money >= inventoryUpgradePriceSecound ? "1" : "0.4";
  moreClickButton.style.opacity = money >= moreClick ? "1" : "0.4";
  moreClickButton2.style.opacity = money >= moreClick2 ? "1" : "0.4";
  moreClicksButton3.style.opacity = money >= moreClick3 ? "1" : "0.4";
  inventoryUpgradeButtonThird.style.opacity = money >= inventoryUpgradePriceThird ? "1" : "0.4";
}

let lastTime = performance.now();

function gameLoop(currentTime) {
  const deltaTime = (currentTime - lastTime) / 1000;
  lastTime = currentTime;

  if (autoClicks > 0 && clicks < maxClicks) {
    clicks += autoClicks * deltaTime;
    if (clicks > maxClicks) clicks = maxClicks;
    save();
    updateUI();
  }

  requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);

function addFallingParts() {
  const mainDiv = document.getElementById("main");
  const fallingParts = [
    "./img/leg.png",
    "./img/eye.png",
    "./img/arm.png"
  ];

  const randomFallingImage = fallingParts[Math.floor(Math.random() * fallingParts.length)];
  const img = document.createElement("img");
  img.src = randomFallingImage;
  img.style.width = "50px";
  img.style.position = "absolute";
  img.style.pointerEvents = "none";

  const mainWidth = mainDiv.clientWidth;
  const randomXAxis = Math.floor(Math.random() * (mainWidth - 50));
  img.style.left = randomXAxis + "px";

  let yAxsis = -150;
  let rotation = 0;
  const speed = 5;

  const rotationSpeed = Math.random() * 5 - 2.5;

  img.style.top = yAxsis + "px";
  mainDiv.appendChild(img);

  const fallInterval = setInterval(() => {
    yAxsis += speed;
    rotation += rotationSpeed;
    img.style.top = yAxsis + "px";
    img.style.transform = `rotate(${rotation}deg)`;
    img.style.filter = "blur(2px)";

    if (yAxsis > mainDiv.clientHeight) {
      clearInterval(fallInterval);
      img.remove();
    }
  }, 16);
}

function updateTitleOfDocument() {
  document.title = `Chokes ${clicks.toFixed()}`;
}

setInterval(updateTitleOfDocument, 200);

function save() {
  localStorage.setItem("clicks", clicks);
  localStorage.setItem("money", money);
  localStorage.setItem("autoClicks", autoClicks);
  localStorage.setItem("upgradePrice", upgradePrice);
  localStorage.setItem("upgradePriceSecond", upgradePriceSecond);
  localStorage.setItem("upgradePriceThird", upgradePriceThird);
  localStorage.setItem("upgradePriceFourth", upgradePriceFourth);
  localStorage.setItem("inventoryLevel", inventoryLevel);
  localStorage.setItem("inventoryUpgradePrice", inventoryUpgradePrice);
  localStorage.setItem("inventoryUpgradePriceSecound", inventoryUpgradePriceSecound);
  localStorage.setItem("inventoryUpgradePriceThird", inventoryUpgradePriceThird);
  localStorage.setItem("maxClick", maxClicks);
  localStorage.setItem("clickPower", clickPower);
  localStorage.setItem("click-upgrade-price", moreClick);
  localStorage.setItem("click-upgrade-price-secound", moreClick2);
  localStorage.setItem("click-upgrade-price-third", moreClick3);
}

updateUI();
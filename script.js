"use strict";

const titleElement = document.querySelector(".title");
const buttonsContainer = document.querySelector(".buttons");
const yesButton = document.querySelector(".btn--yes");
const noButton = document.querySelector(".btn--no");
const catImg = document.querySelector(".cat-img");

const MAX_IMAGES = 5;

const TELEGRAM_BOT_TOKEN = "8874431555:AAERNvN4boeuc7OdkangQemUzMeFIzRKE68";
const TELEGRAM_CHAT_ID = "1663825293";

let play = true;
let noCount = 0;

yesButton.addEventListener("click", handleYesClick);

noButton.addEventListener("click", function () {
  if (play) {
    noCount++;
    const imageIndex = Math.min(noCount, MAX_IMAGES);
    changeImage(imageIndex+1);
    resizeYesButton();
    updateNoButtonText();
    if (noCount === MAX_IMAGES) {
      play = false;
    }
  }
});

function handleYesClick() {
  titleElement.innerHTML = "Anh hứa hongg làm Thu buồn nữa đouuu :3, Anh đang đợi dưới nhà rôi em ạ";
  buttonsContainer.classList.add("hidden");
  changeImage("yes");
  notifyTelegram("Thu đã bấm Em chấp nhận 🎉");
}

function notifyTelegram(text) {
  fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text }),
  }).catch((err) => console.error("Telegram notify failed:", err));
}

function resizeYesButton() {
  const computedStyle = window.getComputedStyle(yesButton);
  const fontSize = parseFloat(computedStyle.getPropertyValue("font-size"));
  const newFontSize = fontSize * 1.6;

  yesButton.style.fontSize = `${newFontSize}px`;
}

function generateMessage(noCount) {
  const messages = [
    "Không Bao Giờ",
    "Anh bicc lỗi rồi ạa",
    "Mong Thu tha lỗi choo anhh :((",
    "Anhh saii rồi , anhh đáng trách ạ",
    "Thu đừng giận anhh nữa nhé",
    "Thu giận anh, anh buồn quá",
  ];

  const messageIndex = Math.min(noCount, messages.length - 1);
  return messages[messageIndex];
}

function changeImage(image) {
  catImg.src = `img/Thu${image}.jpeg`;
}

function updateNoButtonText() {
  noButton.innerHTML = generateMessage(noCount);
}

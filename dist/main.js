"use strict";
// String enum містить три допустимі кольори фону сторінки.
var PageColor;
(function (PageColor) {
    PageColor["LightGray"] = "lightgray";
    PageColor["LightBlue"] = "lightblue";
    PageColor["LightGreen"] = "lightgreen";
})(PageColor || (PageColor = {}));
// Типізовані змінні з даними користувача.
let userName = "";
let userAge = 0;
let userHobby = "";
let hobbyExperience = 0;
// Отримуємо HTML-елементи та одразу перевіряємо, що вони існують.
function getRequiredElement(selector) {
    const element = document.querySelector(selector);
    if (!element) {
        throw new Error(`Не вдалося знайти HTML-елемент: ${selector}`);
    }
    return element;
}
const greetingForm = getRequiredElement("#greeting-form");
const greetingButton = getRequiredElement("#greet-button");
const nameInput = getRequiredElement("#user-name");
const ageInput = getRequiredElement("#user-age");
const hobbyInput = getRequiredElement("#user-hobby");
const experienceInput = getRequiredElement("#hobby-experience");
const colorSelect = getRequiredElement("#page-color");
const resultDiv = getRequiredElement("#result");
/** Формує привітання з урахуванням даних користувача та досвіду в хобі. */
function createGreeting(name, age, hobby, experience) {
    let experienceMessage;
    if (experience > 5) {
        experienceMessage = `Вау, ти справжній експерт у ${hobby}!`;
    }
    else if (experience >= 1 && experience <= 5) {
        experienceMessage = `Чудово, ти вже маєш досвід у ${hobby}.`;
    }
    else {
        experienceMessage = "Все попереду! Починати нове хобі — це цікаво.";
    }
    return `Привіт, ${name}! Тобі ${age} років. Твоє хобі — ${hobby}. ${experienceMessage}`;
}
/** Застосовує колір, вибраний у select. */
function applySelectedColor() {
    const selectedColor = colorSelect.value;
    const availableColors = Object.values(PageColor);
    if (availableColors.includes(selectedColor)) {
        document.body.style.backgroundColor = selectedColor;
    }
}
/** Виводить привітання та всі значення рядкового Enum у div. */
function renderResult(message) {
    const greetingParagraph = document.createElement("p");
    greetingParagraph.className = "greeting-message";
    greetingParagraph.textContent = message;
    const enumHeading = document.createElement("h3");
    enumHeading.textContent = "Усі значення Enum PageColor:";
    const enumList = document.createElement("ul");
    enumList.className = "enum-list";
    // Для рядкового Enum Object.values() повертає саме значення без зворотних ключів.
    Object.values(PageColor).forEach((color) => {
        const listItem = document.createElement("li");
        listItem.textContent = color;
        enumList.appendChild(listItem);
    });
    resultDiv.replaceChildren(greetingParagraph, enumHeading, enumList);
}
// Обробник натискання кнопки: зчитуємо дані, формуємо повідомлення та змінюємо фон.
greetingButton.addEventListener("click", () => {
    if (!greetingForm.reportValidity()) {
        return;
    }
    userName = nameInput.value.trim();
    userAge = ageInput.valueAsNumber;
    userHobby = hobbyInput.value.trim();
    hobbyExperience = experienceInput.valueAsNumber;
    if (!userName || !userHobby || !Number.isFinite(userAge) || !Number.isFinite(hobbyExperience)) {
        return;
    }
    const greeting = createGreeting(userName, userAge, userHobby, hobbyExperience);
    renderResult(greeting);
    applySelectedColor();
});
colorSelect.addEventListener("change", applySelectedColor);
applySelectedColor();

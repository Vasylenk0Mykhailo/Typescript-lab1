// String enum містить три допустимі кольори фону сторінки.
enum PageColor {
  LightGray = "lightgray",
  LightBlue = "lightblue",
  LightGreen = "lightgreen",
}

// Типізовані змінні з даними користувача.
let userName: string = "";
let userAge: number = 0;
let userHobby: string = "";
let hobbyExperience: number = 0;

// Отримуємо HTML-елементи та одразу перевіряємо, що вони існують.
function getRequiredElement<T extends HTMLElement>(selector: string): T {
  const element = document.querySelector<T>(selector);

  if (!element) {
    throw new Error(`Не вдалося знайти HTML-елемент: ${selector}`);
  }

  return element;
}

const greetingForm = getRequiredElement<HTMLFormElement>("#greeting-form");
const greetingButton = getRequiredElement<HTMLButtonElement>("#greet-button");
const nameInput = getRequiredElement<HTMLInputElement>("#user-name");
const ageInput = getRequiredElement<HTMLInputElement>("#user-age");
const hobbyInput = getRequiredElement<HTMLInputElement>("#user-hobby");
const experienceInput = getRequiredElement<HTMLInputElement>("#hobby-experience");
const colorSelect = getRequiredElement<HTMLSelectElement>("#page-color");
const resultDiv = getRequiredElement<HTMLDivElement>("#result");

/** Формує привітання з урахуванням даних користувача та досвіду в хобі. */
function createGreeting(
  name: string,
  age: number,
  hobby: string,
  experience: number,
): string {
  let experienceMessage: string;

  if (experience > 5) {
    experienceMessage = `Вау, ти справжній експерт у ${hobby}!`;
  } else if (experience >= 1 && experience <= 5) {
    experienceMessage = `Чудово, ти вже маєш досвід у ${hobby}.`;
  } else {
    experienceMessage = "Все попереду! Починати нове хобі — це цікаво.";
  }

  return `Привіт, ${name}! Тобі ${age} років. Твоє хобі — ${hobby}. ${experienceMessage}`;
}

/** Застосовує колір, вибраний у select. */
function applySelectedColor(): void {
  const selectedColor = colorSelect.value;
  const availableColors = Object.values(PageColor);

  if (availableColors.includes(selectedColor as PageColor)) {
    document.body.style.backgroundColor = selectedColor;
  }
}

/** Виводить привітання та всі значення рядкового Enum у div. */
function renderResult(message: string): void {
  const greetingParagraph = document.createElement("p");
  greetingParagraph.className = "greeting-message";
  greetingParagraph.textContent = message;

  const enumHeading = document.createElement("h3");
  enumHeading.textContent = "Усі значення Enum PageColor:";

  const enumList = document.createElement("ul");
  enumList.className = "enum-list";

  // Для рядкового Enum Object.values() повертає саме значення без зворотних ключів.
  Object.values(PageColor).forEach((color: string) => {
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

// Додатково застосовуємо колір одразу після його зміни в select.
colorSelect.addEventListener("change", applySelectedColor);

// Встановлюємо початковий колір відповідно до вибраного значення.
applySelectedColor();

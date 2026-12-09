const studentName = "Бек";
const profession = "Ai engineer";
const city = "Кочкор";
const biog = "Hello I am a professional photographer";
const main_proj = "Siri";
const isstudent = true;

function setText(selector, value) {
    document.querySelectorAll(selector).forEach(element => {
        element.textContent = value;
    });
}
const projects = [

  {
    id: 1,
    title: "Кофейня «Зерно»",
    description: "Одностраничный сайт кофейни с меню, картой и формой бронирования столика.",
    category: "landing",
    technologies: ["HTML", "CSS"],
    rating: 4,
    year: 2023,
    image: "images/landing-coffee.jpg",
  },
  {
    id: 2,
    title: "Фитнес-студия Pulse",
    description: "Промо-страница студии с расписанием тренировок и анимированными блоками.",
    category: "landing",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 5,
    year: 2024,
    image: "images/landing-fitness.jpg",
  },
  {
    id: 3,
    title: "Онлайн-курс по фотографии",
    description: "Лендинг курса с программой, отзывами учеников и таймером до старта.",
    category: "landing",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 3,
    year: 2022,
    image: "images/landing-photo.jpg",
  },
  {
    id: 4,
    title: "Конференция DevDays",
    description: "Сайт IT-конференции со спикерами, программой и регистрацией участников.",
    category: "landing",
    technologies: ["HTML", "CSS"],
    rating: 4,
    year: 2025,
    image: "images/landing-conference.jpg",
  },


  {
    id: 5,
    title: "Магазин кроссовок StepUp",
    description: "Каталог с фильтрами по размеру и бренду, корзина и оформление заказа.",
    category: "shop",
    technologies: ["HTML", "CSS", "JavaScript", "React"],
    rating: 5,
    year: 2024,
    image: "images/shop-sneakers.jpg",
  },
  {
    id: 6,
    title: "Цветочная лавка Bloom",
    description: "Интернет-магазин букетов с выбором даты доставки и открытки.",
    category: "shop",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 4,
    year: 2023,
    image: "images/shop-flowers.jpg",
  },
  {
    id: 7,
    title: "Книжный «Страница»",
    description: "Магазин книг с поиском, рейтингами и списком избранного.",
    category: "shop",
    technologies: ["HTML", "CSS", "JavaScript", "React"],
    rating: 3,
    year: 2022,
    image: "images/shop-books.jpg",
  },
  {
    id: 8,
    title: "Эко-товары GreenBox",
    description: "Магазин натуральной косметики с подпиской на ежемесячные наборы.",
    category: "shop",
    technologies: ["HTML", "CSS", "React"],
    rating: 4,
    year: 2025,
    image: "images/shop-eco.jpg",
  },


  {
    id: 9,
    title: "Трекер привычек HabitFlow",
    description: "Приложение для отслеживания привычек со статистикой и сериями дней.",
    category: "app",
    technologies: ["HTML", "CSS", "JavaScript", "React"],
    rating: 5,
    year: 2025,
    image: "images/app-habits.jpg",
  },
  {
    id: 10,
    title: "Погода Skycast",
    description: "Прогноз погоды по геолокации с почасовым графиком и прогнозом на неделю.",
    category: "app",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 4,
    year: 2023,
    image: "images/app-weather.jpg",
  },
  {
    id: 11,
    title: "Менеджер задач TaskBoard",
    description: "Канбан-доска с перетаскиванием карточек и сохранением в localStorage.",
    category: "app",
    technologies: ["HTML", "CSS", "JavaScript", "React"],
    rating: 5,
    year: 2024,
    image: "images/app-tasks.jpg",
  },
  {
    id: 12,
    title: "Калькулятор расходов Budgetly",
    description: "Учёт доходов и расходов по категориям с диаграммами и экспортом.",
    category: "app",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 2,
    year: 2022,
    image: "images/app-budget.jpg",
  },
];

const age = 20;
const ended_proj = 4;
const new_proj = 3;
const study_month = 2;
const average = ended_proj / study_month;
let projectsCount = ended_proj + new_proj;
let experience = 8;
let level = "";
let isager = age >= 18 ? "Совершеннолетний" : "Несовершеннолетний";
let canjun = age >= 18 && experience > 6 && projectsCount >= 3 ? "Может претендовать на Junior" : "Не может претендовать на Junior";

let projstat = true;

let projectstatus = projstat ? "Завершен" : "Незавершен"

let userrole = "student";
let baseprice = 15000;
let isregistered = "Зарегистрирован";
let userage = 19;
let skidka = 0;

let dostup = isregistered == "Зарегистрирован" && userage >= 18;

document.querySelectorAll("#projectstatus, .projectstatus").forEach(element => {
    element.textContent = projectstatus
});
document.querySelectorAll("#average, .average").forEach(element => {
    element.textContent = average
});

document.querySelectorAll("#dostup, .dostup").forEach(element => {
    element.textContent = dostup
});

const select = document.querySelector('#projectType')
const buttonn = document.querySelector('#checkbtn')

if (select && buttonn) {
    buttonn.addEventListener('click', () => {
        const type = select.value;

        switch (type) {
            case 'web':
                document.querySelectorAll("#projectCategory, .projectCategory").forEach(element => {
                    element.textContent = "Web-site"
                });
                document.querySelectorAll("#resultdescr, .resultdescr").forEach(element => {
                    element.textContent = "Пример сайта"
                });
                break;
            case 'mobile':
                document.querySelectorAll("#projectCategory, .projectCategory").forEach(element => {
                    element.textContent = "Mobile-app"
                });
                document.querySelectorAll("#resultdescr, .resultdescr").forEach(element => {
                    element.textContent = "Пример приложения"
                });
                break;
            case 'game':
                document.querySelectorAll("#projectCategory, .projectCategory").forEach(element => {
                    element.textContent = "Game"
                });
                document.querySelectorAll("#resultdescr, .resultdescr").forEach(element => {
                    element.textContent = "Пример игры"
                });
                break;
            case 'design':
                document.querySelectorAll("#projectCategory, .projectCategory").forEach(element => {
                    element.textContent = "Design"
                });
                document.querySelectorAll("#resultdescr, .resultdescr").forEach(element => {
                    element.textContent = "Пример дизайны"
                });
                break;
            default:
                document.querySelectorAll("#projectCategory, .projectCategory").forEach(element => {
                    element.textContent = "Error"
                });
                document.querySelectorAll("#resultdescr, .resultdescr").forEach(element => {
                    element.textContent = "Ошибка на ИИ"
                });
                break
        }
    });
}

if (userrole == "student" && isregistered == "Зарегистрирован" && userage >= 18) {
    newprice = baseprice * 0.7
    percent = 30 + "%";
    skidka = baseprice - newprice;
}
else if (userrole == "teacher" && isregistered == "Зарегистрирован" && userage >= 18) {
    newprice = baseprice * 0.8
    percent = 20 + "%";
    skidka = baseprice - newprice;
}
else if (userrole == "guest" && isregistered == "Зарегистрирован" && userage >= 18) {
    newprice = baseprice
    percent = 0 + "%";
    skidka = 0;
}
else {
    newprice = "Вы не зарегистрированы"

}

document.querySelectorAll("#baseprice, .baseprice").forEach(element => {
    element.textContent = baseprice
});

document.querySelectorAll("#newprice, .newprice").forEach(element => {
    element.textContent = newprice
});

document.querySelectorAll("#skidka, .skidka").forEach(element => {
    element.textContent = skidka
});

if (projectsCount == 0) {
    level = "Нет проектов";
}
else if (projectsCount == 1 || projectsCount == 2) {
    level = "Новичок";
}
else if (projectsCount >= 3 && projectsCount <= 5) {
    level = "Начинающий разработчик";
}
else if (projectsCount >= 6 && projectsCount <= 10) {
    level = "Продвинутый разработчик";
}
else if (projectsCount >= 11) {
    level = "Опытный разработчик";
}
else {
    level = "Не определён/было введено неправильное значение";
}

const developer = {
    name: studentName,
    profession: profession,
    age: age,
    projects: projectsCount,
    study_month: study_month,
    skills: ["HTML", "CSS", "JavaScript", "Git", "Figma"],
    contacts: {
        email: "zakasati@gmail.com",
        phone: "+996 999 517 438",
        city: city
    }
};

developer.skills.push("React");

developer.services = [
    { icon: "◈", value: "website", title: "Лендинги", description: "Современные одностраничные сайты с понятной структурой." },
    { icon: "▦", value: "responsive", title: "Адаптивная вёрстка", description: "Аккуратные интерфейсы для телефона, планшета и компьютера." },
    { icon: "⌘", value: "interactive", title: "Интерактивность", description: "Кнопки, формы и динамические элементы — скоро на JavaScript." }
];
developer.services.push({ icon: "✦", value: "seo", title: "SEO-оптимизация", description: "Повышение видимости сайта в поисковых системах." });

document.querySelectorAll("#student-name, .studentName").forEach(element => {
    element.textContent = developer.name;
})

setText("#profession", developer.profession);

document.querySelectorAll("#stat-experience, .level").forEach(element => {
    element.textContent = level;
});

document.querySelectorAll("#experience, .experience").forEach(element => {
    element.textContent = experience;
});

document.querySelectorAll("#canjun, .canjun").forEach(element => {
    element.textContent = canjun;
});

document.querySelectorAll("#isager, .isager").forEach(element => {
    element.textContent = isager;
});

document.querySelectorAll("#projectsCount, .projectsCount").forEach(element => {
    element.textContent = developer.projects;
});

document.querySelectorAll("#city, .city").forEach(element => {
    element.textContent = developer.contacts.city;
});
setText("#biog", biog);

document.querySelectorAll("#isstudent, .isstudent").forEach(element => {
    element.textContent = isstudent;
});

document.querySelectorAll("#age, .age").forEach(element => {
    element.textContent = developer.age;
});

document.querySelectorAll("#phone, .phone").forEach(element => {
    element.textContent = developer.contacts.phone;
});

document.querySelectorAll("#email, .email").forEach(element => {
    element.textContent = developer.contacts.email;
});
document.querySelectorAll("#stat-projects, .all_projects").forEach(element => {
    element.textContent = projectsCount;
});

setText("#ended_proj", ended_proj);

setText("#new_proj", new_proj);

developer.study_month = 7;

setText("#study_month", developer.study_month);

function createSkillTags(skill) {
    const span = document.createElement("span");
    span.classList.add("skill");
    span.textContent = skill;
    return span;
}

function renderSkills(skills) {
    const skillsList = document.querySelector("#skills-list");
    if (!skillsList) return;

    skillsList.replaceChildren();
    for (let i = 0; i < skills.length; i++) {
        const skillTag = createSkillTags(skills[i]);
        skillsList.appendChild(skillTag);
    }
}

function createServiceCard(service, index) {
    const article = document.createElement("div");
    article.classList.add("card");

    const icon = document.createElement("div");
    const cardNumber = document.createElement("span");
    const title = document.createElement("h3");
    const description = document.createElement("p");
    const arrow = document.createElement("span");

    icon.classList.add("icon");
    icon.textContent = service.icon;

    cardNumber.classList.add("card-number");
    cardNumber.textContent = String(index + 1).padStart(2, "0");

    title.textContent = service.title;
    description.textContent = service.description;

    arrow.classList.add("span-card-arrow");
    arrow.textContent = "→";

    article.append(icon);
    article.append(cardNumber);
    article.append(title);
    article.append(description);
    article.append(arrow);

    // Задание 14. Кнопка «Заказать»: значение услуги храним в data-service,
    // оно совпадает с value одного из <option> в форме
    const orderButton = document.createElement("button");
    orderButton.type = "button";
    orderButton.classList.add("service-order");
    orderButton.dataset.service = service.value;
    orderButton.textContent = "Заказать";
    orderButton.addEventListener("click", () => orderService(orderButton.dataset.service));
    article.append(orderButton);

    return article;
}

function renderServices(services) {
    const servicesList = document.querySelector("#services-lists");
    if (!servicesList) return;

    servicesList.replaceChildren();
    for (let i = 0; i < services.length; i++) {
        const serviceCard = createServiceCard(services[i], i);
        servicesList.appendChild(serviceCard);
    }
}

renderSkills(developer.skills);
developer.services[0].title = "Веб-сайты";
renderServices(developer.services);

const themeToggleButton = document.querySelector("#theme-toggle");
const savedTheme = localStorage.getItem("theme");
const isDarkThemeSaved = savedTheme === "dark";
document.body.classList.toggle("dark-theme", isDarkThemeSaved);

if (themeToggleButton) {
    themeToggleButton.setAttribute("aria-pressed", String(isDarkThemeSaved));
    themeToggleButton.addEventListener("click", () => {
        const isDarkTheme = document.body.classList.toggle("dark-theme");
        themeToggleButton.setAttribute("aria-pressed", String(isDarkTheme));
        localStorage.setItem("theme", isDarkTheme ? "dark" : "light");
    });
}

const faqQuestions = document.querySelectorAll(".landing-faq-list .faq-item");
const questions = document.querySelectorAll(".faq-question");
questions.forEach(btn => {
    btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        const answer = document.getElementById(btn.getAttribute("aria-controls"));
        const isOpen = item.classList.contains("active");

        questions.forEach(other => {
            const otherItem = other.closest(".faq-item");
            const otherAnswer = document.getElementById(other.getAttribute("aria-controls"));
            otherItem.classList.remove("active");
            other.setAttribute("aria-expanded", "false");
            otherAnswer.hidden = true;
            other.querySelector(".faq-icon").textContent = "+";
        });

        if (!isOpen) {
            item.classList.add("active");
            btn.setAttribute("aria-expanded", "true");
            answer.hidden = false;
            btn.querySelector(".faq-icon").textContent = "−";
        }
    });
});

const reviews = [
    {
        text: "«Аккуратный адаптивный сайт и приятный интерфейс. Отличная учебная работа!»",
        author: "Садыр Ж.",
        avatar: "АМ",
        note: "Учебный отзыв (вымышленный)",
        rating: 5
    },
    {
        text: "«Понятная структура и хорошая работа на экране телефона.»",
        author: "Дональд Т.",
        avatar: "ТК",
        note: "Учебный отзыв (вымышленный)",
        rating: 5
    },
    {
        text: "«Видно, как проект развивается ужасно.»",
        author: "Стив Д.",
        avatar: "МА",
        note: "Учебный отзыв (вымышленный)",
        rating: 2
    }
];

let currentIndex = 0;
const reviewText = document.querySelector("#review-text");
const reviewAuthor = document.querySelector("#review-author");
const reviewAvatar = document.querySelector("#review-avatar");
const reviewNote = document.querySelector("#review-note");
const reviewStars = document.querySelector("#review-stars");
const reviewCounter = document.querySelector("#review-counter");
const previousReviewButton = document.querySelector("#review-previous");
const nextReviewButton = document.querySelector("#review-next");

function renderSlide() {
    if (!reviewText || !reviewAuthor || !reviewAvatar || !reviewNote || !reviewStars || !reviewCounter) return;

    const review = reviews[currentIndex];
    reviewText.textContent = review.text;
    reviewAuthor.textContent = review.author;
    reviewAvatar.textContent = review.avatar;
    reviewNote.textContent = review.note;
    reviewStars.textContent = "★".repeat(review.rating);
    reviewStars.setAttribute("aria-label", `Рейтинг: ${review.rating} из 5`);
    reviewCounter.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${String(reviews.length).padStart(2, "0")}`;
}

function nextSlide() {
    currentIndex = (currentIndex + 1) % reviews.length;
    renderSlide();
}

function prevSlide() {
    currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
    renderSlide();
}

previousReviewButton?.addEventListener("click", prevSlide);
nextReviewButton?.addEventListener("click", nextSlide);

renderSlide();

// map создаёт НОВЫЙ массив; исходные объекты не меняются.
const projectTitles = projects.map(project => project.title);
console.log("Задание 04 — названия:", projectTitles);
console.log("Только строки:", projectTitles.every(title => typeof title === "string"));
console.log("Длина совпадает:", projectTitles.length === projects.length);

const foundProject = projects.find(project => project.id === 5);
console.log("Задание 05 — найден по id 5:", foundProject);

const missingProject = projects.find(project => project.id === 999);
console.log("Задание 05 — id 999:", missingProject); // undefined

// find возвращает undefined, если ничего не нашёл.
// У undefined нет свойств: missingProject.title вызовет TypeError
// и остановит весь остальной скрипт. Поэтому сначала проверяем результат.
if (missingProject) {
    console.log(missingProject.title);
} else {
    console.log("Проект с id 999 не найден");
}

const hasReact = projects.some(project => project.technologies.includes("React"));
const hasVue = projects.some(project => project.technologies.includes("Vue"));
console.log("Задание 06 — есть React:", hasReact); // true
console.log("Задание 06 — есть Vue:", hasVue);     // false

function createProjectCard(project) {
    const article = document.createElement("article");
    article.classList.add("project-card");

    const img = document.createElement("img");
    img.classList.add("project-card-image");
    img.src = project.image;
    img.alt = project.title;
    img.loading = "lazy";
    
    const body = document.createElement("div");
    body.classList.add("project-card-body");

    const title = document.createElement("h3");
    title.classList.add("project-card-title");
    title.textContent = project.title;

    const description = document.createElement("p");
    description.classList.add("project-card-description");
    description.textContent = project.description;

    const tags = document.createElement("ul");
    tags.classList.add("project-card-tags");
    project.technologies.forEach(technology => {
        const tag = document.createElement("li");
        tag.classList.add("project-card-tag");
        tag.textContent = technology;
        tags.appendChild(tag);
    });

    const meta = document.createElement("div");
    meta.classList.add("project-card-meta");

    const rating = document.createElement("span");
    rating.classList.add("project-card-rating");
    rating.textContent = "★".repeat(project.rating) + "☆".repeat(5 - project.rating);
    rating.setAttribute("aria-label", `Рейтинг: ${project.rating} из 5`);

    const year = document.createElement("span");
    year.classList.add("project-card-year");
    year.textContent = project.year;

    meta.appendChild(rating);
    meta.appendChild(year);

    body.appendChild(title);
    body.appendChild(description);
    body.appendChild(tags);
    body.appendChild(meta);

    article.appendChild(img);
    article.appendChild(body);
    return article;
}

const projectsList = document.querySelector("#projects-list");

function renderProjects(projects, limit = 4) {
    if (!projectsList) return;

    projectsList.textContent = ""; // очистка — повторный вызов не дублирует карточки
    projects.slice(0, limit).forEach(project => {
        projectsList.appendChild(createProjectCard(project));
    });
}

function filterProjects(projects, category = "all") {
    if (category === "all") return projects;
    return projects.filter(project => project.category === category);
}

function filterByTechnology(projects, technology = "all") {
    if (technology === "all") return projects;
    return projects.filter(project => project.technologies.includes(technology));
}

function searchProjects(projects, query = "") {
    if (query === "") return projects;
    const lowerQuery = query.toLowerCase();
    return projects.filter(project =>
        project.title.toLowerCase().includes(lowerQuery) ||
        project.description.toLowerCase().includes(lowerQuery) ||
        project.technologies.some(tech => tech.toLowerCase().includes(lowerQuery))
    );
}

function sortProjects(projects, sortBy = "default") {
    const copy = [...projects]; // копия — исходный массив не переставляется

    switch (sortBy) {
        case "title-asc":
            return copy.sort((a, b) => a.title.localeCompare(b.title, "ru"));
        case "title-desc":
            return copy.sort((a, b) => b.title.localeCompare(a.title, "ru"));
        case "rating-desc":
            return copy.sort((a, b) => b.rating - a.rating);
        case "year-desc":
            return copy.sort((a, b) => b.year - a.year);
        default:
            return copy;
    }
}

let category = "all";
let technology = "all";
let sortBy = "default";
let limit = 4;
let query = "";

const counter = document.querySelector("#count");

function updateCounter(count) {
    if (!counter) return;

    const shown = Math.min(count, limit);
    counter.textContent = `Найдено ${count} из ${projects.length} · показано ${shown}`;
}

const emptyState = document.querySelector("#empty-state");
const showMoreButton = document.querySelector("#show-more");

function updateEmptyState(projects) {
    const isEmpty = projects.length === 0;

    if (emptyState) emptyState.hidden = !isEmpty;
    if (showMoreButton) showMoreButton.hidden = limit >= projects.length;
    projectsList?.classList.toggle("is-empty", isEmpty);
}

function updateProjects() {
    // Порядок по заданию 05: поиск → категория → технология → сортировка
    const bySearch = searchProjects(projects, query);
    const byCategory = filterProjects(bySearch, category);
    const byTechnology = filterByTechnology(byCategory, technology);
    const sorted = sortProjects(byTechnology, sortBy);

    renderProjects(sorted, limit);
    updateCounter(sorted.length);
    updateEmptyState(sorted);
}

function showMore() {
    limit += 4;
    updateProjects();
}

const categoryButtons = document.querySelectorAll(".projects-categories .category");
const techSelect = document.querySelector("#tech");
const sortSelect = document.querySelector("#sort");

categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
        category = button.dataset.category;

        categoryButtons.forEach(btn => {
            const isActive = btn === button;
            btn.classList.toggle("active", isActive);
            btn.setAttribute("aria-pressed", String(isActive));
        });

        limit = 4;
        updateProjects();
    });
});

techSelect?.addEventListener("change", () => {
    technology = techSelect.value;
    limit = 4;
    updateProjects();
});

sortSelect?.addEventListener("change", () => {
    sortBy = sortSelect.value;
    limit = 4;
    updateProjects();
});

showMoreButton?.addEventListener("click", showMore);

// Задание 02 — поле поиска
const searchInput = document.querySelector("#project-search");
const searchClearButton = document.querySelector("#search-clear");

searchInput?.addEventListener("input", () => {
    // trim() убирает пробелы по краям, чтобы "  кофе " искало "кофе"
    query = searchInput.value.trim();
    limit = 4;
    updateProjects();
});

searchClearButton?.addEventListener("click", () => {
    // Присваивание value не вызывает событие input,
    // поэтому обновляем список вручную
    searchInput.value = "";
    query = "";
    limit = 4;
    updateProjects();
    searchInput.focus();
});

// Начальный вызов — после подключения событий
updateProjects();


// ======================================================
// Форма обратной связи (задания 07–12)
// ======================================================

const contactForm = document.querySelector("#contact-form");

const nameInput = document.querySelector("#contact-name");
const nameError = document.querySelector("#contact-name-error");
const emailInput = document.querySelector("#contact-email");
const emailError = document.querySelector("#contact-email-error");
const phoneInput = document.querySelector("#contact-phone");
const phoneError = document.querySelector("#contact-phone-error");
const serviceSelect = document.querySelector("#contact-service");
const serviceError = document.querySelector("#contact-service-error");
const messageInput = document.querySelector("#contact-message");
const messageError = document.querySelector("#contact-message-error");
const messageCounter = document.querySelector("#contact-message-counter");
const consentInput = document.querySelector("#contact-consent");
const consentError = document.querySelector("#contact-consent-error");

// Как в теории: \p{L} — любая буква любого языка (флаг u), слова через пробел или дефис
const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;
// Что-то@что-то.что-то, без пробелов
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// +996 и ровно девять цифр
const phoneRe = /^\+996\d{9}$/;

// Показывает ошибку под полем (или убирает её) и возвращает true/false.
// Пустое сообщение = поле заполнено верно.
function showResult(input, errorElement, message) {
    const field = input.closest(".form-field");
    const isValid = message === "";

    errorElement.textContent = message;
    field.classList.toggle("is-invalid", !isValid);
    field.classList.toggle("is-valid", isValid);
    input.setAttribute("aria-invalid", String(!isValid));

    return isValid;
}

// Задание 08
function validateName() {
    const name = nameInput.value.trim();
    let message = "";

    if (name.length === 0) {
        message = "Введите имя";
    } else if (name.length < 2 || name.length > 50) {
        message = "Имя должно содержать от 2 до 50 символов";
    } else if (!nameRe.test(name)) {
        message = "Только буквы, пробел или дефис";
    }

    return showResult(nameInput, nameError, message);
}

// Задание 09
function validateEmail() {
    const valid = emailRe.test(emailInput.value.trim());
    return showResult(emailInput, emailError,
        valid ? "" : "Введите корректный email");
}

// Задание 10
function validatePhone() {
    // Убираем пробелы, скобки и дефисы: "+996 (700) 123-456" → "+996700123456"
    const phone = phoneInput.value.trim().replace(/[\s()-]/g, "");
    const valid = phoneRe.test(phone);
    return showResult(phoneInput, phoneError,
        valid ? "" : "Формат: +996 и 9 цифр, например +996 (700) 123-456");
}

// Задание 12
function validateService() {
    const valid = serviceSelect.value !== "";
    return showResult(serviceSelect, serviceError,
        valid ? "" : "Выберите услугу");
}

function validateMessage() {
    const length = messageInput.value.trim().length;
    return showResult(messageInput, messageError,
        length >= 10 && length <= 500 ? "" : "Сообщение должно содержать от 10 до 500 символов");
}

function validateConsent() {
    return showResult(consentInput, consentError,
        consentInput.checked ? "" : "Нужно согласие на обработку данных");
}

// Задание 11. Маска телефона
// Достаём национальную часть номера (до 9 цифр, без кода 996)
function getPhoneDigits(value) {
    let digits = value.replace(/\D/g, ""); // \D — всё, что не цифра

    // Код страны отрезаем, если он введён (+996...) или вставлен полный номер 996XXXXXXXXX
    const hasPrefix = value.trim().startsWith("+996");
    const isFullNumber = digits.startsWith("996") && digits.length > 9;
    if (hasPrefix || isFullNumber) {
        digits = digits.slice(3);
    }

    return digits.slice(0, 9); // не больше девяти цифр
}

function formatPhone(digits) {
    let result = digits ? `+996 (${digits.slice(0, 3)}` : "";
    if (digits.length > 3) result += `) ${digits.slice(3, 6)}`;
    if (digits.length > 6) result += `-${digits.slice(6, 9)}`;
    return result;
}

let previousPhoneDigits = "";

phoneInput?.addEventListener("input", (event) => {
    let digits = getPhoneDigits(phoneInput.value);

    // Backspace стёр разделитель ")", " " или "-", а цифр осталось столько же.
    // Без этой проверки маска вернула бы разделитель обратно и удаление «застряло» бы.
    if (event.inputType === "deleteContentBackward" && digits === previousPhoneDigits) {
        digits = digits.slice(0, -1);
    }

    phoneInput.value = formatPhone(digits); // пустые digits → пустое поле
    previousPhoneDigits = digits;
});

// Задание 12. Счётчик символов сообщения
function updateMessageCounter() {
    messageCounter.textContent = `${messageInput.value.length} / 500`;
}

messageInput?.addEventListener("input", updateMessageCounter);

const formStatus = document.querySelector("#contact-form-status");

// Убирает зелёные/красные рамки и тексты ошибок со всех полей
function clearFormState() {
    contactForm.querySelectorAll(".form-field").forEach(field => {
        field.classList.remove("is-valid", "is-invalid");
    });
    contactForm.querySelectorAll(".form-error").forEach(error => {
        error.textContent = "";
    });
    contactForm.querySelectorAll("[aria-invalid]").forEach(input => {
        input.removeAttribute("aria-invalid");
    });
}

function showFormStatus(message) {
    formStatus.textContent = message;
    formStatus.classList.add("is-success");
    formStatus.hidden = message === "";
}

// Задания 07 и 13. Один обработчик отправки
contactForm?.addEventListener("submit", (event) => {
    event.preventDefault(); // не перезагружать страницу

    // Каждую проверку вызываем ОТДЕЛЬНО — так выполнятся все шесть
    // и все ошибки будут видны одновременно
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPhoneValid = validatePhone();
    const isServiceValid = validateService();
    const isMessageValid = validateMessage();
    const isConsentValid = validateConsent();

    // И только теперь объединяем результаты через &&
    const isFormValid = isNameValid && isEmailValid && isPhoneValid &&
        isServiceValid && isMessageValid && isConsentValid;

    if (!isFormValid) {
        showFormStatus(""); // прячем старое подтверждение, если было
        // Форму НЕ очищаем — пользователь исправит только ошибки.
        // Курсор — в первое поле с ошибкой
        contactForm.querySelector('[aria-invalid="true"]')?.focus();
        return;
    }

    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);

    // Неотмеченный checkbox в FormData не попадает вовсе,
    // отмеченный приходит строкой "on". Приводим к понятному true/false.
    data.consent = consentInput.checked;

    console.log("Данные формы:", data);

    // Локальное подтверждение — без отправки на сервер
    const serviceName = serviceSelect.selectedOptions[0].textContent;
    showFormStatus(`Спасибо, ${data.name.trim()}! Заявка на «${serviceName}» принята.`);

    // Очистка после успеха
    contactForm.reset();       // значения всех полей → исходные
    clearFormState();          // reset() не трогает наши классы и тексты ошибок
    updateMessageCounter();    // reset() не вызывает input → счётчик обновляем сами
    previousPhoneDigits = "";  // память маски телефона тоже сбрасываем
});

// Задание 14. Связь карточек услуг с формой
function orderService(serviceValue) {
    serviceSelect.value = serviceValue;

    // Если под списком уже висела ошибка «Выберите услугу» — убираем её
    if (serviceSelect.closest(".form-field").classList.contains("is-invalid")) {
        validateService();
    }


    

    contactForm.scrollIntoView({ behavior: "smooth", block: "start" });
    // preventScroll: фокус не должен «дёрнуть» страницу и прервать плавную прокрутку
    nameInput.focus({ preventScroll: true });
}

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
    { icon: "◈", title: "Лендинги", description: "Современные одностраничные сайты с понятной структурой." },
    { icon: "▦", title: "Адаптивная вёрстка", description: "Аккуратные интерфейсы для телефона, планшета и компьютера." },
    { icon: "⌘", title: "Интерактивность", description: "Кнопки, формы и динамические элементы — скоро на JavaScript." }
];
developer.services.push({ icon: "✦", title: "SEO-оптимизация", description: "Повышение видимости сайта в поисковых системах." });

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
const locations = [
  {
    id: "mall",
    name: "Tashkent City Mall",
    description: "Zamonaviy va chiroyli muhit",
    photos: [
      "https://www.afisha.uz/uploads/media/2024/03/0c2c08e8fceef4655d74ef0711d8d538_m.jpg",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-1554475525353259280/original/62a0070e-e7c7-41c4-84b6-6194ec6dd348.jpeg?im_w=720",
      "https://commons.wikimedia.org/wiki/Special:FilePath/Tashkent_City_Mall_(inside).jpg?width=1400",
      "https://www.afisha.uz/uploads/media/2024/03/0c2c08e8fceef4655d74ef0711d8d538_m.jpg"
    ]
  },
  {
    id: "seoul",
    name: "Seoul Mun",
    description: "Shinam va yoqimli joy",
    photos: [
      "https://www.afisha.uz/uploads/media/2024/03/3b4a24767fc904624f96a6035d4ffc42_lf.jpg",
      "https://ak-d.tripcdn.com/images/1mi3s424x99h5pku1816B_Q90.jpg?proc=source%2Ftrip",
      "https://img.truvvle.com/?src=aHR0cHM6Ly9maWxlcy5wZWFrZC5jb20vZmlsZS9wZWFrZC1oaXZlL3J1c3NpYS1idGMvMjN4VW9Ic0VKSEZSVTF4azZ4RXc0ZTJ0Z0IyZjNrRFlZTERmb1JYRHlMRE5SYzI3NWVlSzZYQlVRZTYxdkJnYTZzVW1YLmpwZw&width=2000",
      "https://www.afisha.uz/uploads/media/2024/03/3b4a24767fc904624f96a6035d4ffc42_lf.jpg"
    ]
  },
  {
    id: "tower",
    name: "Toshkent teleminorasi",
    description: "Shahar manzarasi va go‘zal muhit",
    photos: [
      "https://img.pac.ru/landmarks/520219/big/7B57F70EC0A880146177484B90CB87F2.jpg",
      "https://cs12.pikabu.ru/post_img/big/2022/06/05/1/1654383684179928749.jpg",
      "https://commons.wikimedia.org/wiki/Special:FilePath/Tashkent_TV_Tower_181.jpg?width=1400",
      "https://commons.wikimedia.org/wiki/Special:FilePath/Tashkent_Tv_tower_in_night2.jpg?width=1400"
    ]
  },
  {
    id: "botanical",
    name: "Botanika bog‘i",
    description: "Tabiat qo‘ynida sokin sayr",
    photos: [
      "https://uzreport.news/fotobank/image/e6ee89189cd80bab3b4deb3c5e6f82b4.jpeg",
      "https://www.afisha.uz/uploads/media/2018/09/0694336_m.png",
      "https://storage.buzb.uz/image/2023/10/7/2b22d1ad-f6fc-4b20-8ce6-a10039594109Botanicheskiy-sad-Tashkenta.jpg",
      "https://uzreport.news/fotobank/image/e6ee89189cd80bab3b4deb3c5e6f82b4.jpeg"
    ]
  },
  {
    id: "special",
    name: "Maxsus joy",
    description: "Magic City — Yangi yil archasi",
    photos: [
      "https://www.afisha.uz/uploads/media/2025/12/3ef07b9a9fb98744be15ced0087462b5.jpg",
      "https://uz.fergana.agency/siteapi/media/images/ba9f2eb0-d592-44d3-9199-1bcdcad77791.jpeg",
      "https://www.afisha.uz/uploads/media/2022/12/bd56420d3ffa068cf5a8c188ccda41df_l.jpg",
      "https://www.afisha.uz/uploads/media/2023/12/a8c69ecfecee1651c4f7155e0ee21ce0.jpg"
    ]
  }
];

const screens = document.querySelectorAll(".screen");

const elements = {
  questionScreen: document.getElementById("questionScreen"),
  locationScreen: document.getElementById("locationScreen"),
  galleryScreen: document.getElementById("galleryScreen"),
  calendarScreen: document.getElementById("calendarScreen"),
  timeScreen: document.getElementById("timeScreen"),
  finalScreen: document.getElementById("finalScreen"),

  locationGrid: document.getElementById("locationGrid"),
  galleryGrid: document.getElementById("galleryGrid"),
  galleryTitle: document.getElementById("galleryTitle"),

  yesButton: document.getElementById("yesButton"),
  noButton: document.getElementById("noButton"),
  likePlaceButton: document.getElementById("likePlaceButton"),
  changePlaceButton: document.getElementById("changePlaceButton"),

  prevMonth: document.getElementById("prevMonth"),
  nextMonth: document.getElementById("nextMonth"),
  monthLabel: document.getElementById("monthLabel"),
  calendarDays: document.getElementById("calendarDays"),
  selectedDate: document.getElementById("selectedDate"),
  dateContinue: document.getElementById("dateContinue"),

  timeDateLabel: document.getElementById("timeDateLabel"),
  customTime: document.getElementById("customTime"),
  confirmButton: document.getElementById("confirmButton"),
  cancelButton: document.getElementById("cancelButton"),

  confirmationDetails: document.getElementById("confirmationDetails"),
  restartButton: document.getElementById("restartButton"),
  finalNote: document.getElementById("finalNote"),

  lightbox: document.getElementById("lightbox"),
  lightboxImage: document.getElementById("lightboxImage"),
  lightboxDismiss: document.getElementById("lightboxDismiss")
};

let selectedLocation = null;
let selectedDate = null;
let selectedTime = null;

const today = new Date();
today.setHours(0, 0, 0, 0);

let calendarMonth = new Date(today.getFullYear(), today.getMonth(), 1);

const monthNames = [
  "Yanvar", "Fevral", "Mart", "Aprel",
  "May", "Iyun", "Iyul", "Avgust",
  "Sentabr", "Oktabr", "Noyabr", "Dekabr"
];

function showScreen(target) {
  const screenEl = typeof target === "string" ? document.getElementById(target) : target;
  if (!screenEl) return;

  screens.forEach(item => item.classList.remove("active"));
  screenEl.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function createDecorations() {
  const container = document.getElementById("decorations");
  container.innerHTML = "";
  const symbols = ["♡", "✦", "✧", "❀"];

  for (let i = 0; i < 24; i++) {
    const item = document.createElement("span");
    item.className = "floating-decoration";
    item.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    item.style.left = Math.random() * 98 + "%";
    item.style.fontSize = (13 + Math.random() * 15) + "px";
    item.style.animationDuration = (8 + Math.random() * 11) + "s";
    item.style.animationDelay = (-Math.random() * 15) + "s";
    container.appendChild(item);
  }
}

function safeImage(img) {
  img.onerror = function () {
    this.onerror = null;
    this.src = "data:image/svg+xml;charset=UTF-8," +
      encodeURIComponent(`
        <svg xmlns="http://www.w3.org/2000/svg" width="600" height="400">
          <defs>
            <linearGradient id="g">
              <stop stop-color="#f8dce7"/>
              <stop offset="1" stop-color="#f4eaf0"/>
            </linearGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#g)"/>
          <text x="50%" y="48%" text-anchor="middle"
            fill="#bd7893" font-size="28">♡</text>
          <text x="50%" y="60%" text-anchor="middle"
            fill="#967e89" font-size="17">Rasm yuklanmadi</text>
        </svg>
      `);
  };
}

function renderLocations() {
  elements.locationGrid.innerHTML = "";

  locations.forEach(location => {
    const card = document.createElement("button");
    card.className = "location-card";
    card.type = "button";

    const image = document.createElement("img");
    image.src = location.photos[0];
    image.alt = location.name;
    image.loading = "lazy";
    safeImage(image);

    const title = document.createElement("span");
    title.textContent = location.name;

    card.append(image, title);

    card.addEventListener("click", () => {
      selectedLocation = location;
      renderGallery();
      showScreen(elements.galleryScreen);
    });

    elements.locationGrid.appendChild(card);
  });
}

function renderGallery() {
  elements.galleryTitle.textContent = selectedLocation.name;
  elements.galleryGrid.innerHTML = "";

  selectedLocation.photos.forEach((photo, index) => {
    const button = document.createElement("button");
    button.className = "gallery-item";
    button.type = "button";

    const image = document.createElement("img");
    image.src = photo;
    image.alt = selectedLocation.name + " rasmi " + (index + 1);
    image.loading = "lazy";
    safeImage(image);

    button.appendChild(image);

    button.addEventListener("click", () => {
      elements.lightboxImage.src = photo;
      elements.lightbox.classList.add("open");
    });

    elements.galleryGrid.appendChild(button);
  });
}

function closeLightbox() {
  elements.lightbox.classList.remove("open");
  elements.lightboxImage.src = "";
}

elements.lightboxDismiss.addEventListener("click", closeLightbox);

elements.lightbox.addEventListener("click", event => {
  if (event.target === elements.lightbox) {
    closeLightbox();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeLightbox();
});

function formatDate(date) {
  return date.toLocaleDateString("uz-UZ", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}

function renderCalendar() {
  elements.monthLabel.textContent =
    monthNames[calendarMonth.getMonth()] + " " + calendarMonth.getFullYear();

  elements.calendarDays.innerHTML = "";

  const year = calendarMonth.getFullYear();
  const month = calendarMonth.getMonth();

  const firstDay = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const offset = (firstDay.getDay() + 6) % 7;

  for (let i = 0; i < offset; i++) {
    const empty = document.createElement("span");
    elements.calendarDays.appendChild(empty);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    date.setHours(0, 0, 0, 0);

    const button = document.createElement("button");
    button.className = "calendar-day";
    button.type = "button";
    button.textContent = day;

    if (date < today) {
      button.disabled = true;
    }

    if (
      selectedDate &&
      date.getTime() === selectedDate.getTime()
    ) {
      button.classList.add("selected");
    }

    button.addEventListener("click", () => {
      selectedDate = date;
      elements.selectedDate.textContent = formatDate(date);
      elements.dateContinue.disabled = false;
      renderCalendar();
    });

    elements.calendarDays.appendChild(button);
  }
}

function resetTimeSelection() {
  selectedTime = null;
  elements.customTime.value = "";
  elements.confirmButton.disabled = true;

  document.querySelectorAll(".time-chip").forEach(button => {
    button.classList.remove("selected");
  });
}

elements.yesButton.addEventListener("click", () => {
  showScreen(elements.locationScreen);
});

let dodgeX = 0;
let dodgeY = 0;

function moveNoButton(event) {
  if (event) event.preventDefault();

  const stepX = (Math.random() > 0.5 ? 1 : -1) * (55 + Math.random() * 65);
  const stepY = (Math.random() > 0.5 ? 1 : -1) * (35 + Math.random() * 55);

  const maxBoundX = Math.max(95, window.innerWidth * 0.22);
  const maxBoundY = 105;

  dodgeX = Math.max(-maxBoundX, Math.min(maxBoundX, dodgeX + stepX));
  dodgeY = Math.max(-maxBoundY, Math.min(maxBoundY, dodgeY + stepY));

  elements.noButton.style.position = "relative";
  elements.noButton.style.transform = `translate(${dodgeX}px, ${dodgeY}px)`;
}

elements.noButton.addEventListener("pointerenter", moveNoButton);
elements.noButton.addEventListener("pointerdown", moveNoButton);
elements.noButton.addEventListener("touchstart", moveNoButton, { passive: false });
elements.noButton.addEventListener("click", moveNoButton);

const buttonGroup = elements.noButton.parentElement;
buttonGroup.addEventListener("pointermove", event => {
  if (!elements.questionScreen.classList.contains("active")) return;

  const rect = elements.noButton.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const distance = Math.hypot(event.clientX - centerX, event.clientY - centerY);

  if (distance < 52) {
    moveNoButton();
  }
});

document.getElementById("backToQuestion").addEventListener("click", () => {
  showScreen(elements.questionScreen);
});

elements.likePlaceButton.addEventListener("click", () => {
  selectedDate = null;
  elements.dateContinue.disabled = true;
  elements.selectedDate.textContent = "Sana tanlanmagan";

  calendarMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  renderCalendar();
  showScreen(elements.calendarScreen);
});

elements.changePlaceButton.addEventListener("click", () => {
  showScreen(elements.locationScreen);
});

document.getElementById("backToGallery").addEventListener("click", () => {
  showScreen(elements.galleryScreen);
});

elements.prevMonth.addEventListener("click", () => {
  const previous = new Date(
    calendarMonth.getFullYear(),
    calendarMonth.getMonth() - 1,
    1
  );

  const currentMonth = new Date(today.getFullYear(), today.getMonth(), 1);

  if (previous >= currentMonth) {
    calendarMonth = previous;
    renderCalendar();
  }
});

elements.nextMonth.addEventListener("click", () => {
  calendarMonth = new Date(
    calendarMonth.getFullYear(),
    calendarMonth.getMonth() + 1,
    1
  );
  renderCalendar();
});

elements.dateContinue.addEventListener("click", () => {
  if (!selectedDate) return;

  resetTimeSelection();
  elements.timeDateLabel.textContent = formatDate(selectedDate);
  showScreen(elements.timeScreen);
});

document.querySelectorAll(".time-chip").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".time-chip").forEach(item => {
      item.classList.remove("selected");
    });

    button.classList.add("selected");
    selectedTime = button.dataset.time;
    elements.customTime.value = "";
    elements.confirmButton.disabled = false;
  });
});

elements.customTime.addEventListener("input", () => {
  document.querySelectorAll(".time-chip").forEach(item => {
    item.classList.remove("selected");
  });

  selectedTime = elements.customTime.value || null;
  elements.confirmButton.disabled = !selectedTime;
});

elements.cancelButton.addEventListener("click", () => {
  showScreen(elements.calendarScreen);
});

function confirmationRow(icon, label, value) {
  const row = document.createElement("div");
  row.className = "confirmation-row";

  const iconBox = document.createElement("div");
  iconBox.className = "confirmation-icon";
  iconBox.textContent = icon;

  const content = document.createElement("div");

  const labelElement = document.createElement("span");
  labelElement.className = "confirmation-label";
  labelElement.textContent = label;

  const valueElement = document.createElement("span");
  valueElement.className = "confirmation-value";
  valueElement.textContent = value;

  content.append(labelElement, valueElement);
  row.append(iconBox, content);

  return row;
}

elements.confirmButton.addEventListener("click", () => {
  if (!selectedLocation || !selectedDate || !selectedTime) return;

  elements.confirmationDetails.innerHTML = "";

  elements.confirmationDetails.append(
    confirmationRow("♡", "Tanlangan joy", selectedLocation.name),
    confirmationRow("▦", "Uchrashuv kuni", formatDate(selectedDate)),
    confirmationRow("◷", "Uchrashuv vaqti", selectedTime)
  );

  elements.restartButton.disabled = false;
  elements.restartButton.textContent = "Tasdiqlash ♡";
  elements.finalNote.textContent = "Chiroyli xotiralar sari...";

  showScreen(elements.finalScreen);
});

elements.restartButton.addEventListener("click", () => {
  elements.restartButton.textContent = "Tasdiqlandi ✓";
  elements.restartButton.disabled = true;
  elements.finalNote.textContent = "Rejangiz tasdiqlandi ♡";
});

createDecorations();
renderLocations();
renderCalendar();
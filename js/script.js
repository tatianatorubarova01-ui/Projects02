document.addEventListener("DOMContentLoaded", () => {
  // 1. Обработка формы заявки + защита от спам-ботов (Honeypot)
  const leadForm = document.getElementById("leadForm");
  if (leadForm) {
    leadForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const honeypot = document.getElementById("honeypot");
      if (honeypot && honeypot.value !== "") {
        return; // Блокируем спам-бота
      }
      const status = document.getElementById("formStatus");
      if (status) {
        status.style.display = "block";
      }
      this.reset();
    });
  }

  // 2. Живой счётчик "Рекомендую адвоката"
  const recBtn = document.getElementById("recommendBtn");
  const recCount = document.getElementById("recommendCount");
  if (recBtn && recCount) {
    let count = parseInt(localStorage.getItem("advokat_likes"), 10) || 48;
    let isLiked = localStorage.getItem("advokat_liked") === "true";

    recCount.textContent = count;
    if (isLiked) {
      recBtn.classList.add("is-liked");
      recBtn.setAttribute("aria-pressed", "true");
    }

    recBtn.addEventListener("click", () => {
      isLiked = !isLiked;
      count = isLiked ? count + 1 : count - 1;
      recCount.textContent = count;
      recBtn.classList.toggle("is-liked", isLiked);
      recBtn.setAttribute("aria-pressed", String(isLiked));
      localStorage.setItem("advokat_likes", count);
      localStorage.setItem("advokat_liked", isLiked);
    });
  }

  // 3. Безопасное добавление нового отзыва (защита от XSS через textContent)
  const addReviewForm = document.getElementById("addReviewForm");
  const reviewsList = document.getElementById("reviewsList");
  if (addReviewForm && reviewsList) {
    addReviewForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const author = document.getElementById("reviewAuthor").value.trim();
      const stars = document.getElementById("reviewRating").value;
      const text = document.getElementById("reviewText").value.trim();

      if (!author || !text) return;

      const card = document.createElement("article");
      card.className = "review-card";

      const topDiv = document.createElement("div");
      topDiv.className = "review-card__top";

      const authorSpan = document.createElement("span");
      authorSpan.className = "review-card__author";
      authorSpan.textContent = author;

      const starsSpan = document.createElement("span");
      starsSpan.className = "review-card__stars";
      starsSpan.textContent = stars;

      const textP = document.createElement("p");
      textP.className = "review-card__text";
      textP.textContent = text;

      const dateSpan = document.createElement("span");
      dateSpan.className = "review-card__date";
      dateSpan.textContent = "Щойно";

      topDiv.append(authorSpan, starsSpan);
      card.append(topDiv, textP, dateSpan);
      reviewsList.prepend(card);

      this.reset();
    });
  }
});

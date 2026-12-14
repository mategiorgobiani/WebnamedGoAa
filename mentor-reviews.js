
const reviewForm = document.getElementById("reviewForm");
const reviewsContainer = document.getElementById("reviewsContainer");
const reviewMessage = document.getElementById("reviewMessage");

function getReviews() {
    return JSON.parse(localStorage.getItem("goaReviews")) || [];
}

function displayReviews() {
    const reviews = getReviews();

    reviewsContainer.replaceChildren();

    if (reviews.length === 0) {
        const empty = document.createElement("p");
        empty.textContent = "ჯერ შეფასებები არ არის. იყავი პირველი!";
        reviewsContainer.appendChild(empty);
        return;
    }

    reviews.slice().reverse().forEach(review => {
        const card = document.createElement("div");
        card.className = "review-item";

        const mentor = document.createElement("h3");
        mentor.textContent = "მენტორი: " + review.mentor;

        const author = document.createElement("p");
        author.textContent = "მოსწავლე: " + review.student;

        const stars = document.createElement("div");
        stars.className = "stars";
        stars.textContent = "★".repeat(review.rating) +
            "☆".repeat(5 - review.rating);

        const comment = document.createElement("p");
        comment.textContent = review.comment;

        const date = document.createElement("div");
        date.className = "review-date";
        date.textContent = review.date;

        card.append(mentor, author, stars, comment, date);
        reviewsContainer.appendChild(card);
    });
}

reviewForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const student = document.getElementById("studentName").value.trim();
    const mentor = document.getElementById("mentorName").value.trim();
    const rating = Number(document.getElementById("rating").value);
    const comment = document.getElementById("reviewText").value.trim();

    if (!student || !mentor || !comment || rating < 1 || rating > 5) {
        reviewMessage.textContent = "გთხოვ, ყველა ველი სწორად შეავსე!";
        return;
    }

    const reviews = getReviews();

    reviews.push({
        student,
        mentor,
        rating,
        comment,
        date: new Date().toLocaleDateString("ka-GE")
    });

    localStorage.setItem("goaReviews", JSON.stringify(reviews));

    reviewForm.reset();

    reviewMessage.textContent = "შეფასება წარმატებით დაემატა! 💚";

    displayReviews();
});

displayReviews();

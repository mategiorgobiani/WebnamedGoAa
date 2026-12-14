
const SUPABASE_URL = "https://swgrybzwzpsinwhbllrt.supabase.co";

const SUPABASE_KEY = "sb_publishable_ysyzunM0sk5RIaNIDByEVA__VCqwIEg";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

const reviewForm = document.getElementById("reviewForm");
const reviewsContainer = document.getElementById("reviewsContainer");
const reviewMessage = document.getElementById("reviewMessage");

async function displayReviews() {
    reviewsContainer.textContent = "შეფასებები იტვირთება...";

    const { data, error } = await supabaseClient
        .from("mentor_reviews")
        .select("*")
        .order("created_at", { ascending: false });

    if (error) {
        console.error(error);
        reviewsContainer.textContent = "შეფასებების ჩატვირთვა ვერ მოხერხდა.";
        return;
    }

    reviewsContainer.replaceChildren();

    if (!data || data.length === 0) {
        reviewsContainer.textContent = "ჯერ შეფასებები არ არის. იყავი პირველი!";
        return;
    }

    data.forEach(review => {
        const card = document.createElement("div");
        card.className = "review-item";

        const mentor = document.createElement("h3");
        mentor.textContent = "მენტორი: " + review.mentor;

        const author = document.createElement("p");
        author.textContent = "მოსწავლე: " + review.student;

        const stars = document.createElement("div");
        stars.className = "stars";
        stars.textContent =
            "★".repeat(review.rating) +
            "☆".repeat(5 - review.rating);

        const comment = document.createElement("p");
        comment.textContent = review.comment;

        const date = document.createElement("div");
        date.className = "review-date";

        date.textContent = new Date(review.created_at)
            .toLocaleDateString("ka-GE");

        card.append(mentor, author, stars, comment, date);
        reviewsContainer.appendChild(card);
    });
}

reviewForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const student = document.getElementById("studentName").value.trim();
    const mentor = document.getElementById("mentorName").value.trim();
    const rating = Number(document.getElementById("rating").value);
    const comment = document.getElementById("reviewText").value.trim();

    if (
        !student ||
        !mentor ||
        !comment ||
        student.length > 40 ||
        mentor.length > 60 ||
        comment.length > 500 ||
        !Number.isInteger(rating) ||
        rating < 1 ||
        rating > 5
    ) {
        reviewMessage.textContent = "გთხოვ, ყველა ველი სწორად შეავსე!";
        return;
    }

    const submitButton = reviewForm.querySelector('button[type="submit"]');

    submitButton.disabled = true;
    reviewMessage.textContent = "შეფასება იგზავნება...";

    const { error } = await supabaseClient
        .from("mentor_reviews")
        .insert([
            {
                student,
                mentor,
                rating,
                comment
            }
        ]);

    submitButton.disabled = false;

    if (error) {
        console.error(error);
        reviewMessage.textContent =
            "შეცდომა! შეფასება ვერ გამოქვეყნდა.";
        return;
    }

    reviewForm.reset();

    reviewMessage.textContent = "შეფასება წარმატებით გამოქვეყნდა! 💚";

    await displayReviews();
});

displayReviews();

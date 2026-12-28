
const form = document.getElementById("appForm");
const successMsg = document.getElementById("successMsg");

function setError(input, message) {
    const field = input.closest(".field");
    field.classList.toggle("invalid", !!message);
    field.querySelector(".error").textContent = message || "";
    return !message;
}

function validate() {
    let ok = true;

    // Validate Name
    const name = form.fullName;
    ok = setError(name, name.value.trim().length < 3
        ? "Enter a valid name (min 3 characters)."
        : "") && ok;

    // Validate Email
    const email = form.email;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    ok = setError(email, !emailPattern.test(email.value.trim())
        ? "Enter a valid email address."
        : "") && ok;

    // Validate Date of Birth
    const dob = form.dob;
    let dobMsg = "";

    if (!dob.value) {
        dobMsg = "Select your date of birth.";
    } else if (new Date(dob.value) > new Date()) {
        dobMsg = "Date cannot be in the future.";
    }

    ok = setError(dob, dobMsg) && ok;

    // Validate Course
    ok = setError(form.course,
        form.course.value ? "" : "Please select an option."
    ) && ok;

    // Validate Resume
    const file = form.resume.files[0];
    let fileMsg = "";

    if (!file) {
        fileMsg = "Upload your resume.";
    } else if (file.type !== "application/pdf") {
        fileMsg = "File must be a PDF.";
    } else if (file.size > 2 * 1024 * 1024) {
        fileMsg = "File must be under 2 MB.";
    }

    ok = setError(form.resume, fileMsg) && ok;

    // Validate Address
    ok = setError(form.address,
        form.address.value.trim().length < 10
            ? "Enter a full address (min 10 characters)."
            : ""
    ) && ok;

    // Validate Declaration
    ok = setError(form.agree,
        form.agree.checked ? "" : "You must accept the declaration."
    ) && ok;

    return ok;
}

// Form Submit Event
form.addEventListener("submit", function(e) {
    e.preventDefault();

    successMsg.textContent = "";

    if (validate()) {
        const data = Object.fromEntries(
            new FormData(form).entries()
        );

        data.resume = form.resume.files[0].name;

        console.log("Form data:", data);

        successMsg.textContent =
            "Application submitted successfully!";

        form.reset();
    }
});

// Form Reset Event
form.addEventListener("reset", function() {
    successMsg.textContent = "";

    document.querySelectorAll(".field").forEach(field => {
        field.classList.remove("invalid");
        field.querySelector(".error").textContent = "";
    });
});

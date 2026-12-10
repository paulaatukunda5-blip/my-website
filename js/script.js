// Contact form check. This only runs on the contact page.
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  const status = document.getElementById("formStatus");

  contactForm.addEventListener("submit", (event) => {
    // Stop the page from reloading
    event.preventDefault();

    if (!contactForm.checkValidity()) {
      status.textContent = "Please fill in every field with a valid email.";
      status.className = "form-status text-danger";
      return;
    }

    const name = document.getElementById("name").value.trim();
    status.textContent = "Thank you, " + name + ". The form works! (Practice only)";
    status.className = "form-status text-success";
    contactForm.reset();
  });
}

// Example starter JavaScript for preventing form submissions when there are invalid fields
(() => {
  "use strict";

  const forms = document.querySelectorAll("form[data-bs-validate]");
  console.log("running script");
  for (const form of forms) {
    console.log("addEventlistener");
    form.addEventListener("submit", (event) => {
      console.log("form submitted");
      if (!form.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
      }
      let isValid = true;
      for (const control of form.elements) {
        if (!control.validity.valid) {
          isValid = false;
        }
        if (control.willValidate)
          control.setAttribute("aria-invalid", String(!control.validity.valid));
      }

      if (isValid) alert("Form Submitted Successfully!");
    });

    // Clear aria-invalid as users correct individual fields
    form.addEventListener("input", (event) => {
      const control = event.target;
      if (control.willValidate && control.hasAttribute("aria-invalid")) {
        control.setAttribute("aria-invalid", String(!control.validity.valid));
      }
    });
  }
})();

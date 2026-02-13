// Animated Counters
const counters = document.querySelectorAll('.counter');
const speed = 200;

counters.forEach(counter => {
  const updateCount = () => {
    const target = +counter.getAttribute('data-target');
    const count = +counter.innerText;
    const increment = target / speed;

    if (count < target) {
      counter.innerText = Math.ceil(count + increment);
      setTimeout(updateCount, 15);
    } else {
      counter.innerText = target + "+";
    }
  };
  updateCount();
});

// WhatsApp Automation
document.getElementById("enquiryForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const course = document.getElementById("course").value;

  const message = `Hello Spectrum Classes,

Admission Enquiry:

Student Name: ${name}
Phone Number: ${phone}
Course Interested In: ${course}

Please share further admission details.`;

  window.open(`https://wa.me/919889065978?text=${encodeURIComponent(message)}`, "_blank");
});
// Animated Counter
document.addEventListener("DOMContentLoaded", function () {
  const counters = document.querySelectorAll('.counter');

  counters.forEach(counter => {
    const updateCount = () => {
      const target = +counter.getAttribute('data-target');
      const count = +counter.innerText.replace('+','');
      const increment = target / 100;

      if (count < target) {
        counter.innerText = Math.ceil(count + increment) + "+";
        setTimeout(updateCount, 20);
      } else {
        counter.innerText = target + "+";
      }
    };

    updateCount();
  });
});


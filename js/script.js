const z2 = document.querySelectorAll(".x18");

function z3() {
  z2.forEach((a) => {
    const b = a.getBoundingClientRect().top;

    const c = window.innerHeight - 100;

    if (b < c) {
      a.classList.add("a1");
    }
  });
}

window.addEventListener("scroll", z3);

z3();

const z4 = document.getElementById("z1");

z4.addEventListener("submit", function (e) {
  e.preventDefault();

  alert("Message sent successfully");

  z4.reset();
});

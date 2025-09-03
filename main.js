      document.querySelectorAll("input[name='category']").forEach((radio) => {
        radio.addEventListener("change", function () {
          const selected = this.id;
          document.querySelectorAll("#container > div").forEach((card) => {
            if (selected === "all" || card.dataset.category === selected) {
              card.style.display = "block";
            } else {
              card.style.display = "none";
            }
          });
        });
      });


      // Search functionality
  const searchInput = document.getElementById("searchInput");
  const cards = document.querySelectorAll("#container .col-lg-4");

  searchInput.addEventListener("input", function () {
    let filter = searchInput.value.toLowerCase().trim();

    cards.forEach(card => {
      let title = card.querySelector("h5").textContent.toLowerCase();

      if (title.includes(filter)) {
        card.style.display = "";
      } else {
        card.style.display = "none";  
      }
    });
  });
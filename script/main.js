const pictures = [
  "bird.jpg",
  "bird_2.jpg",
  "cats.jpg",
  "city.jpg",
  "clouds.png",
  "duck.jpg",
  "human.jpg",
  "icy_landscape.jpg",
  "lake.jpg",
  "lake_2.jpg",
  "mountains.jpg",
  "storm.jpg",
];

const title = [
  "Blue Tit",
  "Snow Bunting",
  "Snow leopards",
  "City by Night",
  "Clouds",
  "Duck",
  "Human by Night",
  "Icy Landscape",
  "Frozen Lake",
  "Frozen River",
  "Mountains",
  "Hurricane",
];

function render() {
  let contentRef = document.getElementById("content");
  contentRef.innerHTML = "";

  for (let index = 0; index < pictures.length; index++) {
    contentRef.innerHTML += `
      <button class="thumbnail-btn" onclick="openDialog(${index})" aria-label="Bild öffnen: ${title[index]}">
        <img class="single_image" src="./assets/img/${pictures[index]}" alt="${title[index]}">
      </button>
    `;
  }
}

function openDialog(index) {
  const dialogRef = document.getElementById("overlay");
  renderDialog(index);
  dialogRef.showModal();
}

function closeDialog() {
  const dialog = document.getElementById("overlay");
  dialog.close();
}

function renderDialog(index) {
  const dialog = document.getElementById("overlay");

  dialog.innerHTML = `
    <div class="overlay-content" onclick="event.stopPropagation()">
      <div id="overlay_header" class="overlay-header">
        <p>${title[index]}</p>
        <button onclick="closeDialog()" class="close-btn">
          <img src="./assets/icon/close.svg" alt="close Button" />
        </button>
      </div>
      <div id="main_conten_overlay" class="overlay-main-content">
        <img class="overlay_image" src="./assets/img/${pictures[index]}" alt="${pictures[index]}" />
      </div>
      <div id="overlay_footer" class="overlay-footer">
        <button onclick="prevImage(${index})" class="previous-btn">
            <img src="./assets/icon/arrow.png" alt="arrow_right" />
        </button>
        <p>${index + 1} / ${pictures.length}</p>
        <button onclick="nextImage (${index})" class="next-btn">
            <img src="./assets/icon/arrow.png" alt="arrow_right" />
        </button>
      </div>
    </div>
  `;
}

function nextImage(index) {
  let nextIndex = (index + 1) % pictures.length;
  renderDialog(nextIndex);
  document.querySelector(".next-btn").focus();
}

function prevImage(index) {
  let prevIndex = (index - 1 + pictures.length) % pictures.length;
  renderDialog(prevIndex);
  document.querySelector(".previous-btn").focus();
}

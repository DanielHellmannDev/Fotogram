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

function render() {
  let contentRef = document.getElementById("content");
  for (let index = 0; index < pictures.length; index++) {
    contentRef.innerHTML += `<img class="single_image" src="./assets/img/${pictures[index]}" alt="image of "></img>`;
  }
}

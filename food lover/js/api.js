const accessKey = "YOUR_UNSPLASH_ACCESS_KEY";

async function loadImages(query) {
  const res = await fetch(
    `https://api.unsplash.com/search/photos?query=${query}&per_page=12&client_id=${accessKey}`
  );
  const data = await res.json();

  const container = document.getElementById("images");
  container.innerHTML = "";

  data.results.forEach(img => {
    const image = document.createElement("img");
    image.src = img.urls.small;
    container.appendChild(image);
  });
}

const UNSPLASH_KEY = "YOUR_UNSPLASH_ACCESS_KEY";

async function loadFoodImages(query) {
  const response = await fetch(
    `https://api.unsplash.com/search/photos?query=${query}&per_page=6&client_id=${UNSPLASH_KEY}`
  );

  const data = await response.json();
  const container = document.getElementById("foodImages");

 const UNSPLASH_KEY = "YOUR_UNSPLASH_ACCESS_KEY";

async function loadFoodImages(query) {
  const response = await fetch(
    `https://api.unsplash.com/search/photos?query=${query}&per_page=6&client_id=${UNSPLASH_KEY}`
  );

  const data = await response.json();
  const container = document.getElementById("foodImages");

  data.results.forEach(photo => {
    const img = document.createElement("img");
    img.src = photo.urls.small;
    img.alt = query;
    container.appendChild(img); // 👈 APPENDS, not replaces
  });
}


  data.results.forEach(photo => {
    const img = document.createElement("img");
    img.src = photo.urls.small;
    img.alt = query;
    container.appendChild(img);
  });
}

const endpoint = "https://api.giphy.com/v1/gifs/search?api_key=HvHyvBssKthGVHzE1QQbK59rQVD18siW&q=sam+sulek+&limit=25&offset=0&rating=g&lang=en&bundle=messaging_non_clips"
async function getImages(){
    const response = await fetch(endpoint);
    const data = await response.json();
    const images = data.data.map(gif => gif.images.original.url);

    console.log(images);
    return images
}

const gifContainer = document.querySelector("#gif-container");
const button = document.querySelector("#fetch-gif-btn");

button.addEventListener("click", async () => {
    const images = await getImages();

    gifContainer.innerHTML = "";

    for (let url of images) {
        gifContainer.innerHTML += `
            <img src= "${url}" class="col-3 mb-3">
            `;
    }
})

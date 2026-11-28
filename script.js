
/* =========================
   1. SAMPLE PHOTO DATA
========================= */

// Data foto sementara untuk percobaan.
// Nanti data ini akan digantikan database Supabase.

let photos = [
    {
        id: 1,
        title: "A beautiful afternoon",
        image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=600",
        date: "2026-11-25",
        favorite: true,
        album: "Random Moments",
        owner: "Al"
    },
    {
        id: 2,
        title: "Little coffee break",
        image: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=600",
        date: "2026-11-24",
        favorite: false,
        album: "Makan Bareng",
        owner: "Him"
    },
    {
        id: 3,
        title: "Somewhere in nature",
        image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600",
        date: "2026-11-23",
        favorite: true,
        album: "Random Moments",
        owner: "Al"
    }
];

let nextId = 4;


/* =========================
   2. DATE DISPLAY
========================= */

const currentDate = document.getElementById("current-date");

currentDate.textContent = new Date().toLocaleDateString(
    "en-US",
    {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    }
);


/* =========================
   3. PAGE NAVIGATION
========================= */

const navButtons = document.querySelectorAll(".nav-link");
const pages = document.querySelectorAll(".page");

const pageHeading = document.getElementById("page-heading");

const headings = {
    home: "A little corner of ours.",
    gallery: "Every picture tells a story.",
    albums: "Our memories, organized.",
    favorites: "The ones we love.",
    exchange: "A surprise from you.",
    together: "Two pictures, one memory."
};

function showPage(pageName) {

    // Hide all pages
    pages.forEach(page => {
        page.classList.remove("active");
    });

    // Show selected page
    document.getElementById(pageName).classList.add("active");

    // Update navigation
    navButtons.forEach(button => {
        button.classList.remove("active");

        if (button.dataset.page === pageName) {
            button.classList.add("active");
        }
    });

    // Update heading
    pageHeading.textContent = headings[pageName];

    // Refresh page content
    renderPhotos();
}

navButtons.forEach(button => {

    button.addEventListener("click", () => {

        showPage(button.dataset.page);

    });

});


/* =========================
   4. PHOTO CARD CREATOR
========================= */

function createPhotoCard(photo) {

    const card = document.createElement("article");
    card.className = "photo-card";

    const image = document.createElement("img");
    image.src = photo.image;
    image.alt = photo.title;
    image.loading = "lazy";

    const favoriteButton = document.createElement("button");
    favoriteButton.className = "favorite-button";

    favoriteButton.textContent = photo.favorite ? "♥" : "♡";

    if (photo.favorite) {
        favoriteButton.classList.add("liked");
    }

    // Favorite interaction
    favoriteButton.addEventListener("click", () => {

        photo.favorite = !photo.favorite;

        renderPhotos();

    });

    const info = document.createElement("div");
    info.className = "photo-info";

    const title = document.createElement("h3");
    title.textContent = photo.title;

    const date = document.createElement("p");

    const formattedDate = new Date(
        photo.date + "T00:00:00"
    ).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    date.textContent = formattedDate + " · " + photo.owner;

    info.appendChild(title);
    info.appendChild(date);

    card.appendChild(image);
    card.appendChild(favoriteButton);
    card.appendChild(info);

    return card;

}


/* =========================
   5. RENDER PHOTOS
========================= */

function renderPhotos() {

    const galleryGrid = document.getElementById("gallery-grid");
    const homeGallery = document.getElementById("home-gallery");
    const favoritesGrid = document.getElementById("favorites-grid");

    // Clear existing content
    galleryGrid.innerHTML = "";
    homeGallery.innerHTML = "";
    favoritesGrid.innerHTML = "";

    // Display all photos
    photos.forEach(photo => {

        galleryGrid.appendChild(createPhotoCard(photo));

    });

    // Display latest photos on homepage
    const latestPhotos = [...photos]
        .sort((a, b) => b.id - a.id)
        .slice(0, 3);

    latestPhotos.forEach(photo => {

        homeGallery.appendChild(createPhotoCard(photo));

    });

    // Display favorite photos
    photos.filter(photo => photo.favorite)
        .forEach(photo => {

            favoritesGrid.appendChild(createPhotoCard(photo));

        });

    // Update photo count
    document.getElementById("photo-count").textContent =
        photos.length + " memories";

    renderAlbums();

}


/* =========================
   6. PHOTO UPLOAD
========================= */

const uploadButton = document.getElementById("upload-button");
const photoInput = document.getElementById("photo-input");

uploadButton.addEventListener("click", () => {

    photoInput.click();

});

photoInput.addEventListener("change", (event) => {

    const selectedFiles = Array.from(event.target.files);

    selectedFiles.forEach(file => {

        if (!file.type.startsWith("image/")) {
            return;
        }

        // Create temporary image URL
        const imageURL = URL.createObjectURL(file);

        const newPhoto = {

            id: nextId++,

            title: file.name.replace(/\.[^/.]+$/, ""),

            image: imageURL,

            date: new Date().toISOString().slice(0, 10),

            favorite: false,

            album: "Random Moments",

            owner: "Al"

        };

        photos.unshift(newPhoto);

    });

    renderPhotos();

    // Reset file input
    photoInput.value = "";

});


/* =========================
   7. ALBUMS
========================= */

const albums = [
    {
        name: "Makan Bareng",
        icon: "☕",
        description: "Little food adventures"
    },
    {
        name: "Mabar",
        icon: "🎮",
        description: "Our gaming moments"
    },
    {
        name: "Random Moments",
        icon: "📸",
        description: "All the unexpected things"
    },
    {
        name: "Our Adventures",
        icon: "🌷",
        description: "Places and memories"
    }
];

function renderAlbums() {

    const albumGrid = document.getElementById("album-grid");

    albumGrid.innerHTML = "";

    albums.forEach(album => {

        const count = photos.filter(
            photo => photo.album === album.name
        ).length;

        const card = document.createElement("div");
        card.className = "album-card";

        const icon = document.createElement("div");
        icon.className = "album-icon";
        icon.textContent = album.icon;

        const title = document.createElement("h3");
        title.textContent = album.name;

        const description = document.createElement("p");
        description.textContent =
            album.description + " · " + count + " photos";

        card.appendChild(icon);
        card.appendChild(title);
        card.appendChild(description);

        // Open album in gallery
        card.addEventListener("click", () => {

            showPage("gallery");

            const galleryGrid = document.getElementById("gallery-grid");

            galleryGrid.innerHTML = "";

            photos
                .filter(photo => photo.album === album.name)
                .forEach(photo => {
                    galleryGrid.appendChild(createPhotoCard(photo));
                });

        });

        albumGrid.appendChild(card);

    });

}


/* =========================
   8. RANDOM PHOTO EXCHANGE
========================= */

const exchangeButton = document.getElementById("exchange-button");

exchangeButton.addEventListener("click", () => {

    const result = document.getElementById("exchange-result");

    if (photos.length === 0) {

        result.textContent = "No memories yet. Add a photo first!";

        return;

    }

    const randomIndex = Math.floor(
        Math.random() * photos.length
    );

    const randomPhoto = photos[randomIndex];

    result.innerHTML = "";

    const wrapper = document.createElement("div");
    wrapper.className = "exchange-photo";

    const image = document.createElement("img");
    image.src = randomPhoto.image;
    image.alt = randomPhoto.title;

    const caption = document.createElement("p");
    caption.textContent = randomPhoto.title + " ♡";

    wrapper.appendChild(image);
    wrapper.appendChild(caption);

    result.appendChild(wrapper);

});


/* =========================
   9. HOMEPAGE BUTTONS
========================= */

document.getElementById("explore-button")
    .addEventListener("click", () => {

        showPage("gallery");

    });

document.getElementById("see-all")
    .addEventListener("click", () => {

        showPage("gallery");

    });


/* =========================
   10. TOGETHER MODE
========================= */

document.getElementById("together-button")
    .addEventListener("click", () => {

        alert(
            "Our little photo studio is coming soon! ♡"
        );

    });


/* =========================
   11. INITIALIZE WEBSITE
========================= */

renderPhotos();

showPage("home");

console.log("Little Things is ready! ♡");

// LITTLE THINGS - PHOTO SELECTION

const cameraButton = document.getElementById("camera-button");
const galleryButton = document.getElementById("gallery-button");

const cameraInput = document.getElementById("camera-input");
const galleryInput = document.getElementById("gallery-input");

const photoPreview = document.getElementById("photo-preview");

let selectedPhotos = [];

// Membuka kamera HP
cameraButton.addEventListener("click", () => {
  cameraInput.click();
});

// Membuka galeri perangkat
galleryButton.addEventListener("click", () => {
  galleryInput.click();
});

// Memproses foto dari kamera
cameraInput.addEventListener("change", (event) => {
  handleSelectedPhotos(event.target.files);
  cameraInput.value = "";
});

// Memproses foto dari galeri
galleryInput.addEventListener("change", (event) => {
  handleSelectedPhotos(event.target.files);
  galleryInput.value = "";
});

// Menampilkan preview foto
function handleSelectedPhotos(files) {
  if (!files || files.length === 0) return;

  const validPhotos = Array.from(files).filter(file =>
    file.type.startsWith("image/")
  );

  if (validPhotos.length !== files.length) {
    alert("Please select image files only!");
  }

  selectedPhotos = [...selectedPhotos, ...validPhotos];

  photoPreview.innerHTML = "";

  selectedPhotos.forEach((file, index) => {
    const imageURL = URL.createObjectURL(file);

    const image = document.createElement("img");
    image.src = imageURL;
    image.alt = file.name;
    image.className = "preview-image";

    image.addEventListener("load", () => {
      URL.revokeObjectURL(imageURL);
    });

    const wrapper = document.createElement("div");
    wrapper.className = "preview-item";

    const removeButton = document.createElement("button");
    removeButton.textContent = "×";
    removeButton.type = "button";

    removeButton.addEventListener("click", () => {
      selectedPhotos.splice(index, 1);
      renderPhotoPreview();
    });

    wrapper.appendChild(image);
    wrapper.appendChild(removeButton);

    photoPreview.appendChild(wrapper);
  });
}

// Memperbarui preview setelah foto dihapus
function renderPhotoPreview() {
  photoPreview.innerHTML = "";

  const files = [...selectedPhotos];

  files.forEach((file, index) => {
    const image = document.createElement("img");
    const imageURL = URL.createObjectURL(file);

    image.src = imageURL;
    image.className = "preview-image";

    image.addEventListener("load", () => {
      URL.revokeObjectURL(imageURL);
    });

    const wrapper = document.createElement("div");
    wrapper.className = "preview-item";

    const removeButton = document.createElement("button");
    removeButton.textContent = "×";
    removeButton.type = "button";

    removeButton.addEventListener("click", () => {
      selectedPhotos.splice(index, 1);
      renderPhotoPreview();
    });

    wrapper.append(image, removeButton);
    photoPreview.appendChild(wrapper);
  });
}

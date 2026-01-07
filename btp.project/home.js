
  // Array of image file names
  //This is an array holding the names of all the images we want to show.
  const images = ['img12.jpg', 'img13.jpg', 'img14.jpg'];

  // Get the image element from the DOM
  //We grab the image element from the page using its ID (carouselImage), so we can change its image.
  const carouselImage = document.getElementById('carouselImage');

  // Index to track current image
  //This keeps track of the current image index (starts from the first image).
  let currentIndex = 0;

  // Function to change image
  //f it reaches the end, it starts again from the first image (using % for looping).
  function changeImage() {
    currentIndex = (currentIndex + 1) % images.length;

    // Update the image source in the DOM
    carouselImage.src = images[currentIndex];
  }

  // The image automatically changes every 3 seconds using setInterval.
   
   setInterval(changeImage, 3000);



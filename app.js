/*Name this external file gallery.js*/

function upDate(previewPic) {
  /* In this function you should
     1) change the url for the background image of the div with the id = "image"
     to the source file of the preview image

     2) Change the text of the div with the id = "image"
     to the alt text of the preview image
     */

  // Comprobar que el evento se dispara y ver alt y src en consola
  console.log("upDate triggered");
  console.log("alt:", previewPic.alt);
  console.log("src:", previewPic.src);

  const imageDiv = document.getElementById("image");

  // 1) Cambiar la imagen de fondo al src de la miniatura
  imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";

  // 2) Cambiar el texto al alt de la miniatura
  imageDiv.textContent = previewPic.alt;
}

function unDo() {
  /* In this function you should
     1) Update the url for the background image of the div with the id = "image"
     back to the orginal-image. You can use the css code to see what that original URL was

     2) Change the text of the div with the id = "image"
     back to the original text. You can use the html code to see what that original text was
     */

  const imageDiv = document.getElementById("image");

  // 1) Volver background-image a url('') como en el CSS
  imageDiv.style.backgroundImage = "url('')";

  // 2) Volver al texto original del HTML
  imageDiv.textContent = "Hover over an image below to display here.";
}
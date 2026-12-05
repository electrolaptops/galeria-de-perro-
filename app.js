function upDate(previewPic) {
  console.log("upDate triggered");
  console.log("alt:", previewPic.alt);
  console.log("src:", previewPic.src);

  const imageDiv = document.getElementById("image");
  imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";
  imageDiv.textContent = previewPic.alt;
}

function unDo() {
  console.log("unDo triggered");

  const imageDiv = document.getElementById("image");
  imageDiv.style.backgroundImage = "url('')";
  imageDiv.textContent = "Hover over a ride below or focus it with Tab to inspect in Vice City.";
}

function addTabFocus() {
  console.log("addTabFocus triggered on page load");

  const previews = document.getElementsByClassName("preview");

  for (let i = 0; i < previews.length; i++) {
    previews[i].setAttribute("tabindex", "0");
    console.log("Added tabindex=0 to image " + (i + 1) + ":", previews[i].alt);
  }
}

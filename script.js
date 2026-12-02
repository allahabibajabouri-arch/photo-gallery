
function upDate(previewPic) {
    console.log("Mouse over an image!");

    console.log(previewPic.alt);
    console.log(previewPic.src);

    // Change the text of the preview area
    document.getElementById("image").innerHTML = previewPic.alt;

    // Change the background image
    document.getElementById("image").style.backgroundImage =
        "url('" + previewPic.src + "')";
}

function unDo() {
    console.log("Mouse out!");

    // Restore the original background
    document.getElementById("image").style.backgroundImage = "url('')";

    // Restore the original text
    document.getElementById("image").innerHTML =
        "Hover over an image below to display here";
}

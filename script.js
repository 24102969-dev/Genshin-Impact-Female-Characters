function upDate(previewPic){

    let imageDiv = document.getElementById("image");

    imageDiv.innerHTML = previewPic.alt;

    imageDiv.style.backgroundImage =
        "url('" + previewPic.src + "')";
}

function unDo(){

    let imageDiv = document.getElementById("image");

    imageDiv.innerHTML =
        "Genshin Impact Female Gallery";

    imageDiv.style.backgroundImage =
        "url('https://i.pinimg.com/736x/25/6c/c2/256cc2e02ccf06075cc4c5f111cd6033.jpg')";
}
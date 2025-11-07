let index = 0;
function changeColor() {
    let colors = ["red", "orange", "pink", "purple", "green", "yellow"]
    document.getElementsByTagName("body")[0].style.background = colors[index++];

    if( index > colors.length - 1) {
        index= 0;
    }
}
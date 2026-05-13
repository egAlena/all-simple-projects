var centerImg = document.getElementById("img-center");

centerImg.addEventListener('mouseover', () => {
    centerImg.style.height = '300px';
});

centerImg.addEventListener('mouseout', () => {
    centerImg.style.height = '270px';
});

centerImg.addEventListener('click', () =>{
    let images = document.getElementsByTagName("img");

    for(let i of images){
        let target = parseInt(i.getAttribute('tr')) + 1;
        if (target === 6) {
            target = 1;
        }
        
        let src = "images/parr"+ target +".jpg";

        i.setAttribute('src', src);
        i.setAttribute('tr', target);
    }
});
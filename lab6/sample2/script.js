let canvas = document.getElementById("canvas");
let context = canvas.getContext("2d");
let image = new Image();
 
image.onload = () => {
    let x=0, y=0;
    let go = true;
    let angle = 0;
    
    setInterval(() => {
        context.clearRect(x, y, 500, 500);
 
        if (x + 100 >= context.canvas.clientWidth) go = false;
        if (x <= 0) go = true;
        
        if (go){
            x++;
            angle += 1;
        
        }
        else {
            x--;
            angle -= 1;
        }
        context.save();
        context.translate(x + 50, y + 50);
        context.rotate(angle * Math.PI / 180);
        context.drawImage(image, -50, -50, 100, 100);
        context.restore();
    }, 10); 
};
 
image.src = "img/ball.png";
let car=document.getElementById("car")
let startEngine = document.getElementById("startEngine");
let x=0
let y=0
let horn=new Audio("car-honk-386166.mp3")
let engine=new Audio("car-engine.mp3")
let inside= new Audio("car-inside.mp3")
inside.loop=true
let engineStarted = false;

// Функция старт двигателя
startEngine.addEventListener("click", () => {
    engine.currentTime = 0;
    engine.play();
    engineStarted=true
    startEngine.style.color='green'
    startEngine.style.border='none'
   
});
// Машинаны кыймыл баскычтары
const moveKeys = [65, 68, 87, 83]; // A, D, W, S
let keysPressed = {}
    document.addEventListener("keydown",(e)=>{
         if (!engineStarted) return;

    if (moveKeys.includes(e.keyCode)) {
        keysPressed[e.keyCode] = true;
        if (inside.paused) inside.play(); // кыймыл басылганда ойнотуу
    }

 if (e.keyCode===68) {
            // D → вправо
       x+=10
       car.style.marginLeft=x+"px"
       car.style.transform="rotate(90deg)"
       car.style.transition="1s"
       inside.play()
       }
    else if(e.keyCode===65){
        // A → влево
        x-=10
        car.style.marginLeft=x+"px"
        car.style.transform="rotate(270deg)"
        car.style.transition="1s"
        inside.play()
    }
    else if(e.keyCode===83){
       // S → вниз
        y+=10
    car.style.marginTop=y+"px"
    car.style.transform='rotate(180deg)'
    car.style.transition="1s"
    inside.play()
    } else if (e.keyCode === 87) {
        // W → вверх
        y -= 10;
        car.style.marginTop = y + "px";
        car.style.transform = "rotate(0deg)";
        car.style.transition="1s"
        inside.play()
    } else if(e.keyCode===72){
      horn.currentTime=0
      horn.play()
    }

})
    // Клавиша бошотулганда
document.addEventListener("keyup", (e) => {
    if (moveKeys.includes(e.keyCode)) {
        keysPressed[e.keyCode] = false;

        // Эгер бардык кыймыл баскычтары бош болсо, үн токтосун
        if (!Object.values(keysPressed).includes(true)) {
            inside.pause();
            inside.currentTime = 0;
        }
    }
});

/* Flappy Bird project (Flappy Bat)
bugs :none
references : xDeviruchi- music, my other labs
description: 3 level flappy bird game
Self Assesment: I believe all requirements were achieved, 3 unique levels, soundtracks and animations were used.
*/


let gravity, batX, batY, state, back2X, back3X, back4X,rockX,rockY,rockWidth,rockLength,batPic,timer,score,highscore,gap,speed,level, gravityAmount, wait,jump;
highscore = 0 //stores highscore
state = 'home'; // for debugging
//variables for backgrounds
back2X = 0;
back3X = 0;
back4X = 0;
batY = 0;
gravity = 0; // makes bat fall
rockX = 400; //controls 'pipe' movements
rockY = 150;
rockWidth = 64 //hitbox variables
rockLength = 490
timer = 0 //timer to count frames of flapping
score = 0 // stores score during play
gap = 100 // sets gap between pipes
speed = 0 // speed of scrolling
wait = 0 // to avoid double clicking play to medium this variable is used
gravityAmount = 0 //amount gravity goes up by dependant on level
jump = 0 //amount bat goes up by dependant on level
function preload() {
  //Images
  background1 = loadImage("Background.png");
  background2 = loadImage("Background2.png");
  background3 = loadImage("Background3.png");
  background4 = loadImage("Background4.png");
  start_screen = loadImage("Start_Screen.png");
  start_button = loadImage("Start.png");
  light_start = loadImage("Light_Start.png");
  rock = loadImage("Rock.png")
  bat1 = loadImage("Bat 1.PNG");
  bat2 = loadImage("Bat 2.PNG");
  bat3 = loadImage("Bat 3.PNG");
  bat4 = loadImage("Bat 4.PNG");
  bat5 = loadImage("Bat 5.PNG");
  bat6 = loadImage("Bat 6.PNG");
  bat7 = loadImage("Bat 7.PNG");
  bat8 = loadImage("Bat 8.PNG");
  levelscreen = loadImage("levelscreen.png")
  easy = loadImage("easy.PNG")
  medium = loadImage("medium.PNG")
  hard = loadImage("hard.PNG")
  //set flapping bat's frame to wings up
  batPic = bat1;
  //fonts
  pixel = loadFont("rainyhearts.ttf");
  //music
  menumusic = loadSound("menumusic.mp3")
  easymusic = loadSound("easymusic.mp3")
  mediummusic = loadSound("mediummusic.mp3")
  hardmusic = loadSound("hardmusic.mp3")
}


function setup() {
  createCanvas(400, 300);
  //fast framerate for smooth animation
  frameRate(80);
  //font setup
  textSize(15)
  textFont(pixel);
  stroke(255);
  fill(255)
  //default begin music
  menumusic.loop();
}

function draw() {
  background(220);

  if (state == 'home') {
    //setup images
    image(start_screen, 0, 0);
    image(start_button, 0, 0);
    text("High Score: "+ highscore,160,230) //display highscore
    // Button hover logic
    if (mouseX > 130 && mouseX < 270 && mouseY > 150 && mouseY < 190) {
      image(light_start, 0, 0);
    }

    // Bat animation frames (0–23 total) adjusted for framerate
    let frame = frameCount % 24;
    if (frame <= 2)
      image(bat1, 250, 60);
    else if (frame <= 5)
      image(bat2, 250, 60);
    else if (frame <= 8)
      image(bat3, 250, 60);
    else if (frame <= 11)
      image(bat4, 250, 60);
    else if (frame <= 14)
      image(bat5, 250, 60);
    else if (frame <= 17)
      image(bat6, 250, 60);
    else if (frame <= 20)
      image(bat7, 250, 60);
    else
      image(bat8, 250, 60);
  }
  if (state == 'level'){
    image(levelscreen,0,0)
    //collision detection for level buttons
    if (mouseX > 130 && mouseX < 270 && mouseY > 90 && mouseY < 140) {
      image(easy, 0, 0);
    }
    if (mouseX > 130 && mouseX < 270 && mouseY > 150 && mouseY < 190) {
      image(medium, 0, 0);
    }
    if (mouseX > 130 && mouseX < 270 && mouseY > 210 && mouseY < 260) {
      image(hard, 0, 0);
    }
    wait += 1// to avoid double clicking play to medium this variable is used
  }

  if (state == 'play') {
    // Background layers
    image(background1, 0, 0);
    image(background2, back2X, 0);
    image(background2, back2X + 800, 0);
    image(background3, back3X, 0);
    image(background3, back3X + 800, 0);
    image(background4, back4X, 0);
    image(background4, back4X + 800, 0);
    image(rock,rockX,rockY)
    image(rock,rockX,rockY-rockLength-gap)
    text('Score: '+score ,330,20)
    // Move background layers
    back2X -= 1;
    back3X -= 2;
    back4X -= 3;
    rockX -= (3 +speed);
    //reset background layers
    if (back2X <= -800) back2X = 0;
    if (back3X <= -800) back3X = 0;
    if (back4X <= -800) back4X = 0;
    //check pipe position, reset speed and add to score when pipe clears the screen
    if (rockX <= -60) {
      rockX = 400;
      rockY =(random(70,240))
      score +=1;
      speed +=0.1
      if (gap>50) gap -=1 //reduces gap unless at 50, where it stays 
    }
      

    // Draw bat mirrored
    push();
    scale(-1, 1);
    image(batPic, -150, batY);
    pop();

    // Make bat fall
    gravity+= gravityAmount;
    batY += gravity;
    //collision detection for top and bottom
    //collision detection for top
    if (batY <=-70) {
      batY = -70;
      gravity =0 //to avoid plummeting
    }
    //reset bat to top when fall through
    if (batY >= 260) {
      batY = -69;
      gravity = 0;
    }
    //countdown flap timer to change image
    timer -=1 
    if (timer ==4) batPic = bat6;
    if (timer ==3) batPic = bat7;
    if (timer ==2) batPic = bat6;
    if (timer ==1) batPic = bat5;
    //return to wings up
    if (timer <=0) batPic = bat1
    //collision detection for pipes
    //when bat hits pipe:
    if (rockX <= 80 && rockX > 40 &&(batY < rockY-100-gap|batY > rockY-80))  {
      rockY = 150; //reset rock to default starting point
      rockX = 400;
      gap = 100; //reset gap size
      easymusic.stop() ;//stops all possible music playing
      mediummusic.stop();
      hardmusic.stop();
      menumusic.loop();
      state = 'home' //reset to home screen
      if(score > highscore)  highscore = score //add to record of high scores
      score = 0; //reset score
      speed =0;//reset speed
    } 
  }
}

function mousePressed() {
  //button clicking detection
  if (state == 'home') {
    if (mouseX > 130 && mouseX < 270 && mouseY > 150 && mouseY < 190) {
      wait = 0;
      state = 'level';
    }
  }
  if (state == 'level'){
    if (wait >2) {
     if (mouseX > 130 && mouseX < 270 && mouseY > 90 && mouseY < 140) {
       //setup level difficulty variables
      gravityAmount = 0.25
      speed = 0
      jump = 8
      menumusic.stop(); //stop homepage music
      easymusic.loop(); //start level music
      state = 'play' ;//begin game
    }
  
    if (mouseX > 130 && mouseX < 270 && mouseY > 150 && mouseY < 190) {
      gravityAmount = 0.3
      speed = 2
      jump = 8
      menumusic.stop();//stop homepage music
      mediummusic.loop();//start level music
      state = 'play';//begin game
    }
    if (mouseX > 130 && mouseX < 270 && mouseY > 210 && mouseY < 260) {
      gravityAmount = 0.6;
      speed = 2;
      jump = 10;
      menumusic.stop();//stop homepage music
      hardmusic.loop();//start level music
      state = 'play';//begin game
    }
  }
  }
  //for if user chooses to use mouse to play
  if (state == 'play'); {
    gravity -= jump;//jump variable storing y value decrease
    batPic = bat5; //set to the flapping animation
    timer = 5;
    //print(mouseX,mouseY); //for debugging/ finding x,y
  }
}

function keyPressed() {
  //if user chooses to use spacebar to play
  if (state == 'play' && keyCode == 32) {
    gravity -= jump; //jump variable storing y value decrease
    batPic = bat5//set to the flapping animation
    timer = 5
  }
}
function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(0);
  
  //격자
  stroke(255);
  line(0, 100, 600, 100);
  line(0, 200, 600, 200);
  line(0, 300, 600, 300);
  line(100, 0, 100, 400);
  line(200, 0, 200, 400);
  line(300, 0, 300, 400);
  line(400, 0, 400, 400);
  line(500, 0, 500, 400);
  line(600, 0, 600, 400);

  // 원 크기 변하기
  
  let A = sin(frameCount * 0.05) * 20; 
  let Size = 100 + A; 
  fill(255, 0, 0);
  circle(50, 50, Size);
  circle(150, 50,Size);
  circle(250, 50,Size);
  circle(350, 50,Size);
  circle(450, 50,Size);
  circle(550, 50,Size);

  fill(255, 70, 100);
  circle(50, 150,Size);
  circle(150, 150,Size);
  circle(250, 150,Size);
  circle(350, 150,Size);
  circle(450, 150,Size);
  circle(550, 150,Size);

  // 삼각형 움직이기
  
  let B = sin(frameCount * 0.05) * 10; 

  fill(255, 100, 155);
  triangle(0, 300 + B, 50, 200 + B, 100, 300 + B);
  triangle(100, 300 + B, 150, 200 + B, 200, 300 + B);
  triangle(200, 300 + B, 250, 200 + B, 300, 300 + B);
  triangle(300, 300 + B, 350, 200 + B, 400, 300 + B);
  triangle(400, 300 + B, 450, 200 + B, 500, 300 + B);
  triangle(500, 300 + B, 550, 200 + B, 600, 300 + B);

  fill(255, 130, 210);
  triangle(0, 400 - B, 50, 300 - B, 100, 400 - B);
  triangle(100, 400 - B, 150, 300 - B, 200, 400 - B);
  triangle(200, 400 - B, 250, 300 - B, 300, 400 - B);
  triangle(300, 400 - B, 350, 300 - B, 400, 400 - B);
  triangle(400, 400 - B, 450, 300 - B, 500, 400 - B);
  triangle(500, 400 - B, 550, 300 - B, 600, 400 - B);


// ARC
  arc(50, 50, 60, 60,   0, HALF_PI);
  arc(150, 50, 60, 60,  HALF_PI, PI);
  arc(250, 50, 60, 60, PI, HALF_PI+PI );
  arc(350, 50, 60, 60, -HALF_PI, 0);
  arc(450, 50, 60, 60, 0, HALF_PI);
  arc(550, 50, 60, 60,HALF_PI, PI);
  
  fill(255,100,155)
  arc (50,150,60,60,0, HALF_PI)
  arc (150,150,60,60,HALF_PI, PI)
  arc (250,150,60,60,PI, HALF_PI+PI )
  arc (350,150,60,60, -HALF_PI, 0)
  arc (450,150,60,60,0,HALF_PI)
  arc (550,150,60,60,HALF_PI, PI)
 
  fill(255,70,100)
  arc (50,250,60,60,0, HALF_PI)
  arc (150,250,60,60,HALF_PI, PI)
  arc (250,250,60,60,PI, HALF_PI+PI )
  arc (350,250,60,60, -HALF_PI, 0)
  arc (450,250,60,60,0,HALF_PI)
  arc (550,250,60,60,HALF_PI, PI)
 
  fill(255,0,0)
  arc (50,350,60,60,0, HALF_PI)
  arc (150,350,60,60,HALF_PI, PI)
  arc (250,350,60,60,PI, HALF_PI+PI )
  arc (350,350,60,60, -HALF_PI, 0)
  arc (450,350,60,60,0,HALF_PI)
  arc (550,350,60,60,HALF_PI, PI)
 


  // 사각형 색깔 변하기
  let colorStart = color(255, 255, 0);
  let colorEnd = color(255, 50, 50);
  let C = (sin(millis() * 0.005) + 1)/2; 
  let Color = lerpColor(colorStart, colorEnd, C);

  fill(Color);
  quad(150, 90, 310, 90, 310, 250, 150, 250);
  quad(200, 130, 330, 130, 330, 260, 200, 260);
  quad(250, 170, 360, 170, 360, 280, 250, 280);
  quad(300, 210, 390, 210, 390, 300, 300, 300);
  quad(340, 250, 420, 250, 420, 330, 340, 330);
  quad(370, 280, 440, 280, 440, 350, 370, 350);
  quad(400, 310, 460, 310, 460, 370, 400, 370);
  quad(430, 340, 480, 340, 480, 390, 430, 390);
  quad(450, 360, 490, 360, 490, 400, 450, 400);

}

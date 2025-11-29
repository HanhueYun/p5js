let moonX = 90;
let Day = false;
let Sun = false;

function setup() {
  createCanvas(600, 400);
}

function draw() {
  if (Day) {
    background(255);
  } else {
    background(30, 30, 45); 
  }

  //달
  if (!Sun) {
    noStroke();
    fill(255, 255, 60);
    ellipse(moonX, 60, 105, 108);
  }

  //해
    if (Sun){ 
    noStroke();
    fill(255, 120, 50); 
    ellipse(90, 60, 105, 108);
    noFill();
  stroke(255, 150, 70);
  strokeWeight(2);
  arc(90, 60, 115, 115, radians(0), radians(60));
  stroke(255, 170, 90);
  strokeWeight(2);
  arc(90, 60, 155, 155, radians(5), radians(65))
  stroke(255, 200, 110);
  strokeWeight(2);
  arc(90, 60, 195, 195, radians(10), radians(70));
}


  //별 
  if (!Day) {
    triangle(300,80, 310, 70, 320, 80);
    triangle(300,75, 310, 85, 320, 75); 

    triangle(370,50, 380, 40, 390, 50);
    triangle(370,45, 380, 55, 390, 45); 
  
    triangle(530,120, 540, 110, 550, 120);
    triangle(530,115, 540, 125, 550, 115); 
  
    triangle(500,80, 510, 70, 520, 80);
    triangle(500,75, 510, 85, 520, 75);     
  
    triangle(400,180, 410, 170, 420, 180);
    triangle(400,175, 410, 185, 420, 175);   
  
    triangle(150,300, 160,290, 170,300);
    triangle(150,295, 160,305, 170,295);

    triangle(450,320, 460,310, 470,320);
    triangle(450,315, 460,325, 470,315);  
  
    triangle(500,370, 510,360, 520,370);
    triangle(500,365, 510,375, 520,365);  
  
    triangle(100,270, 110,260, 120,270);
    triangle(100,265, 110,275, 120,265);
  
    triangle(120,200, 130,190, 140,200);
    triangle(120,195, 130,205, 140,195);
  }

  // 얼굴
  noStroke();
  fill(235, 204, 169);
  ellipse(300, 200, 150, 160);

// 머리
  fill(0);
  stroke(0);
  beginShape();
  vertex(225, 180);
  bezierVertex(250, 100, 350, 100, 375, 180);

  //앞머리
  bezierVertex(365, 200, 350, 210, 340, 190);   
  bezierVertex(330, 220, 310, 220, 305, 190);     
  bezierVertex(295, 210, 280, 215, 275, 190);   
  bezierVertex(265, 225, 250, 215, 245, 185);   
  bezierVertex(235, 200, 230, 190, 225, 185);  
  endShape(CLOSE);

//눈
// 눈 중심
let eyeLX = 270; 
let eyeRX = 330; 
let eyeY = 215; 

// 눈 이동거리
let dxL = mouseX - eyeLX;
let dyL = mouseY - eyeY;
let dL = sqrt(dxL*dxL + dyL*dyL);
dxL = dxL / dL * 5 ;
dyL = dyL / dL * 5 ;

let dxR = mouseX - eyeRX;
let dyR = mouseY - eyeY;
let dR = sqrt(dxR*dxR + dyR*dyR);
dxR = dxR / dR * 5;
dyR = dyR / dR * 5;

// 눈 흰자
noStroke();
fill(255);
ellipse(eyeLX, eyeY, 35, 18);
ellipse(eyeRX, eyeY, 35, 18);

// 동공
fill(0);
ellipse(eyeLX + dxL, eyeY + dyL, 15, 17);
ellipse(eyeRX + dxR, eyeY + dyR, 15, 17);

 //코
noStroke();
fill(235, 180, 150); 
triangle(295, 220, 305, 220, 300, 245); 
fill(0);
ellipse(297, 240, 4, 6); 
ellipse(303, 240, 4, 6); 

  
   //  입
  stroke(0);
  strokeWeight(3);
  arc(300, 260, 40, 20, 0, PI); 

  //  귀
noStroke();
fill(235, 204, 169);
ellipse(225, 200, 25, 40);
ellipse(375, 200, 25, 40);
noFill();
stroke(150, 120, 100);
strokeWeight(2);
arc(225, 200, 15, 20, PI/2, PI*1.5);
arc(375, 200, 15, 20, -PI/2, PI/2); 

  // 목
  noStroke();
  fill(235, 204, 169);
  rect(280, 270, 40, 50);
  noStroke();
  fill(250,200,200);

beginShape();
vertex(260, 320);                     
bezierVertex(210, 330, 200, 390, 230, 420); 
vertex(370, 420);
bezierVertex(400, 390, 390, 330, 340, 320);
endShape(CLOSE);

stroke(200, 180, 50);
strokeWeight(3);
noFill();

// 목걸이
arc(300, 310, 80, 40, 0, PI);  
noStroke();
fill(200, 180, 50);
ellipse(300, 335, 15, 20);
}

// 달이동
function keyPressed() {
  if (keyCode === RIGHT_ARROW) { 
    moonX += 100;
  }
  //낮
  if (key === '2') { 
    Day = true; 
  }
  //해 
  if (key === 's'){ 
    Sun = true;}
  
  if (key === 'm') {
    saveGif('mySketch', 10);}}
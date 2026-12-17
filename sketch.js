function setup(){
    createCanvas(1000, 1000);
}

function draw() {
    background(200);
    // 1.  point
    // point(200, 200)
    // 2. line
    // line(200, 200, 300, 300)
    // 3. triangle
    // triangle(100, 200, 300, 400, 150, 450)
    // 4. rectangle
    // rect(500, 200, 200, 100)
    // 5. circle
    // ellipse(600, 300, 100, 100)

    // stroke and color
    stroke(255, 0, 0, 250);
    strokeWeight(5);

    ellipse(100, 200, 100, 100)

    stroke(0, 255, 0);
    ellipse(250, 200, 100, 100)

    stroke(0, 0, 255);
    ellipse(400, 200, 100, 100)
    ellipse(550, 200, 100, 100)
    ellipse(700, 200, 100, 100)
    ellipse(850, 200, 100, 100)

}
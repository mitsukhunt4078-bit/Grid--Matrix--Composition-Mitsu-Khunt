let rows = 7;
let cols = 7;

// location of the subtle defective flower (0-indexed)
let defectR = 2;  
let defectC = 4;  

function setup() {
  createCanvas(700, 700);
  angleMode(DEGREES);
  noLoop();
}

function draw() {
  background("#FFF6D0"); // light yellow

  let cellW = width / cols;
  let cellH = height / rows;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {

      let x0 = c * cellW;
      let y0 = r * cellH;
      let cx = x0 + cellW / 2;
      let cy = y0 + cellH / 2;

      // --- DIAMOND ---
      fill("#F3C842");
      stroke(60);
      strokeWeight(1.2);

      beginShape();
      vertex(cx, y0);
      vertex(x0 + cellW, cy);
      vertex(cx, y0 + cellH);
      vertex(x0, cy);
      endShape(CLOSE);

      // ---- REMOVE FLOWER AT (6,6) (row7,col7) ----
      if (r === 6 && c === 6) {
        // skip drawing petals
        continue;
      }

      // ---- PETAL SIZING ----
      let maxRadius = (cellW / 2) * 0.70;

      let petalLength = maxRadius;
      let petalWidth  = petalLength * 0.55;

      let defectPetal = 1;  // e.g. the second petal (0–3)

      for (let i = 0; i < 4; i++) {
        push();
        translate(cx, cy);
        rotate(45 + 90 * i);

        fill(255);
        stroke(50);
        strokeWeight(1);

        // =====================
        // APPLY SUBTLE DEFECT
        // =====================
        if (r === defectR && c === defectC && i === defectPetal) {
          scale(0.90);   // subtle 10% shrink
        }
        // =====================

        ellipse(0, -petalLength * 0.55, petalWidth, petalLength);

        pop();
      }

    }
  }

  // --- GRID LINES ---
  stroke(100, 140);
  strokeWeight(1);
  for (let i = 0; i <= cols; i++) line(i * cellW, 0, i * cellW, height);
  for (let j = 0; j <= rows; j++) line(0, j * cellH, width, j * cellH);
}

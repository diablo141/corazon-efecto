const path = document.getElementById("heartPath");
const comet = document.getElementById("comet");

const length = path.getTotalLength();

let progress = 0;

function animate() {
  progress += 2; // velocidad

  if (progress > length) progress = 0;

  const point = path.getPointAtLength(progress);

  comet.setAttribute("cx", point.x);
  comet.setAttribute("cy", point.y);

  requestAnimationFrame(animate);
}

animate();
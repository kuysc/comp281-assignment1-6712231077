const canvas = document.getElementById("scene");
const ctx = canvas.getContext("2d");

let riverOffset = 0;

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // ===== ท้องฟ้า =====
  ctx.fillStyle = "#87ceeb";
  ctx.fillRect(0, 0, 800, 500);

  // ===== ท่องนา =====
  ctx.fillStyle = "#3fa34d";
  ctx.fillRect(0, 250, 800, 250);

  // ===== ภูเขา =====
  ctx.fillStyle = "#66bb66";
  ctx.beginPath();
  ctx.moveTo(0, 250);
  ctx.quadraticCurveTo(200, 100, 400, 250);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(300, 250);
  ctx.quadraticCurveTo(500, 120, 700, 250);
  ctx.closePath();
  ctx.fill();

  // ===== พระอาทิตย์ =====
  ctx.fillStyle = "red";
  ctx.beginPath();
  ctx.arc(650, 100, 40, 0, Math.PI * 2);
  ctx.fill();

  // ===== บ้าน =====
  ctx.fillStyle = "#a68b73";
  ctx.fillRect(550, 320, 90, 70); // บ้าน

  ctx.fillStyle = "#000";
  ctx.fillRect(585, 355, 20, 35); // ประตู

  ctx.fillStyle = "#8b5a2b";
  ctx.beginPath(); // หลังคา
  ctx.moveTo(540, 320);
  ctx.lineTo(595, 280);
  ctx.lineTo(640, 320);
  ctx.closePath();
  ctx.fill();

  // ===== ต้นไม้ =====
  ctx.fillStyle = "#8b5a2b"; // ลำต้น
  ctx.fillRect(150, 340, 20, 60);

  ctx.fillStyle = "#2ecc71"; // ใบไม้
  ctx.beginPath();
  ctx.arc(160, 330, 30, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.arc(135, 340, 25, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.arc(185, 340, 25, 0, Math.PI * 2);
  ctx.fill();

  // ===== แม่น้ำ (อนิเมชันคลื่นน้ำ) =====
  ctx.fillStyle = "#40c4ff";
  ctx.beginPath();
  ctx.moveTo(330, 250);
  ctx.bezierCurveTo(
    360 + Math.sin(riverOffset) * 10, 300,
    340 + Math.cos(riverOffset) * 10, 400,
    400, 500
  );
  ctx.lineTo(460, 500);
  ctx.bezierCurveTo(
    390 + Math.cos(riverOffset) * 10, 350,
    430 + Math.sin(riverOffset) * 10, 250,
    380, 250
  );
  ctx.closePath();
  ctx.fill();

  riverOffset += 0.05;

  requestAnimationFrame(animate);
}

animate();

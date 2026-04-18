const canvas = document.getElementById('ecgCanvas'),
	ctx = canvas.getContext('2d'),
	bpmDisplay = document.getElementById('bpmValue');

let x = 0;
let points = [];
const step = 2;

// test PQRST
function getEcgPoint(time) {
	let t = time % 100;
	if (t > 45 && t < 50) return 150 - (t - 45) * 20; // R
	if (t >= 50 && t < 55) return 50 + (t - 50) * 20; // S
	return 150; // isoline
}

function draw() {
	//monitor's effect
	ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
	ctx.fillRect(x, 0, 20, canvas.height);
	const y = getEcgPoint(x);
	ctx.strokeStyle = '#00ff00';
	ctx.lineWidth = 2;
	ctx.shadowBlur = 5;
	ctx.shadowColor = '#00ff00';

	ctx.beginPath();
	ctx.moveTo(x - step, getEcgPoint(x - step));
	ctx.lineTo(x, y);
	ctx.stroke();

	x += step;
	if (x > canvas.width) x = 0;
	animationId =	requestAnimationFrame(draw);

}

const btn = document.querySelector('#btn');
btn.addEventListener('click', (e) => {
	// e.preventDefault();
	draw();
	e.target.disabled = true;
	console.log('start');
});

const btnEnd = document.querySelector('#btn-end');
btnEnd.addEventListener('click', (e) => {
	// e.preventDefault();
	cancelAnimationFrame(animationId);
	location.reload();
	
});
// draw();
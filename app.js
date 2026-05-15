const canvas = document.getElementById('drawingCanvas');
canvas.width = 600;
canvas.height = 400;
const ctx = canvas.getContext('2d');
const clearButton = document.getElementById('clearButton');

let isDrawing = false;

ctx.strokeStyle = '#1f2937';
ctx.lineWidth = 4;
ctx.lineCap = 'round';
ctx.lineJoin = 'round';

const getCanvasCoordinates = (event) => {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;

  return {
    x: (event.clientX - rect.left) * scaleX,
    y: (event.clientY - rect.top) * scaleY,
  };
};

canvas.addEventListener('mousedown', (event) => {
  isDrawing = true;
  const { x, y } = getCanvasCoordinates(event);
  ctx.beginPath();
  ctx.moveTo(x, y);
});

canvas.addEventListener('mousemove', (event) => {
  if (!isDrawing) {
    return;
  }

  const { x, y } = getCanvasCoordinates(event);
  ctx.lineTo(x, y);
  ctx.stroke();
});

canvas.addEventListener('mouseup', () => {
  if (!isDrawing) {
    return;
  }

  isDrawing = false;
});

canvas.addEventListener('mouseleave', () => {
  isDrawing = false;
});

clearButton.addEventListener('click', () => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
});

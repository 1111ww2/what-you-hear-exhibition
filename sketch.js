let mainVid;
let posterLeftBW, posterRightBW;
let posterLeftGreen, posterRightGreen;

let bgSound, clickSound;

let showGreen = false;
let switched = false;

let virtualMouse = {
  x: 0,
  y: 0,
  targetX: 0,
  targetY: 0,
  arrived: false,
  startTime: 0,
  visible: true
};

function preload() {
  // 预加载音效
  soundFormats('mp3', 'wav');
  bgSound = loadSound('assets/Play as a whole.mp3');
  clickSound = loadSound('assets/mouse click.wav');
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  textFont('Helvetica');

  // 播放背景音乐
  if (bgSound && !bgSound.isPlaying()) {
    bgSound.setVolume(0.3);
    bgSound.loop();
  }

  // 主展示视频
  mainVid = createVideo('assets/exhibition.MOV');
  setupVideo(mainVid);

  // 黑白海报
  posterLeftBW = createVideo('assets/Black text on white background poster.mov');
  posterRightBW = createVideo('assets/Black background white text poster.mov');
  setupVideo(posterLeftBW);
  setupVideo(posterRightBW);

  // 绿色海报（默认不显示）
  posterLeftGreen = createVideo('assets/Green background black text poster.mov');
  posterRightGreen = createVideo('assets/Black background green text poster.mov');
  setupVideo(posterLeftGreen);
  setupVideo(posterRightGreen);

  // 设置目标位置（展示区中间偏上）
  virtualMouse.targetX = width / 2;
  virtualMouse.targetY = height / 2 - 150;
}

function setupVideo(v) {
  v.hide();
  v.volume(0);
  v.loop();
  v.elt.muted = true;
  v.elt.playsInline = true;
  v.play();
}

function draw() {
  background(0);

  // 中央A3展示区
  let a3W = 450;
  let a3H = 634.5;
  let a3X = width / 2 - a3W / 2;
  let a3Y = height / 2 - a3H / 2;

  // 阴影
  drawingContext.shadowBlur = 40;
  drawingContext.shadowColor = 'white';
  noStroke();
  fill(20);
  rect(a3X, a3Y, a3W, a3H, 10);
  drawingContext.shadowBlur = 0;

  // 标题
  fill(255);
  textSize(20);
  textAlign(CENTER);
  text('What You Hear', width / 2, a3Y + 40);

  // 段落文字
  textSize(11.5);
  textAlign(LEFT);
  let desc = [
    'A visual experimental project focusing on the “incompleteness of sound.”',
    'Through dynamic poster projection and immersive exhibition design, it simulates the',
    'compression, distortion, and concealment of sound in physical reality.',
    'This project continues a critique of the "over-perfection" in digital music,',
    'highlighting noise, fragmentation, and blur as emotional traces and containers of memory.',
    'By translating sonic imperfections into visual tremors and waveforms,',
    'it reawakens our perception of sound—inviting reflection on how we truly listen.'
  ];
  let tx = a3X + 30;
  let ty = a3Y + 70;
  for (let i = 0; i < desc.length; i++) {
    text(desc[i], tx, ty + i * 18);
  }

  // 展示视频
  image(mainVid, a3X + 100, a3Y + 200, 250, 140);

  // 海报视频（下方两个）
  if (!showGreen) {
    image(posterLeftBW, a3X + 50, a3Y + 380, 120, 180);
    image(posterRightBW, a3X + 280, a3Y + 380, 120, 180);
  } else {
    image(posterLeftGreen, a3X + 50, a3Y + 380, 120, 180);
    image(posterRightGreen, a3X + 280, a3Y + 380, 120, 180);
  }

  // 底部提示
  textAlign(CENTER);
  textSize(13);
  textStyle(ITALIC);
  fill(200);
  text('Use your eyes to hear—just this once.', width / 2, a3Y + a3H - 20);

  // 魔女鼠标动画
  drawVirtualMouse();
}

function drawVirtualMouse() {
  if (!virtualMouse.arrived) {
    virtualMouse.x = lerp(virtualMouse.x, virtualMouse.targetX, 0.03);
    virtualMouse.y = lerp(virtualMouse.y, virtualMouse.targetY, 0.03);

    let dx = virtualMouse.x - virtualMouse.targetX;
    let dy = virtualMouse.y - virtualMouse.targetY;
    let d = sqrt(dx * dx + dy * dy);

    if (d < 5 && !virtualMouse.arrived) {
      virtualMouse.arrived = true;
      virtualMouse.startTime = millis();
    }
  }

  // 停留 1 秒后触发切换
  if (virtualMouse.arrived && !switched && millis() - virtualMouse.startTime > 1000) {
    showGreen = true;
    switched = true;
    clickSound.play();
  }

  // 画魔女鼠标（淡出）
  if (virtualMouse.visible) {
    let alpha = switched ? map(millis() - virtualMouse.startTime, 1000, 2000, 255, 0) : 255;
    push();
    noFill();
    stroke(0, 255, 136, alpha);
    strokeWeight(3);
    beginShape();
    vertex(virtualMouse.x, virtualMouse.y);
    vertex(virtualMouse.x + 10, virtualMouse.y + 20);
    vertex(virtualMouse.x + 6, virtualMouse.y + 18);
    vertex(virtualMouse.x + 2, virtualMouse.y + 28);
    vertex(virtualMouse.x + 10, virtualMouse.y + 28);
    vertex(virtualMouse.x, virtualMouse.y);
    endShape();

    fill(255, alpha);
    noStroke();
    triangle(
      virtualMouse.x, virtualMouse.y,
      virtualMouse.x + 10, virtualMouse.y + 20,
      virtualMouse.x + 6, virtualMouse.y + 18
    );
    pop();
  }
}
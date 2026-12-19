type Pen = CanvasRenderingContext2D;
type Box = [number, number, number, number];
const towns: Box[] = [
  [4, 100, 562, 319], [578, 86, 558, 333], [4, 492, 560, 348],
  [579, 510, 558, 330], [5, 970, 558, 306], [580, 958, 556, 318],
];
const charms: Box[] = [
  [85, 10, 250, 405], [477, 6, 263, 413], [861, 35, 352, 330],
  [84, 431, 251, 396], [419, 431, 400, 402], [851, 440, 381, 388],
];
const ease = (x: number) => {
  const n = Math.max(0, Math.min(1, x));
  return n * n * (3 - 2 * n);
};
const { sin, cos, PI } = Math;

function oval(c: Pen, x: number, y: number, w: number, h: number, color: string) {
  c.fillStyle = color;
  c.beginPath();
  c.ellipse(x, y, w, h, 0, 0, 2 * PI);
  c.fill();
}

function glow(c: Pen, x: number, y: number, r: number, color = "#ffbd37") {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, color.slice(0,7) + "00");
  c.fillStyle = g;
  c.fillRect(x-r, y-r, r*2, r*2);
}

// The rear hinge stays fixed. The front edge travels through depth as the lid rises.
function lid(c: Pen, kit: HTMLImageElement, angle: number) {
  const top = 513 + 110 * cos(angle) - 258 * sin(angle);
  const width = 591 + 89 * cos(angle) + 58 * sin(angle);
  const rows = angle > 1.67 ? 32 : 64;
  if (top > 513) {
    const leather = c.createLinearGradient(0,513,0,top);
    leather.addColorStop(0,"#7c3610");
    leather.addColorStop(.6,"#c77b37");
    leather.addColorStop(1,"#984b18");
    c.fillStyle = leather;
    c.beginPath();
    c.moveTo(65,510); c.lineTo(655,510);
    c.lineTo(360+width/2,top); c.lineTo(360-width/2,top); c.fill();
  }
  for (let i = 0; i < rows && top < 513; i++) {
    const u = i / rows;
    const w = width + (591 - width) * u;
    const y = top + (513 - top) * u;
    const h = (513 - top) / rows;
    c.drawImage(kit, 586, 190 + u*440, 640, 440/rows + 1, 360 - w/2, y, w, h + Math.sign(h));
  }
  if (top > 513) {
    c.save();
    c.globalAlpha = .46;
    c.drawImage(kit, 612, 276, 588, 300, 80,513,560,top-513);
    c.restore();
  }
  if (top > 500) {
    c.fillStyle = "#8a4214";
    c.beginPath();
    c.roundRect(360-width/2, top-10, width, 24, 11);
    c.fill();
  }
}

function latch(c: Pen, x: number, unlock: number) {
  c.save();
  c.translate(x, 646);
  const metal = c.createLinearGradient(-14, 0, 14, 0);
  ["#79370e","#ffd577","#c07b23","#ffe8a1","#84471a"].forEach((color,i) => metal.addColorStop(i/4,color));
  c.fillStyle = metal;
  c.rotate(unlock * .25);
  c.beginPath();
  c.roundRect(-14, -47 + unlock * 39, 28, 54 - unlock * 30, 6);
  c.fill();
  c.strokeStyle = "#87430d";
  c.stroke();
  oval(c,0,0,5,5,"#985016");
  c.restore();
}

function explorer(c: Pen, kit: HTMLImageElement, props: HTMLImageElement, id: number,
  t: number, open: number, arrive: number, front: boolean) {
  const present = ease((open-.66)/.31);
  const reach = ease((open-.13)/.45);
  const step = Math.abs(sin(arrive*PI*3)) * 24;
  c.save();
  c.translate(1045 + (1-arrive)*632, -76 - step);
  c.scale(-.78,.78);
  if (!front) {
    // The sleeve overlaps each arm pivot so a rotation never opens a seam.
    c.save();
    c.beginPath();
    c.moveTo(0,110); c.lineTo(570,110); c.lineTo(570,453);
    c.lineTo(470,453); c.lineTo(458,524); c.lineTo(451,530); c.lineTo(450,584);
    c.lineTo(451,656); c.lineTo(538,668); c.lineTo(538,1086);
    c.lineTo(5,1086); c.lineTo(5,660); c.lineTo(179,658);
    c.lineTo(144,556); c.lineTo(144,538); c.lineTo(144,486); c.lineTo(5,485);
    c.closePath(); c.clip();
    c.drawImage(kit,0,0);
    c.restore();

    // Rotate the gripping hand and the attachment point together. Gravity keeps
    // the hanging object vertical while the wrist lifts it into view.
    const angle = -.63 * (1-present) + .16 * present + .035 * sin(t*2);
    c.save();
    c.translate(162,590); c.rotate(angle); c.translate(-162,-590);
    if (present > 0) {
      c.save();
      // Hang each piece by its actual eyelet, with the cord disappearing
      // behind the curled fingers. The lamp needs clearance above its flame.
      c.translate(80,545);
      c.rotate(-angle + .065*sin(2.7*t));
      c.scale(-present,present);
      const box = charms[id];
      const w = [197, 118, 146, 124, 156, 145][id];
      const h = w * box[3] / box[2];
      const drop = [18, 24, 92, 62, 68, 60][id];
      const x = id === 1 ? -w*.635 : -w/2;
      if (id === 0 || id === 2) glow(c,0,drop+h*.48,140+8*sin(t*4),"#ffbc4688");
      const cord = new Path2D();
      if (id === 2 || id === 4) {
        const side = id === 2 ? .425 : .39;
        const end = drop + h * (id === 2 ? .52 : .34);
        cord.moveTo(-w*side,end);
        cord.lineTo(0,0);
        cord.lineTo(w*side,end);
      } else {
        cord.moveTo(0,0);
        cord.lineTo(0,drop+h*.08);
      }
      c.lineCap = "round";
      c.strokeStyle = "#70360e"; c.lineWidth = 5; c.stroke(cord);
      c.strokeStyle = "#eeb44f"; c.lineWidth = 2; c.stroke(cord);
      c.drawImage(props,...box,x,drop,w,h);
      c.restore();
    }
    c.drawImage(kit,12,493,170,158,12,493,170,158);
    c.restore();
  } else {
    c.translate(441,584);
    c.rotate(1.18*(1-reach)-.22*reach);
    // Reach over the rolled leather rim while keeping the elbow inside the cuff.
    c.scale(1+.18*reach,1);
    c.translate(-441,-584);
    c.beginPath();
    c.moveTo(419,578); c.lineTo(484,456); c.lineTo(582,456);
    c.lineTo(582,645); c.lineTo(421,645); c.closePath(); c.clip();
    c.shadowColor = "rgba(62, 26, 4, .38)";
    c.shadowOffsetY = 4*reach;
    c.shadowBlur = 6*reach;
    c.drawImage(kit,0,0);
  }
  c.restore();
}

function waterfall(c: Pen, t: number, amount: number, id: number) {
  if (!amount) return;
  c.save();
  c.translate(id === 0 ? 464 : 404, 619);
  c.scale(amount,amount);
  const pool = c.createRadialGradient(15,196,10,15,196,160);
  pool.addColorStop(0,"#46a2ae"); pool.addColorStop(1,"#8fd7ce33");
  c.save(); c.translate(0,146); c.scale(1,.26);
  c.fillStyle = pool; c.beginPath(); c.arc(15,196,158,0,PI*2); c.fill(); c.restore();
  const water = c.createLinearGradient(-45,0,47,0);
  water.addColorStop(0,"#dbf8edcb"); water.addColorStop(.45,"#268e9ada"); water.addColorStop(1,"#f5ffffaa");
  c.fillStyle = water;
  c.beginPath(); c.moveTo(-42,-6); c.bezierCurveTo(-25,24,-32,160,-55,194);
  c.lineTo(57,194); c.bezierCurveTo(31,146,56,12,39,-6); c.fill();
  for (let i=0; i<33; i++) {
    const x = -40 + 2.45*i;
    c.strokeStyle = i%3 ? "#fff7cf55" : "#00394247";
    c.lineWidth = 1.2 + sin(i*9);
    c.beginPath(); c.moveTo(x,-4);
    c.bezierCurveTo(x+8,16,x*.89+6,99,x*1.3+sin(t*7+i)*3,192);
    c.stroke();
  }
  for(let i=0;i<26;i++){
    const y = ((t*1.7+i*.618)%1)**2*184;
    oval(c, (i-12)*3.1+sin(y*.036+i)*2,y,1.2,4+y*.06,"#fffee588");
    oval(c, sin(i*43+t)*54,192+cos(i*12+t*4)*7,6,3,"#fffde5c9");
  }
  for(let i=0;i<3;i++){
    const x = [-88,26,114][i]+sin(t+i)*6, y = [196,222,200][i]+cos(2*t+i)*3;
    glow(c,x,y-5,28,"#ffcb43ce");
    for(let k=-2;k<=2;k++) {
      c.save(); c.translate(x,y); c.rotate(k*.65);
      oval(c,0,-9,5,10,i===1?"#ffa52f":"#f78091"); c.restore();
    }
    oval(c,x,y-7,6,4,"#fff8a3");
  }
  c.restore();
}

function activity(c: Pen, props: HTMLImageElement, id: number, t: number) {
  const f = t % 8 / 8;
  if (id === 0 || id === 4) {
    const x = id === 0 ? 457 : 361;
    for(let i=0;i<22;i++){
      oval(c,x+sin(i*34)*62,545+i*3.3+sin(t*3+i),6+5*sin(i+t*4),1,"#ffdd8799");
    }
    const boat: Box = id === 0 ? [21,863,373,303] : [838,850,404,326];
    const near = (1-cos(t*.64))*.5;
    const w = 65+57*near;
    c.drawImage(props,...boat,x-w/2-33*near,557+50*near-w*.8+2*sin(t*3),w,w*.8);
  } else if (id === 1) {
    const w = 26+118*f;
    c.save(); c.globalAlpha = ease(f*10)*ease((1-f)*10);
    c.drawImage(props,416,914,410,253,561-226*f-w/2,503+119*f-w*.60,w,w*.60);
    c.restore();
    for(let i=0;i<25;i++){
      oval(c,90+(i*31)%507+sin(t+i)*26,282+(i*81+t*43)%320,4,2,"#ffd2de");
    }
  } else if (id === 2) {
    const x = 518 + 54*sin(t), y = 222 + 24*cos(t*2);
    c.strokeStyle = "#ea9e3d"; c.lineWidth = 2;
    c.beginPath(); c.moveTo(455,395); c.quadraticCurveTo(x-52,y+110,x,y); c.stroke();
    c.fillStyle = "#e03164"; c.beginPath();
    c.moveTo(x,y-32); c.lineTo(x+25,y); c.lineTo(x,y+36); c.lineTo(x-25,y); c.fill();
    c.fillStyle = "#ffca28"; c.beginPath(); c.moveTo(x,y-32); c.lineTo(x,y+36); c.lineTo(x-25,y); c.fill();
  } else if (id === 3) {
    c.save(); c.translate(122+430*f,553+sin(t*6)*2); c.fillStyle = "#713910";
    c.beginPath(); c.moveTo(-25,0); c.quadraticCurveTo(-9,-34,8,-9);
    c.bezierCurveTo(24,-3,8,-45,35,-31); c.lineTo(36,-25);
    c.bezierCurveTo(20,-32,39,23,-24,9); c.fill();
    c.lineWidth=4; c.strokeStyle="#713910";
    for(let i=0;i<4;i++){
      const x = [-21,-16,8,13][i];
      c.beginPath(); c.moveTo(x,6); c.lineTo(x+7*sin(t*7+i*3),30); c.stroke();
    }
    c.restore();
    for(let i=0;i<54;i++) oval(c,78+(t*96+i*53)%550,482+(i*37)%134,5,1,"#ffe2a777");
  } else {
    // A distant herd crosses the sunlit ridge behind the foreground grass.
    for (let i=0;i<3;i++) {
      const stride=t*5+i*4;
      c.save();
      c.translate(555-186*(t%22)/22+39*i,563+9*i+sin(stride)*1.3);
      c.scale(i === 1 ? .64 : 1, i === 1 ? .64 : 1);
      oval(c,0,0,18,11,"#583619");
      oval(c,-14,-6,8,9,"#583619");
      oval(c,-21,-8,4,3,"#583619");
      c.strokeStyle="#583619"; c.lineWidth=2.4;
      for(let k=0;k<4;k++){
        const x=[-11,-7,8,12][k];
        c.beginPath(); c.moveTo(x,5); c.lineTo(x+3*sin(stride+k*3),20); c.stroke();
      }
      c.restore();
    }
    for(let i=0;i<3;i++){
      const x=120+440*f-i*28, y=273+10*sin(t+i)+i*11;
      c.strokeStyle="#653916"; c.lineWidth=3;
      c.beginPath(); c.moveTo(x-10,y+6*sin(t*5)); c.lineTo(x,y+3); c.lineTo(x+10,y+6*sin(t*5)); c.stroke();
    }
  }
}

export function paintSuitcase(c: Pen, [kit, places, props]: HTMLImageElement[], id: number, ms: number, open: number) {
  const t=ms/1000;
  const arrive=ease(ms/1170);
  const setDown=ease((ms-630)/620);
  const unfold=ease((open-.31)/.53);
  const hinge=ease((open-.12)/.46);
  c.setTransform(c.canvas.width/1120,0,0,c.canvas.height/880,0,0);
  c.clearRect(0,0,1120,880);
  oval(c,818+(1-arrive)*632,742,200,20,"#743f1018");
  explorer(c,kit,props,id,t,open,arrive,false);
  c.save();
  const carry = 1-setDown;
  const step = 24*Math.abs(sin(3*PI*arrive));
  c.translate(360+(1-arrive)*632+249*carry,756-117*carry-step*carry);
  c.rotate(-.06*carry); c.scale(1-.43*carry,1-.43*carry); c.translate(-360,-756);
  oval(c,360,760,344,24,"#6f421426");
  c.drawImage(kit,541,735,700,316,10,504,700,267);
  lid(c,kit,hinge*1.68);
  if (carry>0) {
    c.strokeStyle="#834317"; c.lineWidth=13;
    c.beginPath();
    c.moveTo(287,548);
    c.quadraticCurveTo(287,548-165*carry,320,548-165*carry);
    c.lineTo(400,548-165*carry);
    c.quadraticCurveTo(433,548-165*carry,433,548);
    c.stroke();
  }
  if(unfold>0){
    c.save();
    c.translate(360,625);
    c.scale(.82+.18*unfold,unfold);
    c.translate(-360,-625);
    if(id===5){
      const y=431-155*ease((open-.5)*2)+10*sin(t*.7);
      glow(c,471,y,128,"#ffc531ee"); oval(c,471,y,46,46,"#fff2ab");
    }
    const town = towns[id];
    // Stagger three hinged panels before the full miniature settles.
    for(let i=0;i<3;i++) {
      const lift=ease((open-.31-i*.065)/.39);
      if (!lift) continue;
      const h=365*lift;
      c.drawImage(places,town[0]+town[2]*i/3,town[1],town[2]/3,town[3],42+212*i,625-h,213,h);
    }
    if (open>.84) {
      c.globalAlpha = ease((open-.84)/.15);
      activity(c,props,id,t);
    }
    c.restore();
  }
  c.drawImage(kit,541,875,700,176,10,622,700,149);
  latch(c,146,ease(open*7)); latch(c,568,ease((open-.04)*7));
  if(id===0 || id===4) waterfall(c,t,ease((open-.75)*4),id);
  if(open>.21){
    c.save();
    c.globalAlpha=ease((open-.21)*4);
    for(let i=0;i<42;i++){
      const life=(t*.49+i*.618)%1;
      const x=54+(i*139)%598+sin(i+t)*17, y=606-life*431;
      const r=sin(PI*life)*(1.1+.9*sin(i+t*4));
      glow(c,x,y,10*r,"#ffb729bb");
      oval(c,x,y,r,r*2,"#fffab3"); oval(c,x,y,r*2,r,"#fffab3");
    }
    if (id===0 || id===2 || id===4) {
      for(let i=0;i<10;i++){
        const x=110+54*i, y=415+30*sin(i*.53);
        glow(c,x,y,17+7*sin(t*3+i),"#ffb321bf");
        oval(c,x,y,3,4,"#fffbb0");
      }
    }
    c.restore();
  }
  c.restore();
  explorer(c,kit,props,id,t,open,arrive,true);
}

// Keep the lens in the same design coordinates and timebase as activity().
export function paintLens(c: Pen, id: number, ms: number, point: number[] | null, amount: number) {
  const t = ms / 1000;
  const f = t % 8 / 8;
  const near = (1 - cos(t * .64)) / 2;
  const tracks = [
    [457 - 33 * near, 531 + 27 * near],
    [561 - 226 * f, 495 + 84 * f],
    [518 + 54 * sin(t), 222 + 24 * cos(2 * t)],
    [122 + 430 * f, 552],
    [361 - 33 * near, 531 + 27 * near],
    [594 - 186 * (t % 22) / 22, 572],
  ];
  const [focusX, y] = point ?? tracks[id];
  const x = Math.max(166, focusX);
  const scale = c.canvas.width / 1120;
  c.save();
  c.translate(x, y);
  c.scale(amount, amount);
  c.beginPath();
  c.arc(0, 0, 151, 0, 2 * PI);
  c.save();
  c.clip();
  // Sample the freshly drawn frame before painting any of the brasswork.
  c.globalCompositeOperation = "copy";
  c.drawImage(c.canvas, (focusX-74)*scale, (y-74)*scale, 148*scale, 148*scale, -152,-152,304,304);
  c.globalCompositeOperation = "source-over";
  const glass = c.createRadialGradient(-38,-60,34,0,0,152);
  glass.addColorStop(0,"#c6fdff00");
  glass.addColorStop(.83,"#92efff13");
  glass.addColorStop(1,"#052e4288");
  c.fillStyle = glass;
  c.fill();
  c.lineCap = "round";
  c.beginPath();
  c.arc(0,0,130,3.6,4.36);
  c.strokeStyle="#ffffffa8";
  c.lineWidth=8;
  c.stroke();
  c.restore();

  const brass = c.createLinearGradient(-115,-115,115,115);
  ["#744116","#ffea92","#b46b26","#fff1ad","#8d4615"].forEach((color,i)=>brass.addColorStop(i/4,color));
  c.save();
  c.rotate(-.72);
  c.shadowColor="#43220d66";
  c.shadowBlur=9;
  c.shadowOffsetY=6;
  c.fillStyle="#61331a";
  c.beginPath();
  c.roundRect(-20,155,40,148,16);
  c.fill();
  c.shadowColor="transparent";
  c.fillStyle="#b57943";
  c.fillRect(-12,187,6,96);
  c.fillStyle=brass;
  c.fillRect(-23,151,46,33);
  c.fillRect(-21,283,42,11);
  c.restore();
  c.beginPath();
  c.arc(0,0,155,0,2*PI);
  c.strokeStyle="#593416";
  c.lineWidth=19;
  c.stroke();
  c.strokeStyle=brass;
  c.lineWidth=14;
  c.stroke();
  c.restore();
}

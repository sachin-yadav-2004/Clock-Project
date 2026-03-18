  function updateClock() {
    const now = new Date();
    const h = now.getHours() % 12;
    const m = now.getMinutes();
    const s = now.getSeconds();
    const ms = now.getMilliseconds();

    const secDeg   = (s + ms / 1000) * 6;
    const minDeg   = m * 6 + s * 0.1;
    const hourDeg  = h * 30 + m * 0.5;

    document.getElementById('sec').style.transform  = `rotate(${secDeg}deg)`;
    document.getElementById('min').style.transform  = `rotate(${minDeg}deg)`;
    document.getElementById('hour').style.transform = `rotate(${hourDeg}deg)`;

    const hh = String(now.getHours()).padStart(2,'0');
    const mm = String(m).padStart(2,'0');
    const ss = String(s).padStart(2,'0');
    document.getElementById('digital').textContent = `${hh}:${mm}:${ss}`;
  }

  updateClock();
  setInterval(updateClock, 50);
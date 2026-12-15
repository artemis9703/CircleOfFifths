const ctx = new AudioContext();

function playTone(freq, duration = 0.5) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    osc.connect(gain);
    gain.connect(ctx.destination);
    const now = ctx.currentTime;
    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.start(now);
    osc.stop(now + duration);
}

document.getElementById('a4').addEventListener('click', () => {
    if (ctx.state === 'suspended') ctx.resume();
    playTone(440);
});
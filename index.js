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

document.getElementById('c4').addEventListener('click', () => {
    if (ctx.state === 'suspended') ctx.resume();
    playTone(261.63);
});
document.getElementById('d4').addEventListener('click', () => {
    if (ctx.state === 'suspended') ctx.resume();
    playTone(293.7);
});
document.getElementById('e4').addEventListener('click', () => {
    if (ctx.state === 'suspended') ctx.resume();
    playTone(329.6);
});
document.getElementById('f4').addEventListener('click', () => {
    if (ctx.state === 'suspended') ctx.resume();
    playTone(349.2);
});
document.getElementById('g4').addEventListener('click', () => {
    if (ctx.state === 'suspended') ctx.resume();
    playTone(392.0);
});
document.getElementById('a4').addEventListener('click', () => {
    if (ctx.state === 'suspended') ctx.resume();
    playTone(440);
});
document.getElementById('b4').addEventListener('click', () => {
    if (ctx.state === 'suspended') ctx.resume();
    playTone(493.9);
});
document.getElementById('c5').addEventListener('click', () => {
    if (ctx.state === 'suspended') ctx.resume();
    playTone(523.3);
});
document.getElementById('d5').addEventListener('click', () => {
    if (ctx.state === 'suspended') ctx.resume();
    playTone(587.3);
});
document.getElementById('e5').addEventListener('click', () => {
    if (ctx.state === 'suspended') ctx.resume();
    playTone(659.3);
});
document.getElementById('f5').addEventListener('click', () => {
    if (ctx.state === 'suspended') ctx.resume();
    playTone(698.);5
});
document.getElementById('g5').addEventListener('click', () => {
    if (ctx.state === 'suspended') ctx.resume();
    playTone(784.0);
});
document.getElementById('a5').addEventListener('click', () => {
    if (ctx.state === 'suspended') ctx.resume();
    playTone(880.0);
});
document.getElementById('b5').addEventListener('click', () => {
    if (ctx.state === 'suspended') ctx.resume();
    playTone(987.8);
});

//BLACK KEYS

document.getElementById('c#4').addEventListener('click', () => {
    if (ctx.state === 'suspended') ctx.resume();
    playTone(277.2);
});
document.getElementById('d#4').addEventListener('click', () => {
    if (ctx.state === 'suspended') ctx.resume();
    playTone(311.1);
});
document.getElementById('f#4').addEventListener('click', () => {
    if (ctx.state === 'suspended') ctx.resume();
    playTone(370.0);
});
document.getElementById('g#4').addEventListener('click', () => {
    if (ctx.state === 'suspended') ctx.resume();
    playTone(415.3);
});
document.getElementById('a#4').addEventListener('click', () => {
    if (ctx.state === 'suspended') ctx.resume();
    playTone(466.2);
});
document.getElementById('c#5').addEventListener('click', () => {
    if (ctx.state === 'suspended') ctx.resume();
    playTone(554.4);
});
document.getElementById('d#5').addEventListener('click', () => {
    if (ctx.state === 'suspended') ctx.resume();
    playTone(622.3);
});
document.getElementById('f#5').addEventListener('click', () => {
    if (ctx.state === 'suspended') ctx.resume();
    playTone(740.0);
});
document.getElementById('g#5').addEventListener('click', () => {
    if (ctx.state === 'suspended') ctx.resume();
    playTone(830.6);
});
document.getElementById('a#5').addEventListener('click', () => {
    if (ctx.state === 'suspended') ctx.resume();
    playTone(932.3);
});

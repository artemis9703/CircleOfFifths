const ctx = new AudioContext();

const notes = {
    c4: 261.63, d4: 293.7, e4: 329.6, f4: 349.2, g4: 392, a4: 440, b4: 493.9,
    c5: 523.3, d5: 587.3, e5: 659.3, f5: 698.5, g5: 784, a5: 880, b5: 987.8,
    'c#4': 277.2, 'd#4': 311.1, 'f#4': 370, 'g#4': 415.3, 'a#4': 466.2,
    'c#5': 554.4, 'd#5': 622.3, 'f#5': 740, 'g#5': 830.6, 'a#5': 932.3
}

const open = ['c4', 'd4', 'e4', 'f4', 'g4', 'a4', 'b4', 'c5'];
const s1 = ['g4', 'a4', 'b4', 'c5', 'd5', 'e5', 'f#5', 'g5'];
const s2 = ['d4', 'e4', 'f#4', 'g4', 'a4', 'b4', 'c#5', 'd5'];
const s3 = ['a4', 'b4', 'c#5', 'd5', 'e5', 'f#5', 'g#5', 'a5'];
const s4 = ['e4', 'f#4', 'g#4', 'a4', 'b4', 'c#5', 'd#5', 'e5'];
const s5 = ['b4', 'c#5', 'd#5', 'e5', 'f#5', 'g#5', 'a#5', 'b5'];
const all = ['f#4', 'g#4', 'a#4', 'b4', 'c#5', 'd#5', 'f5', 'f#5'];
const f5 = ['c#4', 'd#4', 'f4', 'f#4', 'g#4', 'a#4', 'c5', 'c#5'];
const f4 = ['g#4', 'a#4', 'c5', 'c#5', 'd#5', 'f5', 'g5', 'g#5'];
const f3 = ['d#4', 'f4', 'g4', 'g#4', 'a#4', 'c5', 'd5', 'd#5'];
const f2 = ['a#4', 'c5', 'd5', 'd#5', 'f5', 'g5', 'a5', 'a#5'];
const f1 = ['f4', 'g4', 'a4', 'a#4', 'c5', 'd5', 'e5', 'f5'];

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

Object.keys(notes).forEach(id => {
    document.getElementById(id).addEventListener('click', () => {
        if (ctx.state === 'suspended') ctx.resume();
        playTone(notes[id]);
    });
});

document.getElementById('keyOpen').addEventListener('click', () => {
    if (ctx.state === 'suspended') ctx.resume();
    open.forEach((id, i) => {
        const key = document.getElementById(id);
        setTimeout(() => {
            key.classList.add('show-label');
            playTone(notes[id], 0.4);
        }, i * 300);
        setTimeout(() => key.classList.remove('show-label'), i * 300 + 250);
    });
});
document.getElementById('key1S').addEventListener('click', () => {
    if (ctx.state === 'suspended') ctx.resume();
    s1.forEach((id, i) => {
        const key = document.getElementById(id);
        setTimeout(() => {
            key.classList.add('show-label');
            playTone(notes[id], 0.4);
        }, i * 300);
        setTimeout(() => key.classList.remove('show-label'), i * 300 + 250);
    });
});
document.getElementById('key2S').addEventListener('click', () => {
    if (ctx.state === 'suspended') ctx.resume();
    s2.forEach((id, i) => {
        const key = document.getElementById(id);
        setTimeout(() => {
            key.classList.add('show-label');
            playTone(notes[id], 0.4);
        }, i * 300);
        setTimeout(() => key.classList.remove('show-label'), i * 300 + 250);
    });
});
document.getElementById('key3S').addEventListener('click', () => {
    if (ctx.state === 'suspended') ctx.resume();
    s3.forEach((id, i) => {
        const key = document.getElementById(id);
        setTimeout(() => {
            key.classList.add('show-label');
            playTone(notes[id], 0.4);
        }, i * 300);
        setTimeout(() => key.classList.remove('show-label'), i * 300 + 250);
    });
});
document.getElementById('key4S').addEventListener('click', () => {
    if (ctx.state === 'suspended') ctx.resume();
    s4.forEach((id, i) => {
        const key = document.getElementById(id);
        setTimeout(() => {
            key.classList.add('show-label');
            playTone(notes[id], 0.4);
        }, i * 300);
        setTimeout(() => key.classList.remove('show-label'), i * 300 + 250);
    });
});
document.getElementById('key5S').addEventListener('click', () => {
    if (ctx.state === 'suspended') ctx.resume();
    s5.forEach((id, i) => {
        const key = document.getElementById(id);
        setTimeout(() => {
            key.classList.add('show-label');
            playTone(notes[id], 0.4);
        }, i * 300);
        setTimeout(() => key.classList.remove('show-label'), i * 300 + 250);
    });
});
document.getElementById('key6').addEventListener('click', () => {
    if (ctx.state === 'suspended') ctx.resume();
    all.forEach((id, i) => {
        const key = document.getElementById(id);
        setTimeout(() => {
            key.classList.add('show-label');
            playTone(notes[id], 0.4);
        }, i * 300);
        setTimeout(() => key.classList.remove('show-label'), i * 300 + 250);
    });
});
document.getElementById('key5F').addEventListener('click', () => {
    if (ctx.state === 'suspended') ctx.resume();
    f5.forEach((id, i) => {
        const key = document.getElementById(id);
        setTimeout(() => {
            key.classList.add('show-label');
            playTone(notes[id], 0.4);
        }, i * 300);
        setTimeout(() => key.classList.remove('show-label'), i * 300 + 250);
    });
});
document.getElementById('key4F').addEventListener('click', () => {
    if (ctx.state === 'suspended') ctx.resume();
    f4.forEach((id, i) => {
        const key = document.getElementById(id);
        setTimeout(() => {
            key.classList.add('show-label');
            playTone(notes[id], 0.4);
        }, i * 300);
        setTimeout(() => key.classList.remove('show-label'), i * 300 + 250);
    });
});
document.getElementById('key3F').addEventListener('click', () => {
    if (ctx.state === 'suspended') ctx.resume();
    f3.forEach((id, i) => {
        const key = document.getElementById(id);
        setTimeout(() => {
            key.classList.add('show-label');
            playTone(notes[id], 0.4);
        }, i * 300);
        setTimeout(() => key.classList.remove('show-label'), i * 300 + 250);
    });
});
document.getElementById('key2F').addEventListener('click', () => {
    if (ctx.state === 'suspended') ctx.resume();
    f2.forEach((id, i) => {
        const key = document.getElementById(id);
        setTimeout(() => {
            key.classList.add('show-label');
            playTone(notes[id], 0.4);
        }, i * 300);
        setTimeout(() => key.classList.remove('show-label'), i * 300 + 250);
    });
});
document.getElementById('key1F').addEventListener('click', () => {
    if (ctx.state === 'suspended') ctx.resume();
    f1.forEach((id, i) => {
        const key = document.getElementById(id);
        setTimeout(() => {
            key.classList.add('show-label');
            playTone(notes[id], 0.4);
        }, i * 300);
        setTimeout(() => key.classList.remove('show-label'), i * 300 + 250);
    });
});
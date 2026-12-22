let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
	if (typeof window === "undefined") return null;
	const AudioContextCtor =
		window.AudioContext ||
		(window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

	if (!AudioContextCtor) return null;

	if (!audioCtx) {
		audioCtx = new AudioContextCtor();
	}

	if (audioCtx.state === "suspended") {
		audioCtx.resume().catch(() => {});
	}

	return audioCtx;
}

export function playKeyTick(isSpace = false): void {
	const ctx = getAudioContext();
	if (!ctx) return;

	const now = ctx.currentTime;


	const osc = ctx.createOscillator();
	const gain = ctx.createGain();

	osc.type = isSpace ? "triangle" : "square";
	const baseFreq = isSpace ? 190 : 520 + Math.random() * 140;
	osc.frequency.setValueAtTime(baseFreq, now);
	osc.frequency.exponentialRampToValueAtTime(90, now + 0.025);

	gain.gain.setValueAtTime(0.0001, now);
	gain.gain.linearRampToValueAtTime(isSpace ? 0.018 : 0.014, now + 0.003);
	gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.028);

	osc.connect(gain);
	gain.connect(ctx.destination);

	osc.start(now);
	osc.stop(now + 0.032);
}

export function playEnterBeep(): void {
	const ctx = getAudioContext();
	if (!ctx) return;

	const now = ctx.currentTime;
	const osc = ctx.createOscillator();
	const gain = ctx.createGain();

	osc.type = "sine";
	osc.frequency.setValueAtTime(740, now);
	osc.frequency.setValueAtTime(980, now + 0.045);

	gain.gain.setValueAtTime(0.0001, now);
	gain.gain.linearRampToValueAtTime(0.022, now + 0.01);
	gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);

	osc.connect(gain);
	gain.connect(ctx.destination);

	osc.start(now);
	osc.stop(now + 0.12);
}

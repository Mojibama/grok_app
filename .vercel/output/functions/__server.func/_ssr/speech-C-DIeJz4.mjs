// node_modules/.nitro/vite/services/ssr/assets/speech-C-DIeJz4.js
function clean(text) {
	return text.replace(/\(e\)/g, "").replace(/…/g, "").replace(/\s+/g, " ").trim();
}
function pickVoice() {
	const voices = window.speechSynthesis.getVoices();
	return voices.find((voice) => voice.lang.toLowerCase() === "fr-fr") ?? voices.find((voice) => voice.lang.toLowerCase().startsWith("fr")) ?? null;
}
function canSpeak() {
	return typeof window !== "undefined" && "speechSynthesis" in window;
}
function utterance(text) {
	const line = new SpeechSynthesisUtterance(clean(text));
	line.lang = "fr-FR";
	line.rate = .92;
	const voice = pickVoice();
	if (voice) line.voice = voice;
	return line;
}
function speak(text) {
	if (!canSpeak() || !clean(text)) return;
	window.speechSynthesis.cancel();
	window.speechSynthesis.speak(utterance(text));
}
function speakSequence(lines, onIndex) {
	if (!canSpeak()) {
		onIndex(-1);
		return () => {};
	}
	window.speechSynthesis.cancel();
	let index = 0;
	let stopped = false;
	const step = () => {
		if (stopped) return;
		if (index >= lines.length) {
			onIndex(-1);
			return;
		}
		onIndex(index);
		const line = utterance(lines[index] ?? "");
		line.onend = () => {
			index += 1;
			step();
		};
		line.onerror = () => {
			onIndex(-1);
		};
		window.speechSynthesis.speak(line);
	};
	step();
	return () => {
		stopped = true;
		window.speechSynthesis.cancel();
		onIndex(-1);
	};
}
export { speakSequence as n, speak as t };

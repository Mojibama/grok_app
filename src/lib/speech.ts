function clean(text: string) {
  return text.replace(/\(e\)/g, "").replace(/…/g, "").replace(/\s+/g, " ").trim();
}

function pickVoice() {
  const voices = window.speechSynthesis.getVoices();
  return (
    voices.find((voice) => voice.lang.toLowerCase() === "fr-fr") ??
    voices.find((voice) => voice.lang.toLowerCase().startsWith("fr")) ??
    null
  );
}

export function canSpeak() {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export function stopSpeaking() {
  if (!canSpeak()) return;
  window.speechSynthesis.cancel();
}

function utterance(text: string) {
  const line = new SpeechSynthesisUtterance(clean(text));
  line.lang = "fr-FR";
  line.rate = 0.92;
  const voice = pickVoice();
  if (voice) line.voice = voice;
  return line;
}

export function speak(text: string) {
  if (!canSpeak() || !clean(text)) return;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance(text));
}

export function speakSequence(lines: string[], onIndex: (index: number) => void) {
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

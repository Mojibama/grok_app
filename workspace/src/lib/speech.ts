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

/** Google Translate TTS URL (unofficial, works for short phrases). */
export function googleTtsUrl(text: string, lang = "fr") {
  const q = encodeURIComponent(clean(text).slice(0, 200));
  return `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${lang}&q=${q}`;
}

/**
 * Attempt to download pronunciation as MP3 via Google Translate TTS.
 * Falls back to opening the audio URL if CORS blocks the fetch.
 */
export async function downloadPronunciation(text: string, filename = "pronunciation") {
  const cleanText = clean(text);
  if (!cleanText) return;
  const url = googleTtsUrl(cleanText);
  const safeName = filename.replace(/[^\w\u0600-\u06FF\-]+/g, "_").slice(0, 40) || "pronunciation";

  try {
    const res = await fetch(url, { mode: "cors" });
    if (!res.ok) throw new Error("fetch failed");
    const blob = await res.blob();
    const objectUrl = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = objectUrl;
    a.download = `${safeName}.mp3`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(objectUrl), 2000);
  } catch {
    // CORS or network: open the TTS stream so the user can save from the player
    window.open(url, "_blank", "noopener,noreferrer");
  }
}

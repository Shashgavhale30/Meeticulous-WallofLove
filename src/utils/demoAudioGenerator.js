/**
 * Generates an in-memory PCM WAV Blob URL for demo audio previews so the
 * HTMLAudioElement player works natively offline and in sandboxed environments.
 */
const demoUrlCache = new Map();

function writeString(view, offset, str) {
  for (let i = 0; i < str.length; i += 1) {
    view.setUint8(offset + i, str.charCodeAt(i));
  }
}

export function getDemoAudioUrl({ trackId, durationSeconds = 16, baseFreq = 261.63 }) {
  const cacheKey = `${trackId}-${durationSeconds}-${baseFreq}`;
  if (demoUrlCache.has(cacheKey)) {
    return demoUrlCache.get(cacheKey);
  }

  const sampleRate = 22050;
  const totalSamples = Math.floor(sampleRate * durationSeconds);
  const buffer = new ArrayBuffer(44 + totalSamples * 2);
  const view = new DataView(buffer);

  // RIFF / WAVE header
  writeString(view, 0, 'RIFF');
  view.setUint32(4, 36 + totalSamples * 2, true);
  writeString(view, 8, 'WAVE');
  writeString(view, 12, 'fmt ');
  view.setUint32(16, 16, true); // PCM chunk size
  view.setUint16(20, 1, true); // Linear PCM
  view.setUint16(22, 1, true); // Mono
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeString(view, 36, 'data');
  view.setUint32(40, totalSamples * 2, true);

  // Soft pentatonic chord progression simulating warm podcast/story cadence
  const intervals = [1, 1.125, 1.25, 1.5, 1.25, 1.125];
  const segmentLength = durationSeconds / intervals.length;

  for (let i = 0; i < totalSamples; i += 1) {
    const t = i / sampleRate;
    const segIdx = Math.min(intervals.length - 1, Math.floor(t / segmentLength));
    const localT = t - segIdx * segmentLength;

    const noteEnv =
      Math.min(1, localT / 0.12) * Math.exp(-localT * 1.1) * 0.65 + 0.12;
    const globalFade =
      Math.min(1, t / 0.25) * Math.min(1, (durationSeconds - t) / 0.4);

    const freq = baseFreq * intervals[segIdx];
    const sample =
      (Math.sin(2 * Math.PI * freq * t) * 0.55 +
        Math.sin(2 * Math.PI * freq * 1.5 * t) * 0.2 +
        Math.sin(2 * Math.PI * freq * 2 * t) * 0.12) *
      noteEnv *
      globalFade;

    const int16 = Math.max(-1, Math.min(1, sample * 0.35)) * 0x7fff;
    view.setInt16(44 + i * 2, int16, true);
  }

  const blob = new Blob([buffer], { type: 'audio/wav' });
  const url = URL.createObjectURL(blob);
  demoUrlCache.set(cacheKey, url);
  return url;
}

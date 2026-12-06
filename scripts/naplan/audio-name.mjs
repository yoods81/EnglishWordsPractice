// Shared by build.mjs and audio.mjs: the voice and the mp3 file name for a listen-and-write item.
// The name comes from the spoken text + a salt, so it does not show the word.
import crypto from "node:crypto";
export const AUDIO_VOICE = "IKne3meq5aSn9XLyUdCD"; // ElevenLabs "Charlie" — built-in Australian voice (library voices need a paid plan)
export const audioFile = (text) => crypto.createHash("sha256").update(`ksm-naplan-audio-1|${AUDIO_VOICE}|${text}`).digest("hex").slice(0, 20) + ".mp3";

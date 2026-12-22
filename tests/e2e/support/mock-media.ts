import type { BrowserContext } from "playwright";

// Keep the mock study scenes playable when the external mock-media host is unavailable.
function createSilentAudio(durationSeconds: number): Buffer {
  const sampleRate = 8000;
  const bytesPerSample = 2;
  const dataLength = sampleRate * durationSeconds * bytesPerSample;
  const wave = Buffer.alloc(44 + dataLength);

  wave.write("RIFF", 0);
  wave.writeUInt32LE(36 + dataLength, 4);
  wave.write("WAVEfmt ", 8);
  wave.writeUInt32LE(16, 16);
  wave.writeUInt16LE(1, 20);
  wave.writeUInt16LE(1, 22);
  wave.writeUInt32LE(sampleRate, 24);
  wave.writeUInt32LE(sampleRate * bytesPerSample, 28);
  wave.writeUInt16LE(bytesPerSample, 32);
  wave.writeUInt16LE(bytesPerSample * 8, 34);
  wave.write("data", 36);
  wave.writeUInt32LE(dataLength, 40);

  return wave;
}

const audioFixtures = {
  "first-paragraph.mp3": createSilentAudio(5),
  "second-paragraph.mp3": createSilentAudio(8),
};

export async function mockExplanationAudio(context: BrowserContext) {
  for (const [filename, body] of Object.entries(audioFixtures)) {
    await context.route(`https://mocks.eduriam.com/${filename}`, (route) =>
      route.fulfill({
        contentType: "audio/wav",
        headers: { "Access-Control-Allow-Origin": "*" },
        body,
      }),
    );
  }
}

/* global AudioWorkletProcessor, sampleRate, registerProcessor, currentTime */
import { FIRResampler } from './audio-resampler.js';

class StageSyncCapture extends AudioWorkletProcessor {
  constructor() {
    super();
    this.resampler = new FIRResampler(sampleRate, 16000);
    this.chunk = new Float32Array(1024);
    this.offset = 0;
    this.total = 0;
    this.rawPeak = 0;
    this.rawEnergy = 0;
    this.rawFrames = 0;
    this.inputChannels = 0;
    this.originContextTime = null;
    this.write = (sample) => {
      this.chunk[this.offset++] = sample;
      this.total++;
      if (this.offset === this.chunk.length) {
        this.port.postMessage({ samples: this.chunk, firstSample: this.total - this.offset, rawPeak: this.rawPeak,
          rawRms: this.rawFrames ? Math.sqrt(this.rawEnergy / this.rawFrames) : 0,
          inputChannels: this.inputChannels, inputSampleRate: sampleRate,
          endContextTime: this.originContextTime + this.total / 16000 });
        this.offset = 0;
        this.rawPeak = 0; this.rawEnergy = 0; this.rawFrames = 0;
      }
    };
    this.port.onmessage = (event) => {
      if (event.data === 'flush') { this.offset = 0; this.rawPeak = 0; this.rawEnergy = 0; this.rawFrames = 0; }
    };
  }

  process(inputs, outputs) {
    // Outputs remain zero: microphone audio must never be sent to stage speakers.
    for (const output of outputs) for (const channel of output) channel.fill(0);
    if (this.originContextTime === null) this.originContextTime = currentTime;
    const channels = inputs[0] || [];
    this.inputChannels = channels.length;
    const frames = channels[0]?.length || outputs[0]?.[0]?.length || 128;
    for (let frame = 0; frame < frames; frame++) {
      let mono = 0;
      for (const channel of channels) {
        mono += channel[frame] / channels.length;
        this.rawPeak = Math.max(this.rawPeak, Math.abs(channel[frame]));
        this.rawEnergy += channel[frame] * channel[frame] / channels.length;
      }
      this.rawFrames++;
      this.resampler.push(mono, this.write);
    }
    return true;
  }
}
registerProcessor('stagesync-capture', StageSyncCapture);

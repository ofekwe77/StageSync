/** Stateful windowed-sinc resampler. The same implementation runs in AudioWorklet and tests. */
export class FIRResampler {
  constructor(inputRate, outputRate = 16000) {
    if (!Number.isFinite(inputRate) || inputRate < 8000 || inputRate > 192000 || outputRate < 8000 || outputRate > inputRate) {
      throw new RangeError('Unsupported audio sample rate.');
    }
    this.inputRate = inputRate;
    this.outputRate = outputRate;
    this.ratio = inputRate / outputRate;
    this.half = 32;
    this.taps = 64;
    this.phases = 256;
    this.ring = new Float32Array(256);
    this.inputIndex = -1;
    this.outputIndex = 0;
    this.filters = [];
    const cutoff = 0.45 * outputRate / inputRate;
    for (let phase = 0; phase < this.phases; phase++) {
      const filter = new Float64Array(this.taps);
      let sum = 0;
      const fraction = phase / this.phases;
      for (let tap = 0; tap < this.taps; tap++) {
        const distance = tap - this.half + 1 - fraction;
        const sinc = distance === 0 ? 2 * cutoff : Math.sin(2 * Math.PI * cutoff * distance) / (Math.PI * distance);
        // Blackman window gives useful anti-alias suppression at very modest cost.
        const position = tap / (this.taps - 1);
        const window = 0.42 - 0.5 * Math.cos(2 * Math.PI * position) + 0.08 * Math.cos(4 * Math.PI * position);
        filter[tap] = sinc * window;
        sum += filter[tap];
      }
      for (let tap = 0; tap < this.taps; tap++) filter[tap] /= sum;
      this.filters.push(filter);
    }
  }

  /** No per-sample allocation. Output is delayed by 32 input frames for the FIR lookahead. */
  push(sample, emit) {
    this.inputIndex++;
    this.ring[this.inputIndex & 255] = Number.isFinite(sample) ? sample : 0;
    const time = this.outputIndex * this.ratio;
    if (this.inputIndex < Math.floor(time) + this.half) return;
    const center = Math.floor(time);
    const phase = Math.min(this.phases - 1, Math.round((time - center) * this.phases));
    const filter = this.filters[phase];
    let value = 0;
    for (let tap = 0; tap < this.taps; tap++) {
      const source = center + tap - this.half + 1;
      if (source >= 0) value += this.ring[source & 255] * filter[tap];
    }
    emit(value);
    this.outputIndex++;
  }
}

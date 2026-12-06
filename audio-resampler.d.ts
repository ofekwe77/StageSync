export class FIRResampler {
  constructor(inputRate: number, outputRate?: number);
  readonly inputRate: number;
  readonly outputRate: number;
  push(sample: number, emit: (value: number) => void): void;
}

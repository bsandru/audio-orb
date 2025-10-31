/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * AudioWorklet processor for capturing PCM audio data.
 * Replaces the deprecated ScriptProcessorNode.
 */

// Type definitions for AudioWorklet (these run in a separate scope)
declare class AudioWorkletProcessor {
  readonly port: MessagePort;
  process(
    inputs: Float32Array[][],
    outputs: Float32Array[][],
    parameters: Record<string, Float32Array>
  ): boolean;
}

declare function registerProcessor(
  name: string,
  processorCtor: typeof AudioWorkletProcessor
): void;

class AudioCaptureProcessor extends AudioWorkletProcessor {
  process(inputs: Float32Array[][], outputs: Float32Array[][], parameters: Record<string, Float32Array>): boolean {
    const input = inputs[0];

    if (input && input.length > 0) {
      const channelData = input[0]; // Get first channel

      // Send the audio data to the main thread
      this.port.postMessage({
        type: 'audioData',
        data: channelData
      });
    }

    // Return true to keep the processor alive
    return true;
  }
}

registerProcessor('audio-capture-processor', AudioCaptureProcessor);


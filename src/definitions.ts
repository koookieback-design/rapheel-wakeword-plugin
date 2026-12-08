
import type { PluginListenerHandle } from '@capacitor/core';

export interface WakewordStartOptions {
  startPaused?: boolean;
}

export interface WakewordDetectedEvent {
  phrase: string;
  confidence?: number;
}

export interface WakewordPlugin {
  start(options?: WakewordStartOptions): Promise<{ running: boolean }>;

  stop(): Promise<void>;

  pauseListening(): Promise<void>;

  resumeListening(): Promise<void>;

  isRunning(): Promise<{ running: boolean }>;

  addListener(
    eventName: 'wakewordDetected',
    listenerFunc: (event: WakewordDetectedEvent) => void
  ): Promise<PluginListenerHandle>;
}

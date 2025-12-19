
export type GenerationStatus = 'idle' | 'uploading' | 'processing' | 'done' | 'error';

export interface VideoGenerationConfig {
  aspectRatio: '16:9' | '9:16';
  resolution: '720p' | '1080p';
}

export interface AppState {
  image: string | null;
  videoUrl: string | null;
  status: GenerationStatus;
  progress: number;
  error: string | null;
}

declare global {
  /**
   * AIStudio interface for API key management.
   */
  interface AIStudio {
    hasSelectedApiKey: () => Promise<boolean>;
    openSelectKey: () => Promise<void>;
  }

  interface Window {
    // Use the AIStudio type and add readonly modifier to match the environment's pre-configured global definition.
    readonly aistudio: AIStudio;
    webkitAudioContext: typeof AudioContext;
  }
}

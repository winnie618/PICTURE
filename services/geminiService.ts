
import { GoogleGenAI } from "@google/genai";

export class GeminiService {
  private static async getAI() {
    // Always use process.env.API_KEY directly when initializing the GoogleGenAI instance.
    return new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  static async generateVeoVideo(
    base64Image: string,
    prompt: string,
    config: { aspectRatio: '16:9' | '9:16'; resolution: '720p' | '1080p' },
    onStatusChange: (status: string) => void
  ): Promise<string> {
    // Create a new GoogleGenAI instance right before making an API call to ensure it uses the most up-to-date key.
    const ai = await this.getAI();
    
    // Extract base64 content and mime type from data URL.
    const imageData = base64Image.split(',')[1];
    const mimeType = base64Image.split(';')[0].split(':')[1];

    onStatusChange("Initializing Veo generation...");

    try {
      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: prompt,
        image: {
          imageBytes: imageData,
          mimeType: mimeType,
        },
        config: {
          numberOfVideos: 1,
          resolution: config.resolution,
          aspectRatio: config.aspectRatio
        }
      });

      onStatusChange("Video generation started. This may take a few minutes...");

      while (!operation.done) {
        // Use a 10-second polling interval as recommended in the guidelines.
        await new Promise(resolve => setTimeout(resolve, 10000));
        operation = await ai.operations.getVideosOperation({ operation: operation });
        onStatusChange("Weaving frames together... still processing.");
      }

      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (!downloadLink) {
        throw new Error("No video URI returned from the API.");
      }

      // Append API key when fetching from the download link.
      const response = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error("Requested entity was not found. Please try re-selecting your API key.");
        }
        throw new Error(`Failed to fetch video content: ${response.statusText}`);
      }

      const blob = await response.blob();
      return URL.createObjectURL(blob);
    } catch (error: any) {
      console.error("Veo Error:", error);
      throw error;
    }
  }
}

import { GoogleGenAI, Type } from '@google/genai';

// Initialize the client.
// Note: For Veo, we will need to handle the key selection flow dynamically if required,
// but for the base setup we use the env key.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateImage = async (pageText: string, genre: string): Promise<string> => {
  try {
    const prompt = `Create a high-quality, cinematic book illustration for the following text. 
    Genre: ${genre}.
    Text: "${pageText.substring(0, 500)}..."
    Style: Detailed, atmospheric, digital art, photorealistic texture.
    No text in the image.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-image-preview',
      contents: {
        parts: [{ text: prompt }],
      },
      config: {
        imageConfig: {
            aspectRatio: "3:4",
            imageSize: "1K"
        }
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    throw new Error('No image generated');
  } catch (error) {
    console.error('Image generation error:', error);
    throw error;
  }
};

export const generateSummary = async (pageText: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Summarize the following book page in 3-4 sentences. Capture the mood and key events. Text: "${pageText}"`,
    });
    return response.text || 'Could not generate summary.';
  } catch (error) {
    console.error('Summary error:', error);
    return 'Failed to generate summary.';
  }
};

export const generatePortraits = async (pageText: string): Promise<{name: string, description: string}[]> => {
  // Step 1: Identify characters
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Identify the main characters present or mentioned in this text. Return a JSON list with 'name' and a short visual 'description' for an image generator. Text: "${pageText}"`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              description: { type: Type.STRING },
            },
            required: ['name', 'description'],
          },
        },
      },
    });
    
    const jsonStr = response.text;
    if (!jsonStr) return [];
    const characters = JSON.parse(jsonStr);
    return characters.slice(0, 3); // Limit to top 3 to save resources/time
  } catch (error) {
    console.error('Character ID error:', error);
    return [];
  }
};

export const generatePortraitImage = async (name: string, description: string): Promise<string> => {
   try {
    const prompt = `Character portrait of ${name}. Description: ${description}. Style: Digital painting, high detail, neutral background. Head and shoulders shot.`;
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-image-preview',
      contents: {
        parts: [{ text: prompt }],
      },
      config: {
        imageConfig: {
            aspectRatio: "1:1",
            imageSize: "1K"
        }
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return '';
   } catch (error) {
     console.error(`Portrait error for ${name}:`, error);
     return '';
   }
};

export const generatePageVideo = async (pageText: string, genre: string): Promise<string> => {
  // Check for API key selection for Veo
  if (typeof window !== 'undefined' && (window as any).aistudio) {
     const aiStudio = (window as any).aistudio;
     const hasKey = await aiStudio.hasSelectedApiKey();
     if (!hasKey) {
       const success = await aiStudio.openSelectKey();
       if (!success) {
          // Fallback handled by caller or generic error
       }
     }
  }

  // Create new instance to pick up potentially new key
  const aiVideo = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    const prompt = `Cinematic video scene for a book. Genre: ${genre}. Scene description derived from text: "${pageText.substring(0, 300)}...". High production value, 720p.`;
    
    let operation = await aiVideo.models.generateVideos({
      model: 'veo-3.1-fast-generate-preview',
      prompt: prompt,
      config: {
        numberOfVideos: 1,
        resolution: '720p',
        aspectRatio: '16:9'
      }
    });

    // Polling
    while (!operation.done) {
      await new Promise(resolve => setTimeout(resolve, 5000)); // 5s poll
      operation = await aiVideo.operations.getVideosOperation({operation: operation});
    }

    if (operation.error) {
       throw new Error(`Video generation failed: ${operation.error.message}`);
    }

    const videoUri = operation.response?.generatedVideos?.[0]?.video?.uri;
    if (!videoUri) throw new Error('No video URI returned');
    
    // Fetch bytes
    // We must ensure we get a valid response
    const videoRes = await fetch(`${videoUri}&key=${process.env.API_KEY}`);
    
    if (!videoRes.ok) {
        throw new Error(`Failed to download video: ${videoRes.status} ${videoRes.statusText}`);
    }

    const blob = await videoRes.blob();
    
    // CRITICAL: Explicitly set the MIME type to video/mp4.
    // Otherwise, it might be application/octet-stream which browsers won't play.
    const mp4Blob = new Blob([blob], { type: 'video/mp4' });
    
    // Convert Blob to Base64 Data URL for persistent storage compatibility
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(mp4Blob);
    });

  } catch (error) {
    console.error('Video generation error:', error);
    throw error;
  }
};

import { GoogleGenAI, Modality } from "@google/genai";
import type { Product } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const getProductType = (category: string): string => {
    switch (category) {
        case 'sneakers': return 'sneaker';
        case 'streetwear': return 'piece of streetwear clothing (hoodie, jacket, or t-shirt)';
        case 'accessories': return 'fashion accessory (hat, belt, or wallet)';
        default: return 'product';
    }
};

const parseBase64Image = (base64Data: string) => {
    const match = base64Data.match(/^data:(image\/\w+);base64,(.*)$/);
    if (!match) {
        throw new Error("Invalid base64 image data format");
    }
    return { mimeType: match[1], base64: match[2] };
};

const generateFromImageAndText = async (
    image: { base64: string; mimeType: string },
    prompt: string
): Promise<string[]> => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image-preview',
            contents: {
                parts: [
                    {
                        inlineData: {
                            data: image.base64,
                            mimeType: image.mimeType,
                        },
                    },
                    { text: prompt },
                ],
            },
            config: {
                responseModalities: [Modality.IMAGE, Modality.TEXT],
            },
        });

        const images: string[] = [];
        if (response.candidates && response.candidates.length > 0) {
            for (const part of response.candidates[0].content.parts) {
                if (part.inlineData) {
                    images.push(`data:${part.inlineData.mimeType};base64,${part.inlineData.data}`);
                }
            }
        }

        if (images.length === 0) {
            throw new Error("Image generation failed, no images were returned.");
        }
        return images;

    } catch (error) {
        console.error("Error generating images with Gemini API (multimodal from image):", error);
        throw new Error("Failed to process the image. Please check the console for more details.");
    }
};


export const generatePrototypeImages = async (
    product: Product,
    logo: { base64: string; mimeType: string } | null,
    colors: { primary: string; secondary: string; accent: string },
    customInstructions: string,
    initialContext?: string,
    seedImage?: { base64: string; mimeType: string } | null
): Promise<string[]> => {
    const productType = getProductType(product.category);

    const initialContextText = initialContext
        ? ` The overall design should capture the following theme, vibe, or keyword described by the user: "${initialContext}". This is a primary creative direction.`
        : '';
    const colorInstruction = ` The design must prominently feature this specific color palette: Primary color: ${colors.primary}, Secondary color: ${colors.secondary}, and an Accent color: ${colors.accent} for small details, logos, or highlights. Do not introduce other colors.`;
    const customInstructionText = customInstructions
        ? ` Additionally, apply the following specific user requests to the design: "${customInstructions}".`
        : '';

    if (seedImage || logo) {
        // With a seed product image and/or logo: Use multimodal generation
        const seedInstruction = seedImage
            ? `Use the provided product image as the primary visual reference.`
            : '';
        const logoInstruction = logo
            ? ` The logo should be integrated naturally into the design of the product.`
            : '';
        const prompt = `${seedInstruction} Generate 4 realistic, high-fashion product prototype images.
        The concept is a new ${productType} inspired by the design language of the "${product.name}" by ${product.brand}.
        ${initialContextText}
        The aesthetic must be edgy, avant-garde, and luxurious, targeting the high-fashion streetwear market, similar to brands like Chrome Hearts, Supreme, or Rick Owens.
        ${logoInstruction}
        ${colorInstruction}
        ${customInstructionText}
        Present the product on a clean, minimalist background (e.g., concrete, brushed metal, or a stark white studio setting) with dramatic, professional lighting that highlights textures and materials.
        Show different angles and variations of the concept. The images should look like a professional photoshoot for a product launch.`;

        try {
            const parts: any[] = [];
            if (seedImage) {
                parts.push({
                    inlineData: {
                        data: seedImage.base64,
                        mimeType: seedImage.mimeType,
                    },
                });
            }
            if (logo) {
                parts.push({
                    inlineData: {
                        data: logo.base64,
                        mimeType: logo.mimeType,
                    },
                });
            }
            parts.push({ text: prompt });

            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash-image-preview',
                contents: { parts },
                config: {
                    responseModalities: [Modality.IMAGE, Modality.TEXT],
                },
            });

            const images: string[] = [];
            if (response.candidates && response.candidates.length > 0) {
                for (const part of response.candidates[0].content.parts) {
                    if (part.inlineData) {
                        images.push(`data:${part.inlineData.mimeType};base64,${part.inlineData.data}`);
                    }
                }
            }

            if (images.length === 0) {
                throw new Error("Image generation failed, no images were returned.");
            }
            return images;

        } catch (error) {
            console.error("Error generating images with Gemini API (multimodal):", error);
            throw new Error("Failed to generate prototype images. Please check the console for more details.");
        }
    } else {
        // No logo: Use standard image generation
        const prompt = `Generate 4 realistic, high-fashion product prototype images.
        The concept is a new ${productType} inspired by the design language of the "${product.name}" by ${product.brand}.
        ${initialContextText}
        The aesthetic must be edgy, avant-garde, and luxurious, targeting the high-fashion streetwear market, similar to brands like Chrome Hearts, Supreme, or Rick Owens.
        ${colorInstruction}
        ${customInstructionText}
        Present the product on a clean, minimalist background (e.g., concrete, brushed metal, or a stark white studio setting) with dramatic, professional lighting that highlights textures and materials.
        Show different angles and variations of the concept. The images should look like a professional photoshoot for a product launch.`;

        try {
            const response = await ai.models.generateImages({
                model: 'imagen-4.0-generate-001',
                prompt: prompt,
                config: {
                    numberOfImages: 4,
                    outputMimeType: 'image/png',
                    aspectRatio: '1:1',
                },
            });

            if (!response.generatedImages || response.generatedImages.length === 0) {
                throw new Error("Image generation failed, no images were returned.");
            }

            return response.generatedImages.map(img => `data:image/png;base64,${img.image.imageBytes}`);
        } catch (error) {
            console.error("Error generating images with Gemini API:", error);
            throw new Error("Failed to generate prototype images. Please check the console for more details.");
        }
    }
};

export const generateImageVariants = async (base64Data: string): Promise<string[]> => {
    const image = parseBase64Image(base64Data);
    const prompt = `Generate 4 realistic, high-fashion product prototype images that are creative variations of the provided image.
    Maintain the core product type, color scheme, and overall aesthetic, but explore different angles, textures, lighting, and minor design details.
    The new images should feel like they are from the same professional product photoshoot, just showing different options.`;
    return generateFromImageAndText(image, prompt);
};

export const editImageWithText = async (base64Data: string, instruction: string): Promise<string[]> => {
    const image = parseBase64Image(base64Data);
    const prompt = `Based on the provided image, generate 4 new product prototypes that incorporate the following user instruction: "${instruction}".
    Apply the change as naturally as possible while preserving the overall high-quality aesthetic of the original image.
    The resulting images should look like professional product photos.`;
    return generateFromImageAndText(image, instruction.trim() ? prompt : 'Generate 4 variants of this image.');
};
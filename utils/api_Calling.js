// /utils/api_Calling.js

const fetch = require('node-fetch');
const fs = require('fs');

const HF_TOKEN = process.env.HF_API_TOKEN;

async function getAiImageScores(imagePath) {
    const imageData = fs.readFileSync(imagePath);
    const response = await fetch(process.env.HF_AI_IMAGE_DETECTOR_URL, {
        method: 'POST',
        headers: {
            Authorization: `Bearer ${HF_TOKEN}`,
            "Content-Type": "application/octet-stream",
        },
        body: imageData,
    });
    const result = await response.json();

    console.log("Hugging Face AI Detector Response:", result);

    if (Array.isArray(result)) {
        const artificialScore = result.find(res => res.label === 'artificial')?.score || 0;
        // --- THIS IS THE FIX ---
        // Changed 'real' to 'human' to match the actual API response label.
        const humanScore = result.find(res => res.label === 'human')?.score || 0;
        
        // The key for the returned object is still 'real' for consistency with the service file.
        return { artificial: artificialScore, real: humanScore };
    } else {
        const errorMessage = result.error || JSON.stringify(result);
        throw new Error(`Hugging Face API returned an invalid response: ${errorMessage}`);
    }
}

async function getTextSimilarity(sourceText, comparisonTexts) {
    const response = await fetch(process.env.HF_TEXT_SIMILARITY_URL, {
        method: 'POST',
        headers: { 
            Authorization: `Bearer ${HF_TOKEN}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            inputs: {
                source_sentence: sourceText,
                sentences: comparisonTexts,
            },
        }),
    });
    const result = await response.json();

    if (result.error) {
        throw new Error(`Hugging Face Text API Error: ${result.error}`);
    }
    return result;
}

module.exports = { getAiImageScores, getTextSimilarity };
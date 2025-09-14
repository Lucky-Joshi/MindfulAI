const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';

export const sendMessageToGemini = async (userMessage) => {
  // Fallback mock response if no API key
  if (!GEMINI_API_KEY || GEMINI_API_KEY === 'your_gemini_api_key_here') {
    return getMockResponse(userMessage);
  }

  try {
    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: `You are a compassionate AI mental health companion. Provide supportive, empathetic responses to help users with their mental wellbeing. Keep responses concise and helpful. User message: ${userMessage}`
          }]
        }]
      })
    });

    if (!response.ok) {
      throw new Error('Failed to get response from Gemini API');
    }

    const data = await response.json();
    return data.candidates[0].content.parts[0].text;
  } catch (error) {
    console.error('Gemini API error:', error);
    return getMockResponse(userMessage);
  }
};

const getMockResponse = (userMessage) => {
  const mockResponses = [
    "I understand you're going through something difficult. Remember that it's okay to feel this way, and you're not alone.",
    "Thank you for sharing that with me. It takes courage to open up about your feelings. How are you taking care of yourself today?",
    "I hear you, and your feelings are valid. Sometimes taking small steps can make a big difference. What's one small thing that usually makes you feel a little better?",
    "That sounds challenging. Remember that seeking support is a sign of strength, not weakness. Have you considered talking to a mental health professional?",
    "I'm here to listen and support you. While I can offer guidance, please remember that if you're having thoughts of self-harm, it's important to reach out to a crisis helpline or emergency services immediately."
  ];
  
  return mockResponses[Math.floor(Math.random() * mockResponses.length)];
};
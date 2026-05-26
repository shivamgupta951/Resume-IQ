const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions';
const MODEL = 'openai/gpt-3.5-turbo';

const getOpenRouterHeaders = () => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
});

export const analyzeResumeWithGemini = async (resumeText, jobDescription = '') => {
  try {
    const prompt = `You are an expert ATS (Applicant Tracking System) and career coach. Analyze the following resume${jobDescription ? ' against the provided job description' : ''}.

RESUME TEXT:
${resumeText}

${jobDescription ? `JOB DESCRIPTION:\n${jobDescription}` : ''}

Provide a comprehensive analysis in the following JSON format (respond ONLY with valid JSON, no markdown):
{
  "atsScore": <number 0-100>,
  "jobMatchScore": <number 0-100, or atsScore if no JD provided>,
  "formatScore": <number 0-100>,
  "readabilityScore": <number 0-100>,
  "keywordDensity": <number 0-100>,
  "sectionScores": {
    "contact": <number 0-100>,
    "summary": <number 0-100>,
    "experience": <number 0-100>,
    "education": <number 0-100>,
    "skills": <number 0-100>
  },
  "skillsFound": [<array of skills found in resume, max 20>],
  "missingSkills": [<array of important skills missing, especially from JD, max 15>],
  "strengths": [<array of 3-5 strong points>],
  "weaknesses": [<array of 3-5 areas to improve>],
  "suggestions": [<array of 5-8 specific actionable improvement suggestions>],
  "aiInsights": "<2-3 paragraph detailed analysis and personalized career advice>",
  "interviewQuestions": [<array of 5 likely interview questions based on this resume>],
  "parsedData": {
    "name": "<candidate name or empty string>",
    "email": "<email or empty string>",
    "phone": "<phone or empty string>",
    "location": "<location or empty string>",
    "summary": "<professional summary or empty string>",
    "skills": [<array of all skills found>],
    "certifications": [<array of certifications>],
    "languages": [<array of languages>]
  }
}`;

    const response = await fetch(OPENROUTER_URL, {
      method: 'POST',
      headers: getOpenRouterHeaders(),
      body: JSON.stringify({
        model: MODEL,
        messages: [
          {
            role: 'user',
            content: prompt,
          },
        ],
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`OpenRouter API Error: ${error.error?.message || response.statusText}`);
    }

    const data = await response.json();
    const text = data.choices[0].message.content;

    // Clean and parse JSON
    const cleaned = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    const parsed = JSON.parse(cleaned);
    return { success: true, data: parsed };
  } catch (error) {
    console.error('OpenRouter API Error:', error);
    return { success: false, error: error.message };
  }
};

export const generateInterviewQuestions = async (resumeText, jobRole = '') => {
  try {
    const prompt = `Based on this resume, generate 10 targeted interview questions${jobRole ? ` for a ${jobRole} role` : ''}.
    
RESUME:
${resumeText}

Respond ONLY with a JSON array of strings: ["question1", "question2", ...]`;

    const response = await fetch(OPENROUTER_URL, {
      method: 'POST',
      headers: getOpenRouterHeaders(),
      body: JSON.stringify({
        model: MODEL,
        messages: [{ role: 'user', content: prompt }],
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`OpenRouter API Error: ${error.error?.message || response.statusText}`);
    }

    const data = await response.json();
    const text = data.choices[0].message.content;
    const cleaned = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    return { success: true, questions: JSON.parse(cleaned) };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const optimizeForJob = async (resumeText, jobDescription) => {
  try {
    const prompt = `You are an expert resume optimizer. Given this resume and job description, provide specific optimization suggestions.

RESUME:
${resumeText}

JOB DESCRIPTION:
${jobDescription}

Respond ONLY with valid JSON:
{
  "tailoredSummary": "<optimized professional summary for this specific job>",
  "keywordsToAdd": [<list of important keywords to incorporate>],
  "experienceOptimizations": [<list of specific bullet point improvements>],
  "overallTips": [<list of 5 strategic tips to better align with this role>]
}`;

    const response = await fetch(OPENROUTER_URL, {
      method: 'POST',
      headers: getOpenRouterHeaders(),
      body: JSON.stringify({
        model: MODEL,
        messages: [{ role: 'user', content: prompt }],
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`OpenRouter API Error: ${error.error?.message || response.statusText}`);
    }

    const data = await response.json();
    const text = data.choices[0].message.content;
    const cleaned = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    return { success: true, data: JSON.parse(cleaned) };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

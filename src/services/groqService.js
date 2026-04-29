import axios from 'axios';

const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY || '';

const groqClient = axios.create({
  baseURL: 'https://api.groq.com/openai/v1',
  headers: {
    'Authorization': `Bearer ${GROQ_API_KEY}`,
    'Content-Type': 'application/json'
  }
});

export const fetchScholarshipsFromGroq = async (searchQuery = '') => {
  try {
    const prompt = `You are a scholarship data provider. Return a JSON array of real scholarships available right now (2024-2026). Include only actual, verified scholarships.
${searchQuery ? `Filter by: ${searchQuery}` : ''}

Return ONLY a valid JSON array with this structure (no markdown, no extra text):
[
  {
    "id": "unique-uuid",
    "title": "Scholarship Name",
    "provider": "Organization Name",
    "amount": "$50,000",
    "country": "Country",
    "degree": "bachelor|master|phd",
    "field": "Field of Study",
    "deadline": "YYYY-MM-DD",
    "description": "Short description",
    "requirements": ["requirement1", "requirement2"],
    "url": "https://example.com/apply"
  }
]

Return 6-8 current scholarships with accurate data.`;

    const response = await groqClient.post('/chat/completions', {
      model: 'mixtral-8x7b-32768',
      messages: [
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.3,
      max_tokens: 2000
    });

    let content = response.data.choices[0].message.content;
    try {
      // Strip markdown code block formatting if present
      content = content.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
      const scholarships = JSON.parse(content);
      return Array.isArray(scholarships) ? scholarships : [];
    } catch (e) {
      console.error('Failed to parse Groq response:', e);
      return [];
    }
  } catch (error) {
    console.error('Error fetching from Groq:', error);
    return [];
  }
};

export const searchScholarships = async (filters) => {
  const query = `
    Scholarships matching:
    - Degree: ${filters.degree || 'any'}
    - Country: ${filters.country || 'any'}
    - Field: ${filters.field || 'any'}
    - Min GPA: ${filters.gpa || 'any'}
  `;
  
  return fetchScholarshipsFromGroq(query);
};

export default groqClient;
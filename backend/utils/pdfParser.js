import pdfParse from 'pdf-parse/lib/pdf-parse.js';

export const extractTextFromPDF = async (buffer) => {
  try {
    const data = await pdfParse(buffer);
    return {
      success: true,
      text: data.text,
      pages: data.numpages,
      info: data.info,
    };
  } catch (error) {
    console.error('PDF parse error:', error);
    return { success: false, error: error.message };
  }
};

export const sanitizeText = (text) => {
  return text
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .replace(/[ \t]{2,}/g, ' ')
    .trim();
};

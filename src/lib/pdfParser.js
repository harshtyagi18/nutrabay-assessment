import PDFParser from "pdf2json";
import mammoth from "mammoth";

/**
 * Clean extracted text
 */
export function cleanText(text) {
  if (!text) return "";
  return text
    .toString()
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/**
 * Extract text from PDF using pdf2json (STABLE NODE ENGINE v10)
 * Bypasses all worker-related issues by using a pure-JS parser.
 */
export async function extractTextFromPDF(buffer) {
  return new Promise((resolve, reject) => {
    try {

      const pdfParser = new PDFParser(null, 1);

      pdfParser.on("pdfParser_dataError", (errData) => {
        console.error("PDF Parsing Error:", errData.parserError);
        reject(new Error(errData.parserError || "Unknown PDF parsing error"));
      });

      pdfParser.on("pdfParser_dataReady", () => {
        try {

          const rawText = pdfParser.getRawTextContent();
          
          if (!rawText || rawText.trim().length === 0) {
            reject(new Error("PDF extraction returned empty content. The PDF might be image-based or protected."));
          } else {
            resolve(cleanText(rawText));
          }
        } catch (e) {
          reject(e);
        }
      });


      pdfParser.parseBuffer(buffer);
    } catch (error) {
      console.error("PDF Parser Initialization Error:", error.message);
      reject(new Error(`Failed to initialize PDF parser: ${error.message}`));
    }
  });
}

/**
 * Extract text from DOCX
 */
export async function extractTextFromDOCX(buffer) {
  try {
    const result = await mammoth.extractRawText({ buffer });
    return cleanText(result.value);
  } catch (error) {
    throw new Error(`Failed to parse DOCX: ${error.message}`);
  }
}
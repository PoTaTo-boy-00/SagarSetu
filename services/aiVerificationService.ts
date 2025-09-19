// services/aiVerificationService.ts

// This is a placeholder for the actual Report interface
// In a real project, you might share this type between frontend and backend
interface Report {
  id: string;
  description: string;
  hasPhoto: boolean;
}

interface AIVerificationResult {
  prediction: "verified" | "rejected";
  confidence: number; // A score from 0.0 to 1.0
}

/**
 * Simulates calling a backend AI model to verify a report.
 * The logic here is a placeholder to mimic real-world AI behavior.
 * A real AI would analyze text, images, location data, etc.
 * @param report The report to be analyzed.
 * @returns A promise that resolves with the AI's prediction and confidence score.
 */
export const verifyReportWithAI = async (
  report: Report
): Promise<AIVerificationResult> => {
  console.log(`🤖 AI is analyzing report ${report.id}...`); // Simulate network delay

  await new Promise((resolve) =>
    setTimeout(resolve, 1000 + Math.random() * 1500)
  );

  let confidence = 0.75;
  let prediction: "verified" | "rejected" = "verified"; // Simple rule-based logic to simulate an AI model

  if (
    report.description.toLowerCase().includes("large") ||
    report.description.toLowerCase().includes("significant")
  ) {
    confidence += 0.2;
  }
  if (
    report.description.toLowerCase().includes("unconfirmed") ||
    report.description.toLowerCase().includes("maybe")
  ) {
    confidence -= 0.3;
  }
  if (!report.hasPhoto) {
    confidence -= 0.15; // Penalize reports without photos
  }
  if (report.description.length < 20) {
    confidence -= 0.4;
    prediction = "rejected";
  } // Clamp confidence between 0 and 1

  confidence = Math.max(0, Math.min(1, confidence));

  console.log(
    `✅ AI analysis for ${
      report.id
    } complete: Prediction=${prediction}, Confidence=${confidence.toFixed(2)}`
  );

  return { prediction, confidence };
};


import { GoogleGenAI, Type } from "@google/genai";
import type { AnalysisResult, Alert } from '../types';
import { AlertLevel, DisasterType } from '../types';

// This is a placeholder. In a real environment, the API key would be set in the environment variables.
const API_KEY = process.env.API_KEY;
if (!API_KEY) {
  // In a real app, you would have a more robust way to handle this,
  // but for this example, we'll proceed with a disabled API state.
  console.warn("API_KEY environment variable not set. Gemini API calls will be disabled.");
}

const ai = API_KEY ? new GoogleGenAI({ apiKey: API_KEY }) : null;

export const getAIInsights = async (
  mockData: Omit<AnalysisResult, 'alerts'>
): Promise<{ alerts: Alert[] }> => {
  if (!ai) {
    console.log("Gemini API is disabled. Returning fallback insights.");
    return {
      alerts: [
        {
          level: AlertLevel.Critical,
          message: `High congestion detected near Gate 3 (${mockData.summary.peakDensity}% density).`,
          suggestion: "Suggest rerouting crowd to Gate 5. Dispatch additional personnel to manage flow.",
        },
        {
          level: AlertLevel.Warning,
          message: `Unusual crowd movement (Panic Signature) detected at timestamp 30s.`,
          suggestion: "Monitor for potential stampede behavior. Make calming announcements and keep evacuation routes clear.",
        },
         {
          level: AlertLevel.Critical,
          message: `Stationary crowd cluster detected (Potential Medical Emergency) at 48s.`,
          suggestion: "Dispatch medical team to the location immediately. Instruct security to create a clear path for responders.",
        },
      ],
    };
  }
  
  const disasterEvents = mockData.frameData
    .map(f => f.disasterType)
    .filter((d, i, a) => d !== DisasterType.None && a.indexOf(d) === i); // Unique event types

  const prompt = `
    You are a crowd and disaster management expert AI for a system called CrowdShield.
    Analyze the following summary and event log from a video feed at a large public gathering.
    Based on the data, generate critical alerts and actionable suggestions for security and management authorities.
    The primary goals are to prevent stampedes, ensure crowd flow, and manage emergencies effectively.

    Data Summary:
    - Peak Crowd Density: ${mockData.summary.peakDensity}%
    - Average Crowd Density: ${mockData.summary.avgDensity}%
    - Maximum People Count: ${mockData.summary.maxPeople}
    - Average People Count: ${mockData.summary.avgPeople}

    Detected Event Signatures:
    ${disasterEvents.length > 0 ? `- ${disasterEvents.join('\n- ')}` : 'No specific disaster events detected.'}

    Your response must be a valid JSON array of objects.
    Focus on providing clear, concise, and actionable steps for on-ground personnel.
    If a "Panic" event is detected, prioritize instructions for de-escalation and safe evacuation routes.
    If a "Medical Emergency" is detected, provide instructions for clearing a path for responders.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              level: {
                type: Type.STRING,
                description: 'The severity of the alert. Must be one of: "Info", "Warning", "Critical".'
              },
              message: {
                type: Type.STRING,
                description: 'A concise message describing the alert.'
              },
              suggestion: {
                type: Type.STRING,
                description: 'A clear, actionable suggestion for the authorities.'
              }
            },
            required: ["level", "message", "suggestion"]
          }
        }
      }
    });

    const jsonString = response.text;
    const generatedAlerts: Alert[] = JSON.parse(jsonString);
    return { alerts: generatedAlerts };
    
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to get insights from Gemini AI. The API might be down or the key is invalid.");
  }
};
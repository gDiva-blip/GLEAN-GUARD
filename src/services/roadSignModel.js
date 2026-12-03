const API_URL = import.meta.env.VITE_ROAD_SIGN_API_URL?.trim();

/**
 * Sends an image to a configured prediction API. The API should accept multipart
 * form data under `image` and return { label: string, confidence: number }.
 * KodeVR's real export format/API is not assumed; adapt this boundary once known.
 */
export async function identifyRoadSign(imageFile) {
  if (!API_URL) {
    return {
      status: 'unavailable',
      message: 'The AI model is not connected yet. Add the KodeVR export or prediction API to enable recognition.',
    };
  }

  const formData = new FormData();
  formData.append('image', imageFile);

  let response;
  try {
    response = await fetch(API_URL, { method: 'POST', body: formData });
  } catch {
    throw new Error('Could not reach the model service. Check your connection and API URL.');
  }

  if (!response.ok) {
    throw new Error(`The model service returned an error (${response.status}).`);
  }

  const payload = await response.json();
  const label = payload.label ?? payload.class ?? payload.prediction;
  const confidence = Number(payload.confidence ?? payload.score);

  if (typeof label !== 'string' || !Number.isFinite(confidence)) {
    throw new Error('The model response must include a string label and numeric confidence.');
  }

  return { status: 'success', label, confidence };
}

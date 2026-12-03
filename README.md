# GLEAN-GUARD

A mobile-friendly road-sign assistant web app scaffold for pedestrians, passengers, and drivers. It includes a sign-learning catalog, image upload/camera capture, spoken explanations, and a model integration seam for the KodeVR-trained model when it is ready.

## Run locally

Requirements: Node.js 18 or newer and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To verify a production build:

```bash
npm run build
```

## Current status

The web app is implemented, but **the trained AI model is not connected yet**. Image selection and preview work now. Recognition will report that the model is unavailable until you configure a compatible prediction API. The app deliberately does not pretend a demo prediction is a real AI result.

## Connect the KodeVR model later

First check KodeVR's actual export/deployment options. The supported format/API is not confirmed, so do not assume that it exports ONNX, TensorFlow Lite, or any particular format.

### Option A: KodeVR provides a prediction API

1. Deploy or enable the model endpoint in KodeVR (or host a small backend that loads the exported model).
2. The endpoint should accept `POST` multipart form data with an `image` field.
3. It should return JSON such as:

```json
{
  "label": "stop",
  "confidence": 0.96
}
```

4. Create `.env.local` in the project root:

```env
VITE_ROAD_SIGN_API_URL=https://your-model-service.example/predict
```

5. Restart `npm run dev`. The scanner will send the chosen image to that endpoint.

The API response label should match one of the `id` values in `src/data/roadSigns.js`. If the service uses different field names or response shape, update `src/services/roadSignModel.js` to match it. Do not put secret API keys in a `VITE_` variable; browser variables are public. Put secrets on a backend instead, and configure the service's CORS policy for the app's origin.

### Option B: KodeVR exports a model file

Use the runtime that matches the exact exported format, and implement preprocessing and inference in `src/services/roadSignModel.js` (or create a backend API using that model). You will also need the model's input size, color/channel order, normalization, class-label order, output tensor format, and any post-processing details. Keep the labels in sync with the model's training class order. Large model files should generally be served as static assets or hosted, rather than committed to Git.

## Safety and limitations

- Use image scanning only when walking, riding as a passenger, or safely parked. Do not handle or look at the phone while driving.
- This project is an educational prototype, not a certified driving or legal-advice system. Always follow official local road rules and signs.
- Low-confidence or unfamiliar signs should be checked against an official local source; the app should never invent a meaning.
- Text-to-speech uses the browser/device voice and language availability.


## Multilingual audio and safety modes

The app defaults to English and provides English, Twi and French selectors in the header and beside identified-sign audio. Spoken explanations are accompanied by on-screen captions. Speech voice availability depends on the voices installed by the device/browser; Twi captions remain available even where a Twi speech voice is not installed.

The role guidance distinguishes:
- **Driver:** scan only before travelling or when safely parked. This prototype does not provide live driving alerts.
- **Passenger:** scanning is allowed only when it does not distract the driver or obstruct their view.
- **Pedestrian:** scan from a safe place away from moving traffic.

The scan screen includes an in-app live camera and a separate gallery picker. Camera access generally requires HTTPS (or localhost) and browser permission. The existing prediction API integration is unchanged; configure `VITE_ROAD_SIGN_API_URL` to connect a compatible model endpoint.

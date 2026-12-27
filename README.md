# speech-recognition

A speech to text converter: press Start Listening, speak, and copy the text. Built with React, Vite and `react-speech-recognition`.

**Live site:** https://kabeerchaturvedi.com/speech-recognition/

## Using it

1. Press **Start Listening** and allow the microphone.
2. Speak. The language is set to Indian English (`en-IN`) in `speech-app/src/App.jsx`.
3. Press **Stop Listening**, then **Copy Text**.

It relies on the browser's Web Speech API, so use Chrome or Edge. Browsers without that API show a message instead. Some browsers, Chrome included, send the audio to their own speech service to turn it into text.

## Run it locally

You need Node.js 22. The app lives in the `speech-app` folder.

```bash
cd speech-app
npm install
npm run dev
```

`npm run build` writes the production files to `speech-app/dist`.

## Deployment

Every push to `main` builds the site and publishes it to GitHub Pages through [`deploy.yml`](.github/workflows/deploy.yml). The repository's Pages source must be set to **GitHub Actions**.

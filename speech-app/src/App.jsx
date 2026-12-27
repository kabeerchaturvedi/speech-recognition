import "./App.css";
import "regenerator-runtime/runtime";
import SpeechRecognition, { useSpeechRecognition } from "react-speech-recognition";
import useClipboard from "react-use-clipboard";

const App = () => {
  const startListening = () => SpeechRecognition.startListening({ continuous: true, language: "en-IN" });
  const stopListening = () => SpeechRecognition.stopListening();
  const { transcript, browserSupportsSpeechRecognition } = useSpeechRecognition();
  const [isCopied, setCopied] = useClipboard(transcript, { successDuration: 2000 });

  if (!browserSupportsSpeechRecognition) {
    return <span>This browser does not support speech recognition. Please try Chrome or Edge.</span>;
  }

  return (
    <div>
      <h2>Speech to Text Converter</h2>
      <br />
      <p>Press Start Listening, allow the microphone, and your words appear below as you speak.</p>
      <div className="main-content">{transcript}</div>
      <div className="btn-style">
        <button onClick={setCopied}>{isCopied ? "Copied!" : "Copy Text"}</button>
        <button onClick={startListening}>Start Listening</button>
        <button onClick={stopListening}>Stop Listening</button>
      </div>
    </div>
  );
};

export default App;

import { useCallback, useEffect, useRef, useState } from 'react';

export type VoiceState = 'ready' | 'listening' | 'processing' | 'unsupported';

type SpeechRecognitionAlternative = {
  transcript: string;
  confidence: number;
};

type SpeechRecognitionResult = {
  isFinal: boolean;
  readonly length: number;
  [index: number]: SpeechRecognitionAlternative;
};

type SpeechRecognitionEvent = {
  results: SpeechRecognitionResult[];
};

type SpeechRecognitionErrorEvent = {
  error: string;
};

type SpeechRecognitionClass = {
  new (): SpeechRecognitionInstance;
};

type SpeechRecognitionInstance = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  onstart: (() => void) | null;
  onend: (() => void) | null;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEvent) => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
};

type WindowWithSpeech = Window & {
  SpeechRecognition?: SpeechRecognitionClass;
  webkitSpeechRecognition?: SpeechRecognitionClass;
};

export function useVoiceAssistant(onResult: (text: string) => void) {
  const [voiceState, setVoiceState] = useState<VoiceState>('ready');
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    const w = window as WindowWithSpeech;
    const SR = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (SR) {
      setSupported(true);
      const recognition = new SR();
      recognition.lang = 'en-US';
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => setVoiceState('listening');
      recognition.onend = () => setVoiceState('ready');
      recognition.onerror = (event) => {
        if (event.error !== 'aborted') {
          setVoiceState('ready');
        }
      };
      recognition.onresult = (event) => {
        const last = event.results[event.results.length - 1];
        const text = last?.[0]?.transcript?.trim();
        if (text && last?.isFinal) {
          setVoiceState('processing');
          onResult(text);
          // Short delay so the "processing" state is visible
          setTimeout(() => setVoiceState('ready'), 900);
        }
      };

      recognitionRef.current = recognition;
    } else {
      setSupported(false);
      setVoiceState('unsupported');
    }

    return () => {
      recognitionRef.current?.abort();
    };
  }, [onResult]);

  const startListening = useCallback(() => {
    const recognition = recognitionRef.current;
    if (!recognition) return;
    try {
      recognition.start();
    } catch {
      // Already started or another error — restart cleanly
      setVoiceState('ready');
    }
  }, []);

  const stopListening = useCallback(() => {
    recognitionRef.current?.stop();
    setVoiceState('ready');
  }, []);

  return {
    voiceState,
    supported,
    startListening,
    stopListening,
  };
}
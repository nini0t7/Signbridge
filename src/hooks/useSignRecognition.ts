"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  getDefaultConfig,
  initializeModel,
  recognizeStream,
  type RecognitionConfig,
  type RecognitionResult,
} from "@/lib/recognition-service";
import type { SignLanguageKey, SignMode } from "@/lib/sign-data";

interface UseSignRecognitionOptions {
  language?: SignLanguageKey;
  mode?: SignMode;
  onResult?: (result: RecognitionResult) => void;
  onError?: (error: Error) => void;
}

interface UseSignRecognitionState {
  isInitialized: boolean;
  isRecognizing: boolean;
  results: RecognitionResult[];
  confidence: number;
  error: Error | null;
}

export function useSignRecognition(options: UseSignRecognitionOptions = {}) {
  const { language = "isl", mode = "word", onResult, onError } = options;

  const [state, setState] = useState<UseSignRecognitionState>({
    isInitialized: false,
    isRecognizing: false,
    results: [],
    confidence: 0,
    error: null,
  });

  const abortControllerRef = useRef<AbortController | null>(null);
  const configRef = useRef<RecognitionConfig>(getDefaultConfig(language, mode));
  const onResultRef = useRef(onResult);
  const onErrorRef = useRef(onError);

  useEffect(() => {
    onResultRef.current = onResult;
  }, [onResult]);

  useEffect(() => {
    onErrorRef.current = onError;
  }, [onError]);

  useEffect(() => {
    configRef.current = getDefaultConfig(language, mode);
    abortControllerRef.current?.abort();

    let mounted = true;

    (async () => {
      setState((prev) => ({
        ...prev,
        isInitialized: false,
        isRecognizing: false,
        error: null,
        results: [],
        confidence: 0,
      }));

      try {
        await initializeModel(language);

        if (mounted) {
          setState((prev) => ({ ...prev, isInitialized: true, error: null }));
        }
      } catch (error) {
        const err = error instanceof Error ? error : new Error(String(error));
        if (mounted) {
          setState((prev) => ({ ...prev, error: err, isInitialized: false }));
        }
        onErrorRef.current?.(err);
      }
    })();

    return () => {
      mounted = false;
      abortControllerRef.current?.abort();
    };
  }, [language, mode]);

  const startRecognition = useCallback(
    async (videoElement: HTMLVideoElement) => {
      if (!state.isInitialized) {
        const error = new Error("Recognition service is not initialized yet.");
        setState((prev) => ({ ...prev, error }));
        onErrorRef.current?.(error);
        return;
      }

      abortControllerRef.current?.abort();
      const controller = new AbortController();
      abortControllerRef.current = controller;

      setState((prev) => ({ ...prev, isRecognizing: true, error: null }));

      try {
        for await (const result of recognizeStream(videoElement, configRef.current, controller.signal)) {
          if (controller.signal.aborted) {
            break;
          }

          setState((prev) => ({
            ...prev,
            results: [result, ...prev.results].slice(0, 10),
            confidence: result.confidence,
          }));
          onResultRef.current?.(result);
        }
      } catch (error) {
        if (controller.signal.aborted) {
          return;
        }

        const err = error instanceof Error ? error : new Error(String(error));
        setState((prev) => ({ ...prev, error: err }));
        onErrorRef.current?.(err);
      } finally {
        if (abortControllerRef.current === controller) {
          abortControllerRef.current = null;
        }

        setState((prev) => ({ ...prev, isRecognizing: false }));
      }
    },
    [state.isInitialized],
  );

  const stopRecognition = useCallback(() => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    setState((prev) => ({ ...prev, isRecognizing: false }));
  }, []);

  const clearResults = useCallback(() => {
    setState((prev) => ({ ...prev, results: [], confidence: 0 }));
  }, []);

  return useMemo(
    () => ({
      ...state,
      startRecognition,
      stopRecognition,
      clearResults,
    }),
    [state, startRecognition, stopRecognition, clearResults],
  );
}

"use client";

import { useRef } from "react";
import { ActionBar } from "./ActionBar";
import { CompareView } from "./CompareView";
import { DropZone } from "./DropZone";
import { ProcessingPanel } from "./ProcessingPanel";
import { StatusMessage } from "./StatusMessage";
import { useBackgroundRemoval } from "./useBackgroundRemoval";

export function BackgroundRemover() {
  const inputRef = useRef<HTMLInputElement>(null);
  const {
    file,
    previewUrl,
    resultUrl,
    error,
    isProcessing,
    note,
    progress,
    selectFile,
    reset,
    clearError,
  } = useBackgroundRemoval();

  const openPicker = () => inputRef.current?.click();

  return (
    <section className="w-full" aria-label="Background remover">
      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        className="sr-only"
        onChange={(event) => {
          const selectedFile = event.currentTarget.files?.[0];
          if (selectedFile) {
            void selectFile(selectedFile);
          }
          event.currentTarget.value = "";
        }}
      />

      {!file ? (
        <DropZone onFile={selectFile} onBrowse={openPicker} />
      ) : (
        <div className="grid gap-4">
          <div className="overflow-hidden rounded-lg border border-border bg-surface">
            {previewUrl ? (
              <CompareView
                originalUrl={previewUrl}
                resultUrl={resultUrl}
                isProcessing={isProcessing}
              />
            ) : null}
            {isProcessing ? (
              <ProcessingPanel progress={progress} note={note} />
            ) : null}
          </div>

          <ActionBar
            hasResult={Boolean(resultUrl)}
            isProcessing={isProcessing}
            resultUrl={resultUrl}
            onBrowse={openPicker}
            onReset={reset}
          />
        </div>
      )}

      {error ? (
        <StatusMessage message={error} onDismiss={clearError} onReset={reset} />
      ) : null}
    </section>
  );
}

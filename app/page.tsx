"use client";

import type { ChangeEvent } from "react";
import { useEffect, useRef, useState } from "react";

import { CVEditor } from "@/components/editor/CVEditor";
import { CVPreview } from "@/components/preview/CVPreview";
import { createDefaultDocument } from "@/lib/document/defaults";
import {
  createDocumentFromLegacyCV,
} from "@/lib/document/operations";
import type { CVDocument } from "@/lib/document/types";
import { isValidCVDocument } from "@/lib/document/validation";
import {
  loadDocumentCollection,
  saveDocumentCollection,
} from "@/lib/persistence/localStorage";
import type {
  CVDocumentCollection,
} from "@/lib/persistence/localStorage";

const STORAGE_KEY = "cv-studio-document";
const MAX_IMPORT_FILE_SIZE = 5 * 1024 * 1024;

type SaveStatus = "saving" | "saved" | "error";

function createCollection(
  documents: CVDocument[],
  activeDocumentId: string,
): CVDocumentCollection {
  return {
    version: 1,
    documents,
    activeDocumentId,
  };
}

function readImportedDocument(value: unknown): CVDocument | null {
  const candidate =
    value &&
    typeof value === "object" &&
    "document" in value
      ? value.document
      : value;

  if (isValidCVDocument(candidate)) {
    return candidate;
  }

  return createDocumentFromLegacyCV(candidate);
}

export default function HomePage() {
  const [documents, setDocuments] = useState<CVDocument[]>([]);
  const [activeDocumentId, setActiveDocumentId] = useState("");
  const [ready, setReady] = useState(false);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("saving");
  const [importError, setImportError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const latestCollectionRef = useRef<CVDocumentCollection>(
    createCollection([], ""),
  );

  const cv =
    documents.find((document) => document.id === activeDocumentId) ??
    null;

  function commitCollection(
    nextDocuments: CVDocument[],
    nextActiveDocumentId: string,
  ) {
    const nextCollection = createCollection(
      nextDocuments,
      nextActiveDocumentId,
    );

    latestCollectionRef.current = nextCollection;
    setDocuments(nextDocuments);
    setActiveDocumentId(nextActiveDocumentId);
  }

  function getUniqueDocumentName(baseName: string) {
    const existingNames = new Set(
      latestCollectionRef.current.documents.map(
        (document) => document.name.trim().toLowerCase(),
      ),
    );
    const normalizedBase = baseName.trim() || "Untitled CV";

    if (!existingNames.has(normalizedBase.toLowerCase())) {
      return normalizedBase;
    }

    let suffix = 2;
    let candidate = normalizedBase + " " + suffix;

    while (existingNames.has(candidate.toLowerCase())) {
      suffix += 1;
      candidate = normalizedBase + " " + suffix;
    }

    return candidate;
  }

  useEffect(() => {
    let collection = loadDocumentCollection();

    if (!collection) {
      let migratedDocument: CVDocument | null = null;

      try {
        const legacyRaw =
          window.localStorage.getItem(STORAGE_KEY);

        if (legacyRaw) {
          migratedDocument = readImportedDocument(
            JSON.parse(legacyRaw),
          );
        }
      } catch {
        // Ignore malformed legacy data and start with a fresh CV.
      }

      if (!migratedDocument) {
        migratedDocument = createDefaultDocument();
      }

      collection = createCollection(
        [migratedDocument],
        migratedDocument.id,
      );
    }

    latestCollectionRef.current = collection;
    setDocuments(collection.documents);
    setActiveDocumentId(collection.activeDocumentId);
    setReady(true);
  }, []);

  useEffect(() => {
    latestCollectionRef.current = createCollection(
      documents,
      activeDocumentId,
    );
  }, [documents, activeDocumentId]);

  useEffect(() => {
    if (!ready || !cv || documents.length === 0) return;

    setSaveStatus("saving");

    const timeout = window.setTimeout(() => {
      setSaveStatus(
        saveDocumentCollection(
          createCollection(documents, activeDocumentId),
        )
          ? "saved"
          : "error",
      );
    }, 350);

    return () => window.clearTimeout(timeout);
  }, [activeDocumentId, cv, documents, ready]);

  useEffect(() => {
    if (!ready) return;

    function persistLatestCollection() {
      const collection = latestCollectionRef.current;

      if (collection.documents.length > 0) {
        setSaveStatus(
          saveDocumentCollection(collection) ? "saved" : "error",
        );
      }
    }

    function handleVisibilityChange() {
      if (window.document.visibilityState === "hidden") {
        persistLatestCollection();
      }
    }

    window.addEventListener("pagehide", persistLatestCollection);
    window.document.addEventListener(
      "visibilitychange",
      handleVisibilityChange,
    );

    return () => {
      window.removeEventListener(
        "pagehide",
        persistLatestCollection,
      );
      window.document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange,
      );
    };
  }, [ready]);

  function updateActiveDocument(document: CVDocument) {
    const nextDocuments = documents.map((item) =>
      item.id === activeDocumentId ? document : item,
    );

    commitCollection(nextDocuments, activeDocumentId);
  }

  function createDocument() {
    const nextDocument = createDefaultDocument();
    nextDocument.name = getUniqueDocumentName(nextDocument.name);

    const nextDocuments = [...documents, nextDocument];

    commitCollection(nextDocuments, nextDocument.id);
  }

  function duplicateDocument() {
    if (!cv) return;

    const identity = createDefaultDocument();
    const now = new Date().toISOString();
    const duplicate: CVDocument = {
      ...cv,
      id: identity.id,
      name: getUniqueDocumentName(
        (cv.name || "Untitled CV") + " (copy)",
      ),
      createdAt: now,
      updatedAt: now,
      sections: cv.sections.map((section) => ({ ...section })),
    };

    commitCollection([...documents, duplicate], duplicate.id);
  }

  function renameDocument() {
    if (!cv) return;

    const requestedName = window.prompt(
      "Name this CV",
      cv.name || "Untitled CV",
    );

    if (requestedName === null) return;

    const name = requestedName.trim() || "Untitled CV";
    updateActiveDocument({
      ...cv,
      name,
      updatedAt: new Date().toISOString(),
    });
  }

  function deleteDocument() {
    if (!cv) return;

    const confirmed = window.confirm(
      documents.length === 1
        ? "Delete this CV and start a new one?"
        : "Delete this CV? This cannot be undone.",
    );

    if (!confirmed) return;

    if (documents.length === 1) {
      const replacement = createDefaultDocument();
      commitCollection([replacement], replacement.id);
      return;
    }

    const nextDocuments = documents.filter(
      (document) => document.id !== activeDocumentId,
    );
    commitCollection(nextDocuments, nextDocuments[0].id);
  }

  function resetDocument() {
    if (!cv) return;

    const confirmed = window.confirm(
      "Reset this CV? All current content will be removed.",
    );

    if (!confirmed) return;

    const blankDocument = createDefaultDocument();
    updateActiveDocument({
      ...blankDocument,
      id: cv.id,
      name: cv.name,
      createdAt: cv.createdAt,
    });
  }

  function exportDocument() {
    if (!cv) return;

    const payload = JSON.stringify(
      {
        version: cv.version,
        document: cv,
      },
      null,
      2,
    );

    const blob = new Blob([payload], {
      type: "application/json",
    });

    const url = URL.createObjectURL(blob);
    const anchor = window.document.createElement("a");
    const safeName =
      (cv.name || "cv")
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "") || "cv";

    anchor.href = url;
    anchor.download = safeName + ".json";
    anchor.click();

    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function importDocument() {
    fileInputRef.current?.click();
  }

  function handleImportFile(
    event: ChangeEvent<HTMLInputElement>,
  ) {
    const file = event.target.files?.[0];

    if (!file) return;

    setImportError("");

    if (file.size > MAX_IMPORT_FILE_SIZE) {
      setImportError(
        "That file is too large to import. Choose a CV backup under 5 MB.",
      );
      event.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      try {
        const imported = readImportedDocument(
          JSON.parse(String(reader.result)),
        );

        if (!imported) {
          setImportError(
            "That file does not contain a valid CV document.",
          );
          return;
        }

        const identity = createDefaultDocument();
        const now = new Date().toISOString();
        const importedDocument: CVDocument = {
          ...imported,
          id: identity.id,
          name: getUniqueDocumentName(
            imported.name.trim() || "Imported CV",
          ),
          createdAt: now,
          updatedAt: now,
        };

        const currentCollection = latestCollectionRef.current;
        commitCollection(
          [...currentCollection.documents, importedDocument],
          importedDocument.id,
        );
      } catch {
        setImportError(
          "Could not read that file as JSON.",
        );
      } finally {
        event.target.value = "";
      }
    };

    reader.onerror = () => {
      setImportError("Could not read that file.");
      event.target.value = "";
    };

    reader.readAsText(file);
  }

  function printDocument() {
    window.print();
  }

  if (!ready || !cv) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f5f5f3] px-6 text-sm text-gray-500">
        Loading CV Studio…
      </main>
    );
  }

  const saveMessage =
    saveStatus === "saving"
      ? "Saving in this browser…"
      : saveStatus === "saved"
        ? "Saved in this browser"
        : "Could not save here. Use Export to back up your CV.";

  return (
    <main className="min-h-screen bg-[#f5f5f3]">
      <header className="cv-app-header sticky top-0 z-20 border-b border-gray-200 bg-[#f5f5f3]/95 backdrop-blur print:hidden">
        <div className="mx-auto max-w-[1500px] space-y-3 px-5 py-3 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-base font-semibold tracking-tight text-gray-900">
                CV Studio
              </h1>
              <p className="text-xs text-gray-500">
                Your documents stay in this browser.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                onChange={handleImportFile}
                className="hidden"
              />

              <button
                type="button"
                onClick={importDocument}
                className="border border-gray-300 bg-white px-3 py-2 text-xs font-medium text-gray-700 transition hover:border-gray-500 hover:text-gray-900"
              >
                Import
              </button>

              <button
                type="button"
                onClick={exportDocument}
                className="border border-gray-300 bg-white px-3 py-2 text-xs font-medium text-gray-700 transition hover:border-gray-500 hover:text-gray-900"
              >
                Export
              </button>

              <button
                type="button"
                onClick={printDocument}
                className="bg-gray-900 px-3 py-2 text-xs font-medium text-white transition hover:bg-gray-700"
              >
                Print / PDF
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-end gap-2">
            <label className="min-w-[190px] flex-1">
              <span className="mb-1 block text-xs font-medium uppercase tracking-[0.08em] text-gray-500">
                Current CV
              </span>
              <select
                value={activeDocumentId}
                onChange={(event) =>
                  commitCollection(documents, event.target.value)
                }
                className="w-full border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-gray-700"
              >
                {documents.map((document) => (
                  <option key={document.id} value={document.id}>
                    {document.name || "Untitled CV"}
                  </option>
                ))}
              </select>
            </label>

            <button
              type="button"
              onClick={createDocument}
              className="border border-gray-300 bg-white px-3 py-2 text-xs font-medium text-gray-700 transition hover:border-gray-500"
            >
              New CV
            </button>
            <button
              type="button"
              onClick={duplicateDocument}
              className="border border-gray-300 bg-white px-3 py-2 text-xs font-medium text-gray-700 transition hover:border-gray-500"
            >
              Duplicate
            </button>
            <button
              type="button"
              onClick={renameDocument}
              className="border border-gray-300 bg-white px-3 py-2 text-xs font-medium text-gray-700 transition hover:border-gray-500"
            >
              Rename
            </button>
            <button
              type="button"
              onClick={deleteDocument}
              className="border border-gray-300 bg-white px-3 py-2 text-xs font-medium text-gray-700 transition hover:border-red-300 hover:text-red-600"
            >
              Delete
            </button>

            <span
              role="status"
              aria-live="polite"
              className={
                saveStatus === "error"
                  ? "ml-auto text-xs text-red-700"
                  : "ml-auto text-xs text-gray-500"
              }
            >
              {saveMessage}
            </span>
          </div>
        </div>
      </header>

      {importError ? (
        <div className="cv-import-error border-b border-red-200 bg-red-50 px-5 py-3 text-sm text-red-700 print:hidden">
          {importError}
        </div>
      ) : null}

      <div className="cv-layout mx-auto grid max-w-[1500px] lg:grid-cols-[430px_minmax(0,1fr)]">
        <CVEditor
          document={cv}
          onChange={updateActiveDocument}
          onReset={resetDocument}
        />
        <CVPreview document={cv} />
      </div>
    </main>
  );
}

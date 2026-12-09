import type { CVDocument } from "../document/types";
import { isValidCVDocument } from "../document/validation";

const STORAGE_KEY = "cv-studio-document";
const COLLECTION_STORAGE_KEY = "cv-studio-documents";

type StoredDocument = {
  version: number;
  document: CVDocument;
};

export type CVDocumentCollection = {
  version: 1;
  activeDocumentId: string;
  documents: CVDocument[];
};

function canUseStorage() {
  return typeof window !== "undefined";
}

export function loadDocument(): CVDocument | null {
  if (!canUseStorage()) return null;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);

    if (!raw) return null;

    const parsed: unknown = JSON.parse(raw);

    if (
      parsed &&
      typeof parsed === "object" &&
      "document" in parsed &&
      isValidCVDocument(parsed.document)
    ) {
      return parsed.document;
    }

    if (isValidCVDocument(parsed)) {
      return parsed;
    }

    return null;
  } catch {
    return null;
  }
}

export function loadDocumentCollection(): CVDocumentCollection | null {
  if (!canUseStorage()) return null;

  try {
    const raw = window.localStorage.getItem(
      COLLECTION_STORAGE_KEY,
    );

    if (raw) {
      const parsed: unknown = JSON.parse(raw);

      if (
        parsed &&
        typeof parsed === "object" &&
        "documents" in parsed &&
        Array.isArray(parsed.documents) &&
        parsed.documents.every(isValidCVDocument) &&
        parsed.documents.length > 0
      ) {
        const documents = parsed.documents;
        const requestedId =
          "activeDocumentId" in parsed &&
          typeof parsed.activeDocumentId === "string"
            ? parsed.activeDocumentId
            : "";

        return {
          version: 1,
          documents,
          activeDocumentId: documents.some(
            (document) => document.id === requestedId,
          )
            ? requestedId
            : documents[0].id,
        };
      }
    }
  } catch {
    // Fall through to the previous single-document save.
  }

  const legacyDocument = loadDocument();

  if (!legacyDocument) return null;

  return {
    version: 1,
    activeDocumentId: legacyDocument.id,
    documents: [legacyDocument],
  };
}

export function saveDocumentCollection(
  collection: CVDocumentCollection,
): boolean {
  if (
    !canUseStorage() ||
    collection.documents.length === 0 ||
    !collection.documents.every(isValidCVDocument) ||
    !collection.documents.some(
      (document) => document.id === collection.activeDocumentId,
    )
  ) {
    return false;
  }

  try {
    window.localStorage.setItem(
      COLLECTION_STORAGE_KEY,
      JSON.stringify(collection),
    );

    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // The collection is saved; keep reporting success if legacy cleanup is blocked.
    }

    return true;
  } catch {
    return false;
  }
}

export function saveDocument(document: CVDocument): boolean {
  if (!canUseStorage()) return false;

  try {
    const stored: StoredDocument = {
      version: document.version,
      document,
    };

    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(stored),
    );

    return true;
  } catch {
    return false;
  }
}

export function removeDocument(): boolean {
  if (!canUseStorage()) return false;

  try {
    window.localStorage.removeItem(STORAGE_KEY);
    window.localStorage.removeItem(COLLECTION_STORAGE_KEY);
    return true;
  } catch {
    return false;
  }
}

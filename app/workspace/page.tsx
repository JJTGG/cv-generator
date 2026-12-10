"use client";

import Link from "next/link";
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
type WorkspaceView = "dashboard" | "templates" | "editor";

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
  const [view, setView] = useState<WorkspaceView>("dashboard");
  const launchQueryHandledRef = useRef(false);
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
    if (!ready || launchQueryHandledRef.current) return;
    launchQueryHandledRef.current = true;
    const query = new URLSearchParams(window.location.search);
    const requestedTemplate = query.get("template");

    if (requestedTemplate === "professional" || requestedTemplate === "modern") {
      createDocument(requestedTemplate);
      window.history.replaceState(null, "", "/workspace");
      return;
    }

    if (query.get("view") === "templates") {
      setView("templates");
      window.history.replaceState(null, "", "/workspace");
    }
  }, [ready]);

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

  function createDocument(templateId = "professional") {
    const nextDocument = createDefaultDocument();
    nextDocument.name = getUniqueDocumentName(nextDocument.name);
    nextDocument.settings = { ...nextDocument.settings, templateId };

    const nextDocuments = [...documents, nextDocument];

    commitCollection(nextDocuments, nextDocument.id);
    setView("editor");
  }

  function openDocument(documentId: string) {
    commitCollection(documents, documentId);
    setView("editor");
  }

  function applyTemplate(templateId: string) {
    if (!cv) return;
    updateActiveDocument({
      ...cv,
      settings: { ...cv.settings, templateId },
      updatedAt: new Date().toISOString(),
    });
    setView("editor");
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
        setView("editor");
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
      <header className="cv-app-header sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur print:hidden">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-5 py-3 lg:px-8">
          <Link href="/" className="flex items-center gap-3" aria-label="CV Studio home">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-slate-950 text-xs font-bold text-white">CV</span>
            <span className="text-sm font-semibold tracking-tight text-slate-950">CV Studio</span>
          </Link>
          <nav className="flex items-center gap-1" aria-label="Workspace">
            <button type="button" onClick={() => setView("dashboard")} className={view === "dashboard" ? "rounded-lg bg-slate-100 px-3 py-2 text-sm font-medium text-slate-950" : "rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-slate-50"}>Overview</button>
            <button type="button" onClick={() => setView("templates")} className={view === "templates" ? "rounded-lg bg-slate-100 px-3 py-2 text-sm font-medium text-slate-950" : "rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-slate-50"}>Templates</button>
            {view === "editor" && <button type="button" onClick={() => setView("editor")} className="rounded-lg bg-slate-100 px-3 py-2 text-sm font-medium text-slate-950">Editor</button>}
          </nav>
          <div className="flex flex-wrap items-center gap-2">
            <span role="status" aria-live="polite" className={saveStatus === "error" ? "mr-2 text-xs text-red-700" : "mr-2 text-xs text-slate-500"}>{saveMessage}</span>
            <input ref={fileInputRef} type="file" accept="application/json,.json" onChange={handleImportFile} className="hidden" />
            <button type="button" onClick={importDocument} className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">Import</button>
            {view === "editor" && <>
              <button type="button" onClick={exportDocument} className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">Export</button>
              <button type="button" onClick={printDocument} className="rounded-lg bg-slate-950 px-3 py-2 text-sm font-medium text-white hover:bg-slate-800">Print / PDF</button>
            </>}
          </div>
        </div>
        {view === "editor" && <div className="border-t border-slate-100">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-end gap-2 px-5 py-3 lg:px-8">
            <label className="min-w-[200px] flex-1">
              <span className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">Current CV</span>
              <select value={activeDocumentId} onChange={(event) => commitCollection(documents, event.target.value)} className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-slate-500">
                {documents.map((document) => <option key={document.id} value={document.id}>{document.name || "Untitled CV"}</option>)}
              </select>
            </label>
            <button type="button" onClick={() => setView("templates")} className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50">New CV</button>
            <button type="button" onClick={duplicateDocument} className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50">Duplicate</button>
            <button type="button" onClick={renameDocument} className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50">Rename</button>
            <button type="button" onClick={deleteDocument} className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 hover:border-red-200 hover:text-red-700">Delete</button>
            <button type="button" onClick={() => setView("dashboard")} className="ml-auto px-3 py-2 text-xs font-medium text-slate-500 hover:text-slate-900">Back to overview</button>
          </div>
        </div>}
      </header>

      {importError ? (
        <div className="cv-import-error border-b border-red-200 bg-red-50 px-5 py-3 text-sm text-red-700 print:hidden">
          {importError}
        </div>
      ) : null}

      {view === "dashboard" ? (
        <section className="mx-auto max-w-[1440px] px-5 pb-16 pt-10 lg:px-8 lg:pt-14">
          <div className="grid gap-8 lg:grid-cols-[1.35fr_0.65fr]">
            <div className="rounded-3xl bg-slate-950 px-7 py-9 text-white sm:px-10 sm:py-12">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-200">Your CV workspace</p>
              <h1 className="mt-5 max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">Make your next move with a CV that feels like you.</h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-slate-300">Build, tailor, and export clear CVs from one private workspace. Your documents stay in this browser.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button type="button" onClick={() => setView("templates")} className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-blue-50">Create a CV</button>
                <button type="button" onClick={() => openDocument(cv.id)} className="rounded-xl border border-white/25 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10">Continue editing</button>
              </div>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-7 sm:p-8">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-slate-950">Workspace snapshot</p>
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">Private by default</span>
              </div>
              <div className="mt-7 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-slate-50 p-5"><p className="text-3xl font-semibold tracking-tight text-slate-950">{documents.length}</p><p className="mt-1 text-xs text-slate-500">CV{documents.length === 1 ? "" : "s"} in this browser</p></div>
                <div className="rounded-2xl bg-slate-50 p-5"><p className="text-3xl font-semibold tracking-tight text-slate-950">2</p><p className="mt-1 text-xs text-slate-500">Ready-to-use designs</p></div>
              </div>
              <p className="mt-5 text-xs leading-5 text-slate-500">No account needed. Export a backup before changing devices or clearing browser data.</p>
            </div>
          </div>
          <div className="mt-12 flex flex-wrap items-end justify-between gap-4">
            <div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Your documents</p><h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">Pick up where you left off</h2></div>
            <button type="button" onClick={() => setView("templates")} className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">Browse templates</button>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {documents.slice().sort((a,b) => b.updatedAt.localeCompare(a.updatedAt)).map((document) => (
              <article key={document.id} className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-lg hover:shadow-slate-900/5">
                <div className={document.settings.templateId === "modern" ? "mb-5 h-28 overflow-hidden rounded-xl bg-blue-50 p-4" : "mb-5 h-28 overflow-hidden rounded-xl bg-slate-100 p-4"}>
                  <div className="h-full rounded-md bg-white p-3 shadow-sm"><div className={document.settings.templateId === "modern" ? "h-2 w-20 rounded bg-blue-500" : "h-2 w-20 rounded bg-slate-800"}></div><div className="mt-3 h-1.5 w-14 rounded bg-slate-300"></div><div className="mt-4 h-1 w-full rounded bg-slate-100"></div><div className="mt-2 h-1 w-5/6 rounded bg-slate-100"></div><div className="mt-2 h-1 w-4/6 rounded bg-slate-100"></div></div>
                </div>
                <div className="flex items-start justify-between gap-3"><div><h3 className="font-semibold text-slate-950">{document.name || "Untitled CV"}</h3><p className="mt-1 text-xs text-slate-500">{document.settings.templateId === "modern" ? "Modern" : "Professional"} · Edited {new Date(document.updatedAt).toLocaleDateString()}</p></div><button type="button" onClick={() => openDocument(document.id)} className="rounded-lg bg-slate-950 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-800">Open</button></div>
              </article>
            ))}
            <button type="button" onClick={() => setView("templates")} className="flex min-h-[220px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center hover:border-slate-500 hover:bg-slate-50"><span className="grid h-10 w-10 place-items-center rounded-full bg-slate-100 text-xl text-slate-700">+</span><span className="mt-3 text-sm font-semibold text-slate-950">Create another CV</span><span className="mt-1 text-xs text-slate-500">Start with a template and tailor it</span></button>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-5"><p className="text-sm font-semibold text-slate-950">01 · Build</p><p className="mt-2 text-sm leading-6 text-slate-600">Add the experience, education, and projects that matter for your next role.</p></div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5"><p className="text-sm font-semibold text-slate-950">02 · Shape</p><p className="mt-2 text-sm leading-6 text-slate-600">Reorder sections, hide what you do not need, and choose a clean layout.</p></div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5"><p className="text-sm font-semibold text-slate-950">03 · Share</p><p className="mt-2 text-sm leading-6 text-slate-600">Print or save a readable PDF, and keep a JSON backup you control.</p></div>
          </div>
        </section>
      ) : view === "templates" ? (
        <section className="mx-auto max-w-[1440px] px-5 pb-16 pt-10 lg:px-8 lg:pt-14">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-700">Design library</p>
          <div className="mt-2 flex flex-wrap items-end justify-between gap-4"><div><h1 className="text-4xl font-semibold tracking-tight text-slate-950">Choose your starting point</h1><p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">Start a fresh CV with a layout, or apply a design to your current document.</p></div><button type="button" onClick={() => setView("dashboard")} className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">Back to overview</button></div>
          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            {[{id:"professional",name:"Professional",description:"A calm, traditional layout with clear hierarchy.",accent:"bg-slate-900",preview:"bg-slate-100"},{id:"modern",name:"Modern",description:"A crisp layout with a restrained blue accent.",accent:"bg-blue-600",preview:"bg-blue-50"}].map((template) => (
              <article key={template.id} className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
                <div className={template.preview + " p-7 sm:p-10"}><div className="mx-auto min-h-[260px] max-w-sm bg-white p-8 shadow-xl shadow-slate-900/10"><div className={template.accent + " h-3 w-28 rounded"}></div><div className="mt-3 h-2 w-20 rounded bg-slate-300"></div><div className="mt-8 space-y-2"><div className="h-1.5 w-full rounded bg-slate-100"></div><div className="h-1.5 w-5/6 rounded bg-slate-100"></div><div className="h-1.5 w-4/6 rounded bg-slate-100"></div></div><div className="mt-7 h-2 w-16 rounded bg-slate-400"></div><div className="mt-3 space-y-2"><div className="h-1.5 w-full rounded bg-slate-100"></div><div className="h-1.5 w-5/6 rounded bg-slate-100"></div><div className="h-1.5 w-11/12 rounded bg-slate-100"></div></div><div className="mt-7 h-2 w-20 rounded bg-slate-400"></div><div className="mt-3 space-y-2"><div className="h-1.5 w-full rounded bg-slate-100"></div><div className="h-1.5 w-3/4 rounded bg-slate-100"></div></div></div></div>
                <div className="flex flex-wrap items-center justify-between gap-4 p-6"><div><h2 className="text-lg font-semibold text-slate-950">{template.name}</h2><p className="mt-1 text-sm text-slate-500">{template.description}</p></div><div className="flex gap-2"><button type="button" onClick={() => createDocument(template.id)} className="rounded-xl bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800">Create CV</button><button type="button" onClick={() => applyTemplate(template.id)} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">Apply to current</button></div></div>
              </article>
            ))}
          </div>
        </section>
      ) : (
        <div className="cv-layout mx-auto grid max-w-[1500px] lg:grid-cols-[430px_minmax(0,1fr)]"><CVEditor document={cv} onChange={updateActiveDocument} onReset={resetDocument} /><CVPreview document={cv} /></div>
      )}
    </main>
  );
}

"use client";

import Image from "next/image";
import { useMemo, useRef, useState } from "react";
import { Download, ImagePlus, Loader2, Sparkles } from "lucide-react";
import { attirePresets } from "@/data/attirePresets";

type Filter = "all" | "women" | "men";

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All styles" },
  { id: "women", label: "Female" },
  { id: "men", label: "Male" },
];

export function SilteTryOnStudio() {
  const [filter, setFilter] = useState<Filter>("all");
  const [garmentId, setGarmentId] = useState(attirePresets[0].id);
  const [preview, setPreview] = useState("");
  const [result, setResult] = useState("");
  const [mode, setMode] = useState<"local-preview" | "ai">("local-preview");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const visible = useMemo(() => attirePresets.filter((p) => filter === "all" || p.gender === filter), [filter]);
  const selected = attirePresets.find((p) => p.id === garmentId) ?? attirePresets[0];

  function onFile(file?: File | null) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setMessage("Please choose an image file.");
      return;
    }
    setPreview(URL.createObjectURL(file));
    setResult("");
    setMessage("");
  }

  async function submit() {
    const file = fileRef.current?.files?.[0];
    if (!file) {
      setMessage("Choose a photo first.");
      return;
    }
    setBusy(true);
    setMessage("");
    const form = new FormData();
    form.append("image", file);
    form.append("garmentId", garmentId);
    try {
      const response = await fetch("/api/try-on", { method: "POST", body: form });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Try-on failed.");
      setResult(data.imageUrl);
      setMode(data.mode === "local-preview" ? "local-preview" : "ai");
      setMessage(data.note ?? "Preview ready.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-3">
        {filters.map((f) => {
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${active ? "bg-[#EAB308] text-[#0B0B0A]" : "border border-[#3a3835] text-white/75 hover:border-[#EAB308]/50 hover:text-white"}`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      <div className="-mx-4 overflow-x-auto px-4 pb-2 no-scrollbar">
        <div className="flex gap-4" style={{ minWidth: "max-content" }}>
          {visible.map((item) => {
            const active = item.id === garmentId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setGarmentId(item.id)}
                className={`group w-[220px] shrink-0 overflow-hidden rounded-[24px] border text-left transition sm:w-[260px] ${active ? "border-[#EAB308] bg-[#1C1A18] shadow-[0_0_0_1px_#EAB308]" : "border-[#2a2826] bg-[#161513] hover:border-white/20"}`}
                aria-pressed={active}
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-[#111110]">
                  <Image src={item.image} alt={item.name} fill sizes="260px" className="object-cover transition duration-500 group-hover:scale-[1.03]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute left-3 top-3">
                    <span className="rounded-full bg-black/45 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur">
                      {item.gender === "women" ? "Female" : "Male"}
                    </span>
                  </div>
                  {active && (
                    <div className="absolute right-3 top-3 rounded-full bg-[#EAB308] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#0B0B0A]">
                      Selected
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <p className="font-display text-lg font-semibold leading-snug text-white">{item.name}</p>
                  <p className="mt-2 line-clamp-2 text-xs leading-6 text-white/55">{item.description}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-[28px] border border-[#262420] bg-[#161513] p-6 sm:p-7">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#EAB308]">Your photo</p>
          <h3 className="mt-3 font-display text-2xl font-semibold text-white">Upload a clear portrait</h3>
          <p className="mt-2 text-sm leading-7 text-white/58">Use a front-facing photo with good lighting. Your image is used for this demo preview only.</p>

          <label
            htmlFor="tryon-photo"
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => { e.preventDefault(); setDragOver(false); onFile(e.dataTransfer.files?.[0]); }}
            className={`mt-6 flex min-h-[340px] cursor-pointer flex-col items-center justify-center rounded-[24px] border border-dashed px-6 py-10 text-center transition ${dragOver ? "border-[#EAB308] bg-[#EAB308]/5" : "border-[#3a3835] bg-[#111110] hover:border-[#EAB308]/40"}`}
          >
            {preview ? (
              <div className="relative h-[300px] w-full overflow-hidden rounded-2xl">
                <Image src={preview} alt="Your uploaded photo" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-contain" unoptimized />
              </div>
            ) : (
              <>
                <div className="grid h-14 w-14 place-items-center rounded-full border border-[#3a3835] bg-[#1a1918] text-[#EAB308]">
                  <ImagePlus className="h-6 w-6" />
                </div>
                <p className="mt-5 font-display text-2xl font-semibold text-white">Drag &amp; drop your photo</p>
                <p className="mt-2 max-w-sm text-sm leading-7 text-white/55">Or choose an image from your device. JPG or PNG works best.</p>
                <span className="mt-6 inline-flex rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white">Choose image</span>
              </>
            )}
          </label>
          <input
            id="tryon-photo"
            ref={fileRef}
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={(e) => onFile(e.target.files?.[0])}
          />
          {preview && (
            <button type="button" onClick={() => fileRef.current?.click()} className="mt-4 text-sm font-medium text-[#EAB308] underline decoration-[#EAB308]/40 underline-offset-4">
              Choose a different image
            </button>
          )}
        </div>

        <div className="rounded-[28px] border border-[#262420] bg-[#161513] p-6 sm:p-7">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#EAB308]">Selected garment</p>
          <div className="mt-5 flex gap-4 rounded-[22px] border border-[#2a2826] bg-[#111110] p-4">
            <div className="relative h-28 w-24 shrink-0 overflow-hidden rounded-xl">
              <Image src={selected.image} alt={selected.name} fill sizes="96px" className="object-cover" />
            </div>
            <div>
              <p className="font-display text-xl font-semibold text-white">{selected.name}</p>
              <p className="mt-2 text-sm leading-7 text-white/60">{selected.description}</p>
            </div>
          </div>

          <div className="mt-6 rounded-[22px] border border-[#2a2826] bg-[#111110] p-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">Preview result</p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">Side-by-side preview</p>
              <span className={`rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] ${mode === "ai" ? "bg-emerald-500/15 text-emerald-300" : "border border-[#EAB308]/30 bg-[#EAB308]/10 text-[#EAB308]"}`}>
                {mode === "ai" ? "AI generated" : "Local preview mode"}
              </span>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-[#2a2826] bg-[#0B0B0A]">
                {preview ? <Image src={preview} alt="Your photo" fill sizes="30vw" className="object-cover" unoptimized /> : null}
                <p className="absolute inset-x-0 bottom-0 bg-black/60 px-3 py-2 text-[11px] text-white/80">Your photo</p>
              </div>
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-[#EAB308]/30 bg-[#0B0B0A]">
                {result ? <Image src={result} alt="Try-on preview result" fill sizes="30vw" className="object-cover" unoptimized /> : <div className="grid h-full place-items-center"><Sparkles className="h-7 w-7 text-[#EAB308]/45" /></div>}
                <p className="absolute inset-x-0 bottom-0 bg-black/60 px-3 py-2 text-[11px] text-[#EAB308]">Selected garment</p>
              </div>
            </div>
            {result && (
              <a href={result} download="werabe-silte-tryon.png" className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#EAB308] hover:text-[#f3d06a]">
                <Download className="h-4 w-4" /> Download preview
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={submit}
            disabled={busy}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#DC2626] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#c81f1f] disabled:opacity-60"
          >
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            {busy ? "Generating..." : "Generate"}
          </button>

          <p aria-live="polite" className={`mt-4 text-sm leading-7 ${message ? "text-white/65" : "text-white/35"}`}>
            {message || "Demo mode. If an AI try-on provider is configured, it will be used automatically; otherwise you’ll get a graceful local preview."}
          </p>
        </div>
      </div>
    </div>
  );
}
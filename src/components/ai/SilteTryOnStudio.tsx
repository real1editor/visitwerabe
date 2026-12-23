"use client";

import { useRef, useState } from "react";
import { Download, Upload } from "lucide-react";
import { attirePresets } from "@/data/attirePresets";

export function SilteTryOnStudio() {
  const [garmentId, setGarmentId] = useState(attirePresets[0].id);
  const [gender, setGender] = useState<"all" | "women" | "men">("all");
  const [preview, setPreview] = useState("");
  const [result, setResult] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    const file = fileRef.current?.files?.[0];
    if (!file) return setMessage("Choose a photo first.");
    setBusy(true);
    const form = new FormData();
    form.append("image", file);
    form.append("garmentId", garmentId);
    try {
      const response = await fetch("/api/try-on", { method: "POST", body: form });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Try-on failed.");
      setResult(data.imageUrl);
      setMessage(data.note ?? "Generated preview ready.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="rounded-3xl border border-slate-200 bg-white p-5 text-obsidian">
      <h2 className="text-lg font-semibold">Silte Style AI — virtual attire studio</h2>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter garments">
        {(["all", "women", "men"] as const).map((value) => (
          <button key={value} type="button" onClick={() => setGender(value)} aria-pressed={gender === value} className={`rounded-full border px-3 py-1 text-xs font-semibold capitalize ${gender === value ? "border-obsidian bg-obsidian text-white" : "border-slate-300"}`}>{value}</button>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {attirePresets.filter((item) => gender === "all" || item.gender === gender).map((item) => (
          <button type="button" key={item.id} onClick={() => setGarmentId(item.id)} aria-pressed={garmentId === item.id} className={`rounded-xl border p-2 text-start text-[10px] ${garmentId === item.id ? "border-gold bg-amber-50" : "border-slate-200"}`}>
            {item.name}
          </button>
        ))}
      </div>
      <label htmlFor="tryon-photo" className="mt-4 block rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-4 text-center text-xs font-semibold">Choose image / drop a clear front-facing photo</label>
      <input id="tryon-photo" ref={fileRef} type="file" accept="image/*" aria-label="Upload a photo for virtual try-on" className="mt-1 block w-full text-xs" onChange={(event) => { const file = event.target.files?.[0]; if (file) setPreview(URL.createObjectURL(file)); }} />
      {preview ? <img src={preview} alt="Your upload" className="mt-3 h-48 w-full rounded-xl object-cover" /> : null}
      <button type="submit" disabled={busy} className="mt-3 inline-flex items-center gap-2 rounded-full bg-obsidian px-4 py-2 text-sm text-white">
        <Upload className="h-4 w-4" /> {busy ? "Generating…" : "Generate cultural look"}
      </button>
      {message ? <p role="status" aria-live="polite" className="mt-2 text-xs text-slate-600">{message}</p> : null}
      {result ? (
        <div className="mt-4">
          <img src={result} alt="Generated preview" className="h-56 w-full rounded-xl object-cover" />
          <a href={result} download="werabe-tryon.png" className="mt-2 inline-flex items-center gap-2 text-xs font-semibold text-obsidian"><Download className="h-3 w-3" /> Download</a>
        </div>
      ) : null}
      <p className="mt-3 text-[10px] text-slate-400">Demo mode. Uploaded photos are not stored.</p>
    </form>
  );
}

"use client";

import {
  AlignCenter, AlignLeft, AlignRight, Bold, Code, Eraser, FileDown, FileUp, ImagePlus, Italic, Link2,
  List, ListOrdered, Minus, PenLine, Redo2, Underline, Undo2,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { uploadImage } from "@/app/(panel)/actions";
import { cleanHtml } from "@/lib/html";
import { useToast } from "./Toast";

const escapeHtml = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
/** Plain Notepad text: blank lines start a new paragraph. */
const textToHtml = (text: string) =>
  text.trim().split(/\r?\n\s*\r?\n/).map((p) => `<p>${escapeHtml(p).replace(/\r?\n/g, "<br />")}</p>`).join("");

const BUTTONS = [
  ["bold", "Bold", Bold], ["italic", "Italic", Italic], ["underline", "Underline", Underline],
  ["insertUnorderedList", "Bullet list", List], ["insertOrderedList", "Numbered list", ListOrdered],
  ["justifyLeft", "Align left", AlignLeft], ["justifyCenter", "Centre", AlignCenter], ["justifyRight", "Align right", AlignRight],
  ["insertHorizontalRule", "Line", Minus], ["removeFormat", "Clear formatting", Eraser],
  ["undo", "Undo", Undo2], ["redo", "Redo", Redo2],
] as const;

export default function RichEditor({ value, onChange }: { value: string; onChange: (html: string) => void }) {
  const toast = useToast();
  const [code, setCode] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const emitted = useRef<string | null>(null);

  // Only rewrite the box when the value changed elsewhere, or the cursor would jump while typing.
  useEffect(() => {
    if (!code && box.current && value !== emitted.current) box.current.innerHTML = cleanHtml(value);
    if (!code) emitted.current = value;
  }, [value, code]);

  const emit = () => {
    emitted.current = box.current!.innerHTML;
    onChange(emitted.current);
  };

  const run = (command: string, argument?: string) => {
    box.current?.focus();
    document.execCommand(command, false, argument);
    emit();
  };

  const addLink = () => {
    const selection = window.getSelection();
    const range = selection?.rangeCount ? selection.getRangeAt(0).cloneRange() : null;
    const url = window.prompt("Paste the web address (https://…)")?.trim();
    if (!url) return;
    if (!/^(https?:\/\/|mailto:|tel:|\/)/.test(url)) return toast("The link must start with https://", true);
    box.current?.focus();
    if (range) { selection!.removeAllRanges(); selection!.addRange(range); }
    if (range && !range.collapsed) run("createLink", url);
    else run("insertHTML", `<a href="${escapeHtml(url)}">${escapeHtml(url)}</a>`);
  };

  const addPhoto = async (file: File | undefined) => {
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) return toast("Please choose a photo smaller than 2 MB", true);
    const form = new FormData();
    form.set("file", file);
    toast("Uploading photo…");
    const result = await uploadImage(form);
    if (!result.ok) return toast(result.error, true);
    const img = `<p><img src="${escapeHtml(result.url)}" alt="" /></p>`;
    if (code) onChange(value + img);
    else run("insertHTML", img);
  };

  const openFile = async (file: File | undefined) => {
    if (!file) return;
    if (file.size > 100_000) return toast("That file is too large (limit 100 KB)", true);
    if (value.trim() && !window.confirm("Replace what is in the editor with this file?")) return;
    const text = await file.text();
    emitted.current = null;
    onChange(cleanHtml(/\.html?$/i.test(file.name) ? text : textToHtml(text)));
  };

  const saveFile = (kind: "txt" | "html") => {
    const holder = document.createElement("div");
    holder.style.cssText = "position:fixed;left:-9999px";
    holder.innerHTML = cleanHtml(value);
    document.body.appendChild(holder);
    const content = kind === "html" ? value : holder.innerText;
    holder.remove();
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([content], { type: kind === "html" ? "text/html" : "text/plain" }));
    link.download = `content.${kind}`;
    link.click();
    URL.revokeObjectURL(link.href);
  };

  const tool = "flex h-8 min-w-8 items-center justify-center gap-1 rounded-lg px-1.5 text-xs font-semibold text-gray-700 hover:bg-amber-100";

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div className="flex flex-wrap items-center gap-0.5 border-b bg-amber-50/70 p-1">
        {!code && (
          <>
            <select className="h-8 rounded-lg border border-gray-200 bg-white px-1 text-xs" value="" aria-label="Text style"
              onChange={(e) => run("formatBlock", e.target.value)}>
              <option value="" disabled>Style</option>
              <option value="p">Normal text</option>
              <option value="h2">Big heading</option>
              <option value="h3">Small heading</option>
            </select>
            {BUTTONS.map(([command, label, Icon]) => (
              // preventDefault on mousedown keeps the selected text selected.
              <button key={command} type="button" className={tool} title={label} aria-label={label} onMouseDown={(e) => e.preventDefault()} onClick={() => run(command)}>
                <Icon className="h-4 w-4" />
              </button>
            ))}
            <label className={`${tool} cursor-pointer`} title="Text colour">
              A<input type="color" aria-label="Text colour" className="h-4 w-4 cursor-pointer" onChange={(e) => run("foreColor", e.target.value)} />
            </label>
            <button type="button" className={tool} title="Add link" aria-label="Add link" onMouseDown={(e) => e.preventDefault()} onClick={addLink}><Link2 className="h-4 w-4" /></button>
          </>
        )}
        <label className={`${tool} cursor-pointer`}>
          <ImagePlus className="h-4 w-4" />Photo
          <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={(e) => { addPhoto(e.target.files?.[0]); e.target.value = ""; }} />
        </label>
        <button type="button" className={`${tool} ml-auto border border-amber-300 bg-white`} onClick={() => { emitted.current = null; setCode(!code); }}>
          {code ? <><PenLine className="h-4 w-4" />Normal editor</> : <><Code className="h-4 w-4" />HTML code</>}
        </button>
      </div>

      {code ? (
        <textarea className="block min-h-72 w-full resize-y p-3 font-mono text-xs outline-none" value={value} spellCheck={false}
          aria-label="HTML code" placeholder="<h2>Heading</h2>&#10;<p>Your text</p>" onChange={(e) => onChange(e.target.value)} />
      ) : (
        <div ref={box} contentEditable suppressContentEditableWarning role="textbox" aria-multiline="true" aria-label="Content"
          className="rich max-h-[60vh] min-h-72 overflow-y-auto p-4 outline-none" onInput={emit}
          onPaste={(e) => {
            // Strip the hidden code that comes along when copying from Word or a web page.
            e.preventDefault();
            const html = e.clipboardData.getData("text/html");
            run("insertHTML", html ? cleanHtml(html) : escapeHtml(e.clipboardData.getData("text/plain")).replace(/\r?\n/g, "<br />"));
          }} />
      )}

      <div className="flex flex-wrap items-center gap-2 border-t bg-gray-50 px-3 py-1.5 text-xs text-gray-600">
        <label className="flex cursor-pointer items-center gap-1 font-semibold hover:text-amber-700">
          <FileUp className="h-3.5 w-3.5" />Open a .txt or .html file
          <input type="file" accept=".txt,.html,.htm,text/plain,text/html" className="sr-only" onChange={(e) => { openFile(e.target.files?.[0]); e.target.value = ""; }} />
        </label>
        <span className="ml-auto flex items-center gap-1"><FileDown className="h-3.5 w-3.5" />Download:</span>
        <button type="button" className="font-semibold hover:text-amber-700" onClick={() => saveFile("txt")}>Notepad (.txt)</button>
        <button type="button" className="font-semibold hover:text-amber-700" onClick={() => saveFile("html")}>HTML</button>
      </div>
    </div>
  );
}

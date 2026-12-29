import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Loader2, Download, Film, Wand2, Image as ImageIcon, Music2, History, Trash2 } from "lucide-react";

import { toast } from "sonner";
import { Progress } from "@/components/ui/progress";
import { formatClosingTitle, generateReel, REEL_PLATFORMS, type ReelPlatform } from "@/lib/reelEngine";
import { MOODS, type Mood } from "@/lib/reelMusic";
import { supabase } from "@/integrations/supabase/client";
import { getSignedUrls } from "@/lib/storage";
import {
  buildNarrativeArc,
  hasVisionData,
  type AssetWithVisionData,
  type ReelEditPlan,
} from "@/lib/reelEditPlanner";


type Asset = {
  id: string; public_url: string | null; ai_summary: string | null; is_top_pick: boolean;
  filename: string | null; kind?: string | null; storage_path?: string | null;
  ai_score?: number | null; emotional_energy?: number | null; storytelling_value?: number | null;
  people_engagement?: number | null; composition_quality?: number | null;
  brand_moment?: boolean | null; ai_scene_label?: string | null; scoring_method?: string | null;
};
type Post = { platform: string; caption: string; source_asset_id?: string | null; key_moment?: string | null };

const POSITION_LABEL: Record<string, string> = {
  hook: "Hook", build: "Build", climax: "Climax", close: "Close",
};
const TRANSITION_LABEL: Record<string, string> = {
  flash: "Flash cut", zoom_burst: "Zoom burst", cinematic_fade: "Cinematic fade",
  smooth_slide: "Smooth slide", clean_cut: "Clean cut", dramatic_fade: "Dramatic fade",
};
type ReelRow = {
  id: string; storage_path: string; public_url: string | null;
  platform: string; mood: string; duration_sec: number; mime_type: string;
  file_size: number; slide_count: number; created_at: string;
};

function reelFilename(eventName: string, platform: string, extension: string) {
  const eventSlug = formatClosingTitle(eventName)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "event";
  return `${eventSlug}-${platform}-reel.${extension}`;
}

type Props = {
  eventId: string;
  userId: string;
  assets: Asset[];
  posts: Post[];
  eventName: string;
  brandColor: string;
};

const PLATFORM_TO_POST_KEY: Record<ReelPlatform, string> = {
  instagram: "instagram",
  facebook: "facebook",
  twitter: "twitter",
  youtube: "instagram", // borrow IG copy for Shorts
};

function splitCaptions(text: string, n: number): string[] {
  if (!text) return Array(n).fill("");
  // Split on sentence boundaries first
  const sentences = text.replace(/\s+/g, " ").split(/(?<=[.!?])\s+/).filter(Boolean);
  if (sentences.length >= n) return sentences.slice(0, n);
  // Fallback: split by chunks of ~50 chars
  const out: string[] = [];
  let cur = "";
  for (const w of text.split(/\s+/)) {
    if ((cur + " " + w).length > 50 && cur) { out.push(cur); cur = w; }
    else cur = (cur ? cur + " " : "") + w;
  }
  if (cur) out.push(cur);
  while (out.length < n) out.push(out[out.length % Math.max(out.length, 1)] ?? "");
  return out.slice(0, n);
}

export function ReelStudio({ eventId, userId, assets, posts, eventName, brandColor }: Props) {
  const eligible = useMemo(() => assets.filter(a => a.public_url), [assets]);
  const initialSelected = useMemo(() => {
    const picks = eligible.filter(a => a.is_top_pick).map(a => a.id);
    return picks.length ? picks.slice(0, 8) : eligible.slice(0, Math.min(6, eligible.length)).map(a => a.id);
  }, [eligible]);

  const [selected, setSelected] = useState<string[]>(initialSelected);
  const [platform, setPlatform] = useState<ReelPlatform>("instagram");
  const [mood, setMood] = useState<Mood>("cinematic");
  const [perSlide, setPerSlide] = useState(3);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(0);
  const [progressMsg, setProgressMsg] = useState("");
  const [reelUrl, setReelUrl] = useState<string | null>(null);
  const [reelDur, setReelDur] = useState(0);
  const [history, setHistory] = useState<ReelRow[]>([]);
  const [aiEdit, setAiEdit] = useState(true);
  const [lastPlan, setLastPlan] = useState<ReelEditPlan | null>(null);
  const [phonePreview, setPhonePreview] = useState(true);
  const urlRef = useRef<string | null>(null);

  const loadHistory = useCallback(async () => {
    const { data, error } = await supabase
      .from("generated_reels")
      .select("*")
      .eq("event_id", eventId)
      .order("created_at", { ascending: false });
    if (error) { console.warn("[ReelStudio] history load failed", error); return; }
    const rows = (data ?? []) as ReelRow[];
    // Signed URLs are minted fresh from the permanent storage path on every load.
    const signed = await getSignedUrls("generated", rows.map(r => r.storage_path));
    setHistory(rows.map(r => ({ ...r, public_url: signed[r.storage_path] ?? null })));
  }, [eventId]);


  useEffect(() => { loadHistory(); }, [loadHistory]);

  useEffect(() => () => { if (urlRef.current) URL.revokeObjectURL(urlRef.current); }, []);

  // Re-seed selection when assets change and nothing is selected
  useEffect(() => {
    if (selected.length === 0 && initialSelected.length) setSelected(initialSelected);
  }, [initialSelected, selected.length]);

  const toggle = (id: string) => {
    setSelected(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const platMeta = REEL_PLATFORMS.find(p => p.id === platform)!;
  const totalDur = Math.min(platMeta.maxDur, selected.length * perSlide);

  const captionSource = useMemo(() => {
    const key = PLATFORM_TO_POST_KEY[platform];
    const p = posts.find(p => p.platform === key);
    return p?.caption ?? "";
  }, [posts, platform]);

  /** key_moment text lives on generated_posts and joins back by source_asset_id. */
  const keyMomentByAsset = useMemo(() => {
    const map: Record<string, string> = {};
    for (const p of posts) {
      if (p.source_asset_id && p.key_moment && !map[p.source_asset_id]) {
        map[p.source_asset_id] = p.key_moment;
      }
    }
    return map;
  }, [posts]);

  const toVisionAsset = useCallback((a: Asset, signedUrl: string): AssetWithVisionData => ({
    id: a.id,
    storage_path: a.storage_path ?? "",
    signedUrl,
    kind: a.kind === "video" ? "video" : "image",
    ai_score: a.ai_score ?? null,
    emotional_energy: a.emotional_energy ?? null,
    storytelling_value: a.storytelling_value ?? null,
    people_engagement: a.people_engagement ?? null,
    composition_quality: a.composition_quality ?? null,
    brand_moment: a.brand_moment ?? null,
    ai_scene_label: a.ai_scene_label ?? null,
    key_moment: keyMomentByAsset[a.id] ?? null,
    scoring_method: a.scoring_method ?? null,
  }), [keyMomentByAsset]);

  const selectedAssets = useMemo(
    () => selected.map(id => eligible.find(a => a.id === id)).filter((a): a is Asset => !!a),
    [selected, eligible],
  );

  /** Preview plan (page URLs); the render re-plans with freshly minted links. */
  const previewPlan = useMemo(() => {
    if (!aiEdit || selectedAssets.length < 2) return null;
    return buildNarrativeArc(
      selectedAssets.map(a => toVisionAsset(a, a.public_url ?? "")),
      eventName, eventName, mood,
    );
  }, [aiEdit, selectedAssets, toVisionAsset, eventName, mood]);

  const visionReady = useMemo(
    () => hasVisionData(selectedAssets.map(a => toVisionAsset(a, ""))),
    [selectedAssets, toVisionAsset],
  );

  async function onGenerate() {
    if (selected.length < 2) { toast.error("Select at least 2 clips/photos"); return; }
    if (selected.length > 12) { toast.error("Use up to 12 items for a snappy reel"); return; }
    setBusy(true); setProgress(0); setProgressMsg("Starting…");
    try {
      const orderedAssets = selected
        .map(id => eligible.find(a => a.id === id))
        .filter((a): a is Asset => !!a && !!a.public_url);

      // Always mint fresh 1-hour links right before rendering — never reuse the page's.
      setProgressMsg("Preparing media…");
      const paths = orderedAssets.map(a => a.storage_path || a.public_url || "");
      const fresh = await getSignedUrls("event-media", paths, 3600);
      const urlFor = (a: Asset, i: number) =>
        fresh[paths[i]] ?? a.public_url!;

      let editPlan: ReelEditPlan | null = null;
      if (aiEdit && orderedAssets.length >= 2) {
        editPlan = buildNarrativeArc(
          orderedAssets.map((a, i) => toVisionAsset(a, urlFor(a, i))),
          eventName, eventName, mood,
        );
        setLastPlan(editPlan);
      } else {
        setLastPlan(null);
      }

      const captions = splitCaptions(captionSource, orderedAssets.length);
      const { blob, durationSec } = await generateReel(
        {
          slides: orderedAssets.map((a, i) => ({
            url: urlFor(a, i),
            kind: a.kind === "video" ? "video" : "image",
          })),
          captions,
          headline: eventName,
          mood,
          platform,
          secondsPerSlide: perSlide,
          brandColor,
          editPlan,
          eventName,
        },
        (msg, pct) => { setProgressMsg(msg); setProgress(pct); }
      );
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
      const url = URL.createObjectURL(blob);
      urlRef.current = url;
      setReelUrl(url);
      setReelDur(durationSec);
      const ext = blob.type.includes("mp4") ? "mp4" : "webm";
      setReelExt(ext);
      toast.success(`Reel ready — ${durationSec.toFixed(0)}s`);

      // Save to event history (storage + DB row)
      setProgressMsg("Saving to event…"); setProgress(97);
      try {
        const path = `${userId}/${eventId}/reels/${crypto.randomUUID()}.${ext}`;
        const { error: upErr } = await supabase.storage
          .from("generated")
          .upload(path, blob, { contentType: blob.type, upsert: false });
        if (upErr) throw upErr;
        const { error: insErr } = await supabase.from("generated_reels").insert({
          event_id: eventId, user_id: userId, storage_path: path,
          public_url: null, platform, mood,
          duration_sec: durationSec, mime_type: blob.type || `video/${ext}`,
          file_size: blob.size, slide_count: orderedAssets.length,
        });

        if (insErr) throw insErr;
        await loadHistory();
        toast.success("Saved to Reel History");
      } catch (saveErr) {
        console.error("[ReelStudio] save failed", saveErr);
        toast.error("Couldn't save reel to history. Please try again.");
      }
    } catch (e) {
      console.error("[ReelStudio] generate failed", e);
      toast.error("Reel generation failed. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  const [reelExt, setReelExt] = useState<"mp4" | "webm">("mp4");

  async function onDownload() {
    if (!reelUrl) return;
    const a = document.createElement("a");
    a.href = reelUrl;
    a.download = reelFilename(eventName, platform, reelExt);
    a.click();
  }

  return (
    <div className="space-y-6">
      <div className="bg-card border border-border/60 rounded-xl p-6 shadow-soft">
        <div className="flex items-center gap-2 mb-1">
          <Film className="size-5 text-primary" />
          <h3 className="font-display text-2xl">Reel Studio</h3>
        </div>
        <p className="text-sm text-muted-foreground mb-6">
          Generate a 9:16 cinematic reel from your event photos. Renders in your browser — no upload, no cost.
        </p>

        {/* Controls */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div>
            <label className="text-xs uppercase tracking-wider text-muted-foreground mb-1.5 block">Platform</label>
            <div className="flex flex-wrap gap-1.5">
              {REEL_PLATFORMS.map(p => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPlatform(p.id)}
                  className={`text-xs px-3 py-1.5 rounded-full border transition ${platform === p.id ? "bg-primary text-primary-foreground border-primary" : "bg-background border-border hover:border-primary/50"}`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs uppercase tracking-wider text-muted-foreground mb-1.5 block flex items-center gap-1">
              <Music2 className="size-3" /> Mood
            </label>
            <div className="flex flex-wrap gap-1.5">
              {MOODS.map(m => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMood(m.id)}
                  title={m.description}
                  className={`text-xs px-3 py-1.5 rounded-full border transition ${mood === m.id ? "bg-primary text-primary-foreground border-primary" : "bg-background border-border hover:border-primary/50"}`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs uppercase tracking-wider text-muted-foreground mb-1.5 block">Seconds / slide</label>
            <input
              type="range" min={2} max={5} step={0.5}
              value={perSlide}
              onChange={e => setPerSlide(Number(e.target.value))}
              className="w-full accent-primary"
            />
            <div className="text-sm font-mono text-foreground mt-1">{perSlide.toFixed(1)}s</div>
          </div>

          <div>
            <label className="text-xs uppercase tracking-wider text-muted-foreground mb-1.5 block">Total length</label>
            <div className="text-2xl font-display">{totalDur.toFixed(0)}s</div>
            <div className="text-xs text-muted-foreground">{selected.length} slide{selected.length === 1 ? "" : "s"} · max {platMeta.maxDur}s</div>
          </div>
        </div>

        {/* Asset picker */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs uppercase tracking-wider text-muted-foreground flex items-center gap-1">
              <ImageIcon className="size-3" /> Choose slides ({selected.length}/{eligible.length})
            </label>
            <div className="flex gap-2">
              <button type="button" onClick={() => setSelected(eligible.slice(0, 8).map(a => a.id))} className="text-xs text-primary hover:underline">First 8</button>
              <button type="button" onClick={() => setSelected(eligible.filter(a => a.is_top_pick).map(a => a.id))} className="text-xs text-primary hover:underline">Top picks</button>
              <button type="button" onClick={() => setSelected([])} className="text-xs text-muted-foreground hover:underline">Clear</button>
            </div>
          </div>
          {eligible.length === 0 ? (
            <p className="text-sm text-muted-foreground py-8 text-center">Upload photos first.</p>
          ) : (
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2 max-h-72 overflow-auto p-1">
              {eligible.map(a => {
                const idx = selected.indexOf(a.id);
                const picked = idx !== -1;
                const isVideo = a.kind === "video";
                return (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => toggle(a.id)}
                    aria-pressed={picked}
                    aria-label={`${picked ? "Deselect" : "Select"} ${isVideo ? "clip" : "photo"}${a.filename ? ` ${a.filename}` : ""}`}
                    className={`relative aspect-square rounded-md overflow-hidden border-2 transition ${picked ? "border-primary ring-2 ring-primary/30" : "border-transparent hover:border-border"}`}
                  >
                    {a.public_url && (isVideo ? (
                      <video src={a.public_url} muted playsInline preload="metadata" className="size-full object-cover" />
                    ) : (
                      <img src={a.public_url} alt="" className="size-full object-cover" loading="lazy" />
                    ))}
                    {isVideo && (
                      <span className="absolute bottom-1 right-1 bg-black/70 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">CLIP</span>
                    )}
                    {picked && (
                      <span className="absolute top-1 left-1 size-5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold grid place-items-center">
                        {idx + 1}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Caption preview */}
        {captionSource && (
          <details className="mb-6 text-sm">
            <summary className="cursor-pointer text-muted-foreground hover:text-foreground">
              Preview subtitles (from {platform === "youtube" ? "Instagram" : platform} caption)
            </summary>
            <div className="mt-2 p-3 bg-muted rounded text-xs whitespace-pre-wrap">{captionSource}</div>
          </details>
        )}

        {/* AI edit toggle + planned story structure */}
        <div className="mb-6 rounded-lg border border-border/60 bg-background p-4">
          <div className="flex items-start justify-between gap-3 mb-3">
            <div>
              <div className="text-sm font-medium">AI storytelling edit</div>
              <p className="text-xs text-muted-foreground">
                {visionReady
                  ? "Orders your photos into a story, varies each hold time and picks a transition per shot."
                  : "No photo analysis yet for these picks — the reel will use your order and a flat pace."}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setAiEdit(v => !v)}
              aria-pressed={aiEdit}
              className={`text-xs px-3 py-1.5 rounded-full border transition shrink-0 ${aiEdit ? "bg-primary text-primary-foreground border-primary" : "bg-background border-border hover:border-primary/50"}`}
            >
              {aiEdit ? "On" : "Off"}
            </button>
          </div>

          {aiEdit && previewPlan && previewPlan.scenes.length > 0 && (
            <div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground mb-2">
                Planned story structure · {previewPlan.totalDuration}s
              </div>
              <ol className="space-y-1.5">
                {previewPlan.scenes.map(s => (
                  <li key={s.asset.id} className="flex items-center gap-2 text-xs">
                    <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium shrink-0">
                      {POSITION_LABEL[s.position] ?? s.position}
                    </span>
                    <span className="truncate flex-1 text-foreground">
                      {s.asset.ai_scene_label || s.subtitleText || "Photo"}
                    </span>
                    <span className="font-mono text-muted-foreground shrink-0">{s.duration.toFixed(1)}s</span>
                    <span className="text-muted-foreground shrink-0 hidden sm:inline">
                      {TRANSITION_LABEL[s.transition] ?? s.transition}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>

        {/* Action */}
        <div className="flex flex-wrap gap-3 items-center">
          <Button onClick={onGenerate} disabled={busy || selected.length < 2} size="lg">
            {busy ? <Loader2 className="size-4 animate-spin" /> : <Wand2 className="size-4" />}
            {busy ? "Generating…" : "Generate Reel"}
          </Button>
          {reelUrl && !busy && (
            <Button onClick={onDownload} variant="outline" size="lg">
              <Download className="size-4" /> Download MP4
            </Button>
          )}
        </div>

        {busy && (
          <div className="mt-4 space-y-2">
            <Progress value={progress} />
            <p className="text-xs text-muted-foreground font-mono">{progressMsg} · {progress}%</p>
          </div>
        )}
      </div>

      {reelUrl && (
        <div className="bg-card border border-border/60 rounded-xl p-6 shadow-soft">
          <div className="flex items-center justify-between gap-3 mb-4">
            <h4 className="font-display text-lg">Preview</h4>
            <div className="flex rounded-full border border-border overflow-hidden text-xs">
              <button
                type="button"
                onClick={() => setPhonePreview(true)}
                aria-pressed={phonePreview}
                className={`px-3 py-1.5 transition ${phonePreview ? "bg-primary text-primary-foreground" : "bg-background hover:bg-muted"}`}
              >
                Phone
              </button>
              <button
                type="button"
                onClick={() => setPhonePreview(false)}
                aria-pressed={!phonePreview}
                className={`px-3 py-1.5 transition ${!phonePreview ? "bg-primary text-primary-foreground" : "bg-background hover:bg-muted"}`}
              >
                Full
              </button>
            </div>
          </div>

          {phonePreview ? (
            <div className="mx-auto w-[260px]">
              {/* Phone mock-up so you can see the reel the way it looks on a phone */}
              <div className="relative rounded-[2.25rem] border-[10px] border-foreground/85 bg-foreground/85 shadow-xl">
                <div className="absolute left-1/2 -translate-x-1/2 top-1.5 h-4 w-20 rounded-full bg-background/20 z-10" />
                <video
                  src={reelUrl}
                  controls
                  playsInline
                  className="w-full aspect-[9/16] rounded-[1.5rem] bg-black object-cover"
                />
              </div>
              <p className="text-xs text-muted-foreground text-center mt-3 font-mono">
                {reelDur.toFixed(0)}s · 1080×1920 · H.264 + AAC
              </p>
              <p className="text-[11px] text-muted-foreground text-center mt-1">
                This is exactly how it fills a phone screen on Reels, TikTok and Shorts.
              </p>
            </div>
          ) : (
            <div className="max-w-xs mx-auto">
              <video src={reelUrl} controls playsInline className="w-full aspect-[9/16] rounded-lg bg-black" />
              <p className="text-xs text-muted-foreground text-center mt-2 font-mono">
                {reelDur.toFixed(0)}s · 1080×1920 · H.264 + AAC
              </p>
            </div>
          )}


          {lastPlan && lastPlan.scenes.length > 0 && (
            <div className="mt-5 border-t border-border/60 pt-4">
              <div className="text-sm font-medium mb-2">How AI edited this reel</div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div>
                  <div className="text-muted-foreground">Opens on</div>
                  <div className="truncate">{lastPlan.hookScene?.asset.ai_scene_label ?? "—"}</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Peak moment</div>
                  <div className="truncate">{lastPlan.climaxScene?.asset.ai_scene_label ?? "—"}</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Shots</div>
                  <div>{lastPlan.scenes.length}</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Planned length</div>
                  <div>{lastPlan.totalDuration}s</div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      <div className="bg-card border border-border/60 rounded-xl p-6 shadow-soft">
        <div className="flex items-center gap-2 mb-4">
          <History className="size-5 text-primary" />
          <h4 className="font-display text-lg">Reel History</h4>
          <span className="text-xs text-muted-foreground">({history.length})</span>
        </div>
        {history.length === 0 ? (
          <p className="text-sm text-muted-foreground py-6 text-center">No saved reels yet. Generate one above.</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {history.map(h => {
              const ext = h.mime_type?.includes("mp4") ? "mp4" : "webm";
              const dlName = reelFilename(eventName, h.platform, ext);
              return (
                <div key={h.id} className="rounded-lg border border-border/60 bg-background overflow-hidden">
                  {h.public_url ? (
                    <video src={h.public_url} controls playsInline preload="metadata" className="w-full aspect-[9/16] bg-black" />
                  ) : (
                    <div className="w-full aspect-[9/16] bg-muted grid place-items-center text-xs text-muted-foreground">Unavailable</div>
                  )}
                  <div className="p-3 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium capitalize">{h.platform}</span>
                      <span className="text-muted-foreground font-mono">{Number(h.duration_sec).toFixed(0)}s</span>
                    </div>
                    <div className="text-[10px] text-muted-foreground font-mono">
                      {h.mood} · {h.slide_count} slides · {(h.file_size / 1024 / 1024).toFixed(1)} MB
                    </div>
                    <div className="text-[10px] text-muted-foreground">{new Date(h.created_at).toLocaleString()}</div>
                    <div className="flex gap-1.5 pt-1">
                      {h.public_url && (
                        <a
                          href={h.public_url}
                          download={dlName}
                          className="inline-flex items-center gap-1 text-xs px-2 py-1 rounded border border-border hover:border-primary/50 transition flex-1 justify-center"
                        >
                          <Download className="size-3" /> Download
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={async () => {
                          if (!confirm("Delete this reel?")) return;
                          const { error: rmErr } = await supabase.storage.from("generated").remove([h.storage_path]);
                          if (rmErr) console.warn("[ReelStudio] storage remove failed", rmErr);
                          const { error: dbErr } = await supabase.from("generated_reels").delete().eq("id", h.id);
                          if (dbErr) { toast.error(dbErr.message); return; }
                          toast.success("Reel deleted");
                          loadHistory();
                        }}
                        className="inline-flex items-center justify-center text-xs px-2 py-1 rounded border border-border hover:border-destructive/50 hover:text-destructive transition"
                        aria-label="Delete reel"
                      >
                        <Trash2 className="size-3" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

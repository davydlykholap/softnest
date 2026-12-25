"use client";

import { useState } from "react";
import type { WorkMedia } from "@/content/work";
import styles from "@/app/our-work/projects/project.module.css";

// CMS image addresses end in "-<width>x<height>.<ext>". Giving the video that size keeps its place on the page
// while the poster loads, so the text below does not jump.
function posterSize(poster?: string) {
  const size = poster?.match(/-(\d+)x(\d+)\.[a-z]+/i);
  return size ? { width: Number(size[1]), height: Number(size[2]) } : {};
}

export default function WorkVideo({ item, showTitle = true }: { item: Extract<WorkMedia,{type:"video"}>; showTitle?: boolean }) {
  const [playing,setPlaying] = useState(false);
  return <section className={styles.videoSection} aria-label={item.title}>
    {showTitle ? <h2>{item.title}</h2> : null}
    {item.video ? <video {...posterSize(item.poster)} controls playsInline preload="none" crossOrigin={item.captions ? "anonymous" : undefined} poster={item.poster} aria-label={item.title}>
      <source src={item.video} />
      {item.captions ? <track kind="captions" src={item.captions} srcLang="en" label="English" default /> : null}
      Your browser does not support video. <a href={item.video}>Open the video</a>.
    </video> : <div className={styles.videoFrame}>
      {playing ? <iframe src={item.embed} title={item.title} allow="fullscreen; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
        : <button type="button" onClick={() => setPlaying(true)} className={styles.play} style={item.poster ? {backgroundImage:`linear-gradient(#0004,#0004),url("${item.poster}")`} : undefined}>Play video: {item.title}</button>}
    </div>}
    {item.transcript ? <details><summary>Video description / transcript</summary><p>{item.transcript}</p></details> : null}
  </section>;
}

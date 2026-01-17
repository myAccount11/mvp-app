import { useEffect, useRef } from "react";
import "./youtubePlayer.css";

/**
 * YouTubePlayer - Embeds a YouTube video player
 * 
 * @param {string} videoId - YouTube video ID
 * @param {string} width - Player width (default: "100%")
 * @param {string} height - Player height (default: "100%")
 * @param {boolean} autoplay - Autoplay video (default: false)
 */
export function YouTubePlayer({ 
  videoId, 
  width = "100%", 
  height = "100%",
  autoplay = false 
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!videoId || !containerRef.current) return;

    // Create iframe for YouTube embed
    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1${autoplay ? "&autoplay=1" : ""}`;
    // Don't set width/height attributes - let CSS handle responsive sizing
    iframe.frameBorder = "0";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
    iframe.allowFullscreen = true;
    iframe.className = "youtube-player-iframe";
    iframe.setAttribute("style", "width: 100%; height: 100%; border: none;");

    containerRef.current.innerHTML = "";
    containerRef.current.appendChild(iframe);

    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = "";
      }
    };
  }, [videoId, autoplay]);

  if (!videoId) {
    return null;
  }

  return (
    <div ref={containerRef} className="youtube-player-container" />
  );
}


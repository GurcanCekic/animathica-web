import { worldIslandArtwork } from "./worldIslandArtwork";

const previewArtwork = worldIslandArtwork.replace(
  /\btabindex\s*=\s*["']0["']/gi,
  'tabindex="-1"'
);

export default function WorldIslands() {
  return (
    <g
      id="world-islands"
      aria-hidden="true"
      pointerEvents="none"
      dangerouslySetInnerHTML={{
        __html: previewArtwork,
      }}
    />
  );
}
"use client";

import { useEffect, useRef } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import IntroArtwork from "./IntroArtwork";
import { createTravelerArtwork } from "./worldTravelerArtwork";
import { resetTravelers } from "./worldTravelerMotion";

export default function WorldTravelers() {
  const travelersRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const container = travelersRef.current;

    if (!container) return;

    const markup = renderToStaticMarkup(
      <IntroArtwork />
    );

    const parser = new DOMParser();

    const artworkDocument = parser.parseFromString(
      `<svg xmlns="http://www.w3.org/2000/svg">
        ${markup}
      </svg>`,
      "image/svg+xml"
    );

    if (artworkDocument.querySelector("parsererror")) {
      console.error(
        "Original traveler SVG could not be parsed."
      );

      return;
    }

    const girlSource =
      artworkDocument.querySelector<SVGGElement>(
        "#girl"
      );

    const boySource =
      artworkDocument.querySelector<SVGGElement>(
        "#boy"
      );

    if (!girlSource || !boySource) {
      console.error(
        "Original traveler artwork could not be found."
      );

      return;
    }

    const girl = createTravelerArtwork(
      girlSource,
      "girl"
    );

    const boy = createTravelerArtwork(
      boySource,
      "boy"
    );

    container.replaceChildren(girl, boy);
    
    resetTravelers(container);

    return () => {
      container.replaceChildren();
    };
  }, []);

  return (
    <g
      id="travelers"
      ref={travelersRef}
      aria-hidden="true"
      pointerEvents="none"
    />
  );
}
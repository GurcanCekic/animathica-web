
import type {
  ResourceProvider,
  ResourceType,
} from "./curriculumTypes";

/**
 * Structural validation of supported educational resource URLs.
 *
 * This module does not make network requests, verify external
 * content availability or authorize resource publication.
 */

export type ResourceUrlValidationResult =
  | {
      readonly isValid: true;
      readonly normalizedUrl: string;
    }
  | {
      readonly isValid: false;
      readonly error: string;
    };

const YOUTUBE_VIDEO_ID_PATTERN =
  /^[A-Za-z0-9_-]{11}$/;

const GOOGLE_DRIVE_FILE_ID_PATTERN =
  /^[A-Za-z0-9_-]+$/;

// --------------------------------------------------
// Shared validation helpers
// --------------------------------------------------

function invalid(
  error: string,
): ResourceUrlValidationResult {
  return {
    isValid: false,
    error,
  };
}

function valid(
  normalizedUrl: string,
): ResourceUrlValidationResult {
  return {
    isValid: true,
    normalizedUrl,
  };
}

// --------------------------------------------------
// YouTube URL validation
// --------------------------------------------------

function validateYouTubeUrl(
  url: URL,
): ResourceUrlValidationResult {
  let videoId: string | undefined;

  switch (url.hostname) {
    case "youtube.com":
    case "www.youtube.com": {
      if (url.pathname !== "/watch") {
        return invalid(
          "Unsupported YouTube URL path.",
        );
      }

      const videoIds =
        url.searchParams.getAll("v");

      if (videoIds.length !== 1) {
        return invalid(
          "YouTube URL must contain exactly one video identifier.",
        );
      }

      videoId = videoIds[0];
      break;
    }

    case "youtu.be": {
      const match =
        /^\/([A-Za-z0-9_-]+)$/.exec(
          url.pathname,
        );

      if (
        !match ||
        url.searchParams.has("v")
      ) {
        return invalid(
          "Invalid YouTube short URL.",
        );
      }

      videoId = match[1];
      break;
    }

    default:
      return invalid(
        "Unsupported YouTube hostname.",
      );
  }

  if (
    !videoId ||
    !YOUTUBE_VIDEO_ID_PATTERN.test(videoId)
  ) {
    return invalid(
      "Invalid YouTube video identifier.",
    );
  }

  return valid(
    `https://www.youtube.com/watch?v=${videoId}`,
  );
}

// --------------------------------------------------
// Google Drive URL validation
// --------------------------------------------------

function validateGoogleDriveUrl(
  url: URL,
): ResourceUrlValidationResult {
  if (url.hostname !== "drive.google.com") {
    return invalid(
      "Unsupported Google Drive hostname.",
    );
  }

  let fileId: string | undefined;

  const filePathMatch =
    /^\/file\/d\/([A-Za-z0-9_-]+)\/view$/.exec(
      url.pathname,
    );

  if (filePathMatch) {
    if (url.searchParams.has("id")) {
      return invalid(
        "Ambiguous Google Drive file identifier.",
      );
    }

    fileId = filePathMatch[1];
  } else if (url.pathname === "/open") {
    const fileIds =
      url.searchParams.getAll("id");

    if (fileIds.length !== 1) {
      return invalid(
        "Google Drive URL must contain exactly one file identifier.",
      );
    }

    fileId = fileIds[0];
  } else {
    return invalid(
      "Unsupported Google Drive URL path.",
    );
  }

  if (
    !fileId ||
    !GOOGLE_DRIVE_FILE_ID_PATTERN.test(fileId)
  ) {
    return invalid(
      "Invalid Google Drive file identifier.",
    );
  }

  return valid(
    `https://drive.google.com/file/d/${fileId}/view`,
  );
}

// --------------------------------------------------
// Public resource URL validator
// --------------------------------------------------

export function validateResourceUrl(
  type: ResourceType,
  provider: ResourceProvider | null,
  rawUrl: string | null,
): ResourceUrlValidationResult {
  if (provider === null) {
    return invalid(
      "Resource provider is required.",
    );
  }

  const isCompatibleProvider =
    (type === "video" &&
      provider === "youtube") ||
    (type === "pdf" &&
      provider === "google-drive");

  if (!isCompatibleProvider) {
    return invalid(
      "Incompatible resource provider.",
    );
  }

  if (!rawUrl?.trim()) {
    return invalid(
      "Resource URL is required.",
    );
  }

  const input = rawUrl.trim();

  if (
    !/^https:\/\//i.test(input) ||
    /[\s\\\u0000-\u001F\u007F]/.test(input)
  ) {
    return invalid(
      "Invalid HTTPS resource URL.",
    );
  }

  let url: URL;

  try {
    url = new URL(input);
  } catch {
    return invalid(
      "Malformed resource URL.",
    );
  }

  if (url.protocol !== "https:") {
    return invalid(
      "Resource URL must use HTTPS.",
    );
  }

  if (url.username || url.password) {
    return invalid(
      "Resource URL must not contain credentials.",
    );
  }

  if (url.port !== "") {
    return invalid(
      "Unsupported resource URL port.",
    );
  }

  switch (provider) {
    case "youtube":
      return validateYouTubeUrl(url);

    case "google-drive":
      return validateGoogleDriveUrl(url);
  }
}
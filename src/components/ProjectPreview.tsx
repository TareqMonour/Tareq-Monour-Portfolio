"use client";

import { useState } from "react";
import Image from "next/image";
import { CodeXml } from "lucide-react";

export function ProjectPreview({
  title,
  category,
  src,
  alt,
  featured,
  hasLivePreview = false,
}: {
  title: string;
  category: string;
  src?: string;
  alt?: string;
  featured: boolean;
  hasLivePreview?: boolean;
}) {
  const [loadedSource, setLoadedSource] = useState<string>();
  const [failedSource, setFailedSource] = useState<string>();
  const activeSrc = src && failedSource !== src ? src : undefined;
  const loaded = Boolean(activeSrc && loadedSource === activeSrc);

  return (
    <div className="project-preview" data-image-loaded={loaded ? "" : undefined}>
      <div className="project-placeholder" aria-hidden="true">
        <div className="project-placeholder-grid" />
        <div className="project-placeholder-inner">
          <span className="project-preview-icon"><CodeXml size={20} /></span>
          <span className="project-preview-name">{title}</span>
          <span className="project-preview-category">{category}</span>
        </div>
      </div>
      {activeSrc && (
        <Image
          className="project-preview-image"
          src={activeSrc}
          alt={alt?.trim() || `Screenshot of ${title}`}
          aria-hidden={!loaded}
          fill
          sizes={featured
            ? "(max-width: 860px) 92vw, (max-width: 1550px) 46vw, 680px"
            : "(max-width: 530px) 88vw, (max-width: 950px) 44vw, 440px"}
          onLoad={() => setLoadedSource(activeSrc)}
          onError={() => {
            setLoadedSource(undefined);
            setFailedSource(activeSrc);
          }}
        />
      )}
      {featured && hasLivePreview && (
        <span className="project-preview-badge">Live Preview</span>
      )}
    </div>
  );
}

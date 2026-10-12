import React, { useState } from "react";
import { FALLBACK_IMAGE } from "../data/images";

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
  containerClassName?: string;
}

export default function SafeImage({
  src,
  alt,
  priority = false,
  className = "",
  containerClassName = "",
  ...props
}: SafeImageProps) {
  const [imgSrc, setImgSrc] = useState<string>(src || FALLBACK_IMAGE);
  const [hasError, setHasError] = useState(false);

  const handleError = () => {
    if (!hasError && imgSrc !== FALLBACK_IMAGE) {
      setHasError(true);
      setImgSrc(FALLBACK_IMAGE);
    }
  };

  return (
    <div className={`relative overflow-hidden ${containerClassName}`}>
      <img
        src={imgSrc}
        alt={alt}
        onError={handleError}
        loading={props.loading || (priority ? "eager" : "lazy")}
        decoding={props.decoding || (priority ? "sync" : "async")}
        {...(props.fetchPriority ? { fetchPriority: props.fetchPriority } : priority ? { fetchPriority: "high" } : {})}
        className={`w-full h-full object-cover transition-opacity duration-300 ${className}`}
        referrerPolicy="no-referrer"
        {...props}
      />
    </div>
  );
}

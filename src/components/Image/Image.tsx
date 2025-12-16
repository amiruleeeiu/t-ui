import { useState } from "react";

interface ImageProps {
  src: string;
  alt?: string;
  fallback?: string;
  className?: string;
}

const Image: React.FC<ImageProps> = ({
  src,
  alt = "",
  fallback = "/fallback.png",
  className = "object-cover",
}) => {
  const [error, setError] = useState(false);

  return (
    <img
      src={error ? fallback : src}
      alt={alt}
      loading="lazy"
      onError={() => setError(true)}
      className={className}
    />
  );
};

export default Image;

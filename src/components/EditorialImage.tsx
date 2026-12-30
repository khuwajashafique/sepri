import { useState } from 'react';

interface EditorialImageProps {
  src?: string;
  alt: string;
  title?: string;
  className?: string;
}

export default function EditorialImage({ src, alt, title, className = '' }: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col justify-end p-6 bg-gradient-to-br from-[#16324F] via-[#1C405B] to-[#0F766E] text-white ${className}`}
      >
        <p className="font-mono text-[0.7rem] tracking-wide text-white/75 mb-1">
          Sindh Economic Policy Research Institute
        </p>
        <p className="font-serif text-[1.05rem] leading-snug text-white line-clamp-3">
          {title || alt}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}

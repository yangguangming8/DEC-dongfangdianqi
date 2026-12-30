import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { GalleryImage } from '../utils/galleryImages';

interface LightboxProps {
  /** Image currently shown. */
  image: GalleryImage;
  /** Sibling images of the same category for prev/next navigation. */
  images: GalleryImage[];
  onClose: () => void;
}

export default function Lightbox({ image, images, onClose }: LightboxProps) {
  const { t } = useTranslation();
  const { lang } = useParams();
  const isRtl = lang === 'ar';
  const [index, setIndex] = useState(() => Math.max(0, images.findIndex((i) => i.src === image.src)));

  const current = images[index] || image;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        setIndex((i) => (isRtl ? (i - 1 + images.length) % images.length : (i + 1) % images.length));
      }
      if (e.key === 'ArrowLeft') {
        setIndex((i) => (isRtl ? (i + 1) % images.length : (i - 1 + images.length) % images.length));
      }
    };
    window.addEventListener('keydown', onKey);
    // Lock body scroll while the lightbox is open.
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose, images.length, isRtl]);

  const go = (dir: 1 | -1) =>
    setIndex((i) => (isRtl ? (i - dir + images.length) % images.length : (i + dir + images.length) % images.length));

  return (
    <div
      className="fixed inset-0 z-[60] bg-black/85 flex items-center justify-center"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <button
        onClick={onClose}
        className="absolute top-4 ltr:right-4 rtl:left-4 w-10 h-10 flex items-center justify-center text-white bg-white/10 hover:bg-white/25 rounded-full transition-colors"
        aria-label="Close"
      >
        <X className="w-6 h-6" />
      </button>

      {images.length > 1 && (
        <>
          <button
            onClick={(e) => { e.stopPropagation(); go(-1); }}
            className="absolute ltr:left-4 rtl:right-4 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center text-white bg-white/10 hover:bg-white/25 rounded-full transition-colors"
            aria-label="Previous"
          >
            <ChevronLeft className="w-7 h-7 rtl:rotate-180" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); go(1); }}
            className="absolute ltr:right-4 rtl:left-4 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center text-white bg-white/10 hover:bg-white/25 rounded-full transition-colors"
            aria-label="Next"
          >
            <ChevronRight className="w-7 h-7 rtl:rotate-180" />
          </button>
        </>
      )}

      <figure className="flex flex-col items-center max-w-[90vw]" onClick={(e) => e.stopPropagation()}>
        <img src={current.src} alt={current.filename} className="max-h-[80vh] max-w-[90vw] object-contain" />
        <figcaption className="mt-3 text-white text-sm font-semibold text-center px-4 max-w-xl">
          {current.titleKey ? t(current.titleKey) : (current.title || current.filename)}
        </figcaption>
      </figure>
    </div>
  );
}


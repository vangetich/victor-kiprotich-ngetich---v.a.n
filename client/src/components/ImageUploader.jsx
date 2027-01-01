import { useRef, useState } from 'react';
import { api } from '../services/api';

export default function ImageUploader({
  label,
  hint,
  multiple = false,
  maxFiles = 1,
  value = [], // Array of { url, publicId? }
  onChange,
}) {
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState('');
  const [urlInput, setUrlInput] = useState('');

  const remainingSlots = Math.max(0, maxFiles - value.length);

  const handleAddUrl = () => {
    const trimmed = urlInput.trim();
    if (!trimmed) return;
    try {
      const parsed = new URL(trimmed);
      if (!['https:', 'http:'].includes(parsed.protocol)) {
        setError('Please enter a valid http:// or https:// image URL.');
        return;
      }
    } catch {
      setError('Please enter a valid image URL.');
      return;
    }

    setError('');
    if (!multiple) {
      onChange([{ url: trimmed }]);
    } else if (remainingSlots > 0) {
      if (value.some((item) => item.url === trimmed)) {
        setError('That image URL is already added.');
        return;
      }
      onChange([...value, { url: trimmed }].slice(0, maxFiles));
    } else {
      setError(`Maximum of ${maxFiles} gallery images reached.`);
      return;
    }
    setUrlInput('');
  };

  const handleFiles = async (fileList) => {
    const files = Array.from(fileList || []).filter((f) => f.type.startsWith('image/'));
    if (!files.length) return;

    setError('');
    setUploading(true);

    try {
      if (!multiple) {
        // Replace existing hero image (clean up previous Cloudinary upload if present)
        if (value[0]?.publicId) {
          await api.deleteUploadedImage(value[0].publicId).catch(() => {});
        }
        const uploaded = await api.uploadHeroImage(files[0]);
        onChange([uploaded]);
      } else {
        const batch = files.slice(0, remainingSlots || maxFiles);
        if (!batch.length) {
          setError(`Maximum of ${maxFiles} gallery images reached.`);
          return;
        }
        const { images } = await api.uploadGalleryImages(batch);
        onChange([...value, ...images].slice(0, maxFiles));
      }
    } catch (err) {
      setError(err.message || 'Upload failed.');
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  const handleRemove = async (idx) => {
    const target = value[idx];
    const next = value.filter((_, i) => i !== idx);
    onChange(next);
    if (target?.publicId) {
      await api.deleteUploadedImage(target.publicId).catch(() => {});
    }
  };

  const onDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    if (!uploading) handleFiles(e.dataTransfer.files);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-[11px] font-medium tracking-widest uppercase text-ink-muted">
          {label}
        </span>
        {hint && <span className="text-[11px] text-ink-muted">{hint}</span>}
      </div>

      {/* Dropzone */}
      {(multiple ? remainingSlots > 0 : true) && (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragActive(true);
          }}
          onDragLeave={() => setDragActive(false)}
          onDrop={onDrop}
          onClick={() => !uploading && inputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if ((e.key === 'Enter' || e.key === ' ') && !uploading) {
              e.preventDefault();
              inputRef.current?.click();
            }
          }}
          className={`flex cursor-pointer flex-col items-center justify-center border border-dashed px-4 py-6 text-center transition-colors ${
            dragActive
              ? 'border-ochre bg-alabaster'
              : 'border-hairline bg-alabaster/50 hover:border-ink'
          } ${uploading ? 'pointer-events-none opacity-60' : ''}`}
        >
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif"
            multiple={multiple}
            onChange={(e) => handleFiles(e.target.files)}
            className="hidden"
          />

          <p className="text-xs font-medium text-ink">
            {uploading
              ? 'Uploading to Cloudinary...'
              : multiple
              ? `Drop up to ${remainingSlots} image${remainingSlots === 1 ? '' : 's'} or click to browse`
              : value.length
              ? 'Click or drop a new image to replace Hero'
              : 'Drop Hero image here or click to browse'}
          </p>
          <p className="mt-1 text-[11px] text-ink-muted">
            JPG, PNG, WebP, or AVIF · Max 5 MB per file
          </p>
        </div>
      )}

      {error && <p className="text-xs text-red-700">{error}</p>}

      {/* Direct URL fallback (works even before Cloudinary keys are added) */}
      {(multiple ? remainingSlots > 0 : true) && (
        <div className="flex items-center gap-2">
          <input
            type="url"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleAddUrl();
              }
            }}
            placeholder="Or paste direct HTTPS image URL"
            className="flex-1 border-b border-hairline bg-transparent py-1.5 text-xs text-ink placeholder:text-ink-muted/70 focus:border-ink focus:outline-none"
          />
          <button
            type="button"
            onClick={handleAddUrl}
            className="border border-hairline px-3 py-1 text-[11px] text-ink transition-colors hover:border-ink"
          >
            {multiple ? 'Add URL' : 'Use URL'}
          </button>
        </div>
      )}

      {/* Uploaded Previews */}
      {value.length > 0 && (
        <div className={`grid gap-3 ${multiple ? 'grid-cols-3' : 'grid-cols-1'}`}>
          {value.map((item, idx) => (
            <div
              key={item.publicId || item.url}
              className="group relative overflow-hidden border border-hairline bg-alabaster"
            >
              <img
                src={item.url}
                alt={`Upload preview ${idx + 1}`}
                className={`w-full object-cover ${multiple ? 'aspect-[4/3]' : 'max-h-48'}`}
              />
              <button
                type="button"
                onClick={() => handleRemove(idx)}
                aria-label="Remove image"
                className="absolute top-2 right-2 border border-hairline bg-gallery/95 px-2 py-1 text-[10px] tracking-wider uppercase text-ink transition-colors hover:border-ink hover:bg-ink hover:text-gallery"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

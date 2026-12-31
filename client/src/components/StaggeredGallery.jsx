export default function StaggeredGallery({ images = [], title = 'Project preview' }) {
  if (!images.length) return null;

  const [img1, img2, img3] = images;

  return (
    <div className="grid grid-cols-12 items-start gap-4">
      {img1 && (
        <figure className="col-span-5 col-start-1 row-start-1 z-10 mt-6 overflow-hidden border border-hairline bg-gallery">
          <img
            src={img1}
            alt={`${title} detail view 1`}
            loading="lazy"
            className="aspect-[4/3] w-full object-cover"
          />
        </figure>
      )}

      {img2 && (
        <figure className="col-span-8 col-start-4 row-start-1 z-20 overflow-hidden border border-hairline bg-gallery">
          <img
            src={img2}
            alt={`${title} primary view`}
            loading="lazy"
            className="aspect-[4/5] w-full object-cover"
          />
        </figure>
      )}

      {img3 && (
        <figure className="col-span-5 col-start-8 row-start-1 z-10 mt-16 overflow-hidden border border-hairline bg-gallery">
          <img
            src={img3}
            alt={`${title} detail view 3`}
            loading="lazy"
            className="aspect-[4/3] w-full object-cover"
          />
        </figure>
      )}
    </div>
  );
}

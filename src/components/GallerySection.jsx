import { useEffect, useState } from 'react';
import { Calendar, Image as ImageIcon, Maximize2, X } from 'lucide-react';
import { gallery } from '../data/chakramayaData';

function GalleryThumb({ item, className = 'aspect-[16/10]' }) {
  const [failed, setFailed] = useState(false);

  if (item.imageUrl && !failed) {
    return (
      <img
        src={item.imageUrl}
        alt={item.title}
        onError={() => setFailed(true)}
        className={`${className} w-full object-cover`}
      />
    );
  }

  return (
    <div
      className={`${className} flex w-full flex-col items-center justify-center bg-gradient-to-br from-chakramaya-surface to-slate-100 p-6 text-center`}
    >
      <ImageIcon className="h-8 w-8 text-chakramaya-blue/60" />
      <span className="mt-2 text-xs font-bold uppercase tracking-wider text-chakramaya-navy/70">
        {item.category}
      </span>
    </div>
  );
}

export default function GallerySection() {
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    if (!selectedItem) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedItem]);

  return (
    <section id="galeri" className="border-t border-slate-200 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-chakramaya-blue">
            GALERI DOKUMENTASI
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-chakramaya-navy sm:text-3xl">
            Jejak Kegiatan Kelas Chakramaya
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Arsip dokumentasi agenda akademik, kunjungan industri, dan kolaborasi mahasiswa Informatika A.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedItem(item)}
              className="group flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white text-left transition-colors hover:border-chakramaya-blue"
            >
              <div className="relative w-full overflow-hidden border-b border-slate-200">
                <GalleryThumb item={item} />
                <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded bg-white/95 px-2 py-1 text-[11px] font-semibold text-chakramaya-navy border border-slate-200">
                  <Maximize2 className="h-3 w-3" />
                  Perbesar
                </span>
              </div>

              <div className="p-5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-bold uppercase tracking-wider text-chakramaya-blue">
                    {item.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-500">
                    <Calendar className="h-3.5 w-3.5" />
                    {item.date}
                  </span>
                </div>
                <h3 className="mt-2 text-base font-bold text-chakramaya-navy group-hover:text-chakramaya-blue">
                  {item.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-sm text-slate-600">
                  {item.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/75 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-slate-200 bg-white"
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-chakramaya-blue">
                  {selectedItem.category} • {selectedItem.date}
                </p>
                <h3 className="text-base font-bold text-chakramaya-navy">
                  {selectedItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Tutup galeri"
                className="rounded-md border border-slate-200 p-1.5 text-slate-600 transition-colors hover:border-chakramaya-blue hover:text-chakramaya-blue"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <GalleryThumb item={selectedItem} className="aspect-[16/9]" />

            <div className="border-t border-slate-200 px-5 py-4">
              <p className="text-sm leading-relaxed text-slate-600">
                {selectedItem.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

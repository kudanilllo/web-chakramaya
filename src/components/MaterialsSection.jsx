import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Clock,
  Eye,
  EyeOff,
  FolderOpen,
  Search,
  User,
} from 'lucide-react';
import { classInfo, courses } from '../data/chakramayaData';

export default function MaterialsSection() {
  const [query, setQuery] = useState('');
  const [previewCourseId, setPreviewCourseId] = useState(null);

  const filteredCourses = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return courses;
    return courses.filter(
      (course) =>
        course.name.toLowerCase().includes(q) ||
        course.lecturer.toLowerCase().includes(q) ||
        course.code.toLowerCase().includes(q)
    );
  }, [query]);

  const togglePreview = (id) => {
    setPreviewCourseId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="materi"
      className="border-t border-slate-200 bg-chakramaya-surface py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-chakramaya-blue">
              BANK MATERI KULIAH
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-chakramaya-navy sm:text-3xl">
              Repositori Akademik Google Drive
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">
              Akses terpusat slide perkuliahan, modul praktikum, dan referensi tiap mata kuliah.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari mata kuliah atau dosen..."
                aria-label="Cari mata kuliah atau dosen"
                className="w-full rounded-md border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-chakramaya-ink placeholder:text-slate-400 focus:border-chakramaya-blue focus:outline-none"
              />
            </div>
            <a
              href={classInfo.mainDriveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md border border-chakramaya-navy bg-chakramaya-navy px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-chakramaya-blue hover:border-chakramaya-blue"
            >
              <FolderOpen className="h-4 w-4" />
              Folder Utama
            </a>
          </div>
        </div>

        {filteredCourses.length === 0 ? (
          <div className="mt-10 rounded-lg border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
            Tidak ada mata kuliah yang cocok dengan pencarian &ldquo;{query}&rdquo;.
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredCourses.map((course) => {
              const isPreviewOpen = previewCourseId === course.id;
              return (
                <article
                  key={course.id}
                  className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-block rounded border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-xs font-bold tracking-wide text-chakramaya-blue">
                        {course.code}
                      </span>
                      <span className="text-xs font-medium text-slate-500">
                        {course.credits} SKS
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-bold text-chakramaya-navy">
                      {course.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {course.description}
                    </p>

                    <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-4 text-xs text-slate-500">
                      <p className="flex items-center gap-2">
                        <User className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                        <span className="truncate font-medium text-slate-700">
                          {course.lecturer}
                        </span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Clock className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                        <span>Diperbarui {course.lastUpdated}</span>
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-col gap-2 border-t border-slate-100 pt-4">
                    <div className="flex flex-wrap items-center gap-2 sm:flex-nowrap">
                      <a
                        href={course.driveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md bg-chakramaya-blue px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-chakramaya-navy"
                      >
                        Buka Folder Drive
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() => togglePreview(course.id)}
                        aria-expanded={isPreviewOpen}
                        className="inline-flex items-center justify-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-chakramaya-blue hover:text-chakramaya-blue"
                      >
                        {isPreviewOpen ? (
                          <>
                            <EyeOff className="h-3.5 w-3.5" />
                            Tutup
                          </>
                        ) : (
                          <>
                            <Eye className="h-3.5 w-3.5" />
                            Pratinjau
                          </>
                        )}
                      </button>
                    </div>

                    {isPreviewOpen && (
                      <div className="mt-2 overflow-hidden rounded-md border border-slate-200 bg-chakramaya-surface">
                        <iframe
                          title={`Pratinjau Google Drive ${course.name}`}
                          src={`https://drive.google.com/embeddedfolderview?id=${course.folderId}#list`}
                          className="h-60 w-full border-0 bg-white"
                          loading="lazy"
                        />
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

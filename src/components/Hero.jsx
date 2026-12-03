import { useState } from 'react';
import { ArrowRight, BookOpen, Calendar, Users } from 'lucide-react';
import { classInfo, courses, members } from '../data/chakramayaData';

export default function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="beranda" className="bg-white py-14 sm:py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-7">
          <p className="inline-flex items-center gap-2 border-l-2 border-chakramaya-cyan pl-3 text-xs font-bold uppercase tracking-widest text-chakramaya-blue">
            PORTAL RESMI KELAS • INFORMATIKA A
          </p>
          <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-chakramaya-navy sm:text-4xl lg:text-5xl">
            {classInfo.headline}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {classInfo.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#materi"
              className="inline-flex items-center gap-2 rounded-full bg-chakramaya-blue px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-chakramaya-navy"
            >
              <BookOpen className="h-4 w-4" />
              Akses Bank Materi
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#jadwal"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-chakramaya-navy transition-colors hover:border-chakramaya-blue hover:text-chakramaya-blue"
            >
              <Calendar className="h-4 w-4" />
              Lihat Jadwal Kuliah
            </a>
          </div>

          <div className="mt-10 grid max-w-lg grid-cols-3 gap-3 border-t border-slate-200 pt-6 sm:gap-6">
            <div>
              <p className="text-lg font-bold text-chakramaya-navy sm:text-xl">{classInfo.batch}</p>
              <p className="text-xs font-medium text-slate-500">Angkatan Resmi</p>
            </div>
            <div>
              <p className="text-lg font-bold text-chakramaya-navy sm:text-xl">{courses.length} Matkul</p>
              <p className="text-xs font-medium text-slate-500">Bank Materi Drive</p>
            </div>
            <div>
              <p className="text-lg font-bold text-chakramaya-navy sm:text-xl">{members.length}+</p>
              <p className="text-xs font-medium text-slate-500">Mahasiswa Aktif</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-lg border border-slate-200 bg-chakramaya-surface">
            {classInfo.heroImage && !imgError ? (
              <img
                src={classInfo.heroImage}
                alt="Foto Bersama Kelas Chakramaya Informatika A"
                onError={() => setImgError(true)}
                className="aspect-[4/3] w-full object-cover"
              />
            ) : (
              <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-gradient-to-br from-chakramaya-navy to-chakramaya-blue p-8 text-center text-white">
                <div className="rounded-xl bg-white p-3">
                  <img
                    src="/logo-chakramaya.png"
                    alt="Logo Chakramaya"
                    className="h-14 w-auto object-contain"
                  />
                </div>
                <p className="mt-5 text-lg font-bold tracking-wide">
                  {classInfo.name} — {classInfo.department}
                </p>
                <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-blue-100">
                  <Users className="h-3.5 w-3.5" />
                  {classInfo.program} • {classInfo.semester}
                </p>
              </div>
            )}
            <div className="flex items-center justify-between border-t border-slate-200 bg-white px-4 py-3 text-xs text-slate-500">
              <span className="font-semibold text-chakramaya-navy">
                Dokumentasi Kelas {classInfo.name}
              </span>
              <span>{classInfo.department}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

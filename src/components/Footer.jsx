import { ArrowUpRight, FolderOpen } from 'lucide-react';
import { classInfo } from '../data/chakramayaData';

const QUICK_LINKS = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Bank Materi', href: '#materi' },
  { label: 'Jadwal Kuliah', href: '#jadwal' },
  { label: 'Direktori Anggota', href: '#anggota' },
  { label: 'Galeri Kegiatan', href: '#galeri' },
];

export default function Footer() {
  return (
    <footer className="bg-chakramaya-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="rounded-md bg-white p-1.5">
                <img
                  src="/logo-chakramaya.png"
                  alt="Logo Chakramaya"
                  className="h-8 w-auto object-contain"
                />
              </div>
              <div>
                <p className="text-sm font-extrabold tracking-wider">CHAKRAMAYA</p>
                <p className="text-xs text-blue-200">
                  {classInfo.department} • Angkatan {classInfo.batch}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-blue-100/85">
              Portal resmi informasi akademik, bank materi kuliah, dan dokumentasi kolaborasi mahasiswa {classInfo.program}.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-bold uppercase tracking-wider text-blue-200">
              Navigasi Halaman
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-blue-100/85 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-bold uppercase tracking-wider text-blue-200">
              Akses Repositori Utama
            </p>
            <p className="mt-3 text-sm text-blue-100/85">
              Seluruh folder materi, silabus, dan arsip administrasi kelas tersimpan di Google Drive resmi Chakramaya.
            </p>
            <a
              href={classInfo.mainDriveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-md border border-blue-400/40 bg-chakramaya-blue px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-chakramaya-cyan"
            >
              <FolderOpen className="h-4 w-4" />
              Buka Google Drive Kelas
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-white/15 pt-6 text-xs text-blue-200/80">
          {classInfo.copyright}
        </div>
      </div>
    </footer>
  );
}

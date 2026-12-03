import { useMemo, useState } from 'react';
import { Github, GraduationCap, Instagram, Linkedin, Mail, Search, ShieldCheck } from 'lucide-react';
import { classInfo, members } from '../data/chakramayaData';
import Avatar from './Avatar';

export default function MembersSection() {
  const [query, setQuery] = useState('');

  const officers = useMemo(() => members.filter((m) => m.isOfficer), []);
  const filteredMembers = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return members;
    return members.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.nim.toLowerCase().includes(q) ||
        m.focus.toLowerCase().includes(q) ||
        m.role.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <section
      id="anggota"
      className="border-t border-slate-200 bg-chakramaya-surface py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-chakramaya-blue">
            DIREKTORI &amp; STRUKTUR KELAS
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-chakramaya-navy sm:text-3xl">
            Dosen Wali, Pengurus &amp; Anggota Chakramaya
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-lg border border-slate-200 bg-white p-6 lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-chakramaya-blue">
              <GraduationCap className="h-4 w-4" />
              Dosen Wali
            </span>
            <div className="mt-4 flex items-start gap-4">
              <Avatar
                src={classInfo.advisor.photo}
                name={classInfo.advisor.name}
                sizeClass="h-16 w-16"
              />
              <div className="min-w-0 flex-1">
                <h3 className="text-base font-bold text-chakramaya-navy">
                  {classInfo.advisor.name}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-slate-500">
                  NIP {classInfo.advisor.nip}
                </p>
                <p className="mt-2 text-xs text-slate-600">{classInfo.advisor.expertise}</p>
                <a
                  href={`mailto:${classInfo.advisor.email}`}
                  className="mt-2 inline-flex max-w-full items-center gap-1.5 break-all text-xs font-semibold text-chakramaya-blue hover:underline"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0" />
                  <span>{classInfo.advisor.email}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-6 lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-chakramaya-blue">
              <ShieldCheck className="h-4 w-4" />
              Pengurus Inti Kelas
            </span>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {officers.map((officer) => (
                <div
                  key={officer.id}
                  className="flex items-center gap-3 rounded-md border border-slate-200 bg-chakramaya-surface p-3"
                >
                  <Avatar
                    src={officer.photo}
                    name={officer.name}
                    sizeClass="h-11 w-11"
                    textClass="text-sm"
                  />
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-chakramaya-blue">
                      {officer.role}
                    </p>
                    <p className="truncate text-sm font-bold text-chakramaya-navy">
                      {officer.name}
                    </p>
                    <p className="truncate text-xs text-slate-500">{officer.focus}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-lg font-bold text-chakramaya-navy">
            Direktori Mahasiswa ({filteredMembers.length})
          </h3>
          <div className="relative w-full sm:w-80">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari nama, NIM, atau minat IT..."
              aria-label="Cari mahasiswa"
              className="w-full rounded-md border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-chakramaya-ink placeholder:text-slate-400 focus:border-chakramaya-blue focus:outline-none"
            />
          </div>
        </div>

        {filteredMembers.length === 0 ? (
          <div className="mt-6 rounded-lg border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
            Tidak ada mahasiswa yang sesuai dengan pencarian &ldquo;{query}&rdquo;.
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredMembers.map((member) => (
              <article
                key={member.id}
                className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <Avatar src={member.photo} name={member.name} sizeClass="h-14 w-14" />
                    <span className="rounded border border-slate-200 bg-chakramaya-surface px-2 py-0.5 text-[11px] font-semibold text-slate-600">
                      {member.role}
                    </span>
                  </div>

                  <h4 className="mt-4 text-base font-bold text-chakramaya-navy">
                    {member.name}
                  </h4>
                  <p className="text-xs font-medium text-slate-500">NIM {member.nim}</p>

                  <span className="mt-3 inline-block rounded border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-semibold text-chakramaya-blue">
                    {member.focus}
                  </span>
                </div>

                <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-3.5 text-slate-400">
                  {member.github && (
                    <a
                      href={member.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`GitHub ${member.name}`}
                      className="transition-colors hover:text-chakramaya-navy"
                    >
                      <Github className="h-4 w-4" />
                    </a>
                  )}
                  {member.linkedin && (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`LinkedIn ${member.name}`}
                      className="transition-colors hover:text-chakramaya-blue"
                    >
                      <Linkedin className="h-4 w-4" />
                    </a>
                  )}
                  {member.instagram && (
                    <a
                      href={member.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Instagram ${member.name}`}
                      className="transition-colors hover:text-chakramaya-cyan"
                    >
                      <Instagram className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

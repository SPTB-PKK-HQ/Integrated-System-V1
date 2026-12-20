import React from 'react';
import { AbsoluteFill } from 'remotion';
import voData from '../data/vo-data.json';
import type { VoData, VoKey } from '../types';
import { COLOR, GLASS_SUBTLE, STAGGER_FRAMES } from '../theme';
import { RoleVideo, type SceneDef } from '../components/RoleVideo';
import {
  Badge,
  BrowserWindow,
  CheckIcon,
  Chip,
  InfoPill,
  Panel,
  Reveal,
  SceneHeading,
  WarnIcon,
  useFloat,
} from '../components/ui';
import { ShotPanel } from '../components/layout';
import { HighlightBox } from '../components/Highlight';

export const PKA_TOTAL_FRAMES = 3570; // 59.5s at 60fps; VO is 57.89s + 1.6s hold.

const Hook: React.FC = () => {
  const floatA = useFloat(5, 52, 0.3);
  const floatB = useFloat(5, 58, 1.6);
  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', left: 92, top: 136, width: 880 }}>
        <Reveal delay={2} distance={38} fromScale={0.94}>
          <Badge tone="neutral">Kemas kini umum</Badge>
        </Reveal>
        <Reveal delay={9} distance={74} fromScale={0.92} style={{ marginTop: 24 }}>
          <div
            style={{
              fontSize: 112,
              fontWeight: 800,
              letterSpacing: -3.8,
              lineHeight: 0.98,
              color: COLOR.text,
              textShadow: '0 16px 46px rgba(0,0,0,0.34)',
            }}
          >
            PKA &amp;
            <br />
            Semua Pengguna
          </div>
        </Reveal>
        <Reveal delay={20} distance={42} fromScale={0.95} style={{ marginTop: 26 }}>
          <div style={{ fontSize: 36, lineHeight: 1.3, color: COLOR.textSoft, fontWeight: 500, maxWidth: 800 }}>
            Tema, dashboard dan arkib — perubahan untuk semua peranan.
          </div>
        </Reveal>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginTop: 48 }}>
          <Reveal delay={32} distance={36} fromScale={0.92}>
            <Chip tone="before" style={{ fontSize: 29, padding: '14px 24px' }}>
              <WarnIcon /> Sebelum
            </Chip>
          </Reveal>
          <Reveal delay={39} distance={20} fromScale={0.9}>
            <div style={{ color: 'rgba(248,250,252,0.72)', fontSize: 38, fontWeight: 700 }}>→</div>
          </Reveal>
          <Reveal delay={46} distance={36} fromScale={0.92}>
            <Chip tone="now" style={{ fontSize: 29, padding: '14px 24px' }}>
              <CheckIcon /> Sekarang
            </Chip>
          </Reveal>
        </div>
        <Reveal delay={60} distance={28} fromScale={0.96} style={{ marginTop: 44 }}>
          <InfoPill>Paparan sebenar sistem · Data demo · V7.13.1</InfoPill>
        </Reveal>
      </div>
      <div style={{ position: 'absolute', right: 54, top: 114, transform: `translateY(${floatA}px) rotate(-2deg)` }}>
        <Reveal delay={14} distance={60} fromScale={0.92}>
          <BrowserWindow
            src="captures/after/dashboard-after.png"
            label="Dashboard · tema Navy"
            width={748}
            height={444}
            tone="now"
          />
        </Reveal>
      </div>
      <div style={{ position: 'absolute', right: 90, top: 492, transform: `translateY(${floatB}px) rotate(1.6deg)` }}>
        <Reveal delay={24} distance={60} fromScale={0.92}>
          <BrowserWindow
            src="captures/after/dashboard-after-charts.png"
            label="Carta donut & analisis"
            width={710}
            height={424}
            tone="now"
          />
        </Reveal>
      </div>
    </AbsoluteFill>
  );
};

const SebelumDashboard: React.FC = () => (
  <AbsoluteFill>
    <SceneHeading
      tone="before"
      badge="Sebelum"
      title="Tema cerah, carta biasa, tanpa penapis gred"
      style={{ position: 'absolute', left: 92, top: 96 }}
    />
    <Reveal delay={8} distance={52} fromScale={0.94} style={{ position: 'absolute', left: 62, top: 230 }}>
      <ShotPanel
        label="Dashboard · paparan lama"
        tone="before"
        rightNote="Okt 2026"
        src="captures/before/dashboard-before.png"
        naturalWidth={3200}
        naturalHeight={1800}
        crop={{ x: 0.02, y: 0.17, w: 0.96, h: 0.76 }}
        imgWidth={1230}
        imgHeight={548}
        panelStyle={{ width: 1296 }}
      />
    </Reveal>
    <div style={{ position: 'absolute', left: 1396, top: 246, width: 460, display: 'flex', flexDirection: 'column', gap: 16 }}>
      {['Tema cerah', 'Carta bar biasa', 'Tiada penapis gred'].map((t, i) => (
        <Reveal key={t} delay={18 + i * STAGGER_FRAMES} distance={38} fromScale={0.94}>
          <div
            style={{
              ...GLASS_SUBTLE,
              borderRadius: 22,
              padding: '20px 22px',
              display: 'flex',
              alignItems: 'center',
              gap: 13,
              fontSize: 29,
              fontWeight: 650,
            }}
          >
            <WarnIcon />
            <span>{t}</span>
          </div>
        </Reveal>
      ))}
      <Reveal delay={42} distance={28} fromScale={0.96}>
        <div style={{ ...GLASS_SUBTLE, borderRadius: 20, padding: '18px 20px', fontSize: 24, lineHeight: 1.35, color: COLOR.textSoft }}>
          Semua gred bercampur dalam satu paparan.
        </div>
      </Reveal>
    </div>
  </AbsoluteFill>
);

const SebelumArkib: React.FC = () => (
  <AbsoluteFill>
    <SceneHeading
      tone="before"
      badge="Sebelum"
      title="Arkib bergantung pada tab bulanan"
      style={{ position: 'absolute', left: 92, top: 96 }}
    />
    <Reveal delay={8} distance={52} fromScale={0.94} style={{ position: 'absolute', left: 126, top: 238 }}>
      <ShotPanel
        label="Sejarah · paparan lama"
        tone="before"
        rightNote="Okt 2026"
        src="captures/before/ks-sejarah-before.png"
        naturalWidth={3200}
        naturalHeight={1800}
        crop={{ x: 0.02, y: 0.17, w: 0.96, h: 0.52 }}
        imgWidth={1520}
        imgHeight={463}
        panelStyle={{ width: 1586 }}
      >
        <HighlightBox left="2%" top="33%" width="95%" height="20%" delay={22} color={COLOR.gold} />
      </ShotPanel>
    </Reveal>
    <div style={{ position: 'absolute', left: 154, top: 818, display: 'flex', gap: 16 }}>
      {['Rekod lama dicari ikut bulan & tahun', 'Tiada badge ARKIB'].map((t, i) => (
        <Reveal key={t} delay={24 + i * STAGGER_FRAMES} distance={30} fromScale={0.94}>
          <Chip tone="before" style={{ fontSize: 25, padding: '12px 19px' }}>
            <WarnIcon /> {t}
          </Chip>
        </Reveal>
      ))}
    </div>
  </AbsoluteFill>
);

const KiniTema: React.FC = () => (
  <AbsoluteFill>
    <SceneHeading
      tone="now"
      badge="Sekarang"
      title="Tema Navy korporat, dashboard moden"
      style={{ position: 'absolute', left: 92, top: 92 }}
    />
    <Reveal delay={8} distance={54} fromScale={0.94} style={{ position: 'absolute', left: 136, top: 236 }}>
      <ShotPanel
        label="Dashboard utama · tema Navy"
        tone="now"
        rightNote="V7.13.1"
        src="captures/after/dashboard-after.png"
        naturalWidth={3200}
        naturalHeight={1800}
        crop={{ x: 0.02, y: 0.145, w: 0.96, h: 0.58 }}
        imgWidth={1510}
        imgHeight={509}
        panelStyle={{ width: 1576 }}
      />
    </Reveal>
  </AbsoluteFill>
);

const KiniKadTrend: React.FC = () => (
  <AbsoluteFill>
    <SceneHeading
      tone="now"
      badge="Sekarang"
      title="Kad statistik dan trend kawasan"
      style={{ position: 'absolute', left: 92, top: 92 }}
    />
    <Reveal delay={8} distance={54} fromScale={0.94} style={{ position: 'absolute', left: 66, top: 232 }}>
      <ShotPanel
        label="Kad statistik & Trend Bulanan"
        tone="now"
        src="captures/after/dashboard-after.png"
        naturalWidth={3200}
        naturalHeight={1800}
        crop={{ x: 0.02, y: 0.3, w: 0.96, h: 0.59 }}
        imgWidth={1396}
        imgHeight={482}
        panelStyle={{ width: 1464 }}
      >
        <HighlightBox left="2%" top="2%" width="96%" height="28%" delay={20} color={COLOR.cyan} label="Kad statistik" />
        <HighlightBox left="2%" top="35%" width="96%" height="62%" delay={28} color={COLOR.cyan} label="Graf trend kawasan" />
      </ShotPanel>
    </Reveal>
    <div style={{ position: 'absolute', left: 1542, top: 268, width: 310, display: 'flex', flexDirection: 'column', gap: 14 }}>
      {['Kad statistik', 'Trend kawasan', 'Prestasi bulanan'].map((t, i) => (
        <Reveal key={t} delay={22 + i * STAGGER_FRAMES} distance={34} fromScale={0.94}>
          <div style={{ ...GLASS_SUBTLE, borderRadius: 20, padding: '16px 18px', display: 'flex', gap: 10, alignItems: 'center', fontSize: 25, fontWeight: 650 }}>
            <CheckIcon color={COLOR.cyan} />
            <span>{t}</span>
          </div>
        </Reveal>
      ))}
    </div>
  </AbsoluteFill>
);

const KiniDonut: React.FC = () => (
  <AbsoluteFill>
    <SceneHeading
      tone="now"
      badge="Sekarang"
      title="Carta donut dan paparan pemuatan"
      style={{ position: 'absolute', left: 92, top: 92 }}
    />
    <Reveal delay={8} distance={52} fromScale={0.94} style={{ position: 'absolute', left: 140, top: 244 }}>
      <ShotPanel
        label="Status, jenis permohonan, konsultasi & dokumen"
        tone="now"
        rightNote="Analisis"
        src="captures/after/dashboard-after-charts.png"
        naturalWidth={3200}
        naturalHeight={1800}
        crop={{ x: 0.03, y: 0.283, w: 0.94, h: 0.37 }}
        imgWidth={1516}
        imgHeight={336}
        panelStyle={{ width: 1582 }}
      />
    </Reveal>
    <div style={{ position: 'absolute', left: 168, top: 724, display: 'flex', gap: 14, flexWrap: 'wrap', width: 1560 }}>
      {['Status syor', 'Jenis permohonan', 'Jenis konsultasi', 'Dokumen tidak lengkap', 'Paparan pemuatan'].map((t, i) => (
        <Reveal key={t} delay={22 + i * 6} distance={30} fromScale={0.94}>
          <Chip tone="now" style={{ fontSize: 25, padding: '12px 18px' }}>
            <CheckIcon color={COLOR.cyan} /> {t}
          </Chip>
        </Reveal>
      ))}
    </div>
  </AbsoluteFill>
);

const KiniPenapis: React.FC = () => (
  <AbsoluteFill>
    <SceneHeading
      tone="now"
      badge="Sekarang"
      title="Penapis gred G1–G7 pada dashboard utama"
      style={{ position: 'absolute', left: 92, top: 92 }}
    />
    <Reveal delay={8} distance={52} fromScale={0.94} style={{ position: 'absolute', left: 110, top: 230 }}>
      <ShotPanel
        label="Dashboard utama · ditapis mengikut gred"
        tone="now"
        rightNote="Gred G4 dipilih"
        src="captures/after/dashboard-grade-g4.png"
        naturalWidth={3200}
        naturalHeight={1800}
        crop={{ x: 0.02, y: 0.15, w: 0.96, h: 0.46 }}
        imgWidth={1620}
        imgHeight={436}
        panelStyle={{ width: 1686 }}
      >
        <HighlightBox left="77%" top="6%" width="12%" height="14%" delay={22} color={COLOR.cyan} label="G1–G7" />
      </ShotPanel>
    </Reveal>
    <div style={{ position: 'absolute', left: 130, top: 784, display: 'flex', alignItems: 'center', gap: 12 }}>
      {['G1', 'G2', 'G3', 'G4', 'G5', 'G6', 'G7'].map((g, i) => {
        const active = g === 'G4';
        return (
          <Reveal key={g} delay={20 + i * 4} distance={28} fromScale={0.92}>
            <div
              style={{
                width: 68,
                height: 54,
                borderRadius: 16,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 26,
                fontWeight: 750,
                background: active ? COLOR.cyan : 'rgba(255,255,255,0.08)',
                color: active ? '#07112B' : COLOR.text,
                border: `1px solid ${active ? COLOR.cyan : 'rgba(255,255,255,0.25)'}`,
                boxShadow: active ? `0 8px 24px ${COLOR.cyan}66` : undefined,
              }}
            >
              {g}
            </div>
          </Reveal>
        );
      })}
      <Reveal delay={46} distance={28} fromScale={0.95}>
        <Chip tone="now" style={{ fontSize: 25, padding: '12px 18px', marginLeft: 8 }}>
          <CheckIcon /> CSV &amp; Laporan Harian ikut gred
        </Chip>
      </Reveal>
    </div>
  </AbsoluteFill>
);

const KiniAdminPka: React.FC = () => (
  <AbsoluteFill>
    <SceneHeading
      tone="now"
      badge="Sekarang"
      title="Dashboard Admin & PKA kekal semua gred"
      style={{ position: 'absolute', left: 92, top: 92 }}
    />
    <Reveal delay={8} distance={50} fromScale={0.94} style={{ position: 'absolute', left: 62, top: 226 }}>
      <ShotPanel
        label="Dashboard Admin"
        tone="now"
        rightNote="Semua gred"
        src="captures/after/admin-dashboard-after.png"
        naturalWidth={3200}
        naturalHeight={1800}
        crop={{ x: 0.02, y: 0.17, w: 0.96, h: 0.44 }}
        imgWidth={806}
        imgHeight={208}
        panelStyle={{ width: 872 }}
      />
    </Reveal>
    <Reveal delay={16} distance={50} fromScale={0.94} style={{ position: 'absolute', left: 974, top: 226 }}>
      <ShotPanel
        label="Dashboard PKA"
        tone="now"
        rightNote="Semua gred"
        src="captures/after/pka-dashboard-after.png"
        naturalWidth={3200}
        naturalHeight={1800}
        crop={{ x: 0.02, y: 0.17, w: 0.96, h: 0.56 }}
        imgWidth={806}
        imgHeight={264}
        panelStyle={{ width: 872 }}
      />
    </Reveal>
    <Reveal delay={28} distance={38} fromScale={0.95} style={{ position: 'absolute', left: 80, top: 664, width: 1728 }}>
      <Panel subtle style={{ padding: '22px 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <CheckIcon />
          <span style={{ fontSize: 28, fontWeight: 650 }}>Dashboard Admin: semua gred</span>
        </div>
        <div style={{ width: 1.5, height: 44, background: 'rgba(255,255,255,0.18)' }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <CheckIcon />
          <span style={{ fontSize: 28, fontWeight: 650 }}>Dashboard PKA: semua gred</span>
        </div>
      </Panel>
    </Reveal>
    <Reveal delay={42} distance={26} fromScale={0.96} style={{ position: 'absolute', left: 84, top: 766 }}>
      <div style={{ fontSize: 25, color: COLOR.textSoft, fontWeight: 500 }}>
        Tapisan gred terletak pada dashboard utama, eksport CSV dan Laporan Harian.
      </div>
    </Reveal>
  </AbsoluteFill>
);

const KiniArkibAutomatik: React.FC = () => (
  <AbsoluteFill>
    <SceneHeading
      tone="now"
      badge="Sekarang"
      title="Arkib tahunan berjalan automatik"
      style={{ position: 'absolute', left: 92, top: 96 }}
    />
    <Reveal delay={8} distance={52} fromScale={0.94} style={{ position: 'absolute', left: 92, top: 248 }}>
      <ShotPanel
        label="Storan & Arkib · Admin Dashboard"
        tone="now"
        rightNote="Trigger harian"
        src="captures/after/admin-arkib-panel.png"
        naturalWidth={2992}
        naturalHeight={382}
        imgWidth={1620}
        imgHeight={207}
        panelStyle={{ width: 1686 }}
      />
    </Reveal>
    <div style={{ position: 'absolute', left: 110, top: 640, display: 'flex', gap: 16, flexWrap: 'wrap', width: 1700 }}>
      {['Trigger harian 01:00', 'Rekod selesai sahaja diarkibkan', 'Baris kosong dikemas automatik', 'Tab tahun dicipta automatik'].map((t, i) => (
        <Reveal key={t} delay={20 + i * STAGGER_FRAMES} distance={34} fromScale={0.94}>
          <Chip tone="now" style={{ fontSize: 26, padding: '13px 20px' }}>
            <CheckIcon /> {t}
          </Chip>
        </Reveal>
      ))}
    </div>
    <Reveal delay={46} distance={26} fromScale={0.96} style={{ position: 'absolute', left: 114, top: 778 }}>
      <div style={{ fontSize: 27, color: COLOR.textSoft, fontWeight: 500, maxWidth: 1600 }}>
        Rekod belum selesai kekal di tab aktif; rekod selesai dipindahkan mengikut tarikh masuk sheet.
      </div>
    </Reveal>
  </AbsoluteFill>
);

const KiniArkibKekal: React.FC = () => (
  <AbsoluteFill>
    <SceneHeading
      tone="now"
      badge="Sekarang"
      title="Rekod selesai kekal dalam Telah Syor & Sejarah"
      style={{ position: 'absolute', left: 92, top: 92 }}
    />
    <Reveal delay={8} distance={52} fromScale={0.94} style={{ position: 'absolute', left: 62, top: 230 }}>
      <ShotPanel
        label="Sejarah · rekod ARKIB"
        tone="now"
        rightNote="V7.13.1"
        src="captures/after/pelulus-sejarah.png"
        naturalWidth={3200}
        naturalHeight={1800}
        crop={{ x: 0.04, y: 0.5, w: 0.92, h: 0.46 }}
        imgWidth={1224}
        imgHeight={345}
        panelStyle={{ width: 1290 }}
      >
        <HighlightBox left="2%" top="48%" width="95%" height="34%" delay={24} color={COLOR.gold} />
      </ShotPanel>
    </Reveal>
    <div style={{ position: 'absolute', left: 1394, top: 242, width: 458, display: 'flex', flexDirection: 'column', gap: 15 }}>
      {[
        ['Telah Syor & Sejarah', 'Rekod arkib kekal dipaparkan.'],
        ['Lihat & Cetak', 'Butang kekal untuk rujukan.'],
        ['Undo tersembunyi', 'Rekod arkib tidak boleh di-undo.'],
      ].map(([title, desc], i) => (
        <Reveal key={title} delay={18 + i * STAGGER_FRAMES} distance={36} fromScale={0.94}>
          <div style={{ ...GLASS_SUBTLE, borderRadius: 22, padding: '18px 20px', display: 'flex', gap: 12, alignItems: 'flex-start' }}>
            <CheckIcon color={COLOR.cyan} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span style={{ fontSize: 28, fontWeight: 700 }}>{title}</span>
              <span style={{ fontSize: 23, lineHeight: 1.3, color: COLOR.textSoft }}>{desc}</span>
            </div>
          </div>
        </Reveal>
      ))}
      <Reveal delay={42} distance={28} fromScale={0.96}>
        <div style={{ ...GLASS_SUBTLE, borderRadius: 20, padding: '18px 20px', display: 'flex', gap: 12, alignItems: 'center' }}>
          <WarnIcon color={COLOR.gold} />
          <span style={{ fontSize: 24, lineHeight: 1.35, color: COLOR.text, fontWeight: 600 }}>
            Lencana <strong>ARKIB</strong> menandakan rekod lama.
          </span>
        </div>
      </Reveal>
    </div>
  </AbsoluteFill>
);

const TemaLogout: React.FC = () => {
  const rows = [
    { src: 'captures/after/dashboard-after.png', label: 'Pengesyor · tema biru' },
    { src: 'captures/after/pelulus-inbox.png', label: 'Pelulus · tema hijau' },
    { src: 'captures/after/pka-dashboard-after.png', label: 'PKA · tema biru korporat' },
  ];
  return (
    <AbsoluteFill>
      <SceneHeading
        tone="now"
        badge="Sekarang"
        title="Tema ikut pengguna, log keluar automatik"
        style={{ position: 'absolute', left: 92, top: 92 }}
      />
      <div style={{ position: 'absolute', left: 70, top: 238, width: 1220, display: 'flex', flexDirection: 'column', gap: 14 }}>
        {rows.map((row, i) => (
          <Reveal key={row.src} delay={10 + i * STAGGER_FRAMES} distance={44} fromScale={0.94}>
            <ShotPanel
              label={row.label}
              tone="now"
              src={row.src}
              naturalWidth={3200}
              naturalHeight={1800}
              crop={{ x: 0, y: 0, w: 1, h: 0.15 }}
              imgWidth={1156}
              imgHeight={100}
              panelStyle={{ width: 1220, padding: 20 }}
            />
          </Reveal>
        ))}
      </div>
      <div style={{ position: 'absolute', left: 1334, top: 252, width: 510, display: 'flex', flexDirection: 'column', gap: 16 }}>
        {[
          ['Tema ikut pengguna', 'Warna nav dan aksen menyesuaikan pengguna.'],
          ['Badge profil dua baris', 'Nama dan peranan jelas di header.'],
          ['Log keluar automatik', 'Sesi tamat diurus tanpa tertinggal.'],
        ].map(([title, desc], i) => (
          <Reveal key={title} delay={20 + i * STAGGER_FRAMES} distance={38} fromScale={0.94}>
            <div style={{ ...GLASS_SUBTLE, borderRadius: 22, padding: '20px 22px', display: 'flex', gap: 13, alignItems: 'flex-start' }}>
              <CheckIcon color={COLOR.cyan} />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                <span style={{ fontSize: 30, fontWeight: 700 }}>{title}</span>
                <span style={{ fontSize: 24, lineHeight: 1.3, color: COLOR.textSoft }}>{desc}</span>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </AbsoluteFill>
  );
};

const Penutup: React.FC = () => (
  <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
    <Reveal delay={2} distance={50} fromScale={0.95} style={{ width: 1480 }}>
      <Panel style={{ padding: '50px 70px 46px 70px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Badge tone="gold" style={{ fontSize: 26, padding: '10px 20px' }}>
          PKA &amp; Semua Pengguna
        </Badge>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, marginTop: 24 }}>
          {['Lebih moden.', 'Lebih tersusun.', 'Lebih selamat.'].map((line, i) => (
            <Reveal key={line} delay={8 + i * STAGGER_FRAMES} distance={44} fromScale={0.92}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 18, fontSize: 72, fontWeight: 800, letterSpacing: -1.8 }}>
                <CheckIcon color={i === 2 ? COLOR.gold : COLOR.green} />
                <span>{line}</span>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={34} distance={26} fromScale={0.96} style={{ marginTop: 26 }}>
          <div style={{ fontSize: 22, color: COLOR.muted, fontWeight: 550 }}>
            Sistem Pengurusan Permohonan STB (PKK HQ) · V7.13.1
          </div>
        </Reveal>
      </Panel>
    </Reveal>
  </AbsoluteFill>
);

const scenes: SceneDef[] = [
  { from: 0, to: 5.2, render: Hook },
  { from: 5.2, to: 10.5, render: SebelumDashboard },
  { from: 10.5, to: 13.8, render: SebelumArkib },
  { from: 13.8, to: 18.3, render: KiniTema },
  { from: 18.3, to: 22.3, render: KiniKadTrend },
  { from: 22.3, to: 24.8, render: KiniDonut },
  { from: 24.8, to: 33.0, render: KiniPenapis },
  { from: 33.0, to: 37.3, render: KiniAdminPka },
  { from: 37.3, to: 40.9, render: KiniArkibAutomatik },
  { from: 40.9, to: 48.1, render: KiniArkibKekal },
  { from: 48.1, to: 54.7, render: TemaLogout },
  { from: 54.7, to: 59.5, render: Penutup },
];

const vo = voData as unknown as Record<VoKey, VoData>;

export const PkaVideo: React.FC = () => (
  <RoleVideo voFile="vo/pka.wav" cards={vo.pka.cards} scenes={scenes} totalFrames={PKA_TOTAL_FRAMES} />
);

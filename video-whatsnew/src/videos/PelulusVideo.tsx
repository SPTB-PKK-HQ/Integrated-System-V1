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

export const PELULUS_TOTAL_FRAMES = 3114; // 51.9s at 60fps; VO is 50.29s + 1.6s hold.

const Hook: React.FC = () => {
  const floatA = useFloat(5, 52, 0.5);
  const floatB = useFloat(5, 58, 1.7);
  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', left: 92, top: 136, width: 820 }}>
        <Reveal delay={2} distance={38} fromScale={0.94}>
          <Badge tone="neutral">Kemas kini peranan</Badge>
        </Reveal>
        <Reveal delay={9} distance={74} fromScale={0.92} style={{ marginTop: 24 }}>
          <div
            style={{
              fontSize: 146,
              fontWeight: 800,
              letterSpacing: -4.5,
              lineHeight: 0.98,
              color: COLOR.text,
              textShadow: '0 16px 46px rgba(0,0,0,0.34)',
            }}
          >
            Pelulus
          </div>
        </Reveal>
        <Reveal delay={20} distance={42} fromScale={0.95} style={{ marginTop: 28 }}>
          <div style={{ fontSize: 37, lineHeight: 1.3, color: COLOR.textSoft, fontWeight: 500, maxWidth: 740 }}>
            Inbox, Ringkasan dan keputusan — apa yang berubah untuk anda.
          </div>
        </Reveal>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginTop: 56 }}>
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
        <Reveal delay={60} distance={28} fromScale={0.96} style={{ marginTop: 46 }}>
          <InfoPill>Paparan sebenar sistem · Data demo · V7.13.1</InfoPill>
        </Reveal>
      </div>
      <div style={{ position: 'absolute', right: 54, top: 118, transform: `translateY(${floatA}px) rotate(-2deg)` }}>
        <Reveal delay={14} distance={60} fromScale={0.92}>
          <BrowserWindow
            src="captures/after/pelulus-inbox.png"
            label="Inbox · ikut nama pegawai"
            width={748}
            height={444}
            tone="now"
          />
        </Reveal>
      </div>
      <div style={{ position: 'absolute', right: 96, top: 492, transform: `translateY(${floatB}px) rotate(1.6deg)` }}>
        <Reveal delay={24} distance={60} fromScale={0.92}>
          <BrowserWindow
            src="captures/after/pelulus-sejarah.png"
            label="Sejarah · ikut CIDB"
            width={700}
            height={418}
            tone="now"
          />
        </Reveal>
      </div>
    </AbsoluteFill>
  );
};

const SebelumInbox: React.FC = () => (
  <AbsoluteFill>
    <SceneHeading
      tone="before"
      badge="Sebelum"
      title="Inbox dan notifikasi ikut tugasan CIDB"
      style={{ position: 'absolute', left: 92, top: 96 }}
    />
    <Reveal delay={8} distance={54} fromScale={0.94} style={{ position: 'absolute', left: 64, top: 226 }}>
      <ShotPanel
        label="Inbox Pelulus · sebelum pembetulan"
        tone="before"
        src="captures/before-inbox/pelulus-inbox.png"
        naturalWidth={3200}
        naturalHeight={1800}
        crop={{ x: 0.04, y: 0.135, w: 0.92, h: 0.82 }}
        imgWidth={1180}
        imgHeight={592}
        panelStyle={{ width: 1246 }}
      >
        <HighlightBox left="2%" top="70%" width="96%" height="25%" delay={22} color={COLOR.gold} label="SRI KENANGA · pegawai lain" />
      </ShotPanel>
    </Reveal>
    <div style={{ position: 'absolute', left: 1388, top: 250, width: 470, display: 'flex', flexDirection: 'column', gap: 16 }}>
      {[
        ['3 permohonan', 'Termasuk rekod yang bukan di bawah nama anda.'],
        ['Ikut CIDB', 'Susunan menggunakan digit tugasan CIDB.'],
        ['Rekod anda tertinggal', 'ALFA dan BUMI JAYA tiada dalam senarai.'],
      ].map(([title, desc], i) => (
        <Reveal key={title} delay={18 + i * STAGGER_FRAMES} distance={38} fromScale={0.94}>
          <div style={{ ...GLASS_SUBTLE, borderRadius: 22, padding: '18px 20px', display: 'flex', gap: 12, alignItems: 'flex-start' }}>
            <WarnIcon />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span style={{ fontSize: 28, fontWeight: 700 }}>{title}</span>
              <span style={{ fontSize: 23, lineHeight: 1.3, color: COLOR.textSoft }}>{desc}</span>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  </AbsoluteFill>
);

const SebelumRingkasan: React.FC = () => (
  <AbsoluteFill>
    <SceneHeading
      tone="before"
      badge="Sebelum"
      title="Ringkasan: satu tarikh, tiada lampiran"
      style={{ position: 'absolute', left: 92, top: 96 }}
    />
    <Reveal delay={8} distance={54} fromScale={0.94} style={{ position: 'absolute', left: 64, top: 232 }}>
      <ShotPanel
        label="Ringkasan Permohonan · paparan lama"
        tone="before"
        src="captures/before/pelulus-ringkasan-top.png"
        naturalWidth={3200}
        naturalHeight={1800}
        crop={{ x: 0.03, y: 0.14, w: 0.94, h: 0.6 }}
        imgWidth={1240}
        imgHeight={445}
        panelStyle={{ width: 1306 }}
      >
        <HighlightBox left="3%" top="85%" width="94%" height="11%" delay={22} color={COLOR.gold} />
      </ShotPanel>
    </Reveal>
    <div style={{ position: 'absolute', left: 1404, top: 244, width: 452, display: 'flex', flexDirection: 'column', gap: 15 }}>
      {['Satu tarikh konsultasi', 'Tiada lampiran setiap tarikh', 'Tiada amaran SPKK'].map((t, i) => (
        <Reveal key={t} delay={18 + i * STAGGER_FRAMES} distance={36} fromScale={0.94}>
          <div
            style={{
              ...GLASS_SUBTLE,
              borderRadius: 20,
              padding: '18px 20px',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              fontSize: 26,
              fontWeight: 600,
            }}
          >
            <WarnIcon />
            <span>{t}</span>
          </div>
        </Reveal>
      ))}
      <Reveal delay={44} distance={28} fromScale={0.96}>
        <div style={{ ...GLASS_SUBTLE, borderRadius: 20, padding: '17px 20px', fontSize: 23, lineHeight: 1.35, color: COLOR.textSoft }}>
          Semakan bergantung pada teks ringkasan sahaja.
        </div>
      </Reveal>
    </div>
  </AbsoluteFill>
);

const KiniInbox: React.FC = () => (
  <AbsoluteFill>
    <SceneHeading
      tone="now"
      badge="Sekarang"
      title="Inbox dan notifikasi ikut nama pegawai"
      style={{ position: 'absolute', left: 92, top: 96 }}
    />
    <Reveal delay={8} distance={54} fromScale={0.94} style={{ position: 'absolute', left: 64, top: 226 }}>
      <ShotPanel
        label="Inbox Pelulus · ikut nama pegawai"
        tone="now"
        rightNote="V7.13.1"
        src="captures/after/pelulus-inbox.png"
        naturalWidth={3200}
        naturalHeight={1800}
        crop={{ x: 0.04, y: 0.135, w: 0.92, h: 0.82 }}
        imgWidth={1180}
        imgHeight={592}
        panelStyle={{ width: 1246 }}
      >
        <HighlightBox left="2%" top="74%" width="96%" height="18%" delay={22} color={COLOR.cyan} label="ALFA · kini muncul" />
      </ShotPanel>
    </Reveal>
    <div style={{ position: 'absolute', left: 1388, top: 250, width: 470, display: 'flex', flexDirection: 'column', gap: 16 }}>
      {[
        ['4 permohonan', 'Hanya rekod dengan nama Pelulus anda.'],
        ['ALFA & BUMI JAYA', 'Kembali muncul dalam Inbox anda.'],
        ['Loceng notis sepadan', 'Bilangan notis ikut senarai yang sama.'],
      ].map(([title, desc], i) => (
        <Reveal key={title} delay={20 + i * STAGGER_FRAMES} distance={38} fromScale={0.94}>
          <div style={{ ...GLASS_SUBTLE, borderRadius: 22, padding: '18px 20px', display: 'flex', gap: 12, alignItems: 'flex-start' }}>
            <CheckIcon color={COLOR.cyan} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span style={{ fontSize: 28, fontWeight: 700 }}>{title}</span>
              <span style={{ fontSize: 23, lineHeight: 1.3, color: COLOR.textSoft }}>{desc}</span>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  </AbsoluteFill>
);

const SejarahCidb: React.FC = () => (
  <AbsoluteFill>
    <SceneHeading
      tone="now"
      badge="Sekarang"
      title="Sejarah kekal mengikut CIDB"
      style={{ position: 'absolute', left: 92, top: 96 }}
    />
    <Reveal delay={8} distance={54} fromScale={0.94} style={{ position: 'absolute', left: 64, top: 222 }}>
      <ShotPanel
        label="4. Sejarah · rekod selesai"
        tone="now"
        rightNote="V7.13.1"
        src="captures/after/pelulus-sejarah.png"
        naturalWidth={3200}
        naturalHeight={1800}
        crop={{ x: 0.04, y: 0.155, w: 0.92, h: 0.785 }}
        imgWidth={1200}
        imgHeight={576}
        panelStyle={{ width: 1266 }}
      >
        <HighlightBox left="2%" top="72%" width="95%" height="21%" delay={22} color={COLOR.gold} label="ARKIB · kekal dalam Sejarah" />
      </ShotPanel>
    </Reveal>
    <div style={{ position: 'absolute', left: 1398, top: 248, width: 456, display: 'flex', flexDirection: 'column', gap: 16 }}>
      {[
        ['Ikut CIDB', 'Sejarah kekal menggunakan tugasan CIDB.'],
        ['ARKIB dikekalkan', 'Rekod selesai masih dipaparkan.'],
        ['Boleh dilihat & dicetak', 'Tetapi Undo tersembunyi untuk rekod arkib.'],
      ].map(([title, desc], i) => (
        <Reveal key={title} delay={20 + i * STAGGER_FRAMES} distance={38} fromScale={0.94}>
          <div style={{ ...GLASS_SUBTLE, borderRadius: 22, padding: '18px 20px', display: 'flex', gap: 12, alignItems: 'flex-start' }}>
            <CheckIcon color={COLOR.cyan} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span style={{ fontSize: 28, fontWeight: 700 }}>{title}</span>
              <span style={{ fontSize: 23, lineHeight: 1.3, color: COLOR.textSoft }}>{desc}</span>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  </AbsoluteFill>
);

const RingkasanKonsultasi: React.FC = () => (
  <AbsoluteFill>
    <SceneHeading
      tone="now"
      badge="Sekarang"
      title="Ringkasan lebih lengkap untuk semakan"
      style={{ position: 'absolute', left: 92, top: 96 }}
    />
    <Reveal delay={8} distance={54} fromScale={0.94} style={{ position: 'absolute', left: 136, top: 242 }}>
      <ShotPanel
        label="Ringkasan Permohonan · konsultasi mengikut tarikh"
        tone="now"
        rightNote="V7.13.1"
        src="captures/after/ringkasan-konsultasi.png"
        naturalWidth={2888}
        naturalHeight={426}
        crop={{ x: 0, y: 0, w: 0.52, h: 1 }}
        imgWidth={1450}
        imgHeight={402}
        panelStyle={{ width: 1516 }}
      />
    </Reveal>
    <div style={{ position: 'absolute', left: 150, top: 790, display: 'flex', gap: 16 }}>
      {['Beberapa tarikh konsultasi', 'Butang Dokumen bagi setiap tarikh'].map((t, i) => (
        <Reveal key={t} delay={22 + i * STAGGER_FRAMES} distance={34} fromScale={0.94}>
          <Chip tone="now" style={{ fontSize: 26, padding: '13px 21px' }}>
            <CheckIcon /> {t}
          </Chip>
        </Reveal>
      ))}
    </div>
  </AbsoluteFill>
);

const SemakanSpkkEpf: React.FC = () => (
  <AbsoluteFill>
    <SceneHeading
      tone="now"
      badge="Sekarang"
      title="Amaran SPKK dan semakan EPF personel khas"
      style={{ position: 'absolute', left: 92, top: 92 }}
    />
    <Reveal delay={8} distance={50} fromScale={0.94} style={{ position: 'absolute', left: 64, top: 216 }}>
      <ShotPanel
        label="Inbox · amaran SPKK pada baris permohonan"
        tone="now"
        src="captures/after/pelulus-inbox.png"
        naturalWidth={3200}
        naturalHeight={1800}
        crop={{ x: 0.05, y: 0.5, w: 0.46, h: 0.25 }}
        imgWidth={910}
        imgHeight={278}
        panelStyle={{ width: 976 }}
      />
    </Reveal>
    <Reveal delay={16} distance={50} fromScale={0.94} style={{ position: 'absolute', left: 1082, top: 216 }}>
      <ShotPanel
        label="Ringkasan · personel"
        tone="now"
        rightNote="EPF khas"
        src="captures/after/ringkasan-personel.png"
        naturalWidth={2892}
        naturalHeight={542}
        crop={{ x: 0, y: 0, w: 0.5, h: 1 }}
        imgWidth={708}
        imgHeight={266}
        panelStyle={{ width: 774 }}
      />
    </Reveal>
    <Reveal delay={28} distance={42} fromScale={0.95} style={{ position: 'absolute', left: 90, top: 660, width: 1740 }}>
      <Panel subtle style={{ padding: '22px 28px', display: 'flex', alignItems: 'center', gap: 26 }}>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 16 }}>
          <WarnIcon color={COLOR.red} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <span style={{ fontSize: 29, fontWeight: 700 }}>SPKK dikesan lebih awal</span>
            <span style={{ fontSize: 24, color: COLOR.textSoft }}>Tarikh tamat dan baki hari sebelum had 180 hari.</span>
          </div>
        </div>
        <div style={{ width: 1.5, height: 76, background: 'rgba(255,255,255,0.18)' }} />
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 16 }}>
          <CheckIcon />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <span style={{ fontSize: 29, fontWeight: 700 }}>EPF personel khas</span>
            <span style={{ fontSize: 24, color: COLOR.textSoft }}>K.KEW, MAKER &amp; CHECKER: semakan EPF sahaja.</span>
          </div>
        </div>
      </Panel>
    </Reveal>
  </AbsoluteFill>
);

const KawalanKeputusan: React.FC = () => (
  <AbsoluteFill>
    <SceneHeading
      tone="now"
      badge="Sekarang"
      title="Kawalan keputusan lebih jelas"
      style={{ position: 'absolute', left: 92, top: 88 }}
    />
    <Reveal delay={8} distance={48} fromScale={0.94} style={{ position: 'absolute', left: 60, top: 214 }}>
      <ShotPanel
        label="Pengesyor · rekod telah diputuskan"
        tone="now"
        rightNote="Tiada Undo"
        src="captures/after/pengesyor-submitted-after.png"
        naturalWidth={3200}
        naturalHeight={1800}
        crop={{ x: 0.05, y: 0.575, w: 0.9, h: 0.355 }}
        imgWidth={900}
        imgHeight={196}
        panelStyle={{ width: 966 }}
      />
    </Reveal>
    <Reveal delay={16} distance={48} fromScale={0.94} style={{ position: 'absolute', left: 60, top: 520 }}>
      <ShotPanel
        label="Pengesyor · paparan sebelum ini"
        tone="before"
        rightNote="Undo masih ada"
        src="captures/before/pengesyor-submitted-undo.png"
        naturalWidth={3200}
        naturalHeight={1800}
        crop={{ x: 0.05, y: 0.575, w: 0.9, h: 0.355 }}
        imgWidth={900}
        imgHeight={196}
        panelStyle={{ width: 966 }}
      />
    </Reveal>
    <Reveal delay={22} distance={48} fromScale={0.94} style={{ position: 'absolute', left: 1064, top: 214 }}>
      <ShotPanel
        label="Pelulus · Sejarah"
        tone="now"
        rightNote="Undo di sini"
        src="captures/after/pelulus-sejarah.png"
        naturalWidth={3200}
        naturalHeight={1800}
        crop={{ x: 0.05, y: 0.5, w: 0.9, h: 0.235 }}
        imgWidth={752}
        imgHeight={112}
        panelStyle={{ width: 818 }}
      >
        <HighlightBox left="77%" top="36%" width="16%" height="48%" delay={30} color={COLOR.gold} />
      </ShotPanel>
    </Reveal>
    <div style={{ position: 'absolute', left: 1064, top: 486, width: 800, display: 'flex', flexDirection: 'column', gap: 14 }}>
      <Reveal delay={32} distance={38} fromScale={0.94}>
        <div style={{ ...GLASS_SUBTLE, borderRadius: 22, padding: '20px 22px', display: 'flex', gap: 14, alignItems: 'flex-start' }}>
          <CheckIcon color={COLOR.cyan} />
          <div style={{ fontSize: 28, lineHeight: 1.32, fontWeight: 600 }}>
            Pengesyor hanya boleh membatalkan syor selepas Pelulus melakukan undo.
          </div>
        </div>
      </Reveal>
      <Reveal delay={39} distance={34} fromScale={0.94}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Chip tone="before" style={{ fontSize: 25, padding: '11px 17px' }}>
            Pelulus: Undo
          </Chip>
          <span style={{ fontSize: 30, color: COLOR.textSoft }}>→</span>
          <Chip tone="now" style={{ fontSize: 25, padding: '11px 17px' }}>
            Pengesyor: batal syor
          </Chip>
        </div>
      </Reveal>
      <Reveal delay={46} distance={28} fromScale={0.96}>
        <div style={{ fontSize: 24, lineHeight: 1.35, color: COLOR.textSoft, paddingLeft: 4 }}>
          Rekod yang telah diputuskan tidak lagi memaparkan butang Undo kepada Pengesyor.
        </div>
      </Reveal>
    </div>
  </AbsoluteFill>
);

const InboxUnread: React.FC = () => (
  <AbsoluteFill>
    <SceneHeading
      tone="now"
      badge="Sekarang"
      title="Inbox disusun ikut belum baca dan tarikh"
      style={{ position: 'absolute', left: 92, top: 92 }}
    />
    <Reveal delay={8} distance={54} fromScale={0.94} style={{ position: 'absolute', left: 74, top: 214 }}>
      <ShotPanel
        label="Inbox Notifikasi · belum dibaca di atas"
        tone="now"
        rightNote="V7.13.1"
        src="captures/after/pelulus-inbox-panel.png"
        naturalWidth={3200}
        naturalHeight={1800}
        crop={{ x: 0.2, y: 0.08, w: 0.6, h: 0.82 }}
        imgWidth={780}
        imgHeight={600}
        panelStyle={{ width: 846 }}
      />
    </Reveal>
    <div style={{ position: 'absolute', left: 972, top: 238, width: 860, display: 'flex', flexDirection: 'column', gap: 16 }}>
      {[
        ['Belum Dibaca didahulukan', 'Notis belum dibaca dikumpulkan di bahagian atas.'],
        ['Kategori pantas', 'Menunggu, SPKK dan semua notis.'],
        ['Tarikh terkini di atas', 'Susunan dalam kategori ikut tarikh.'],
      ].map(([title, desc], i) => (
        <Reveal key={title} delay={20 + i * STAGGER_FRAMES} distance={38} fromScale={0.94}>
          <div style={{ ...GLASS_SUBTLE, borderRadius: 22, padding: '20px 22px', display: 'flex', gap: 14, alignItems: 'flex-start' }}>
            <CheckIcon color={COLOR.cyan} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span style={{ fontSize: 31, fontWeight: 700 }}>{title}</span>
              <span style={{ fontSize: 25, lineHeight: 1.3, color: COLOR.textSoft }}>{desc}</span>
            </div>
          </div>
        </Reveal>
      ))}
      <Reveal delay={46} distance={30} fromScale={0.95}>
        <div style={{ ...GLASS_SUBTLE, borderRadius: 20, padding: '18px 22px', fontSize: 25, color: COLOR.textSoft }}>
          Notis boleh dibaca atau dipadam tanpa menjejaskan rekod permohonan.
        </div>
      </Reveal>
    </div>
  </AbsoluteFill>
);

const Penutup: React.FC = () => (
  <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
    <Reveal delay={2} distance={50} fromScale={0.95} style={{ width: 1520 }}>
      <Panel style={{ padding: '54px 70px 50px 70px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Badge tone="gold" style={{ fontSize: 26, padding: '10px 20px' }}>
          Pelulus
        </Badge>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginTop: 30, alignItems: 'center' }}>
          <Reveal delay={8} distance={46} fromScale={0.92}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 18, fontSize: 68, fontWeight: 800, letterSpacing: -1.6 }}>
              <CheckIcon />
              <span>Semak dengan lebih mudah.</span>
            </div>
          </Reveal>
          <Reveal delay={15} distance={46} fromScale={0.92}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 18, fontSize: 68, fontWeight: 800, letterSpacing: -1.6 }}>
              <CheckIcon color={COLOR.gold} />
              <span>Buat keputusan dengan lebih terkawal.</span>
            </div>
          </Reveal>
        </div>
        <Reveal delay={30} distance={26} fromScale={0.96} style={{ marginTop: 32 }}>
          <div style={{ fontSize: 22, color: COLOR.muted, fontWeight: 550 }}>
            Sistem Pengurusan Permohonan STB (PKK HQ) · V7.13.1
          </div>
        </Reveal>
      </Panel>
    </Reveal>
  </AbsoluteFill>
);

const scenes: SceneDef[] = [
  { from: 0, to: 4.6, render: Hook },
  { from: 4.6, to: 10.6, render: SebelumInbox },
  { from: 10.6, to: 16.8, render: SebelumRingkasan },
  { from: 16.8, to: 21.5, render: KiniInbox },
  { from: 21.5, to: 26.3, render: SejarahCidb },
  { from: 26.3, to: 31.2, render: RingkasanKonsultasi },
  { from: 31.2, to: 35.5, render: SemakanSpkkEpf },
  { from: 35.5, to: 42.4, render: KawalanKeputusan },
  { from: 42.4, to: 46.6, render: InboxUnread },
  { from: 46.6, to: 51.9, render: Penutup },
];

const vo = voData as unknown as Record<VoKey, VoData>;

export const PelulusVideo: React.FC = () => (
  <RoleVideo voFile="vo/pelulus.wav" cards={vo.pelulus.cards} scenes={scenes} totalFrames={PELULUS_TOTAL_FRAMES} />
);

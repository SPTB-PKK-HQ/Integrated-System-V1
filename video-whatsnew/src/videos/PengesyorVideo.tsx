import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import voData from '../data/vo-data.json';
import type { VoData, VoKey } from '../types';
import { COLOR, FONT, GLASS_SUBTLE, STAGGER_FRAMES } from '../theme';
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

export const PENGESYOR_TOTAL_FRAMES = 3828; // 63.8s at 60fps; VO is 62.2s + 1.6s end hold.

const Hook: React.FC = () => {
  const floatA = useFloat(5, 52, 0.2);
  const floatB = useFloat(5, 58, 1.4);
  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', left: 92, top: 136, width: 860 }}>
        <Reveal delay={2} distance={38} fromScale={0.94}>
          <Badge tone="neutral">Kemas kini peranan</Badge>
        </Reveal>
        <Reveal delay={9} distance={74} fromScale={0.92} style={{ marginTop: 24 }}>
          <div
            style={{
              fontSize: 140,
              fontWeight: 800,
              letterSpacing: -4.5,
              lineHeight: 0.98,
              color: COLOR.text,
              textShadow: '0 16px 46px rgba(0,0,0,0.34)',
            }}
          >
            Pengesyor
          </div>
        </Reveal>
        <Reveal delay={20} distance={42} fromScale={0.95} style={{ marginTop: 28 }}>
          <div style={{ fontSize: 37, lineHeight: 1.3, color: COLOR.textSoft, fontWeight: 500, maxWidth: 760 }}>
            Konsultasi, e-mel dan semakan — apa yang berubah untuk anda.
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
            src="captures/after/pengesyor-form-konsultasi.png"
            label="Input Database · berbilang tarikh"
            width={748}
            height={444}
            tone="now"
          />
        </Reveal>
      </div>
      <div style={{ position: 'absolute', right: 96, top: 492, transform: `translateY(${floatB}px) rotate(1.6deg)` }}>
        <Reveal delay={24} distance={60} fromScale={0.92}>
          <BrowserWindow
            src="captures/after/pengesyor-email-modal.png"
            label="Draf Gmail · sedia disemak"
            width={700}
            height={418}
            tone="now"
          />
        </Reveal>
      </div>
    </AbsoluteFill>
  );
};

const SebelumTarikh: React.FC = () => (
  <AbsoluteFill>
    <SceneHeading
      tone="before"
      badge="Sebelum"
      title="Satu tarikh bagi setiap jenis konsultasi"
      style={{ position: 'absolute', left: 92, top: 98 }}
    />
    <Reveal delay={8} distance={54} fromScale={0.94} style={{ position: 'absolute', left: 96, top: 246 }}>
      <ShotPanel
        label="Paparan lama · Input Database"
        tone="before"
        rightNote="Okt 2026"
        src="captures/before/pengesyor-form-konsultasi.png"
        naturalWidth={3200}
        naturalHeight={1800}
        crop={{ x: 0.03, y: 0.13, w: 0.94, h: 0.255 }}
        imgWidth={1630}
        imgHeight={252}
        panelStyle={{ width: 1728 }}
      />
    </Reveal>
    <div style={{ position: 'absolute', left: 100, top: 650, display: 'flex', gap: 18 }}>
      {['Satu tarikh · Emel', 'Satu tarikh · WhatsApp', 'Satu tarikh · Panggilan'].map((label, i) => (
        <Reveal key={label} delay={20 + i * STAGGER_FRAMES} distance={36} fromScale={0.93}>
          <Chip tone="before" style={{ fontSize: 28, padding: '15px 24px' }}>
            <WarnIcon /> {label}
          </Chip>
        </Reveal>
      ))}
    </div>
    <Reveal delay={52} distance={26} fromScale={0.96} style={{ position: 'absolute', left: 100, top: 744 }}>
      <div style={{ color: 'rgba(248,250,252,0.72)', fontSize: 27, fontWeight: 500 }}>
        Tiada pilihan untuk menambah tarikh kedua bagi jenis yang sama.
      </div>
    </Reveal>
  </AbsoluteFill>
);

const SebelumEmel: React.FC = () => (
  <AbsoluteFill>
    <SceneHeading
      tone="before"
      badge="Sebelum"
      title="E-mel perlu disalin dan ditampal secara manual"
      style={{ position: 'absolute', left: 92, top: 98 }}
    />
    <Reveal delay={8} distance={54} fromScale={0.94} style={{ position: 'absolute', left: 120, top: 238 }}>
      <ShotPanel
        label="Paparan lama · Jana Ayat Emel"
        tone="before"
        rightNote="Okt 2026"
        src="captures/before/pengesyor-email-modal.png"
        naturalWidth={3200}
        naturalHeight={1800}
        crop={{ x: 0.095, y: 0.055, w: 0.815, h: 0.41 }}
        imgWidth={1614}
        imgHeight={457}
        panelStyle={{ width: 1680 }}
        footer={
          <div style={{ display: 'flex', gap: 16 }}>
            {['Perlu Ctrl+V dalam Gmail', 'Tiada lampiran mengikut tarikh'].map((t, i) => (
              <Reveal key={t} delay={18 + i * STAGGER_FRAMES} distance={30} fromScale={0.94}>
                <Chip tone="before" style={{ fontSize: 26, padding: '12px 20px' }}>
                  <WarnIcon /> {t}
                </Chip>
              </Reveal>
            ))}
          </div>
        }
      >
        <HighlightBox left="3%" top="13%" width="94%" height="20%" delay={22} color={COLOR.gold} label="Arahan lama: salin & tampal" labelPos="bottom" />
      </ShotPanel>
    </Reveal>
  </AbsoluteFill>
);

const SebelumAmaran: React.FC = () => (
  <AbsoluteFill>
    <SceneHeading
      tone="before"
      badge="Sebelum"
      title="Tiada amaran SPKK atau semakan EPF khas"
      style={{ position: 'absolute', left: 92, top: 98 }}
    />
    <Reveal delay={8} distance={54} fromScale={0.94} style={{ position: 'absolute', left: 120, top: 238 }}>
      <ShotPanel
        label="Paparan lama · Senarai Belum Hantar"
        tone="before"
        rightNote="Okt 2026"
        src="captures/before/pengesyor-drafts-spkk.png"
        naturalWidth={3200}
        naturalHeight={1800}
        crop={{ x: 0.035, y: 0.48, w: 0.93, h: 0.235 }}
        imgWidth={1620}
        imgHeight={230}
        panelStyle={{ width: 1692 }}
      >
        <HighlightBox left="5%" top="63%" width="48%" height="24%" delay={22} color={COLOR.gold} />
      </ShotPanel>
    </Reveal>
    <div style={{ position: 'absolute', left: 120, top: 640, width: 1620, display: 'flex', flexDirection: 'column', gap: 16 }}>
      {[
        'Amaran SPKK pada baris permohonan belum dipaparkan.',
        'Status EPF bagi K.KEW, MAKER dan CHECKER belum diringkaskan.',
      ].map((t, i) => (
        <Reveal key={t} delay={24 + i * STAGGER_FRAMES} distance={36} fromScale={0.95}>
          <div
            style={{
              ...GLASS_SUBTLE,
              borderRadius: 20,
              padding: '18px 24px',
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              fontSize: 28,
              fontWeight: 550,
              color: COLOR.text,
            }}
          >
            <WarnIcon />
            <span>{t}</span>
          </div>
        </Reveal>
      ))}
    </div>
  </AbsoluteFill>
);

const TransitionSekarang: React.FC = () => {
  const floatA = useFloat(6, 42, 0.4);
  const floatB = useFloat(6, 48, 1.9);
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ marginTop: -60, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Reveal delay={2} distance={34} fromScale={0.92}>
          <Badge tone="now" style={{ fontSize: 28, padding: '11px 22px' }}>
            Sekarang
          </Badge>
        </Reveal>
        <Reveal delay={8} distance={70} fromScale={0.92} style={{ marginTop: 22 }}>
          <div style={{ fontSize: 118, fontWeight: 800, letterSpacing: -3.6, lineHeight: 1, color: COLOR.text }}>
            Semua lebih mudah.
          </div>
        </Reveal>
        <Reveal delay={18} distance={36} fromScale={0.95} style={{ marginTop: 24 }}>
          <div style={{ fontSize: 32, color: COLOR.textSoft, fontWeight: 500 }}>Paparan baharu V7.13.1 untuk Pengesyor</div>
        </Reveal>
      </div>
      <div style={{ position: 'absolute', left: 190, top: 730, transform: `translateY(${floatA}px)` }}>
        <Reveal delay={28} distance={40} fromScale={0.92}>
          <Chip tone="now" style={{ fontSize: 27, padding: '14px 22px' }}>
            <CheckIcon /> Tarikh berbilang
          </Chip>
        </Reveal>
      </div>
      <div style={{ position: 'absolute', left: 790, top: 770, transform: `translateY(${floatB}px)` }}>
        <Reveal delay={35} distance={40} fromScale={0.92}>
          <Chip tone="now" style={{ fontSize: 27, padding: '14px 22px' }}>
            <CheckIcon /> Lampiran ikut tarikh
          </Chip>
        </Reveal>
      </div>
      <div style={{ position: 'absolute', right: 200, top: 720, transform: `translateY(${floatA * -0.8}px)` }}>
        <Reveal delay={42} distance={40} fromScale={0.92}>
          <Chip tone="now" style={{ fontSize: 27, padding: '14px 22px' }}>
            <CheckIcon /> Draf Gmail lengkap
          </Chip>
        </Reveal>
      </div>
    </AbsoluteFill>
  );
};

const SekarangTarikh: React.FC = () => (
  <AbsoluteFill>
    <SceneHeading
      tone="now"
      badge="Sekarang"
      title="Beberapa tarikh untuk setiap jenis"
      style={{ position: 'absolute', left: 92, top: 96 }}
    />
    <Reveal delay={8} distance={54} fromScale={0.94} style={{ position: 'absolute', left: 160, top: 236 }}>
      <ShotPanel
        label="Input Database · berbilang tarikh"
        tone="now"
        rightNote="V7.13.1"
        src="captures/after/pengesyor-form-konsultasi.png"
        naturalWidth={3200}
        naturalHeight={1800}
        crop={{ x: 0.035, y: 0.15, w: 0.93, h: 0.565 }}
        imgWidth={1500}
        imgHeight={513}
        panelStyle={{ width: 1600 }}
      />
    </Reveal>
  </AbsoluteFill>
);

const SekarangLampiran: React.FC = () => (
  <AbsoluteFill>
    <SceneHeading
      tone="now"
      badge="Sekarang"
      title="Lampiran ikut tarikh, terus ke Ringkasan"
      style={{ position: 'absolute', left: 92, top: 96 }}
    />
    <Reveal delay={8} distance={54} fromScale={0.94} style={{ position: 'absolute', left: 72, top: 238 }}>
      <ShotPanel
        label="Borang · fail atau pautan Google Drive"
        tone="now"
        src="captures/after/pengesyor-form-konsultasi.png"
        naturalWidth={3200}
        naturalHeight={1800}
        crop={{ x: 0.035, y: 0.15, w: 0.66, h: 0.565 }}
        imgWidth={834}
        imgHeight={402}
        panelStyle={{ width: 900 }}
      />
    </Reveal>
    <Reveal delay={16} distance={54} fromScale={0.94} style={{ position: 'absolute', left: 1008, top: 270 }}>
      <ShotPanel
        label="Ringkasan Permohonan"
        tone="now"
        src="captures/after/ringkasan-konsultasi.png"
        naturalWidth={2888}
        naturalHeight={426}
        crop={{ x: 0, y: 0, w: 0.5, h: 1 }}
        imgWidth={770}
        imgHeight={227}
        panelStyle={{ width: 830 }}
      />
    </Reveal>
    <div style={{ position: 'absolute', left: 1008, top: 692, width: 820, display: 'flex', flexDirection: 'column', gap: 15 }}>
      {['Setiap tarikh ada lampiran sendiri.', 'Semua dipaparkan dalam Ringkasan.'].map((t, i) => (
        <Reveal key={t} delay={26 + i * STAGGER_FRAMES} distance={34} fromScale={0.94}>
          <div
            style={{
              ...GLASS_SUBTLE,
              borderRadius: 20,
              padding: '18px 22px',
              display: 'flex',
              alignItems: 'center',
              gap: 13,
              fontSize: 28,
              fontWeight: 600,
            }}
          >
            <CheckIcon />
            <span>{t}</span>
          </div>
        </Reveal>
      ))}
    </div>
    <div style={{ position: 'absolute', left: 72, top: 818, width: 900, display: 'flex', gap: 14 }}>
      {['Tambah tarikh', 'Muat naik / Pilih Drive'].map((t, i) => (
        <Reveal key={t} delay={22 + i * STAGGER_FRAMES} distance={30} fromScale={0.94}>
          <Chip tone="now" style={{ fontSize: 25, padding: '12px 19px' }}>
            <CheckIcon /> {t}
          </Chip>
        </Reveal>
      ))}
    </div>
  </AbsoluteFill>
);

const SekarangEmelSyarikat: React.FC = () => (
  <AbsoluteFill>
    <SceneHeading
      tone="now"
      badge="Sekarang"
      title="Emel syarikat dalam borang dan cetakan"
      style={{ position: 'absolute', left: 92, top: 96 }}
    />
    <Reveal delay={8} distance={54} fromScale={0.94} style={{ position: 'absolute', left: 112, top: 238 }}>
      <ShotPanel
        label="Borang Semakan · medan Emel Syarikat"
        tone="now"
        rightNote="V7.13.1"
        src="captures/after/pengesyor-borang-emel-syarikat.png"
        naturalWidth={2992}
        naturalHeight={2050}
        crop={{ x: 0.2, y: 0.16, w: 0.8, h: 0.255 }}
        imgWidth={1644}
        imgHeight={359}
        panelStyle={{ width: 1710 }}
      >
        <HighlightBox left="36%" top="38%" width="62%" height="16%" delay={22} color={COLOR.cyan} />
      </ShotPanel>
    </Reveal>
    <div style={{ position: 'absolute', left: 154, top: 726, display: 'flex', gap: 16 }}>
      {['Tersedia dalam borang', 'Tersedia dalam cetakan'].map((t, i) => (
        <Reveal key={t} delay={24 + i * STAGGER_FRAMES} distance={32} fromScale={0.94}>
          <Chip tone="now" style={{ fontSize: 27, padding: '13px 21px' }}>
            <CheckIcon /> {t}
          </Chip>
        </Reveal>
      ))}
    </div>
  </AbsoluteFill>
);

const DrafGmail: React.FC = () => (
  <AbsoluteFill>
    <SceneHeading
      tone="now"
      badge="Sekarang"
      title="Draf Gmail lengkap, sedia untuk disemak"
      style={{ position: 'absolute', left: 92, top: 92 }}
    />
    <Reveal delay={8} distance={54} fromScale={0.94} style={{ position: 'absolute', left: 64, top: 238 }}>
      <ShotPanel
        label="Jana Ayat Emel · draf Gmail penuh"
        tone="now"
        src="captures/after/pengesyor-email-modal.png"
        naturalWidth={3200}
        naturalHeight={1800}
        crop={{ x: 0.11, y: 0.02, w: 0.785, h: 0.95 }}
        imgWidth={846}
        imgHeight={576}
        panelStyle={{ width: 910 }}
      />
    </Reveal>
    <div style={{ position: 'absolute', left: 1004, top: 244, width: 830, display: 'flex', flexDirection: 'column', gap: 13 }}>
      {[
        ['Ayat bank khusus', 'Ayat berbeza mengikut bank dan no. akaun.'],
        ['Tandatangan automatik', 'Nama pegawai diisi pada tandatangan.'],
        ['Lampiran PDF bank', 'Borang pengesahan bank disertakan.'],
        ['Butang Buka Gmail', 'Draf dicipta melalui Gmail API.'],
      ].map(([title, desc], i) => (
        <Reveal key={title} delay={18 + i * STAGGER_FRAMES} distance={38} fromScale={0.94}>
          <div
            style={{
              ...GLASS_SUBTLE,
              borderRadius: 22,
              padding: '16px 22px',
              display: 'flex',
              alignItems: 'center',
              gap: 15,
            }}
          >
            <CheckIcon color={COLOR.cyan} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              <span style={{ fontSize: 29, fontWeight: 700, color: COLOR.text }}>{title}</span>
              <span style={{ fontSize: 24, fontWeight: 500, color: COLOR.textSoft }}>{desc}</span>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
    <Reveal delay={52} distance={30} fromScale={0.95} style={{ position: 'absolute', left: 1004, top: 738, width: 800 }}>
      <Panel subtle style={{ borderRadius: 22, padding: '18px 22px' }}>
        <div style={{ fontSize: 25, lineHeight: 1.35, color: COLOR.textSoft }}>
          Anda semak draf dalam Gmail, kemudian tekan <strong style={{ color: COLOR.text }}>Send</strong> sendiri.
        </div>
      </Panel>
    </Reveal>
  </AbsoluteFill>
);

const SemakanSpkkEpf: React.FC = () => (
  <AbsoluteFill>
    <SceneHeading
      tone="now"
      badge="Sekarang"
      title="Amaran SPKK dan EPF personel khas"
      style={{ position: 'absolute', left: 92, top: 90 }}
    />
    <Reveal delay={8} distance={50} fromScale={0.94} style={{ position: 'absolute', left: 70, top: 214 }}>
      <ShotPanel
        label="Senarai · baris permohonan"
        tone="now"
        src="captures/after/pengesyor-drafts-spkk.png"
        naturalWidth={3200}
        naturalHeight={1800}
        crop={{ x: 0.05, y: 0.5, w: 0.46, h: 0.25 }}
        imgWidth={960}
        imgHeight={293}
        panelStyle={{ width: 1040 }}
      >
        <HighlightBox left="7%" top="66%" width="68%" height="16%" delay={22} color={COLOR.red} />
      </ShotPanel>
    </Reveal>
    <Reveal delay={16} distance={50} fromScale={0.94} style={{ position: 'absolute', left: 1148, top: 214 }}>
      <ShotPanel
        label="Ringkasan · personel"
        tone="now"
        rightNote="EPF khas"
        src="captures/after/ringkasan-personel.png"
        naturalWidth={2892}
        naturalHeight={542}
        crop={{ x: 0, y: 0, w: 0.42, h: 1 }}
        imgWidth={610}
        imgHeight={273}
        panelStyle={{ width: 700 }}
      />
    </Reveal>
    <Reveal delay={28} distance={44} fromScale={0.95} style={{ position: 'absolute', left: 90, top: 652, width: 1740 }}>
      <Panel subtle style={{ padding: '22px 28px', display: 'flex', alignItems: 'center', gap: 26 }}>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 16 }}>
          <WarnIcon color={COLOR.red} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <span style={{ fontSize: 29, fontWeight: 700 }}>Amaran SPKK automatik</span>
            <span style={{ fontSize: 24, color: COLOR.textSoft }}>
              Tarikh tamat SPKK dan baki hari sebelum had 180 hari.
            </span>
          </div>
        </div>
        <div style={{ width: 1.5, height: 76, background: 'rgba(255,255,255,0.18)' }} />
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 16 }}>
          <CheckIcon />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <span style={{ fontSize: 29, fontWeight: 700 }}>EPF personel khas</span>
            <span style={{ fontSize: 24, color: COLOR.textSoft }}>
              K.KEW, MAKER &amp; CHECKER: semakan EPF sahaja.
            </span>
          </div>
        </div>
      </Panel>
    </Reveal>
  </AbsoluteFill>
);

const Penutup: React.FC = () => (
  <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
    <Reveal delay={2} distance={50} fromScale={0.95} style={{ width: 1500 }}>
      <Panel style={{ padding: '50px 70px 46px 70px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Badge tone="gold" style={{ fontSize: 26, padding: '10px 20px' }}>
          Pengesyor
        </Badge>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, marginTop: 24 }}>
          {['Lebih mudah.', 'Lebih teliti.', 'Lebih yakin.'].map((line, i) => (
            <Reveal key={line} delay={8 + i * STAGGER_FRAMES} distance={44} fromScale={0.92}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 18, fontSize: 72, fontWeight: 800, letterSpacing: -1.8 }}>
                <CheckIcon color={i === 2 ? COLOR.gold : COLOR.green} />
                <span>{line}</span>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={34} distance={28} fromScale={0.96} style={{ marginTop: 18 }}>
          <div style={{ fontSize: 32, color: COLOR.textSoft, fontWeight: 500 }}>Semasa membuat pengesyoran.</div>
        </Reveal>
        <Reveal delay={44} distance={22} fromScale={0.97} style={{ marginTop: 26 }}>
          <div style={{ fontSize: 22, color: COLOR.muted, fontWeight: 550 }}>
            Sistem Pengurusan Permohonan STB (PKK HQ) · V7.13.1
          </div>
        </Reveal>
      </Panel>
    </Reveal>
  </AbsoluteFill>
);

const scenes: SceneDef[] = [
  { from: 0, to: 5.0, render: Hook },
  { from: 5.0, to: 11.0, render: SebelumTarikh },
  { from: 11.0, to: 17.8, render: SebelumEmel },
  { from: 17.8, to: 23.6, render: SebelumAmaran },
  { from: 23.6, to: 26.3, render: TransitionSekarang },
  { from: 26.3, to: 30.0, render: SekarangTarikh },
  { from: 30.0, to: 36.3, render: SekarangLampiran },
  { from: 36.3, to: 40.9, render: SekarangEmelSyarikat },
  { from: 40.9, to: 49.5, render: DrafGmail },
  { from: 49.5, to: 56.3, render: SemakanSpkkEpf },
  { from: 56.3, to: 63.8, render: Penutup },
];

const vo = voData as unknown as Record<VoKey, VoData>;

export const PengesyorVideo: React.FC = () => (
  <RoleVideo voFile="vo/pengesyor.wav" cards={vo.pengesyor.cards} scenes={scenes} totalFrames={PENGESYOR_TOTAL_FRAMES} />
);

import React from 'react';
import { COLOR, FONT } from '../theme';
import { Badge, type BadgeTone, CropView, Panel } from './ui';

export type Crop = { x: number; y: number; w: number; h: number };

export const ShotPanel: React.FC<{
  label: string;
  tone?: BadgeTone;
  src: string;
  naturalWidth: number;
  naturalHeight: number;
  crop?: Crop;
  imgWidth: number;
  imgHeight: number;
  panelStyle?: React.CSSProperties;
  rightNote?: string;
  children?: React.ReactNode;
  footer?: React.ReactNode;
}> = ({
  label,
  tone = 'neutral',
  src,
  naturalWidth,
  naturalHeight,
  crop = { x: 0, y: 0, w: 1, h: 1 },
  imgWidth,
  imgHeight,
  panelStyle,
  rightNote,
  children,
  footer,
}) => {
  const dot = tone === 'before' ? COLOR.gold : tone === 'now' ? COLOR.green : COLOR.cyan;
  return (
    <Panel style={{ padding: 24, position: 'relative', ...panelStyle }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          marginBottom: 14,
          minHeight: 34,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 11, minWidth: 0 }}>
          <span
            style={{
              width: 11,
              height: 11,
              borderRadius: '50%',
              background: dot,
              boxShadow: `0 0 12px ${dot}`,
              display: 'inline-block',
              flexShrink: 0,
            }}
          />
          <span
            style={{
              color: 'rgba(248,250,252,0.9)',
              fontSize: 23,
              fontWeight: 650,
              lineHeight: 1.15,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {label}
          </span>
        </div>
        {rightNote ? (
          <Badge tone={tone} style={{ fontSize: 19, padding: '5px 12px' }}>
            {rightNote}
          </Badge>
        ) : null}
      </div>
      <div style={{ position: 'relative', width: imgWidth, height: imgHeight }}>
        <CropView
          src={src}
          naturalWidth={naturalWidth}
          naturalHeight={naturalHeight}
          crop={crop}
          width={imgWidth}
          height={imgHeight}
          radius={18}
        />
        {children}
      </div>
      {footer ? <div style={{ marginTop: 14 }}>{footer}</div> : null}
    </Panel>
  );
};

export const StatTile: React.FC<{
  label: string;
  value?: string;
  tone?: 'cyan' | 'green' | 'gold';
  width?: number;
}> = ({ label, value, tone = 'cyan', width = 260 }) => {
  const accent = tone === 'green' ? COLOR.green : tone === 'gold' ? COLOR.gold : COLOR.cyan;
  return (
    <div
      style={{
        width,
        borderRadius: 20,
        padding: '16px 20px',
        background: 'rgba(8,15,40,0.56)',
        border: '1px solid rgba(255,255,255,0.16)',
        borderLeft: `4px solid ${accent}`,
        display: 'flex',
        flexDirection: 'column',
        gap: 4,
      }}
    >
      {value ? (
        <span style={{ color: COLOR.text, fontFamily: FONT, fontSize: 42, fontWeight: 800, lineHeight: 1 }}>{value}</span>
      ) : null}
      <span style={{ color: 'rgba(248,250,252,0.78)', fontFamily: FONT, fontSize: 22, fontWeight: 600 }}>{label}</span>
    </div>
  );
};

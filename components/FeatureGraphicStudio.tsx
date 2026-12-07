'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Check, Download } from 'lucide-react';

type ThemeVariant = 'slate' | 'teal';

const CANVAS_WIDTH = 1024;
const CANVAS_HEIGHT = 500;

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export default function FeatureGraphicStudio() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [variant, setVariant] = useState<ThemeVariant>('slate');
  const [title, setTitle] = useState('Movella Notes');
  const [subtitle, setSubtitle] = useState('Private offline notes on your device');
  const [showSafeZone, setShowSafeZone] = useState(false);
  const [downloadedFormat, setDownloadedFormat] = useState<'png' | 'jpeg' | null>(null);

  const renderGraphic = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isSlate = variant === 'slate';

    // 1. Background gradient
    const bgGrad = ctx.createLinearGradient(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    if (isSlate) {
      bgGrad.addColorStop(0, '#0D2131');
      bgGrad.addColorStop(0.55, '#10283B');
      bgGrad.addColorStop(1, '#0C343F');
    } else {
      bgGrad.addColorStop(0, '#09666A');
      bgGrad.addColorStop(0.6, '#0B7F83');
      bgGrad.addColorStop(1, '#0E4F61');
    }
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    // 2. Subtle architectural hairline grid
    ctx.save();
    ctx.strokeStyle = isSlate ? 'rgba(207, 218, 216, 0.06)' : 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 1;
    for (let x = 64; x < CANVAS_WIDTH; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, CANVAS_HEIGHT);
      ctx.stroke();
    }
    for (let y = 64; y < CANVAS_HEIGHT; y += 64) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(CANVAS_WIDTH, y);
      ctx.stroke();
    }
    ctx.restore();

    // 3. Soft radial ambient glow behind icon
    const glow = ctx.createRadialGradient(240, 250, 20, 240, 250, 250);
    glow.addColorStop(0, isSlate ? 'rgba(11, 127, 131, 0.35)' : 'rgba(255, 255, 255, 0.16)');
    glow.addColorStop(1, 'rgba(11, 127, 131, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 520, CANVAS_HEIGHT);

    // 4. App Icon on the left (matching user's deep teal rounded icon + white note card)
    const iconSize = 216;
    const iconX = 124;
    const iconY = (CANVAS_HEIGHT - iconSize) / 2;

    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.34)';
    ctx.shadowBlur = 36;
    ctx.shadowOffsetY = 14;
    drawRoundedRect(ctx, iconX, iconY, iconSize, iconSize, 46);
    ctx.fillStyle = isSlate ? '#0B7F83' : '#10283B';
    ctx.fill();
    ctx.restore();

    // Subtle 1px rim on icon container
    ctx.save();
    drawRoundedRect(ctx, iconX + 0.5, iconY + 0.5, iconSize - 1, iconSize - 1, 46);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();

    // Inner white note card inside icon
    const cardW = 128;
    const cardH = 148;
    const cardX = iconX + (iconSize - cardW) / 2;
    const cardY = iconY + (iconSize - cardH) / 2;

    ctx.save();
    ctx.shadowColor = 'rgba(16, 40, 59, 0.24)';
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 5;
    drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 22);
    ctx.fillStyle = '#F5F8F7';
    ctx.fill();
    ctx.restore();

    // Subtle ruled lines inside the note card
    ctx.save();
    ctx.fillStyle = isSlate ? '#0B7F83' : '#10283B';
    drawRoundedRect(ctx, cardX + 22, cardY + 30, 52, 9, 4.5);
    ctx.fill();

    ctx.fillStyle = '#9BB4B8';
    drawRoundedRect(ctx, cardX + 22, cardY + 56, 84, 7, 3.5);
    ctx.fill();
    drawRoundedRect(ctx, cardX + 22, cardY + 76, 84, 7, 3.5);
    ctx.fill();
    drawRoundedRect(ctx, cardX + 22, cardY + 96, 62, 7, 3.5);
    ctx.fill();
    ctx.restore();

    // 5. Right-side Typography
    const textX = 392;
    const maxTextWidth = CANVAS_WIDTH - textX - 88;

    // Quiet brand label
    ctx.save();
    ctx.fillStyle = isSlate ? '#7CD9DC' : '#D5ECEC';
    ctx.font = '600 18px "Plus Jakarta Sans", "Segoe UI", Arial, sans-serif';
    ctx.fillText('MOVELLATECH', textX, 184);

    // Main title
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '600 62px "Fraunces", Georgia, serif';
    ctx.fillText(title.trim() || 'Movella Notes', textX, 256, maxTextWidth);

    // Subtitle
    ctx.fillStyle = isSlate ? '#D2E2E5' : '#ECF6F6';
    ctx.font = '400 26px "Plus Jakarta Sans", "Segoe UI", Arial, sans-serif';
    ctx.fillText(
      subtitle.trim() || 'Private offline notes on your device',
      textX,
      308,
      maxTextWidth
    );

    // Hairline divider
    ctx.strokeStyle = isSlate ? 'rgba(207, 218, 216, 0.24)' : 'rgba(255, 255, 255, 0.28)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(textX, 338);
    ctx.lineTo(textX + 420, 338);
    ctx.stroke();

    // Quiet unboxed metadata attributes
    ctx.fillStyle = isSlate ? '#9AB8C0' : '#CFE6E7';
    ctx.font = '500 19px "Plus Jakarta Sans", "Segoe UI", Arial, sans-serif';
    ctx.fillText('No account   ·   No ads   ·   Stays on your phone', textX, 374, maxTextWidth);
    ctx.restore();
  }, [subtitle, title, variant]);

  useEffect(() => {
    renderGraphic();
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        renderGraphic();
      });
    }
  }, [renderGraphic]);

  const handleDownload = (format: 'png' | 'jpeg') => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    renderGraphic();

    const mime = format === 'png' ? 'image/png' : 'image/jpeg';
    const ext = format === 'png' ? 'png' : 'jpg';
    const dataUrl = canvas.toDataURL(mime, 0.96);

    const link = document.createElement('a');
    link.download = `movella-notes-feature-graphic-1024x500.${ext}`;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setDownloadedFormat(format);
    window.setTimeout(() => setDownloadedFormat(null), 2500);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F8F7] dark:bg-[#0B1924] text-[#10283B] dark:text-[#EBF1F0]">
      <header className="sticky top-0 z-40 bg-[#10283B] text-white border-b border-[#1D3B53]">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          <Link
            href="/"
            className="font-[family-name:var(--font-display)] text-lg font-semibold tracking-tight text-white whitespace-nowrap shrink-0 hover:text-[#CFE6E6] transition-colors duration-150"
          >
            Movellatech
          </Link>

          <nav className="hidden sm:flex items-center gap-6 text-sm font-medium text-[#CFE0E5]">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 hover:text-white underline-offset-4 hover:underline transition-colors duration-150"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Privacy Policy</span>
            </Link>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => handleDownload('png')}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-white bg-[#0B7F83] hover:bg-[#096B6E] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Download PNG</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 py-10 sm:py-14">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-8">
          <div className="border-b border-[#CFDAD8] dark:border-[#1E3547] pb-6">
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-[#4A6070] dark:text-[#96B0BE] mb-2">
              <span>Google Play Store Asset</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">1,024 × 500 px</span>
              <span aria-hidden="true">·</span>
              <span>PNG or JPEG</span>
            </div>
            <h1 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-semibold text-[#10283B] dark:text-white text-balance">
              Movella Notes Feature Graphic
            </h1>
          </div>

          {/* Exact 1024x500 Preview Frame */}
          <div className="rounded-lg border border-[#CFDAD8] dark:border-[#223B4E] bg-white dark:bg-[#112331] p-4 sm:p-6 space-y-4">
            <div className="relative w-full aspect-[1024/500] overflow-hidden rounded-md border border-[#CFDAD8] dark:border-[#223B4E] bg-[#10283B]">
              <canvas
                ref={canvasRef}
                width={CANVAS_WIDTH}
                height={CANVAS_HEIGHT}
                className="w-full h-full block"
              />
              {showSafeZone && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-[8%] border border-dashed border-[#E3A02F] rounded"
                />
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleDownload('png')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#0B7F83] hover:bg-[#096B6E] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {downloadedFormat === 'png' ? (
                    <>
                      <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Saved PNG</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Download PNG (1024 × 500)</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => handleDownload('jpeg')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium border border-[#CFDAD8] dark:border-[#243B4D] bg-white dark:bg-[#122534] text-[#10283B] dark:text-[#EBF1F0] hover:bg-[#ECF2F0] dark:hover:bg-[#193042] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {downloadedFormat === 'jpeg' ? (
                    <>
                      <Check className="w-4 h-4 text-[#0B7F83]" aria-hidden="true" />
                      <span>Saved JPEG</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4 text-[#0B7F83]" aria-hidden="true" />
                      <span>Download JPEG (1024 × 500)</span>
                    </>
                  )}
                </button>
              </div>

              <label className="inline-flex items-center gap-2 text-xs font-medium text-[#4A6070] dark:text-[#96B0BE] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={showSafeZone}
                  onChange={(e) => setShowSafeZone(e.target.checked)}
                  className="accent-[#0B7F83] w-4 h-4 rounded cursor-pointer"
                />
                <span>Preview safe zone</span>
              </label>
            </div>
          </div>

          {/* Simple Customization Controls */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 rounded-lg border border-[#CFDAD8] dark:border-[#223B4E] bg-white dark:bg-[#112331] p-5 sm:p-6">
            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-[#4A6070] dark:text-[#96B0BE] mb-2">
                Background style
              </span>
              <div className="flex items-center gap-2 p-1 bg-[#F5F8F7] dark:bg-[#0B1924] rounded-md border border-[#CFDAD8] dark:border-[#223B4E]">
                <button
                  type="button"
                  onClick={() => setVariant('slate')}
                  className={`flex-1 px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                    variant === 'slate'
                      ? 'bg-[#10283B] text-white'
                      : 'text-[#4A6070] dark:text-[#96B0BE] hover:text-[#10283B] dark:hover:text-white'
                  }`}
                >
                  Deep Slate
                </button>
                <button
                  type="button"
                  onClick={() => setVariant('teal')}
                  className={`flex-1 px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                    variant === 'teal'
                      ? 'bg-[#0B7F83] text-white'
                      : 'text-[#4A6070] dark:text-[#96B0BE] hover:text-[#10283B] dark:hover:text-white'
                  }`}
                >
                  Brand Teal
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="fg-title"
                className="block text-xs font-semibold uppercase tracking-wider text-[#4A6070] dark:text-[#96B0BE] mb-2"
              >
                Headline
              </label>
              <input
                id="fg-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                maxLength={28}
                className="w-full px-3 py-2 text-sm rounded-md border border-[#CFDAD8] dark:border-[#243B4D] bg-[#F5F8F7] dark:bg-[#0B1924] text-[#10283B] dark:text-white"
              />
            </div>

            <div>
              <label
                htmlFor="fg-subtitle"
                className="block text-xs font-semibold uppercase tracking-wider text-[#4A6070] dark:text-[#96B0BE] mb-2"
              >
                Subtitle
              </label>
              <input
                id="fg-subtitle"
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                maxLength={48}
                className="w-full px-3 py-2 text-sm rounded-md border border-[#CFDAD8] dark:border-[#243B4D] bg-[#F5F8F7] dark:bg-[#0B1924] text-[#10283B] dark:text-white"
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

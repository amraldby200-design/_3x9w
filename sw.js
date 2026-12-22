<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Sensitivity Generator Pro | أكواد حساسية وأزرار تحكم ببجي</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@500;600;700;800&display=swap" rel="stylesheet" />
  <style>
    :root {
      --bg: #0b0f17;
      --panel: #121824;
      --panel-2: #171f2e;
      --sidebar: #0e131d;
      --text: #e6edf7;
      --muted: #8fa0b8;
      --border: #253147;
      --accent: #2563eb;
      --accent-bright: #3b82f6;
      --gold: #f59e0b;
      --gold-bg: rgba(245, 158, 11, 0.16);
      --blue-bg: rgba(37, 99, 235, 0.2);
      --green: #16a34a;
      --green-bg: rgba(22, 163, 74, 0.16);
      --red: #dc2626;
      --red-bg: rgba(220, 38, 38, 0.18);
      --radius: 12px;
    }

    body.light {
      --bg: #eef2f7;
      --panel: #ffffff;
      --panel-2: #f8fafc;
      --sidebar: #f1f5f9;
      --text: #0f172a;
      --muted: #475569;
      --border: #cbd5e1;
      --accent: #2563eb;
      --accent-bright: #1d4ed8;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }

    body {
      font-family: "Cairo", system-ui, -apple-system, sans-serif;
      background: var(--bg);
      color: var(--text);
      padding-bottom: 84px;
      line-height: 1.5;
    }

    button, .pill-btn, .act-btn, .mode-tab, .seg-btn, .sub-tab {
      font-family: inherit;
      line-height: 1.25;
      white-space: nowrap;
      flex-shrink: 0;
    }

    .pill-btn, .act-btn, .mode-tab, .seg-btn, .sub-tab, .step-btn, .side-item {
      position: relative;
      transition: transform 0.16s ease, box-shadow 0.2s ease, border-color 0.2s ease, background 0.2s ease;
    }
    .pill-btn:hover, .act-btn:hover, .mode-tab:hover, .seg-btn:hover, .sub-tab:hover {
      transform: translateY(-1px);
      box-shadow: 0 6px 18px rgba(56, 189, 248, 0.16);
    }
    .pill-btn.primary, .act-btn.copy, .sub-tab.active {
      background: linear-gradient(135deg, #06b6d4 0%, #2563eb 55%, #8b5cf6 100%) !important;
      color: #fff !important;
      border-color: rgba(125, 211, 252, 0.65) !important;
      box-shadow: 0 4px 18px rgba(59, 130, 246, 0.35);
    }
    .glyph {
      display: inline-grid;
      place-items: center;
      width: 18px;
      height: 18px;
      border-radius: 6px;
      font-size: 0.72rem;
      font-weight: 800;
      background: linear-gradient(135deg, rgba(6, 182, 212, 0.22), rgba(139, 92, 246, 0.28));
      border: 1px solid rgba(125, 211, 252, 0.4);
      color: #67e8f9;
      line-height: 1;
    }
    body.light .glyph { color: #0369a1; background: rgba(37, 99, 235, 0.12); }

    .topbar {
      position: sticky; top: 0; z-index: 50;
      background: rgba(11, 15, 23, 0.96);
      backdrop-filter: blur(10px);
      border-bottom: 1px solid var(--border);
      padding: 8px 12px;
    }
    body.light .topbar { background: rgba(255, 255, 255, 0.96); }

    .topbar-inner, .banner-strip, .welcome-box, .sub-tabs, .wrap, .bottom-inner { max-width: 1360px; }
    .topbar-inner { margin: 0 auto; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; }

    .brand-box { display: flex; align-items: center; gap: 10px; }
    .brand-icon {
      width: 34px; height: 34px; border-radius: 11px;
      background: linear-gradient(135deg, #06b6d4, #2563eb, #8b5cf6);
      color: #fff; font-weight: 800; display: grid; place-items: center;
      box-shadow: 0 0 16px rgba(56, 189, 248, 0.35);
    }
    .brand-title { font-size: 0.95rem; font-weight: 800; line-height: 1.1; }
    .brand-sub { font-size: 0.68rem; color: #38bdf8; letter-spacing: 0.08em; font-weight: 700; }

    .top-controls { display: flex; flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; max-width: 100%; gap: 6px; align-items: center; }
    .top-controls::-webkit-scrollbar { display: none; }

    .pill-btn {
      border: 1px solid var(--border); background: var(--panel-2); color: var(--text);
      min-height: 32px; padding: 5px 10px; border-radius: 999px; font-size: 0.74rem; font-weight: 700;
      cursor: pointer; text-decoration: none; display: inline-flex; align-items: center; gap: 6px;
    }
    .pill-btn:hover { border-color: var(--accent-bright); }
    .pill-btn:disabled { opacity: 0.45; cursor: not-allowed; }

    .banner-strip {
      margin: 6px auto 0;
      background: linear-gradient(90deg, rgba(245, 158, 11, 0.18), rgba(37, 99, 235, 0.16));
      border: 1px solid rgba(245, 158, 11, 0.5); border-radius: 10px;
      padding: 7px 12px; font-size: 0.77rem; font-weight: 700; color: #fbbf24;
      display: flex; flex-wrap: wrap; justify-content: space-between; gap: 6px;
    }
    body.light .banner-strip { color: #92400e; }

    .welcome-box {
      margin: 6px auto 0;
      background: linear-gradient(120deg, rgba(6, 182, 212, 0.14), rgba(37, 99, 235, 0.16), rgba(139, 92, 246, 0.16));
      border: 1px solid rgba(56, 189, 248, 0.45);
      border-radius: 12px;
      padding: 9px 14px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      font-size: 0.8rem;
      font-weight: 700;
    }
    .welcome-text { color: var(--text); flex: 1; min-width: 260px; }
    .welcome-badge {
      background: linear-gradient(135deg, #06b6d4, #8b5cf6);
      color: #fff;
      padding: 4px 12px;
      border-radius: 999px;
      font-size: 0.76rem;
      font-weight: 800;
      box-shadow: 0 4px 14px rgba(139, 92, 246, 0.35);
    }

    .sub-tabs { margin: 6px auto 0; display: flex; flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; gap: 6px; padding-bottom: 2px; }
    .sub-tabs::-webkit-scrollbar { display: none; }
    .sub-tab {
      border: 1px solid var(--border); background: var(--panel); color: var(--muted);
      min-height: 32px; padding: 5px 12px; border-radius: 999px; font-size: 0.74rem; font-weight: 700; cursor: pointer;
      display: inline-flex; align-items: center; gap: 6px;
    }

    .wrap { width: 100%; margin: 12px auto 0; padding: 0 12px; }
    .page-sec { display: none; }
    .page-sec.active { display: block; }

    /* الصفحة الرئيسية */
    .home-hero {
      background: linear-gradient(135deg, rgba(6, 182, 212, 0.16), rgba(37, 99, 235, 0.18), rgba(139, 92, 246, 0.18));
      border: 1px solid rgba(56, 189, 248, 0.45);
      border-radius: 16px;
      padding: 22px 20px;
      margin-bottom: 14px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
    }
    .home-hero h1 { font-size: 1.45rem; font-weight: 800; margin-bottom: 6px; }
    .home-hero p { color: var(--muted); font-size: 0.92rem; max-width: 720px; }
    .home-cta-row { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
    .home-stats { display: grid; grid-template-columns: repeat(3, minmax(110px, 1fr)); gap: 8px; min-width: 280px; }
    .home-stat {
      background: var(--panel);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 12px;
      text-align: center;
    }
    .home-stat strong { display: block; font-size: 1.25rem; color: #38bdf8; }
    .home-stat span { font-size: 0.74rem; color: var(--muted); font-weight: 700; }

    .services-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 12px; margin-bottom: 14px; }
    .service-card {
      background: var(--panel);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      transition: transform 0.16s ease, border-color 0.2s ease;
    }
    .service-card:hover { transform: translateY(-2px); border-color: #38bdf8; }
    .service-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .service-icon {
      width: 38px; height: 38px; border-radius: 11px;
      background: linear-gradient(135deg, rgba(6, 182, 212, 0.22), rgba(139, 92, 246, 0.28));
      border: 1px solid rgba(125, 211, 252, 0.4);
      color: #67e8f9; display: grid; place-items: center; font-size: 1.05rem; font-weight: 800;
    }
    .service-tag { font-size: 0.68rem; padding: 2px 8px; border-radius: 999px; background: var(--blue-bg); color: #60a5fa; font-weight: 800; }
    .service-card h3 { font-size: 1rem; font-weight: 800; }
    .service-card p { font-size: 0.84rem; color: var(--muted); flex: 1; }
    .service-list { list-style: none; display: flex; flex-direction: column; gap: 4px; font-size: 0.78rem; color: var(--text); }
    .service-list li::before { content: "✦ "; color: #38bdf8; }

    /* قسم الشروحات */
    .wip-note {
      margin-top: 10px;
      padding: 10px 14px;
      border-radius: 10px;
      background: var(--gold-bg);
      border: 1px solid rgba(245, 158, 11, 0.5);
      color: #fbbf24;
      font-size: 0.84rem;
      font-weight: 800;
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 8px;
    }
    body.light .wip-note { color: #92400e; }
    .guides-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(290px, 1fr)); gap: 12px; }
    .guide-card {
      background: var(--panel);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 14px;
      display: flex;
      flex-direction: column;
      gap: 9px;
    }
    .guide-thumb {
      height: 128px;
      border-radius: 10px;
      background: linear-gradient(135deg, rgba(6, 182, 212, 0.2), rgba(37, 99, 235, 0.22), rgba(139, 92, 246, 0.24));
      border: 1px dashed rgba(125, 211, 252, 0.45);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 4px;
      color: #e0f2fe;
      font-weight: 800;
    }
    body.light .guide-thumb { color: #0f172a; }
    .guide-meta { display: flex; justify-content: space-between; align-items: center; gap: 6px; flex-wrap: wrap; }
    .guide-title { font-size: 0.96rem; font-weight: 800; }
    .guide-desc { font-size: 0.82rem; color: var(--muted); flex: 1; }

    .workbench { display: grid; grid-template-columns: minmax(0, 1fr) 210px; gap: 10px; align-items: start; }
    .main-pane { background: var(--panel); border: 1px solid var(--border); border-radius: var(--radius); overflow: hidden; }

    .pane-header, .sub-mode-row {
      display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px;
      padding: 8px 12px; background: var(--panel-2); border-bottom: 1px solid var(--border);
    }

    .mode-tabs, .seg-group { display: flex; gap: 6px; flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; max-width: 100%; }
    .mode-tabs::-webkit-scrollbar, .seg-group::-webkit-scrollbar { display: none; }
    .mode-tab, .seg-btn {
      border: 1px solid var(--border); background: var(--panel); color: var(--text);
      min-height: 30px; padding: 4px 11px; border-radius: 999px; font-size: 0.72rem; font-weight: 800; cursor: pointer;
      display: inline-flex; align-items: center; gap: 5px;
    }
    .mode-tab.active, .seg-btn.active { background: #e2e8f0; color: #0f172a; border-color: #e2e8f0; }

    .ai-tools-bar {
      display: grid; grid-template-columns: repeat(4, minmax(160px, 1fr)); gap: 6px;
      padding: 8px 10px; background: var(--panel-2); border-bottom: 1px solid var(--border);
    }
    .ai-tools-bar.hidden { display: none; }
    .ai-tools-bar select, .ai-tools-bar input {
      width: 100%; padding: 7px 9px; border-radius: 9px; border: 1px solid var(--border);
      background: var(--panel); color: var(--text); font-family: inherit; font-size: 0.78rem;
    }

    .vault-panel {
      padding: 10px 12px;
      background: linear-gradient(180deg, rgba(37, 99, 235, 0.08), rgba(15, 23, 42, 0.25));
      border-bottom: 1px solid var(--border);
    }
    .vault-top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 8px; }
    .vault-filters { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
    .filter-chip {
      border: 1px solid var(--border); background: var(--panel); color: var(--muted);
      padding: 4px 10px; border-radius: 999px; font-size: 0.72rem; font-weight: 800; cursor: pointer;
      display: inline-flex; align-items: center; gap: 5px; transition: all 0.16s ease;
    }
    .filter-chip.active {
      background: linear-gradient(135deg, #06b6d4, #2563eb);
      color: #fff; border-color: transparent;
      box-shadow: 0 3px 12px rgba(6, 182, 212, 0.3);
    }
    .vault-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(168px, 1fr));
      gap: 7px;
      max-height: 255px;
      overflow-y: auto;
      padding: 2px;
    }
    .sens-slot-card {
      background: var(--panel);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 7px 9px;
      display: flex;
      flex-direction: column;
      gap: 5px;
      cursor: pointer;
      text-align: right;
      transition: all 0.16s ease;
    }
    .sens-slot-card:hover { border-color: #38bdf8; transform: translateY(-1px); }
    .sens-slot-card.active {
      border-color: #38bdf8;
      background: linear-gradient(135deg, rgba(6, 182, 212, 0.18), rgba(139, 92, 246, 0.16));
      box-shadow: 0 0 0 1px rgba(56, 189, 248, 0.5);
    }
    .slot-head { display: flex; justify-content: space-between; align-items: center; font-size: 0.7rem; font-weight: 800; }
    .slot-num { color: #38bdf8; }
    .slot-type { font-size: 0.64rem; padding: 1px 6px; border-radius: 999px; background: var(--panel-2); color: var(--muted); }
    .slot-title { font-size: 0.72rem; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .slot-actions { display: flex; gap: 4px; }
    .slot-btn {
      flex: 1; border: 1px solid var(--border); background: var(--panel-2); color: var(--text);
      border-radius: 7px; padding: 3px 6px; font-size: 0.66rem; font-weight: 800; cursor: pointer; font-family: inherit;
    }
    .slot-btn.apply { background: rgba(37, 99, 235, 0.25); border-color: rgba(59, 130, 246, 0.5); color: #93c5fd; }

    .sec-banner {
      display: flex; justify-content: space-between; align-items: center; padding: 5px 10px;
      background: rgba(37, 99, 235, 0.14); border-top: 1px solid var(--border); border-bottom: 1px solid var(--border);
      font-weight: 800; font-size: 0.76rem;
    }
    .sec-sub { padding: 2px 10px 3px; font-size: 0.68rem; color: var(--gold); background: rgba(245, 158, 11, 0.06); border-bottom: 1px solid var(--border); }

    .sens-row {
      display: grid; grid-template-columns: 225px 56px 26px 215px 26px; justify-content: space-between; align-items: center;
      gap: 6px; padding: 5px 10px; border-bottom: 1px solid rgba(148, 163, 184, 0.14);
    }
    .sens-label { font-size: 0.72rem; font-weight: 700; direction: ltr; text-align: left; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .sens-delta { font-size: 0.62rem; color: #38bdf8; margin-left: 4px; font-weight: 800; }

    .val-badge { text-align: center; font-family: ui-monospace, monospace; font-size: 0.7rem; font-weight: 800; padding: 2px 4px; border-radius: 6px; direction: ltr; }
    .val-badge.blue { background: var(--blue-bg); color: #60a5fa; border: 1px solid rgba(59, 130, 246, 0.45); }
    .val-badge.gold { background: var(--gold-bg); color: #fbbf24; border: 1px solid rgba(245, 158, 11, 0.45); }

    .step-btn { width: 26px; height: 26px; border-radius: 8px; border: 1px solid var(--border); background: var(--panel-2); color: var(--text); font-size: 0.8rem; font-weight: 800; cursor: pointer; }
    .step-btn:hover { background: var(--accent); color: #fff; }

    .range-handle-track {
      position: relative;
      width: 100%;
      min-width: 185px;
      height: 28px;
      display: flex;
      align-items: center;
      direction: ltr;
      user-select: none;
    }
    .range-rail {
      position: relative;
      width: 100%;
      height: 6px;
      border-radius: 999px;
      background: rgba(148, 163, 184, 0.25);
      overflow: visible;
    }
    .range-fill {
      position: absolute;
      left: 0; top: 0; bottom: 0;
      border-radius: 999px;
      background: linear-gradient(90deg, #06b6d4, #3b82f6);
      pointer-events: none;
    }
    .range-knob {
      position: absolute;
      top: 50%;
      transform: translate(-50%, -50%);
      min-width: 34px;
      height: 26px;
      padding: 0 7px;
      border-radius: 999px;
      border: 1.5px solid #7dd3fc;
      background: linear-gradient(135deg, #0f172a, #1d4ed8);
      color: #e0f2fe;
      font-size: 0.72rem;
      font-weight: 800;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: grab;
      touch-action: none;
      box-shadow: 0 3px 12px rgba(2, 6, 23, 0.55);
      z-index: 2;
      transition: transform 0.12s ease, box-shadow 0.12s ease;
    }
    .range-knob:hover { border-color: #38bdf8; box-shadow: 0 0 0 3px rgba(56, 189, 248, 0.25); }
    .range-knob.dragging {
      cursor: grabbing;
      transform: translate(-50%, -50%) scale(1.1);
      background: linear-gradient(135deg, #06b6d4, #8b5cf6);
      box-shadow: 0 0 0 4px rgba(56, 189, 248, 0.35);
    }

    .toggle-pill { display: inline-flex; border: 1px solid var(--border); border-radius: 999px; overflow: hidden; direction: ltr; }
    .toggle-pill button { border: none; padding: 3px 10px; font-size: 0.7rem; font-weight: 800; cursor: pointer; background: var(--panel); color: var(--muted); }
    .toggle-pill button.active { background: linear-gradient(135deg, #06b6d4, #2563eb); color: #fff; }

    .sidebar { background: var(--sidebar); border: 1px solid var(--border); border-radius: var(--radius); padding: 10px; position: sticky; top: 146px; }
    .sidebar-top { display: flex; justify-content: space-between; padding-bottom: 8px; margin-bottom: 8px; border-bottom: 1px solid var(--border); font-weight: 800; font-size: 0.86rem; }
    .side-item { width: 100%; border: none; background: transparent; color: var(--muted); padding: 8px 10px; text-align: right; font-family: inherit; font-size: 0.76rem; font-weight: 800; cursor: pointer; border-radius: 9px; margin-bottom: 2px; }
    .side-item.active { background: linear-gradient(135deg, #06b6d4, #2563eb); color: #fff; }

    .drawer-box { margin-top: 12px; background: var(--panel); border: 1px solid var(--border); border-radius: var(--radius); padding: 14px; }
    .report-pre { background: #070b12; color: #dbeafe; border: 1px solid var(--border); border-radius: 10px; padding: 12px; font-family: ui-monospace, monospace; font-size: 0.75rem; white-space: pre-wrap; direction: ltr; text-align: left; max-height: 300px; overflow-y: auto; }

    .bottom-bar { position: fixed; bottom: 0; left: 0; right: 0; z-index: 45; background: rgba(11, 15, 23, 0.96); backdrop-filter: blur(10px); border-top: 1px solid var(--border); padding: 6px 10px; }
    body.light .bottom-bar { background: rgba(255, 255, 255, 0.96); }
    .bottom-inner { margin: 0 auto; display: flex; flex-wrap: nowrap; align-items: center; justify-content: space-between; gap: 8px; }
    #autoSaveStatus { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 210px; font-size: 0.72rem; color: var(--muted); font-weight: 700; }
    .bottom-btns { display: flex; flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; gap: 6px; flex: 1; justify-content: flex-end; }
    .bottom-btns::-webkit-scrollbar { display: none; }
    .act-btn { border: 1px solid var(--border); background: var(--panel-2); color: var(--text); min-height: 32px; padding: 5px 11px; border-radius: 999px; font-size: 0.72rem; font-weight: 800; cursor: pointer; display: inline-flex; align-items: center; gap: 5px; }

    .card-panel { background: var(--panel); border: 1px solid var(--border); border-radius: var(--radius); padding: 14px; margin-bottom: 12px; }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(295px, 1fr)); gap: 12px; }
    .card { background: var(--panel); border: 1px solid var(--border); border-radius: 14px; padding: 14px; display: flex; flex-direction: column; gap: 9px; scroll-margin-top: 150px; }
    .card.highlight { border-color: var(--gold); box-shadow: 0 0 0 2px rgba(245, 158, 11, 0.35); }
    .card .pill-btn { min-height: 28px; padding: 3px 8px; font-size: 0.7rem; }
    .player-name { font-weight: 800; display: inline-flex; align-items: center; gap: 4px; }
    .verified-badge { font-size: 0.68rem; background: var(--green-bg); color: #4ade80; border: 1px solid rgba(22, 163, 74, 0.4); padding: 2px 8px; border-radius: 999px; font-weight: 800; }
    .tag-chip { font-size: 0.68rem; background: var(--blue-bg); color: #60a5fa; padding: 2px 7px; border-radius: 999px; font-weight: 700; }
    .fps-chip { font-size: 0.68rem; background: var(--gold-bg); color: #fbbf24; padding: 2px 7px; border-radius: 999px; font-weight: 700; }
    .code-row { display: flex; gap: 6px; align-items: center; background: var(--panel-2); border: 1px solid var(--border); border-radius: 8px; padding: 6px 8px; }
    .code-val { flex: 1; font-family: ui-monospace, monospace; font-size: 0.79rem; direction: ltr; text-align: left; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

    .deco-controls { display: grid; grid-template-columns: 2fr repeat(3, minmax(140px, 1fr)); gap: 8px; margin-top: 10px; }
    .deco-input, .deco-select {
      width: 100%; padding: 9px 12px; border-radius: 9px; border: 1px solid var(--border);
      background: var(--panel-2); color: var(--text); font-family: inherit; font-size: 0.84rem;
    }
    .deco-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(270px, 1fr)); gap: 10px; }
    .deco-card { background: var(--panel); border: 1px solid var(--border); border-radius: 12px; padding: 11px 12px; display: flex; flex-direction: column; gap: 8px; }
    .deco-meta { display: flex; justify-content: space-between; align-items: center; gap: 6px; font-size: 0.72rem; color: var(--muted); font-weight: 700; }
    .deco-out { background: var(--panel-2); border: 1px solid var(--border); border-radius: 8px; padding: 8px 10px; font-size: 0.92rem; font-weight: 800; word-break: break-word; min-height: 40px; display: flex; align-items: center; }
    .deco-actions { display: flex; gap: 6px; flex-wrap: wrap; }
    .unicode-welcome {
      margin-top: 10px;
      padding: 10px 14px;
      border-radius: 10px;
      background: linear-gradient(120deg, rgba(6, 182, 212, 0.14), rgba(139, 92, 246, 0.14));
      border: 1px solid rgba(56, 189, 248, 0.4);
      font-size: 0.84rem;
      font-weight: 700;
      color: var(--text);
    }
    .unicode-welcome a { color: #38bdf8; font-weight: 800; text-decoration: underline; word-break: break-all; }
    body.light .unicode-welcome a { color: #1d4ed8; }
    .unicode-cats { display: flex; gap: 6px; flex-wrap: wrap; margin: 10px 0; align-items: center; }
    .unicode-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(46px, 1fr)); gap: 6px; max-height: 360px; overflow-y: auto; padding: 4px; }
    .uni-btn { border: 1px solid var(--border); background: var(--panel-2); color: var(--text); border-radius: 8px; min-height: 40px; font-size: 1.02rem; cursor: pointer; display: grid; place-items: center; }
    .uni-btn:hover { border-color: var(--accent-bright); background: var(--blue-bg); }
    .unicode-bar { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-top: 10px; }

    .calib-section { margin-top: 14px; scroll-margin-top: 155px; }
    .scope-pills { display: flex; flex-wrap: wrap; gap: 7px; margin: 10px 0; direction: ltr; justify-content: flex-end; }
    .scope-pill { border: 1px solid var(--border); background: var(--panel-2); color: var(--text); padding: 6px 12px; border-radius: 999px; font-size: 0.76rem; font-weight: 700; cursor: pointer; }
    .scope-pill.active { background: linear-gradient(135deg, #06b6d4, #2563eb); color: #fff; border-color: transparent; }
    .symptom-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 9px; margin: 10px 0; }
    .symptom-btn { border: 1px solid var(--border); background: var(--panel-2); color: var(--text); border-radius: 12px; padding: 11px; text-align: right; cursor: pointer; font-family: inherit; }
    .symptom-btn strong { display: block; font-size: 0.86rem; }
    .symptom-btn span { font-size: 0.74rem; color: var(--muted); }

    .bottom-cards { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin-top: 12px; }
    .vote-actions { display: flex; gap: 8px; margin-top: 10px; }
    .vote-yes { flex: 1; border: 1px solid rgba(22, 163, 74, 0.45); background: var(--green-bg); color: #4ade80; padding: 9px; border-radius: 10px; font-family: inherit; font-weight: 800; cursor: pointer; }
    .vote-no { flex: 1; border: 1px solid rgba(220, 38, 38, 0.45); background: var(--red-bg); color: #f87171; padding: 9px; border-radius: 10px; font-family: inherit; font-weight: 800; cursor: pointer; }

    .toast {
      position: fixed; bottom: 68px; left: 50%; transform: translateX(-50%) translateY(16px);
      background: #0f172a; color: #f8fafc; border: 1px solid var(--accent-bright);
      padding: 8px 16px; border-radius: 999px; font-size: 0.82rem; font-weight: 800;
      opacity: 0; pointer-events: none; transition: all 0.2s ease; z-index: 120;
    }
    .toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }

    .modal-backdrop { position: fixed; inset: 0; background: rgba(2, 6, 23, 0.72); display: none; align-items: center; justify-content: center; padding: 16px; z-index: 100; }
    .modal-backdrop.open { display: flex; }
    .modal { background: var(--panel); border: 1px solid var(--border); border-radius: 16px; width: 100%; max-width: 440px; padding: 18px; }
    .contact-row { display: flex; justify-content: space-between; align-items: center; gap: 10px; background: var(--panel-2); border: 1px solid var(--border); border-radius: 10px; padding: 10px 12px; margin-top: 9px; }
    .masked-email { background: linear-gradient(90deg, var(--text) 45%, transparent 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; direction: ltr; display: inline-block; }

    body.mobile-layout .wrap { min-width: 0; max-width: 100%; padding: 0 8px; }
    body.mobile-layout .workbench, body.mobile-layout .bottom-cards, body.mobile-layout .deco-controls, body.mobile-layout .home-stats { grid-template-columns: 1fr; }
    body.mobile-layout .sidebar { position: static; display: flex; flex-wrap: wrap; gap: 6px; }
    body.mobile-layout .sidebar-top { width: 100%; }
    body.mobile-layout .side-item { width: auto; }
    body.mobile-layout .ai-tools-bar { grid-template-columns: 1fr 1fr; }
    body.mobile-layout .sens-row { grid-template-columns: 1fr 54px 28px 28px; gap: 6px; padding: 6px 8px; }
    body.mobile-layout .sens-row .range-handle-track { grid-column: 1 / -1; min-width: 0; width: 100%; }
    body.mobile-layout .symptom-grid { grid-template-columns: 1fr; }
    body.mobile-layout #autoSaveStatus { display: none; }

    @media (max-width: 900px) {
      body:not(.mobile-layout) .workbench,
      body:not(.mobile-layout) .bottom-cards,
      body:not(.mobile-layout) .deco-controls { grid-template-columns: 1fr; }
      body:not(.mobile-layout) .sidebar { position: static; }
    }
  
    /* Purple gaming artwork: local, compressed images; decorative only */
    .section-art {
      position: relative; overflow: hidden; isolation: isolate;
      min-height: 132px; margin: 0 0 12px; border-radius: 16px;
      border: 1px solid rgba(168,85,247,.48);
      background: linear-gradient(100deg, rgba(10,5,24,.94), rgba(45,12,88,.34));
      box-shadow: 0 0 22px rgba(139,92,246,.20), inset 0 0 24px rgba(139,92,246,.12);
    }
    .section-art img {
      display:block; width:100%; height:clamp(132px, 22vw, 218px);
      object-fit:cover; object-position:center 42%; opacity:.88;
      filter:saturate(1.08) contrast(1.04);
    }
    .section-art::after {
      content:""; position:absolute; inset:0; pointer-events:none;
      background:linear-gradient(90deg, rgba(12,5,28,.80), rgba(30,8,58,.18) 58%, rgba(12,5,28,.22));
      box-shadow:inset 0 0 35px rgba(168,85,247,.30);
    }
    .section-art-label {
      position:absolute; z-index:1; right:18px; bottom:14px; margin:0;
      color:#fff; font-weight:800; font-size:clamp(.95rem,2.5vw,1.35rem);
      text-shadow:0 2px 12px #160026, 0 0 14px #a855f7;
    }
    .home-hero {
      background-image: linear-gradient(90deg,rgba(10,5,24,.95),rgba(17,7,35,.74) 55%,rgba(17,7,35,.35)), url("./images/hero-warrior.webp");
      background-size:cover; background-position:center 38%;
      border:1px solid rgba(168,85,247,.42);
      box-shadow:0 0 28px rgba(139,92,246,.18);
    }
    .service-card { border-color:rgba(168,85,247,.24); box-shadow:0 0 15px rgba(139,92,246,.08); }
    @media(max-width:600px) {
      .section-art { min-height:112px; border-radius:12px; }
      .section-art img { height:132px; }
      .section-art-label { right:12px; bottom:10px; }
    }

  </style>
</head>
<body id="top">
  <header class="topbar">
    <div class="topbar-inner">
      <div class="brand-box">
        <div class="brand-icon">◈</div>
        <div>
          <div class="brand-title">Sensitivity</div>
          <div class="brand-sub">GENERATOR PRO</div>
        </div>
      </div>
      <div class="top-controls">
        <button type="button" class="pill-btn" id="layoutToggleBtn"><span class="glyph">◫</span> هاتف</button>
        <button type="button" class="pill-btn primary" id="openContactModalBtn"><span class="glyph">✦</span> التواصل مع المشرف</button>
        <button type="button" class="pill-btn" id="themeBtn"><span class="glyph">◐</span> الوضع النهاري</button>
      </div>
    </div>

    <div class="banner-strip">
      <span>عامر محب الخير للكل وانتو حبو الخير للجميع💜</span>
      <span id="dataSourceBadge">تنبيه: تحديثات ببجي الكبرى قد تتطلب ضبطاً طفيفاً • حفظ تلقائي مفعّل</span>
    </div>

    <div class="welcome-box">
      <div class="welcome-text">
        «أهلاً بك في منصتك المتكاملة لاحتراف ببجي موبايل! 🎮 كل ما تحتاجه للسيطرة على الساحة في مكان واحد: أكواد أشهر اللاعبين، مولد حساسية ذكي مع ضبط مباشر بعد الاختبار، وأداة زخرفة الأسماء والنصوص باحترافية. ابدأ الآن وارفع مستواك!»
      </div>
      <span class="welcome-badge">✦ احترف مع عامر</span>
    </div>

    <div class="sub-tabs">
      <button type="button" class="sub-tab active" data-tab="homePage"><span class="glyph">⌂</span> الرئيسية</button>
      <button type="button" class="sub-tab" data-tab="aiPage"><span class="glyph">⚡</span> مولد الحساسيات (100)</button>
      <button type="button" class="sub-tab" data-tab="mainPage"><span class="glyph">◈</span> أكواد اللاعبين (20)</button>
      <button type="button" class="sub-tab" data-tab="decoPage"><span class="glyph">❖</span> زخرفة أسماء ببجي + يونيكود</button>
      <button type="button" class="sub-tab" data-tab="calibPage"><span class="glyph">⌖</span> الضبط بعد الاختبار</button>
      <button type="button" class="sub-tab" data-tab="guidesPage"><span class="glyph">▶</span> شروحات لتصير محترف</button>
      <button type="button" class="sub-tab" data-tab="followersPage"><span class="glyph">＋</span> مجتمع اللاعبين</button>
    </div>
  </header>

  <main class="wrap">
    <section id="homePage" class="page-sec active">
      <div class="home-hero">
        <div>
          <h1>منصة Sensitivity Generator Pro لاحتراف ببجي موبايل</h1>
          <p>
            بوابتك الشاملة لتوليد وضبط الحساسيات، استعراض أكواد أشهر اللاعبين، معايرة الارتداد بعد التدريب، زخرفة أسماء الكلانات برموز اليونيكود، ومتابعة شروحات المحترفين.
          </p>
          <div class="home-cta-row">
            <button type="button" class="pill-btn primary" data-go-tab="aiPage"><span class="glyph">⚡</span> ابدأ مولد الحساسيات</button>
            <button type="button" class="pill-btn" data-go-tab="mainPage"><span class="glyph">◈</span> تصفح أكواد اللاعبين</button>
            <button type="button" class="pill-btn" data-go-tab="guidesPage"><span class="glyph">▶</span> شروحات لتصير محترف</button>
            <button type="button" class="pill-btn" data-go-tab="decoPage"><span class="glyph">❖</span> زخرفة الأسماء واليونيكود</button>
          </div>
        </div>
        <div class="home-stats">
          <div class="home-stat"><strong>100</strong><span>بروفايل حساسية</span></div>
          <div class="home-stat"><strong>20</strong><span>كود لاعب وتحكم</span></div>
          <div class="home-stat"><strong>22+</strong><span>نمط زخرفة ورموز</span></div>
        </div>
      </div>

      <div class="services-grid">
        <article class="service-card">
          <div class="service-head">
            <div class="service-icon">⚡</div>
            <span class="service-tag">الأكثر استخداماً</span>
          </div>
          <h3>مولد الحساسيات الذكي (100)</h3>
          <p>اختر من بين 100 إعداد جاهز للجيروسكوب وبدون جيروسكوب، مع تحويل تلقائي حسب الفريمات ونوع السلاح.</p>
          <ul class="service-list">
            <li>تعديل فوري عبر المقابض والأزرار</li>
            <li>تصدير واستيراد JSON + بطاقة PNG</li>
            <li>مقارنة قبل وبعد التعديل</li>
          </ul>
          <button type="button" class="pill-btn primary" data-go-tab="aiPage">فتح المولد</button>
        </article>

        <article class="service-card">
          <div class="service-head">
            <div class="service-icon">⌖</div>
            <span class="service-tag">معايرة دقيقة</span>
          </div>
          <h3>الضبط بعد الاختبار</h3>
          <p>حوّل ملاحظاتك من ساحة التدريب (صعود الرصاص، اهتزاز، تجاوز الهدف) إلى تعديلات دقيقة تنعكس مباشرة في المولد.</p>
          <ul class="service-list">
            <li>ضبط مستقل لكل منظار من 10 مناظير</li>
            <li>سجل تراجع فوري وحفظ محلي</li>
            <li>تصويت لقياس ثبات الإعدادات</li>
          </ul>
          <button type="button" class="pill-btn" data-go-tab="calibPage">الانتقال للضبط</button>
        </article>

        <article class="service-card">
          <div class="service-head">
            <div class="service-icon">◈</div>
            <span class="service-tag">أكواد جاهزة</span>
          </div>
          <h3>أكواد أشهر اللاعبين (20)</h3>
          <p>قائمة منظمة لأكواد الحساسية وأزرار التحكم مع فلترة حسب أسلوب اللعب والنسخ السريع بنقرة واحدة.</p>
          <ul class="service-list">
            <li>تصنيف Gyro / No Gyro والفريمات</li>
            <li>بحث فوري وروابط مشاركة مباشرة</li>
            <li>دعم التحديث المحلي أو players.json</li>
          </ul>
          <button type="button" class="pill-btn" data-go-tab="mainPage">استعراض الأكواد</button>
        </article>

        <article class="service-card">
          <div class="service-head">
            <div class="service-icon">❖</div>
            <span class="service-tag">أسماء وكلانات</span>
          </div>
          <h3>زخرفة الأسماء + مكتبة اليونيكود</h3>
          <p>حوّل اسمك أو شعار كلانك إلى أنماط عربية ولاتينية وإطارات احترافية مع شريط تجميع رموز وبوابة خارجية.</p>
          <ul class="service-list">
            <li>أكثر من 20 نمطاً وإطاراً قابلاً للتخصيص</li>
            <li>بحث وتصنيف سريع لرموز اليونيكود</li>
            <li>رابط مباشر لبوابة Goooo الخارجية</li>
          </ul>
          <button type="button" class="pill-btn" data-go-tab="decoPage">فتح الزخرفة</button>
        </article>

        <article class="service-card">
          <div class="service-head">
            <div class="service-icon">▶</div>
            <span class="service-tag">قيد الإنشاء</span>
          </div>
          <h3>شروحات لتصير محترف</h3>
          <p>مكتبة فيديوهات ودروس تطبيقية من أبرز معلمي ببجي موبايل والمشاهير في الحركة والارتداد والتمركز.</p>
          <ul class="service-list">
            <li>دروس Jiggle و Peek و Crouch</li>
            <li>تحليل اشتباكات سكوادات البطولات</li>
            <li>تحديث مستمر للمقاطع المختارة</li>
          </ul>
          <button type="button" class="pill-btn" data-go-tab="guidesPage">استعراض الشروحات</button>
        </article>

        <article class="service-card">
          <div class="service-head">
            <div class="service-icon">＋</div>
            <span class="service-tag">المجتمع</span>
          </div>
          <h3>مجتمع اللاعبين</h3>
          <p>أضف كودك ضمن مجتمع اللاعبين وشارك إعدادات جهازك مع إمكانية الإرسال المباشر للمشرف.</p>
          <ul class="service-list">
            <li>نموذج إرسال سريع عبر واتساب</li>
            <li>روابط تيليجرام وبريد التواصل</li>
            <li>بطاقات مجتمع اللاعبين للنسخ السريع</li>
          </ul>
          <button type="button" class="pill-btn" data-go-tab="followersPage">فتح مجتمع اللاعبين</button>
        </article>
      </div>
    </section>

    <section id="guidesPage" class="page-sec">
      <div class="section-art" aria-label="شروحات وتدريب اللاعبين">
        <img src="./images/community-squad.webp" alt="شروحات وتدريب اللاعبين" loading="lazy" decoding="async">
        <p class="section-art-label">شروحات وتدريب اللاعبين</p>
      </div>

      <div class="card-panel">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
          <div>
            <h2>▶ شروحات لتصير محترف</h2>
            <p style="font-size:0.84rem; color:var(--muted);">مختارات فيديو ودروس تدريبية من أبرز معلمي ببجي موبايل والمشاهير لصقل مهاراتك في المواجهات.</p>
          </div>
          <span class="pill-btn" id="guidesCountBadge">الشروحات: 6</span>
        </div>
        <div class="wip-note">
          <span>⚠️ ملاحظة: القسم قيد الإنشاء — يتم حالياً تجهيز وتضمين الفيديوهات الرسمية وإضافة روابط المشاهدة المباشرة.</span>
          <button type="button" class="pill-btn primary" data-go-tab="followersPage">اقترح شرحاً في مجتمع اللاعبين</button>
        </div>
      </div>

      <div class="guides-grid" id="guidesGrid"></div>
    </section>

    <section id="aiPage" class="page-sec">
      <div class="section-art" aria-label="مولد الحساسية والأسلحة">
        <img src="./images/weapon-m416.webp" alt="مولد الحساسية والأسلحة" loading="lazy" decoding="async">
        <p class="section-art-label">مولد الحساسية والأسلحة</p>
      </div>

      <div class="workbench">
        <div class="main-pane">
          <div class="pane-header">
            <div class="mode-tabs">
              <button type="button" class="mode-tab" data-mode="basic"><span class="glyph">◔</span> BASIC SETTINGS</button>
              <button type="button" class="mode-tab active" data-mode="advanced"><span class="glyph">◈</span> ADVANCED SETTINGS</button>
            </div>
            <span style="font-size:0.78rem; color:var(--muted);" id="activePresetLabel">البروفايل: #1 — مرتفعة • مواجهات قريبة • جيروسكوب</span>
          </div>

          <div class="ai-tools-bar" id="aiToolsBar">
            <select id="presetSelect"></select>
            <select id="deviceConvertSelect">
              <option value="1.0">تحويل الجهاز: قياسي (100%)</option>
              <option value="0.93">60 فريم / شاشة صغيرة (-7%)</option>
              <option value="1.06">90/120 فريم هاتف (+6%)</option>
              <option value="1.14">آيباد / تابلت (+14%)</option>
            </select>
            <select id="weaponSelect">
              <option value="none">حاسبة السلاح: عام</option>
              <option value="m416">M416 (ثبات متوازن)</option>
              <option value="akm">AKM (رفع ADS/Gyro +6%)</option>
              <option value="beryl">Beryl M762 (رفع ADS/Gyro +8%)</option>
              <option value="scar">SCAR-L (تهدئة خفيفة -3%)</option>
            </select>
            <select id="imgRatioSelect">
              <option value="card">بطاقة: تقرير جدول</option>
              <option value="square">بطاقة: مربع (إنستغرام)</option>
              <option value="story">بطاقة: طولي (ستوري/تيك توك)</option>
            </select>
          </div>

          <div class="vault-panel">
            <div class="vault-top">
              <div class="vault-filters" id="sensCategoryFilters">
                <button type="button" class="filter-chip active" data-cat="all">الكل (100)</button>
                <button type="button" class="filter-chip" data-cat="high">▲ مرتفعة</button>
                <button type="button" class="filter-chip" data-cat="low">▼ منخفضة</button>
                <button type="button" class="filter-chip" data-cat="close">⚔ مواجهات قريبة</button>
                <button type="button" class="filter-chip" data-cat="far">⌖ مواجهات بعيدة</button>
                <button type="button" class="filter-chip" data-cat="gyro">◎ جيروسكوب</button>
                <button type="button" class="filter-chip" data-cat="nogyro">○ بدون جيروسكوب</button>
              </div>
              <span class="pill-btn" id="vaultCountBadge" style="min-height:26px;padding:2px 9px;font-size:0.7rem;">المعروض: 100 / 100</span>
            </div>
            <div class="vault-grid" id="sensVaultGrid"></div>
          </div>

          <div class="sub-mode-row">
            <div class="seg-group">
              <button type="button" class="seg-btn active" id="tabLensBtn"><span class="glyph">◎</span> LENS</button>
              <button type="button" class="seg-btn" id="tabGyroBtn"><span class="glyph">↻</span> GYROSCOPE</button>
              <button type="button" class="seg-btn" id="jumpCalibBtn"><span class="glyph">⌖</span> الضبط بعد الاختبار</button>
              <button type="button" class="seg-btn" id="compareBtn"><span class="glyph">⇄</span> مقارنة قبل/بعد</button>
              <button type="button" class="seg-btn" id="exportJsonBtn"><span class="glyph">↓</span> تصدير JSON</button>
              <label class="seg-btn" style="cursor:pointer;"><span class="glyph">↑</span> استيراد JSON <input type="file" id="importJsonInput" accept=".json" hidden /></label>
            </div>
            <button type="button" class="pill-btn" id="resetAllBtn"><span class="glyph">↺</span> استعادة الافتراضي</button>
          </div>

          <div class="sec-banner"><span id="primarySecTitle">Camera Sensitivity</span><span>?</span></div>
          <div class="sec-sub" id="primarySecSub">تحريك الرؤية عندما لا تطلق النار • اسحب المقبض ⠿ للتعديل</div>
          <div id="primaryRows"></div>

          <div class="sec-banner">
            <span id="adsSecTitle">ADS Sensitivity</span>
            <div class="toggle-pill" id="adsToggle">
              <button type="button" class="active" data-ads="on">ON</button>
              <button type="button" data-ads="off">OFF</button>
            </div>
          </div>
          <div class="sec-sub" id="adsSecSub">أثناء إطلاق النار، هذا ما يتحكم في الارتداد • اسحب المقبض ⠿ للتعديل</div>
          <div id="adsRows"></div>

          <div class="sec-banner"><span>Camera Sensitivity (Free Look)</span><span>?</span></div>
          <div class="sec-sub">النظر حولك بزر العين أثناء الحركة • اسحب المقبض ⠿ للتعديل</div>
          <div id="freeLookRows"></div>
        </div>

        <aside class="sidebar">
          <div class="sidebar-top"><span>Settings</span><span>×</span></div>
          <button type="button" class="side-item" data-side="ACCOUNT">ACCOUNT</button>
          <button type="button" class="side-item" data-side="CONTROLS">CONTROLS</button>
          <button type="button" class="side-item" data-side="GRAPHICS">GRAPHICS</button>
          <button type="button" class="side-item" data-side="CUSTOMIZE BUTTONS">CUSTOMIZE BUTTONS</button>
          <button type="button" class="side-item active" data-side="SENSITIVITY">SENSITIVITY</button>
          <button type="button" class="side-item" data-side="CALIBRATION">POST-TEST CALIB</button>
          <button type="button" class="side-item" data-side="PICK UP">PICK UP</button>
          <button type="button" class="side-item" data-side="CROSSHAIR">CROSSHAIR & EFFECTS</button>
          <button type="button" class="side-item" data-side="AUDIO">AUDIO & HAPTICS</button>
        </aside>
      </div>

      <div class="drawer-box" id="drawerBox" style="display:none;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
          <strong id="drawerTitle">معاينة</strong>
          <button type="button" class="pill-btn" id="closeDrawerBtn">إغلاق</button>
        </div>
        <pre class="report-pre" id="drawerContent"></pre>
      </div>

      <div class="card-panel calib-section" id="calibInlineBlock"></div>
    </section>

    <section id="calibPage" class="page-sec">
      <div class="section-art" aria-label="معايرة المناظير">
        <img src="./images/scope-calibration.webp" alt="معايرة المناظير" loading="lazy" decoding="async">
        <p class="section-art-label">معايرة المناظير</p>
      </div>

      <div class="card-panel" id="calibTabMount">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
          <div>
            <h2>الضبط بعد الاختبار</h2>
            <p style="font-size:0.84rem; color:var(--muted);">اذهب إلى ساحة التدريب، اختبر كل منظار، ثم اسحب المقبض ⠿ أو اضغط على ما حدث. خطوات 4–5 مع تحديث فوري للمولد.</p>
          </div>
          <span class="pill-btn" id="completedScopesBadge">اكتمل 0 من 10 مناظير</span>
        </div>
        <div class="scope-pills" id="scopePills"></div>
        <div class="symptom-grid">
          <button type="button" class="symptom-btn" data-symptom="up"><strong>الرصاص يصعد للأعلى</strong><span>+4 / +5 ADS & Gyro</span></button>
          <button type="button" class="symptom-btn" data-symptom="down"><strong>الرصاص ينزل للأسفل</strong><span>-4 / -5 ADS & Gyro</span></button>
          <button type="button" class="symptom-btn" data-symptom="shake"><strong>التصويب يهتز</strong><span>-4 / -5 Gyro & ADS Gyro</span></button>
          <button type="button" class="symptom-btn" data-symptom="overshoot"><strong>التصويب يتجاوز العدو</strong><span>-4 / -5 Camera & Gyro</span></button>
          <button type="button" class="symptom-btn" data-symptom="slow"><strong>التصويب بطيء جداً</strong><span>+4 / +5 Camera & Gyro</span></button>
          <button type="button" class="symptom-btn" data-symptom="recoil_fine"><strong>اهتزاز خفيف</strong><span>-4 ADS Gyro</span></button>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="pill-btn primary" id="markScopeDoneBtn"><span class="glyph">✓</span> ممتاز، المنظار التالي</button>
          <button type="button" class="pill-btn" id="undoCalibBtn"><span class="glyph">↩</span> تراجع</button>
          <button type="button" class="pill-btn" id="goAiFromCalibBtn"><span class="glyph">⚡</span> العودة للمولد</button>
        </div>
        <div id="calibDiffNote" style="margin-top:10px; font-size:0.84rem; color:#38bdf8; font-weight:700;"></div>
        <div id="calibManualRows" style="margin-top:12px; border:1px solid var(--border); border-radius:10px; overflow:hidden; background:var(--panel-2);"></div>
      </div>

      <div class="bottom-cards" id="calibBottomCards">
        <div class="card-panel" style="margin:0;">
          <h3 style="font-size:1rem; margin-bottom:6px;">ماذا غيّر لاعبو الأجهزة المشابهة + الآخرون</h3>
          <p style="font-size:0.82rem; color:var(--muted);">تظهر النصائح المجتمعية عندما يتفق 5 لاعبين على التغيير نفسه.</p>
        </div>
        <div class="card-panel" style="margin:0;">
          <h3 style="font-size:1rem; margin-bottom:6px;">هل نجحت معك؟</h3>
          <div class="vote-actions">
            <button type="button" class="vote-yes" id="voteYesBtn">👍 نعم، تعمل</button>
            <button type="button" class="vote-no" id="voteNoBtn">👎 ليس بعد</button>
          </div>
          <p id="voteResult" style="font-size:0.78rem; color:var(--muted); margin-top:8px;">لا حاجة لحساب. يمكنك تغيير صوتك لاحقاً.</p>
        </div>
      </div>
    </section>

    <section id="mainPage" class="page-sec">
      <div class="section-art" aria-label="أكواد اللاعبين">
        <img src="./images/player-codes.webp" alt="أكواد اللاعبين" loading="lazy" decoding="async">
        <p class="section-art-label">أكواد اللاعبين</p>
      </div>

      <div class="card-panel">
        <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
          <input type="text" id="searchInput" placeholder="ابحث باسم اللاعب..." style="flex:1; min-width:200px; padding:9px 12px; border-radius:8px; border:1px solid var(--border); background:var(--panel-2); color:var(--text); font-family:inherit;" />
          <select id="playStyleFilter" style="padding:9px 12px; border-radius:8px; border:1px solid var(--border); background:var(--panel-2); color:var(--text); font-family:inherit;">
            <option value="all">الكل</option>
            <option value="gyro">Gyroscope</option>
            <option value="nogyro">No Gyro</option>
            <option value="both">حساسية + تحكم</option>
            <option value="sens">حساسية فقط</option>
          </select>
          <span class="pill-btn" id="sensCount">الحساسية: 0/20</span>
          <span class="pill-btn" id="ctrlCount">التحكم: 0/20</span>
          <button type="button" class="pill-btn" id="filledOnlyBtn"><span class="glyph">✓</span> المعبأة فقط</button>
        </div>
      </div>
      <div class="grid" id="cardsGrid"></div>
    </section>

    <section id="decoPage" class="page-sec">
      <div class="section-art" aria-label="زخرفة الأسماء والرموز">
        <img src="./images/unicode-emblem.webp" alt="زخرفة الأسماء والرموز" loading="lazy" decoding="async">
        <p class="section-art-label">زخرفة الأسماء والرموز</p>
      </div>

      <div class="card-panel">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
          <div>
            <h2>✍️ زخرفة أسماء ببجي — جميع الأنواع ورموز اليونيكود</h2>
            <p style="font-size:0.84rem; color:var(--muted);">اكتب اسمك أو كلانك، اختر نمط الزخرفة أو إطاراً جاهزاً، وانسخ بنقرة واحدة أو أضف الرموز مباشرة.</p>
          </div>
          <span class="pill-btn" id="decoCountBadge">الأنماط: 0</span>
        </div>

        <div class="deco-controls">
          <input id="decoInput" class="deco-input" value="AMER ROK" placeholder="اكتب اسم اللاعب أو الكلان (عربي / إنجليزي / أرقام)..." />
          <select id="decoCatFilter" class="deco-select">
            <option value="all">كل أنواع الزخرفة</option>
            <option value="pro">بطولات وكلانات</option>
            <option value="arabic">زخرفة عربية</option>
            <option value="latin">حروف لاتينية مميزة</option>
            <option value="frames">إطارات وأقواس</option>
            <option value="effects">تشكيل وحركات يونيكود</option>
          </select>
          <select id="decoFrameSelect" class="deco-select">
            <option value="none">بدون إطار إضافي</option>
            <option value="⚔|⚔">⚔ ... ⚔</option>
            <option value="亗|亗">亗 ... 亗</option>
            <option value="『|』">『 ... 』</option>
            <option value="꧁|꧂">꧁ ... ꧂</option>
            <option value="༺|༻">༺ ... ༻</option>
            <option value="【|】">【 ... 】</option>
            <option value="♛|♛">♛ ... ♛</option>
            <option value="ッ|ッ">ッ ... ッ</option>
            <option value="么|么">么 ... 么</option>
            <option value="彡|彡">彡 ... 彡</option>
          </select>
          <button type="button" class="pill-btn primary" id="randomDecoBtn"><span class="glyph">◈</span> زخرفة عشوائية</button>
        </div>
      </div>

      <div class="deco-grid" id="decoGrid"></div>

      <div class="card-panel" style="margin-top:12px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
          <div>
            <h3>🔣 مكتبة رموز اليونيكود الكاملة لببجي</h3>
            <span style="font-size:0.78rem; color:var(--muted);" id="unicodeCountBadge">الرموز: 0</span>
          </div>
          <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;">
            <a class="pill-btn primary" href="https://amraldby200-design.github.io/Goooo/" target="_blank" rel="noopener noreferrer"><span class="glyph">↗</span> عرض الرموز كاملة (Goooo)</a>
            <input id="unicodeSearchInput" class="deco-input" style="width:200px; padding:6px 10px;" placeholder="بحث عن رمز..." />
            <button type="button" class="pill-btn" id="clearUniBarBtn">مسح شريط الرموز</button>
          </div>
        </div>

        <div class="unicode-welcome">
          مرحباً بك في قسم اليونيكود — يتيح لك هذا القسم الوصول إلى مجموعة واسعة من رموز عبر هذا الحقل أو جميع أنواع رموز اليونيكود عبر بوابة خارجية مرتبطة بالموقع:
          <a href="https://amraldby200-design.github.io/Goooo/" target="_blank" rel="noopener noreferrer">https://amraldby200-design.github.io/Goooo/</a>
        </div>

        <div class="unicode-cats" id="unicodeCats"></div>
        <div class="unicode-grid" id="unicodeGrid"></div>

        <div class="unicode-bar">
          <input id="uniComposeInput" class="deco-input" style="flex:1; min-width:220px;" placeholder="شريط تجميع الرموز والاسم..." />
          <button type="button" class="pill-btn primary" id="copyUniComposeBtn">نسخ الشريط</button>
          <button type="button" class="pill-btn" id="sendUniToNameBtn">إرسال إلى حقل الزخرفة</button>
        </div>
      </div>
    </section>

    <section id="followersPage" class="page-sec">
      <div class="section-art" aria-label="مجتمع اللاعبين">
        <img src="./images/community-squad.webp" alt="مجتمع اللاعبين" loading="lazy" decoding="async">
        <p class="section-art-label">مجتمع اللاعبين</p>
      </div>

      <div class="card-panel">
        <h2>➕ مجتمع اللاعبين — ضيف المجتمع</h2>
        <div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(190px,1fr)); gap:8px; margin:10px 0;">
          <input id="subName" placeholder="اسم ضيف المجتمع" style="padding:8px 10px; border-radius:8px; border:1px solid var(--border); background:var(--panel-2); color:var(--text); font-family:inherit;" />
          <input id="subDevice" placeholder="جهاز ضيف المجتمع / الفريمات" style="padding:8px 10px; border-radius:8px; border:1px solid var(--border); background:var(--panel-2); color:var(--text); font-family:inherit;" />
          <input id="subSens" placeholder="كود حساسية ضيف المجتمع" style="padding:8px 10px; border-radius:8px; border:1px solid var(--border); background:var(--panel-2); color:var(--text); font-family:inherit;" />
          <input id="subCtrl" placeholder="كود تحكم ضيف المجتمع (اختياري)" style="padding:8px 10px; border-radius:8px; border:1px solid var(--border); background:var(--panel-2); color:var(--text); font-family:inherit;" />
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:8px;">
          <button type="button" class="pill-btn primary" id="sendWaBtn"><span class="glyph">↗</span> إرسال عبر واتساب</button>
          <a class="pill-btn" href="https://t.me/UP_ROK" target="_blank" rel="noopener noreferrer"><span class="glyph">❖</span> تيليجرام: @UP_ROK</a>
          <a class="pill-btn" href="mailto:Amraldby0@gmail.com"><span class="glyph">✉</span> إيميل: Amr•••••@gmail.com</a>
        </div>
      </div>
      <div class="card-panel" style="padding:10px 14px;">
        <strong>أضفت مجتمع اللاعبين</strong>
      </div>
      <div class="grid" id="followersGrid"></div>
    </section>
  </main>

  <div class="bottom-bar">
    <div class="bottom-inner">
      <span id="autoSaveStatus">احتفظ بهذه الإعدادات • محفوظ تلقائياً ✓</span>
      <div class="bottom-btns">
        <button type="button" class="act-btn copy" id="copyBtn"><span class="glyph">❐</span> نسخ</button>
        <button type="button" class="act-btn" id="savePngBtn"><span class="glyph">◫</span> حفظ كصورة</button>
        <button type="button" class="act-btn" id="shareBtn"><span class="glyph">↗</span> مشاركة</button>
        <button type="button" class="act-btn" id="saveLocalBtn"><span class="glyph">✦</span> حفظ في حسابي</button>
      </div>
    </div>
  </div>

  <div class="toast" id="toastBox"></div>

  <div class="modal-backdrop" id="contactModal">
    <div class="modal">
      <div style="display:flex; justify-content:space-between; align-items:center; padding-bottom:8px; border-bottom:1px solid var(--border);">
        <h3>📞 التواصل مع المشرف</h3>
        <button type="button" class="pill-btn" id="closeContactModalBtn">×</button>
      </div>
      <div class="contact-row"><div><small style="color:var(--muted);display:block;">تيليجرام</small><strong>@UP_ROK</strong></div><a class="pill-btn" href="https://t.me/UP_ROK" target="_blank" rel="noopener noreferrer">مراسلة</a></div>
      <div class="contact-row"><div><small style="color:var(--muted);display:block;">واتساب</small><strong>+967773473761</strong></div><a class="pill-btn" href="https://wa.me/967773473761" target="_blank" rel="noopener noreferrer">مراسلة</a></div>
      <div class="contact-row">
        <div><small style="color:var(--muted);display:block;">إيميل (مظلل جزئياً)</small><strong class="masked-email">Amr•••••@gmail.com</strong></div>
        <div style="display:flex; gap:6px;">
          <button type="button" class="pill-btn" id="copyEmailBtn">نسخ</button>
          <a class="pill-btn primary" href="mailto:Amraldby0@gmail.com">إرسال</a>
        </div>
      </div>
    </div>
  </div>

  <script>
    const OWNER_EMAIL = "Amraldby0@gmail.com";
    const DRAFT_KEY = "sensiai_draft_v11";
    const SAVED_KEY = "sensiai_saved_v11";
    const PLAYERS_KEY = "sensiai_players_v9";
    const LAYOUT_KEY = "sensiai_layout_mode_v1";

    const KEYS = ["tpp", "fpp", "tppAim", "fppAim", "red", "x2", "x3", "x4", "x6", "x8"];
    const KEY_LABELS = {
      tpp: "TPP No Scope", fpp: "FPP No Scope", tppAim: "TPP Aim", fppAim: "FPP Aim",
      red: "Red Dot, Holographic, Iron Sight, and Canted Sight",
      x2: "2x Scope", x3: "3x Scope, Win94", x4: "4x Scope, VSS", x6: "6x Scope", x8: "8x Scope"
    };
    const FREE_KEYS = ["tppChar", "parachuting", "fppChar"];
    const FREE_LABELS = { tppChar: "TPP (Character, Vehicle)", parachuting: "Camera (Parachuting)", fppChar: "FPP (Character)" };

    const DEFAULT_PLAYERS = [
      { name: "نت بوس", fps: "90 FPS", sensitivity: "1-7706-7536-6547-1612-334", controls: "1-7660-0237-1587-0540-510", verified: true, gyro: "gyro" },
      { name: "عامر", fps: "60/90 FPS", sensitivity: "1-7706-7711-1907-5233-800", controls: "1-7706-7638-7063-4774-502", verified: true, gyro: "gyro" },
      { name: "ماركو", fps: "60 FPS", sensitivity: "1-7545-6953-1084-9247-621", controls: "حساسيه فقط", verified: true, gyro: "nogyro" },
      { name: "جوكس", fps: "90 FPS", sensitivity: "1-7706-7472-5990-9050-192", controls: "", verified: true, gyro: "gyro" },
      { name: "SK.BODY", fps: "120 FPS", sensitivity: "1-7545-6889-7990-9126-015", controls: "", verified: true, gyro: "gyro" },
      { name: "حساسية برلين", fps: "90 FPS", sensitivity: "1-7545-7108-1746-3773-975", controls: "", verified: true, gyro: "gyro" },
      ...Array.from({ length: 14 }, (_, i) => ({ name: `اسم اللاعب ${i + 7}`, fps: "60 FPS", sensitivity: "", controls: "", verified: false, gyro: "gyro" }))
    ];

    let playersData = DEFAULT_PLAYERS.map(p => ({ ...p }));
    const FOLLOWERS_DATA = Array.from({ length: 6 }, (_, i) => ({ name: `ضيف المجتمع ${i + 1}`, fps: "60 FPS", sensitivity: "", controls: "", verified: false, gyro: "gyro" }));

    const PRO_GUIDES = [
      { creator: "Jonathan Gaming", tag: "مواجهات قريبة", title: "سرعة الحركة والـ Jiggle في الاشتباكات الضيقة", desc: "توقيت الدوران وتوزيع الأزرار للحفاظ على ثبات التصويب أثناء الحركة السريعة.", duration: "قريباً" },
      { creator: "Athena Gaming", tag: "تكتيك وذكاء", title: "قراءة الدوائر والتمركز المتقدم في السولو سكواد", desc: "اختيار نقاط التغطية وتفادي الكمائن قبل دخول المناطق النهائية.", duration: "قريباً" },
      { creator: "Clutch / معلمو الارتداد", tag: "ثبات السلاح", title: "ضبط Gyro ADS لـ M416 و Beryl على المسافات", desc: "كيف توازن بين سرعة الجيروسكوب والارتداد الرأسي دون اهتزاز.", duration: "قريباً" },
      { creator: "ScoutOP", tag: "قنص و Peek", title: "خروج سريع من الزوايا وإلغاء انكشاف الكتف", desc: "تنسيق زر البيك مع الكاميرا لتقليل وقت رد فعل الخصم.", duration: "قريباً" },
      { creator: "معلمو البطولات", tag: "تنسيق الفريق", title: "توزيع الأدوار (IGL / Fragger / Support)", desc: "التواصل المختصر والضغط المتزامن لإسقاط الفرق المنظمة.", duration: "قريباً" },
      { creator: "مشاهير الجيروسكوب", tag: "تدريب يومي", title: "روتين 10 دقائق في ساحة التدريب قبل الرانك", desc: "تمارين إحماء للمناظير القريبة والبعيدة لرفع دقة الطلقات الأولى.", duration: "قريباً" }
    ];

    const CAT_NAMES = {
      high: "مرتفعة",
      low: "منخفضة",
      close: "مواجهات قريبة",
      far: "مواجهات بعيدة",
      gyro: "جيروسكوب",
      nogyro: "بدون جيروسكوب"
    };

    const AI_PRESETS = Array.from({ length: 100 }, (_, i) => {
      const id = i + 1;
      const isGyro = id % 2 === 1;
      const level = (id % 4 === 1 || id % 4 === 2) ? "high" : "low";
      const range = (id % 3 === 1) ? "close" : "far";
      const tags = [level, range, isGyro ? "gyro" : "nogyro"];
      const mult = (level === "high" ? 1.18 : 0.82) * (range === "close" ? 1.07 : 0.93) * (0.94 + ((id % 7) * 0.02));

      const cam = KEYS.map((_, k) => Math.max(1, Math.min(300, Math.round([145,125,130,115,65,42,30,22,15,11][k] * mult))));
      const ads = KEYS.map((_, k) => Math.max(1, Math.min(300, Math.round([115,105,112,102,58,39,28,21,16,10][k] * mult))));
      const gyro = isGyro
        ? KEYS.map((_, k) => Math.max(1, Math.min(400, Math.round([340,320,330,310,305,270,220,185,155,95][k] * (level === "high" ? 1.08 : 0.86)))))
        : [1,1,1,1,1,1,1,1,1,1];
      const adsGyro = isGyro
        ? KEYS.map((_, k) => Math.max(1, Math.min(400, Math.round([330,315,325,305,300,265,215,180,150,90][k] * (level === "high" ? 1.08 : 0.86)))))
        : [1,1,1,1,1,1,1,1,1,1];

      return {
        id,
        title: `${CAT_NAMES[level]} • ${CAT_NAMES[range]} • ${CAT_NAMES[isGyro ? "gyro" : "nogyro"]}`,
        level, range, gyroMode: isGyro ? "gyro" : "nogyro", tags,
        cam, ads, gyro, adsGyro,
        free: [Math.round(125 * mult), Math.round(115 * mult), Math.round(110 * mult)]
      };
    });

    const LATIN_MAPS = {
      boldFraktur: { a:"𝔞",b:"𝖇",c:"𝖈",d:"𝖉",e:"𝖊",f:"𝖋",g:"𝖌",h:"𝖍",i:"𝖎",j:"𝖏",k:"𝖐",l:"𝖑",m:"𝖒",n:"𝖓",o:"𝖔",p:"𝖕",q:"𝖖",r:"𝖗",s:"𝖘",t:"𝖙",u:"𝖚",v:"𝖛",w:"𝖜",x:"𝖝",y:"𝖞",z:"𝖟",A:"𝕬",B:"𝕭",C:"𝕮",D:"𝕯",E:"𝕰",F:"𝕱",G:"𝕲",H:"𝕳",I:"𝕴",J:"𝕵",K:"𝕶",L:"𝕷",M:"𝕸",N:"𝕹",O:"𝕺",P:"𝕻",Q:"𝕼",R:"𝕽",S:"𝕾",T:"𝕿",U:"𝖀",V:"𝖁",W:"𝖂",X:"𝖃",Y:"𝖄",Z:"𝖅" },
      script: { a:"𝒶",b:"𝒷",c:"𝒸",d:"𝒹",e:"ℯ",f:"𝒻",g:"ℊ",h:"𝒽",i:"𝒾",j:"𝒿",k:"𝓀",l:"𝓁",m:"𝓂",n:"𝓃",o:"ℴ",p:"𝓅",q:"𝓆",r:"𝓇",s:"𝓈",t:"𝓉",u:"𝓊",v:"𝓋",w:"𝓌",x:"𝓍",y:"𝓎",z:"𝓏",A:"𝒜",B:"ℬ",C:"𝒞",D:"𝒟",E:"ℰ",F:"ℱ",G:"𝒢",H:"ℋ",I:"ℐ",J:"𝒥",K:"𝒦",L:"ℒ",M:"ℳ",N:"𝒩",O:"𝒪",P:"𝒫",Q:"𝒬",R:"ℛ",S:"𝒮",T:"𝒯",U:"𝒰",V:"𝒱",W:"𝒲",X:"𝒳",Y:"𝒴",Z:"𝒵" },
      bubble: { a:"ⓐ",b:"ⓑ",c:"ⓒ",d:"ⓓ",e:"ⓔ",f:"ⓕ",g:"ⓖ",h:"ⓗ",i:"ⓘ",j:"ⓙ",k:"ⓚ",l:"ⓛ",m:"ⓜ",n:"ⓝ",o:"ⓞ",p:"ⓟ",q:"ⓠ",r:"ⓡ",s:"ⓢ",t:"ⓣ",u:"ⓤ",v:"ⓥ",w:"ⓦ",x:"ⓧ",y:"ⓨ",z:"ⓩ",A:"Ⓐ",B:"Ⓑ",C:"Ⓒ",D:"Ⓓ",E:"Ⓔ",F:"Ⓕ",G:"Ⓖ",H:"Ⓗ",I:"Ⓘ",J:"Ⓙ",K:"Ⓚ",L:"Ⓛ",M:"Ⓜ",N:"Ⓝ",O:"Ⓞ",P:"Ⓟ",Q:"Ⓠ",R:"Ⓡ",S:"Ⓢ",T:"Ⓣ",U:"🅤",V:"ⓥ",W:"Ⓦ",X:"Ⓧ",Y:"Ⓨ",Z:"Ⓩ",0:"⓪",1:"①",2:"②",3:"③",4:"④",5:"⑤",6:"⑥",7:"⑦",8:"⑧",9:"⑨" },
      squared: { a:"🄰",b:"🄱",c:"🄲",d:"🄳",e:"🄴",f:"🄵",g:"🄶",h:"🄷",i:"🄸",j:"🄹",k:"🄺",l:"🄻",m:"🄼",n:"🄽",o:"🄾",p:"🄿",q:"🅀",r:"🅁",s:"🅂",t:"🅃",u:"🅄",v:"🅅",w:"🅆",x:"🅇",y:"🅈",z:"🅉",A:"🄰",B:"🄱",C:"🄲",D:"🄳",E:"🄴",F:"🄵",G:"🄶",H:"🄷",I:"🄸",J:"🄹",K:"🄺",L:"🄻",M:"🄼",N:"🄽",O:"🄾",P:"🄿",Q:"🅀",R:"🅁",S:"🅂",T:"🅃",U:"🅄",V:"🅅",W:"🅆",X:"🅇",Y:"🅈",Z:"🅉" },
      monospace: { a:"𝚊",b:"𝚋",c:"𝚌",d:"𝚍",e:"𝚎",f:"𝚏",g:"𝚐",h:"𝚑",i:"𝚒",j:"𝚓",k:"𝚔",l:"𝚕",m:"𝚖",n:"𝚗",o:"𝚘",p:"𝚙",q:"𝚚",r:"𝚛",s:"𝚜",t:"𝚝",u:"𝚞",v:"𝚟",w:"𝚠",x:"𝚡",y:"𝚢",z:"𝚣",A:"𝙰",B:"𝙱",C:"𝙲",D:"𝙳",E:"𝙴",F:"𝙵",G:"𝙶",H:"𝙷",I:"𝙸",J:"𝙹",K:"𝙺",L:"𝙻",M:"𝙼",N:"𝙽",O:"𝙾",P:"𝙿",Q:"𝚀",R:"𝚁",S:"𝚂",T:"𝚃",U:"𝚄",V:"𝚅",W:"𝚆",X:"𝚇",Y:"𝚈",Z:"𝚉",0:"𝟶",1:"𝟷",2:"𝟸",3:"𝟹",4:"𝟺",5:"𝟻",6:"𝟼",7:"𝟽",8:"𝟾",9:"𝟿" },
      wide: { a:"ａ",b:"ｂ",c:"ｃ",d:"ｄ",e:"ｅ",f:"ｆ",g:"ｇ",h:"ｈ",i:"ｉ",j:"ｊ",k:"ｋ",l:"ｌ",m:"ｍ",n:"ｎ",o:"ｏ",p:"ｐ",q:"ｑ",r:"ｒ",s:"ｓ",t:"ｔ",u:"ｕ",v:"ｖ",w:"ｗ",x:"ｘ",y:"ｙ",z:"ｚ",A:"Ａ",B:"Ｂ",C:"Ｃ",D:"Ｄ",E:"Ｅ",F:"Ｆ",G:"Ｇ",H:"Ｈ",I:"Ｉ",J:"Ｊ",K:"Ｋ",L:"Ｌ",M:"Ｍ",N:"Ｎ",O:"Ｏ",P:"Ｐ",Q:"Ｑ",R:"Ｒ",S:"Ｓ",T:"Ｔ",U:"Ｕ",V:"Ｖ",W:"Ｗ",X:"Ｘ",Y:"Ｙ",Z:"Ｚ",0:"０",1:"１",2:"２",3:"３",4:"４",5:"５",6:"６",7:"７",8:"８",9:"９" },
      pubgPro: { a:"ค",b:"๒",c:"¢",d:"๔",e:"є",f:"Ŧ",g:"ɠ",h:"ђ",i:"เ",j:"ʝ",k:"к",l:"ɭ",m:"๓",n:"ภ",o:"๏",p:"ρ",q:"ợ",r:"г",s:"ร",t:"Շ",u:"ย",v:"ง",w:"ฬ",x:"א",y:"ץ",z:"ץ",A:"ค",B:"๒",C:"¢",D:"๔",E:"є",F:"Ŧ",G:"ɠ",H:"ђ",I:"เ",J:"ʝ",K:"к",L:"ɭ",M:"๓",N:"ภ",O:"๏",P:"ρ",Q:"ợ",R:"г",S:"ร",T:"Շ",U:"ย",V:"ง",W:"ฬ",X:"א",Y:"ץ",Z:"ץ" }
    };

    const mapChars = (txt, dict) => [...txt].map(ch => dict[ch] || ch).join("");
    const combineMarks = (txt, marks) => [...txt].map((ch, i) => ch === " " ? " " : ch + marks[i % marks.length]).join("");

    const DECO_STYLES = [
      { id: "pro1", name: "بطولات 亗", cat: "pro", fn: t => `亗 ${mapChars(t, LATIN_MAPS.pubgPro)} 亗` },
      { id: "pro2", name: "كلان 『 』", cat: "pro", fn: t => `『${mapChars(t, LATIN_MAPS.monospace)}』` },
      { id: "pro3", name: "سيوف ⚔", cat: "pro", fn: t => `⚔ ${t.toUpperCase()} ⚔` },
      { id: "pro4", name: "ملكي ꧁ ꧂", cat: "pro", fn: t => `꧁༺${mapChars(t, LATIN_MAPS.boldFraktur)}༻꧂` },
      { id: "pro5", name: "قناص 么", cat: "pro", fn: t => `么${t.toUpperCase()}么` },
      { id: "pro6", name: "إسقاط 彡", cat: "pro", fn: t => `彡${mapChars(t, LATIN_MAPS.wide)}彡` },
      { id: "ar1", name: "عربي ملكي", cat: "arabic", fn: t => `╰‿╯ ༺${t}༻ ╰‿╯` },
      { id: "ar2", name: "تشكيل فتح/كسر", cat: "arabic", fn: t => combineMarks(t, ["َ", "ِ", "ُ", "ّ"]) },
      { id: "ar3", name: "تطويل عربي", cat: "arabic", fn: t => `ـ${t.split(" ").join("ـ ـ")}ـ` },
      { id: "ar4", name: "أقواس مزخرفة", cat: "arabic", fn: t => `𓊈𒆜${t}𒆜𓊉` },
      { id: "lat1", name: "قوطي عريض", cat: "latin", fn: t => mapChars(t, LATIN_MAPS.boldFraktur) },
      { id: "lat2", name: "خط مائل فني", cat: "latin", fn: t => mapChars(t, LATIN_MAPS.script) },
      { id: "lat3", name: "فقاعي", cat: "latin", fn: t => mapChars(t, LATIN_MAPS.bubble) },
      { id: "lat4", name: "مربعات", cat: "latin", fn: t => mapChars(t, LATIN_MAPS.squared) },
      { id: "lat5", name: "عريض Vaporwave", cat: "latin", fn: t => mapChars(t, LATIN_MAPS.wide) },
      { id: "fr1", name: "إطار 【 】", cat: "frames", fn: t => `【${t}】` },
      { id: "fr2", name: "نجوم ★", cat: "frames", fn: t => `★彡 ${t} 彡★` },
      { id: "fr3", name: "أقواس ╰╯", cat: "frames", fn: t => `╰┈➤ ${t} ◄━` },
      { id: "ef1", name: "شطب يونيكود", cat: "effects", fn: t => combineMarks(t, ["̶"]) },
      { id: "ef2", name: "خط علوي", cat: "effects", fn: t => combineMarks(t, ["̅"]) },
      { id: "ef3", name: "نقاط علوية", cat: "effects", fn: t => combineMarks(t, ["̈"]) },
      { id: "ef4", name: "معكوس", cat: "effects", fn: t => [...t].reverse().join("") }
    ];

    const PUBG_CORE_SYMBOLS = `꧁ ꧂ ༒ ༺ ༻ 『 』 【 】 〖 〗 《 》 〈 〉 « » ⸨ ⸩ 𖣘 𖣔 ᭄ ᭡ ࿐ ࿔ ࿇ ࿆ 丨 彡 ツ 々 ッ ヅ シ ジ ズ ★ ☆ ✦ ✧ ✪ ✫ ✬ ✭ ✮ ✯ ✞ † ‡ ☠ ⚔ ⚡ ☬ ☣ ☢ ⚠ ✖ ✗ ☒ ◤ ◢ ◥ ◣ 乂 么 亗 〆 王 父 乡 ๛ ๑ ム 刁 一 丶 ♛ ♔ ♕ ♚ ♜ ♞ ♟ ⚜ ♠ ♣ ♥ ♦ ♡ ❤ ❥ ❦ ❧ ♧ ☀ ☽ ☾ ☼ ✺ ❂ ✿ ❀ ✾ ⚘ の 气 个 × ÷ ± § ¶ © ® ™ 帝 皇 神 魔 龙 虎 狼 𝔄 𝔅 ℭ 𝔇 𝔈 𝔉 𝔊 ℌ ℑ 𝔍 𝔎 𝔏 𝔐 𝔑 𝔒 𝔓 𝔔 ℜ 𝔖 𝔗 𝔘 𝔙 𝔚 𝔛 𝔜 ℨ 𝔞 𝔟 𝔠 𝔡 𝔢 𝔣 𝔤 𝔥 𝔦 𝔧 𝔨 𝔩 𝔪 𝔫 𝔬 𝔭 𝔮 𝔯 𝔰 𝔱 𝔲 𝔳 𝔴 𝔵 𝔶 𝔷 𝒜 ℬ 𝒞 𝒟 ℰ ℱ 𝒢 ℋ ℐ 𝒥 𝒦 ℒ ℳ 𝒩 𝒪 𝒫 𝒬 ℛ 𝒮 𝒯 𝒰 𝒱 𝒲 𝒳 𝒴 𝒵 𝒶 𝒷 𝒸 𝒹 ℯ 𝒻 ℊ 𝒽 𝒾 𝒿 𝓀 𝓁 𝓂 𝓃 ℴ 𝓅 𝓆 𝓇 𝓈 𝓉 𝓊 𝓋 𝓌 𝓍 𝓎 𝓏 𝕬 𝕭 𝕮 𝕯 𝕰 𝕱 𝕲 𝕳 𝕴 𝕵 𝕶 𝕷 𝕸 𝕹 𝕺 𝕻 𝕼 𝕽 𝕾 𝕿 𝖀 𝖁 𝖂 𝖃 𝖄 𝖅 𝖆 𝖇 𝖈 𝖉 𝖊 𝖋 𝖌 𝖍 𝖎 𝖏 𝖐 𝖑 𝖒 𝖓 𝖔 𝖕 𝖖 𝖗 𝖘 𝖙 𝖚 𝖛 𝖜 𝖝 𝖞 𝖟`.trim().split(/\s+/);
    const parsedUserSymbols = [...new Set(PUBG_CORE_SYMBOLS)];
    const frakturScriptItems = parsedUserSymbols.filter(ch => /[\u{1D504}-\u{1D59F}\u{1D49C}-\u{1D503}\u2100-\u214F]/u.test(ch));
    const nonSpecialItems = parsedUserSymbols.filter(ch => !frakturScriptItems.includes(ch));

    const UNICODE_CATS = {
      allUser: { label: "الكل", items: parsedUserSymbols },
      pubgSpecial: { label: "أقواس ورموز ببجي", items: nonSpecialItems },
      fancyLatin: { label: "حروف قوطية ومزخرفة", items: frakturScriptItems },
      stars: { label: "نجوم وتيجان", items: ["★","☆","✦","✧","✪","✫","✬","✭","✮","✯","♛","♔","♕","♚","✺","❂","✿","❀","✾","⚘","☀","☽","☾","☼","⚡","🔥"] }
    };
    let activeUniCat = "allUser";

    let activePreset = AI_PRESETS[0], state = null, baseSnapshot = null;
    let calibOffsets = null;
    let activeVaultCat = "all";
    let tabMode = "lens", adsEnabled = true, activeScopeKey = "x8", filledOnly = false;
    let deviceFactor = 1.0, weaponKey = "none";
    const completedScopes = new Set(), calibHistory = [], copyStore = new Map();
    const toMap = arr => Object.fromEntries(KEYS.map((k, i) => [k, arr[i]]));

    const createEmptyOffsets = () => ({
      cam: Object.fromEntries(KEYS.map(k => [k, 0])),
      ads: Object.fromEntries(KEYS.map(k => [k, 0])),
      gyro: Object.fromEntries(KEYS.map(k => [k, 0])),
      adsGyro: Object.fromEntries(KEYS.map(k => [k, 0])),
      free: { tppChar: 0, parachuting: 0, fppChar: 0 }
    });

    const escapeHtml = s => String(s).replace(/[&<>"']/g, m => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[m]));
    const formatPlayerName = name => `${escapeHtml(String(name || "").replace(/🔥/g, "").trim())} 🔥`;

    function showToast(msg) {
      const el = document.getElementById("toastBox");
      el.textContent = msg;
      el.classList.add("show");
      clearTimeout(showToast._t);
      showToast._t = setTimeout(() => el.classList.remove("show"), 1800);
    }

    function renderGuides() {
      document.getElementById("guidesCountBadge").textContent = `الشروحات: ${PRO_GUIDES.length}`;
      const grid = document.getElementById("guidesGrid");
      grid.innerHTML = PRO_GUIDES.map(g => `
        <article class="guide-card">
          <div class="guide-thumb">
            <span style="font-size:1.5rem;">▶</span>
            <span style="font-size:0.78rem;color:var(--muted);">فيديو تدريبي • ${escapeHtml(g.duration)}</span>
          </div>
          <div class="guide-meta">
            <span class="tag-chip">${escapeHtml(g.creator)}</span>
            <span class="fps-chip">${escapeHtml(g.tag)}</span>
          </div>
          <h3 class="guide-title">${escapeHtml(g.title)}</h3>
          <p class="guide-desc">${escapeHtml(g.desc)}</p>
          <button type="button" class="pill-btn" data-guide-notify="${escapeHtml(g.creator)}">القسم قيد الإنشاء — تنبيهي</button>
        </article>
      `).join("");
      grid.querySelectorAll("[data-guide-notify]").forEach(btn => {
        btn.addEventListener("click", () => showToast(`سيتم إضافة فيديو ${btn.dataset.guideNotify} قريباً (القسم قيد الإنشاء)`));
      });
    }

    function saveDraft() {
      try {
        localStorage.setItem(DRAFT_KEY, JSON.stringify({
          presetId: activePreset.id, state, calibOffsets, adsEnabled, activeScopeKey, deviceFactor, weaponKey
        }));
      } catch {}
    }

    function renderVault() {
      const list = AI_PRESETS.filter(p => activeVaultCat === "all" || p.tags.includes(activeVaultCat));
      document.getElementById("vaultCountBadge").textContent = `المعروض: ${list.length} / 100`;
      const grid = document.getElementById("sensVaultGrid");
      grid.innerHTML = list.map(p => {
        const isActive = p.id === activePreset.id;
        return `<div class="sens-slot-card ${isActive ? "active" : ""}" data-id="${p.id}">
          <div class="slot-head">
            <span class="slot-num">#${p.id}</span>
            <span class="slot-type">${p.gyroMode === "gyro" ? "Gyro" : "NoGyro"}</span>
          </div>
          <div class="slot-title">${escapeHtml(p.title)}</div>
          <div class="slot-actions">
            <button type="button" class="slot-btn apply" data-apply="${p.id}">تطبيق</button>
            <button type="button" class="slot-btn" data-copy-preset="${p.id}">نسخ</button>
          </div>
        </div>`;
      }).join("");

      grid.querySelectorAll("[data-apply]").forEach(btn => btn.addEventListener("click", e => {
        e.stopPropagation();
        const p = AI_PRESETS.find(x => x.id === Number(btn.dataset.apply));
        if (p) { loadPreset(p); showToast(`تم تطبيق الحساسية #${p.id}`); }
      }));
      grid.querySelectorAll("[data-copy-preset]").forEach(btn => btn.addEventListener("click", async e => {
        e.stopPropagation();
        const p = AI_PRESETS.find(x => x.id === Number(btn.dataset.copyPreset));
        if (!p) return;
        const txt = `Preset #${p.id} (${p.title}) | CAM: ${p.cam.join(",")} | ADS: ${p.ads.join(",")} | GYRO: ${p.gyro.join(",")}`;
        try { await navigator.clipboard.writeText(txt); } catch {}
        showToast(`تم نسخ قيم الحساسية #${p.id} ✓`);
      }));
      grid.querySelectorAll(".sens-slot-card").forEach(card => card.addEventListener("click", () => {
        const p = AI_PRESETS.find(x => x.id === Number(card.dataset.id));
        if (p) { loadPreset(p); showToast(`تم اختيار الخانة #${p.id}`); }
      }));
    }

    function computeScaledState() {
      const wMult = weaponKey === "akm" ? 1.06 : weaponKey === "beryl" ? 1.08 : weaponKey === "scar" ? 0.97 : 1.0;
      const next = { cam: {}, ads: {}, gyro: {}, adsGyro: {}, free: {} };
      KEYS.forEach(k => {
        next.cam[k] = Math.max(1, Math.min(300, Math.round(baseSnapshot.cam[k] * deviceFactor) + (calibOffsets.cam[k] || 0)));
        const isScope = ["red","x2","x3","x4"].includes(k);
        const eff = deviceFactor * (isScope ? wMult : 1.0);
        next.ads[k] = Math.max(1, Math.min(300, Math.round(baseSnapshot.ads[k] * eff) + (calibOffsets.ads[k] || 0)));
        next.gyro[k] = baseSnapshot.gyro[k] > 5
          ? Math.max(1, Math.min(400, Math.round(baseSnapshot.gyro[k] * deviceFactor) + (calibOffsets.gyro[k] || 0)))
          : 1;
        next.adsGyro[k] = baseSnapshot.adsGyro[k] > 5
          ? Math.max(1, Math.min(400, Math.round(baseSnapshot.adsGyro[k] * eff) + (calibOffsets.adsGyro[k] || 0)))
          : 1;
      });
      FREE_KEYS.forEach(k => {
        next.free[k] = Math.max(1, Math.min(300, Math.round(baseSnapshot.free[k] * deviceFactor) + (calibOffsets.free[k] || 0)));
      });
      return next;
    }

    function loadPreset(preset, customState = null, customOffsets = null) {
      activePreset = preset;
      baseSnapshot = {
        cam: toMap(preset.cam),
        ads: toMap(preset.ads),
        gyro: toMap(preset.gyro),
        adsGyro: toMap(preset.adsGyro),
        free: { tppChar: preset.free[0], parachuting: preset.free[1], fppChar: preset.free[2] }
      };
      calibOffsets = customOffsets ? JSON.parse(JSON.stringify(customOffsets)) : createEmptyOffsets();
      state = customState ? JSON.parse(JSON.stringify(customState)) : computeScaledState();
      document.getElementById("presetSelect").value = preset.id;
      document.getElementById("activePresetLabel").textContent = `البروفايل: #${preset.id} — ${preset.title}`;
      renderVault(); renderGenerator(); renderCalibration(); saveDraft();
    }

    function applyDeviceAndWeapon() {
      state = computeScaledState();
      renderGenerator(); renderCalibration(); saveDraft();
      showToast("تم تطبيق الجهاز/السلاح مع الحفاظ على الضبط اليدوي");
    }

    function adjustValue(group, key, newVal, maxVal) {
      const clamped = Math.max(1, Math.min(maxVal, Number(newVal) || 1));
      const diff = clamped - state[group][key];
      state[group][key] = clamped;
      calibOffsets[group][key] = (calibOffsets[group][key] || 0) + diff;
      saveDraft();
    }

    function bindHandleDrag(container, onValueChange) {
      const knob = container.querySelector(".range-knob");
      const rail = container.querySelector(".range-rail");
      const fill = container.querySelector(".range-fill");
      if (!knob || !rail) return;

      const min = Number(container.dataset.min || 1);
      const max = Number(container.dataset.max || 300);

      const syncVisual = val => {
        const clamped = Math.max(min, Math.min(max, Number(val) || min));
        const pct = ((clamped - min) / (max - min)) * 100;
        knob.style.left = `${pct}%`;
        if (fill) fill.style.width = `${pct}%`;
        knob.textContent = `⠿ ${clamped}`;
      };

      syncVisual(container.dataset.value);

      let dragging = false;
      const updateFromClientX = clientX => {
        const rect = rail.getBoundingClientRect();
        if (!rect.width) return;
        const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
        const nextVal = Math.round(min + ratio * (max - min));
        container.dataset.value = String(nextVal);
        syncVisual(nextVal);
        onValueChange(nextVal, false);
      };

      knob.addEventListener("pointerdown", e => {
        e.preventDefault();
        e.stopPropagation();
        dragging = true;
        knob.classList.add("dragging");
        try { knob.setPointerCapture(e.pointerId); } catch {}
        calibHistory.push({ state: JSON.parse(JSON.stringify(state)), offsets: JSON.parse(JSON.stringify(calibOffsets)) });
        updateFromClientX(e.clientX);
      });

      knob.addEventListener("pointermove", e => {
        if (!dragging) return;
        e.preventDefault();
        updateFromClientX(e.clientX);
      });

      const finishDrag = e => {
        if (!dragging) return;
        dragging = false;
        knob.classList.remove("dragging");
        try { knob.releasePointerCapture(e.pointerId); } catch {}
        const finalVal = Number(container.dataset.value) || min;
        onValueChange(finalVal, true);
      };

      knob.addEventListener("pointerup", finishDrag);
      knob.addEventListener("pointercancel", finishDrag);
    }

    function buildHandleHtml(group, key, val, maxVal) {
      return `<div class="range-handle-track" data-g="${group}" data-k="${key}" data-min="1" data-max="${maxVal}" data-value="${val}">
        <div class="range-rail">
          <div class="range-fill"></div>
          <button type="button" class="range-knob" aria-label="اسحب المقبض لتعديل القيمة">⠿ ${val}</button>
        </div>
      </div>`;
    }

    function renderRows(targetId, group, keys, labels, badgeClass, maxVal) {
      const el = document.getElementById(targetId);
      el.innerHTML = keys.map(k => {
        const val = state[group][k];
        const d = group !== "free" ? val - baseSnapshot[group][k] : 0;
        const delta = d ? `<span class="sens-delta">${d > 0 ? `+${d}%` : `${d}%`}</span>` : "";
        return `<div class="sens-row">
          <div class="sens-label">${labels[k]}${delta}</div>
          <div class="val-badge ${badgeClass}">${val}%</div>
          <button type="button" class="step-btn" data-g="${group}" data-k="${k}" data-d="-1" data-m="${maxVal}">-</button>
          ${buildHandleHtml(group, k, val, maxVal)}
          <button type="button" class="step-btn" data-g="${group}" data-k="${k}" data-d="1" data-m="${maxVal}">+</button>
        </div>`;
      }).join("");

      el.querySelectorAll(".step-btn").forEach(btn => btn.addEventListener("click", () => {
        const g = btn.dataset.g, k = btn.dataset.k, d = Number(btn.dataset.d), m = Number(btn.dataset.m);
        adjustValue(g, k, state[g][k] + d, m);
        renderGenerator(); renderCalibration();
      }));

      el.querySelectorAll(".range-handle-track").forEach(track => {
        const g = track.dataset.g, k = track.dataset.k, m = Number(track.dataset.max);
        bindHandleDrag(track, (nextVal, commit) => {
          adjustValue(g, k, nextVal, m);
          const row = track.closest(".sens-row");
          const badge = row?.querySelector(".val-badge");
          if (badge) badge.textContent = `${state[g][k]}%`;
          if (commit) { renderGenerator(); renderCalibration(); }
        });
      });
    }

    function renderGenerator() {
      const isGyro = tabMode === "gyro";
      document.getElementById("primarySecTitle").textContent = isGyro ? "Gyroscope Sensitivity" : "Camera Sensitivity";
      document.getElementById("adsSecTitle").textContent = isGyro ? "ADS Gyroscope Sensitivity" : "ADS Sensitivity";
      renderRows("primaryRows", isGyro ? "gyro" : "cam", KEYS, KEY_LABELS, isGyro ? "gold" : "blue", isGyro ? 400 : 300);
      document.getElementById("adsRows").innerHTML = adsEnabled ? "" : `<div style="padding:10px;color:var(--muted);font-size:0.8rem;">ADS متوقف.</div>`;
      if (adsEnabled) renderRows("adsRows", isGyro ? "adsGyro" : "ads", KEYS, KEY_LABELS, isGyro ? "blue" : "gold", isGyro ? 400 : 300);
      renderRows("freeLookRows", "free", FREE_KEYS, FREE_LABELS, "gold", 300);
    }

    document.querySelectorAll("#sensCategoryFilters .filter-chip").forEach(chip => {
      chip.addEventListener("click", () => {
        document.querySelectorAll("#sensCategoryFilters .filter-chip").forEach(c => c.classList.remove("active"));
        chip.classList.add("active");
        activeVaultCat = chip.dataset.cat;
        renderVault();
      });
    });

    function buildReport() {
      const sec = (g, t, keys = KEYS, labels = KEY_LABELS) => `[${t}]\n` + keys.map(k => `  ├─ ${labels[k]} ───► ${state[g][k]}%`).join("\n");
      return [
        "▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬",
        "⚡ SENSIAI PRO — SAVED PRESET REPORT ⚡",
        `🎯 PRESET #${activePreset.id} :: ${activePreset.title} 🔥`,
        sec("cam","CAMERA SENSITIVITY"),
        adsEnabled ? sec("ads","ADS SENSITIVITY") : "[ADS :: OFF]",
        sec("gyro","GYROSCOPE SENSITIVITY"),
        adsEnabled ? sec("adsGyro","ADS GYROSCOPE SENSITIVITY") : "[ADS GYRO :: OFF]",
        sec("free","CAMERA (FREE LOOK)", FREE_KEYS, FREE_LABELS),
        "▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬"
      ].join("\n");
    }

    function showDrawer(title, text) {
      document.getElementById("drawerTitle").textContent = title;
      document.getElementById("drawerContent").textContent = text;
      document.getElementById("drawerBox").style.display = "block";
    }

    function applyFrame(txt) {
      const f = document.getElementById("decoFrameSelect").value;
      if (f === "none") return txt;
      const [l, r] = f.split("|");
      return `${l}${txt}${r}`;
    }

    function renderDeco() {
      copyStore.clear();
      const raw = (document.getElementById("decoInput").value || "AMER ROK").trim();
      const cat = document.getElementById("decoCatFilter").value;
      const list = DECO_STYLES.filter(s => cat === "all" || s.cat === cat);
      document.getElementById("decoCountBadge").textContent = `الأنماط: ${list.length}`;
      const grid = document.getElementById("decoGrid");
      grid.innerHTML = list.map((s, i) => {
        const out = applyFrame(s.fn(raw));
        const key = `d-${i}`;
        copyStore.set(key, out);
        return `<article class="deco-card">
          <div class="deco-meta"><span>${escapeHtml(s.name)}</span><span>${out.length} حرف</span></div>
          <div class="deco-out">${escapeHtml(out)}</div>
          <div class="deco-actions">
            <button type="button" class="pill-btn primary" data-copy-deco="${key}">نسخ</button>
          </div>
        </article>`;
      }).join("");
      grid.querySelectorAll("[data-copy-deco]").forEach(b => b.addEventListener("click", async () => {
        try { await navigator.clipboard.writeText(copyStore.get(b.dataset.copyDeco)); } catch {}
        showToast("تم نسخ الاسم المزخرف ✓");
      }));
    }

    function renderUnicode() {
      const catsEl = document.getElementById("unicodeCats");
      catsEl.innerHTML = Object.entries(UNICODE_CATS).map(([k, v]) =>
        `<button type="button" class="pill-btn ${k === activeUniCat ? "active" : ""}" data-unicat="${k}">${v.label} (${v.items.length})</button>`
      ).join("");
      catsEl.querySelectorAll("[data-unicat]").forEach(b => b.addEventListener("click", () => { activeUniCat = b.dataset.unicat; renderUnicode(); }));

      const q = (document.getElementById("unicodeSearchInput")?.value || "").trim();
      const baseItems = UNICODE_CATS[activeUniCat]?.items || [];
      const items = q ? baseItems.filter(sym => sym.includes(q)) : baseItems;
      document.getElementById("unicodeCountBadge").textContent = `الرموز: ${items.length}`;

      const gridEl = document.getElementById("unicodeGrid");
      gridEl.innerHTML = items.map(sym => `<button type="button" class="uni-btn" data-sym="${escapeHtml(sym)}" title="إضافة ${escapeHtml(sym)}">${escapeHtml(sym)}</button>`).join("");
      gridEl.querySelectorAll("[data-sym]").forEach(b => b.addEventListener("click", () => {
        const inp = document.getElementById("uniComposeInput");
        inp.value += b.dataset.sym;
        showToast(`أُضيف ${b.dataset.sym}`);
      }));
    }

    document.getElementById("unicodeSearchInput").addEventListener("input", renderUnicode);
    document.getElementById("decoInput").addEventListener("input", renderDeco);
    document.getElementById("decoCatFilter").addEventListener("change", renderDeco);
    document.getElementById("decoFrameSelect").addEventListener("change", renderDeco);
    document.getElementById("randomDecoBtn").addEventListener("click", () => {
      const frames = ["none","⚔|⚔","亗|亗","『|』","꧁|꧂","༺|༻","【|】","♛|♛"];
      document.getElementById("decoFrameSelect").value = frames[Math.floor(Math.random() * frames.length)];
      document.getElementById("decoCatFilter").value = "all";
      renderDeco();
      showToast("تم توليد تشكيلة عشوائية");
    });
    document.getElementById("clearUniBarBtn").addEventListener("click", () => { document.getElementById("uniComposeInput").value = ""; });
    document.getElementById("copyUniComposeBtn").addEventListener("click", async () => {
      const v = document.getElementById("uniComposeInput").value;
      try { await navigator.clipboard.writeText(v); } catch {}
      showToast("تم نسخ الشريط ✓");
    });
    document.getElementById("sendUniToNameBtn").addEventListener("click", () => {
      const v = document.getElementById("uniComposeInput").value.trim();
      if (!v) return showToast("الشريط فارغ");
      document.getElementById("decoInput").value = v;
      renderDeco();
      showToast("تم الإرسال إلى حقل الزخرفة");
    });

    const presetSelect = document.getElementById("presetSelect");
    presetSelect.innerHTML = AI_PRESETS.map(p => `<option value="${p.id}">#${p.id} — ${p.title}</option>`).join("");
    presetSelect.addEventListener("change", () => loadPreset(AI_PRESETS.find(p => p.id === Number(presetSelect.value))));
    document.getElementById("deviceConvertSelect").addEventListener("change", e => { deviceFactor = Number(e.target.value) || 1; applyDeviceAndWeapon(); });
    document.getElementById("weaponSelect").addEventListener("change", e => { weaponKey = e.target.value; applyDeviceAndWeapon(); });

    document.getElementById("jumpCalibBtn").addEventListener("click", () => {
      const inlineBlock = document.getElementById("calibInlineBlock");
      if (inlineBlock && inlineBlock.firstElementChild) {
        inlineBlock.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        switchTab("calibPage");
      }
    });

    document.getElementById("compareBtn").addEventListener("click", () => {
      const scopeDiff = KEYS.map(k => `${KEY_LABELS[k].padEnd(36)} | ADS: ${baseSnapshot.ads[k]}% -> ${state.ads[k]}% | Gyro: ${baseSnapshot.adsGyro[k]}% -> ${state.adsGyro[k]}%`).join("\n");
      const freeDiff = FREE_KEYS.map(k => `${FREE_LABELS[k].padEnd(36)} | FREE: ${baseSnapshot.free[k]}% -> ${state.free[k]}%`).join("\n");
      showDrawer("⚖️ مقارنة قبل وبعد (Before / After)", `${scopeDiff}\n\n${freeDiff}`);
    });

    document.getElementById("exportJsonBtn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify({ presetId: activePreset.id, state, calibOffsets, deviceFactor, weaponKey }, null, 2)], { type: "application/json" });
      const a = document.createElement("a"); a.download = `sensiai-${activePreset.id}.json`; a.href = URL.createObjectURL(blob); a.click();
      showToast("تم تصدير JSON");
    });

    document.getElementById("importJsonInput").addEventListener("change", async e => {
      const file = e.target.files?.[0]; if (!file) return;
      try {
        const data = JSON.parse(await file.text());
        const p = AI_PRESETS.find(x => x.id === Number(data.presetId)) || activePreset;
        if (data.state) {
          deviceFactor = Number(data.deviceFactor) || 1.0;
          weaponKey = data.weaponKey || "none";
          document.getElementById("deviceConvertSelect").value = String(deviceFactor);
          document.getElementById("weaponSelect").value = weaponKey;
          loadPreset(p, data.state, data.calibOffsets || null);
          showToast("تم استيراد الإعدادات");
        }
      } catch { showToast("ملف JSON غير صالح"); }
    });

    document.getElementById("resetAllBtn").addEventListener("click", () => {
      deviceFactor = 1.0; weaponKey = "none";
      document.getElementById("deviceConvertSelect").value = "1.0";
      document.getElementById("weaponSelect").value = "none";
      loadPreset(activePreset);
      showToast("تمت الاستعادة");
    });
    document.getElementById("tabLensBtn").addEventListener("click", () => { tabMode="lens"; document.getElementById("tabLensBtn").classList.add("active"); document.getElementById("tabGyroBtn").classList.remove("active"); renderGenerator(); });
    document.getElementById("tabGyroBtn").addEventListener("click", () => { tabMode="gyro"; document.getElementById("tabGyroBtn").classList.add("active"); document.getElementById("tabLensBtn").classList.remove("active"); renderGenerator(); });
    document.querySelectorAll("#adsToggle button").forEach(b => b.addEventListener("click", () => { document.querySelectorAll("#adsToggle button").forEach(x=>x.classList.remove("active")); b.classList.add("active"); adsEnabled = b.dataset.ads==="on"; renderGenerator(); saveDraft(); }));

    document.querySelectorAll(".mode-tab").forEach(b => b.addEventListener("click", () => {
      document.querySelectorAll(".mode-tab").forEach(x => x.classList.remove("active"));
      b.classList.add("active");
      const isBasic = b.dataset.mode === "basic";
      document.getElementById("aiToolsBar").classList.toggle("hidden", isBasic);
      showToast(isBasic ? "وضع الضبط الأساسي مفعّل" : "وضع الضبط المتقدم مفعّل");
    }));

    document.querySelectorAll(".side-item").forEach(b => b.addEventListener("click", () => {
      document.querySelectorAll(".side-item").forEach(x=>x.classList.remove("active")); b.classList.add("active");
      const side = b.dataset.side;
      if (side === "CONTROLS" || side === "CUSTOMIZE BUTTONS") { switchTab("mainPage"); showToast("انتقلت إلى أكواد التحكم واللاعبين"); }
      else if (side === "CALIBRATION") { switchTab("calibPage"); }
      else { switchTab("aiPage"); showToast(`قسم ${side} — استخدم أدوات الحساسية أعلاه`); }
    }));

    const calibTabMount = document.getElementById("calibTabMount");
    const calibBottomCards = document.getElementById("calibBottomCards");
    const calibInlineBlock = document.getElementById("calibInlineBlock");

    function mountCalibrationForTab(tabId) {
      if (tabId === "aiPage") {
        if (calibInlineBlock && calibTabMount && calibBottomCards) {
          calibInlineBlock.appendChild(calibTabMount);
          calibInlineBlock.appendChild(calibBottomCards);
        }
      } else {
        const calibSection = document.getElementById("calibPage");
        if (calibSection && calibTabMount && calibBottomCards) {
          calibSection.appendChild(calibTabMount);
          calibSection.appendChild(calibBottomCards);
        }
      }
    }

    function switchTab(tabId) {
      mountCalibrationForTab(tabId);
      document.querySelectorAll(".sub-tab").forEach(x=>x.classList.toggle("active", x.dataset.tab === tabId));
      document.querySelectorAll(".page-sec").forEach(s=>s.classList.toggle("active", s.id === tabId));
    }
    document.querySelectorAll(".sub-tab").forEach(t => t.addEventListener("click", () => switchTab(t.dataset.tab)));
    document.querySelectorAll("[data-go-tab]").forEach(btn => btn.addEventListener("click", () => switchTab(btn.dataset.goTab)));
    document.getElementById("closeDrawerBtn").addEventListener("click", () => { document.getElementById("drawerBox").style.display="none"; });

    document.getElementById("copyBtn").addEventListener("click", async () => { const txt = buildReport(); showDrawer("📋 التقرير المنسوخ", txt); try { await navigator.clipboard.writeText(txt); } catch {} showToast("تم نسخ التقرير ✓"); });

    document.getElementById("savePngBtn").addEventListener("click", async () => {
      try { if (document.fonts && document.fonts.ready) await document.fonts.ready; } catch {}
      const ratio = document.getElementById("imgRatioSelect").value;
      const width = ratio === "square" ? 960 : ratio === "story" ? 960 : 820;
      const sections = [
        { title: "Camera Sensitivity", group: "cam", keys: KEYS, labels: KEY_LABELS },
        ...(adsEnabled ? [{ title: "ADS Sensitivity", group: "ads", keys: KEYS, labels: KEY_LABELS }] : []),
        { title: "Gyroscope Sensitivity", group: "gyro", keys: KEYS, labels: KEY_LABELS },
        ...(adsEnabled ? [{ title: "ADS Gyroscope Sensitivity", group: "adsGyro", keys: KEYS, labels: KEY_LABELS }] : []),
        { title: "Camera Sensitivity (Free Look)", group: "free", keys: FREE_KEYS, labels: FREE_LABELS }
      ];
      const rowStep = 32, sectionHeaderSpace = 44, topPad = ratio === "story" ? 110 : 44;
      const totalRows = sections.reduce((sum, s) => sum + s.keys.length, 0);
      const height = Math.max(topPad + 115 + sections.length * sectionHeaderSpace + totalRows * rowStep + 64, ratio === "square" ? 1100 : ratio === "story" ? 1500 : 1200);
      const c = document.createElement("canvas"); c.width = width; c.height = height;
      const ctx = c.getContext("2d");
      ctx.fillStyle = "#16181c"; ctx.fillRect(0, 0, width, height);
      let y = topPad;
      ctx.fillStyle = "#ffffff"; ctx.font = "bold 26px Cairo, sans-serif"; ctx.fillText("PUBG Mobile sensitivity", 32, y); y += 30;
      ctx.fillStyle = "#f59e0b"; ctx.font = "bold 20px Cairo, sans-serif"; ctx.fillText(`#${activePreset.id} — ${activePreset.title} 🔥`, 32, y); y += 24;
      ctx.fillStyle = "#94a3b8"; ctx.font = "15px Cairo, sans-serif"; ctx.fillText("Extreme • 60/90 FPS • SensiAI Pro", 32, y); y += 28;
      sections.forEach(sec => {
        ctx.fillStyle = "#e2e8f0"; ctx.font = "bold 18px Cairo, sans-serif"; ctx.fillText(sec.title, 32, y); y += 12;
        sec.keys.forEach((k, idx) => {
          ctx.fillStyle = idx % 2 === 0 ? "#1f242d" : "#181c23"; ctx.fillRect(32, y, width - 64, 30);
          ctx.fillStyle = "#cbd5e1"; ctx.font = "14.5px Cairo, sans-serif"; ctx.fillText(sec.labels[k], 46, y + 20);
          ctx.fillStyle = "#ffffff"; ctx.font = "bold 15.5px ui-monospace, monospace"; ctx.textAlign = "right";
          ctx.fillText(`${state[sec.group][k]}%`, width - 48, y + 20); ctx.textAlign = "left";
          y += rowStep;
        });
        y += 12;
      });
      ctx.fillStyle = "#64748b"; ctx.font = "14px ui-monospace, monospace"; ctx.fillText("sensitivitygenerator.com • @UP_ROK", 32, height - 22);
      const a = document.createElement("a"); a.download = `SensiAI-${ratio}.png`; a.href = c.toDataURL(); a.click();
      showToast("تم حفظ البطاقة PNG بخط واضح وكامل ✓");
    });

    document.getElementById("shareBtn").addEventListener("click", async () => { const txt = buildReport(); if (navigator.share) { try { await navigator.share({ title:"SensiAI Pro", text:txt }); return; } catch {} } showDrawer("↗ مشاركة", txt); });
    document.getElementById("saveLocalBtn").addEventListener("click", () => { try { localStorage.setItem(SAVED_KEY, JSON.stringify({ presetId: activePreset.id, state, calibOffsets })); showToast("تم الحفظ في حسابك ★"); } catch {} });

    function renderCalibration() {
      document.getElementById("completedScopesBadge").textContent = `اكتمل ${completedScopes.size} من ${KEYS.length} مناظير`;
      const el = document.getElementById("scopePills");
      el.innerHTML = KEYS.map(k => `<button type="button" class="scope-pill ${k===activeScopeKey?"active":""}" data-k="${k}">${KEY_LABELS[k]}</button>`).join("");
      el.querySelectorAll(".scope-pill").forEach(b => b.addEventListener("click", () => { activeScopeKey=b.dataset.k; renderCalibration(); }));

      const manualEl = document.getElementById("calibManualRows");
      if (manualEl && state && baseSnapshot) {
        const k = activeScopeKey;
        const rows = [
          { group: "cam", label: "Camera Sensitivity", badge: "blue", max: 300 },
          { group: "ads", label: "ADS Sensitivity", badge: "gold", max: 300 },
          { group: "gyro", label: "Gyroscope Sensitivity", badge: "gold", max: 400 },
          { group: "adsGyro", label: "ADS Gyroscope Sensitivity", badge: "blue", max: 400 }
        ];
        manualEl.innerHTML = `<div class="sec-banner"><span>ضبط يدوي للمنظار: ${KEY_LABELS[k]} (اسحب المقبض ⠿)</span><span>- / +</span></div>` +
          rows.map(r => {
            const val = state[r.group][k];
            const d = val - baseSnapshot[r.group][k];
            const delta = d ? `<span class="sens-delta">${d > 0 ? `+${d}%` : `${d}%`}</span>` : "";
            return `<div class="sens-row">
              <div class="sens-label">${r.label}${delta}</div>
              <div class="val-badge ${r.badge}">${val}%</div>
              <button type="button" class="step-btn" data-cg="${r.group}" data-cd="-1" data-cm="${r.max}">-</button>
              ${buildHandleHtml(r.group, k, val, r.max)}
              <button type="button" class="step-btn" data-cg="${r.group}" data-cd="1" data-cm="${r.max}">+</button>
            </div>`;
          }).join("");

        manualEl.querySelectorAll(".step-btn").forEach(btn => btn.addEventListener("click", () => {
          calibHistory.push({ state: JSON.parse(JSON.stringify(state)), offsets: JSON.parse(JSON.stringify(calibOffsets)) });
          const g = btn.dataset.cg, d = Number(btn.dataset.cd), m = Number(btn.dataset.cm);
          adjustValue(g, k, state[g][k] + d, m);
          document.getElementById("calibDiffNote").textContent = `تم التعديل: ${KEY_LABELS[k]} → ADS ${state.ads[k]}% | Gyro ${state.adsGyro[k]}%`;
          renderGenerator(); renderCalibration();
        }));

        manualEl.querySelectorAll(".range-handle-track").forEach(track => {
          const g = track.dataset.g, m = Number(track.dataset.max);
          bindHandleDrag(track, (nextVal, commit) => {
            adjustValue(g, k, nextVal, m);
            const row = track.closest(".sens-row");
            const badge = row?.querySelector(".val-badge");
            if (badge) badge.textContent = `${state[g][k]}%`;
            document.getElementById("calibDiffNote").textContent = `تم التعديل: ${KEY_LABELS[k]} → ADS ${state.ads[k]}% | Gyro ${state.adsGyro[k]}%`;
            if (commit) { renderGenerator(); renderCalibration(); }
          });
        });
      }
    }

    document.querySelectorAll("[data-symptom]").forEach(b => b.addEventListener("click", () => {
      calibHistory.push({ state: JSON.parse(JSON.stringify(state)), offsets: JSON.parse(JSON.stringify(calibOffsets)) });
      const s = b.dataset.symptom, k = activeScopeKey;
      if (s==="up") { adjustValue("ads", k, state.ads[k]+4, 300); adjustValue("adsGyro", k, state.adsGyro[k]+4, 400); }
      else if (s==="down") { adjustValue("ads", k, state.ads[k]-4, 300); adjustValue("adsGyro", k, state.adsGyro[k]-4, 400); }
      else if (s==="shake") { adjustValue("gyro", k, state.gyro[k]-5, 400); adjustValue("adsGyro", k, state.adsGyro[k]-5, 400); }
      else if (s==="overshoot") { adjustValue("cam", k, state.cam[k]-4, 300); adjustValue("gyro", k, state.gyro[k]-4, 400); }
      else if (s==="slow") { adjustValue("cam", k, state.cam[k]+4, 300); adjustValue("gyro", k, state.gyro[k]+4, 400); }
      else adjustValue("adsGyro", k, state.adsGyro[k]-4, 400);
      document.getElementById("calibDiffNote").textContent = `تم التعديل: ${KEY_LABELS[k]} → ADS ${state.ads[k]}% | Gyro ${state.adsGyro[k]}%`;
      renderGenerator(); renderCalibration();
      showToast("تم تطبيق خطوة الضبط");
    }));
    document.getElementById("markScopeDoneBtn").addEventListener("click", () => { completedScopes.add(activeScopeKey); activeScopeKey = KEYS[(KEYS.indexOf(activeScopeKey)+1)%KEYS.length]; renderCalibration(); });
    document.getElementById("undoCalibBtn").addEventListener("click", () => {
      const prev = calibHistory.pop();
      if (prev) { state = prev.state; calibOffsets = prev.offsets; renderGenerator(); renderCalibration(); saveDraft(); showToast("تم التراجع"); }
    });
    document.getElementById("goAiFromCalibBtn").addEventListener("click", () => {
      switchTab("aiPage");
      document.querySelector(".workbench")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    document.getElementById("voteYesBtn").addEventListener("click", () => { document.getElementById("voteResult").textContent = "شكراً لصوتك: تم تسجيل أن الإعدادات تعمل 👍"; showToast("تم تسجيل التصويت"); });
    document.getElementById("voteNoBtn").addEventListener("click", () => { document.getElementById("voteResult").textContent = "تم التسجيل: جرّب تعديل المنظار بخطوة 4–5 👎"; showToast("تم تسجيل التصويت"); });

    const isCode = v => /^\d+(?:-\d+)*$/.test(String(v||"").trim()) && String(v||"").replace(/-/g,"").length>=10;
    function renderPlayerCards(list, target, prefix) {
      for (const key of [...copyStore.keys()]) {
        if (key.startsWith(`${prefix}-`)) copyStore.delete(key);
      }
      target.innerHTML = list.map(p => {
        const hasS=isCode(p.sensitivity), hasC=isCode(p.controls);
        const kS=`${prefix}-s-${p.index}`, kC=`${prefix}-c-${p.index}`;
        if(hasS) copyStore.set(kS,p.sensitivity.trim()); if(hasC) copyStore.set(kC,p.controls.trim());
        const cardId = prefix === "m" ? `id="player-${p.index}"` : "";
        return `<article class="card" ${cardId}><div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;"><strong class="player-name">${formatPlayerName(p.name)}</strong><div style="display:flex;gap:5px;align-items:center;flex-wrap:wrap;"><span class="fps-chip">${escapeHtml(p.fps || "60 FPS")}</span><span class="tag-chip">${p.gyro==="nogyro"?"No Gyro":"Gyro"}</span>${p.verified?'<span class="verified-badge">موسم حالي</span>':''}${prefix==="m"?`<a class="pill-btn" href="#player-${p.index}">رابط</a>`:""}</div></div><div class="code-row"><div class="code-val">${hasS?escapeHtml(p.sensitivity):escapeHtml(p.sensitivity||"لم يُضف كود بعد")}</div><button type="button" class="pill-btn" ${hasS?`data-k="${kS}"`:"disabled"}>نسخ</button></div><div class="code-row"><div class="code-val">${hasC?escapeHtml(p.controls):escapeHtml(p.controls||"لم يُضف كود بعد")}</div><button type="button" class="pill-btn" ${hasC?`data-k="${kC}"`:"disabled"}>نسخ</button></div></article>`;
      }).join("");
      target.querySelectorAll("[data-k]").forEach(b => b.addEventListener("click", async () => { try { await navigator.clipboard.writeText(copyStore.get(b.dataset.k)); showToast("تم نسخ الكود فقط ✓"); } catch {} }));
    }

    function renderMain() {
      const q = document.getElementById("searchInput").value.trim().toLowerCase();
      const style = document.getElementById("playStyleFilter").value;
      const list = playersData.map((p,i)=>({...p,index:i+1})).filter(p => {
        const hasS=isCode(p.sensitivity), hasC=isCode(p.controls);
        if(!p.name.toLowerCase().includes(q)) return false;
        if(filledOnly && !hasS && !hasC) return false;
        if(style==="gyro") return p.gyro==="gyro";
        if(style==="nogyro") return p.gyro==="nogyro";
        if(style==="both") return hasS && hasC;
        if(style==="sens") return hasS && !hasC;
        return true;
      });
      renderPlayerCards(list, document.getElementById("cardsGrid"), "m");
      document.getElementById("sensCount").textContent = `الحساسية: ${playersData.filter(p=>isCode(p.sensitivity)).length}/20`;
      document.getElementById("ctrlCount").textContent = `التحكم: ${playersData.filter(p=>isCode(p.controls)).length}/20`;
      handleHashHighlight();
    }

    function handleHashHighlight() {
      const m = location.hash.match(/^#player-(\d+)$/);
      if (!m) return;
      switchTab("mainPage");
      const el = document.getElementById(`player-${m[1]}`);
      if (el) {
        document.querySelectorAll(".card.highlight").forEach(c => c.classList.remove("highlight"));
        el.classList.add("highlight");
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
    window.addEventListener("hashchange", handleHashHighlight);

    async function hydratePlayers() {
      let hasRemote = false;
      try {
        const res = await fetch("./players.json", { cache: "no-store" });
        if (res.ok) {
          const remote = await res.json();
          if (Array.isArray(remote) && remote.length === 20) {
            playersData = remote.map((p, i) => ({ ...DEFAULT_PLAYERS[i], ...p }));
            hasRemote = true;
          }
        }
      } catch {}
      let hasLocal = false;
      try {
        const localSaved = JSON.parse(localStorage.getItem(PLAYERS_KEY) || "null");
        if (Array.isArray(localSaved) && localSaved.length === 20) {
          playersData = localSaved.map((p, i) => ({ ...playersData[i], ...p }));
          hasLocal = true;
        }
      } catch {}
      document.getElementById("dataSourceBadge").textContent = hasLocal
        ? "مصدر الخانات: حفظ محلي نشط ✓"
        : (hasRemote ? "مصدر الخانات: players.json ✓" : "تنبيه: تحديثات ببجي الكبرى قد تتطلب ضبطاً طفيفاً • حفظ تلقائي مفعّل");
      renderMain();
    }

    document.getElementById("sendWaBtn").addEventListener("click", () => {
      const n = document.getElementById("subName").value.trim();
      const d = document.getElementById("subDevice").value.trim();
      const s = document.getElementById("subSens").value.trim();
      const c = document.getElementById("subCtrl").value.trim();
      const msg = encodeURIComponent(`مرحباً عامر، ضيف مجتمع اللاعبين:\nالاسم: ${n}\nالجهاز: ${d}\nالحساسية: ${s}\nالتحكم: ${c}`);
      window.open(`https://wa.me/967773473761?text=${msg}`, "_blank", "noopener noreferrer");
    });

    const layoutBtn = document.getElementById("layoutToggleBtn");
    function applyLayoutMode(mode) {
      const isMobile = mode === "mobile";
      document.body.classList.toggle("mobile-layout", isMobile);
      layoutBtn.innerHTML = isMobile ? `<span class="glyph">◫</span> مكتبي` : `<span class="glyph">◫</span> هاتف`;
      try { localStorage.setItem(LAYOUT_KEY, isMobile ? "mobile" : "desktop"); } catch {}
    }
    layoutBtn.addEventListener("click", () => {
      const next = document.body.classList.contains("mobile-layout") ? "desktop" : "mobile";
      applyLayoutMode(next);
      showToast(next === "mobile" ? "تم التبديل إلى تنسيق الهاتف" : "تم التبديل إلى التنسيق المكتبي");
    });
    applyLayoutMode(localStorage.getItem(LAYOUT_KEY) || (window.innerWidth <= 768 ? "mobile" : "desktop"));

    const modal = document.getElementById("contactModal");
    document.getElementById("openContactModalBtn").addEventListener("click", () => modal.classList.add("open"));
    document.getElementById("closeContactModalBtn").addEventListener("click", () => modal.classList.remove("open"));
    modal.addEventListener("click", e => { if(e.target===modal) modal.classList.remove("open"); });
    document.getElementById("copyEmailBtn").addEventListener("click", async () => { try { await navigator.clipboard.writeText(OWNER_EMAIL); showToast("تم نسخ الإيميل"); } catch {} });
    document.getElementById("themeBtn").addEventListener("click", () => {
      document.body.classList.toggle("light");
      const isLight = document.body.classList.contains("light");
      document.getElementById("themeBtn").innerHTML = `<span class="glyph">◐</span> ${isLight ? "الوضع الليلي" : "الوضع النهاري"}`;
    });
    document.getElementById("searchInput").addEventListener("input", renderMain);
    document.getElementById("playStyleFilter").addEventListener("change", renderMain);
    document.getElementById("filledOnlyBtn").addEventListener("click", e => { filledOnly=!filledOnly; e.currentTarget.classList.toggle("active",filledOnly); renderMain(); });

    mountCalibrationForTab("aiPage");
    try {
      const draft = JSON.parse(localStorage.getItem(DRAFT_KEY) || "null");
      const p = AI_PRESETS.find(x => x.id === draft?.presetId) || AI_PRESETS[0];
      adsEnabled = draft?.adsEnabled ?? true;
      activeScopeKey = draft?.activeScopeKey || "x8";
      deviceFactor = draft?.deviceFactor ?? 1.0;
      weaponKey = draft?.weaponKey || "none";
      document.getElementById("deviceConvertSelect").value = String(deviceFactor);
      document.getElementById("weaponSelect").value = weaponKey;
      loadPreset(p, draft?.state || null, draft?.calibOffsets || null);
    } catch { loadPreset(AI_PRESETS[0]); }
    renderGuides();
    renderPlayerCards(FOLLOWERS_DATA.map((p,i)=>({...p,index:i+1})), document.getElementById("followersGrid"), "f");
    renderDeco();
    renderUnicode();
    hydratePlayers();
  </script>
</body>
</html>

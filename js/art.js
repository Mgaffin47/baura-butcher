const VICON={
  play:`<svg viewBox="0 0 24 24"><polygon points="6,4 20,12 6,20" fill="#f8fafc" stroke="#ff384c" stroke-width="1.5" stroke-linejoin="round"/></svg>`,
  terminal:`<svg viewBox="0 0 24 24"><rect x="2.5" y="4" width="19" height="13" rx="2" fill="#1e1b4b" stroke="#c77dff" stroke-width="1.6"/><path d="M6.5 9l3 2.5-3 2.5M11.5 14h5" fill="none" stroke="#e9d5ff" stroke-width="1.8" stroke-linecap="round"/><path d="M8 20h8M12 17v3" stroke="#94a3b8" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  dice:`<svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="3" fill="#1e293b" stroke="#cbd5e1" stroke-width="1.6"/><circle cx="8" cy="8" r="1.4" fill="#fde047"/><circle cx="16" cy="8" r="1.4" fill="#fde047"/><circle cx="12" cy="12" r="1.4" fill="#fde047"/><circle cx="8" cy="16" r="1.4" fill="#fde047"/><circle cx="16" cy="16" r="1.4" fill="#fde047"/></svg>`,
  sword:`<svg viewBox="0 0 24 24"><path d="M19.5 2.5L9.2 12.8l2 2L21.5 4.5v-2h-2z" fill="#f8fafc" stroke="#dc2626" stroke-width="1.1"/><path d="M12 10l8-7.5M7 13l-2.5 2.5 2 2-3.5 3.5 1.8 1.8 3.5-3.5 2 2 2.5-2.5-5.8-5.8z" fill="#fca5a5" stroke="#991b1b" stroke-width="1"/></svg>`,
  gun:`<svg viewBox="0 0 24 24"><path d="M2.5 8h17v3.2H11l-1 3H7l-1.6 5.3H2.8v-7H1.5V9l1-1zm17.5 0h2.5v3.2H20V8z" fill="#cbd5e1" stroke="#ea580c" stroke-width="1.1"/><rect x="5" y="9.2" width="11" height="1.2" fill="#fb923c"/></svg>`,
  crosshair:`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7.5" fill="rgba(220,38,38,.18)" stroke="#ff384c" stroke-width="2"/><circle cx="12" cy="12" r="3" fill="none" stroke="#fca5a5" stroke-width="1.2"/><circle cx="12" cy="12" r="1.5" fill="#fff"/><path d="M12 1.5v4.5M12 18v4.5M1.5 12H6M18 12h4.5" stroke="#fca5a5" stroke-width="1.9"/></svg>`,
  shield:`<svg viewBox="0 0 24 24"><path d="M12 2L3.5 5v6.2c0 5.4 3.6 10.1 8.5 11.3 4.9-1.2 8.5-5.9 8.5-11.3V5L12 2z" fill="#0369a1" stroke="#bae6fd" stroke-width="1.6"/><path d="M12 4.2v15.8M6.2 7.2L12 5.2l5.8 2" fill="none" stroke="#7dd3fc" stroke-width="1.2" opacity=".8"/></svg>`,
  aura:`<svg viewBox="0 0 24 24"><polygon points="12,1.8 20.5,6.8 20.5,17.2 12,22.2 3.5,17.2 3.5,6.8" fill="#4c1d95" stroke="#c77dff" stroke-width="1.7"/><polygon points="12,5 17.5,8.5 17.5,15.5 12,19 6.5,15.5 6.5,8.5" fill="#7e22ce" stroke="#e9d5ff" stroke-width=".9"/><circle cx="12" cy="12" r="3" fill="#fff"/></svg>`,
  blood:`<svg viewBox="0 0 24 24"><path d="M12 2C12 2 5.5 9.5 5.5 14.8a6.5 6.5 0 0 0 13 0C18.5 9.5 12 2 12 2z" fill="#dc2626" stroke="#fca5a5" stroke-width="1.4"/><path d="M9.5 12.5c-.6 1.2-.6 2.8.4 4" fill="none" stroke="#fecaca" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  skull:`<svg viewBox="0 0 24 24"><path d="M12 2.5a7.2 7.2 0 0 0-7.2 7.2c0 2.6 1.3 4.8 3.2 6V19.5h8v-3.8c1.9-1.2 3.2-3.4 3.2-6A7.2 7.2 0 0 0 12 2.5z" fill="#e2e8f0" stroke="#475569" stroke-width="1.4"/><circle cx="9.2" cy="10.5" r="1.6" fill="#090b10"/><circle cx="14.8" cy="10.5" r="1.6" fill="#090b10"/><circle cx="9.2" cy="10.5" r=".6" fill="#ff384c"/><circle cx="14.8" cy="10.5" r=".6" fill="#ff384c"/><path d="M9.5 16.2v3.3M12 16v3.5M14.5 16.2v3.3" stroke="#1e293b" stroke-width="1.3"/></svg>`,
  crown:`<svg viewBox="0 0 24 24"><polygon points="2.5,18.2 4.5,6.5 9.5,11.8 12,4.2 14.5,11.8 19.5,6.5 21.5,18.2" fill="#f59e0b" stroke="#fef08a" stroke-width="1.5"/><rect x="2.5" y="18.2" width="19" height="2.8" fill="#b45309" stroke="#fde68a" stroke-width=".8"/><circle cx="12" cy="13.5" r="1.5" fill="#dc2626"/></svg>`,
  trophy:`<svg viewBox="0 0 24 24"><path d="M6 4h12v5a6 6 0 0 1-12 0V4z" fill="#f59e0b" stroke="#fef08a" stroke-width="1.4"/><path d="M6 5.5H3.5a2 2 0 0 0 0 4H6M18 5.5h2.5a2 2 0 0 1 0 4H18M12 15v4M8 20h8" fill="none" stroke="#fde047" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  alert:`<svg viewBox="0 0 24 24"><polygon points="12,2.5 22.5,20.5 1.5,20.5" fill="#f59e0b" stroke="#fef08a" stroke-width="1.5"/><path d="M12 8.8v5.5" stroke="#000" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="17.2" r="1.3" fill="#000"/></svg>`,
  flee:`<svg viewBox="0 0 24 24"><circle cx="14.5" cy="5" r="2.3" fill="#fde047"/><path d="M4.5 12.2l5-2.2 3.2 3-2 4.2 4.3 4M13 10l4.2 2 3.3-1.2M9 14l-3.5 5.2" fill="none" stroke="#fde047" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  wrench:`<svg viewBox="0 0 24 24"><path d="M14.7 6.3a4.5 4.5 0 0 0-5.8 5.8L3 18l3 3 5.9-5.9a4.5 4.5 0 0 0 5.8-5.8l-2.6 2.6-2.8-2.8 2.4-2.8z" fill="#e2e8f0" stroke="#475569" stroke-width="1.3"/></svg>`,
  heart:`<svg viewBox="0 0 24 24"><path d="M12 21.5s-8.8-5.7-8.8-11.8A4.9 4.9 0 0 1 12 6.5a4.9 4.9 0 0 1 8.8 3.2C20.8 15.8 12 21.5 12 21.5z" fill="#dc2626" stroke="#fda4af" stroke-width="1.5"/><path d="M7.2 8.8c.5-1.2 1.6-2 2.9-2" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".7"/></svg>`,
  medic:`<svg viewBox="0 0 24 24"><rect x="3" y="5.5" width="18" height="14.5" rx="2.5" fill="#065f46" stroke="#34d399" stroke-width="1.6"/><path d="M9 5.5V3h6v2.5M12 9v7.5M8.2 12.8h7.6" stroke="#ecfdf5" stroke-width="2.3" stroke-linecap="round"/></svg>`,
  lightning:`<svg viewBox="0 0 24 24"><polygon points="13.5,1.5 3.5,14 11,14 9.5,22.5 20.5,10 13,10" fill="#fde047" stroke="#f59e0b" stroke-width="1.3"/></svg>`,
  bolt:`<svg viewBox="0 0 24 24"><polygon points="13.5,1.5 3.5,13 11,13 9,22.5 20.5,11 13,11" fill="#38bdf8" stroke="#bae6fd" stroke-width="1.3"/></svg>`,
  fire:`<svg viewBox="0 0 24 24"><path d="M12 1.8c1.2 4.2 6.2 6.2 6.2 11.4a6.2 6.2 0 1 1-12.4 0c0-2.9 1.6-5.2 3.2-6.7 0 2 1 3 2.5 3.5-.4-3 .1-6 .5-8.2z" fill="#ef4444" stroke="#fde047" stroke-width="1.4"/><path d="M12 12c1.2 1.4 2 2.8 2 4.2a2 2 0 1 1-4 0c0-1.4.8-2.8 2-4.2z" fill="#fef08a"/></svg>`,
  weak:`<svg viewBox="0 0 24 24"><path d="M4 13l4-4 3 3 5-5 4 4" fill="none" stroke="#a3e635" stroke-width="2.2" stroke-linecap="round"/><path d="M12 14v7M9 18l3 3 3-3" fill="none" stroke="#a3e635" stroke-width="2" stroke-linecap="round"/></svg>`,
  vuln:`<svg viewBox="0 0 24 24"><polygon points="12,1.8 15.2,8.8 22.5,9 16.5,14 18.4,21.5 12,17.2 5.6,21.5 7.5,14 1.5,9 8.8,8.8" fill="#f97316" stroke="#fed7aa" stroke-width="1.3"/></svg>`,
  exhaust:`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#292524" stroke="#f59e0b" stroke-width="1.7"/><path d="M8 10h3M13 10h3M9 16h6" stroke="#fde68a" stroke-width="2" stroke-linecap="round"/></svg>`,
  muscle:`<svg viewBox="0 0 24 24"><path d="M6 19.2h11a3 3 0 0 0 2-5.2l-2-5-4 1-2-4H7L5 11v5.2a3 3 0 0 0 1 3z" fill="#ef4444" stroke="#fecaca" stroke-width="1.4"/></svg>`,
  cards:`<svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="11" height="15" rx="1.5" transform="rotate(-10 9 12)" fill="#334155" stroke="#94a3b8" stroke-width="1.3"/><rect x="9" y="4" width="11" height="15" rx="1.5" fill="#1e1b4b" stroke="#c77dff" stroke-width="1.5"/><circle cx="14.5" cy="11.5" r="2" fill="#e9d5ff"/></svg>`,
  draw:`<svg viewBox="0 0 24 24"><rect x="5" y="4" width="14" height="16" rx="1.5" fill="#1e293b" stroke="#38bdf8" stroke-width="1.6"/><path d="M12 8v8M9 13l3 3 3-3" fill="none" stroke="#bae6fd" stroke-width="2" stroke-linecap="round"/></svg>`,
  discard:`<svg viewBox="0 0 24 24"><rect x="5" y="4" width="14" height="16" rx="1.5" fill="#1e293b" stroke="#f87171" stroke-width="1.6"/><path d="M12 16V8M9 11l3-3 3 3" fill="none" stroke="#fecaca" stroke-width="2" stroke-linecap="round"/></svg>`,
  music:`<svg viewBox="0 0 24 24"><path d="M9 18V6l10-2v12" fill="none" stroke="#c77dff" stroke-width="2.1" stroke-linecap="round"/><circle cx="6.5" cy="18" r="2.6" fill="#c77dff"/><circle cx="16.5" cy="16" r="2.6" fill="#c77dff"/></svg>`,
  sound:`<svg viewBox="0 0 24 24"><polygon points="4,9 9,9 14,4 14,20 9,15 4,15" fill="#cbd5e1"/><path d="M17 8a5 5 0 0 1 0 8M19.5 5.5a8.5 8.5 0 0 1 0 13" fill="none"stroke="#38bdf8" stroke-width="1.9" stroke-linecap="round"/></svg>`,
  rain:`<svg viewBox="0 0 24 24"><path d="M6 14h11a4 4 0 0 0 .5-7.9A5.5 5.5 0 0 0 7 7a3.5 3.5 0 0 0-1 7z" fill="#64748b" stroke="#cbd5e1" stroke-width="1.3"/><path d="M8 17l-1.5 3M12 17l-1.5 3M16 17l-1.5 3" stroke="#38bdf8" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  headphones:`<svg viewBox="0 0 24 24"><path d="M4 13a8 8 0 0 1 16 0v5a2 2 0 0 1-2 2h-1v-6h3M4 13v5a2 2 0 0 0 2 2h1v-6H4" fill="none" stroke="#cbd5e1" stroke-width="1.9"/></svg>`,
  folder:`<svg viewBox="0 0 24 24"><path d="M3 6h6l2 2h10v11H3V6z" fill="#f59e0b" stroke="#fef08a" stroke-width="1.3"/></svg>`,
  next:`<svg viewBox="0 0 24 24"><polygon points="5,5 14,12 5,19" fill="#e2e8f0"/><rect x="16" y="5" width="3" height="14" fill="#e2e8f0"/></svg>`,
  arrow:`<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  clock:`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#1e293b" stroke="#c77dff" stroke-width="1.9"/><path d="M12 7v5l3.5 2" fill="none" stroke="#fde047" stroke-width="2" stroke-linecap="round"/></svg>`,
  bandage:`<svg viewBox="0 0 24 24"><rect x="4" y="8" width="16" height="8" rx="2" transform="rotate(-35 12 12)" fill="#f1f5f9" stroke="#dc2626" stroke-width="1.6"/><circle cx="12" cy="12" r="2" fill="#dc2626"/></svg>`,
  star:`<svg viewBox="0 0 24 24"><polygon points="12,1.8 14.9,8.8 22.3,9.4 16.6,14.2 18.4,21.6 12,17.5 5.6,21.6 7.4,14.2 1.7,9.4 9.1,8.8" fill="#fde047" stroke="#c77dff" stroke-width="1.3"/></svg>`,
  cleaver:`<svg viewBox="0 0 24 24"><path d="M6.5 3.5h12v10.5l-9.5 2V3.5z" fill="#f1f5f9" stroke="#475569" stroke-width="1.4"/><path d="M13.5 4.5h5v4.5z" fill="#dc2626"/><rect x="6.5" y="16" width="3.2" height="6" rx="1" fill="#78350f"/><circle cx="15.5" cy="6.8" r="1.3" fill="#0f172a"/></svg>`,
  scroll:`<svg viewBox="0 0 24 24"><path d="M5.5 3.5h11.5a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5.5V3.5z" fill="#fef2f2" stroke="#dc2626" stroke-width="1.6"/><path d="M8.5 8.5h7.5M8.5 12.5h7.5M8 15.5l8-5" stroke="#991b1b" stroke-width="1.7"/></svg>`,
  book:`<svg viewBox="0 0 24 24"><path d="M4 5a2 2 0 0 1 2-2h13v17H6a2 2 0 0 0-2 2V5z" fill="#1e293b" stroke="#f87171" stroke-width="1.7"/><path d="M8 7h7M8 11h5" stroke="#cbd5e1" stroke-width="1.6"/></svg>`,
  map:`<svg viewBox="0 0 24 24"><polygon points="3,6 9,3 15,6 21,3 21,18 15,21 9,18 3,21" fill="#1e293b" stroke="#c77dff" stroke-width="1.6"/><path d="M9 3v15M15 6v15" stroke="#64748b" stroke-width="1.2"/></svg>`,
  database:`<svg viewBox="0 0 24 24"><ellipse cx="12" cy="6" rx="7" ry="3" fill="#0369a1" stroke="#bae6fd" stroke-width="1.6"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" fill="#0c4a6e" fill-opacity=".68" stroke="#38bdf8" stroke-width="1.5"/></svg>`,
  eye:`<svg viewBox="0 0 24 24"><path d="M1.8 12s4.2-6.2 10.2-6.2S22.2 12 22.2 12s-4.2 6.2-10.2 6.2S1.8 12 1.8 12z" fill="#18181b" stroke="#f87171" stroke-width="1.7"/><circle cx="12" cy="12" r="3.2" fill="#ff1e38"/><circle cx="13" cy="11" r="1" fill="#fff"/></svg>`,
  chain:`<svg viewBox="0 0 24 24"><rect x="3.5" y="9" width="8.5" height="6" rx="3" fill="none" stroke="#cbd5e1" stroke-width="2.1"/><rect x="12" y="9" width="8.5" height="6" rx="3" fill="none" stroke="#cbd5e1" stroke-width="2.1"/></svg>`,
  hammer:`<svg viewBox="0 0 24 24"><rect x="4.5" y="4" width="15" height="6.2" rx="1" fill="#94a3b8" stroke="#334155" stroke-width="1.4"/><rect x="10.5" y="10.2" width="3" height="11" fill="#78350f"/></svg>`,
  flask:`<svg viewBox="0 0 24 24"><path d="M9 3h6M10 3v5l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3" fill="#065f46" stroke="#34d399" stroke-width="1.6"/></svg>`,
  megaphone:`<svg viewBox="0 0 24 24"><polygon points="4,10 17,5 17,19 4,14" fill="#f59e0b" stroke="#fef08a" stroke-width="1.5"/><rect x="7" y="14" width="3" height="6" fill="#78350f"/></svg>`,
  taunt:`<svg viewBox="0 0 24 24"><polygon points="3,4 21,4 21,16 10,16 5,20 6,16 3,16" fill="#7f1d1d" stroke="#f87171" stroke-width="1.5"/><path d="M12 7v4" stroke="#fff" stroke-width="2"/><circle cx="12" cy="13.5" r="1" fill="#fff"/></svg>`,
  box:`<svg viewBox="0 0 24 24"><polygon points="12,3 21,7.5 21,16.5 12,21 3,16.5 3,7.5" fill="#78350f" stroke="#f59e0b" stroke-width="1.5"/><path d="M3 7.5l9 4.5 9-4.5M12 12v9" stroke="#fde68a" stroke-width="1.2" fill="none"/></svg>`,
  check:`<svg viewBox="0 0 24 24"><polyline points="4,13 9,18 20,6" fill="none" stroke="#34d399" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  refresh:`<svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 0 1 13.7-5.7L20 8M20 4v4h-4M20 12a8 8 0 0 1-13.7 5.7L4 16M4 20v-4h4" fill="none" stroke="#cbd5e1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  lock:`<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2" fill="#334155" stroke="#94a3b8" stroke-width="1.6"/><path d="M8 11V7a4 4 0 0 1 8 0v4" fill="none" stroke="#94a3b8" stroke-width="1.9"/></svg>`,
  gamepad:`<svg viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="10" rx="4" fill="#1e293b" stroke="#c77dff" stroke-width="1.6"/><path d="M8 10v4M6 12h4" stroke="#e9d5ff" stroke-width="1.8"/><circle cx="15.5" cy="11" r="1.1" fill="#ff384c"/><circle cx="17.5" cy="13" r="1.1" fill="#38bdf8"/></svg>`,
  coin:`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.2" fill="#b45309" stroke="#fde047" stroke-width="1.8"/><polygon points="12,5.8 15.2,12 12,18.2 8.8,12" fill="#fef08a"/></svg>`,
  shop:`<svg viewBox="0 0 24 24"><path d="M4 9l1.5-5h13L20 9v2a2 2 0 0 1-4 0 2 2 0 0 1-4 0 2 2 0 0 1-4 0 2 2 0 0 1-4 0V9z" fill="#92400e" stroke="#fbbf24" stroke-width="1.5"/><rect x="5" y="13" width="14" height="7" fill="#1e293b" stroke="#fbbf24" stroke-width="1.4"/></svg>`,
  trash:`<svg viewBox="0 0 24 24"><path d="M4 7h16M9 4h6M7 7l1 13h8l1-13" fill="none" stroke="#f87171" stroke-width="1.9" stroke-linecap="round"/></svg>`,
  mirror:`<svg viewBox="0 0 24 24"><polygon points="6,4 18,4 20,12 18,20 6,20 4,12" fill="#3b0764" stroke="#e9d5ff" stroke-width="1.7"/><line x1="8" y1="8" x2="15" y2="15" stroke="#fde047" stroke-width="1.9"/></svg>`,
  backpack:`<svg viewBox="0 0 24 24"><path d="M7 7a5 5 0 0 1 10 0v1h1a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h1V7zm2 0v1h6V7a3 3 0 0 0-6 0z" fill="#1e293b" stroke="#38bdf8" stroke-width="1.6"/><rect x="8" y="13" width="8" height="5" fill="#0f172a" stroke="#bae6fd" stroke-width="1.2"/></svg>`,
  void:`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.2" fill="#090612" stroke="#c77dff" stroke-width="1.9"/><circle cx="12" cy="12" r="4.2" fill="#7e22ce" stroke="#fde047" stroke-width="1.3"/></svg>`
};
function vi(k,sz=15){return `<span class="vi" style="width:${sz}px;height:${sz}px;">${VICON[k]||VICON.star}</span>`}

/* PLANOS DE FUNDO EXCLUSIVOS POR CAPITULO (0 = MENU, 1 = CAP 1, 2 = CAP 2, 3 = CAP 3) */
function renderArenaBackground(chapter=0){
  const svg=document.getElementById('vector-arena-bg');
  if(!svg)return;
  const ch=Number(chapter||0);
  if(ch===1){
    // CAPITULO 1: PORTAO SUL & MATADOURO EXTERNO (Correntes, ganchos, pilares de ferro, holofotes rubros)
    svg.innerHTML=`
      <defs>
        <linearGradient id="c1Steel" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#2e1b22" stop-opacity=".88"/><stop offset="100%" stop-color="#070508" stop-opacity=".98"/></linearGradient>
        <linearGradient id="c1Beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ff384c" stop-opacity=".22"/><stop offset="100%" stop-color="#000" stop-opacity="0"/></linearGradient>
        <pattern id="c1Haz" width="36" height="20" patternUnits="userSpaceOnUse" patternTransform="skewX(-30)"><rect width="18" height="20" fill="#dc2626" opacity=".28"/><rect x="18" width="18" height="20" fill="#09090b" opacity=".75"/></pattern>
      </defs>
      <polygon points="340,94 180,680 520,680" fill="url(#c1Beam)"/><polygon points="1260,94 1080,680 1420,680" fill="url(#c1Beam)"/>
      <rect x="120" y="210" width="1360" height="18" fill="#171116" opacity=".82"/>
      <g stroke="#472833" stroke-width="3" opacity=".55"><line x1="280" y1="94" x2="280" y2="210"/><line x1="560" y1="94" x2="560" y2="210"/><line x1="1040" y1="94" x2="1040" y2="210"/><line x1="1320" y1="94" x2="1320" y2="210"/></g>
      <!-- Fenda cosmica rubra/violeta ao fundo -->
      <path d="M880 35 L960 175 L905 285 L990 420 L925 565 L965 650" fill="none" stroke="#c084fc" stroke-width="14" opacity=".12"/>
      <path d="M880 35 L960 175 L905 285 L990 420 L925 565 L965 650" fill="none" stroke="#ff384c" stroke-width="4" opacity=".32"/>
      <path d="M880 35 L960 175 L905 285 L990 420 L925 565 L965 650" fill="none" stroke="#fff" stroke-width="1.2" opacity=".45"/>
      <!-- Pilares enferrujados -->
      <rect x="46" y="0" width="84" height="900" fill="url(#c1Steel)"/><line x1="120" y1="0" x2="120" y2="900" stroke="#991b1b" stroke-width="2" opacity=".55"/>
      <rect x="1470" y="0" width="84" height="900" fill="url(#c1Steel)"/><line x1="1480" y1="0" x2="1480" y2="900" stroke="#991b1b" stroke-width="2" opacity=".55"/>
      <!-- Correntes e ganchos de acougue -->
      <g stroke="#64748b" stroke-width="2.6" fill="none" opacity=".48">
        <path d="M235 94 V270 C235 292, 215 295, 212 278"/><path d="M475 94 V230 C475 250, 495 254, 498 238"/>
        <path d="M1135 94 V255 C1135 276, 1116 280, 1112 262"/><path d="M1375 94 V295 C1375 316, 1396 320, 1398 302"/>
      </g>
      <polygon points="0,0 1600,0 1600,56 1504,96 96,96 0,56" fill="#120a0d" opacity=".92"/>
      <polygon points="0,680 1600,680 1600,900 0,900" fill="#080507" opacity=".92"/>
      <rect x="0" y="680" width="1600" height="14" fill="url(#c1Haz)"/>
      <path d="M420 755 Q490 732 560 758 Q495 782 420 755 Z" fill="#991b1b" opacity=".4"/>
      <path d="M1040 736 Q1135 712 1210 744 Q1125 772 1040 736 Z" fill="#dc2626" opacity=".32"/>
    `;
  }else if(ch===2){
    // CAPITULO 2: ARQUIVO CENTRAL — SETOR 9 (Monolitos de dados, LEDs cianos, lasers, portas blindadas)
    svg.innerHTML=`
      <defs>
        <linearGradient id="c2Wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0d2236" stop-opacity=".9"/><stop offset="100%" stop-color="#04080f" stop-opacity=".98"/></linearGradient>
        <linearGradient id="c2Beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#38bdf8" stop-opacity=".22"/><stop offset="100%" stop-color="#000" stop-opacity="0"/></linearGradient>
        <pattern id="c2Grid" width="60" height="60" patternUnits="userSpaceOnUse"><path d="M60 0 L0 0 0 60" fill="none" stroke="#38bdf8" stroke-width=".7" opacity=".12"/></pattern>
      </defs>
      <rect width="1600" height="680" fill="url(#c2Grid)"/>
      <!-- Monolitos de Arquivos e Servidores -->
      <g fill="url(#c2Wall)" stroke="#1e4d6b" stroke-width="2">
        <rect x="190" y="96" width="160" height="584"/><rect x="400" y="96" width="160" height="584"/>
        <rect x="1040" y="96" width="160" height="584"/><rect x="1250" y="96" width="160" height="584"/>
      </g>
      <!-- Cofre Central Setor 9 -->
      <polygon points="620,120 980,120 980,680 620,680" fill="#081320" stroke="#0ea5e9" stroke-width="2.5" opacity=".88"/>
      <circle cx="800" cy="360" r="115" fill="none" stroke="#38bdf8" stroke-width="3" opacity=".35"/>
      <circle cx="800" cy="360" r="78" fill="none" stroke="#7dd3fc" stroke-width="2" stroke-dasharray="14 8" opacity=".45"/>
      <line x1="800" y1="120" x2="800" y2="680" stroke="#0284c7" stroke-width="2" opacity=".35"/>
      <!-- LEDs de servidores e lasers de seguranca -->
      <g fill="#38bdf8" opacity=".65">
        <rect x="215" y="160" width="24" height="5"/><rect x="255" y="160" width="55" height="5"/>
        <rect x="215" y="210" width="75" height="5"/><rect x="425" y="190" width="60" height="5"/>
        <rect x="1065" y="175" width="70" height="5"/><rect x="1275" y="220" width="80" height="5"/>
      </g>
      <line x1="140" y1="190" x2="620" y2="410" stroke="#ff384c" stroke-width="1.6" opacity=".42"/>
      <line x1="1460" y1="190" x2="980" y2="410" stroke="#ff384c" stroke-width="1.6" opacity=".42"/>
      <polygon points="350,96 220,680 480,680" fill="url(#c2Beam)" opacity=".55"/>
      <polygon points="1250,96 1120,680 1380,680" fill="url(#c2Beam)" opacity=".55"/>
      <!-- Pilares metalicos azuis -->
      <rect x="44" y="0" width="82" height="900" fill="#0b1726" stroke="#0284c7" stroke-width="2"/>
      <rect x="1474" y="0" width="82" height="900" fill="#0b1726" stroke="#0284c7" stroke-width="2"/>
      <polygon points="0,0 1600,0 1600,56 1504,96 96,96 0,56" fill="#07111d"/>
      <polygon points="0,680 1600,680 1600,900 0,900" fill="#040810" opacity=".94"/>
      <line x1="0" y1="680" x2="1600" y2="680" stroke="#38bdf8" stroke-width="3" opacity=".7"/>
    `;
  }else if(ch===3){
    // CAPITULO 3: PROJETO NEXUS — A ORIGEM (Capsulas de estase, cabos neurais, singularidade purpura)
    svg.innerHTML=`
      <defs>
        <radialGradient id="c3Core" cx="50%" cy="44%" r="48%"><stop offset="0%" stop-color="#e879f9" stop-opacity=".34"/><stop offset="45%" stop-color="#7e22ce" stop-opacity=".22"/><stop offset="100%" stop-color="#05020a" stop-opacity="0"/></radialGradient>
        <linearGradient id="c3Tank" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#581c87" stop-opacity=".42"/><stop offset="100%" stop-color="#1e1036" stop-opacity=".75"/></linearGradient>
      </defs>
      <rect width="1600" height="680" fill="url(#c3Core)"/>
      <!-- Singularidade central NEXUS -->
      <circle cx="800" cy="310" r="190" fill="none" stroke="#c084fc" stroke-width="3" opacity=".32"/>
      <circle cx="800" cy="310" r="140" fill="none" stroke="#f0abfc" stroke-width="2" stroke-dasharray="18 10" opacity=".48"/>
      <circle cx="800" cy="310" r="70" fill="#3b0764" stroke="#e9d5ff" stroke-width="2.5" opacity=".55"/>
      <!-- Capsulas de Estase Biologica -->
      <g>
        <rect x="240" y="130" width="120" height="490" rx="18" fill="url(#c3Tank)" stroke="#a855f7" stroke-width="2.5"/>
        <rect x="430" y="170" width="110" height="450" rx="18" fill="url(#c3Tank)" stroke="#9333ea" stroke-width="2"/>
        <rect x="1060" y="170" width="110" height="450" rx="18" fill="url(#c3Tank)" stroke="#9333ea" stroke-width="2"/>
        <rect x="1240" y="130" width="120" height="490" rx="18" fill="url(#c3Tank)" stroke="#a855f7" stroke-width="2.5"/>
        <!-- Rachadura em uma das capsulas -->
        <path d="M270 260 L310 315 L285 370 L330 430" fill="none" stroke="#fde047" stroke-width="2.5" opacity=".65"/>
      </g>
      <!-- Cabos neurais suspensos -->
      <g fill="none" stroke="#a855f7" stroke-width="3" opacity=".42">
        <path d="M120 96 C260 220, 460 120, 800 240"/><path d="M1480 96 C1340 220, 1140 120, 800 240"/>
        <path d="M180 680 C420 560, 620 620, 800 440"/><path d="M1420 680 C1180 560, 980 620, 800 440"/>
      </g>
      <rect x="44" y="0" width="80" height="900" fill="#130921" stroke="#7e22ce" stroke-width="2"/>
      <rect x="1476" y="0" width="80" height="900" fill="#130921" stroke="#7e22ce" stroke-width="2"/>
      <polygon points="0,0 1600,0 1600,56 1504,96 96,96 0,56" fill="#0d0517"/>
      <polygon points="0,680 1600,680 1600,900 0,900" fill="#07030d" opacity=".95"/>
      <line x1="0" y1="680" x2="1600" y2="680" stroke="#c084fc" stroke-width="3" opacity=".7"/>
    `;
  }else{
    // MENU / HUB PADRAO
    svg.innerHTML=`
      <defs>
        <linearGradient id="bgSteel" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#2a3347" stop-opacity=".8"/><stop offset="100%" stop-color="#05070b" stop-opacity=".98"/></linearGradient>
        <linearGradient id="bgBeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="var(--theme-aura-bright)" stop-opacity=".2"/><stop offset="100%" stop-color="#000" stop-opacity="0"/></linearGradient>
        <pattern id="hazardPat" width="36" height="20" patternUnits="userSpaceOnUse" patternTransform="skewX(-30)"><rect width="18" height="20" fill="#eab308" opacity=".18"/><rect x="18" width="18" height="20" fill="#09090b" opacity=".65"/></pattern>
      </defs>
      <polygon points="360,94 210,680 510,680" fill="url(#bgBeam)" opacity=".5"/>
      <polygon points="1240,94 1080,680 1400,680" fill="url(#bgBeam)" opacity=".45"/>
      <path d="M960 24 L1038 152 L984 260 L1076 382 L1002 512 L1054 630" fill="none" stroke="var(--theme-aura)" stroke-width="16" opacity=".12"/>
      <path d="M960 24 L1038 152 L984 260 L1076 382 L1002 512 L1054 630" fill="none" stroke="var(--theme-aura-bright)" stroke-width="5" opacity=".22"/>
      <path d="M960 24 L1038 152 L984 260 L1076 382 L1002 512 L1054 630" fill="none" stroke="#fff" stroke-width="1.3" opacity=".42"/>
      <rect x="48" y="0" width="76" height="900" fill="url(#bgSteel)" opacity=".68"/>
      <rect x="1476" y="0" width="76" height="900" fill="url(#bgSteel)" opacity=".68"/>
      <polygon points="0,0 1600,0 1600,58 1506,96 94,96 0,58" fill="#0d1018" opacity=".9"/>
      <polygon points="0,680 1600,680 1600,900 0,900" fill="#07090e" opacity=".9"/>
      <rect x="0" y="680" width="1600" height="14" fill="url(#hazardPat)"/>
      <line x1="0" y1="680" x2="1600" y2="680" stroke="#64748b" stroke-width="2.5"/>
    `;
  }
}

function getSceneSVG(kind){
  if(kind==='depot')return `<svg viewBox="0 0 440 120"><defs><linearGradient id="sc-dep-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#111622"/><stop offset="100%" stop-color="#07090d"/></linearGradient></defs><rect width="440" height="120" fill="url(#sc-dep-bg)"/><rect x="0" y="94" width="440" height="26" fill="#151b26"/><line x1="0" y1="94" x2="440" y2="94" stroke="#475569" stroke-width="2"/><rect x="42" y="40" width="80" height="54" fill="#451a03" stroke="#f59e0b" stroke-width="2"/><line x1="42" y1="56" x2="122" y2="56" stroke="#fbbf24" stroke-width="1.5"/><line x1="42" y1="74" x2="122" y2="74" stroke="#fbbf24" stroke-width="1" opacity=".5"/><polygon points="175,94 265,94 248,62 192,62" fill="#334155" stroke="#94a3b8" stroke-width="2"/><rect x="190" y="46" width="60" height="16" fill="#475569"/><polygon points="210,16 244,16 238,46 210,46" fill="#f1f5f9" stroke="#dc2626" stroke-width="1.8"/><circle cx="352" cy="54" r="28" fill="#1e293b" stroke="#10b981" stroke-width="2.2"/><path d="M340 54h24M352 42v24" stroke="#34d399" stroke-width="5" stroke-linecap="round"/></svg>`;
  if(kind==='darkroom')return `<svg viewBox="0 0 440 120"><rect width="440" height="120" fill="#070509"/><polygon points="220,0 128,120 312,120" fill="#dc2626" opacity=".16"/><line x1="220" y1="0" x2="220" y2="24" stroke="#94a3b8" stroke-width="2"/><polygon points="206,24 234,24 227,35 213,35" fill="#334155" stroke="#64748b" stroke-width="1.2"/><circle cx="220" cy="58" r="16" fill="#e2c2ab"/><rect x="196" y="76" width="48" height="44" fill="#1f2937"/><line x1="184" y1="88" x2="256" y2="96" stroke="#94a3b8" stroke-width="3"/><path d="M270 40 L314 20 L306 54 Z" fill="#f1f5f9" stroke="#dc2626" stroke-width="2"/></svg>`;
  if(kind==='secret')return `<svg viewBox="0 0 440 120"><rect width="440" height="120" fill="#090412"/><circle cx="220" cy="60" r="56" fill="#7e22ce" opacity=".34"/><circle cx="220" cy="60" r="36" fill="none" stroke="#fde047" stroke-width="2" stroke-dasharray="6 4"/><circle cx="220" cy="60" r="22" fill="none" stroke="#c77dff" stroke-width="1.5"/><path d="M85 95 L355 25" stroke="#c77dff" stroke-width="3.8"/><path d="M115 20 L325 100" stroke="#ff384c" stroke-width="2.8"/></svg>`;
  if(kind==='nexus')return `<svg viewBox="0 0 440 120"><rect width="440" height="120" fill="#0c0618"/><circle cx="220" cy="60" r="58" fill="#9333ea" opacity=".28"/><circle cx="220" cy="60" r="38" fill="none" stroke="#c77dff" stroke-width="2.2"/><rect x="196" y="12" width="48" height="96" rx="6" fill="#1e1036" stroke="#e9d5ff" stroke-width="2"/><circle cx="220" cy="60" r="10" fill="#c084fc"/><path d="M115 92 L325 28" stroke="#f0abfc" stroke-width="3" stroke-dasharray="8 4"/></svg>`;
  return `<svg viewBox="0 0 440 120"><rect width="440" height="120" fill="#0a0c12"/><circle cx="220" cy="60" r="54" fill="#9d4edd" opacity=".18"/><circle cx="220" cy="60" r="38" fill="none" stroke="#c77dff" stroke-width="1.8" stroke-dasharray="6 4"/><path d="M116 90 L324 30" stroke="#ff2a44" stroke-width="4"/><polygon points="203,20 237,20 237,78 203,88" fill="#f1f5f9" stroke="#334155" stroke-width="2" transform="rotate(-18 220 55)"/><path d="M205 34 L233 54 L203 72 Z" fill="#dc2626" transform="rotate(-18 220 55)"/></svg>`;
}

/* PROTAGONISTA DA TELA INICIAL — EXPRESSÃO SÓBRIA, ROSTO LIMPO */
function getButcherHeroMenuSVG(){
  return `<svg viewBox="0 0 440 500" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="heroAuraGlow" cx="48%" cy="46%" r="52%">
        <stop offset="0%" stop-color="#9333ea" stop-opacity=".55"/>
        <stop offset="48%" stop-color="#dc2626" stop-opacity=".22"/>
        <stop offset="100%" stop-color="#000" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="nebRibbon1" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#2e1065" stop-opacity=".92"/>
        <stop offset="42%" stop-color="#7e22ce" stop-opacity=".95"/>
        <stop offset="72%" stop-color="#c084fc" stop-opacity=".92"/>
        <stop offset="100%" stop-color="#4c1d95" stop-opacity=".85"/>
      </linearGradient>
      <linearGradient id="nebRibbon2" x1="100%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#1e1b4b" stop-opacity=".9"/>
        <stop offset="45%" stop-color="#9333ea" stop-opacity=".95"/>
        <stop offset="78%" stop-color="#e879f9" stop-opacity=".9"/>
        <stop offset="100%" stop-color="#3b0764" stop-opacity=".85"/>
      </linearGradient>
      <radialGradient id="galaxyCore" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#ffffff" stop-opacity=".98"/>
        <stop offset="30%" stop-color="#e9d5ff" stop-opacity=".88"/>
        <stop offset="65%" stop-color="#7e22ce" stop-opacity=".45"/>
        <stop offset="100%" stop-color="#1e1b4b" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="cleaverSteel" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="28%" stop-color="#e2e8f0"/>
        <stop offset="56%" stop-color="#94a3b8"/>
        <stop offset="82%" stop-color="#cbd5e1"/>
        <stop offset="100%" stop-color="#475569"/>
      </linearGradient>
      <linearGradient id="cleaverEdge" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#f8fafc"/>
        <stop offset="60%" stop-color="#ffffff"/>
        <stop offset="100%" stop-color="#94a3b8"/>
      </linearGradient>
      <linearGradient id="skinTone" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#cfb4c7"/>
        <stop offset="55%" stop-color="#dfc3d1"/>
        <stop offset="100%" stop-color="#a8809b"/>
      </linearGradient>
      <linearGradient id="jacketDark" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#292136"/>
        <stop offset="55%" stop-color="#16141d"/>
        <stop offset="100%" stop-color="#0b0b10"/>
      </linearGradient>
      <linearGradient id="bandageGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#f5eff8"/>
        <stop offset="60%" stop-color="#d6c8dc"/>
        <stop offset="100%" stop-color="#8b7a96"/>
      </linearGradient>
    </defs>

    <circle cx="235" cy="235" r="205" fill="url(#heroAuraGlow)"/>

    <path d="M12 155 C62 48, 178 -4, 298 18 C396 36, 434 118, 412 198 C396 254, 344 268, 326 244 C362 246, 396 200, 392 135 C386 64, 304 20, 214 28 C126 36, 56 96, 18 175 Z" fill="url(#nebRibbon1)" stroke="#e9d5ff" stroke-width="1.2" opacity=".92"/>
    <ellipse cx="76" cy="96" rx="22" ry="10" transform="rotate(-38 76 96)" fill="url(#galaxyCore)" opacity=".85"/>

    <g id="hero-hair-back">
      <path d="M174 88 C154 66, 146 38, 176 28 C170 16, 186 8, 196 24 C210 12, 228 16, 226 28 C246 22, 260 40, 242 54 C258 56, 256 76, 236 80 L238 98 L178 96 Z" fill="#090a0f" stroke="#2e1d3d" stroke-width="1.6"/>
      <path d="M168 58 C144 50, 144 36, 162 42 C154 28, 170 22, 182 34" fill="none" stroke="#1e1b29" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M226 42 C244 30, 256 44, 244 58" fill="none" stroke="#a855f7" stroke-width="1.2" opacity=".55"/>
    </g>

    <g id="hero-body">
      <path d="M52 500 L38 408 L112 365 L278 368 L352 438 L376 500 Z" fill="#13131b" stroke="#2e273d" stroke-width="2"/>
      <polygon points="88,432 146,422 152,478 96,488" fill="#181822" stroke="#3b314d" stroke-width="1.6"/>
      <path d="M90 434 L146 424 L146 440 L92 450 Z" fill="#231f30" stroke="#4c3d66" stroke-width="1.3"/>
      <path d="M160 405 L240 465 M185 390 L265 445 M280 412 L334 472" stroke="#2b2638" stroke-width="2" opacity=".7"/>
      <path d="M28 362 L62 292 L124 222 L212 184 L322 174 L410 105 L438 148 L416 206 L312 298 L272 384 L120 398 L44 388 Z" fill="url(#jacketDark)" stroke="#4c3363" stroke-width="2"/>
      <g stroke="#3e2d52" stroke-width="1.8" fill="none" opacity=".82">
        <path d="M62 325 C115 292, 165 270, 218 258"/>
        <path d="M74 350 C130 318, 190 296, 250 286"/>
        <path d="M135 232 C175 240, 212 225, 252 212"/>
        <path d="M286 248 C326 226, 366 198, 405 154"/>
        <path d="M298 272 C336 250, 375 222, 412 178"/>
        <path d="M118 275 L154 345 M144 266 L178 338 M172 256 L202 328"/>
      </g>
      <polygon points="212,188 265,204 294,232 256,244 204,218" fill="#1e1829" stroke="#6b4b8a" stroke-width="1.8"/>
      <circle cx="272" cy="216" r="3.4" fill="#94a3b8" stroke="#1e293b" stroke-width="1"/>
      <circle cx="242" cy="306" r="3.2" fill="#64748b" stroke="#0f172a" stroke-width="1"/>
      <circle cx="232" cy="342" r="3.2" fill="#64748b" stroke="#0f172a" stroke-width="1"/>
      <path d="M28 362 L62 292 L124 222 L208 184" fill="none" stroke="#c084fc" stroke-width="1.8" opacity=".65"/>
    </g>

    <!-- ROSTO VETORIAL LIMPO -->
    <g id="hero-face">
      <path d="M214 142 L316 128 L314 196 L284 228 L244 218 L218 186 Z" fill="url(#skinTone)" stroke="#1f1624" stroke-width="1.8"/>
      <!-- Rosto limpo: sem olheiras ou rugas -->
      <path d="M214 142 L316 128 L315 178 L220 182 Z" fill="#180d1e" opacity=".48"/>

      <!-- Orelha -->
      <path d="M196 162 C188 164, 188 184, 200 188 L216 184 L214 162 Z" fill="#c29eb2" stroke="#221729" stroke-width="1.5"/>

      <!-- Sobrancelhas ferozes em V + veia de raiva -->
      <path d="M232 152 L272 162" stroke="#09070d" stroke-width="4" stroke-linecap="round"/>
      <path d="M281 160 L313 145" stroke="#09070d" stroke-width="3.8" stroke-linecap="round"/>

      <!-- Olhos penetrantes e assassinos -->
      <polygon points="236,158 268,164 263,172 240,168" fill="#ffffff" stroke="#090a0f" stroke-width="1.5"/>
      <circle cx="256" cy="166" r="3.4" fill="#14040a"/>
      <circle cx="256" cy="166" r="1.5" fill="#ff1e38"/>
      <polygon points="284,158 310,150 307,159 287,164" fill="#ffffff" stroke="#090a0f" stroke-width="1.5"/>
      <circle cx="298" cy="157" r="3.1" fill="#14040a"/>
      <circle cx="298" cy="157" r="1.4" fill="#ff1e38"/>

      <!-- Nariz discreto e boca representada por um único traço -->
      <path d="M276 165 L284 185 L277 188" fill="none" stroke="#361c30" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M266 207 Q280 209 294 206" fill="none" stroke="#241421" stroke-width="2.2" stroke-linecap="round"/>

      <!-- Franja pontiaguda cobrindo o topo do rosto -->
      <path d="M180 124 C194 94, 240 80, 294 94 C318 102, 330 122, 326 154 L314 138 L312 160 L298 140 L292 165 L278 142 L266 171 L256 144 L238 169 L232 144 L216 172 L210 144 L196 168 Z" fill="#090a0f" stroke="#2d203d" stroke-width="1.5"/>
    </g>

    <g id="hero-cleaver" transform="rotate(-24 225 130)">
      <rect x="236" y="114" width="128" height="22" rx="4" fill="#1c1518" stroke="#090a0f" stroke-width="2"/>
      <circle cx="348" cy="125" r="3.2" fill="#94a3b8"/>
      <polygon points="62,92 238,94 238,166 56,158" fill="url(#cleaverSteel)" stroke="#1e293b" stroke-width="2.6"/>
      <polygon points="58,144 238,150 238,166 56,158" fill="url(#cleaverEdge)"/>
      <line x1="62" y1="143" x2="237" y2="149" stroke="#64748b" stroke-width="1.4"/>
      <polygon points="105,94 145,94 112,160 72,158" fill="#ffffff" opacity=".46"/>
      <polygon points="168,94 186,94 156,162 138,161" fill="#ffffff" opacity=".28"/>
      <path d="M180 96 L236 122 L212 162 L195 162 Z" fill="#dc2626" opacity=".2"/>
      <circle cx="78" cy="144" r="6.2" fill="#110814" stroke="#334155" stroke-width="2"/>
      <circle cx="78" cy="144" r="3" fill="#991b1b" opacity=".82"/>
    </g>

    <g id="hero-bandaged-hands">
      <path d="M312 198 L314 118 L354 112 L352 194 Z" fill="url(#bandageGrad)" stroke="#1e1624" stroke-width="2"/>
      <g stroke="#4b3d59" stroke-width="1.3" opacity=".82">
        <line x1="313" y1="132" x2="353" y2="126"/><line x1="313" y1="145" x2="353" y2="139"/>
        <line x1="313" y1="158" x2="353" y2="152"/><line x1="314" y1="171" x2="352" y2="165"/>
        <line x1="314" y1="184" x2="352" y2="178"/>
      </g>
      <path d="M254 102 C250 86, 266 78, 282 82 L302 80 L306 116 L266 122 Z" fill="url(#bandageGrad)" stroke="#1e1624" stroke-width="1.8"/>
      <path d="M262 84 L268 118 M275 81 L282 117 M288 80 L294 116" stroke="#3e2d4d" stroke-width="1.5"/>
      <path d="M294 84 C298 68, 326 62, 344 74 L358 104 L322 118 L296 108 Z" fill="url(#bandageGrad)" stroke="#1e1624" stroke-width="1.8"/>
      <path d="M308 70 L318 112 M322 68 L334 110 M336 72 L348 106" stroke="#3e2d4d" stroke-width="1.5"/>
      <path d="M260 118 L244 152 L258 158 L272 122 Z" fill="#e9dfee" stroke="#2d2138" stroke-width="1.4"/>
      <path d="M312 184 L290 212 L302 218 L324 192 Z" fill="#d4c4dc" stroke="#2d2138" stroke-width="1.4"/>
    </g>

    <g id="hero-cosmic-front">
      <path d="M206 146 C188 88, 212 28, 286 2 C348 -14, 396 32, 384 102 C376 146, 338 190, 294 218 C328 186, 362 138, 366 96 C372 44, 332 14, 284 22 C232 32, 206 84, 224 142 Z" fill="url(#nebRibbon2)" stroke="#f5d0fe" stroke-width="1.2" opacity=".9"/>
      <path d="M62 204 C12 210, -4 268, 42 308 C92 350, 178 352, 258 342 C188 338, 114 328, 72 292 C36 260, 44 224, 72 216 Z" fill="url(#nebRibbon2)" stroke="#e9d5ff" stroke-width="1.2" opacity=".95"/>
      <ellipse cx="64" cy="288" rx="34" ry="15" transform="rotate(24 64 288)" fill="url(#galaxyCore)" opacity=".92"/>
      <path d="M24 388 C108 424, 240 412, 342 362 C364 388, 348 426, 292 436 C322 420, 332 396, 322 384 C232 426, 102 438, 12 402 Z" fill="url(#nebRibbon1)" stroke="#f0abfc" stroke-width="1.2" opacity=".94"/>
      <ellipse cx="304" cy="408" rx="26" ry="12" transform="rotate(-14 304 408)" fill="url(#galaxyCore)" opacity=".88"/>
      <g fill="#ffffff">
        <circle cx="54" cy="282" r="2.2"/><circle cx="76" cy="294" r="1.6"/><circle cx="112" cy="318" r="1.8"/>
        <circle cx="148" cy="332" r="1.3"/><circle cx="298" cy="406" r="2.1"/><circle cx="210" cy="410" r="1.5"/>
        <circle cx="132" cy="416" r="1.7"/><circle cx="232" cy="44" r="2"/><circle cx="348" cy="52" r="1.8"/>
        <circle cx="366" cy="112" r="1.5"/><circle cx="88" cy="84" r="1.9"/><circle cx="170" cy="26" r="1.4"/>
      </g>
      <g fill="#7dd3fc" opacity=".85">
        <circle cx="42" cy="266" r="1.5"/><circle cx="96" cy="306" r="1.4"/><circle cx="322" cy="396" r="1.6"/>
        <circle cx="256" cy="32" r="1.5"/><circle cx="378" cy="88" r="1.4"/><circle cx="118" cy="64" r="1.6"/>
      </g>
    </g>
  </svg>`;
}

function renderMenuHero(theme='noir'){
  const hero=document.getElementById('menu-butcher-hero');
  if(!hero)return;
  const artChoice=(typeof settings!=='undefined'&&settings.heroArt)||'vector';
  if(artChoice==='image'){
    hero.innerHTML=`<img src="imagens/BAURA.png" alt="Baura Butcher" class="menu-hero-png" id="menu-hero-png-el">`;
    const img=document.getElementById('menu-hero-png-el');
    if(img)img.onerror=()=>{hero.innerHTML=getButcherHeroMenuSVG()};
  }else hero.innerHTML=getButcherHeroMenuSVG();
}

/* RETRATO DE COMBATE DO PROTAGONISTA */
function getButcherSVG(rage=false,bar=false){
  const eyeCol=rage?'#ff1e38':'#ffffff',pupilCol=rage?'#fff':'#14040a';
  const eyeGlow=rage?'filter:drop-shadow(0 0 8px #ff1e38)':'';
  const auraGlow=bar?'rgba(192,132,252,.52)':(rage?'rgba(220,38,38,.52)':'rgba(147,51,234,.22)');
  return `<svg viewBox="0 0 120 120">
    <defs>
      <radialGradient id="cb-p-aura" cx="50%" cy="48%" r="52%"><stop offset="0%" stop-color="${auraGlow}"/><stop offset="100%" stop-color="#000" stop-opacity="0"/></radialGradient>
      <linearGradient id="cb-p-steel" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="55%" stop-color="#cbd5e1"/><stop offset="100%" stop-color="#475569"/></linearGradient>
    </defs>
    <rect width="120" height="120" fill="#090b12"/>
    <path d="M0 100 L120 82 L120 120 L0 120 Z" fill="#121520"/>
    <circle cx="60" cy="56" r="54" fill="url(#cb-p-aura)"/>
    ${bar?`<path d="M8 82 C4 34, 48 6, 98 16 C116 32, 112 78, 92 102" fill="none" stroke="#c084fc" stroke-width="4" opacity=".65"/><circle cx="22" cy="34" r="2" fill="#fff"/><circle cx="98" cy="30" r="1.8" fill="#e9d5ff"/>`:''}
    <path d="M40 28 C34 14, 46 6, 56 14 C64 6, 78 12, 76 26 L70 36 L44 34 Z" fill="#090a0f" stroke="#2e213b" stroke-width="1.4"/>
    <path d="M8 120 L20 82 L46 72 L74 72 L100 82 L112 120 Z" fill="#181724" stroke="#5b4375" stroke-width="1.8"/>
    <polygon points="42,74 60,96 78,74 68,108 60,115 52,108" fill="#0d0d14" stroke="#475569" stroke-width="1.2"/>
    <g transform="rotate(-18 86 50)">
      <rect x="86" y="16" width="22" height="58" rx="2" fill="url(#cb-p-steel)" stroke="#1e293b" stroke-width="1.8"/>
      <polygon points="88,20 98,20 90,70 86,70" fill="#fff" opacity=".45"/>
      <circle cx="101" cy="23" r="2.6" fill="#0f172a"/>
      <path d="M86 24 L104 38 L86 52 Z" fill="#dc2626" opacity=".88"/>
      <rect x="93" y="74" width="7" height="20" fill="#1c1518"/>
      <rect x="88" y="68" width="16" height="16" rx="3" fill="#e9dfee" stroke="#2d2138" stroke-width="1.4"/>
      <line x1="88" y1="74" x2="104" y2="73" stroke="#5b4375" stroke-width="1.2"/>
      <line x1="88" y1="79" x2="104" y2="78" stroke="#5b4375" stroke-width="1.2"/>
    </g>
    <path d="M39 32 L79 32 L77 67 L60 76 L43 67 Z" fill="#d9becd" stroke="#1c1522" stroke-width="1.5"/>
    <path d="M39 32 L79 32 L78 53 L40 53 Z" fill="#160c1c" opacity=".72"/>
    <!-- Olheiras sombrias -->
    <path d="M43 52 Q50 59 56 53" fill="#231029" stroke="#120817" stroke-width="1.2"/>
    <path d="M64 53 Q70 59 76 52" fill="#231029" stroke="#120817" stroke-width="1.2"/>
    <path d="M34 45 L38 22 L52 16 L66 17 L80 22 L84 46 L74 36 L68 48 L60 35 L52 48 L45 36 Z" fill="#090a0f" stroke="#291d36" stroke-width="1.4"/>
    <path d="M43 44 L56 48 M64 48 L77 44" stroke="#09070d" stroke-width="2" stroke-linecap="round"/>
    <g style="${eyeGlow}">
      <polygon points="44,47 56,49 54,54 45,52" fill="${eyeCol}" stroke="#090a0f" stroke-width="1"/>
      <circle cx="51" cy="50.5" r="1.8" fill="${pupilCol}"/>
      <polygon points="75,47 63,49 65,54 74,52" fill="${eyeCol}" stroke="#090a0f" stroke-width="1"/>
      <circle cx="68" cy="50.5" r="1.8" fill="${pupilCol}"/>
    </g>
    <path d="M52 65 Q60 61 68 65" stroke="#1f0f19" stroke-width="2" fill="none" stroke-linecap="round"/>
  </svg>`;
}

/* 26 INIMIGOS DETALHADOS COM SILHUETAS ORGANICAS, SOMBRAS & EQUIPAMENTOS */
function getEnemySVG(kind){
  const s={
    patrol:`
      <defs>
        <linearGradient id="ep-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#17243b"/><stop offset="100%" stop-color="#060910"/></linearGradient>
        <linearGradient id="ep-arm" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#475569"/><stop offset="100%" stop-color="#18202c"/></linearGradient>
        <linearGradient id="ep-vis" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#0284c7"/><stop offset="50%" stop-color="#7dd3fc"/><stop offset="100%" stop-color="#0369a1"/></linearGradient>
      </defs>
      <rect width="120" height="120" fill="url(#ep-bg)"/>
      <circle cx="24" cy="22" r="28" fill="#38bdf8" opacity=".14"/>
      <path d="M8 120 C12 90, 20 76, 38 72 L82 72 C98 76, 108 90, 112 120 Z" fill="url(#ep-arm)" stroke="#64748b" stroke-width="1.8"/>
      <!-- Colete balistico + ombros + correias -->
      <path d="M24 78 L40 72 L60 94 L80 72 L96 78 L88 120 L32 120 Z" fill="#1e293b" stroke="#475569" stroke-width="1.5"/>
      <path d="M40 74 L44 118 M80 74 L76 118" stroke="#0f172a" stroke-width="3"/>
      <rect x="44" y="88" width="32" height="18" rx="2" fill="#0f172a" stroke="#38bdf8" stroke-width="1"/>
      <line x1="48" y1="94" x2="72" y2="94" stroke="#64748b" stroke-width="1.5"/>
      <!-- Pescoço e capacete tatico de choque -->
      <rect x="49" y="62" width="22" height="14" fill="#1e293b"/>
      <path d="M36 42 C34 18, 46 12, 60 12 C74 12, 86 18, 84 42 L80 62 L60 70 L40 62 Z" fill="#273244" stroke="#94a3b8" stroke-width="1.8"/>
      <path d="M35 34 Q60 22 85 34" fill="none" stroke="#64748b" stroke-width="2"/>
      <!-- Visor blindado + respirador -->
      <polygon points="41,38 79,38 75,49 45,49" fill="url(#ep-vis)" stroke="#e0f2fe" stroke-width="1.2"/>
      <polygon points="44,40 56,40 49,47 43,47" fill="#ffffff" opacity=".45"/>
      <path d="M44 53 L60 66 L76 53 L72 64 L60 71 L48 64 Z" fill="#0f172a" stroke="#475569" stroke-width="1.4"/>
      <line x1="53" y1="58" x2="53" y2="66" stroke="#64748b" stroke-width="1.5"/><line x1="60" y1="58" x2="60" y2="68" stroke="#64748b" stroke-width="1.5"/><line x1="67" y1="58" x2="67" y2="66" stroke="#64748b" stroke-width="1.5"/>
      <!-- Bastao de choque eletrificado -->
      <g transform="rotate(8 96 58)">
        <rect x="91" y="20" width="9" height="68" rx="3" fill="#0f172a" stroke="#94a3b8" stroke-width="1.8"/>
        <rect x="88" y="66" width="15" height="5" fill="#38bdf8"/>
        <path d="M89 22 L95 10 L101 22" fill="none" stroke="#7dd3fc" stroke-width="2"/>
        <circle cx="95.5" cy="18" r="7" fill="#38bdf8" opacity=".28"/>
      </g>`,

    shooter:`
      <defs>
        <linearGradient id="es-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#2a150e"/><stop offset="100%" stop-color="#080609"/></linearGradient>
      </defs>
      <rect width="120" height="120" fill="url(#es-bg)"/>
      <circle cx="88" cy="24" r="26" fill="#f97316" opacity=".2"/>
      <path d="M12 120 L26 76 L94 76 L108 120 Z" fill="#231e1c" stroke="#78716c" stroke-width="1.8"/>
      <path d="M36 76 L58 104 L84 76" fill="#181414" stroke="#f97316" stroke-width="1.5"/>
      <path d="M38 64 L40 28 C42 16, 78 16, 80 28 L82 64 L60 72 Z" fill="#1c1917" stroke="#57534e" stroke-width="1.6"/>
      <path d="M44 38 L76 38 L74 62 L60 69 L46 62 Z" fill="#cfa98e"/>
      <path d="M42 52 L78 52 L74 66 L60 72 L46 66 Z" fill="#18181b" stroke="#52525b" stroke-width="1.3"/>
      <!-- Oculo cibernetico + mira laser -->
      <rect x="44" y="40" width="32" height="10" fill="#09090b"/>
      <polygon points="46,43 56,45 53,48 47,47" fill="#e2e8f0"/>
      <circle cx="68" cy="45" r="6" fill="#431407" stroke="#fb923c" stroke-width="1.6"/>
      <circle cx="68" cy="45" r="2.4" fill="#fde047"/>
      <line x1="74" y1="45" x2="120" y2="39" stroke="#f97316" stroke-width="1.5" stroke-dasharray="4 2"/>
      <rect x="48" y="68" width="66" height="13" rx="2" fill="#334155" stroke="#94a3b8" stroke-width="1.5"/>
      <rect x="64" y="81" width="11" height="22" fill="#1e293b"/>
      <rect x="92" y="63" width="16" height="5" fill="#fb923c"/>`,

    brute:`
      <defs>
        <linearGradient id="eb-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#281417"/><stop offset="100%" stop-color="#08070a"/></linearGradient>
      </defs>
      <rect width="120" height="120" fill="url(#eb-bg)"/>
      <path d="M2 120 C6 82, 16 62, 36 60 L84 60 C104 62, 114 82, 118 120 Z" fill="#2b3342" stroke="#94a3b8" stroke-width="2.2"/>
      <path d="M22 66 L36 66 L28 118 M84 66 L98 66 L92 118" fill="none" stroke="#f59e0b" stroke-width="2.4" opacity=".75"/>
      <path d="M34 22 C44 12, 76 12, 86 22 L88 58 L60 68 L32 58 Z" fill="#b48a72" stroke="#1c1917" stroke-width="1.8"/>
      <path d="M31 36 C36 12, 84 12, 89 36 Z" fill="#1f2937" stroke="#64748b" stroke-width="1.6"/>
      <path d="M36 42 H84 L79 66 L60 72 L41 66 Z" fill="#334155" stroke="#94a3b8" stroke-width="1.6"/>
      <polygon points="42,38 56,41 53,45 43,43" fill="#ff384c"/>
      <polygon points="78,38 64,41 67,45 77,43" fill="#ff384c"/>
      <line x1="48" y1="52" x2="48" y2="65" stroke="#0f172a" stroke-width="2"/><line x1="60" y1="52" x2="60" y2="68" stroke="#0f172a" stroke-width="2"/><line x1="72" y1="52" x2="72" y2="65" stroke="#0f172a" stroke-width="2"/>
      <polygon points="94,12 113,17 107,88 92,88" fill="#475569" stroke="#cbd5e1" stroke-width="2"/>
      <polygon points="94,20 84,24 94,28" fill="#e2e8f0"/><polygon points="93,38 84,42 93,46" fill="#e2e8f0"/>
      <polygon points="111,26 119,30 110,34" fill="#e2e8f0"/><polygon points="109,46 118,50 108,54" fill="#e2e8f0"/>`,

    archivist_drone:`
      <defs>
        <radialGradient id="ead-bg" cx="50%" cy="46%" r="54%"><stop offset="0%" stop-color="#0284c7" stop-opacity=".38"/><stop offset="100%" stop-color="#050b14"/></radialGradient>
      </defs>
      <rect width="120" height="120" fill="url(#ead-bg)"/>
      <circle cx="60" cy="56" r="46" fill="none" stroke="#38bdf8" stroke-width="1.2" stroke-dasharray="6 4" opacity=".5"/>
      <ellipse cx="22" cy="30" rx="14" ry="4" fill="#38bdf8" opacity=".4"/><ellipse cx="98" cy="30" rx="14" ry="4" fill="#38bdf8" opacity=".4"/>
      <path d="M24 52 L42 22 L78 22 L96 52 L82 90 L38 90 Z" fill="#1e293b" stroke="#7dd3fc" stroke-width="2.2"/>
      <polygon points="44,28 76,28 86,52 74,80 46,80 34,52" fill="#0f172a" stroke="#38bdf8" stroke-width="1.4"/>
      <circle cx="60" cy="52" r="14" fill="#0369a1" stroke="#bae6fd" stroke-width="2"/>
      <circle cx="60" cy="52" r="6" fill="#e0f2fe"/><circle cx="62" cy="50" r="2" fill="#fff"/>
      <path d="M60 22 V6 M24 52 L8 40 M96 52 L112 40 M38 90 L22 108 M82 90 L98 108" stroke="#38bdf8" stroke-width="3.2" stroke-linecap="round"/>
      <circle cx="8" cy="40" r="3" fill="#bae6fd"/><circle cx="112" cy="40" r="3" fill="#bae6fd"/>`,

    coward:`
      <defs>
        <linearGradient id="ec-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1d1826"/><stop offset="100%" stop-color="#08080c"/></linearGradient>
      </defs>
      <rect width="120" height="120" fill="url(#ec-bg)"/>
      <path d="M8 36 H26 M6 52 H22 M10 68 H24" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" opacity=".5"/>
      <path d="M22 120 L34 80 L86 80 L98 120 Z" fill="#3f3f46" stroke="#71717a" stroke-width="1.8"/>
      <path d="M40 34 C40 20, 80 20, 80 34 L78 68 L60 76 L42 68 Z" fill="#e2c2ab" stroke="#27272a" stroke-width="1.6"/>
      <path d="M36 35 Q60 10 84 35 Z" fill="#52525b" stroke="#94a3b8" stroke-width="1.4" transform="rotate(-12 60 28)"/>
      <path d="M45 41 L55 37 M65 37 L75 41" stroke="#27272a" stroke-width="2" stroke-linecap="round"/>
      <circle cx="51" cy="48" r="6" fill="#fff" stroke="#18181b" stroke-width="1.2"/><circle cx="52" cy="48" r="2.1" fill="#000"/>
      <circle cx="69" cy="48" r="6" fill="#fff" stroke="#18181b" stroke-width="1.2"/><circle cx="70" cy="48" r="2.1" fill="#000"/>
      <ellipse cx="60" cy="64" rx="6" ry="4.5" fill="#18181b"/>
      <path d="M85 32 Q92 41 85 48 Q78 41 85 32 Z" fill="#38bdf8" stroke="#bae6fd" stroke-width="1"/>`,

    shielder:`
      <defs>
        <linearGradient id="esh-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0b1f33"/><stop offset="100%" stop-color="#060a10"/></linearGradient>
      </defs>
      <rect width="120" height="120" fill="url(#esh-bg)"/>
      <path d="M18 120 L28 72 L96 72 L106 120 Z" fill="#1e293b" stroke="#38bdf8" stroke-width="2.2"/>
      <path d="M42 26 C42 14, 84 14, 84 26 L84 66 L63 72 L42 66 Z" fill="#334155" stroke="#94a3b8" stroke-width="2"/>
      <rect x="48" y="34" width="30" height="12" rx="2" fill="#0284c7" stroke="#bae6fd" stroke-width="1.3"/>
      <line x1="52" y1="40" x2="74" y2="40" stroke="#e0f2fe" stroke-width="2.2"/>
      <polygon points="8,36 62,36 62,112 35,120 8,112" fill="#1e293b" stroke="#7dd3fc" stroke-width="2.6"/>
      <polygon points="15,44 55,44 55,106 35,113 15,106" fill="#0369a1" opacity=".58" stroke="#38bdf8" stroke-width="1.3"/>
      <rect x="21" y="54" width="28" height="12" fill="#bae6fd" opacity=".9"/>
      <line x1="35" y1="72" x2="35" y2="108" stroke="#7dd3fc" stroke-width="2.4"/>`,

    medic:`
      <defs>
        <radialGradient id="em-bg" cx="50%" cy="46%" r="55%"><stop offset="0%" stop-color="#10b981" stop-opacity=".3"/><stop offset="100%" stop-color="#050e0b"/></radialGradient>
      </defs>
      <rect width="120" height="120" fill="url(#em-bg)"/>
      <path d="M18 120 L30 76 L90 76 L102 120 Z" fill="#e2e8f0" stroke="#10b981" stroke-width="2.2"/>
      <path d="M46 76 L60 102 L74 76" fill="#064e3b"/>
      <path d="M40 30 C40 16, 80 16, 80 30 L78 66 L60 74 L42 66 Z" fill="#cbd5e1" stroke="#065f46" stroke-width="2"/>
      <path d="M38 36 Q60 14 82 36 Z" fill="#065f46" stroke="#34d399" stroke-width="1.4"/>
      <rect x="45" y="40" width="30" height="11" rx="2" fill="#022c22" stroke="#34d399" stroke-width="1.2"/>
      <line x1="49" y1="45.5" x2="71" y2="45.5" stroke="#34d399" stroke-width="2.5"/>
      <path d="M56 23 H64 M60 19 V27" stroke="#34d399" stroke-width="3"/>
      <rect x="82" y="68" width="28" height="24" rx="3" fill="#064e3b" stroke="#34d399" stroke-width="2"/>
      <path d="M96 74 V86 M90 80 H102" stroke="#ecfdf5" stroke-width="2.8" stroke-linecap="round"/>`,

    saboteur:`
      <defs>
        <linearGradient id="esab-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0b1f18"/><stop offset="100%" stop-color="#07090e"/></linearGradient>
      </defs>
      <rect width="120" height="120" fill="url(#esab-bg)"/>
      <line x1="20" y1="10" x2="20" y2="66" stroke="#34d399" stroke-width="2.6"/>
      <circle cx="20" cy="10" r="4" fill="#34d399"/>
      <circle cx="20" cy="10" r="11" fill="none" stroke="#34d399" stroke-width="1.2" stroke-dasharray="3 3"/>
      <circle cx="20" cy="10" r="18" fill="none" stroke="#10b981" stroke-width=".9" stroke-dasharray="2 4"/>
      <path d="M20 120 L32 78 L88 78 L100 120 Z" fill="#1e293b" stroke="#34d399" stroke-width="2"/>
      <path d="M40 32 C40 18, 80 18, 80 32 L78 68 L60 75 L42 68 Z" fill="#27272a" stroke="#64748b" stroke-width="1.8"/>
      <rect x="44" y="40" width="32" height="12" rx="2" fill="#052e16" stroke="#34d399" stroke-width="1.5"/>
      <path d="M47 46 L53 43 L59 49 L65 43 L72 46" fill="none" stroke="#6ee7b7" stroke-width="1.8"/>
      <rect x="82" y="72" width="26" height="26" rx="3" fill="#0f172a" stroke="#34d399" stroke-width="1.6"/>
      <circle cx="95" cy="85" r="4" fill="#f59e0b"/>`,

    assassin:`
      <defs>
        <radialGradient id="eass-bg" cx="50%" cy="46%" r="54%"><stop offset="0%" stop-color="#7e22ce" stop-opacity=".34"/><stop offset="100%" stop-color="#07050c"/></radialGradient>
      </defs>
      <rect width="120" height="120" fill="url(#eass-bg)"/>
      <path d="M20 120 L34 74 L86 74 L100 120 Z" fill="#14131c" stroke="#9333ea" stroke-width="2"/>
      <path d="M30 70 L35 22 L60 8 L85 22 L90 70 Z" fill="#272334" stroke="#64748b" stroke-width="2"/>
      <path d="M38 55 L60 72 L82 55 L78 74 L42 74 Z" fill="#09080f" stroke="#a855f7" stroke-width="1.4"/>
      <polygon points="42,43 56,47 44,51" fill="#e879f9"/>
      <polygon points="78,43 64,47 76,51" fill="#e879f9"/>
      <polygon points="4,72 34,48 24,86" fill="#f1f5f9" stroke="#a855f7" stroke-width="1.8"/>
      <polygon points="116,72 86,48 96,86" fill="#f1f5f9" stroke="#a855f7" stroke-width="1.8"/>`,

    lacerator:`
      <defs>
        <radialGradient id="elac-bg" cx="50%" cy="48%" r="54%"><stop offset="0%" stop-color="#dc2626" stop-opacity=".32"/><stop offset="100%" stop-color="#0b0508"/></radialGradient>
      </defs>
      <rect width="120" height="120" fill="url(#elac-bg)"/>
      <path d="M18 120 L30 74 L90 74 L102 120 Z" fill="#1f1216" stroke="#ef4444" stroke-width="2.2"/>
      <path d="M39 26 L81 26 L77 68 L60 76 L43 68 Z" fill="#3f3f46" stroke="#94a3b8" stroke-width="1.6"/>
      <path d="M41 52 L79 52 L75 68 L60 75 L45 68 Z" fill="#7f1d1d" stroke="#fca5a5" stroke-width="1.4"/>
      <line x1="50" y1="54" x2="50" y2="70" stroke="#e2e8f0" stroke-width="1.5"/>
      <line x1="60" y1="54" x2="60" y2="73" stroke="#e2e8f0" stroke-width="1.5"/>
      <line x1="70" y1="54" x2="70" y2="70" stroke="#e2e8f0" stroke-width="1.5"/>
      <polygon points="44,41 56,45 45,49" fill="#38bdf8"/>
      <polygon points="76,41 64,45 75,49" fill="#38bdf8"/>
      <polygon points="4,24 28,18 20,78 6,70" fill="#f1f5f9" stroke="#dc2626" stroke-width="2"/>
      <polygon points="116,24 92,18 100,78 114,70" fill="#f1f5f9" stroke="#dc2626" stroke-width="2"/>`,

    sniper:`
      <defs>
        <linearGradient id="esnp-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#220b12"/><stop offset="100%" stop-color="#08070b"/></linearGradient>
      </defs>
      <rect width="120" height="120" fill="url(#esnp-bg)"/>
      <path d="M20 120 L34 80 L86 80 L100 120 Z" fill="#27272a" stroke="#ef4444" stroke-width="2"/>
      <path d="M36 68 L42 22 L78 22 L84 68 Z" fill="#18181b" stroke="#64748b" stroke-width="2"/>
      <circle cx="67" cy="44" r="10" fill="#450a0a" stroke="#f87171" stroke-width="2"/>
      <circle cx="67" cy="44" r="4.5" fill="#ff1e38"/>
      <circle cx="48" cy="44" r="4" fill="#334155" stroke="#94a3b8" stroke-width="1"/>
      <line x1="77" y1="44" x2="120" y2="44" stroke="#ff1e38" stroke-width="2.2" stroke-dasharray="5 2"/>
      <rect x="40" y="72" width="78" height="9" fill="#475569" stroke="#cbd5e1" stroke-width="1.3"/>
      <rect x="64" y="64" width="24" height="7" fill="#0f172a" stroke="#f87171" stroke-width="1.2"/>`,

    pyro:`
      <defs>
        <radialGradient id="epy-bg" cx="60%" cy="48%" r="55%"><stop offset="0%" stop-color="#ea580c" stop-opacity=".32"/><stop offset="100%" stop-color="#0e0806"/></radialGradient>
      </defs>
      <rect width="120" height="120" fill="url(#epy-bg)"/>
      <path d="M18 120 L28 76 L92 76 L102 120 Z" fill="#451a03" stroke="#f97316" stroke-width="2.2"/>
      <circle cx="60" cy="46" r="23" fill="#292524" stroke="#9ca3af" stroke-width="2.2"/>
      <circle cx="50" cy="42" r="6.5" fill="#fb923c" stroke="#fef08a" stroke-width="1.3"/>
      <circle cx="70" cy="42" r="6.5" fill="#fb923c" stroke="#fef08a" stroke-width="1.3"/>
      <rect x="51" y="54" width="18" height="15" rx="4" fill="#57534e" stroke="#cbd5e1" stroke-width="1.3"/>
      <line x1="54" y1="61" x2="66" y2="61" stroke="#0f172a" stroke-width="2"/>
      <circle cx="96" cy="72" r="13" fill="#ea580c" stroke="#fde047" stroke-width="2"/>
      <path d="M90 58 Q96 34 108 48 Q102 62 90 58 Z" fill="#fde047" stroke="#f97316" stroke-width="1.3"/>`,

    shock_trooper:`
      <defs>
        <radialGradient id="esk-bg" cx="55%" cy="45%" r="54%"><stop offset="0%" stop-color="#0284c7" stop-opacity=".32"/><stop offset="100%" stop-color="#060c14"/></radialGradient>
      </defs>
      <rect width="120" height="120" fill="url(#esk-bg)"/>
      <path d="M16 120 L26 74 L94 74 L104 120 Z" fill="#1e293b" stroke="#38bdf8" stroke-width="2.2"/>
      <rect x="38" y="22" width="44" height="46" rx="8" fill="#0f172a" stroke="#7dd3fc" stroke-width="2"/>
      <polygon points="43,39 77,39 73,50 47,50" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1"/>
      <path d="M94 10 L82 38 H96 L84 68" fill="none" stroke="#fde047" stroke-width="3.2" stroke-linecap="round"/>
      <rect x="88" y="66" width="9" height="32" fill="#475569" stroke="#bae6fd" stroke-width="1.2"/>`,

    zealot:`
      <defs>
        <radialGradient id="ez-bg" cx="50%" cy="46%" r="54%"><stop offset="0%" stop-color="#dc2626" stop-opacity=".34"/><stop offset="100%" stop-color="#100407"/></radialGradient>
      </defs>
      <rect width="120" height="120" fill="url(#ez-bg)"/>
      <path d="M16 120 L28 74 L92 74 L104 120 Z" fill="#2a1015" stroke="#ef4444" stroke-width="2.2"/>
      <path d="M39 26 L81 26 L77 70 L60 77 L43 70 Z" fill="#d6b49c" stroke="#1c1917" stroke-width="1.6"/>
      <path d="M37 28 L83 28 L77 42 L43 42 Z" fill="#991b1b" stroke="#fca5a5" stroke-width="1.6"/>
      <polygon points="44,48 56,51 54,56 45,54" fill="#ff1e38"/>
      <polygon points="76,48 64,51 66,56 75,54" fill="#ff1e38"/>
      <path d="M47 64 L53 59 L60 65 L67 59 L73 64" fill="none" stroke="#18181b" stroke-width="2.2"/>
      <polygon points="88,18 112,12 108,54 88,48" fill="#f1f5f9" stroke="#dc2626" stroke-width="2.2"/>
      <rect x="90" y="48" width="6" height="38" fill="#78350f"/>`,

    warden:`
      <defs>
        <radialGradient id="ew-bg" cx="50%" cy="48%" r="55%"><stop offset="0%" stop-color="#d97706" stop-opacity=".3"/><stop offset="100%" stop-color="#0b0807"/></radialGradient>
      </defs>
      <rect width="120" height="120" fill="url(#ew-bg)"/>
      <path d="M6 120 L18 66 L102 66 L114 120 Z" fill="#292524" stroke="#f59e0b" stroke-width="2.6"/>
      <rect x="36" y="18" width="48" height="52" rx="7" fill="#334155" stroke="#fbbf24" stroke-width="2.2"/>
      <line x1="46" y1="28" x2="46" y2="60" stroke="#94a3b8" stroke-width="3.2"/>
      <line x1="60" y1="26" x2="60" y2="62" stroke="#94a3b8" stroke-width="3.2"/>
      <line x1="74" y1="28" x2="74" y2="60" stroke="#94a3b8" stroke-width="3.2"/>
      <rect x="42" y="38" width="36" height="8" fill="#0f172a"/>
      <circle cx="52" cy="42" r="2.8" fill="#fbbf24"/><circle cx="68" cy="42" r="2.8" fill="#fbbf24"/>
      <path d="M86 36 L114 18 L110 66 L86 58 Z" fill="#cbd5e1" stroke="#dc2626" stroke-width="2.2"/>`,

    executioner:`
      <defs>
        <radialGradient id="eex-bg" cx="50%" cy="46%" r="55%"><stop offset="0%" stop-color="#ea580c" stop-opacity=".28"/><stop offset="100%" stop-color="#0b0507"/></radialGradient>
      </defs>
      <rect width="120" height="120" fill="url(#eex-bg)"/>
      <path d="M8 120 L20 68 L100 68 L112 120 Z" fill="#1c1917" stroke="#f97316" stroke-width="2.4"/>
      <polygon points="34,68 41,18 60,8 79,18 86,68" fill="#292524" stroke="#78716c" stroke-width="2.2"/>
      <circle cx="50" cy="44" r="3.4" fill="#ff384c"/><circle cx="70" cy="44" r="3.4" fill="#ff384c"/>
      <path d="M48 56 H72" stroke="#57534e" stroke-width="2" stroke-dasharray="3 2"/>
      <path d="M88 10 L116 20 L110 62 L92 52 Z" fill="#e2e8f0" stroke="#dc2626" stroke-width="2.2"/>
      <path d="M104 20 L115 48 L100 54 Z" fill="#dc2626" opacity=".82"/>
      <rect x="92" y="52" width="6" height="46" fill="#78350f"/>`,

    guardian09:`
      <defs>
        <radialGradient id="eg09-bg" cx="50%" cy="46%" r="56%"><stop offset="0%" stop-color="#0ea5e9" stop-opacity=".32"/><stop offset="100%" stop-color="#060f1a"/></radialGradient>
      </defs>
      <rect width="120" height="120" fill="url(#eg09-bg)"/>
      <path d="M6 120 L16 58 L104 58 L114 120 Z" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
      <rect x="33" y="14" width="54" height="60" rx="6" fill="#334155" stroke="#bae6fd" stroke-width="2.5"/>
      <path d="M38 30 H82 M38 44 H82 M38 58 H82" stroke="#0ea5e9" stroke-width="3"/>
      <rect x="43" y="34" width="11" height="8" fill="#e0f2fe"/><rect x="66" y="34" width="11" height="8" fill="#e0f2fe"/>
      <path d="M14 74 L28 88 L14 102 M106 74 L92 88 L106 102" stroke="#7dd3fc" stroke-width="5" fill="none"/>
      <polygon points="50,74 60,100 70,74" fill="#0ea5e9" stroke="#bae6fd" stroke-width="2"/>`,

    mimic:`
      <defs>
        <radialGradient id="emim-bg" cx="50%" cy="50%" r="56%"><stop offset="0%" stop-color="#a855f7" stop-opacity=".38"/><stop offset="100%" stop-color="#090412"/></radialGradient>
      </defs>
      <rect width="120" height="120" fill="url(#emim-bg)"/>
      <path d="M12 120 L24 70 L96 70 L108 120 Z" fill="#241331" stroke="#c084fc" stroke-width="2.5"/>
      <path d="M32 70 L28 22 L60 6 L92 22 L88 70 L60 86 Z" fill="#312044" stroke="#f0abfc" stroke-width="2.5"/>
      <path d="M39 39 L55 47 L44 55 Z M81 39 L65 47 L76 55 Z" fill="#f5d0fe"/>
      <circle cx="60" cy="59" r="13" fill="#7e22ce" stroke="#fff" stroke-width="2"/>
      <circle cx="60" cy="59" r="5" fill="#fde047"/>
      <path d="M60 72 L60 106 M34 86 L18 106 M86 86 L102 106" stroke="#c084fc" stroke-width="4" stroke-linecap="round"/>
      <path d="M8 26 L28 40 M112 26 L92 40" stroke="#f0abfc" stroke-width="3"/>`,

    nexus_husk:`
      <defs>
        <radialGradient id="enh-bg" cx="50%" cy="48%" r="54%"><stop offset="0%" stop-color="#a855f7" stop-opacity=".3"/><stop offset="100%" stop-color="#0c0614"/></radialGradient>
      </defs>
      <rect width="120" height="120" fill="url(#enh-bg)"/>
      <path d="M14 120 L24 72 L96 72 L106 120 Z" fill="#2d1e38" stroke="#c084fc" stroke-width="2.4"/>
      <path d="M37 68 L31 28 L52 12 L73 18 L89 42 L83 72 L60 84 Z" fill="#3b2a49" stroke="#e9d5ff" stroke-width="2"/>
      <path d="M40 42 L55 49 L45 55 M80 42 L65 49 L75 55" stroke="#f0abfc" stroke-width="4"/>
      <circle cx="60" cy="63" r="9" fill="#7e22ce" stroke="#f5d0fe" stroke-width="2"/>
      <path d="M36 76 L16 98 M84 76 L104 98" stroke="#c084fc" stroke-width="5"/>`,

    giant:`
      <defs>
        <linearGradient id="egi-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#221412"/><stop offset="100%" stop-color="#090709"/></linearGradient>
      </defs>
      <rect width="120" height="120" fill="url(#egi-bg)"/>
      <path d="M2 120 L10 62 L110 62 L118 120 Z" fill="#2d2629" stroke="#f59e0b" stroke-width="3"/>
      <rect x="33" y="16" width="54" height="56" rx="8" fill="#b48a72" stroke="#1c1917" stroke-width="2"/>
      <rect x="33" y="16" width="54" height="19" fill="#1c1917"/>
      <path d="M35 52 L85 52 L79 75 L41 75 Z" fill="#475569" stroke="#cbd5e1" stroke-width="2"/>
      <line x1="48" y1="54" x2="48" y2="73" stroke="#1e293b" stroke-width="2"/>
      <line x1="60" y1="54" x2="60" y2="73" stroke="#1e293b" stroke-width="2"/>
      <line x1="72" y1="54" x2="72" y2="73" stroke="#1e293b" stroke-width="2"/>
      <polygon points="43,39 55,43 52,47 43,46" fill="#fbbf24"/>
      <polygon points="77,39 65,43 68,47 77,46" fill="#fbbf24"/>
      <line x1="16" y1="88" x2="104" y2="88" stroke="#f59e0b" stroke-width="3" stroke-dasharray="10 6" opacity=".7"/>`,

    cyborg_hound:`
      <defs>
        <radialGradient id="ech-bg" cx="50%" cy="50%" r="54%"><stop offset="0%" stop-color="#f59e0b" stop-opacity=".26"/><stop offset="100%" stop-color="#0b0709"/></radialGradient>
      </defs>
      <rect width="120" height="120" fill="url(#ech-bg)"/>
      <polygon points="20,88 38,42 82,42 100,88 94,118 26,118" fill="#1e293b" stroke="#94a3b8" stroke-width="2.2"/>
      <polygon points="34,42 24,14 48,32" fill="#475569" stroke="#fbbf24" stroke-width="1.8"/>
      <polygon points="86,42 96,14 72,32" fill="#475569" stroke="#fbbf24" stroke-width="1.8"/>
      <polygon points="40,51 56,56 43,63" fill="#ff1e38"/>
      <polygon points="80,51 64,56 77,63" fill="#ff1e38"/>
      <polygon points="40,75 80,75 74,92 46,92" fill="#0f172a" stroke="#cbd5e1" stroke-width="1.8"/>
      <path d="M46 75 L51 87 L56 75 L61 87 L66 75 L71 87 L76 75" fill="none" stroke="#f8fafc" stroke-width="2.2"/>`,

    reaper_zero:`
      <defs>
        <radialGradient id="er0-bg" cx="50%" cy="50%" r="55%"><stop offset="0%" stop-color="#7e22ce" stop-opacity=".44"/><stop offset="100%" stop-color="#05020a"/></radialGradient>
      </defs>
      <rect width="120" height="120" fill="url(#er0-bg)"/>
      <circle cx="60" cy="56" r="40" fill="none" stroke="#fde047" stroke-width="1.5" stroke-dasharray="5 4"/>
      <path d="M16 120 L34 70 L86 70 L104 120 Z" fill="#140826" stroke="#c77dff" stroke-width="2.4"/>
      <path d="M39 22 L81 22 L75 68 L60 77 L45 68 Z" fill="#e2e8f0" stroke="#4c1d95" stroke-width="2"/>
      <polygon points="44,44 56,48 46,53" fill="#ff1e38"/>
      <polygon points="76,44 64,48 74,53" fill="#ff1e38"/>
      <path d="M60 54 V71" stroke="#581c87" stroke-width="2.6"/>
      <path d="M16 22 Q70 -8 110 32 Q68 20 28 34 Z" fill="#e9d5ff" stroke="#ff384c" stroke-width="2.2"/>
      <line x1="94" y1="26" x2="104" y2="116" stroke="#94a3b8" stroke-width="3.6"/>`,

    crimson_twin:`
      <defs>
        <radialGradient id="ect-bg" cx="50%" cy="48%" r="55%"><stop offset="0%" stop-color="#dc2626" stop-opacity=".36"/><stop offset="100%" stop-color="#0a0309"/></radialGradient>
      </defs>
      <rect width="120" height="120" fill="url(#ect-bg)"/>
      <path d="M12 120 L28 72 L92 72 L108 120 Z" fill="#1c0912" stroke="#ff384c" stroke-width="2.4"/>
      <path d="M35 68 L35 22 L60 8 L85 22 L85 68 Z" fill="#09060d" stroke="#c77dff" stroke-width="2.2"/>
      <polygon points="41,42 56,46 52,52 43,49" fill="#c77dff"/>
      <polygon points="79,42 64,46 68,52 77,49" fill="#ff1e38"/>
      <path d="M8 36 L46 58 L16 78 Z" fill="#c77dff" opacity=".8"/>
      <path d="M112 36 L74 58 L104 78 Z" fill="#ff384c" opacity=".8"/>`,

    vorne:`
      <defs>
        <radialGradient id="ev-bg" cx="50%" cy="46%" r="56%"><stop offset="0%" stop-color="#0ea5e9" stop-opacity=".26"/><stop offset="100%" stop-color="#090e17"/></radialGradient>
      </defs>
      <rect width="120" height="120" fill="url(#ev-bg)"/>
      <path d="M10 120 L20 70 L100 70 L110 120 Z" fill="#1e293b" stroke="#38bdf8" stroke-width="2.6"/>
      <path d="M37 70 L39 22 L81 22 L83 70 Z" fill="#334155" stroke="#94a3b8" stroke-width="2"/>
      <rect x="41" y="33" width="38" height="15" rx="2" fill="#0f172a" stroke="#38bdf8" stroke-width="1.6"/>
      <circle cx="51" cy="40.5" r="3.2" fill="#7dd3fc"/><circle cx="69" cy="40.5" r="3.2" fill="#7dd3fc"/>
      <path d="M40 20 L48 7 L72 7 L80 20" fill="#0f172a" stroke="#64748b" stroke-width="2"/>
      <path d="M16 82 H104" stroke="#38bdf8" stroke-width="3"/>
      <rect x="89" y="26" width="9" height="62" rx="3" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>
      <path d="M89 34 L98 48 L89 60 Z" fill="#0ea5e9"/>`,

    prototype:`
      <defs>
        <radialGradient id="epr-bg" cx="50%" cy="48%" r="56%"><stop offset="0%" stop-color="#a855f7" stop-opacity=".38"/><stop offset="100%" stop-color="#090412"/></radialGradient>
      </defs>
      <rect width="120" height="120" fill="url(#epr-bg)"/>
      <circle cx="60" cy="48" r="46" fill="none" stroke="#e9d5ff" stroke-width="1.2" stroke-dasharray="4 4" opacity=".6"/>
      <path d="M12 120 L25 74 L95 74 L108 120 Z" fill="#21152f" stroke="#c084fc" stroke-width="2.6"/>
      <path d="M33 70 L29 26 L48 10 L72 10 L91 26 L87 70 L60 85 Z" fill="#312044" stroke="#e9d5ff" stroke-width="2.2"/>
      <path d="M39 34 L55 43 L46 52 Z M81 34 L65 43 L74 52 Z" fill="#e9d5ff"/>
      <circle cx="60" cy="58" r="12" fill="#7e22ce" stroke="#f5d0fe" stroke-width="2"/>
      <circle cx="60" cy="58" r="4.5" fill="#fff"/>
      <path d="M60 70 V102 M36 86 L20 106 M84 86 L100 106" stroke="#c084fc" stroke-width="4" stroke-linecap="round"/>
      <path d="M10 22 L26 38 M110 22 L94 38" stroke="#f0abfc" stroke-width="2.8"/>`,

    finn:`
      <defs>
        <radialGradient id="efn-bg" cx="50%" cy="48%" r="55%"><stop offset="0%" stop-color="#dc2626" stop-opacity=".32"/><stop offset="100%" stop-color="#0b060d"/></radialGradient>
      </defs>
      <rect width="120" height="120" fill="url(#efn-bg)"/>
      <path d="M14 120 L26 78 L94 78 L106 120 Z" fill="#141418" stroke="#dc2626" stroke-width="2.4"/>
      <polygon points="48,78 60,114 72,78" fill="#f1f5f9"/>
      <polygon points="57.5,80 62.5,80 63.5,108 60,116 56.5,108" fill="#dc2626"/>
      <path d="M39 27 L81 27 L78 66 L60 76 L42 66 Z" fill="#e7cab6" stroke="#1c1917" stroke-width="1.6"/>
      <path d="M35 42 L39 14 L58 21 L71 10 L85 23 L83 42 L72 30 L56 32 Z" fill="#e2e8f0" stroke="#475569" stroke-width="1.6"/>
      <circle cx="51" cy="49" r="3" fill="#dc2626"/><circle cx="69" cy="49" r="3" fill="#dc2626"/>
      <path d="M50 61 Q61 68 72 58" stroke="#7f1d1d" stroke-width="2.5" fill="none"/>`
  };
  return `<svg viewBox="0 0 120 120">${s[kind]||s.patrol}</svg>`;
}

function getCardFrameSVG(type){
  const pal={
    physical:{bg1:'#2c313f',bg2:'#111319',acc:'#dc2626',bdr:'#cbd5e1',orn:`<path d="M12 0 L30 0 L18 12 L0 30 L0 12 Z" fill="#dc2626" opacity=".72"/><path d="M150 180 L136 194 L114 194 L150 158 Z" fill="#991b1b" opacity=".62"/><circle cx="140" cy="10" r="2.4" fill="#e2e8f0"/><circle cx="10" cy="184" r="2.4" fill="#e2e8f0"/>`},
    aura:{bg1:'#211240',bg2:'#0b0717',acc:'#c77dff',bdr:'#a855f7',orn:`<circle cx="122" cy="36" r="30" fill="#7e22ce" opacity=".22"/><path d="M8 8 L24 8 M8 8 L8 24 M142 186 L126 186 M142 186 L142 170" stroke="#e9d5ff" stroke-width="2" fill="none"/><circle cx="136" cy="14" r="2.2" fill="#fde047"/><circle cx="16" cy="176" r="2" fill="#e9d5ff"/>`},
    supreme:{bg1:'#33125c',bg2:'#140721',acc:'#fde047',bdr:'#facc15',orn:`<polygon points="75,3 83,11 75,16 67,11" fill="#fde047"/><path d="M4 18 L18 4 L42 4 M146 176 L132 190 L108 190" stroke="#fde047" stroke-width="2.2" fill="none"/><circle cx="75" cy="70" r="48" fill="#fde047" opacity=".12"/>`},
    vital:{bg1:'#0e3026',bg2:'#081214',acc:'#34d399',bdr:'#10b981',orn:`<path d="M8 14 H30 M142 180 H120" stroke="#34d399" stroke-width="2.2"/><circle cx="138" cy="12" r="2.6" fill="#34d399"/><circle cx="12" cy="182" r="2.6" fill="#34d399"/>`},
    rage:{bg1:'#320a11',bg2:'#090608',acc:'#ff1e38',bdr:'#dc2626',orn:`<polygon points="0,35 10,44 0,53" fill="#ff1e38"/><polygon points="150,135 140,144 150,153" fill="#ff1e38"/><line x1="12" y1="6" x2="48" y2="6" stroke="#ff384c" stroke-width="2.2"/><line x1="102" y1="188" x2="138" y2="188" stroke="#ff384c" stroke-width="2.2"/>`},
    status:{bg1:'#292524',bg2:'#141210',acc:'#a8a29e',bdr:'#78716c',orn:`<line x1="0" y1="22" x2="18" y2="0" stroke="#57534e" stroke-width="3"/><line x1="132" y1="194" x2="150" y2="172" stroke="#57534e" stroke-width="3"/>`}
  }[type]||{bg1:'#232732',bg2:'#12141a',acc:'#94a3b8',bdr:'#64748b',orn:''};
  return `<svg class="card-vector-frame" viewBox="0 0 150 194" preserveAspectRatio="none"><defs><linearGradient id="cf-${type}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${pal.bg1}"/><stop offset="100%" stop-color="${pal.bg2}"/></linearGradient></defs><polygon points="10,2 140,2 148,10 148,184 140,192 10,192 2,184 2,10" fill="url(#cf-${type})" stroke="${pal.bdr}" stroke-width="2.5"/><polygon points="13,6 137,6 144,13 144,181 137,188 13,188 6,181 6,13" fill="none" stroke="${pal.acc}" stroke-width="1" opacity=".62"/>${pal.orn}</svg>`;
}
function getCostBadgeSVG(type){
  const col={physical:'#dc2626',aura:'#9333ea',supreme:'#eab308',vital:'#059669',rage:'#ff1e38',status:'#57534e'}[type]||'#64748b';
  return `<svg viewBox="0 0 28 28"><polygon points="14,1 26,7.5 26,20.5 14,27 2,20.5 2,7.5" fill="#090c14" stroke="${col}" stroke-width="2.2"/></svg>`;
}

const CARD_ART_SVG={
  corte_cutelo:`<path d="M12 52 Q60 12 108 18" stroke="#ff2a44" stroke-width="3.5" fill="none" opacity=".85"/><g transform="rotate(24 62 30)"><rect x="44" y="6" width="32" height="44" rx="2" fill="#f1f5f9" stroke="#334155" stroke-width="2"/><circle cx="69" cy="14" r="3" fill="#0f172a"/><path d="M44 10 L68 28 L44 44 Z" fill="#dc2626" opacity=".88"/><rect x="55" y="50" width="9" height="16" fill="#78350f"/></g>`,
  investida_brutal:`<line x1="8" y1="22" x2="54" y2="22" stroke="#f87171" stroke-width="2" opacity=".6"/><line x1="14" y1="42" x2="46" y2="42" stroke="#f87171" stroke-width="2" opacity=".5"/><polygon points="22,52 98,12 82,42" fill="#f1f5f9" stroke="#dc2626" stroke-width="2.2"/><circle cx="96" cy="48" r="4" fill="#dc2626"/><circle cx="106" cy="40" r="2.5" fill="#ef4444"/>`,
  atadura_apertada:`<circle cx="54" cy="32" r="21" fill="#e5e7eb" stroke="#64748b" stroke-width="2.2"/><circle cx="54" cy="32" r="8" fill="#1e293b"/><path d="M68 42 L98 54 L92 61 L58 50 Z" fill="#d1d5db" stroke="#475569" stroke-width="1.5"/><path d="M40 22 L68 42" stroke="#dc2626" stroke-width="3.5"/>`,
  despertar_aura:`<circle cx="60" cy="32" r="28" fill="#6b21a8" opacity=".4"/><polygon points="60,5 86,19 86,45 60,59 34,45 34,19" fill="none" stroke="#c77dff" stroke-width="2.4"/><polygon points="60,12 79,22 79,42 60,52 41,42 41,22" fill="#4c1d95" stroke="#e9d5ff" stroke-width="1.5"/><circle cx="60" cy="32" r="6" fill="#fff"/>`,
  raiva_contida:`<path d="M60 56 C30 40 26 16 44 10 C53 7 60 17 60 17 C60 17 67 7 76 10 C94 16 90 40 60 56 Z" fill="#b91c1c" stroke="#fca5a5" stroke-width="2"/><path d="M22 20 L98 46 M22 46 L98 20" stroke="#94a3b8" stroke-width="3.5" stroke-dasharray="6 4"/>`,
  olhar_assassino:`<rect x="14" y="12" width="92" height="40" rx="5" fill="#09090b" stroke="#991b1b" stroke-width="2"/><polygon points="24,25 52,31 46,38 26,33" fill="#ff1e38"/><polygon points="96,25 68,31 74,38 94,33" fill="#ff1e38"/><circle cx="38" cy="31" r="2" fill="#fff"/><circle cx="82" cy="31" r="2" fill="#fff"/>`,
  corte_nebular:`<circle cx="60" cy="32" r="28" fill="#581c87" opacity=".32"/><path d="M12 52 Q58 2 110 24 Q68 30 28 56 Z" fill="#c77dff" stroke="#fff" stroke-width="1.2"/><circle cx="28" cy="18" r="2.5" fill="#fff"/><circle cx="96" cy="46" r="3" fill="#fde047"/>`,
  lamina_espelhada:`<polygon points="32,56 52,8 52,50" fill="#e2e8f0" stroke="#9d4edd" stroke-width="2"/><polygon points="88,56 68,8 68,50" fill="#c77dff" stroke="#e9d5ff" stroke-width="2"/><line x1="60" y1="4" x2="60" y2="60" stroke="#fff" stroke-width="1.8" stroke-dasharray="4 3"/>`,
  estilhaco_cosmico:`<polygon points="28,14 54,24 36,38" fill="#c77dff" stroke="#fff" stroke-width="1"/><polygon points="64,8 92,24 68,36" fill="#9d4edd" stroke="#e9d5ff" stroke-width="1"/><polygon points="24,40 54,44 36,58" fill="#7b2cbf"/><polygon points="64,38 96,46 72,58" fill="#e9d5ff"/>`,
  pressao_abismo:`<circle cx="60" cy="32" r="26" fill="none" stroke="#7b2cbf" stroke-width="2.5"/><circle cx="60" cy="32" r="18" fill="none" stroke="#c77dff" stroke-width="2" stroke-dasharray="9 4"/><circle cx="60" cy="32" r="9" fill="#10002b" stroke="#e9d5ff" stroke-width="2"/>`,
  distorcao_espacial:`<path d="M60 4 Q78 32 60 60 Q42 32 60 4 Z" fill="#240046" stroke="#c77dff" stroke-width="2.2"/><rect x="18" y="16" width="16" height="22" rx="2" fill="#cbd5e1" transform="rotate(-18 26 27)"/><rect x="86" y="24" width="16" height="22" rx="2" fill="#e9d5ff" transform="rotate(15 94 35)"/>`,
  pulso_gravitacional:`<circle cx="60" cy="32" r="26" fill="none" stroke="#9d4edd" stroke-width="1.8" stroke-dasharray="5 3"/><circle cx="60" cy="32" r="16" fill="none" stroke="#c77dff" stroke-width="2.2"/><circle cx="60" cy="32" r="6" fill="#fff"/>`,
  trinchar_carne:`<line x1="22" y1="8" x2="98" y2="56" stroke="#e2e8f0" stroke-width="5"/><line x1="98" y1="8" x2="22" y2="56" stroke="#dc2626" stroke-width="5"/><circle cx="60" cy="50" r="4" fill="#ef4444"/>`,
  arremesso_cutelo:`<path d="M18 48 A42 28 0 0 1 92 18" fill="none" stroke="#94a3b8" stroke-width="2.2" stroke-dasharray="5 3"/><rect x="74" y="10" width="22" height="28" rx="2" transform="rotate(42 85 24)" fill="#e2e8f0" stroke="#dc2626" stroke-width="2"/>`,
  aparar_sombrio:`<path d="M26 12 L94 52" stroke="#cbd5e1" stroke-width="6"/><path d="M96 14 L60 32" stroke="#fbbf24" stroke-width="3"/><polygon points="56,30 70,22 64,38" fill="#fde047"/>`,
  golpe_dilacerante:`<path d="M16 18 L102 10" stroke="#e2e8f0" stroke-width="3.5"/><path d="M14 33 L106 29" stroke="#ff2a44" stroke-width="4.5"/><path d="M18 48 L100 46" stroke="#e2e8f0" stroke-width="3.5"/>`,
  frenesi_sangue:`<path d="M14 14 Q60 24 106 12" stroke="#ef4444" stroke-width="3.5" fill="none"/><path d="M18 34 Q62 16 102 40" stroke="#e2e8f0" stroke-width="3.5" fill="none"/><path d="M14 52 Q60 38 106 52" stroke="#ef4444" stroke-width="3.5" fill="none"/>`,
  postura_inabalavel:`<path d="M40 10 L80 10 L80 36 L60 56 L40 36 Z" fill="#334155" stroke="#cbd5e1" stroke-width="2.5"/><line x1="60" y1="15" x2="60" y2="48" stroke="#38bdf8" stroke-width="3.5"/>`,
  sacrificio_carmesim:`<polygon points="56,6 64,6 60,34" fill="#e2e8f0"/><path d="M42 36 L78 36 L70 56 L50 56 Z" fill="#7f1d1d" stroke="#f87171" stroke-width="2"/><circle cx="60" cy="31" r="3" fill="#ff1e38"/>`,
  execucao_fria:`<rect x="34" y="6" width="52" height="22" fill="#e2e8f0" stroke="#dc2626" stroke-width="2"/><polygon points="34,28 86,28 86,38 34,20" fill="#94a3b8"/><circle cx="60" cy="49" r="9" fill="none" stroke="#ef4444" stroke-width="2.2"/>`,
  impeto_sombrio:`<polygon points="66,4 40,34 58,34 48,60 80,28 62,28" fill="#dc2626" stroke="#fca5a5" stroke-width="1.8"/>`,
  sede_vinganca:`<rect x="38" y="8" width="44" height="48" rx="2" fill="#fef2f2" stroke="#991b1b" stroke-width="2"/><line x1="46" y1="20" x2="74" y2="20" stroke="#18181b" stroke-width="2.5"/><line x1="28" y1="42" x2="92" y2="22" stroke="#dc2626" stroke-width="4.5"/>`,
  corte_orbital:`<ellipse cx="60" cy="32" rx="42" ry="12" transform="rotate(-20 60 32)" fill="none" stroke="#c77dff" stroke-width="2.8"/><ellipse cx="60" cy="32" rx="42" ry="12" transform="rotate(20 60 32)" fill="none" stroke="#e9d5ff" stroke-width="2"/><circle cx="60" cy="32" r="8" fill="#7b2cbf" stroke="#fff" stroke-width="1.5"/>`,
  sede_de_sangue:`<path d="M60 8 C60 8 82 28 82 40 C82 50 72 56 60 56 C48 56 38 50 38 40 C38 28 60 8 60 8 Z" fill="#b91c1c" stroke="#fca5a5" stroke-width="2"/><path d="M52 38 L68 38 M60 30 L60 46" stroke="#fff" stroke-width="3"/>`,
  hemorragia_critica:`<circle cx="60" cy="32" r="18" fill="#7f1d1d" stroke="#ff2a44" stroke-width="2.5"/><line x1="18" y1="32" x2="102" y2="32" stroke="#ff384c" stroke-width="2.2"/><line x1="60" y1="6" x2="60" y2="58" stroke="#ff384c" stroke-width="2.2"/>`,
  estalo_cosmico:`<polygon points="60,4 66,22 88,16 70,32 84,52 60,41 36,52 50,32 32,16 54,22" fill="#e9d5ff" stroke="#9d4edd" stroke-width="2"/><circle cx="60" cy="31" r="6" fill="#fff"/>`,
  manto_nebuloso:`<path d="M60 8 L90 54 Q60 46 30 54 Z" fill="#3b0764" stroke="#c77dff" stroke-width="2.2"/><circle cx="50" cy="30" r="2.2" fill="#fff"/><circle cx="70" cy="38" r="2.5" fill="#e9d5ff"/>`,
  furia_incontrolavel:`<path d="M36 54 Q30 24 50 12 Q56 26 62 8 Q84 22 84 54 Z" fill="#dc2626" stroke="#fbbf24" stroke-width="1.8"/><path d="M46 54 Q50 32 60 24 Q70 34 74 54 Z" fill="#fde047"/>`,
  laceracao_dupla:`<rect x="34" y="8" width="11" height="46" transform="rotate(20 40 31)" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.8"/><rect x="74" y="8" width="11" height="46" transform="rotate(-20 80 31)" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.8"/>`,
  eco_do_vazio:`<circle cx="44" cy="32" r="15" fill="none" stroke="#6b21a8" stroke-width="2.2"/><circle cx="60" cy="32" r="15" fill="none" stroke="#a855f7" stroke-width="2.2"/><circle cx="76" cy="32" r="15" fill="#240046" stroke="#e9d5ff" stroke-width="2.2"/>`,
  ritual_de_vinganca:`<circle cx="60" cy="32" r="24" fill="none" stroke="#dc2626" stroke-width="2"/><polygon points="60,10 82,48 38,48" fill="none" stroke="#f87171" stroke-width="2"/><line x1="60" y1="4" x2="60" y2="58" stroke="#e2e8f0" stroke-width="3.5"/>`,
  guarda_de_aco:`<rect x="38" y="10" width="44" height="44" rx="4" fill="#475569" stroke="#cbd5e1" stroke-width="2.5"/><path d="M48 44 L72 20" stroke="#ef4444" stroke-width="4"/>`,
  ruptura_arterial:`<circle cx="60" cy="32" r="22" fill="#450a0a" stroke="#ff384c" stroke-width="2.5"/><path d="M24 52 L96 12" stroke="#e2e8f0" stroke-width="4"/><circle cx="44" cy="22" r="4" fill="#ff1e38"/><circle cx="78" cy="44" r="5" fill="#ff1e38"/>`,
  chuva_laminas:`<polygon points="24,10 34,10 28,36 20,36" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/><polygon points="56,6 66,6 60,34 52,34" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/><polygon points="88,12 98,12 92,38 84,38" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/><path d="M18 52 H102" stroke="#ef4444" stroke-width="3"/>`,
  banquete_carmesim:`<path d="M60 10 C75 24 88 38 60 56 C32 38 45 24 60 10 Z" fill="#991b1b" stroke="#fca5a5" stroke-width="2"/><path d="M48 34 H72 M60 22 V46" stroke="#34d399" stroke-width="3.5"/>`,
  implosao_cosmica:`<circle cx="60" cy="32" r="26" fill="#3b0764" stroke="#c77dff" stroke-width="2" stroke-dasharray="4 3"/><polygon points="60,8 68,26 88,32 68,38 60,56 52,38 32,32 52,26" fill="#fde047" stroke="#fff" stroke-width="1.5"/>`,
  campo_estatico:`<polygon points="60,6 88,20 88,44 60,58 32,44 32,20" fill="none" stroke="#c77dff" stroke-width="2.5"/><path d="M62 14 L46 34 H60 L54 50 L74 28 H60 Z" fill="#fde047"/>`,
  sifao_astral:`<circle cx="34" cy="32" r="14" fill="none" stroke="#c77dff" stroke-width="2.2"/><circle cx="86" cy="32" r="14" fill="none" stroke="#e9d5ff" stroke-width="2.2"/><path d="M48 32 H72" stroke="#fde047" stroke-width="3"/><polygon points="72,26 82,32 72,38" fill="#fde047"/>`,
  pulso_adrenalina:`<path d="M12 34 H36 L44 16 L54 48 L64 22 L72 34 H108" fill="none" stroke="#ff384c" stroke-width="3" stroke-linejoin="round"/>`,
  explosao_frenetica:`<polygon points="60,4 70,22 92,14 78,32 96,46 72,44 60,60 48,44 24,46 42,32 28,14 50,22" fill="#dc2626" stroke="#fde047" stroke-width="2"/>`,
  corte_cirurgico:`<line x1="20" y1="50" x2="100" y2="14" stroke="#e2e8f0" stroke-width="4"/><circle cx="60" cy="32" r="14" fill="none" stroke="#ff384c" stroke-width="2" stroke-dasharray="4 3"/>`,
  muralha_cosmica:`<rect x="26" y="10" width="68" height="44" rx="4" fill="#2e1065" stroke="#c77dff" stroke-width="2.5"/><line x1="48" y1="10" x2="48" y2="54" stroke="#a855f7" stroke-width="2"/><line x1="72" y1="10" x2="72" y2="54" stroke="#a855f7" stroke-width="2"/>`,
  frenesi_contido:`<path d="M36 48 V22 L60 10 L84 22 V48 L60 58 Z" fill="#450a0a" stroke="#f59e0b" stroke-width="2.2"/><circle cx="60" cy="32" r="8" fill="#ff384c"/>`,
  drenar_sangue:`<path d="M34 14 L60 50 L86 14" fill="none" stroke="#dc2626" stroke-width="4"/><circle cx="60" cy="22" r="6" fill="#fde047"/>`,
  prisma_astral:`<polygon points="60,6 92,48 28,48" fill="#3b0764" stroke="#e9d5ff" stroke-width="2.2"/><line x1="14" y1="32" x2="44" y2="32" stroke="#fff" stroke-width="2"/><line x1="78" y1="32" x2="108" y2="20" stroke="#c77dff" stroke-width="2.5"/>`,
  pacto_de_ferro:`<rect x="34" y="14" width="52" height="36" fill="#334155" stroke="#cbd5e1" stroke-width="2.5"/><path d="M44 32 H76 M60 20 V44" stroke="#f87171" stroke-width="3.5"/>`,
  onda_de_choque:`<circle cx="60" cy="32" r="10" fill="#ff384c"/><circle cx="60" cy="32" r="20" fill="none" stroke="#fbbf24" stroke-width="2.2"/><circle cx="60" cy="32" r="29" fill="none" stroke="#ef4444" stroke-width="1.8" stroke-dasharray="6 4"/>`,
  extase_letal:`<polygon points="60,4 74,26 100,26 78,40 86,60 60,46 34,60 42,40 20,26 46,26" fill="#991b1b" stroke="#fde047" stroke-width="2"/>`,
  singularidade:`<circle cx="60" cy="32" r="14" fill="#05020a" stroke="#e9d5ff" stroke-width="2.5"/><ellipse cx="60" cy="32" rx="44" ry="14" fill="none" stroke="#c77dff" stroke-width="2"/>`,
  colapso_estelar:`<circle cx="60" cy="32" r="24" fill="#1e0b36" stroke="#fde047" stroke-width="2.5"/><path d="M16 12 L104 52 M104 12 L16 52" stroke="#fde047" stroke-width="3"/><circle cx="60" cy="32" r="7" fill="#fff"/>`,
  respiro_sangrento:`<path d="M60 54 C32 40 28 16 46 10 C54 7 60 18 60 18 C60 18 66 7 74 10 C92 16 88 40 60 54 Z" fill="#10b981" stroke="#a7f3d0" stroke-width="2"/><path d="M26 32 Q44 20 60 32 T94 32" fill="none" stroke="#fff" stroke-width="2.5"/>`,
  elixir_carmesim:`<path d="M52 8 L68 8 L68 18 L82 38 C84 48 76 56 60 56 C44 56 36 48 38 38 L52 18 Z" fill="#059669" stroke="#a7f3d0" stroke-width="2"/><circle cx="57" cy="40" r="5" fill="#ff384c"/><path d="M56 26 L64 26 M60 22 L60 30" stroke="#fff" stroke-width="2.2"/>`,
  ascensao_cosmica:`<circle cx="60" cy="32" r="26" fill="#240046" stroke="#fde047" stroke-width="2.5"/><polygon points="60,4 67,24 88,24 71,36 77,56 60,44 43,56 49,36 32,24 53,24" fill="#fde047" stroke="#c77dff" stroke-width="1.8"/>`,
  julgamento_estelar:`<circle cx="60" cy="32" r="25" fill="none" stroke="#fde047" stroke-width="2.2"/><polygon points="60,6 68,28 96,32 68,36 60,58 52,36 24,32 52,28" fill="#c77dff" stroke="#fef08a" stroke-width="2"/>`,
  cuther_meater:`<rect width="120" height="64" fill="#160408"/><polygon points="16,56 88,4 102,18 36,58" fill="#f8fafc" stroke="#ff1e38" stroke-width="2.5"/><path d="M10 22 L110 42" stroke="#c77dff" stroke-width="3"/><path d="M22 6 L98 58" stroke="#ff1e38" stroke-width="3.5"/>`,
  pulso_quebrado:`<path d="M24 18 L52 30 L46 38 L70 34 L96 48" fill="none" stroke="#d6d3d1" stroke-width="7" stroke-linecap="round"/><path d="M56 14 L66 50" stroke="#ef4444" stroke-width="3"/>`,

  sutura_de_guerra:`<path d="M36 10 H84 V36 L60 56 L36 36 Z" fill="#1f2937" stroke="#94a3b8" stroke-width="2.2"/><path d="M46 24 L74 42 M46 42 L74 24" stroke="#ef4444" stroke-width="3"/><path d="M60 16 V48 M48 32 H72" stroke="#34d399" stroke-width="2.8" opacity=".85"/>`,
  talho_persistente:`<path d="M18 46 Q56 14 102 18" stroke="#ef4444" stroke-width="4" fill="none"/><path d="M22 54 Q60 28 96 34" stroke="#fca5a5" stroke-width="2.5" fill="none"/><circle cx="78" cy="46" r="4" fill="#dc2626"/><circle cx="90" cy="40" r="3" fill="#dc2626"/>`,
  pulso_de_cacador:`<circle cx="60" cy="32" r="20" fill="none" stroke="#ff384c" stroke-width="2"/><line x1="30" y1="32" x2="90" y2="32" stroke="#fca5a5" stroke-width="1.8"/><line x1="60" y1="8" x2="60" y2="56" stroke="#fca5a5" stroke-width="1.8"/><path d="M54 32 H66 M60 26 V38" stroke="#34d399" stroke-width="3"/>`,
  prisma_defensivo:`<polygon points="60,6 92,24 80,54 40,54 28,24" fill="#0c4a6e" stroke="#7dd3fc" stroke-width="2.2"/><polygon points="60,14 78,28 70,46 50,46 42,28" fill="#3b0764" stroke="#e9d5ff" stroke-width="1.5"/>`,
  corte_de_fase:`<path d="M16 52 L98 10" stroke="#38bdf8" stroke-width="4"/><path d="M22 56 L104 14" stroke="#c77dff" stroke-width="2.2" stroke-dasharray="6 3"/><circle cx="60" cy="32" r="9" fill="none" stroke="#bae6fd" stroke-width="2"/>`,
  sobrecarga_azul:`<circle cx="60" cy="32" r="23" fill="#0c4a6e" stroke="#38bdf8" stroke-width="2.4"/><polygon points="64,10 46,34 60,34 54,54 76,28 62,28" fill="#fde047" stroke="#bae6fd" stroke-width="1.4"/>`,
  ruptura_nexus:`<polygon points="18,12 102,52 94,56 14,18" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.8"/><circle cx="60" cy="32" r="18" fill="none" stroke="#a855f7" stroke-width="2.2" stroke-dasharray="5 3"/><circle cx="60" cy="32" r="6" fill="#ff1e38"/>`,
  eclipse_interno:`<circle cx="60" cy="32" r="22" fill="#2e1065" stroke="#fde047" stroke-width="2"/><circle cx="65" cy="30" r="16" fill="#07040e"/><path d="M14 48 Q60 12 106 20" stroke="#c77dff" stroke-width="2.8" fill="none"/>`,
  ultima_advertencia:`<polygon points="60,6 98,56 22,56" fill="#450a0a" stroke="#fbbf24" stroke-width="2.4"/><rect x="57" y="21" width="6" height="17" fill="#fde047"/><circle cx="60" cy="46" r="3.5" fill="#fde047"/>`,
  protocolo_zero:`<rect x="26" y="10" width="68" height="44" rx="4" fill="#180a16" stroke="#ff384c" stroke-width="2"/><circle cx="60" cy="32" r="12" fill="none" stroke="#c77dff" stroke-width="2"/><line x1="34" y1="50" x2="86" y2="14" stroke="#f87171" stroke-width="3"/>`
};

function injectStaticVectorIcons(){
  renderMenuHero(typeof settings!=='undefined'?settings.theme:'noir');
  renderArenaBackground(0);
  [['ico-menu-play','play',18],['ico-menu-tut','terminal',18],['ico-menu-comp','scroll',18],['ico-menu-cfg','wrench',18],
   ['ico-top-credits','coin',16],['ico-top-list','scroll',16],['ico-shop-hdr','shop',15],
   ['ico-comp-title','scroll',20],['ico-tab-cards','cards',15],['ico-tab-enemies','skull',15],['ico-tab-meta','eye',15],['ico-tab-ach','trophy',15],['ico-tab-log','scroll',15],
   ['ico-chap-hdr','book',20],['ico-lock-chap2','lock',15],['ico-lock-chap3','lock',15],['ico-map-hdr','map',20],['ico-reset-run','refresh',14],
   ['ico-db-hdr','cards',20],['ico-pre-sangue','blood',14],['ico-pre-aura','aura',14],['ico-pre-raiva','fire',14],['ico-pre-hib','sword',14],['ico-pre-sup','crown',14],['ico-db-reroll','dice',14],['ico-db-rand','lightning',14],
   ['ico-inv-btn','backpack',15],
   ['ico-set-hdr','wrench',20],['ico-set-ok','check',14],['ico-set-layout','cards',16],['ico-set-theme','star',16],['ico-set-music','music',16],['ico-mcat-mel','rain',14],
   ['ico-mcat-aura','aura',14],['ico-mcat-norm','headphones',14],['ico-m-next','next',14],['ico-m-folder','folder',14],
   ['ico-set-sound','sound',16],['ico-set-blood','blood',16],['ico-set-game','gamepad',16],
   ['ico-target-ban','crosshair',18],['ico-pile-draw','draw',14],['ico-pile-disc','discard',14],['ico-pile-deck','cards',14],['ico-end-turn','arrow',14],
   ['ico-rew-upg','cleaver',14],['ico-rew-cred','coin',14]
  ].forEach(([id,k,sz])=>{const el=document.getElementById(id);if(el)el.innerHTML=vi(k,sz)});
  const b1=document.getElementById('chap1-banner'),b2=document.getElementById('chap2-banner'),b3=document.getElementById('chap3-banner');
  if(b1)b1.innerHTML=`<svg viewBox="0 0 420 90"><rect width="420" height="90" fill="#12090e"/><path d="M0 70 L120 40 L260 55 L420 20 L420 90 L0 90 Z" fill="#1f1218"/><circle cx="320" cy="40" r="36" fill="#9d4edd" opacity=".28"/><polygon points="55,15 88,15 88,58 55,66" fill="#f1f5f9" stroke="#475569" stroke-width="2" transform="rotate(-14 70 40)"/><path d="M62 20 L84 42 L60 56 Z" fill="#dc2626"/><rect x="140" y="25" width="140" height="4" fill="#ff384c" opacity=".8"/><rect x="140" y="38" width="95" height="3" fill="#94a3b8" opacity=".48"/><rect x="140" y="50" width="120" height="3" fill="#94a3b8" opacity=".35"/></svg>`;
  if(b2)b2.innerHTML=`<svg viewBox="0 0 420 90"><rect width="420" height="90" fill="#07121c"/><g stroke="#1e3a5f" stroke-width="1.5" fill="none"><line x1="0" y1="22" x2="420" y2="22"/><line x1="0" y1="45" x2="420" y2="45"/><line x1="0" y1="68" x2="420" y2="68"/></g><circle cx="95" cy="45" r="32" fill="#0ea5e9" opacity=".2"/><rect x="65" y="20" width="60" height="50" rx="4" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/><path d="M80 34 H110 M80 45 H110 M80 56 H100" stroke="#7dd3fc" stroke-width="3"/><rect x="165" y="26" width="180" height="5" fill="#38bdf8" opacity=".6"/><rect x="165" y="42" width="130" height="4" fill="#94a3b8" opacity=".42"/><rect x="165" y="56" width="155" height="4" fill="#94a3b8" opacity=".3"/></svg>`;
  if(b3)b3.innerHTML=`<svg viewBox="0 0 420 90"><rect width="420" height="90" fill="#0e0619"/><circle cx="210" cy="45" r="58" fill="#9333ea" opacity=".28"/><circle cx="210" cy="45" r="34" fill="none" stroke="#c77dff" stroke-width="2" stroke-dasharray="6 4"/><rect x="188" y="10" width="44" height="70" rx="6" fill="#1e1036" stroke="#e9d5ff" stroke-width="2"/><circle cx="210" cy="45" r="10" fill="#7e22ce" stroke="#fde047" stroke-width="1.8"/><path d="M40 72 L165 28 M255 62 L380 18" stroke="#f0abfc" stroke-width="2.5" opacity=".75"/></svg>`;
}
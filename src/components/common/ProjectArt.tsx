/** Abstract stand-ins, drawn in our poster style, until we have project screenshots. */

export function WebsiteArt() {
    return (
        <svg viewBox="0 0 560 350" aria-hidden="true">
            <defs>
                <linearGradient id="web-bg" x1="0" y1="0" x2="1" y2="1">
                    <stop stopColor="#8fd0ff" /><stop offset="1" stopColor="#2f78d6" />
                </linearGradient>
                <linearGradient id="web-hero" x1="0" y1="1" x2="1" y2="0">
                    <stop stopColor="#f97313" /><stop offset="1" stopColor="#ffd260" />
                </linearGradient>
            </defs>
            <rect width="560" height="350" fill="url(#web-bg)" />
            <path d="M0 58h560M0 116h560M0 174h560M0 232h560M0 290h560M70 0v350M140 0v350M210 0v350M280 0v350M350 0v350M420 0v350M490 0v350" stroke="#fff" strokeOpacity=".2" />
            <rect x="76" y="58" width="420" height="320" rx="16" fill="#123a86" fillOpacity=".25" />
            <rect x="70" y="48" width="420" height="330" rx="16" fill="#fff" />
            <circle cx="92" cy="68" r="5" fill="#fe8d3c" /><circle cx="108" cy="68" r="5" fill="#ffac30" /><circle cx="124" cy="68" r="5" fill="#1955b3" />
            <rect x="70" y="88" width="420" height="126" fill="url(#web-hero)" />
            <rect x="98" y="114" width="170" height="18" rx="9" fill="#fff" /><rect x="98" y="142" width="120" height="18" rx="9" fill="#fff" />
            <rect x="98" y="174" width="76" height="22" rx="11" fill="#522d14" />
            <rect x="336" y="108" width="126" height="86" rx="10" fill="#fff" />
            <circle cx="436" cy="131" r="10" fill="#ffac30" /><path d="m346 184 32-42 22 26 14-15 28 31z" fill="#1955b3" />
            <rect x="98" y="238" width="112" height="76" rx="10" fill="#e6f1ff" /><rect x="224" y="238" width="112" height="76" rx="10" fill="#ffe6d3" /><rect x="350" y="238" width="112" height="76" rx="10" fill="#fff4e3" />
            <rect x="98" y="326" width="80" height="8" rx="4" fill="#d9d9d9" /><rect x="224" y="326" width="92" height="8" rx="4" fill="#d9d9d9" /><rect x="350" y="326" width="70" height="8" rx="4" fill="#d9d9d9" />
        </svg>
    )
}

export function AuditArt() {
    return (
        <svg viewBox="0 0 560 350" aria-hidden="true">
            <defs>
                <linearGradient id="audit-bg" x1="0" y1="0" x2="1" y2="1">
                    <stop stopColor="#ffd58a" /><stop offset="1" stopColor="#fe8d3c" />
                </linearGradient>
                <linearGradient id="audit-card" x1="0" y1="0" x2="0" y2="1">
                    <stop stopColor="#2f78d6" /><stop offset="1" stopColor="#1748a8" />
                </linearGradient>
            </defs>
            <rect width="560" height="350" fill="url(#audit-bg)" />
            <path d="M0 58h560M0 116h560M0 174h560M0 232h560M0 290h560M70 0v350M140 0v350M210 0v350M280 0v350M350 0v350M420 0v350M490 0v350" stroke="#fff" strokeOpacity=".3" />
            {/* before: wireframe */}
            <rect x="92" y="54" width="150" height="320" rx="24" fill="#fff" fillOpacity=".55" stroke="#522d14" strokeWidth="2.5" strokeDasharray="7 6" />
            <g fill="none" stroke="#522d14" strokeWidth="2.5">
                <rect x="110" y="86" width="114" height="66" rx="6" /><path d="m110 86 114 66M224 86l-114 66" />
                <rect x="110" y="168" width="114" height="26" rx="6" /><rect x="110" y="206" width="114" height="26" rx="6" /><rect x="110" y="244" width="114" height="26" rx="6" /><rect x="110" y="282" width="52" height="40" rx="6" /><rect x="172" y="282" width="52" height="40" rx="6" />
            </g>
            <circle cx="224" cy="86" r="13" fill="#1955b3" /><circle cx="110" cy="219" r="13" fill="#1955b3" />
            <path d="M220 86h8M224 82v8M106 219h8M110 215v8" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M258 172c18-16 34-16 50 0m0 0-3-14m3 14-14 1" fill="none" stroke="#522d14" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            {/* after */}
            <rect x="330" y="40" width="156" height="330" rx="26" fill="#522d14" fillOpacity=".22" />
            <rect x="324" y="30" width="156" height="340" rx="26" fill="#fff" />
            <rect x="340" y="60" width="124" height="84" rx="14" fill="url(#audit-card)" />
            <rect x="354" y="78" width="66" height="10" rx="5" fill="#fff" /><rect x="354" y="96" width="44" height="10" rx="5" fill="#fff" fillOpacity=".6" />
            <rect x="340" y="160" width="124" height="38" rx="12" fill="#fff4e3" /><rect x="340" y="208" width="124" height="38" rx="12" fill="#fff4e3" /><rect x="340" y="256" width="124" height="38" rx="12" fill="#fff4e3" />
            <g fill="#fe8d3c"><rect x="351" y="171" width="16" height="16" rx="5" /><rect x="351" y="219" width="16" height="16" rx="5" /><rect x="351" y="267" width="16" height="16" rx="5" /></g>
            <path d="m355 179 3 3 6-6M355 227l3 3 6-6M355 275l3 3 6-6" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
            <g fill="#dcc9b6"><rect x="376" y="175" width="68" height="8" rx="4" /><rect x="376" y="223" width="52" height="8" rx="4" /><rect x="376" y="271" width="60" height="8" rx="4" /></g>
            <rect x="340" y="308" width="124" height="30" rx="15" fill="#fe8d3c" />
        </svg>
    )
}

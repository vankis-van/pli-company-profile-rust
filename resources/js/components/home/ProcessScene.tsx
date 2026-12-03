import type { CSSProperties } from 'react';

import bell1 from '../../../images/pli/brands/bell1.png';
import hydropure from '../../../images/pli/brands/hydropure.png';
import ichiro from '../../../images/pli/brands/ichiro.png';
import repsol from '../../../images/pli/brands/repsol.png';
import unitedOil from '../../../images/pli/brands/united-oil.png';
import usLube from '../../../images/pli/brands/us-lube.png';
import logo from '../../../images/pli/logo.png';

export const sceneLabels = [
    'Illustration: a PLI tanker berths alongside the jetty and the loading arm connects to its manifold',
    'Illustration: the tank farm, with the level gauges of fourteen base oil tanks filling',
    'Illustration: the drum filling line, a 200 litre drum is filled, labelled and checked, beside a pallet of small packs for United Oil, Bell1, Ichiro, Repsol, US Lube and Hydropure',
];

/** The illustrated berth → store → fill scenes; `active` picks which one is shown. */
export default function ProcessScene({ active }: { active: number }) {
    const scene = (n: number): CSSProperties => ({
        opacity: active === n ? 1 : 0,
        pointerEvents: active === n ? 'auto' : 'none',
    });

    return (
        <svg
            viewBox="0 0 760 520"
            role="img"
            aria-label={sceneLabels[active]}
            className="block h-auto w-full rounded-2xl bg-white"
        >
            <defs>
                <linearGradient id="gSky" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#D6E2F2" />
                    <stop offset="1" stopColor="#F7F8FA" />
                </linearGradient>
                <linearGradient id="gSea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#1C5AAB" />
                    <stop offset="1" stopColor="#0B2F60" />
                </linearGradient>
                <linearGradient id="gHull" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#1C5AAB" />
                    <stop offset="1" stopColor="#0B2F60" />
                </linearGradient>
                <linearGradient id="gTank" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor="#B0B7C3" />
                    <stop offset=".3" stopColor="#FFFFFF" />
                    <stop offset=".65" stopColor="#E5E8EE" />
                    <stop offset="1" stopColor="#8A919F" />
                </linearGradient>
                <linearGradient id="gTankB" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor="#D2D7E0" />
                    <stop offset=".3" stopColor="#F7F8FA" />
                    <stop offset=".65" stopColor="#E5E8EE" />
                    <stop offset="1" stopColor="#B0B7C3" />
                </linearGradient>
                <linearGradient id="gDrum" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor="#0B2F60" />
                    <stop offset=".28" stopColor="#3A6DB5" />
                    <stop offset=".5" stopColor="#1C5AAB" />
                    <stop offset="1" stopColor="#071F40" />
                </linearGradient>
                <linearGradient id="gBare" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor="#8A919F" />
                    <stop offset=".28" stopColor="#E5E8EE" />
                    <stop offset=".5" stopColor="#B0B7C3" />
                    <stop offset="1" stopColor="#667081" />
                </linearGradient>
                <linearGradient id="gSteel" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor="#8A919F" />
                    <stop offset=".45" stopColor="#F1F3F6" />
                    <stop offset="1" stopColor="#8A919F" />
                </linearGradient>
                <linearGradient id="gWall" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#F7F8FA" />
                    <stop offset="1" stopColor="#E5E8EE" />
                </linearGradient>
            </defs>

            {/* SCENE 1 · tanker berths at the jetty */}
            <g id="sc1" className="scn" style={scene(0)}>
                <rect width="760" height="520" fill="url(#gSky)" />
                <g id="cl1a">
                    <g id="c1a" fill="#fff" opacity=".9" transform="translate(150 90) scale(1)">
                        <ellipse cx="0" cy="0" rx="34" ry="12" />
                        <ellipse cx="-16" cy="-8" rx="16" ry="12" />
                        <ellipse cx="10" cy="-12" rx="20" ry="15" />
                    </g>
                </g>
                <g id="cl1b">
                    <g id="c1b" fill="#fff" opacity=".9" transform="translate(560 130) scale(.7)">
                        <ellipse cx="0" cy="0" rx="34" ry="12" />
                        <ellipse cx="-16" cy="-8" rx="16" ry="12" />
                        <ellipse cx="10" cy="-12" rx="20" ry="15" />
                    </g>
                </g>
                <path d="M0 318 V302 C60 296 120 300 190 294 C240 290 300 296 360 298 V318 Z" fill="#C9D6EA" />
                <g fill="#A9C1E2">
                    <rect x="120" y="282" width="26" height="16" />
                    <rect x="152" y="286" width="20" height="12" />
                    <rect x="178" y="278" width="30" height="18" />
                    <rect x="226" y="262" width="5" height="32" />
                </g>
                <rect y="318" width="760" height="202" fill="url(#gSea)" />
                <g id="jetty">
                    <g fill="#4B5462">
                        <rect x="220" y="292" width="6" height="30" />
                        <rect x="300" y="292" width="6" height="30" />
                        <rect x="380" y="292" width="6" height="30" />
                        <rect x="460" y="292" width="6" height="30" />
                        <rect x="540" y="292" width="6" height="30" />
                        <rect x="620" y="292" width="6" height="30" />
                        <rect x="700" y="292" width="6" height="30" />
                    </g>
                    <rect x="196" y="284" width="564" height="9" fill="#667081" />
                    <path
                        d="M196 274 H760 M210 274 V284 M260 274 V284 M310 274 V284 M360 274 V284 M410 274 V284 M460 274 V284 M510 274 V284 M560 274 V284 M610 274 V284 M660 274 V284 M710 274 V284"
                        stroke="#8A919F"
                        strokeWidth="2"
                    />
                    <path d="M196 280 H760" stroke="#B0B7C3" strokeWidth="3" />
                    <rect x="628" y="246" width="64" height="38" fill="#F7F8FA" stroke="#D2D7E0" />
                    <rect x="624" y="240" width="72" height="8" fill="#134E9E" />
                    <rect x="638" y="256" width="20" height="12" fill="#A9C1E2" />
                    <rect x="664" y="256" width="20" height="12" fill="#A9C1E2" />
                    <path d="M724 284 V196 M716 196 H732" stroke="#667081" strokeWidth="3" />
                    <circle id="beacon" cx="724" cy="194" r="4" fill="#F5C400" />
                </g>
                <g id="arms" fill="none" strokeLinecap="round">
                    <path d="M330 284 V206" stroke="#B87A00" strokeWidth="10" />
                    <rect x="334" y="196" width="20" height="14" fill="#4B5462" stroke="none" />
                    <path d="M330 206 L298 168" stroke="#F5C400" strokeWidth="7" />
                    <path d="M298 168 L296 250" stroke="#F5C400" strokeWidth="6" />
                    <circle cx="330" cy="206" r="6" fill="#1B1D22" stroke="none" />
                    <circle cx="298" cy="168" r="5" fill="#1B1D22" stroke="none" />
                </g>
                <g id="ship">
                    <path
                        d="M60 280 H498 C510 280 520 284 524 292 L512 334 C510 340 504 344 496 344 H86 C74 344 66 338 62 330 L52 292 C50 284 54 280 60 280 Z"
                        fill="url(#gHull)"
                    />
                    <path d="M60 322 H516 L514 329 H61 Z" fill="#FF561D" />
                    <rect x="56" y="276" width="466" height="5" fill="#4B5462" />
                    <path d="M150 266 H480" stroke="#8A919F" strokeWidth="2" />
                    <path d="M150 271 H480" stroke="#B0B7C3" strokeWidth="3" />
                    <path
                        d="M170 266 V276 M200 266 V276 M230 266 V276 M260 266 V276 M330 266 V276 M360 266 V276 M390 266 V276 M420 266 V276 M450 266 V276"
                        stroke="#8A919F"
                        strokeWidth="1.5"
                    />
                    <rect x="288" y="254" width="16" height="22" fill="#F5C400" />
                    <rect x="284" y="250" width="24" height="6" fill="#B87A00" />
                    <path
                        d="M256 276 V236 L284 226"
                        fill="none"
                        stroke="#FF561D"
                        strokeWidth="3"
                        strokeLinecap="round"
                    />
                    <path d="M490 276 V236" stroke="#3A414D" strokeWidth="3" />
                    <circle cx="490" cy="234" r="3" fill="#FF561D" />
                    <path d="M96 198 L100 166 H120 L122 198 Z" fill="#F7F8FA" stroke="#D2D7E0" />
                    <rect x="98" y="172" width="23" height="8" fill="#FF561D" />
                    <rect x="99" y="162" width="22" height="5" fill="#1B1D22" />
                    <rect x="78" y="214" width="72" height="62" fill="#F7F8FA" stroke="#D2D7E0" />
                    <rect x="70" y="198" width="88" height="18" fill="#fff" stroke="#D2D7E0" />
                    <g fill="#0B2F60">
                        <rect x="76" y="203" width="8" height="6" />
                        <rect x="88" y="203" width="8" height="6" />
                        <rect x="100" y="203" width="8" height="6" />
                        <rect x="112" y="203" width="8" height="6" />
                        <rect x="124" y="203" width="8" height="6" />
                        <rect x="136" y="203" width="8" height="6" />
                        <rect x="148" y="203" width="6" height="6" />
                    </g>
                    <g fill="#6E94CC">
                        <rect x="86" y="226" width="6" height="5" />
                        <rect x="98" y="226" width="6" height="5" />
                        <rect x="110" y="226" width="6" height="5" />
                        <rect x="122" y="226" width="6" height="5" />
                        <rect x="134" y="226" width="6" height="5" />
                        <rect x="86" y="242" width="6" height="5" />
                        <rect x="98" y="242" width="6" height="5" />
                        <rect x="110" y="242" width="6" height="5" />
                        <rect x="122" y="242" width="6" height="5" />
                        <rect x="134" y="242" width="6" height="5" />
                        <rect x="86" y="258" width="6" height="5" />
                        <rect x="98" y="258" width="6" height="5" />
                        <rect x="110" y="258" width="6" height="5" />
                        <rect x="122" y="258" width="6" height="5" />
                        <rect x="134" y="258" width="6" height="5" />
                    </g>
                    <path d="M140 198 V178 M132 184 H148" stroke="#3A414D" strokeWidth="2" />
                    <rect x="150" y="234" width="22" height="10" rx="5" fill="#FF561D" />
                </g>
                <rect y="336" width="760" height="184" fill="url(#gSea)" />
                <g id="waves" fill="none" stroke="#6E94CC" strokeWidth="2" strokeLinecap="round" opacity=".6">
                    <path d="M30 364 h40 M140 384 h60 M262 360 h30 M420 378 h50 M600 358 h40 M680 396 h50 M90 426 h70 M330 440 h60 M520 420 h40 M200 474 h50 M610 466 h60 M40 498 h40 M440 492 h50" />
                </g>

                <rect id="couple" x="290" y="246" width="12" height="6" fill="#FF561D" />
            </g>

            {/* SCENE 2 · tank farm */}
            <g id="sc2" className="scn" style={scene(1)}>
                <rect width="760" height="520" fill="url(#gSky)" />
                <g id="cl2a">
                    <g id="c2a" fill="#fff" opacity=".9" transform="translate(220 100) scale(.9)">
                        <ellipse cx="0" cy="0" rx="34" ry="12" />
                        <ellipse cx="-16" cy="-8" rx="16" ry="12" />
                        <ellipse cx="10" cy="-12" rx="20" ry="15" />
                    </g>
                </g>
                <g id="cl2b">
                    <g id="c2b" fill="#fff" opacity=".9" transform="translate(620 70) scale(.6)">
                        <ellipse cx="0" cy="0" rx="34" ry="12" />
                        <ellipse cx="-16" cy="-8" rx="16" ry="12" />
                        <ellipse cx="10" cy="-12" rx="20" ry="15" />
                    </g>
                </g>
                <g id="tanksBack">
                    <g className="tk">
                        <rect x="95" y="206" width="60" height="120" fill="url(#gTankB)" />
                        <path d="M95 206 Q125 194 155 206 Z" fill="#E5E8EE" />
                        <rect x="121" y="214" width="8" height="40" fill="#fff" stroke="#B0B7C3" />
                        <rect className="lvl" data-b="253" x="122" y="226" width="6" height="27" fill="#FF561D" />
                    </g>
                    <g className="tk">
                        <rect x="188" y="206" width="60" height="120" fill="url(#gTankB)" />
                        <path d="M188 206 Q218 194 248 206 Z" fill="#E5E8EE" />
                        <rect x="214" y="214" width="8" height="40" fill="#fff" stroke="#B0B7C3" />
                        <rect className="lvl" data-b="253" x="215" y="230" width="6" height="23" fill="#FF561D" />
                    </g>
                    <g className="tk">
                        <rect x="281" y="206" width="60" height="120" fill="url(#gTankB)" />
                        <path d="M281 206 Q311 194 341 206 Z" fill="#E5E8EE" />
                        <rect x="307" y="214" width="8" height="40" fill="#fff" stroke="#B0B7C3" />
                        <rect className="lvl" data-b="253" x="308" y="222" width="6" height="31" fill="#FF561D" />
                    </g>
                    <g className="tk">
                        <rect x="374" y="206" width="60" height="120" fill="url(#gTankB)" />
                        <path d="M374 206 Q404 194 434 206 Z" fill="#E5E8EE" />
                        <rect x="400" y="214" width="8" height="40" fill="#fff" stroke="#B0B7C3" />
                        <rect className="lvl" data-b="253" x="401" y="232" width="6" height="21" fill="#FF561D" />
                    </g>
                    <g className="tk">
                        <rect x="467" y="206" width="60" height="120" fill="url(#gTankB)" />
                        <path d="M467 206 Q497 194 527 206 Z" fill="#E5E8EE" />
                        <rect x="493" y="214" width="8" height="40" fill="#fff" stroke="#B0B7C3" />
                        <rect className="lvl" data-b="253" x="494" y="224" width="6" height="29" fill="#FF561D" />
                    </g>
                    <g className="tk">
                        <rect x="560" y="206" width="60" height="120" fill="url(#gTankB)" />
                        <path d="M560 206 Q590 194 620 206 Z" fill="#E5E8EE" />
                        <rect x="586" y="214" width="8" height="40" fill="#fff" stroke="#B0B7C3" />
                        <rect className="lvl" data-b="253" x="587" y="228" width="6" height="25" fill="#FF561D" />
                    </g>
                    <g className="tk">
                        <rect x="653" y="206" width="60" height="120" fill="url(#gTankB)" />
                        <path d="M653 206 Q683 194 713 206 Z" fill="#E5E8EE" />
                        <rect x="679" y="214" width="8" height="40" fill="#fff" stroke="#B0B7C3" />
                        <rect className="lvl" data-b="253" x="680" y="234" width="6" height="19" fill="#FF561D" />
                    </g>
                </g>
                <g id="tanksFront">
                    <g className="tk">
                        <rect x="38" y="270" width="84" height="142" fill="url(#gTank)" />
                        <path d="M38 270 Q80 254 122 270 Z" fill="#F1F3F6" stroke="#D2D7E0" />
                        <rect x="38" y="270" width="84" height="7" fill="#134E9E" />
                        <rect x="98" y="290" width="10" height="100" fill="#fff" stroke="#B0B7C3" />
                        <rect className="lvl" data-b="389" x="99" y="318" width="8" height="71" fill="#FF561D" />
                    </g>
                    <g className="tk">
                        <rect x="138" y="270" width="84" height="142" fill="url(#gTank)" />
                        <path d="M138 270 Q180 254 222 270 Z" fill="#F1F3F6" stroke="#D2D7E0" />
                        <rect x="138" y="270" width="84" height="7" fill="#134E9E" />
                        <rect x="198" y="290" width="10" height="100" fill="#fff" stroke="#B0B7C3" />
                        <rect className="lvl" data-b="389" x="199" y="330" width="8" height="59" fill="#FF561D" />
                    </g>
                    <g className="tk">
                        <rect x="238" y="270" width="84" height="142" fill="url(#gTank)" />
                        <path d="M238 270 Q280 254 322 270 Z" fill="#F1F3F6" stroke="#D2D7E0" />
                        <rect x="238" y="270" width="84" height="7" fill="#134E9E" />
                        <rect x="298" y="290" width="10" height="100" fill="#fff" stroke="#B0B7C3" />
                        <rect className="lvl" data-b="389" x="299" y="308" width="8" height="81" fill="#FF561D" />
                    </g>
                    <g className="tk">
                        <rect x="338" y="270" width="84" height="142" fill="url(#gTank)" />
                        <path d="M338 270 Q380 254 422 270 Z" fill="#F1F3F6" stroke="#D2D7E0" />
                        <rect x="338" y="270" width="84" height="7" fill="#134E9E" />
                        <rect x="398" y="290" width="10" height="100" fill="#fff" stroke="#B0B7C3" />
                        <rect className="lvl" data-b="389" x="399" y="340" width="8" height="49" fill="#FF561D" />
                        <path
                            d="M342 410 V280 M350 410 V280 M342 300 H350 M342 320 H350 M342 340 H350 M342 360 H350 M342 380 H350 M342 400 H350"
                            stroke="#667081"
                            strokeWidth="1.5"
                        />
                    </g>
                    <g className="tk">
                        <rect x="438" y="270" width="84" height="142" fill="url(#gTank)" />
                        <path d="M438 270 Q480 254 522 270 Z" fill="#F1F3F6" stroke="#D2D7E0" />
                        <rect x="438" y="270" width="84" height="7" fill="#134E9E" />
                        <rect x="498" y="290" width="10" height="100" fill="#fff" stroke="#B0B7C3" />
                        <rect className="lvl" data-b="389" x="499" y="314" width="8" height="75" fill="#FF561D" />
                    </g>
                    <g className="tk">
                        <rect x="538" y="270" width="84" height="142" fill="url(#gTank)" />
                        <path d="M538 270 Q580 254 622 270 Z" fill="#F1F3F6" stroke="#D2D7E0" />
                        <rect x="538" y="270" width="84" height="7" fill="#134E9E" />
                        <rect x="598" y="290" width="10" height="100" fill="#fff" stroke="#B0B7C3" />
                        <rect className="lvl" data-b="389" x="599" y="326" width="8" height="63" fill="#FF561D" />
                    </g>
                    <g className="tk">
                        <rect x="638" y="270" width="84" height="142" fill="url(#gTank)" />
                        <path d="M638 270 Q680 254 722 270 Z" fill="#F1F3F6" stroke="#D2D7E0" />
                        <rect x="638" y="270" width="84" height="7" fill="#134E9E" />
                        <rect x="698" y="290" width="10" height="100" fill="#fff" stroke="#B0B7C3" />
                        <rect className="lvl" data-b="389" x="699" y="304" width="8" height="85" fill="#FF561D" />
                    </g>
                </g>
                <rect x="20" y="404" width="720" height="16" fill="#D2D7E0" />
                <rect y="420" width="760" height="100" fill="#E5E8EE" />
                <path
                    d="M80 412 V432 M180 412 V432 M280 412 V432 M380 412 V432 M480 412 V432 M580 412 V432 M680 412 V432"
                    stroke="#8A919F"
                    strokeWidth="4"
                />
                <path d="M20 434 H740" stroke="#8A919F" strokeWidth="5" />
                <path d="M20 444 H740" stroke="#B0B7C3" strokeWidth="4" />
                <path
                    id="pipeFlow"
                    d="M20 434 H740"
                    stroke="#FF561D"
                    strokeWidth="2"
                    strokeDasharray="10 16"
                    strokeLinecap="round"
                    opacity="0"
                />
                <g fill="none" stroke="#F5C400" strokeWidth="2.5">
                    <circle cx="80" cy="424" r="4" />
                    <circle cx="180" cy="424" r="4" />
                    <circle cx="280" cy="424" r="4" />
                    <circle cx="380" cy="424" r="4" />
                    <circle cx="480" cy="424" r="4" />
                    <circle cx="580" cy="424" r="4" />
                    <circle cx="680" cy="424" r="4" />
                </g>
            </g>

            {/* SCENE 3 · blending hall, drum filling line */}
            <g id="sc3" className="scn" style={scene(2)}>
                <rect width="760" height="520" fill="url(#gWall)" />
                <path
                    d="M95 0 V440 M190 0 V440 M285 0 V440 M475 0 V440 M570 0 V440 M665 0 V440"
                    stroke="#E5E8EE"
                    strokeWidth="2"
                />
                <g fill="#D6E2F2">
                    <rect x="40" y="56" width="110" height="40" rx="2" />
                    <rect x="510" y="56" width="110" height="40" rx="2" />
                </g>
                <g fill="none" stroke="#fff" strokeWidth="2">
                    <path d="M95 56 V96 M565 56 V96" />
                </g>
                <circle cx="680" cy="150" r="20" fill="#134E9E" />
                <path
                    d="M669 156 h22 M672 156 a8 8 0 0 1 16 0"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                />
                <rect y="440" width="760" height="80" fill="#D2D7E0" />
                <rect y="440" width="760" height="3" fill="#B0B7C3" />
                <rect y="478" width="760" height="5" fill="#F5C400" />
                <path d="M380 0 V122" stroke="url(#gSteel)" strokeWidth="12" />
                <rect x="370" y="30" width="20" height="6" fill="#8A919F" />
                <circle cx="380" cy="60" r="13" fill="none" stroke="#F5C400" strokeWidth="4" />
                <path d="M380 47 V73 M367 60 H393" stroke="#F5C400" strokeWidth="2" />
                <rect x="372" y="86" width="16" height="28" rx="3" fill="#fff" stroke="#8A919F" strokeWidth="2" />
                <rect id="flow" x="375" y="89" width="10" height="22" rx="2" fill="#FF561D" opacity=".25" />
                <rect x="296" y="130" width="14" height="272" fill="#134E9E" />
                <rect x="450" y="130" width="14" height="272" fill="#134E9E" />
                <rect x="284" y="120" width="192" height="22" fill="#0F3F80" />
                <path d="M310 160 L340 142 M450 160 L420 142" stroke="#0F3F80" strokeWidth="5" />
                <rect x="356" y="142" width="48" height="40" rx="4" fill="#E5E8EE" stroke="#8A919F" />
                <rect x="364" y="150" width="14" height="8" rx="1" fill="#1E8A5A" />
                <rect x="370" y="182" width="20" height="26" fill="#B0B7C3" />
                <g id="nozzle">
                    <rect x="376" y="206" width="8" height="64" fill="url(#gSteel)" />
                    <rect x="373" y="262" width="14" height="10" rx="2" fill="#4B5462" />
                </g>
                <rect x="464" y="236" width="12" height="6" fill="#4B5462" />
                <rect x="476" y="196" width="128" height="66" rx="5" fill="#1B1D22" stroke="#4B5462" strokeWidth="2" />
                <g id="hmi">
                    <path
                        id="hmiLine"
                        d="M488 224 l10 -6 l10 4 l10 -9 l10 7 l10 -4 l10 5 l10 -8 l10 6 l10 -3 l4 1"
                        fill="none"
                        stroke="#FF8E68"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <rect x="488" y="240" width="104" height="8" rx="4" fill="#3A414D" />
                    <rect id="hmiBar" x="488" y="240" width="0" height="8" rx="4" fill="#2BB673" />
                    <circle id="hmiDot" cx="590" cy="207" r="3" fill="#2BB673" />
                </g>

                <g fill="#667081">
                    <rect x="40" y="412" width="8" height="28" />
                    <rect x="200" y="412" width="8" height="28" />
                    <rect x="520" y="412" width="8" height="28" />
                    <rect x="700" y="412" width="8" height="28" />
                </g>
                <rect y="400" width="760" height="12" fill="#8A919F" />
                <rect y="400" width="760" height="3" fill="#B0B7C3" />
                <path
                    id="conv"
                    d="M8 406 H760"
                    stroke="#4B5462"
                    strokeWidth="7"
                    strokeDasharray="0 24"
                    strokeLinecap="round"
                />
                <rect x="318" y="398" width="124" height="6" fill="#3A414D" />
                <g id="drumL">
                    <rect x="150" y="274" width="88" height="126" rx="5" fill="url(#gBare)" />
                    <rect x="148" y="272" width="92" height="6" rx="3" fill="#8A919F" />
                    <rect x="148" y="396" width="92" height="5" rx="2" fill="#667081" />
                    <rect x="150" y="312" width="88" height="4" fill="#F1F3F6" opacity=".8" />
                    <rect x="150" y="356" width="88" height="4" fill="#F1F3F6" opacity=".8" />
                    <rect x="186" y="268" width="12" height="5" fill="#B0B7C3" />
                    <rect x="218" y="268" width="8" height="5" fill="#B0B7C3" />
                </g>
                <g id="drumR">
                    <rect x="560" y="274" width="88" height="126" rx="5" fill="url(#gDrum)" />
                    <rect x="558" y="272" width="92" height="6" rx="3" fill="#0F3F80" />
                    <rect x="558" y="396" width="92" height="5" rx="2" fill="#071F40" />
                    <rect x="560" y="312" width="88" height="4" fill="#6E94CC" opacity=".7" />
                    <rect x="560" y="356" width="88" height="4" fill="#6E94CC" opacity=".7" />
                    <rect x="574" y="322" width="60" height="30" rx="2" fill="#fff" />
                    <rect x="574" y="322" width="60" height="6" fill="#FF561D" />
                    <image href={logo} x="576" y="328" width="56" height="23" preserveAspectRatio="xMidYMid meet" />
                    <rect x="596" y="266" width="12" height="7" rx="1" fill="#C4321F" />
                    <rect x="628" y="268" width="8" height="5" fill="#B0B7C3" />
                </g>
                <g id="drumC">
                    <rect x="336" y="274" width="88" height="126" rx="5" fill="url(#gDrum)" />
                    <rect x="334" y="272" width="92" height="6" rx="3" fill="#0F3F80" />
                    <rect x="334" y="396" width="92" height="5" rx="2" fill="#071F40" />
                    <rect x="336" y="312" width="88" height="4" fill="#6E94CC" opacity=".7" />
                    <rect x="336" y="356" width="88" height="4" fill="#6E94CC" opacity=".7" />
                    <rect x="374" y="268" width="12" height="5" fill="#B0B7C3" />
                    <rect x="404" y="268" width="8" height="5" fill="#B0B7C3" />
                    <g id="lbl">
                        <rect x="350" y="322" width="60" height="30" rx="2" fill="#fff" />
                        <rect x="350" y="322" width="60" height="6" fill="#FF561D" />
                        <image href={logo} x="352" y="328" width="56" height="23" preserveAspectRatio="xMidYMid meet" />
                    </g>
                </g>
                <g id="palletFG">
                    <rect x="18" y="492" width="150" height="8" fill="#A0794F" />
                    <g fill="#7A5A3A">
                        <rect x="22" y="500" width="16" height="10" />
                        <rect x="85" y="500" width="16" height="10" />
                        <rect x="148" y="500" width="16" height="10" />
                    </g>
                    <g fill="#D9B98C" stroke="#B8956A" strokeWidth="1.5">
                        <rect x="20" y="462" width="48" height="30" />
                        <rect x="69" y="462" width="48" height="30" />
                        <rect x="118" y="462" width="48" height="30" />
                        <rect x="20" y="432" width="48" height="30" />
                        <rect x="69" y="432" width="48" height="30" />
                        <rect x="118" y="432" width="48" height="30" />
                        <rect x="20" y="402" width="48" height="30" />
                        <rect x="69" y="402" width="48" height="30" />
                        <rect x="118" y="402" width="48" height="30" />
                    </g>
                    <g fill="#E9D3AE">
                        <rect x="20" y="415" width="146" height="3" />
                        <rect x="20" y="445" width="146" height="3" />
                        <rect x="20" y="475" width="146" height="3" />
                    </g>
                    <g fill="#134E9E">
                        <rect x="26" y="422" width="12" height="6" />
                        <rect x="75" y="422" width="12" height="6" />
                        <rect x="124" y="422" width="12" height="6" />
                        <rect x="26" y="452" width="12" height="6" />
                        <rect x="75" y="452" width="12" height="6" />
                        <rect x="124" y="452" width="12" height="6" />
                        <rect x="26" y="482" width="12" height="6" />
                        <rect x="75" y="482" width="12" height="6" />
                        <rect x="124" y="482" width="12" height="6" />
                    </g>
                    <rect x="18" y="400" width="150" height="92" fill="#fff" opacity=".2" />
                    <path
                        d="M18 430 L60 400 M18 470 L110 400 M40 492 L160 400 M100 492 L168 440"
                        stroke="#fff"
                        strokeWidth="2"
                        opacity=".45"
                    />
                </g>
                <g id="smallPacks">
                    <rect x="598" y="492" width="150" height="8" fill="#A0794F" />
                    <g fill="#7A5A3A">
                        <rect x="602" y="500" width="16" height="10" />
                        <rect x="665" y="500" width="16" height="10" />
                        <rect x="728" y="500" width="16" height="10" />
                    </g>
                    <g className="pk" aria-label="Repsol Lubricants">
                        <path
                            d="M604 448 H628 V442 H642 a4 4 0 0 1 4 4 V488 a4 4 0 0 1 -4 4 H604 a4 4 0 0 1 -4 -4 V452 a4 4 0 0 1 4 -4 Z"
                            fill="#2A3D6E"
                        />
                        <rect x="631" y="446" width="9" height="5" rx="1.5" fill="#000" opacity=".25" />
                        <rect x="606" y="441" width="10" height="7" rx="1.5" fill="#E4004B" />
                        <rect x="604" y="456" width="38" height="30" rx="3" fill="#fff" />
                        <svg x="609" y="459" width="28" height="20" viewBox="0 0 465 335">
                            <image href={repsol} width="1200" height="335" />
                        </svg>
                        <rect x="604" y="482" width="38" height="4" fill="#E4004B" />
                        <rect x="602" y="450" width="3" height="40" fill="#fff" opacity=".18" />
                    </g>
                    <g className="pk" aria-label="US Lube">
                        <path
                            d="M653 448 H677 V442 H691 a4 4 0 0 1 4 4 V488 a4 4 0 0 1 -4 4 H653 a4 4 0 0 1 -4 -4 V452 a4 4 0 0 1 4 -4 Z"
                            fill="#1C2E6E"
                        />
                        <rect x="680" y="446" width="9" height="5" rx="1.5" fill="#000" opacity=".25" />
                        <rect x="655" y="441" width="10" height="7" rx="1.5" fill="#D7262E" />
                        <rect x="653" y="456" width="38" height="30" rx="3" fill="#fff" />
                        <image href={usLube} x="662" y="459" width="20" height="20" />
                        <rect x="653" y="482" width="38" height="4" fill="#D7262E" />
                        <rect x="651" y="450" width="3" height="40" fill="#fff" opacity=".18" />
                    </g>
                    <g className="pk" aria-label="Hydropure">
                        <path
                            d="M702 448 H726 V442 H740 a4 4 0 0 1 4 4 V488 a4 4 0 0 1 -4 4 H702 a4 4 0 0 1 -4 -4 V452 a4 4 0 0 1 4 -4 Z"
                            fill="#1D3A8A"
                        />
                        <rect x="729" y="446" width="9" height="5" rx="1.5" fill="#000" opacity=".25" />
                        <rect x="704" y="441" width="10" height="7" rx="1.5" fill="#F5A800" />
                        <rect x="702" y="456" width="38" height="30" rx="3" fill="#fff" />
                        <image href={hydropure} x="711" y="459" width="20" height="20" />
                        <rect x="702" y="482" width="38" height="4" fill="#F5A800" />
                        <rect x="700" y="450" width="3" height="40" fill="#fff" opacity=".18" />
                    </g>
                    <rect x="600" y="434" width="146" height="4" fill="#D9B98C" />
                    <g className="pk" aria-label="United Oil">
                        <rect x="618" y="388" width="10" height="6" fill="#0B1F5C" />
                        <rect x="617" y="382" width="12" height="7" rx="1.5" fill="#F5C400" />
                        <rect x="608" y="394" width="30" height="40" rx="6" fill="#0B1F5C" />
                        <circle cx="623" cy="412" r="11" fill="#fff" />
                        <image href={unitedOil} x="614" y="403" width="18" height="18" />
                        <rect x="608" y="425" width="30" height="4" fill="#F5C400" />
                        <rect x="611" y="399" width="3" height="30" rx="1.5" fill="#fff" opacity=".2" />
                    </g>
                    <g className="pk" aria-label="Bell1">
                        <rect x="667" y="388" width="10" height="6" fill="#3CA33C" />
                        <rect x="666" y="382" width="12" height="7" rx="1.5" fill="#F28C1E" />
                        <rect x="657" y="394" width="30" height="40" rx="6" fill="#3CA33C" />
                        <circle cx="672" cy="412" r="11" fill="#fff" />
                        <image href={bell1} x="663" y="403" width="18" height="18" />
                        <rect x="657" y="425" width="30" height="4" fill="#F28C1E" />
                        <rect x="660" y="399" width="3" height="30" rx="1.5" fill="#fff" opacity=".2" />
                    </g>
                    <g className="pk" aria-label="Ichiro">
                        <rect x="716" y="388" width="10" height="6" fill="#E1001A" />
                        <rect x="715" y="382" width="12" height="7" rx="1.5" fill="#FFFFFF" />
                        <rect x="706" y="394" width="30" height="40" rx="6" fill="#E1001A" />
                        <circle cx="721" cy="412" r="11" fill="#fff" />
                        <image href={ichiro} x="712" y="403" width="18" height="18" />
                        <rect x="706" y="425" width="30" height="4" fill="#FFFFFF" />
                        <rect x="709" y="399" width="3" height="30" rx="1.5" fill="#fff" opacity=".2" />
                    </g>
                </g>
                <g id="tick">
                    <circle cx="438" cy="292" r="14" fill="#1E8A5A" />
                    <path
                        d="M431 292 l5 5 l9 -10"
                        fill="none"
                        stroke="#fff"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </g>
            </g>
        </svg>
    );
}

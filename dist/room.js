// Original, hand-authored top-down apartment illustration. Decorative furniture is non-interactive.
export const roomArt=`<defs>
 <pattern id="floor-grain" width="118" height="49" patternUnits="userSpaceOnUse">
 <rect width="118" height="49" fill="#e3ba8d"/><path d="M0 1H118M0 48H118M34 0v49" stroke="#cda375" stroke-width="2"/>
 <path d="M2 12q36 6 50 0t63 5M7 33q45-5 78 0t30-4" fill="none" stroke="#c99e70" stroke-width="1" opacity=".42"/></pattern>
 <pattern id="tiles" width="80" height="80" patternUnits="userSpaceOnUse">
 <rect width="80" height="80" fill="#e5e5d9"/><path d="M0 0h80v80" fill="none" stroke="#cbd0c1" stroke-width="3"/><rect x="4" y="4" width="72" height="72" rx="4" stroke="#f8f7ea" fill="none" opacity=".7"/></pattern>
 <pattern id="rug-texture" width="26" height="26" patternUnits="userSpaceOnUse">
 <rect width="26" height="26" fill="#c6d7ce"/><path d="M0 13L13 0l13 13-13 13Z" fill="#dce6d9" stroke="#b5c9bb" stroke-width="1"/></pattern>
 <pattern id="sofa-texture" width="7" height="7" patternUnits="userSpaceOnUse"><rect width="7" height="7" fill="#a3bac9"/><path d="M0 1h7M1 0v7" stroke="#c8dbe3" opacity=".4" stroke-width=".7"/></pattern>
 <linearGradient id="counter-top" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f7f5e9"/><stop offset="1" stop-color="#e3e0d2"/></linearGradient>
 <linearGradient id="table-top" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ebc68d"/><stop offset="1" stop-color="#d7a56e"/></linearGradient>
 <filter id="furniture-shadow" x="-20%" y="-20%" width="145%" height="145%"><feDropShadow dx="2" dy="6" stdDeviation="6" flood-color="#51402e" flood-opacity=".27"/></filter>
 </defs>
 <g aria-hidden="true" pointer-events="none">
 <rect width="900" height="1200" fill="url(#floor-grain)"/>
 <rect width="900" height="454" fill="url(#tiles)"/>
 <rect x="0" y="446" width="900" height="10" fill="#b8a28d"/>
 <rect x="12" y="10" width="876" height="1180" rx="9" fill="none" stroke="#ba9271" stroke-width="19"/>
 <rect x="22" y="20" width="856" height="1160" rx="6" fill="none" stroke="#f4dfc2" stroke-width="5"/>
 <!-- Kitchen counters and cabinetry -->
 <g filter="url(#furniture-shadow)">
 <rect x="57" y="50" width="799" height="171" rx="15" fill="#789990"/>
 <rect x="62" y="49" width="789" height="150" rx="14" fill="url(#counter-top)" stroke="#b7b9aa" stroke-width="4"/>
 <path d="M257 200v20m202-20v20m199-20v20" stroke="#547a73" stroke-width="3"/>
 <rect x="517" y="75" width="126" height="88" rx="16" fill="#aebbc0" stroke="#8a9a9e" stroke-width="4"/><rect x="525" y="82" width="110" height="73" rx="12" fill="#d4dce0"/><ellipse cx="581" cy="122" rx="8" ry="7" fill="#8c9b9e"/><path d="M580 75v-17q0-9 10-9t10 9v18" fill="none" stroke="#9aa7ad" stroke-width="6" stroke-linecap="round"/>
 <rect x="280" y="71" width="92" height="66" rx="10" fill="#b0c0b4" stroke="#708d82" stroke-width="3"/><path d="M295 88h62M295 103h62M295 118h62" stroke="#cdd9cd" stroke-width="3"/>
 <rect x="751" y="229" width="108" height="186" rx="12" fill="#72948f" stroke="#507a71" stroke-width="4"/><rect x="756" y="228" width="98" height="167" rx="10" fill="url(#counter-top)"/>
 <rect x="60" y="306" width="160" height="161" rx="21" fill="#ad8656"/><rect x="67" y="307" width="146" height="146" rx="18" fill="url(#table-top)" stroke="#b18b65" stroke-width="3"/>
 <!-- Dining nook and kitchen island -->
 <rect x="265" y="237" width="78" height="72" rx="17" fill="#9aa88f"/><rect x="391" y="405" width="78" height="72" rx="17" fill="#9aa88f"/>
 <ellipse cx="369" cy="330" rx="150" ry="101" fill="#af835e"/><ellipse cx="369" cy="324" rx="148" ry="99" fill="url(#table-top)" stroke="#d3ae7f" stroke-width="4"/>
 <rect x="560" y="286" width="161" height="160" rx="24" fill="#72948f"/><rect x="566" y="284" width="149" height="145" rx="18" fill="url(#counter-top)" stroke="#a9b7aa" stroke-width="3"/>
 </g>
 <!-- Lounge rug, couch and tables -->
 <rect x="220" y="487" width="547" height="478" rx="30" fill="#c4ad8c" opacity=".48"/>
 <rect x="224" y="492" width="537" height="468" rx="28" fill="url(#rug-texture)" stroke="#7d9f92" stroke-width="5"/>
 <rect x="239" y="507" width="507" height="438" rx="22" fill="none" stroke="#f3ede0" stroke-width="5" stroke-dasharray="10 5"/>
 <g filter="url(#furniture-shadow)">
 <rect x="55" y="505" width="155" height="322" rx="39" fill="#7893a6" stroke="#607c91" stroke-width="4"/>
 <rect x="75" y="531" width="117" height="134" rx="18" fill="url(#sofa-texture)" stroke="#7999ad" stroke-width="3"/>
 <rect x="75" y="672" width="117" height="133" rx="18" fill="url(#sofa-texture)" stroke="#7999ad" stroke-width="3"/>
 <rect x="55" y="503" width="157" height="38" rx="19" fill="#91acbd"/><rect x="55" y="794" width="157" height="38" rx="19" fill="#91acbd"/>
 <rect x="66" y="548" width="51" height="51" rx="11" fill="#ebc987" stroke="#c5a56c" stroke-width="2" transform="rotate(-13 91 573)"/>
 <rect x="143" y="748" width="48" height="48" rx="12" fill="#d9a39d" stroke="#bf8883" stroke-width="2" transform="rotate(12 167 772)"/>
 <rect x="245" y="520" width="297" height="175" rx="52" fill="#ae8059"/>
 <rect x="245" y="514" width="297" height="173" rx="52" fill="url(#table-top)" stroke="#b58d64" stroke-width="4"/>
 <rect x="579" y="595" width="143" height="163" rx="19" fill="#a7825d"/>
 <rect x="581" y="593" width="139" height="151" rx="16" fill="#d9b487" stroke="#ae885e" stroke-width="4"/>
 <rect x="767" y="728" width="100" height="153" rx="26" fill="#c58e92" stroke="#a56c75" stroke-width="4"/>
 <rect x="777" y="742" width="80" height="112" rx="20" fill="#dba7a8" stroke="#c48b91" stroke-width="3"/>
 <circle cx="145" cy="855" r="63" fill="#ba8e61"/><circle cx="145" cy="849" r="60" fill="url(#table-top)" stroke="#b58d64" stroke-width="3"/>
 <ellipse cx="432" cy="879" rx="174" ry="96" fill="#be9c79"/><ellipse cx="432" cy="871" rx="174" ry="96" fill="#efdfbf" stroke="#ccb690" stroke-width="4"/>
 <!-- Lower bench and open woven basket -->
 <rect x="190" y="1052" width="230" height="105" rx="20" fill="#ac845d"/><rect x="195" y="1050" width="220" height="96" rx="17" fill="#e2bf8d" stroke="#b78f65" stroke-width="3"/>
 <rect x="665" y="947" width="134" height="121" rx="30" fill="#b8976b" stroke="#967650" stroke-width="4"/><rect x="678" y="957" width="108" height="98" rx="22" fill="#e7cfa3" stroke="#f0e0bd" stroke-width="5"/>
 </g>
 <!-- Plant pots, window gleam and upholstery accents stay outside the collectible art. -->
 <g transform="translate(825 1120)"><ellipse rx="44" ry="25" fill="#b28162"/><ellipse cy="-8" rx="41" ry="33" fill="#c58f70"/><ellipse cy="-8" rx="32" ry="25" fill="#805b42"/><path d="M0 0Q-41-61-17-70Q4-60 0 0M0 0Q40-66 51-38Q35-13 0 0M0 0Q-10-83 13-80Q31-49 0 0" fill="#6b9874" stroke="#477553" stroke-width="3"/></g>
 <g transform="translate(70 1040)"><ellipse rx="38" ry="28" fill="#b87d60"/><ellipse rx="31" ry="20" fill="#805b42"/><path d="M0 4Q-36-39-20-52Q4-38 0 4M0 4Q12-60 32-40Q38-20 0 4" fill="#729d78" stroke="#477553" stroke-width="3"/></g>
 <path d="M790 30h65M790 35h65M38 931v82M43 931v82" stroke="#fff5df" stroke-width="6" stroke-linecap="round"/>
 </g>`;


export default function IntroArtwork() {
  return (
    <svg viewBox="0 0 800 400" aria-hidden="true">
      <defs>
        <linearGradient id="cape" x2="1" y2="1">
          <stop stopColor="#bd77f5" />
          <stop offset="1" stopColor="#5633aa" />
        </linearGradient>

        <radialGradient id="halo">
          <stop stopColor="#a47aff" stopOpacity=".3" />
          <stop
            offset="1"
            stopColor="#a47aff"
            stopOpacity="0"
          />
        </radialGradient>
      </defs>

      <ellipse
        cx="400"
        cy="210"
        rx="230"
        ry="190"
        fill="url(#halo)"
      />

      <path
        d="M120 338 Q400 350 680 338"
        fill="none"
        stroke="currentColor"
        strokeDasharray="4 9"
        strokeWidth="2"
        opacity=".12"
      />

      {/* Power transformation effects */}
      <g id="power" opacity="0">
        <ellipse
          id="ring1"
          cx="305"
          cy="235"
          rx="77"
          ry="116"
          fill="none"
          stroke="#b76de3"
          strokeDasharray="18 8"
          strokeWidth="4"
        />

        <ellipse
          id="ring2"
          cx="495"
          cy="235"
          rx="77"
          ry="116"
          fill="none"
          stroke="#16b9d5"
          strokeDasharray="18 8"
          strokeWidth="4"
        />

        <path
          d="M270 345 H340 M460 345 H530"
          stroke="#ffd65a"
          strokeLinecap="round"
          strokeWidth="6"
        />

        <text
          className="power-label"
          x="400"
          y="388"
        >
          BİLGİYLE GÜÇLEN!
        </text>
      </g>

      {/* Girl character */}
      <g id="girl" transform="translate(150 180)">
        <ellipse
          cx="0"
          cy="153"
          rx="46"
          ry="8"
          fill="#7764a5"
          opacity=".2"
        />

        <g id="body">
          <path
            id="cloak"
            d="M-17 28 Q-60 55 -53 125 Q-10 106 20 125 L23 30Z"
            fill="url(#cape)"
            opacity="0"
          />

          <g id="leg1">
            <path
              d="M-12 75 L-16 112 L-17 143"
              fill="none"
              stroke="#34345e"
              strokeLinecap="round"
              strokeWidth="17"
            />
            <path
              d="M-25 145 h20"
              stroke="#ffbe58"
              strokeLinecap="round"
              strokeWidth="12"
            />
          </g>

          <g id="leg2">
            <path
              d="M12 75 L16 112 L17 143"
              fill="none"
              stroke="#454477"
              strokeLinecap="round"
              strokeWidth="17"
            />
            <path
              d="M9 145 h20"
              stroke="#ffbe58"
              strokeLinecap="round"
              strokeWidth="12"
            />
          </g>

          <path
            d="M-25 31 Q0 18 25 31 L30 78 Q0 91 -30 78Z"
            fill="#8057d8"
          />

          <path
            d="M-29 72 Q0 82 29 72"
            fill="none"
            stroke="#f7d46b"
            strokeWidth="5"
          />

          <g id="arm1">
            <path
              d="M-24 36 L-40 61 L-35 77"
              fill="none"
              stroke="#ac83f2"
              strokeLinecap="round"
              strokeWidth="13"
            />
            <circle
              cx="-35"
              cy="78"
              r="7"
              fill="#efb18b"
            />
          </g>

          <g id="arm2">
            <path
              d="M24 36 L40 61 L35 77"
              fill="none"
              stroke="#ac83f2"
              strokeLinecap="round"
              strokeWidth="13"
            />
            <circle
              cx="35"
              cy="78"
              r="7"
              fill="#efb18b"
            />
          </g>

          <path
            d="M-24 -20 Q-58 -35 -55 7 Q-54 25 -68 37 Q-25 34 -24 5"
            fill="#54334d"
          />

          <rect
            x="-8"
            y="15"
            width="16"
            height="16"
            rx="6"
            fill="#e8a17c"
          />

          <ellipse
            cy="-9"
            rx="34"
            ry="36"
            fill="#56354c"
          />

          <ellipse
            cy="-4"
            rx="28"
            ry="29"
            fill="#f5bf99"
          />

          <path
            d="M-29 -8 Q-35 -39 -5 -43 Q29 -44 32 -12 Q12 -17 3 -29 Q-10 -10 -29 -8"
            fill="#56354c"
          />

          <path
            d="M-25 -24 Q0 -45 23 -27"
            fill="none"
            stroke="#ad75e3"
            strokeLinecap="round"
            strokeWidth="5"
          />

          <ellipse
            cx="-10"
            cy="-3"
            rx="3.5"
            ry="5"
            fill="#34243f"
          />

          <ellipse
            cx="11"
            cy="-3"
            rx="3.5"
            ry="5"
            fill="#34243f"
          />

          <path
            d="M-7 11 Q0 17 8 10"
            fill="none"
            stroke="#9b4d57"
            strokeLinecap="round"
            strokeWidth="2.5"
          />

          <path
            id="star"
            d="M0 36 L4 45 14 46 6 52 9 62 0 56 -9 62 -6 52 -14 46 -4 45Z"
            fill="#ffe17a"
            opacity="0"
          />
        </g>
      </g>

      {/* Boy character */}
      <g id="boy" transform="translate(650 180)">
        <ellipse
          cx="0"
          cy="153"
          rx="46"
          ry="8"
          fill="#7764a5"
          opacity=".2"
        />

        <g id="b_body">
          <path
            id="b_cloak"
            d="M-17 28 Q-60 55 -53 125 Q-10 106 20 125 L23 30Z"
            fill="#168ba9"
            opacity="0"
          />

          <g id="b_leg1">
            <path
              d="M-12 75 L-16 112 L-17 143"
              fill="none"
              stroke="#34345e"
              strokeLinecap="round"
              strokeWidth="17"
            />
            <path
              d="M-25 145 h20"
              stroke="#ffbe58"
              strokeLinecap="round"
              strokeWidth="12"
            />
          </g>

          <g id="b_leg2">
            <path
              d="M12 75 L16 112 L17 143"
              fill="none"
              stroke="#454477"
              strokeLinecap="round"
              strokeWidth="17"
            />
            <path
              d="M9 145 h20"
              stroke="#ffbe58"
              strokeLinecap="round"
              strokeWidth="12"
            />
          </g>

          <path
            d="M-25 31 Q0 18 25 31 L30 78 Q0 91 -30 78Z"
            fill="#168ba9"
          />

          <path
            d="M-29 72 Q0 82 29 72"
            fill="none"
            stroke="#f7d46b"
            strokeWidth="5"
          />

          <g id="b_arm1">
            <path
              d="M-24 36 L-40 61 L-35 77"
              fill="none"
              stroke="#55c5dd"
              strokeLinecap="round"
              strokeWidth="13"
            />
            <circle
              cx="-35"
              cy="78"
              r="7"
              fill="#efb18b"
            />
          </g>

          <g id="b_arm2">
            <path
              d="M24 36 L40 61 L35 77"
              fill="none"
              stroke="#55c5dd"
              strokeLinecap="round"
              strokeWidth="13"
            />
            <circle
              cx="35"
              cy="78"
              r="7"
              fill="#efb18b"
            />
          </g>

          <rect
            x="-8"
            y="15"
            width="16"
            height="16"
            rx="6"
            fill="#e8a17c"
          />

          <ellipse
            cy="-9"
            rx="34"
            ry="36"
            fill="#49312d"
          />

          <ellipse
            cy="-4"
            rx="28"
            ry="29"
            fill="#f5bf99"
          />

          <path
            d="M-29 -8 Q-35 -39 -5 -43 Q29 -44 32 -12 Q12 -17 3 -29 Q-10 -10 -29 -8"
            fill="#49312d"
          />

          <path
            d="M-30 -12 Q-38 -39 -14 -43 L-6 -51 L2 -43 L15 -49 L28 -35 Q36 -27 30 -10 L18 -24 L7 -16 L-2 -29 L-15 -15Z"
            fill="#49312d"
          />

          <ellipse
            cx="-10"
            cy="-3"
            rx="3.5"
            ry="5"
            fill="#34243f"
          />

          <ellipse
            cx="11"
            cy="-3"
            rx="3.5"
            ry="5"
            fill="#34243f"
          />

          <path
            d="M-7 11 Q0 17 8 10"
            fill="none"
            stroke="#9b4d57"
            strokeLinecap="round"
            strokeWidth="2.5"
          />

          <path
            id="b_star"
            d="M0 36 L4 45 14 46 6 52 9 62 0 56 -9 62 -6 52 -14 46 -4 45Z"
            fill="#ffe17a"
            opacity="0"
          />
        </g>
      </g>

      {/* Dynamic movement trails */}
      <g
        id="trails"
        fill="none"
        strokeLinecap="round"
      />

      {/* Dynamic educational symbols */}
      <g
        id="symbols"
        fontFamily="system-ui"
        fontWeight="800"
        textAnchor="middle"
      />
    </svg>
  );
}

const mountains = [
  {
    color: "#8d9de9",
    points:
      "0,900 0,404 65,411 130,462 195,441 260,448 325,423 390,386 455,353 520,311 585,347 650,390 715,388 780,442 845,421 910,426 975,405 1040,391 1105,367 1170,330 1235,334 1300,357 1365,355 1430,417 1495,422 1560,419 1625,459 1690,404 1600,900",
  },
  {
    color: "#8ccfe9",
    points:
      "0,900 0,537 65,536 130,521 195,534 260,478 325,436 390,459 455,417 520,441 585,502 650,533 715,543 780,527 845,513 910,477 975,446 1040,433 1105,459 1170,430 1235,451 1300,482 1365,519 1430,538 1495,529 1560,533 1625,512 1690,478 1600,900",
  },
  {
    color: "#b6f0df",
    points:
      "0,900 0,628 65,605 130,607 195,545 260,537 325,530 390,527 455,577 520,612 585,620 650,628 715,626 780,590 845,576 910,545 975,549 1040,550 1105,532 1170,601 1235,636 1300,659 1365,640 1430,609 1495,597 1560,569 1625,540 1690,540 1600,900",
  },
];

const clouds = [
  { x: 1426, y: 423, radius: 88 },
  { x: 985, y: 583, radius: 155 },
  { x: 360, y: 158, radius: 97 },
  { x: 46, y: 867, radius: 110 },
  { x: 827, y: 118, radius: 135 },
  { x: 857, y: 474, radius: 113 },
  { x: 1184, y: 109, radius: 122 },
  { x: 95, y: 824, radius: 88 },
  { x: 1277, y: 301, radius: 80 },
  { x: 1547, y: 351, radius: 124 },
  { x: 705, y: 624, radius: 110 },
  { x: 1074, y: 356, radius: 124 },
  { x: 221, y: 703, radius: 112 },
  { x: 605, y: 137, radius: 120 },
  { x: 186, y: 313, radius: 108 },
  { x: 1050, y: 725, radius: 111 },
  { x: 303, y: 448, radius: 100 },
  { x: 1438, y: 658, radius: 76 },
  { x: 639, y: 802, radius: 105 },
  { x: 627, y: 281, radius: 75 },
];

const connectingPaths = [
  "M410 310 Q605.0 340 800 270",
  "M800 270 Q1000.0 345 1200 315",
  "M1200 315 Q730.0 620 260 590",
  "M260 590 Q455.0 620 650 570",
  "M650 570 Q850.0 620 1050 590",
  "M1050 590 Q1210.0 680 1370 650",
];

export default function WorldLandscape() {
  return (
    <g id="world-landscape" aria-hidden="true">
      {/* Original sky */}
      <rect
        width="1600"
        height="900"
        fill="url(#sky)"
      />

      {/* Original sun */}
      <circle
        cx="1300"
        cy="110"
        r="90"
        fill="#fff1c4"
        opacity=".65"
      />

      {/* Original mountain layers */}
      <g id="world-mountains">
        {mountains.map((mountain) => (
          <polygon
            key={mountain.color}
            points={mountain.points}
            fill={mountain.color}
            opacity=".65"
          />
        ))}
      </g>

      {/* Original clouds */}
      <g id="world-clouds">
        {clouds.map((cloud, index) => (
          <g
            key={`${cloud.x}-${cloud.y}`}
            className="cloud"
            opacity=".32"
            style={{
              animationDelay: `${index * -2}s`,
            }}
          >
            <ellipse
              cx={cloud.x}
              cy={cloud.y}
              rx={cloud.radius}
              ry="22"
              fill="white"
            />

            <ellipse
              cx={cloud.x + 25}
              cy={cloud.y - 15}
              rx="60"
              ry="25"
              fill="white"
            />
          </g>
        ))}
      </g>

      {/* Original connecting paths */}
      <g id="world-paths">
        {connectingPaths.map((path) => (
          <g key={path}>
            <path
              d={path}
              fill="none"
              stroke="#9a7758"
              strokeWidth="15"
            />

            <path
              d={path}
              fill="none"
              stroke="#e9c99c"
              strokeDasharray="5 2"
              strokeWidth="9"
            />
          </g>
        ))}
      </g>
    </g>
  );
}
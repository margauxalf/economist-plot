import { scaleBand, scaleLinear, max } from "d3";
import "./App.css";

const width = 700;
const height = 400;
const margin = { top: 20, right: 40, bottom: 10, left: 10 };

const data = [
  { count: 6, name: "Hantavirus" },
  { count: 7, name: "Tularemia" },
  { count: 7, name: "Dengue" },
  { count: 9, name: "Ebola" },
  { count: 11, name: "E. coli" },
  { count: 15, name: "Tuberculosis" },
  { count: 17, name: "Salmonella" },
  { count: 18, name: "Vaccinia" },
  { count: 54, name: "Brucella" },
];

function Barplot({ data }) {
  const sorted = [...data].sort((a, b) => b.count - a.count);

  const xScale = scaleLinear()
    .domain([0, max(sorted, (d) => d.count)])
    .range([0, width]);

  const yScale = scaleBand()
    .domain(sorted.map((d) => d.name))
    .range([margin.top, height - margin.bottom])
    .padding(0.3);

  const markers = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55];

  return (
    <svg width={width} height={height} style={{ overflow: "visible" }}>
      {markers.map((m) => (
        <g key={m}>
          <line
            x1={xScale(m)}
            x2={xScale(m)}
            y1={margin.top + 2}
            y2={height - margin.bottom}
            stroke="#e6e6e6"
            strokeWidth={1}
          />

          <text
            x={xScale(m)}
            y={15}
            textAnchor="middle"
            fontSize={12}
            fill="#7b7777"
          >
            {m}
          </text>
        </g>
      ))}

      {sorted.map((d) => (
        <g key={d.name}>
          <rect
            x={0}
            y={yScale(d.name) - 5}
            width={xScale(d.count)}
            height={yScale.bandwidth()}
            fill="#066fa2"
          />

          {d.count > 7 ? (
            <text
              x={5}
              y={yScale(d.name) - 5 + yScale.bandwidth() / 2}
              dominantBaseline="middle"
              fontSize={15}
              fill="white"
            >
              {d.name}
            </text>
          ) : (
            <text
              x={xScale(d.count) + 7}
              y={yScale(d.name) - 5 + yScale.bandwidth() / 2}
              textAnchor="start"
              alignmentBaseline="central"
              fontSize={14}
              fill="#076fa2"
            >
              {d.name}
            </text>
          )}
        </g>
      ))}

      <line
        x1={0}
        y1={margin.top}
        x2={0}
        y2={height - margin.bottom}
        stroke="black"
        strokeWidth={2}
      />
    </svg>
  );
}

export default function App() {
  return (
    <div className="chart-container">
      <h1>Escape artists</h1>
      <h3>Number of laboratory-acquired infections, 1970-2021</h3>
      <Barplot data={data} />
      <p className="sources">
        Sources: Laboratory-Acquired Infection Database; American Biological
        Safety Association
        <br />
        The Economist
      </p>
    </div>
  );
}

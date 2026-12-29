import { Watch } from "./Hero";
import { Action } from "./Brand";
export default function NavigationZone() {
  return (
    <section className="night block" id="navigation-zone">
      <div className="shell tech">
        <div>
          <div className="kicker">X40 navigation</div>
          <h2>How the X40 finds its way</h2>
          <p>
            The front LiDAR measures distances to walls and objects. The X40
            uses those readings to build a map and locate itself as it moves.
            This process is called simultaneous localisation and mapping, or
            SLAM.
          </p>
          <p>
            Its ROS-based navigation system plans a path through the cleaning
            area and helps the robot avoid obstacles. Watch the X40 navigate
            around tables, chairs and pillars.
          </p>
          <div className="actions">
            <Watch
              videoId="Wts4dwNy5fc"
              title="URC X40 autonomous navigation"
              button="Watch navigation"
            />
            <Action href="/x40" variant="primary">
              Explore X40
            </Action>
          </div>
        </div>
        <figure className="floorMap">
          <svg
            viewBox="0 0 600 400"
            role="img"
            aria-label="Illustrative isometric floor plan showing a cleaning route around two columns."
          >
            <defs>
              <pattern
                id="grid"
                width="30"
                height="30"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M30 0H0V30"
                  fill="none"
                  stroke="#6e9db8"
                  strokeWidth="0.8"
                />
              </pattern>
              <g id="column" stroke="#8aaec8" strokeWidth="1.4">
                <path d="m0 0 24 -13 24 13 -24 13z" fill="#6485a2" />
                <path d="m0 0 24 13v55L0 55z" fill="#203648" />
                <path d="m48 0 -24 13v55l24 -13z" fill="#354f65" />
              </g>
            </defs>
            <path
              d="M30 210 300 61 570 210 300 359Z"
              fill="#192c40"
              stroke="#91b9d6"
            />
            <g transform="matrix(1 .55 -1 .55 300 61)">
              <rect width="270" height="270" fill="url(#grid)" />
              <path
                className="mapRoute"
                d="M246 236H46Q26 236 26 216V190Q26 176 46 176H225Q244 176 244 156V135Q244 116 225 116H48Q26 116 26 96V60Q26 43 48 43H226"
                stroke="#c6fc43"
                strokeWidth="4"
                fill="none"
                strokeLinecap="round"
              />
              <circle cx="226" cy="43" r="7" fill="#c6fc43" />
              <g
                transform="translate(170 176)"
                fill="#7aeaff"
                fillOpacity="0.08"
                stroke="#70d9ff"
              >
                <circle r="64" />
                <circle r="42" />
                <circle r="20" />
              </g>
            </g>
            <path
              d="M30 210V158L300 9V61Z M300 61V9L570 158V210Z"
              stroke="#7ca6cc"
              fill="#35648f"
              fillOpacity=".33"
            />
            <use href="#column" x="206" y="109" />
            <use href="#column" x="378" y="123" />
            <ellipse cx="294" cy="251" rx="12" ry="7" fill="#b4faff" />
          </svg>
          <figcaption>
            Example cleaning route <span>Floor plan illustration</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

import { ChatComposer } from '../components/chat/ChatComposer';
import './HomePage.css';

export function HomePage() {
  return (
    <>
      <div className="app-shell__center">
        <div className="agent-backdrop" aria-hidden="true">
          <div className="agent-backdrop__compass-stage">
            <svg
              className="agent-backdrop__emblem"
              viewBox="0 0 160 160"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Outer structural dial */}
              <circle
                cx="80"
                cy="80"
                r="68"
                stroke="#101F35"
                strokeOpacity="0.14"
                strokeWidth="1.5"
              />
              <circle
                cx="80"
                cy="80"
                r="60"
                stroke="#173F5F"
                strokeOpacity="0.16"
                strokeWidth="1"
              />

              {/* Cardinal and degree ticks */}
              <line
                x1="80"
                y1="10"
                x2="80"
                y2="20"
                stroke="#F2B84B"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <line
                x1="80"
                y1="140"
                x2="80"
                y2="150"
                stroke="#101F35"
                strokeOpacity="0.3"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <line
                x1="10"
                y1="80"
                x2="20"
                y2="80"
                stroke="#101F35"
                strokeOpacity="0.3"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <line
                x1="140"
                y1="80"
                x2="150"
                y2="80"
                stroke="#101F35"
                strokeOpacity="0.3"
                strokeWidth="2"
                strokeLinecap="round"
              />

              {/* Subtle diagonal 45-degree ticks */}
              <line
                x1="31"
                y1="31"
                x2="37"
                y2="37"
                stroke="#526174"
                strokeOpacity="0.35"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <line
                x1="129"
                y1="31"
                x2="123"
                y2="37"
                stroke="#526174"
                strokeOpacity="0.35"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <line
                x1="31"
                y1="129"
                x2="37"
                y2="123"
                stroke="#526174"
                strokeOpacity="0.35"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <line
                x1="129"
                y1="129"
                x2="123"
                y2="123"
                stroke="#526174"
                strokeOpacity="0.35"
                strokeWidth="1.5"
                strokeLinecap="round"
              />

              {/* Slowly orbiting precision cyan telemetry ring */}
              <g className="compass-ring-orbit">
                <circle
                  cx="80"
                  cy="80"
                  r="48"
                  stroke="#42BFCB"
                  strokeOpacity="0.55"
                  strokeWidth="1.5"
                  strokeDasharray="6 6"
                />
                <circle cx="80" cy="32" r="2.5" fill="#009D91" />
              </g>

              {/* Animated seeking compass needle */}
              <g className="compass-needle-seek">
                {/* North pointer - faceted Teal & Cyan */}
                <polygon points="80,26 91,80 80,74" fill="#009D91" />
                <polygon points="80,26 69,80 80,74" fill="#42BFCB" />

                {/* South counterweight - Navy & Warm Amber tip */}
                <polygon points="80,134 91,80 80,86" fill="#101F35" />
                <polygon points="80,134 69,80 80,86" fill="#173F5F" />
                <polygon points="80,134 83.5,118 76.5,118" fill="#F2B84B" />

                {/* Center pivot hub */}
                <circle cx="80" cy="80" r="8" fill="#FFFFFF" />
                <circle
                  cx="80"
                  cy="80"
                  r="8"
                  stroke="#101F35"
                  strokeOpacity="0.18"
                  strokeWidth="1.5"
                />
                <circle cx="80" cy="80" r="3.5" fill="#101F35" />
              </g>
            </svg>
          </div>

          <span className="agent-backdrop__badge">
            <span className="agent-backdrop__badge-dot" />
            AU Small Finance Bank &middot; AI Discovery
          </span>

          <span className="agent-backdrop__label">AU Compass</span>
          <span className="agent-backdrop__sublabel">
            Navigate accounts, cards, loans &amp; official charges with clarity
          </span>
        </div>
      </div>

      <div className="app-shell__bottom">
        <ChatComposer />
      </div>
    </>
  );
}

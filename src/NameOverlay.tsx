import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Easing,
} from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";

const { fontFamily } = loadFont("normal", {
  weights: ["400", "700"],
  subsets: ["latin"],
});

type NameOverlayProps = {
  name: string;
  role: string;
  subtitle?: string;
};

export const NameOverlay: React.FC<NameOverlayProps> = ({
  name,
  role,
  subtitle,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Animate in: starts at 0.5s, fully visible by 1.2s
  const enterDelay = Math.round(0.5 * fps);
  const localFrame = Math.max(0, frame - enterDelay);

  // Spring for the white line / accent bar
  const lineProgress = spring({
    frame: localFrame,
    fps,
    config: { damping: 200, stiffness: 100 },
    durationInFrames: Math.round(0.8 * fps),
  });

  // Spring for name text (slightly delayed)
  const nameProgress = spring({
    frame: Math.max(0, localFrame - Math.round(0.1 * fps)),
    fps,
    config: { damping: 200, stiffness: 80 },
    durationInFrames: Math.round(0.7 * fps),
  });

  // Spring for role text (more delay)
  const roleProgress = spring({
    frame: Math.max(0, localFrame - Math.round(0.25 * fps)),
    fps,
    config: { damping: 200, stiffness: 80 },
    durationInFrames: Math.round(0.7 * fps),
  });

  // Spring for subtitle text (even more delay)
  const subtitleProgress = subtitle
    ? spring({
        frame: Math.max(0, localFrame - Math.round(0.4 * fps)),
        fps,
        config: { damping: 200, stiffness: 80 },
        durationInFrames: Math.round(0.7 * fps),
      })
    : 0;

  // Name: slide from left + fade in
  const nameTranslateX = interpolate(nameProgress, [0, 1], [-60, 0]);
  const nameOpacity = interpolate(nameProgress, [0, 1], [0, 1]);

  // Role: slide from left + fade in
  const roleTranslateX = interpolate(roleProgress, [0, 1], [-40, 0]);
  const roleOpacity = interpolate(roleProgress, [0, 1], [0, 1]);

  // Subtitle: slide + fade
  const subtitleTranslateX = interpolate(subtitleProgress, [0, 1], [-30, 0]);
  const subtitleOpacity = interpolate(subtitleProgress, [0, 1], [0, 1]);

  // Accent line width
  const lineWidth = interpolate(lineProgress, [0, 1], [0, 4]);

  // Container opacity (for everything)
  const containerOpacity = interpolate(
    localFrame,
    [0, Math.round(0.3 * fps)],
    [0, 1],
    { extrapolateRight: "clamp" }
  );

  return (
    <div
      style={{
        position: "absolute",
        bottom: 80,
        left: 60,
        display: "flex",
        flexDirection: "row",
        alignItems: "stretch",
        opacity: containerOpacity,
        fontFamily,
      }}
    >
      {/* Accent line */}
      <div
        style={{
          width: lineWidth,
          backgroundColor: "white",
          marginRight: 18,
          borderRadius: 2,
          opacity: lineProgress,
        }}
      />

      {/* Text block */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 4,
        }}
      >
        {/* Name */}
        <div
          style={{
            color: "white",
            fontSize: 48,
            fontWeight: 700,
            letterSpacing: -0.5,
            textShadow: "0 2px 12px rgba(0,0,0,0.7), 0 1px 4px rgba(0,0,0,0.5)",
            opacity: nameOpacity,
            transform: `translateX(${nameTranslateX}px)`,
            lineHeight: 1.1,
          }}
        >
          {name}
        </div>

        {/* Role */}
        <div
          style={{
            color: "rgba(255,255,255,0.92)",
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: 1.5,
            textTransform: "uppercase",
            textShadow: "0 2px 8px rgba(0,0,0,0.6), 0 1px 3px rgba(0,0,0,0.4)",
            opacity: roleOpacity,
            transform: `translateX(${roleTranslateX}px)`,
            lineHeight: 1.2,
            marginTop: 2,
          }}
        >
          {role}
        </div>

        {/* Subtitle (extra info line) */}
        {subtitle && (
          <div
            style={{
              color: "rgba(255,255,255,0.78)",
              fontSize: 22,
              fontWeight: 400,
              letterSpacing: 0.3,
              textShadow:
                "0 2px 6px rgba(0,0,0,0.5), 0 1px 2px rgba(0,0,0,0.3)",
              opacity: subtitleOpacity,
              transform: `translateX(${subtitleTranslateX}px)`,
              lineHeight: 1.3,
              marginTop: 2,
            }}
          >
            {subtitle}
          </div>
        )}
      </div>
    </div>
  );
};

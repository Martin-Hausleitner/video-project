import React from "react";
import { AbsoluteFill, Sequence, staticFile, useVideoConfig } from "remotion";
import { Video } from "@remotion/media";
import { NameOverlay } from "./NameOverlay";

type ClipData = {
  file: string;
  durationInFrames: number;
  overlay?: {
    name: string;
    role: string;
    subtitle?: string;
  };
};

const CLIPS: ClipData[] = [
  {
    file: "1.mov",
    durationInFrames: Math.round(17.67 * 30), // 17.67s intro
    // No overlay for intro
  },
  {
    file: "2.mov",
    durationInFrames: Math.round(42.58 * 30), // 42.58s
    overlay: {
      name: "Larissa Haubner",
      role: "CEO",
      subtitle: "Absolventin HAK Auhof",
    },
  },
  {
    file: "3.mov",
    durationInFrames: Math.round(32.89 * 30), // 32.89s
    overlay: {
      name: "Jan Fischlmayer",
      role: "CTO",
      subtitle: "Absolvent HTL Leonding (Informatik)",
    },
  },
  {
    file: "4.mov",
    durationInFrames: Math.round(32.04 * 30), // 32.04s
    overlay: {
      name: "David Kraus",
      role: "CISO | FH Hagenberg BSc Cyber Security",
      subtitle: "Absolvent HTL Leonding (Informatik)",
    },
  },
  {
    file: "5.mov",
    durationInFrames: Math.round(19.10 * 30), // 19.10s
    overlay: {
      name: "Martin Hausleitner",
      role: "AI-Lead",
      subtitle: "Absolvent HTL Leonding (Informatik)",
    },
  },
  {
    file: "6.MOV",
    durationInFrames: Math.round(50.40 * 30), // 50.40s outro
    // No overlay for end
  },
];

export const TeamShowcase: React.FC = () => {
  const { fps } = useVideoConfig();

  let currentOffset = 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {CLIPS.map((clip, index) => {
        const from = currentOffset;
        currentOffset += clip.durationInFrames;

        return (
          <Sequence
            key={index}
            from={from}
            durationInFrames={clip.durationInFrames}
            premountFor={Math.round(0.5 * fps)}
          >
            <AbsoluteFill>
              {/* Video layer */}
              <Video
                src={staticFile(clip.file)}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />

              {/* Name overlay */}
              {clip.overlay && (
                <NameOverlay
                  name={clip.overlay.name}
                  role={clip.overlay.role}
                  subtitle={clip.overlay.subtitle}
                />
              )}
            </AbsoluteFill>
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

export const TOTAL_DURATION = CLIPS.reduce(
  (sum, clip) => sum + clip.durationInFrames,
  0
);

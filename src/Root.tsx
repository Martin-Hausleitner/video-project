import { Composition } from "remotion";
import { TeamShowcase, TOTAL_DURATION } from "./TeamShowcase";

export const RemotionRoot = () => {
  return (
    <Composition
      id="TeamShowcase"
      component={TeamShowcase}
      durationInFrames={TOTAL_DURATION}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};

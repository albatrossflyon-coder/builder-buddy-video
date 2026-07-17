import { Composition } from "remotion";
import { BuilderBuddyVideo } from "./BuilderBuddyVideo";
import { Short } from "./Short";
import { Thumbnail, ThumbnailShort1, ThumbnailShort3 } from "./Thumbnail";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MainVideo"
        component={BuilderBuddyVideo}
        durationInFrames={2100}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="Thumbnail"
        component={Thumbnail}
        durationInFrames={1}
        fps={30}
        width={1280}
        height={720}
      />

      <Composition id="ThumbnailShort1" component={ThumbnailShort1} durationInFrames={1} fps={30} width={1080} height={1920} />
      <Composition id="ThumbnailShort3" component={ThumbnailShort3} durationInFrames={1} fps={30} width={1080} height={1920} />

      {/* Short1 — The Pitch (short1.m4a, ~12s = 390 frames) */}
      <Composition
        id="Short1"
        component={Short}
        durationInFrames={390}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          audioFile: "audio/short1.m4a",
          images: ["images/img1.png", "images/img2.png"],
          durationInFrames: 390,
          captions: [
            [0,   70,  "Running a crew. Bidding jobs."],
            [70,  150, "Collecting prices. Answering phones."],
            [150, 215, "What if one of those was handled for you?"],
            [215, 330, "albatrossai.online — meet Builder Buddy."],
          ] as [number, number, string][],
        }}
      />

      {/* Short2 — The Estimate */}
      <Composition
        id="Short2"
        component={Short}
        durationInFrames={840}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          audioFile: "audio/short2.m4a",
          images: ["images/img3.png", "images/img4.png", "images/img5.png"],
          durationInFrames: 840,
          captions: [
            [0,   52,  "Real question this time."],
            [66,  152, "We asked about a 20×20 addition."],
            [171, 273, "Two rooms. Two ceiling fans. Full electrical."],
            [300, 490, "In seconds — foundation specs, stud counts, material takeoff."],
            [508, 602, "A $500 estimator charges for this."],
            [617, 663, "Builder Buddy did it for free."],
            [717, 813, "albatrossai.online"],
          ] as [number, number, string][],
        }}
      />

      {/* Short3 — The Deflection (short3.m4a, ~20s = 630 frames) */}
      <Composition
        id="Short3"
        component={Short}
        durationInFrames={630}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          audioFile: "audio/short3.m4a",
          images: ["images/img6.png", "images/img7.png", "images/img8.png"],
          durationInFrames: 630,
          captions: [
            [0,   133, "We asked our AI construction assistant where the party was?"],
            [133, 237, "Builder Buddy replied — that's outside my wheelhouse."],
            [237, 284, "I stick to construction."],
            [284, 332, "He stays in his lane."],
            [332, 480, "Unlike most employees."],
            [480, 565, "albatrossai.online — free to try."],
          ] as [number, number, string][],
        }}
      />
    </>
  );
};

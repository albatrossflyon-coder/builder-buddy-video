import { Composition } from "remotion";
import { BuilderBuddyVideo } from "./BuilderBuddyVideo";
import { Short } from "./Short";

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

      {/* Short1 — The Deflection (audio is in short3.m4a — files were recorded in wrong order) */}
      {/* Whisper timestamps: 0-124 party question, 142-235 wheelhouse, 239-269 stick to construction, 292-374 stays in lane, 425-574 URL */}
      <Composition
        id="Short1"
        component={Short}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          audioFile: "audio/short3.m4a",
          images: ["images/img1.png", "images/img2.png"],
          durationInFrames: 600,
          captions: [
            [0,   122, "We asked our AI construction assistant where the party was..."],
            [143, 233, '"That\'s outside my wheelhouse."'],
            [240, 292, "I stick to construction."],
            [293, 373, "He stays in his lane. Unlike most employees."],
            [426, 573, "albatrossai.online — free to try."],
          ] as [number, number, string][],
        }}
      />

      {/* Short2 — The Estimate (audio is correct in short2.m4a, but duration was 690 — audio is actually 814 frames) */}
      {/* Whisper timestamps: 0-52 real question, 65-151 20x20, 170-274 two rooms, 299-491 in seconds, 507-603 $500, 616-664 for free, 716-814 URL */}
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

      {/* Short3 — The Pitch (audio is in short1.m4a — files were recorded in wrong order) */}
      {/* Whisper: one long segment 0-370, broken into natural phrases */}
      <Composition
        id="Short3"
        component={Short}
        durationInFrames={390}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          audioFile: "audio/short1.m4a",
          images: ["images/img6.png", "images/img7.png", "images/img8.png"],
          durationInFrames: 390,
          captions: [
            [0,   75,  "Running a crew. Bidding jobs."],
            [78,  160, "Collecting prices. Answering phones."],
            [163, 305, "What if one of those was handled for you?"],
            [308, 370, "albatrossai.online — meet Builder Buddy."],
          ] as [number, number, string][],
        }}
      />
    </>
  );
};

import { Composition } from 'remotion';
import { TestVideo } from './TestVideo';

export const RemotionRoot = () => {
  return (
    <>
      <Composition
        id="TestVideo"
        component={TestVideo}
        durationInFrames={300} // 30 fps * 10 seconds = 300 frames
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};

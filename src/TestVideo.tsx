import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';

export const TestVideo = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#1a1a1a',
        justifyContent: 'center',
        alignItems: 'center',
        color: 'white',
        fontSize: 80,
        fontFamily: 'Helvetica',
      }}
    >
      <div style={{ opacity }}>
        Hello World! 🚀 (10 Seconds Test)
      </div>
    </AbsoluteFill>
  );
};

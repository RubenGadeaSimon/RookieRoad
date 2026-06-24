import React, { useRef, useState } from "react";
import { View } from "react-native";
import { Video, ResizeMode, AVPlaybackStatus } from "expo-av";

export default function IntroVideo() {
  const videoRef = useRef<Video>(null);
  const [finished, setFinished] = useState(false);

  const handleStatus = async (status: AVPlaybackStatus) => {
    if (!status.isLoaded) return;

    if (status.didJustFinish) {
      try {
        const duration = status.durationMillis;

        const finalPosition = duration ?? 999999;

        await videoRef.current?.setPositionAsync(finalPosition);
        await videoRef.current?.pauseAsync();

        setFinished(true);
      } catch (e) {
        console.log("Error freezing video:", e);
      }
    }
  };

  return (
    <View style={{ zIndex: 1, position: "relative" }}>
      <Video
        ref={videoRef}
        source={require("../../assets/gifs/WinterRoad.mp4")}
        style={{ width: 260, height: 260, position: "absolute", zIndex: 1, paddingBottom:100 }}
        resizeMode={ResizeMode.CONTAIN}
        shouldPlay={!finished}
        isLooping={false}
        onPlaybackStatusUpdate={handleStatus}
      />
    </View>
  );
}
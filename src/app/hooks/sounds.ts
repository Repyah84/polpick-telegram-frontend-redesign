import { useContext } from "react";
import {
  SoundDataKey,
  SoundMetaDataType,
  SoundStateContext,
} from "../contexts/sound";

export const useSound = () => {
  const context = useContext(SoundStateContext);

  if (context === null) {
    throw new Error("Sound context is not provide");
  }

  const {
    sound: { audioContext, soundsData },
  } = context;

  const startPlaySound = (
    soundKey: SoundDataKey,
    loop: boolean | undefined = false
  ) => {
    getSoundSource(soundKey, (source) => {
      if (audioContext.state === "suspended") {
        audioContext.resume();
      }

      source.audioSource = audioContext.createBufferSource();
      source.audioSource.buffer = source.audioBuffer;
      source.audioSource.loop = loop;
      source.audioSource.connect(audioContext.destination);
      source.audioSource.start();
    });
  };

  const startPlayWithFilter = ({
    filterType,
    filterValue,
    soundKey,
    loop,
  }: {
    soundKey: SoundDataKey;
    filterType: BiquadFilterType;
    filterValue: number;
    loop: boolean;
  }) => {
    getSoundSource(soundKey, (source) => {
      if (audioContext.state === "suspended") {
        audioContext.resume();
      }

      source.audioSource = audioContext.createBufferSource();
      source.audioSource.buffer = source.audioBuffer;
      source.audioSource.loop = loop;

      source.filter = audioContext.createBiquadFilter();
      source.filter.type = filterType;
      source.filter.frequency.value = filterValue;
      source.audioSource.connect(source.filter);
      source.filter.connect(audioContext.destination);
      source.audioSource.start();
    });
  };

  const stopSound = (soundKey: SoundDataKey) => {
    getSoundSource(soundKey, (source) => {
      if (source.audioSource === null) {
        return;
      }

      source.audioSource.stop();
    });
  };

  const getSoundSource = (
    soundKey: SoundDataKey,
    action: (value: SoundMetaDataType) => void
  ) => {
    const source = soundsData.find(({ key }) => key === soundKey);

    if (source === undefined) {
      return;
    }

    action(source);
  };

  return { startPlaySound, startPlayWithFilter, stopSound };
};

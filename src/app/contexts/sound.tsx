import {
  createContext,
  memo,
  ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";

import greenUp from "../../assets/sounds/green_up.mp3";
import redDown from "../../assets/sounds/red_down.mp3";
import win from "../../assets/sounds/win.mp3";
import loose from "../../assets/sounds/loose.mp3";
import bitcoinRate from "../../assets/sounds/bitcoin_rate.mp3";
import uiGenericFirst from "../../assets/sounds/UI_generic_01.mp3";
import uiGenericSecond from "../../assets/sounds/UI_generic_02.mp3";
import countDown from "../../assets/sounds/countdown.mp3";
import slotsReelSpinLoop from "../../assets/sounds/slot_reelSpin_loop.mp3";
import slotReelStart from "../../assets/sounds/slot_reelStart.mp3";
import slotReelStop1 from "../../assets/sounds/slot_reelStop_01.mp3";
import slotReelStop2 from "../../assets/sounds/slot_reelStop_02.mp3";
import slotReelStop3 from "../../assets/sounds/slot_reelStop_03.mp3";
import slotSpinButton from "../../assets/sounds/slot_spin_button.mp3";
import slotWinChest from "../../assets/sounds/slot_win_chest.mp3";
import slotWinChestLeg from "../../assets/sounds/slot_win_chest_leg.mp3";
import slotWinCoin from "../../assets/sounds/slot_win_coin.mp3";
import slotWinCoins from "../../assets/sounds/slot_win_coins.mp3";
import slotWinEnergy from "../../assets/sounds/slot_win_energy.mp3";
import slotWinMultiplayer2 from "../../assets/sounds/slot_win_multiplier_x2.mp3";
import slotWinMultiplayer3 from "../../assets/sounds/slot_win_multiplier_x3.mp3";
import slotWinMultiplayer5 from "../../assets/sounds/slot_win_multiplier_x5.mp3";

export type SoundDataKey =
  | "greenUp"
  | "redDown"
  | "win"
  | "loose"
  | "bitcoinRate"
  | "uiGenericFirst"
  | "uiGenericSecond"
  | "countDown"
  | "slotsReelSpinLoop"
  | "slotReelStart"
  | "slotReelStop1"
  | "slotReelStop2"
  | "slotReelStop3"
  | "slotSpinButton"
  | "slotWinChest"
  | "slotWinChestLeg"
  | "slotWinCoin"
  | "slotWinCoins"
  | "slotWinEnergy"
  | "slotWinMultiplayer2"
  | "slotWinMultiplayer3"
  | "slotWinMultiplayer5";

export interface SoundMetaDataType {
  readonly key: SoundDataKey;
  readonly audioBuffer: AudioBuffer;
  audioSource: AudioBufferSourceNode | null;
  filter: BiquadFilterNode | null;
}

export interface SoundContextType {
  readonly audioContext: AudioContext;
  readonly soundsData: SoundMetaDataType[];
}

export interface ContextState {
  sound: SoundContextType;
  setSound: React.Dispatch<React.SetStateAction<SoundContextType>>;
}

const LOAD_SOUND_DATA: { readonly key: SoundDataKey; readonly vale: string }[] =
  [
    {
      key: "greenUp",
      vale: greenUp,
    },
    {
      key: "redDown",
      vale: redDown,
    },
    {
      key: "win",
      vale: win,
    },
    {
      key: "loose",
      vale: loose,
    },
    {
      key: "bitcoinRate",
      vale: bitcoinRate,
    },
    {
      key: "uiGenericFirst",
      vale: uiGenericFirst,
    },
    {
      key: "uiGenericSecond",
      vale: uiGenericSecond,
    },
    {
      key: "countDown",
      vale: countDown,
    },
    {
      key: "slotsReelSpinLoop",
      vale: slotsReelSpinLoop,
    },
    {
      key: "slotReelStop1",
      vale: slotReelStop1,
    },
    {
      key: "slotReelStop2",
      vale: slotReelStop2,
    },
    {
      key: "slotReelStart",
      vale: slotReelStart,
    },
    {
      key: "slotReelStop3",
      vale: slotReelStop3,
    },
    {
      key: "slotSpinButton",
      vale: slotSpinButton,
    },
    {
      key: "slotWinChest",
      vale: slotWinChest,
    },
    {
      key: "slotWinChestLeg",
      vale: slotWinChestLeg,
    },
    {
      key: "slotWinCoin",
      vale: slotWinCoin,
    },
    {
      key: "slotWinCoins",
      vale: slotWinCoins,
    },
    {
      key: "slotWinEnergy",
      vale: slotWinEnergy,
    },
    {
      key: "slotWinMultiplayer2",
      vale: slotWinMultiplayer2,
    },
    {
      key: "slotWinMultiplayer3",
      vale: slotWinMultiplayer3,
    },
    {
      key: "slotWinMultiplayer5",
      vale: slotWinMultiplayer5,
    },
  ];

export const SoundStateContext = createContext<ContextState | null>(null);

export const SoundContext = memo(({ children }: { children: ReactNode }) => {
  const audioContext = useRef<AudioContext>(new AudioContext());

  const [sound, setSound] = useState<SoundContextType>({
    audioContext: audioContext.current,
    soundsData: [],
  });

  useEffect(() => {
    new Promise<SoundMetaDataType[]>((resolve) => {
      let index = LOAD_SOUND_DATA.length;

      const list: SoundMetaDataType[] = [];

      for (const item of LOAD_SOUND_DATA) {
        fetch(item.vale)
          .then((response) => response.arrayBuffer())
          .then((data) => sound.audioContext.decodeAudioData(data))
          .then((audioBuffer) => {
            const data: SoundMetaDataType = {
              key: item.key,
              audioBuffer,
              audioSource: null,
              filter: null,
            };

            list.push(data);
          })
          .finally(() => {
            index--;

            if (index === 0) {
              resolve(list);
            }
          });
      }
    }).then((soundsData) => {
      setSound((state) => ({ ...state, soundsData }));
    });
  }, []);

  return (
    <SoundStateContext.Provider
      value={{
        sound,
        setSound,
      }}
    >
      {children}
    </SoundStateContext.Provider>
  );
});

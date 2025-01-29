import { PolPickQuestData } from "../../../types/quest/quest-data";
import { PolPickQuestType } from "../../../types/quest/quest-type.enum";

import instagram from "../../../../assets/img/svg/public/instagram.svg";
import youtube from "../../../../assets/img/svg/youtube.svg";
import telegram from "../../../../assets/img/svg/public/telegram.svg";
import twitter from "../../../../assets/img/svg/public/x.svg";
import invitation from "../../../../assets/img/svg/invitation.svg";
import coin from "../../../../assets/img/svg/coin.svg";
import defCoin from "../../../../assets/img/svg/default-quest.svg";

export const questImageFilter = (quest: PolPickQuestData): string => {
  if (quest.type === PolPickQuestType.FARM) {
    return coin;
  }

  if (quest.type === PolPickQuestType.INVITATION) {
    return invitation;
  }

  switch (quest.socialMediaType) {
    case "Instagram":
      return instagram;

    case "Telegram":
      return telegram;

    case "Twitter":
      return twitter;

    case "Youtube":
      return youtube;

    default:
      return defCoin;
  }
};

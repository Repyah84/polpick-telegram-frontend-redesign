import { SixDotsRotate } from "react-svg-spinners";

import { PolPickQuestData } from "../../types/quest/quest-data";
import { PolPickQuestType } from "../../types/quest/quest-type.enum";
import { questImageFilter } from "./utils/quest-image-filter";
import { useMetrics } from "../../hooks/metrics";
import { useState } from "react";
import { CardComponent } from "../../components/card/Card";
import { QuestContent } from "./ui/quest-content/QuestContent";
import { questTitle } from "./utils/quest-title";
import { ButtonCommon } from "../../components/button-common/ButtonCommon";
import { QuestStatus } from "../../types/quest/quest-status.enum";
import { Badge } from "../../pages/earn/ui/badge/Badge";
import { ButtonIconComponent } from "../../components/button-icon/ButtonIcon";
import { PolPickQuests } from "../../types/quest/quests";

import style from "./Quest.module.scss";

import arrow from "../../../assets/img/svg/arrow.svg";
import { useCountdownTimer } from "../../hooks/timer";

interface Props {
  readonly quest: PolPickQuestData;
  readonly questOpenExternalLink: (
    id: number,
    link: string
  ) => Promise<PolPickQuests | null>;
  readonly questClaim: (questId: number) => Promise<PolPickQuests | null>;
  readonly resetQuest: (questId: number) => Promise<unknown>;
  readonly validatingQuest: (id: number) => void;
  readonly revalidateQuests: () => Promise<PolPickQuests | null>;
}

export const QuestWidget = ({
  quest,
  questOpenExternalLink,
  questClaim,
  resetQuest,
  validatingQuest,
  revalidateQuests,
}: Props) => {
  const { trackEvent } = useMetrics(null);

  const [loading, setLoading] = useState(false);

  const { timerRun } = useCountdownTimer({
    timerEnd: revalidateQuests,
  });

  const onClaimClick = async () => {
    if (loading) {
      return;
    }

    trackEvent({
      header: "Quest",
      data: {
        ["Quest Name"]: quest.text,
        ["Quest ID"]: quest.id,
        ["Quest Reward"]: quest.reward ?? 0,
      },
    });

    setLoading(true);

    if (quest.status === QuestStatus.ERROR) {
      await resetQuest(quest.id);
    }

    await questClaim(quest.id);

    setLoading(false);
  };

  const onLinkFlick = (id: number, link: string) => () => {
    questOpenExternalLink(id, link);

    if (
      quest.type !== PolPickQuestType.FARM &&
      quest.type !== PolPickQuestType.INVITATION &&
      quest.socialMediaType !== "Telegram"
    ) {
      validatingQuest(id);

      timerRun(10000);
    }
  };

  if (
    quest.type === PolPickQuestType.INVITATION ||
    quest.type === PolPickQuestType.FARM
  ) {
    return (
      <CardComponent
        has-status={quest.status}
        className={style.quest}
        image={
          <img
            width={38}
            height={38}
            src={questImageFilter(quest)}
            alt="quest"
          />
        }
        cardContent={
          <QuestContent
            description={quest.text}
            rewardCoins={quest.reward}
            title={questTitle(quest)}
          />
        }
        action={
          <div className={style.action}>
            {quest.status !== QuestStatus.COMPLETED ? (
              <ButtonCommon
                buttonBorderRadius="8px"
                disabled={quest.status === QuestStatus.NEW}
                buttonColor="pending"
                onClick={onClaimClick}
              >
                <span className={style.btnValidationContent}>Validation</span>
              </ButtonCommon>
            ) : (
              <Badge className={style.badgeContent} badgeType={quest.status}>
                <span>{quest.status}</span>
              </Badge>
            )}
          </div>
        }
      />
    );
  }

  if (
    quest.type === PolPickQuestType.SHARE ||
    quest.type === PolPickQuestType.FOLLOW ||
    quest.type === PolPickQuestType.SUBSCRIBE ||
    quest.type === PolPickQuestType.JOIN
  ) {
    return (
      <CardComponent
        has-status={quest.status}
        className={style.quest}
        image={
          <img
            width={38}
            height={38}
            src={questImageFilter(quest)}
            alt="quest"
          />
        }
        cardContent={
          <QuestContent
            description={quest.text}
            rewardCoins={quest.reward}
            title={questTitle(quest)}
          />
        }
        action={
          <div className={style.action}>
            {quest.status === QuestStatus.IN_PROGRESS ? (
              <ButtonCommon
                buttonBorderRadius="8px"
                buttonColor="pending"
                onClick={onClaimClick}
              >
                <span className={style.btnValidationContent}>Validation</span>
              </ButtonCommon>
            ) : quest.status !== QuestStatus.NEW ? (
              <Badge badgeType={quest.status}>
                {quest.status === "validating" ? (
                  <div className={style.validationBadgeContent}>
                    <SixDotsRotate color="#FAD15F" width={18} height={18} />

                    <div className={style.ml4}>
                      <span>{quest.status}</span>
                    </div>
                  </div>
                ) : (
                  <span className={style.badgeContent}>
                    {quest.status === QuestStatus.COMPLETED
                      ? "claimed"
                      : quest.status}
                  </span>
                )}
              </Badge>
            ) : (
              <></>
            )}

            <ButtonIconComponent
              btnType="limpid"
              btnSize="content"
              onClick={onLinkFlick(quest.id, quest.externalLink)}
            >
              <img width={19} src={arrow} />
            </ButtonIconComponent>
          </div>
        }
      />
    );
  }

  return <></>;
};

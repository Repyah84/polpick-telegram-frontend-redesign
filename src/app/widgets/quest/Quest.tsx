import { BarsRotateFade } from "react-svg-spinners";
import { PolPickQuestData } from "../../types/quest/quest-data";
import { PolPickQuestType } from "../../types/quest/quest-type.enum";
import { questImageFilter } from "./utils/quest-image-filter";
import { CardComponent } from "../../components/card/Card";
import { QuestContent } from "./ui/quest-content/QuestContent";
import { questTitle } from "./utils/quest-title";
import { ButtonCommon } from "../../components/button-common/ButtonCommon";
import { QuestStatus } from "../../types/quest/quest-status.enum";
import { Badge } from "../../pages/earn/ui/badge/Badge";
import { ButtonIconComponent } from "../../components/button-icon/ButtonIcon";
import { useQuestValidation } from "../../hooks/quest-validation";

import arrow from "../../../assets/img/svg/arrow.svg";

import style from "./Quest.module.scss";

interface Props {
  readonly quest: PolPickQuestData;
}

export const QuestWidget = ({ quest }: Props) => {
  const { cacheQuest, onClaimClick, onLinkFlick } = useQuestValidation(
    quest,
    3000
  );

  if (
    cacheQuest.type === PolPickQuestType.INVITATION ||
    cacheQuest.type === PolPickQuestType.FARM
  ) {
    return (
      <CardComponent
        has-status={cacheQuest.status}
        className={style.quest}
        image={
          <img
            width={38}
            height={38}
            src={questImageFilter(cacheQuest)}
            alt="quest"
          />
        }
        cardContent={
          <QuestContent
            description={cacheQuest.text}
            rewardCoins={cacheQuest.reward}
            title={questTitle(cacheQuest)}
          />
        }
        action={
          <div className={style.action}>
            {cacheQuest.status !== QuestStatus.COMPLETED ? (
              <ButtonCommon
                buttonBorderRadius="8px"
                disabled={cacheQuest.status === QuestStatus.NEW}
                buttonColor="pending"
                onClick={onClaimClick}
              >
                <span className={style.btnValidationContent}>Validation</span>
              </ButtonCommon>
            ) : (
              <Badge
                className={style.badgeContent}
                badgeType={cacheQuest.status}
              >
                <span>{cacheQuest.status}</span>
              </Badge>
            )}
          </div>
        }
      />
    );
  }

  if (
    cacheQuest.type === PolPickQuestType.SHARE ||
    cacheQuest.type === PolPickQuestType.FOLLOW ||
    cacheQuest.type === PolPickQuestType.SUBSCRIBE ||
    cacheQuest.type === PolPickQuestType.JOIN
  ) {
    return (
      <CardComponent
        has-status={cacheQuest.status}
        className={style.quest}
        image={
          <img
            width={38}
            height={38}
            src={questImageFilter(cacheQuest)}
            alt="quest"
          />
        }
        cardContent={
          <QuestContent
            description={cacheQuest.text}
            rewardCoins={cacheQuest.reward}
            title={questTitle(cacheQuest)}
          />
        }
        action={
          <div className={style.action}>
            {cacheQuest.status === QuestStatus.IN_PROGRESS ? (
              <ButtonCommon
                buttonBorderRadius="8px"
                buttonColor="pending"
                onClick={onClaimClick}
              >
                <span className={style.btnValidationContent}>Validation</span>
              </ButtonCommon>
            ) : cacheQuest.status !== QuestStatus.NEW ? (
              <Badge badgeType={cacheQuest.status}>
                {cacheQuest.status === QuestStatus.VALIDATING ? (
                  <div className={style.validationBadgeContent}>
                    <BarsRotateFade color="#FAD15F" width={18} height={18} />

                    <div className={style.ml4}>
                      <span>{cacheQuest.status}</span>
                    </div>
                  </div>
                ) : (
                  <span className={style.badgeContent}>
                    {cacheQuest.status === QuestStatus.COMPLETED
                      ? "claimed"
                      : cacheQuest.status}
                  </span>
                )}
              </Badge>
            ) : (
              <></>
            )}

            <ButtonIconComponent
              btnType="limpid"
              btnSize="content"
              onClick={onLinkFlick}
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

import { FC, ReactNode } from "react";

import { USDTCurrency } from "./Currencies/USDT";
import { MeteorCurrency } from "./Currencies/Meteor";
import { RocketCurrency } from "./Currencies/Rocket";

interface CurrencyCountProps {
  currencyAmount: number;
  type: "usdt" | "meteor" | "rocket" | "energy";
  currencyPerHour?: string;
}

const CurrencyCount: FC<CurrencyCountProps> = ({
  currencyAmount,
  type,
  currencyPerHour = "",
}) => {
  const formattedCurrencyAmount = !["energy", "meteor"].includes(type)
    ? currencyAmount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")
    : `${currencyAmount}`;

  const CurrencyStyles: Record<CurrencyCountProps["type"], ReactNode> = {
    energy: <></>,
    rocket: <RocketCurrency currencyAmount={formattedCurrencyAmount} />,
    meteor: (
      <MeteorCurrency
        currencyAmount={formattedCurrencyAmount}
        currencyPerHour={currencyPerHour}
      />
    ),
    usdt: <USDTCurrency currencyAmount={formattedCurrencyAmount} />,
  };

  return <>{CurrencyStyles[type]}</>;
};

export default CurrencyCount;

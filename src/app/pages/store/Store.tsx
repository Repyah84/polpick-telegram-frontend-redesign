import { ButtonBigComponent } from "../../components/button-big/ButtonBig";
import { ButtonCommon } from "../../components/button-common/ButtonCommon";

export const StorePage = () => {
  return (
    <div className="__polpick-page__">
      <h2>Store Page</h2>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          flexDirection: "column",
          gap: 20,
        }}
      >
        <ButtonBigComponent
          buttonContent={<span>Primary Button</span>}
          buttonColor="primary"
        ></ButtonBigComponent>

        <ButtonBigComponent
          buttonContent={<span>Secondary Button</span>}
          buttonColor="secondary"
        ></ButtonBigComponent>

        <ButtonCommon buttonColor="accept">
          <span
            style={{
              color: "blue",
            }}
          >
            Small Accept
          </span>
        </ButtonCommon>

        <ButtonCommon buttonSize="md" buttonColor="primary">
          <span>Medium Primary</span>
        </ButtonCommon>

        <ButtonCommon buttonSize="md" buttonColor="secondary">
          <span>Medium Secondary</span>
        </ButtonCommon>
      </div>
    </div>
  );
};

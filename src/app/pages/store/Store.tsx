import { ButtonBigComponent } from "../../components/button-big/ButtonBig";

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
      </div>
    </div>
  );
};

import fs from "fs";
import path from "path";
import { ConfigEnv, Plugin, UserConfig } from "vite";

export default function generateTonConfigPlugin(): Plugin {
  let mode = "";

  function config(_config: UserConfig, env: ConfigEnv) {
    mode = env.mode;
  }

  function writeBundle() {
    let url = "";

    if (mode === "production") {
      url = "https://web.luckyrocket.app";
    }

    if (mode === "staging") {
      url = "https://web-stage.luckyrocket.app";
    }

    const config = {
      url,
      name: "TON Vote",
      iconUrl: "https://ton.vote/logo.png",
      termsOfUseUrl: `${url}/terms-of-use.txt`,
      privacyPolicyUrl: `${url}/privacy-policy.txt`,
    };

    const filePath = path.resolve("dist", "tonconnect-manifest.json");

    fs.writeFileSync(filePath, JSON.stringify(config, null, 2), "utf-8");
  }

  return {
    name: "generate-ton-config",
    config,
    writeBundle,
  };
}

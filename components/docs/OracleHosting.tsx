import { getTranslations } from "next-intl/server";
import { TerminalBlock, Card } from "@/components/ui";

import { ConfigurationTable } from "./ApiReference";

const CONFIG_ROWS = [
  { variable: "RELAYS", default: "wss://relay.damus.io,wss://nos.lol,wss://relay.primal.net/,wss://relay.mostr.pub/", key: "relays" },
  { variable: "HTTP_PORT", default: "8080", key: "httpPort" },
  { variable: "DB_PATH", default: "wot.db", key: "dbPath" },
  { variable: "RATE_LIMIT_PER_MINUTE", default: "100", key: "rateLimit" },
  { variable: "CACHE_SIZE", default: "10000", key: "cacheSize" },
  { variable: "CACHE_TTL_SECS", default: "300", key: "cacheTtl" },
];

const SELF_HOSTING_BLOCKS = [
  {
    key: "docker",
    code: `docker pull ghcr.io/nostr-wot/nostr-wot-oracle:0.3.1

docker run -d --name nostr-wot-oracle \\
  -p 127.0.0.1:8080:8080 \\
  -v wot-data:/app/data \\
  ghcr.io/nostr-wot/nostr-wot-oracle:0.3.1`,
  },
  {
    key: "dockerCompose",
    code: `git clone --branch v0.3.1 --depth 1 https://github.com/nostr-wot/nostr-wot-oracle.git
cd nostr-wot-oracle
sed 's/nostr-wot-oracle:0.3.0/nostr-wot-oracle:0.3.1/' docker-compose.yml | docker compose -f - up -d`,
  },
  {
    key: "fromSource",
    code: `git clone --branch v0.3.1 --depth 1 https://github.com/nostr-wot/nostr-wot-oracle.git
cd nostr-wot-oracle
rustup toolchain install 1.93.0
cargo +1.93.0 build --locked --release
./target/release/wot-oracle`,
  },
];


export async function OracleHosting() {
  const t = await getTranslations("oracle");
  return <>
      {/* Self-Hosting */}
      <section id="self-hosting" className="scroll-mt-24">
        <h2>{t("selfHosting.title")}</h2><p>{t("selfHosting.subtitle")}</p>
        <div className="space-y-6">
          {SELF_HOSTING_BLOCKS.map((block) => (
            <Card key={block.key}>
              <h3 className="text-lg font-semibold mb-4">{t(`selfHosting.${block.key}`)}</h3>
              <TerminalBlock commands={block.code.split("\n")} />
            </Card>
          ))}
        </div>
      </section>

      {/* Configuration */}
      <section id="configuration" className="scroll-mt-24">
        <h2>{t("configuration.title")}</h2><p>{t("configuration.subtitle")}</p>
        <ConfigurationTable rows={CONFIG_ROWS.map(row => ({
          ...row,
          description: t(`configuration.${row.key}.description`),
        }))} />
      </section>
  </>;
}

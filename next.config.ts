import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: {
    ADMIN_TOKEN: process.env.ADMIN_TOKEN ?? "",
    ADS_ENABLED: process.env.ADS_ENABLED ?? "false",
    ADSTERRA_CODE: process.env.ADSTERRA_CODE ?? "",
  },
};

export default nextConfig;

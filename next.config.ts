import type { NextConfig } from "next";

const keptCv = "/Fathallah_Haj_DevOps_CV_2026.pdf";

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  // The two retired CV files may sit in applications already sent; they must still open a CV.
  async redirects() {
    return [
      { source: "/Fathallah_Haj_DevOps_CV_2026_One_Page.pdf", destination: keptCv, permanent: true },
      { source: "/Fathallah_Haj_DevOps_CV_2026_Full.pdf", destination: keptCv, permanent: true },
    ];
  },
};

export default nextConfig;

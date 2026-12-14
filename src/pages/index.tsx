import { useEffect } from "react";
import Head from "next/head";

/**
 * 포트폴리오는 /portfolio-build clean-white-azure 슬라이드 덱이 본체.
 * 정적 파일: public/deck.html
 */
export default function Home() {
  useEffect(() => {
    window.location.replace("/deck.html");
  }, []);

  return (
    <>
      <Head>
        <title>이상렬 · Developer Portfolio</title>
        <meta httpEquiv="refresh" content="0;url=/deck.html" />
      </Head>
      <p style={{ fontFamily: "system-ui", padding: 24 }}>
        <a href="/deck.html">포트폴리오 슬라이드로 이동</a>
      </p>
    </>
  );
}

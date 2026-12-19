import Script from "next/script";

export default function GoogleAdsScript() {
  const conversionId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;

  if (!conversionId) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${conversionId}`}
        strategy="afterInteractive"
      />
      <Script id="google-ads-config" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){window.dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${conversionId}');`}
      </Script>
    </>
  );
}

export default async function handler() {
  const targetUrl = "https://baijiu.yunmind.cn/game/";
  const response = await fetch(targetUrl);
  const htmlContent = await response.text();
  return new Response(htmlContent, {
    headers: {
      "Cross-Origin-Resource-Policy": "cross-origin",
      "X-Frame-Options": "ALLOWALL",
      "Content-Security-Policy": "frame-ancestors *",
      "Access-Control-Allow-Origin": "*"
    }
  });
}

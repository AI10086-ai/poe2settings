export function onRequest({ request, next }) {
  const url = new URL(request.url);
  // 只重定向生产地址；预览部署（xxx.poe2settings.pages.dev）不受影响
  if (url.hostname === "poe2settings.pages.dev") {
    return Response.redirect("https://poe2settings.com" + url.pathname + url.search, 301);
  }
  return next();
}

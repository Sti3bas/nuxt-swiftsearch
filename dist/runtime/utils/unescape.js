const htmlUnescapes = {
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#39;": "'"
};
const reEscapedHtml = /&(?:amp|lt|gt|quot|#39);/g;
const reHasEscapedHtml = RegExp(reEscapedHtml.source);
export function unescape(string) {
  return string && reHasEscapedHtml.test(string) ? string.replace(
    reEscapedHtml,
    (character) => htmlUnescapes[character]
  ) : string;
}

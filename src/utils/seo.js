export function ensureMetaTag(selector, attribute, value) {
  let element = document.head.querySelector(selector);

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, value);
    document.head.appendChild(element);
  }

  return element;
}

export function setDocumentMetadata({ title, description, keywords }) {
  const previousTitle = document.title;
  const descriptionMeta = ensureMetaTag('meta[name="description"]', "name", "description");
  const keywordsMeta = ensureMetaTag('meta[name="keywords"]', "name", "keywords");
  const previousDescription = descriptionMeta.getAttribute("content") || "";
  const previousKeywords = keywordsMeta.getAttribute("content") || "";

  if (title) {
    document.title = title;
  }

  if (description !== undefined) {
    descriptionMeta.setAttribute("content", description || "");
  }

  if (keywords !== undefined) {
    keywordsMeta.setAttribute("content", keywords || "");
  }

  return () => {
    document.title = previousTitle;
    descriptionMeta.setAttribute("content", previousDescription);
    keywordsMeta.setAttribute("content", previousKeywords);
  };
}

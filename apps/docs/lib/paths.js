const DOCS_SEGMENT = "/apps/docs";

export const DOCS_BASE_PATH = new URL(document.baseURI).pathname.replace(/\/$/, "");

export function withDocsBase(path = "/") {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${DOCS_BASE_PATH}${normalizedPath}`;
}

export function withDeploymentBase(path = "/") {
  const docsIndex = DOCS_BASE_PATH.lastIndexOf(DOCS_SEGMENT);
  const deploymentBase = docsIndex >= 0 ? DOCS_BASE_PATH.slice(0, docsIndex) : DOCS_BASE_PATH;
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${deploymentBase}${normalizedPath}`;
}

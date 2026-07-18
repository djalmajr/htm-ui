const VIEWPORT_PADDING = 8;

function logicalAlignFor(trigger, align) {
  const direction = getComputedStyle(trigger).direction;
  return direction === "rtl" && align !== "center" ? (align === "start" ? "end" : "start") : align;
}

function collisionRectFor(trigger) {
  const viewportWidth = document.documentElement.clientWidth;
  const viewportHeight = document.documentElement.clientHeight;
  const boundary = trigger.closest("[data-floating-boundary]");
  if (!boundary) return { left: 0, top: 0, right: viewportWidth, bottom: viewportHeight, width: viewportWidth, height: viewportHeight };
  const rect = boundary.getBoundingClientRect();
  const left = Math.max(0, rect.left);
  const top = Math.max(0, rect.top);
  const right = Math.min(viewportWidth, rect.right);
  const bottom = Math.min(viewportHeight, rect.bottom);
  return { left, top, right, bottom, width: Math.max(0, right - left), height: Math.max(0, bottom - top) };
}

function fixedCoordinatesFor(content, left, top) {
  content.style.position = "fixed";
  const containingBlock = content.offsetParent;
  if (!containingBlock) return { left, top };
  const rect = containingBlock.getBoundingClientRect();
  const scaleX = containingBlock.offsetWidth > 0 ? rect.width / containingBlock.offsetWidth : 1;
  const scaleY = containingBlock.offsetHeight > 0 ? rect.height / containingBlock.offsetHeight : 1;
  return {
    left: (left - rect.left) / (scaleX || 1),
    top: (top - rect.top) / (scaleY || 1),
  };
}

export function setInitialFloatingPosition(content, trigger, { side = "bottom", align = "center", sideOffset = 4, alignOffset = 0 } = {}) {
  const triggerRect = trigger.getBoundingClientRect();
  const viewportWidth = document.documentElement.clientWidth;
  const viewportHeight = document.documentElement.clientHeight;
  const logicalAlign = logicalAlignFor(trigger, align);
  content.style.position = "fixed";
  content.style.inset = "auto";
  content.style.margin = "0";
  content.style.transform = "none";
  if (side === "top") content.style.bottom = `${viewportHeight - triggerRect.top + sideOffset}px`;
  if (side === "bottom") content.style.top = `${triggerRect.bottom + sideOffset}px`;
  if (side === "left") content.style.right = `${viewportWidth - triggerRect.left + sideOffset}px`;
  if (side === "right") content.style.left = `${triggerRect.right + sideOffset}px`;
  if (side === "top" || side === "bottom") {
    if (logicalAlign === "start") content.style.left = `${triggerRect.left + alignOffset}px`;
    if (logicalAlign === "end") content.style.right = `${viewportWidth - triggerRect.right - alignOffset}px`;
    if (logicalAlign === "center") {
      content.style.left = `${triggerRect.left + triggerRect.width / 2 + alignOffset}px`;
      content.style.transform = "translateX(-50%)";
    }
  } else {
    if (logicalAlign === "start") content.style.top = `${triggerRect.top + alignOffset}px`;
    if (logicalAlign === "end") content.style.bottom = `${viewportHeight - triggerRect.bottom - alignOffset}px`;
    if (logicalAlign === "center") {
      content.style.top = `${triggerRect.top + triggerRect.height / 2 + alignOffset}px`;
      content.style.transform = "translateY(-50%)";
    }
  }
}

export function positionFloatingContent(content, trigger, { side = "bottom", align = "center", sideOffset = 4, alignOffset = 0 } = {}) {
  const triggerRect = trigger.getBoundingClientRect();
  const collisionRect = collisionRectFor(trigger);
  content.style.maxWidth = `${Math.max(0, collisionRect.width - VIEWPORT_PADDING * 2)}px`;
  content.style.maxHeight = `${Math.max(0, collisionRect.height - VIEWPORT_PADDING * 2)}px`;
  const contentRect = content.getBoundingClientRect();
  const logicalAlign = logicalAlignFor(trigger, align);
  const available = {
    top: triggerRect.top - collisionRect.top - VIEWPORT_PADDING - sideOffset,
    bottom: collisionRect.bottom - triggerRect.bottom - VIEWPORT_PADDING - sideOffset,
    left: triggerRect.left - collisionRect.left - VIEWPORT_PADDING - sideOffset,
    right: collisionRect.right - triggerRect.right - VIEWPORT_PADDING - sideOffset,
  };
  const opposite = { top: "bottom", bottom: "top", left: "right", right: "left" };
  const requiredSize = side === "top" || side === "bottom" ? contentRect.height : contentRect.width;
  const resolvedSide = available[side] < requiredSize && available[opposite[side]] > available[side] ? opposite[side] : side;
  let left;
  let top;
  if (resolvedSide === "top" || resolvedSide === "bottom") {
    top = resolvedSide === "bottom" ? triggerRect.bottom + sideOffset : triggerRect.top - contentRect.height - sideOffset;
    left = logicalAlign === "start" ? triggerRect.left + alignOffset : logicalAlign === "end" ? triggerRect.right - contentRect.width + alignOffset : triggerRect.left + (triggerRect.width - contentRect.width) / 2 + alignOffset;
  } else {
    left = resolvedSide === "right" ? triggerRect.right + sideOffset : triggerRect.left - contentRect.width - sideOffset;
    top = logicalAlign === "start" ? triggerRect.top + alignOffset : logicalAlign === "end" ? triggerRect.bottom - contentRect.height + alignOffset : triggerRect.top + (triggerRect.height - contentRect.height) / 2 + alignOffset;
  }
  const minLeft = collisionRect.left + VIEWPORT_PADDING;
  const minTop = collisionRect.top + VIEWPORT_PADDING;
  const maxLeft = Math.max(minLeft, collisionRect.right - contentRect.width - VIEWPORT_PADDING);
  const maxTop = Math.max(minTop, collisionRect.bottom - contentRect.height - VIEWPORT_PADDING);
  left = Math.min(Math.max(left, minLeft), maxLeft);
  top = Math.min(Math.max(top, minTop), maxTop);
  const fixedCoordinates = fixedCoordinatesFor(content, left, top);
  content.dataset.side = resolvedSide;
  content.dataset.align = logicalAlign;
  content.style.inset = "auto";
  content.style.left = `${fixedCoordinates.left}px`;
  content.style.top = `${fixedCoordinates.top}px`;
  content.style.right = "auto";
  content.style.bottom = "auto";
  content.style.margin = "0";
  content.style.transform = "none";
  return { side: resolvedSide, align: logicalAlign, left, top };
}

export function positionFloatingAtPoint(content, x, y, { offset = 4 } = {}) {
  const viewportWidth = document.documentElement.clientWidth;
  const viewportHeight = document.documentElement.clientHeight;
  content.style.maxWidth = `${Math.max(0, viewportWidth - VIEWPORT_PADDING * 2)}px`;
  content.style.maxHeight = `${Math.max(0, viewportHeight - VIEWPORT_PADDING * 2)}px`;
  content.style.position = "fixed";
  content.style.inset = "auto";
  content.style.margin = "0";
  content.style.transform = "none";
  const rect = content.getBoundingClientRect();
  const left = Math.min(Math.max(x + offset, VIEWPORT_PADDING), Math.max(VIEWPORT_PADDING, viewportWidth - rect.width - VIEWPORT_PADDING));
  const top = Math.min(Math.max(y + offset, VIEWPORT_PADDING), Math.max(VIEWPORT_PADDING, viewportHeight - rect.height - VIEWPORT_PADDING));
  const fixedCoordinates = fixedCoordinatesFor(content, left, top);
  content.style.left = `${fixedCoordinates.left}px`;
  content.style.top = `${fixedCoordinates.top}px`;
  content.style.right = "auto";
  content.style.bottom = "auto";
  return { left, top };
}

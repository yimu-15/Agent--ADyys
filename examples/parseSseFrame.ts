export function parseFrame(rawEvent: string): { eventName?: string; data?: string } {
  const eventName = rawEvent.match(/^event:\s*(.+)$/m)?.[1]?.trim();
  const dataLines = rawEvent.match(/^data:\s*(.*)$/gm);
  if (!dataLines || dataLines.length === 0) {
    return { eventName };
  }
  const data = dataLines.map((line) => line.replace(/^data:\s*/, "")).join("\n");
  return { eventName, data };
}

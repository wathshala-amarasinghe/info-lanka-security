export function normalizePhone(value: string) {
  if (!/^\+?[0-9 ().-]{7,30}$/.test(value)) return undefined;
  const number = value.replace(/[ ().-]/g, "");
  if (/^0[1-9]\d{8}$/.test(number)) return `+94${number.slice(1)}`;
  const international = number.replace(/^00/, "+");
  if (!/^\+[1-9]\d{7,14}$/.test(international)) return undefined;
  if (international.startsWith("+94") && !/^\+94[1-9]\d{8}$/.test(international)) return undefined;
  return international;
}

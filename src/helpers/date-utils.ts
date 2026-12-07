export function standardizeDateTime(date: Date): string {

  return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate() + 1} | ${date.getHours()}:${date.getMinutes()}:${date.getSeconds()}`
}
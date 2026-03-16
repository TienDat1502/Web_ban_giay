
export function formatMoney(amount: number | string): string {
  
  let value: number;
  if (typeof amount === "string") {
    value = parseInt(amount.replace(/\D/g, ""), 10);
  } else {
    value = amount;
  }
  return new Intl.NumberFormat("vi-VN", {
    style   : "currency",
    currency: "VND",
  }).format(value);
}

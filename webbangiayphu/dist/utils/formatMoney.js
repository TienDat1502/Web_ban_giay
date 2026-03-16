export function formatMoney(amount) {
    let value;
    if (typeof amount === "string") {
        value = parseInt(amount.replace(/\D/g, ""), 10);
    }
    else {
        value = amount;
    }
    return new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND",
    }).format(value);
}
//# sourceMappingURL=formatMoney.js.map
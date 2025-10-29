class FinancialTransaction extends Transaction 
{
  #currency;
  constructor(id = "tx-fin-0000", amount = 0.0, isCommitted = false, currency = "USD") 
  {
    super(id, amount, isCommitted);
    this.#currency = String(currency);
  }
  getCurrency() 
  {
    return this.#currency;
  }
  setCurrency(newCurrency) 
  {
    if (newCurrency == null) return;
    this.#currency = String(newCurrency);
  }
  show() 
  {
    console.log("FinancialTransaction:");
    super.show();
    console.log("  currency:", this.#currency);
  }
  delete() 
  {
    this.#currency = null;
    super.delete();
  }
  copy() 
  {
    return this;
  }
  static clone(original) 
  {
    if (!(original instanceof FinancialTransaction)) 
    {
      throw new Error("Аргумент должен быть экземпляром FinancialTransaction");
    }
    return new FinancialTransaction(
      original.getId(),
      original.getAmount(),
      original.getIsCommitted(),
      original.getCurrency()
    );
  }
}
const ft = new FinancialTransaction("tx-500", 1234.56, false, "EUR");
ft.show();
ft.setCurrency("USD");
console.log("currency:", ft.getCurrency());
const ftCopy = ft.copy();
console.log(ft === ftCopy);
const ftClone = FinancialTransaction.clone(ft);
console.log(ft === ftClone);
ft.delete();
ft.show(); 
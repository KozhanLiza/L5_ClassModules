class Transaction 
{
  #id;
  #amount;
  #isCommitted;
  constructor(id = "tx-0000", amount = 0.0, isCommitted = false) 
  {
    this.#id = String(id);
    this.#amount = Number(amount);
    this.#isCommitted = Boolean(isCommitted);
  }
  getId() 
  {
    return this.#id;
  }
  getAmount() 
  {
    return this.#amount;
  }
  getIsCommitted() 
  {
    return this.#isCommitted;
  }
  setId(newId) 
  {
    if (newId == null) return;
    this.#id = String(newId);
  }
  setAmount(newAmount) 
  {
    const n = Number(newAmount);
    if (!Number.isFinite(n)) return;
    this.#amount = n;
  }
  setIsCommitted(flag) 
  {
    this.#isCommitted = Boolean(flag);
  }
  show() 
  {
    console.log("Transaction:");
    console.log("  id:", this.#id);
    console.log("  amount:", this.#amount);
    console.log("  isCommitted:", this.#isCommitted);
  }
  delete() 
  {
    this.#id = null;
    this.#amount = null;
    this.#isCommitted = null;
  }
  copy() 
  {
    return this;
  }
  #commitTransaction() 
  {
    this.#isCommitted = true;
  }
  commit() 
  {
    if (this.#isCommitted) 
    {
      console.warn("Transaction already committed:", this.#id);
      return;
    }
    this.#commitTransaction();
  }
  static clone(original) 
  {
    if (!(original instanceof Transaction)) 
    {
      throw new Error("Argument must be a Transaction instance");
    }
    return new Transaction(
      original.getId(),
      original.getAmount(),
      original.getIsCommitted()
    );
  }
}
const t1 = new Transaction("tx-1001", 250.5, false);
t1.show();
t1.commit();
console.log("after commit:");
t1.show();
const tCopy = t1.copy();
console.log("t1 === tCopy ?", t1 === tCopy);
const t2 = Transaction.clone(t1);
console.log("t1 === t2 ?", t1 === t2);
t2.setId("tx-1002");
t2.setAmount(99.99);
t2.setIsCommitted(false);
console.log("t2 (modified clone):");
t2.show();
console.log("t1 remains:");
t1.show();
t2.delete();
console.log("after delete t2:");
t2.show();
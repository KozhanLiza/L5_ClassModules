import { FinancialTransaction } from './class_FinancialTransaction';
const Tr = [
  new FinancialTransaction("fin-0000", 15.85, true, USD),
  new FinancialTransaction("fin-0001", 74.41, false, USD)
];
Tr.forEach(Tr=>Tr.show());
import TransactionTable from "../../components/TransactionTable";

export default function Transactions() {
  return (
    <div className="mx-auto max-w-[1440px]">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-text-h">
            Transactions
          </h1>
          <p className="mt-1 text-sm text-muted">
            Track and search your complete cash flow history.
          </p>
        </div>
      </div>

      <TransactionTable />
    </div>
  );
}

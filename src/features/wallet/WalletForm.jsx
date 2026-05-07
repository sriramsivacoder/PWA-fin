import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Button } from "../../components/ui/Button";
import { Input, Select, Textarea } from "../../components/ui/Field";
import { WALLET_ACCOUNTS } from "../../types/finance";
import { todayISO } from "../../utils/date";
function WalletForm({ initialTransaction, onCancel, onSubmit }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm({
    defaultValues: {
      account: initialTransaction?.account ?? "Cash",
      type: initialTransaction?.type ?? "Credit",
      amount: initialTransaction?.amount ?? 0,
      note: initialTransaction?.note ?? "",
      date: initialTransaction?.date ?? todayISO()
    }
  });
  useEffect(() => {
    reset({
      account: initialTransaction?.account ?? "Cash",
      type: initialTransaction?.type ?? "Credit",
      amount: initialTransaction?.amount ?? 0,
      note: initialTransaction?.note ?? "",
      date: initialTransaction?.date ?? todayISO()
    });
  }, [initialTransaction, reset]);
  return <form className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Select label="Account" options={WALLET_ACCOUNTS} {...register("account")} />
        <Select label="Type" options={["Credit", "Debit"]} {...register("type")} />
      </div>
      <Input
    label="Amount"
    type="number"
    min="1"
    step="0.01"
    inputMode="decimal"
    error={errors.amount?.message}
    {...register("amount", {
      required: "Amount is required.",
      valueAsNumber: true,
      min: { value: 1, message: "Amount should be greater than zero." }
    })}
  />
      <Input label="Date" type="date" error={errors.date?.message} {...register("date", { required: "Date is required." })} />
      <Textarea label="Note" placeholder="Salary, ATM cash, UPI top-up..." {...register("note")} />
      <div className="grid grid-cols-2 gap-3 pt-2">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {initialTransaction ? "Save" : "Add"}
        </Button>
      </div>
    </form>;
}
export {
  WalletForm
};

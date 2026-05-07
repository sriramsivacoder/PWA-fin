import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Button } from "../../components/ui/Button";
import { Input, Select, Textarea } from "../../components/ui/Field";
import { EXPENSE_CATEGORIES, PAYMENT_TYPES } from "../../types/finance";
import { todayISO } from "../../utils/date";
function ExpenseForm({ initialExpense, onCancel, onSubmit }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm({
    defaultValues: {
      amount: initialExpense?.amount ?? 0,
      category: initialExpense?.category ?? "Food",
      note: initialExpense?.note ?? "",
      paymentType: initialExpense?.paymentType ?? "UPI",
      date: initialExpense?.date ?? todayISO()
    }
  });
  useEffect(() => {
    reset({
      amount: initialExpense?.amount ?? 0,
      category: initialExpense?.category ?? "Food",
      note: initialExpense?.note ?? "",
      paymentType: initialExpense?.paymentType ?? "UPI",
      date: initialExpense?.date ?? todayISO()
    });
  }, [initialExpense, reset]);
  return <form className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
      <Input
    label="Amount"
    type="number"
    inputMode="decimal"
    min="1"
    step="0.01"
    error={errors.amount?.message}
    {...register("amount", {
      required: "Amount is required.",
      valueAsNumber: true,
      min: { value: 1, message: "Amount should be greater than zero." }
    })}
  />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Select label="Category" options={EXPENSE_CATEGORIES} {...register("category")} />
        <Select label="Paid From" options={PAYMENT_TYPES} {...register("paymentType")} />
      </div>
      <Input label="Date" type="date" error={errors.date?.message} {...register("date", { required: "Date is required." })} />
      <Textarea label="Note" placeholder="Dinner, books, ride..." {...register("note")} />
      <div className="grid grid-cols-2 gap-3 pt-2">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {initialExpense ? "Save" : "Add"}
        </Button>
      </div>
    </form>;
}
export {
  ExpenseForm
};

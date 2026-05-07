import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Button } from "../../components/ui/Button";
import { Input, Select } from "../../components/ui/Field";
import { todayISO } from "../../utils/date";
function BorrowingForm({ initialBorrowing, onCancel, onSubmit }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm({
    defaultValues: {
      person: initialBorrowing?.person ?? "",
      amount: initialBorrowing?.amount ?? 0,
      type: initialBorrowing?.type ?? "Given",
      dueDate: initialBorrowing?.dueDate ?? todayISO(),
      status: initialBorrowing?.status ?? "Pending"
    }
  });
  useEffect(() => {
    reset({
      person: initialBorrowing?.person ?? "",
      amount: initialBorrowing?.amount ?? 0,
      type: initialBorrowing?.type ?? "Given",
      dueDate: initialBorrowing?.dueDate ?? todayISO(),
      status: initialBorrowing?.status ?? "Pending"
    });
  }, [initialBorrowing, reset]);
  return <form className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
      <Input
    label="Person"
    placeholder="Name"
    error={errors.person?.message}
    {...register("person", { required: "Person is required." })}
  />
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
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Select label="Type" options={["Given", "Taken"]} {...register("type")} />
        <Select label="Status" options={["Pending", "Paid"]} {...register("status")} />
      </div>
      <Input label="Due Date" type="date" error={errors.dueDate?.message} {...register("dueDate", { required: "Due date is required." })} />
      <div className="grid grid-cols-2 gap-3 pt-2">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {initialBorrowing ? "Save" : "Add"}
        </Button>
      </div>
    </form>;
}
export {
  BorrowingForm
};

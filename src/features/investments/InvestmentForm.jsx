import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Button } from "../../components/ui/Button";
import { Input, Select } from "../../components/ui/Field";
import { INVESTMENT_TYPES } from "../../types/finance";
import { todayISO } from "../../utils/date";
function InvestmentForm({ initialInvestment, onCancel, onSubmit }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm({
    defaultValues: {
      type: initialInvestment?.type ?? "Mutual Fund",
      platform: initialInvestment?.platform ?? "",
      investedAmount: initialInvestment?.investedAmount ?? 0,
      currentValue: initialInvestment?.currentValue ?? 0,
      date: initialInvestment?.date ?? todayISO()
    }
  });
  useEffect(() => {
    reset({
      type: initialInvestment?.type ?? "Mutual Fund",
      platform: initialInvestment?.platform ?? "",
      investedAmount: initialInvestment?.investedAmount ?? 0,
      currentValue: initialInvestment?.currentValue ?? 0,
      date: initialInvestment?.date ?? todayISO()
    });
  }, [initialInvestment, reset]);
  return <form className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Select label="Type" options={INVESTMENT_TYPES} {...register("type")} />
        <Input
    label="Platform"
    placeholder="Groww, Zerodha, bank..."
    error={errors.platform?.message}
    {...register("platform", { required: "Platform is required." })}
  />
      </div>
      <Input
    label="Invested Amount"
    type="number"
    min="1"
    step="0.01"
    inputMode="decimal"
    error={errors.investedAmount?.message}
    {...register("investedAmount", {
      required: "Invested amount is required.",
      valueAsNumber: true,
      min: { value: 1, message: "Invested amount should be greater than zero." }
    })}
  />
      <Input
    label="Current Value"
    type="number"
    min="0"
    step="0.01"
    inputMode="decimal"
    error={errors.currentValue?.message}
    {...register("currentValue", {
      required: "Current value is required.",
      valueAsNumber: true,
      min: { value: 0, message: "Current value cannot be negative." }
    })}
  />
      <Input label="Date" type="date" error={errors.date?.message} {...register("date", { required: "Date is required." })} />
      <div className="grid grid-cols-2 gap-3 pt-2">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {initialInvestment ? "Save" : "Add"}
        </Button>
      </div>
    </form>;
}
export {
  InvestmentForm
};

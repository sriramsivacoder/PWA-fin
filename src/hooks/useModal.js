import { useCallback, useState } from "react";
function useModal() {
  const [item, setItem] = useState(null);
  const [open, setOpen] = useState(false);
  const show = useCallback((value) => {
    setItem(value ?? null);
    setOpen(true);
  }, []);
  const close = useCallback(() => {
    setOpen(false);
    setItem(null);
  }, []);
  return { open, item, show, close };
}
export {
  useModal
};

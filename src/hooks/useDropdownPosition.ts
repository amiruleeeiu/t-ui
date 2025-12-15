import { RefObject, useEffect, useState } from "react";

interface UseDropdownPositionOptions {
  isOpen: boolean;
  triggerRef: RefObject<HTMLElement> | RefObject<null>;
  dropdownHeight?: number;
}

export const useDropdownPosition = ({
  isOpen,
  triggerRef,
  dropdownHeight = 240,
}: UseDropdownPositionOptions) => {
  const [openUpward, setOpenUpward] = useState(false);

  useEffect(() => {
    if (isOpen && triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      const spaceAbove = rect.top;

      setOpenUpward(spaceBelow < dropdownHeight && spaceAbove > spaceBelow);
    }
  }, [isOpen, triggerRef, dropdownHeight]);

  return { openUpward };
};

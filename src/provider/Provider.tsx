import React, { createContext, useContext, useState } from "react";

type TModalContext = {
  id: number | null;
  isOpen: boolean;
  setId: (id: number | null) => void;
  setIsOpen: (isOpen: boolean) => void;
};

export const ModalContext = createContext<TModalContext | undefined>(undefined);
export const useModal = () => {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error("useModal must be used within a ModalProvider");
  }
  return context;
};

// Modal Provider Component
export const ModalProvider = ({ children }: { children: React.ReactNode }) => {
  const [id, setId] = useState<number | null>(null);
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <ModalContext.Provider value={{ id, isOpen, setId, setIsOpen }}>
      {children}
    </ModalContext.Provider>
  );
};

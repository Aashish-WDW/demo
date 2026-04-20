"use client";

import { createContext, useContext } from "react";
export const MobileMenuContext = createContext<() => void>(() => {});
export const useOpenMobileMenu = () => useContext(MobileMenuContext);

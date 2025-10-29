"use client";

import { ModalRenderer } from "@/components/ModalRenderer";
import { RegisterModals } from "./register-modals";
import { ModalProvider } from "@/store/modal-store";

export default function Providers({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <ModalProvider>
            <RegisterModals />
            <ModalRenderer />
            {children}
        </ModalProvider>
    );
}

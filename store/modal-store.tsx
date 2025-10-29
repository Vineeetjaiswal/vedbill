import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';

export type ModalProps = Record<string, any>;

export type ModalInstance = {
    id: string;
    name: string;
    props: ModalProps;
    onClose: () => void;
    resolve: (value: any) => void;
};

type ModalStore = {
    openedModals: ModalInstance[];
    modalRegistry: Record<
        string,
        () => Promise<{ default: React.ComponentType<any> }>
    >;
    registerModal: (
        name: string,
        loader: () => Promise<{ default: React.ComponentType<any> }>
    ) => void;
    registerModals: (
        modals: Record<
            string,
            () => Promise<{ default: React.ComponentType<any> }>
        >
    ) => void;
    openModal: (name: string, props?: ModalProps) => Promise<any>;
    closeModal: (id: string) => void;
};

const ModalContext = createContext<ModalStore | undefined>(undefined);

export const ModalProvider = ({ children }: { children: ReactNode }) => {
    const [openedModals, setOpenedModals] = useState<ModalInstance[]>([]);
    const [modalRegistry, setModalRegistry] = useState<ModalStore['modalRegistry']>({});

    const registerModal = useCallback(
        (
            name: string,
            loader: () => Promise<{ default: React.ComponentType<any> }>
        ) => {
            setModalRegistry((prev) => {
                if (!prev[name]) {
                    return { ...prev, [name]: loader };
                }
                return prev;
            });
        },
        []
    );

    const registerModals = useCallback(
        (
            modals: Record<string, () => Promise<{ default: React.ComponentType<any> }>>
        ) => {
            setModalRegistry((prev) => {
                const newEntries = Object.entries(modals).filter(
                    ([name]) => !prev[name]
                );
                if (newEntries.length > 0) {
                    return {
                        ...prev,
                        ...Object.fromEntries(newEntries) as Record<string, () => Promise<{ default: React.ComponentType<any> }>>,
                    };
                }
                return prev;
            });
        },
        []
    );

    const closeModal = useCallback((id: string) => {
        setOpenedModals((prev) => prev.filter((m) => m.id !== id));
    }, []);

    const openModal = useCallback((name: string, props: ModalProps = {}) => {
        return new Promise<any>((resolve) => {
            const id = Math.random().toString(36).substr(2, 9);
            const onClose = () => closeModal(id);

            const mergedProps = {
                ...props,
                isOpen: true,
                onClose: () => {
                    closeModal(id);
                    resolve(null);
                },
                resolve,
            };

            const newModal: ModalInstance = {
                id,
                name,
                props: mergedProps,
                onClose,
                resolve,
            };

            setOpenedModals((prev) => [...prev, newModal]);
        });
    }, [closeModal]);

    const value: ModalStore = {
        openedModals,
        modalRegistry,
        registerModal,
        registerModals,
        openModal,
        closeModal,
    };

    return (
        <ModalContext.Provider value={value}>{children}</ModalContext.Provider>
    );
};

export const useModalContext = () => {
    const context = useContext(ModalContext);
    if (!context) {
        throw new Error('useModalContext must be used within a ModalProvider');
    }
    return context;
};
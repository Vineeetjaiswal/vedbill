'use client';

import { useModalContext } from '@/store/modal-store';
import { useEffect, useState } from 'react';

export function ModalRenderer() {
    const { openedModals, modalRegistry } = useModalContext()
    const [loadedModals, setLoadedModals] = useState<
        Record<string, React.ComponentType<any>>
    >({});

    useEffect(() => {
        openedModals.forEach(async (modal) => {
            if (!loadedModals[modal.name]) {
                const loader = modalRegistry[modal.name];
                if (loader) {
                    const mod = await loader();
                    setLoadedModals((prev) => ({
                        ...prev,
                        [modal.name]: mod.default,
                    }));
                }
            }
        });
    }, [openedModals, modalRegistry]);

    return (
        <>
            {openedModals.map((modal) => {
                const Component = loadedModals[modal.name];
                return Component ? (
                    <Component key={modal.id} {...modal.props} />
                ) : null;
            })}
        </>
    );
}
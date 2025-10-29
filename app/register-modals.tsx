'use client';
import { useEffect } from 'react';
import { useModalContext } from '@/store/modal-store';

export function RegisterModals() {
    const { registerModals } = useModalContext();
    useEffect(() => {
        registerModals({
            download: () => import('@/components/DownloadModal'),
            login: () => import('@/components/LoginModal'),
            bookDemo: () => import('@/components/BookDemoModal'),
            // Add your modal registrations here
        });
    }, [registerModals]);

    return null;
}
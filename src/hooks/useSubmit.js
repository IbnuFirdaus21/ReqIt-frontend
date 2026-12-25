import { useCallback, useRef, useState } from 'react';

// Menjalankan pengiriman satu per satu. Klik berikutnya diabaikan sampai yang
// pertama selesai, jadi klik beruntun tidak mengirim data dobel.
export const useSubmit = (action) => {
    const isBusy = useRef(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const submit = useCallback(async (...args) => {
        if (isBusy.current) return;
        isBusy.current = true;
        setIsSubmitting(true);
        try {
            await action(...args);
        } finally {
            isBusy.current = false;
            setIsSubmitting(false);
        }
    }, [action]);

    return [submit, isSubmitting];
};

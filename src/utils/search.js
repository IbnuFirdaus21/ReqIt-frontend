// Cocok jika salah satu nilai mengandung kata yang dicari
export const matchesSearch = (query, ...values) => {
    const needle = query.trim().toLowerCase();
    return !needle || values.some(value => String(value ?? '').toLowerCase().includes(needle));
};

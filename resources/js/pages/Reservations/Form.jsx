import { router, useForm } from '@inertiajs/react';

export default function Form({ reservation, statusOptions, isEdit = false }) {
    const toLocal = (iso) => {
        if (!iso) return '';
        const d = new Date(iso);
        const pad = (n) => String(n).padStart(2, '0');
        return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
    };

    // ✅ useForm được khởi tạo tùy theo chế độ Edit / Create
    const { data, setData, post, put, processing, errors } = useForm({
        customer_name: reservation?.customer_name || '',
        phone: reservation?.phone || '',
        party_size: reservation?.party_size || 1,
        reserved_at: reservation?.reserved_at ? toLocal(reservation.reserved_at) : '',
        status: reservation?.status || 'pending',
    });

    // ✅ Submit form
    const handleSubmit = (e) => {
        e.preventDefault();
        if (isEdit) {
            put(`/reservations/${reservation.id}`, {
                onSuccess: () => router.visit('/reservations'),
            });
        } else {
            post('/reservations', {
                onSuccess: () => router.visit('/reservations'),
            });
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="mb-1 block text-sm">Customer Name</label>
                <input
                    className="w-full rounded border px-3 py-2"
                    value={data.customer_name}
                    onChange={(e) => setData('customer_name', e.target.value)}
                />
                {errors.customer_name && <p className="text-sm text-red-500">{errors.customer_name}</p>}
            </div>

            <div>
                <label className="mb-1 block text-sm">Phone</label>
                <input className="w-full rounded border px-3 py-2" value={data.phone} onChange={(e) => setData('phone', e.target.value)} />
                {errors.phone && <p className="text-sm text-red-500">{errors.phone}</p>}
            </div>

            <div>
                <label className="mb-1 block text-sm">Party Size</label>
                <input
                    type="number"
                    className="w-full rounded border px-3 py-2"
                    value={data.party_size}
                    onChange={(e) => setData('party_size', e.target.value)}
                />
            </div>

            <div>
                <label className="mb-1 block text-sm">Reserved At</label>
                <input
                    type="datetime-local"
                    className="w-full rounded border px-3 py-2"
                    value={data.reserved_at}
                    onChange={(e) => setData('reserved_at', e.target.value)}
                />
            </div>

            <div>
                <label className="mb-1 block text-sm">Status</label>
                <select className="w-full rounded border px-3 py-2" value={data.status} onChange={(e) => setData('status', e.target.value)}>
                    {statusOptions.map((status) => (
                        <option key={status} value={status}>
                            {status}
                        </option>
                    ))}
                </select>
            </div>

            <button type="submit" disabled={processing} className="rounded bg-blue-600 px-4 py-2 text-white">
                {isEdit ? 'Update' : 'Create'}
            </button>
        </form>
    );
}

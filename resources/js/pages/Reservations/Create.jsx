import { Link, useForm } from '@inertiajs/react';
import Form from './Form';

export default function Create({ statusOptions }) {
    const { data, setData, post, processing, errors } = useForm({
        customer_name: '',
        phone: '',
        party_size: 1,
        // datetime-local format: YYYY-MM-DDTHH:mm
        reserved_at: new Date().toISOString().slice(0, 16),
        status: 'pending',
    });

    const submit = (e) => {
        e.preventDefault();
        post('/reservations');
    };

    return (
        <div className="mx-auto max-w-3xl p-6">
            <div className="mb-4 flex items-center justify-between">
                <h1 className="text-xl font-semibold">New Reservation</h1>
                <Link href="/reservations" className="text-blue-600">
                    Back
                </Link>
            </div>
            <Form data={data} setData={setData} processing={processing} onSubmit={submit} statusOptions={statusOptions} errors={errors} />
        </div>
    );
}

import { Link } from '@inertiajs/react';
import Form from './Form';

export default function Edit({ reservation, statusOptions }) {
    return (
        <div className="mx-auto max-w-3xl p-6">
            <div className="mb-4 flex items-center justify-between">
                <h1 className="text-xl font-semibold">Edit Reservation #{reservation.id}</h1>
                <Link href="/reservations" className="text-blue-600 hover:underline">
                    ← Back
                </Link>
            </div>

            <Form reservation={reservation} statusOptions={statusOptions} isEdit={true} />
        </div>
    );
}

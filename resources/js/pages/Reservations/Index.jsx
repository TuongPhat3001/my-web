import { Link, router, usePage } from '@inertiajs/react';

export default function Index({ reservations, filters, statusOptions }) {
    const { flash } = usePage().props;

    function handleSearch(e) {
        e.preventDefault();
        const form = new FormData(e.currentTarget);
        router.get(
            router('reservations.index'),
            {
                search: form.get('search') || '',
                status: form.get('status') || '',
            },
            { preserveState: true, replace: true },
        );
    }

    function destroy(id) {
        if (confirm('Delete this reservation?')) {
            router.delete(route('reservations.destroy', id));
        }
    }

    return (
        <div style={{ padding: 24, maxWidth: 900, margin: '0 auto' }}>
            <h1 style={{ marginBottom: 16 }}>Reservations</h1>

            {flash?.success && <div style={{ background: '#e6ffed', padding: 12, marginBottom: 12 }}>{flash.success}</div>}

            <form onSubmit={handleSearch} style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
                <input name="search" placeholder="Search by name or phone" defaultValue={filters?.search || ''} style={{ flex: 1, padding: 8 }} />
                <select name="status" defaultValue={filters?.status || ''} style={{ padding: 8 }}>
                    <option value="">All status</option>
                    {statusOptions.map((s) => (
                        <option key={s} value={s}>
                            {s}
                        </option>
                    ))}
                </select>
                <button type="submit">Search</button>
                <a
                    href={route('reservations.create')}
                    className="new-button"
                    style={{ marginLeft: 'auto' }}
                >
                    New
                </a>
            </form>

            <table width="100%" border="1" cellPadding="8" style={{ borderCollapse: 'collapse' }}>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Customer</th>
                        <th>Phone</th>
                        <th>Party</th>
                        <th>Reserved at</th>
                        <th>Status</th>
                        <th width="160">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {reservations.data.length === 0 && (
                        <tr>
                            <td colSpan="7" align="center">
                                No data
                            </td>
                        </tr>
                    )}
                    {reservations.data.map((r) => (
                        <tr key={r.id}>
                            <td>{r.id}</td>
                            <td>{r.customer_name}</td>
                            <td>{r.phone}</td>
                            <td>{r.party_size}</td>
                            <td>{r.reserved_at}</td>
                            <td>{r.status}</td>
                            <td>
                                <Link href={route('reservations.edit', r.id)}>
                                    <button>Edit</button>
                                </Link>{' '}
                                <button onClick={() => destroy(r.id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {/* pagination */}
            <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
                {reservations.links.map((link, i) => (
                    <Link
                        key={i}
                        href={link.url || '#'}
                        preserveState
                        dangerouslySetInnerHTML={{ __html: link.label }}
                        style={{
                            pointerEvents: link.url ? 'auto' : 'none',
                            opacity: link.active ? 1 : 0.7,
                        }}
                    />
                ))}
            </div>
        </div>
    );
}

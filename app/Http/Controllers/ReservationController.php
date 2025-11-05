<?php

namespace App\Http\Controllers;

use App\Models\Reservation;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ReservationController extends Controller
{
    public function index(Request $request)
    {
        $search = $request->input('search');
        $status = $request->input('status');

        $reservations = Reservation::query()
            ->when($search, fn($q) =>
            $q->where('customer_name', 'like', "%{$search}%")
                ->orWhere('phone', 'like', "%{$search}%"))
            ->when($status, fn($q) => $q->where('status', $status))
            ->orderByDesc('reserved_at')
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('Reservations/Index', [
            'reservations' => $reservations,
            'filters' => [
                'search' => $search,
                'status' => $status,
            ],
            'statusOptions' => ['pending', 'confirmed', 'seated', 'canceled'],
            'flash' => ['success' => session('success')],
        ]);
    }

    // Hiển thị trang tạo mới
    public function create()
    {
        return Inertia::render('Reservations/Create', [
            'statusOptions' => ['pending', 'confirmed', 'seated', 'canceled'],
        ]);
    }

    // Lưu dữ liệu mới
    public function store(Request $request)
    {
        $data = $request->validate([
            'customer_name' => 'required|string|max:100',
            'phone'         => 'required|string|max:20',
            'party_size'    => 'required|integer|min:1|max:50',
            'reserved_at'   => 'required|date|after_or_equal:now',
            'status'        => 'required|in:pending,confirmed,seated,canceled',
        ]);

        Reservation::create($data);

        return redirect()->route('reservations.index')
            ->with('success', 'Reservation created successfully.');
    }

    // Hiển thị form sửa
    public function edit(Reservation $reservation)
    {
        return Inertia::render('Reservations/Edit', [
            'reservation' => $reservation,
            'statusOptions' => ['pending', 'confirmed', 'seated', 'canceled'],
        ]);
    }

    // Cập nhật thông tin
    public function update(Request $request, Reservation $reservation)
    {
        $data = $request->validate([
            'customer_name' => 'required|string|max:100',
            'phone'         => 'required|string|max:20',
            'party_size'    => 'required|integer|min:1|max:50',
            'reserved_at'   => 'required|date|after_or_equal:now',
            'status'        => 'required|in:pending,confirmed,seated,canceled',
        ]);

        $reservation->update($data);

        return redirect()->route('reservations.index')
            ->with('success', 'Reservation updated successfully.');
    }

    // Xóa bản ghi
    public function destroy(Reservation $reservation)
    {
        $reservation->delete();

        return redirect()->route('reservations.index')
            ->with('success', 'Reservation deleted successfully.');
    }
}

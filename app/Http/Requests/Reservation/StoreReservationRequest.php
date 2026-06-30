<?php

namespace App\Http\Requests\Reservation;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreReservationRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true; // Auth check dilakukan di route middleware
    }

    public function rules(): array
    {
        return [
            'court_id'       => ['required', 'integer', 'exists:courts,id'],
            'booking_date'   => ['required', 'date', 'date_format:Y-m-d', 'after_or_equal:today'],
            'slot_times'     => ['required', 'array', 'min:1', 'max:8'],
            'slot_times.*'   => ['required', 'string', 'date_format:H:i', 'regex:/^([0-9]{2}):00$/'],
            'payment_method' => ['required', Rule::in(['qris', 'bank_transfer', 'ewallet', 'cash'])],
        ];
    }

    public function messages(): array
    {
        return [
            'court_id.required'       => 'Lapangan wajib dipilih.',
            'court_id.exists'         => 'Lapangan tidak ditemukan.',
            'booking_date.required'   => 'Tanggal booking wajib diisi.',
            'booking_date.after_or_equal' => 'Tanggal booking tidak boleh di masa lalu.',
            'slot_times.required'     => 'Pilih minimal satu slot waktu.',
            'slot_times.*.date_format' => 'Format waktu slot tidak valid. Gunakan HH:00.',
            'slot_times.*.regex'      => 'Slot waktu harus berupa jam penuh (contoh: 08:00, 17:00).',
            'payment_method.required' => 'Metode pembayaran wajib dipilih.',
            'payment_method.in'       => 'Metode pembayaran tidak valid.',
        ];
    }
}

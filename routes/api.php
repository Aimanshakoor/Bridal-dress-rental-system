<?php

use App\Http\Controllers\AuthController;
use Illuminate\Support\Facades\Route;

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::post('/logout', [AuthController::class, 'logout'])->middleware('auth:sanctum');
Route::get('/dresses', fn () => \Illuminate\Support\Facades\DB::table('dresses')->get());
Route::post('/bookings', function (\Illuminate\Http\Request $request) {
    $data = $request->validate([
        'dress_id' => 'required|exists:dresses,id',
        'start_date' => 'required|date|after_or_equal:today',
        'end_date' => 'required|date|after_or_equal:start_date',
    ]);
    $db = \Illuminate\Support\Facades\DB::class;

    return $db::transaction(function () use ($db, $data, $request) {
        $db::table('dresses')->where('id', $data['dress_id'])->lockForUpdate()->first();

        $taken = $db::table('bookings')
            ->where('dress_id', $data['dress_id'])
            ->whereNotIn('status', ['Rejected', 'Cancelled'])
            ->where('start_date', '<=', $data['end_date'])
            ->where('end_date', '>=', $data['start_date'])
            ->exists();

        if ($taken) {
            return response()->json(['message' => 'Dress is already booked for these dates'], 409);
        }

        $db::table('bookings')->insert($data + [
            'user_id' => $request->user()->id,
            'status' => 'Requested',
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        return response()->json(['message' => 'Booking request created'], 201);
    });
})->middleware('auth:sanctum');
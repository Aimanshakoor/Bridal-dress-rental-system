<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('dresses', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('category');
            $table->string('size');
            $table->integer('price');
            $table->integer('deposit');
        });

        $rows = [
            ['Shahana', 'Barat', 'M', 25000, 15000],
            ['Seher', 'Walima', 'S', 20000, 12000],
            ['Basanti', 'Mehndi', 'M', 12000, 8000],
            ['Ayat', 'Nikkah', 'L', 15000, 10000],
        ];

        foreach ($rows as [$name, $category, $size, $price, $deposit]) {
            DB::table('dresses')->insert(compact('name', 'category', 'size', 'price', 'deposit'));
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('dresses');
    }
};
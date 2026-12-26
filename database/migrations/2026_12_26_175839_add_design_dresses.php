<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        foreach (['Zarnigar Lehenga' => 12000, 'Mehrunisa Maxi' => 17000, 'Basanti Gharara' => 22000, 'Noorjahan Peshwas' => 27000] as $name => $price) {
            DB::table('dresses')->insert(['name' => $name, 'category' => 'Barat', 'size' => 'M', 'price' => $price, 'deposit' => 10000]);
        }
    }
};
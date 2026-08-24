<?php

namespace App\Interfaces;

interface CategoryRepositoryInterface
{
    public function getAll();

    public function findById($id);

    public function create(array $data);

    public function update($id, array $data);

    public function delete($id);

    public function all();

    public function paginate(int $perPage = 10);
    // public function find(int $id);
    // public function getParentCategories();

}

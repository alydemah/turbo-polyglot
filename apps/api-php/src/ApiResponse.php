<?php

declare(strict_types=1);

namespace App;

class ApiResponse
{
    public function __construct(
        public readonly bool $success,
        public readonly mixed $data = null,
        public readonly ?string $error = null
    ) {}

    public static function ok(mixed $data): self
    {
        return new self(true, $data);
    }

    public static function error(string $error): self
    {
        return new self(false, null, $error);
    }

    public function toArray(): array
    {
        return array_filter([
            'success' => $this->success,
            'data' => $this->data,
            'error' => $this->error,
        ], fn($v) => $v !== null);
    }
}

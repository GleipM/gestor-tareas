<?php

/*
|--------------------------------------------------------------------------
| Cross-Origin Resource Sharing (CORS) Configuration
|--------------------------------------------------------------------------
|
| Permite que el frontend (React en http://localhost:5173) consuma esta API.
| Para producción, ajustar `allowed_origins` con el dominio real.
|
*/

$frontendUrls = array_filter(array_map(
    'trim',
    explode(',', env('FRONTEND_URL', 'http://localhost:5173'))
));

return [

    'paths' => ['api/*', 'sanctum/csrf-cookie'],

    'allowed_methods' => ['*'],

    'allowed_origins' => $frontendUrls ?: ['http://localhost:5173'],

    'allowed_origins_patterns' => [],

    'allowed_headers' => ['*'],

    'exposed_headers' => [],

    'max_age' => 0,

    'supports_credentials' => false,

];

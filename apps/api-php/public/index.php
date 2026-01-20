<?php

declare(strict_types=1);

use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;
use Slim\Factory\AppFactory;

require __DIR__ . '/../vendor/autoload.php';

$app = AppFactory::create();

$app->addRoutingMiddleware();
$app->addErrorMiddleware(true, true, true);

$app->get('/api', function (Request $request, Response $response) {
    $data = [
        'success' => true,
        'data' => [
            'message' => 'Hello from PHP Slim Framework!'
        ]
    ];
    $response->getBody()->write(json_encode($data));
    return $response->withHeader('Content-Type', 'application/json');
});

$app->get('/api/health', function (Request $request, Response $response) {
    $data = [
        'success' => true,
        'data' => [
            'status' => 'ok',
            'timestamp' => date('c')
        ]
    ];
    $response->getBody()->write(json_encode($data));
    return $response->withHeader('Content-Type', 'application/json');
});

$app->run();

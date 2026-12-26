<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureAllowedOrigin
{
    public function handle(Request $request, Closure $next): Response
    {
        if (in_array($request->method(), ['GET', 'HEAD', 'OPTIONS'], true)) {
            return $next($request);
        }

        $origin = $request->headers->get('origin');

        if (! $origin) {
            $referer = $request->headers->get('referer');
            if ($referer) {
                $parts = parse_url($referer);
                if (isset($parts['scheme'], $parts['host'])) {
                    $origin = $parts['scheme'].'://'.$parts['host'];
                    if (isset($parts['port'])) {
                        $origin .= ':'.$parts['port'];
                    }
                }
            }
        }

        // Permintaan non-browser (CLI, server-ke-server) tidak membawa Origin.
        if (! $origin) {
            return $next($request);
        }

        $origin = rtrim(strtolower($origin), '/');
        $diizinkan = array_map(
            fn ($item) => rtrim(strtolower(trim($item)), '/'),
            config('cors.allowed_origins', [])
        );

        if (! in_array($origin, $diizinkan, true)) {
            return response()->json([
                'message' => 'Origin permintaan tidak diizinkan.',
            ], 403);
        }

        return $next($request);
    }
}

import { NextResponse } from "next/server";
import type {NextRequest} from "next/server";

export function middleware(request: NextRequest){
    // Get the current path
    const path = request.nextUrl.pathname;

    // Define public paths that don't require authentication
    const isPublicPath = path === '/login' || path === '/signup' 

    // Get the token from cookies
    const token = request.cookies.get('token')?.value;

    // If the user is trying to access a protected route without a token, redirect to login
    if(isPublicPath && token){
        return NextResponse.redirect(new URL('/', request.nextUrl));
    }

    // If the user is trying to access a protected route without a token, redirect to login
    if(!isPublicPath && !token){
        return NextResponse.redirect(new URL('/login', request.nextUrl));
    }
}


// Matcher to define paths where the middleware should run
export const config = {
    matcher: [
        '/',
        '/login',
        '/signup',
        '/profile'
    ]
}
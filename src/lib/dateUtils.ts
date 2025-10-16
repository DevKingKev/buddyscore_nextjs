/**
 * Date formatting utilities for consistent display across server and client
 * These functions avoid locale-dependent formatting to prevent hydration mismatches
 */

export function formatDate ( date: Date ): string {
    const year = date.getFullYear();
    const month = String( date.getMonth() + 1 ).padStart( 2, '0' );
    const day = String( date.getDate() ).padStart( 2, '0' );
    return `${year}-${month}-${day}`;
}

export function formatTime ( date: Date ): string {
    const hours = date.getHours();
    const minutes = String( date.getMinutes() ).padStart( 2, '0' );
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const displayHours = hours % 12 || 12;
    return `${displayHours}:${minutes} ${ampm}`;
}

export function formatDateTime ( date: Date ): string {
    return `${formatDate( date )} ${formatTime( date )}`;
}

export function formatShortDate ( date: Date ): string {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const month = months[date.getMonth()];
    const day = date.getDate();
    const year = date.getFullYear();
    return `${month} ${day}, ${year}`;
}

export function formatShortTime ( date: Date ): string {
    const hours = date.getHours();
    const minutes = String( date.getMinutes() ).padStart( 2, '0' );
    return `${hours}:${minutes}`;
}

export function isToday ( date: Date ): boolean {
    const today = new Date();
    return date.getDate() === today.getDate() &&
        date.getMonth() === today.getMonth() &&
        date.getFullYear() === today.getFullYear();
}

export function isPast ( date: Date ): boolean {
    return date < new Date();
}

export function getTimeUntil ( date: Date ): string {
    const now = new Date();
    const diff = date.getTime() - now.getTime();

    if ( diff <= 0 ) return 'Past';

    const hours = Math.floor( diff / ( 1000 * 60 * 60 ) );
    const minutes = Math.floor( ( diff % ( 1000 * 60 * 60 ) ) / ( 1000 * 60 ) );

    if ( hours > 0 ) {
        return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
}
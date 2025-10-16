import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
    formatDate,
    formatTime,
    formatDateTime,
    formatShortDate,
    formatShortTime,
    isToday,
    isPast,
    getTimeUntil,
} from '../dateUtils';

describe( 'dateUtils', () => {
    // Mock Date to ensure consistent test results
    const mockDate = new Date( '2025-01-15T14:30:45.000Z' ); // January 15, 2025, 14:30 UTC

    beforeEach( () => {
        vi.useFakeTimers();
        vi.setSystemTime( mockDate );
    } );

    describe( 'formatDate', () => {
        it( 'should format date as YYYY-MM-DD', () => {
            const date = new Date( '2025-01-15T00:00:00.000Z' );
            expect( formatDate( date ) ).toBe( '2025-01-15' );
        } );

        it( 'should pad single digit months and days with zeros', () => {
            const date = new Date( '2025-02-05T00:00:00.000Z' );
            expect( formatDate( date ) ).toBe( '2025-02-05' );
        } );

        it( 'should handle different years correctly', () => {
            const date = new Date( '2023-12-31T00:00:00.000Z' );
            expect( formatDate( date ) ).toBe( '2023-12-31' );
        } );
    } );

    describe( 'formatTime', () => {
        it( 'should format time in 12-hour format with AM', () => {
            const date = new Date( mockDate );
            date.setHours( 9, 30, 0, 0 );
            expect( formatTime( date ) ).toBe( '9:30 AM' );
        } );

        it( 'should format time in 12-hour format with PM', () => {
            const date = new Date( mockDate );
            date.setHours( 15, 45, 0, 0 );
            expect( formatTime( date ) ).toBe( '3:45 PM' );
        } );

        it( 'should handle noon (12 PM)', () => {
            const date = new Date( mockDate );
            date.setHours( 12, 0, 0, 0 );
            expect( formatTime( date ) ).toBe( '12:00 PM' );
        } );

        it( 'should handle midnight (12 AM)', () => {
            const date = new Date( mockDate );
            date.setHours( 0, 0, 0, 0 );
            expect( formatTime( date ) ).toBe( '12:00 AM' );
        } );

        it( 'should pad single digit minutes with zero', () => {
            const date = new Date( mockDate );
            date.setHours( 9, 5, 0, 0 );
            expect( formatTime( date ) ).toBe( '9:05 AM' );
        } );
    } );

    describe( 'formatDateTime', () => {
        it( 'should combine date and time formats', () => {
            const date = new Date( mockDate );
            date.setHours( 14, 30, 0, 0 );
            expect( formatDateTime( date ) ).toBe( '2025-01-15 2:30 PM' );
        } );

        it( 'should handle different date and time combinations', () => {
            const date = new Date( '2023-12-25T00:00:00.000Z' );
            date.setHours( 9, 15, 0, 0 );
            expect( formatDateTime( date ) ).toBe( '2023-12-25 9:15 AM' );
        } );
    } );

    describe( 'formatShortDate', () => {
        it( 'should format date as "Mon DD, YYYY"', () => {
            const date = new Date( '2025-01-15T00:00:00.000Z' );
            expect( formatShortDate( date ) ).toBe( 'Jan 15, 2025' );
        } );

        it( 'should handle all months correctly', () => {
            const months = [
                { date: '2025-01-01', expected: 'Jan 1, 2025' },
                { date: '2025-02-14', expected: 'Feb 14, 2025' },
                { date: '2025-03-10', expected: 'Mar 10, 2025' },
                { date: '2025-04-22', expected: 'Apr 22, 2025' },
                { date: '2025-05-05', expected: 'May 5, 2025' },
                { date: '2025-06-30', expected: 'Jun 30, 2025' },
                { date: '2025-07-04', expected: 'Jul 4, 2025' },
                { date: '2025-08-15', expected: 'Aug 15, 2025' },
                { date: '2025-09-20', expected: 'Sep 20, 2025' },
                { date: '2025-10-31', expected: 'Oct 31, 2025' },
                { date: '2025-11-11', expected: 'Nov 11, 2025' },
                { date: '2025-12-25', expected: 'Dec 25, 2025' },
            ];

            months.forEach( ( { date, expected } ) => {
                const testDate = new Date( `${date}T00:00:00.000Z` );
                expect( formatShortDate( testDate ) ).toBe( expected );
            } );
        } );
    } );

    describe( 'formatShortTime', () => {
        it( 'should format time as 24-hour "HH:MM"', () => {
            const date = new Date( mockDate );
            date.setHours( 14, 30, 0, 0 );
            expect( formatShortTime( date ) ).toBe( '14:30' );
        } );

        it( 'should pad single digit hours and minutes with zeros', () => {
            const date = new Date( mockDate );
            date.setHours( 9, 5, 0, 0 );
            expect( formatShortTime( date ) ).toBe( '9:05' );
        } );

        it( 'should handle midnight correctly', () => {
            const date = new Date( mockDate );
            date.setHours( 0, 0, 0, 0 );
            expect( formatShortTime( date ) ).toBe( '0:00' );
        } );
    } );

    describe( 'isToday', () => {
        it( 'should return true for today\'s date', () => {
            const today = new Date();
            expect( isToday( today ) ).toBe( true );
        } );

        it( 'should return false for yesterday', () => {
            const yesterday = new Date();
            yesterday.setDate( yesterday.getDate() - 1 );
            expect( isToday( yesterday ) ).toBe( false );
        } );

        it( 'should return false for tomorrow', () => {
            const tomorrow = new Date();
            tomorrow.setDate( tomorrow.getDate() + 1 );
            expect( isToday( tomorrow ) ).toBe( false );
        } );

        it( 'should return false for same day different month', () => {
            const sameDayDifferentMonth = new Date();
            sameDayDifferentMonth.setMonth( sameDayDifferentMonth.getMonth() - 1 );
            expect( isToday( sameDayDifferentMonth ) ).toBe( false );
        } );

        it( 'should return false for same day different year', () => {
            const sameDayDifferentYear = new Date();
            sameDayDifferentYear.setFullYear( sameDayDifferentYear.getFullYear() - 1 );
            expect( isToday( sameDayDifferentYear ) ).toBe( false );
        } );
    } );

    describe( 'isPast', () => {
        it( 'should return true for past dates', () => {
            const pastDate = new Date();
            pastDate.setHours( pastDate.getHours() - 1 );
            expect( isPast( pastDate ) ).toBe( true );
        } );

        it( 'should return false for future dates', () => {
            const futureDate = new Date();
            futureDate.setHours( futureDate.getHours() + 1 );
            expect( isPast( futureDate ) ).toBe( false );
        } );

        it( 'should return false for current time (approximately)', () => {
            const now = new Date();
            expect( isPast( now ) ).toBe( false );
        } );
    } );

    describe( 'getTimeUntil', () => {
        it( 'should return "Past" for past dates', () => {
            const pastDate = new Date();
            pastDate.setHours( pastDate.getHours() - 1 );
            expect( getTimeUntil( pastDate ) ).toBe( 'Past' );
        } );

        it( 'should return minutes for less than 1 hour remaining', () => {
            const futureDate = new Date();
            futureDate.setMinutes( futureDate.getMinutes() + 30 );
            expect( getTimeUntil( futureDate ) ).toBe( '30m' );
        } );

        it( 'should return hours and minutes for more than 1 hour remaining', () => {
            const futureDate = new Date();
            futureDate.setHours( futureDate.getHours() + 2 );
            futureDate.setMinutes( futureDate.getMinutes() + 15 );
            expect( getTimeUntil( futureDate ) ).toBe( '2h 15m' );
        } );

        it( 'should handle exactly 1 hour remaining', () => {
            const futureDate = new Date();
            futureDate.setHours( futureDate.getHours() + 1 );
            expect( getTimeUntil( futureDate ) ).toBe( '1h 0m' );
        } );

        it( 'should handle exactly 0 minutes remaining (current time)', () => {
            const now = new Date();
            expect( getTimeUntil( now ) ).toBe( 'Past' );
        } );
    } );
} );
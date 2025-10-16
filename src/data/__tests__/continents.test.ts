import { describe, it, expect } from 'vitest';
import {
    continents,
    getContinentById,
    getContinentByCode,
    type Continent
} from '../continents';

describe( 'Continents', () => {
    describe( 'continents data', () => {
        it( 'should contain all 6 FIFA confederations', () => {
            expect( continents ).toHaveLength( 6 );
        } );

        it( 'should have all required properties for each continent', () => {
            continents.forEach( continent => {
                expect( continent ).toHaveProperty( 'continent_id' );
                expect( continent ).toHaveProperty( 'continent_name' );
                expect( continent ).toHaveProperty( 'fifa_confederation' );
                expect( continent ).toHaveProperty( 'confederation_code' );

                expect( typeof continent.continent_id ).toBe( 'string' );
                expect( typeof continent.continent_name ).toBe( 'string' );
                expect( typeof continent.fifa_confederation ).toBe( 'string' );
                expect( typeof continent.confederation_code ).toBe( 'string' );

                expect( continent.continent_id.length ).toBeGreaterThan( 0 );
                expect( continent.continent_name.length ).toBeGreaterThan( 0 );
                expect( continent.fifa_confederation.length ).toBeGreaterThan( 0 );
                expect( continent.confederation_code.length ).toBeGreaterThan( 0 );
            } );
        } );

        it( 'should have unique continent IDs', () => {
            const ids = continents.map( c => c.continent_id );
            const uniqueIds = [...new Set( ids )];
            expect( ids ).toHaveLength( uniqueIds.length );
        } );

        it( 'should have unique confederation codes', () => {
            const codes = continents.map( c => c.confederation_code );
            const uniqueCodes = [...new Set( codes )];
            expect( codes ).toHaveLength( uniqueCodes.length );
        } );

        it( 'should contain all expected FIFA confederations', () => {
            const expectedContinents = [
                'africa', 'asia', 'europe', 'north_america', 'oceania', 'south_america'
            ];
            const actualIds = continents.map( c => c.continent_id );

            expectedContinents.forEach( id => {
                expect( actualIds ).toContain( id );
            } );
        } );

        it( 'should have correct confederation codes', () => {
            const expectedCodes = ['CAF', 'AFC', 'UEFA', 'CONCACAF', 'OFC', 'CONMEBOL'];
            const actualCodes = continents.map( c => c.confederation_code );

            expectedCodes.forEach( code => {
                expect( actualCodes ).toContain( code );
            } );
        } );

        it( 'should have correct continent data structure', () => {
            // Test specific continents
            const europe = continents.find( c => c.continent_id === 'europe' );
            expect( europe ).toBeDefined();
            expect( europe?.continent_name ).toBe( 'Europe' );
            expect( europe?.confederation_code ).toBe( 'UEFA' );

            const africa = continents.find( c => c.continent_id === 'africa' );
            expect( africa ).toBeDefined();
            expect( africa?.continent_name ).toBe( 'Africa' );
            expect( africa?.confederation_code ).toBe( 'CAF' );

            const asia = continents.find( c => c.continent_id === 'asia' );
            expect( asia ).toBeDefined();
            expect( asia?.continent_name ).toBe( 'Asia' );
            expect( asia?.confederation_code ).toBe( 'AFC' );
        } );
    } );

    describe( 'getContinentById', () => {
        it( 'should return the correct continent for valid IDs', () => {
            const europe = getContinentById( 'europe' );
            expect( europe ).toBeDefined();
            expect( europe?.continent_id ).toBe( 'europe' );
            expect( europe?.continent_name ).toBe( 'Europe' );
            expect( europe?.confederation_code ).toBe( 'UEFA' );

            const africa = getContinentById( 'africa' );
            expect( africa ).toBeDefined();
            expect( africa?.continent_id ).toBe( 'africa' );
            expect( africa?.continent_name ).toBe( 'Africa' );
            expect( africa?.confederation_code ).toBe( 'CAF' );

            const asia = getContinentById( 'asia' );
            expect( asia ).toBeDefined();
            expect( asia?.continent_id ).toBe( 'asia' );
            expect( asia?.continent_name ).toBe( 'Asia' );
            expect( asia?.confederation_code ).toBe( 'AFC' );
        } );

        it( 'should return undefined for invalid continent ID', () => {
            const result = getContinentById( 'invalid_continent' );
            expect( result ).toBeUndefined();
        } );

        it( 'should return undefined for empty string', () => {
            const result = getContinentById( '' );
            expect( result ).toBeUndefined();
        } );

        it( 'should be case sensitive', () => {
            const result = getContinentById( 'EUROPE' );
            expect( result ).toBeUndefined();
        } );

        it( 'should handle all valid continent IDs', () => {
            const validIds = ['africa', 'asia', 'europe', 'north_america', 'oceania', 'south_america'];

            validIds.forEach( id => {
                const continent = getContinentById( id );
                expect( continent ).toBeDefined();
                expect( continent?.continent_id ).toBe( id );
            } );
        } );
    } );

    describe( 'getContinentByCode', () => {
        it( 'should return the correct continent for valid confederation codes', () => {
            const uefa = getContinentByCode( 'UEFA' );
            expect( uefa ).toBeDefined();
            expect( uefa?.confederation_code ).toBe( 'UEFA' );
            expect( uefa?.continent_name ).toBe( 'Europe' );

            const caf = getContinentByCode( 'CAF' );
            expect( caf ).toBeDefined();
            expect( caf?.confederation_code ).toBe( 'CAF' );
            expect( caf?.continent_name ).toBe( 'Africa' );

            const afc = getContinentByCode( 'AFC' );
            expect( afc ).toBeDefined();
            expect( afc?.confederation_code ).toBe( 'AFC' );
            expect( afc?.continent_name ).toBe( 'Asia' );

            const concacaf = getContinentByCode( 'CONCACAF' );
            expect( concacaf ).toBeDefined();
            expect( concacaf?.confederation_code ).toBe( 'CONCACAF' );
            expect( concacaf?.continent_name ).toBe( 'North America' );

            const ofc = getContinentByCode( 'OFC' );
            expect( ofc ).toBeDefined();
            expect( ofc?.confederation_code ).toBe( 'OFC' );
            expect( ofc?.continent_name ).toBe( 'Oceania' );

            const conmebol = getContinentByCode( 'CONMEBOL' );
            expect( conmebol ).toBeDefined();
            expect( conmebol?.confederation_code ).toBe( 'CONMEBOL' );
            expect( conmebol?.continent_name ).toBe( 'South America' );
        } );

        it( 'should return undefined for invalid confederation code', () => {
            const result = getContinentByCode( 'INVALID' );
            expect( result ).toBeUndefined();
        } );

        it( 'should return undefined for empty string', () => {
            const result = getContinentByCode( '' );
            expect( result ).toBeUndefined();
        } );

        it( 'should be case sensitive', () => {
            const result = getContinentByCode( 'uefa' );
            expect( result ).toBeUndefined();
        } );

        it( 'should handle all valid confederation codes', () => {
            const validCodes = ['CAF', 'AFC', 'UEFA', 'CONCACAF', 'OFC', 'CONMEBOL'];

            validCodes.forEach( code => {
                const continent = getContinentByCode( code );
                expect( continent ).toBeDefined();
                expect( continent?.confederation_code ).toBe( code );
            } );
        } );
    } );

    describe( 'data integrity', () => {
        it( 'should have FIFA confederation names that match the region', () => {
            const europe = getContinentById( 'europe' );
            expect( europe?.fifa_confederation ).toBe( 'Union of European Football Associations' );

            const africa = getContinentById( 'africa' );
            expect( africa?.fifa_confederation ).toBe( 'Confédération Africaine de Football' );

            const asia = getContinentById( 'asia' );
            expect( asia?.fifa_confederation ).toBe( 'Asian Football Confederation' );

            const northAmerica = getContinentById( 'north_america' );
            expect( northAmerica?.fifa_confederation ).toBe( 'Confederation of North, Central America and Caribbean Association Football' );

            const oceania = getContinentById( 'oceania' );
            expect( oceania?.fifa_confederation ).toBe( 'Oceania Football Confederation' );

            const southAmerica = getContinentById( 'south_america' );
            expect( southAmerica?.fifa_confederation ).toBe( 'Confederación Sudamericana de Fútbol' );
        } );

        it( 'should maintain consistency between IDs and names', () => {
            continents.forEach( continent => {
                // Continent ID should be a snake_case version of the name (generally)
                const expectedIdPattern = continent.continent_name.toLowerCase().replace( /\s+/g, '_' );
                if ( continent.continent_name !== 'North America' ) {
                    expect( continent.continent_id ).toBe( expectedIdPattern );
                } else {
                    expect( continent.continent_id ).toBe( 'north_america' );
                }
            } );
        } );
    } );
} );
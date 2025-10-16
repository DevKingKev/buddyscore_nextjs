import { describe, it, expect } from 'vitest';
import {
    countries,
    mockDataCountries,
    getCountryById,
    getCountryByName,
    getCountriesByContinent,
    getCountryByFifaCode,
    getCountryByIsoCode,
    type Country
} from '../countries';

describe( 'Countries', () => {
    describe( 'countries data', () => {
        it( 'should contain a reasonable number of countries', () => {
            expect( countries.length ).toBeGreaterThan( 100 );
        } );

        it( 'should have all required properties for each country', () => {
            const sampleCountry = countries[0];
            expect( sampleCountry ).toHaveProperty( 'country_id' );
            expect( sampleCountry ).toHaveProperty( 'country_name' );
            expect( sampleCountry ).toHaveProperty( 'country_flag' );
            expect( sampleCountry ).toHaveProperty( 'continent_id' );

            expect( typeof sampleCountry.country_id ).toBe( 'string' );
            expect( typeof sampleCountry.country_name ).toBe( 'string' );
            expect( typeof sampleCountry.country_flag ).toBe( 'string' );
            expect( typeof sampleCountry.continent_id ).toBe( 'string' );

            // FIFA and ISO codes are optional but should be strings if present
            if ( sampleCountry.fifa_code ) {
                expect( typeof sampleCountry.fifa_code ).toBe( 'string' );
            }
            if ( sampleCountry.iso_code ) {
                expect( typeof sampleCountry.iso_code ).toBe( 'string' );
            }
        } );

        it( 'should have unique country IDs', () => {
            const ids = countries.map( c => c.country_id );
            const uniqueIds = [...new Set( ids )];
            expect( ids ).toHaveLength( uniqueIds.length );
        } );

        it( 'should have unique FIFA codes (excluding undefined)', () => {
            const fifaCodes = countries
                .filter( c => c.fifa_code )
                .map( c => c.fifa_code! );
            const uniqueFifaCodes = [...new Set( fifaCodes )];
            expect( fifaCodes ).toHaveLength( uniqueFifaCodes.length );
        } );

        it( 'should have unique ISO codes (excluding undefined)', () => {
            const isoCodes = countries
                .filter( c => c.iso_code )
                .map( c => c.iso_code! );
            const uniqueIsoCodes = [...new Set( isoCodes )];
            expect( isoCodes ).toHaveLength( uniqueIsoCodes.length );
        } );

        it( 'should have FIFA codes in uppercase format when present', () => {
            countries.forEach( country => {
                if ( country.fifa_code ) {
                    expect( country.fifa_code ).toBe( country.fifa_code.toUpperCase() );
                    expect( country.fifa_code.length ).toBe( 3 );
                }
            } );
        } );

        it( 'should have ISO codes in correct format when present', () => {
            countries.forEach( country => {
                if ( country.iso_code ) {
                    expect( country.iso_code ).toBe( country.iso_code.toUpperCase() );
                    // Most ISO codes are 2 characters, but some (like GB-ENG) can be longer
                    expect( country.iso_code.length ).toBeGreaterThanOrEqual( 2 );
                }
            } );
        } );

        it( 'should have valid continent IDs', () => {
            const validContinentIds = ['africa', 'asia', 'europe', 'north_america', 'oceania', 'south_america'];

            countries.forEach( country => {
                expect( validContinentIds ).toContain( country.continent_id );
            } );
        } );

        it( 'should have non-empty flag emojis', () => {
            countries.forEach( country => {
                expect( country.country_flag.length ).toBeGreaterThan( 0 );
            } );
        } );

        it( 'should contain some well-known countries', () => {
            const countryNames = countries.map( c => c.country_name );

            expect( countryNames ).toContain( 'United States' );
            expect( countryNames ).toContain( 'Germany' );
            expect( countryNames ).toContain( 'Brazil' );
            expect( countryNames ).toContain( 'France' );
            expect( countryNames ).toContain( 'Spain' );
            expect( countryNames ).toContain( 'England' );
        } );
    } );

    describe( 'mockDataCountries', () => {
        it( 'should be an array of country ID strings', () => {
            expect( Array.isArray( mockDataCountries ) ).toBe( true );
            expect( mockDataCountries.length ).toBeGreaterThan( 0 );

            mockDataCountries.forEach( countryId => {
                expect( typeof countryId ).toBe( 'string' );
                expect( countryId.length ).toBeGreaterThan( 0 );
            } );
        } );

        it( 'should contain valid country IDs that exist in the countries array', () => {
            const validCountryIds = countries.map( c => c.country_id );

            mockDataCountries.forEach( mockCountryId => {
                expect( validCountryIds ).toContain( mockCountryId );
            } );
        } );

        it( 'should contain some European countries', () => {
            expect( mockDataCountries ).toContain( 'england' );
            expect( mockDataCountries ).toContain( 'france' );
            expect( mockDataCountries ).toContain( 'germany' );
            expect( mockDataCountries ).toContain( 'spain' );
        } );
    } );

    describe( 'getCountryById', () => {
        it( 'should return the correct country for valid IDs', () => {
            const usa = countries.find( c => c.country_name === 'United States' );
            if ( usa ) {
                const result = getCountryById( usa.country_id );
                expect( result ).toBeDefined();
                expect( result?.country_id ).toBe( usa.country_id );
                expect( result?.country_name ).toBe( usa.country_name );
            }

            const germany = countries.find( c => c.country_name === 'Germany' );
            if ( germany ) {
                const result = getCountryById( germany.country_id );
                expect( result ).toBeDefined();
                expect( result?.country_id ).toBe( germany.country_id );
                expect( result?.country_name ).toBe( germany.country_name );
            }
        } );

        it( 'should return undefined for invalid country ID', () => {
            const result = getCountryById( 'invalid_country_id' );
            expect( result ).toBeUndefined();
        } );

        it( 'should return undefined for empty string', () => {
            const result = getCountryById( '' );
            expect( result ).toBeUndefined();
        } );

        it( 'should be case sensitive', () => {
            const firstCountry = countries[0];
            const result = getCountryById( firstCountry.country_id.toUpperCase() );
            expect( result ).toBeUndefined();
        } );

        it( 'should handle all countries in the dataset', () => {
            countries.forEach( country => {
                const result = getCountryById( country.country_id );
                expect( result ).toBeDefined();
                expect( result?.country_id ).toBe( country.country_id );
            } );
        } );
    } );

    describe( 'getCountryByName', () => {
        it( 'should return the correct country for valid names', () => {
            const result1 = getCountryByName( 'United States' );
            expect( result1 ).toBeDefined();
            expect( result1?.country_name ).toBe( 'United States' );

            const result2 = getCountryByName( 'Germany' );
            expect( result2 ).toBeDefined();
            expect( result2?.country_name ).toBe( 'Germany' );

            const result3 = getCountryByName( 'Brazil' );
            expect( result3 ).toBeDefined();
            expect( result3?.country_name ).toBe( 'Brazil' );
        } );

        it( 'should return undefined for invalid country name', () => {
            const result = getCountryByName( 'Fictional Country' );
            expect( result ).toBeUndefined();
        } );

        it( 'should return undefined for empty string', () => {
            const result = getCountryByName( '' );
            expect( result ).toBeUndefined();
        } );

        it( 'should be case insensitive (based on implementation)', () => {
            // The implementation uses toLowerCase() for comparison
            const result = getCountryByName( 'united states' );
            expect( result ).toBeDefined();
            expect( result?.country_name ).toBe( 'United States' );
        } );

        it( 'should handle all countries in the dataset', () => {
            countries.forEach( country => {
                const result = getCountryByName( country.country_name );
                expect( result ).toBeDefined();
                expect( result?.country_name ).toBe( country.country_name );
            } );
        } );

        it( 'should handle countries with special characters', () => {
            // Test some countries that have special characters in their names
            const coteIvoire = getCountryByName( "Côte d'Ivoire" );
            expect( coteIvoire ).toBeDefined();
            expect( coteIvoire?.country_name ).toBe( "Côte d'Ivoire" );

            const bosnia = getCountryByName( 'Bosnia and Herzegovina' );
            expect( bosnia ).toBeDefined();
            expect( bosnia?.country_name ).toBe( 'Bosnia and Herzegovina' );
        } );
    } );

    describe( 'getCountriesByContinent', () => {
        it( 'should return all countries for valid continent IDs', () => {
            const europeCountries = getCountriesByContinent( 'europe' );
            expect( europeCountries.length ).toBeGreaterThan( 0 );
            europeCountries.forEach( country => {
                expect( country.continent_id ).toBe( 'europe' );
            } );

            const africaCountries = getCountriesByContinent( 'africa' );
            expect( africaCountries.length ).toBeGreaterThan( 0 );
            africaCountries.forEach( country => {
                expect( country.continent_id ).toBe( 'africa' );
            } );

            const asiaCountries = getCountriesByContinent( 'asia' );
            expect( asiaCountries.length ).toBeGreaterThan( 0 );
            asiaCountries.forEach( country => {
                expect( country.continent_id ).toBe( 'asia' );
            } );
        } );

        it( 'should return empty array for invalid continent ID', () => {
            const result = getCountriesByContinent( 'invalid_continent' );
            expect( result ).toEqual( [] );
        } );

        it( 'should return empty array for empty string', () => {
            const result = getCountriesByContinent( '' );
            expect( result ).toEqual( [] );
        } );

        it( 'should return all countries when summed across continents', () => {
            const allContinents = ['africa', 'asia', 'europe', 'north_america', 'oceania', 'south_america'];
            let totalCountries = 0;

            allContinents.forEach( continentId => {
                const continentCountries = getCountriesByContinent( continentId );
                totalCountries += continentCountries.length;
            } );

            expect( totalCountries ).toBe( countries.length );
        } );

        it( 'should be case sensitive', () => {
            const result = getCountriesByContinent( 'EUROPE' );
            expect( result ).toEqual( [] );
        } );

        it( 'should handle all valid continent IDs', () => {
            const validContinentIds = ['africa', 'asia', 'europe', 'north_america', 'oceania', 'south_america'];

            validContinentIds.forEach( continentId => {
                const continentCountries = getCountriesByContinent( continentId );
                expect( continentCountries.length ).toBeGreaterThan( 0 );
                continentCountries.forEach( country => {
                    expect( country.continent_id ).toBe( continentId );
                } );
            } );
        } );

        it( 'should return countries in consistent order', () => {
            const europeCountries1 = getCountriesByContinent( 'europe' );
            const europeCountries2 = getCountriesByContinent( 'europe' );

            expect( europeCountries1 ).toEqual( europeCountries2 );
        } );
    } );

    describe( 'getCountryByFifaCode', () => {
        it( 'should return the correct country for valid FIFA codes', () => {
            const usa = countries.find( c => c.country_name === 'United States' );
            if ( usa && usa.fifa_code ) {
                const result = getCountryByFifaCode( usa.fifa_code );
                expect( result ).toBeDefined();
                expect( result?.fifa_code ).toBe( usa.fifa_code );
                expect( result?.country_name ).toBe( usa.country_name );
            }

            const germany = countries.find( c => c.country_name === 'Germany' );
            if ( germany && germany.fifa_code ) {
                const result = getCountryByFifaCode( germany.fifa_code );
                expect( result ).toBeDefined();
                expect( result?.fifa_code ).toBe( germany.fifa_code );
                expect( result?.country_name ).toBe( germany.country_name );
            }
        } );

        it( 'should return undefined for invalid FIFA code', () => {
            const result = getCountryByFifaCode( 'XXX' );
            expect( result ).toBeUndefined();
        } );

        it( 'should return undefined for empty string', () => {
            const result = getCountryByFifaCode( '' );
            expect( result ).toBeUndefined();
        } );

        it( 'should be case sensitive', () => {
            const usa = countries.find( c => c.fifa_code === 'USA' );
            if ( usa ) {
                const result = getCountryByFifaCode( 'usa' );
                expect( result ).toBeUndefined();
            }
        } );

        it( 'should handle all FIFA codes in the dataset', () => {
            countries.forEach( country => {
                if ( country.fifa_code ) {
                    const result = getCountryByFifaCode( country.fifa_code );
                    expect( result ).toBeDefined();
                    expect( result?.fifa_code ).toBe( country.fifa_code );
                }
            } );
        } );

        it( 'should handle common FIFA codes', () => {
            // Test some well-known FIFA codes
            const commonCodes = ['USA', 'GER', 'BRA', 'FRA', 'ESP', 'ENG'];

            commonCodes.forEach( code => {
                const country = countries.find( c => c.fifa_code === code );
                if ( country ) {
                    const result = getCountryByFifaCode( code );
                    expect( result ).toBeDefined();
                    expect( result?.fifa_code ).toBe( code );
                }
            } );
        } );
    } );

    describe( 'getCountryByIsoCode', () => {
        it( 'should return the correct country for valid ISO codes', () => {
            const usa = countries.find( c => c.country_name === 'United States' );
            if ( usa && usa.iso_code ) {
                const result = getCountryByIsoCode( usa.iso_code );
                expect( result ).toBeDefined();
                expect( result?.iso_code ).toBe( usa.iso_code );
                expect( result?.country_name ).toBe( usa.country_name );
            }

            const germany = countries.find( c => c.country_name === 'Germany' );
            if ( germany && germany.iso_code ) {
                const result = getCountryByIsoCode( germany.iso_code );
                expect( result ).toBeDefined();
                expect( result?.iso_code ).toBe( germany.iso_code );
                expect( result?.country_name ).toBe( germany.country_name );
            }
        } );

        it( 'should return undefined for invalid ISO code', () => {
            const result = getCountryByIsoCode( 'XX' );
            expect( result ).toBeUndefined();
        } );

        it( 'should return undefined for empty string', () => {
            const result = getCountryByIsoCode( '' );
            expect( result ).toBeUndefined();
        } );

        it( 'should be case sensitive', () => {
            const usa = countries.find( c => c.iso_code === 'US' );
            if ( usa ) {
                const result = getCountryByIsoCode( 'us' );
                expect( result ).toBeUndefined();
            }
        } );

        it( 'should handle all ISO codes in the dataset', () => {
            countries.forEach( country => {
                if ( country.iso_code ) {
                    const result = getCountryByIsoCode( country.iso_code );
                    expect( result ).toBeDefined();
                    expect( result?.iso_code ).toBe( country.iso_code );
                }
            } );
        } );

        it( 'should handle common ISO codes', () => {
            // Test some well-known ISO codes
            const commonCodes = ['US', 'DE', 'BR', 'FR', 'ES'];

            commonCodes.forEach( code => {
                const country = countries.find( c => c.iso_code === code );
                if ( country ) {
                    const result = getCountryByIsoCode( code );
                    expect( result ).toBeDefined();
                    expect( result?.iso_code ).toBe( code );
                }
            } );
        } );

        it( 'should handle UK country codes (GB-ENG, GB-SCT, etc.)', () => {
            const england = getCountryByIsoCode( 'GB-ENG' );
            if ( england ) {
                expect( england.country_name ).toBe( 'England' );
                expect( england.iso_code ).toBe( 'GB-ENG' );
            }

            const scotland = getCountryByIsoCode( 'GB-SCT' );
            if ( scotland ) {
                expect( scotland.country_name ).toBe( 'Scotland' );
                expect( scotland.iso_code ).toBe( 'GB-SCT' );
            }
        } );
    } );

    describe( 'data integrity and relationships', () => {
        it( 'should have consistent data relationships', () => {
            countries.forEach( country => {
                // Test that each country found by different methods returns the same object
                const byId = getCountryById( country.country_id );
                const byName = getCountryByName( country.country_name );

                expect( byId ).toEqual( country );
                expect( byName ).toEqual( country );

                // Only test FIFA and ISO if they exist
                if ( country.fifa_code ) {
                    const byFifa = getCountryByFifaCode( country.fifa_code );
                    expect( byFifa ).toEqual( country );
                }

                if ( country.iso_code ) {
                    const byIso = getCountryByIsoCode( country.iso_code );
                    expect( byIso ).toEqual( country );
                }
            } );
        } );

        it( 'should have countries distributed across all continents', () => {
            const continentCounts = {
                africa: 0,
                asia: 0,
                europe: 0,
                north_america: 0,
                oceania: 0,
                south_america: 0
            };

            countries.forEach( country => {
                if ( country.continent_id in continentCounts ) {
                    continentCounts[country.continent_id as keyof typeof continentCounts]++;
                }
            } );

            // Each continent should have at least one country
            Object.values( continentCounts ).forEach( count => {
                expect( count ).toBeGreaterThan( 0 );
            } );
        } );

        it( 'should have valid country ID formats', () => {
            countries.forEach( country => {
                // Country IDs should generally be lowercase with underscores
                expect( country.country_id ).toMatch( /^[a-z][a-z_]*[a-z]$|^[a-z]$/ );
                expect( country.country_id ).not.toContain( ' ' );
                expect( country.country_id ).not.toContain( '-' );
            } );
        } );

        it( 'should maintain FIFA and ISO code format consistency', () => {
            countries.forEach( country => {
                // FIFA codes should be 3 uppercase letters if present
                if ( country.fifa_code ) {
                    expect( country.fifa_code ).toMatch( /^[A-Z]{3}$/ );
                }

                // ISO codes should be 2+ uppercase letters/hyphens if present
                if ( country.iso_code ) {
                    expect( country.iso_code ).toMatch( /^[A-Z]{2}(-[A-Z]+)?$/ );
                }
            } );
        } );

        it( 'should have reasonable flag emoji representation', () => {
            countries.forEach( country => {
                // Flag emojis should be non-empty and contain flag-like characters
                expect( country.country_flag ).toBeTruthy();
                expect( country.country_flag.length ).toBeGreaterThan( 0 );
                expect( country.country_flag.length ).toBeLessThan( 20 ); // Reasonable max length
            } );
        } );
    } );
} );
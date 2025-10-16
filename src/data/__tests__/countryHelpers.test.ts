import { describe, it, expect } from 'vitest';
import {
    getCountryById,
    getCountriesByContinent,
    searchCountries,
    getEuropeanCountries,
    validateMockDataCountries,
    getCountryContinent
} from '../countryHelpers';
import { countries } from '../countries';
import { continents } from '../continents';

describe( 'Country Helpers', () => {
    describe( 'getCountryById', () => {
        it( 'should return the correct country for a valid ID', () => {
            const country = getCountryById( 'england' );
            expect( country ).toBeDefined();
            expect( country?.country_id ).toBe( 'england' );
            expect( country?.country_name ).toBe( 'England' );
        } );

        it( 'should return undefined for an invalid ID', () => {
            const country = getCountryById( 'invalid-country' );
            expect( country ).toBeUndefined();
        } );
    } );

    describe( 'getCountriesByContinent', () => {
        it( 'should return countries from the correct continent', () => {
            const europeanCountries = getCountriesByContinent( 'europe' );
            expect( europeanCountries.length ).toBeGreaterThan( 0 );
            europeanCountries.forEach( country => {
                expect( country.continent_id ).toBe( 'europe' );
            } );
        } );

        it( 'should return empty array for invalid continent ID', () => {
            const countriesList = getCountriesByContinent( 'invalid-continent' );
            expect( countriesList ).toEqual( [] );
        } );
    } );

    describe( 'searchCountries', () => {
        it( 'should find countries by partial name match', () => {
            const results = searchCountries( 'eng' );
            expect( results.length ).toBeGreaterThan( 0 );
            expect( results.some( country => country.country_name.toLowerCase().includes( 'eng' ) ) ).toBe( true );
        } );

        it( 'should return empty array for no matches', () => {
            const results = searchCountries( 'xyz123' );
            expect( results ).toEqual( [] );
        } );

        it( 'should be case insensitive', () => {
            const lowerCase = searchCountries( 'england' );
            const upperCase = searchCountries( 'ENGLAND' );
            expect( lowerCase ).toEqual( upperCase );
        } );
    } );

    describe( 'getEuropeanCountries', () => {
        it( 'should return only European countries', () => {
            const europeanCountries = getEuropeanCountries();
            expect( europeanCountries.length ).toBeGreaterThan( 0 );
            europeanCountries.forEach( country => {
                expect( country.continent_id ).toBe( 'europe' );
            } );
        } );
    } );

    describe( 'validateMockDataCountries', () => {
        it( 'should validate all mock data countries exist', () => {
            const validation = validateMockDataCountries();
            expect( validation.valid.length ).toBeGreaterThan( 0 );
            expect( validation.invalid.length ).toBe( 0 );
        } );
    } );

    describe( 'getCountryContinent', () => {
        it( 'should return country and continent information', () => {
            const result = getCountryContinent( 'england' );
            expect( result ).toBeDefined();
            expect( result?.country.country_name ).toBe( 'England' );
            expect( result?.continent ).toBeDefined();
        } );

        it( 'should return null for invalid country', () => {
            const result = getCountryContinent( 'invalid-country' );
            expect( result ).toBeNull();
        } );
    } );

    describe( 'Data Integrity', () => {
        it( 'should have all countries with valid continent references', () => {
            const validContinentIds = continents.map( c => c.continent_id );

            countries.forEach( country => {
                expect( validContinentIds ).toContain( country.continent_id );
            } );
        } );

        it( 'should have unique country IDs', () => {
            const ids = countries.map( c => c.country_id );
            const uniqueIds = [...new Set( ids )];
            expect( ids ).toHaveLength( uniqueIds.length );
        } );

        it( 'should have unique FIFA codes', () => {
            const fifaCodes = countries.map( c => c.fifa_code );
            const uniqueCodes = [...new Set( fifaCodes )];
            expect( fifaCodes ).toHaveLength( uniqueCodes.length );
        } );

        it( 'should have all countries with proper structure', () => {
            countries.forEach( country => {
                expect( country ).toHaveProperty( 'country_id' );
                expect( country ).toHaveProperty( 'country_name' );
                expect( country ).toHaveProperty( 'continent_id' );
                expect( country ).toHaveProperty( 'country_flag' );
                expect( country ).toHaveProperty( 'fifa_code' );
                expect( country ).toHaveProperty( 'iso_code' );
                expect( typeof country.country_name ).toBe( 'string' );
                expect( country.country_name.length ).toBeGreaterThan( 0 );
            } );
        } );
    } );
} );
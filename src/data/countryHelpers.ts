// Example usage of countries and continents data
// ==============================================

import { countries, getCountryById, getCountryByName, getCountriesByContinent, mockDataCountries } from './countries';
import { continents, getContinentById } from './continents';
import type { Country, Continent } from '@/types/football';

// Example: Get all European countries for Euro 2024
export const getEuropeanCountries = (): Country[] => {
    return getCountriesByContinent( 'europe' );
};

// Example: Get country data for a match
export const getMatchCountries = ( homeTeam: string, awayTeam: string ) => {
    const homeCountry = getCountryByName( homeTeam );
    const awayCountry = getCountryByName( awayTeam );

    return {
        home: homeCountry,
        away: awayCountry
    };
};

// Example: Validate if countries are from mockData
export const validateMockDataCountries = (): { valid: Country[]; invalid: string[]; } => {
    const valid: Country[] = [];
    const invalid: string[] = [];

    mockDataCountries.forEach( countryId => {
        const country = getCountryById( countryId );
        if ( country ) {
            valid.push( country );
        } else {
            invalid.push( countryId );
        }
    } );

    return { valid, invalid };
};

// Example: Get continent information for a country
export const getCountryContinent = ( countryId: string ): { country: Country; continent: Continent; } | null => {
    const country = getCountryById( countryId );
    if ( !country ) return null;

    const continent = getContinentById( country.continent_id );
    if ( !continent ) return null;

    return { country, continent };
};

// Example: Group countries by confederation
export const getCountriesByConfederation = () => {
    const grouped: Record<string, Country[]> = {};

    continents.forEach( continent => {
        grouped[continent.confederation_code] = getCountriesByContinent( continent.continent_id );
    } );

    return grouped;
};

// Example: Search countries by name (fuzzy search)
export const searchCountries = ( searchTerm: string ): Country[] => {
    const term = searchTerm.toLowerCase();
    return countries.filter( country =>
        country.country_name.toLowerCase().includes( term ) ||
        country.country_id.toLowerCase().includes( term )
    );
};

// Example: Get random countries for testing
export const getRandomCountries = ( count: number = 5 ): Country[] => {
    const shuffled = [...countries].sort( () => 0.5 - Math.random() );
    return shuffled.slice( 0, count );
};

// Example: UEFA Euro 2024 qualified countries (based on mockData)
export const getEuro2024Countries = (): Country[] => {
    return mockDataCountries
        .map( countryId => getCountryById( countryId ) )
        .filter( ( country ): country is Country => country !== undefined );
};

// Export for use in components
export {
    countries,
    continents,
    getCountryById,
    getCountryByName,
    getCountriesByContinent,
    getContinentById
};
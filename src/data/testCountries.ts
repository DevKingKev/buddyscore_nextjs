// Test script to validate countries data
import { getCountryById, getCountryByName, mockDataCountries } from './countries';
import { getContinentById } from './continents';

console.log( '=== Countries Data Validation ===' );

// Test Spain (from your example)
const spain = getCountryById( 'spain' );
console.log( 'Spain:', spain );

// Test all mockData countries
console.log( '\n=== MockData Countries Validation ===' );
mockDataCountries.forEach( countryId => {
    const country = getCountryById( countryId );
    if ( country ) {
        console.log( `✅ ${countryId}: ${country.country_name} ${country.country_flag}` );
    } else {
        console.log( `❌ ${countryId}: NOT FOUND` );
    }
} );

// Test continent lookup
const europe = getContinentById( 'europe' );
console.log( '\nEurope:', europe );

export { };
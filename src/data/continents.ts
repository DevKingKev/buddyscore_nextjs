// FIFA Continents Data
// ===================

export interface Continent {
    continent_id: string;
    continent_name: string;
    fifa_confederation: string;
    confederation_code: string;
}

export const continents: Continent[] = [
    {
        continent_id: 'africa',
        continent_name: 'Africa',
        fifa_confederation: 'Confédération Africaine de Football',
        confederation_code: 'CAF'
    },
    {
        continent_id: 'asia',
        continent_name: 'Asia',
        fifa_confederation: 'Asian Football Confederation',
        confederation_code: 'AFC'
    },
    {
        continent_id: 'europe',
        continent_name: 'Europe',
        fifa_confederation: 'Union of European Football Associations',
        confederation_code: 'UEFA'
    },
    {
        continent_id: 'north_america',
        continent_name: 'North America',
        fifa_confederation: 'Confederation of North, Central America and Caribbean Association Football',
        confederation_code: 'CONCACAF'
    },
    {
        continent_id: 'oceania',
        continent_name: 'Oceania',
        fifa_confederation: 'Oceania Football Confederation',
        confederation_code: 'OFC'
    },
    {
        continent_id: 'south_america',
        continent_name: 'South America',
        fifa_confederation: 'Confederación Sudamericana de Fútbol',
        confederation_code: 'CONMEBOL'
    }
];

// Helper function to get continent by ID
export const getContinentById = ( continentId: string ): Continent | undefined => {
    return continents.find( continent => continent.continent_id === continentId );
};

// Helper function to get continent by confederation code
export const getContinentByCode = ( confederationCode: string ): Continent | undefined => {
    return continents.find( continent => continent.confederation_code === confederationCode );
};
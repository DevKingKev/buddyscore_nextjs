// FIFA Recognized Countries Data
// =============================

export interface Country {
    country_id: string;
    country_name: string;
    continent_id: string;
    country_flag: string;
    fifa_code?: string;
    iso_code?: string;
}

export const countries: Country[] = [
    // Europe (UEFA) - All countries from mockData included
    {
        country_id: 'albania',
        country_name: 'Albania',
        continent_id: 'europe',
        country_flag: '🇦🇱',
        fifa_code: 'ALB',
        iso_code: 'AL'
    },
    {
        country_id: 'andorra',
        country_name: 'Andorra',
        continent_id: 'europe',
        country_flag: '🇦🇩',
        fifa_code: 'AND',
        iso_code: 'AD'
    },
    {
        country_id: 'armenia',
        country_name: 'Armenia',
        continent_id: 'europe',
        country_flag: '🇦🇲',
        fifa_code: 'ARM',
        iso_code: 'AM'
    },
    {
        country_id: 'austria',
        country_name: 'Austria',
        continent_id: 'europe',
        country_flag: '🇦🇹',
        fifa_code: 'AUT',
        iso_code: 'AT'
    },
    {
        country_id: 'azerbaijan',
        country_name: 'Azerbaijan',
        continent_id: 'europe',
        country_flag: '🇦🇿',
        fifa_code: 'AZE',
        iso_code: 'AZ'
    },
    {
        country_id: 'belarus',
        country_name: 'Belarus',
        continent_id: 'europe',
        country_flag: '🇧🇾',
        fifa_code: 'BLR',
        iso_code: 'BY'
    },
    {
        country_id: 'belgium',
        country_name: 'Belgium',
        continent_id: 'europe',
        country_flag: '🇧🇪',
        fifa_code: 'BEL',
        iso_code: 'BE'
    },
    {
        country_id: 'bosnia_and_herzegovina',
        country_name: 'Bosnia and Herzegovina',
        continent_id: 'europe',
        country_flag: '🇧🇦',
        fifa_code: 'BIH',
        iso_code: 'BA'
    },
    {
        country_id: 'bulgaria',
        country_name: 'Bulgaria',
        continent_id: 'europe',
        country_flag: '🇧🇬',
        fifa_code: 'BUL',
        iso_code: 'BG'
    },
    {
        country_id: 'croatia',
        country_name: 'Croatia',
        continent_id: 'europe',
        country_flag: '🇭🇷',
        fifa_code: 'CRO',
        iso_code: 'HR'
    },
    {
        country_id: 'cyprus',
        country_name: 'Cyprus',
        continent_id: 'europe',
        country_flag: '🇨🇾',
        fifa_code: 'CYP',
        iso_code: 'CY'
    },
    {
        country_id: 'czech_republic',
        country_name: 'Czech Republic',
        continent_id: 'europe',
        country_flag: '🇨🇿',
        fifa_code: 'CZE',
        iso_code: 'CZ'
    },
    {
        country_id: 'denmark',
        country_name: 'Denmark',
        continent_id: 'europe',
        country_flag: '🇩🇰',
        fifa_code: 'DEN',
        iso_code: 'DK'
    },
    {
        country_id: 'england',
        country_name: 'England',
        continent_id: 'europe',
        country_flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
        fifa_code: 'ENG',
        iso_code: 'GB-ENG'
    },
    {
        country_id: 'estonia',
        country_name: 'Estonia',
        continent_id: 'europe',
        country_flag: '🇪🇪',
        fifa_code: 'EST',
        iso_code: 'EE'
    },
    {
        country_id: 'faroe_islands',
        country_name: 'Faroe Islands',
        continent_id: 'europe',
        country_flag: '🇫🇴',
        fifa_code: 'FRO',
        iso_code: 'FO'
    },
    {
        country_id: 'finland',
        country_name: 'Finland',
        continent_id: 'europe',
        country_flag: '🇫🇮',
        fifa_code: 'FIN',
        iso_code: 'FI'
    },
    {
        country_id: 'france',
        country_name: 'France',
        continent_id: 'europe',
        country_flag: '🇫🇷',
        fifa_code: 'FRA',
        iso_code: 'FR'
    },
    {
        country_id: 'georgia',
        country_name: 'Georgia',
        continent_id: 'europe',
        country_flag: '🇬🇪',
        fifa_code: 'GEO',
        iso_code: 'GE'
    },
    {
        country_id: 'germany',
        country_name: 'Germany',
        continent_id: 'europe',
        country_flag: '🇩🇪',
        fifa_code: 'GER',
        iso_code: 'DE'
    },
    {
        country_id: 'gibraltar',
        country_name: 'Gibraltar',
        continent_id: 'europe',
        country_flag: '🇬🇮',
        fifa_code: 'GIB',
        iso_code: 'GI'
    },
    {
        country_id: 'greece',
        country_name: 'Greece',
        continent_id: 'europe',
        country_flag: '🇬🇷',
        fifa_code: 'GRE',
        iso_code: 'GR'
    },
    {
        country_id: 'hungary',
        country_name: 'Hungary',
        continent_id: 'europe',
        country_flag: '🇭🇺',
        fifa_code: 'HUN',
        iso_code: 'HU'
    },
    {
        country_id: 'iceland',
        country_name: 'Iceland',
        continent_id: 'europe',
        country_flag: '🇮🇸',
        fifa_code: 'ISL',
        iso_code: 'IS'
    },
    {
        country_id: 'ireland',
        country_name: 'Republic of Ireland',
        continent_id: 'europe',
        country_flag: '🇮🇪',
        fifa_code: 'IRL',
        iso_code: 'IE'
    },
    {
        country_id: 'israel',
        country_name: 'Israel',
        continent_id: 'europe',
        country_flag: '🇮🇱',
        fifa_code: 'ISR',
        iso_code: 'IL'
    },
    {
        country_id: 'italy',
        country_name: 'Italy',
        continent_id: 'europe',
        country_flag: '🇮🇹',
        fifa_code: 'ITA',
        iso_code: 'IT'
    },
    {
        country_id: 'kazakhstan',
        country_name: 'Kazakhstan',
        continent_id: 'europe',
        country_flag: '🇰🇿',
        fifa_code: 'KAZ',
        iso_code: 'KZ'
    },
    {
        country_id: 'kosovo',
        country_name: 'Kosovo',
        continent_id: 'europe',
        country_flag: '🇽🇰',
        fifa_code: 'KOS',
        iso_code: 'XK'
    },
    {
        country_id: 'latvia',
        country_name: 'Latvia',
        continent_id: 'europe',
        country_flag: '🇱🇻',
        fifa_code: 'LVA',
        iso_code: 'LV'
    },
    {
        country_id: 'liechtenstein',
        country_name: 'Liechtenstein',
        continent_id: 'europe',
        country_flag: '🇱🇮',
        fifa_code: 'LIE',
        iso_code: 'LI'
    },
    {
        country_id: 'lithuania',
        country_name: 'Lithuania',
        continent_id: 'europe',
        country_flag: '🇱🇹',
        fifa_code: 'LTU',
        iso_code: 'LT'
    },
    {
        country_id: 'luxembourg',
        country_name: 'Luxembourg',
        continent_id: 'europe',
        country_flag: '🇱🇺',
        fifa_code: 'LUX',
        iso_code: 'LU'
    },
    {
        country_id: 'malta',
        country_name: 'Malta',
        continent_id: 'europe',
        country_flag: '🇲🇹',
        fifa_code: 'MLT',
        iso_code: 'MT'
    },
    {
        country_id: 'moldova',
        country_name: 'Moldova',
        continent_id: 'europe',
        country_flag: '🇲🇩',
        fifa_code: 'MDA',
        iso_code: 'MD'
    },
    {
        country_id: 'monaco',
        country_name: 'Monaco',
        continent_id: 'europe',
        country_flag: '🇲🇨',
        fifa_code: 'MON',
        iso_code: 'MC'
    },
    {
        country_id: 'montenegro',
        country_name: 'Montenegro',
        continent_id: 'europe',
        country_flag: '🇲🇪',
        fifa_code: 'MNE',
        iso_code: 'ME'
    },
    {
        country_id: 'netherlands',
        country_name: 'Netherlands',
        continent_id: 'europe',
        country_flag: '🇳🇱',
        fifa_code: 'NED',
        iso_code: 'NL'
    },
    {
        country_id: 'north_macedonia',
        country_name: 'North Macedonia',
        continent_id: 'europe',
        country_flag: '🇲🇰',
        fifa_code: 'MKD',
        iso_code: 'MK'
    },
    {
        country_id: 'northern_ireland',
        country_name: 'Northern Ireland',
        continent_id: 'europe',
        country_flag: '🏴󠁧󠁢󠁮󠁩󠁲󠁿',
        fifa_code: 'NIR',
        iso_code: 'GB-NIR'
    },
    {
        country_id: 'norway',
        country_name: 'Norway',
        continent_id: 'europe',
        country_flag: '🇳🇴',
        fifa_code: 'NOR',
        iso_code: 'NO'
    },
    {
        country_id: 'poland',
        country_name: 'Poland',
        continent_id: 'europe',
        country_flag: '🇵🇱',
        fifa_code: 'POL',
        iso_code: 'PL'
    },
    {
        country_id: 'portugal',
        country_name: 'Portugal',
        continent_id: 'europe',
        country_flag: '🇵🇹',
        fifa_code: 'POR',
        iso_code: 'PT'
    },
    {
        country_id: 'romania',
        country_name: 'Romania',
        continent_id: 'europe',
        country_flag: '🇷🇴',
        fifa_code: 'ROU',
        iso_code: 'RO'
    },
    {
        country_id: 'russia',
        country_name: 'Russia',
        continent_id: 'europe',
        country_flag: '🇷🇺',
        fifa_code: 'RUS',
        iso_code: 'RU'
    },
    {
        country_id: 'san_marino',
        country_name: 'San Marino',
        continent_id: 'europe',
        country_flag: '🇸🇲',
        fifa_code: 'SMR',
        iso_code: 'SM'
    },
    {
        country_id: 'scotland',
        country_name: 'Scotland',
        continent_id: 'europe',
        country_flag: '🏴󠁧󠁢󠁳󠁣󠁴󠁿',
        fifa_code: 'SCO',
        iso_code: 'GB-SCT'
    },
    {
        country_id: 'serbia',
        country_name: 'Serbia',
        continent_id: 'europe',
        country_flag: '🇷🇸',
        fifa_code: 'SRB',
        iso_code: 'RS'
    },
    {
        country_id: 'slovakia',
        country_name: 'Slovakia',
        continent_id: 'europe',
        country_flag: '🇸🇰',
        fifa_code: 'SVK',
        iso_code: 'SK'
    },
    {
        country_id: 'slovenia',
        country_name: 'Slovenia',
        continent_id: 'europe',
        country_flag: '🇸🇮',
        fifa_code: 'SVN',
        iso_code: 'SI'
    },
    {
        country_id: 'spain',
        country_name: 'Spain',
        continent_id: 'europe',
        country_flag: '🇪🇸',
        fifa_code: 'ESP',
        iso_code: 'ES'
    },
    {
        country_id: 'sweden',
        country_name: 'Sweden',
        continent_id: 'europe',
        country_flag: '🇸🇪',
        fifa_code: 'SWE',
        iso_code: 'SE'
    },
    {
        country_id: 'switzerland',
        country_name: 'Switzerland',
        continent_id: 'europe',
        country_flag: '🇨🇭',
        fifa_code: 'SUI',
        iso_code: 'CH'
    },
    {
        country_id: 'turkey',
        country_name: 'Turkey',
        continent_id: 'europe',
        country_flag: '🇹🇷',
        fifa_code: 'TUR',
        iso_code: 'TR'
    },
    {
        country_id: 'ukraine',
        country_name: 'Ukraine',
        continent_id: 'europe',
        country_flag: '🇺🇦',
        fifa_code: 'UKR',
        iso_code: 'UA'
    },
    {
        country_id: 'wales',
        country_name: 'Wales',
        continent_id: 'europe',
        country_flag: '🏴󠁧󠁢󠁷󠁬󠁳󠁿',
        fifa_code: 'WAL',
        iso_code: 'GB-WLS'
    },

    // South America (CONMEBOL)
    {
        country_id: 'argentina',
        country_name: 'Argentina',
        continent_id: 'south_america',
        country_flag: '🇦🇷',
        fifa_code: 'ARG',
        iso_code: 'AR'
    },
    {
        country_id: 'bolivia',
        country_name: 'Bolivia',
        continent_id: 'south_america',
        country_flag: '🇧🇴',
        fifa_code: 'BOL',
        iso_code: 'BO'
    },
    {
        country_id: 'brazil',
        country_name: 'Brazil',
        continent_id: 'south_america',
        country_flag: '🇧🇷',
        fifa_code: 'BRA',
        iso_code: 'BR'
    },
    {
        country_id: 'chile',
        country_name: 'Chile',
        continent_id: 'south_america',
        country_flag: '🇨🇱',
        fifa_code: 'CHI',
        iso_code: 'CL'
    },
    {
        country_id: 'colombia',
        country_name: 'Colombia',
        continent_id: 'south_america',
        country_flag: '🇨🇴',
        fifa_code: 'COL',
        iso_code: 'CO'
    },
    {
        country_id: 'ecuador',
        country_name: 'Ecuador',
        continent_id: 'south_america',
        country_flag: '🇪🇨',
        fifa_code: 'ECU',
        iso_code: 'EC'
    },
    {
        country_id: 'paraguay',
        country_name: 'Paraguay',
        continent_id: 'south_america',
        country_flag: '🇵🇾',
        fifa_code: 'PAR',
        iso_code: 'PY'
    },
    {
        country_id: 'peru',
        country_name: 'Peru',
        continent_id: 'south_america',
        country_flag: '🇵🇪',
        fifa_code: 'PER',
        iso_code: 'PE'
    },
    {
        country_id: 'uruguay',
        country_name: 'Uruguay',
        continent_id: 'south_america',
        country_flag: '🇺🇾',
        fifa_code: 'URU',
        iso_code: 'UY'
    },
    {
        country_id: 'venezuela',
        country_name: 'Venezuela',
        continent_id: 'south_america',
        country_flag: '🇻🇪',
        fifa_code: 'VEN',
        iso_code: 'VE'
    },

    // North America (CONCACAF) - Major countries
    {
        country_id: 'canada',
        country_name: 'Canada',
        continent_id: 'north_america',
        country_flag: '🇨🇦',
        fifa_code: 'CAN',
        iso_code: 'CA'
    },
    {
        country_id: 'costa_rica',
        country_name: 'Costa Rica',
        continent_id: 'north_america',
        country_flag: '🇨🇷',
        fifa_code: 'CRC',
        iso_code: 'CR'
    },
    {
        country_id: 'el_salvador',
        country_name: 'El Salvador',
        continent_id: 'north_america',
        country_flag: '🇸🇻',
        fifa_code: 'SLV',
        iso_code: 'SV'
    },
    {
        country_id: 'guatemala',
        country_name: 'Guatemala',
        continent_id: 'north_america',
        country_flag: '🇬🇹',
        fifa_code: 'GUA',
        iso_code: 'GT'
    },
    {
        country_id: 'haiti',
        country_name: 'Haiti',
        continent_id: 'north_america',
        country_flag: '🇭🇹',
        fifa_code: 'HAI',
        iso_code: 'HT'
    },
    {
        country_id: 'honduras',
        country_name: 'Honduras',
        continent_id: 'north_america',
        country_flag: '🇭🇳',
        fifa_code: 'HON',
        iso_code: 'HN'
    },
    {
        country_id: 'jamaica',
        country_name: 'Jamaica',
        continent_id: 'north_america',
        country_flag: '🇯🇲',
        fifa_code: 'JAM',
        iso_code: 'JM'
    },
    {
        country_id: 'mexico',
        country_name: 'Mexico',
        continent_id: 'north_america',
        country_flag: '🇲🇽',
        fifa_code: 'MEX',
        iso_code: 'MX'
    },
    {
        country_id: 'nicaragua',
        country_name: 'Nicaragua',
        continent_id: 'north_america',
        country_flag: '🇳🇮',
        fifa_code: 'NCA',
        iso_code: 'NI'
    },
    {
        country_id: 'panama',
        country_name: 'Panama',
        continent_id: 'north_america',
        country_flag: '🇵🇦',
        fifa_code: 'PAN',
        iso_code: 'PA'
    },
    {
        country_id: 'trinidad_and_tobago',
        country_name: 'Trinidad and Tobago',
        continent_id: 'north_america',
        country_flag: '🇹🇹',
        fifa_code: 'TRI',
        iso_code: 'TT'
    },
    {
        country_id: 'united_states',
        country_name: 'United States',
        continent_id: 'north_america',
        country_flag: '🇺🇸',
        fifa_code: 'USA',
        iso_code: 'US'
    },

    // Asia (AFC) - Major countries
    {
        country_id: 'australia',
        country_name: 'Australia',
        continent_id: 'asia',
        country_flag: '🇦🇺',
        fifa_code: 'AUS',
        iso_code: 'AU'
    },
    {
        country_id: 'bahrain',
        country_name: 'Bahrain',
        continent_id: 'asia',
        country_flag: '🇧🇭',
        fifa_code: 'BHR',
        iso_code: 'BH'
    },
    {
        country_id: 'china',
        country_name: 'China PR',
        continent_id: 'asia',
        country_flag: '🇨🇳',
        fifa_code: 'CHN',
        iso_code: 'CN'
    },
    {
        country_id: 'india',
        country_name: 'India',
        continent_id: 'asia',
        country_flag: '🇮🇳',
        fifa_code: 'IND',
        iso_code: 'IN'
    },
    {
        country_id: 'indonesia',
        country_name: 'Indonesia',
        continent_id: 'asia',
        country_flag: '🇮🇩',
        fifa_code: 'IDN',
        iso_code: 'ID'
    },
    {
        country_id: 'iran',
        country_name: 'Iran',
        continent_id: 'asia',
        country_flag: '🇮🇷',
        fifa_code: 'IRN',
        iso_code: 'IR'
    },
    {
        country_id: 'iraq',
        country_name: 'Iraq',
        continent_id: 'asia',
        country_flag: '🇮🇶',
        fifa_code: 'IRQ',
        iso_code: 'IQ'
    },
    {
        country_id: 'japan',
        country_name: 'Japan',
        continent_id: 'asia',
        country_flag: '🇯🇵',
        fifa_code: 'JPN',
        iso_code: 'JP'
    },
    {
        country_id: 'jordan',
        country_name: 'Jordan',
        continent_id: 'asia',
        country_flag: '🇯🇴',
        fifa_code: 'JOR',
        iso_code: 'JO'
    },
    {
        country_id: 'kuwait',
        country_name: 'Kuwait',
        continent_id: 'asia',
        country_flag: '🇰🇼',
        fifa_code: 'KUW',
        iso_code: 'KW'
    },
    {
        country_id: 'lebanon',
        country_name: 'Lebanon',
        continent_id: 'asia',
        country_flag: '🇱🇧',
        fifa_code: 'LBN',
        iso_code: 'LB'
    },
    {
        country_id: 'malaysia',
        country_name: 'Malaysia',
        continent_id: 'asia',
        country_flag: '🇲🇾',
        fifa_code: 'MAS',
        iso_code: 'MY'
    },
    {
        country_id: 'oman',
        country_name: 'Oman',
        continent_id: 'asia',
        country_flag: '🇴🇲',
        fifa_code: 'OMA',
        iso_code: 'OM'
    },
    {
        country_id: 'qatar',
        country_name: 'Qatar',
        continent_id: 'asia',
        country_flag: '🇶🇦',
        fifa_code: 'QAT',
        iso_code: 'QA'
    },
    {
        country_id: 'saudi_arabia',
        country_name: 'Saudi Arabia',
        continent_id: 'asia',
        country_flag: '🇸🇦',
        fifa_code: 'KSA',
        iso_code: 'SA'
    },
    {
        country_id: 'singapore',
        country_name: 'Singapore',
        continent_id: 'asia',
        country_flag: '🇸🇬',
        fifa_code: 'SIN',
        iso_code: 'SG'
    },
    {
        country_id: 'south_korea',
        country_name: 'Korea Republic',
        continent_id: 'asia',
        country_flag: '🇰🇷',
        fifa_code: 'KOR',
        iso_code: 'KR'
    },
    {
        country_id: 'syria',
        country_name: 'Syria',
        continent_id: 'asia',
        country_flag: '🇸🇾',
        fifa_code: 'SYR',
        iso_code: 'SY'
    },
    {
        country_id: 'thailand',
        country_name: 'Thailand',
        continent_id: 'asia',
        country_flag: '🇹🇭',
        fifa_code: 'THA',
        iso_code: 'TH'
    },
    {
        country_id: 'uae',
        country_name: 'United Arab Emirates',
        continent_id: 'asia',
        country_flag: '🇦🇪',
        fifa_code: 'UAE',
        iso_code: 'AE'
    },
    {
        country_id: 'uzbekistan',
        country_name: 'Uzbekistan',
        continent_id: 'asia',
        country_flag: '🇺🇿',
        fifa_code: 'UZB',
        iso_code: 'UZ'
    },
    {
        country_id: 'vietnam',
        country_name: 'Vietnam',
        continent_id: 'asia',
        country_flag: '🇻🇳',
        fifa_code: 'VIE',
        iso_code: 'VN'
    },

    // Africa (CAF) - Major countries
    {
        country_id: 'algeria',
        country_name: 'Algeria',
        continent_id: 'africa',
        country_flag: '🇩🇿',
        fifa_code: 'ALG',
        iso_code: 'DZ'
    },
    {
        country_id: 'cameroon',
        country_name: 'Cameroon',
        continent_id: 'africa',
        country_flag: '🇨🇲',
        fifa_code: 'CMR',
        iso_code: 'CM'
    },
    {
        country_id: 'egypt',
        country_name: 'Egypt',
        continent_id: 'africa',
        country_flag: '🇪🇬',
        fifa_code: 'EGY',
        iso_code: 'EG'
    },
    {
        country_id: 'ghana',
        country_name: 'Ghana',
        continent_id: 'africa',
        country_flag: '🇬🇭',
        fifa_code: 'GHA',
        iso_code: 'GH'
    },
    {
        country_id: 'ivory_coast',
        country_name: 'Côte d\'Ivoire',
        continent_id: 'africa',
        country_flag: '🇨🇮',
        fifa_code: 'CIV',
        iso_code: 'CI'
    },
    {
        country_id: 'morocco',
        country_name: 'Morocco',
        continent_id: 'africa',
        country_flag: '🇲🇦',
        fifa_code: 'MAR',
        iso_code: 'MA'
    },
    {
        country_id: 'nigeria',
        country_name: 'Nigeria',
        continent_id: 'africa',
        country_flag: '🇳🇬',
        fifa_code: 'NGA',
        iso_code: 'NG'
    },
    {
        country_id: 'senegal',
        country_name: 'Senegal',
        continent_id: 'africa',
        country_flag: '🇸🇳',
        fifa_code: 'SEN',
        iso_code: 'SN'
    },
    {
        country_id: 'south_africa',
        country_name: 'South Africa',
        continent_id: 'africa',
        country_flag: '🇿🇦',
        fifa_code: 'RSA',
        iso_code: 'ZA'
    },
    {
        country_id: 'tunisia',
        country_name: 'Tunisia',
        continent_id: 'africa',
        country_flag: '🇹🇳',
        fifa_code: 'TUN',
        iso_code: 'TN'
    },

    // Oceania (OFC)
    {
        country_id: 'fiji',
        country_name: 'Fiji',
        continent_id: 'oceania',
        country_flag: '🇫🇯',
        fifa_code: 'FIJ',
        iso_code: 'FJ'
    },
    {
        country_id: 'new_caledonia',
        country_name: 'New Caledonia',
        continent_id: 'oceania',
        country_flag: '🇳🇨',
        fifa_code: 'NCL',
        iso_code: 'NC'
    },
    {
        country_id: 'new_zealand',
        country_name: 'New Zealand',
        continent_id: 'oceania',
        country_flag: '🇳🇿',
        fifa_code: 'NZL',
        iso_code: 'NZ'
    },
    {
        country_id: 'papua_new_guinea',
        country_name: 'Papua New Guinea',
        continent_id: 'oceania',
        country_flag: '🇵🇬',
        fifa_code: 'PNG',
        iso_code: 'PG'
    },
    {
        country_id: 'solomon_islands',
        country_name: 'Solomon Islands',
        continent_id: 'oceania',
        country_flag: '🇸🇧',
        fifa_code: 'SOL',
        iso_code: 'SB'
    },
    {
        country_id: 'tahiti',
        country_name: 'Tahiti',
        continent_id: 'oceania',
        country_flag: '🇵🇫',
        fifa_code: 'TAH',
        iso_code: 'PF'
    },
    {
        country_id: 'vanuatu',
        country_name: 'Vanuatu',
        continent_id: 'oceania',
        country_flag: '🇻🇺',
        fifa_code: 'VAN',
        iso_code: 'VU'
    }
];

// Helper functions
export const getCountryById = ( countryId: string ): Country | undefined => {
    return countries.find( country => country.country_id === countryId );
};

export const getCountryByName = ( countryName: string ): Country | undefined => {
    return countries.find( country =>
        country.country_name.toLowerCase() === countryName.toLowerCase()
    );
};

export const getCountriesByContinent = ( continentId: string ): Country[] => {
    return countries.filter( country => country.continent_id === continentId );
};

export const getCountryByFifaCode = ( fifaCode: string ): Country | undefined => {
    return countries.find( country => country.fifa_code === fifaCode );
};

export const getCountryByIsoCode = ( isoCode: string ): Country | undefined => {
    return countries.find( country => country.iso_code === isoCode );
};

// Countries from mockData.ts - for easy reference
export const mockDataCountries = [
    'england', 'france', 'italy', 'portugal', 'spain', 'croatia', 'germany', 'poland',
    'netherlands', 'belgium', 'austria', 'switzerland', 'denmark', 'sweden', 'norway',
    'finland', 'turkey', 'greece', 'czech_republic', 'slovakia', 'hungary', 'romania',
    'serbia', 'slovenia'
] as const;
export class UtilityService {
  /**
   * Returns Bangladesh divisions and their corresponding districts
   */
  getBangladeshGeography() {
    const divisions = [
      'Barishal',
      'Chattogram',
      'Dhaka',
      'Khulna',
      'Mymensingh',
      'Rajshahi',
      'Rangpur',
      'Sylhet',
    ];

    const divisionDistrictsMap: Record<string, string[]> = {
      Barishal: ['Barguna', 'Barishal', 'Bhola', 'Jhalokati', 'Patuakhali', 'Pirojpur'],
      Chattogram: [
        'Bandarban',
        'Brahmanbaria',
        'Chandpur',
        'Chattogram',
        'Cumilla',
        'Cox\'s Bazar',
        'Feni',
        'Khagrachhari',
        'Lakshmipur',
        'Noakhali',
        'Rangamati',
      ],
      Dhaka: [
        'Dhaka',
        'Faridpur',
        'Gazipur',
        'Gopalganj',
        'Kishoreganj',
        'Madaripur',
        'Manikganj',
        'Munshiganj',
        'Narayanganj',
        'Narsingdi',
        'Rajbari',
        'Shariatpur',
        'Tangail',
      ],
      Khulna: [
        'Bagerhat',
        'Chuadanga',
        'Jashore',
        'Jhenaidah',
        'Khulna',
        'Kushtia',
        'Magura',
        'Meherpur',
        'Narail',
        'Satkhira',
      ],
      Mymensingh: ['Jamalpur', 'Mymensingh', 'Netrokona', 'Sherpur'],
      Rajshahi: [
        'Bogura',
        'Chapai Nawabganj',
        'Joypurhat',
        'Naogaon',
        'Natore',
        'Pabna',
        'Rajshahi',
        'Sirajganj',
      ],
      Rangpur: [
        'Dinajpur',
        'Gaibandha',
        'Kurigram',
        'Lalmonirhat',
        'Nilphamari',
        'Panchagarh',
        'Rangpur',
        'Thakurgaon',
      ],
      Sylhet: ['Habiganj', 'Moulvibazar', 'Sunamganj', 'Sylhet'],
    };

    return {
      success: true,
      divisions,
      divisionDistrictsMap,
    };
  }

  /**
   * Returns timezone catalog
   */
  getTimezones() {
    return {
      success: true,
      data: [
        { display: 'Dhaka (UTC+06:00)', stored: 'Asia/Dhaka' },
        { display: 'London (UTC+00:00)', stored: 'Europe/London' },
        { display: 'New York (UTC-05:00)', stored: 'America/New_York' },
        { display: 'Singapore (UTC+08:00)', stored: 'Asia/Singapore' },
        { display: 'Dubai (UTC+04:00)', stored: 'Asia/Dubai' },
        { display: 'Tokyo (UTC+09:00)', stored: 'Asia/Tokyo' },
        { display: 'Sydney (UTC+10:00)', stored: 'Australia/Sydney' },
        { display: 'UTC', stored: 'UTC' },
      ],
    };
  }
}

export const utilityService = new UtilityService();

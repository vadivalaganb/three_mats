/*
  settings.js - the details you will change most often.
  Fees are in rupees.
*/

const SETTINGS = {
  // WhatsApp number with country code, digits only. Example: '919876543210'
  // The contact form and the Join buttons open WhatsApp with this number.
  whatsapp: '',

  fees: {
    child: { monthly: 1200, quarterly: 3300, yearly: 12000 },
    one:   { monthly: 1800, quarterly: 4950, yearly: 18000 },
    all:   { monthly: 2800, quarterly: 7800, yearly: 28800 }
  },

  // [start time, art, who it is for]
  timetable: {
    Mon: [['6:00 am', 'MMA', 'All levels'], ['5:00 pm', 'Karate', 'Children'], ['7:00 pm', 'Karate', 'Adults']],
    Tue: [['6:00 am', 'Kung fu', 'Adults'], ['5:00 pm', 'Kung fu', 'Children'], ['7:30 pm', 'MMA', 'Foundation']],
    Wed: [['6:00 am', 'MMA', 'All levels'], ['5:00 pm', 'Karate', 'Children'], ['7:00 pm', 'Karate', 'Adults']],
    Thu: [['6:00 am', 'Kung fu', 'Adults'], ['5:00 pm', 'Kung fu', 'Children'], ['7:30 pm', 'MMA', 'Foundation']],
    Fri: [['6:00 am', 'Karate', 'Adults'], ['5:00 pm', 'Karate', 'Children'], ['7:30 pm', 'MMA', 'Sparring']],
    Sat: [['7:00 am', 'Karate', 'All levels'], ['8:30 am', 'Kung fu', 'All levels'], ['10:00 am', 'MMA', 'All levels']]
  }
};

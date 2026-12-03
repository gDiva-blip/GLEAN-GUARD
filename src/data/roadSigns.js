
export const roadSigns = [
  {
    id: 'stop',
    name: 'Stop',
    category: 'Right of way',
    symbol: 'STOP',
    color: 'red',
    meaning: 'You must bring your vehicle to a complete stop before proceeding.',
    action: 'Check for pedestrians and other traffic. Continue only when it is safe.'
  },
  {
    id: 'men_at_work',
    name: 'Men at work',
    category: 'Warning',
    symbol: 'WORK',
    color: 'yellow',
    meaning: 'Road construction, maintenance or repair work is taking place ahead.',
    action: 'Slow down, watch for workers and follow temporary traffic instructions.'
  },
  {
    id: 'yield',
    name: 'Yield / Give way',
    category: 'Right of way',
    symbol: 'YIELD',
    color: 'red',
    meaning: 'You must give priority to traffic or road users who have the right of way.',
    action: 'Slow down and stop if necessary. Proceed when the road is clear.'
  },
  {
    id: 'school_zone',
    name: 'School zone',
    category: 'Warning',
    symbol: 'SCHOOL',
    color: 'yellow',
    meaning: 'A school or area frequently used by children is nearby.',
    action: 'Reduce speed, watch for children and be especially careful around crossings.'
  },
  {
    id: 'priority_road',
    name: 'Priority road',
    category: 'Right of way',
    symbol: 'PRIORITY',
    color: 'blue',
    meaning: 'You are travelling on a road that has priority at relevant intersections.',
    action: 'Remain observant and follow any signs or signals that regulate the junction.'
  },
  {
    id: 'end_of_priority',
    name: 'End of priority',
    category: 'Right of way',
    symbol: 'END',
    color: 'blue',
    meaning: 'The priority-road designation ends beyond this point.',
    action: 'Pay attention to the next junction and follow the applicable right-of-way rules.'
  },
  {
    id: 'speed_limit',
    name: 'Speed limit',
    category: 'Speed',
    symbol: '50',
    color: 'red',
    meaning: 'The number displayed indicates the maximum permitted speed in the stated unit.',
    action: 'Observe the number and unit on the sign and obey the applicable speed limit.'
  },
  {
    id: 'harmful_toxic',
    name: 'Harmful / Toxic / Poisonous',
    category: 'Hazard',
    symbol: 'HAZARD',
    color: 'yellow',
    meaning: 'This hazard marking indicates substances or materials that may be harmful or poisonous.',
    action: 'Avoid contact with the material and follow appropriate hazard warnings and instructions.'
  },
  {
    id: 'falling_rocks',
    name: 'Falling rocks',
    category: 'Warning',
    symbol: 'ROCKS',
    color: 'yellow',
    meaning: 'Rocks may fall onto the road in this area.',
    action: 'Drive carefully, watch the road ahead and remain alert for falling debris.'
  },
  {
    id: 'speed_bumps',
    name: 'Speed bumps',
    category: 'Warning',
    symbol: 'BUMP',
    color: 'yellow',
    meaning: 'A raised speed bump or road hump is ahead.',
    action: 'Reduce speed safely and cross the raised section carefully.'
  },
  {
    id: 'mini_roundabout',
    name: 'Mini roundabout',
    category: 'Warning',
    symbol: '↻',
    color: 'blue',
    meaning: 'A small roundabout is ahead.',
    action: 'Slow down, observe the traffic and give way according to the applicable road rules.'
  },
  {
    id: 'random_other',
    name: 'Random / Other',
    category: 'Other',
    symbol: '?',
    color: 'blue',
    meaning: 'The detected image does not confidently match one of the recognised road-sign categories.',
    action: 'Do not guess the sign. Check the actual road sign and follow official traffic instructions.'
  }
];

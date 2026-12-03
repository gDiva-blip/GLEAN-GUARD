export const roadSigns = [
  { id: 'stop', name: 'Stop', category: 'Right of way', symbol: 'STOP', color: 'red', meaning: 'Come to a complete stop at the line or before entering the intersection.', action: 'Look for people and traffic. Continue only when it is safe.' },
  { id: 'yield', name: 'Yield / Give way', category: 'Right of way', symbol: 'YIELD', color: 'red', meaning: 'Let traffic or people with priority go first.', action: 'Slow down and stop if needed. Proceed when the way is clear.' },
  { id: 'no_entry', name: 'No entry', category: 'Prohibition', symbol: 'NO ENTRY', color: 'red', meaning: 'Vehicles must not enter this road or lane from this direction.', action: 'Do not enter. Find a permitted route.' },
  { id: 'speed_limit', name: 'Speed limit', category: 'Speed', symbol: '50', color: 'blue', meaning: 'The displayed number is the maximum permitted speed, usually in the local unit.', action: 'Check the number and unit shown on the actual sign, then obey local rules.' },
  { id: 'pedestrian_crossing', name: 'Pedestrian crossing', category: 'Warning', symbol: 'WALK', color: 'yellow', meaning: 'People may be crossing or may cross the road here.', action: 'Slow down and watch carefully for people crossing.' },
  { id: 'road_work', name: 'Road work', category: 'Warning', symbol: 'WORK', color: 'yellow', meaning: 'Road work or maintenance may be ahead.', action: 'Slow down and follow temporary signs, barriers, and directions from workers.' },
  { id: 'curve_left', name: 'Sharp curve left', category: 'Warning', symbol: '↶', color: 'yellow', meaning: 'The road bends sharply to the left ahead.', action: 'Reduce speed safely and keep to your side of the road.' },
  { id: 'speed_bump', name: 'Speed bump ahead', category: 'Warning', symbol: '⌁', color: 'yellow', meaning: 'A raised speed hump or bump may be ahead.', action: 'Slow down safely and look out for the raised section of road.' },
];

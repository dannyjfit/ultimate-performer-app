// ═══════════════════════════════════════════════════════════════
// TRAINING DATA
// ═══════════════════════════════════════════════════════════════

const TGV = {
  'Bicycle Crunches':'https://youtu.be/NDeVaEgqyM4','Hollow Rocks':'https://youtu.be/QpiHM7QW26k',
  'Hollow Hold':'https://youtu.be/ZmP70qJCmJE','Leg Raises':'https://youtu.be/zd1P-m_WxWQ',
  'Flutter Kicks':'https://youtu.be/ZoyvU_6lCUQ','Heel Taps':'https://youtu.be/ND22rrhdhWU',
  'Plank Hold':'https://youtu.be/vx08xBP2Mj0','Plank Jacks':'https://youtu.be/95CVpAyHYkk',
  'Plank Taps':'https://youtu.be/ZGo88H4TBgY','Walking Plank':'https://youtu.be/1sUKZtIGEnk',
  'Side Plank':'https://youtu.be/3fM2ci26hBg','Side Plank Hip Dips':'https://youtu.be/8S-k29BuPzw',
  'Russian Twists':'https://youtu.be/rutqTm-4lR4','Butterfly Crunches':'https://youtu.be/yJ-YR0KKhhY',
  'Pilates Sit Up':'https://youtu.be/0gSfp7mKYGw','DB Weighted Sit Ups':'https://youtu.be/WW73gmPc0-0',
  'DB Plank Pull Through':'https://youtu.be/jXGVcMimEXw','Shoulder Taps':'https://youtu.be/bzRSKpYdk6g',
  'Push Ups':'https://youtu.be/lc3SGox8cV4','Incline Push Ups':'https://youtu.be/2JGcbJIKM6w',
  'Hand Release Push Ups':'https://youtu.be/Yc7A2rZf7DA','Half Burpees':'https://youtu.be/B3Aoj_DCg2I',
  'Burpees':'https://youtu.be/WIJNqc-R33A','Dips':'https://youtu.be/eR7rg7QuLVg',
  'DB Skull Crushers':'https://youtu.be/O8Y_DrbNsYo','Overhead Extension':'https://youtu.be/-st8MphtMo4',
  'DB Floor Press':'https://youtu.be/IX8xB8qWMu8','DB Bench Press':'https://youtu.be/LVgNsAjVqjo',
  'DB Incline Press':'https://youtu.be/AhO-_F7IxSE','DB Chest Fly':'https://youtu.be/U8RB53E6JVU',
  'DB Incline Fly':'https://youtu.be/VnlG3wEG9qI','DB Seated Shoulder Press':'https://youtu.be/SYBVQQqlTYY',
  'DB Single Arm Shoulder Press':'https://youtu.be/xX41-zAl8aI','DB Lateral Raise':'https://youtu.be/JHWCjfvmgvg',
  'DB Front Raise':'https://youtu.be/znYyAEbBEns','DB Push Press':'https://youtu.be/yzI5Qgt9ezE',
  'BB Bench Press':'https://youtu.be/Ob6JAaawbMI','BB Incline Bench Press':'https://youtu.be/DWA61Qi_0y0',
  'BB Military Press':'https://youtu.be/-hH8K49fhIU','BB Push Press':'https://youtu.be/YCpfoAGvRYE',
  'DB Single Arm Row':'https://youtu.be/N-0-7Kluk9E','DB Bent Over Row':'https://youtu.be/JAkmQciPSK8',
  'DB Renegade Row w/Push Up':'https://youtu.be/XS5vi6BARbc','DB Renegade Row':'https://youtu.be/3xPlLwkqZrI',
  'DB Single Arm Gorilla Row':'https://youtu.be/BagsW8ac3g4','DB Chest Supported Row':'https://youtu.be/18CUVcCdZPs',
  'DB Reverse Fly':'https://youtu.be/yFhhBjItgA0','DB Upright Row':'https://youtu.be/C8vLTmv3_Cw',
  'DB Alt Bicep Curl':'https://youtu.be/GzO3pfDSI80','DB Bicep Curls':'https://youtu.be/GdETt4HFQ3Q',
  'DB Hammer Curls':'https://youtu.be/jYQ8peSq2Jc','DB Concentrated Curl':'https://youtu.be/eg44sKb8DY4',
  'DB Single Arm Preacher Curl':'https://youtu.be/8S-k29BuPzw','BB Bent Over Row':'https://youtu.be/TVZd8_LeFfo',
  'BB Curl':'https://youtu.be/d-H2Z9e0Qyc','Bodyweight Squat':'https://youtu.be/ef_sL49w7M8','Bodyweight Squats':'https://youtu.be/ef_sL49w7M8',
  'Jumping Squat':'https://youtu.be/CYNsX2nIi0I','Pistol Squat':'https://youtu.be/Jmk9ah8hK6I',
  'Alternating Step Ups':'https://youtu.be/4aKLWcnnl24','Single Leg Glute Bridge':'https://youtu.be/UVEmU7jMPRw',
  'DB Goblet Squat':'https://youtu.be/gs3RYDA4xpo','DB Front Squat':'https://youtu.be/1gXKOOmIcMI',
  'DB Bulgarian Split Squat':'https://youtu.be/lkTWXKctl0o','DB Alt Lunges':'https://youtu.be/LypumsWyWAg',
  'DB Reverse Lunges':'https://youtu.be/Ksa9M-1WA1E','DB Glute Based Step Ups':'https://youtu.be/E4VTlfl7anM',
  'DB Single Leg Deadlift':'https://youtu.be/NkONw4gX8O4','DB Sumo Deadlift':'https://youtu.be/hTdUZrLsZAo',
  'DB Single Leg Hip Thrust':'https://youtu.be/txmvGmkRHGM','DB Single Leg Glute Bridge':'https://youtu.be/mE8H3FU4LPs',
  'DB Hip Thrust':'https://youtu.be/vsbw0veZiBw','BB Hip Thrust':'https://youtu.be/Pu3kO_5TC-k',
  'BB Romanian Deadlift':'https://youtu.be/iRxfazIIOdM','BB Sumo Deadlift':'https://youtu.be/yKkGitOwqoU',
  'BB Good Mornings':'https://youtu.be/-F7LQVISeQc','BB Front Squat':'https://youtu.be/x78dn81BwuA',
  'BB Front Rack Lunge':'https://youtu.be/6wgh8zYemnQ','BB Reverse Lunges':'https://youtu.be/OF1mNJVI6WU',
  'BB Back Squat':'https://youtu.be/g9YR-_fgth4','Walk Outs':'https://youtu.be/HzeIJTEAO4A',
  'DB External Rotations':'https://youtu.be/zE3OjAxysYM','DB Swings':'https://youtu.be/OGiKBrRlSMY',
  'DB Hang Snatch':'https://youtu.be/20-yF9MNeC4','DB Hang Clean & Press':'https://youtu.be/T0Hbkr-fEcU',
  'Single Arm Devils Press':'https://youtu.be/EWSb1gCLiao','BB Hang Clean & Press':'https://youtu.be/M9oA4tvV4_0',
  'Mountain Climbers':'https://youtu.be/nmwgirgXLYM',
  'Cable Bicep Curl':'https://youtu.be/i8osj7OHIWA',
  'Cable Facepull':'https://youtu.be/_GzMDZIHK3o',
  'Cable Reverse Tricep Extension':'https://youtu.be/tRTgqkJ5S1I',
  'Cable Single Arm Lateral Raise':'https://youtu.be/2v6QhpSdRvs',
  'Cable Single Arm Row':'https://youtu.be/V3TU9EpkVUg',
  'Cable Straight Arm Pulldown':'https://youtu.be/HWWIqP7JZ3E',
  'Cable Tricep Rope Extension':'https://youtu.be/iGVtBpfhpXg',
  'Machine Chest Fly':'https://youtu.be/teb9eoyM0oE',
  'Machine Chest Press':'https://youtu.be/1zw_qCiDwlw',
  'Machine Lat Pulldown':'https://youtu.be/jmLR-9fKVyw',
  'Machine Leg Extension':'https://youtu.be/b56eJl4EGN0',
  'Machine Leg Press':'https://youtu.be/fszLkpbQQNk',
  'Machine Lying Hamstring Curl':'https://youtu.be/nRb8Cn3HcvM',
  'Machine Shoulder Press':'https://youtu.be/NX_nS96O-Qc'
};

const TGALTS = {
  'BB Bench Press':'DB Bench Press','BB Incline Bench Press':'DB Incline Press',
  'BB Military Press':'DB Seated Shoulder Press','BB Push Press':'DB Push Press',
  'BB Bent Over Row':'DB Bent Over Row','BB Curl':'DB Bicep Curls',
  'BB Back Squat':'DB Goblet Squat','BB Front Squat':'DB Front Squat',
  'BB Front Rack Lunge':'DB Reverse Lunges','BB Reverse Lunges':'DB Reverse Lunges',
  'BB Romanian Deadlift':'DB Single Leg Deadlift','BB Sumo Deadlift':'DB Sumo Deadlift',
  'BB Hip Thrust':'DB Hip Thrust','BB Good Mornings':'DB Bent Over Row',
  'BB Hang Clean & Press':'DB Hang Clean & Press','Hand Release Push Ups':'Push Ups',
  'Push Ups':'Incline Push Ups','Burpees':'Half Burpees','Pistol Squat':'Jumping Squat',
  'Jumping Squat':'Bodyweight Squat','Dips':'Push Ups',
  'Machine Chest Press':'DB Floor Press','Machine Chest Fly':'DB Chest Fly',
  'Machine Lat Pulldown':'DB Single Arm Row','Machine Shoulder Press':'DB Seated Shoulder Press',
  'Machine Leg Press':'DB Goblet Squat','Machine Leg Extension':'DB Alt Lunges',
  'Machine Lying Hamstring Curl':'DB Single Leg Deadlift',
  'Cable Bicep Curl':'DB Bicep Curls','Cable Facepull':'DB Reverse Fly',
  'Cable Single Arm Lateral Raise':'DB Lateral Raise','Cable Single Arm Row':'DB Single Arm Row',
  'Cable Straight Arm Pulldown':'DB Single Arm Row','Cable Reverse Tricep Extension':'Overhead Extension',
  'Cable Tricep Rope Extension':'Overhead Extension'
};

const TGGOALS = {
  loss:{
    label:'Weight Loss',
    intros:{
      beginner:"Your goal is weight loss and you're just getting started — that's the best position to be in. Your plan uses higher rep ranges, shorter rest periods and full body movements. Consistency over 8–12 weeks is what creates real change, not intensity in week one.",
      intermediate:"You've trained before — now we're building a plan that matches your goal. Higher reps, tighter rest, and compound movements that drive your heart rate up while building lean muscle.",
      advanced:"You know that fat loss comes down to consistency, intensity, and progressive overload. Your plan pushes rep ranges and keeps rest tight. Track your weights and push for progression week on week."
    },
    reps:{compound:'12–15',isolation:'15–18',core:'20'},
    rest:'60 seconds rest between tri-sets'
  },
  muscle:{
    label:'Muscle Building',
    intros:{
      beginner:"Your goal is muscle building and you're starting from scratch — you'll see significant results faster than someone who's been training for years. Focus on learning the movements properly. Good form beats sloppy form every time.",
      intermediate:"You're building on an existing base. The 8–12 rep range is the sweet spot for hypertrophy. Progressive overload is the key — if it felt easy last week, add weight this week.",
      advanced:"Your plan uses lower rep ranges with heavier loads and genuine progressive overload. Track your lifts every session — if you're not beating last week on at least one exercise, something needs to change."
    },
    reps:{compound:'8–10',isolation:'10–12',core:'15'},
    rest:'60 seconds rest between tri-sets'
  },
  health:{
    label:'Health & Longevity',
    intros:{
      beginner:"Your goal is to feel better, move better, and build a foundation that keeps paying dividends for decades. Your plan balances strength, mobility, and cardiovascular fitness at a pace that's genuinely sustainable.",
      intermediate:"You're not here to compete, you're here to perform well across everything — work, life, energy, clarity. Moderate reps, full rest, compound focus.",
      advanced:"You've got the discipline, now let's make sure you're training smart not just hard. Challenging, yes. Sustainable, absolutely."
    },
    reps:{compound:'10–12',isolation:'12–15',core:'15–20'},
    rest:'60 seconds rest between tri-sets'
  }
};

function R(n,t,s){return{name:n,type:t,sets:s};}
const TGPLANS = {
  gym_2:{
    loss:{
    beginner:{
      p1:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 Incline Push Ups','10 Machine Chest Press (light)'],
       triA:[R('Machine Chest Press','compound',2),R('Machine Chest Fly','isolation',2),R('Push Ups','compound',2)],triANote:'Back to back. Rest after Push Ups.',
       triB:[R('Machine Lat Pulldown','compound',2),R('DB Reverse Fly','isolation',2),R('Cable Bicep Curl','isolation',2)],triBNote:'Back to back. Rest after Cable Bicep Curl.',
       core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Reverse Lunges (light)'],
       triA:[R('DB Goblet Squat','compound',2),R('DB Reverse Lunges','compound',2),R('Machine Leg Press','compound',2)],triANote:'Back to back. Rest after Machine Leg Press.',
       triB:[R('DB Hip Thrust','compound',2),R('Machine Leg Extension','isolation',2),R('Machine Lying Hamstring Curl','isolation',2)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',
       core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]}
    ],
      p2:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Lateral Raise'],
       triA:[R('BB Bench Press','compound',3),R('Machine Chest Fly','isolation',3),R('Push Ups','compound',3)],triANote:'Back to back. Rest after Push Ups.',
       triB:[R('Machine Lat Pulldown','compound',3),R('DB Reverse Fly','isolation',3),R('Cable Bicep Curl','isolation',3)],triBNote:'Back to back. Rest after Cable Bicep Curl.',
       core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Reverse Lunges'],
       triA:[R('DB Goblet Squat','compound',3),R('DB Reverse Lunges','compound',3),R('Machine Leg Press','compound',3)],triANote:'Back to back. Rest after Machine Leg Press.',
       triB:[R('DB Hip Thrust','compound',3),R('Machine Leg Extension','isolation',3),R('Machine Lying Hamstring Curl','isolation',3)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',
       core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]}
    ],
      p3:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 DB Bench Press (light)','10 DB Lateral Raise'],
       triA:[R('BB Bench Press','compound',3),R('DB Incline Press','compound',3),R('Dips','compound',3)],triANote:'Back to back. Rest after Dips.',
       triB:[R('DB Single Arm Row','compound',3),R('DB Reverse Fly','isolation',3),R('DB Hammer Curls','isolation',3)],triBNote:'Back to back. Rest after DB Hammer Curls.',
       core:[R('Bicycle Crunches','core',2),R('Plank Hold','core',2),R('DB Weighted Sit Ups','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Bulgarian Split Squat (light)'],
       triA:[R('DB Goblet Squat','compound',3),R('DB Bulgarian Split Squat','compound',3),R('DB Sumo Deadlift','compound',3)],triANote:'Back to back. Rest after DB Sumo Deadlift.',
       triB:[R('BB Romanian Deadlift','compound',3),R('DB Hip Thrust','compound',3),R('DB Single Leg Deadlift','isolation',3)],triBNote:'Back to back. Rest after DB Single Leg Deadlift.',
       core:[R('Leg Raises','core',2),R('Russian Twists','core',2),R('Side Plank Hip Dips','core',2)]}
    ],
    },
    intermediate:{
      p1:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 DB Bench Press (light)','10 DB Lateral Raise'],
       triA:[R('BB Bench Press','compound',3),R('DB Incline Press','compound',3),R('Dips','compound',3)],triANote:'Back to back. Rest after Dips.',
       triB:[R('BB Bent Over Row','compound',3),R('DB Reverse Fly','isolation',3),R('DB Hammer Curls','isolation',3)],triBNote:'Back to back. Rest after DB Hammer Curls.',
       core:[R('Bicycle Crunches','core',2),R('Plank Hold','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Reverse Lunges'],
       triA:[R('BB Back Squat','compound',3),R('DB Reverse Lunges','compound',3),R('DB Sumo Deadlift','compound',3)],triANote:'Back to back. Rest after DB Sumo Deadlift.',
       triB:[R('BB Romanian Deadlift','compound',3),R('DB Hip Thrust','compound',3),R('DB Single Leg Glute Bridge','isolation',3)],triBNote:'Back to back. Rest after DB Single Leg Glute Bridge.',
       core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]}
    ],
      p2:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 DB Bench Press (light)','10 DB Lateral Raise'],
       triA:[R('BB Bench Press','compound',3),R('DB Incline Press','compound',3),R('Dips','compound',3)],triANote:'Back to back. Rest after Dips.',
       triB:[R('BB Bent Over Row','compound',3),R('DB Single Arm Row','compound',3),R('DB Hammer Curls','isolation',3)],triBNote:'Back to back. Rest after DB Hammer Curls.',
       core:[R('Bicycle Crunches','core',2),R('Plank Hold','core',2),R('DB Weighted Sit Ups','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Reverse Lunges'],
       triA:[R('BB Back Squat','compound',3),R('DB Bulgarian Split Squat','compound',3),R('DB Sumo Deadlift','compound',3)],triANote:'Back to back. Rest after DB Sumo Deadlift.',
       triB:[R('BB Romanian Deadlift','compound',3),R('DB Single Leg Deadlift','compound',3),R('BB Hip Thrust','compound',3)],triBNote:'Back to back. Rest after BB Hip Thrust.',
       core:[R('Leg Raises','core',2),R('Russian Twists','core',2),R('Side Plank Hip Dips','core',2)]}
    ],
      p3:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 BB Bench Press (light)','10 BB Bent Over Row (light)'],
       triA:[R('BB Bench Press','compound',4),R('BB Incline Bench Press','compound',3),R('DB Chest Fly','isolation',3)],triANote:'Back to back. Rest after DB Chest Fly.',
       triB:[R('BB Bent Over Row','compound',4),R('DB Renegade Row','compound',3),R('DB Hammer Curls','isolation',3)],triBNote:'Back to back. Rest after DB Hammer Curls.',
       core:[R('Russian Twists','core',2),R('Hollow Hold','core',2),R('Flutter Kicks','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 BB Good Mornings (light)','10 DB Bulgarian Split Squat (light)'],
       triA:[R('BB Back Squat','compound',4),R('BB Front Squat','compound',3),R('DB Bulgarian Split Squat','compound',3)],triANote:'Back to back. Rest after DB Bulgarian Split Squat.',
       triB:[R('BB Romanian Deadlift','compound',4),R('BB Sumo Deadlift','compound',3),R('BB Hip Thrust','compound',4)],triBNote:'Back to back. Rest after BB Hip Thrust.',
       core:[R('Hollow Hold','core',2),R('Leg Raises','core',2),R('Side Plank Hip Dips','core',2)]}
    ],
    },
    advanced:{
      p1:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 BB Bench Press (light)','10 BB Bent Over Row (light)'],
       triA:[R('BB Bench Press','compound',4),R('BB Incline Bench Press','compound',3),R('DB Chest Fly','isolation',3)],triANote:'Back to back. Rest after DB Chest Fly.',
       triB:[R('BB Bent Over Row','compound',4),R('DB Single Arm Gorilla Row','compound',3),R('DB Concentrated Curl','isolation',3)],triBNote:'Back to back. Rest after DB Concentrated Curl.',
       core:[R('Hollow Rocks','core',2),R('DB Plank Pull Through','core',2),R('Side Plank Hip Dips','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 BB Good Mornings (light)','10 DB Reverse Lunges'],
       triA:[R('BB Back Squat','compound',4),R('BB Front Squat','compound',3),R('DB Bulgarian Split Squat','compound',3)],triANote:'Back to back. Rest after DB Bulgarian Split Squat.',
       triB:[R('BB Romanian Deadlift','compound',4),R('BB Sumo Deadlift','compound',3),R('BB Hip Thrust','compound',4)],triBNote:'Back to back. Rest after BB Hip Thrust.',
       core:[R('Hollow Hold','core',2),R('Leg Raises','core',2),R('Russian Twists','core',2)]}
    ],
      p2:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 DB Bench Press (light)','10 BB Military Press (light)'],
       triA:[R('BB Bench Press','compound',4),R('BB Incline Bench Press','compound',4),R('DB Chest Fly','isolation',4)],triANote:'Back to back. Rest after DB Chest Fly.',
       triB:[R('BB Bent Over Row','compound',4),R('DB Renegade Row w/Push Up','compound',4),R('DB Concentrated Curl','isolation',4)],triBNote:'Back to back. Rest after DB Concentrated Curl.',
       core:[R('Hollow Rocks','core',2),R('DB Plank Pull Through','core',2),R('Side Plank Hip Dips','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 BB Good Mornings (light)','10 DB Reverse Lunges'],
       triA:[R('BB Back Squat','compound',4),R('BB Front Squat','compound',4),R('DB Bulgarian Split Squat','compound',4)],triANote:'Back to back. Rest after DB Bulgarian Split Squat.',
       triB:[R('BB Romanian Deadlift','compound',4),R('BB Sumo Deadlift','compound',4),R('BB Hip Thrust','compound',4)],triBNote:'Back to back. Rest after BB Hip Thrust.',
       core:[R('Hollow Hold','core',2),R('Leg Raises','core',2),R('Russian Twists','core',2)]}
    ],
      p3:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 BB Bench Press (light)','10 BB Military Press (light)'],
       triA:[R('BB Bench Press','compound',5),R('BB Incline Bench Press','compound',4),R('DB Incline Fly','isolation',4)],triANote:'Back to back. Rest after DB Incline Fly.',
       triB:[R('BB Bent Over Row','compound',5),R('DB Single Arm Gorilla Row','compound',4),R('DB Single Arm Preacher Curl','isolation',4)],triBNote:'Back to back. Rest after DB Single Arm Preacher Curl.',
       core:[R('Hollow Rocks','core',2),R('Side Plank Hip Dips','core',2),R('DB Plank Pull Through','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 BB Good Mornings','10 BB Romanian Deadlift (light)'],
       triA:[R('BB Back Squat','compound',5),R('BB Front Squat','compound',4),R('DB Bulgarian Split Squat','compound',4)],triANote:'Back to back. Rest after DB Bulgarian Split Squat.',
       triB:[R('BB Romanian Deadlift','compound',5),R('BB Sumo Deadlift','compound',4),R('BB Hip Thrust','compound',5)],triBNote:'Back to back. Rest after BB Hip Thrust.',
       core:[R('Hollow Hold','core',2),R('Leg Raises','core',2),R('Flutter Kicks','core',2)]}
    ],
    },
  },
    muscle:{
      beginner:{
        p1:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 Incline Push Ups','10 Machine Chest Press (light)'],triA:[R('Machine Chest Press','compound',2),R('Machine Chest Fly','isolation',2),R('Push Ups','compound',2)],triANote:'Back to back. Rest after last exercise.',triB:[R('Machine Lat Pulldown','compound',2),R('DB Reverse Fly','isolation',2),R('Cable Bicep Curl','isolation',2)],triBNote:'Back to back. Rest after Cable Bicep Curl.',core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Goblet Squat (light)'],triA:[R('DB Goblet Squat','compound',2),R('Machine Leg Extension','isolation',2),R('DB Reverse Lunges','compound',2)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Hip Thrust','compound',2),R('Machine Lying Hamstring Curl','isolation',2),R('Machine Leg Press','compound',2)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 Incline Push Ups','10 Cable Facepull (light)'],triA:[R('BB Bench Press','compound',3),R('Machine Chest Fly','isolation',3),R('Cable Tricep Rope Extension','isolation',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('BB Bent Over Row','compound',3),R('Machine Lat Pulldown','compound',3),R('Cable Bicep Curl','isolation',3)],triBNote:'Back to back. Rest after Cable Bicep Curl.',core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Romanian Deadlift (light)'],triA:[R('BB Back Squat','compound',3),R('Machine Leg Extension','isolation',3),R('DB Reverse Lunges','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('BB Romanian Deadlift','compound',3),R('BB Hip Thrust','compound',3),R('Machine Lying Hamstring Curl','isolation',3)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 BB Bench Press (light)','10 Cable Facepull (light)'],triA:[R('BB Bench Press','compound',3),R('DB Incline Press','compound',3),R('Cable Reverse Tricep Extension','isolation',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('BB Bent Over Row','compound',3),R('Cable Single Arm Row','compound',3),R('DB Hammer Curls','isolation',3)],triBNote:'Back to back. Rest after DB Hammer Curls.',core:[R('Bicycle Crunches','core',2),R('Plank Hold','core',2),R('DB Weighted Sit Ups','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Bulgarian Split Squat (light)'],triA:[R('BB Back Squat','compound',3),R('DB Bulgarian Split Squat','compound',3),R('DB Sumo Deadlift','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('BB Romanian Deadlift','compound',3),R('BB Hip Thrust','compound',3),R('DB Single Leg Deadlift','isolation',3)],triBNote:'Back to back. Rest after DB Single Leg Deadlift.',core:[R('Leg Raises','core',2),R('Russian Twists','core',2),R('Side Plank Hip Dips','core',2)]}
    ]
      },
      intermediate:{
        p1:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 Incline Push Ups','10 Cable Facepull (light)'],triA:[R('BB Bench Press','compound',3),R('Machine Chest Fly','isolation',3),R('Cable Tricep Rope Extension','isolation',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('BB Bent Over Row','compound',3),R('Machine Lat Pulldown','compound',3),R('Cable Bicep Curl','isolation',3)],triBNote:'Back to back. Rest after Cable Bicep Curl.',core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Romanian Deadlift (light)'],triA:[R('BB Back Squat','compound',3),R('Machine Leg Extension','isolation',3),R('DB Reverse Lunges','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('BB Romanian Deadlift','compound',3),R('BB Hip Thrust','compound',3),R('Machine Lying Hamstring Curl','isolation',3)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 BB Bench Press (light)','10 DB Lateral Raise'],triA:[R('BB Bench Press','compound',3),R('DB Incline Press','compound',3),R('Cable Reverse Tricep Extension','isolation',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('BB Bent Over Row','compound',3),R('Cable Single Arm Row','compound',3),R('DB Hammer Curls','isolation',3)],triBNote:'Back to back. Rest after DB Hammer Curls.',core:[R('Bicycle Crunches','core',2),R('Plank Hold','core',2),R('DB Weighted Sit Ups','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Bulgarian Split Squat (light)'],triA:[R('BB Back Squat','compound',3),R('DB Bulgarian Split Squat','compound',3),R('DB Sumo Deadlift','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('BB Romanian Deadlift','compound',3),R('BB Hip Thrust','compound',3),R('DB Single Leg Deadlift','isolation',3)],triBNote:'Back to back. Rest after DB Single Leg Deadlift.',core:[R('Leg Raises','core',2),R('Russian Twists','core',2),R('Side Plank Hip Dips','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 BB Bench Press (light)','10 BB Bent Over Row (light)'],triA:[R('BB Bench Press','compound',4),R('BB Incline Bench Press','compound',3),R('DB Chest Fly','isolation',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('BB Bent Over Row','compound',4),R('DB Renegade Row','compound',3),R('DB Concentrated Curl','isolation',3)],triBNote:'Back to back. Rest after DB Concentrated Curl.',core:[R('Russian Twists','core',2),R('Hollow Hold','core',2),R('Flutter Kicks','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 BB Good Mornings (light)','10 DB Bulgarian Split Squat (light)'],triA:[R('BB Back Squat','compound',4),R('BB Front Squat','compound',3),R('DB Bulgarian Split Squat','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('BB Romanian Deadlift','compound',4),R('BB Sumo Deadlift','compound',3),R('BB Hip Thrust','compound',4)],triBNote:'Back to back. Rest after BB Hip Thrust.',core:[R('Hollow Hold','core',2),R('Leg Raises','core',2),R('Side Plank Hip Dips','core',2)]}
    ]
      },
      advanced:{
        p1:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 Incline Push Ups','10 Cable Facepull (light)'],triA:[R('BB Bench Press','compound',4),R('Machine Chest Fly','isolation',4),R('Cable Tricep Rope Extension','isolation',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('BB Bent Over Row','compound',4),R('Machine Lat Pulldown','compound',4),R('Cable Bicep Curl','isolation',4)],triBNote:'Back to back. Rest after Cable Bicep Curl.',core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Romanian Deadlift (light)'],triA:[R('BB Back Squat','compound',4),R('Machine Leg Extension','isolation',4),R('DB Reverse Lunges','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('BB Romanian Deadlift','compound',4),R('BB Hip Thrust','compound',4),R('Machine Lying Hamstring Curl','isolation',4)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 BB Bench Press (light)','10 BB Military Press (light)'],triA:[R('BB Bench Press','compound',4),R('DB Incline Press','compound',4),R('Cable Reverse Tricep Extension','isolation',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('BB Bent Over Row','compound',4),R('Cable Single Arm Row','compound',4),R('DB Concentrated Curl','isolation',4)],triBNote:'Back to back. Rest after DB Concentrated Curl.',core:[R('Hollow Rocks','core',2),R('DB Plank Pull Through','core',2),R('Side Plank Hip Dips','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 BB Good Mornings (light)','10 DB Bulgarian Split Squat (light)'],triA:[R('BB Back Squat','compound',4),R('DB Bulgarian Split Squat','compound',4),R('DB Sumo Deadlift','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('BB Romanian Deadlift','compound',4),R('BB Hip Thrust','compound',4),R('DB Single Leg Deadlift','isolation',4)],triBNote:'Back to back. Rest after DB Single Leg Deadlift.',core:[R('Hollow Hold','core',2),R('Leg Raises','core',2),R('Russian Twists','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 BB Bench Press (light)','10 BB Military Press (light)'],triA:[R('BB Bench Press','compound',5),R('BB Incline Bench Press','compound',4),R('DB Incline Fly','isolation',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('BB Bent Over Row','compound',5),R('DB Renegade Row w Push Up','compound',4),R('DB Single Arm Preacher Curl','isolation',4)],triBNote:'Back to back. Rest after DB Single Arm Preacher Curl.',core:[R('Hollow Rocks','core',2),R('Side Plank Hip Dips','core',2),R('DB Plank Pull Through','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 BB Good Mornings','10 BB Romanian Deadlift (light)'],triA:[R('BB Back Squat','compound',5),R('BB Front Squat','compound',4),R('DB Bulgarian Split Squat','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('BB Romanian Deadlift','compound',5),R('BB Sumo Deadlift','compound',4),R('BB Hip Thrust','compound',5)],triBNote:'Back to back. Rest after BB Hip Thrust.',core:[R('Hollow Hold','core',2),R('Leg Raises','core',2),R('Flutter Kicks','core',2)]}
    ]
      }
    },
    health:{
      beginner:{
        p1:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Incline Push Ups'],triA:[R('Machine Chest Press','compound',2),R('Cable Facepull','isolation',2),R('Push Ups','compound',2)],triANote:'Back to back. Rest after Cable Facepull.',triB:[R('Machine Lat Pulldown','compound',2),R('DB Reverse Fly','isolation',2),R('Cable Bicep Curl','isolation',2)],triBNote:'Back to back. Rest after Cable Bicep Curl.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Side Plank','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Glute Based Step Ups (light)'],triA:[R('Machine Leg Press','compound',2),R('DB Reverse Lunges','compound',2),R('DB Glute Based Step Ups','compound',2)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Hip Thrust','compound',2),R('Machine Lying Hamstring Curl','isolation',2),R('Machine Leg Extension','isolation',2)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',core:[R('Side Plank','core',2),R('Heel Taps','core',2),R('Leg Raises','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Incline Push Ups'],triA:[R('Machine Chest Press','compound',3),R('DB Chest Supported Row','compound',3),R('Cable Facepull','isolation',3)],triANote:'Back to back. Rest after Cable Facepull.',triB:[R('Machine Lat Pulldown','compound',3),R('DB Reverse Fly','isolation',3),R('Cable Bicep Curl','isolation',3)],triBNote:'Back to back. Rest after Cable Bicep Curl.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Side Plank','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Glute Based Step Ups (light)'],triA:[R('DB Bulgarian Split Squat','compound',3),R('DB Reverse Lunges','compound',3),R('DB Glute Based Step Ups','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Single Leg Hip Thrust','compound',3),R('DB Single Leg Deadlift','compound',3),R('Machine Lying Hamstring Curl','isolation',3)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',core:[R('Side Plank','core',2),R('Heel Taps','core',2),R('Leg Raises','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 DB Chest Supported Row (light)'],triA:[R('Machine Chest Press','compound',3),R('DB Chest Supported Row','compound',3),R('Cable Reverse Tricep Extension','isolation',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Machine Lat Pulldown','compound',3),R('Cable Facepull','isolation',3),R('DB Hammer Curls','isolation',3)],triBNote:'Back to back. Rest after DB Hammer Curls.',core:[R('Plank Hold','core',2),R('Side Plank Hip Dips','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Single Leg Deadlift (light)'],triA:[R('DB Bulgarian Split Squat','compound',3),R('DB Glute Based Step Ups','compound',3),R('DB Single Leg Deadlift','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Single Leg Hip Thrust','compound',3),R('DB Single Leg Glute Bridge','isolation',3),R('Machine Lying Hamstring Curl','isolation',3)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',core:[R('Side Plank Hip Dips','core',2),R('Leg Raises','core',2),R('Heel Taps','core',2)]}
    ]
      },
      intermediate:{
        p1:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Incline Push Ups'],triA:[R('Machine Chest Press','compound',3),R('DB Chest Supported Row','compound',3),R('Cable Facepull','isolation',3)],triANote:'Back to back. Rest after Cable Facepull.',triB:[R('Machine Lat Pulldown','compound',3),R('DB Reverse Fly','isolation',3),R('Cable Bicep Curl','isolation',3)],triBNote:'Back to back. Rest after Cable Bicep Curl.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Side Plank','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Glute Based Step Ups (light)'],triA:[R('DB Bulgarian Split Squat','compound',3),R('DB Reverse Lunges','compound',3),R('DB Glute Based Step Ups','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Single Leg Hip Thrust','compound',3),R('DB Single Leg Deadlift','compound',3),R('Machine Lying Hamstring Curl','isolation',3)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',core:[R('Side Plank','core',2),R('Heel Taps','core',2),R('Leg Raises','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 DB Chest Supported Row (light)'],triA:[R('Machine Chest Press','compound',3),R('DB Chest Supported Row','compound',3),R('Cable Reverse Tricep Extension','isolation',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Machine Lat Pulldown','compound',3),R('Cable Facepull','isolation',3),R('DB Hammer Curls','isolation',3)],triBNote:'Back to back. Rest after DB Hammer Curls.',core:[R('Plank Hold','core',2),R('Side Plank Hip Dips','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Single Leg Deadlift (light)'],triA:[R('DB Bulgarian Split Squat','compound',3),R('DB Glute Based Step Ups','compound',3),R('DB Single Leg Deadlift','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Single Leg Hip Thrust','compound',3),R('DB Single Leg Glute Bridge','isolation',3),R('Machine Lying Hamstring Curl','isolation',3)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',core:[R('Side Plank Hip Dips','core',2),R('Leg Raises','core',2),R('Heel Taps','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 DB Chest Supported Row (light)'],triA:[R('DB Bench Press','compound',3),R('DB Chest Supported Row','compound',3),R('Cable Straight Arm Pulldown','isolation',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Machine Lat Pulldown','compound',3),R('Cable Facepull','isolation',3),R('DB Upright Row','isolation',3)],triBNote:'Back to back. Rest after DB Upright Row.',core:[R('Plank Hold','core',2),R('Side Plank Hip Dips','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Single Leg Deadlift (light)'],triA:[R('DB Bulgarian Split Squat','compound',3),R('DB Single Leg Deadlift','compound',3),R('DB Glute Based Step Ups','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Hip Thrust','compound',3),R('DB Single Leg Hip Thrust','compound',3),R('DB Single Leg Glute Bridge','isolation',3)],triBNote:'Back to back. Rest after DB Single Leg Glute Bridge.',core:[R('Side Plank Hip Dips','core',2),R('Hollow Hold','core',2),R('Leg Raises','core',2)]}
    ]
      },
      advanced:{
        p1:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Incline Push Ups'],triA:[R('Machine Chest Press','compound',4),R('DB Chest Supported Row','compound',4),R('Cable Facepull','isolation',4)],triANote:'Back to back. Rest after Cable Facepull.',triB:[R('Machine Lat Pulldown','compound',4),R('DB Reverse Fly','isolation',4),R('Cable Bicep Curl','isolation',4)],triBNote:'Back to back. Rest after Cable Bicep Curl.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Side Plank','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Glute Based Step Ups (light)'],triA:[R('DB Bulgarian Split Squat','compound',4),R('DB Reverse Lunges','compound',4),R('DB Glute Based Step Ups','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Single Leg Hip Thrust','compound',4),R('DB Single Leg Deadlift','compound',4),R('Machine Lying Hamstring Curl','isolation',4)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',core:[R('Side Plank','core',2),R('Heel Taps','core',2),R('Leg Raises','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 DB Chest Supported Row (light)'],triA:[R('Machine Chest Press','compound',4),R('DB Chest Supported Row','compound',4),R('Cable Reverse Tricep Extension','isolation',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('Machine Lat Pulldown','compound',4),R('Cable Facepull','isolation',4),R('DB Hammer Curls','isolation',4)],triBNote:'Back to back. Rest after DB Hammer Curls.',core:[R('Plank Hold','core',2),R('Side Plank Hip Dips','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Single Leg Deadlift (light)'],triA:[R('DB Bulgarian Split Squat','compound',4),R('DB Glute Based Step Ups','compound',4),R('DB Single Leg Deadlift','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Single Leg Hip Thrust','compound',4),R('DB Single Leg Glute Bridge','isolation',4),R('Machine Lying Hamstring Curl','isolation',4)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',core:[R('Side Plank Hip Dips','core',2),R('Leg Raises','core',2),R('Heel Taps','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 DB Chest Supported Row (light)'],triA:[R('DB Bench Press','compound',4),R('DB Chest Supported Row','compound',4),R('Cable Straight Arm Pulldown','isolation',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('Machine Lat Pulldown','compound',4),R('Cable Facepull','isolation',4),R('DB Upright Row','isolation',4)],triBNote:'Back to back. Rest after DB Upright Row.',core:[R('Hollow Hold','core',2),R('Side Plank Hip Dips','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Single Leg Deadlift (light)'],triA:[R('DB Bulgarian Split Squat','compound',5),R('DB Single Leg Deadlift','compound',4),R('DB Glute Based Step Ups','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Hip Thrust','compound',5),R('DB Single Leg Hip Thrust','compound',4),R('DB Single Leg Glute Bridge','isolation',4)],triBNote:'Back to back. Rest after DB Single Leg Glute Bridge.',core:[R('Hollow Hold','core',2),R('Side Plank Hip Dips','core',2),R('Leg Raises','core',2)]}
    ]
      }
    }
  },
  gym_3:{
    loss:{
    beginner:{
      p1:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 Incline Push Ups','10 Machine Chest Press (light)'],
       triA:[R('Machine Chest Press','compound',2),R('Machine Chest Fly','isolation',2),R('Push Ups','compound',2)],triANote:'Back to back. Rest after Push Ups.',
       triB:[R('Machine Shoulder Press','compound',2),R('DB Lateral Raise','isolation',2),R('Overhead Extension','isolation',2)],triBNote:'Back to back. Rest after Overhead Extension.',
       core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 2 — Pull',warmup:['10 DB External Rotations','10 Machine Lat Pulldown (light)','10 DB Reverse Fly (light)'],
       triA:[R('Machine Lat Pulldown','compound',2),R('DB Bent Over Row','compound',2),R('DB Reverse Fly','isolation',2)],triANote:'Back to back. Rest after DB Reverse Fly.',
       triB:[R('Cable Bicep Curl','isolation',2),R('DB Hammer Curls','isolation',2),R('DB Alt Bicep Curl','isolation',2)],triBNote:'Back to back. Rest after DB Alt Bicep Curl.',
       core:[R('Bicycle Crunches','core',2),R('Flutter Kicks','core',2),R('Side Plank','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Machine Leg Press (light)'],
       triA:[R('Machine Leg Press','compound',2),R('DB Alt Lunges','compound',2),R('DB Sumo Deadlift','compound',2)],triANote:'Back to back. Rest after DB Sumo Deadlift.',
       triB:[R('DB Hip Thrust','compound',2),R('Machine Leg Extension','isolation',2),R('Machine Lying Hamstring Curl','isolation',2)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',
       core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Plank Taps','core',2)]}
    ],
      p2:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 Incline Push Ups','10 Machine Chest Press (light)'],
       triA:[R('Machine Chest Press','compound',3),R('Machine Chest Fly','isolation',3),R('Push Ups','compound',3)],triANote:'Back to back. Rest after Push Ups.',
       triB:[R('Machine Shoulder Press','compound',3),R('Cable Single Arm Lateral Raise','isolation',3),R('DB Front Raise','isolation',3)],triBNote:'Back to back. Rest after DB Front Raise.',
       core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 2 — Pull',warmup:['10 DB External Rotations','10 Machine Lat Pulldown (light)','10 DB Reverse Fly (light)'],
       triA:[R('Machine Lat Pulldown','compound',3),R('DB Bent Over Row','compound',3),R('DB Reverse Fly','isolation',3)],triANote:'Back to back. Rest after DB Reverse Fly.',
       triB:[R('Cable Bicep Curl','isolation',3),R('DB Hammer Curls','isolation',3),R('DB Alt Bicep Curl','isolation',3)],triBNote:'Back to back. Rest after DB Alt Bicep Curl.',
       core:[R('Bicycle Crunches','core',2),R('Flutter Kicks','core',2),R('Side Plank','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Machine Leg Press (light)'],
       triA:[R('Machine Leg Press','compound',3),R('DB Alt Lunges','compound',3),R('DB Sumo Deadlift','compound',3)],triANote:'Back to back. Rest after DB Sumo Deadlift.',
       triB:[R('DB Hip Thrust','compound',3),R('Machine Leg Extension','isolation',3),R('Machine Lying Hamstring Curl','isolation',3)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',
       core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Plank Taps','core',2)]}
    ],
      p3:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 DB Bench Press (light)','10 DB Lateral Raise'],
       triA:[R('BB Bench Press','compound',3),R('DB Incline Press','compound',3),R('Dips','compound',3)],triANote:'Back to back. Rest after Dips.',
       triB:[R('DB Seated Shoulder Press','compound',3),R('DB Lateral Raise','isolation',3),R('DB Push Press','compound',3)],triBNote:'Back to back. Rest after DB Push Press.',
       core:[R('Bicycle Crunches','core',2),R('Plank Hold','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull',warmup:['10 DB External Rotations','10 DB Single Arm Row (light)','10 DB Reverse Fly (light)'],
       triA:[R('BB Bent Over Row','compound',3),R('DB Single Arm Row','compound',3),R('DB Reverse Fly','isolation',3)],triANote:'Back to back. Rest after DB Reverse Fly.',
       triB:[R('DB Renegade Row','compound',3),R('DB Bicep Curls','isolation',3),R('DB Hammer Curls','isolation',3)],triBNote:'Back to back. Rest after DB Hammer Curls.',
       core:[R('Russian Twists','core',2),R('Flutter Kicks','core',2),R('Hollow Hold','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Reverse Lunges'],
       triA:[R('DB Goblet Squat','compound',3),R('DB Bulgarian Split Squat','compound',3),R('DB Sumo Deadlift','compound',3)],triANote:'Back to back. Rest after DB Sumo Deadlift.',
       triB:[R('BB Romanian Deadlift','compound',3),R('DB Single Leg Deadlift','compound',3),R('DB Hip Thrust','compound',3)],triBNote:'Back to back. Rest after DB Hip Thrust.',
       core:[R('Leg Raises','core',2),R('Russian Twists','core',2),R('Side Plank Hip Dips','core',2)]}
    ],
    },
    intermediate:{
      p1:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 DB Bench Press (light)','10 DB Lateral Raise'],
       triA:[R('BB Bench Press','compound',3),R('DB Incline Press','compound',3),R('Dips','compound',3)],triANote:'Back to back. Rest after Dips.',
       triB:[R('DB Seated Shoulder Press','compound',3),R('DB Lateral Raise','isolation',3),R('DB Push Press','compound',3)],triBNote:'Back to back. Rest after DB Push Press.',
       core:[R('Bicycle Crunches','core',2),R('Plank Hold','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull',warmup:['10 DB External Rotations','10 DB Single Arm Row (light)','10 DB Reverse Fly (light)'],
       triA:[R('BB Bent Over Row','compound',3),R('DB Single Arm Row','compound',3),R('Cable Facepull','isolation',3)],triANote:'Back to back. Rest after Cable Facepull.',
       triB:[R('Cable Bicep Curl','isolation',3),R('DB Hammer Curls','isolation',3),R('DB Alt Bicep Curl','isolation',3)],triBNote:'Back to back. Rest after DB Alt Bicep Curl.',
       core:[R('Russian Twists','core',2),R('Flutter Kicks','core',2),R('Hollow Hold','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Reverse Lunges'],
       triA:[R('BB Back Squat','compound',3),R('DB Reverse Lunges','compound',3),R('DB Sumo Deadlift','compound',3)],triANote:'Back to back. Rest after DB Sumo Deadlift.',
       triB:[R('BB Romanian Deadlift','compound',3),R('DB Single Leg Deadlift','compound',3),R('DB Hip Thrust','compound',3)],triBNote:'Back to back. Rest after DB Hip Thrust.',
       core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank Hip Dips','core',2)]}
    ],
      p2:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 DB Bench Press (light)','10 DB Lateral Raise'],
       triA:[R('BB Bench Press','compound',3),R('DB Incline Fly','isolation',3),R('Dips','compound',3)],triANote:'Back to back. Rest after Dips.',
       triB:[R('DB Seated Shoulder Press','compound',3),R('Cable Single Arm Lateral Raise','isolation',3),R('DB Push Press','compound',3)],triBNote:'Back to back. Rest after DB Push Press.',
       core:[R('Bicycle Crunches','core',2),R('Plank Hold','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull',warmup:['10 DB External Rotations','10 Cable Single Arm Row (light)','10 DB Reverse Fly (light)'],
       triA:[R('BB Bent Over Row','compound',3),R('Cable Single Arm Row','compound',3),R('DB Reverse Fly','isolation',3)],triANote:'Back to back. Rest after DB Reverse Fly.',
       triB:[R('DB Renegade Row','compound',3),R('Cable Bicep Curl','isolation',3),R('DB Hammer Curls','isolation',3)],triBNote:'Back to back. Rest after DB Hammer Curls.',
       core:[R('Russian Twists','core',2),R('Flutter Kicks','core',2),R('Hollow Hold','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Reverse Lunges'],
       triA:[R('BB Back Squat','compound',3),R('DB Bulgarian Split Squat','compound',3),R('DB Sumo Deadlift','compound',3)],triANote:'Back to back. Rest after DB Sumo Deadlift.',
       triB:[R('BB Romanian Deadlift','compound',3),R('DB Single Leg Deadlift','compound',3),R('DB Hip Thrust','compound',3)],triBNote:'Back to back. Rest after DB Hip Thrust.',
       core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank Hip Dips','core',2)]}
    ],
      p3:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 DB Bench Press (light)','10 BB Military Press (light)'],
       triA:[R('BB Bench Press','compound',4),R('BB Incline Bench Press','compound',3),R('DB Chest Fly','isolation',3)],triANote:'Back to back. Rest after DB Chest Fly.',
       triB:[R('DB Seated Shoulder Press','compound',3),R('DB Lateral Raise','isolation',3),R('Cable Tricep Rope Extension','isolation',3)],triBNote:'Back to back. Rest after Cable Tricep Rope Extension.',
       core:[R('Hollow Rocks','core',2),R('DB Plank Pull Through','core',2),R('Walking Plank','core',2)]},
      {name:'Day 2 — Pull',warmup:['10 DB External Rotations','10 BB Bent Over Row (light)','10 DB Reverse Fly (light)'],
       triA:[R('BB Bent Over Row','compound',4),R('DB Single Arm Gorilla Row','compound',3),R('DB Chest Supported Row','compound',3)],triANote:'Back to back. Rest after DB Chest Supported Row.',
       triB:[R('DB Renegade Row','compound',3),R('DB Bicep Curls','isolation',3),R('DB Concentrated Curl','isolation',3)],triBNote:'Back to back. Rest after DB Concentrated Curl.',
       core:[R('Hollow Hold','core',2),R('Leg Raises','core',2),R('Russian Twists','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 BB Good Mornings (light)','10 DB Bulgarian Split Squat (light)'],
       triA:[R('BB Back Squat','compound',4),R('BB Front Squat','compound',3),R('DB Bulgarian Split Squat','compound',3)],triANote:'Back to back. Rest after DB Bulgarian Split Squat.',
       triB:[R('BB Romanian Deadlift','compound',4),R('BB Sumo Deadlift','compound',3),R('BB Hip Thrust','compound',4)],triBNote:'Back to back. Rest after BB Hip Thrust.',
       core:[R('Hollow Hold','core',2),R('Leg Raises','core',2),R('Side Plank Hip Dips','core',2)]}
    ],
    },
    advanced:{
      p1:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 DB Bench Press (light)','10 BB Military Press (light)'],
       triA:[R('BB Bench Press','compound',3),R('DB Incline Press','compound',3),R('Dips','compound',3)],triANote:'Back to back. Rest after Dips.',
       triB:[R('BB Military Press','compound',3),R('DB Lateral Raise','isolation',3),R('DB Skull Crushers','isolation',3)],triBNote:'Back to back. Rest after DB Skull Crushers.',
       core:[R('Hollow Rocks','core',2),R('DB Plank Pull Through','core',2),R('Walking Plank','core',2)]},
      {name:'Day 2 — Pull',warmup:['10 DB External Rotations','10 BB Bent Over Row (light)','10 DB Reverse Fly (light)'],
       triA:[R('BB Bent Over Row','compound',3),R('DB Single Arm Gorilla Row','compound',3),R('Cable Straight Arm Pulldown','isolation',3)],triANote:'Back to back. Rest after Cable Straight Arm Pulldown.',
       triB:[R('DB Renegade Row w/Push Up','compound',3),R('DB Single Arm Preacher Curl','isolation',3),R('BB Curl','isolation',3)],triBNote:'Back to back. Rest after BB Curl.',
       core:[R('Hollow Hold','core',2),R('Leg Raises','core',2),R('Russian Twists','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 BB Good Mornings (light)','10 DB Bulgarian Split Squat (light)'],
       triA:[R('BB Back Squat','compound',3),R('BB Front Squat','compound',3),R('DB Bulgarian Split Squat','compound',3)],triANote:'Back to back. Rest after DB Bulgarian Split Squat.',
       triB:[R('BB Romanian Deadlift','compound',3),R('BB Sumo Deadlift','compound',3),R('BB Hip Thrust','compound',3)],triBNote:'Back to back. Rest after BB Hip Thrust.',
       core:[R('Leg Raises','core',2),R('Side Plank Hip Dips','core',2),R('Hollow Hold','core',2)]}
    ],
      p2:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 DB Bench Press (light)','10 BB Military Press (light)'],
       triA:[R('BB Bench Press','compound',4),R('DB Incline Press','compound',4),R('DB Chest Fly','isolation',4)],triANote:'Back to back. Rest after DB Chest Fly.',
       triB:[R('BB Military Press','compound',4),R('DB Lateral Raise','isolation',4),R('DB Skull Crushers','isolation',4)],triBNote:'Back to back. Rest after DB Skull Crushers.',
       core:[R('Hollow Rocks','core',2),R('DB Plank Pull Through','core',2),R('Walking Plank','core',2)]},
      {name:'Day 2 — Pull',warmup:['10 DB External Rotations','10 BB Bent Over Row (light)','10 DB Reverse Fly (light)'],
       triA:[R('BB Bent Over Row','compound',4),R('DB Single Arm Gorilla Row','compound',4),R('Cable Straight Arm Pulldown','isolation',4)],triANote:'Back to back. Rest after Cable Straight Arm Pulldown.',
       triB:[R('DB Renegade Row w/Push Up','compound',4),R('DB Single Arm Preacher Curl','isolation',4),R('BB Curl','isolation',4)],triBNote:'Back to back. Rest after BB Curl.',
       core:[R('Hollow Hold','core',2),R('Leg Raises','core',2),R('Russian Twists','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 BB Good Mornings (light)','10 DB Bulgarian Split Squat (light)'],
       triA:[R('BB Back Squat','compound',4),R('BB Front Squat','compound',4),R('DB Bulgarian Split Squat','compound',4)],triANote:'Back to back. Rest after DB Bulgarian Split Squat.',
       triB:[R('BB Romanian Deadlift','compound',4),R('BB Sumo Deadlift','compound',4),R('BB Hip Thrust','compound',4)],triBNote:'Back to back. Rest after BB Hip Thrust.',
       core:[R('Leg Raises','core',2),R('Side Plank Hip Dips','core',2),R('Hollow Hold','core',2)]}
    ],
      p3:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 BB Bench Press (light)','10 BB Military Press (light)'],
       triA:[R('BB Bench Press','compound',5),R('BB Incline Bench Press','compound',4),R('DB Incline Fly','isolation',4)],triANote:'Back to back. Rest after DB Incline Fly.',
       triB:[R('BB Military Press','compound',4),R('DB Lateral Raise','isolation',4),R('BB Push Press','compound',4)],triBNote:'Back to back. Rest after BB Push Press.',
       core:[R('Hollow Rocks','core',2),R('Walking Plank','core',2),R('DB Plank Pull Through','core',2)]},
      {name:'Day 2 — Pull',warmup:['10 DB External Rotations','10 BB Bent Over Row (light)','10 DB Reverse Fly (light)'],
       triA:[R('BB Bent Over Row','compound',5),R('DB Single Arm Gorilla Row','compound',4),R('Cable Straight Arm Pulldown','isolation',4)],triANote:'Back to back. Rest after Cable Straight Arm Pulldown.',
       triB:[R('DB Renegade Row w/Push Up','compound',4),R('DB Concentrated Curl','isolation',4),R('BB Curl','isolation',4)],triBNote:'Back to back. Rest after BB Curl.',
       core:[R('Hollow Hold','core',2),R('Leg Raises','core',2),R('Hollow Rocks','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 BB Good Mornings','10 BB Romanian Deadlift (light)'],
       triA:[R('BB Back Squat','compound',5),R('BB Front Squat','compound',4),R('DB Bulgarian Split Squat','compound',4)],triANote:'Back to back. Rest after DB Bulgarian Split Squat.',
       triB:[R('BB Romanian Deadlift','compound',5),R('BB Sumo Deadlift','compound',4),R('BB Hip Thrust','compound',5)],triBNote:'Back to back. Rest after BB Hip Thrust.',
       core:[R('Leg Raises','core',2),R('Side Plank Hip Dips','core',2),R('Hollow Rocks','core',2)]}
    ],
    },
  },
    muscle:{
      beginner:{
        p1:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 Incline Push Ups','10 Machine Chest Press (light)'],triA:[R('Machine Chest Press','compound',2),R('Machine Chest Fly','isolation',2),R('DB Lateral Raise','isolation',2)],triANote:'Back to back. Rest after DB Lateral Raise.',triB:[R('Push Ups','compound',2),R('Cable Tricep Rope Extension','isolation',2),R('DB External Rotations','isolation',2)],triBNote:'Back to back. Rest after last exercise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 Band Pull Apart','10 Machine Lat Pulldown (light)'],triA:[R('Machine Lat Pulldown','compound',2),R('DB Reverse Fly','isolation',2),R('Cable Bicep Curl','isolation',2)],triANote:'Back to back. Rest after DB Reverse Fly.',triB:[R('Machine Row','compound',2),R('DB External Rotations','isolation',2),R('DB Reverse Fly','isolation',2)],triBNote:'Back to back. Rest after Machine Row.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Goblet Squat (light)'],triA:[R('DB Goblet Squat','compound',2),R('Machine Leg Extension','isolation',2),R('DB Reverse Lunges','compound',2)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Hip Thrust','compound',2),R('Machine Lying Hamstring Curl','isolation',2),R('DB Glute Based Step Ups','compound',2)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 Incline Push Ups','10 Cable Facepull (light)'],triA:[R('BB Bench Press','compound',3),R('Machine Chest Fly','isolation',3),R('DB Lateral Raise','isolation',3)],triANote:'Back to back. Rest after DB Lateral Raise.',triB:[R('BB Military Press','compound',3),R('Cable Tricep Rope Extension','isolation',3),R('Incline Push Ups','compound',3)],triBNote:'Back to back. Rest after last exercise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Band Pull Apart'],triA:[R('BB Bent Over Row','compound',3),R('Machine Lat Pulldown','compound',3),R('DB Reverse Fly','isolation',3)],triANote:'Back to back. Rest after DB Reverse Fly.',triB:[R('Cable Bicep Curl','isolation',3),R('DB External Rotations','isolation',3),R('Machine Row','compound',3)],triBNote:'Back to back. Rest after Machine Row.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Romanian Deadlift (light)'],triA:[R('BB Back Squat','compound',3),R('Machine Leg Extension','isolation',3),R('DB Reverse Lunges','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('BB Romanian Deadlift','compound',3),R('BB Hip Thrust','compound',3),R('Machine Lying Hamstring Curl','isolation',3)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 Incline Push Ups','10 Cable Facepull (light)'],triA:[R('BB Bench Press','compound',3),R('Machine Chest Fly','isolation',3),R('DB Lateral Raise','isolation',3)],triANote:'Back to back. Rest after DB Lateral Raise.',triB:[R('BB Military Press','compound',3),R('Cable Tricep Rope Extension','isolation',3),R('Incline Push Ups','compound',3)],triBNote:'Back to back. Rest after last exercise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Band Pull Apart'],triA:[R('BB Bent Over Row','compound',3),R('Machine Lat Pulldown','compound',3),R('DB Reverse Fly','isolation',3)],triANote:'Back to back. Rest after DB Reverse Fly.',triB:[R('Cable Bicep Curl','isolation',3),R('DB External Rotations','isolation',3),R('Machine Row','compound',3)],triBNote:'Back to back. Rest after Machine Row.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Romanian Deadlift (light)'],triA:[R('BB Back Squat','compound',3),R('Machine Leg Extension','isolation',3),R('DB Reverse Lunges','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('BB Romanian Deadlift','compound',3),R('BB Hip Thrust','compound',3),R('Machine Lying Hamstring Curl','isolation',3)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ]
      },
      intermediate:{
        p1:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 Incline Push Ups','10 Cable Facepull (light)'],triA:[R('BB Bench Press','compound',3),R('Machine Chest Fly','isolation',3),R('DB Lateral Raise','isolation',3)],triANote:'Back to back. Rest after DB Lateral Raise.',triB:[R('BB Military Press','compound',3),R('Cable Tricep Rope Extension','isolation',3),R('Incline Push Ups','compound',3)],triBNote:'Back to back. Rest after last exercise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Band Pull Apart'],triA:[R('BB Bent Over Row','compound',3),R('Machine Lat Pulldown','compound',3),R('DB Reverse Fly','isolation',3)],triANote:'Back to back. Rest after DB Reverse Fly.',triB:[R('Cable Bicep Curl','isolation',3),R('DB External Rotations','isolation',3),R('Machine Row','compound',3)],triBNote:'Back to back. Rest after Machine Row.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Romanian Deadlift (light)'],triA:[R('BB Back Squat','compound',3),R('Machine Leg Extension','isolation',3),R('DB Reverse Lunges','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('BB Romanian Deadlift','compound',3),R('BB Hip Thrust','compound',3),R('Machine Lying Hamstring Curl','isolation',3)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 Incline Push Ups','10 Cable Facepull (light)'],triA:[R('BB Bench Press','compound',3),R('Machine Chest Fly','isolation',3),R('DB Lateral Raise','isolation',3)],triANote:'Back to back. Rest after DB Lateral Raise.',triB:[R('BB Military Press','compound',3),R('Cable Tricep Rope Extension','isolation',3),R('Incline Push Ups','compound',3)],triBNote:'Back to back. Rest after last exercise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Band Pull Apart'],triA:[R('BB Bent Over Row','compound',3),R('Machine Lat Pulldown','compound',3),R('DB Reverse Fly','isolation',3)],triANote:'Back to back. Rest after DB Reverse Fly.',triB:[R('Cable Bicep Curl','isolation',3),R('DB External Rotations','isolation',3),R('Machine Row','compound',3)],triBNote:'Back to back. Rest after Machine Row.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Romanian Deadlift (light)'],triA:[R('BB Back Squat','compound',3),R('Machine Leg Extension','isolation',3),R('DB Reverse Lunges','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('BB Romanian Deadlift','compound',3),R('BB Hip Thrust','compound',3),R('Machine Lying Hamstring Curl','isolation',3)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 Incline Push Ups','10 Cable Facepull (light)'],triA:[R('BB Bench Press','compound',3),R('Machine Chest Fly','isolation',3),R('DB Lateral Raise','isolation',3)],triANote:'Back to back. Rest after DB Lateral Raise.',triB:[R('BB Military Press','compound',3),R('Cable Tricep Rope Extension','isolation',3),R('Incline Push Ups','compound',3)],triBNote:'Back to back. Rest after last exercise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Band Pull Apart'],triA:[R('BB Bent Over Row','compound',3),R('Machine Lat Pulldown','compound',3),R('DB Reverse Fly','isolation',3)],triANote:'Back to back. Rest after DB Reverse Fly.',triB:[R('Cable Bicep Curl','isolation',3),R('DB External Rotations','isolation',3),R('Machine Row','compound',3)],triBNote:'Back to back. Rest after Machine Row.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Romanian Deadlift (light)'],triA:[R('BB Back Squat','compound',3),R('Machine Leg Extension','isolation',3),R('DB Reverse Lunges','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('BB Romanian Deadlift','compound',3),R('BB Hip Thrust','compound',3),R('Machine Lying Hamstring Curl','isolation',3)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ]
      },
      advanced:{
        p1:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 Incline Push Ups','10 Cable Facepull (light)'],triA:[R('BB Bench Press','compound',4),R('Machine Chest Fly','isolation',4),R('DB Lateral Raise','isolation',4)],triANote:'Back to back. Rest after DB Lateral Raise.',triB:[R('BB Military Press','compound',4),R('Cable Tricep Rope Extension','isolation',4),R('Incline Push Ups','compound',4)],triBNote:'Back to back. Rest after last exercise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Band Pull Apart'],triA:[R('BB Bent Over Row','compound',4),R('Machine Lat Pulldown','compound',4),R('DB Reverse Fly','isolation',4)],triANote:'Back to back. Rest after DB Reverse Fly.',triB:[R('Cable Bicep Curl','isolation',4),R('DB External Rotations','isolation',4),R('Machine Row','compound',4)],triBNote:'Back to back. Rest after Machine Row.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Romanian Deadlift (light)'],triA:[R('BB Back Squat','compound',4),R('Machine Leg Extension','isolation',4),R('DB Reverse Lunges','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('BB Romanian Deadlift','compound',4),R('BB Hip Thrust','compound',4),R('Machine Lying Hamstring Curl','isolation',4)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 Incline Push Ups','10 Cable Facepull (light)'],triA:[R('BB Bench Press','compound',4),R('Machine Chest Fly','isolation',4),R('DB Lateral Raise','isolation',4)],triANote:'Back to back. Rest after DB Lateral Raise.',triB:[R('BB Military Press','compound',4),R('Cable Tricep Rope Extension','isolation',4),R('Incline Push Ups','compound',4)],triBNote:'Back to back. Rest after last exercise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Band Pull Apart'],triA:[R('BB Bent Over Row','compound',4),R('Machine Lat Pulldown','compound',4),R('DB Reverse Fly','isolation',4)],triANote:'Back to back. Rest after DB Reverse Fly.',triB:[R('Cable Bicep Curl','isolation',4),R('DB External Rotations','isolation',4),R('Machine Row','compound',4)],triBNote:'Back to back. Rest after Machine Row.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Romanian Deadlift (light)'],triA:[R('BB Back Squat','compound',4),R('Machine Leg Extension','isolation',4),R('DB Reverse Lunges','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('BB Romanian Deadlift','compound',4),R('BB Hip Thrust','compound',4),R('Machine Lying Hamstring Curl','isolation',4)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 Incline Push Ups','10 Cable Facepull (light)'],triA:[R('BB Bench Press','compound',5),R('Machine Chest Fly','isolation',4),R('DB Lateral Raise','isolation',4)],triANote:'Back to back. Rest after DB Lateral Raise.',triB:[R('BB Military Press','compound',4),R('Cable Tricep Rope Extension','isolation',4),R('Incline Push Ups','compound',4)],triBNote:'Back to back. Rest after last exercise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Band Pull Apart'],triA:[R('BB Bent Over Row','compound',5),R('Machine Lat Pulldown','compound',4),R('DB Reverse Fly','isolation',4)],triANote:'Back to back. Rest after DB Reverse Fly.',triB:[R('Cable Bicep Curl','isolation',4),R('DB External Rotations','isolation',4),R('Machine Row','compound',4)],triBNote:'Back to back. Rest after Machine Row.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Romanian Deadlift (light)'],triA:[R('BB Back Squat','compound',5),R('Machine Leg Extension','isolation',4),R('DB Reverse Lunges','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('BB Romanian Deadlift','compound',4),R('BB Hip Thrust','compound',4),R('Machine Lying Hamstring Curl','isolation',4)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ]
      }
    },
    health:{
      beginner:{
        p1:[
      {name:'Day 1 — Push & Stability',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Incline Push Ups'],triA:[R('Machine Chest Press','compound',2),R('Cable Facepull','isolation',2),R('DB Lateral Raise','isolation',2)],triANote:'Back to back. Rest after Cable Facepull.',triB:[R('Push Ups','compound',2),R('DB External Rotations','isolation',2),R('Machine Chest Fly','isolation',2)],triBNote:'Back to back. Rest after Machine Chest Fly.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Band Pull Apart'],triA:[R('Machine Lat Pulldown','compound',2),R('DB Chest Supported Row','compound',2),R('Cable Facepull','isolation',2)],triANote:'Back to back. Rest after Cable Facepull.',triB:[R('DB Reverse Fly','isolation',2),R('DB External Rotations','isolation',2),R('Cable Bicep Curl','isolation',2)],triBNote:'Back to back. Rest after Cable Bicep Curl.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Glute Based Step Ups (light)'],triA:[R('Machine Leg Press','compound',2),R('DB Glute Based Step Ups','compound',2),R('DB Reverse Lunges','compound',2)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Hip Thrust','compound',2),R('Machine Lying Hamstring Curl','isolation',2),R('Machine Leg Extension','isolation',2)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Push & Stability',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Incline Push Ups'],triA:[R('Machine Chest Press','compound',3),R('DB Chest Supported Row','compound',3),R('Cable Facepull','isolation',3)],triANote:'Back to back. Rest after Cable Facepull.',triB:[R('DB Lateral Raise','isolation',3),R('DB External Rotations','isolation',3),R('Machine Chest Fly','isolation',3)],triBNote:'Back to back. Rest after Machine Chest Fly.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Band Pull Apart'],triA:[R('Machine Lat Pulldown','compound',3),R('DB Chest Supported Row','compound',3),R('Cable Facepull','isolation',3)],triANote:'Back to back. Rest after Cable Facepull.',triB:[R('DB Reverse Fly','isolation',3),R('DB External Rotations','isolation',3),R('Cable Bicep Curl','isolation',3)],triBNote:'Back to back. Rest after Cable Bicep Curl.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Glute Based Step Ups (light)'],triA:[R('DB Bulgarian Split Squat','compound',3),R('DB Glute Based Step Ups','compound',3),R('DB Reverse Lunges','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Single Leg Hip Thrust','compound',3),R('DB Single Leg Deadlift','compound',3),R('Machine Lying Hamstring Curl','isolation',3)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Push & Stability',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Incline Push Ups'],triA:[R('Machine Chest Press','compound',3),R('DB Chest Supported Row','compound',3),R('Cable Facepull','isolation',3)],triANote:'Back to back. Rest after Cable Facepull.',triB:[R('DB Lateral Raise','isolation',3),R('DB External Rotations','isolation',3),R('Machine Chest Fly','isolation',3)],triBNote:'Back to back. Rest after Machine Chest Fly.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Band Pull Apart'],triA:[R('Machine Lat Pulldown','compound',3),R('DB Chest Supported Row','compound',3),R('Cable Facepull','isolation',3)],triANote:'Back to back. Rest after Cable Facepull.',triB:[R('DB Reverse Fly','isolation',3),R('DB External Rotations','isolation',3),R('Cable Bicep Curl','isolation',3)],triBNote:'Back to back. Rest after Cable Bicep Curl.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Glute Based Step Ups (light)'],triA:[R('DB Bulgarian Split Squat','compound',3),R('DB Glute Based Step Ups','compound',3),R('DB Reverse Lunges','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Single Leg Hip Thrust','compound',3),R('DB Single Leg Deadlift','compound',3),R('Machine Lying Hamstring Curl','isolation',3)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ]
      },
      intermediate:{
        p1:[
      {name:'Day 1 — Push & Stability',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Incline Push Ups'],triA:[R('Machine Chest Press','compound',3),R('DB Chest Supported Row','compound',3),R('Cable Facepull','isolation',3)],triANote:'Back to back. Rest after Cable Facepull.',triB:[R('DB Lateral Raise','isolation',3),R('DB External Rotations','isolation',3),R('Machine Chest Fly','isolation',3)],triBNote:'Back to back. Rest after Machine Chest Fly.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Band Pull Apart'],triA:[R('Machine Lat Pulldown','compound',3),R('DB Chest Supported Row','compound',3),R('Cable Facepull','isolation',3)],triANote:'Back to back. Rest after Cable Facepull.',triB:[R('DB Reverse Fly','isolation',3),R('DB External Rotations','isolation',3),R('Cable Bicep Curl','isolation',3)],triBNote:'Back to back. Rest after Cable Bicep Curl.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Glute Based Step Ups (light)'],triA:[R('DB Bulgarian Split Squat','compound',3),R('DB Glute Based Step Ups','compound',3),R('DB Reverse Lunges','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Single Leg Hip Thrust','compound',3),R('DB Single Leg Deadlift','compound',3),R('Machine Lying Hamstring Curl','isolation',3)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Push & Stability',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Incline Push Ups'],triA:[R('Machine Chest Press','compound',3),R('DB Chest Supported Row','compound',3),R('Cable Facepull','isolation',3)],triANote:'Back to back. Rest after Cable Facepull.',triB:[R('DB Lateral Raise','isolation',3),R('DB External Rotations','isolation',3),R('Machine Chest Fly','isolation',3)],triBNote:'Back to back. Rest after Machine Chest Fly.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Band Pull Apart'],triA:[R('Machine Lat Pulldown','compound',3),R('DB Chest Supported Row','compound',3),R('Cable Facepull','isolation',3)],triANote:'Back to back. Rest after Cable Facepull.',triB:[R('DB Reverse Fly','isolation',3),R('DB External Rotations','isolation',3),R('Cable Bicep Curl','isolation',3)],triBNote:'Back to back. Rest after Cable Bicep Curl.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Glute Based Step Ups (light)'],triA:[R('DB Bulgarian Split Squat','compound',3),R('DB Glute Based Step Ups','compound',3),R('DB Reverse Lunges','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Single Leg Hip Thrust','compound',3),R('DB Single Leg Deadlift','compound',3),R('Machine Lying Hamstring Curl','isolation',3)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Push & Stability',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Incline Push Ups'],triA:[R('Machine Chest Press','compound',3),R('DB Chest Supported Row','compound',3),R('Cable Facepull','isolation',3)],triANote:'Back to back. Rest after Cable Facepull.',triB:[R('DB Lateral Raise','isolation',3),R('DB External Rotations','isolation',3),R('Machine Chest Fly','isolation',3)],triBNote:'Back to back. Rest after Machine Chest Fly.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Band Pull Apart'],triA:[R('Machine Lat Pulldown','compound',3),R('DB Chest Supported Row','compound',3),R('Cable Facepull','isolation',3)],triANote:'Back to back. Rest after Cable Facepull.',triB:[R('DB Reverse Fly','isolation',3),R('DB External Rotations','isolation',3),R('Cable Bicep Curl','isolation',3)],triBNote:'Back to back. Rest after Cable Bicep Curl.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Glute Based Step Ups (light)'],triA:[R('DB Bulgarian Split Squat','compound',3),R('DB Glute Based Step Ups','compound',3),R('DB Reverse Lunges','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Single Leg Hip Thrust','compound',3),R('DB Single Leg Deadlift','compound',3),R('Machine Lying Hamstring Curl','isolation',3)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ]
      },
      advanced:{
        p1:[
      {name:'Day 1 — Push & Stability',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Incline Push Ups'],triA:[R('Machine Chest Press','compound',4),R('DB Chest Supported Row','compound',4),R('Cable Facepull','isolation',4)],triANote:'Back to back. Rest after Cable Facepull.',triB:[R('DB Lateral Raise','isolation',4),R('DB External Rotations','isolation',4),R('Machine Chest Fly','isolation',4)],triBNote:'Back to back. Rest after Machine Chest Fly.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Band Pull Apart'],triA:[R('Machine Lat Pulldown','compound',4),R('DB Chest Supported Row','compound',4),R('Cable Facepull','isolation',4)],triANote:'Back to back. Rest after Cable Facepull.',triB:[R('DB Reverse Fly','isolation',4),R('DB External Rotations','isolation',4),R('Cable Bicep Curl','isolation',4)],triBNote:'Back to back. Rest after Cable Bicep Curl.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Glute Based Step Ups (light)'],triA:[R('DB Bulgarian Split Squat','compound',4),R('DB Glute Based Step Ups','compound',4),R('DB Reverse Lunges','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Single Leg Hip Thrust','compound',4),R('DB Single Leg Deadlift','compound',4),R('Machine Lying Hamstring Curl','isolation',4)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Push & Stability',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Incline Push Ups'],triA:[R('Machine Chest Press','compound',4),R('DB Chest Supported Row','compound',4),R('Cable Facepull','isolation',4)],triANote:'Back to back. Rest after Cable Facepull.',triB:[R('DB Lateral Raise','isolation',4),R('DB External Rotations','isolation',4),R('Machine Chest Fly','isolation',4)],triBNote:'Back to back. Rest after Machine Chest Fly.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Band Pull Apart'],triA:[R('Machine Lat Pulldown','compound',4),R('DB Chest Supported Row','compound',4),R('Cable Facepull','isolation',4)],triANote:'Back to back. Rest after Cable Facepull.',triB:[R('DB Reverse Fly','isolation',4),R('DB External Rotations','isolation',4),R('Cable Bicep Curl','isolation',4)],triBNote:'Back to back. Rest after Cable Bicep Curl.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Glute Based Step Ups (light)'],triA:[R('DB Bulgarian Split Squat','compound',4),R('DB Glute Based Step Ups','compound',4),R('DB Reverse Lunges','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Single Leg Hip Thrust','compound',4),R('DB Single Leg Deadlift','compound',4),R('Machine Lying Hamstring Curl','isolation',4)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Push & Stability',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Incline Push Ups'],triA:[R('Machine Chest Press','compound',5),R('DB Chest Supported Row','compound',4),R('Cable Facepull','isolation',4)],triANote:'Back to back. Rest after Cable Facepull.',triB:[R('DB Lateral Raise','isolation',4),R('DB External Rotations','isolation',4),R('Machine Chest Fly','isolation',4)],triBNote:'Back to back. Rest after Machine Chest Fly.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Band Pull Apart'],triA:[R('Machine Lat Pulldown','compound',5),R('DB Chest Supported Row','compound',4),R('Cable Facepull','isolation',4)],triANote:'Back to back. Rest after Cable Facepull.',triB:[R('DB Reverse Fly','isolation',4),R('DB External Rotations','isolation',4),R('Cable Bicep Curl','isolation',4)],triBNote:'Back to back. Rest after Cable Bicep Curl.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Glute Based Step Ups (light)'],triA:[R('DB Bulgarian Split Squat','compound',5),R('DB Glute Based Step Ups','compound',4),R('DB Reverse Lunges','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Single Leg Hip Thrust','compound',4),R('DB Single Leg Deadlift','compound',4),R('Machine Lying Hamstring Curl','isolation',4)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ]
      }
    }
  },
  gym_4:{
    loss:{
    beginner:{
      p1:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 Incline Push Ups','10 Machine Chest Press (light)'],
       triA:[R('Machine Chest Press','compound',2),R('Machine Chest Fly','isolation',2),R('Push Ups','compound',2)],triANote:'Back to back. Rest after Push Ups.',
       triB:[R('Machine Shoulder Press','compound',2),R('DB Lateral Raise','isolation',2),R('Overhead Extension','isolation',2)],triBNote:'Back to back. Rest after Overhead Extension.',
       core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 2 — Pull',warmup:['10 DB External Rotations','10 Machine Lat Pulldown (light)','10 DB Reverse Fly (light)'],
       triA:[R('Machine Lat Pulldown','compound',2),R('DB Bent Over Row','compound',2),R('DB Reverse Fly','isolation',2)],triANote:'Back to back. Rest after DB Reverse Fly.',
       triB:[R('Cable Bicep Curl','isolation',2),R('DB Hammer Curls','isolation',2),R('DB Alt Bicep Curl','isolation',2)],triBNote:'Back to back. Rest after DB Alt Bicep Curl.',
       core:[R('Bicycle Crunches','core',2),R('Flutter Kicks','core',2),R('Side Plank','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Machine Leg Press (light)'],
       triA:[R('Machine Leg Press','compound',2),R('DB Alt Lunges','compound',2),R('DB Sumo Deadlift','compound',2)],triANote:'Back to back. Rest after DB Sumo Deadlift.',
       triB:[R('DB Hip Thrust','compound',2),R('Machine Leg Extension','isolation',2),R('Machine Lying Hamstring Curl','isolation',2)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',
       core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Plank Taps','core',2)]},
      {name:'Day 4 — Full Body Conditioning',warmup:['5 Walk Outs','10 Bodyweight Squats','20 Mountain Climbers'],
       triA:[R('DB Swings','compound',2),R('DB Goblet Squat','compound',2),R('Push Ups','compound',2)],triANote:'Back to back. Rest after Push Ups.',
       triB:[R('DB Hang Clean & Press','compound',2),R('DB Single Arm Row','compound',2),R('Half Burpees','compound',2)],triBNote:'Back to back. Rest after Half Burpees.',
       core:[R('Plank Jacks','core',2),R('Flutter Kicks','core',2),R('Hollow Hold','core',2)]}
    ],
      p2:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 Incline Push Ups','10 Machine Chest Press (light)'],
       triA:[R('Machine Chest Press','compound',3),R('Machine Chest Fly','isolation',3),R('Push Ups','compound',3)],triANote:'Back to back. Rest after Push Ups.',
       triB:[R('Machine Shoulder Press','compound',3),R('Cable Single Arm Lateral Raise','isolation',3),R('DB Front Raise','isolation',3)],triBNote:'Back to back. Rest after DB Front Raise.',
       core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 2 — Pull',warmup:['10 DB External Rotations','10 Machine Lat Pulldown (light)','10 DB Reverse Fly (light)'],
       triA:[R('Machine Lat Pulldown','compound',3),R('DB Bent Over Row','compound',3),R('DB Reverse Fly','isolation',3)],triANote:'Back to back. Rest after DB Reverse Fly.',
       triB:[R('Cable Bicep Curl','isolation',3),R('DB Hammer Curls','isolation',3),R('DB Alt Bicep Curl','isolation',3)],triBNote:'Back to back. Rest after DB Alt Bicep Curl.',
       core:[R('Bicycle Crunches','core',2),R('Flutter Kicks','core',2),R('Side Plank','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Machine Leg Press (light)'],
       triA:[R('Machine Leg Press','compound',3),R('DB Alt Lunges','compound',3),R('DB Sumo Deadlift','compound',3)],triANote:'Back to back. Rest after DB Sumo Deadlift.',
       triB:[R('DB Hip Thrust','compound',3),R('Machine Leg Extension','isolation',3),R('Machine Lying Hamstring Curl','isolation',3)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',
       core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Plank Taps','core',2)]},
      {name:'Day 4 — Full Body Conditioning',warmup:['5 Walk Outs','10 Bodyweight Squats','20 Mountain Climbers'],
       triA:[R('DB Swings','compound',3),R('DB Goblet Squat','compound',3),R('Push Ups','compound',3)],triANote:'Back to back. Rest after Push Ups.',
       triB:[R('DB Hang Clean & Press','compound',3),R('Burpees','compound',3),R('DB Single Arm Row','compound',3)],triBNote:'Back to back. Rest after DB Single Arm Row.',
       core:[R('Plank Jacks','core',2),R('Flutter Kicks','core',2),R('Hollow Hold','core',2)]}
    ],
      p3:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 DB Bench Press (light)','10 DB Lateral Raise'],
       triA:[R('BB Bench Press','compound',3),R('DB Incline Press','compound',3),R('Dips','compound',3)],triANote:'Back to back. Rest after Dips.',
       triB:[R('DB Seated Shoulder Press','compound',3),R('DB Lateral Raise','isolation',3),R('DB Push Press','compound',3)],triBNote:'Back to back. Rest after DB Push Press.',
       core:[R('Bicycle Crunches','core',2),R('Plank Hold','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull',warmup:['10 DB External Rotations','10 DB Single Arm Row (light)','10 DB Reverse Fly (light)'],
       triA:[R('BB Bent Over Row','compound',3),R('DB Single Arm Row','compound',3),R('DB Reverse Fly','isolation',3)],triANote:'Back to back. Rest after DB Reverse Fly.',
       triB:[R('DB Renegade Row','compound',3),R('DB Bicep Curls','isolation',3),R('DB Hammer Curls','isolation',3)],triBNote:'Back to back. Rest after DB Hammer Curls.',
       core:[R('Russian Twists','core',2),R('Flutter Kicks','core',2),R('Hollow Hold','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Reverse Lunges'],
       triA:[R('DB Goblet Squat','compound',3),R('DB Bulgarian Split Squat','compound',3),R('DB Sumo Deadlift','compound',3)],triANote:'Back to back. Rest after DB Sumo Deadlift.',
       triB:[R('BB Romanian Deadlift','compound',3),R('DB Single Leg Deadlift','compound',3),R('DB Hip Thrust','compound',3)],triBNote:'Back to back. Rest after DB Hip Thrust.',
       core:[R('Leg Raises','core',2),R('Russian Twists','core',2),R('Side Plank Hip Dips','core',2)]},
      {name:'Day 4 — Full Body Conditioning',warmup:['5 Walk Outs','10 Bodyweight Squats','20 Mountain Climbers'],
       triA:[R('DB Hang Snatch','compound',3),R('DB Swings','compound',3),R('Half Burpees','compound',3)],triANote:'Back to back. Rest after Half Burpees.',
       triB:[R('DB Hang Clean & Press','compound',3),R('DB Single Arm Gorilla Row','compound',3),R('Jumping Squat','compound',3)],triBNote:'Back to back. Rest after Jumping Squat.',
       core:[R('Plank Jacks','core',2),R('Flutter Kicks','core',2),R('Hollow Hold','core',2)]}
    ],
    },
    intermediate:{
      p1:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 DB Bench Press (light)','10 DB Lateral Raise'],
       triA:[R('BB Bench Press','compound',3),R('DB Incline Press','compound',3),R('Dips','compound',3)],triANote:'Back to back. Rest after Dips.',
       triB:[R('DB Seated Shoulder Press','compound',3),R('DB Lateral Raise','isolation',3),R('DB Push Press','compound',3)],triBNote:'Back to back. Rest after DB Push Press.',
       core:[R('Bicycle Crunches','core',2),R('Plank Hold','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull',warmup:['10 DB External Rotations','10 DB Single Arm Row (light)','10 DB Reverse Fly (light)'],
       triA:[R('BB Bent Over Row','compound',3),R('DB Single Arm Row','compound',3),R('Cable Facepull','isolation',3)],triANote:'Back to back. Rest after Cable Facepull.',
       triB:[R('Cable Bicep Curl','isolation',3),R('DB Hammer Curls','isolation',3),R('DB Alt Bicep Curl','isolation',3)],triBNote:'Back to back. Rest after DB Alt Bicep Curl.',
       core:[R('Russian Twists','core',2),R('Flutter Kicks','core',2),R('Hollow Hold','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Reverse Lunges'],
       triA:[R('BB Back Squat','compound',3),R('DB Reverse Lunges','compound',3),R('DB Sumo Deadlift','compound',3)],triANote:'Back to back. Rest after DB Sumo Deadlift.',
       triB:[R('BB Romanian Deadlift','compound',3),R('DB Single Leg Deadlift','compound',3),R('DB Hip Thrust','compound',3)],triBNote:'Back to back. Rest after DB Hip Thrust.',
       core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank Hip Dips','core',2)]},
      {name:'Day 4 — Full Body Conditioning',warmup:['5 Walk Outs','10 Bodyweight Squats','20 Mountain Climbers'],
       triA:[R('DB Swings','compound',3),R('DB Goblet Squat','compound',3),R('Half Burpees','compound',3)],triANote:'Back to back. Rest after Half Burpees.',
       triB:[R('DB Hang Clean & Press','compound',3),R('DB Single Arm Row','compound',3),R('Jumping Squat','compound',3)],triBNote:'Back to back. Rest after Jumping Squat.',
       core:[R('Plank Jacks','core',2),R('Flutter Kicks','core',2),R('Hollow Hold','core',2)]}
    ],
      p2:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 DB Bench Press (light)','10 DB Lateral Raise'],
       triA:[R('BB Bench Press','compound',3),R('DB Incline Fly','isolation',3),R('Dips','compound',3)],triANote:'Back to back. Rest after Dips.',
       triB:[R('DB Seated Shoulder Press','compound',3),R('Cable Single Arm Lateral Raise','isolation',3),R('DB Push Press','compound',3)],triBNote:'Back to back. Rest after DB Push Press.',
       core:[R('Bicycle Crunches','core',2),R('Plank Hold','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull',warmup:['10 DB External Rotations','10 Cable Single Arm Row (light)','10 DB Reverse Fly (light)'],
       triA:[R('BB Bent Over Row','compound',3),R('Cable Single Arm Row','compound',3),R('DB Reverse Fly','isolation',3)],triANote:'Back to back. Rest after DB Reverse Fly.',
       triB:[R('DB Renegade Row','compound',3),R('Cable Bicep Curl','isolation',3),R('DB Hammer Curls','isolation',3)],triBNote:'Back to back. Rest after DB Hammer Curls.',
       core:[R('Russian Twists','core',2),R('Flutter Kicks','core',2),R('Hollow Hold','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Reverse Lunges'],
       triA:[R('BB Back Squat','compound',3),R('DB Bulgarian Split Squat','compound',3),R('DB Sumo Deadlift','compound',3)],triANote:'Back to back. Rest after DB Sumo Deadlift.',
       triB:[R('BB Romanian Deadlift','compound',3),R('DB Single Leg Deadlift','compound',3),R('DB Hip Thrust','compound',3)],triBNote:'Back to back. Rest after DB Hip Thrust.',
       core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank Hip Dips','core',2)]},
      {name:'Day 4 — Full Body Conditioning',warmup:['5 Walk Outs','10 Bodyweight Squats','20 Mountain Climbers'],
       triA:[R('DB Hang Snatch','compound',3),R('DB Swings','compound',3),R('Half Burpees','compound',3)],triANote:'Back to back. Rest after Half Burpees.',
       triB:[R('DB Hang Clean & Press','compound',3),R('DB Single Arm Gorilla Row','compound',3),R('Jumping Squat','compound',3)],triBNote:'Back to back. Rest after Jumping Squat.',
       core:[R('Plank Jacks','core',2),R('Flutter Kicks','core',2),R('Hollow Hold','core',2)]}
    ],
      p3:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 DB Bench Press (light)','10 BB Military Press (light)'],
       triA:[R('BB Bench Press','compound',4),R('BB Incline Bench Press','compound',3),R('DB Chest Fly','isolation',3)],triANote:'Back to back. Rest after DB Chest Fly.',
       triB:[R('DB Seated Shoulder Press','compound',3),R('DB Lateral Raise','isolation',3),R('Cable Tricep Rope Extension','isolation',3)],triBNote:'Back to back. Rest after Cable Tricep Rope Extension.',
       core:[R('Hollow Rocks','core',2),R('DB Plank Pull Through','core',2),R('Walking Plank','core',2)]},
      {name:'Day 2 — Pull',warmup:['10 DB External Rotations','10 BB Bent Over Row (light)','10 DB Reverse Fly (light)'],
       triA:[R('BB Bent Over Row','compound',4),R('DB Single Arm Gorilla Row','compound',3),R('DB Chest Supported Row','compound',3)],triANote:'Back to back. Rest after DB Chest Supported Row.',
       triB:[R('DB Renegade Row','compound',3),R('DB Bicep Curls','isolation',3),R('DB Concentrated Curl','isolation',3)],triBNote:'Back to back. Rest after DB Concentrated Curl.',
       core:[R('Hollow Hold','core',2),R('Leg Raises','core',2),R('Russian Twists','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 BB Good Mornings (light)','10 DB Bulgarian Split Squat (light)'],
       triA:[R('BB Back Squat','compound',4),R('BB Front Squat','compound',3),R('DB Bulgarian Split Squat','compound',3)],triANote:'Back to back. Rest after DB Bulgarian Split Squat.',
       triB:[R('BB Romanian Deadlift','compound',4),R('BB Sumo Deadlift','compound',3),R('BB Hip Thrust','compound',4)],triBNote:'Back to back. Rest after BB Hip Thrust.',
       core:[R('Hollow Hold','core',2),R('Leg Raises','core',2),R('Side Plank Hip Dips','core',2)]},
      {name:'Day 4 — Full Body Conditioning',warmup:['5 Walk Outs','10 Bodyweight Squats','20 Mountain Climbers'],
       triA:[R('DB Hang Snatch','compound',4),R('Single Arm Devils Press','compound',3),R('Burpees','compound',3)],triANote:'Back to back. Rest after Burpees.',
       triB:[R('DB Hang Clean & Press','compound',3),R('DB Swings','compound',3),R('Jumping Squat','compound',4)],triBNote:'Back to back. Rest after Jumping Squat.',
       core:[R('Hollow Rocks','core',2),R('Plank Jacks','core',2),R('Flutter Kicks','core',2)]}
    ],
    },
    advanced:{
      p1:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 DB Bench Press (light)','10 BB Military Press (light)'],
       triA:[R('BB Bench Press','compound',3),R('DB Incline Press','compound',3),R('Dips','compound',3)],triANote:'Back to back. Rest after Dips.',
       triB:[R('BB Military Press','compound',3),R('DB Lateral Raise','isolation',3),R('DB Skull Crushers','isolation',3)],triBNote:'Back to back. Rest after DB Skull Crushers.',
       core:[R('Hollow Rocks','core',2),R('DB Plank Pull Through','core',2),R('Walking Plank','core',2)]},
      {name:'Day 2 — Pull',warmup:['10 DB External Rotations','10 BB Bent Over Row (light)','10 DB Reverse Fly (light)'],
       triA:[R('BB Bent Over Row','compound',3),R('DB Single Arm Gorilla Row','compound',3),R('Cable Straight Arm Pulldown','isolation',3)],triANote:'Back to back. Rest after Cable Straight Arm Pulldown.',
       triB:[R('DB Renegade Row w/Push Up','compound',3),R('DB Single Arm Preacher Curl','isolation',3),R('BB Curl','isolation',3)],triBNote:'Back to back. Rest after BB Curl.',
       core:[R('Hollow Hold','core',2),R('Leg Raises','core',2),R('Russian Twists','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 BB Good Mornings (light)','10 DB Bulgarian Split Squat (light)'],
       triA:[R('BB Back Squat','compound',3),R('BB Front Squat','compound',3),R('DB Bulgarian Split Squat','compound',3)],triANote:'Back to back. Rest after DB Bulgarian Split Squat.',
       triB:[R('BB Romanian Deadlift','compound',3),R('BB Sumo Deadlift','compound',3),R('BB Hip Thrust','compound',3)],triBNote:'Back to back. Rest after BB Hip Thrust.',
       core:[R('Leg Raises','core',2),R('Side Plank Hip Dips','core',2),R('Hollow Hold','core',2)]},
      {name:'Day 4 — Full Body Conditioning',warmup:['5 Walk Outs','10 Bodyweight Squats','20 Mountain Climbers'],
       triA:[R('BB Hang Clean & Press','compound',4),R('DB Hang Snatch','compound',3),R('Burpees','compound',3)],triANote:'Back to back. Rest after Burpees.',
       triB:[R('Single Arm Devils Press','compound',3),R('DB Swings','compound',3),R('Jumping Squat','compound',3)],triBNote:'Back to back. Rest after Jumping Squat.',
       core:[R('Hollow Rocks','core',2),R('Plank Jacks','core',2),R('Flutter Kicks','core',2)]}
    ],
      p2:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 DB Bench Press (light)','10 BB Military Press (light)'],
       triA:[R('BB Bench Press','compound',4),R('DB Incline Press','compound',4),R('DB Chest Fly','isolation',4)],triANote:'Back to back. Rest after DB Chest Fly.',
       triB:[R('BB Military Press','compound',4),R('DB Lateral Raise','isolation',4),R('DB Skull Crushers','isolation',4)],triBNote:'Back to back. Rest after DB Skull Crushers.',
       core:[R('Hollow Rocks','core',2),R('DB Plank Pull Through','core',2),R('Walking Plank','core',2)]},
      {name:'Day 2 — Pull',warmup:['10 DB External Rotations','10 BB Bent Over Row (light)','10 DB Reverse Fly (light)'],
       triA:[R('BB Bent Over Row','compound',4),R('DB Single Arm Gorilla Row','compound',4),R('Cable Straight Arm Pulldown','isolation',4)],triANote:'Back to back. Rest after Cable Straight Arm Pulldown.',
       triB:[R('DB Renegade Row w/Push Up','compound',4),R('DB Single Arm Preacher Curl','isolation',4),R('BB Curl','isolation',4)],triBNote:'Back to back. Rest after BB Curl.',
       core:[R('Hollow Hold','core',2),R('Leg Raises','core',2),R('Russian Twists','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 BB Good Mornings (light)','10 DB Bulgarian Split Squat (light)'],
       triA:[R('BB Back Squat','compound',4),R('BB Front Squat','compound',4),R('DB Bulgarian Split Squat','compound',4)],triANote:'Back to back. Rest after DB Bulgarian Split Squat.',
       triB:[R('BB Romanian Deadlift','compound',4),R('BB Sumo Deadlift','compound',4),R('BB Hip Thrust','compound',4)],triBNote:'Back to back. Rest after BB Hip Thrust.',
       core:[R('Leg Raises','core',2),R('Side Plank Hip Dips','core',2),R('Hollow Hold','core',2)]},
      {name:'Day 4 — Full Body Conditioning',warmup:['5 Walk Outs','10 Bodyweight Squats','20 Mountain Climbers'],
       triA:[R('BB Hang Clean & Press','compound',4),R('DB Hang Snatch','compound',4),R('Burpees','compound',4)],triANote:'Back to back. Rest after Burpees.',
       triB:[R('Single Arm Devils Press','compound',4),R('DB Swings','compound',4),R('Jumping Squat','compound',4)],triBNote:'Back to back. Rest after Jumping Squat.',
       core:[R('Hollow Rocks','core',2),R('Plank Jacks','core',2),R('Flutter Kicks','core',2)]}
    ],
      p3:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 BB Bench Press (light)','10 BB Military Press (light)'],
       triA:[R('BB Bench Press','compound',5),R('BB Incline Bench Press','compound',4),R('DB Incline Fly','isolation',4)],triANote:'Back to back. Rest after DB Incline Fly.',
       triB:[R('BB Military Press','compound',4),R('DB Lateral Raise','isolation',4),R('BB Push Press','compound',4)],triBNote:'Back to back. Rest after BB Push Press.',
       core:[R('Hollow Rocks','core',2),R('Walking Plank','core',2),R('DB Plank Pull Through','core',2)]},
      {name:'Day 2 — Pull',warmup:['10 DB External Rotations','10 BB Bent Over Row (light)','10 DB Reverse Fly (light)'],
       triA:[R('BB Bent Over Row','compound',5),R('DB Single Arm Gorilla Row','compound',4),R('Cable Straight Arm Pulldown','isolation',4)],triANote:'Back to back. Rest after Cable Straight Arm Pulldown.',
       triB:[R('DB Renegade Row w/Push Up','compound',4),R('DB Concentrated Curl','isolation',4),R('BB Curl','isolation',4)],triBNote:'Back to back. Rest after BB Curl.',
       core:[R('Hollow Hold','core',2),R('Leg Raises','core',2),R('Hollow Rocks','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 BB Good Mornings','10 BB Romanian Deadlift (light)'],
       triA:[R('BB Back Squat','compound',5),R('BB Front Squat','compound',4),R('DB Bulgarian Split Squat','compound',4)],triANote:'Back to back. Rest after DB Bulgarian Split Squat.',
       triB:[R('BB Romanian Deadlift','compound',5),R('BB Sumo Deadlift','compound',4),R('BB Hip Thrust','compound',5)],triBNote:'Back to back. Rest after BB Hip Thrust.',
       core:[R('Leg Raises','core',2),R('Side Plank Hip Dips','core',2),R('Hollow Rocks','core',2)]},
      {name:'Day 4 — Full Body Conditioning',warmup:['5 Walk Outs','10 Bodyweight Squats','20 Mountain Climbers'],
       triA:[R('BB Hang Clean & Press','compound',5),R('DB Hang Snatch','compound',4),R('Burpees','compound',4)],triANote:'Back to back. Rest after Burpees.',
       triB:[R('Single Arm Devils Press','compound',4),R('DB Swings','compound',4),R('Jumping Squat','compound',5)],triBNote:'Back to back. Rest after Jumping Squat.',
       core:[R('Hollow Rocks','core',2),R('Plank Jacks','core',2),R('Hollow Hold','core',2)]}
    ],
    },
  },
    muscle:{
      beginner:{
        p1:[
      {name:'Day 1 — Upper (Push Focus)',warmup:['10 DB External Rotations','10 Incline Push Ups','10 Cable Facepull (light)'],triA:[R('BB Bench Press','compound',2),R('Machine Chest Fly','isolation',2),R('DB Lateral Raise','isolation',2)],triANote:'Back to back. Rest after DB Lateral Raise.',triB:[R('BB Military Press','compound',2),R('Cable Tricep Rope Extension','isolation',2),R('Incline Push Ups','compound',2)],triBNote:'Back to back. Rest after Incline Push Ups.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Lower (Quad Focus)',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Goblet Squat (light)'],triA:[R('Machine Leg Press','compound',2),R('Machine Leg Extension','isolation',2),R('DB Goblet Squat','compound',2)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Reverse Lunges','compound',2),R('Machine Lying Hamstring Curl','isolation',2),R('DB Hip Thrust','compound',2)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]},
      {name:'Day 3 — Upper (Pull Focus)',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Band Pull Apart'],triA:[R('BB Bent Over Row','compound',2),R('Machine Lat Pulldown','compound',2),R('DB Reverse Fly','isolation',2)],triANote:'Back to back. Rest after DB Reverse Fly.',triB:[R('Cable Bicep Curl','isolation',2),R('DB External Rotations','isolation',2),R('Machine Chest Press','compound',2)],triBNote:'Back to back. Rest after Machine Chest Press.',core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 4 — Lower (Posterior Chain)',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Hip Thrust (light)'],triA:[R('DB Hip Thrust','compound',2),R('Machine Lying Hamstring Curl','isolation',2),R('DB Glute Based Step Ups','compound',2)],triANote:'Back to back. Rest after Machine Lying Hamstring Curl.',triB:[R('DB Single Leg Hip Thrust','compound',2),R('DB Reverse Lunges','compound',2),R('Machine Leg Extension','isolation',2)],triBNote:'Back to back. Rest after Machine Leg Extension.',core:[R('Leg Raises','core',2),R('Butterfly Crunches','core',2),R('Side Plank','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Upper (Push Focus)',warmup:['10 DB External Rotations','10 Incline Push Ups','10 Cable Facepull (light)'],triA:[R('BB Bench Press','compound',3),R('Machine Chest Fly','isolation',3),R('DB Lateral Raise','isolation',3)],triANote:'Back to back. Rest after DB Lateral Raise.',triB:[R('BB Military Press','compound',3),R('Cable Tricep Rope Extension','isolation',3),R('Incline Push Ups','compound',3)],triBNote:'Back to back. Rest after Incline Push Ups.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Lower (Quad Focus)',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Goblet Squat (light)'],triA:[R('BB Back Squat','compound',3),R('Machine Leg Press','compound',3),R('Machine Leg Extension','isolation',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Reverse Lunges','compound',3),R('DB Goblet Squat','compound',3),R('Machine Lying Hamstring Curl','isolation',3)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]},
      {name:'Day 3 — Upper (Pull Focus)',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Band Pull Apart'],triA:[R('BB Bent Over Row','compound',3),R('Machine Lat Pulldown','compound',3),R('DB Reverse Fly','isolation',3)],triANote:'Back to back. Rest after DB Reverse Fly.',triB:[R('Cable Bicep Curl','isolation',3),R('DB External Rotations','isolation',3),R('Machine Chest Press','compound',3)],triBNote:'Back to back. Rest after Machine Chest Press.',core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 4 — Lower (Posterior Chain)',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Romanian Deadlift (light)'],triA:[R('BB Romanian Deadlift','compound',3),R('BB Hip Thrust','compound',3),R('Machine Lying Hamstring Curl','isolation',3)],triANote:'Back to back. Rest after Machine Lying Hamstring Curl.',triB:[R('DB Single Leg Hip Thrust','compound',3),R('DB Glute Based Step Ups','compound',3),R('Machine Leg Extension','isolation',3)],triBNote:'Back to back. Rest after Machine Leg Extension.',core:[R('Leg Raises','core',2),R('Butterfly Crunches','core',2),R('Side Plank','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Upper (Push Focus)',warmup:['10 DB External Rotations','10 Incline Push Ups','10 Cable Facepull (light)'],triA:[R('BB Bench Press','compound',3),R('Machine Chest Fly','isolation',3),R('DB Lateral Raise','isolation',3)],triANote:'Back to back. Rest after DB Lateral Raise.',triB:[R('BB Military Press','compound',3),R('Cable Tricep Rope Extension','isolation',3),R('Incline Push Ups','compound',3)],triBNote:'Back to back. Rest after Incline Push Ups.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Lower (Quad Focus)',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Goblet Squat (light)'],triA:[R('BB Back Squat','compound',3),R('Machine Leg Press','compound',3),R('Machine Leg Extension','isolation',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Reverse Lunges','compound',3),R('DB Goblet Squat','compound',3),R('Machine Lying Hamstring Curl','isolation',3)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]},
      {name:'Day 3 — Upper (Pull Focus)',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Band Pull Apart'],triA:[R('BB Bent Over Row','compound',3),R('Machine Lat Pulldown','compound',3),R('DB Reverse Fly','isolation',3)],triANote:'Back to back. Rest after DB Reverse Fly.',triB:[R('Cable Bicep Curl','isolation',3),R('DB External Rotations','isolation',3),R('Machine Chest Press','compound',3)],triBNote:'Back to back. Rest after Machine Chest Press.',core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 4 — Lower (Posterior Chain)',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Romanian Deadlift (light)'],triA:[R('BB Romanian Deadlift','compound',3),R('BB Hip Thrust','compound',3),R('Machine Lying Hamstring Curl','isolation',3)],triANote:'Back to back. Rest after Machine Lying Hamstring Curl.',triB:[R('DB Single Leg Hip Thrust','compound',3),R('DB Glute Based Step Ups','compound',3),R('Machine Leg Extension','isolation',3)],triBNote:'Back to back. Rest after Machine Leg Extension.',core:[R('Leg Raises','core',2),R('Butterfly Crunches','core',2),R('Side Plank','core',2)]}
    ]
      },
      intermediate:{
        p1:[
      {name:'Day 1 — Upper (Push Focus)',warmup:['10 DB External Rotations','10 Incline Push Ups','10 Cable Facepull (light)'],triA:[R('BB Bench Press','compound',3),R('Machine Chest Fly','isolation',3),R('DB Lateral Raise','isolation',3)],triANote:'Back to back. Rest after DB Lateral Raise.',triB:[R('BB Military Press','compound',3),R('Cable Tricep Rope Extension','isolation',3),R('Incline Push Ups','compound',3)],triBNote:'Back to back. Rest after Incline Push Ups.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Lower (Quad Focus)',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Goblet Squat (light)'],triA:[R('BB Back Squat','compound',3),R('Machine Leg Press','compound',3),R('Machine Leg Extension','isolation',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Reverse Lunges','compound',3),R('DB Goblet Squat','compound',3),R('Machine Lying Hamstring Curl','isolation',3)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]},
      {name:'Day 3 — Upper (Pull Focus)',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Band Pull Apart'],triA:[R('BB Bent Over Row','compound',3),R('Machine Lat Pulldown','compound',3),R('DB Reverse Fly','isolation',3)],triANote:'Back to back. Rest after DB Reverse Fly.',triB:[R('Cable Bicep Curl','isolation',3),R('DB External Rotations','isolation',3),R('Machine Chest Press','compound',3)],triBNote:'Back to back. Rest after Machine Chest Press.',core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 4 — Lower (Posterior Chain)',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Romanian Deadlift (light)'],triA:[R('BB Romanian Deadlift','compound',3),R('BB Hip Thrust','compound',3),R('Machine Lying Hamstring Curl','isolation',3)],triANote:'Back to back. Rest after Machine Lying Hamstring Curl.',triB:[R('DB Single Leg Hip Thrust','compound',3),R('DB Glute Based Step Ups','compound',3),R('Machine Leg Extension','isolation',3)],triBNote:'Back to back. Rest after Machine Leg Extension.',core:[R('Leg Raises','core',2),R('Butterfly Crunches','core',2),R('Side Plank','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Upper (Push Focus)',warmup:['10 DB External Rotations','10 Incline Push Ups','10 Cable Facepull (light)'],triA:[R('BB Bench Press','compound',3),R('Machine Chest Fly','isolation',3),R('DB Lateral Raise','isolation',3)],triANote:'Back to back. Rest after DB Lateral Raise.',triB:[R('BB Military Press','compound',3),R('Cable Tricep Rope Extension','isolation',3),R('Incline Push Ups','compound',3)],triBNote:'Back to back. Rest after Incline Push Ups.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Lower (Quad Focus)',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Goblet Squat (light)'],triA:[R('BB Back Squat','compound',3),R('Machine Leg Press','compound',3),R('Machine Leg Extension','isolation',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Reverse Lunges','compound',3),R('DB Goblet Squat','compound',3),R('Machine Lying Hamstring Curl','isolation',3)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]},
      {name:'Day 3 — Upper (Pull Focus)',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Band Pull Apart'],triA:[R('BB Bent Over Row','compound',3),R('Machine Lat Pulldown','compound',3),R('DB Reverse Fly','isolation',3)],triANote:'Back to back. Rest after DB Reverse Fly.',triB:[R('Cable Bicep Curl','isolation',3),R('DB External Rotations','isolation',3),R('Machine Chest Press','compound',3)],triBNote:'Back to back. Rest after Machine Chest Press.',core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 4 — Lower (Posterior Chain)',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Romanian Deadlift (light)'],triA:[R('BB Romanian Deadlift','compound',3),R('BB Hip Thrust','compound',3),R('Machine Lying Hamstring Curl','isolation',3)],triANote:'Back to back. Rest after Machine Lying Hamstring Curl.',triB:[R('DB Single Leg Hip Thrust','compound',3),R('DB Glute Based Step Ups','compound',3),R('Machine Leg Extension','isolation',3)],triBNote:'Back to back. Rest after Machine Leg Extension.',core:[R('Leg Raises','core',2),R('Butterfly Crunches','core',2),R('Side Plank','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Upper (Push Focus)',warmup:['10 DB External Rotations','10 Incline Push Ups','10 Cable Facepull (light)'],triA:[R('BB Bench Press','compound',3),R('Machine Chest Fly','isolation',3),R('DB Lateral Raise','isolation',3)],triANote:'Back to back. Rest after DB Lateral Raise.',triB:[R('BB Military Press','compound',3),R('Cable Tricep Rope Extension','isolation',3),R('Incline Push Ups','compound',3)],triBNote:'Back to back. Rest after Incline Push Ups.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Lower (Quad Focus)',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Goblet Squat (light)'],triA:[R('BB Back Squat','compound',3),R('Machine Leg Press','compound',3),R('Machine Leg Extension','isolation',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Reverse Lunges','compound',3),R('DB Goblet Squat','compound',3),R('Machine Lying Hamstring Curl','isolation',3)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]},
      {name:'Day 3 — Upper (Pull Focus)',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Band Pull Apart'],triA:[R('BB Bent Over Row','compound',3),R('Machine Lat Pulldown','compound',3),R('DB Reverse Fly','isolation',3)],triANote:'Back to back. Rest after DB Reverse Fly.',triB:[R('Cable Bicep Curl','isolation',3),R('DB External Rotations','isolation',3),R('Machine Chest Press','compound',3)],triBNote:'Back to back. Rest after Machine Chest Press.',core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 4 — Lower (Posterior Chain)',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Romanian Deadlift (light)'],triA:[R('BB Romanian Deadlift','compound',3),R('BB Hip Thrust','compound',3),R('Machine Lying Hamstring Curl','isolation',3)],triANote:'Back to back. Rest after Machine Lying Hamstring Curl.',triB:[R('DB Single Leg Hip Thrust','compound',3),R('DB Glute Based Step Ups','compound',3),R('Machine Leg Extension','isolation',3)],triBNote:'Back to back. Rest after Machine Leg Extension.',core:[R('Leg Raises','core',2),R('Butterfly Crunches','core',2),R('Side Plank','core',2)]}
    ]
      },
      advanced:{
        p1:[
      {name:'Day 1 — Upper (Push Focus)',warmup:['10 DB External Rotations','10 Incline Push Ups','10 Cable Facepull (light)'],triA:[R('BB Bench Press','compound',4),R('Machine Chest Fly','isolation',4),R('DB Lateral Raise','isolation',4)],triANote:'Back to back. Rest after DB Lateral Raise.',triB:[R('BB Military Press','compound',4),R('Cable Tricep Rope Extension','isolation',4),R('Incline Push Ups','compound',4)],triBNote:'Back to back. Rest after Incline Push Ups.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Lower (Quad Focus)',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Goblet Squat (light)'],triA:[R('BB Back Squat','compound',4),R('Machine Leg Press','compound',4),R('Machine Leg Extension','isolation',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Reverse Lunges','compound',4),R('DB Goblet Squat','compound',4),R('Machine Lying Hamstring Curl','isolation',4)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]},
      {name:'Day 3 — Upper (Pull Focus)',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Band Pull Apart'],triA:[R('BB Bent Over Row','compound',4),R('Machine Lat Pulldown','compound',4),R('DB Reverse Fly','isolation',4)],triANote:'Back to back. Rest after DB Reverse Fly.',triB:[R('Cable Bicep Curl','isolation',4),R('DB External Rotations','isolation',4),R('Machine Chest Press','compound',4)],triBNote:'Back to back. Rest after Machine Chest Press.',core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 4 — Lower (Posterior Chain)',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Romanian Deadlift (light)'],triA:[R('BB Romanian Deadlift','compound',4),R('BB Hip Thrust','compound',4),R('Machine Lying Hamstring Curl','isolation',4)],triANote:'Back to back. Rest after Machine Lying Hamstring Curl.',triB:[R('DB Single Leg Hip Thrust','compound',4),R('DB Glute Based Step Ups','compound',4),R('Machine Leg Extension','isolation',4)],triBNote:'Back to back. Rest after Machine Leg Extension.',core:[R('Leg Raises','core',2),R('Butterfly Crunches','core',2),R('Side Plank','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Upper (Push Focus)',warmup:['10 DB External Rotations','10 Incline Push Ups','10 Cable Facepull (light)'],triA:[R('BB Bench Press','compound',4),R('Machine Chest Fly','isolation',4),R('DB Lateral Raise','isolation',4)],triANote:'Back to back. Rest after DB Lateral Raise.',triB:[R('BB Military Press','compound',4),R('Cable Tricep Rope Extension','isolation',4),R('Incline Push Ups','compound',4)],triBNote:'Back to back. Rest after Incline Push Ups.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Lower (Quad Focus)',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Goblet Squat (light)'],triA:[R('BB Back Squat','compound',4),R('Machine Leg Press','compound',4),R('Machine Leg Extension','isolation',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Reverse Lunges','compound',4),R('DB Goblet Squat','compound',4),R('Machine Lying Hamstring Curl','isolation',4)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]},
      {name:'Day 3 — Upper (Pull Focus)',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Band Pull Apart'],triA:[R('BB Bent Over Row','compound',4),R('Machine Lat Pulldown','compound',4),R('DB Reverse Fly','isolation',4)],triANote:'Back to back. Rest after DB Reverse Fly.',triB:[R('Cable Bicep Curl','isolation',4),R('DB External Rotations','isolation',4),R('Machine Chest Press','compound',4)],triBNote:'Back to back. Rest after Machine Chest Press.',core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 4 — Lower (Posterior Chain)',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Romanian Deadlift (light)'],triA:[R('BB Romanian Deadlift','compound',4),R('BB Hip Thrust','compound',4),R('Machine Lying Hamstring Curl','isolation',4)],triANote:'Back to back. Rest after Machine Lying Hamstring Curl.',triB:[R('DB Single Leg Hip Thrust','compound',4),R('DB Glute Based Step Ups','compound',4),R('Machine Leg Extension','isolation',4)],triBNote:'Back to back. Rest after Machine Leg Extension.',core:[R('Leg Raises','core',2),R('Butterfly Crunches','core',2),R('Side Plank','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Upper (Push Focus)',warmup:['10 DB External Rotations','10 Incline Push Ups','10 Cable Facepull (light)'],triA:[R('BB Bench Press','compound',5),R('Machine Chest Fly','isolation',4),R('DB Lateral Raise','isolation',4)],triANote:'Back to back. Rest after DB Lateral Raise.',triB:[R('BB Military Press','compound',4),R('Cable Tricep Rope Extension','isolation',4),R('Incline Push Ups','compound',4)],triBNote:'Back to back. Rest after Incline Push Ups.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Lower (Quad Focus)',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Goblet Squat (light)'],triA:[R('BB Back Squat','compound',5),R('Machine Leg Press','compound',4),R('Machine Leg Extension','isolation',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Reverse Lunges','compound',4),R('DB Goblet Squat','compound',4),R('Machine Lying Hamstring Curl','isolation',4)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]},
      {name:'Day 3 — Upper (Pull Focus)',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Band Pull Apart'],triA:[R('BB Bent Over Row','compound',5),R('Machine Lat Pulldown','compound',4),R('DB Reverse Fly','isolation',4)],triANote:'Back to back. Rest after DB Reverse Fly.',triB:[R('Cable Bicep Curl','isolation',4),R('DB External Rotations','isolation',4),R('Machine Chest Press','compound',4)],triBNote:'Back to back. Rest after Machine Chest Press.',core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 4 — Lower (Posterior Chain)',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Romanian Deadlift (light)'],triA:[R('BB Romanian Deadlift','compound',5),R('BB Hip Thrust','compound',4),R('Machine Lying Hamstring Curl','isolation',4)],triANote:'Back to back. Rest after Machine Lying Hamstring Curl.',triB:[R('DB Single Leg Hip Thrust','compound',4),R('DB Glute Based Step Ups','compound',4),R('Machine Leg Extension','isolation',4)],triBNote:'Back to back. Rest after Machine Leg Extension.',core:[R('Leg Raises','core',2),R('Butterfly Crunches','core',2),R('Side Plank','core',2)]}
    ]
      }
    },
    health:{
      beginner:{
        p1:[
      {name:'Day 1 — Upper (Push & Stability)',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Incline Push Ups'],triA:[R('Machine Chest Press','compound',2),R('DB Chest Supported Row','compound',2),R('Cable Facepull','isolation',2)],triANote:'Back to back. Rest after Cable Facepull.',triB:[R('DB Lateral Raise','isolation',2),R('DB External Rotations','isolation',2),R('Machine Chest Fly','isolation',2)],triBNote:'Back to back. Rest after Machine Chest Fly.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Lower (Quad & Stability)',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Glute Based Step Ups (light)'],triA:[R('Machine Leg Press','compound',2),R('DB Reverse Lunges','compound',2),R('Machine Leg Extension','isolation',2)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Glute Based Step Ups','compound',2),R('DB Hip Thrust','compound',2),R('Machine Lying Hamstring Curl','isolation',2)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]},
      {name:'Day 3 — Upper (Pull & Rehab)',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Band Pull Apart'],triA:[R('Machine Lat Pulldown','compound',2),R('DB Chest Supported Row','compound',2),R('Cable Facepull','isolation',2)],triANote:'Back to back. Rest after Cable Facepull.',triB:[R('DB Reverse Fly','isolation',2),R('DB External Rotations','isolation',2),R('Cable Bicep Curl','isolation',2)],triBNote:'Back to back. Rest after Cable Bicep Curl.',core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 4 — Lower (Posterior & Stability)',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Hip Thrust (light)'],triA:[R('DB Hip Thrust','compound',2),R('DB Glute Based Step Ups','compound',2),R('Machine Lying Hamstring Curl','isolation',2)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Single Leg Glute Bridge','compound',2),R('DB Reverse Lunges','compound',2),R('Machine Leg Extension','isolation',2)],triBNote:'Back to back. Rest after Machine Leg Extension.',core:[R('Leg Raises','core',2),R('Butterfly Crunches','core',2),R('Side Plank','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Upper (Push & Stability)',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Incline Push Ups'],triA:[R('Machine Chest Press','compound',3),R('DB Chest Supported Row','compound',3),R('Cable Facepull','isolation',3)],triANote:'Back to back. Rest after Cable Facepull.',triB:[R('DB Lateral Raise','isolation',3),R('DB External Rotations','isolation',3),R('Machine Chest Fly','isolation',3)],triBNote:'Back to back. Rest after Machine Chest Fly.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Lower (Quad & Stability)',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Glute Based Step Ups (light)'],triA:[R('DB Bulgarian Split Squat','compound',3),R('DB Reverse Lunges','compound',3),R('Machine Leg Extension','isolation',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Glute Based Step Ups','compound',3),R('DB Single Leg Hip Thrust','compound',3),R('Machine Lying Hamstring Curl','isolation',3)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]},
      {name:'Day 3 — Upper (Pull & Rehab)',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Band Pull Apart'],triA:[R('Machine Lat Pulldown','compound',3),R('DB Chest Supported Row','compound',3),R('Cable Facepull','isolation',3)],triANote:'Back to back. Rest after Cable Facepull.',triB:[R('DB Reverse Fly','isolation',3),R('DB External Rotations','isolation',3),R('Cable Bicep Curl','isolation',3)],triBNote:'Back to back. Rest after Cable Bicep Curl.',core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 4 — Lower (Posterior & Stability)',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Hip Thrust (light)'],triA:[R('DB Single Leg Hip Thrust','compound',3),R('DB Glute Based Step Ups','compound',3),R('DB Single Leg Deadlift','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Machine Lying Hamstring Curl','isolation',3),R('DB Reverse Lunges','compound',3),R('Machine Leg Extension','isolation',3)],triBNote:'Back to back. Rest after Machine Leg Extension.',core:[R('Leg Raises','core',2),R('Butterfly Crunches','core',2),R('Side Plank','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Upper (Push & Stability)',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Incline Push Ups'],triA:[R('Machine Chest Press','compound',3),R('DB Chest Supported Row','compound',3),R('Cable Facepull','isolation',3)],triANote:'Back to back. Rest after Cable Facepull.',triB:[R('DB Lateral Raise','isolation',3),R('DB External Rotations','isolation',3),R('Machine Chest Fly','isolation',3)],triBNote:'Back to back. Rest after Machine Chest Fly.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Lower (Quad & Stability)',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Glute Based Step Ups (light)'],triA:[R('DB Bulgarian Split Squat','compound',3),R('DB Reverse Lunges','compound',3),R('Machine Leg Extension','isolation',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Glute Based Step Ups','compound',3),R('DB Single Leg Hip Thrust','compound',3),R('Machine Lying Hamstring Curl','isolation',3)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]},
      {name:'Day 3 — Upper (Pull & Rehab)',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Band Pull Apart'],triA:[R('Machine Lat Pulldown','compound',3),R('DB Chest Supported Row','compound',3),R('Cable Facepull','isolation',3)],triANote:'Back to back. Rest after Cable Facepull.',triB:[R('DB Reverse Fly','isolation',3),R('DB External Rotations','isolation',3),R('Cable Bicep Curl','isolation',3)],triBNote:'Back to back. Rest after Cable Bicep Curl.',core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 4 — Lower (Posterior & Stability)',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Hip Thrust (light)'],triA:[R('DB Single Leg Hip Thrust','compound',3),R('DB Glute Based Step Ups','compound',3),R('DB Single Leg Deadlift','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Machine Lying Hamstring Curl','isolation',3),R('DB Reverse Lunges','compound',3),R('Machine Leg Extension','isolation',3)],triBNote:'Back to back. Rest after Machine Leg Extension.',core:[R('Leg Raises','core',2),R('Butterfly Crunches','core',2),R('Side Plank','core',2)]}
    ]
      },
      intermediate:{
        p1:[
      {name:'Day 1 — Upper (Push & Stability)',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Incline Push Ups'],triA:[R('Machine Chest Press','compound',3),R('DB Chest Supported Row','compound',3),R('Cable Facepull','isolation',3)],triANote:'Back to back. Rest after Cable Facepull.',triB:[R('DB Lateral Raise','isolation',3),R('DB External Rotations','isolation',3),R('Machine Chest Fly','isolation',3)],triBNote:'Back to back. Rest after Machine Chest Fly.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Lower (Quad & Stability)',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Glute Based Step Ups (light)'],triA:[R('DB Bulgarian Split Squat','compound',3),R('DB Reverse Lunges','compound',3),R('Machine Leg Extension','isolation',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Glute Based Step Ups','compound',3),R('DB Single Leg Hip Thrust','compound',3),R('Machine Lying Hamstring Curl','isolation',3)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]},
      {name:'Day 3 — Upper (Pull & Rehab)',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Band Pull Apart'],triA:[R('Machine Lat Pulldown','compound',3),R('DB Chest Supported Row','compound',3),R('Cable Facepull','isolation',3)],triANote:'Back to back. Rest after Cable Facepull.',triB:[R('DB Reverse Fly','isolation',3),R('DB External Rotations','isolation',3),R('Cable Bicep Curl','isolation',3)],triBNote:'Back to back. Rest after Cable Bicep Curl.',core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 4 — Lower (Posterior & Stability)',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Hip Thrust (light)'],triA:[R('DB Single Leg Hip Thrust','compound',3),R('DB Glute Based Step Ups','compound',3),R('DB Single Leg Deadlift','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Machine Lying Hamstring Curl','isolation',3),R('DB Reverse Lunges','compound',3),R('Machine Leg Extension','isolation',3)],triBNote:'Back to back. Rest after Machine Leg Extension.',core:[R('Leg Raises','core',2),R('Butterfly Crunches','core',2),R('Side Plank','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Upper (Push & Stability)',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Incline Push Ups'],triA:[R('Machine Chest Press','compound',3),R('DB Chest Supported Row','compound',3),R('Cable Facepull','isolation',3)],triANote:'Back to back. Rest after Cable Facepull.',triB:[R('DB Lateral Raise','isolation',3),R('DB External Rotations','isolation',3),R('Machine Chest Fly','isolation',3)],triBNote:'Back to back. Rest after Machine Chest Fly.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Lower (Quad & Stability)',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Glute Based Step Ups (light)'],triA:[R('DB Bulgarian Split Squat','compound',3),R('DB Reverse Lunges','compound',3),R('Machine Leg Extension','isolation',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Glute Based Step Ups','compound',3),R('DB Single Leg Hip Thrust','compound',3),R('Machine Lying Hamstring Curl','isolation',3)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]},
      {name:'Day 3 — Upper (Pull & Rehab)',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Band Pull Apart'],triA:[R('Machine Lat Pulldown','compound',3),R('DB Chest Supported Row','compound',3),R('Cable Facepull','isolation',3)],triANote:'Back to back. Rest after Cable Facepull.',triB:[R('DB Reverse Fly','isolation',3),R('DB External Rotations','isolation',3),R('Cable Bicep Curl','isolation',3)],triBNote:'Back to back. Rest after Cable Bicep Curl.',core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 4 — Lower (Posterior & Stability)',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Hip Thrust (light)'],triA:[R('DB Single Leg Hip Thrust','compound',3),R('DB Glute Based Step Ups','compound',3),R('DB Single Leg Deadlift','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Machine Lying Hamstring Curl','isolation',3),R('DB Reverse Lunges','compound',3),R('Machine Leg Extension','isolation',3)],triBNote:'Back to back. Rest after Machine Leg Extension.',core:[R('Leg Raises','core',2),R('Butterfly Crunches','core',2),R('Side Plank','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Upper (Push & Stability)',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Incline Push Ups'],triA:[R('Machine Chest Press','compound',3),R('DB Chest Supported Row','compound',3),R('Cable Facepull','isolation',3)],triANote:'Back to back. Rest after Cable Facepull.',triB:[R('DB Lateral Raise','isolation',3),R('DB External Rotations','isolation',3),R('Machine Chest Fly','isolation',3)],triBNote:'Back to back. Rest after Machine Chest Fly.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Lower (Quad & Stability)',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Glute Based Step Ups (light)'],triA:[R('DB Bulgarian Split Squat','compound',3),R('DB Reverse Lunges','compound',3),R('Machine Leg Extension','isolation',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Glute Based Step Ups','compound',3),R('DB Single Leg Hip Thrust','compound',3),R('Machine Lying Hamstring Curl','isolation',3)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]},
      {name:'Day 3 — Upper (Pull & Rehab)',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Band Pull Apart'],triA:[R('Machine Lat Pulldown','compound',3),R('DB Chest Supported Row','compound',3),R('Cable Facepull','isolation',3)],triANote:'Back to back. Rest after Cable Facepull.',triB:[R('DB Reverse Fly','isolation',3),R('DB External Rotations','isolation',3),R('Cable Bicep Curl','isolation',3)],triBNote:'Back to back. Rest after Cable Bicep Curl.',core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 4 — Lower (Posterior & Stability)',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Hip Thrust (light)'],triA:[R('DB Single Leg Hip Thrust','compound',3),R('DB Glute Based Step Ups','compound',3),R('DB Single Leg Deadlift','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Machine Lying Hamstring Curl','isolation',3),R('DB Reverse Lunges','compound',3),R('Machine Leg Extension','isolation',3)],triBNote:'Back to back. Rest after Machine Leg Extension.',core:[R('Leg Raises','core',2),R('Butterfly Crunches','core',2),R('Side Plank','core',2)]}
    ]
      },
      advanced:{
        p1:[
      {name:'Day 1 — Upper (Push & Stability)',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Incline Push Ups'],triA:[R('Machine Chest Press','compound',4),R('DB Chest Supported Row','compound',4),R('Cable Facepull','isolation',4)],triANote:'Back to back. Rest after Cable Facepull.',triB:[R('DB Lateral Raise','isolation',4),R('DB External Rotations','isolation',4),R('Machine Chest Fly','isolation',4)],triBNote:'Back to back. Rest after Machine Chest Fly.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Lower (Quad & Stability)',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Glute Based Step Ups (light)'],triA:[R('DB Bulgarian Split Squat','compound',4),R('DB Reverse Lunges','compound',4),R('Machine Leg Extension','isolation',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Glute Based Step Ups','compound',4),R('DB Single Leg Hip Thrust','compound',4),R('Machine Lying Hamstring Curl','isolation',4)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]},
      {name:'Day 3 — Upper (Pull & Rehab)',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Band Pull Apart'],triA:[R('Machine Lat Pulldown','compound',4),R('DB Chest Supported Row','compound',4),R('Cable Facepull','isolation',4)],triANote:'Back to back. Rest after Cable Facepull.',triB:[R('DB Reverse Fly','isolation',4),R('DB External Rotations','isolation',4),R('Cable Bicep Curl','isolation',4)],triBNote:'Back to back. Rest after Cable Bicep Curl.',core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 4 — Lower (Posterior & Stability)',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Hip Thrust (light)'],triA:[R('DB Single Leg Hip Thrust','compound',4),R('DB Glute Based Step Ups','compound',4),R('DB Single Leg Deadlift','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('Machine Lying Hamstring Curl','isolation',4),R('DB Reverse Lunges','compound',4),R('Machine Leg Extension','isolation',4)],triBNote:'Back to back. Rest after Machine Leg Extension.',core:[R('Leg Raises','core',2),R('Butterfly Crunches','core',2),R('Side Plank','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Upper (Push & Stability)',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Incline Push Ups'],triA:[R('Machine Chest Press','compound',4),R('DB Chest Supported Row','compound',4),R('Cable Facepull','isolation',4)],triANote:'Back to back. Rest after Cable Facepull.',triB:[R('DB Lateral Raise','isolation',4),R('DB External Rotations','isolation',4),R('Machine Chest Fly','isolation',4)],triBNote:'Back to back. Rest after Machine Chest Fly.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Lower (Quad & Stability)',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Glute Based Step Ups (light)'],triA:[R('DB Bulgarian Split Squat','compound',4),R('DB Reverse Lunges','compound',4),R('Machine Leg Extension','isolation',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Glute Based Step Ups','compound',4),R('DB Single Leg Hip Thrust','compound',4),R('Machine Lying Hamstring Curl','isolation',4)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]},
      {name:'Day 3 — Upper (Pull & Rehab)',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Band Pull Apart'],triA:[R('Machine Lat Pulldown','compound',4),R('DB Chest Supported Row','compound',4),R('Cable Facepull','isolation',4)],triANote:'Back to back. Rest after Cable Facepull.',triB:[R('DB Reverse Fly','isolation',4),R('DB External Rotations','isolation',4),R('Cable Bicep Curl','isolation',4)],triBNote:'Back to back. Rest after Cable Bicep Curl.',core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 4 — Lower (Posterior & Stability)',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Hip Thrust (light)'],triA:[R('DB Single Leg Hip Thrust','compound',4),R('DB Glute Based Step Ups','compound',4),R('DB Single Leg Deadlift','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('Machine Lying Hamstring Curl','isolation',4),R('DB Reverse Lunges','compound',4),R('Machine Leg Extension','isolation',4)],triBNote:'Back to back. Rest after Machine Leg Extension.',core:[R('Leg Raises','core',2),R('Butterfly Crunches','core',2),R('Side Plank','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Upper (Push & Stability)',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Incline Push Ups'],triA:[R('Machine Chest Press','compound',5),R('DB Chest Supported Row','compound',4),R('Cable Facepull','isolation',4)],triANote:'Back to back. Rest after Cable Facepull.',triB:[R('DB Lateral Raise','isolation',4),R('DB External Rotations','isolation',4),R('Machine Chest Fly','isolation',4)],triBNote:'Back to back. Rest after Machine Chest Fly.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Lower (Quad & Stability)',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Glute Based Step Ups (light)'],triA:[R('DB Bulgarian Split Squat','compound',5),R('DB Reverse Lunges','compound',4),R('Machine Leg Extension','isolation',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Glute Based Step Ups','compound',4),R('DB Single Leg Hip Thrust','compound',4),R('Machine Lying Hamstring Curl','isolation',4)],triBNote:'Back to back. Rest after Machine Lying Hamstring Curl.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]},
      {name:'Day 3 — Upper (Pull & Rehab)',warmup:['10 DB External Rotations','10 Cable Facepull (light)','10 Band Pull Apart'],triA:[R('Machine Lat Pulldown','compound',5),R('DB Chest Supported Row','compound',4),R('Cable Facepull','isolation',4)],triANote:'Back to back. Rest after Cable Facepull.',triB:[R('DB Reverse Fly','isolation',4),R('DB External Rotations','isolation',4),R('Cable Bicep Curl','isolation',4)],triBNote:'Back to back. Rest after Cable Bicep Curl.',core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 4 — Lower (Posterior & Stability)',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Hip Thrust (light)'],triA:[R('DB Single Leg Hip Thrust','compound',5),R('DB Glute Based Step Ups','compound',4),R('DB Single Leg Deadlift','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('Machine Lying Hamstring Curl','isolation',4),R('DB Reverse Lunges','compound',4),R('Machine Leg Extension','isolation',4)],triBNote:'Back to back. Rest after Machine Leg Extension.',core:[R('Leg Raises','core',2),R('Butterfly Crunches','core',2),R('Side Plank','core',2)]}
    ]
      }
    }
  },
  home_db_2:{
    loss:{
    beginner:{
      p1:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Lateral Raise (light)'],
       triA:[R('DB Floor Press','compound',2),R('DB Chest Fly','isolation',2),R('Push Ups','compound',2)],triANote:'Back to back. Rest after Push Ups.',
       triB:[R('DB Single Arm Row','compound',2),R('DB Reverse Fly','isolation',2),R('DB Bicep Curls','isolation',2)],triBNote:'Back to back. Rest after DB Bicep Curls.',
       core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Reverse Lunges (light)'],
       triA:[R('DB Goblet Squat','compound',2),R('DB Alt Lunges','compound',2),R('DB Sumo Deadlift','compound',2)],triANote:'Back to back. Rest after DB Sumo Deadlift.',
       triB:[R('DB Hip Thrust','compound',2),R('DB Reverse Lunges','compound',2),R('Single Leg Glute Bridge','isolation',2)],triBNote:'Back to back. Rest after Single Leg Glute Bridge.',
       core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]}
    ],
      p2:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Lateral Raise (light)'],
       triA:[R('DB Floor Press','compound',3),R('DB Chest Fly','isolation',3),R('Push Ups','compound',3)],triANote:'Back to back. Rest after Push Ups.',
       triB:[R('DB Single Arm Row','compound',3),R('DB Reverse Fly','isolation',3),R('DB Bicep Curls','isolation',3)],triBNote:'Back to back. Rest after DB Bicep Curls.',
       core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Reverse Lunges (light)'],
       triA:[R('DB Goblet Squat','compound',3),R('DB Alt Lunges','compound',3),R('DB Sumo Deadlift','compound',3)],triANote:'Back to back. Rest after DB Sumo Deadlift.',
       triB:[R('DB Hip Thrust','compound',3),R('DB Reverse Lunges','compound',3),R('DB Single Leg Glute Bridge','isolation',3)],triBNote:'Back to back. Rest after DB Single Leg Glute Bridge.',
       core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]}
    ],
      p3:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 DB Bench Press (light)','10 DB Lateral Raise'],
       triA:[R('DB Bench Press','compound',3),R('DB Incline Press','compound',3),R('Dips','compound',3)],triANote:'Back to back. Rest after Dips.',
       triB:[R('DB Bent Over Row','compound',3),R('DB Reverse Fly','isolation',3),R('DB Hammer Curls','isolation',3)],triBNote:'Back to back. Rest after DB Hammer Curls.',
       core:[R('Bicycle Crunches','core',2),R('Plank Hold','core',2),R('DB Weighted Sit Ups','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Bulgarian Split Squat (light)'],
       triA:[R('DB Goblet Squat','compound',3),R('DB Bulgarian Split Squat','compound',3),R('DB Sumo Deadlift','compound',3)],triANote:'Back to back. Rest after DB Sumo Deadlift.',
       triB:[R('DB Single Leg Deadlift','compound',3),R('DB Hip Thrust','compound',3),R('DB Single Leg Hip Thrust','isolation',3)],triBNote:'Back to back. Rest after DB Single Leg Hip Thrust.',
       core:[R('Leg Raises','core',2),R('Russian Twists','core',2),R('Side Plank Hip Dips','core',2)]}
    ],
    },
    intermediate:{
      p1:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 DB Floor Press (light)','10 DB Lateral Raise'],
       triA:[R('DB Bench Press','compound',3),R('DB Chest Fly','isolation',3),R('Dips','compound',3)],triANote:'Back to back. Rest after Dips.',
       triB:[R('DB Seated Shoulder Press','compound',3),R('DB Single Arm Row','compound',3),R('DB Bicep Curls','isolation',3)],triBNote:'Back to back. Rest after DB Bicep Curls.',
       core:[R('Bicycle Crunches','core',2),R('Plank Hold','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Reverse Lunges'],
       triA:[R('DB Goblet Squat','compound',3),R('DB Reverse Lunges','compound',3),R('DB Sumo Deadlift','compound',3)],triANote:'Back to back. Rest after DB Sumo Deadlift.',
       triB:[R('DB Single Leg Deadlift','compound',3),R('DB Hip Thrust','compound',3),R('DB Single Leg Glute Bridge','isolation',3)],triBNote:'Back to back. Rest after DB Single Leg Glute Bridge.',
       core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]}
    ],
      p2:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 DB Floor Press (light)','10 DB Lateral Raise'],
       triA:[R('DB Bench Press','compound',3),R('DB Incline Press','compound',3),R('Dips','compound',3)],triANote:'Back to back. Rest after Dips.',
       triB:[R('DB Seated Shoulder Press','compound',3),R('DB Single Arm Row','compound',3),R('DB Hammer Curls','isolation',3)],triBNote:'Back to back. Rest after DB Hammer Curls.',
       core:[R('Bicycle Crunches','core',2),R('Plank Hold','core',2),R('DB Weighted Sit Ups','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Reverse Lunges'],
       triA:[R('DB Goblet Squat','compound',3),R('DB Bulgarian Split Squat','compound',3),R('DB Sumo Deadlift','compound',3)],triANote:'Back to back. Rest after DB Sumo Deadlift.',
       triB:[R('DB Single Leg Deadlift','compound',3),R('DB Hip Thrust','compound',3),R('DB Single Leg Hip Thrust','isolation',3)],triBNote:'Back to back. Rest after DB Single Leg Hip Thrust.',
       core:[R('Leg Raises','core',2),R('Russian Twists','core',2),R('Side Plank Hip Dips','core',2)]}
    ],
      p3:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 DB Bench Press (light)','10 DB Push Press (light)'],
       triA:[R('DB Bench Press','compound',4),R('DB Incline Press','compound',3),R('DB Incline Fly','isolation',3)],triANote:'Back to back. Rest after DB Incline Fly.',
       triB:[R('DB Single Arm Gorilla Row','compound',4),R('DB Chest Supported Row','compound',3),R('DB Concentrated Curl','isolation',3)],triBNote:'Back to back. Rest after DB Concentrated Curl.',
       core:[R('Hollow Rocks','core',2),R('DB Plank Pull Through','core',2),R('Side Plank Hip Dips','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 DB Single Leg Deadlift (light)','10 DB Bulgarian Split Squat (light)'],
       triA:[R('DB Front Squat','compound',4),R('DB Bulgarian Split Squat','compound',4),R('DB Glute Based Step Ups','compound',3)],triANote:'Back to back. Rest after DB Glute Based Step Ups.',
       triB:[R('DB Single Leg Deadlift','compound',4),R('DB Hip Thrust','compound',4),R('DB Single Leg Hip Thrust','isolation',3)],triBNote:'Back to back. Rest after DB Single Leg Hip Thrust.',
       core:[R('Hollow Hold','core',2),R('Leg Raises','core',2),R('Russian Twists','core',2)]}
    ],
    },
    advanced:{
      p1:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 DB Bench Press (light)','10 DB Push Press (light)'],
       triA:[R('DB Bench Press','compound',4),R('DB Incline Press','compound',3),R('DB Incline Fly','isolation',3)],triANote:'Back to back. Rest after DB Incline Fly.',
       triB:[R('DB Single Arm Gorilla Row','compound',4),R('DB Chest Supported Row','compound',3),R('DB Concentrated Curl','isolation',3)],triBNote:'Back to back. Rest after DB Concentrated Curl.',
       core:[R('Hollow Rocks','core',2),R('DB Plank Pull Through','core',2),R('Side Plank Hip Dips','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 DB Single Leg Deadlift (light)','10 DB Bulgarian Split Squat (light)'],
       triA:[R('DB Front Squat','compound',4),R('DB Bulgarian Split Squat','compound',4),R('DB Glute Based Step Ups','compound',3)],triANote:'Back to back. Rest after DB Glute Based Step Ups.',
       triB:[R('DB Single Leg Deadlift','compound',4),R('DB Hip Thrust','compound',4),R('DB Single Leg Hip Thrust','isolation',3)],triBNote:'Back to back. Rest after DB Single Leg Hip Thrust.',
       core:[R('Hollow Hold','core',2),R('Leg Raises','core',2),R('Russian Twists','core',2)]}
    ],
      p2:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 DB Bench Press (light)','10 DB Push Press (light)'],
       triA:[R('DB Bench Press','compound',4),R('DB Incline Press','compound',4),R('DB Incline Fly','isolation',4)],triANote:'Back to back. Rest after DB Incline Fly.',
       triB:[R('DB Single Arm Gorilla Row','compound',4),R('DB Chest Supported Row','compound',4),R('DB Concentrated Curl','isolation',4)],triBNote:'Back to back. Rest after DB Concentrated Curl.',
       core:[R('Hollow Rocks','core',2),R('DB Plank Pull Through','core',2),R('Side Plank Hip Dips','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 DB Single Leg Deadlift (light)','10 DB Bulgarian Split Squat (light)'],
       triA:[R('DB Front Squat','compound',4),R('DB Bulgarian Split Squat','compound',4),R('DB Glute Based Step Ups','compound',4)],triANote:'Back to back. Rest after DB Glute Based Step Ups.',
       triB:[R('DB Single Leg Deadlift','compound',4),R('DB Hip Thrust','compound',4),R('DB Single Leg Hip Thrust','isolation',4)],triBNote:'Back to back. Rest after DB Single Leg Hip Thrust.',
       core:[R('Hollow Hold','core',2),R('Leg Raises','core',2),R('Russian Twists','core',2)]}
    ],
      p3:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 DB Bench Press (light)','10 DB Push Press (light)'],
       triA:[R('DB Bench Press','compound',5),R('DB Incline Press','compound',4),R('DB Incline Fly','isolation',4)],triANote:'Back to back. Rest after DB Incline Fly.',
       triB:[R('DB Single Arm Gorilla Row','compound',5),R('DB Chest Supported Row','compound',4),R('DB Single Arm Preacher Curl','isolation',4)],triBNote:'Back to back. Rest after DB Single Arm Preacher Curl.',
       core:[R('Hollow Rocks','core',2),R('Side Plank Hip Dips','core',2),R('DB Plank Pull Through','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 DB Single Leg Deadlift (light)','10 DB Bulgarian Split Squat (light)'],
       triA:[R('DB Front Squat','compound',5),R('DB Bulgarian Split Squat','compound',4),R('DB Glute Based Step Ups','compound',4)],triANote:'Back to back. Rest after DB Glute Based Step Ups.',
       triB:[R('DB Single Leg Deadlift','compound',5),R('DB Hip Thrust','compound',4),R('DB Single Leg Hip Thrust','isolation',4)],triBNote:'Back to back. Rest after DB Single Leg Hip Thrust.',
       core:[R('Hollow Hold','core',2),R('Leg Raises','core',2),R('Hollow Rocks','core',2)]}
    ],
    },
  },
    muscle:{
      beginner:{
        p1:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Lateral Raise (light)'],triA:[R('DB Bench Press','compound',2),R('DB Push Press','compound',2),R('Push Ups','compound',2)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Renegade Row','compound',2),R('DB Chest Supported Row','compound',2),R('DB Bicep Curls','isolation',2)],triBNote:'Back to back. Rest after DB Bicep Curls.',core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Goblet Squat (light)'],triA:[R('DB Goblet Squat','compound',2),R('DB Reverse Lunges','compound',2),R('DB Hip Thrust','compound',2)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Sumo Deadlift','compound',2),R('DB Alt Lunges','compound',2),R('DB Glute Based Step Ups','compound',2)],triBNote:'Back to back. Rest after DB Single Leg Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Lateral Raise (light)'],triA:[R('DB Renegade Row w/Push Up','compound',3),R('DB Bench Press','compound',3),R('DB Push Press','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Chest Supported Row','compound',3),R('DB Single Arm Shoulder Press','compound',3),R('DB Bicep Curls','isolation',3)],triBNote:'Back to back. Rest after DB Bicep Curls.',core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Goblet Squat (light)'],triA:[R('DB Hang Clean & Press','compound',3),R('DB Front Squat','compound',3),R('DB Bulgarian Split Squat','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Sumo Deadlift','compound',3),R('DB Hip Thrust','compound',3),R('DB Single Leg Deadlift','compound',3)],triBNote:'Back to back. Rest after DB Single Leg Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Lateral Raise (light)'],triA:[R('DB Renegade Row w/Push Up','compound',3),R('DB Bench Press','compound',3),R('DB Push Press','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Chest Supported Row','compound',3),R('DB Single Arm Shoulder Press','compound',3),R('DB Bicep Curls','isolation',3)],triBNote:'Back to back. Rest after DB Bicep Curls.',core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Goblet Squat (light)'],triA:[R('DB Hang Clean & Press','compound',3),R('DB Front Squat','compound',3),R('DB Bulgarian Split Squat','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Sumo Deadlift','compound',3),R('DB Hip Thrust','compound',3),R('DB Single Leg Deadlift','compound',3)],triBNote:'Back to back. Rest after DB Single Leg Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]}
    ]
      },
      intermediate:{
        p1:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Lateral Raise (light)'],triA:[R('DB Renegade Row w/Push Up','compound',3),R('DB Bench Press','compound',3),R('DB Push Press','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Chest Supported Row','compound',3),R('DB Single Arm Shoulder Press','compound',3),R('DB Bicep Curls','isolation',3)],triBNote:'Back to back. Rest after DB Bicep Curls.',core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Goblet Squat (light)'],triA:[R('DB Hang Clean & Press','compound',3),R('DB Front Squat','compound',3),R('DB Bulgarian Split Squat','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Sumo Deadlift','compound',3),R('DB Hip Thrust','compound',3),R('DB Single Leg Deadlift','compound',3)],triBNote:'Back to back. Rest after DB Single Leg Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Lateral Raise (light)'],triA:[R('DB Renegade Row w/Push Up','compound',3),R('DB Bench Press','compound',3),R('DB Push Press','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Chest Supported Row','compound',3),R('DB Single Arm Shoulder Press','compound',3),R('DB Bicep Curls','isolation',3)],triBNote:'Back to back. Rest after DB Bicep Curls.',core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Goblet Squat (light)'],triA:[R('DB Hang Clean & Press','compound',3),R('DB Front Squat','compound',3),R('DB Bulgarian Split Squat','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Sumo Deadlift','compound',3),R('DB Hip Thrust','compound',3),R('DB Single Leg Deadlift','compound',3)],triBNote:'Back to back. Rest after DB Single Leg Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Lateral Raise (light)'],triA:[R('DB Renegade Row w/Push Up','compound',3),R('DB Bench Press','compound',3),R('DB Push Press','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Chest Supported Row','compound',3),R('DB Single Arm Shoulder Press','compound',3),R('DB Bicep Curls','isolation',3)],triBNote:'Back to back. Rest after DB Bicep Curls.',core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Goblet Squat (light)'],triA:[R('DB Hang Clean & Press','compound',3),R('DB Front Squat','compound',3),R('DB Bulgarian Split Squat','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Sumo Deadlift','compound',3),R('DB Hip Thrust','compound',3),R('DB Single Leg Deadlift','compound',3)],triBNote:'Back to back. Rest after DB Single Leg Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]}
    ]
      },
      advanced:{
        p1:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Lateral Raise (light)'],triA:[R('DB Renegade Row w/Push Up','compound',4),R('DB Bench Press','compound',4),R('DB Push Press','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Chest Supported Row','compound',4),R('DB Single Arm Shoulder Press','compound',4),R('DB Bicep Curls','isolation',4)],triBNote:'Back to back. Rest after DB Bicep Curls.',core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Goblet Squat (light)'],triA:[R('DB Hang Clean & Press','compound',4),R('DB Front Squat','compound',4),R('DB Bulgarian Split Squat','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Sumo Deadlift','compound',4),R('DB Hip Thrust','compound',4),R('DB Single Leg Deadlift','compound',4)],triBNote:'Back to back. Rest after DB Single Leg Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Lateral Raise (light)'],triA:[R('DB Renegade Row w/Push Up','compound',4),R('DB Bench Press','compound',4),R('DB Push Press','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Chest Supported Row','compound',4),R('DB Single Arm Shoulder Press','compound',4),R('DB Bicep Curls','isolation',4)],triBNote:'Back to back. Rest after DB Bicep Curls.',core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Goblet Squat (light)'],triA:[R('DB Hang Clean & Press','compound',4),R('DB Front Squat','compound',4),R('DB Bulgarian Split Squat','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Sumo Deadlift','compound',4),R('DB Hip Thrust','compound',4),R('DB Single Leg Deadlift','compound',4)],triBNote:'Back to back. Rest after DB Single Leg Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Lateral Raise (light)'],triA:[R('DB Renegade Row w/Push Up','compound',5),R('DB Bench Press','compound',4),R('DB Push Press','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Chest Supported Row','compound',4),R('DB Single Arm Shoulder Press','compound',4),R('DB Bicep Curls','isolation',4)],triBNote:'Back to back. Rest after DB Bicep Curls.',core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Goblet Squat (light)'],triA:[R('DB Hang Clean & Press','compound',5),R('DB Front Squat','compound',4),R('DB Bulgarian Split Squat','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Sumo Deadlift','compound',4),R('DB Hip Thrust','compound',4),R('DB Single Leg Deadlift','compound',4)],triBNote:'Back to back. Rest after DB Single Leg Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]}
    ]
      }
    },
    health:{
      beginner:{
        p1:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Reverse Fly (light)'],triA:[R('DB Bench Press','compound',2),R('DB Chest Supported Row','compound',2),R('DB External Rotations','isolation',2)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Bent Over Row','compound',2),R('DB Reverse Fly','isolation',2),R('DB Lateral Raise','isolation',2)],triBNote:'Back to back. Rest after DB Bicep Curls.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Side Plank','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Glute Based Step Ups (light)'],triA:[R('DB Reverse Lunges','compound',2),R('DB Glute Based Step Ups','compound',2),R('DB Hip Thrust','compound',2)],triANote:'Back to back. Rest after DB Glute Based Step Ups.',triB:[R('DB Single Leg Glute Bridge','compound',2),R('DB Sumo Deadlift','compound',2),R('DB Goblet Squat','compound',2)],triBNote:'Back to back. Rest after DB Sumo Deadlift.',core:[R('Side Plank','core',2),R('Heel Taps','core',2),R('Leg Raises','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Reverse Fly (light)'],triA:[R('DB Bench Press','compound',3),R('DB Chest Supported Row','compound',3),R('DB External Rotations','isolation',3)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Single Arm Shoulder Press','compound',3),R('DB Reverse Fly','isolation',3),R('DB Bicep Curls','isolation',3)],triBNote:'Back to back. Rest after DB Bicep Curls.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Side Plank','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Glute Based Step Ups (light)'],triA:[R('DB Bulgarian Split Squat','compound',3),R('DB Single Leg Deadlift','compound',3),R('DB Glute Based Step Ups','compound',3)],triANote:'Back to back. Rest after DB Glute Based Step Ups.',triB:[R('DB Single Leg Hip Thrust','compound',3),R('DB Reverse Lunges','compound',3),R('DB Sumo Deadlift','compound',3)],triBNote:'Back to back. Rest after DB Sumo Deadlift.',core:[R('Side Plank','core',2),R('Heel Taps','core',2),R('Leg Raises','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Reverse Fly (light)'],triA:[R('DB Bench Press','compound',3),R('DB Chest Supported Row','compound',3),R('DB External Rotations','isolation',3)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Single Arm Shoulder Press','compound',3),R('DB Reverse Fly','isolation',3),R('DB Bicep Curls','isolation',3)],triBNote:'Back to back. Rest after DB Bicep Curls.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Side Plank','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Glute Based Step Ups (light)'],triA:[R('DB Bulgarian Split Squat','compound',3),R('DB Single Leg Deadlift','compound',3),R('DB Glute Based Step Ups','compound',3)],triANote:'Back to back. Rest after DB Glute Based Step Ups.',triB:[R('DB Single Leg Hip Thrust','compound',3),R('DB Reverse Lunges','compound',3),R('DB Sumo Deadlift','compound',3)],triBNote:'Back to back. Rest after DB Sumo Deadlift.',core:[R('Side Plank','core',2),R('Heel Taps','core',2),R('Leg Raises','core',2)]}
    ]
      },
      intermediate:{
        p1:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Reverse Fly (light)'],triA:[R('DB Bench Press','compound',3),R('DB Chest Supported Row','compound',3),R('DB External Rotations','isolation',3)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Single Arm Shoulder Press','compound',3),R('DB Reverse Fly','isolation',3),R('DB Bicep Curls','isolation',3)],triBNote:'Back to back. Rest after DB Bicep Curls.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Side Plank','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Glute Based Step Ups (light)'],triA:[R('DB Bulgarian Split Squat','compound',3),R('DB Single Leg Deadlift','compound',3),R('DB Glute Based Step Ups','compound',3)],triANote:'Back to back. Rest after DB Glute Based Step Ups.',triB:[R('DB Single Leg Hip Thrust','compound',3),R('DB Reverse Lunges','compound',3),R('DB Sumo Deadlift','compound',3)],triBNote:'Back to back. Rest after DB Sumo Deadlift.',core:[R('Side Plank','core',2),R('Heel Taps','core',2),R('Leg Raises','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Reverse Fly (light)'],triA:[R('DB Bench Press','compound',3),R('DB Chest Supported Row','compound',3),R('DB External Rotations','isolation',3)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Single Arm Shoulder Press','compound',3),R('DB Reverse Fly','isolation',3),R('DB Bicep Curls','isolation',3)],triBNote:'Back to back. Rest after DB Bicep Curls.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Side Plank','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Glute Based Step Ups (light)'],triA:[R('DB Bulgarian Split Squat','compound',3),R('DB Single Leg Deadlift','compound',3),R('DB Glute Based Step Ups','compound',3)],triANote:'Back to back. Rest after DB Glute Based Step Ups.',triB:[R('DB Single Leg Hip Thrust','compound',3),R('DB Reverse Lunges','compound',3),R('DB Sumo Deadlift','compound',3)],triBNote:'Back to back. Rest after DB Sumo Deadlift.',core:[R('Side Plank','core',2),R('Heel Taps','core',2),R('Leg Raises','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Reverse Fly (light)'],triA:[R('DB Bench Press','compound',3),R('DB Chest Supported Row','compound',3),R('DB External Rotations','isolation',3)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Single Arm Shoulder Press','compound',3),R('DB Reverse Fly','isolation',3),R('DB Bicep Curls','isolation',3)],triBNote:'Back to back. Rest after DB Bicep Curls.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Side Plank','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Glute Based Step Ups (light)'],triA:[R('DB Bulgarian Split Squat','compound',3),R('DB Single Leg Deadlift','compound',3),R('DB Glute Based Step Ups','compound',3)],triANote:'Back to back. Rest after DB Glute Based Step Ups.',triB:[R('DB Single Leg Hip Thrust','compound',3),R('DB Reverse Lunges','compound',3),R('DB Sumo Deadlift','compound',3)],triBNote:'Back to back. Rest after DB Sumo Deadlift.',core:[R('Side Plank','core',2),R('Heel Taps','core',2),R('Leg Raises','core',2)]}
    ]
      },
      advanced:{
        p1:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Reverse Fly (light)'],triA:[R('DB Bench Press','compound',4),R('DB Chest Supported Row','compound',4),R('DB External Rotations','isolation',4)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Single Arm Shoulder Press','compound',4),R('DB Reverse Fly','isolation',4),R('DB Bicep Curls','isolation',4)],triBNote:'Back to back. Rest after DB Bicep Curls.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Side Plank','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Glute Based Step Ups (light)'],triA:[R('DB Bulgarian Split Squat','compound',4),R('DB Single Leg Deadlift','compound',4),R('DB Glute Based Step Ups','compound',4)],triANote:'Back to back. Rest after DB Glute Based Step Ups.',triB:[R('DB Single Leg Hip Thrust','compound',4),R('DB Reverse Lunges','compound',4),R('DB Sumo Deadlift','compound',4)],triBNote:'Back to back. Rest after DB Sumo Deadlift.',core:[R('Side Plank','core',2),R('Heel Taps','core',2),R('Leg Raises','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Reverse Fly (light)'],triA:[R('DB Bench Press','compound',4),R('DB Chest Supported Row','compound',4),R('DB External Rotations','isolation',4)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Single Arm Shoulder Press','compound',4),R('DB Reverse Fly','isolation',4),R('DB Bicep Curls','isolation',4)],triBNote:'Back to back. Rest after DB Bicep Curls.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Side Plank','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Glute Based Step Ups (light)'],triA:[R('DB Bulgarian Split Squat','compound',4),R('DB Single Leg Deadlift','compound',4),R('DB Glute Based Step Ups','compound',4)],triANote:'Back to back. Rest after DB Glute Based Step Ups.',triB:[R('DB Single Leg Hip Thrust','compound',4),R('DB Reverse Lunges','compound',4),R('DB Sumo Deadlift','compound',4)],triBNote:'Back to back. Rest after DB Sumo Deadlift.',core:[R('Side Plank','core',2),R('Heel Taps','core',2),R('Leg Raises','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Upper Body',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Reverse Fly (light)'],triA:[R('DB Bench Press','compound',5),R('DB Chest Supported Row','compound',4),R('DB External Rotations','isolation',4)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Single Arm Shoulder Press','compound',4),R('DB Reverse Fly','isolation',4),R('DB Bicep Curls','isolation',4)],triBNote:'Back to back. Rest after DB Bicep Curls.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Side Plank','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Glute Based Step Ups (light)'],triA:[R('DB Bulgarian Split Squat','compound',5),R('DB Single Leg Deadlift','compound',4),R('DB Glute Based Step Ups','compound',4)],triANote:'Back to back. Rest after DB Glute Based Step Ups.',triB:[R('DB Single Leg Hip Thrust','compound',4),R('DB Reverse Lunges','compound',4),R('DB Sumo Deadlift','compound',4)],triBNote:'Back to back. Rest after DB Sumo Deadlift.',core:[R('Side Plank','core',2),R('Heel Taps','core',2),R('Leg Raises','core',2)]}
    ]
      }
    }
  },
  home_db_3:{
    loss:{
    beginner:{
      p1:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Lateral Raise (light)'],
       triA:[R('DB Floor Press','compound',2),R('DB Chest Fly','isolation',2),R('Push Ups','compound',2)],triANote:'Back to back. Rest after Push Ups.',
       triB:[R('DB Seated Shoulder Press','compound',2),R('DB Lateral Raise','isolation',2),R('Overhead Extension','isolation',2)],triBNote:'Back to back. Rest after Overhead Extension.',
       core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 2 — Pull',warmup:['10 DB External Rotations','10 DB Single Arm Row (light)','10 DB Reverse Fly (light)'],
       triA:[R('DB Single Arm Row','compound',2),R('DB Bent Over Row','compound',2),R('DB Reverse Fly','isolation',2)],triANote:'Back to back. Rest after DB Reverse Fly.',
       triB:[R('DB Bicep Curls','isolation',2),R('DB Hammer Curls','isolation',2),R('DB Alt Bicep Curl','isolation',2)],triBNote:'Back to back. Rest after DB Alt Bicep Curl.',
       core:[R('Bicycle Crunches','core',2),R('Flutter Kicks','core',2),R('Side Plank','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Alt Lunges (light)'],
       triA:[R('DB Goblet Squat','compound',2),R('DB Alt Lunges','compound',2),R('DB Sumo Deadlift','compound',2)],triANote:'Back to back. Rest after DB Sumo Deadlift.',
       triB:[R('DB Hip Thrust','compound',2),R('DB Reverse Lunges','compound',2),R('Single Leg Glute Bridge','isolation',2)],triBNote:'Back to back. Rest after Single Leg Glute Bridge.',
       core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Plank Taps','core',2)]}
    ],
      p2:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Lateral Raise (light)'],
       triA:[R('DB Floor Press','compound',3),R('DB Chest Fly','isolation',3),R('Push Ups','compound',3)],triANote:'Back to back. Rest after Push Ups.',
       triB:[R('DB Seated Shoulder Press','compound',3),R('DB Lateral Raise','isolation',3),R('Overhead Extension','isolation',3)],triBNote:'Back to back. Rest after Overhead Extension.',
       core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 2 — Pull',warmup:['10 DB External Rotations','10 DB Single Arm Row (light)','10 DB Reverse Fly (light)'],
       triA:[R('DB Single Arm Row','compound',3),R('DB Bent Over Row','compound',3),R('DB Reverse Fly','isolation',3)],triANote:'Back to back. Rest after DB Reverse Fly.',
       triB:[R('DB Bicep Curls','isolation',3),R('DB Hammer Curls','isolation',3),R('DB Alt Bicep Curl','isolation',3)],triBNote:'Back to back. Rest after DB Alt Bicep Curl.',
       core:[R('Bicycle Crunches','core',2),R('Flutter Kicks','core',2),R('Side Plank','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Alt Lunges (light)'],
       triA:[R('DB Goblet Squat','compound',3),R('DB Alt Lunges','compound',3),R('DB Sumo Deadlift','compound',3)],triANote:'Back to back. Rest after DB Sumo Deadlift.',
       triB:[R('DB Hip Thrust','compound',3),R('DB Reverse Lunges','compound',3),R('DB Single Leg Glute Bridge','isolation',3)],triBNote:'Back to back. Rest after DB Single Leg Glute Bridge.',
       core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Plank Taps','core',2)]}
    ],
      p3:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 DB Bench Press (light)','10 DB Lateral Raise'],
       triA:[R('DB Bench Press','compound',3),R('DB Incline Press','compound',3),R('Dips','compound',3)],triANote:'Back to back. Rest after Dips.',
       triB:[R('DB Seated Shoulder Press','compound',3),R('DB Lateral Raise','isolation',3),R('DB Push Press','compound',3)],triBNote:'Back to back. Rest after DB Push Press.',
       core:[R('Bicycle Crunches','core',2),R('Plank Hold','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull',warmup:['10 DB External Rotations','10 DB Single Arm Row (light)','10 DB Reverse Fly (light)'],
       triA:[R('DB Single Arm Gorilla Row','compound',3),R('DB Bent Over Row','compound',3),R('DB Reverse Fly','isolation',3)],triANote:'Back to back. Rest after DB Reverse Fly.',
       triB:[R('DB Renegade Row','compound',3),R('DB Bicep Curls','isolation',3),R('DB Hammer Curls','isolation',3)],triBNote:'Back to back. Rest after DB Hammer Curls.',
       core:[R('Russian Twists','core',2),R('Flutter Kicks','core',2),R('Hollow Hold','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Reverse Lunges'],
       triA:[R('DB Goblet Squat','compound',3),R('DB Bulgarian Split Squat','compound',3),R('DB Sumo Deadlift','compound',3)],triANote:'Back to back. Rest after DB Sumo Deadlift.',
       triB:[R('DB Single Leg Deadlift','compound',3),R('DB Hip Thrust','compound',3),R('DB Single Leg Hip Thrust','isolation',3)],triBNote:'Back to back. Rest after DB Single Leg Hip Thrust.',
       core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank Hip Dips','core',2)]}
    ],
    },
    intermediate:{
      p1:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 DB Floor Press (light)','10 DB Lateral Raise'],
       triA:[R('DB Bench Press','compound',3),R('DB Chest Fly','isolation',3),R('Dips','compound',3)],triANote:'Back to back. Rest after Dips.',
       triB:[R('DB Seated Shoulder Press','compound',3),R('DB Lateral Raise','isolation',3),R('DB Push Press','compound',3)],triBNote:'Back to back. Rest after DB Push Press.',
       core:[R('Bicycle Crunches','core',2),R('Plank Hold','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull',warmup:['10 DB External Rotations','10 DB Single Arm Row (light)','10 DB Reverse Fly (light)'],
       triA:[R('DB Single Arm Row','compound',3),R('DB Bent Over Row','compound',3),R('DB Reverse Fly','isolation',3)],triANote:'Back to back. Rest after DB Reverse Fly.',
       triB:[R('DB Renegade Row','compound',3),R('DB Bicep Curls','isolation',3),R('DB Hammer Curls','isolation',3)],triBNote:'Back to back. Rest after DB Hammer Curls.',
       core:[R('Russian Twists','core',2),R('Flutter Kicks','core',2),R('Hollow Hold','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Reverse Lunges'],
       triA:[R('DB Goblet Squat','compound',3),R('DB Reverse Lunges','compound',3),R('DB Sumo Deadlift','compound',3)],triANote:'Back to back. Rest after DB Sumo Deadlift.',
       triB:[R('DB Single Leg Deadlift','compound',3),R('DB Hip Thrust','compound',3),R('DB Single Leg Glute Bridge','isolation',3)],triBNote:'Back to back. Rest after DB Single Leg Glute Bridge.',
       core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]}
    ],
      p2:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 DB Floor Press (light)','10 DB Lateral Raise'],
       triA:[R('DB Bench Press','compound',3),R('DB Incline Press','compound',3),R('Dips','compound',3)],triANote:'Back to back. Rest after Dips.',
       triB:[R('DB Seated Shoulder Press','compound',3),R('DB Lateral Raise','isolation',3),R('DB Push Press','compound',3)],triBNote:'Back to back. Rest after DB Push Press.',
       core:[R('Bicycle Crunches','core',2),R('Plank Hold','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull',warmup:['10 DB External Rotations','10 DB Single Arm Row (light)','10 DB Reverse Fly (light)'],
       triA:[R('DB Single Arm Gorilla Row','compound',3),R('DB Bent Over Row','compound',3),R('DB Reverse Fly','isolation',3)],triANote:'Back to back. Rest after DB Reverse Fly.',
       triB:[R('DB Renegade Row','compound',3),R('DB Bicep Curls','isolation',3),R('DB Hammer Curls','isolation',3)],triBNote:'Back to back. Rest after DB Hammer Curls.',
       core:[R('Russian Twists','core',2),R('Flutter Kicks','core',2),R('Hollow Hold','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Reverse Lunges'],
       triA:[R('DB Goblet Squat','compound',3),R('DB Bulgarian Split Squat','compound',3),R('DB Sumo Deadlift','compound',3)],triANote:'Back to back. Rest after DB Sumo Deadlift.',
       triB:[R('DB Single Leg Deadlift','compound',3),R('DB Hip Thrust','compound',3),R('DB Single Leg Hip Thrust','isolation',3)],triBNote:'Back to back. Rest after DB Single Leg Hip Thrust.',
       core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank Hip Dips','core',2)]}
    ],
      p3:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 DB Bench Press (light)','10 DB Push Press (light)'],
       triA:[R('DB Bench Press','compound',4),R('DB Incline Press','compound',4),R('DB Incline Fly','isolation',3)],triANote:'Back to back. Rest after DB Incline Fly.',
       triB:[R('DB Single Arm Shoulder Press','compound',4),R('DB Lateral Raise','isolation',3),R('DB Skull Crushers','isolation',3)],triBNote:'Back to back. Rest after DB Skull Crushers.',
       core:[R('Hollow Rocks','core',2),R('DB Plank Pull Through','core',2),R('Walking Plank','core',2)]},
      {name:'Day 2 — Pull',warmup:['10 DB External Rotations','10 DB Bent Over Row (light)','10 DB Reverse Fly (light)'],
       triA:[R('DB Single Arm Gorilla Row','compound',4),R('DB Chest Supported Row','compound',3),R('DB Reverse Fly','isolation',3)],triANote:'Back to back. Rest after DB Reverse Fly.',
       triB:[R('DB Renegade Row w/Push Up','compound',3),R('DB Concentrated Curl','isolation',3),R('DB Hammer Curls','isolation',3)],triBNote:'Back to back. Rest after DB Hammer Curls.',
       core:[R('Hollow Hold','core',2),R('Leg Raises','core',2),R('Russian Twists','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 DB Single Leg Deadlift (light)','10 DB Bulgarian Split Squat (light)'],
       triA:[R('DB Front Squat','compound',4),R('DB Bulgarian Split Squat','compound',4),R('DB Glute Based Step Ups','compound',3)],triANote:'Back to back. Rest after DB Glute Based Step Ups.',
       triB:[R('DB Single Leg Deadlift','compound',4),R('DB Hip Thrust','compound',4),R('DB Single Leg Hip Thrust','isolation',3)],triBNote:'Back to back. Rest after DB Single Leg Hip Thrust.',
       core:[R('Hollow Hold','core',2),R('Side Plank Hip Dips','core',2),R('Leg Raises','core',2)]}
    ],
    },
    advanced:{
      p1:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 DB Bench Press (light)','10 DB Push Press (light)'],
       triA:[R('DB Bench Press','compound',4),R('DB Incline Press','compound',4),R('DB Incline Fly','isolation',3)],triANote:'Back to back. Rest after DB Incline Fly.',
       triB:[R('DB Single Arm Shoulder Press','compound',4),R('DB Lateral Raise','isolation',3),R('DB Skull Crushers','isolation',3)],triBNote:'Back to back. Rest after DB Skull Crushers.',
       core:[R('Hollow Rocks','core',2),R('DB Plank Pull Through','core',2),R('Walking Plank','core',2)]},
      {name:'Day 2 — Pull',warmup:['10 DB External Rotations','10 DB Bent Over Row (light)','10 DB Reverse Fly (light)'],
       triA:[R('DB Single Arm Gorilla Row','compound',4),R('DB Chest Supported Row','compound',3),R('DB Reverse Fly','isolation',3)],triANote:'Back to back. Rest after DB Reverse Fly.',
       triB:[R('DB Renegade Row w/Push Up','compound',3),R('DB Concentrated Curl','isolation',3),R('DB Single Arm Preacher Curl','isolation',3)],triBNote:'Back to back. Rest after DB Single Arm Preacher Curl.',
       core:[R('Hollow Hold','core',2),R('Leg Raises','core',2),R('Russian Twists','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 DB Single Leg Deadlift (light)','10 DB Bulgarian Split Squat (light)'],
       triA:[R('DB Front Squat','compound',4),R('DB Bulgarian Split Squat','compound',4),R('DB Glute Based Step Ups','compound',3)],triANote:'Back to back. Rest after DB Glute Based Step Ups.',
       triB:[R('DB Single Leg Deadlift','compound',4),R('DB Hip Thrust','compound',4),R('DB Single Leg Hip Thrust','isolation',3)],triBNote:'Back to back. Rest after DB Single Leg Hip Thrust.',
       core:[R('Hollow Hold','core',2),R('Side Plank Hip Dips','core',2),R('Leg Raises','core',2)]}
    ],
      p2:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 DB Bench Press (light)','10 DB Push Press (light)'],
       triA:[R('DB Bench Press','compound',4),R('DB Incline Press','compound',4),R('DB Incline Fly','isolation',4)],triANote:'Back to back. Rest after DB Incline Fly.',
       triB:[R('DB Single Arm Shoulder Press','compound',4),R('DB Lateral Raise','isolation',4),R('DB Skull Crushers','isolation',4)],triBNote:'Back to back. Rest after DB Skull Crushers.',
       core:[R('Hollow Rocks','core',2),R('DB Plank Pull Through','core',2),R('Walking Plank','core',2)]},
      {name:'Day 2 — Pull',warmup:['10 DB External Rotations','10 DB Bent Over Row (light)','10 DB Reverse Fly (light)'],
       triA:[R('DB Single Arm Gorilla Row','compound',4),R('DB Chest Supported Row','compound',4),R('DB Reverse Fly','isolation',4)],triANote:'Back to back. Rest after DB Reverse Fly.',
       triB:[R('DB Renegade Row w/Push Up','compound',4),R('DB Concentrated Curl','isolation',4),R('DB Single Arm Preacher Curl','isolation',4)],triBNote:'Back to back. Rest after DB Single Arm Preacher Curl.',
       core:[R('Hollow Hold','core',2),R('Leg Raises','core',2),R('Russian Twists','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 DB Single Leg Deadlift (light)','10 DB Bulgarian Split Squat (light)'],
       triA:[R('DB Front Squat','compound',4),R('DB Bulgarian Split Squat','compound',4),R('DB Glute Based Step Ups','compound',4)],triANote:'Back to back. Rest after DB Glute Based Step Ups.',
       triB:[R('DB Single Leg Deadlift','compound',4),R('DB Hip Thrust','compound',4),R('DB Single Leg Hip Thrust','isolation',4)],triBNote:'Back to back. Rest after DB Single Leg Hip Thrust.',
       core:[R('Hollow Hold','core',2),R('Side Plank Hip Dips','core',2),R('Leg Raises','core',2)]}
    ],
      p3:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 DB Bench Press (light)','10 DB Push Press (light)'],
       triA:[R('DB Bench Press','compound',5),R('DB Incline Press','compound',4),R('DB Incline Fly','isolation',4)],triANote:'Back to back. Rest after DB Incline Fly.',
       triB:[R('DB Single Arm Shoulder Press','compound',4),R('DB Lateral Raise','isolation',4),R('DB Skull Crushers','isolation',4)],triBNote:'Back to back. Rest after DB Skull Crushers.',
       core:[R('Hollow Rocks','core',2),R('Side Plank Hip Dips','core',2),R('DB Plank Pull Through','core',2)]},
      {name:'Day 2 — Pull',warmup:['10 DB External Rotations','10 DB Bent Over Row (light)','10 DB Reverse Fly (light)'],
       triA:[R('DB Single Arm Gorilla Row','compound',5),R('DB Chest Supported Row','compound',4),R('DB Reverse Fly','isolation',4)],triANote:'Back to back. Rest after DB Reverse Fly.',
       triB:[R('DB Renegade Row w/Push Up','compound',4),R('DB Concentrated Curl','isolation',4),R('DB Single Arm Preacher Curl','isolation',4)],triBNote:'Back to back. Rest after DB Single Arm Preacher Curl.',
       core:[R('Hollow Hold','core',2),R('Leg Raises','core',2),R('Hollow Rocks','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 DB Single Leg Deadlift (light)','10 DB Bulgarian Split Squat (light)'],
       triA:[R('DB Front Squat','compound',5),R('DB Bulgarian Split Squat','compound',4),R('DB Glute Based Step Ups','compound',4)],triANote:'Back to back. Rest after DB Glute Based Step Ups.',
       triB:[R('DB Single Leg Deadlift','compound',5),R('DB Hip Thrust','compound',4),R('DB Single Leg Hip Thrust','isolation',4)],triBNote:'Back to back. Rest after DB Single Leg Hip Thrust.',
       core:[R('Hollow Hold','core',2),R('Leg Raises','core',2),R('Hollow Rocks','core',2)]}
    ],
    },
  },
    muscle:{
      beginner:{
        p1:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Lateral Raise (light)'],triA:[R('DB Bench Press','compound',2),R('Push Ups','compound',2),R('DB Lateral Raise','isolation',2)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Push Press','compound',2),R('DB Skull Crushers','isolation',2),R('DB External Rotations','isolation',2)],triBNote:'Back to back. Rest after DB Lateral Raise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 DB Reverse Fly (light)','10 DB Chest Supported Row (light)'],triA:[R('DB Chest Supported Row','compound',2),R('DB Bent Over Row','compound',2),R('DB Bicep Curls','isolation',2)],triANote:'Back to back. Rest after DB Bent Over Row.',triB:[R('DB Reverse Fly','isolation',2),R('DB External Rotations','isolation',2),R('DB Hammer Curls','isolation',2)],triBNote:'Back to back. Rest after DB Concentrated Curl.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Goblet Squat (light)'],triA:[R('DB Goblet Squat','compound',2),R('DB Reverse Lunges','compound',2),R('DB Hip Thrust','compound',2)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Alt Lunges','compound',2),R('DB Glute Based Step Ups','compound',2),R('DB Sumo Deadlift','compound',2)],triBNote:'Back to back. Rest after DB Single Leg Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Lateral Raise (light)'],triA:[R('DB Renegade Row w/Push Up','compound',3),R('DB Bench Press','compound',3),R('DB Push Press','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Single Arm Shoulder Press','compound',3),R('DB Skull Crushers','isolation',3),R('DB Lateral Raise','isolation',3)],triBNote:'Back to back. Rest after DB Lateral Raise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 DB Reverse Fly (light)','10 DB Chest Supported Row (light)'],triA:[R('DB Renegade Row w/Push Up','compound',3),R('DB Chest Supported Row','compound',3),R('DB Bent Over Row','compound',3)],triANote:'Back to back. Rest after DB Bent Over Row.',triB:[R('DB Reverse Fly','isolation',3),R('DB Bicep Curls','isolation',3),R('DB Concentrated Curl','isolation',3)],triBNote:'Back to back. Rest after DB Concentrated Curl.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Goblet Squat (light)'],triA:[R('DB Hang Clean & Press','compound',3),R('DB Front Squat','compound',3),R('DB Bulgarian Split Squat','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Sumo Deadlift','compound',3),R('DB Hip Thrust','compound',3),R('DB Single Leg Deadlift','compound',3)],triBNote:'Back to back. Rest after DB Single Leg Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Lateral Raise (light)'],triA:[R('DB Renegade Row w/Push Up','compound',3),R('DB Bench Press','compound',3),R('DB Push Press','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Single Arm Shoulder Press','compound',3),R('DB Skull Crushers','isolation',3),R('DB Lateral Raise','isolation',3)],triBNote:'Back to back. Rest after DB Lateral Raise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 DB Reverse Fly (light)','10 DB Chest Supported Row (light)'],triA:[R('DB Renegade Row w/Push Up','compound',3),R('DB Chest Supported Row','compound',3),R('DB Bent Over Row','compound',3)],triANote:'Back to back. Rest after DB Bent Over Row.',triB:[R('DB Reverse Fly','isolation',3),R('DB Bicep Curls','isolation',3),R('DB Concentrated Curl','isolation',3)],triBNote:'Back to back. Rest after DB Concentrated Curl.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Goblet Squat (light)'],triA:[R('DB Hang Clean & Press','compound',3),R('DB Front Squat','compound',3),R('DB Bulgarian Split Squat','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Sumo Deadlift','compound',3),R('DB Hip Thrust','compound',3),R('DB Single Leg Deadlift','compound',3)],triBNote:'Back to back. Rest after DB Single Leg Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ]
      },
      intermediate:{
        p1:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Lateral Raise (light)'],triA:[R('DB Renegade Row w/Push Up','compound',3),R('DB Bench Press','compound',3),R('DB Push Press','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Single Arm Shoulder Press','compound',3),R('DB Skull Crushers','isolation',3),R('DB Lateral Raise','isolation',3)],triBNote:'Back to back. Rest after DB Lateral Raise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 DB Reverse Fly (light)','10 DB Chest Supported Row (light)'],triA:[R('DB Renegade Row w/Push Up','compound',3),R('DB Chest Supported Row','compound',3),R('DB Bent Over Row','compound',3)],triANote:'Back to back. Rest after DB Bent Over Row.',triB:[R('DB Reverse Fly','isolation',3),R('DB Bicep Curls','isolation',3),R('DB Concentrated Curl','isolation',3)],triBNote:'Back to back. Rest after DB Concentrated Curl.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Goblet Squat (light)'],triA:[R('DB Hang Clean & Press','compound',3),R('DB Front Squat','compound',3),R('DB Bulgarian Split Squat','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Sumo Deadlift','compound',3),R('DB Hip Thrust','compound',3),R('DB Single Leg Deadlift','compound',3)],triBNote:'Back to back. Rest after DB Single Leg Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Lateral Raise (light)'],triA:[R('DB Renegade Row w/Push Up','compound',3),R('DB Bench Press','compound',3),R('DB Push Press','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Single Arm Shoulder Press','compound',3),R('DB Skull Crushers','isolation',3),R('DB Lateral Raise','isolation',3)],triBNote:'Back to back. Rest after DB Lateral Raise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 DB Reverse Fly (light)','10 DB Chest Supported Row (light)'],triA:[R('DB Renegade Row w/Push Up','compound',3),R('DB Chest Supported Row','compound',3),R('DB Bent Over Row','compound',3)],triANote:'Back to back. Rest after DB Bent Over Row.',triB:[R('DB Reverse Fly','isolation',3),R('DB Bicep Curls','isolation',3),R('DB Concentrated Curl','isolation',3)],triBNote:'Back to back. Rest after DB Concentrated Curl.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Goblet Squat (light)'],triA:[R('DB Hang Clean & Press','compound',3),R('DB Front Squat','compound',3),R('DB Bulgarian Split Squat','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Sumo Deadlift','compound',3),R('DB Hip Thrust','compound',3),R('DB Single Leg Deadlift','compound',3)],triBNote:'Back to back. Rest after DB Single Leg Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Lateral Raise (light)'],triA:[R('DB Renegade Row w/Push Up','compound',3),R('DB Bench Press','compound',3),R('DB Push Press','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Single Arm Shoulder Press','compound',3),R('DB Skull Crushers','isolation',3),R('DB Lateral Raise','isolation',3)],triBNote:'Back to back. Rest after DB Lateral Raise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 DB Reverse Fly (light)','10 DB Chest Supported Row (light)'],triA:[R('DB Renegade Row w/Push Up','compound',3),R('DB Chest Supported Row','compound',3),R('DB Bent Over Row','compound',3)],triANote:'Back to back. Rest after DB Bent Over Row.',triB:[R('DB Reverse Fly','isolation',3),R('DB Bicep Curls','isolation',3),R('DB Concentrated Curl','isolation',3)],triBNote:'Back to back. Rest after DB Concentrated Curl.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Goblet Squat (light)'],triA:[R('DB Hang Clean & Press','compound',3),R('DB Front Squat','compound',3),R('DB Bulgarian Split Squat','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Sumo Deadlift','compound',3),R('DB Hip Thrust','compound',3),R('DB Single Leg Deadlift','compound',3)],triBNote:'Back to back. Rest after DB Single Leg Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ]
      },
      advanced:{
        p1:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Lateral Raise (light)'],triA:[R('DB Renegade Row w/Push Up','compound',4),R('DB Bench Press','compound',4),R('DB Push Press','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Single Arm Shoulder Press','compound',4),R('DB Skull Crushers','isolation',4),R('DB Lateral Raise','isolation',4)],triBNote:'Back to back. Rest after DB Lateral Raise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 DB Reverse Fly (light)','10 DB Chest Supported Row (light)'],triA:[R('DB Renegade Row w/Push Up','compound',4),R('DB Chest Supported Row','compound',4),R('DB Bent Over Row','compound',4)],triANote:'Back to back. Rest after DB Bent Over Row.',triB:[R('DB Reverse Fly','isolation',4),R('DB Bicep Curls','isolation',4),R('DB Concentrated Curl','isolation',4)],triBNote:'Back to back. Rest after DB Concentrated Curl.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Goblet Squat (light)'],triA:[R('DB Hang Clean & Press','compound',4),R('DB Front Squat','compound',4),R('DB Bulgarian Split Squat','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Sumo Deadlift','compound',4),R('DB Hip Thrust','compound',4),R('DB Single Leg Deadlift','compound',4)],triBNote:'Back to back. Rest after DB Single Leg Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Lateral Raise (light)'],triA:[R('DB Renegade Row w/Push Up','compound',4),R('DB Bench Press','compound',4),R('DB Push Press','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Single Arm Shoulder Press','compound',4),R('DB Skull Crushers','isolation',4),R('DB Lateral Raise','isolation',4)],triBNote:'Back to back. Rest after DB Lateral Raise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 DB Reverse Fly (light)','10 DB Chest Supported Row (light)'],triA:[R('DB Renegade Row w/Push Up','compound',4),R('DB Chest Supported Row','compound',4),R('DB Bent Over Row','compound',4)],triANote:'Back to back. Rest after DB Bent Over Row.',triB:[R('DB Reverse Fly','isolation',4),R('DB Bicep Curls','isolation',4),R('DB Concentrated Curl','isolation',4)],triBNote:'Back to back. Rest after DB Concentrated Curl.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Goblet Squat (light)'],triA:[R('DB Hang Clean & Press','compound',4),R('DB Front Squat','compound',4),R('DB Bulgarian Split Squat','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Sumo Deadlift','compound',4),R('DB Hip Thrust','compound',4),R('DB Single Leg Deadlift','compound',4)],triBNote:'Back to back. Rest after DB Single Leg Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Lateral Raise (light)'],triA:[R('DB Renegade Row w/Push Up','compound',5),R('DB Bench Press','compound',4),R('DB Push Press','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Single Arm Shoulder Press','compound',4),R('DB Skull Crushers','isolation',4),R('DB Lateral Raise','isolation',4)],triBNote:'Back to back. Rest after DB Lateral Raise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 DB Reverse Fly (light)','10 DB Chest Supported Row (light)'],triA:[R('DB Renegade Row w/Push Up','compound',5),R('DB Chest Supported Row','compound',4),R('DB Bent Over Row','compound',4)],triANote:'Back to back. Rest after DB Bent Over Row.',triB:[R('DB Reverse Fly','isolation',4),R('DB Bicep Curls','isolation',4),R('DB Concentrated Curl','isolation',4)],triBNote:'Back to back. Rest after DB Concentrated Curl.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Goblet Squat (light)'],triA:[R('DB Hang Clean & Press','compound',5),R('DB Front Squat','compound',4),R('DB Bulgarian Split Squat','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Sumo Deadlift','compound',4),R('DB Hip Thrust','compound',4),R('DB Single Leg Deadlift','compound',4)],triBNote:'Back to back. Rest after DB Single Leg Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ]
      }
    },
    health:{
      beginner:{
        p1:[
      {name:'Day 1 — Push & Stability',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Reverse Fly (light)'],triA:[R('DB Bench Press','compound',2),R('DB Chest Supported Row','compound',2),R('DB External Rotations','isolation',2)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Single Arm Shoulder Press','compound',2),R('DB Reverse Fly','isolation',2),R('DB Lateral Raise','isolation',2)],triBNote:'Back to back. Rest after DB Lateral Raise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 DB Reverse Fly (light)','10 DB Chest Supported Row (light)'],triA:[R('DB Chest Supported Row','compound',2),R('DB Bent Over Row','compound',2),R('DB External Rotations','isolation',2)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Reverse Fly','isolation',2),R('DB Bicep Curls','isolation',2),R('DB Hammer Curls','isolation',2)],triBNote:'Back to back. Rest after DB Hammer Curls.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Glute Based Step Ups (light)'],triA:[R('DB Reverse Lunges','compound',2),R('DB Glute Based Step Ups','compound',2),R('DB Hip Thrust','compound',2)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Single Leg Glute Bridge','compound',2),R('DB Sumo Deadlift','compound',2),R('DB Goblet Squat','compound',2)],triBNote:'Back to back. Rest after DB Sumo Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Push & Stability',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Reverse Fly (light)'],triA:[R('DB Bench Press','compound',3),R('DB Chest Supported Row','compound',3),R('DB External Rotations','isolation',3)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Single Arm Shoulder Press','compound',3),R('DB Reverse Fly','isolation',3),R('DB Lateral Raise','isolation',3)],triBNote:'Back to back. Rest after DB Lateral Raise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 DB Reverse Fly (light)','10 DB Chest Supported Row (light)'],triA:[R('DB Chest Supported Row','compound',3),R('DB Bent Over Row','compound',3),R('DB External Rotations','isolation',3)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Reverse Fly','isolation',3),R('DB Bicep Curls','isolation',3),R('DB Hammer Curls','isolation',3)],triBNote:'Back to back. Rest after DB Hammer Curls.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Glute Based Step Ups (light)'],triA:[R('DB Single Leg Deadlift','compound',3),R('DB Bulgarian Split Squat','compound',3),R('DB Glute Based Step Ups','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Single Leg Hip Thrust','compound',3),R('DB Reverse Lunges','compound',3),R('DB Sumo Deadlift','compound',3)],triBNote:'Back to back. Rest after DB Sumo Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Push & Stability',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Reverse Fly (light)'],triA:[R('DB Bench Press','compound',3),R('DB Chest Supported Row','compound',3),R('DB External Rotations','isolation',3)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Single Arm Shoulder Press','compound',3),R('DB Reverse Fly','isolation',3),R('DB Lateral Raise','isolation',3)],triBNote:'Back to back. Rest after DB Lateral Raise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 DB Reverse Fly (light)','10 DB Chest Supported Row (light)'],triA:[R('DB Chest Supported Row','compound',3),R('DB Bent Over Row','compound',3),R('DB External Rotations','isolation',3)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Reverse Fly','isolation',3),R('DB Bicep Curls','isolation',3),R('DB Hammer Curls','isolation',3)],triBNote:'Back to back. Rest after DB Hammer Curls.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Glute Based Step Ups (light)'],triA:[R('DB Single Leg Deadlift','compound',3),R('DB Bulgarian Split Squat','compound',3),R('DB Glute Based Step Ups','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Single Leg Hip Thrust','compound',3),R('DB Reverse Lunges','compound',3),R('DB Sumo Deadlift','compound',3)],triBNote:'Back to back. Rest after DB Sumo Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ]
      },
      intermediate:{
        p1:[
      {name:'Day 1 — Push & Stability',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Reverse Fly (light)'],triA:[R('DB Bench Press','compound',3),R('DB Chest Supported Row','compound',3),R('DB External Rotations','isolation',3)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Single Arm Shoulder Press','compound',3),R('DB Reverse Fly','isolation',3),R('DB Lateral Raise','isolation',3)],triBNote:'Back to back. Rest after DB Lateral Raise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 DB Reverse Fly (light)','10 DB Chest Supported Row (light)'],triA:[R('DB Chest Supported Row','compound',3),R('DB Bent Over Row','compound',3),R('DB External Rotations','isolation',3)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Reverse Fly','isolation',3),R('DB Bicep Curls','isolation',3),R('DB Hammer Curls','isolation',3)],triBNote:'Back to back. Rest after DB Hammer Curls.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Glute Based Step Ups (light)'],triA:[R('DB Single Leg Deadlift','compound',3),R('DB Bulgarian Split Squat','compound',3),R('DB Glute Based Step Ups','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Single Leg Hip Thrust','compound',3),R('DB Reverse Lunges','compound',3),R('DB Sumo Deadlift','compound',3)],triBNote:'Back to back. Rest after DB Sumo Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Push & Stability',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Reverse Fly (light)'],triA:[R('DB Bench Press','compound',3),R('DB Chest Supported Row','compound',3),R('DB External Rotations','isolation',3)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Single Arm Shoulder Press','compound',3),R('DB Reverse Fly','isolation',3),R('DB Lateral Raise','isolation',3)],triBNote:'Back to back. Rest after DB Lateral Raise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 DB Reverse Fly (light)','10 DB Chest Supported Row (light)'],triA:[R('DB Chest Supported Row','compound',3),R('DB Bent Over Row','compound',3),R('DB External Rotations','isolation',3)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Reverse Fly','isolation',3),R('DB Bicep Curls','isolation',3),R('DB Hammer Curls','isolation',3)],triBNote:'Back to back. Rest after DB Hammer Curls.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Glute Based Step Ups (light)'],triA:[R('DB Single Leg Deadlift','compound',3),R('DB Bulgarian Split Squat','compound',3),R('DB Glute Based Step Ups','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Single Leg Hip Thrust','compound',3),R('DB Reverse Lunges','compound',3),R('DB Sumo Deadlift','compound',3)],triBNote:'Back to back. Rest after DB Sumo Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Push & Stability',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Reverse Fly (light)'],triA:[R('DB Bench Press','compound',3),R('DB Chest Supported Row','compound',3),R('DB External Rotations','isolation',3)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Single Arm Shoulder Press','compound',3),R('DB Reverse Fly','isolation',3),R('DB Lateral Raise','isolation',3)],triBNote:'Back to back. Rest after DB Lateral Raise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 DB Reverse Fly (light)','10 DB Chest Supported Row (light)'],triA:[R('DB Chest Supported Row','compound',3),R('DB Bent Over Row','compound',3),R('DB External Rotations','isolation',3)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Reverse Fly','isolation',3),R('DB Bicep Curls','isolation',3),R('DB Hammer Curls','isolation',3)],triBNote:'Back to back. Rest after DB Hammer Curls.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Glute Based Step Ups (light)'],triA:[R('DB Single Leg Deadlift','compound',3),R('DB Bulgarian Split Squat','compound',3),R('DB Glute Based Step Ups','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Single Leg Hip Thrust','compound',3),R('DB Reverse Lunges','compound',3),R('DB Sumo Deadlift','compound',3)],triBNote:'Back to back. Rest after DB Sumo Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ]
      },
      advanced:{
        p1:[
      {name:'Day 1 — Push & Stability',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Reverse Fly (light)'],triA:[R('DB Bench Press','compound',4),R('DB Chest Supported Row','compound',4),R('DB External Rotations','isolation',4)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Single Arm Shoulder Press','compound',4),R('DB Reverse Fly','isolation',4),R('DB Lateral Raise','isolation',4)],triBNote:'Back to back. Rest after DB Lateral Raise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 DB Reverse Fly (light)','10 DB Chest Supported Row (light)'],triA:[R('DB Chest Supported Row','compound',4),R('DB Bent Over Row','compound',4),R('DB External Rotations','isolation',4)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Reverse Fly','isolation',4),R('DB Bicep Curls','isolation',4),R('DB Hammer Curls','isolation',4)],triBNote:'Back to back. Rest after DB Hammer Curls.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Glute Based Step Ups (light)'],triA:[R('DB Single Leg Deadlift','compound',4),R('DB Bulgarian Split Squat','compound',4),R('DB Glute Based Step Ups','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Single Leg Hip Thrust','compound',4),R('DB Reverse Lunges','compound',4),R('DB Sumo Deadlift','compound',4)],triBNote:'Back to back. Rest after DB Sumo Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Push & Stability',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Reverse Fly (light)'],triA:[R('DB Bench Press','compound',4),R('DB Chest Supported Row','compound',4),R('DB External Rotations','isolation',4)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Single Arm Shoulder Press','compound',4),R('DB Reverse Fly','isolation',4),R('DB Lateral Raise','isolation',4)],triBNote:'Back to back. Rest after DB Lateral Raise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 DB Reverse Fly (light)','10 DB Chest Supported Row (light)'],triA:[R('DB Chest Supported Row','compound',4),R('DB Bent Over Row','compound',4),R('DB External Rotations','isolation',4)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Reverse Fly','isolation',4),R('DB Bicep Curls','isolation',4),R('DB Hammer Curls','isolation',4)],triBNote:'Back to back. Rest after DB Hammer Curls.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Glute Based Step Ups (light)'],triA:[R('DB Single Leg Deadlift','compound',4),R('DB Bulgarian Split Squat','compound',4),R('DB Glute Based Step Ups','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Single Leg Hip Thrust','compound',4),R('DB Reverse Lunges','compound',4),R('DB Sumo Deadlift','compound',4)],triBNote:'Back to back. Rest after DB Sumo Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Push & Stability',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Reverse Fly (light)'],triA:[R('DB Bench Press','compound',5),R('DB Chest Supported Row','compound',4),R('DB External Rotations','isolation',4)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Single Arm Shoulder Press','compound',4),R('DB Reverse Fly','isolation',4),R('DB Lateral Raise','isolation',4)],triBNote:'Back to back. Rest after DB Lateral Raise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 DB Reverse Fly (light)','10 DB Chest Supported Row (light)'],triA:[R('DB Chest Supported Row','compound',5),R('DB Bent Over Row','compound',4),R('DB External Rotations','isolation',4)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Reverse Fly','isolation',4),R('DB Bicep Curls','isolation',4),R('DB Hammer Curls','isolation',4)],triBNote:'Back to back. Rest after DB Hammer Curls.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Glute Based Step Ups (light)'],triA:[R('DB Single Leg Deadlift','compound',5),R('DB Bulgarian Split Squat','compound',4),R('DB Glute Based Step Ups','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Single Leg Hip Thrust','compound',4),R('DB Reverse Lunges','compound',4),R('DB Sumo Deadlift','compound',4)],triBNote:'Back to back. Rest after DB Sumo Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ]
      }
    }
  },
  home_db_4:{
    loss:{
    beginner:{
      p1:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Lateral Raise (light)'],
       triA:[R('DB Floor Press','compound',2),R('DB Chest Fly','isolation',2),R('Push Ups','compound',2)],triANote:'Back to back. Rest after Push Ups.',
       triB:[R('DB Seated Shoulder Press','compound',2),R('DB Lateral Raise','isolation',2),R('Overhead Extension','isolation',2)],triBNote:'Back to back. Rest after Overhead Extension.',
       core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 2 — Pull',warmup:['10 DB External Rotations','10 DB Single Arm Row (light)','10 DB Reverse Fly (light)'],
       triA:[R('DB Single Arm Row','compound',2),R('DB Bent Over Row','compound',2),R('DB Reverse Fly','isolation',2)],triANote:'Back to back. Rest after DB Reverse Fly.',
       triB:[R('DB Bicep Curls','isolation',2),R('DB Hammer Curls','isolation',2),R('DB Alt Bicep Curl','isolation',2)],triBNote:'Back to back. Rest after DB Alt Bicep Curl.',
       core:[R('Bicycle Crunches','core',2),R('Flutter Kicks','core',2),R('Side Plank','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Alt Lunges (light)'],
       triA:[R('DB Goblet Squat','compound',2),R('DB Alt Lunges','compound',2),R('DB Sumo Deadlift','compound',2)],triANote:'Back to back. Rest after DB Sumo Deadlift.',
       triB:[R('DB Hip Thrust','compound',2),R('DB Reverse Lunges','compound',2),R('Single Leg Glute Bridge','isolation',2)],triBNote:'Back to back. Rest after Single Leg Glute Bridge.',
       core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Plank Taps','core',2)]},
      {name:'Day 4 — Full Body Conditioning',warmup:['5 Walk Outs','10 Bodyweight Squats','20 Mountain Climbers'],
       triA:[R('DB Swings','compound',2),R('DB Goblet Squat','compound',2),R('Push Ups','compound',2)],triANote:'Back to back. Rest after Push Ups.',
       triB:[R('DB Hang Clean & Press','compound',2),R('DB Single Arm Row','compound',2),R('Half Burpees','compound',2)],triBNote:'Back to back. Rest after Half Burpees.',
       core:[R('Plank Jacks','core',2),R('Flutter Kicks','core',2),R('Hollow Hold','core',2)]}
    ],
      p2:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Lateral Raise (light)'],
       triA:[R('DB Floor Press','compound',3),R('DB Chest Fly','isolation',3),R('Push Ups','compound',3)],triANote:'Back to back. Rest after Push Ups.',
       triB:[R('DB Seated Shoulder Press','compound',3),R('DB Lateral Raise','isolation',3),R('Overhead Extension','isolation',3)],triBNote:'Back to back. Rest after Overhead Extension.',
       core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 2 — Pull',warmup:['10 DB External Rotations','10 DB Single Arm Row (light)','10 DB Reverse Fly (light)'],
       triA:[R('DB Single Arm Row','compound',3),R('DB Bent Over Row','compound',3),R('DB Reverse Fly','isolation',3)],triANote:'Back to back. Rest after DB Reverse Fly.',
       triB:[R('DB Bicep Curls','isolation',3),R('DB Hammer Curls','isolation',3),R('DB Alt Bicep Curl','isolation',3)],triBNote:'Back to back. Rest after DB Alt Bicep Curl.',
       core:[R('Bicycle Crunches','core',2),R('Flutter Kicks','core',2),R('Side Plank','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Alt Lunges (light)'],
       triA:[R('DB Goblet Squat','compound',3),R('DB Alt Lunges','compound',3),R('DB Sumo Deadlift','compound',3)],triANote:'Back to back. Rest after DB Sumo Deadlift.',
       triB:[R('DB Hip Thrust','compound',3),R('DB Reverse Lunges','compound',3),R('DB Single Leg Glute Bridge','isolation',3)],triBNote:'Back to back. Rest after DB Single Leg Glute Bridge.',
       core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Plank Taps','core',2)]},
      {name:'Day 4 — Full Body Conditioning',warmup:['5 Walk Outs','10 Bodyweight Squats','20 Mountain Climbers'],
       triA:[R('DB Swings','compound',3),R('DB Goblet Squat','compound',3),R('Push Ups','compound',3)],triANote:'Back to back. Rest after Push Ups.',
       triB:[R('DB Hang Clean & Press','compound',3),R('DB Single Arm Row','compound',3),R('Half Burpees','compound',3)],triBNote:'Back to back. Rest after Half Burpees.',
       core:[R('Plank Jacks','core',2),R('Flutter Kicks','core',2),R('Hollow Hold','core',2)]}
    ],
      p3:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 DB Bench Press (light)','10 DB Lateral Raise'],
       triA:[R('DB Bench Press','compound',3),R('DB Incline Press','compound',3),R('Dips','compound',3)],triANote:'Back to back. Rest after Dips.',
       triB:[R('DB Seated Shoulder Press','compound',3),R('DB Lateral Raise','isolation',3),R('DB Push Press','compound',3)],triBNote:'Back to back. Rest after DB Push Press.',
       core:[R('Bicycle Crunches','core',2),R('Plank Hold','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull',warmup:['10 DB External Rotations','10 DB Single Arm Row (light)','10 DB Reverse Fly (light)'],
       triA:[R('DB Single Arm Gorilla Row','compound',3),R('DB Bent Over Row','compound',3),R('DB Reverse Fly','isolation',3)],triANote:'Back to back. Rest after DB Reverse Fly.',
       triB:[R('DB Renegade Row','compound',3),R('DB Bicep Curls','isolation',3),R('DB Hammer Curls','isolation',3)],triBNote:'Back to back. Rest after DB Hammer Curls.',
       core:[R('Russian Twists','core',2),R('Flutter Kicks','core',2),R('Hollow Hold','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Reverse Lunges'],
       triA:[R('DB Goblet Squat','compound',3),R('DB Bulgarian Split Squat','compound',3),R('DB Sumo Deadlift','compound',3)],triANote:'Back to back. Rest after DB Sumo Deadlift.',
       triB:[R('DB Single Leg Deadlift','compound',3),R('DB Hip Thrust','compound',3),R('DB Single Leg Hip Thrust','isolation',3)],triBNote:'Back to back. Rest after DB Single Leg Hip Thrust.',
       core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank Hip Dips','core',2)]},
      {name:'Day 4 — Full Body Conditioning',warmup:['5 Walk Outs','10 Bodyweight Squats','20 Mountain Climbers'],
       triA:[R('DB Hang Snatch','compound',3),R('DB Swings','compound',3),R('Half Burpees','compound',3)],triANote:'Back to back. Rest after Half Burpees.',
       triB:[R('DB Hang Clean & Press','compound',3),R('Single Arm Devils Press','compound',3),R('Jumping Squat','compound',3)],triBNote:'Back to back. Rest after Jumping Squat.',
       core:[R('Plank Jacks','core',2),R('Flutter Kicks','core',2),R('Hollow Hold','core',2)]}
    ],
    },
    intermediate:{
      p1:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 DB Floor Press (light)','10 DB Lateral Raise'],
       triA:[R('DB Bench Press','compound',3),R('DB Chest Fly','isolation',3),R('Dips','compound',3)],triANote:'Back to back. Rest after Dips.',
       triB:[R('DB Seated Shoulder Press','compound',3),R('DB Lateral Raise','isolation',3),R('DB Push Press','compound',3)],triBNote:'Back to back. Rest after DB Push Press.',
       core:[R('Bicycle Crunches','core',2),R('Plank Hold','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull',warmup:['10 DB External Rotations','10 DB Single Arm Row (light)','10 DB Reverse Fly (light)'],
       triA:[R('DB Single Arm Row','compound',3),R('DB Bent Over Row','compound',3),R('DB Reverse Fly','isolation',3)],triANote:'Back to back. Rest after DB Reverse Fly.',
       triB:[R('DB Renegade Row','compound',3),R('DB Bicep Curls','isolation',3),R('DB Hammer Curls','isolation',3)],triBNote:'Back to back. Rest after DB Hammer Curls.',
       core:[R('Russian Twists','core',2),R('Flutter Kicks','core',2),R('Hollow Hold','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Reverse Lunges'],
       triA:[R('DB Goblet Squat','compound',3),R('DB Reverse Lunges','compound',3),R('DB Sumo Deadlift','compound',3)],triANote:'Back to back. Rest after DB Sumo Deadlift.',
       triB:[R('DB Single Leg Deadlift','compound',3),R('DB Hip Thrust','compound',3),R('DB Single Leg Glute Bridge','isolation',3)],triBNote:'Back to back. Rest after DB Single Leg Glute Bridge.',
       core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]},
      {name:'Day 4 — Full Body Conditioning',warmup:['5 Walk Outs','10 Bodyweight Squats','20 Mountain Climbers'],
       triA:[R('DB Swings','compound',3),R('DB Goblet Squat','compound',3),R('Half Burpees','compound',3)],triANote:'Back to back. Rest after Half Burpees.',
       triB:[R('DB Hang Clean & Press','compound',3),R('DB Single Arm Row','compound',3),R('Jumping Squat','compound',3)],triBNote:'Back to back. Rest after Jumping Squat.',
       core:[R('Plank Jacks','core',2),R('Flutter Kicks','core',2),R('Hollow Hold','core',2)]}
    ],
      p2:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 DB Floor Press (light)','10 DB Lateral Raise'],
       triA:[R('DB Bench Press','compound',3),R('DB Incline Press','compound',3),R('Dips','compound',3)],triANote:'Back to back. Rest after Dips.',
       triB:[R('DB Seated Shoulder Press','compound',3),R('DB Lateral Raise','isolation',3),R('DB Push Press','compound',3)],triBNote:'Back to back. Rest after DB Push Press.',
       core:[R('Bicycle Crunches','core',2),R('Plank Hold','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull',warmup:['10 DB External Rotations','10 DB Single Arm Row (light)','10 DB Reverse Fly (light)'],
       triA:[R('DB Single Arm Gorilla Row','compound',3),R('DB Bent Over Row','compound',3),R('DB Reverse Fly','isolation',3)],triANote:'Back to back. Rest after DB Reverse Fly.',
       triB:[R('DB Renegade Row','compound',3),R('DB Bicep Curls','isolation',3),R('DB Hammer Curls','isolation',3)],triBNote:'Back to back. Rest after DB Hammer Curls.',
       core:[R('Russian Twists','core',2),R('Flutter Kicks','core',2),R('Hollow Hold','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Reverse Lunges'],
       triA:[R('DB Goblet Squat','compound',3),R('DB Bulgarian Split Squat','compound',3),R('DB Sumo Deadlift','compound',3)],triANote:'Back to back. Rest after DB Sumo Deadlift.',
       triB:[R('DB Single Leg Deadlift','compound',3),R('DB Hip Thrust','compound',3),R('DB Single Leg Hip Thrust','isolation',3)],triBNote:'Back to back. Rest after DB Single Leg Hip Thrust.',
       core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank Hip Dips','core',2)]},
      {name:'Day 4 — Full Body Conditioning',warmup:['5 Walk Outs','10 Bodyweight Squats','20 Mountain Climbers'],
       triA:[R('DB Hang Snatch','compound',3),R('DB Swings','compound',3),R('Half Burpees','compound',3)],triANote:'Back to back. Rest after Half Burpees.',
       triB:[R('DB Hang Clean & Press','compound',3),R('Single Arm Devils Press','compound',3),R('Jumping Squat','compound',3)],triBNote:'Back to back. Rest after Jumping Squat.',
       core:[R('Plank Jacks','core',2),R('Flutter Kicks','core',2),R('Hollow Hold','core',2)]}
    ],
      p3:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 DB Bench Press (light)','10 DB Push Press (light)'],
       triA:[R('DB Bench Press','compound',4),R('DB Incline Press','compound',4),R('DB Incline Fly','isolation',3)],triANote:'Back to back. Rest after DB Incline Fly.',
       triB:[R('DB Single Arm Shoulder Press','compound',4),R('DB Lateral Raise','isolation',3),R('DB Skull Crushers','isolation',3)],triBNote:'Back to back. Rest after DB Skull Crushers.',
       core:[R('Hollow Rocks','core',2),R('DB Plank Pull Through','core',2),R('Walking Plank','core',2)]},
      {name:'Day 2 — Pull',warmup:['10 DB External Rotations','10 DB Bent Over Row (light)','10 DB Reverse Fly (light)'],
       triA:[R('DB Single Arm Gorilla Row','compound',4),R('DB Chest Supported Row','compound',3),R('DB Reverse Fly','isolation',3)],triANote:'Back to back. Rest after DB Reverse Fly.',
       triB:[R('DB Renegade Row w/Push Up','compound',3),R('DB Concentrated Curl','isolation',3),R('DB Hammer Curls','isolation',3)],triBNote:'Back to back. Rest after DB Hammer Curls.',
       core:[R('Hollow Hold','core',2),R('Leg Raises','core',2),R('Russian Twists','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 DB Single Leg Deadlift (light)','10 DB Bulgarian Split Squat (light)'],
       triA:[R('DB Front Squat','compound',4),R('DB Bulgarian Split Squat','compound',4),R('DB Glute Based Step Ups','compound',3)],triANote:'Back to back. Rest after DB Glute Based Step Ups.',
       triB:[R('DB Single Leg Deadlift','compound',4),R('DB Hip Thrust','compound',4),R('DB Single Leg Hip Thrust','isolation',3)],triBNote:'Back to back. Rest after DB Single Leg Hip Thrust.',
       core:[R('Hollow Hold','core',2),R('Side Plank Hip Dips','core',2),R('Leg Raises','core',2)]},
      {name:'Day 4 — Full Body Conditioning',warmup:['5 Walk Outs','10 Bodyweight Squats','20 Mountain Climbers'],
       triA:[R('DB Hang Snatch','compound',4),R('Single Arm Devils Press','compound',3),R('Burpees','compound',3)],triANote:'Back to back. Rest after Burpees.',
       triB:[R('DB Hang Clean & Press','compound',3),R('DB Swings','compound',3),R('Jumping Squat','compound',4)],triBNote:'Back to back. Rest after Jumping Squat.',
       core:[R('Hollow Rocks','core',2),R('Plank Jacks','core',2),R('Flutter Kicks','core',2)]}
    ],
    },
    advanced:{
      p1:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 DB Bench Press (light)','10 DB Push Press (light)'],
       triA:[R('DB Bench Press','compound',4),R('DB Incline Press','compound',4),R('DB Incline Fly','isolation',3)],triANote:'Back to back. Rest after DB Incline Fly.',
       triB:[R('DB Single Arm Shoulder Press','compound',4),R('DB Lateral Raise','isolation',3),R('DB Skull Crushers','isolation',3)],triBNote:'Back to back. Rest after DB Skull Crushers.',
       core:[R('Hollow Rocks','core',2),R('DB Plank Pull Through','core',2),R('Walking Plank','core',2)]},
      {name:'Day 2 — Pull',warmup:['10 DB External Rotations','10 DB Bent Over Row (light)','10 DB Reverse Fly (light)'],
       triA:[R('DB Single Arm Gorilla Row','compound',4),R('DB Chest Supported Row','compound',3),R('DB Reverse Fly','isolation',3)],triANote:'Back to back. Rest after DB Reverse Fly.',
       triB:[R('DB Renegade Row w/Push Up','compound',3),R('DB Concentrated Curl','isolation',3),R('DB Single Arm Preacher Curl','isolation',3)],triBNote:'Back to back. Rest after DB Single Arm Preacher Curl.',
       core:[R('Hollow Hold','core',2),R('Leg Raises','core',2),R('Russian Twists','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 DB Single Leg Deadlift (light)','10 DB Bulgarian Split Squat (light)'],
       triA:[R('DB Front Squat','compound',4),R('DB Bulgarian Split Squat','compound',4),R('DB Glute Based Step Ups','compound',3)],triANote:'Back to back. Rest after DB Glute Based Step Ups.',
       triB:[R('DB Single Leg Deadlift','compound',4),R('DB Hip Thrust','compound',4),R('DB Single Leg Hip Thrust','isolation',3)],triBNote:'Back to back. Rest after DB Single Leg Hip Thrust.',
       core:[R('Hollow Hold','core',2),R('Side Plank Hip Dips','core',2),R('Leg Raises','core',2)]},
      {name:'Day 4 — Full Body Conditioning',warmup:['5 Walk Outs','10 Bodyweight Squats','20 Mountain Climbers'],
       triA:[R('DB Hang Snatch','compound',4),R('Single Arm Devils Press','compound',3),R('Burpees','compound',3)],triANote:'Back to back. Rest after Burpees.',
       triB:[R('DB Hang Clean & Press','compound',3),R('DB Swings','compound',3),R('Jumping Squat','compound',3)],triBNote:'Back to back. Rest after Jumping Squat.',
       core:[R('Hollow Rocks','core',2),R('Plank Jacks','core',2),R('Flutter Kicks','core',2)]}
    ],
      p2:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 DB Bench Press (light)','10 DB Push Press (light)'],
       triA:[R('DB Bench Press','compound',4),R('DB Incline Press','compound',4),R('DB Incline Fly','isolation',4)],triANote:'Back to back. Rest after DB Incline Fly.',
       triB:[R('DB Single Arm Shoulder Press','compound',4),R('DB Lateral Raise','isolation',4),R('DB Skull Crushers','isolation',4)],triBNote:'Back to back. Rest after DB Skull Crushers.',
       core:[R('Hollow Rocks','core',2),R('DB Plank Pull Through','core',2),R('Walking Plank','core',2)]},
      {name:'Day 2 — Pull',warmup:['10 DB External Rotations','10 DB Bent Over Row (light)','10 DB Reverse Fly (light)'],
       triA:[R('DB Single Arm Gorilla Row','compound',4),R('DB Chest Supported Row','compound',4),R('DB Reverse Fly','isolation',4)],triANote:'Back to back. Rest after DB Reverse Fly.',
       triB:[R('DB Renegade Row w/Push Up','compound',4),R('DB Concentrated Curl','isolation',4),R('DB Single Arm Preacher Curl','isolation',4)],triBNote:'Back to back. Rest after DB Single Arm Preacher Curl.',
       core:[R('Hollow Hold','core',2),R('Leg Raises','core',2),R('Russian Twists','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 DB Single Leg Deadlift (light)','10 DB Bulgarian Split Squat (light)'],
       triA:[R('DB Front Squat','compound',4),R('DB Bulgarian Split Squat','compound',4),R('DB Glute Based Step Ups','compound',4)],triANote:'Back to back. Rest after DB Glute Based Step Ups.',
       triB:[R('DB Single Leg Deadlift','compound',4),R('DB Hip Thrust','compound',4),R('DB Single Leg Hip Thrust','isolation',4)],triBNote:'Back to back. Rest after DB Single Leg Hip Thrust.',
       core:[R('Hollow Hold','core',2),R('Side Plank Hip Dips','core',2),R('Leg Raises','core',2)]},
      {name:'Day 4 — Full Body Conditioning',warmup:['5 Walk Outs','10 Bodyweight Squats','20 Mountain Climbers'],
       triA:[R('Single Arm Devils Press','compound',4),R('DB Hang Snatch','compound',4),R('Burpees','compound',4)],triANote:'Back to back. Rest after Burpees.',
       triB:[R('DB Hang Clean & Press','compound',4),R('DB Swings','compound',4),R('Jumping Squat','compound',4)],triBNote:'Back to back. Rest after Jumping Squat.',
       core:[R('Hollow Rocks','core',2),R('Plank Jacks','core',2),R('Flutter Kicks','core',2)]}
    ],
      p3:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 DB Bench Press (light)','10 DB Push Press (light)'],
       triA:[R('DB Bench Press','compound',5),R('DB Incline Press','compound',4),R('DB Incline Fly','isolation',4)],triANote:'Back to back. Rest after DB Incline Fly.',
       triB:[R('DB Single Arm Shoulder Press','compound',4),R('DB Lateral Raise','isolation',4),R('DB Skull Crushers','isolation',4)],triBNote:'Back to back. Rest after DB Skull Crushers.',
       core:[R('Hollow Rocks','core',2),R('Side Plank Hip Dips','core',2),R('DB Plank Pull Through','core',2)]},
      {name:'Day 2 — Pull',warmup:['10 DB External Rotations','10 DB Bent Over Row (light)','10 DB Reverse Fly (light)'],
       triA:[R('DB Single Arm Gorilla Row','compound',5),R('DB Chest Supported Row','compound',4),R('DB Reverse Fly','isolation',4)],triANote:'Back to back. Rest after DB Reverse Fly.',
       triB:[R('DB Renegade Row w/Push Up','compound',4),R('DB Concentrated Curl','isolation',4),R('DB Single Arm Preacher Curl','isolation',4)],triBNote:'Back to back. Rest after DB Single Arm Preacher Curl.',
       core:[R('Hollow Hold','core',2),R('Leg Raises','core',2),R('Hollow Rocks','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 DB Single Leg Deadlift (light)','10 DB Bulgarian Split Squat (light)'],
       triA:[R('DB Front Squat','compound',5),R('DB Bulgarian Split Squat','compound',4),R('DB Glute Based Step Ups','compound',4)],triANote:'Back to back. Rest after DB Glute Based Step Ups.',
       triB:[R('DB Single Leg Deadlift','compound',5),R('DB Hip Thrust','compound',4),R('DB Single Leg Hip Thrust','isolation',4)],triBNote:'Back to back. Rest after DB Single Leg Hip Thrust.',
       core:[R('Hollow Hold','core',2),R('Leg Raises','core',2),R('Hollow Rocks','core',2)]},
      {name:'Day 4 — Full Body Conditioning',warmup:['5 Walk Outs','10 Bodyweight Squats','20 Mountain Climbers'],
       triA:[R('Single Arm Devils Press','compound',5),R('DB Hang Snatch','compound',4),R('Burpees','compound',4)],triANote:'Back to back. Rest after Burpees.',
       triB:[R('DB Hang Clean & Press','compound',4),R('DB Swings','compound',4),R('Jumping Squat','compound',5)],triBNote:'Back to back. Rest after Jumping Squat.',
       core:[R('Hollow Rocks','core',2),R('Plank Jacks','core',2),R('Hollow Hold','core',2)]}
    ],
    },
  },
    muscle:{
      beginner:{
        p1:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Lateral Raise (light)'],triA:[R('DB Bench Press','compound',2),R('Push Ups','compound',2),R('DB Lateral Raise','isolation',2)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Push Press','compound',2),R('DB Skull Crushers','isolation',2),R('DB External Rotations','isolation',2)],triBNote:'Back to back. Rest after DB Lateral Raise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 DB Reverse Fly (light)','10 DB Chest Supported Row (light)'],triA:[R('DB Chest Supported Row','compound',2),R('DB Bent Over Row','compound',2),R('DB Bicep Curls','isolation',2)],triANote:'Back to back. Rest after DB Bent Over Row.',triB:[R('DB Reverse Fly','isolation',2),R('DB External Rotations','isolation',2),R('DB Hammer Curls','isolation',2)],triBNote:'Back to back. Rest after DB Concentrated Curl.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Goblet Squat (light)'],triA:[R('DB Goblet Squat','compound',2),R('DB Reverse Lunges','compound',2),R('DB Hip Thrust','compound',2)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Alt Lunges','compound',2),R('DB Glute Based Step Ups','compound',2),R('DB Sumo Deadlift','compound',2)],triBNote:'Back to back. Rest after DB Single Leg Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]},
      {name:'Day 4 — Full Body Power',warmup:['10 DB External Rotations','10 Bodyweight Squats','10 DB Goblet Squat (light)'],triA:[R('DB Goblet Squat','compound',2),R('DB Bent Over Row','compound',2),R('DB Hip Thrust','compound',2)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Push Press','compound',2),R('DB Sumo Deadlift','compound',2),R('DB Lateral Raise','isolation',2)],triBNote:'Back to back. Rest after DB Single Leg Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Lateral Raise (light)'],triA:[R('DB Renegade Row w/Push Up','compound',3),R('DB Bench Press','compound',3),R('DB Push Press','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Single Arm Shoulder Press','compound',3),R('DB Skull Crushers','isolation',3),R('DB Lateral Raise','isolation',3)],triBNote:'Back to back. Rest after DB Lateral Raise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 DB Reverse Fly (light)','10 DB Chest Supported Row (light)'],triA:[R('DB Renegade Row w/Push Up','compound',3),R('DB Chest Supported Row','compound',3),R('DB Bent Over Row','compound',3)],triANote:'Back to back. Rest after DB Bent Over Row.',triB:[R('DB Reverse Fly','isolation',3),R('DB Bicep Curls','isolation',3),R('DB Concentrated Curl','isolation',3)],triBNote:'Back to back. Rest after DB Concentrated Curl.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Goblet Squat (light)'],triA:[R('DB Hang Clean & Press','compound',3),R('DB Front Squat','compound',3),R('DB Bulgarian Split Squat','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Sumo Deadlift','compound',3),R('DB Hip Thrust','compound',3),R('DB Single Leg Deadlift','compound',3)],triBNote:'Back to back. Rest after DB Single Leg Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]},
      {name:'Day 4 — Full Body Power',warmup:['10 DB External Rotations','10 Bodyweight Squats','10 DB Goblet Squat (light)'],triA:[R('DB Hang Snatch','compound',3),R('DB Hang Clean & Press','compound',3),R('DB Front Squat','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Renegade Row w/Push Up','compound',3),R('DB Single Arm Devils Press','compound',3),R('DB Single Leg Deadlift','compound',3)],triBNote:'Back to back. Rest after DB Single Leg Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Lateral Raise (light)'],triA:[R('DB Renegade Row w/Push Up','compound',3),R('DB Bench Press','compound',3),R('DB Push Press','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Single Arm Shoulder Press','compound',3),R('DB Skull Crushers','isolation',3),R('DB Lateral Raise','isolation',3)],triBNote:'Back to back. Rest after DB Lateral Raise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 DB Reverse Fly (light)','10 DB Chest Supported Row (light)'],triA:[R('DB Renegade Row w/Push Up','compound',3),R('DB Chest Supported Row','compound',3),R('DB Bent Over Row','compound',3)],triANote:'Back to back. Rest after DB Bent Over Row.',triB:[R('DB Reverse Fly','isolation',3),R('DB Bicep Curls','isolation',3),R('DB Concentrated Curl','isolation',3)],triBNote:'Back to back. Rest after DB Concentrated Curl.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Goblet Squat (light)'],triA:[R('DB Hang Clean & Press','compound',3),R('DB Front Squat','compound',3),R('DB Bulgarian Split Squat','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Sumo Deadlift','compound',3),R('DB Hip Thrust','compound',3),R('DB Single Leg Deadlift','compound',3)],triBNote:'Back to back. Rest after DB Single Leg Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]},
      {name:'Day 4 — Full Body Power',warmup:['10 DB External Rotations','10 Bodyweight Squats','10 DB Goblet Squat (light)'],triA:[R('DB Hang Snatch','compound',3),R('DB Hang Clean & Press','compound',3),R('DB Front Squat','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Renegade Row w/Push Up','compound',3),R('DB Single Arm Devils Press','compound',3),R('DB Single Leg Deadlift','compound',3)],triBNote:'Back to back. Rest after DB Single Leg Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]}
    ]
      },
      intermediate:{
        p1:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Lateral Raise (light)'],triA:[R('DB Renegade Row w/Push Up','compound',3),R('DB Bench Press','compound',3),R('DB Push Press','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Single Arm Shoulder Press','compound',3),R('DB Skull Crushers','isolation',3),R('DB Lateral Raise','isolation',3)],triBNote:'Back to back. Rest after DB Lateral Raise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 DB Reverse Fly (light)','10 DB Chest Supported Row (light)'],triA:[R('DB Renegade Row w/Push Up','compound',3),R('DB Chest Supported Row','compound',3),R('DB Bent Over Row','compound',3)],triANote:'Back to back. Rest after DB Bent Over Row.',triB:[R('DB Reverse Fly','isolation',3),R('DB Bicep Curls','isolation',3),R('DB Concentrated Curl','isolation',3)],triBNote:'Back to back. Rest after DB Concentrated Curl.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Goblet Squat (light)'],triA:[R('DB Hang Clean & Press','compound',3),R('DB Front Squat','compound',3),R('DB Bulgarian Split Squat','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Sumo Deadlift','compound',3),R('DB Hip Thrust','compound',3),R('DB Single Leg Deadlift','compound',3)],triBNote:'Back to back. Rest after DB Single Leg Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]},
      {name:'Day 4 — Full Body Power',warmup:['10 DB External Rotations','10 Bodyweight Squats','10 DB Goblet Squat (light)'],triA:[R('DB Hang Snatch','compound',3),R('DB Hang Clean & Press','compound',3),R('DB Front Squat','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Renegade Row w/Push Up','compound',3),R('DB Single Arm Devils Press','compound',3),R('DB Single Leg Deadlift','compound',3)],triBNote:'Back to back. Rest after DB Single Leg Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Lateral Raise (light)'],triA:[R('DB Renegade Row w/Push Up','compound',3),R('DB Bench Press','compound',3),R('DB Push Press','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Single Arm Shoulder Press','compound',3),R('DB Skull Crushers','isolation',3),R('DB Lateral Raise','isolation',3)],triBNote:'Back to back. Rest after DB Lateral Raise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 DB Reverse Fly (light)','10 DB Chest Supported Row (light)'],triA:[R('DB Renegade Row w/Push Up','compound',3),R('DB Chest Supported Row','compound',3),R('DB Bent Over Row','compound',3)],triANote:'Back to back. Rest after DB Bent Over Row.',triB:[R('DB Reverse Fly','isolation',3),R('DB Bicep Curls','isolation',3),R('DB Concentrated Curl','isolation',3)],triBNote:'Back to back. Rest after DB Concentrated Curl.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Goblet Squat (light)'],triA:[R('DB Hang Clean & Press','compound',3),R('DB Front Squat','compound',3),R('DB Bulgarian Split Squat','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Sumo Deadlift','compound',3),R('DB Hip Thrust','compound',3),R('DB Single Leg Deadlift','compound',3)],triBNote:'Back to back. Rest after DB Single Leg Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]},
      {name:'Day 4 — Full Body Power',warmup:['10 DB External Rotations','10 Bodyweight Squats','10 DB Goblet Squat (light)'],triA:[R('DB Hang Snatch','compound',3),R('DB Hang Clean & Press','compound',3),R('DB Front Squat','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Renegade Row w/Push Up','compound',3),R('DB Single Arm Devils Press','compound',3),R('DB Single Leg Deadlift','compound',3)],triBNote:'Back to back. Rest after DB Single Leg Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Lateral Raise (light)'],triA:[R('DB Renegade Row w/Push Up','compound',3),R('DB Bench Press','compound',3),R('DB Push Press','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Single Arm Shoulder Press','compound',3),R('DB Skull Crushers','isolation',3),R('DB Lateral Raise','isolation',3)],triBNote:'Back to back. Rest after DB Lateral Raise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 DB Reverse Fly (light)','10 DB Chest Supported Row (light)'],triA:[R('DB Renegade Row w/Push Up','compound',3),R('DB Chest Supported Row','compound',3),R('DB Bent Over Row','compound',3)],triANote:'Back to back. Rest after DB Bent Over Row.',triB:[R('DB Reverse Fly','isolation',3),R('DB Bicep Curls','isolation',3),R('DB Concentrated Curl','isolation',3)],triBNote:'Back to back. Rest after DB Concentrated Curl.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Goblet Squat (light)'],triA:[R('DB Hang Clean & Press','compound',3),R('DB Front Squat','compound',3),R('DB Bulgarian Split Squat','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Sumo Deadlift','compound',3),R('DB Hip Thrust','compound',3),R('DB Single Leg Deadlift','compound',3)],triBNote:'Back to back. Rest after DB Single Leg Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]},
      {name:'Day 4 — Full Body Power',warmup:['10 DB External Rotations','10 Bodyweight Squats','10 DB Goblet Squat (light)'],triA:[R('DB Hang Snatch','compound',3),R('DB Hang Clean & Press','compound',3),R('DB Front Squat','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Renegade Row w/Push Up','compound',3),R('DB Single Arm Devils Press','compound',3),R('DB Single Leg Deadlift','compound',3)],triBNote:'Back to back. Rest after DB Single Leg Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]}
    ]
      },
      advanced:{
        p1:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Lateral Raise (light)'],triA:[R('DB Renegade Row w/Push Up','compound',4),R('DB Bench Press','compound',4),R('DB Push Press','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Single Arm Shoulder Press','compound',4),R('DB Skull Crushers','isolation',4),R('DB Lateral Raise','isolation',4)],triBNote:'Back to back. Rest after DB Lateral Raise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 DB Reverse Fly (light)','10 DB Chest Supported Row (light)'],triA:[R('DB Renegade Row w/Push Up','compound',4),R('DB Chest Supported Row','compound',4),R('DB Bent Over Row','compound',4)],triANote:'Back to back. Rest after DB Bent Over Row.',triB:[R('DB Reverse Fly','isolation',4),R('DB Bicep Curls','isolation',4),R('DB Concentrated Curl','isolation',4)],triBNote:'Back to back. Rest after DB Concentrated Curl.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Goblet Squat (light)'],triA:[R('DB Hang Clean & Press','compound',4),R('DB Front Squat','compound',4),R('DB Bulgarian Split Squat','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Sumo Deadlift','compound',4),R('DB Hip Thrust','compound',4),R('DB Single Leg Deadlift','compound',4)],triBNote:'Back to back. Rest after DB Single Leg Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]},
      {name:'Day 4 — Full Body Power',warmup:['10 DB External Rotations','10 Bodyweight Squats','10 DB Goblet Squat (light)'],triA:[R('DB Hang Snatch','compound',4),R('DB Hang Clean & Press','compound',4),R('DB Front Squat','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Renegade Row w/Push Up','compound',4),R('DB Single Arm Devils Press','compound',4),R('DB Single Leg Deadlift','compound',4)],triBNote:'Back to back. Rest after DB Single Leg Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Lateral Raise (light)'],triA:[R('DB Renegade Row w/Push Up','compound',4),R('DB Bench Press','compound',4),R('DB Push Press','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Single Arm Shoulder Press','compound',4),R('DB Skull Crushers','isolation',4),R('DB Lateral Raise','isolation',4)],triBNote:'Back to back. Rest after DB Lateral Raise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 DB Reverse Fly (light)','10 DB Chest Supported Row (light)'],triA:[R('DB Renegade Row w/Push Up','compound',4),R('DB Chest Supported Row','compound',4),R('DB Bent Over Row','compound',4)],triANote:'Back to back. Rest after DB Bent Over Row.',triB:[R('DB Reverse Fly','isolation',4),R('DB Bicep Curls','isolation',4),R('DB Concentrated Curl','isolation',4)],triBNote:'Back to back. Rest after DB Concentrated Curl.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Goblet Squat (light)'],triA:[R('DB Hang Clean & Press','compound',4),R('DB Front Squat','compound',4),R('DB Bulgarian Split Squat','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Sumo Deadlift','compound',4),R('DB Hip Thrust','compound',4),R('DB Single Leg Deadlift','compound',4)],triBNote:'Back to back. Rest after DB Single Leg Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]},
      {name:'Day 4 — Full Body Power',warmup:['10 DB External Rotations','10 Bodyweight Squats','10 DB Goblet Squat (light)'],triA:[R('DB Hang Snatch','compound',4),R('DB Hang Clean & Press','compound',4),R('DB Front Squat','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Renegade Row w/Push Up','compound',4),R('DB Single Arm Devils Press','compound',4),R('DB Single Leg Deadlift','compound',4)],triBNote:'Back to back. Rest after DB Single Leg Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Push',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Lateral Raise (light)'],triA:[R('DB Renegade Row w/Push Up','compound',5),R('DB Bench Press','compound',4),R('DB Push Press','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Single Arm Shoulder Press','compound',4),R('DB Skull Crushers','isolation',4),R('DB Lateral Raise','isolation',4)],triBNote:'Back to back. Rest after DB Lateral Raise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 DB Reverse Fly (light)','10 DB Chest Supported Row (light)'],triA:[R('DB Renegade Row w/Push Up','compound',5),R('DB Chest Supported Row','compound',4),R('DB Bent Over Row','compound',4)],triANote:'Back to back. Rest after DB Bent Over Row.',triB:[R('DB Reverse Fly','isolation',4),R('DB Bicep Curls','isolation',4),R('DB Concentrated Curl','isolation',4)],triBNote:'Back to back. Rest after DB Concentrated Curl.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Goblet Squat (light)'],triA:[R('DB Hang Clean & Press','compound',5),R('DB Front Squat','compound',4),R('DB Bulgarian Split Squat','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Sumo Deadlift','compound',4),R('DB Hip Thrust','compound',4),R('DB Single Leg Deadlift','compound',4)],triBNote:'Back to back. Rest after DB Single Leg Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]},
      {name:'Day 4 — Full Body Power',warmup:['10 DB External Rotations','10 Bodyweight Squats','10 DB Goblet Squat (light)'],triA:[R('DB Hang Snatch','compound',5),R('DB Hang Clean & Press','compound',4),R('DB Front Squat','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Renegade Row w/Push Up','compound',4),R('DB Single Arm Devils Press','compound',4),R('DB Single Leg Deadlift','compound',4)],triBNote:'Back to back. Rest after DB Single Leg Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]}
    ]
      }
    },
    health:{
      beginner:{
        p1:[
      {name:'Day 1 — Push & Stability',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Reverse Fly (light)'],triA:[R('DB Bench Press','compound',2),R('DB Chest Supported Row','compound',2),R('DB External Rotations','isolation',2)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Single Arm Shoulder Press','compound',2),R('DB Reverse Fly','isolation',2),R('DB Lateral Raise','isolation',2)],triBNote:'Back to back. Rest after DB Lateral Raise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 DB Reverse Fly (light)','10 DB Chest Supported Row (light)'],triA:[R('DB Chest Supported Row','compound',2),R('DB Bent Over Row','compound',2),R('DB External Rotations','isolation',2)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Reverse Fly','isolation',2),R('DB Bicep Curls','isolation',2),R('DB Hammer Curls','isolation',2)],triBNote:'Back to back. Rest after DB Hammer Curls.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Glute Based Step Ups (light)'],triA:[R('DB Reverse Lunges','compound',2),R('DB Glute Based Step Ups','compound',2),R('DB Hip Thrust','compound',2)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Single Leg Glute Bridge','compound',2),R('DB Sumo Deadlift','compound',2),R('DB Goblet Squat','compound',2)],triBNote:'Back to back. Rest after DB Sumo Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]},
      {name:'Day 4 — Full Body Stability',warmup:['10 DB External Rotations','10 Bodyweight Squats','10 Single Leg Glute Bridge'],triA:[R('DB Single Leg Deadlift','compound',2),R('DB Chest Supported Row','compound',2),R('DB External Rotations','isolation',2)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Single Leg Hip Thrust','compound',2),R('DB Bent Over Row','compound',2),R('DB Reverse Fly','isolation',2)],triBNote:'Back to back. Rest after DB Reverse Fly.',core:[R('Side Plank','core',2),R('Leg Raises','core',2),R('Shoulder Taps','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Push & Stability',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Reverse Fly (light)'],triA:[R('DB Bench Press','compound',3),R('DB Chest Supported Row','compound',3),R('DB External Rotations','isolation',3)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Single Arm Shoulder Press','compound',3),R('DB Reverse Fly','isolation',3),R('DB Lateral Raise','isolation',3)],triBNote:'Back to back. Rest after DB Lateral Raise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 DB Reverse Fly (light)','10 DB Chest Supported Row (light)'],triA:[R('DB Chest Supported Row','compound',3),R('DB Bent Over Row','compound',3),R('DB External Rotations','isolation',3)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Reverse Fly','isolation',3),R('DB Bicep Curls','isolation',3),R('DB Hammer Curls','isolation',3)],triBNote:'Back to back. Rest after DB Hammer Curls.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Glute Based Step Ups (light)'],triA:[R('DB Single Leg Deadlift','compound',3),R('DB Bulgarian Split Squat','compound',3),R('DB Glute Based Step Ups','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Single Leg Hip Thrust','compound',3),R('DB Reverse Lunges','compound',3),R('DB Sumo Deadlift','compound',3)],triBNote:'Back to back. Rest after DB Sumo Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]},
      {name:'Day 4 — Full Body Stability',warmup:['10 DB External Rotations','10 Bodyweight Squats','10 Single Leg Glute Bridge'],triA:[R('DB Single Leg Deadlift','compound',3),R('DB Chest Supported Row','compound',3),R('DB External Rotations','isolation',3)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Single Leg Hip Thrust','compound',3),R('DB Bent Over Row','compound',3),R('DB Reverse Fly','isolation',3)],triBNote:'Back to back. Rest after DB Reverse Fly.',core:[R('Side Plank','core',2),R('Leg Raises','core',2),R('Shoulder Taps','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Push & Stability',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Reverse Fly (light)'],triA:[R('DB Bench Press','compound',3),R('DB Chest Supported Row','compound',3),R('DB External Rotations','isolation',3)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Single Arm Shoulder Press','compound',3),R('DB Reverse Fly','isolation',3),R('DB Lateral Raise','isolation',3)],triBNote:'Back to back. Rest after DB Lateral Raise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 DB Reverse Fly (light)','10 DB Chest Supported Row (light)'],triA:[R('DB Chest Supported Row','compound',3),R('DB Bent Over Row','compound',3),R('DB External Rotations','isolation',3)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Reverse Fly','isolation',3),R('DB Bicep Curls','isolation',3),R('DB Hammer Curls','isolation',3)],triBNote:'Back to back. Rest after DB Hammer Curls.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Glute Based Step Ups (light)'],triA:[R('DB Single Leg Deadlift','compound',3),R('DB Bulgarian Split Squat','compound',3),R('DB Glute Based Step Ups','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Single Leg Hip Thrust','compound',3),R('DB Reverse Lunges','compound',3),R('DB Sumo Deadlift','compound',3)],triBNote:'Back to back. Rest after DB Sumo Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]},
      {name:'Day 4 — Full Body Stability',warmup:['10 DB External Rotations','10 Bodyweight Squats','10 Single Leg Glute Bridge'],triA:[R('DB Single Leg Deadlift','compound',3),R('DB Chest Supported Row','compound',3),R('DB External Rotations','isolation',3)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Single Leg Hip Thrust','compound',3),R('DB Bent Over Row','compound',3),R('DB Reverse Fly','isolation',3)],triBNote:'Back to back. Rest after DB Reverse Fly.',core:[R('Side Plank','core',2),R('Leg Raises','core',2),R('Shoulder Taps','core',2)]}
    ]
      },
      intermediate:{
        p1:[
      {name:'Day 1 — Push & Stability',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Reverse Fly (light)'],triA:[R('DB Bench Press','compound',3),R('DB Chest Supported Row','compound',3),R('DB External Rotations','isolation',3)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Single Arm Shoulder Press','compound',3),R('DB Reverse Fly','isolation',3),R('DB Lateral Raise','isolation',3)],triBNote:'Back to back. Rest after DB Lateral Raise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 DB Reverse Fly (light)','10 DB Chest Supported Row (light)'],triA:[R('DB Chest Supported Row','compound',3),R('DB Bent Over Row','compound',3),R('DB External Rotations','isolation',3)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Reverse Fly','isolation',3),R('DB Bicep Curls','isolation',3),R('DB Hammer Curls','isolation',3)],triBNote:'Back to back. Rest after DB Hammer Curls.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Glute Based Step Ups (light)'],triA:[R('DB Single Leg Deadlift','compound',3),R('DB Bulgarian Split Squat','compound',3),R('DB Glute Based Step Ups','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Single Leg Hip Thrust','compound',3),R('DB Reverse Lunges','compound',3),R('DB Sumo Deadlift','compound',3)],triBNote:'Back to back. Rest after DB Sumo Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]},
      {name:'Day 4 — Full Body Stability',warmup:['10 DB External Rotations','10 Bodyweight Squats','10 Single Leg Glute Bridge'],triA:[R('DB Single Leg Deadlift','compound',3),R('DB Chest Supported Row','compound',3),R('DB External Rotations','isolation',3)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Single Leg Hip Thrust','compound',3),R('DB Bent Over Row','compound',3),R('DB Reverse Fly','isolation',3)],triBNote:'Back to back. Rest after DB Reverse Fly.',core:[R('Side Plank','core',2),R('Leg Raises','core',2),R('Shoulder Taps','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Push & Stability',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Reverse Fly (light)'],triA:[R('DB Bench Press','compound',3),R('DB Chest Supported Row','compound',3),R('DB External Rotations','isolation',3)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Single Arm Shoulder Press','compound',3),R('DB Reverse Fly','isolation',3),R('DB Lateral Raise','isolation',3)],triBNote:'Back to back. Rest after DB Lateral Raise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 DB Reverse Fly (light)','10 DB Chest Supported Row (light)'],triA:[R('DB Chest Supported Row','compound',3),R('DB Bent Over Row','compound',3),R('DB External Rotations','isolation',3)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Reverse Fly','isolation',3),R('DB Bicep Curls','isolation',3),R('DB Hammer Curls','isolation',3)],triBNote:'Back to back. Rest after DB Hammer Curls.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Glute Based Step Ups (light)'],triA:[R('DB Single Leg Deadlift','compound',3),R('DB Bulgarian Split Squat','compound',3),R('DB Glute Based Step Ups','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Single Leg Hip Thrust','compound',3),R('DB Reverse Lunges','compound',3),R('DB Sumo Deadlift','compound',3)],triBNote:'Back to back. Rest after DB Sumo Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]},
      {name:'Day 4 — Full Body Stability',warmup:['10 DB External Rotations','10 Bodyweight Squats','10 Single Leg Glute Bridge'],triA:[R('DB Single Leg Deadlift','compound',3),R('DB Chest Supported Row','compound',3),R('DB External Rotations','isolation',3)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Single Leg Hip Thrust','compound',3),R('DB Bent Over Row','compound',3),R('DB Reverse Fly','isolation',3)],triBNote:'Back to back. Rest after DB Reverse Fly.',core:[R('Side Plank','core',2),R('Leg Raises','core',2),R('Shoulder Taps','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Push & Stability',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Reverse Fly (light)'],triA:[R('DB Bench Press','compound',3),R('DB Chest Supported Row','compound',3),R('DB External Rotations','isolation',3)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Single Arm Shoulder Press','compound',3),R('DB Reverse Fly','isolation',3),R('DB Lateral Raise','isolation',3)],triBNote:'Back to back. Rest after DB Lateral Raise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 DB Reverse Fly (light)','10 DB Chest Supported Row (light)'],triA:[R('DB Chest Supported Row','compound',3),R('DB Bent Over Row','compound',3),R('DB External Rotations','isolation',3)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Reverse Fly','isolation',3),R('DB Bicep Curls','isolation',3),R('DB Hammer Curls','isolation',3)],triBNote:'Back to back. Rest after DB Hammer Curls.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Glute Based Step Ups (light)'],triA:[R('DB Single Leg Deadlift','compound',3),R('DB Bulgarian Split Squat','compound',3),R('DB Glute Based Step Ups','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Single Leg Hip Thrust','compound',3),R('DB Reverse Lunges','compound',3),R('DB Sumo Deadlift','compound',3)],triBNote:'Back to back. Rest after DB Sumo Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]},
      {name:'Day 4 — Full Body Stability',warmup:['10 DB External Rotations','10 Bodyweight Squats','10 Single Leg Glute Bridge'],triA:[R('DB Single Leg Deadlift','compound',3),R('DB Chest Supported Row','compound',3),R('DB External Rotations','isolation',3)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Single Leg Hip Thrust','compound',3),R('DB Bent Over Row','compound',3),R('DB Reverse Fly','isolation',3)],triBNote:'Back to back. Rest after DB Reverse Fly.',core:[R('Side Plank','core',2),R('Leg Raises','core',2),R('Shoulder Taps','core',2)]}
    ]
      },
      advanced:{
        p1:[
      {name:'Day 1 — Push & Stability',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Reverse Fly (light)'],triA:[R('DB Bench Press','compound',4),R('DB Chest Supported Row','compound',4),R('DB External Rotations','isolation',4)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Single Arm Shoulder Press','compound',4),R('DB Reverse Fly','isolation',4),R('DB Lateral Raise','isolation',4)],triBNote:'Back to back. Rest after DB Lateral Raise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 DB Reverse Fly (light)','10 DB Chest Supported Row (light)'],triA:[R('DB Chest Supported Row','compound',4),R('DB Bent Over Row','compound',4),R('DB External Rotations','isolation',4)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Reverse Fly','isolation',4),R('DB Bicep Curls','isolation',4),R('DB Hammer Curls','isolation',4)],triBNote:'Back to back. Rest after DB Hammer Curls.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Glute Based Step Ups (light)'],triA:[R('DB Single Leg Deadlift','compound',4),R('DB Bulgarian Split Squat','compound',4),R('DB Glute Based Step Ups','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Single Leg Hip Thrust','compound',4),R('DB Reverse Lunges','compound',4),R('DB Sumo Deadlift','compound',4)],triBNote:'Back to back. Rest after DB Sumo Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]},
      {name:'Day 4 — Full Body Stability',warmup:['10 DB External Rotations','10 Bodyweight Squats','10 Single Leg Glute Bridge'],triA:[R('DB Single Leg Deadlift','compound',4),R('DB Chest Supported Row','compound',4),R('DB External Rotations','isolation',4)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Single Leg Hip Thrust','compound',4),R('DB Bent Over Row','compound',4),R('DB Reverse Fly','isolation',4)],triBNote:'Back to back. Rest after DB Reverse Fly.',core:[R('Side Plank','core',2),R('Leg Raises','core',2),R('Shoulder Taps','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Push & Stability',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Reverse Fly (light)'],triA:[R('DB Bench Press','compound',4),R('DB Chest Supported Row','compound',4),R('DB External Rotations','isolation',4)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Single Arm Shoulder Press','compound',4),R('DB Reverse Fly','isolation',4),R('DB Lateral Raise','isolation',4)],triBNote:'Back to back. Rest after DB Lateral Raise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 DB Reverse Fly (light)','10 DB Chest Supported Row (light)'],triA:[R('DB Chest Supported Row','compound',4),R('DB Bent Over Row','compound',4),R('DB External Rotations','isolation',4)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Reverse Fly','isolation',4),R('DB Bicep Curls','isolation',4),R('DB Hammer Curls','isolation',4)],triBNote:'Back to back. Rest after DB Hammer Curls.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Glute Based Step Ups (light)'],triA:[R('DB Single Leg Deadlift','compound',4),R('DB Bulgarian Split Squat','compound',4),R('DB Glute Based Step Ups','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Single Leg Hip Thrust','compound',4),R('DB Reverse Lunges','compound',4),R('DB Sumo Deadlift','compound',4)],triBNote:'Back to back. Rest after DB Sumo Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]},
      {name:'Day 4 — Full Body Stability',warmup:['10 DB External Rotations','10 Bodyweight Squats','10 Single Leg Glute Bridge'],triA:[R('DB Single Leg Deadlift','compound',4),R('DB Chest Supported Row','compound',4),R('DB External Rotations','isolation',4)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Single Leg Hip Thrust','compound',4),R('DB Bent Over Row','compound',4),R('DB Reverse Fly','isolation',4)],triBNote:'Back to back. Rest after DB Reverse Fly.',core:[R('Side Plank','core',2),R('Leg Raises','core',2),R('Shoulder Taps','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Push & Stability',warmup:['10 DB External Rotations','10 Incline Push Ups','10 DB Reverse Fly (light)'],triA:[R('DB Bench Press','compound',5),R('DB Chest Supported Row','compound',4),R('DB External Rotations','isolation',4)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Single Arm Shoulder Press','compound',4),R('DB Reverse Fly','isolation',4),R('DB Lateral Raise','isolation',4)],triBNote:'Back to back. Rest after DB Lateral Raise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 DB External Rotations','10 DB Reverse Fly (light)','10 DB Chest Supported Row (light)'],triA:[R('DB Chest Supported Row','compound',5),R('DB Bent Over Row','compound',4),R('DB External Rotations','isolation',4)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Reverse Fly','isolation',4),R('DB Bicep Curls','isolation',4),R('DB Hammer Curls','isolation',4)],triBNote:'Back to back. Rest after DB Hammer Curls.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 DB Glute Based Step Ups (light)'],triA:[R('DB Single Leg Deadlift','compound',5),R('DB Bulgarian Split Squat','compound',4),R('DB Glute Based Step Ups','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('DB Single Leg Hip Thrust','compound',4),R('DB Reverse Lunges','compound',4),R('DB Sumo Deadlift','compound',4)],triBNote:'Back to back. Rest after DB Sumo Deadlift.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]},
      {name:'Day 4 — Full Body Stability',warmup:['10 DB External Rotations','10 Bodyweight Squats','10 Single Leg Glute Bridge'],triA:[R('DB Single Leg Deadlift','compound',5),R('DB Chest Supported Row','compound',4),R('DB External Rotations','isolation',4)],triANote:'Back to back. Rest after DB External Rotations.',triB:[R('DB Single Leg Hip Thrust','compound',4),R('DB Bent Over Row','compound',4),R('DB Reverse Fly','isolation',4)],triBNote:'Back to back. Rest after DB Reverse Fly.',core:[R('Side Plank','core',2),R('Leg Raises','core',2),R('Shoulder Taps','core',2)]}
    ]
      }
    }
  },
  home_bw_2:{
    loss:{
    beginner:{
      p1:[
      {name:'Day 1 — Upper Body',warmup:['10 Walk Outs','10 Shoulder Taps','10 Bodyweight Squats'],
       triA:[R('Hand Release Push Ups','compound',2),R('Dips','compound',2),R('Walk Outs','compound',2)],triANote:'Back to back. Rest after Walk Outs.',
       triB:[R('Shoulder Taps','compound',2),R('Butterfly Crunches','core',2),R('Plank Taps','compound',2)],triBNote:'Back to back. Rest after Plank Taps.',
       core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alternating Step Ups'],
       triA:[R('Bodyweight Squat','compound',2),R('Alternating Step Ups','compound',2),R('Single Leg Glute Bridge','compound',2)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',
       triB:[R('Walk Outs','compound',2),R('Flutter Kicks','core',2),R('Side Plank','core',2)],triBNote:'Back to back. Rest after Side Plank.',
       core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ],
      p2:[
      {name:'Day 1 — Upper Body',warmup:['10 Walk Outs','10 Shoulder Taps','10 Bodyweight Squats'],
       triA:[R('Hand Release Push Ups','compound',3),R('Dips','compound',3),R('Walking Plank','compound',3)],triANote:'Back to back. Rest after Walking Plank.',
       triB:[R('Plank Taps','compound',3),R('Shoulder Taps','compound',3),R('Walk Outs','compound',3)],triBNote:'Back to back. Rest after Walk Outs.',
       core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alternating Step Ups'],
       triA:[R('Bodyweight Squat','compound',3),R('Alternating Step Ups','compound',3),R('Single Leg Glute Bridge','compound',3)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',
       triB:[R('Jumping Squat','compound',3),R('Half Burpees','compound',3),R('Walk Outs','compound',3)],triBNote:'Back to back. Rest after Walk Outs.',
       core:[R('Leg Raises','core',2),R('Flutter Kicks','core',2),R('Side Plank','core',2)]}
    ],
      p3:[
      {name:'Day 1 — Upper Body',warmup:['10 Walk Outs','10 Shoulder Taps','10 Bodyweight Squats'],
       triA:[R('Hand Release Push Ups','compound',3),R('Dips','compound',3),R('Half Burpees','compound',3)],triANote:'Back to back. Rest after Half Burpees.',
       triB:[R('Walking Plank','compound',3),R('Plank Taps','compound',3),R('Mountain Climbers','compound',3)],triBNote:'Back to back. Rest after Mountain Climbers.',
       core:[R('Bicycle Crunches','core',2),R('Flutter Kicks','core',2),R('Side Plank','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alternating Step Ups'],
       triA:[R('Jumping Squat','compound',3),R('Alternating Step Ups','compound',3),R('Single Leg Glute Bridge','compound',3)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',
       triB:[R('Half Burpees','compound',3),R('Walk Outs','compound',3),R('Plank Jacks','compound',3)],triBNote:'Back to back. Rest after Plank Jacks.',
       core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank Hip Dips','core',2)]}
    ],
    },
    intermediate:{
      p1:[
      {name:'Day 1 — Upper Body',warmup:['10 Walk Outs','10 Shoulder Taps','10 Bodyweight Squats'],
       triA:[R('Push Ups','compound',3),R('Dips','compound',3),R('Walking Plank','compound',3)],triANote:'Back to back. Rest after Walking Plank.',
       triB:[R('Plank Taps','compound',3),R('Shoulder Taps','compound',3),R('Walk Outs','compound',3)],triBNote:'Back to back. Rest after Walk Outs.',
       core:[R('Bicycle Crunches','core',2),R('Plank Hold','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alternating Step Ups'],
       triA:[R('Bodyweight Squat','compound',3),R('Alternating Step Ups','compound',3),R('Single Leg Glute Bridge','compound',3)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',
       triB:[R('Jumping Squat','compound',3),R('Walk Outs','compound',3),R('Plank Taps','compound',3)],triBNote:'Back to back. Rest after Plank Taps.',
       core:[R('Leg Raises','core',2),R('Flutter Kicks','core',2),R('Side Plank','core',2)]}
    ],
      p2:[
      {name:'Day 1 — Upper Body',warmup:['10 Walk Outs','10 Shoulder Taps','10 Bodyweight Squats'],
       triA:[R('Push Ups','compound',3),R('Hand Release Push Ups','compound',3),R('Dips','compound',3)],triANote:'Back to back. Rest after Dips.',
       triB:[R('Walking Plank','compound',3),R('Plank Taps','compound',3),R('Shoulder Taps','compound',3)],triBNote:'Back to back. Rest after Shoulder Taps.',
       core:[R('Bicycle Crunches','core',2),R('Plank Hold','core',2),R('Pilates Sit Up','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alternating Step Ups'],
       triA:[R('Jumping Squat','compound',3),R('Alternating Step Ups','compound',3),R('Single Leg Glute Bridge','compound',3)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',
       triB:[R('Burpees','compound',3),R('Half Burpees','compound',3),R('Walk Outs','compound',3)],triBNote:'Back to back. Rest after Walk Outs.',
       core:[R('Leg Raises','core',2),R('Flutter Kicks','core',2),R('Side Plank Hip Dips','core',2)]}
    ],
      p3:[
      {name:'Day 1 — Upper Body',warmup:['10 Walk Outs','10 Shoulder Taps','10 Bodyweight Squats'],
       triA:[R('Hand Release Push Ups','compound',3),R('Push Ups','compound',3),R('Dips','compound',3)],triANote:'Back to back. Rest after Dips.',
       triB:[R('Walking Plank','compound',3),R('Plank Jacks','compound',3),R('Half Burpees','compound',3)],triBNote:'Back to back. Rest after Half Burpees.',
       core:[R('Russian Twists','core',2),R('Flutter Kicks','core',2),R('Hollow Hold','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alternating Step Ups'],
       triA:[R('Jumping Squat','compound',3),R('Pistol Squat','compound',3),R('Single Leg Glute Bridge','compound',3)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',
       triB:[R('Burpees','compound',3),R('Half Burpees','compound',3),R('Walk Outs','compound',3)],triBNote:'Back to back. Rest after Walk Outs.',
       core:[R('Leg Raises','core',2),R('Side Plank Hip Dips','core',2),R('Hollow Hold','core',2)]}
    ],
    },
    advanced:{
      p1:[
      {name:'Day 1 — Upper Body',warmup:['10 Walk Outs','10 Shoulder Taps','10 Bodyweight Squats'],
       triA:[R('Hand Release Push Ups','compound',4),R('Push Ups','compound',4),R('Dips','compound',4)],triANote:'Back to back. Rest after Dips.',
       triB:[R('Walking Plank','compound',4),R('Plank Taps','compound',4),R('Shoulder Taps','compound',4)],triBNote:'Back to back. Rest after Shoulder Taps.',
       core:[R('Hollow Rocks','core',2),R('Plank Hold','core',2),R('Side Plank Hip Dips','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alternating Step Ups'],
       triA:[R('Jumping Squat','compound',4),R('Alternating Step Ups','compound',4),R('Single Leg Glute Bridge','compound',4)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',
       triB:[R('Burpees','compound',4),R('Walk Outs','compound',4),R('Half Burpees','compound',4)],triBNote:'Back to back. Rest after Half Burpees.',
       core:[R('Hollow Hold','core',2),R('Flutter Kicks','core',2),R('Leg Raises','core',2)]}
    ],
      p2:[
      {name:'Day 1 — Upper Body',warmup:['10 Walk Outs','10 Shoulder Taps','10 Bodyweight Squats'],
       triA:[R('Hand Release Push Ups','compound',4),R('Push Ups','compound',4),R('Dips','compound',4)],triANote:'Back to back. Rest after Dips.',
       triB:[R('Walking Plank','compound',4),R('Plank Jacks','compound',4),R('Shoulder Taps','compound',4)],triBNote:'Back to back. Rest after Shoulder Taps.',
       core:[R('Hollow Rocks','core',2),R('Plank Hold','core',2),R('Side Plank Hip Dips','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alternating Step Ups'],
       triA:[R('Pistol Squat','compound',4),R('Jumping Squat','compound',4),R('Alternating Step Ups','compound',4)],triANote:'Back to back. Rest after Alternating Step Ups.',
       triB:[R('Burpees','compound',4),R('Single Leg Glute Bridge','compound',4),R('Walk Outs','compound',4)],triBNote:'Back to back. Rest after Walk Outs.',
       core:[R('Hollow Hold','core',2),R('Leg Raises','core',2),R('Flutter Kicks','core',2)]}
    ],
      p3:[
      {name:'Day 1 — Upper Body',warmup:['10 Walk Outs','10 Shoulder Taps','10 Bodyweight Squats'],
       triA:[R('Hand Release Push Ups','compound',5),R('Burpees','compound',4),R('Dips','compound',4)],triANote:'Back to back. Rest after Dips.',
       triB:[R('Walking Plank','compound',4),R('Plank Jacks','compound',4),R('Mountain Climbers','compound',4)],triBNote:'Back to back. Rest after Mountain Climbers.',
       core:[R('Hollow Rocks','core',2),R('Side Plank Hip Dips','core',2),R('DB Plank Pull Through','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alternating Step Ups'],
       triA:[R('Pistol Squat','compound',5),R('Jumping Squat','compound',4),R('Alternating Step Ups','compound',4)],triANote:'Back to back. Rest after Alternating Step Ups.',
       triB:[R('Burpees','compound',4),R('Half Burpees','compound',4),R('Mountain Climbers','compound',4)],triBNote:'Back to back. Rest after Mountain Climbers.',
       core:[R('Hollow Rocks','core',2),R('Leg Raises','core',2),R('Side Plank Hip Dips','core',2)]}
    ],
    },
  },
    muscle:{
      beginner:{
        p1:[
      {name:'Day 1 — Upper Body',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',2),R('Push Ups','compound',2),R('Dips','compound',2)],triANote:'Back to back. Rest after last exercise.',triB:[R('Walk Outs','compound',2),R('Shoulder Taps','core',2),R('Walking Plank','compound',2)],triBNote:'Back to back. Rest after last exercise.',core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Bodyweight Squat','compound',2),R('Alt Step Ups','compound',2),R('Half Burpees','compound',2)],triANote:'Back to back. Rest after last exercise.',triB:[R('Jumping Squat','compound',2),R('Single Leg Glute Bridge','compound',2),R('Walk Outs','compound',2)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Upper Body',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',3),R('Push Ups','compound',3),R('Dips','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Walk Outs','compound',3),R('Shoulder Taps','core',3),R('Walking Plank','compound',3)],triBNote:'Back to back. Rest after last exercise.',core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Bodyweight Squat','compound',3),R('Alt Step Ups','compound',3),R('Half Burpees','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Jumping Squat','compound',3),R('Single Leg Glute Bridge','compound',3),R('Walk Outs','compound',3)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Upper Body',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',3),R('Push Ups','compound',3),R('Dips','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Walk Outs','compound',3),R('Shoulder Taps','core',3),R('Walking Plank','compound',3)],triBNote:'Back to back. Rest after last exercise.',core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Bodyweight Squat','compound',3),R('Alt Step Ups','compound',3),R('Half Burpees','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Jumping Squat','compound',3),R('Single Leg Glute Bridge','compound',3),R('Walk Outs','compound',3)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]}
    ]
      },
      intermediate:{
        p1:[
      {name:'Day 1 — Upper Body',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',3),R('Dips','compound',3),R('Push Ups','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Walking Plank','compound',3),R('Burpees','compound',3),R('Shoulder Taps','core',3)],triBNote:'Back to back. Rest after last exercise.',core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Jumping Squat','compound',3),R('Pistol Squat','compound',3),R('Half Burpees','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Burpees','compound',3),R('Single Leg Glute Bridge','compound',3),R('Alt Step Ups','compound',3)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Upper Body',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',3),R('Dips','compound',3),R('Push Ups','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Walking Plank','compound',3),R('Burpees','compound',3),R('Shoulder Taps','core',3)],triBNote:'Back to back. Rest after last exercise.',core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Jumping Squat','compound',3),R('Pistol Squat','compound',3),R('Half Burpees','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Burpees','compound',3),R('Single Leg Glute Bridge','compound',3),R('Alt Step Ups','compound',3)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Upper Body',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',3),R('Dips','compound',3),R('Push Ups','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Walking Plank','compound',3),R('Burpees','compound',3),R('Shoulder Taps','core',3)],triBNote:'Back to back. Rest after last exercise.',core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Jumping Squat','compound',3),R('Pistol Squat','compound',3),R('Half Burpees','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Burpees','compound',3),R('Single Leg Glute Bridge','compound',3),R('Alt Step Ups','compound',3)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]}
    ]
      },
      advanced:{
        p1:[
      {name:'Day 1 — Upper Body',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',4),R('Burpees','compound',4),R('Dips','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('Walking Plank','compound',4),R('Mountain Climbers','compound',4),R('Plank Jacks','compound',4)],triBNote:'Back to back. Rest after last exercise.',core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Pistol Squat','compound',4),R('Jumping Squat','compound',4),R('Burpees','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('Half Burpees','compound',4),R('Mountain Climbers','compound',4),R('Single Leg Glute Bridge','compound',4)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Upper Body',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',4),R('Burpees','compound',4),R('Dips','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('Walking Plank','compound',4),R('Mountain Climbers','compound',4),R('Plank Jacks','compound',4)],triBNote:'Back to back. Rest after last exercise.',core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Pistol Squat','compound',4),R('Jumping Squat','compound',4),R('Burpees','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('Half Burpees','compound',4),R('Mountain Climbers','compound',4),R('Single Leg Glute Bridge','compound',4)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Upper Body',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',5),R('Burpees','compound',4),R('Dips','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('Walking Plank','compound',4),R('Mountain Climbers','compound',4),R('Plank Jacks','compound',4)],triBNote:'Back to back. Rest after last exercise.',core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Pistol Squat','compound',5),R('Jumping Squat','compound',4),R('Burpees','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('Half Burpees','compound',4),R('Mountain Climbers','compound',4),R('Single Leg Glute Bridge','compound',4)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]}
    ]
      }
    },
    health:{
      beginner:{
        p1:[
      {name:'Day 1 — Upper Body',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',2),R('Push Ups','compound',2),R('Walking Plank','compound',2)],triANote:'Back to back. Rest after Walking Plank.',triB:[R('Shoulder Taps','core',2),R('Walk Outs','compound',2),R('Plank Taps','core',2)],triBNote:'Back to back. Rest after Plank Taps.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Side Plank','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Bodyweight Squat','compound',2),R('Alt Step Ups','compound',2),R('Single Leg Glute Bridge','compound',2)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',triB:[R('Walk Outs','compound',2),R('Side Plank Hip Dips','core',2),R('Plank Taps','core',2)],triBNote:'Back to back. Rest after Plank Taps.',core:[R('Side Plank','core',2),R('Heel Taps','core',2),R('Leg Raises','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Upper Body',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',3),R('Push Ups','compound',3),R('Walking Plank','compound',3)],triANote:'Back to back. Rest after Walking Plank.',triB:[R('Shoulder Taps','core',3),R('Walk Outs','compound',3),R('Plank Taps','core',3)],triBNote:'Back to back. Rest after Plank Taps.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Side Plank','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Bodyweight Squat','compound',3),R('Alt Step Ups','compound',3),R('Single Leg Glute Bridge','compound',3)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',triB:[R('Walk Outs','compound',3),R('Side Plank Hip Dips','core',3),R('Plank Taps','core',3)],triBNote:'Back to back. Rest after Plank Taps.',core:[R('Side Plank','core',2),R('Heel Taps','core',2),R('Leg Raises','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Upper Body',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',3),R('Push Ups','compound',3),R('Walking Plank','compound',3)],triANote:'Back to back. Rest after Walking Plank.',triB:[R('Shoulder Taps','core',3),R('Walk Outs','compound',3),R('Plank Taps','core',3)],triBNote:'Back to back. Rest after Plank Taps.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Side Plank','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Bodyweight Squat','compound',3),R('Alt Step Ups','compound',3),R('Single Leg Glute Bridge','compound',3)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',triB:[R('Walk Outs','compound',3),R('Side Plank Hip Dips','core',3),R('Plank Taps','core',3)],triBNote:'Back to back. Rest after Plank Taps.',core:[R('Side Plank','core',2),R('Heel Taps','core',2),R('Leg Raises','core',2)]}
    ]
      },
      intermediate:{
        p1:[
      {name:'Day 1 — Upper Body',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',3),R('Push Ups','compound',3),R('Walking Plank','compound',3)],triANote:'Back to back. Rest after Walking Plank.',triB:[R('Shoulder Taps','core',3),R('Walk Outs','compound',3),R('Plank Taps','core',3)],triBNote:'Back to back. Rest after Plank Taps.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Side Plank','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Bodyweight Squat','compound',3),R('Alt Step Ups','compound',3),R('Single Leg Glute Bridge','compound',3)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',triB:[R('Walk Outs','compound',3),R('Side Plank Hip Dips','core',3),R('Plank Taps','core',3)],triBNote:'Back to back. Rest after Plank Taps.',core:[R('Side Plank','core',2),R('Heel Taps','core',2),R('Leg Raises','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Upper Body',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',3),R('Push Ups','compound',3),R('Walking Plank','compound',3)],triANote:'Back to back. Rest after Walking Plank.',triB:[R('Shoulder Taps','core',3),R('Walk Outs','compound',3),R('Plank Taps','core',3)],triBNote:'Back to back. Rest after Plank Taps.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Side Plank','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Bodyweight Squat','compound',3),R('Alt Step Ups','compound',3),R('Single Leg Glute Bridge','compound',3)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',triB:[R('Walk Outs','compound',3),R('Side Plank Hip Dips','core',3),R('Plank Taps','core',3)],triBNote:'Back to back. Rest after Plank Taps.',core:[R('Side Plank','core',2),R('Heel Taps','core',2),R('Leg Raises','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Upper Body',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',3),R('Push Ups','compound',3),R('Walking Plank','compound',3)],triANote:'Back to back. Rest after Walking Plank.',triB:[R('Shoulder Taps','core',3),R('Walk Outs','compound',3),R('Plank Taps','core',3)],triBNote:'Back to back. Rest after Plank Taps.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Side Plank','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Bodyweight Squat','compound',3),R('Alt Step Ups','compound',3),R('Single Leg Glute Bridge','compound',3)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',triB:[R('Walk Outs','compound',3),R('Side Plank Hip Dips','core',3),R('Plank Taps','core',3)],triBNote:'Back to back. Rest after Plank Taps.',core:[R('Side Plank','core',2),R('Heel Taps','core',2),R('Leg Raises','core',2)]}
    ]
      },
      advanced:{
        p1:[
      {name:'Day 1 — Upper Body',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',4),R('Push Ups','compound',4),R('Walking Plank','compound',4)],triANote:'Back to back. Rest after Walking Plank.',triB:[R('Shoulder Taps','core',4),R('Walk Outs','compound',4),R('Plank Taps','core',4)],triBNote:'Back to back. Rest after Plank Taps.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Side Plank','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Bodyweight Squat','compound',4),R('Alt Step Ups','compound',4),R('Single Leg Glute Bridge','compound',4)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',triB:[R('Walk Outs','compound',4),R('Side Plank Hip Dips','core',4),R('Plank Taps','core',4)],triBNote:'Back to back. Rest after Plank Taps.',core:[R('Side Plank','core',2),R('Heel Taps','core',2),R('Leg Raises','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Upper Body',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',4),R('Push Ups','compound',4),R('Walking Plank','compound',4)],triANote:'Back to back. Rest after Walking Plank.',triB:[R('Shoulder Taps','core',4),R('Walk Outs','compound',4),R('Plank Taps','core',4)],triBNote:'Back to back. Rest after Plank Taps.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Side Plank','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Bodyweight Squat','compound',4),R('Alt Step Ups','compound',4),R('Single Leg Glute Bridge','compound',4)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',triB:[R('Walk Outs','compound',4),R('Side Plank Hip Dips','core',4),R('Plank Taps','core',4)],triBNote:'Back to back. Rest after Plank Taps.',core:[R('Side Plank','core',2),R('Heel Taps','core',2),R('Leg Raises','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Upper Body',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',5),R('Push Ups','compound',4),R('Walking Plank','compound',4)],triANote:'Back to back. Rest after Walking Plank.',triB:[R('Shoulder Taps','core',4),R('Walk Outs','compound',4),R('Plank Taps','core',4)],triBNote:'Back to back. Rest after Plank Taps.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Side Plank','core',2)]},
      {name:'Day 2 — Lower Body',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Bodyweight Squat','compound',5),R('Alt Step Ups','compound',4),R('Single Leg Glute Bridge','compound',4)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',triB:[R('Walk Outs','compound',4),R('Side Plank Hip Dips','core',4),R('Plank Taps','core',4)],triBNote:'Back to back. Rest after Plank Taps.',core:[R('Side Plank','core',2),R('Heel Taps','core',2),R('Leg Raises','core',2)]}
    ]
      }
    }
  },
  home_bw_3:{
    loss:{
    beginner:{
      p1:[
      {name:'Day 1 — Push',warmup:['10 Walk Outs','10 Shoulder Taps','10 Bodyweight Squats'],
       triA:[R('Hand Release Push Ups','compound',2),R('Dips','compound',2),R('Walk Outs','compound',2)],triANote:'Back to back. Rest after Walk Outs.',
       triB:[R('Shoulder Taps','compound',2),R('Butterfly Crunches','core',2),R('Plank Taps','compound',2)],triBNote:'Back to back. Rest after Plank Taps.',
       core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 Walk Outs','10 Shoulder Taps','20 Mountain Climbers'],
       triA:[R('Walk Outs','compound',2),R('Shoulder Taps','compound',2),R('Plank Taps','compound',2)],triANote:'Back to back. Rest after Plank Taps.',
       triB:[R('Butterfly Crunches','core',2),R('Pilates Sit Up','core',2),R('Heel Taps','core',2)],triBNote:'Back to back. Rest after Heel Taps.',
       core:[R('Bicycle Crunches','core',2),R('Flutter Kicks','core',2),R('Side Plank','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alternating Step Ups'],
       triA:[R('Bodyweight Squat','compound',2),R('Alternating Step Ups','compound',2),R('Single Leg Glute Bridge','compound',2)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',
       triB:[R('Walk Outs','compound',2),R('Flutter Kicks','core',2),R('Plank Taps','compound',2)],triBNote:'Back to back. Rest after Plank Taps.',
       core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]}
    ],
      p2:[
      {name:'Day 1 — Push',warmup:['10 Walk Outs','10 Shoulder Taps','10 Bodyweight Squats'],
       triA:[R('Hand Release Push Ups','compound',3),R('Dips','compound',3),R('Walk Outs','compound',3)],triANote:'Back to back. Rest after Walk Outs.',
       triB:[R('Walking Plank','compound',3),R('Plank Taps','compound',3),R('Half Burpees','compound',3)],triBNote:'Back to back. Rest after Half Burpees.',
       core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 Walk Outs','10 Shoulder Taps','20 Mountain Climbers'],
       triA:[R('Walking Plank','compound',3),R('Plank Taps','compound',3),R('Shoulder Taps','compound',3)],triANote:'Back to back. Rest after Shoulder Taps.',
       triB:[R('Walk Outs','compound',3),R('Butterfly Crunches','core',3),R('Pilates Sit Up','core',3)],triBNote:'Back to back. Rest after Pilates Sit Up.',
       core:[R('Bicycle Crunches','core',2),R('Flutter Kicks','core',2),R('Side Plank','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alternating Step Ups'],
       triA:[R('Bodyweight Squat','compound',3),R('Alternating Step Ups','compound',3),R('Single Leg Glute Bridge','compound',3)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',
       triB:[R('Jumping Squat','compound',3),R('Half Burpees','compound',3),R('Walk Outs','compound',3)],triBNote:'Back to back. Rest after Walk Outs.',
       core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Plank Taps','core',2)]}
    ],
      p3:[
      {name:'Day 1 — Push',warmup:['10 Walk Outs','10 Shoulder Taps','10 Bodyweight Squats'],
       triA:[R('Hand Release Push Ups','compound',3),R('Dips','compound',3),R('Half Burpees','compound',3)],triANote:'Back to back. Rest after Half Burpees.',
       triB:[R('Walking Plank','compound',3),R('Plank Jacks','compound',3),R('Mountain Climbers','compound',3)],triBNote:'Back to back. Rest after Mountain Climbers.',
       core:[R('Bicycle Crunches','core',2),R('Flutter Kicks','core',2),R('Side Plank','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 Walk Outs','10 Shoulder Taps','20 Mountain Climbers'],
       triA:[R('Walking Plank','compound',3),R('Plank Jacks','compound',3),R('Shoulder Taps','compound',3)],triANote:'Back to back. Rest after Shoulder Taps.',
       triB:[R('Walk Outs','compound',3),R('Plank Taps','compound',3),R('Pilates Sit Up','core',3)],triBNote:'Back to back. Rest after Pilates Sit Up.',
       core:[R('Russian Twists','core',2),R('Flutter Kicks','core',2),R('Hollow Hold','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alternating Step Ups'],
       triA:[R('Jumping Squat','compound',3),R('Alternating Step Ups','compound',3),R('Single Leg Glute Bridge','compound',3)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',
       triB:[R('Half Burpees','compound',3),R('Walk Outs','compound',3),R('Plank Jacks','compound',3)],triBNote:'Back to back. Rest after Plank Jacks.',
       core:[R('Leg Raises','core',2),R('Side Plank Hip Dips','core',2),R('Flutter Kicks','core',2)]}
    ],
    },
    intermediate:{
      p1:[
      {name:'Day 1 — Push',warmup:['10 Walk Outs','10 Shoulder Taps','10 Bodyweight Squats'],
       triA:[R('Push Ups','compound',3),R('Dips','compound',3),R('Walking Plank','compound',3)],triANote:'Back to back. Rest after Walking Plank.',
       triB:[R('Plank Taps','compound',3),R('Shoulder Taps','compound',3),R('Walk Outs','compound',3)],triBNote:'Back to back. Rest after Walk Outs.',
       core:[R('Bicycle Crunches','core',2),R('Plank Hold','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 Walk Outs','10 Shoulder Taps','20 Mountain Climbers'],
       triA:[R('Walking Plank','compound',3),R('Plank Taps','compound',3),R('Shoulder Taps','compound',3)],triANote:'Back to back. Rest after Shoulder Taps.',
       triB:[R('Walk Outs','compound',3),R('Butterfly Crunches','core',3),R('Pilates Sit Up','core',3)],triBNote:'Back to back. Rest after Pilates Sit Up.',
       core:[R('Russian Twists','core',2),R('Flutter Kicks','core',2),R('Hollow Hold','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alternating Step Ups'],
       triA:[R('Bodyweight Squat','compound',3),R('Alternating Step Ups','compound',3),R('Single Leg Glute Bridge','compound',3)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',
       triB:[R('Jumping Squat','compound',3),R('Walk Outs','compound',3),R('Plank Taps','compound',3)],triBNote:'Back to back. Rest after Plank Taps.',
       core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]}
    ],
      p2:[
      {name:'Day 1 — Push',warmup:['10 Walk Outs','10 Shoulder Taps','10 Bodyweight Squats'],
       triA:[R('Push Ups','compound',3),R('Hand Release Push Ups','compound',3),R('Dips','compound',3)],triANote:'Back to back. Rest after Dips.',
       triB:[R('Walking Plank','compound',3),R('Plank Jacks','compound',3),R('Half Burpees','compound',3)],triBNote:'Back to back. Rest after Half Burpees.',
       core:[R('Bicycle Crunches','core',2),R('Plank Hold','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 Walk Outs','10 Shoulder Taps','20 Mountain Climbers'],
       triA:[R('Walking Plank','compound',3),R('Plank Taps','compound',3),R('Shoulder Taps','compound',3)],triANote:'Back to back. Rest after Shoulder Taps.',
       triB:[R('Burpees','compound',3),R('Walk Outs','compound',3),R('Pilates Sit Up','core',3)],triBNote:'Back to back. Rest after Pilates Sit Up.',
       core:[R('Russian Twists','core',2),R('Flutter Kicks','core',2),R('Hollow Hold','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alternating Step Ups'],
       triA:[R('Jumping Squat','compound',3),R('Alternating Step Ups','compound',3),R('Single Leg Glute Bridge','compound',3)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',
       triB:[R('Burpees','compound',3),R('Half Burpees','compound',3),R('Walk Outs','compound',3)],triBNote:'Back to back. Rest after Walk Outs.',
       core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank Hip Dips','core',2)]}
    ],
      p3:[
      {name:'Day 1 — Push',warmup:['10 Walk Outs','10 Shoulder Taps','10 Bodyweight Squats'],
       triA:[R('Hand Release Push Ups','compound',3),R('Push Ups','compound',3),R('Dips','compound',3)],triANote:'Back to back. Rest after Dips.',
       triB:[R('Walking Plank','compound',3),R('Plank Jacks','compound',3),R('Burpees','compound',3)],triBNote:'Back to back. Rest after Burpees.',
       core:[R('Russian Twists','core',2),R('Flutter Kicks','core',2),R('Hollow Hold','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 Walk Outs','10 Shoulder Taps','20 Mountain Climbers'],
       triA:[R('Walking Plank','compound',3),R('Plank Jacks','compound',3),R('Shoulder Taps','compound',3)],triANote:'Back to back. Rest after Shoulder Taps.',
       triB:[R('Burpees','compound',3),R('Mountain Climbers','compound',3),R('Walk Outs','compound',3)],triBNote:'Back to back. Rest after Walk Outs.',
       core:[R('Hollow Hold','core',2),R('Leg Raises','core',2),R('Russian Twists','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alternating Step Ups'],
       triA:[R('Jumping Squat','compound',3),R('Pistol Squat','compound',3),R('Alternating Step Ups','compound',3)],triANote:'Back to back. Rest after Alternating Step Ups.',
       triB:[R('Burpees','compound',3),R('Half Burpees','compound',3),R('Mountain Climbers','compound',3)],triBNote:'Back to back. Rest after Mountain Climbers.',
       core:[R('Hollow Hold','core',2),R('Leg Raises','core',2),R('Side Plank Hip Dips','core',2)]}
    ],
    },
    advanced:{
      p1:[
      {name:'Day 1 — Push',warmup:['10 Walk Outs','10 Shoulder Taps','10 Bodyweight Squats'],
       triA:[R('Hand Release Push Ups','compound',4),R('Push Ups','compound',4),R('Dips','compound',4)],triANote:'Back to back. Rest after Dips.',
       triB:[R('Walking Plank','compound',4),R('Plank Taps','compound',4),R('Shoulder Taps','compound',4)],triBNote:'Back to back. Rest after Shoulder Taps.',
       core:[R('Hollow Rocks','core',2),R('Plank Hold','core',2),R('Side Plank Hip Dips','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 Walk Outs','10 Shoulder Taps','20 Mountain Climbers'],
       triA:[R('Walking Plank','compound',4),R('Plank Taps','compound',4),R('Shoulder Taps','compound',4)],triANote:'Back to back. Rest after Shoulder Taps.',
       triB:[R('Burpees','compound',4),R('Walk Outs','compound',4),R('Half Burpees','compound',4)],triBNote:'Back to back. Rest after Half Burpees.',
       core:[R('Hollow Hold','core',2),R('Leg Raises','core',2),R('Russian Twists','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alternating Step Ups'],
       triA:[R('Jumping Squat','compound',4),R('Alternating Step Ups','compound',4),R('Single Leg Glute Bridge','compound',4)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',
       triB:[R('Burpees','compound',4),R('Walk Outs','compound',4),R('Half Burpees','compound',4)],triBNote:'Back to back. Rest after Half Burpees.',
       core:[R('Hollow Hold','core',2),R('Leg Raises','core',2),R('Flutter Kicks','core',2)]}
    ],
      p2:[
      {name:'Day 1 — Push',warmup:['10 Walk Outs','10 Shoulder Taps','10 Bodyweight Squats'],
       triA:[R('Hand Release Push Ups','compound',4),R('Push Ups','compound',4),R('Dips','compound',4)],triANote:'Back to back. Rest after Dips.',
       triB:[R('Walking Plank','compound',4),R('Plank Jacks','compound',4),R('Burpees','compound',4)],triBNote:'Back to back. Rest after Burpees.',
       core:[R('Hollow Rocks','core',2),R('DB Plank Pull Through','core',2),R('Side Plank Hip Dips','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 Walk Outs','10 Shoulder Taps','20 Mountain Climbers'],
       triA:[R('Walking Plank','compound',4),R('Plank Jacks','compound',4),R('Shoulder Taps','compound',4)],triANote:'Back to back. Rest after Shoulder Taps.',
       triB:[R('Burpees','compound',4),R('Walk Outs','compound',4),R('Half Burpees','compound',4)],triBNote:'Back to back. Rest after Half Burpees.',
       core:[R('Hollow Hold','core',2),R('Leg Raises','core',2),R('Russian Twists','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alternating Step Ups'],
       triA:[R('Pistol Squat','compound',4),R('Jumping Squat','compound',4),R('Alternating Step Ups','compound',4)],triANote:'Back to back. Rest after Alternating Step Ups.',
       triB:[R('Burpees','compound',4),R('Single Leg Glute Bridge','compound',4),R('Walk Outs','compound',4)],triBNote:'Back to back. Rest after Walk Outs.',
       core:[R('Hollow Hold','core',2),R('Leg Raises','core',2),R('Flutter Kicks','core',2)]}
    ],
      p3:[
      {name:'Day 1 — Push',warmup:['10 Walk Outs','10 Shoulder Taps','10 Bodyweight Squats'],
       triA:[R('Hand Release Push Ups','compound',5),R('Burpees','compound',4),R('Dips','compound',4)],triANote:'Back to back. Rest after Dips.',
       triB:[R('Walking Plank','compound',4),R('Plank Jacks','compound',4),R('Mountain Climbers','compound',4)],triBNote:'Back to back. Rest after Mountain Climbers.',
       core:[R('Hollow Rocks','core',2),R('Side Plank Hip Dips','core',2),R('Hollow Hold','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 Walk Outs','10 Shoulder Taps','20 Mountain Climbers'],
       triA:[R('Walking Plank','compound',5),R('Plank Jacks','compound',4),R('Mountain Climbers','compound',4)],triANote:'Back to back. Rest after Mountain Climbers.',
       triB:[R('Burpees','compound',4),R('Walk Outs','compound',4),R('Half Burpees','compound',4)],triBNote:'Back to back. Rest after Half Burpees.',
       core:[R('Hollow Hold','core',2),R('Leg Raises','core',2),R('Hollow Rocks','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alternating Step Ups'],
       triA:[R('Pistol Squat','compound',5),R('Jumping Squat','compound',4),R('Alternating Step Ups','compound',4)],triANote:'Back to back. Rest after Alternating Step Ups.',
       triB:[R('Burpees','compound',4),R('Mountain Climbers','compound',4),R('Walk Outs','compound',4)],triBNote:'Back to back. Rest after Walk Outs.',
       core:[R('Hollow Rocks','core',2),R('Leg Raises','core',2),R('Side Plank Hip Dips','core',2)]}
    ],
    },
  },
    muscle:{
      beginner:{
        p1:[
      {name:'Day 1 — Push',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',2),R('Push Ups','compound',2),R('Dips','compound',2)],triANote:'Back to back. Rest after last exercise.',triB:[R('Walk Outs','compound',2),R('Burpees','compound',2),R('Plank Taps','core',2)],triBNote:'Back to back. Rest after last exercise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 Walk Outs','10 Shoulder Taps','10 Plank Taps'],triA:[R('Walking Plank','compound',2),R('Mountain Climbers','compound',2),R('Plank Taps','core',2)],triANote:'Back to back. Rest after last exercise.',triB:[R('Half Burpees','compound',2),R('Walk Outs','compound',2),R('Shoulder Taps','core',2)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Jumping Squat','compound',2),R('Alt Step Ups','compound',2),R('Single Leg Glute Bridge','compound',2)],triANote:'Back to back. Rest after last exercise.',triB:[R('Bodyweight Squat','compound',2),R('Half Burpees','compound',2),R('Walk Outs','compound',2)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Push',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',3),R('Push Ups','compound',3),R('Dips','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Walk Outs','compound',3),R('Burpees','compound',3),R('Plank Taps','core',3)],triBNote:'Back to back. Rest after last exercise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 Walk Outs','10 Shoulder Taps','10 Plank Taps'],triA:[R('Walking Plank','compound',3),R('Mountain Climbers','compound',3),R('Plank Taps','core',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Half Burpees','compound',3),R('Walk Outs','compound',3),R('Shoulder Taps','core',3)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Jumping Squat','compound',3),R('Alt Step Ups','compound',3),R('Single Leg Glute Bridge','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Bodyweight Squat','compound',3),R('Half Burpees','compound',3),R('Walk Outs','compound',3)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Push',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',3),R('Push Ups','compound',3),R('Dips','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Walk Outs','compound',3),R('Burpees','compound',3),R('Plank Taps','core',3)],triBNote:'Back to back. Rest after last exercise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 Walk Outs','10 Shoulder Taps','10 Plank Taps'],triA:[R('Walking Plank','compound',3),R('Mountain Climbers','compound',3),R('Plank Taps','core',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Half Burpees','compound',3),R('Walk Outs','compound',3),R('Shoulder Taps','core',3)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Jumping Squat','compound',3),R('Alt Step Ups','compound',3),R('Single Leg Glute Bridge','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Bodyweight Squat','compound',3),R('Half Burpees','compound',3),R('Walk Outs','compound',3)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ]
      },
      intermediate:{
        p1:[
      {name:'Day 1 — Push',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',3),R('Dips','compound',3),R('Burpees','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Push Ups','compound',3),R('Mountain Climbers','compound',3),R('Plank Jacks','compound',3)],triBNote:'Back to back. Rest after last exercise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 Walk Outs','10 Shoulder Taps','10 Plank Taps'],triA:[R('Walking Plank','compound',3),R('Plank Jacks','compound',3),R('Mountain Climbers','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Burpees','compound',3),R('Half Burpees','compound',3),R('Shoulder Taps','core',3)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Jumping Squat','compound',3),R('Pistol Squat','compound',3),R('Half Burpees','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Burpees','compound',3),R('Single Leg Glute Bridge','compound',3),R('Alt Step Ups','compound',3)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Push',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',3),R('Dips','compound',3),R('Burpees','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Push Ups','compound',3),R('Mountain Climbers','compound',3),R('Plank Jacks','compound',3)],triBNote:'Back to back. Rest after last exercise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 Walk Outs','10 Shoulder Taps','10 Plank Taps'],triA:[R('Walking Plank','compound',3),R('Plank Jacks','compound',3),R('Mountain Climbers','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Burpees','compound',3),R('Half Burpees','compound',3),R('Shoulder Taps','core',3)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Jumping Squat','compound',3),R('Pistol Squat','compound',3),R('Half Burpees','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Burpees','compound',3),R('Single Leg Glute Bridge','compound',3),R('Alt Step Ups','compound',3)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Push',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',3),R('Dips','compound',3),R('Burpees','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Push Ups','compound',3),R('Mountain Climbers','compound',3),R('Plank Jacks','compound',3)],triBNote:'Back to back. Rest after last exercise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 Walk Outs','10 Shoulder Taps','10 Plank Taps'],triA:[R('Walking Plank','compound',3),R('Plank Jacks','compound',3),R('Mountain Climbers','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Burpees','compound',3),R('Half Burpees','compound',3),R('Shoulder Taps','core',3)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Jumping Squat','compound',3),R('Pistol Squat','compound',3),R('Half Burpees','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Burpees','compound',3),R('Single Leg Glute Bridge','compound',3),R('Alt Step Ups','compound',3)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ]
      },
      advanced:{
        p1:[
      {name:'Day 1 — Push',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',4),R('Burpees','compound',4),R('Dips','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('Mountain Climbers','compound',4),R('Plank Jacks','compound',4),R('Walking Plank','compound',4)],triBNote:'Back to back. Rest after last exercise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 Walk Outs','10 Shoulder Taps','10 Plank Taps'],triA:[R('Walking Plank','compound',4),R('Mountain Climbers','compound',4),R('Plank Jacks','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('Burpees','compound',4),R('Half Burpees','compound',4),R('Walk Outs','compound',4)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Pistol Squat','compound',4),R('Jumping Squat','compound',4),R('Burpees','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('Mountain Climbers','compound',4),R('Single Leg Glute Bridge','compound',4),R('Alt Step Ups','compound',4)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Push',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',4),R('Burpees','compound',4),R('Dips','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('Mountain Climbers','compound',4),R('Plank Jacks','compound',4),R('Walking Plank','compound',4)],triBNote:'Back to back. Rest after last exercise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 Walk Outs','10 Shoulder Taps','10 Plank Taps'],triA:[R('Walking Plank','compound',4),R('Mountain Climbers','compound',4),R('Plank Jacks','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('Burpees','compound',4),R('Half Burpees','compound',4),R('Walk Outs','compound',4)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Pistol Squat','compound',4),R('Jumping Squat','compound',4),R('Burpees','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('Mountain Climbers','compound',4),R('Single Leg Glute Bridge','compound',4),R('Alt Step Ups','compound',4)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Push',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',5),R('Burpees','compound',4),R('Dips','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('Mountain Climbers','compound',4),R('Plank Jacks','compound',4),R('Walking Plank','compound',4)],triBNote:'Back to back. Rest after last exercise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 Walk Outs','10 Shoulder Taps','10 Plank Taps'],triA:[R('Walking Plank','compound',5),R('Mountain Climbers','compound',4),R('Plank Jacks','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('Burpees','compound',4),R('Half Burpees','compound',4),R('Walk Outs','compound',4)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Pistol Squat','compound',5),R('Jumping Squat','compound',4),R('Burpees','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('Mountain Climbers','compound',4),R('Single Leg Glute Bridge','compound',4),R('Alt Step Ups','compound',4)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ]
      }
    },
    health:{
      beginner:{
        p1:[
      {name:'Day 1 — Push & Stability',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',2),R('Push Ups','compound',2),R('Walking Plank','compound',2)],triANote:'Back to back. Rest after Walking Plank.',triB:[R('Shoulder Taps','core',2),R('Walk Outs','compound',2),R('Plank Taps','core',2)],triBNote:'Back to back. Rest after Plank Taps.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Core & Stability',warmup:['10 Walk Outs','10 Shoulder Taps','10 Plank Taps'],triA:[R('Walking Plank','compound',2),R('Plank Taps','core',2),R('Shoulder Taps','core',2)],triANote:'Back to back. Rest after last exercise.',triB:[R('Walk Outs','compound',2),R('Side Plank Hip Dips','core',2),R('Butterfly Crunches','core',2)],triBNote:'Back to back. Rest after Butterfly Crunches.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs & Glutes',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Bodyweight Squat','compound',2),R('Alt Step Ups','compound',2),R('Single Leg Glute Bridge','compound',2)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',triB:[R('Pilates Sit Up','core',2),R('Side Plank Hip Dips','core',2),R('Walk Outs','compound',2)],triBNote:'Back to back. Rest after Walk Outs.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Push & Stability',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',3),R('Push Ups','compound',3),R('Walking Plank','compound',3)],triANote:'Back to back. Rest after Walking Plank.',triB:[R('Shoulder Taps','core',3),R('Walk Outs','compound',3),R('Plank Taps','core',3)],triBNote:'Back to back. Rest after Plank Taps.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Core & Stability',warmup:['10 Walk Outs','10 Shoulder Taps','10 Plank Taps'],triA:[R('Walking Plank','compound',3),R('Plank Taps','core',3),R('Shoulder Taps','core',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Walk Outs','compound',3),R('Side Plank Hip Dips','core',3),R('Butterfly Crunches','core',3)],triBNote:'Back to back. Rest after Butterfly Crunches.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs & Glutes',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Bodyweight Squat','compound',3),R('Alt Step Ups','compound',3),R('Single Leg Glute Bridge','compound',3)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',triB:[R('Pilates Sit Up','core',3),R('Side Plank Hip Dips','core',3),R('Walk Outs','compound',3)],triBNote:'Back to back. Rest after Walk Outs.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Push & Stability',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',3),R('Push Ups','compound',3),R('Walking Plank','compound',3)],triANote:'Back to back. Rest after Walking Plank.',triB:[R('Shoulder Taps','core',3),R('Walk Outs','compound',3),R('Plank Taps','core',3)],triBNote:'Back to back. Rest after Plank Taps.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Core & Stability',warmup:['10 Walk Outs','10 Shoulder Taps','10 Plank Taps'],triA:[R('Walking Plank','compound',3),R('Plank Taps','core',3),R('Shoulder Taps','core',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Walk Outs','compound',3),R('Side Plank Hip Dips','core',3),R('Butterfly Crunches','core',3)],triBNote:'Back to back. Rest after Butterfly Crunches.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs & Glutes',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Bodyweight Squat','compound',3),R('Alt Step Ups','compound',3),R('Single Leg Glute Bridge','compound',3)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',triB:[R('Pilates Sit Up','core',3),R('Side Plank Hip Dips','core',3),R('Walk Outs','compound',3)],triBNote:'Back to back. Rest after Walk Outs.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ]
      },
      intermediate:{
        p1:[
      {name:'Day 1 — Push & Stability',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',3),R('Push Ups','compound',3),R('Walking Plank','compound',3)],triANote:'Back to back. Rest after Walking Plank.',triB:[R('Shoulder Taps','core',3),R('Walk Outs','compound',3),R('Plank Taps','core',3)],triBNote:'Back to back. Rest after Plank Taps.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Core & Stability',warmup:['10 Walk Outs','10 Shoulder Taps','10 Plank Taps'],triA:[R('Walking Plank','compound',3),R('Plank Taps','core',3),R('Shoulder Taps','core',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Walk Outs','compound',3),R('Side Plank Hip Dips','core',3),R('Butterfly Crunches','core',3)],triBNote:'Back to back. Rest after Butterfly Crunches.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs & Glutes',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Bodyweight Squat','compound',3),R('Alt Step Ups','compound',3),R('Single Leg Glute Bridge','compound',3)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',triB:[R('Pilates Sit Up','core',3),R('Side Plank Hip Dips','core',3),R('Walk Outs','compound',3)],triBNote:'Back to back. Rest after Walk Outs.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Push & Stability',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',3),R('Push Ups','compound',3),R('Walking Plank','compound',3)],triANote:'Back to back. Rest after Walking Plank.',triB:[R('Shoulder Taps','core',3),R('Walk Outs','compound',3),R('Plank Taps','core',3)],triBNote:'Back to back. Rest after Plank Taps.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Core & Stability',warmup:['10 Walk Outs','10 Shoulder Taps','10 Plank Taps'],triA:[R('Walking Plank','compound',3),R('Plank Taps','core',3),R('Shoulder Taps','core',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Walk Outs','compound',3),R('Side Plank Hip Dips','core',3),R('Butterfly Crunches','core',3)],triBNote:'Back to back. Rest after Butterfly Crunches.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs & Glutes',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Bodyweight Squat','compound',3),R('Alt Step Ups','compound',3),R('Single Leg Glute Bridge','compound',3)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',triB:[R('Pilates Sit Up','core',3),R('Side Plank Hip Dips','core',3),R('Walk Outs','compound',3)],triBNote:'Back to back. Rest after Walk Outs.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Push & Stability',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',3),R('Push Ups','compound',3),R('Walking Plank','compound',3)],triANote:'Back to back. Rest after Walking Plank.',triB:[R('Shoulder Taps','core',3),R('Walk Outs','compound',3),R('Plank Taps','core',3)],triBNote:'Back to back. Rest after Plank Taps.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Core & Stability',warmup:['10 Walk Outs','10 Shoulder Taps','10 Plank Taps'],triA:[R('Walking Plank','compound',3),R('Plank Taps','core',3),R('Shoulder Taps','core',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Walk Outs','compound',3),R('Side Plank Hip Dips','core',3),R('Butterfly Crunches','core',3)],triBNote:'Back to back. Rest after Butterfly Crunches.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs & Glutes',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Bodyweight Squat','compound',3),R('Alt Step Ups','compound',3),R('Single Leg Glute Bridge','compound',3)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',triB:[R('Pilates Sit Up','core',3),R('Side Plank Hip Dips','core',3),R('Walk Outs','compound',3)],triBNote:'Back to back. Rest after Walk Outs.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ]
      },
      advanced:{
        p1:[
      {name:'Day 1 — Push & Stability',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',4),R('Push Ups','compound',4),R('Walking Plank','compound',4)],triANote:'Back to back. Rest after Walking Plank.',triB:[R('Shoulder Taps','core',4),R('Walk Outs','compound',4),R('Plank Taps','core',4)],triBNote:'Back to back. Rest after Plank Taps.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Core & Stability',warmup:['10 Walk Outs','10 Shoulder Taps','10 Plank Taps'],triA:[R('Walking Plank','compound',4),R('Plank Taps','core',4),R('Shoulder Taps','core',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('Walk Outs','compound',4),R('Side Plank Hip Dips','core',4),R('Butterfly Crunches','core',4)],triBNote:'Back to back. Rest after Butterfly Crunches.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs & Glutes',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Bodyweight Squat','compound',4),R('Alt Step Ups','compound',4),R('Single Leg Glute Bridge','compound',4)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',triB:[R('Pilates Sit Up','core',4),R('Side Plank Hip Dips','core',4),R('Walk Outs','compound',4)],triBNote:'Back to back. Rest after Walk Outs.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Push & Stability',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',4),R('Push Ups','compound',4),R('Walking Plank','compound',4)],triANote:'Back to back. Rest after Walking Plank.',triB:[R('Shoulder Taps','core',4),R('Walk Outs','compound',4),R('Plank Taps','core',4)],triBNote:'Back to back. Rest after Plank Taps.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Core & Stability',warmup:['10 Walk Outs','10 Shoulder Taps','10 Plank Taps'],triA:[R('Walking Plank','compound',4),R('Plank Taps','core',4),R('Shoulder Taps','core',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('Walk Outs','compound',4),R('Side Plank Hip Dips','core',4),R('Butterfly Crunches','core',4)],triBNote:'Back to back. Rest after Butterfly Crunches.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs & Glutes',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Bodyweight Squat','compound',4),R('Alt Step Ups','compound',4),R('Single Leg Glute Bridge','compound',4)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',triB:[R('Pilates Sit Up','core',4),R('Side Plank Hip Dips','core',4),R('Walk Outs','compound',4)],triBNote:'Back to back. Rest after Walk Outs.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Push & Stability',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',5),R('Push Ups','compound',4),R('Walking Plank','compound',4)],triANote:'Back to back. Rest after Walking Plank.',triB:[R('Shoulder Taps','core',4),R('Walk Outs','compound',4),R('Plank Taps','core',4)],triBNote:'Back to back. Rest after Plank Taps.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Core & Stability',warmup:['10 Walk Outs','10 Shoulder Taps','10 Plank Taps'],triA:[R('Walking Plank','compound',5),R('Plank Taps','core',4),R('Shoulder Taps','core',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('Walk Outs','compound',4),R('Side Plank Hip Dips','core',4),R('Butterfly Crunches','core',4)],triBNote:'Back to back. Rest after Butterfly Crunches.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs & Glutes',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Bodyweight Squat','compound',5),R('Alt Step Ups','compound',4),R('Single Leg Glute Bridge','compound',4)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',triB:[R('Pilates Sit Up','core',4),R('Side Plank Hip Dips','core',4),R('Walk Outs','compound',4)],triBNote:'Back to back. Rest after Walk Outs.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]}
    ]
      }
    }
  },
  home_bw_4:{
    loss:{
    beginner:{
      p1:[
      {name:'Day 1 — Push',warmup:['10 Walk Outs','10 Shoulder Taps','10 Bodyweight Squats'],
       triA:[R('Hand Release Push Ups','compound',2),R('Dips','compound',2),R('Walk Outs','compound',2)],triANote:'Back to back. Rest after Walk Outs.',
       triB:[R('Shoulder Taps','compound',2),R('Butterfly Crunches','core',2),R('Plank Taps','compound',2)],triBNote:'Back to back. Rest after Plank Taps.',
       core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 Walk Outs','10 Shoulder Taps','20 Mountain Climbers'],
       triA:[R('Walk Outs','compound',2),R('Shoulder Taps','compound',2),R('Plank Taps','compound',2)],triANote:'Back to back. Rest after Plank Taps.',
       triB:[R('Butterfly Crunches','core',2),R('Pilates Sit Up','core',2),R('Heel Taps','core',2)],triBNote:'Back to back. Rest after Heel Taps.',
       core:[R('Bicycle Crunches','core',2),R('Flutter Kicks','core',2),R('Side Plank','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alternating Step Ups'],
       triA:[R('Bodyweight Squat','compound',2),R('Alternating Step Ups','compound',2),R('Single Leg Glute Bridge','compound',2)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',
       triB:[R('Walk Outs','compound',2),R('Flutter Kicks','core',2),R('Plank Taps','compound',2)],triBNote:'Back to back. Rest after Plank Taps.',
       core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]},
      {name:'Day 4 — Full Body Conditioning',warmup:['5 Walk Outs','10 Bodyweight Squats','20 Mountain Climbers'],
       triA:[R('Jumping Squat','compound',2),R('Hand Release Push Ups','compound',2),R('Walk Outs','compound',2)],triANote:'Back to back. Rest after Walk Outs.',
       triB:[R('Half Burpees','compound',2),R('Plank Jacks','compound',2),R('Shoulder Taps','compound',2)],triBNote:'Back to back. Rest after Shoulder Taps.',
       core:[R('Hollow Hold','core',2),R('Flutter Kicks','core',2),R('Leg Raises','core',2)]}
    ],
      p2:[
      {name:'Day 1 — Push',warmup:['10 Walk Outs','10 Shoulder Taps','10 Bodyweight Squats'],
       triA:[R('Hand Release Push Ups','compound',3),R('Dips','compound',3),R('Walk Outs','compound',3)],triANote:'Back to back. Rest after Walk Outs.',
       triB:[R('Walking Plank','compound',3),R('Plank Taps','compound',3),R('Half Burpees','compound',3)],triBNote:'Back to back. Rest after Half Burpees.',
       core:[R('Plank Hold','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 Walk Outs','10 Shoulder Taps','20 Mountain Climbers'],
       triA:[R('Walking Plank','compound',3),R('Plank Taps','compound',3),R('Shoulder Taps','compound',3)],triANote:'Back to back. Rest after Shoulder Taps.',
       triB:[R('Walk Outs','compound',3),R('Butterfly Crunches','core',3),R('Pilates Sit Up','core',3)],triBNote:'Back to back. Rest after Pilates Sit Up.',
       core:[R('Bicycle Crunches','core',2),R('Flutter Kicks','core',2),R('Side Plank','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alternating Step Ups'],
       triA:[R('Bodyweight Squat','compound',3),R('Alternating Step Ups','compound',3),R('Single Leg Glute Bridge','compound',3)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',
       triB:[R('Jumping Squat','compound',3),R('Half Burpees','compound',3),R('Walk Outs','compound',3)],triBNote:'Back to back. Rest after Walk Outs.',
       core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Plank Taps','core',2)]},
      {name:'Day 4 — Full Body Conditioning',warmup:['5 Walk Outs','10 Bodyweight Squats','20 Mountain Climbers'],
       triA:[R('Burpees','compound',3),R('Jumping Squat','compound',3),R('Hand Release Push Ups','compound',3)],triANote:'Back to back. Rest after Hand Release Push Ups.',
       triB:[R('Half Burpees','compound',3),R('Walk Outs','compound',3),R('Plank Jacks','compound',3)],triBNote:'Back to back. Rest after Plank Jacks.',
       core:[R('Hollow Hold','core',2),R('Flutter Kicks','core',2),R('Leg Raises','core',2)]}
    ],
      p3:[
      {name:'Day 1 — Push',warmup:['10 Walk Outs','10 Shoulder Taps','10 Bodyweight Squats'],
       triA:[R('Hand Release Push Ups','compound',3),R('Dips','compound',3),R('Half Burpees','compound',3)],triANote:'Back to back. Rest after Half Burpees.',
       triB:[R('Walking Plank','compound',3),R('Plank Jacks','compound',3),R('Mountain Climbers','compound',3)],triBNote:'Back to back. Rest after Mountain Climbers.',
       core:[R('Bicycle Crunches','core',2),R('Flutter Kicks','core',2),R('Side Plank','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 Walk Outs','10 Shoulder Taps','20 Mountain Climbers'],
       triA:[R('Walking Plank','compound',3),R('Plank Jacks','compound',3),R('Shoulder Taps','compound',3)],triANote:'Back to back. Rest after Shoulder Taps.',
       triB:[R('Walk Outs','compound',3),R('Plank Taps','compound',3),R('Pilates Sit Up','core',3)],triBNote:'Back to back. Rest after Pilates Sit Up.',
       core:[R('Russian Twists','core',2),R('Flutter Kicks','core',2),R('Hollow Hold','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alternating Step Ups'],
       triA:[R('Jumping Squat','compound',3),R('Alternating Step Ups','compound',3),R('Single Leg Glute Bridge','compound',3)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',
       triB:[R('Half Burpees','compound',3),R('Walk Outs','compound',3),R('Plank Jacks','compound',3)],triBNote:'Back to back. Rest after Plank Jacks.',
       core:[R('Leg Raises','core',2),R('Side Plank Hip Dips','core',2),R('Flutter Kicks','core',2)]},
      {name:'Day 4 — Full Body Conditioning',warmup:['5 Walk Outs','10 Bodyweight Squats','20 Mountain Climbers'],
       triA:[R('Burpees','compound',3),R('Jumping Squat','compound',3),R('Hand Release Push Ups','compound',3)],triANote:'Back to back. Rest after Hand Release Push Ups.',
       triB:[R('Half Burpees','compound',3),R('Mountain Climbers','compound',3),R('Plank Jacks','compound',3)],triBNote:'Back to back. Rest after Plank Jacks.',
       core:[R('Hollow Rocks','core',2),R('Flutter Kicks','core',2),R('Leg Raises','core',2)]}
    ],
    },
    intermediate:{
      p1:[
      {name:'Day 1 — Push',warmup:['10 Walk Outs','10 Shoulder Taps','10 Bodyweight Squats'],
       triA:[R('Push Ups','compound',3),R('Dips','compound',3),R('Walking Plank','compound',3)],triANote:'Back to back. Rest after Walking Plank.',
       triB:[R('Plank Taps','compound',3),R('Shoulder Taps','compound',3),R('Walk Outs','compound',3)],triBNote:'Back to back. Rest after Walk Outs.',
       core:[R('Bicycle Crunches','core',2),R('Plank Hold','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 Walk Outs','10 Shoulder Taps','20 Mountain Climbers'],
       triA:[R('Walking Plank','compound',3),R('Plank Taps','compound',3),R('Shoulder Taps','compound',3)],triANote:'Back to back. Rest after Shoulder Taps.',
       triB:[R('Walk Outs','compound',3),R('Butterfly Crunches','core',3),R('Pilates Sit Up','core',3)],triBNote:'Back to back. Rest after Pilates Sit Up.',
       core:[R('Russian Twists','core',2),R('Flutter Kicks','core',2),R('Hollow Hold','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alternating Step Ups'],
       triA:[R('Bodyweight Squat','compound',3),R('Alternating Step Ups','compound',3),R('Single Leg Glute Bridge','compound',3)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',
       triB:[R('Jumping Squat','compound',3),R('Walk Outs','compound',3),R('Plank Taps','compound',3)],triBNote:'Back to back. Rest after Plank Taps.',
       core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank','core',2)]},
      {name:'Day 4 — Full Body Conditioning',warmup:['5 Walk Outs','10 Bodyweight Squats','20 Mountain Climbers'],
       triA:[R('Burpees','compound',3),R('Jumping Squat','compound',3),R('Push Ups','compound',3)],triANote:'Back to back. Rest after Push Ups.',
       triB:[R('Half Burpees','compound',3),R('Walk Outs','compound',3),R('Plank Jacks','compound',3)],triBNote:'Back to back. Rest after Plank Jacks.',
       core:[R('Hollow Hold','core',2),R('Flutter Kicks','core',2),R('Leg Raises','core',2)]}
    ],
      p2:[
      {name:'Day 1 — Push',warmup:['10 Walk Outs','10 Shoulder Taps','10 Bodyweight Squats'],
       triA:[R('Push Ups','compound',3),R('Hand Release Push Ups','compound',3),R('Dips','compound',3)],triANote:'Back to back. Rest after Dips.',
       triB:[R('Walking Plank','compound',3),R('Plank Jacks','compound',3),R('Half Burpees','compound',3)],triBNote:'Back to back. Rest after Half Burpees.',
       core:[R('Bicycle Crunches','core',2),R('Plank Hold','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 Walk Outs','10 Shoulder Taps','20 Mountain Climbers'],
       triA:[R('Walking Plank','compound',3),R('Plank Taps','compound',3),R('Shoulder Taps','compound',3)],triANote:'Back to back. Rest after Shoulder Taps.',
       triB:[R('Burpees','compound',3),R('Walk Outs','compound',3),R('Pilates Sit Up','core',3)],triBNote:'Back to back. Rest after Pilates Sit Up.',
       core:[R('Russian Twists','core',2),R('Flutter Kicks','core',2),R('Hollow Hold','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alternating Step Ups'],
       triA:[R('Jumping Squat','compound',3),R('Alternating Step Ups','compound',3),R('Single Leg Glute Bridge','compound',3)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',
       triB:[R('Burpees','compound',3),R('Half Burpees','compound',3),R('Walk Outs','compound',3)],triBNote:'Back to back. Rest after Walk Outs.',
       core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Side Plank Hip Dips','core',2)]},
      {name:'Day 4 — Full Body Conditioning',warmup:['5 Walk Outs','10 Bodyweight Squats','20 Mountain Climbers'],
       triA:[R('Burpees','compound',3),R('Jumping Squat','compound',3),R('Push Ups','compound',3)],triANote:'Back to back. Rest after Push Ups.',
       triB:[R('Half Burpees','compound',3),R('Walk Outs','compound',3),R('Plank Jacks','compound',3)],triBNote:'Back to back. Rest after Plank Jacks.',
       core:[R('Hollow Hold','core',2),R('Flutter Kicks','core',2),R('Leg Raises','core',2)]}
    ],
      p3:[
      {name:'Day 1 — Push',warmup:['10 Walk Outs','10 Shoulder Taps','10 Bodyweight Squats'],
       triA:[R('Hand Release Push Ups','compound',3),R('Push Ups','compound',3),R('Dips','compound',3)],triANote:'Back to back. Rest after Dips.',
       triB:[R('Walking Plank','compound',3),R('Plank Jacks','compound',3),R('Burpees','compound',3)],triBNote:'Back to back. Rest after Burpees.',
       core:[R('Russian Twists','core',2),R('Flutter Kicks','core',2),R('Hollow Hold','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 Walk Outs','10 Shoulder Taps','20 Mountain Climbers'],
       triA:[R('Walking Plank','compound',3),R('Plank Jacks','compound',3),R('Shoulder Taps','compound',3)],triANote:'Back to back. Rest after Shoulder Taps.',
       triB:[R('Burpees','compound',3),R('Mountain Climbers','compound',3),R('Walk Outs','compound',3)],triBNote:'Back to back. Rest after Walk Outs.',
       core:[R('Hollow Hold','core',2),R('Leg Raises','core',2),R('Russian Twists','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alternating Step Ups'],
       triA:[R('Jumping Squat','compound',3),R('Pistol Squat','compound',3),R('Alternating Step Ups','compound',3)],triANote:'Back to back. Rest after Alternating Step Ups.',
       triB:[R('Burpees','compound',3),R('Half Burpees','compound',3),R('Mountain Climbers','compound',3)],triBNote:'Back to back. Rest after Mountain Climbers.',
       core:[R('Hollow Hold','core',2),R('Leg Raises','core',2),R('Side Plank Hip Dips','core',2)]},
      {name:'Day 4 — Full Body Conditioning',warmup:['5 Walk Outs','10 Bodyweight Squats','20 Mountain Climbers'],
       triA:[R('Burpees','compound',3),R('Jumping Squat','compound',3),R('Hand Release Push Ups','compound',3)],triANote:'Back to back. Rest after Hand Release Push Ups.',
       triB:[R('Mountain Climbers','compound',3),R('Walk Outs','compound',3),R('Plank Jacks','compound',3)],triBNote:'Back to back. Rest after Plank Jacks.',
       core:[R('Hollow Rocks','core',2),R('Flutter Kicks','core',2),R('Leg Raises','core',2)]}
    ],
    },
    advanced:{
      p1:[
      {name:'Day 1 — Push',warmup:['10 Walk Outs','10 Shoulder Taps','10 Bodyweight Squats'],
       triA:[R('Hand Release Push Ups','compound',4),R('Push Ups','compound',4),R('Dips','compound',4)],triANote:'Back to back. Rest after Dips.',
       triB:[R('Walking Plank','compound',4),R('Plank Taps','compound',4),R('Shoulder Taps','compound',4)],triBNote:'Back to back. Rest after Shoulder Taps.',
       core:[R('Hollow Rocks','core',2),R('Plank Hold','core',2),R('Side Plank Hip Dips','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 Walk Outs','10 Shoulder Taps','20 Mountain Climbers'],
       triA:[R('Walking Plank','compound',4),R('Plank Taps','compound',4),R('Shoulder Taps','compound',4)],triANote:'Back to back. Rest after Shoulder Taps.',
       triB:[R('Burpees','compound',4),R('Walk Outs','compound',4),R('Half Burpees','compound',4)],triBNote:'Back to back. Rest after Half Burpees.',
       core:[R('Hollow Hold','core',2),R('Leg Raises','core',2),R('Russian Twists','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alternating Step Ups'],
       triA:[R('Jumping Squat','compound',4),R('Alternating Step Ups','compound',4),R('Single Leg Glute Bridge','compound',4)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',
       triB:[R('Burpees','compound',4),R('Walk Outs','compound',4),R('Half Burpees','compound',4)],triBNote:'Back to back. Rest after Half Burpees.',
       core:[R('Hollow Hold','core',2),R('Leg Raises','core',2),R('Flutter Kicks','core',2)]},
      {name:'Day 4 — Full Body Conditioning',warmup:['5 Walk Outs','10 Bodyweight Squats','20 Mountain Climbers'],
       triA:[R('Burpees','compound',4),R('Jumping Squat','compound',4),R('Push Ups','compound',4)],triANote:'Back to back. Rest after Push Ups.',
       triB:[R('Half Burpees','compound',4),R('Walk Outs','compound',4),R('Plank Jacks','compound',4)],triBNote:'Back to back. Rest after Plank Jacks.',
       core:[R('Hollow Hold','core',2),R('Leg Raises','core',2),R('Flutter Kicks','core',2)]}
    ],
      p2:[
      {name:'Day 1 — Push',warmup:['10 Walk Outs','10 Shoulder Taps','10 Bodyweight Squats'],
       triA:[R('Hand Release Push Ups','compound',4),R('Push Ups','compound',4),R('Dips','compound',4)],triANote:'Back to back. Rest after Dips.',
       triB:[R('Walking Plank','compound',4),R('Plank Jacks','compound',4),R('Burpees','compound',4)],triBNote:'Back to back. Rest after Burpees.',
       core:[R('Hollow Rocks','core',2),R('DB Plank Pull Through','core',2),R('Side Plank Hip Dips','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 Walk Outs','10 Shoulder Taps','20 Mountain Climbers'],
       triA:[R('Walking Plank','compound',4),R('Plank Jacks','compound',4),R('Shoulder Taps','compound',4)],triANote:'Back to back. Rest after Shoulder Taps.',
       triB:[R('Burpees','compound',4),R('Walk Outs','compound',4),R('Half Burpees','compound',4)],triBNote:'Back to back. Rest after Half Burpees.',
       core:[R('Hollow Hold','core',2),R('Leg Raises','core',2),R('Russian Twists','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alternating Step Ups'],
       triA:[R('Pistol Squat','compound',4),R('Jumping Squat','compound',4),R('Alternating Step Ups','compound',4)],triANote:'Back to back. Rest after Alternating Step Ups.',
       triB:[R('Burpees','compound',4),R('Single Leg Glute Bridge','compound',4),R('Walk Outs','compound',4)],triBNote:'Back to back. Rest after Walk Outs.',
       core:[R('Hollow Hold','core',2),R('Leg Raises','core',2),R('Flutter Kicks','core',2)]},
      {name:'Day 4 — Full Body Conditioning',warmup:['5 Walk Outs','10 Bodyweight Squats','20 Mountain Climbers'],
       triA:[R('Burpees','compound',4),R('Jumping Squat','compound',4),R('Hand Release Push Ups','compound',4)],triANote:'Back to back. Rest after Hand Release Push Ups.',
       triB:[R('Half Burpees','compound',4),R('Pistol Squat','compound',4),R('Plank Jacks','compound',4)],triBNote:'Back to back. Rest after Plank Jacks.',
       core:[R('Hollow Rocks','core',2),R('Leg Raises','core',2),R('Side Plank Hip Dips','core',2)]}
    ],
      p3:[
      {name:'Day 1 — Push',warmup:['10 Walk Outs','10 Shoulder Taps','10 Bodyweight Squats'],
       triA:[R('Hand Release Push Ups','compound',5),R('Burpees','compound',4),R('Dips','compound',4)],triANote:'Back to back. Rest after Dips.',
       triB:[R('Walking Plank','compound',4),R('Plank Jacks','compound',4),R('Mountain Climbers','compound',4)],triBNote:'Back to back. Rest after Mountain Climbers.',
       core:[R('Hollow Rocks','core',2),R('Side Plank Hip Dips','core',2),R('Hollow Hold','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 Walk Outs','10 Shoulder Taps','20 Mountain Climbers'],
       triA:[R('Walking Plank','compound',5),R('Plank Jacks','compound',4),R('Mountain Climbers','compound',4)],triANote:'Back to back. Rest after Mountain Climbers.',
       triB:[R('Burpees','compound',4),R('Walk Outs','compound',4),R('Half Burpees','compound',4)],triBNote:'Back to back. Rest after Half Burpees.',
       core:[R('Hollow Hold','core',2),R('Leg Raises','core',2),R('Hollow Rocks','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alternating Step Ups'],
       triA:[R('Pistol Squat','compound',5),R('Jumping Squat','compound',4),R('Alternating Step Ups','compound',4)],triANote:'Back to back. Rest after Alternating Step Ups.',
       triB:[R('Burpees','compound',4),R('Mountain Climbers','compound',4),R('Walk Outs','compound',4)],triBNote:'Back to back. Rest after Walk Outs.',
       core:[R('Hollow Rocks','core',2),R('Leg Raises','core',2),R('Side Plank Hip Dips','core',2)]},
      {name:'Day 4 — Full Body Conditioning',warmup:['5 Walk Outs','10 Bodyweight Squats','20 Mountain Climbers'],
       triA:[R('Burpees','compound',5),R('Jumping Squat','compound',4),R('Hand Release Push Ups','compound',4)],triANote:'Back to back. Rest after Hand Release Push Ups.',
       triB:[R('Pistol Squat','compound',4),R('Mountain Climbers','compound',4),R('Plank Jacks','compound',4)],triBNote:'Back to back. Rest after Plank Jacks.',
       core:[R('Hollow Rocks','core',2),R('Leg Raises','core',2),R('Hollow Hold','core',2)]}
    ],
    },
  },
    muscle:{
      beginner:{
        p1:[
      {name:'Day 1 — Push',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',2),R('Push Ups','compound',2),R('Dips','compound',2)],triANote:'Back to back. Rest after last exercise.',triB:[R('Walk Outs','compound',2),R('Burpees','compound',2),R('Plank Taps','core',2)],triBNote:'Back to back. Rest after last exercise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 Walk Outs','10 Shoulder Taps','10 Plank Taps'],triA:[R('Walking Plank','compound',2),R('Mountain Climbers','compound',2),R('Plank Taps','core',2)],triANote:'Back to back. Rest after last exercise.',triB:[R('Half Burpees','compound',2),R('Walk Outs','compound',2),R('Shoulder Taps','core',2)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Jumping Squat','compound',2),R('Alt Step Ups','compound',2),R('Single Leg Glute Bridge','compound',2)],triANote:'Back to back. Rest after last exercise.',triB:[R('Bodyweight Squat','compound',2),R('Half Burpees','compound',2),R('Walk Outs','compound',2)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]},
      {name:'Day 4 — Full Body Conditioning',warmup:['10 Bodyweight Squats','10 Incline Push Ups','10 Walk Outs'],triA:[R('Jumping Squat','compound',2),R('Hand Release Push Ups','compound',2),R('Half Burpees','compound',2)],triANote:'Back to back. Rest after last exercise.',triB:[R('Walk Outs','compound',2),R('Alt Step Ups','compound',2),R('Plank Jacks','compound',2)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Push',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',3),R('Push Ups','compound',3),R('Dips','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Walk Outs','compound',3),R('Burpees','compound',3),R('Plank Taps','core',3)],triBNote:'Back to back. Rest after last exercise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 Walk Outs','10 Shoulder Taps','10 Plank Taps'],triA:[R('Walking Plank','compound',3),R('Mountain Climbers','compound',3),R('Plank Taps','core',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Half Burpees','compound',3),R('Walk Outs','compound',3),R('Shoulder Taps','core',3)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Jumping Squat','compound',3),R('Alt Step Ups','compound',3),R('Single Leg Glute Bridge','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Bodyweight Squat','compound',3),R('Half Burpees','compound',3),R('Walk Outs','compound',3)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]},
      {name:'Day 4 — Full Body Conditioning',warmup:['10 Bodyweight Squats','10 Incline Push Ups','10 Walk Outs'],triA:[R('Jumping Squat','compound',3),R('Hand Release Push Ups','compound',3),R('Half Burpees','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Walk Outs','compound',3),R('Alt Step Ups','compound',3),R('Plank Jacks','compound',3)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Push',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',3),R('Push Ups','compound',3),R('Dips','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Walk Outs','compound',3),R('Burpees','compound',3),R('Plank Taps','core',3)],triBNote:'Back to back. Rest after last exercise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 Walk Outs','10 Shoulder Taps','10 Plank Taps'],triA:[R('Walking Plank','compound',3),R('Mountain Climbers','compound',3),R('Plank Taps','core',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Half Burpees','compound',3),R('Walk Outs','compound',3),R('Shoulder Taps','core',3)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Jumping Squat','compound',3),R('Alt Step Ups','compound',3),R('Single Leg Glute Bridge','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Bodyweight Squat','compound',3),R('Half Burpees','compound',3),R('Walk Outs','compound',3)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]},
      {name:'Day 4 — Full Body Conditioning',warmup:['10 Bodyweight Squats','10 Incline Push Ups','10 Walk Outs'],triA:[R('Jumping Squat','compound',3),R('Hand Release Push Ups','compound',3),R('Half Burpees','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Walk Outs','compound',3),R('Alt Step Ups','compound',3),R('Plank Jacks','compound',3)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]}
    ]
      },
      intermediate:{
        p1:[
      {name:'Day 1 — Push',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',3),R('Dips','compound',3),R('Burpees','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Push Ups','compound',3),R('Mountain Climbers','compound',3),R('Plank Jacks','compound',3)],triBNote:'Back to back. Rest after last exercise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 Walk Outs','10 Shoulder Taps','10 Plank Taps'],triA:[R('Walking Plank','compound',3),R('Plank Jacks','compound',3),R('Mountain Climbers','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Burpees','compound',3),R('Half Burpees','compound',3),R('Shoulder Taps','core',3)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Jumping Squat','compound',3),R('Pistol Squat','compound',3),R('Half Burpees','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Burpees','compound',3),R('Single Leg Glute Bridge','compound',3),R('Alt Step Ups','compound',3)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]},
      {name:'Day 4 — Full Body Conditioning',warmup:['10 Bodyweight Squats','10 Incline Push Ups','10 Walk Outs'],triA:[R('Burpees','compound',3),R('Jumping Squat','compound',3),R('Hand Release Push Ups','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Half Burpees','compound',3),R('Mountain Climbers','compound',3),R('Plank Jacks','compound',3)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Push',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',3),R('Dips','compound',3),R('Burpees','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Push Ups','compound',3),R('Mountain Climbers','compound',3),R('Plank Jacks','compound',3)],triBNote:'Back to back. Rest after last exercise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 Walk Outs','10 Shoulder Taps','10 Plank Taps'],triA:[R('Walking Plank','compound',3),R('Plank Jacks','compound',3),R('Mountain Climbers','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Burpees','compound',3),R('Half Burpees','compound',3),R('Shoulder Taps','core',3)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Jumping Squat','compound',3),R('Pistol Squat','compound',3),R('Half Burpees','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Burpees','compound',3),R('Single Leg Glute Bridge','compound',3),R('Alt Step Ups','compound',3)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]},
      {name:'Day 4 — Full Body Conditioning',warmup:['10 Bodyweight Squats','10 Incline Push Ups','10 Walk Outs'],triA:[R('Burpees','compound',3),R('Jumping Squat','compound',3),R('Hand Release Push Ups','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Half Burpees','compound',3),R('Mountain Climbers','compound',3),R('Plank Jacks','compound',3)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Push',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',3),R('Dips','compound',3),R('Burpees','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Push Ups','compound',3),R('Mountain Climbers','compound',3),R('Plank Jacks','compound',3)],triBNote:'Back to back. Rest after last exercise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 Walk Outs','10 Shoulder Taps','10 Plank Taps'],triA:[R('Walking Plank','compound',3),R('Plank Jacks','compound',3),R('Mountain Climbers','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Burpees','compound',3),R('Half Burpees','compound',3),R('Shoulder Taps','core',3)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Jumping Squat','compound',3),R('Pistol Squat','compound',3),R('Half Burpees','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Burpees','compound',3),R('Single Leg Glute Bridge','compound',3),R('Alt Step Ups','compound',3)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]},
      {name:'Day 4 — Full Body Conditioning',warmup:['10 Bodyweight Squats','10 Incline Push Ups','10 Walk Outs'],triA:[R('Burpees','compound',3),R('Jumping Squat','compound',3),R('Hand Release Push Ups','compound',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Half Burpees','compound',3),R('Mountain Climbers','compound',3),R('Plank Jacks','compound',3)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]}
    ]
      },
      advanced:{
        p1:[
      {name:'Day 1 — Push',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',4),R('Burpees','compound',4),R('Dips','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('Mountain Climbers','compound',4),R('Plank Jacks','compound',4),R('Walking Plank','compound',4)],triBNote:'Back to back. Rest after last exercise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 Walk Outs','10 Shoulder Taps','10 Plank Taps'],triA:[R('Walking Plank','compound',4),R('Mountain Climbers','compound',4),R('Plank Jacks','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('Burpees','compound',4),R('Half Burpees','compound',4),R('Walk Outs','compound',4)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Pistol Squat','compound',4),R('Jumping Squat','compound',4),R('Burpees','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('Mountain Climbers','compound',4),R('Single Leg Glute Bridge','compound',4),R('Alt Step Ups','compound',4)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]},
      {name:'Day 4 — Full Body Conditioning',warmup:['10 Bodyweight Squats','10 Incline Push Ups','10 Walk Outs'],triA:[R('Burpees','compound',4),R('Pistol Squat','compound',4),R('Hand Release Push Ups','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('Mountain Climbers','compound',4),R('Plank Jacks','compound',4),R('Jumping Squat','compound',4)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Push',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',4),R('Burpees','compound',4),R('Dips','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('Mountain Climbers','compound',4),R('Plank Jacks','compound',4),R('Walking Plank','compound',4)],triBNote:'Back to back. Rest after last exercise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 Walk Outs','10 Shoulder Taps','10 Plank Taps'],triA:[R('Walking Plank','compound',4),R('Mountain Climbers','compound',4),R('Plank Jacks','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('Burpees','compound',4),R('Half Burpees','compound',4),R('Walk Outs','compound',4)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Pistol Squat','compound',4),R('Jumping Squat','compound',4),R('Burpees','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('Mountain Climbers','compound',4),R('Single Leg Glute Bridge','compound',4),R('Alt Step Ups','compound',4)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]},
      {name:'Day 4 — Full Body Conditioning',warmup:['10 Bodyweight Squats','10 Incline Push Ups','10 Walk Outs'],triA:[R('Burpees','compound',4),R('Pistol Squat','compound',4),R('Hand Release Push Ups','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('Mountain Climbers','compound',4),R('Plank Jacks','compound',4),R('Jumping Squat','compound',4)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Push',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',5),R('Burpees','compound',4),R('Dips','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('Mountain Climbers','compound',4),R('Plank Jacks','compound',4),R('Walking Plank','compound',4)],triBNote:'Back to back. Rest after last exercise.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Pull & Core',warmup:['10 Walk Outs','10 Shoulder Taps','10 Plank Taps'],triA:[R('Walking Plank','compound',5),R('Mountain Climbers','compound',4),R('Plank Jacks','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('Burpees','compound',4),R('Half Burpees','compound',4),R('Walk Outs','compound',4)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Pistol Squat','compound',5),R('Jumping Squat','compound',4),R('Burpees','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('Mountain Climbers','compound',4),R('Single Leg Glute Bridge','compound',4),R('Alt Step Ups','compound',4)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]},
      {name:'Day 4 — Full Body Conditioning',warmup:['10 Bodyweight Squats','10 Incline Push Ups','10 Walk Outs'],triA:[R('Burpees','compound',5),R('Pistol Squat','compound',4),R('Hand Release Push Ups','compound',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('Mountain Climbers','compound',4),R('Plank Jacks','compound',4),R('Jumping Squat','compound',4)],triBNote:'Back to back. Rest after last exercise.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Shoulder Taps','core',2)]}
    ]
      }
    },
    health:{
      beginner:{
        p1:[
      {name:'Day 1 — Push & Stability',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',2),R('Push Ups','compound',2),R('Walking Plank','compound',2)],triANote:'Back to back. Rest after Walking Plank.',triB:[R('Shoulder Taps','core',2),R('Walk Outs','compound',2),R('Plank Taps','core',2)],triBNote:'Back to back. Rest after Plank Taps.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Core & Stability',warmup:['10 Walk Outs','10 Shoulder Taps','10 Plank Taps'],triA:[R('Walking Plank','compound',2),R('Plank Taps','core',2),R('Shoulder Taps','core',2)],triANote:'Back to back. Rest after last exercise.',triB:[R('Walk Outs','compound',2),R('Side Plank Hip Dips','core',2),R('Butterfly Crunches','core',2)],triBNote:'Back to back. Rest after Butterfly Crunches.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs & Glutes',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Bodyweight Squat','compound',2),R('Alt Step Ups','compound',2),R('Single Leg Glute Bridge','compound',2)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',triB:[R('Pilates Sit Up','core',2),R('Side Plank Hip Dips','core',2),R('Walk Outs','compound',2)],triBNote:'Back to back. Rest after Walk Outs.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]},
      {name:'Day 4 — Full Body Stability',warmup:['10 Bodyweight Squats','10 Incline Push Ups','10 Walk Outs'],triA:[R('Bodyweight Squat','compound',2),R('Hand Release Push Ups','compound',2),R('Single Leg Glute Bridge','compound',2)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',triB:[R('Walk Outs','compound',2),R('Alt Step Ups','compound',2),R('Plank Taps','core',2)],triBNote:'Back to back. Rest after Plank Taps.',core:[R('Side Plank','core',2),R('Leg Raises','core',2),R('Shoulder Taps','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Push & Stability',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',3),R('Push Ups','compound',3),R('Walking Plank','compound',3)],triANote:'Back to back. Rest after Walking Plank.',triB:[R('Shoulder Taps','core',3),R('Walk Outs','compound',3),R('Plank Taps','core',3)],triBNote:'Back to back. Rest after Plank Taps.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Core & Stability',warmup:['10 Walk Outs','10 Shoulder Taps','10 Plank Taps'],triA:[R('Walking Plank','compound',3),R('Plank Taps','core',3),R('Shoulder Taps','core',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Walk Outs','compound',3),R('Side Plank Hip Dips','core',3),R('Butterfly Crunches','core',3)],triBNote:'Back to back. Rest after Butterfly Crunches.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs & Glutes',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Bodyweight Squat','compound',3),R('Alt Step Ups','compound',3),R('Single Leg Glute Bridge','compound',3)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',triB:[R('Pilates Sit Up','core',3),R('Side Plank Hip Dips','core',3),R('Walk Outs','compound',3)],triBNote:'Back to back. Rest after Walk Outs.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]},
      {name:'Day 4 — Full Body Stability',warmup:['10 Bodyweight Squats','10 Incline Push Ups','10 Walk Outs'],triA:[R('Bodyweight Squat','compound',3),R('Hand Release Push Ups','compound',3),R('Single Leg Glute Bridge','compound',3)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',triB:[R('Walk Outs','compound',3),R('Alt Step Ups','compound',3),R('Plank Taps','core',3)],triBNote:'Back to back. Rest after Plank Taps.',core:[R('Side Plank','core',2),R('Leg Raises','core',2),R('Shoulder Taps','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Push & Stability',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',3),R('Push Ups','compound',3),R('Walking Plank','compound',3)],triANote:'Back to back. Rest after Walking Plank.',triB:[R('Shoulder Taps','core',3),R('Walk Outs','compound',3),R('Plank Taps','core',3)],triBNote:'Back to back. Rest after Plank Taps.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Core & Stability',warmup:['10 Walk Outs','10 Shoulder Taps','10 Plank Taps'],triA:[R('Walking Plank','compound',3),R('Plank Taps','core',3),R('Shoulder Taps','core',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Walk Outs','compound',3),R('Side Plank Hip Dips','core',3),R('Butterfly Crunches','core',3)],triBNote:'Back to back. Rest after Butterfly Crunches.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs & Glutes',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Bodyweight Squat','compound',3),R('Alt Step Ups','compound',3),R('Single Leg Glute Bridge','compound',3)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',triB:[R('Pilates Sit Up','core',3),R('Side Plank Hip Dips','core',3),R('Walk Outs','compound',3)],triBNote:'Back to back. Rest after Walk Outs.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]},
      {name:'Day 4 — Full Body Stability',warmup:['10 Bodyweight Squats','10 Incline Push Ups','10 Walk Outs'],triA:[R('Bodyweight Squat','compound',3),R('Hand Release Push Ups','compound',3),R('Single Leg Glute Bridge','compound',3)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',triB:[R('Walk Outs','compound',3),R('Alt Step Ups','compound',3),R('Plank Taps','core',3)],triBNote:'Back to back. Rest after Plank Taps.',core:[R('Side Plank','core',2),R('Leg Raises','core',2),R('Shoulder Taps','core',2)]}
    ]
      },
      intermediate:{
        p1:[
      {name:'Day 1 — Push & Stability',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',3),R('Push Ups','compound',3),R('Walking Plank','compound',3)],triANote:'Back to back. Rest after Walking Plank.',triB:[R('Shoulder Taps','core',3),R('Walk Outs','compound',3),R('Plank Taps','core',3)],triBNote:'Back to back. Rest after Plank Taps.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Core & Stability',warmup:['10 Walk Outs','10 Shoulder Taps','10 Plank Taps'],triA:[R('Walking Plank','compound',3),R('Plank Taps','core',3),R('Shoulder Taps','core',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Walk Outs','compound',3),R('Side Plank Hip Dips','core',3),R('Butterfly Crunches','core',3)],triBNote:'Back to back. Rest after Butterfly Crunches.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs & Glutes',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Bodyweight Squat','compound',3),R('Alt Step Ups','compound',3),R('Single Leg Glute Bridge','compound',3)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',triB:[R('Pilates Sit Up','core',3),R('Side Plank Hip Dips','core',3),R('Walk Outs','compound',3)],triBNote:'Back to back. Rest after Walk Outs.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]},
      {name:'Day 4 — Full Body Stability',warmup:['10 Bodyweight Squats','10 Incline Push Ups','10 Walk Outs'],triA:[R('Bodyweight Squat','compound',3),R('Hand Release Push Ups','compound',3),R('Single Leg Glute Bridge','compound',3)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',triB:[R('Walk Outs','compound',3),R('Alt Step Ups','compound',3),R('Plank Taps','core',3)],triBNote:'Back to back. Rest after Plank Taps.',core:[R('Side Plank','core',2),R('Leg Raises','core',2),R('Shoulder Taps','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Push & Stability',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',3),R('Push Ups','compound',3),R('Walking Plank','compound',3)],triANote:'Back to back. Rest after Walking Plank.',triB:[R('Shoulder Taps','core',3),R('Walk Outs','compound',3),R('Plank Taps','core',3)],triBNote:'Back to back. Rest after Plank Taps.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Core & Stability',warmup:['10 Walk Outs','10 Shoulder Taps','10 Plank Taps'],triA:[R('Walking Plank','compound',3),R('Plank Taps','core',3),R('Shoulder Taps','core',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Walk Outs','compound',3),R('Side Plank Hip Dips','core',3),R('Butterfly Crunches','core',3)],triBNote:'Back to back. Rest after Butterfly Crunches.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs & Glutes',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Bodyweight Squat','compound',3),R('Alt Step Ups','compound',3),R('Single Leg Glute Bridge','compound',3)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',triB:[R('Pilates Sit Up','core',3),R('Side Plank Hip Dips','core',3),R('Walk Outs','compound',3)],triBNote:'Back to back. Rest after Walk Outs.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]},
      {name:'Day 4 — Full Body Stability',warmup:['10 Bodyweight Squats','10 Incline Push Ups','10 Walk Outs'],triA:[R('Bodyweight Squat','compound',3),R('Hand Release Push Ups','compound',3),R('Single Leg Glute Bridge','compound',3)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',triB:[R('Walk Outs','compound',3),R('Alt Step Ups','compound',3),R('Plank Taps','core',3)],triBNote:'Back to back. Rest after Plank Taps.',core:[R('Side Plank','core',2),R('Leg Raises','core',2),R('Shoulder Taps','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Push & Stability',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',3),R('Push Ups','compound',3),R('Walking Plank','compound',3)],triANote:'Back to back. Rest after Walking Plank.',triB:[R('Shoulder Taps','core',3),R('Walk Outs','compound',3),R('Plank Taps','core',3)],triBNote:'Back to back. Rest after Plank Taps.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Core & Stability',warmup:['10 Walk Outs','10 Shoulder Taps','10 Plank Taps'],triA:[R('Walking Plank','compound',3),R('Plank Taps','core',3),R('Shoulder Taps','core',3)],triANote:'Back to back. Rest after last exercise.',triB:[R('Walk Outs','compound',3),R('Side Plank Hip Dips','core',3),R('Butterfly Crunches','core',3)],triBNote:'Back to back. Rest after Butterfly Crunches.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs & Glutes',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Bodyweight Squat','compound',3),R('Alt Step Ups','compound',3),R('Single Leg Glute Bridge','compound',3)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',triB:[R('Pilates Sit Up','core',3),R('Side Plank Hip Dips','core',3),R('Walk Outs','compound',3)],triBNote:'Back to back. Rest after Walk Outs.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]},
      {name:'Day 4 — Full Body Stability',warmup:['10 Bodyweight Squats','10 Incline Push Ups','10 Walk Outs'],triA:[R('Bodyweight Squat','compound',3),R('Hand Release Push Ups','compound',3),R('Single Leg Glute Bridge','compound',3)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',triB:[R('Walk Outs','compound',3),R('Alt Step Ups','compound',3),R('Plank Taps','core',3)],triBNote:'Back to back. Rest after Plank Taps.',core:[R('Side Plank','core',2),R('Leg Raises','core',2),R('Shoulder Taps','core',2)]}
    ]
      },
      advanced:{
        p1:[
      {name:'Day 1 — Push & Stability',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',4),R('Push Ups','compound',4),R('Walking Plank','compound',4)],triANote:'Back to back. Rest after Walking Plank.',triB:[R('Shoulder Taps','core',4),R('Walk Outs','compound',4),R('Plank Taps','core',4)],triBNote:'Back to back. Rest after Plank Taps.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Core & Stability',warmup:['10 Walk Outs','10 Shoulder Taps','10 Plank Taps'],triA:[R('Walking Plank','compound',4),R('Plank Taps','core',4),R('Shoulder Taps','core',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('Walk Outs','compound',4),R('Side Plank Hip Dips','core',4),R('Butterfly Crunches','core',4)],triBNote:'Back to back. Rest after Butterfly Crunches.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs & Glutes',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Bodyweight Squat','compound',4),R('Alt Step Ups','compound',4),R('Single Leg Glute Bridge','compound',4)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',triB:[R('Pilates Sit Up','core',4),R('Side Plank Hip Dips','core',4),R('Walk Outs','compound',4)],triBNote:'Back to back. Rest after Walk Outs.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]},
      {name:'Day 4 — Full Body Stability',warmup:['10 Bodyweight Squats','10 Incline Push Ups','10 Walk Outs'],triA:[R('Bodyweight Squat','compound',4),R('Hand Release Push Ups','compound',4),R('Single Leg Glute Bridge','compound',4)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',triB:[R('Walk Outs','compound',4),R('Alt Step Ups','compound',4),R('Plank Taps','core',4)],triBNote:'Back to back. Rest after Plank Taps.',core:[R('Side Plank','core',2),R('Leg Raises','core',2),R('Shoulder Taps','core',2)]}
    ],
        p2:[
      {name:'Day 1 — Push & Stability',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',4),R('Push Ups','compound',4),R('Walking Plank','compound',4)],triANote:'Back to back. Rest after Walking Plank.',triB:[R('Shoulder Taps','core',4),R('Walk Outs','compound',4),R('Plank Taps','core',4)],triBNote:'Back to back. Rest after Plank Taps.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Core & Stability',warmup:['10 Walk Outs','10 Shoulder Taps','10 Plank Taps'],triA:[R('Walking Plank','compound',4),R('Plank Taps','core',4),R('Shoulder Taps','core',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('Walk Outs','compound',4),R('Side Plank Hip Dips','core',4),R('Butterfly Crunches','core',4)],triBNote:'Back to back. Rest after Butterfly Crunches.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs & Glutes',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Bodyweight Squat','compound',4),R('Alt Step Ups','compound',4),R('Single Leg Glute Bridge','compound',4)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',triB:[R('Pilates Sit Up','core',4),R('Side Plank Hip Dips','core',4),R('Walk Outs','compound',4)],triBNote:'Back to back. Rest after Walk Outs.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]},
      {name:'Day 4 — Full Body Stability',warmup:['10 Bodyweight Squats','10 Incline Push Ups','10 Walk Outs'],triA:[R('Bodyweight Squat','compound',4),R('Hand Release Push Ups','compound',4),R('Single Leg Glute Bridge','compound',4)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',triB:[R('Walk Outs','compound',4),R('Alt Step Ups','compound',4),R('Plank Taps','core',4)],triBNote:'Back to back. Rest after Plank Taps.',core:[R('Side Plank','core',2),R('Leg Raises','core',2),R('Shoulder Taps','core',2)]}
    ],
        p3:[
      {name:'Day 1 — Push & Stability',warmup:['10 Incline Push Ups','10 Walk Outs','10 Shoulder Taps'],triA:[R('Hand Release Push Ups','compound',5),R('Push Ups','compound',4),R('Walking Plank','compound',4)],triANote:'Back to back. Rest after Walking Plank.',triB:[R('Shoulder Taps','core',4),R('Walk Outs','compound',4),R('Plank Taps','core',4)],triBNote:'Back to back. Rest after Plank Taps.',core:[R('Plank Hold','core',2),R('Shoulder Taps','core',2),R('Heel Taps','core',2)]},
      {name:'Day 2 — Core & Stability',warmup:['10 Walk Outs','10 Shoulder Taps','10 Plank Taps'],triA:[R('Walking Plank','compound',5),R('Plank Taps','core',4),R('Shoulder Taps','core',4)],triANote:'Back to back. Rest after last exercise.',triB:[R('Walk Outs','compound',4),R('Side Plank Hip Dips','core',4),R('Butterfly Crunches','core',4)],triBNote:'Back to back. Rest after Butterfly Crunches.',core:[R('Leg Raises','core',2),R('Side Plank','core',2),R('Heel Taps','core',2)]},
      {name:'Day 3 — Legs & Glutes',warmup:['10 Bodyweight Squats','10 Single Leg Glute Bridge','10 Alt Step Ups'],triA:[R('Bodyweight Squat','compound',5),R('Alt Step Ups','compound',4),R('Single Leg Glute Bridge','compound',4)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',triB:[R('Pilates Sit Up','core',4),R('Side Plank Hip Dips','core',4),R('Walk Outs','compound',4)],triBNote:'Back to back. Rest after Walk Outs.',core:[R('Leg Raises','core',2),R('Heel Taps','core',2),R('Butterfly Crunches','core',2)]},
      {name:'Day 4 — Full Body Stability',warmup:['10 Bodyweight Squats','10 Incline Push Ups','10 Walk Outs'],triA:[R('Bodyweight Squat','compound',5),R('Hand Release Push Ups','compound',4),R('Single Leg Glute Bridge','compound',4)],triANote:'Back to back. Rest after Single Leg Glute Bridge.',triB:[R('Walk Outs','compound',4),R('Alt Step Ups','compound',4),R('Plank Taps','core',4)],triBNote:'Back to back. Rest after Plank Taps.',core:[R('Side Plank','core',2),R('Leg Raises','core',2),R('Shoulder Taps','core',2)]}
    ]
      }
    }
  }
};

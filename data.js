const GH='https://github.com/ImymemineJ/';
window.PLACES=[
{id:'hood',name:'HOOD&SEEK',sum:'Kitchen fire prevention',main:1,imgs:[['hood-demo.jpg','HOOD&SEEK demo box with a dish on the LED cooktop, the hood fan above and the app screen beside it']],role:'Grand Prize, 24th Korea Embedded Software Contest',tx:'A kitchen safety system that acts before a fire starts. When overheating and heavy smoke come together, it cuts the cooktop and runs the hood at full speed. I wired the hardware and wrote the firmware for both ESP32 boards, so even if the main board dies, the cooktop still shuts off within about 3 seconds.',st:'C++, Linux, ESP32, I2C, UART',links:[['Watch the demo','https://youtu.be/PRvTln311Lc'],['Source code',GH+'ESWC_HOOD_SEEK']]},
{id:'mcsa',name:'MCSA',sum:'Motor fault diagnosis',main:1,imgs:[['mcsa-demo.jpg','MCSA demo: motor and boards, live current spectrum, and the fault monitor'],['mcsa-board.jpg','Our team\'s sensor board, designed by a teammate']],role:'Fault logic and board-to-board link',tx:'Two STM32 boards read a motor\'s current in real time and tell a heavier load apart from a real bearing fault. The link between the boards ran for an hour without losing a packet.',st:'STM32, ADC with DMA, CMSIS-DSP, SPI',links:[['Source code',GH+'KHU_Adaptive_MCSA']]},
{id:'rally',name:'RALLY',sum:'Rehab partner robot arm',main:1,imgs:[['rally-layout.jpg','RALLY table layout: robot arm, ball rack, two ball lanes and the patient side'],['rally-real.jpg','The real robot arm lifting its catching pad']],role:'Project lead, robot control',tx:'A robot arm that plays the partner across a rehab table. It rolls a ball and hands over a stick so a patient can practise arm movement. I measured how the real arm responds, then cut its move time by 23 to 28%.',st:'ROS 2, Doosan M0609, Python, Docker',links:[['Source code',GH+'ROKEY_RALLY']]},
{id:'pal',name:'Palletris',sum:'Box-packing algorithm',main:1,imgs:[['pal-factory.jpg','The Palletris factory in simulation, with three robot arms stacking boxes'],['pal-cell.jpg','Robot arms beside the conveyors'],['pal-stack.jpg','One pallet as the packing algorithm sees it']],role:'Packing algorithm',tx:'Boxes arrive in random sizes and robot arms stack them on a pallet. My algorithm raised the average fill from 39.7% to 70.3%, and it only picks spots the arm can really reach.',st:'Python, Isaac Sim, ROS 2, Doosan H2017',links:[['Source code',GH+'ROKEY_Palletris']]},
{id:'tb3',name:'TurtleBot3',sum:'Lane-keeping mobile robot',main:1,imgs:[['tb3-real.jpg','TurtleBot3 at the start of its lane track with a traffic light']],role:'Project lead, graduation project',tx:'The track had no walls, so the robot cut straight across the lanes. We drew the lanes into its map as walls. It then stayed in its lane and handled traffic lights, parking and pedestrians.',st:'ROS 2, Nav2, SLAM, YOLOv8, OpenCV',links:[]},
{id:'exp',name:'Experience',role:'',ti:'Experience',links:[],rows:[
 ['Nov 2026 to now','Technical Assistant, ROKEY Boot Camp','Doosan Robotics. I set up Isaac Sim and ROS 2 labs and get students\' robots and PCs working again.'],
 ['Dec 2022 to Feb 2023','Research Intern, KIST','Medical imaging deep learning lab. I studied StarGAN on liver cancer data.'],
 ['Aug 2021 to Feb 2023','Undergraduate Researcher, Kyung Hee University Hospital at Gangdong','I processed fMRI data in MATLAB and SPM, and worked on the software, analysis and figures of a published paper.',['Functional MRI study with conductivity signal changes during visual stimulation','https://doi.org/10.1016/j.jneumeth.2024.110288','Co-author, Journal of Neuroscience Methods, 2024']]]},
{id:'edu',name:'Education',role:'',ti:'Education',links:[],rows:[
 ['2020 to Aug 2027','Kyung Hee University','B.S. in Biomedical Engineering with a double major in Electronic Engineering.'],
 ['Jan to May 2025','University of Vaasa, Finland','Exchange semester in robotics, machine learning, signal processing and navigation. In a team of six we designed an avalanche rescue robot, and used a Kalman filter to combine satellite positions with acceleration data.'],
 ['Apr to Oct 2026','ROKEY Boot Camp, Doosan Robotics','ROS 2 and collaborative robots.'],
 ['Mar to May 2026','Kwangwoon University, K-MOOC','Embedded AI on a Raspberry Pi: smaller models with INT8 quantization, and faster ones with multithreading.']]},
{id:'lead',name:'Leadership & Awards',role:'',ti:'Leadership & Awards',links:[['Watch the winning demo','https://youtu.be/PRvTln311Lc']],rows:[
 ['2026','Grand Prize, 24th Korea Embedded Software Contest','Minister of Trade and Industry Award, with HOOD&SEEK and a team of five.'],
 ['Mar 2023 to Jan 2024','Volunteer teacher, SW Creative Camp','I taught coding with LEGO robots and wrote the lessons.'],
 ['2022','President, Biomedical Engineering student club','I planned and ran Arduino mentoring.'],
 ['2020 to 2021','General affairs lead, department student council','']]},
{id:'more',name:'More work',sum:'Five smaller builds',role:'Five smaller builds',ti:'More work',links:[],rows:[
 ['2026','TUNIO','A robot arm that tunes a guitar. All four tuned strings landed within 10 cents.'],
 ['2026','MRO Multi-AMR','Vision for mobile robots that help aircraft mechanics.'],
 ['2026','PTQ self-driving','A small model that drives a car on a Raspberry Pi.'],
 ['2025','Voice lighting','Voice control for operating room lights, running on an ATmega328P.'],
 ['2022','DOKKHU','A motion sensor that checks on people who live alone.']]},
{id:'skill',name:'Skills',role:'',ti:'Skills',links:[],tags:[
 ['Embedded',['C','C++17','STM32','ESP32','ATmega328P','Raspberry Pi','Embedded Linux','SPI, I2C, UART','ADC and DMA','CMSIS-DSP']],
 ['Robotics',['ROS 2','Nav2, SLAM','Doosan robot arms','Isaac Sim','OpenCV','YOLOv8']],
 ['Tools',['Python','pytest','Git','Docker','KiCad','Oscilloscope','MATLAB','Claude Code']],
 ['Languages',['Korean, native','English, conversational']]]},
{id:'hi',name:'Contact',role:'You found me',ti:'Let\'s build something that moves',sig:1,tx:'',links:[]}
];

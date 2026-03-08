const input = document.getElementById('terminal-input');
const output = document.getElementById('output');

// --- AUTHENTICATION STATE ---
let authStep = 0; 
let isAuthenticated = false;

const challenges = [
    { q: "What is your objective? 49.1934 2.4851", a: "conquer hell" },
    { q: "What is wrong that we wish to be right?", a: "life" },
    { q: "Step by step I always wish to say", a: "hello to life" },
    { q: "2 4 1 10, one of us will be forgotten the other one will be wrong", a: "contact" }
];

function typeEffect(text, callback) {
    const p = document.createElement('p');
    output.appendChild(p);
    let i = 0;
    const speed = 25;

    function type() {
        if (i < text.length) {
            p.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        } else if (callback) {
            callback();
        }
        // Continuous scroll as text generates
        output.scrollTop = output.scrollHeight;
    }
    type();
}

function crashTerminal() {

    // disable typing
    input.disabled = true;

    setTimeout(() => {
        typeEffect("...");
    }, 800);

    setTimeout(() => {
        typeEffect("UNAUTHORIZED MEMORY ACCESS DETECTED");
    }, 1800);

    setTimeout(() => {
        typeEffect("SYSTEM INTEGRITY COMPROMISED");
    }, 3000);

    setTimeout(() => {
        typeEffect("TERMINAL FAILURE IMMINENT");
    }, 4200);

    setTimeout(() => {

        const crash = document.createElement("p");
        crash.style.color = "red";
        crash.textContent = "FATAL ERROR: OATHKEEPER CORE FAILURE";

        output.appendChild(crash);
        output.scrollTop = output.scrollHeight;

    }, 5500);

    setTimeout(() => {

        document.body.style.transition = "1.5s";
        document.body.style.background = "black";
        document.querySelector(".terminal-container").style.opacity = "0";

    }, 7500);
}

// Initial prompt
typeEffect("SYSTEM LOCKED. IDENTITY VERIFICATION REQUIRED.");
setTimeout(() => typeEffect(`CHALLENGE 1/4: ${challenges[0].q}`), 1000);

input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        const fullCmd = input.value;
        const cmd = fullCmd.toLowerCase().trim();
        
        // Log user input
        const userLine = document.createElement('p');
        userLine.innerHTML = `<span class="prompt">C:\\></span> ${fullCmd}`;
        output.appendChild(userLine);
        input.value = '';

        output.scrollTop = output.scrollHeight; 

        // --- PHASE 1: CHALLENGE MODE ---
        if (!isAuthenticated) {
            if (cmd === challenges[authStep].a) {
                authStep++;
                if (authStep < challenges.length) {
                    typeEffect("ACCESS GRANTED. PROCEEDING TO NEXT LEVEL...");
                    setTimeout(() => typeEffect(`CHALLENGE ${authStep + 1}/4: ${challenges[authStep].q}`), 800);
                } else {
                    isAuthenticated = true;
                    typeEffect("IDENTITY VERIFIED. OATHKEEPER TERMINAL ONLINE.");
                    typeEffect("TYPE 'HELP' FOR COMMANDS.");
                }
            } else {
                typeEffect("ACCESS DENIED. INCORRECT RESPONSE.");
            }
            return;
        }

        // --- PHASE 2: NORMAL COMMANDS ---
        switch(cmd) {
            case 'help':
                typeEffect("COMMANDS: HELP, WHO, DECODE");
                break;
            case 'who':
                typeEffect("SUBJECTS: PEREZ, CAULCRICK, MEJIA, LUU, KONDRATENKO, MAGGIE, SCOTT, ALEXXANDER");
                break;
            case 'start':
                typeEffect("Alexandria v1.2.4");
                typeEffect("Project Crystallis Begins...");
                break;
            case 'perez':
                typeEffect("Matthew Perez - MIA - Last seen in Chateau de Chantilly, France.");
                typeEffect("Physcological Profile: Highly skilled and resourceful soldier with a strong sense of duty and loyalty. Known for his calm demeanor under pressure and ability to adapt to rapidly changing combat situations. No other sergeant in the 1st Infantry Division had a record of such consistent bravery and tactical success, making him a respected figure among his peers and superiors alike.");
                typeEffect("Born: 1897 | Service: US Army | Rank: Sergeant");
                typeEffect("Enlisted in 1917, Perez quickly rose through the ranks due to his exceptional combat skills and leadership qualities. He was a key figure in several critical battles on the Western Front, earning multiple commendations for bravery and tactical ingenuity.");
                typeEffect("Known for: Exceptional leadership, tactical acumen, and a mysterious disappearance during Operation Conquer Hell.");
                typeEffect("While out of active duty, after the trial of demoted Captain Luu, Perez volunteered for reassignment back to the front lines, seeking to reunite with his squad and finish the fight. His last known location was in the vicinity of Chateau de Chantilly, France, where he was reportedly leading a critical mission to secure a strategic position against enemy forces. Despite extensive search efforts, Perez's whereabouts remain unknown, and he is officially listed as Missing in Action (MIA).");
                break;
            case 'caulcrick':
                typeEffect("Chadwick Caulcrick - MIA - Last seen in Chateau de Chantilly, France.");
                typeEffect("Physcological Profile: A soft-spoken and humble soldier, Caulcrick was known for his unwavering dedication to his comrades and his quiet bravery on the battlefield. Despite his modest demeanor, he consistently demonstrated exceptional courage and selflessness, often volunteering for dangerous missions to protect and rescue his fellow soldiers in No Man's Land. His actions earned him the respect and admiration of those around him, making him a beloved figure within his unit.");
                typeEffect("Born: 1896 | Service: US Army | Rank: Corporal");
                typeEffect("Enlisted in 1917, Caulcrick quickly proved himself as a reliable and brave soldier. He participated in several key battles on the Western Front, earning recognition for his support in repair and maintenance while also providing essential defensive support for multiple units. His dedication to his comrades and his willingness to take on dangerous missions made him a respected member of his unit.");
                typeEffect("Known for: Unwavering kindess to comrades, often undergoing dangerous ventures into No Man's Land to rescue wounded soldiers, and a mysterious disappearance during Operation Conquer Hell.");
                typeEffect("Caulcrick's last known location was in the vicinity of Chateau de Chantilly, France, where he was reportedly involved in a critical mission to secure a strategic position against enemy forces. Despite extensive search efforts, Caulcrick's whereabouts remain unknown, and he is officially listed as Missing in Action (MIA).");
                break;
            case 'mejia':
                typeEffect("Eduardo Mejia - MIA - Last seen in Chateau de Chantilly, France.");
                typeEffect("Physcological Profile: Historically has had many accounts of anger issues not only in the military but also in his personal life. However, those who served with him often noted that his anger was usually directed towards the injustices of war and the suffering of his comrades, rather than being a personal flaw. Despite his temper, Mejia was known for his awkward but charming personality, which allowed him to work with many of his comrades despite his outbursts. His recon and scouting were often praised for their effectiveness and his effectiveness in long rage combat was second to none. Additionaly Private First Class Mejia is not the only Mejia enlisted as his brother was also serving along side him in a different unit.");
                typeEffect("Born: 1894 | Service: US Army | Rank: Private First Class");
                typeEffect("Enlisted in 1917, Mejia quickly established himself as a skilled and stealthy soldier capable of infiltration amongst enemy trenches and backlines. He participated in several key battles on the Western Front, earning recognition for his recon and scouting abilities as well as his effectiveness in long range combat. Despite his temper, Mejia's charm and resourcefulness made him a respected member of his unit.");
                typeEffect("Known for: Effective recon and scouting, exceptional long range combat skills, angry outbursts and fights among his comrades, and a mysterious disappearance during Operation Conquer Hell.");
                typeEffect("Mejia's last known location was in the vicinity of Chateau de Chantilly, France, where he was reportedly involved in a critical mission to secure a strategic position against enemy forces. Despite extensive search efforts, Mejia's whereabouts remain unknown, and he is officially listed as Missing in Action (MIA).");
                break;
            case 'luu':                
                typeEffect("Evan Luu - Previously Captain but demoted to Private - Last seen in Chateau de Chantilly, France.");
                typeEffect("Physcological Profile: A highly skilled and ambitious soldier, Captain Luu was known for his strategic mind and his desire for recognition. However, his ambition often led him to make reckless decisions that put his comrades in danger. Despite his tactical abilities, Luu's lack of empathy and disregard for the well-being of his fellow soldiers ultimately led to his downfall. His demotion from Captain to Private was a result of a court-martial following a failed mission that resulted in significant casualties. Despite this setback, Luu continued to serve on the front lines, driven by a desire to redeem himself and regain his former rank.");
                typeEffect("Born: 1897 | Service: US Army | Rank: Demoted from Captain to Private");
                typeEffect("Drafted in 1914, Luu was mentored by Captain Niko from one of the european squads. He wasn't an exceptional soldier but his quick pace and aim allowed for him to overwhelm his opponents. After his initial squad was injured in a failed assault, Luu was promoted to Captain and given command of a new squad. During his time as Captain, Luu's reckless decisions and disregard for the safety of his soldiers led to a disastrous event that resulted in significant casualties. As a result, he was court-martialed and demoted to Private. Luu was most prominent in his engagement with the defector and the events tied to the defector's events and information.");
                typeEffect("Known for: Constant fighting with leadership, his engagement with the defector, court-martial and demotion from Captain to Private, and a mysterious disappearance during Operation Conquer Hell.");
                typeEffect("Luu's last known location was in the vicinity of Chateau de Chantilly, France, where he was reportedly involved in a critical mission to secure a strategic position against enemy forces. Despite extensive search efforts, Luu's whereabouts remain unknown, and he is officially listed as Missing in Action (MIA).");
                break;
            case 'aidan':
                typeEffect("ERROR: RECORD FOR AIDAN CANNOT BE REQUESTED. ACCESS DENIED.", crashTerminal);
                break;
            case 'konkratenko':
                typeEffect("REDACTED");
                break;
            case 'maggie':
                typeEffect("REDACTED");
                break;
            case 'scott':
                typeEffect("REDACTED");
                break;
            case 'alexxander':
                typeEffect("REDACTED");
                break;
            case 'Primis':
                typeEffect("REDACTED");
                typeEffect("2 4 1 10");
                break;
            case 'niko':
                typeEffect("I didn't regret it not for a single moment, even if you should have.");
                typeEffect("Don't say it... Don't say it...");
                break;
            case "ultimis":
                typeEffect("SO ONNSO, SO ONNSO, SSO ONNSO, SSSSO ONNSO, SSSSO ONNSO, SSSSO ONNSO, SSSSO ONNSO, SSSSO ONNSO, SSSSO ONNSO, SSSSO ONNSO",
                    crashTerminal
                );
                break;
            case 'clear':
                output.innerHTML = '';
                break;
            case '':
                break;
            case 'end':
                typeEffect("Whether or the gods above or the devils below, I swear to you that we will not be forgotten. We are the ones who will not be forgotten. We are the ones who will not be forgotten. We are the ones who will not be forgotten. We are the ones who will not be forgotten. We are the ones who will not be forgotten. We are the ones who will not be forgotten. We are the ones who will not be forgotten. We are the ones who will not be forgotten. We are the ones who will not be forgotten.",
                    crashTerminal
                );
                break;
            default:
                typeEffect(`'${cmd}' IS NOT RECOGNIZED.`);
        }
        
        // Ensure scroll on switch results
        output.scrollTop = output.scrollHeight;
    }
});

// Auto-focus input
document.addEventListener('click', () => input.focus());
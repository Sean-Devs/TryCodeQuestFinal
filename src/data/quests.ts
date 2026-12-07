import { Quest } from '../types/game';

export const QUESTS: Quest[] = [
  // TOPIC 1: HTML BASICS
  {
    id: 'html-1',
    order: 1,
    topic: 'html',
    topicTitle: 'HTML Basics',
    title: 'Headings and Paragraphs',
    conceptTag: '<h1> and <p> tags',
    xpReward: 240,
    brief:
      'In HTML, <h1> makes a big title and <p> makes a normal text paragraph. Add both tags inside the box below to finish Lesson 1 and grow your character.',
    tipTitle: 'Example Code',
    tipCode: `<h1>Hello World</h1>\n<p>I am learning to code.</p>`,
    objectives: [
      'Add an <h1> title (at least 4 letters)',
      'Add a <p> paragraph (at least 6 letters)',
    ],
    hint: 'Write <h1>My Website</h1> and <p>I am learning HTML today.</p> inside the <div>.',
    starterCode: `<div style="font-family: sans-serif; padding: 24px; color: #e2e8f0; background: #0f172a; min-height: 100vh;">
  <!-- Add your <h1> and <p> tags below -->
  
</div>`,
    solutionCode: `<div style="font-family: sans-serif; padding: 24px; color: #e2e8f0; background: #0f172a; min-height: 100vh;">
  <h1>My First Web Page</h1>
  <p>I am learning how to build websites step by step.</p>
</div>`,
    verify: (snap) => {
      const hasH1 = snap.h1Count >= 1 && snap.h1Text.trim().length >= 4;
      const hasP = snap.pCount >= 1 && snap.pText.trim().length >= 6;
      const passed = hasH1 && hasP;
      return {
        passed,
        checks: [
          { label: 'Show an <h1> title (4+ letters)', passed: hasH1 },
          { label: 'Show a <p> paragraph (6+ letters)', passed: hasP },
        ],
        feedback: passed
          ? 'Great job! You reached Level 25 and your character grew bigger.'
          : 'Please add both an <h1> title and a <p> paragraph with text.',
      };
    },
  },
  {
    id: 'html-2',
    order: 2,
    topic: 'html',
    topicTitle: 'HTML Basics',
    title: 'Make a Bullet List',
    conceptTag: '<ul> and <li> tags',
    xpReward: 250,
    brief:
      'Use <ul> to start a list and <li> for each item inside the list. Add at least 3 items to reach Level 50 and unlock your first armor upgrade: Blue Boots!',
    tipTitle: 'Example Code',
    tipCode: `<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n  <li>JavaScript</li>\n</ul>`,
    objectives: [
      'Keep a <ul> list tag on the page',
      'Put at least 3 <li> items inside the list',
    ],
    hint: 'Add two more <li>Item</li> lines inside the <ul>...</ul> block.',
    starterCode: `<div style="font-family: sans-serif; padding: 24px; color: #e2e8f0; background: #0f172a; min-height: 100vh;">
  <h2>My Study List</h2>
  <!-- Add 3 <li> items inside <ul> -->
  <ul>
    <li>HTML</li>
  </ul>
</div>`,
    solutionCode: `<div style="font-family: sans-serif; padding: 24px; color: #e2e8f0; background: #0f172a; min-height: 100vh;">
  <h2>My Study List</h2>
  <ul>
    <li>HTML</li>
    <li>CSS</li>
    <li>JavaScript</li>
  </ul>
</div>`,
    verify: (snap) => {
      const hasUl = snap.ulCount >= 1;
      const hasLis = snap.liCount >= 3;
      const passed = hasUl && hasLis;
      return {
        passed,
        checks: [
          { label: 'Use a <ul> list tag', passed: hasUl },
          { label: 'Include at least 3 <li> items', passed: hasLis },
        ],
        feedback: passed
          ? 'Awesome! You reached Level 50 and unlocked Blue Boots!'
          : 'Make sure your <ul> list has at least 3 <li> items.',
      };
    },
  },
  {
    id: 'html-3',
    order: 3,
    topic: 'html',
    topicTitle: 'HTML Basics',
    title: 'Links and Buttons',
    conceptTag: '<a> and <button> tags',
    xpReward: 250,
    brief:
      'Web pages use <a> tags to link to other pages and <button> tags for user actions. Add one link with an href address and one button below.',
    tipTitle: 'Example Code',
    tipCode: `<a href="https://example.com">Visit Site</a>\n<button>Click Me</button>`,
    objectives: [
      'Add an <a> link with a working href address',
      'Add a <button> tag on the page',
    ],
    hint: 'Write <a href="https://example.com">Learn More</a> and <button>Save</button>.',
    starterCode: `<div style="font-family: sans-serif; padding: 24px; color: #e2e8f0; background: #0f172a; min-height: 100vh;">
  <h2>Links and Buttons</h2>
  <p>Add a link and a button below:</p>
  <!-- Add <a> and <button> here -->
  
</div>`,
    solutionCode: `<div style="font-family: sans-serif; padding: 24px; color: #e2e8f0; background: #0f172a; min-height: 100vh;">
  <h2>Links and Buttons</h2>
  <p>Add a link and a button below:</p>
  <a href="https://developer.mozilla.org" style="color: #38bdf8; margin-right: 12px;">Read Web Guide</a>
  <button style="background: #7c3aed; color: white; border: none; padding: 8px 16px; border-radius: 6px;">Click Here</button>
</div>`,
    verify: (snap) => {
      const hasLink = snap.aCount >= 1 && snap.aHref.trim().length > 1;
      const hasButton = snap.buttonCount >= 1;
      const passed = hasLink && hasButton;
      return {
        passed,
        checks: [
          { label: 'Add an <a> link with an href address', passed: hasLink },
          { label: 'Add a <button> tag', passed: hasButton },
        ],
        feedback: passed
          ? 'Well done! You reached Level 75 and your character grew bigger.'
          : 'Please add both an <a href="..."> link and a <button> tag.',
      };
    },
  },

  // TOPIC 2: CSS STYLING
  {
    id: 'css-1',
    order: 4,
    topic: 'css',
    topicTitle: 'CSS Styling',
    title: 'Colors and Backgrounds',
    conceptTag: 'CSS color & background',
    xpReward: 250,
    brief:
      'CSS controls how a page looks. Inside the <style> tag, give <body> a dark background color and change the <h1> text color to light blue or purple. Finishing this reaches Level 100 and unlocks Arm Gloves!',
    tipTitle: 'Example Code',
    tipCode: `<style>\n  body { background-color: #091128; }\n  h1 { color: #38bdf8; }\n</style>`,
    objectives: [
      'Keep CSS rules inside the <style> tag',
      'Give <body> a dark background color',
      'Change the <h1> text color',
    ],
    hint: 'Add background-color: #091128; inside body { ... } and add h1 { color: #38bdf8; }.',
    starterCode: `<style>
  body {
    font-family: sans-serif;
    padding: 24px;
    color: #e2e8f0;
    /* Add a dark background-color below */
    
  }
  /* Add h1 { color: #38bdf8; } below */
  
</style>

<h1>Colorful Web Page</h1>
<p>CSS makes websites look clean and easy to read.</p>`,
    solutionCode: `<style>
  body {
    font-family: sans-serif;
    padding: 24px;
    background-color: #091128;
    color: #e2e8f0;
  }
  h1 {
    color: #38bdf8;
  }
</style>

<h1>Colorful Web Page</h1>
<p>CSS makes websites look clean and easy to read.</p>`,
    verify: (snap) => {
      const hasStyle = snap.hasStyleTag;
      const darkBg =
        snap.bodyBg !== 'rgba(0, 0, 0, 0)' &&
        snap.bodyBg !== 'rgb(255, 255, 255)' &&
        snap.bodyBg !== '';
      const coloredH1 =
        snap.h1Count >= 1 &&
        snap.h1Color !== 'rgb(0, 0, 0)' &&
        snap.h1Color !== 'rgb(226, 232, 240)';
      const passed = hasStyle && darkBg && coloredH1;
      return {
        passed,
        checks: [
          { label: 'Use a <style> tag', passed: hasStyle },
          { label: 'Give <body> a dark background color', passed: darkBg },
          { label: 'Change <h1> text color', passed: coloredH1 },
        ],
        feedback: passed
          ? 'Nice work! You reached Level 100 and unlocked Arm Gloves!'
          : 'Add a dark background-color to body and a custom color to h1 inside <style>.',
      };
    },
  },
  {
    id: 'css-2',
    order: 5,
    topic: 'css',
    topicTitle: 'CSS Styling',
    title: 'Row Layout with Flexbox',
    conceptTag: 'CSS display: flex',
    xpReward: 250,
    brief:
      'CSS Flexbox puts boxes side by side in a neat row. Add display: flex; and gap: 12px; to .row so the three boxes line up horizontally.',
    tipTitle: 'Example Code',
    tipCode: `.row {\n  display: flex;\n  gap: 12px;\n}`,
    objectives: [
      'Set display: flex on the .row box',
      'Keep all 3 cards inside the row',
    ],
    hint: 'Inside .row { ... }, write display: flex; and gap: 12px;.',
    starterCode: `<style>
  body { background: #0a1026; color: #f1f5f9; font-family: sans-serif; padding: 24px; }
  .row {
    /* Add display: flex and gap: 12px here */
    
  }
  .box {
    background: #172554;
    border: 1px solid #38bdf8;
    padding: 16px;
    border-radius: 8px;
    flex: 1;
    text-align: center;
  }
</style>

<div class="row">
  <div class="box">Box 1</div>
  <div class="box">Box 2</div>
  <div class="box">Box 3</div>
</div>`,
    solutionCode: `<style>
  body { background: #0a1026; color: #f1f5f9; font-family: sans-serif; padding: 24px; }
  .row {
    display: flex;
    gap: 12px;
  }
  .box {
    background: #172554;
    border: 1px solid #38bdf8;
    padding: 16px;
    border-radius: 8px;
    flex: 1;
    text-align: center;
  }
</style>

<div class="row">
  <div class="box">Box 1</div>
  <div class="box">Box 2</div>
  <div class="box">Box 3</div>
</div>`,
    verify: (snap) => {
      const hasFlex = snap.flexContainers >= 1;
      const hasCards = snap.divCount >= 4;
      const passed = hasFlex && hasCards;
      return {
        passed,
        checks: [
          { label: 'Use display: flex on .row', passed: hasFlex },
          { label: 'Show 3 boxes inside the row', passed: hasCards },
        ],
        feedback: passed
          ? 'Clean layout! You reached Level 125 and your character grew bigger.'
          : 'Add display: flex; inside .row so the three boxes sit side by side.',
      };
    },
  },
  {
    id: 'css-3',
    order: 6,
    topic: 'css',
    topicTitle: 'CSS Styling',
    title: 'Rounded Card and Shadow',
    conceptTag: 'border-radius & box-shadow',
    xpReward: 250,
    brief:
      'Give the .card element smooth rounded corners with border-radius and a soft glow using box-shadow. Completing this reaches Level 150 and unlocks Chest & Shoulder Armor!',
    tipTitle: 'Example Code',
    tipCode: `.card {\n  border-radius: 14px;\n  box-shadow: 0 0 24px rgba(139, 92, 246, 0.5);\n}`,
    objectives: [
      'Add border-radius to .card',
      'Add box-shadow to .card',
    ],
    hint: 'Add border-radius: 16px; and box-shadow: 0 0 24px rgba(139, 92, 246, 0.45); inside .card.',
    starterCode: `<style>
  body { background: #090f24; color: #f8fafc; font-family: sans-serif; padding: 32px; display: flex; justify-content: center; }
  .card {
    background: #141f44;
    border: 1px solid #8b5cf6;
    padding: 24px 32px;
    max-width: 320px;
    /* Add border-radius and box-shadow below */
    
  }
</style>

<div class="card">
  <h2 style="margin-top:0; color:#38bdf8;">Profile Card</h2>
  <p style="margin-bottom:0;">Rounded corners and soft shadows make cards look modern.</p>
</div>`,
    solutionCode: `<style>
  body { background: #090f24; color: #f8fafc; font-family: sans-serif; padding: 32px; display: flex; justify-content: center; }
  .card {
    background: #141f44;
    border: 1px solid #8b5cf6;
    padding: 24px 32px;
    max-width: 320px;
    border-radius: 16px;
    box-shadow: 0 0 26px rgba(139, 92, 246, 0.45);
  }
</style>

<div class="card">
  <h2 style="margin-top:0; color:#38bdf8;">Profile Card</h2>
  <p style="margin-bottom:0;">Rounded corners and soft shadows make cards look modern.</p>
</div>`,
    verify: (snap) => {
      const hasRounded = snap.roundedElements >= 1;
      const hasShadow = snap.shadowElements >= 1;
      const passed = hasRounded && hasShadow;
      return {
        passed,
        checks: [
          { label: 'Add rounded corners (border-radius)', passed: hasRounded },
          { label: 'Add a shadow (box-shadow)', passed: hasShadow },
        ],
        feedback: passed
          ? 'Awesome! You reached Level 150 and unlocked Chest & Shoulder Armor!'
          : 'Make sure .card has both border-radius and box-shadow.',
      };
    },
  },

  // TOPIC 3: JAVASCRIPT BASICS
  {
    id: 'js-1',
    order: 7,
    topic: 'js',
    topicTitle: 'JavaScript Basics',
    title: 'Variables and Page Text',
    conceptTag: 'JS variables & textContent',
    xpReward: 250,
    brief:
      'JavaScript lets you change text on a web page dynamically. Use document.getElementById("output").textContent to replace "Waiting..." with a message using the variables.',
    tipTitle: 'Example Code',
    tipCode: `const name = "Alex";\ndocument.getElementById("output").textContent = "Hello " + name;`,
    objectives: [
      'Run JavaScript with zero errors',
      'Change the #output text so it is not "Waiting..."',
    ],
    hint: 'Write document.getElementById("output").textContent = userName + " · Score: " + score;',
    starterCode: `<div style="font-family: sans-serif; padding: 24px; background: #091128; color: #f1f5f9; min-height: 100vh;">
  <h2>User Message</h2>
  <p id="output" style="color: #38bdf8; font-size: 18px; font-weight: bold;">Waiting...</p>
</div>

<script>
  const userName = "Coder";
  const score = 100;
  // Change the text inside #output using userName and score
  
</script>`,
    solutionCode: `<div style="font-family: sans-serif; padding: 24px; background: #091128; color: #f1f5f9; min-height: 100vh;">
  <h2>User Message</h2>
  <p id="output" style="color: #38bdf8; font-size: 18px; font-weight: bold;">Waiting...</p>
</div>

<script>
  const userName = "Coder";
  const score = 100;
  document.getElementById("output").textContent = userName + " · Score: " + score;
</script>`,
    verify: (snap) => {
      const noErrors = snap.errors.length === 0;
      const updated = snap.outputText.trim().length > 0 && snap.outputText.trim() !== 'Waiting...';
      const passed = noErrors && updated;
      return {
        passed,
        checks: [
          { label: 'No JavaScript errors', passed: noErrors },
          { label: 'Update the #output text', passed: updated },
        ],
        feedback: passed
          ? 'Great work! You reached Level 175 and your character grew bigger.'
          : snap.errors.length > 0
            ? `Error: ${snap.errors[0]}`
            : 'Change the #output text in <script> so it no longer says "Waiting...".',
      };
    },
  },
  {
    id: 'js-2',
    order: 8,
    topic: 'js',
    topicTitle: 'JavaScript Basics',
    title: 'Repeat with a For Loop',
    conceptTag: 'JS for loops',
    xpReward: 250,
    brief:
      'A for loop repeats code automatically. Write a loop that adds 5 <li> items into the #sparks list. Finishing this reaches Level 200 and unlocks Helmet & Cape!',
    tipTitle: 'Example Code',
    tipCode: `for (let i = 1; i <= 5; i++) {\n  const li = document.createElement("li");\n  li.textContent = "Step " + i;\n  list.appendChild(li);\n}`,
    objectives: [
      'Run JavaScript with zero errors',
      'Add at least 5 <li> items inside #sparks',
    ],
    hint: 'Loop from i = 1 to 5, create an <li> with document.createElement("li"), and append it to list.',
    starterCode: `<div style="font-family: sans-serif; padding: 24px; background: #091128; color: #f1f5f9; min-height: 100vh;">
  <h2>Numbered Steps</h2>
  <ul id="sparks" style="color: #a855f7; line-height: 1.8;"></ul>
</div>

<script>
  const list = document.getElementById("sparks");
  // Write a for loop that adds 5 <li> items to list
  
</script>`,
    solutionCode: `<div style="font-family: sans-serif; padding: 24px; background: #091128; color: #f1f5f9; min-height: 100vh;">
  <h2>Numbered Steps</h2>
  <ul id="sparks" style="color: #a855f7; line-height: 1.8;"></ul>
</div>

<script>
  const list = document.getElementById("sparks");
  for (let i = 1; i <= 5; i++) {
    const li = document.createElement("li");
    li.textContent = "Step " + i;
    list.appendChild(li);
  }
</script>`,
    verify: (snap) => {
      const noErrors = snap.errors.length === 0;
      const enoughSparks = snap.sparksCount >= 5;
      const passed = noErrors && enoughSparks;
      return {
        passed,
        checks: [
          { label: 'No JavaScript errors', passed: noErrors },
          { label: 'Create 5 <li> items in #sparks', passed: enoughSparks },
        ],
        feedback: passed
          ? 'Awesome! You reached Level 200 and unlocked Helmet & Cape!'
          : snap.errors.length > 0
            ? `Error: ${snap.errors[0]}`
            : `Currently ${snap.sparksCount} of 5 items shown in #sparks.`,
      };
    },
  },
  {
    id: 'js-3',
    order: 9,
    topic: 'js',
    topicTitle: 'JavaScript Basics',
    title: 'Button Click Counter',
    conceptTag: 'JS click events',
    xpReward: 150,
    brief:
      'Make your button count clicks! Add addEventListener("click", ...) to #cast-btn so clicking it adds 1 to the count, then click the button inside the preview.',
    tipTitle: 'Example Code',
    tipCode: `btn.addEventListener("click", () => {\n  count += 1;\n  countEl.textContent = count;\n});`,
    objectives: [
      'No JavaScript errors',
      'Click "Add Point" in the preview so #count becomes 1 or more',
    ],
    hint: 'Inside btn.addEventListener("click", ...), add 1 to points and update countEl.textContent. Then click the button on the right!',
    starterCode: `<div style="font-family: sans-serif; padding: 24px; background: #091128; color: #f1f5f9; min-height: 100vh;">
  <h2>Click Counter</h2>
  <p>Points: <strong id="count" style="color:#38bdf8;">0</strong></p>
  <button id="cast-btn" style="background:#38bdf8; color:#091128; font-weight:700; border:none; padding:10px 18px; border-radius:8px; cursor:pointer;">
    Add Point
  </button>
</div>

<script>
  let points = 0;
  const btn = document.getElementById("cast-btn");
  const countEl = document.getElementById("count");
  // Add a click event listener to btn that increases points and updates countEl
  
</script>`,
    solutionCode: `<div style="font-family: sans-serif; padding: 24px; background: #091128; color: #f1f5f9; min-height: 100vh;">
  <h2>Click Counter</h2>
  <p>Points: <strong id="count" style="color:#38bdf8;">0</strong></p>
  <button id="cast-btn" style="background:#38bdf8; color:#091128; font-weight:700; border:none; padding:10px 18px; border-radius:8px; cursor:pointer;">
    Add Point
  </button>
</div>

<script>
  let points = 0;
  const btn = document.getElementById("cast-btn");
  const countEl = document.getElementById("count");
  btn.addEventListener("click", () => {
    points += 1;
    countEl.textContent = points;
  });
</script>`,
    verify: (snap) => {
      const noErrors = snap.errors.length === 0;
      const clicked = snap.counterValue !== null && snap.counterValue >= 1;
      const passed = noErrors && clicked;
      return {
        passed,
        checks: [
          { label: 'No JavaScript errors', passed: noErrors },
          { label: 'Click "Add Point" in preview (#count ≥ 1)', passed: clicked },
        ],
        feedback: passed
          ? 'Nice! You reached Level 215 and your character grew bigger.'
          : 'Add the click listener and click the "Add Point" button inside the preview.',
      };
    },
  },

  // TOPIC 4: INTERACTIVE WEB
  {
    id: 'project-1',
    order: 10,
    topic: 'project',
    topicTitle: 'Interactive Web',
    title: 'Filter High Scores',
    conceptTag: 'JS array .filter()',
    xpReward: 150,
    brief:
      'Use JavaScript .filter() to keep only items with power 50 or higher, then display those 2 items inside #vault-list.',
    tipTitle: 'Example Code',
    tipCode: `const topItems = items.filter(item => item.power >= 50);\ntopItems.forEach(item => { ... });`,
    objectives: [
      'Keep only the 2 items where power >= 50',
      'Show both matching items inside #vault-list',
    ],
    hint: 'Filter items with item.power >= 50, then use forEach to add an <li> for each item into list.',
    starterCode: `<div style="font-family: sans-serif; padding: 24px; background: #091128; color: #f1f5f9; min-height: 100vh;">
  <h2>Strong Items (Power 50+)</h2>
  <ul id="vault-list" style="color: #38bdf8; line-height: 1.9;"></ul>
</div>

<script>
  const items = [
    { name: "Small Stick", power: 15 },
    { name: "Light Sword", power: 85 },
    { name: "Paper Shield", power: 30 },
    { name: "Gold Crown", power: 95 }
  ];

  const list = document.getElementById("vault-list");
  // Filter items where power >= 50 and add each as an <li> inside list
  
</script>`,
    solutionCode: `<div style="font-family: sans-serif; padding: 24px; background: #091128; color: #f1f5f9; min-height: 100vh;">
  <h2>Strong Items (Power 50+)</h2>
  <ul id="vault-list" style="color: #38bdf8; line-height: 1.9;"></ul>
</div>

<script>
  const items = [
    { name: "Small Stick", power: 15 },
    { name: "Light Sword", power: 85 },
    { name: "Paper Shield", power: 30 },
    { name: "Gold Crown", power: 95 }
  ];

  const list = document.getElementById("vault-list");
  const strongItems = items.filter(item => item.power >= 50);
  strongItems.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item.name + " (" + item.power + " Power)";
    list.appendChild(li);
  });
</script>`,
    verify: (snap) => {
      const noErrors = snap.errors.length === 0;
      const exactCount = snap.listItemsText.length === 2;
      const hasSword = snap.listItemsText.some((t) => t.toLowerCase().includes('sword'));
      const noLowGear = !snap.listItemsText.some((t) => t.toLowerCase().includes('stick'));
      const passed = noErrors && exactCount && hasSword && noLowGear;
      return {
        passed,
        checks: [
          { label: 'No JavaScript errors', passed: noErrors },
          { label: 'Show only the 2 items with power 50+', passed: exactCount && noLowGear },
          { label: 'Include Light Sword in the list', passed: hasSword },
        ],
        feedback: passed
          ? 'Awesome! You reached Level 230 and your character grew bigger.'
          : 'Filter out items under 50 power and show only the 2 strong items as <li> elements.',
      };
    },
  },
  {
    id: 'project-2',
    order: 11,
    topic: 'project',
    topicTitle: 'Interactive Web',
    title: '3-Column Grid Layout',
    conceptTag: 'CSS Grid',
    xpReward: 100,
    brief:
      'Arrange 6 cards into 3 equal columns using CSS Grid. Set display: grid and grid-template-columns: repeat(3, 1fr) on .grid-box.',
    tipTitle: 'Example Code',
    tipCode: `.grid-box {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 12px;\n}`,
    objectives: [
      'Set display: grid on .grid-box',
      'Create 3 equal columns',
    ],
    hint: 'Add display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; inside .grid-box.',
    starterCode: `<style>
  body { background: #091128; color: #f1f5f9; font-family: sans-serif; padding: 24px; }
  .grid-box {
    /* Make this a 3-column CSS Grid */
    
  }
  .cell {
    background: #17244d;
    border: 1px solid #8b5cf6;
    padding: 14px;
    border-radius: 8px;
    text-align: center;
    font-size: 14px;
  }
</style>

<div class="grid-box">
  <div class="cell">Card 1</div>
  <div class="cell">Card 2</div>
  <div class="cell">Card 3</div>
  <div class="cell">Card 4</div>
  <div class="cell">Card 5</div>
  <div class="cell">Card 6</div>
</div>`,
    solutionCode: `<style>
  body { background: #091128; color: #f1f5f9; font-family: sans-serif; padding: 24px; }
  .grid-box {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
  }
  .cell {
    background: #17244d;
    border: 1px solid #8b5cf6;
    padding: 14px;
    border-radius: 8px;
    text-align: center;
    font-size: 14px;
  }
</style>

<div class="grid-box">
  <div class="cell">Card 1</div>
  <div class="cell">Card 2</div>
  <div class="cell">Card 3</div>
  <div class="cell">Card 4</div>
  <div class="cell">Card 5</div>
  <div class="cell">Card 6</div>
</div>`,
    verify: (snap) => {
      const hasGrid = snap.gridContainers >= 1;
      const threeCols = snap.gridColumnsCount === 3;
      const passed = hasGrid && threeCols;
      return {
        passed,
        checks: [
          { label: 'Use display: grid on .grid-box', passed: hasGrid },
          { label: 'Make 3 equal columns', passed: threeCols },
        ],
        feedback: passed
          ? 'Almost there! You reached Level 240 — one lesson left to Level 250!'
          : 'Add display: grid and grid-template-columns: repeat(3, 1fr) to .grid-box.',
      };
    },
  },
  {
    id: 'project-3',
    order: 12,
    topic: 'project',
    topicTitle: 'Interactive Web',
    title: 'Final Interactive Card',
    conceptTag: 'HTML + CSS + JS',
    xpReward: 100,
    brief:
      'Final lesson! Use JavaScript so clicking #ignite-btn toggles the "active" class on #relic-card. Click the button in the preview to reach Level 250 and unlock the Light Sword & Crown!',
    tipTitle: 'Example Code',
    tipCode: `btn.addEventListener("click", () => {\n  card.classList.toggle("active");\n});`,
    objectives: [
      'Toggle the "active" class on #relic-card when clicked',
      'Click "Turn On Light" in the preview',
    ],
    hint: 'Write card.classList.toggle("active"); inside the click listener, then click "Turn On Light" on the right.',
    starterCode: `<style>
  body { background: #070b1a; color: #f8fafc; font-family: sans-serif; padding: 28px; display: flex; justify-content: center; }
  #relic-card {
    background: #111b38;
    border: 2px solid #334155;
    border-radius: 16px;
    padding: 24px;
    max-width: 340px;
    text-align: center;
    transition: all 0.25s ease;
  }
  #relic-card.active {
    border-color: #a855f7;
    box-shadow: 0 0 32px rgba(56, 189, 248, 0.45);
    background: #1a2452;
  }
  button {
    margin-top: 14px;
    background: linear-gradient(90deg, #38bdf8, #8b5cf6);
    color: #070b1a;
    font-weight: 700;
    border: none;
    padding: 10px 20px;
    border-radius: 8px;
    cursor: pointer;
  }
</style>

<div id="relic-card">
  <h2 style="margin-top:0;">Interactive Card</h2>
  <p id="status-text">Off — click the button to turn on.</p>
  <button id="ignite-btn">Turn On Light</button>
</div>

<script>
  const card = document.getElementById("relic-card");
  const btn = document.getElementById("ignite-btn");
  const status = document.getElementById("status-text");
  // Toggle the "active" class on card when btn is clicked
  
</script>`,
    solutionCode: `<style>
  body { background: #070b1a; color: #f8fafc; font-family: sans-serif; padding: 28px; display: flex; justify-content: center; }
  #relic-card {
    background: #111b38;
    border: 2px solid #334155;
    border-radius: 16px;
    padding: 24px;
    max-width: 340px;
    text-align: center;
    transition: all 0.25s ease;
  }
  #relic-card.active {
    border-color: #a855f7;
    box-shadow: 0 0 32px rgba(56, 189, 248, 0.45);
    background: #1a2452;
  }
  button {
    margin-top: 14px;
    background: linear-gradient(90deg, #38bdf8, #8b5cf6);
    color: #070b1a;
    font-weight: 700;
    border: none;
    padding: 10px 20px;
    border-radius: 8px;
    cursor: pointer;
  }
</style>

<div id="relic-card">
  <h2 style="margin-top:0;">Interactive Card</h2>
  <p id="status-text">Off — click the button to turn on.</p>
  <button id="ignite-btn">Turn On Light</button>
</div>

<script>
  const card = document.getElementById("relic-card");
  const btn = document.getElementById("ignite-btn");
  const status = document.getElementById("status-text");
  btn.addEventListener("click", () => {
    card.classList.toggle("active");
    status.textContent = card.classList.contains("active")
      ? "ON — Level 250 Reached!"
      : "Off — click the button to turn on.";
  });
</script>`,
    verify: (snap) => {
      const noErrors = snap.errors.length === 0;
      const isActive = snap.activeCardCount >= 1;
      const passed = noErrors && isActive;
      return {
        passed,
        checks: [
          { label: 'No JavaScript errors', passed: noErrors },
          { label: 'Click "Turn On Light" to activate card', passed: isActive },
        ],
        feedback: passed
          ? 'You finished every lesson and reached Level 250! Light Sword & Crown unlocked!'
          : 'Add card.classList.toggle("active") inside the click listener and click the button in the preview.',
      };
    },
  },
];

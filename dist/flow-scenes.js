// Each frame follows one concrete item through a named action and its result.
// The first four frames explain the lesson. The last three unpack the interview answer.
const teachingFrames = {
  cloud: [
    ['Your browser makes a message', 'screen|Question 7|Answer B', 'letter|Press Save|PUT request', 'ticket|Message ready|Answer B'],
    ['The front desk finds the right program', 'letter|PUT|Answer 7', 'sign|Match route|Save an answer', 'chip|Send to handler|Save function'],
    ['Lambda runs the instructions', 'letter|Answer B|Attempt 42', 'chip|Run code|Check A–D', 'cabinet|Write request|42 / 7 = B'],
    ['The receipt travels back to your screen', 'cabinet|Stored|42 / 7 = B', 'receipt|200 OK|It worked', 'screen|Browser shows|Saved'],
    ['A burst reaches the exam site', 'people|10 candidates|Press Save', 'letter|10 requests|Same second', 'chip|Lambda|Starts work'],
    ['Several workrooms can run at once', 'queue|Requests|1 · 2 · 3', 'workers|Workrooms|A · B · C', 'clock|New room|Setup time'],
    ['The database still has a limit', 'workers|10 writes/s|From workers', 'funnel|Capacity|6 writes/s', 'clock|4 excess/s|May retry']
  ],
  events: [
    ['One submission creates a scoring ticket', 'screen|Attempt 42|Submit', 'link|Save together|One transaction', 'ticket|Ticket 42|Await scoring'],
    ['The sender passes the ticket along', 'cabinet|Outbox|Ticket 42', 'letter|Relay sends|Event 42', 'queue|Queue holds|Event 42'],
    ['A worker picks up a waiting ticket', 'queue|Tickets|42 · 43 · 44', 'hand|Pick up 42|Temporarily hide', 'gear|Worker|Scoring 42'],
    ['Save the score before clearing the ticket', 'gear|Score ready|8 of 10', 'cabinet|Record once|42 = 8', 'check|Acknowledge|Remove ticket'],
    ['The worker stops after saving', 'cabinet|Score saved|42 = 8', 'stop|Worker stops|Before receipt', 'queue|Ticket 42|Still held'],
    ['The queue offers the same ticket again', 'clock|Wait expires|Ticket visible', 'queue|Ticket 42|Redelivered', 'search|Check ID|42 exists'],
    ['One submission keeps one score', 'ticket|Retry 42|Score = 8', 'shield|Only write|If ID is new', 'cabinet|One score|42 = 8']
  ],
  storage: [
    ['The question determines what you read', 'search|Find one|Attempt 42', 'key|Use its key|42', 'ticket|One answer|Question 7'],
    ['The key opens the matching record', 'key|Attempt 42|Question 7', 'cabinet|Find record|42 / 7', 'ticket|Saved value|B'],
    ['Archive files by event date', 'sheets|Event records|Nov 27', 'folder|Group by day|2026-11-27', 'archive|Object store|Daily file'],
    ['A report reads many saved events', 'archive|Month files|30 days', 'funnel|Count attempts|By exam', 'bars|Exam A|120 attempts'],
    ['Keep the live lookup small', 'screen|Save B|Attempt 42', 'key|Exact key|42 / 7', 'cabinet|Live record|B'],
    ['Copy events for slower reports', 'cabinet|Live table|New events', 'folder|Daily export|Nov 27 file', 'archive|Report store|Day folders'],
    ['Analysts read the separate copy', 'archive|Report store|30 files', 'funnel|Monthly scan|Group by exam', 'bars|Exam A|120 attempts']
  ],
  security: [
    ['Sign-in issues a temporary pass', 'person|Ada|Signs in', 'shield|Identity check|Passed', 'badge|Pass issued|User Ada'],
    ['The front desk checks the digital pass', 'badge|Ada’s pass|Exam app', 'search|Check pass|Issuer + time', 'check|Valid now|User Ada'],
    ['Only the owner can change this attempt', 'badge|User Ada|Request 42', 'key|Owner of 42?|Ada', 'door|Access allowed|Save B'],
    ['The program gets its own limited key', 'chip|Save program|Needs to write', 'key|Service role|Answers only', 'cabinet|Answer table|Write B'],
    ['Both candidates can prove identity', 'people|Ada and Jo|Signed in', 'badge|Two passes|Ada / Jo', 'folder|Attempt 42|Owner Ada'],
    ['Knowing the number does not grant access', 'badge|Jo’s pass|Request 42', 'search|Check owner|Jo ≠ Ada', 'lock|Access denied|No write'],
    ['Protect the allowed save on its path', 'badge|Ada’s pass|Owner matches', 'lock|Encrypted link|Send answer B', 'cabinet|Stored safely|Encrypted']
  ],
  infra: [
    ['Write down the desired queue settings', 'queue|Score queue|Keep tickets', 'pencil|Describe it|4 days', 'sheet|Config file|Keep 4 days'],
    ['Compare the drawing with the real queue', 'sheet|Desired|4 days', 'balance|Real queue|2 days', 'receipt|Plan|2 → 4 days'],
    ['Review the proposed change', 'receipt|Proposed|2 → 4 days', 'search|Check impact|No deletion', 'check|Reviewed|Ready to apply'],
    ['Apply the setting to the actual queue', 'sheet|Approved plan|4 days', 'gear|Provider|Updates queue', 'queue|Live queue|Keeps 4 days'],
    ['A console edit changes the live setting', 'sheet|Config file|4 days', 'hand|Manual edit|Set 2 days', 'queue|Live queue|2 days'],
    ['A fresh plan reveals the difference', 'queue|Live queue|2 days', 'balance|Compare file|4 days', 'receipt|Drift found|2 → 4 days'],
    ['Restore the reviewed setting', 'receipt|Decision|Keep 4 days', 'check|Review + apply|Update queue', 'queue|Live queue|4 days']
  ],
  delivery: [
    ['A proposed change is checked', 'code|Code change|Version 2', 'check|Run tests|12 passed', 'sheet|Review|Ready to merge'],
    ['Seal the tested version into an image', 'code|Program v2|+ libraries', 'parcel|Build image|Pack together', 'tag|Fingerprint|Digest 9ac…'],
    ['Start copies of the same image', 'parcel|Image v2|Digest 9ac…', 'gear|Kubernetes|Requests 3', 'workers|Running copies|3 Pods'],
    ['Send traffic only to ready copies', 'people|New visitors|3 requests', 'sign|Ready check|2 of 3 ready', 'workers|Serve traffic|Ready pair'],
    ['A short task fits a single invocation', 'ticket|New answer|One event', 'chip|Lambda|Run handler', 'receipt|Task ends|Score saved'],
    ['A long-running service needs ongoing capacity', 'queue|Steady traffic|All day', 'gear|Kubernetes|Keeps 3 Pods', 'workers|Service|3 workers'],
    ['The team owns more operating decisions', 'workers|Pod restarts|1 of 3', 'gear|Reschedule|Check capacity', 'check|Restore target|3 healthy']
  ],
  reliability: [
    ['Measure what the candidate experiences', 'people|1,000 attempts|Pressed Save', 'check|999 saves|Succeeded', 'gauge|Success rate|99.9%'],
    ['Translate a target into a failure allowance', 'bars|100,000 saves|In the window', 'target|Goal|99.9% succeed', 'ticket|Allowance|100 failures'],
    ['Trace one slow save across services', 'screen|Save took|900 ms', 'search|Trace calls|DB = 800 ms', 'clock|Largest delay|Database'],
    ['Check whether recovery helped users', 'pulse|New release|Errors rising', 'undo|Restore|Prior version', 'gauge|Check again|Saves recover'],
    ['A fast receipt hides the slow score', 'receipt|API receipt|100 ms', 'clock|Score ready|5 min later', 'gauge|User wait|About 5 min'],
    ['Find where the waiting time collects', 'queue|Oldest ticket|4 min old', 'workers|Workers|Retry writes', 'funnel|Database|At capacity'],
    ['Relieve the bottleneck and remeasure', 'funnel|Write limit|6 per second', 'gear|Raise capacity|If supported', 'clock|Observe|Queue age falls']
  ],
  data: [
    ['Keep a copy of what arrived', 'ticket|Event E1|Attempt 42', 'letter|Ingest|Copy the row', 'archive|Raw archive|E1 retained'],
    ['Keep malformed records apart', 'sheets|Two rows|E1 · E2', 'funnel|Check ID|E2 missing ID', 'folder|Valid pile|E1 continues'],
    ['Count an event once even after a retry', 'sheets|Three rows|E1 · E1 · E3', 'funnel|Compare IDs|Drop copy', 'sheets|Two rows|E1 · E3'],
    ['Turn clean rows into a count', 'sheets|Exam A|42 · 43', 'funnel|Group + count|Distinct IDs', 'bars|Exam A total|2 attempts'],
    ['Identify the incomplete day', 'archive|Raw files|Mon · Tue', 'stop|Tuesday run|Failed midway', 'folder|Redo scope|Tuesday'],
    ['Rebuild the day from its original input', 'archive|Tuesday raw|E1 · E1 · E3', 'funnel|Keep one each|E1 · E3', 'folder|New Tue file|2 clean rows'],
    ['Check first, then replace the old result', 'folder|Staged Tue|2 clean rows', 'balance|Check count|Expected 2', 'check|Publish once|Tuesday = 2']
  ],
  spark: [
    ['Divide a file among three workers', 'archive|Input file|12 records', 'sign|Split work|3 partitions', 'workers|Three piles|4 · 4 · 4'],
    ['Each worker keeps relevant rows locally', 'folder|Local pile|A · B · A · B', 'funnel|Keep exam A|Filter', 'sheets|Remaining|A · A'],
    ['Group matching labels on the same worker', 'sheets|Two workers|AB / BA', 'shuffle|Move by key|A left, B right', 'workers|New piles|AA / BB'],
    ['Save each group’s result', 'workers|Group totals|A = 2, B = 2', 'pencil|Write files|One per group', 'archive|Saved totals|A:2 / B:2'],
    ['One popular key creates an oversized pile', 'sheets|12 exam rows|10 A, 1 B, 1 C', 'shuffle|Group by exam|Move keys', 'workers|Work left|10 · 1 · 1'],
    ['Adding an idle worker leaves the big pile', 'workers|Four workers|Same keys', 'clock|Three finish|One still busy', 'folder|Slow pile|10 A rows'],
    ['Combine partial counts before the shuffle', 'workers|Local A counts|4 + 3 + 3', 'funnel|Merge counts|3 small rows', 'bars|Exam A total|10']
  ],
  ml: [
    ['Keep later days aside for a fair test', 'calendar|Past days|Mon–Sun', 'scissors|Split by time|After Friday', 'folder|Test set|Sat + Sun'],
    ['Use earlier examples to fit a model', 'sheets|Training data|Mon–Fri', 'gear|Fit pattern|Support volume', 'trend|Forecast|12 requests'],
    ['Compare a prediction with what occurred', 'trend|Prediction|12 requests', 'balance|Actual count|10 requests', 'gauge|Absolute error|2 requests'],
    ['Use the chosen version and track real outcomes', 'tag|Model v2|Approved', 'people|Predict for|New day', 'pulse|Observe later|Actual count'],
    ['Keep tomorrow’s outcome out of training', 'calendar|Friday model|Predict Sat', 'scissors|Time cutoff|Train to Fri', 'lock|Saturday truth|Held back'],
    ['Try the candidate on a small share', 'people|100 requests|Arrive', 'sign|Small rollout|5 to v2', 'gauge|Compare v2|Errors + cost'],
    ['Keep a way back if real results worsen', 'pulse|Live error|Above limit', 'undo|Route to v1|Prior model', 'gauge|Recheck|Real results']
  ],
  rag: [
    ['Save a passage together with its source', 'book|Handbook|Page 8', 'scissors|Split passage|Break policy', 'folder|Index entry|Text + p.8'],
    ['Find evidence before drafting an answer', 'bubble|Question|Break length?', 'search|Find passage|Break policy', 'book|Page 8|10 minutes'],
    ['Compose an answer from the passage', 'book|Evidence|10 minutes', 'chip|Model drafts|Use passage', 'bubble|Answer|10 min [p.8]'],
    ['Verify the claim against the actual page', 'bubble|Claim|10 minutes', 'balance|Read page 8|10 minutes', 'check|Supported|Citation fits'],
    ['First inspect the evidence the model saw', 'bubble|Wrong reply|20 minutes', 'search|Inspect source|Which page?', 'book|Retrieved|Page 3'],
    ['Repair retrieval when the needed page is missing', 'book|Current rule|On page 8', 'gear|Fix index|Add page 8', 'search|Retrieve again|Page 8 found'],
    ['If the passage is right, check the answer', 'book|Page 8|10 minutes', 'balance|Draft says|20 minutes', 'stop|Unsupported|Revise answer']
  ]
};

// Each pictogram names the physical object or operation shown in the diagram.
const sceneSymbols = {
 code:'M8 6l-6 6 6 6m8-12 6 6-6 6m-3-15-3 18',parcel:'M2 7l10-5 10 5-10 5z M2 7v11l10 5 10-5V7 M12 12v11',screen:'M2 4h20v14H2z M8 21h8m-4-3v3', person:'M9 6a3 3 0 1 0 6 0 3 3 0 1 0-6 0 M4 21v-3a8 8 0 0 1 16 0v3z',
 people:'M7 5a3 3 0 1 0 6 0 3 3 0 1 0-6 0 M2 21v-3a7 7 0 0 1 14 0v3z M16 4a3 3 0 0 1 0 6m2 3q5 1 5 8',
 ticket:'M2 5h20v5a2 2 0 0 0 0 4v5H2v-5a2 2 0 0 0 0-4z M15 7v2m0 2v2m0 2v2',
 sign:'M11 2v20 M3 4h15l4 4-4 4H3z', workers:'M2 6h8v10H2z M14 6h8v10h-8z M4 20h4m8 0h4',stop:'M7 2h10l5 5v10l-5 5H7l-5-5V7z M8 12h8',badge:'M4 5h16v16H4z M10 2h4v5h-4z M8 12h8m-8 4h5',
 door:'M4 21V3h16v18 M7 21V6l10-2v17z M14 13h1',pencil:'M3 17 16 4l4 4L7 21l-5 1z M14 6l4 4',balance:'M12 3v18m-6 0h12 M3 7h18 M5 7l-4 8h8z M19 7l-4 8h8z',calendar:'M3 5h18v16H3z M3 10h18M7 2v5m10-5v5',undo:'M10 4 3 10l7 6 M4 10h10q7 0 7 9',
 hand:'M2 17h4l5-4h5q3 0 2 2l-4 2h4l4-3q3 1 0 4l-6 4H8z',shield:'M12 2l9 4v6q-1 6-9 10-8-4-9-10V6z M7 12l3 3 6-7',link:'M9 15l6-6m-5-3 2-2a5 5 0 0 1 7 7l-2 2m-3 5-2 2a5 5 0 0 1-7-7l2-2',scissors:'M3 17a3 3 0 1 0 6 0 3 3 0 1 0-6 0 M14 18a3 3 0 1 0 6 0 3 3 0 1 0-6 0 M7 15 20 2m-4 13L4 2'
};
const symbolAlias={letter:'message',chip:'gear',cabinet:'database',receipt:'page',queue:'layers',archive:'folder',bars:'chart',sheets:'layers',sheet:'page',search:'lens',lock:'key',shuffle:'split',trend:'chart',gauge:'chart',pulse:'chart',bubble:'message',funnel:'filter',tag:'page',box:'layers',monitor:'chart',stamp:'check',target:'lens',branch:'split',flag:'page',alarm:'clock'};
function framePicture(icon,label){
 const sym=sceneSymbols[icon]||symbolPaths[symbolAlias[icon]||icon]||symbolPaths[conceptSymbol(label,'page')];
 return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+sym+'" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
}
function sceneFrame(id,frame){
 const [caption,...items]=teachingFrames[id][frame];
 return '<figure class="flowFigure" data-frame="'+id+':'+frame+'"><figcaption>'+htmlEscape(caption)+'</figcaption><ol class="frameStrip">'+items.map((item,i)=>{
   const [icon,title,value]=item.split('|');
   return '<li><button class="sceneIcon tone'+i+'" data-node="'+i+'" aria-label="Inspect '+htmlEscape(title)+'">'+framePicture(icon,title)+'</button><b>'+htmlEscape(title)+'</b><small>'+htmlEscape(value)+'</small></li>';
 }).join('')+'</ol><output class="nodeReadout" aria-live="polite"></output></figure>';
}
function flowScene(id,step){return sceneFrame(id,step);}
function answerScene(id,step){return sceneFrame(id,step+4);}

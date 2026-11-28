// Each interview question can be rehearsed as three observable decisions.
const answerGuides = {
  cloud: [
    ['Watch the rush', 'At the exam deadline, many people press Save together. Each message asks a small program to check and store one answer.'],
    ['Open more workrooms', 'Lambda can run several copies of that program at once. Starting a fresh workspace takes time, and the number running together has a limit.'],
    ['Check the filing desk', 'Every copy still sends its answer to the database. Measure how quickly the database accepts writes before promising that everyone will see Saved immediately.']
  ],
  events: [
    ['Save the score', 'A worker picks up a scoring ticket and records the result under its submission ID. Then its computer stops before it can tell the queue it finished.'],
    ['See the ticket again', 'When the waiting time expires, the queue makes the same ticket available. A second worker sees the same submission ID.'],
    ['Keep one result', 'Make the ID check and score write a single indivisible operation. The second worker can see that the score already exists and finish the ticket safely. Investigate tickets that keep returning.']
  ],
  storage: [
    ['Name the lookup', 'During the exam, the screen needs one answer for one attempt. Give that record a key the app already knows.'],
    ['Protect the live answer', 'DynamoDB can find a record by its key and save an edit only if the expected version still matches. If many related tables must be combined, consider a relational database.'],
    ['Report from a copy', 'Export submission events into files grouped by date. The monthly report reads those files while the live database keeps serving candidates.']
  ],
  security: [
    ['Check the pass', 'A signed-in candidate presents a token. Its validated subject tells the app who is asking for the answer.'],
    ['Compare the owner', 'Read who owns the requested attempt and compare that identity with the candidate. Only a matching candidate with permission can perform this action.'],
    ['Protect the whole trip', 'Give the program only the access it needs. Encrypt the message on its journey and the record in storage. The ownership check still decides who can open it.']
  ],
  infra: [
    ['Notice the mismatch', 'The saved drawing calls for one setting, but someone has changed the real queue by hand. That gap is drift.'],
    ['Decide which is intended', 'Read a fresh Terraform plan and ask why the setting changed. If the change is useful, update the drawing. If it was accidental, keep the original setting in the drawing.'],
    ['Review before applying', 'Read what the new plan would change in the live system. Once reviewed, apply it and check that the real queue now matches the drawing.']
  ],
  delivery: [
    ['Ask how long it runs', 'An answer check starts when a message arrives, does one short job and finishes. A service that listens for work all day has a different shape.'],
    ['Choose its workspace', 'A short handler can fit Lambda. Kubernetes can keep copies of packaged, long-running programs in place and give them particular resource settings.'],
    ['Count the upkeep', 'With Kubernetes the team must operate the cluster and its workloads. Decide whether the extra controls solve a real need before taking on that work.']
  ],
  reliability: [
    ['Time the real wait', 'Start a timer when a candidate submits. Stop it when the score becomes visible. A quick receipt measures only the first part.'],
    ['Find the slow stage', 'Check how old the oldest waiting ticket is, whether workers report errors and whether the database is asking writers to slow down.'],
    ['Test the repair', 'Add workers if the work is piling up before idle storage. If the database is already full, improve that stage first. Then time another submission all the way to its score.']
  ],
  data: [
    ['Recover the originals', 'Keep a copy of each incoming event with its stable ID. Find the date whose report stopped halfway.'],
    ['Rebuild that date', 'Match incoming rows by ID, or prepare a complete replacement for that date and swap it in at once. A repeated run should reach the same result.'],
    ['Check before sharing', 'Compare the number of different IDs with the originals. Check the newest timestamp too, so a plausible count cannot hide missing recent records.']
  ],
  spark: [
    ['Look at each pile', 'Split the records among workers and time their tasks. The whole job waits for the last worker to finish.'],
    ['Spot the crowded key', 'A group-by sends matching keys together. A very popular exam can create one huge pile, even while other workers finish early.'],
    ['Combine small totals', 'For a count, each worker can first count its own rows for that exam. Send the smaller partial totals to be added together and measure the change.']
  ],
  ml: [
    ['Check the test', 'Use later dates the model never saw during learning. Make sure no input contains information that would only arrive after a prediction.'],
    ['Try a small release', 'Compare the new forecast with a simple guess. Inspect busy and quiet days separately, then serve a small share of real predictions and measure time and cost.'],
    ['Wait for reality', 'When real counts arrive, compare them with the predictions. Keep the previous version ready so the team can switch back if quality drops.']
  ],
  rag: [
    ['Open the evidence', 'Look at the exact passages the assistant received. Check that the current handbook actually contains the rule being claimed.'],
    ['Find where it went wrong', 'If the right page was missing, review how pages were indexed and selected. If it was present, compare the generated answer with its words.'],
    ['Check the repair', 'Ask the same question again and open its citation. Also ask something the handbook never covers. A good answer to that second question acknowledges the missing evidence.']
  ]
};

// These are small fixed scenarios. Numbers describe the example on screen.
const experiments = {
  cloud: {
    question: 'Six saves arrive together. Each takes one second, and storage can accept all six. How many finish in the first second?',
    choices: [
      {label:'Run one workspace',before:'6 saves waiting',after:'1 saved · 5 waiting',why:'One workspace handles one of these requests at a time. The others wait their turn in this example.'},
      {label:'Run three workspaces',before:'6 saves waiting',after:'3 saved · 3 waiting',why:'Three ready workspaces can each handle one save during the same second. Storage has enough room for all three writes.'}
    ]
  },
  events: {
    question: 'Submission 42 already earned one score. Its ticket arrives again after a crash. What gets recorded?',
    choices: [
      {label:'Add a fresh row',before:'1 saved score for 42',after:'2 rows for 42',why:'The second delivery looks like new work to a program that simply adds another row each time.'},
      {label:'Save once per ID',before:'1 saved score for 42',after:'1 row for 42',why:'The database allows only one score for this submission ID. The repeated ticket can finish without creating a second score.'}
    ]
  },
  storage: {
    question: 'You need January’s totals. Twelve equally sized files hold one month each. Which files must the example report read?',
    choices: [
      {label:'Scan all months',before:'12 monthly files',after:'12 files read',why:'All records are read before the report discards the other eleven months.'},
      {label:'Select January first',before:'12 monthly files',after:'1 file read',why:'The month appears in the file location. Selecting January before reading lets the report skip the other files.'}
    ]
  },
  security: {
    question: 'Attempt 42 belongs to Mia. Both Mia and Leo have valid sign-in passes. Who may read this attempt?',
    choices: [
      {label:'Open as Mia',before:'Pass says Mia · owner Mia',after:'Answer shown',why:'The verified pass identifies Mia and she owns this attempt. The read is allowed under this example’s owner-only rule.'},
      {label:'Open as Leo',before:'Pass says Leo · owner Mia',after:'Access denied',why:'Leo is signed in, but the stored owner is Mia. Knowing the attempt number does not give him permission.'}
    ]
  },
  infra: {
    question: 'The drawing says tickets should be kept for four days. Someone changed the live queue to seven. Which setting should the team keep?',
    choices: [
      {label:'Keep seven days',before:'Drawing 4 · live 7',after:'Drawing 7 · live 7',why:'Record seven days in the reviewed configuration. A fresh plan can then confirm the live queue already has that value.'},
      {label:'Restore four days',before:'Drawing 4 · live 7',after:'Drawing 4 · live 4',why:'The team reviews a plan to change the live setting back to four days and applies it. Before shortening retention it checks the impact on older tickets.'}
    ]
  },
  delivery: {
    question: 'Three copies of a service run version 1. Your team wants to try version 2. How many copies get the new code first?',
    choices: [
      {label:'Try one copy',before:'3 copies on version 1',after:'1 on v2 · 2 on v1',why:'A small first release gives the team time to observe errors while two healthy older copies remain available.'},
      {label:'Switch every copy',before:'3 copies on version 1',after:'3 on v2 · 0 on v1',why:'The whole service gets the change immediately. A defect in version 2 can now affect all three copies.'}
    ]
  },
  reliability: {
    question: 'The receipt arrives two seconds after submission. The score appears at the two-minute mark. Where do you stop the timer?',
    choices: [
      {label:'At the receipt',before:'Timer starts at submission',after:'2 seconds',why:'This measures the wait for confirmation. The candidate still has 118 seconds left to wait for the score.'},
      {label:'At the score',before:'Timer starts at submission',after:'120 seconds',why:'This includes acceptance, waiting for a worker, scoring and showing the result. It measures the full delay the candidate experiences.'}
    ]
  },
  data: {
    question: 'An interrupted run saved A and B. You rerun the original batch A, B and C. How many rows end up in the report?',
    choices: [
      {label:'Append every row',before:'A · B',after:'A · B · A · B · C',why:'Appending adds all three rows to the two already saved. Counting these rows would report five events.'},
      {label:'Merge by ID',before:'A · B',after:'A · B · C',why:'A and B match existing IDs. C is the only new ID, so the report finishes with three different events.'}
    ]
  },
  spark: {
    question: 'Three workers each hold four rows for exam A. You only need the total count. What should they send to the final counter?',
    choices: [
      {label:'Send every row',before:'4 + 4 + 4 rows',after:'12 records to combine',why:'The final counter receives twelve individual records and counts them to produce twelve.'},
      {label:'Send local counts',before:'4 + 4 + 4 rows',after:'3 numbers to combine',why:'Each worker sends the number four. The final counter adds three numbers to get the same total of twelve.'}
    ]
  },
  ml: {
    question: 'A forecast made on Monday predicts 24 tickets for Tuesday. Which information can you use when judging its accuracy?',
    choices: [
      {label:'Before Tuesday ends',before:'Forecast 24 · actual unknown',after:'Error still unknown',why:'The forecast is available, but the final count has not arrived. You can already measure response time and cost.'},
      {label:'After Tuesday ends',before:'Forecast 24 · actual 30',after:'Absolute error 6',why:'Thirty tickets actually arrived. The forecast missed by six. Repeating this check across many days gives a better picture of quality.'}
    ]
  },
  rag: {
    question: 'The question is “When does registration close?” Which passage does the assistant receive?',
    choices: [
      {label:'Registration page',before:'Handbook p. 8: closes at 5 pm',after:'“5 pm” · page 8',why:'The passage contains the requested deadline. A reader can check the answer against that page.'},
      {label:'Room list only',before:'Handbook p. 2: exam rooms',after:'Deadline unknown',why:'A room list gives no closing time. The assistant should request the registration page or explain that the evidence is missing.'}
    ]
  }
};

// The last three fields show an input, an operation and a visible result.
registerTerms(`
data|Data engineering|data engineer|Building reliable ways to collect, clean and deliver information that other people or programs can use.|Exam activity|Tidy and deliver|Daily report
data|Data pipeline|data pipelines,pipeline,pipelines|A series of repeatable steps that takes records from a source to a useful destination.|Raw receipts|Clean and count|Daily total
data|ETL||Extract, transform, load. Take data from its source, clean it, then put the prepared result into its destination.|Take receipts|Tidy dates|Load clean rows
data|ELT||Extract, load, transform. Copy raw records into their destination first, then clean and organize them there.|Take receipts|Load raw rows|Tidy in place
data|Extract|extraction|Read or copy data out of the place where it was first collected.|Exam app|Copy submissions|Raw events
data|Ingest|ingestion|Bring incoming records into a system that will store or process them.|New events|Receive records|Input table
data|Transform|transforms,transformation,transformations|Change the shape or contents of data so it can answer a question.|Nov 3 and 11/03|Standardize dates|Same date format
data|Load data|loading,load|Put records into the place where they will be stored or analyzed.|Clean records|Write rows|Report table
data|Data validation|validate,validates,validating|Check whether data follows expected rules before using it.|Missing exam ID|Check required fields|Flag the row
data|Data type|types|A rule describing what kind of value a field holds and which operations make sense on it.|Score is 82|Expect a number|Can average it
data|Field|fields,column,columns|One named part of a record. A score column holds the scores across many rows.|Exam record|Read score field|82
data|Row|rows,record,records|The set of field values describing one item in a table, such as one attempt.|Attempt 42|Group its fields|One table row
data|Table|tables|A collection of records arranged as rows with named columns.|Three attempts|Align same fields|Three rows
data|Raw data|raw input,raw events,raw records,raw submissions|The original information kept before cleaning or combining it. Keeping it lets you repeat a calculation.|Original events|Save a copy|Replay later
data|Timestamp|timestamps|A recorded date and time attached to an event.|Answer arrives|Read the clock|09:32:14 UTC
data|Data quarantine|quarantine,malformed rows|A separate holding area for records that failed a check, so they can be examined and repaired.|Bad date|Set row aside|Inspect later
data|Data freshness|freshness|How up to date the available data is compared with the time or event you care about.|Latest row 09:00|Compare at 09:10|10 minutes behind
data|Parsing|parse|Reading text or another format according to rules and turning it into values a program can use.|Text: 2026-11-27|Read date format|Usable date
data|Deduplication|deduplicate,deduplicated,deduplicating,duplicate,duplicates|Detect repeated copies of the same item and keep one according to a chosen rule.|IDs A A B|Keep one per ID|IDs A B
data|Stable identifier|stable IDs,stable ID|A label that stays the same each time you see the same item. It lets a repeated delivery be recognized.|Attempt 42|Receive it twice|Still ID 42
data|SQL|Structured Query Language|A language for describing the result you want from tables, such as the count of submissions in each exam.|Attempt table|Ask for totals|Rows per exam
data|SELECT||The SQL clause that chooses which values or calculations appear in the result.|Many columns|SELECT exam_id|Exam IDs
data|FROM||The SQL clause that names the table or other source of rows for a query.|Several tables|FROM submissions|Submission rows
data|WHERE||The SQL clause that keeps only rows matching a condition.|Draft and sent|WHERE sent|Sent rows
data|GROUP BY|group-by,group by,grouping|Collect matching rows into groups so you can calculate a separate result for each group.|A A B|Group by exam|A: two / B: one
data|COUNT(*)|count all rows|A SQL calculation that counts every row in a group, including repeated rows.|A A B|Count every row|3 rows
data|COUNT(DISTINCT attempt_id)|COUNT(DISTINCT),COUNT DISTINCT,distinct counts|Count each different nonempty attempt ID once. Multiple rows for the same attempt add one to this count.|42 42 57|Count unique IDs|2 attempts
data|DISTINCT||A SQL instruction that keeps different values or combinations of values in the result.|A A B|Keep distinct|A B
data|Aggregation|aggregate,aggregating,pre-aggregation|Combine many values into a smaller summary, such as a count, total or average. Pre-aggregation does this early so later steps have less to move.|Scores 4 and 8|Take average|6
data|SQL MERGE|merge by stable IDs,merge|Match incoming records with existing ones using a key and apply rules for updates or inserts.|ID 42 revised|Match existing 42|One updated row
data|Task orchestrator|orchestrator,orchestration|A program that coordinates jobs, starts each when its prerequisites are ready and records success or failure.|Clean then report|Wait for clean job|Run report
data|Airflow|Apache Airflow|A tool that schedules and tracks related jobs. For example, it can start a report after the cleanup task finishes.|Daily schedule|Run dependent tasks|Report ready
data|Backfill|backfills|Run a job for an earlier period to fill in missing data or recalculate a result.|Tuesday missing|Run Tuesday again|Week complete
data|Synthetic data|synthetic submissions|Artificially created records used to test or demonstrate a system without needing real people's records.|Invent three IDs|Generate attempts|Practice dataset
spark|Distributed processing|distributed computing|Share a computation across multiple computers and combine their results.|Large file|Divide the work|Combined result
spark|Parallel execution|in parallel,simultaneously|Work on more than one task at the same time. When tasks depend on each other, some work must still wait.|Three piles|Three people sort|Piles sorted
spark|Apache Spark|Spark|A system that coordinates many small pieces of a data calculation across available computing resources.|Exam files|Schedule tasks|Grouped totals
spark|PySpark||The Python interface to Apache Spark. You write a data calculation in Python and Spark arranges its execution.|Python group-by|Spark plans tasks|Exam totals
spark|Python||A programming language used to give computers instructions, such as cleaning dates or starting a cloud task.|Dates in text|Run Python code|Clean dates
spark|Dataset|datasets|A collection of related examples or records used together for analysis or learning.|Week of attempts|Gather examples|One dataset
spark|Partition|partitions,partitioned files,partition sizes,partitioning strategy,partitioned,partitioning|A piece of a larger dataset. Splitting by day or distributing rows by key allows work on smaller pieces.|Week of records|Split by date|Seven pieces
spark|Executor|executors|A Spark process that performs assigned tasks and can keep data for later tasks.|One partition|Run a task|Partial result
spark|Driver|Spark driver|The program that builds the Spark work plan, distributes tasks and coordinates their progress.|Group-by request|Schedule executors|Collect progress
spark|DataFrame|DataFrames|A named-column view of data that lets you describe operations such as filtering and grouping.|Exam rows|Name the columns|Sortable table
spark|Filter|filters,filtering|Keep only items that meet a chosen condition, such as attempts from one day.|Mon Tue Tue|Keep Tuesday|Two rows
spark|Lazy evaluation|lazy|Spark can record proposed changes without running them immediately. A request for actual output triggers the work.|Describe a filter|Hold the plan|Write triggers work
spark|Spark action|an action|A request such as counting or writing output that makes Spark execute the necessary parts of a plan.|Pending plan|Request a count|Tasks run
spark|Shuffle|redistributes|Move data between workers so related items meet where the next calculation needs them.|A and B mixed|Move matching keys|All A together
spark|Data skew|skewed key,skew,heavily repeated key|An uneven distribution of data that leaves one task much larger or slower than others.|Keys A A A A B|Split by key|One big pile
spark|Bottleneck|bottlenecks|The slow part of a process that limits how quickly the whole job can finish.|Three fast tasks|Wait on one task|Job finishes late
spark|File layout|compact output files|How records are split and arranged in files. Many tiny files can add overhead, while grouping related records can make later reads cheaper.|Many tiny files|Combine by day|Fewer files to open
spark|Task duration|task durations|How long an individual piece of work takes from start to finish. Comparing durations can reveal an oversized task.|Tasks start|Measure elapsed time|2s / 2s / 40s
ml|Artificial intelligence|AI|A broad family of computer techniques for tasks such as predicting, recognizing patterns or generating language.|User question|Process information|Suggested answer
ml|Machine learning|ML|Training a program on examples so it learns a useful pattern for new cases.|Past daily counts|Fit a pattern|Predict tomorrow
ml|Model|models,candidate model|A learned rule a computer uses to turn inputs into predictions or generated content.|Monday history|Apply learned rule|Expected requests
ml|Prediction|predictions,predict,forecast,forecasting|A model's estimate for something whose true result is unknown at prediction time.|Weekly pattern|Estimate tomorrow|24 requests
ml|MLOps|machine learning operations|The practices for reliably training, evaluating, releasing and monitoring models as data and conditions change.|Candidate model|Test and release|Monitor outcomes
ml|Training|train,trains|Use example data to adjust a model so its outputs are more useful for the task.|Past counts|Adjust model|Learned pattern
ml|Training run|training runs|One execution of a training procedure using particular data, code and settings.|Fixed data version|Run training once|One model version
ml|Parameter|parameters,internal values|A value that controls a calculation. Learned parameters change during training. Experiment settings are also recorded so runs can be compared.|Starting values|Fit examples|Updated values
ml|Baseline|baselines,weekly baseline|A simple reference method that a more complicated model should be compared against.|Last Monday: 20|Reuse that count|Baseline guess: 20
ml|Held-out data|held-out dates,held-out days,held-out evaluation set,held-out,held out|Examples left out of training so they can test whether a model works on data it has not learned from.|Earlier and later days|Train on earlier days|Test on later days
ml|Data leakage|leakage|When training or testing uses information that would be unavailable at real prediction time, making scores look too good.|Future totals included|Model sees tomorrow|Misleading score
ml|Evaluation|evaluate,evaluating|Compare an output with a known answer or a clear criterion to measure how well it works.|Guess 24 / actual 20|Measure difference|Error of 4
ml|Mean absolute error|MAE|The average size of prediction mistakes, ignoring which direction each error went. It stays in the same units as the prediction.|Errors −2 and +4|Average sizes 2 and 4|MAE of 3
ml|MLflow||A collection of tools for tracking experiments and working with model versions so a team can compare or reproduce runs.|Run A and run B|Log settings and scores|Compare models
ml|Experiment tracking|experiment,experiments|Recording the data, settings, code and scores used in each trial so its results can be compared or repeated.|Two training runs|Record their settings|Reproducible trials
ml|Dataset version|dataset versions|An identifiable snapshot of the examples used in a run. Saving it lets you repeat a comparison with the same inputs.|Friday data|Freeze snapshot v3|Repeat with v3
ml|Model registry|register a chosen version,register a version|A catalog that records model versions and related information so teams know what can be deployed or restored.|Successful training run|Register version 5|Deploy named version
ml|Model serving|serving,serve|Make a trained model available to receive new inputs and return predictions.|New request|Run model v5|Predicted count
ml|Serving cost||The resources consumed when a deployed model makes predictions, often measured as money per request or per period.|1,000 requests|Measure resources|Cost per request
ml|SageMaker|Amazon SageMaker|Amazon's managed tools for preparing, training and serving machine learning models on AWS.|Training script|Run managed training|Deploy a model
ml|Vertex AI||Google Cloud's managed tools for training, evaluating and serving machine learning models.|Training dataset|Train on Google Cloud|Prediction service
ml|Data drift||A change in the incoming data compared with the data seen before. It is a signal to check whether the model still works well.|Training: quiet weeks|New traffic surges|Input pattern changed
ml|Prediction quality|offline score,scores better offline|How closely a model's outputs satisfy the task. Offline testing measures this using saved examples before release.|Known outcomes|Compare predictions|Error score
ml|Label|labels|A known outcome used to teach or check a model. Some labels arrive after the prediction has already been made.|Predict Tuesday|Tuesday ends|Actual count: 31
ml|Segment|segments|A meaningful subset of examples. Checking groups separately can reveal mistakes hidden by an overall average.|All requests|Split by language|Compare each group
ml|Retraining|retrain|Training another version of a model, often with new data or updated settings.|New month of examples|Train again|New model version
ml|Scorecard||A small set of checks used to compare candidates consistently across quality, speed or cost.|Two candidate models|Compare same checks|Informed choice
rag|Large language model|LLM,LLMs,large language models|A model trained on language that generates text a piece at a time using the text it has already been given.|First words|Predict next piece|Longer sentence
rag|Language tokens|tokens,text token,text tokens|The small pieces of text a language model processes. A token can be a word, part of a word or punctuation.|Handbook sentence|Split into pieces|Model input units
rag|Context|model context|The information currently supplied to a language model, including the question and any retrieved passages.|Question plus page 8|Read together|Informed answer
rag|Retrieval-augmented generation|RAG,retrieval augmented generation|Answer a question by first finding relevant source material and then giving that material to a text-generating model.|Exam rule question|Find handbook page|Answer with evidence
rag|Retrieval|retrieve,retrieved,retrieving|Find stored information that is relevant to a query and return it for use in an answer.|Question on breaks|Search handbook|Relevant passage
rag|Index|indexing,indexed|A lookup structure prepared in advance so information can be found more efficiently later, like a book's index.|Handbook passages|Record lookup entries|Searchable collection
rag|Passage|passages,excerpts,source passages|A small section of source material that can be found and shown as evidence for an answer.|Whole handbook|Split at headings|Rules on breaks
rag|Metadata|access metadata|Extra information describing an item. A passage can carry its page number, version and who may read it.|Handbook paragraph|Attach page and rights|Traceable passage
rag|Embedding|embeddings|A list of numbers representing properties of an item. A search system can compare these numbers to find related passages.|Question text|Encode as numbers|Vector for search
rag|Vector|vectors|An ordered list of numbers. For search, the numbers can represent language in a form computers can compare.|Word or passage|Encode meaning|List of numbers
rag|Similarity search|vector searches,vector search|Find entries with nearby numerical representations. Similar meaning can match even when the exact words differ.|“Rest period”|Compare embeddings|Passage on breaks
rag|Keyword search|keyword,keywords|Find passages by matching words or related text forms in the query against the stored text.|“calculator”|Match the word|Calculator rule
rag|Hybrid search||Combine results from word matching and numerical similarity so both exact names and related meanings can help retrieval.|Rule number + phrase|Blend two searches|Ranked passages
rag|Generation|generate,generates,generated text|Produce new text one piece at a time using the available input.|Question and evidence|Generate words|Draft answer
rag|Grounding|grounded answer,grounded answers,grounded questions|Tying an answer to supplied evidence so its claims can be checked against a source.|Rule on page 8|Use that evidence|Supported statement
rag|Citation|citations,citation accuracy|A pointer from a claim to the source that should support it, such as a handbook page and paragraph.|Answer claim|Attach page 8|Reader can check
rag|Abstain|abstention|Decline to give a substantive answer when the available evidence is insufficient.|No matching rule|Recognize missing support|Say “insufficient evidence”
rag|Fine-tuning|fine tuning|Continue training an existing model on selected examples to change how it behaves.|Existing model|Train on examples|Adjusted model
rag|Model weights|weights|The learned numerical values inside a model that influence how it transforms inputs into outputs.|Input numbers|Apply learned values|Predicted output
rag|Untrusted input||Content that may be wrong or try to mislead the system. Retrieved text should be treated as evidence to examine.|Imported handbook page|Check origin and claims|Use verified evidence
rag|Test set|test cases,unanswerable questions|Examples reserved for checking how a system performs, including cases where the right behavior is to say the evidence is missing.|Known test questions|Run the assistant|Compare expected answers
`);

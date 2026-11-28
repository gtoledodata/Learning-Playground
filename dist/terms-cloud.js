registerTerms(`
cloud|Cloud computing|cloud,cloud services|Using computing resources over a network when you need them. The provider looks after the physical equipment.|Exam website|Rent capacity|Run online
cloud|Cloud infrastructure|infrastructure|The underlying computers, storage and networks an online service uses.|App code|Connect resources|Working app
cloud|AWS|Amazon Web Services|Amazon Web Services rents computing tools online. One tool runs your code, another stores your answers.|Exam app|Choose tools|Run and store
cloud|Compute|computing power|The capacity to carry out instructions. A computer uses it when checking an answer or calculating a score.|Answer B|Run instructions|Score calculated
cloud|Network|networks|Connected devices and links that carry messages between computers.|Your laptop|Send message|Exam server
cloud|Region|regions,regional availability|A geographical area where a cloud provider operates infrastructure. Choosing a nearby region can shorten the trip a request takes.|São Paulo user|Choose region|Nearby service
cloud|Availability Zone|Availability Zones|A separate location within a cloud region. Placing copies in different zones can help a service keep running if one location fails.|Two copies|Separate zones|One survives
cloud|Client|clients|A program that asks another program for a service. Here the browser is the client asking for a saved answer.|Your browser|Ask for answer|Reply arrives
cloud|Browser|browsers|The app on your device that opens a website, shows its pages and sends your actions to its server.|Click Save|Send answer B|Show Saved
cloud|Server|servers|A computer or program that receives requests and sends results back.|Question arrives|Find answer|Reply
cloud|HTTP|Hypertext Transfer Protocol|The shared rules a browser and a server use to exchange requests and responses.|Browser asks|Follow rules|Server replies
cloud|HTTPS|Hypertext Transfer Protocol Secure,HTTPS request|HTTP carried over an encrypted connection. Your browser can verify the site's identity and send the answer privately in transit.|Answer B|Protect connection|Server reads B
cloud|HTTP request|request,requests|A message asking a server to do something. A request says which action to take and which item it concerns.|Press Save|Send PUT|Server receives
cloud|HTTP response|response,responses|The server's reply to a request. It includes a status code and may carry data back.|Read question 7|Find B|Return 200 and B
cloud|HTTP status code|status code,status codes,response code|A three-digit number in a server's reply. Its first digit identifies a family of results, such as success or a client error.|Server finishes|Choose result|Send status
cloud|200 OK|HTTP 200,200 status|The server reports that this request succeeded. In this exam example, the app waits for the database to save B before replying 200 OK.|B stored|Send 200 OK|Show Saved
cloud|HTTP method|method,methods|The action requested by the client. GET asks to read an item and PUT asks to store the supplied version at its address.|Question 7|Choose PUT|Store answer
cloud|GET||An HTTP method that asks to read the item at a given address. In the example it returns the saved answer.|Question 7|GET|Read B
cloud|PUT||An HTTP method that creates or replaces the item at a specified address with the version you send.|Question 7|PUT answer B|Saved B
cloud|URL path|path,HTTP path|The part of a web address after the site name that identifies a resource. Here it points to question 7 in attempt 42.|Attempt 42|Answers / 7|Question 7
cloud|Request body|body,payload|The data sent inside a request. Saving sends the chosen answer, while reading this answer needs no body.|Choose B|Pack answer|Send B
cloud|JSON||A text format for structured information. A field name and its value let programs agree on what a piece of data means.|Answer field|Value B|Read as data
cloud|API|application programming interface,APIs|An agreed set of ways one program can ask another to do something. The exam app knows how to ask for a saved answer.|Exam app|Ask for Q7|Receive B
cloud|Endpoint|endpoints|A specific interface where an application accepts a request, such as the address for saving one answer.|PUT and path|Match endpoint|Run save code
cloud|API Gateway|gateway,Amazon API Gateway|An AWS service that receives incoming API requests and sends them to the program responsible for each action and address.|PUT question 7|Match route|Call save code
cloud|Route|routes,matching route|A rule connecting a request's action and address pattern to the code that handles it.|PUT /answers/7|Match save rule|Run handler
cloud|Lambda|AWS Lambda|An AWS service that runs a piece of your code when a request or event arrives. Your team writes the instructions and AWS provides the computer to run them.|Answer arrives|Run save code|Answer stored
cloud|Function|functions|A named piece of code that performs a job when called. It can receive information and return a result.|Answer B|Check answer|Valid
cloud|Handler|event handler,Python handler|The entry point a service calls to start running your code for an incoming request or event.|Event arrives|Call handler|Process event
cloud|Execution environment|function environment,workspace|The workspace where a function runs, including memory, language tools and libraries. A later call may reuse it.|Invocation arrives|Prepare workspace|Code runs
cloud|Runtime|language runtime,runtimes|The software that runs code written in a particular language, such as Python.|Python code|Python runtime|Instructions run
cloud|Library|libraries|Reusable code packaged to do a task. Your program calls it instead of implementing the whole task itself.|Need AWS access|Call library|Send request
cloud|Memory||Temporary working space a program uses while it runs. A saved exam answer belongs in durable storage.|Read answer|Hold while checking|Write to storage
cloud|SDK|AWS SDK,software development kit,SDKs|A toolkit that helps code work with another system. An AWS SDK gives a program ready-made ways to call AWS services.|Save operation|SDK builds call|AWS receives
cloud|boto3|Boto 3|The AWS SDK for Python. A Python program can call it to ask an AWS service to read or store data.|Python function|Call boto3|Write item
cloud|Serverless compute|serverless computing,serverless|A way to run code while the provider manages the underlying servers. You still decide what the code does and how it handles failures.|Your code|Provider runs it|Result returned
cloud|Concurrency limit|concurrency limits,concurrency|Concurrency is how much work runs at the same time. A limit caps simultaneous work, so a sudden crowd of calls may need to wait or retry.|100 calls arrive|Limit 10 active|Others wait or retry
cloud|Cold start|cold-start latency,cold starts|The extra time a first call may spend waiting while a new function workspace starts up.|First call|Start workspace|Run function
cloud|Scaling|scales,scale,scalability|Changing the resources available to match the amount of work. More function capacity can also increase pressure on the database.|Exam rush|Add capacity|More saves at once
cloud|Write capacity|database write capacity|How much data a database can accept over a period of time. Once incoming writes exceed that capacity, requests may slow or fail.|120 writes arrive|Room for 100|20 need handling
cloud|Dependency|dependencies|Something a component relies on. The save function depends on its database being able to accept a write.|Save function|Needs database|Wait for write
cloud|Azure Functions||Microsoft Azure's service for running functions in response to events or requests.|New message|Run function|Send result
cloud|Cloud Run functions|Google Cloud Run functions|A Google Cloud service for running functions in response to incoming requests or events.|File arrives|Run function|File processed
cloud|Microsoft Azure|Azure|Microsoft's cloud platform. It provides online computing, storage and other services for running applications.|App needs storage|Choose Azure service|Store files
cloud|Google Cloud|GCP,Google Cloud Platform|Google's cloud platform. It supplies computing, storage and data tools that applications can use online.|App needs compute|Choose service|Run code
events|Event-driven architecture|event-driven systems,event-driven|A design in which one component records or announces something that happened and others react to it.|Exam submitted|Send event|Start scoring
events|Event|events,outgoing event|A record of something that happened. An exam-submitted event can carry the attempt ID and the time of submission.|Exam finished|Create event|Notify scorer
events|Message|messages,scoring message|A unit of information passed from one program to another, such as an instruction to score a particular submission.|Attempt 42|Score ticket|Worker receives
events|Queue|queues,queue model|A waiting area for messages. Work can arrive faster than workers can finish it without making each caller wait for completion.|Three tickets|Hold until ready|Worker takes one
events|Consumer|consumers,worker,workers,scoring worker|A program that receives and acts on work. A scoring worker reads a ticket and calculates a result.|Score ticket|Read answers|Store score
events|Asynchronous processing|asynchronously,asynchronous,in the background|Work can finish after the original caller gets a receipt. The candidate sees Submitted while the scorer is still busy.|Submit exam|Return receipt|Score later
events|Outbox|transactional outbox|A stored list of messages waiting to be sent. Saving the exam and its ticket together leaves a recoverable record of what must happen next.|Attempt and ticket|Save together|Send ticket later
events|Transaction|transactions|A group of operations that succeed or fail together. This prevents an exam from being saved without its promised scoring ticket.|Two writes|Commit together|Both saved
events|Atomic operation|atomically,atomic|A change that takes effect as one unit. If it fails halfway, the system does not keep a partial change.|Score and ID|Save as one|Both or neither
events|Relay|publishes,publish|A component that picks up a stored outgoing message and forwards it to its destination.|Outbox ticket|Forward ticket|Queue receives
events|Retry|retries,retrying|Another attempt after an operation failed or its result was uncertain. It can repeat work that already completed.|Reply lost|Try again|Same ticket arrives
events|Event ID|event IDs,submission ID,stable ID,stable IDs|A label used to recognize a particular event or submission across attempts. Retrying the same event uses the same label.|Ticket E17|Retry E17|Recognize repeat
events|Amazon SQS|SQS,SQS queue,Amazon Simple Queue Service,AWS SQS|Amazon Simple Queue Service holds messages for workers. It helps a service absorb a burst of work and process it at its own pace.|Exam tickets|Queue in SQS|Worker receives
events|Visibility timeout|visibility timeouts|After a worker receives a queued message, it is temporarily hidden. If the worker fails to finish and remove it in time, it can become visible again.|Take ticket|Hide briefly|Reappear if unfinished
events|Acknowledgment|acknowledge,acknowledging,acknowledgement,acknowledging the message|A signal that a message was processed. With SQS, a worker deletes the message after saving the result.|Save score|Delete message|Ticket cleared
events|Dead-letter queue|dead-letter messages,dead-letter queue,DLQ|A separate queue for messages that repeatedly could not be processed. A team can inspect, fix and retry them.|Repeated failure|Set ticket aside|Inspect cause
events|Idempotency|idempotent,idempotently|An operation can be repeated with the same input and still have the same intended effect. Reprocessing ticket 42 leaves one recorded score.|Ticket 42 twice|Check saved ID|One score
events|Queue age|oldest queued message|How long a waiting message has been in a queue. The age of the oldest waiting ticket helps show whether scoring is falling behind.|Ticket at 9:00|Check at 9:05|Age 5 minutes
events|Backlog|backlogs|Work that arrived and still awaits processing. A growing backlog can delay scores even if new submissions receive fast receipts.|50 tickets|10 processed|40 waiting
events|Replay|replaying,redrive|Sending previously stored events through processing again, often after fixing an error.|Fix scorer|Resend ticket|Rebuild score
events|Amazon SNS|SNS,Simple Notification Service|Amazon Simple Notification Service distributes a published message to subscribed destinations. One announcement can reach separate scoring and notification queues.|Exam submitted|Publish once|Two subscribers
events|Fan-out|fans one publication out,fans out|Sending a copy of one message to several destinations that can work independently.|One exam event|Make copies|Two queues
events|Subscriber|subscribers,subscription|A destination registered to receive messages from a topic, such as a notification queue listening for submissions.|Register queue|Publish event|Queue gets copy
events|EventBridge|Amazon EventBridge|An AWS service that routes events by checking them against rules. A matching rule sends the event to its selected destination.|Exam submitted|Match event rule|Start scorer
events|Step Functions|AWS Step Functions|An AWS service for coordinating steps in a workflow. It can wait, retry a failed step or choose which step comes next.|Submission|Score then check|Publish result
events|Workflow|workflows,multi-step workflow|A sequence of related tasks that accomplish a goal. A workflow can decide what to do next based on a result.|Score exam|Check threshold|Choose next step
events|Branch|branches|A choice between different next steps. An incomplete score can lead to manual review while a complete score can be published.|Score ready?|Choose path|Publish or review
events|REST|RESTful APIs,RESTful API|An approach to designing web APIs around addressable resources, such as answers. Clients use standard HTTP actions to read or change them.|Answer address|GET|Read answer
events|GraphQL|GraphQL API|An API query language in which the client specifies the fields it needs. The server responds with the requested data.|Ask name and score|Resolve fields|Two fields back
events|AppSync|AWS AppSync|An AWS service that can run a GraphQL API and connect requests to data sources.|Ask for score|AppSync reads data|Score returned
storage|Database|databases,managed database|An organized store of records that programs can read and change. In a managed database the provider handles part of the upkeep.|Answer B|Store by ID|Read later
storage|Record|records,live records|A stored set of related facts about one thing, such as one candidate's attempt.|Attempt ID 42|Attach score 8|One record
storage|Field|fields|One named piece of information in a record, such as the answer or attempt ID.|Attempt record|Read score field|8 points
storage|Identifier|ID,IDs,attempt ID,attempt-ID|A label that distinguishes one particular item from other items. Attempt 42 and attempt 43 can have separate answers to the same question.|Question 7|Pick attempt 42|Right answer
storage|Access pattern|access patterns|A recurring way an app needs to find or change data. List the questions people actually ask before choosing storage.|Find one attempt|Look up by ID|Single record
storage|Query|queries,hot queries|A request for information from a data store. A hot query is one requested frequently.|Which exams ended?|Ask database|List of exams
storage|Key|keys,keyed access,record key|A value used to locate an item. An exam app can combine the attempt number and question number to identify one answer.|42 and 7|Find matching key|Answer B
storage|Key-value database|key-value store|A store that retrieves a value using its identifying key, much like opening the locker with the matching number.|Key 42/7|Open matching item|Answer B
storage|DynamoDB|Amazon DynamoDB|An AWS database for key-value and document data. A program can look up one answer directly by its identifying key.|Attempt 42/7|Lookup by key|Answer B
storage|Conditional write|conditional writes|A write that succeeds only when a stated test passes. The scorer can save a score only if that attempt has no score yet.|Attempt 42|Score missing?|Save once
storage|Durable storage|durable write,durability,durable|Storage designed to retain a successful write across interruptions. The answer can still be read after the function that saved it stops.|Save B|Function stops|Read B later
storage|Lookup|lookups|Finding a particular item, usually by a known key, instead of examining every record.|ID 42|Find its entry|Attempt 42
storage|Scan|scans,analytical scans|Reading through many records to find or summarize data. More data read generally means more work.|Year of scores|Read many rows|Yearly average
storage|Relational database|relational databases|A database organized into tables with rows and columns. Related tables can be connected through matching identifiers.|Attempts table|Match student ID|Student name
storage|Join|joins|An operation that combines rows from different tables using a relationship, such as a shared student ID.|Score row 42|Match student 42|Score with name
storage|Constraint|relational constraints,constraints|A rule the database enforces, such as requiring every answer to refer to an existing exam.|New answer|Check exam exists|Accept or reject
storage|Aurora|Amazon Aurora|An AWS-managed relational database compatible with MySQL or PostgreSQL. Use familiar table queries to connect related records.|Exam rows|Join class data|Class results
storage|Amazon RDS|RDS,Relational Database Service|An AWS service that manages relational database engines and handles tasks such as backups for your configured database.|Choose engine|Create database|Store tables
storage|PostgreSQL|Postgres|A relational database system that supports SQL queries, joins and transactions.|Two tables|Join by ID|Combined rows
storage|Document database|document-shaped records,document data|A database that stores records as documents with named fields, which can include nested data.|Exam document|Nest answers|Read one attempt
storage|DocumentDB|Amazon DocumentDB|An AWS-managed document database with MongoDB compatibility. An attempt can be stored as a document containing its answers.|Attempt document|Save fields|Find document
storage|Object storage|object store,object archive,object-store,objects|A store for whole items such as files. Each object has a name called a key, plus its content and related information.|Score export|Give file a key|Retrieve file
storage|Amazon S3|S3,Simple Storage Service|Amazon Simple Storage Service holds objects such as documents, photos and exports. Programs use a key to find each object in a named bucket.|Scores file|Upload to bucket|Read by key
storage|Azure Blob Storage||Microsoft Azure's object store for files and other data. An analytics app can upload a report and retrieve it later.|Report file|Store blob|Download report
storage|Google Cloud Storage||Google Cloud's object store. Files can be kept in named buckets and retrieved by their object names.|Choose bucket|Upload file|Fetch object
storage|Export|exports,exporting|A copy of data written in a format another system or person can use.|Exam records|Write file|Report input
storage|Analytics|analytical,analysis|Using data to answer questions about patterns, counts or trends. An exam report can summarize thousands of individual attempts.|Saved attempts|Group and count|Completion rate
storage|Data catalog|catalog,catalogs|A directory describing available datasets, their locations and their columns so tools can find and interpret them.|New exam files|Describe columns|Searchable table
storage|AWS Glue|Glue|An AWS service for preparing data and cataloging datasets for other tools. A team can register exam files and their column meanings.|Score files|Catalog columns|Queryable dataset
storage|Amazon Athena|Athena|An AWS service for running SQL queries over data such as files in S3. A query can count submissions without moving them into a separate database first.|Dated files|Query with SQL|Daily count
storage|Data warehouse|warehouse,warehouses|A database designed to analyze large amounts of data. Teams use it for reports that summarize many records at once.|Many exams|Analyze history|Monthly report
storage|Amazon Redshift|Redshift|An AWS data warehouse designed for analytical queries across large datasets.|Years of results|Group by exam|Trend report
storage|BigQuery|Google BigQuery|Google Cloud's managed analytics warehouse. Analysts can use SQL to group, count or compare large datasets.|Exam history|Count by day|Daily totals
storage|Cache|caches|A fast place to keep a copy of data that is likely to be requested again. A copied score may need updating when the original changes.|First lookup|Keep fast copy|Faster reread
storage|Redis||A fast data store often used as a cache. An app can keep a recently requested result there under a key.|Recently read score|Cache by key|Quick repeat read
storage|Stale data|stale|A previously valid copy that has fallen behind a change to the original.|Score was 7|Original becomes 8|Copy still says 7
storage|Cache invalidation|invalidation|Removing or marking an old cached copy so a later request can obtain the updated value.|Score changed|Remove old copy|Fetch latest
storage|Cassandra|Apache Cassandra|A distributed wide-column database. A team chooses keys and table layouts around the reads its application needs.|Exam ID|Choose partition|Find grouped rows
storage|Wide-column database|wide-column|A store that organizes related rows around a partition key, with columns within rows. It suits predictable reads of related data together.|Exam key|Locate its partition|Read its rows
security|Identity|identities|The identity of a person or service is who the system recognizes it as, such as candidate 42 or the scoring program.|Sign-in details|Identify account|Candidate 42
security|Authentication|sign in,sign-in|Checking who someone is, for example by verifying their sign-in. This gives the system an identity to use in later permission checks.|Show credentials|Verify identity|Signed in
security|Authorization|permission,permissions,permission checks|Checking whether an identified person or program may perform a particular action on a particular item.|Candidate 42|Owns attempt?|Allow or deny
security|Access token|time-limited token,validated token,verify token|A digital pass presented to a service. The receiving service checks it before relying on the identity or permissions it represents.|Sign in|Receive pass|Present to API
security|Issuer||The trusted authority that issued a digital token. The service checks whether the pass came from an authority it accepts.|Token arrives|Check issuer|Trusted source?
security|Audience||The service a token is intended for. A pass meant for a different service should fail the audience check.|Exam pass|Check destination|Exam API accepts
security|Expiry|expired,expires|The time after which a digital pass is no longer accepted. Expiry limits how long the same pass can be used.|Pass ends at noon|Check time|Renew or proceed
security|Subject of a token|subject of the validated token,token subject|The person or service a token identifies. The exam app can compare this identifier with the owner of an attempt.|Token says 42|Compare owner|Permit own attempt
security|Ownership check|check ownership|A check that a particular resource belongs to the person trying to act on it. Knowing an attempt ID does not prove ownership.|Candidate 7|Owner is 42|Deny change
security|Resource|resources|A thing a service can act on, such as one exam record or file. Permissions can be scoped to specific resources.|Save request|Name exam item|Check access
security|IAM|AWS IAM,Identity and Access Management|AWS Identity and Access Management controls which identities can perform which actions on AWS resources.|Scoring service|Check rules|Write score?
security|IAM role|service role,function role,roles|A set of permissions an authorized person or program can temporarily assume. A Lambda function can use a role to write scores.|Function starts|Assume role|Write permitted item
security|IAM policy|policies,policy document|Rules describing which AWS actions may be performed on which resources and under which conditions.|Write request|Evaluate rules|Allow or deny
security|Least privilege|narrowly scoped permissions|Giving a person or program only the access its job requires. A score reader needs to read scores and can be denied deletion rights.|Score reader|Grant read only|Delete denied
security|Secrets Manager|AWS Secrets Manager|An AWS service for storing and retrieving sensitive values such as database passwords, with controlled access.|App needs password|Request secret|Use credential
security|Secret|secrets,application secrets|A confidential value used by an application, such as a password or private API key. Access to this value must be controlled.|Database password|Store securely|Authorized app reads
security|TLS|Transport Layer Security|A protocol that protects data traveling between two endpoints and can verify the peer's identity. HTTPS uses TLS.|Answer leaves|Encrypt in transit|Server decrypts
security|Encryption|encrypted connection,encrypt|Converting readable information into a protected form that someone with the correct key can turn back into the original.|Plain answer B|Encrypt with key|Protected data
security|Data in transit|in transit|Data while it moves between systems, such as an answer sent over the network from a browser to a server.|Browser sends|Cross network|Server receives
security|Encryption at rest|at rest|Protecting stored data with encryption. Authorized software can recover the readable data using appropriate key access.|Stored answer|Protect bytes|Read with key
security|CloudTrail|AWS CloudTrail|An AWS service that records supported account activity. Teams can use its records to see which identity made a change and when.|Change made|Record caller|Inspect history
security|Audit event|audit events,application audit events|A record of an important action, including who did what and when. The exam app can record that a candidate finalized an attempt.|Submit exam|Record actor and time|Audit history
security|Retention period||The length of time a system keeps data such as audit records before applying its disposal or archive rules.|Audit record|Keep for set time|Archive or remove
security|Access matrix||A table showing which roles can perform which actions. It can reveal an unsafe permission before the app is released.|Role and action|Check table cell|Allowed or denied
`);

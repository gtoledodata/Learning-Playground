registerTerms(`
infra|Infrastructure|cloud infrastructure|The computers, networks and storage an app relies on. Saving an answer uses all three.|Answer leaves laptop|Network reaches computer|Storage keeps answer
infra|Infrastructure as code|IaC|Describe the resources an app needs in files. A tool can read the same description to create or update the setup.|File asks for queue|Tool reads file|Queue exists
infra|Terraform||A tool that reads your description of the setup, shows what would change and can make those changes when you approve them.|Want two workers|Preview one addition|Create second worker
infra|Desired state|desired infrastructure,declared setting|A description of what you want to exist. A tool can compare the description with what is actually running.|File says three copies|Count two copies|One copy missing
infra|Resource declaration|declaration,declare|A written instruction describing one piece of infrastructure and the settings it should have.|Need a queue|Write name and settings|Tool can build it
infra|Configuration|configuration files|Settings that control how a program or resource behaves, such as how long a queue keeps a message.|Keep for one day|Change setting|Keep for four days
infra|Terraform provider|providers,provider|An adapter that translates Terraform’s instructions into requests a particular platform understands.|Terraform wants queue|AWS provider translates|AWS receives request
infra|Terraform state|environment state,production state,state,state file,sensitive state|Terraform’s record of which item in your files corresponds to which real resource. It can contain sensitive values.|Queue in your file|Look up recorded ID|Find real queue
infra|Resource address|resource addresses|The name Terraform uses to find a resource inside its configuration. Renaming it can require moving the old state association to the new name.|Old address inbox|Record address move|Same queue tracked
infra|Terraform plan|fresh plan,reviewed plan,infrastructure plan,plan|A preview of the changes Terraform proposes after comparing your description and the resources it knows about.|File asks for two|Find one worker|Preview one addition
infra|Terraform apply|applying changes,apply|The operation that performs proposed infrastructure changes through the provider. Review the plan before running it.|Reviewed worker addition|Send create request|Second worker exists
infra|State locking|locking|A supported storage system can let only one Terraform operation change the same state at a time.|Two editors arrive|First holds lock|Second waits
infra|Remote state storage|remote storage|A shared location where a team keeps Terraform’s record of managed resources, protected with access controls.|Engineer A saves state|Shared store holds it|Engineer B reads it
infra|Infrastructure drift|drift,manual change|An actual resource changes separately from the settings in your infrastructure files. A fresh comparison reveals the difference.|File says one day|Console sets four|Mismatch discovered
infra|Cloud console|console|The provider’s website for viewing and editing cloud resources. Changes made there can diverge from your files.|Open queue settings|Edit retention|Live setting changes
infra|Development environment|development state,development|A separate setup where engineers can try changes before exposing them to real users.|Try a new setting|Run a practice save|Find problems early
infra|Production environment|production|The setup serving real users. A change here affects the application that candidates actually use.|Candidate presses Save|Live service runs|Real answer stored
infra|CloudFormation|AWS CloudFormation|An AWS tool that reads a description of related resources and creates or updates them together.|Template lists resources|AWS runs update|Stack matches template
infra|Infrastructure template|templates,template|A reusable written specification for resources and settings. Different inputs can yield separate copies of the same design.|One exam blueprint|Choose test settings|Test setup created
infra|CloudFormation stack|AWS stacks,stacks,stack|A named collection of related AWS resources managed together through CloudFormation.|Queue plus table|Group in exam stack|Update together
infra|AWS CDK|CDK,Cloud Development Kit|A toolkit that turns infrastructure described in a programming language into a template CloudFormation can use.|Describe queue in code|Generate template|AWS builds queue
infra|Cloud provisioning|provisioning,provisions|Making infrastructure available for use, such as creating a queue before an app starts sending messages.|Need a queue|Create and configure|Ready for messages
delivery|DevOps||A way of working in which people who build software and people who run it share responsibility for testing, releasing and improving it.|Team ships a change|Watch real saves|Use feedback to fix
delivery|Continuous integration|CI|An automated practice of combining code changes frequently and running checks so problems show up early.|Propose a change|Run checks together|Get pass or fail
delivery|Continuous delivery|CD|Keeping a tested version ready for release. A team can choose when to put it in front of users.|Tests pass|Keep ready version|Team releases it
delivery|CI/CD|CI/CD pipeline,CI/CD pipelines|A chain of automated checks and release steps that takes a proposed code change toward a working release.|Change code|Test and package|Ready to release
delivery|Release pipeline|deployment pipeline|The ordered process for moving a code change through checks, packaging and release.|New scoring code|Check and package|Serve new version
delivery|Automation|automated|Having software repeat a defined task when a condition is met. Each new code change can trigger the same checks.|Change arrives|Checks start themselves|Result recorded
delivery|Git|version control|A system for recording versions of files and combining changes from different contributors.|Edit scoring code|Save named revision|Compare with earlier
delivery|GitHub||A service that hosts Git projects and provides tools to review changes and run checks together.|Publish project|Team reviews edit|Merge approved edit
delivery|Commit|code revision,revision|A recorded snapshot of changes in Git with an identifier you can use to find it again.|Edit two files|Record snapshot|Find that version
delivery|Pull request|pull requests|A proposal to merge one set of code changes into another version. It gives the team a place to review and test the changes.|New scoring rule|Teammate reviews|Approve or revise
delivery|Code review|reviews the code,review code|A second person inspects a proposed change to catch problems and understand why the change is needed.|Read proposed change|Question edge case|Improve before merge
delivery|Automated test|automated tests|A repeatable check run by software. It feeds an example into code and compares the result with the expected result.|Answer key says B|Run score for B|Expect one point
delivery|Unit test|unit tests|A small automated check that exercises one piece of code in isolation, such as a function that scores one answer.|One scoring function|Give correct answer|Expect one point
delivery|Integration test|integration tests,integration checks|A check that separate parts work together, such as an endpoint writing to a test database.|Send test answer|App writes record|Verify saved record
delivery|GitHub Actions||GitHub’s automation tool. A workflow can start tests when someone opens a pull request and report the result on that change.|Pull request opens|Run test workflow|Show pass or fail
delivery|GitLab CI|GitLab CI/CD|GitLab’s automation tool for running jobs such as tests and builds when project code changes.|Push to GitLab|Run build job|Store its output
delivery|Jenkins||An automation server that follows jobs you configure, such as fetching code, testing it and building a release.|Code update arrives|Jenkins runs jobs|Release built
delivery|Dependency|dependencies|Something a program relies on to work. It might be a library packaged with the program or another service called while it runs.|Scorer needs library|Include correct version|Scorer can start
delivery|Software build|build image|Turning source code and supporting files into a runnable package that can be tested and delivered.|Code and libraries|Assemble package|Runnable version
delivery|Docker||Tools for building container images and running containers. They let a team package an app and its dependencies together.|Code and recipe|Build image|Start container
delivery|Container image|container images|A packaged set of files containing a program and what it needs to run. Multiple containers can start from the same image.|Code plus libraries|Pack one image|Launch matching copies
delivery|Container|containers,containerized,containerize,containerized service|A running, isolated instance of a packaged program. An image supplies its files and the runtime starts it.|Stored image|Start a copy|Worker runs
delivery|Runtime|runtimes,custom runtimes,language runtime|The software that starts and executes a program. Python code, for example, needs an interpreter that understands it.|Python instructions|Interpreter runs them|Answer scored
delivery|Artifact|tested artifact|An output saved by a build, such as a container image that can be tested and later deployed.|Build the program|Save its image|Reuse exact package
delivery|Image digest|digest|A content-based identifier for an image. It lets you select the exact image that passed testing even if a human-readable tag is reassigned.|Test image A|Record its digest|Deploy image A
delivery|Image tag|tag|A readable label attached to an image version. The same label may later point to a newer image.|Build image A|Name it latest|Label points to A
delivery|Immutable release|immutable|A release whose packaged contents do not change. A fix creates a new version that can be tested separately.|Release version 1|Fix scoring rule|Build version 2
delivery|Kubernetes|K8s|A system that runs containerized programs across computers. You tell it how many copies you need and it works to keep that many running.|Ask for three copies|One copy stops|Replacement starts
delivery|Kubernetes Deployment|Deployments|A Kubernetes object that manages copies of an application and controls how those copies move to a new version.|Declare three copies|Change image version|Replace copies gradually
delivery|Replica|replicas|One of several copies of the same running workload. Extra copies can share requests and replace unavailable capacity.|Two worker copies|One is busy|Other handles job
delivery|Pod|Pods|The smallest group Kubernetes places on a computer. It contains one or more containers that run together and share networking.|Worker container|Place it in Pod|Schedule Pod on node
delivery|Node|nodes|A computer in a Kubernetes cluster that can run Pods assigned to it.|Waiting Pod|Choose computer|Pod starts there
delivery|Kubernetes Service|a Service|A stable way to reach a changing set of Pods. Clients use one address while Kubernetes tracks the eligible Pods behind it.|Use service address|Choose ready Pod|Request reaches app
delivery|Cluster|clusters|A set of computers managed together to run workloads. Kubernetes can move or replace work across available machines.|Group computers|Assign workloads|Apps share machines
delivery|Workload|workloads|A program or job that a computing system runs, such as a scoring worker that waits for incoming tasks.|Scoring program|Give it a worker|Process exam jobs
delivery|Container orchestration|orchestration|Coordinating where containers run, how many copies there are and what to do when a copy stops.|Three copies requested|Place and monitor|Replace stopped copy
delivery|Resource controls|resource limits|Settings for how much computing power or memory a workload may request or use.|Worker needs memory|Assign a limit|Bound its usage
delivery|Manifest|manifests|A file describing what Kubernetes should run, such as an image version and the number of copies.|Write three copies|Submit manifest|Cluster targets three
delivery|Argo CD|ArgoCD|A tool that compares a Kubernetes cluster against its desired setup stored in Git and can bring the cluster into agreement.|Git asks for v2|Compare live v1|Deploy desired v2
delivery|Reconciliation|reconcile|A repeated comparison of what should exist with what is running, followed by actions that close the gap.|Need three Pods|Find only two|Start missing Pod
delivery|Readiness check|readiness checks,readiness probe|A check of whether an application copy can accept traffic now. An unready copy is left out of normal service routing.|New Pod starts|Check readiness|Send traffic when ready
delivery|Deployment|deploy,deployed,deploying|Placing a program version in an environment so it can run there. A team may turn on user access separately.|Tested package|Install in environment|New version running
delivery|Release|releases|Making a version or feature available to its intended users.|Version ready|Enable for candidates|New behavior visible
delivery|Rollout|rolling release|Gradually putting a new version into use, often by replacing some old copies at a time while observing results.|All copies v1|One copy gets v2|Expand if healthy
delivery|Rollback|rolling back,rollback version|Returning to a previously working version or configuration if a change causes problems.|New version fails|Restore earlier version|Check saves recover
delivery|Database schema|schema|The structure of a database, including which fields exist and what values they can hold.|Answer table|Define score field|Rows follow structure
delivery|Database migration|additive database migration,migrations|A planned change to the structure or contents of a database. Adding an optional field can let old and new app versions coexist.|Old answer rows|Add optional field|Both versions work
delivery|Acceptance criteria||Specific conditions the team uses to decide whether a change meets the agreed user need.|Need saved drafts|Define expected behavior|Check against it
delivery|Product owner||The person accountable for prioritizing a product team’s work and clarifying which outcomes matter most.|Several requests|Choose priority|Agree sprint goal
delivery|Sprint|sprints|A fixed-length period in which a team works toward a goal and inspects the outcome.|Choose a goal|Build and test|Review result together
reliability|Site reliability engineering|SRE,site reliability|Keeping services dependable by using measurements, software and automation to handle real operating problems.|Measure user saves|Spot failure pattern|Improve the service
reliability|Service-level indicator|SLI,service level indicator,user-facing indicator|A measurement of what users actually experience, such as the fraction of valid attempts that save successfully.|Count 999 saved|Divide by 1,000 tries|99.9% success
reliability|Service-level objective|SLO,SLOs,service level objectives,service level objective,success objective|A target for an indicator over a defined period, such as successful saves in a month.|Count monthly saves|Target 99.9%|Compare actual result
reliability|Service-level agreement|SLA,service level agreement|A commitment to a customer that defines the promised service level and the consequences if it is missed.|Agree availability|Measure actual service|Apply agreed terms
reliability|Error budget|budget burn,burns the budget|The amount of failure a reliability target permits in its measurement window. Failures consume that allowance.|100 failures allowed|30 have occurred|70 remain
reliability|Latency|response time,end-to-end latency,API latency|Elapsed time between a defined start and finish. API latency ends at the response, while time to score may include waiting in a queue.|Press Save|Wait 150 ms|Receipt appears
reliability|Error rate|error rates|The fraction of measured attempts that fail during a defined time period.|1,000 attempts|Count 10 failures|1% error rate
reliability|Success rate||The fraction of measured attempts that succeed during a defined time period.|1,000 attempts|Count 990 saves|99% succeed
reliability|Metric|metrics,operational metrics|A numerical measurement collected over time, such as the number of failures per minute.|Each minute passes|Count failed saves|Plot the numbers
reliability|Log|logs,logging|A time-stamped record describing something a program did or observed. A log entry can explain why one request failed.|One save fails|Record time and reason|Inspect that event
reliability|Trace|traces,tracing|A record of one request’s journey through several components, showing where time was spent.|Request enters app|Follow its calls|Find slow database
reliability|Observability|diagnostic signals|Using evidence from a running system to understand why it behaves as it does. Metrics, logs and traces answer different questions.|Scores arrive late|Inspect signals together|Find slow worker
reliability|Monitoring|monitor,monitoring tools|Repeatedly checking measurements so a team can see how a service behaves and notice changes.|Check each minute|Track save failures|Notice sudden spike
reliability|CloudWatch|Amazon CloudWatch|An AWS monitoring service where a team can collect logs and metrics, view changes over time and set alarms.|Collect queue age|Compare with limit|Notify team
reliability|AWS X-Ray|X-Ray|An AWS tracing service that shows how an individual request travels between connected components and where it slows down.|One slow save|Inspect timed calls|Find delayed write
reliability|OpenTelemetry||Open tools and conventions for recording and exporting signals such as traces, logs and metrics from programs.|Instrument save handler|Collect its timing|Send to monitoring tool
reliability|Instrumentation|instruments signals,instrument|Adding measurements to code so you can observe what it does while it runs.|Start save timer|Finish the write|Record elapsed time
reliability|Prometheus||A monitoring tool that collects and stores numerical measurements over time and lets you query them or evaluate alert rules.|App exposes counts|Collect regularly|Query failure trend
reliability|Grafana||A tool for building dashboards that show measurements from other systems, such as a chart of queue age from Prometheus.|Choose queue metric|Plot as a line|See backlog growing
reliability|Dashboard|dashboards|A single view of selected measurements, such as successful saves, waiting jobs and time to score.|Collect three signals|Draw nearby charts|Compare changes
reliability|Alert|alerts,alarm,alarms|A notification triggered by a condition the team chose, such as a queue being too old for several minutes.|Age exceeds target|Rule stays true|Notify team
reliability|Paging threshold||The condition that should interrupt an on-call person because immediate action is needed.|Failures increase|Urgent threshold met|Call on-duty engineer
reliability|Throttling|downstream throttling|A service limits how fast it accepts work. A database might defer or reject excess writes when too many arrive at once.|100 writes arrive|Limit allows 60|Others wait or retry
reliability|Backlog|queued jobs|Work that has arrived but has yet to be completed. Watching its size and age helps identify growing delays.|20 tickets arrive|12 completed|8 still waiting
reliability|Queue age|oldest queued message|How long a message has waited. The age of the oldest available message helps show how far behind processing has fallen.|Job arrives 10:00|Still waiting 10:04|Age is four minutes
reliability|Blameless review|postmortem|A review after an incident that reconstructs events and improves the system so people can avoid or recover from similar failures.|Save failures ended|Rebuild timeline|Improve release checks
reliability|Availability||How often users can actually use a service over a defined period, measured through successful requests or time available.|Check access over time|Count usable periods|Estimate availability
`);

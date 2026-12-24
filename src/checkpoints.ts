import type {NodeId} from './journey';
export type Q={q:string;a:number;o:[string,string][]};
export const routes=[
 {name:'Full trail',who:'New to GitHub, or taking the whole lesson',stops:['map','radar','test','bench','portal','door','library']},
 {name:'Tool tester',who:'You want to find and vet a tool',stops:['map','radar','test','bench']},
 {name:'Git keeper',who:'You have work to save and share',stops:['portal','door','library']}
] as {name:string;who:string;stops:NodeId[]}[];
export const labels:Record<NodeId,string>={map:'Map',radar:'Radar',test:'Test plot',bench:'Workbench',portal:'Portal',door:'Door',library:'Library',conflict:'Conflict',leak:'Leak drill',inspect:'Inspect',final:'Final hunt'};
// Two questions per checkpoint. Any miss opens the detour: a second explanation and a fresh question.
export const checkpoints:{qs:[Q,Q];detour:{title:string;text:string;q:Q}}[]=[
 {qs:[
  {q:'You need tables from a PDF as Markdown. Which search do you start with?',a:1,o:[
   ['The most-starred PDF projects','Stars show popularity. Many popular PDF tools do a different job, such as merging or viewing.'],
   ['Projects whose README mentions PDF to Markdown','Yes. You searched for the result you need, so each hit is at least aimed at your job.'],
   ['Projects updated in the last 24 hours','Recent activity is a maintenance clue. It says nothing about whether the tool does your job.']]},
  {q:'A repo has 640 stars, a clear license, official releases and documented table support. What do you know so far?',a:2,o:[
   ['It is safe to install','Nothing here has been run or reviewed yet. Good paperwork is not a safety check.'],
   ['It is too small to consider','A smaller project can fit your job better than a famous one. Star count alone cannot rule it out.'],
   ['It is worth a small test','Right. The listing earns a test. The test decides whether you keep it.']]}],
  detour:{title:'Think of hiring, not shopping',text:'You would not hire someone because they have many followers. You would write down the job, check that they claim to do it, look for a track record, then give them a small trial. A repository search works in the same order: job, claim, track record, trial.',
   q:{q:'You want to remove the background from a staged photo. What do you check first in the README?',a:0,o:[
    ['Whether it says it outputs a cut-out image','Yes. Job first. Everything else matters only if this is true.'],
    ['How many people contributed','That can hint at maintenance, but only after you know the tool does the job.'],
    ['Whether it was mentioned in a video','A mention is a lead. The README still has to match your job.']]}}},
 {qs:[
  {q:'Your radar sorts by total stars. What does the top result tell you?',a:0,o:[
   ['Which project has gathered the most stars over its life','Right. That is popularity to date, and nothing about today.'],
   ['Which project is growing fastest today','Growth needs two dated snapshots, or a page such as GitHub Trending as a lead.'],
   ['Which project was checked most recently','Star totals carry no information about review or freshness.']]},
  {q:'Which permission does a scheduled radar brief need?',a:1,o:[
   ['Install access, so it can try the best result','Then code runs while nobody is watching. Trying a tool is a separate step that you approve.'],
   ['Read access to public sources, and one place to write the brief','Yes. It searches, writes one report and stops.'],
   ['Write access to your repositories, so it can save findings','That is far more reach than a report needs. Send the brief to one approved location.']]}],
  detour:{title:'A lookout reports. A lookout does not leave the tower',text:'Give the scheduled job eyes and a notebook, but no keys. If a page it reads contains misleading text, the worst result is a bad line in a report that you will read. With install or write access, the same bad line could become an action.',
   q:{q:'The brief says “license unclear, could not verify”. What is that?',a:2,o:[
    ['A failed run that should be hidden','Hiding it would leave you with false confidence.'],
    ['A reason to let the agent install it and find out','Installing does not answer a license question, and it adds risk.'],
    ['A useful result that gives you something to check','Right. An honest gap is better than a confident guess.']]}}},
 {qs:[
  {q:'Tool A ran on a one-page brief. Tool B ran on a 60-page report. A finished first. What did you learn?',a:2,o:[
   ['Tool A is faster','The inputs were different, so the times cannot be compared.'],
   ['Tool B handles more','Perhaps, but Tool A was never given the long report.'],
   ['Very little, because the inputs were different','Yes. Same input, same checks, same time limit. Otherwise you are comparing documents.']]},
  {q:'You make a new folder and run an unknown tool in it. What can the tool reach?',a:1,o:[
   ['Only files in that folder','A folder is a label for you. It does not hold a program in.'],
   ['Whatever your user account can reach, unless something restricts it','Right. You need a restricted environment, not only a separate folder.'],
   ['Nothing until you approve each file','Ordinary programs do not ask file by file. That comes from a sandbox or a permission system.']]}],
  detour:{title:'A plot marker is not a fence',text:'Put a string around a patch of soil and you know where you planted. Rabbits ignore it. A new folder is the string. The fence is a container, a virtual machine or a sandbox with home folders, credentials and the network left outside.',
   q:{q:'Which setup is the fence?',a:0,o:[
    ['A container with one sample file and the network off','Yes. The limit is enforced whatever the tool tries to do.'],
    ['A folder named “sandbox” on your desktop','The name does nothing. The program still runs as you.'],
    ['A promise in the README that nothing is uploaded','A useful claim to test, but nothing enforces it.']]}}},
 {qs:[
  {q:'ScanLens makes scans searchable, but you needed Markdown. Where does it go?',a:1,o:[
   ['Discard. It failed the test','It failed this job. It did what it says it does, so a note may save you time later.'],
   ['Shelve, with a note about the job it does fit','Yes. No install for now, and the note stops you repeating the test.'],
   ['Keep. It might be handy','The workbench holds tools you have a use for and know how to check.']]},
  {q:'What makes a saved skill reusable by someone else?',a:0,o:[
   ['Input, output, tested version, pass check and when to stop','Right. Another person or agent can run it and tell whether it worked.'],
   ['A long prompt with every detail you can remember','Length does not help if there is no check at the end.'],
   ['Your access token, so it runs without setup','Never store credentials in a skill. Anyone who gets the file gets the key.']]}],
  detour:{title:'A recipe says when the cake is done',text:'“Bake it” is a wish. “180 °C, 25 minutes, until a skewer comes out clean” can be followed by anyone. The skewer is your pass check. A skill needs one too: four equipment rows, in order, with the right quantities.',
   q:{q:'Which line is a pass check?',a:2,o:[
    ['Convert the PDF carefully','“Carefully” cannot be checked.'],
    ['Use the newest version of the tool','That is a setup choice, and an untested version may behave differently.'],
    ['Confirm that Name badges shows 20','Yes. It is either true or false when you look.']]}}},
 {qs:[
  {q:'You edited SKILL.md but have not committed. Is the edit in Git history?',a:1,o:[
   ['Yes, Git records every save','Git records what you commit. Saving a file only changes the file on disk.'],
   ['No, it is only in your working files','Right. It joins history when you commit it.'],
   ['Yes, but only on main','The branch makes no difference. An uncommitted edit is in no commit.']]},
  {q:'A bad rule is already on a shared branch. How do you undo it?',a:0,o:[
   ['Revert it with a new commit','Yes. The mistake and the fix both stay visible, and nobody’s copy breaks.'],
   ['Force-push an older version','That rewrites history others already have and can discard their work.'],
   ['Delete the repository and start again','You would lose every good save point along with the bad one.']]}],
  detour:{title:'Correct the ledger, do not tear out the page',text:'An accountant who finds a wrong entry writes a second entry that cancels it. Tearing the page out would leave everyone else’s copy of the ledger in disagreement. A revert is the second entry. In this guide, your own checkpoint log keeps every attempt in the same way.',
   q:{q:'After you revert commit B with commit C, what does the branch history show?',a:2,o:[
    ['Only C','B is not removed. Revert adds, it does not erase.'],
    ['Neither B nor C','Both are ordinary commits in the history.'],
    ['Both B and C','Right. That is also why a revert cannot hide a leaked key.']]}}},
 {qs:[
  {q:'Laptop B cannot see your new skill. You committed it on Laptop A an hour ago. What is the likely cause?',a:2,o:[
   ['Commits take time to spread','They never spread by themselves.'],
   ['Laptop B needs a new repository','The repository is fine. The commit has not travelled yet.'],
   ['You have not pushed, or Laptop B has not pulled','Yes. A commit stays local until a push, and arrives with a pull.']]},
  {q:'A pull request passes its checks, but includes a PDF nobody asked for. What do you do?',a:1,o:[
   ['Merge. The checks are green','The checks tested what they were written to test. They did not ask why the file is there.'],
   ['Request changes and ask about the file','Right. Reading the changed files is the reviewer’s job.'],
   ['Merge, then delete the PDF later','It would stay in the history even after you delete it.']]}],
  detour:{title:'Follow one parcel',text:'Commit: you seal the parcel on your desk. Push: the courier takes it to the depot. Pull request: someone opens it and checks the contents. Merge: it goes on the shared shelf. Pull: the other office collects it. If something is missing at the far end, find the last step that happened.',
   q:{q:'The branch is pushed and the pull request is open. Laptop B pulls main. Does it get the change?',a:0,o:[
    ['No, the change is not in main yet','Right. The parcel is at the depot, waiting to be checked.'],
    ['Yes, opening the request updates main','A pull request is a proposal. Main moves when it is merged.'],
    ['Yes, a pull brings every branch into main','Pulling main brings main. Other branches stay separate.']]}}},
 {qs:[
  {q:'Where do participant forms with private details belong?',a:0,o:[
   ['In approved storage outside Git','Yes. Git keeps history and copies, which is the opposite of what these forms need.'],
   ['In the private document repo','Private limits who can open it. It does not make the material permitted there.'],
   ['In the skills archive as realistic test data','Use an invented sample. Every clone would carry the real forms.']]},
  {q:'Why keep skills in a separate repository from documents?',a:2,o:[
   ['Git cannot store both kinds of file','It can. The reason is about access.'],
   ['It makes each repository load faster','Speed is not the issue at this size.'],
   ['The audience and agent permissions can differ','Right. Someone may need the recipe without the documents it was used on.']]}],
  detour:{title:'Two rooms, two keys',text:'A recipe card can hang in a shared kitchen. The guest list stays in the office. If both are in one room, everyone who needs the recipe also gets the guest list. Separate repositories let you hand out one key at a time.',
   q:{q:'You delete a private file from a repo and commit. Who can still get it?',a:1,o:[
    ['Nobody, it is deleted','The latest version no longer has it. Earlier commits do.'],
    ['Anyone who can read the history','Yes. That is why such files should never go in.'],
    ['Only the person who added it','History is shared by everyone who has access to the repository.']]}}}
];
export type Scene={text:string;end?:'good'|'bad';name?:string;go?:[string,string,boolean?][]};
// The third value marks a choice that needs repair later.
export const story:Record<string,Scene>={
 start:{text:'Monday. A colleague has 12 scanned handouts and needs to search them for keywords by Friday. You have an agent, a laptop and a private GitHub repo. What is your first move?',go:[
  ['Ask the agent to find the best tool and install it','agent',true],['Write down the job and one check, then search','list'],['Pick the most-starred PDF tool','stars',true]]},
 agent:{text:'The agent picks a tool and starts an installer. It now asks for access to your home folder “to find the scans”. You never saw a license or a source link.',go:[
  ['Deny it, remove the install and start from the job','list'],['Allow it. The scans are in there somewhere','exposed',true]]},
 stars:{text:'The popular tool turns PDFs into Markdown. Your scans are pictures of text, so the output is empty. It is Tuesday.',go:[
  ['Run it on all 12, in case some work','wrong',true],['Write down the job, then search again','list']]},
 list:{text:'Your note says: “Input: scanned PDF. Output: PDF I can search. Check: I can find the word ‘projector’.” ScanLens matches the job and lists its license and releases. How do you try it?',go:[
  ['Run it on all 12 handouts straight away','real',true],['Trust the README and send your colleague the link','trust',true],['Scan one invented page and test that offline','test']]},
 real:{text:'Halfway through, you notice that handout 7 has a sign-in sheet with names and phone numbers. The tool is not in a restricted workspace.',go:[
  ['Stop. Make an invented page and test offline','test'],['Carry on, it is nearly done','exposed',true]]},
 trust:{text:'Your colleague replies on Wednesday: “It runs, but how do I know it worked?” You have no check to send.',go:[
  ['Test one invented page yourself, then reply','test'],['Tell them to look it over by eye','wrong',true]]},
 test:{text:'The invented page works. You can find “projector”. The room number B2 was read as 82, though. What goes in your notes?',go:[
  ['The pass, the misread and a rule to check numbers by eye','save'],['Just the pass. One character hardly matters','hidden',true]]},
 hidden:{text:'On Thursday your colleague searches for room B2 and finds nothing. They ask whether you knew.',go:[
  ['Say yes, and add the limit and a number check to the runbook','save'],['Say it must be a bad scan','wrong',true]]},
 save:{text:'The runbook has the job, version, check and known limit. Now it has to reach your colleague’s laptop. How?',go:[
  ['Commit runbook and scans straight to main','bulk',true],['Branch, commit the runbook and invented page, open a pull request','done']]},
 bulk:{text:'Handout 7, with its names and phone numbers, is now in a shared repo. Deleting the file leaves it in the history.',go:[
  ['Tell the repo owner, follow the incident process, then share only the runbook','done'],['Delete the file and say nothing','exposed',true]]},
 done:{end:'good',name:'Handoff complete',text:'Your colleague reads the changed files, merges, pulls main and runs the invented page first. It passes. They process the handouts in approved storage and check the numbers by eye. It is Friday morning.'},
 wrong:{end:'bad',name:'Friday, no result',text:'Friday arrives and the handouts still cannot be searched reliably. No one can say which files worked, because there was no check to compare against.'},
 exposed:{end:'bad',name:'Private details exposed',text:'Private details have gone somewhere they should not be. The search problem is now the smaller problem. The next step is to report it, limit access and find out what was reached.'}
};

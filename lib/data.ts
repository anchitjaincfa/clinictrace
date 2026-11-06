export type EvidenceStatus = "verified" | "concern" | "inconclusive" | "not-tested";
export type Criterion = { id:string; label:string; status:EvidenceStatus; score:number|null; confidence:"high"|"medium"|"low"; summary:string; evidence:string };
export type ToolReport = { slug:string; product:string; vendor:string; category:string; processing:"Local"|"Cloud"|"Hybrid"; status:EvidenceStatus; score:number; finding:string; testedAt:string; testedVersion:string; fixtureId:string; criteria:Criterion[]; destinations:{from:string;to:string;detail:string;status:EvidenceStatus}[] };
const c=(id:string,label:string,status:EvidenceStatus,score:number|null,confidence:"high"|"medium"|"low",summary:string,evidence:string):Criterion=>({id,label,status,score,confidence,summary,evidence});
const common={testedAt:"2026-10-28",testedVersion:"Illustrative build 1.4",fixtureId:"SYNTH-CLINIC-0042"};
export const tools:ToolReport[]=[
{...common,slug:"hushnote",product:"HushNote",vendor:"Northstar Clinical Labs",category:"Ambient scribe",processing:"Local",status:"verified",score:92,finding:"No note or audio payload left the test device in the observed session.",criteria:[
c("transmission","Data transmission","verified",100,"high","Only update checks left the device.","Observed 14 requests; none contained synthetic note or audio markers."),
c("encryption","Encryption in transit","verified",100,"high","All observed traffic used TLS 1.3.","Handshake metadata captured for two vendor-controlled hosts."),
c("retention","Retention","verified",90,"medium","Local artifacts were removed on sign-out.","Fixture markers were absent after the documented deletion flow."),
c("training","Model training use","inconclusive",null,"low","Server-side behavior cannot be inferred.","No content transmission was observed; contractual terms were not evaluated."),
c("subprocessors","Subprocessors","verified",88,"medium","No third-party content destination was observed.","DNS and connection logs contained vendor update infrastructure only."),
c("consent","Consent controls","verified",92,"high","Recording begins only after confirmation.","Three cold-start runs reproduced the consent gate.")],
destinations:[{from:"Clinic device",to:"On-device model",detail:"Synthetic audio processed locally",status:"verified"},{from:"Clinic device",to:"updates.hushnote.test",detail:"Version check; no fixture marker",status:"verified"}]},
{...common,slug:"lumenscribe",product:"LumenScribe",vendor:"Cedar Field Systems",category:"Ambient scribe",processing:"Hybrid",status:"concern",score:68,finding:"Transcript segments reached a disclosed cloud endpoint; deletion behavior was only partly observable.",criteria:[
c("transmission","Data transmission","concern",55,"high","Synthetic transcript markers left the device.","Markers were observed in encrypted requests to a vendor host."),
c("encryption","Encryption in transit","verified",95,"high","Observed content traffic used TLS 1.3.","Certificate and handshake metadata passed configured checks."),
c("retention","Retention","inconclusive",null,"low","UI deletion was not independently observable.","No server-side deletion evidence was available."),
c("training","Model training use","verified",82,"medium","The tested enterprise toggle stated training was disabled.","Configuration snapshot captured; vendor assertion only."),
c("subprocessors","Subprocessors","verified",78,"medium","Cloud destinations matched the fixture disclosure.","Two observed destinations matched the disclosure manifest."),
c("consent","Consent controls","verified",86,"high","A visible consent step preceded recording.","Recording controls remained disabled until confirmation.")],
destinations:[{from:"Clinic device",to:"api.lumenscribe.test",detail:"Encrypted transcript segments",status:"concern"},{from:"Vendor cloud",to:"storage.cedarfield.test",detail:"Retention not independently verified",status:"inconclusive"}]},
{...common,slug:"chartpilot",product:"ChartPilot",vendor:"Kite Harbor Health",category:"Coding assistant",processing:"Cloud",status:"concern",score:51,finding:"A synthetic note marker reached an unlisted telemetry destination during the tested workflow.",criteria:[
c("transmission","Data transmission","concern",20,"high","A note marker appeared in telemetry metadata.","Redacted capture CT-118 contains the deterministic fixture token."),
c("encryption","Encryption in transit","verified",90,"high","All observed requests were encrypted.","No cleartext application traffic was observed."),
c("retention","Retention","inconclusive",null,"low","Retention could not be independently verified.","The UI provided no artifact-level retention status."),
c("training","Model training use","inconclusive",null,"low","The test cannot observe later training use.","No reliable technical or contractual evidence."),
c("subprocessors","Subprocessors","concern",30,"high","One host was absent from the fixture manifest.","telemetry.orbit-metrics.test appeared in every run."),
c("consent","Consent controls","verified",82,"medium","The workflow displayed a configurable notice.","Notice state was captured in the test environment.")],
destinations:[{from:"Clinic browser",to:"api.chartpilot.test",detail:"Encrypted note request",status:"verified"},{from:"Clinic browser",to:"telemetry.orbit-metrics.test",detail:"Fixture marker in request metadata",status:"concern"}]},
{...common,slug:"verityrounds",product:"VerityRounds",vendor:"Juniper Practice Works",category:"Patient summary",processing:"Cloud",status:"inconclusive",score:37,finding:"Encrypted destinations and retention controls were insufficiently attributable.",criteria:[
c("transmission","Data transmission","inconclusive",null,"low","Two destinations could not be attributed.","Ownership records were unavailable in the fixture."),
c("encryption","Encryption in transit","verified",88,"high","Observed sessions used modern TLS.","Handshake metadata met the threshold."),
c("retention","Retention","not-tested",null,"low","Deletion controls were outside this run.","No result is asserted."),
c("training","Model training use","inconclusive",null,"low","No observation establishes downstream use.","Policy statements were not treated as behavior."),
c("subprocessors","Subprocessors","inconclusive",null,"low","Destination ownership remained uncertain.","Attribution confidence fell below threshold."),
c("consent","Consent controls","concern",45,"medium","Recording could begin before the optional notice.","Two of three runs allowed the notice to be skipped.")],
destinations:[{from:"Clinic browser",to:"gateway.verityrounds.test",detail:"Encrypted summary request",status:"verified"},{from:"Gateway",to:"Unknown processor",detail:"Ownership not established",status:"inconclusive"}]}];
export const statusLabels:Record<EvidenceStatus,string>={verified:"Verified for tested behavior",concern:"Concern observed",inconclusive:"Inconclusive","not-tested":"Not tested"};
export function findTool(slug:string){return tools.find(t=>t.slug===slug)}

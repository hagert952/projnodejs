import  admin from 'firebase-admin';
// import  ServiceAccount from ;
if(!admin.apps.length){
    admin.initializeApp({
credential:admin.credential.cert(process.env.GOOGLE_CREDENTAILS as admin.ServiceAccount)
    })
}
    export const db =admin .firestore();
    export async function saveDocumentReference(
        tenantId:string
        ,createdBy:string,
        resource:any
    ){
const docref=db.collection("documentReferences").doc();
const id=docref.id;
const now =new Date().toISOString();
await docref.set({
    tenantId
    ,createdBy,resource,createdAt:now
});

return {id,lastUpdated:now}
    }
    export async function saveAuditEvent(
    action:string,
    targetId:string,
    userId:string
)
{
await db.collection("auditEvents").add({action,
    targetId,userId
    ,timestamp:new Date().toISOString()
})
}
export function buildAuditEvent(action:string,targetId:string,userId:string){
    return {
        resourceType:"AuditEvent",
        action,
        recorded:new Date().toISOString(),
        agent:[{who:{refrence:`User/${userId}`}}]
,entity:[{what:{refrence:`DocumentRefrence/${targetId}`}}]

}
}







export type RecordData=Record<string,unknown>&{id?:number};
export interface Resource {key:string;name:string;endpoint:string;fields:string[];columns:string[];deletable:boolean;}
export const resources:Resource[]=[
{key:'cases',name:'Case Management',endpoint:'/api/v1/cases',fields:['title','notes'],columns:['id','title','status','assignedTo','createdAt'],deletable:true},
{key:'transactions',name:'Transaction Monitoring',endpoint:'/api/v1/transactions',fields:['transactionId'],columns:['id','transactionId','riskLevel','status'],deletable:true},
{key:'reviews',name:'AI Code Reviews',endpoint:'/api/v1/reviews',fields:['sourceCode'],columns:['id','sourceCode','status'],deletable:true},
{key:'documents',name:'Document Intelligence',endpoint:'/api/v1/documents',fields:['name','text'],columns:['id','name','summary'],deletable:true},
{key:'workflows',name:'Multi-Agent Workflows',endpoint:'/api/v1/workflows',fields:['task'],columns:['id','task','status','result'],deletable:false}];
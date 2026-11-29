import { Component,inject,signal,computed,OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { KeyValuePipe } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { resources,RecordData } from '../../models/resource.model';
import { DataGridComponent } from '../../components/data-grid/data-grid.component';
@Component({standalone:true,imports:[FormsModule,KeyValuePipe,DataGridComponent],templateUrl:'./resource-page.component.html'})
export class ResourcePageComponent implements OnInit {
 private route=inject(ActivatedRoute);private api=inject(ApiService);
 key=signal('cases');resource=computed(()=>resources.find(r=>r.key===this.key())!);
 rows=signal<RecordData[]>([]);selected=signal<RecordData|null>(null);loading=signal(false);error=signal('');notice=signal('');search=signal('');showForm=signal(false);
 form:RecordData={};status='IN_PROGRESS';assignedTo='';question='';answer='';
 filtered=computed(()=>this.rows().filter(row=>Object.values(row).some(v=>String(v??'').toLowerCase().includes(this.search().toLowerCase()))));
 ngOnInit(){this.route.paramMap.subscribe(p=>{this.key.set(p.get('key')??'cases');this.selected.set(null);this.load();});}
 load(){this.loading.set(true);this.error.set('');this.api.list(this.resource()).subscribe({next:rows=>{this.rows.set(rows);this.loading.set(false);},error:e=>{this.error.set('Unable to load API: '+(e.message??'Unknown error'));this.loading.set(false);}});}
 openCreate(){this.form={};this.showForm.set(true);}
 create(){const fields=this.resource().fields;if(fields.some(f=>!String(this.form[f]??'').trim())){this.error.set('Complete all fields.');return;}this.api.create(this.resource(),this.form).subscribe({next:()=>{this.showForm.set(false);this.notice.set('Record created.');this.load();},error:e=>this.error.set(e.message)});}
 choose(row:RecordData){this.selected.set(row);this.status=String(row['status']??'IN_PROGRESS');this.assignedTo=String(row['assignedTo']??'');this.answer='';}
 remove(){const id=this.selected()?.id;if(!id||!confirm('Delete record?'))return;this.api.remove(this.resource(),id).subscribe({next:()=>{this.selected.set(null);this.load();},error:e=>this.error.set(e.message)});}
 saveCase(){const id=this.selected()?.id;if(!id)return;this.api.updateCase(id,this.status,this.assignedTo).subscribe({next:()=>{this.selected.set(null);this.load();},error:e=>this.error.set(e.message)});}
 runAi(){const id=this.selected()?.id;if(!id)return;this.answer='Processing...';if(this.key()==='cases')this.api.summarizeCase(id).subscribe({next:r=>this.answer=r.summary,error:e=>this.answer=e.message});if(this.key()==='documents')this.api.askDocument(id,this.question).subscribe({next:r=>this.answer=r.answer,error:e=>this.answer=e.message});}
}
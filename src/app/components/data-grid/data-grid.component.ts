import { Component,input,output,computed } from '@angular/core';
import { AgGridAngular } from 'ag-grid-angular';
import { AllCommunityModule,ModuleRegistry,themeQuartz,ColDef } from 'ag-grid-community';
import { RecordData } from '../../models/resource.model';
ModuleRegistry.registerModules([AllCommunityModule]);
@Component({selector:'app-data-grid',standalone:true,imports:[AgGridAngular],template:`<ag-grid-angular style="height:520px;display:block" [theme]="theme" [rowData]="rows()" [columnDefs]="defs()" [defaultColDef]="defaults" [pagination]="true" [paginationPageSize]="10" (rowClicked)="selected.emit($event.data)"></ag-grid-angular>`})
export class DataGridComponent {
 rows=input.required<RecordData[]>();columns=input.required<string[]>();selected=output<RecordData>();
 theme=themeQuartz.withParams({accentColor:'#6258db',fontSize:13});
 defaults:ColDef={sortable:true,filter:true,floatingFilter:true,resizable:true,flex:1,minWidth:130};
 defs=computed<ColDef[]>(()=>this.columns().map(field=>({field,headerName:field.replace(/([A-Z])/g,' $1').replace(/^./,s=>s.toUpperCase())})));
}
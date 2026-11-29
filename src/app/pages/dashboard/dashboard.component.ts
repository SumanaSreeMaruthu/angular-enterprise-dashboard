import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { resources } from '../../models/resource.model';
@Component({standalone:true,imports:[RouterLink],template:`<h1>Enterprise Operations</h1><p>Five Spring Boot applications. One Angular workspace.</p><div class="cards">@for(r of resources;track r.key){<a class="card" [routerLink]="['/workspace',r.key]"><span class="card-icon">▣</span><h2>{{r.name}}</h2><p>View, filter and manage {{r.key}} records</p><span class="link">Open workspace →</span></a>}</div>`})
export class DashboardComponent{resources=resources;}
import { Component, Input } from '@angular/core';
import { PollutionService } from '../pollution-service';
import { Observable } from 'rxjs';
import { Pollution } from '../model/pollution';
import { CommonModule } from '@angular/common';
import { Image } from "primeng/image";
import { Card } from "primeng/card";
import { Fieldset } from "primeng/fieldset";

@Component({
  selector: 'app-details-pollution',
  imports: [CommonModule, Image, Card, Fieldset],
  templateUrl: './details-pollution.html',
  styleUrl: './details-pollution.css'
})
export class DetailsPollution {
  
  @Input() pollutionId!:string;

  pollution$?: Observable<Pollution>;

  constructor(private pollutionService : PollutionService) { }

  ngOnInit() {
    this.pollution$ = this.pollutionService.getById(this.pollutionId);
  }
}

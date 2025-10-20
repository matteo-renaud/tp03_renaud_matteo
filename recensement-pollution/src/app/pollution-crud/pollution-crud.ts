import { Component } from '@angular/core';
import { Button } from "primeng/button";
import { ListePollution } from "../liste-pollution/liste-pollution";
import { FormulairePollution } from "../formulaire-pollution/formulaire-pollution";
import { DetailsPollution } from "../details-pollution/details-pollution";
import { Toast } from "primeng/toast";
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-pollution-crud',
  imports: [Button, ListePollution, FormulairePollution, DetailsPollution, Toast],
  templateUrl: './pollution-crud.html',
  styleUrl: './pollution-crud.css',
  providers: [MessageService]
})
export class PollutionCrud {

  constructor(private messageService: MessageService) {}

  isConsultationListe:boolean = true;
  isConsultationDetails:boolean = false;
  isCreation:boolean = false;
  isEdition:boolean = false;

  selectedIdConsultation?:string;
  selectedIdModification?:string;

  changeToCreationVue() {
    this.isCreation = true;
    this.isEdition = false;
    this.isConsultationListe = false;
    this.isConsultationDetails = false;
  }

  changeToListVue() {
    this.isCreation = false;
    this.isEdition = false;
    this.isConsultationListe = true;
    this.isConsultationDetails = false;
  }

  changeToConsultationVue(selectedIdConsultation: string) {
    this.selectedIdConsultation = selectedIdConsultation;
    this.isCreation = false;
    this.isEdition = false;
    this.isConsultationListe = false;
    this.isConsultationDetails = true;
  }

  changeToModificationVue(selectedIdModification: string) {
    this.selectedIdModification = selectedIdModification;
    this.isCreation = false;
    this.isEdition = true;
    this.isConsultationListe = false;
    this.isConsultationDetails = false;
  }

    handleCreationModificationPollution(type:string) {
    this.messageService.add({ severity: 'success', summary: 'Succès', 
      detail: type === 'creation' ? 'Pollution déclarée' : 'Pollution mise à jour'});
    this.changeToListVue();
  }
}

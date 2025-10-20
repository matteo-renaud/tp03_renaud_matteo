import { ChangeDetectorRef, Component, EventEmitter, OnInit, Output } from '@angular/core';
import { Pollution } from '../model/pollution';
import { PollutionService } from '../pollution-service';
import { Observable } from 'rxjs';
import { Card } from "primeng/card";
import { CommonModule } from '@angular/common';
import { Fieldset } from 'primeng/fieldset';
import { ButtonModule } from 'primeng/button';
import { Toast } from "primeng/toast";
import { ConfirmationService, MessageService } from 'primeng/api';
import { Image } from "primeng/image";
import { ConfirmDialog } from 'primeng/confirmdialog';
import { InputText } from 'primeng/inputtext';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-liste-pollution',
  imports: [Card, CommonModule, Fieldset, ButtonModule, Toast, Image, ConfirmDialog, InputText, FormsModule],
  templateUrl: './liste-pollution.html',
  styleUrl: './liste-pollution.css',
  providers: [MessageService, ConfirmationService]
})
export class ListePollution implements OnInit {

  @Output() selectedIdConsultationEvent = new EventEmitter<string>();
  @Output() selectedIdEditionEvent = new EventEmitter<string>();

  listePollution$?: Observable<Pollution[]>;
  filtreTitre:string = '';

  constructor(private pollutionService : PollutionService, 
    private messageService: MessageService, 
    private confirmationService: ConfirmationService, 
    private cdr: ChangeDetectorRef) { }

  ngOnInit() {
    this.listePollution$ = this.pollutionService.getAll();
    this.cdr.detectChanges();
  }

  filtrerParTitre() {
    this.listePollution$ = this.pollutionService.getAllByTitre(this.filtreTitre);
  }

  deletePollution(event: Event, id: string) {
    this.confirmationService.confirm({
        target: event.target as EventTarget,
        message: 'Voulez-vous supprimer cette pollution ?',
        header: 'Supprimer une pollution',
        icon: 'pi pi-info-circle',
        rejectButtonProps: {
          label: 'Annuler',
          severity: 'secondary',
        },
        acceptButtonProps: {
          label: 'Supprimer',
          severity: 'danger',
        },
        accept: () => {
          this.pollutionService.deleteById(id).subscribe({
          next: () => {
            this.messageService.add({ severity: 'info', detail: 'Pollution supprimée' });
          },
          error: (err) => {
            console.error("Erreur lors de la suppression :", err);
            this.messageService.add({ severity: 'error', summary: 'Erreur', detail: "Erreur lors de la suppression" });
          }
        });
        this.ngOnInit();
      }
    });
  }

  goToConsulationPollution(id: string) {
    this.selectedIdConsultationEvent.emit(id);
  }
  goToEditionPollution(id: string) {
    this.selectedIdEditionEvent.emit(id);
  }
}

import { ChangeDetectorRef, Component, EventEmitter, Input, Output } from '@angular/core';
import { TypePollution } from '../model/type-pollution';
import { FormControl, FormGroup, FormsModule, Validators } from '@angular/forms';
import { Card } from 'primeng/card';
import { InputText } from 'primeng/inputtext';
import { Textarea } from 'primeng/textarea';
import { DatePicker } from 'primeng/datepicker';
import { InputNumber } from 'primeng/inputnumber';
import { FileUpload } from 'primeng/fileupload';
import { Button} from 'primeng/button';
import { HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';
import { Select } from 'primeng/select';
import { Pollution } from '../model/pollution';
import { Toast } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { Message } from 'primeng/message';
import { PollutionService } from '../pollution-service';
import { Image } from "primeng/image";

@Component({
  selector: 'app-formulaire-pollution',
  imports: [Card,  Toast, FormsModule, ReactiveFormsModule, HttpClientModule, 
    InputText, Select, Message, Textarea, DatePicker, InputNumber,
    FileUpload, Button, Image],
  templateUrl: './formulaire-pollution.html',
  styleUrl: './formulaire-pollution.css',
  standalone: true,
  providers: [MessageService]
})
export class FormulairePollution {
  
  constructor(private messageService: MessageService, 
    private pollutionService: PollutionService, 
    private cdr: ChangeDetectorRef) {}

  @Input() pollutionIdExistante?: string;
  @Output() goToListePollutionEvent = new EventEmitter<string>();

  isFormulaireValide:boolean = false;
  isSubmitted: boolean = false;
  typesPollution?:any;
  pollutionData?:Pollution;
  isModeCreation: boolean = true;
  imageBase64Preview?: string;

  formPollution = new FormGroup({
      titre: new FormControl('', [ Validators.required ]),
      description: new FormControl('', [ Validators.required ]),
      typePollution: new FormControl<TypePollution | null>(null, [ Validators.required ]),
      date: new FormControl<Date | null>(null, [ Validators.required ]),
      lieu: new FormControl('', [ Validators.required ]),
      latitude: new FormControl(0, [ Validators.required, ]),
      longitude: new FormControl(0, [ Validators.required ]),
      imageBase64: new FormControl(''),
  });

  get titre() {
    return this.formPollution.get('titre');
  }

  get typePollution() {
    return this.formPollution.get('typePollution');
  }

  get description() {
    return this.formPollution.get('description');
  }

  get date() {
    return this.formPollution.get('date');
  }

  get lieu() {
    return this.formPollution.get('lieu');
  }

  get latitude() {
    return this.formPollution.get('latitude');
  }

  get longitude() {
    return this.formPollution.get('longitude');
  }

  ngOnInit() {
    this.typesPollution = Object.entries(TypePollution).map(([key, value]) => ({
      label: value,
      value: key,
    }));

    if(this.pollutionIdExistante) {
      this.isModeCreation = false;
      this.pollutionService.getById(this.pollutionIdExistante!).subscribe({
        next: (pollution) => this.remplirFormulaire(pollution),
        error: (err) => console.error('Erreur :', err)
      });
    }
  }

  remplirFormulaire(pollution: Pollution): void {
    this.formPollution.patchValue({
      titre: pollution.titre,
      description: pollution.description,
      typePollution: pollution.typePollution,
      date: new Date(pollution.dateObservation),
      lieu: pollution.lieu,
      latitude: pollution.latitude,
      longitude: pollution.longitude,
      imageBase64: pollution.imageBase64});
    this.imageBase64Preview = pollution.imageBase64;
  }

  async onFileSelect(event: any) {
    const file = event.files[0];
    try {
      const base64 = await this.convertToBase64(file);
      this.formPollution.get('imageBase64')?.setValue(base64);
      this.imageBase64Preview = base64;

      if (!this.isModeCreation && this.pollutionData) {
        this.pollutionData.imageBase64 = base64;
      }
      this.cdr.detectChanges(); // Force la mise à jour de la vue
    }
    catch (error) {
      console.error("Erreur de conversion base64 :", error);
      this.messageService.add({ severity: 'error', summary: 'Erreur', detail: 'Échec de la conversion de l\'image' });
    }
  }

  convertToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = () => {
        resolve(reader.result as string);
      };

      reader.onerror = (error) => {
        reject(error);
      };

      reader.readAsDataURL(file);
    });
  }

  onSubmit() {

    this.isSubmitted = true;
    if (this.formPollution.valid) {

      this.isFormulaireValide = true;

      this.pollutionData = new Pollution(
        this.formPollution.value.titre!,
        this.formPollution.value.typePollution!,
        this.formPollution.value.description!,
        this.formPollution.value.date!,
        this.formPollution.value.lieu!,
        this.formPollution.value.latitude!,
        this.formPollution.value.longitude!,
        this.formPollution.value.imageBase64!);

      if(!this.isModeCreation) {
        this.pollutionData.id = this.pollutionIdExistante!;
      }
        
      if(this.isModeCreation) {
        this.pollutionService.create(this.pollutionData!).subscribe({
          next: () => {
            this.goToListePollutionEvent.emit('creation');
          },
          error: (err) => {
            console.error("Erreur lors de l'enregistrement :", err);
            this.messageService.add({ severity: 'error', summary: 'Erreur', detail: "L'enregistrement a échoué" });
          }
        });
      } else {

        this.pollutionService.update(this.pollutionData!).subscribe({
          next: () => {
            this.goToListePollutionEvent.emit('modification');
          },
          error: (err) => {
            console.error("Erreur lors de la modification :", err);
            this.messageService.add({ severity: 'error', summary: 'Erreur', detail: "La mise à jour a échoué" });
          }
        });
      }
    } else {
      this.formPollution.markAllAsTouched(); // Pour forcer l'affichage des erreurs
    }
  }
}


import { Component, signal } from '@angular/core';
import { PollutionService } from './pollution-service';
import { HttpClientModule } from '@angular/common/http';
import { PollutionCrud } from "./pollution-crud/pollution-crud";

@Component({
  selector: 'app-root',
  imports: [HttpClientModule, PollutionCrud],
  templateUrl: './app.html',
  styleUrl: './app.css',
  providers: [PollutionService]
})
export class App {
  protected readonly title = signal('recensement-pollution');
}

//Ajout de la bibliothèque de composant PrimeFaces pour Angular
//Prime ng
//npm install primeng @primeuix/themes

//Primeng icon
//npm install primeicons

//Primeflex
//npm i primeflex

//UUID
//npm install uuid

//JSON SERVER
//npm install json-server
//Creation fichier db.json à la racine
//Lancer avec : npx json-server db.json
/*
export const environment = {
  production: false,
  backendClient: 'http://localhost:3000/pollutions'
};
*/
//Car le fichier JSON mock est statique
//Utilisation de conditions pour l'affichage des parties (car pas encore vue de routes ou choses de ce type)
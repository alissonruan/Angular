import { Component } from '@angular/core';

@Component({
  selector: 'app-primeiro-componente',
  imports: [],
  templateUrl: './primeiro-componente.html',
  styleUrl: './primeiro-componente.css'
})
export class PrimeiroComponente {
nome:string = "Alisson";
idade:number = 20;
time:string = "Corinthians";
ano_nasc:number = 2005;
cidade:string = "Diadema";
contato:number = 40028922;
}

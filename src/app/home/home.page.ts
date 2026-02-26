import { Component } from '@angular/core';
import { AuthenticateService } from '../services/auth.service';
import { CrudService } from '../services/crud.service';
import { Storage, getDownloadURL, ref, uploadBytesResumable } from '@angular/fire/storage';
import { MessageService } from '../services/message.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {
  lista_compras: any = [
    {
      nome: "fígado",
      preco: 26.0,
      marca: "friboi",
      promocao: true

    },

    {
      nome: "Chocolate branco",
      preco: 2.5,
      marca: "Laka",
      promocao: false

    },
    {
      nome: "Cerial",
      preco: 11.50,
      marca: "Sucrilhos",
      promocao: true

    },
    {
      nome: "Arroz",
      preco: 8.5,
      marca: "Carioca",
      promocao: false

    },
  ];
}

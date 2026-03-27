import { Component } from '@angular/core';
import { AuthenticateService } from '../services/auth.service';
import { CrudService } from '../services/crud.service';
import { Storage, getDownloadURL, ref, uploadBytesResumable } from '@angular/fire/storage';
import { MessageService } from '../services/message.service';
import { Router } from '@angular/router';
import { Ilivro } from './acervo.interface';
import { Iproduto } from './produtos.interface';




@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {

  produto: Iproduto[] = [{
    nome: "Sucrilhos",
    preco: 15.50,
    qtd: 1,
    categoria: [
      {nome: "Alimenticio"},
      {nome: "Ceriais"}
    ]
  },
  {
      nome: "Arroz Branco",
      preco: 22.90,
      qtd: 2,
      categoria: [
        { nome: "Alimenticio" },
        { nome: "Grãos" }
      ]
    },
    {
      nome: "Feijão Carioca",
      preco: 8.50,
      qtd: 3,
      categoria: [
        { nome: "Alimenticio" },
        { nome: "Grãos" }
      ]
    },
    {
      nome: "Macarrão Espaguete",
      preco: 4.20,
      qtd: 5,
      categoria: [
        { nome: "Alimenticio" },
        { nome: "Massas" }
      ]
    },
    {
      nome: "Leite Integral",
      preco: 5.80,
      qtd: 12,
      categoria: [
        { nome: "Alimenticio" },
        { nome: "Laticínios" }
      ]
    },
    {
      nome: "Café Torrado",
      preco: 18.90,
      qtd: 1,
      categoria: [
        { nome: "Alimenticio" },
        { nome: "Bebidas Quentes" }
      ]
    },
    {
      nome: "Açúcar Refinado",
      preco: 4.99,
      qtd: 2,
      categoria: [
        { nome: "Alimenticio" },
        { nome: "Básicos" }
      ]
    },
    {
      nome: "Sabão em Pó",
      preco: 24.50,
      qtd: 1,
      categoria: [
        { nome: "Limpeza" },
        { nome: "Lavanderia" }
      ]
    },
    {
      nome: "Detergente Líquido",
      preco: 2.50,
      qtd: 4,
      categoria: [
        { nome: "Limpeza" },
        { nome: "Cozinha" }
      ]
    },
    {
      nome: "Amaciante de Roupas",
      preco: 12.30,
      qtd: 1,
      categoria: [
        { nome: "Limpeza" },
        { nome: "Lavanderia" }
      ]
    },
    {
      nome: "Shampoo Anticaspa",
      preco: 19.90,
      qtd: 1,
      categoria: [
        { nome: "Higiene Pessoal" },
        { nome: "Cabelos" }
      ]
    },
    {
      nome: "Sabonete em Barra",
      preco: 1.99,
      qtd: 6,
      categoria: [
        { nome: "Higiene Pessoal" },
        { nome: "Banho" }
      ]
    },
    {
      nome: "Creme Dental",
      preco: 3.50,
      qtd: 3,
      categoria: [
        { nome: "Higiene Pessoal" },
        { nome: "Bucal" }
      ]
    },
    {
      nome: "Papel Higiênico (Folha Dupla)",
      preco: 16.90,
      qtd: 1,
      categoria: [
        { nome: "Higiene Pessoal" },
        { nome: "Básicos" }
      ]
    },
    {
      nome: "Óleo de Soja",
      preco: 6.70,
      qtd: 2,
      categoria: [
        { nome: "Alimenticio" },
        { nome: "Básicos" }
      ]
    },
    {
      nome: "Biscoito Recheado",
      preco: 3.20,
      qtd: 4,
      categoria: [
        { nome: "Alimenticio" },
        { nome: "Doces e Lanches" }
      ]
    },
    {
      nome: "Suco de Uva Integral",
      preco: 14.50,
      qtd: 2,
      categoria: [
        { nome: "Alimenticio" },
        { nome: "Bebidas" }
      ]
    },
    {
      nome: "Desodorante Aerosol",
      preco: 13.90,
      qtd: 2,
      categoria: [
        { nome: "Higiene Pessoal" },
        { nome: "Corpo" }
      ]
    },
    {
      nome: "Esponja de Aço",
      preco: 4.10,
      qtd: 1,
      categoria: [
        { nome: "Limpeza" },
        { nome: "Cozinha" }
      ]
    },
    {
      nome: "Manteiga com Sal",
      preco: 11.20,
      qtd: 1,
      categoria: [
        { nome: "Alimenticio" },
        { nome: "Laticínios" }
      ]
    },
    {
      nome: "Pão de Forma Tradicional",
      preco: 8.90,
      qtd: 2,
      categoria: [
        { nome: "Alimenticio" },
        { nome: "Padaria" }
      ]
    }
]

  livro: Ilivro[] = [{
      isbn: '123',
      titulo: 'Um breve história do tempo',
      categoria: [
        {
          nome: 'Cientifico'
        },
        {nome: 'Romance'},
        {nome: "Terror"}
      ]
  },
  {
      isbn: '1001',
      titulo: '1984',
      categoria: [
        { nome: 'Ficção Científica' },
        { nome: 'Distopia' }
      ]
    },
    {
      isbn: '1002',
      titulo: 'O Senhor dos Anéis: A Sociedade do Anel',
      categoria: [
        { nome: 'Fantasia' },
        { nome: 'Aventura' }
      ]
    },
    {
      isbn: '1003',
      titulo: 'Sapiens: Uma Breve História da Humanidade',
      categoria: [
        { nome: 'História' },
        { nome: 'Antropologia' },
        { nome: 'Ciência' }
      ]
    },
    {
      isbn: '1004',
      titulo: 'Dom Quixote',
      categoria: [
        { nome: 'Clássico' },
        { nome: 'Comédia' }
      ]
    },
    {
      isbn: '1005',
      titulo: 'O Pequeno Príncipe',
      categoria: [
        { nome: 'Infantil' },
        { nome: 'Filosofia' }
      ]
    },
    {
      isbn: '1006',
      titulo: 'Orgulho e Preconceito',
      categoria: [
        { nome: 'Romance' },
        { nome: 'Clássico' }
      ]
    },
    {
      isbn: '1007',
      titulo: 'Cem Anos de Solidão',
      categoria: [
        { nome: 'Realismo Mágico' },
        { nome: 'Drama' }
      ]
    },
    {
      isbn: '1008',
      titulo: 'A Arte da Guerra',
      categoria: [
        { nome: 'Estratégia' },
        { nome: 'Filosofia' },
        { nome: 'História' }
      ]
    },
    {
      isbn: '1009',
      titulo: 'O Código Da Vinci',
      categoria: [
        { nome: 'Suspense' },
        { nome: 'Mistério' },
        { nome: 'Ficção Histórica' }
      ]
    },
    {
      isbn: '1010',
      titulo: 'Harry Potter e a Pedra Filosofal',
      categoria: [
        { nome: 'Fantasia' },
        { nome: 'Infantojuvenil' }
      ]
    },
    {
      isbn: '1011',
      titulo: 'A Menina que Roubava Livros',
      categoria: [
        { nome: 'Ficção Histórica' },
        { nome: 'Drama' }
      ]
    },
    {
      isbn: '1012',
      titulo: 'O Iluminado',
      categoria: [
        { nome: 'Terror' },
        { nome: 'Suspense' }
      ]
    },
    {
      isbn: '1013',
      titulo: 'Duna',
      categoria: [
        { nome: 'Ficção Científica' },
        { nome: 'Épico' },
        { nome: 'Aventura' }
      ]
    },
    {
      isbn: '1014',
      titulo: 'Assassinato no Expresso do Oriente',
      categoria: [
        { nome: 'Mistério' },
        { nome: 'Policial' }
      ]
    },
    {
      isbn: '1015',
      titulo: 'Memórias Póstumas de Brás Cubas',
      categoria: [
        { nome: 'Clássico' },
        { nome: 'Literatura Brasileira' },
        { nome: 'Realismo' }
      ]
    },
    {
      isbn: '1016',
      titulo: 'Fahrenheit 451',
      categoria: [
        { nome: 'Ficção Científica' },
        { nome: 'Distopia' }
      ]
    },
    {
      isbn: '1017',
      titulo: 'O Alquimista',
      categoria: [
        { nome: 'Aventura' },
        { nome: 'Ficção' }
      ]
    },
    {
      isbn: '1018',
      titulo: 'O Hobbit',
      categoria: [
        { nome: 'Fantasia' },
        { nome: 'Aventura' }
      ]
    },
    {
      isbn: '1019',
      titulo: 'A Culpa é das Estrelas',
      categoria: [
        { nome: 'Romance' },
        { nome: 'Jovem Adulto' },
        { nome: 'Drama' }
      ]
    },
    {
      isbn: '1020',
      titulo: 'Admirável Mundo Novo',
      categoria: [
        { nome: 'Ficção Científica' },
        { nome: 'Distopia' },
        { nome: 'Filosofia' }
      ]
    }
]

}

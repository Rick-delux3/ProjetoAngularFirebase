import { Component } from '@angular/core';
import { AuthenticateService } from '../services/auth.service';
import { CrudService } from '../services/crud.service';
import { Storage, getDownloadURL, ref, uploadBytesResumable } from '@angular/fire/storage';
import { MessageService } from '../services/message.service';
import { Router } from '@angular/router';
import { Livro } from './livro.interface';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {

  livros: Livro[] = [
  {
    nome: 'Livro',
    isbn: '123',
    titulo: 'Nunca desista dos seus sonhos',
    sinopse: 'Livro de psicanálise',
    paginas: '200',
    data_lancamento: '01/01/2000',
    autor: [
      { nome: 'Augusto Cury', email: 'augusto@hotmail.com' }
    ],
    categoria: [
      { nome: 'Científico' },
      { nome: 'Auto-ajuda' }
    ],
    editora: { nome: 'Érica', site: 'editoraerica@gmail.com' }
  },
  {
    nome: 'Livro',
    isbn: '456',
    titulo: 'O Poder do Hábito',
    sinopse: 'Como hábitos funcionam e como mudá-los',
    paginas: '350',
    data_lancamento: '15/03/2012',
    autor: [
      { nome: 'Charles Duhigg', email: 'charles@gmail.com' }
    ],
    categoria: [
      { nome: 'Produtividade' },
      { nome: 'Negócios' }
    ],
    editora: { nome: 'Objetiva', site: 'objetiva@gmail.com' }
  },
  {
    nome: 'Livro',
    isbn: '789',
    titulo: 'Pai Rico, Pai Pobre',
    sinopse: 'Educação financeira e investimentos',
    paginas: '250',
    data_lancamento: '01/04/1997',
    autor: [
      { nome: 'Robert Kiyosaki', email: 'robert@gmail.com' }
    ],
    categoria: [
      { nome: 'Finanças' },
      { nome: 'Educação' }
    ],
    editora: { nome: 'Alta Books', site: 'altabooks@gmail.com' }
  },
  {
    nome: 'Livro',
    isbn: '101112',
    titulo: 'Mindset',
    sinopse: 'A nova psicologia do sucesso',
    paginas: '300',
    data_lancamento: '10/02/2006',
    autor: [
      { nome: 'Carol Dweck', email: 'carol@gmail.com' }
    ],
    categoria: [
      { nome: 'Psicologia' },
      { nome: 'Desenvolvimento pessoal' }
    ],
    editora: { nome: 'Objetiva', site: 'objetiva@gmail.com' }
  }
];
  

  

}



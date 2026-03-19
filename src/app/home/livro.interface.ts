interface Autor {
    nome: string;
    email: string;
}

interface Editora{
    nome: string;
    site: string;
}

interface Categoria{
    nome: string;
}

 export interface Livro {
    isbn: string | number;
    nome: string;
    titulo: string;
    sinopse: string;
    paginas: string;
    data_lancamento: string;
    autor: Autor[],
    categoria: Categoria[],
    editora: Editora

}


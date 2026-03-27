export interface Ilivro {
    isbn: string;
    titulo: string;
    categoria: ICategoria[];
}

export interface ICategoria {
    nome: string;
}
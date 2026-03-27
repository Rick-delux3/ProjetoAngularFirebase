export interface Iproduto{
    nome: string;
    categoria: Icategoria[];
    preco: number;
    qtd: number;
}

export interface Icategoria {
    nome: string;
}
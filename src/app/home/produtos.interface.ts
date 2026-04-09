export interface Iproduto{
    nome: string;
    categoria: Icategoria[];
    preco: number;
    qtd: number;
}

export interface Icategoria {
    nome: string;
}

export interface Icliente{
    nome: string;
    cpf: string;
    coddeacesso: number;
    compras: Iproduto[];
    pagamento: 'crédito' | 'débito' | 'pix'; 
}
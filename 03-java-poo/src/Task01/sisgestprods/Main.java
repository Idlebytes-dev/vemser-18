package Task01.sisgestprods;

public class Main {
    public static void main(String[] args) {
        Produto[] produtos = {
                new ProdutoFisico("Livro", 50, 2, 5),
                new ProdutoDigital("Curso Java", 100, 500),
                new ProdutoPromocional("Camiseta", 100, 20)
        };

        System.out.println("=== Gestao de Produtos ===");
        for (Produto produto : produtos) {
            System.out.println("Produto: " + produto.getNome());
            System.out.println("Preco base: " + produto.getPrecoBase());
            System.out.println("Preco final: " + produto.calcularPrecoFinal());
        }
    }
}

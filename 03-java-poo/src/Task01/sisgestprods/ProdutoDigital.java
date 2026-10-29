package Task01.sisgestprods;

public class ProdutoDigital extends Produto{

    private final double peso = 0.0d;
    private final double taxaFrete = 0.0d;
    private double tamanhoArquivoMB;

    public ProdutoDigital(String nome, double precoBase, double tamanhoArquivoMB) {
        super(nome, precoBase);
        this.tamanhoArquivoMB = tamanhoArquivoMB;
    }

    public double getTamanhoArquivoMB() {
        return tamanhoArquivoMB;
    }

    @Override
    public double calcularPrecoFinal() {
        return getPrecoBase();
    }

}

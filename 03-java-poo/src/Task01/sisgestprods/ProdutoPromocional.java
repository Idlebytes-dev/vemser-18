package Task01.sisgestprods;

public class ProdutoPromocional extends Produto{
    private double percentualDesconto;

    public ProdutoPromocional(String nome, double precoBase, double percentualDesconto) {
        super(nome, precoBase);
        this.percentualDesconto = percentualDesconto;
    }

    public double getPercentualDesconto() {
        return percentualDesconto;
    }

    @Override
    public double calcularPrecoFinal() {
        double desconto = getPrecoBase() * (percentualDesconto / 100);
        return super.getPrecoBase() - desconto;
    }
}

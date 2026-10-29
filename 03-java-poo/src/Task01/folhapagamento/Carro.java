package Task01.folhapagamento;

public class Carro extends Veiculo{

    private int quantidadePortas;
    private boolean temArCondicionado;

    public Carro(String modelo, String marca, int anoFabricacao, double precoBase, int quantidadePortas, boolean temArCondicionado) {
        super(modelo, marca, anoFabricacao, precoBase);
        this.quantidadePortas = quantidadePortas;
        this.temArCondicionado = temArCondicionado;
    }

    public int getQuantidadePortas() {
        return quantidadePortas;
    }

    public boolean isTemArCondicionado() {
        return temArCondicionado;
    }

    @Override
    public double calcularImposto() {
        return getPrecoBase() * 0.04;
    }
}
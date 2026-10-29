package Task01.folhapagamento;

public class    Caminhao extends Veiculo {

    private double capacidadeCargaToneladas;
    private int quantidadeEixos;

    public Caminhao(String modelo, String marca, int anoFabricacao, double precoBase, double capacidadeCargaToneladas, int quantidadeEixos) {
        super(modelo, marca, anoFabricacao, precoBase);
        this.capacidadeCargaToneladas = capacidadeCargaToneladas;
        this.quantidadeEixos = quantidadeEixos;
    }

    public double getCapacidadeCargaToneladas() {
        return capacidadeCargaToneladas;
    }

    public int getQuantidadeEixos() {
        return quantidadeEixos;
    }

    @Override
    public double calcularImposto() {
        return getPrecoBase() * 0.02
                + quantidadeEixos * 100
                + capacidadeCargaToneladas * 50;
    }
}

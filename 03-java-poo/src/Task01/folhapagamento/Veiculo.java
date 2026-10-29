package Task01.folhapagamento;

public class Veiculo {
    private String modelo;
    private String marca;
    private int anoFabricacao;
    private double precoBase;

    public Veiculo(String modelo, String marca, int anoFabricacao, double precoBase) {
        this.modelo = modelo;
        this.marca = marca;
        this.anoFabricacao = anoFabricacao;
        this.precoBase = precoBase;
    }

    public String getModelo() {
        return modelo;
    }

    public String getMarca() {
        return marca;
    }

    public int getAnoFabricacao() {
        return anoFabricacao;
    }

    public double getPrecoBase() {
        return precoBase;
    }

    public double calcularImposto(){
        return precoBase * 0.02;
    }
}
